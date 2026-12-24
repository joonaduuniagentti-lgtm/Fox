/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var rf=0,eh=1,of=2;var So=1,af=2,br=3,jn=0,rn=1,Qe=2,Ds=0,Qn=1,nh=2,ih=3,sh=4,Sr=5;var Zi=100,lf=101,cf=102,hf=103,hl=104,uf=200,Us=201,ff=202,df=203,rh=204,wo=205,pf=206,mf=207,gf=208,xf=209,vf=210,yf=211,_f=212,Mf=213,bf=214,Ra=0,Ca=1,Pa=2,lr=3,Ia=4,La=5,Na=6,Da=7,oh=0,Sf=1,wf=2,ti=0,ah=1,lh=2,ch=3,hh=4,uh=5,fh=6,dh=7,Gc="attached",Tf="detached",ph=300,Ji=301,ds=302,To=303,Eo=304,di=1e3,Ei=1001,Ua=1002,$e=1003,ul=1004;var mh=1005;var Ye=1006,Ef=1007;var zn=1008;var In=1009,gh=1010,xh=1011,wr=1012,fl=1013,xi=1014,Bn=1015,vi=1016,dl=1017,pl=1018,Fs=1020,vh=35902,yh=35899,_h=1021,Mh=1022,ei=1023,Ri=1026,Li=1027,Tr=1028,ml=1029,Ni=1030,gl=1031;var xl=1033,Ao=33776,Ro=33777,Co=33778,Po=33779,vl=35840,yl=35841,_l=35842,Ml=35843,bl=36196,Sl=37492,wl=37496,Tl=37488,El=37489,Io=37490,Al=37491,Rl=37808,Cl=37809,Pl=37810,Il=37811,Ll=37812,Nl=37813,Dl=37814,Ul=37815,Fl=37816,Ol=37817,zl=37818,Bl=37819,kl=37820,Hl=37821,Vl=36492,Wl=36494,Gl=36495,Xl=36283,ql=36284,Lo=36285,Yl=36286;var jr=2300,Fa=2301,Ea=2302,Xc=2303,qc=2400,Yc=2401,Zc=2402;var Af=3200;var bh=0,Rf=1,$i="",En="srgb",Xi="srgb-linear",Qr="linear",Ue="srgb";var Aa=7680;var Cf=519,Pf=512,If=513,Lf=514,Sh=515,Nf=516,Df=517,wh=518,Th=519,Uf=35044,Er=35048;var Eh="300 es",Jn=2e3,to=2001;function Pp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Ip={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ip.Float16Array=Float16Array);function Lp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function eo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ff(){let n=eo("canvas");return n.style.display="block",n}var yu={},cr=null;function Ah(...n){let t="THREE."+n.shift();cr?cr("log",t,...n):console.log(t,...n)}function Of(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function fe(...n){n=Of(n);let t="THREE."+n.shift();if(cr)cr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function de(...n){n=Of(n);let t="THREE."+n.shift();if(cr)cr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ai(...n){let t=n.join(" ");t in yu||(yu[t]=!0,fe(...n))}function zf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Bf={[Ra]:Ra,[Pa]:Na,[Ia]:Ia,[lr]:La,[Ca]:Ca,[Na]:Pa,[Da]:Da,[La]:lr},Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gc=Math.PI/180,Oa=180/Math.PI;function Os(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function Te(n,t,e){return Math.max(t,Math.min(e,n))}function Np(n,t){return(n%t+t)%t}function xc(n,t,e){return(1-e)*n+e*t}function Zl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Rh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Up(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Dh=class Dh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dh.prototype.isVector2=!0;var Ht=Dh,cn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],f=i[s+2],d=i[s+3],h=r[o+0],p=r[o+1],u=r[o+2],x=r[o+3];if(d!==x||l!==h||c!==p||f!==u){let m=l*h+c*p+f*u+d*x;m<0&&(h=-h,p=-p,u=-u,x=-x,m=-m);let y=1-a;if(m<.9995){let b=Math.acos(m),M=Math.sin(b);y=Math.sin(y*b)/M,a=Math.sin(a*b)/M,l=l*y+h*a,c=c*y+p*a,f=f*y+u*a,d=d*y+x*a}else{l=l*y+h*a,c=c*y+p*a,f=f*y+u*a,d=d*y+x*a;let b=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=b,c*=b,f*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],f=i[s+3],d=r[o],h=r[o+1],p=r[o+2],u=r[o+3];return t[e]=a*u+f*d+l*p-c*h,t[e+1]=l*u+f*h+c*d-a*p,t[e+2]=c*u+f*p+a*h-l*d,t[e+3]=f*u-a*d-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(s/2),d=a(r/2),h=l(i/2),p=l(s/2),u=l(r/2);switch(o){case"XYZ":this._x=h*f*d+c*p*u,this._y=c*p*d-h*f*u,this._z=c*f*u+h*p*d,this._w=c*f*d-h*p*u;break;case"YXZ":this._x=h*f*d+c*p*u,this._y=c*p*d-h*f*u,this._z=c*f*u-h*p*d,this._w=c*f*d+h*p*u;break;case"ZXY":this._x=h*f*d-c*p*u,this._y=c*p*d+h*f*u,this._z=c*f*u+h*p*d,this._w=c*f*d-h*p*u;break;case"ZYX":this._x=h*f*d-c*p*u,this._y=c*p*d+h*f*u,this._z=c*f*u-h*p*d,this._w=c*f*d+h*p*u;break;case"YZX":this._x=h*f*d+c*p*u,this._y=c*p*d+h*f*u,this._z=c*f*u-h*p*d,this._w=c*f*d-h*p*u;break;case"XZY":this._x=h*f*d-c*p*u,this._y=c*p*d-h*f*u,this._z=c*f*u+h*p*d,this._w=c*f*d+h*p*u;break;default:fe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],d=e[10],h=i+a+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>d){let p=2*Math.sqrt(1+i-a-d);this._w=(f-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-i-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+d-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-i*c,this._z=r*f+o*c+i*l-s*a,this._w=o*f-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uh=class Uh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),f=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*f,this.y=i+l*f+a*c-r*d,this.z=s+l*d+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return vc.copy(this).projectOnVector(t),this.sub(vc)}reflect(t){return this.sub(vc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uh.prototype.isVector3=!0;var et=Uh,vc=new et,_u=new cn,Fh=class Fh{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],d=i[7],h=i[2],p=i[5],u=i[8],x=s[0],m=s[3],y=s[6],b=s[1],M=s[4],_=s[7],w=s[2],S=s[5],g=s[8];return r[0]=o*x+a*b+l*w,r[3]=o*m+a*M+l*S,r[6]=o*y+a*_+l*g,r[1]=c*x+f*b+d*w,r[4]=c*m+f*M+d*S,r[7]=c*y+f*_+d*g,r[2]=h*x+p*b+u*w,r[5]=h*m+p*M+u*S,r[8]=h*y+p*_+u*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-i*r*f+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],d=f*o-a*c,h=a*l-f*r,p=c*r-o*l,u=e*d+i*h+s*p;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/u;return t[0]=d*x,t[1]=(s*c-f*i)*x,t[2]=(a*i-s*o)*x,t[3]=h*x,t[4]=(f*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yc.makeScale(t,e)),this}rotate(t){return Ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yc.makeRotation(-t)),this}translate(t,e){return Ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Fh.prototype.isMatrix3=!0;var ge=Fh,yc=new ge,Mu=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fp(){let n={enabled:!0,workingColorSpace:Xi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ue&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ue&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xi]:{primaries:t,whitePoint:i,transfer:Qr,toXYZ:Mu,fromXYZ:bu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:t,whitePoint:i,transfer:Ue,toXYZ:Mu,fromXYZ:bu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),n}var Ce=Fp();function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ys,za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ys===void 0&&(Ys=eo("canvas")),Ys.width=t.width,Ys.height=t.height;let s=Ys.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ys}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=eo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gi(e[i]/255)*255):e[i]=Gi(e[i]);return{data:e,width:t.width,height:t.height}}else return fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Op=0,hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Os(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_c(s[o].image)):r.push(_c(s[o]))}else r=_c(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function _c(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?za.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(fe("Texture: Unable to serialize Texture."),{})}var zp=0,Mc=new et,An=class n extends Ci{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ei,s=Ei,r=Ye,o=zn,a=ei,l=In,c=n.DEFAULT_ANISOTROPY,f=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Os(),this.name="",this.source=new hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){fe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){fe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case di:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case Ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case di:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case Ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=ph;An.DEFAULT_ANISOTROPY=1;var Oh=class Oh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Te(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],f=l[4],d=l[8],h=l[1],p=l[5],u=l[9],x=l[2],m=l[6],y=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-x)<.01&&Math.abs(u-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+x)<.1&&Math.abs(u+m)<.1&&Math.abs(c+p+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(p+1)/2,w=(y+1)/2,S=(f+h)/4,g=(d+x)/4,v=(u+m)/4;return M>_&&M>w?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=S/i,r=g/i):_>w?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=S/s,r=v/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=g/r,s=v/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-u)*(m-u)+(d-x)*(d-x)+(h-f)*(h-f));return Math.abs(b)<.001&&(b=1),this.x=(m-u)/b,this.y=(d-x)/b,this.z=(h-f)/b,this.w=Math.acos((c+p+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Oh.prototype.isVector4=!0;var Se=Oh,Ba=class extends Ci{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new hr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Ba{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},no=class extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ur=class extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var cl=class cl{constructor(t,e,i,s,r,o,a,l,c,f,d,h,p,u,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,f,d,h,p,u,x,m)}set(t,e,i,s,r,o,a,l,c,f,d,h,p,u,x,m){let y=this.elements;return y[0]=t,y[4]=e,y[8]=i,y[12]=s,y[1]=r,y[5]=o,y[9]=a,y[13]=l,y[2]=c,y[6]=f,y[10]=d,y[14]=h,y[3]=p,y[7]=u,y[11]=x,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Zs.setFromMatrixColumn(t,0).length(),r=1/Zs.setFromMatrixColumn(t,1).length(),o=1/Zs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=o*f,p=o*d,u=a*f,x=a*d;e[0]=l*f,e[4]=-l*d,e[8]=c,e[1]=p+u*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=u+p*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*f,p=l*d,u=c*f,x=c*d;e[0]=h+x*a,e[4]=u*a-p,e[8]=o*c,e[1]=o*d,e[5]=o*f,e[9]=-a,e[2]=p*a-u,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*f,p=l*d,u=c*f,x=c*d;e[0]=h-x*a,e[4]=-o*d,e[8]=u+p*a,e[1]=p+u*a,e[5]=o*f,e[9]=x-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*f,p=o*d,u=a*f,x=a*d;e[0]=l*f,e[4]=u*c-p,e[8]=h*c+x,e[1]=l*d,e[5]=x*c+h,e[9]=p*c-u,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,p=o*c,u=a*l,x=a*c;e[0]=l*f,e[4]=x-h*d,e[8]=u*d+p,e[1]=d,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=p*d+u,e[10]=h-x*d}else if(t.order==="XZY"){let h=o*l,p=o*c,u=a*l,x=a*c;e[0]=l*f,e[4]=-d,e[8]=c*f,e[1]=h*d+x,e[5]=o*f,e[9]=p*d-u,e[2]=u*d-p,e[6]=a*f,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bp,t,kp)}lookAt(t,e,i){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),es.crossVectors(i,Hn),es.lengthSq()===0&&(Math.abs(i.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),es.crossVectors(i,Hn)),es.normalize(),Ko.crossVectors(Hn,es),s[0]=es.x,s[4]=Ko.x,s[8]=Hn.x,s[1]=es.y,s[5]=Ko.y,s[9]=Hn.y,s[2]=es.z,s[6]=Ko.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],d=i[5],h=i[9],p=i[13],u=i[2],x=i[6],m=i[10],y=i[14],b=i[3],M=i[7],_=i[11],w=i[15],S=s[0],g=s[4],v=s[8],R=s[12],T=s[1],O=s[5],X=s[9],F=s[13],Z=s[2],j=s[6],lt=s[10],I=s[14],D=s[3],V=s[7],K=s[11],st=s[15];return r[0]=o*S+a*T+l*Z+c*D,r[4]=o*g+a*O+l*j+c*V,r[8]=o*v+a*X+l*lt+c*K,r[12]=o*R+a*F+l*I+c*st,r[1]=f*S+d*T+h*Z+p*D,r[5]=f*g+d*O+h*j+p*V,r[9]=f*v+d*X+h*lt+p*K,r[13]=f*R+d*F+h*I+p*st,r[2]=u*S+x*T+m*Z+y*D,r[6]=u*g+x*O+m*j+y*V,r[10]=u*v+x*X+m*lt+y*K,r[14]=u*R+x*F+m*I+y*st,r[3]=b*S+M*T+_*Z+w*D,r[7]=b*g+M*O+_*j+w*V,r[11]=b*v+M*X+_*lt+w*K,r[15]=b*R+M*F+_*I+w*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],d=t[6],h=t[10],p=t[14],u=t[3],x=t[7],m=t[11],y=t[15],b=l*p-c*h,M=a*p-c*d,_=a*h-l*d,w=o*p-c*f,S=o*h-l*f,g=o*d-a*f;return e*(x*b-m*M+y*_)-i*(u*b-m*w+y*S)+s*(u*M-x*w+y*g)-r*(u*_-x*S+m*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10];return e*(o*f-a*c)-i*(r*f-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],d=t[9],h=t[10],p=t[11],u=t[12],x=t[13],m=t[14],y=t[15],b=e*a-i*o,M=e*l-s*o,_=e*c-r*o,w=i*l-s*a,S=i*c-r*a,g=s*c-r*l,v=f*x-d*u,R=f*m-h*u,T=f*y-p*u,O=d*m-h*x,X=d*y-p*x,F=h*y-p*m,Z=b*F-M*X+_*O+w*T-S*R+g*v;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/Z;return t[0]=(a*F-l*X+c*O)*j,t[1]=(s*X-i*F-r*O)*j,t[2]=(x*g-m*S+y*w)*j,t[3]=(h*S-d*g-p*w)*j,t[4]=(l*T-o*F-c*R)*j,t[5]=(e*F-s*T+r*R)*j,t[6]=(m*_-u*g-y*M)*j,t[7]=(f*g-h*_+p*M)*j,t[8]=(o*X-a*T+c*v)*j,t[9]=(i*T-e*X-r*v)*j,t[10]=(u*S-x*_+y*b)*j,t[11]=(d*_-f*S-p*b)*j,t[12]=(a*R-o*O-l*v)*j,t[13]=(e*O-i*R+s*v)*j,t[14]=(x*M-u*w-m*b)*j,t[15]=(f*w-d*M+h*b)*j,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+i,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,d=a+a,h=r*c,p=r*f,u=r*d,x=o*f,m=o*d,y=a*d,b=l*c,M=l*f,_=l*d,w=i.x,S=i.y,g=i.z;return s[0]=(1-(x+y))*w,s[1]=(p+_)*w,s[2]=(u-M)*w,s[3]=0,s[4]=(p-_)*S,s[5]=(1-(h+y))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(u+M)*g,s[9]=(m-b)*g,s[10]=(1-(h+x))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Zs.set(s[0],s[1],s[2]).length(),a=Zs.set(s[4],s[5],s[6]).length(),l=Zs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),li.copy(this);let c=1/o,f=1/a,d=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=f,li.elements[5]*=f,li.elements[6]*=f,li.elements[8]*=d,li.elements[9]*=d,li.elements[10]*=d,e.setFromRotationMatrix(li),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Jn,l=!1){let c=this.elements,f=2*r/(e-t),d=2*r/(i-s),h=(e+t)/(e-t),p=(i+s)/(i-s),u,x;if(l)u=r/(o-r),x=o*r/(o-r);else if(a===Jn)u=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===to)u=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Jn,l=!1){let c=this.elements,f=2/(e-t),d=2/(i-s),h=-(e+t)/(e-t),p=-(i+s)/(i-s),u,x;if(l)u=1/(o-r),x=o/(o-r);else if(a===Jn)u=-2/(o-r),x=-(o+r)/(o-r);else if(a===to)u=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=u,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};cl.prototype.isMatrix4=!0;var ve=cl,Zs=new et,li=new ve,Bp=new et(0,0,0),kp=new et(1,1,1),es=new et,Ko=new et,Hn=new et,Su=new ve,wu=new cn,Un=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],d=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Su,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wu.setFromEuler(this),this.setFromQuaternion(wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hp=0,Tu=new et,Js=new cn,Bi=new ve,jo=new et,Hr=new et,Vp=new et,Wp=new cn,Eu=new et(1,0,0),Au=new et(0,1,0),Ru=new et(0,0,1),Cu={type:"added"},Gp={type:"removed"},$s={type:"childadded",child:null},bc={type:"childremoved",child:null},Sc=!0,wc=!0,pi=class n extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new et,e=new Un,i=new cn,s=new et(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new ge}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=Sc,this.matrixWorldAutoUpdate=wc,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.multiply(Js),this}rotateOnWorldAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.premultiply(Js),this}rotateX(t){return this.rotateOnAxis(Eu,t)}rotateY(t){return this.rotateOnAxis(Au,t)}rotateZ(t){return this.rotateOnAxis(Ru,t)}translateOnAxis(t,e){return Tu.copy(t).applyQuaternion(this.quaternion),this.position.add(Tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eu,t)}translateY(t){return this.translateOnAxis(Au,t)}translateZ(t){return this.translateOnAxis(Ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?jo.copy(t):jo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Hr,jo,this.up):Bi.lookAt(jo,Hr,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(Bi),this.quaternion.premultiply(Js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cu),$s.child=t,this.dispatchEvent($s),$s.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gp),bc.child=t,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cu),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,Vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),d=o(t.shapes),h=o(t.skeletons),p=o(t.animations),u=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),u.length>0&&(i.nodes=u)}return i.object=s,i;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wc=t}};pi.DEFAULT_UP=new et(0,1,0);var He=class extends pi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xp={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new et,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new et),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new et,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new et,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),y=this._getHandJoint(c,x);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),p=.02,u=.005;c.inputState.pinching&&h>p+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new He;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function Tc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ae=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=En){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ce.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ce.workingColorSpace){if(t=Np(t,1),e=Te(e,0,1),i=Te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Tc(o,r,t+1/3),this.g=Tc(o,r,t),this.b=Tc(o,r,t-1/3)}return Ce.colorSpaceToWorking(this,s),this}setStyle(t,e=En){function i(r){r!==void 0&&parseFloat(r)<1&&fe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:fe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);fe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=En){let i=kf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):fe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=En){return Ce.workingToColorSpace(vn.copy(this),t),Math.round(Te(vn.r*255,0,255))*65536+Math.round(Te(vn.g*255,0,255))*256+Math.round(Te(vn.b*255,0,255))}getHexString(t=En){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(vn.copy(this),e);let i=vn.r,s=vn.g,r=vn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=f<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=En){Ce.workingToColorSpace(vn.copy(this),t);let e=vn.r,i=vn.g,s=vn.b;return t!==En?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(Ss),ci.s===0&&(ci.h=Ss.h),Ss.s===0&&(Ss.h=ci.h);let i=xc(ci.h,Ss.h,e),s=xc(ci.s,Ss.s,e),r=xc(ci.l,Ss.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Ae;Ae.NAMES=kf;var Pi=class extends pi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hi=new et,ki=new et,Ec=new et,Hi=new et,Ks=new et,js=new et,Pu=new et,Ac=new et,Rc=new et,Cc=new et,Pc=new Se,Ic=new Se,Lc=new Se,io=class n{constructor(t=new et,e=new et,i=new et){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),hi.subVectors(t,e),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){hi.subVectors(s,e),ki.subVectors(i,e),Ec.subVectors(t,e);let o=hi.dot(hi),a=hi.dot(ki),l=hi.dot(Ec),c=ki.dot(ki),f=ki.dot(Ec),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(c*l-a*f)*h,u=(o*f-a*l)*h;return r.set(1-p-u,u,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(o,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Pc.setScalar(0),Ic.setScalar(0),Lc.setScalar(0),Pc.fromBufferAttribute(t,e),Ic.fromBufferAttribute(t,i),Lc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pc,r.x),o.addScaledVector(Ic,r.y),o.addScaledVector(Lc,r.z),o}static isFrontFacing(t,e,i,s){return hi.subVectors(i,e),ki.subVectors(t,e),hi.cross(ki).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),hi.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ks.subVectors(s,i),js.subVectors(r,i),Ac.subVectors(t,i);let l=Ks.dot(Ac),c=js.dot(Ac);if(l<=0&&c<=0)return e.copy(i);Rc.subVectors(t,s);let f=Ks.dot(Rc),d=js.dot(Rc);if(f>=0&&d<=f)return e.copy(s);let h=l*d-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),e.copy(i).addScaledVector(Ks,o);Cc.subVectors(t,r);let p=Ks.dot(Cc),u=js.dot(Cc);if(u>=0&&p<=u)return e.copy(r);let x=p*c-l*u;if(x<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(i).addScaledVector(js,a);let m=f*u-p*d;if(m<=0&&d-f>=0&&p-u>=0)return Pu.subVectors(r,s),a=(d-f)/(d-f+(p-u)),e.copy(s).addScaledVector(Pu,a);let y=1/(m+x+h);return o=x*y,a=h*y,e.copy(i).addScaledVector(Ks,o).addScaledVector(js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rn=class{constructor(t=new et(1/0,1/0,1/0),e=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qo.copy(i.boundingBox)),Qo.applyMatrix4(t.matrixWorld),this.union(Qo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Vr),ta.subVectors(this.max,Vr),Qs.subVectors(t.a,Vr),tr.subVectors(t.b,Vr),er.subVectors(t.c,Vr),!Nc(qp,Qs,tr,er,ta)))return!1;ns.subVectors(tr,Qs),is.subVectors(er,tr),ws.subVectors(Qs,er);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-ws.z,ws.y,ns.z,0,-ns.x,is.z,0,-is.x,ws.z,0,-ws.x,-ns.y,ns.x,0,-is.y,is.x,0,-ws.y,ws.x,0];return Nc(e,Qs,tr,er,ta)?(ea.crossVectors(ns,is),e=[ea.x,ea.y,ea.z],Nc(e,Qs,tr,er,ta)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vi=[new et,new et,new et,new et,new et,new et,new et,new et],ui=new et,Qo=new Rn,Qs=new et,tr=new et,er=new et,ns=new et,is=new et,ws=new et,Vr=new et,ta=new et,ea=new et,Ts=new et,qp=[1,0,0,0,1,0,0,0,1];function Nc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ts.fromArray(n,r);let a=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=t.dot(Ts),c=e.dot(Ts),f=i.dot(Ts);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var en=new et,na=new Ht,Yp=0,un=class extends Ci{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Uf,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=t!==void 0?Rh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)na.fromBufferAttribute(this,e),na.applyMatrix3(t),this.setXY(e,na.x,na.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Up(t,this.array)}};var so=class extends un{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ro=class extends un{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ce=class extends un{constructor(t,e,i){super(new Float32Array(t),e,i)}},Zp=new Rn,Wr=new et,Dc=new et,$n=class{constructor(t=new et,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Zp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);let e=Wr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Wr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(Dc)),this.expandByPoint(Wr.copy(t.center).sub(Dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jp=0,Zn=new ve,Uc=new pi,nr=new et,Vn=new Rn,Gr=new Rn,wi=new et,ia=new et,sa=new et,Fe=class n extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pp(t)?ro:so)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ge().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,i){return Zn.makeTranslation(t,e,i),this.applyMatrix4(Zn),this}scale(t,e,i){return Zn.makeScale(t,e,i),this.applyMatrix4(Zn),this}lookAt(t){return Uc.lookAt(t),Uc.updateMatrix(),this.applyMatrix4(Uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(ia.addVectors(this.boundingBox.min,Vn.min),sa.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(ia),this.boundingBox.expandByPoint(sa)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(t){let i=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(ia.addVectors(Vn.min,Gr.min),sa.addVectors(Vn.max,Gr.max),Vn.expandByPoint(ia),Vn.expandByPoint(sa)):(Vn.expandByPoint(Gr.min),Vn.expandByPoint(Gr.max))}Vn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)wi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(wi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)wi.fromBufferAttribute(a,c),l&&(nr.fromBufferAttribute(t,c),wi.add(nr)),s=Math.max(s,i.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new un(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new et,l[R]=new et;let f=new et,d=new et,h=new et,p=new Ht,u=new Ht,x=new Ht,m=new et,y=new et;function b(R,T,O){c[R]=c[T]=c[O]=1,f.fromBufferAttribute(i,R),d.fromBufferAttribute(i,T),h.fromBufferAttribute(i,O),p.fromBufferAttribute(r,R),u.fromBufferAttribute(r,T),x.fromBufferAttribute(r,O),d.sub(f),h.sub(f),u.sub(p),x.sub(p);let X=1/(u.x*x.y-x.x*u.y);isFinite(X)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(h,-u.y).multiplyScalar(X),y.copy(h).multiplyScalar(u.x).addScaledVector(d,-x.x).multiplyScalar(X),a[R].add(m),a[T].add(m),a[O].add(m),l[R].add(y),l[T].add(y),l[O].add(y))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,T=M.length;R<T;++R){let O=M[R],X=O.start,F=O.count;for(let Z=X,j=Math.min(t.count,X+F);Z<j;Z+=3)b(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let _=new et,w=new et,S=new et,g=new et;function v(R){S.fromBufferAttribute(s,R),g.copy(S);let T=a[R];_.copy(T),_.sub(S.multiplyScalar(S.dot(T))).normalize(),_.lengthSq()===0&&(Math.abs(g.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(g,_).normalize()),w.crossVectors(g,T);let X=w.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,X)}for(let R=0,T=i.count;R<T;++R)c[R]&&v(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let s=new et,r=new et,o=new et,a=new et,l=new et,c=new et,f=new et,d=new et;if(t)for(let h=0,p=t.count;h<p;h+=3){let u=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),a.fromBufferAttribute(i,u),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(f),l.add(f),c.add(f),i.setXYZ(u,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)wi.fromBufferAttribute(t,e),wi.normalize(),t.setXYZ(e,wi.x,wi.y,wi.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,d=a.normalized,h=new c.constructor(l.length*f),p=0,u=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*f;for(let y=0;y<f;y++)h[u++]=c[p++]}return new un(h,f,d)}if(this.index===null)return fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,d=c.length;f<d;f++){let h=c[f],p=t(h,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];f.push(p.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],d=r[c];for(let h=0,p=d.length;h<p;h++)f.push(d[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Fc=new et,$p=new et,Kp=new ge,fi=class{constructor(t=new et(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Fc.subVectors(i,e).cross($p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Fc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Kp.getNormalMatrix(t),s=this.coplanarPoint(Fc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},jp=0,Cs=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Os(),this.name="",this.type="Material",this.blending=Qn,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rh,this.blendDst=wo,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){fe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){fe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new fi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ht().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Wi=new et,Oc=new et,ra=new et,oa=new et,pr=class{constructor(t=new et,e=new et(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wi.copy(this.origin).addScaledVector(this.direction,e),Wi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Oc.copy(t).add(e).multiplyScalar(.5),ra.copy(e).sub(t).normalize(),oa.copy(this.origin).sub(Oc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ra),a=oa.dot(this.direction),l=-oa.dot(ra),c=oa.lengthSq(),f=Math.abs(1-o*o),d,h,p,u;if(f>0)if(d=o*l-a,h=o*a-l,u=r*f,d>=0)if(h>=-u)if(h<=u){let x=1/f;d*=x,h*=x,p=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;else h<=-u?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=u?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Oc).addScaledVector(ra,h),p}intersectSphere(t,e){if(t.radius<0)return null;Wi.subVectors(t.center,this.origin);let i=Wi.dot(this.direction),s=Wi.dot(Wi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,o=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,o=(t.min.y-h.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Wi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,d=t.x-o.x,h=t.y-o.y,p=t.z-o.z,u=e.x-o.x,x=e.y-o.y,m=e.z-o.z,y=i.x-o.x,b=i.y-o.y,M=i.z-o.z,_=Math.abs(l),w=Math.abs(c),S=Math.abs(f),g,v,R,T,O,X,F,Z,j,lt,I,D;if(_>=w&&_>=S?(R=l,X=d,j=u,D=y,l>=0?(g=c,v=f,T=h,O=p,F=x,Z=m,lt=b,I=M):(g=f,v=c,T=p,O=h,F=m,Z=x,lt=M,I=b)):w>=S?(R=c,X=h,j=x,D=b,c>=0?(g=f,v=l,T=p,O=d,F=m,Z=u,lt=M,I=y):(g=l,v=f,T=d,O=p,F=u,Z=m,lt=y,I=M)):(R=f,X=p,j=m,D=M,f>=0?(g=l,v=c,T=d,O=h,F=u,Z=x,lt=y,I=b):(g=c,v=l,T=h,O=d,F=x,Z=u,lt=b,I=y)),R===0)return null;let V=g/R,K=v/R,st=1/R,ut=T-V*X,Ut=O-K*X,ot=F-V*j,Nt=Z-K*j,Ot=lt-V*D,kt=I-K*D,bt=Ot*Nt-kt*ot,B=ut*kt-Ut*Ot,at=ot*Ut-Nt*ut;if(s){if(bt<0||B<0||at<0)return null}else if((bt<0||B<0||at<0)&&(bt>0||B>0||at>0))return null;let J=bt+B+at;if(J===0)return null;let yt=st*(bt*X+B*j+at*D);return(J>0?yt<0:yt>0)?null:this.at(yt/J,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ka=class extends Cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Iu=new ve,Es=new pr,aa=new $n,Lu=new et,la=new et,ca=new et,ha=new et,Nu=new et,Du=new et,Uu=new et,ua=new Ht,fa=new Ht,da=new Ht,zc=new Se,pa=new Se,Fu=new et,ma=new et,he=class extends pi{constructor(t=new Fe,e=new ka){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){pa.setScalar(0);for(let c=0,f=o.length;c<f;c++){let d=l[c];d!==0&&(zc.fromBufferAttribute(o[c],e),a?pa.addScaledVector(zc,d):pa.addScaledVector(zc.sub(i),d))}i.add(pa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!(aa.containsPoint(Es.origin)===!1&&(Es.intersectSphere(aa,Lu)===null||Es.origin.distanceToSquared(Lu)>(t.far-t.near)**2))&&(Iu.copy(r).invert(),Es.copy(t.ray).applyMatrix4(Iu),!(i.boundingBox!==null&&Es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let u=0,x=h.length;u<x;u++){let m=h[u],y=o[m.materialIndex],b=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=b,w=M;_<w;_+=3){let S=a.getX(_),g=a.getX(_+1),v=a.getX(_+2);s=ga(this,y,t,i,c,f,d,S,g,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let u=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=u,y=x;m<y;m+=3){let b=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=ga(this,o,t,i,c,f,d,b,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let u=0,x=h.length;u<x;u++){let m=h[u],y=o[m.materialIndex],b=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=b,w=M;_<w;_+=3){let S=_,g=_+1,v=_+2;s=ga(this,y,t,i,c,f,d,S,g,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let u=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=u,y=x;m<y;m+=3){let b=m,M=m+1,_=m+2;s=ga(this,o,t,i,c,f,d,b,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Qp(n,t,e,i,s,r,o,a){let l;if(t.side===rn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===jn,a),l===null)return null;ma.copy(a),ma.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ma);return c<e.near||c>e.far?null:{distance:c,point:ma.clone(),object:n}}function ga(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,la),n.getVertexAttribute("position",l,ca),n.getVertexAttribute("position",c,ha);let f=Qp(n,t,e,i,la,ca,ha,Fu);if(f){let d=new et;io.getBarycoord(Fu,la,ca,ha,d),s&&(n.getVertexAttribute("uv",a,ua),n.getVertexAttribute("uv",l,fa),n.getVertexAttribute("uv",c,da),f.uv=new Ht().addScaledVector(ua,d.x).addScaledVector(fa,d.y).addScaledVector(da,d.z)),r&&(n.getVertexAttribute("uv1",a,ua),n.getVertexAttribute("uv1",l,fa),n.getVertexAttribute("uv1",c,da),f.uv1=new Ht().addScaledVector(ua,d.x).addScaledVector(fa,d.y).addScaledVector(da,d.z)),o&&(n.getVertexAttribute("normal",a,Nu),n.getVertexAttribute("normal",l,Du),n.getVertexAttribute("normal",c,Uu),f.normal=new et().addScaledVector(Nu,d.x).addScaledVector(Du,d.y).addScaledVector(Uu,d.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new et,materialIndex:0};io.getNormal(la,ca,ha,h.normal),f.face=h,f.barycoord=d}return f}var Xr=new Se,Ou=new Se,zu=new Se,Bu=new Se,qr=new Se,xa=new et,Bc=new $n,ku=new ve,kc=new pr,oo=class extends he{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gc,this.bindMatrix=new ve,this.bindMatrixInverse=new ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,xa),this.boundingBox.expandByPoint(xa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $n),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,xa),this.boundingSphere.expandByPoint(xa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bc.copy(this.boundingSphere),Bc.applyMatrix4(s),t.ray.intersectsSphere(Bc)!==!1&&(ku.copy(s).invert(),kc.copy(t.ray).applyMatrix4(ku),!(this.boundingBox!==null&&kc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,kc)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(qr.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,qr),i.x=qr.x,i.y=qr.y,i.z=qr.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Se,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Gc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Tf?this.bindMatrixInverse.copy(this.bindMatrix).invert():fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Ou.fromBufferAttribute(s.attributes.skinIndex,t),zu.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Xr.copy(e),e.set(0,0,0,0)):(Xr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Xr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=zu.getComponent(r);if(o!==0){let a=Ou.getComponent(r);Bu.copy(Xr).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),e.addScaledVector(Bu,o)}}return e.isVector4&&(e.w=Xr.w),e.applyMatrix4(this.bindMatrixInverse)}},mr=class extends pi{constructor(){super(),this.isBone=!0,this.type="Bone"}},Kn=class extends An{constructor(t=null,e=1,i=1,s,r,o,a,l,c=$e,f=$e,d,h){super(null,o,a,l,c,f,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hu=new ve,tm=new ve,ao=class n{constructor(t=[],e=[]){this.uuid=Os(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ve)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new ve;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:tm;Hu.multiplyMatrices(a,e[r]),Hu.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Kn(e,t,t,ei,Bn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(fe("Skeleton: No bone found with UUID:",r),o=new mr),this.bones.push(o),this.boneInverses.push(new ve().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Fn=class extends un{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ir=new ve,Vu=new ve,va=[],Wu=new Rn,em=new ve,Yr=new he,Zr=new $n,Ps=class extends he{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,em)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ir),Wu.copy(t.boundingBox).applyMatrix4(ir),this.boundingBox.union(Wu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ir),Zr.copy(t.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(Zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(i),t.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ir),Vu.multiplyMatrices(i,ir),Yr.matrixWorld=Vu,Yr.raycast(t,va);for(let o=0,a=va.length;o<a;o++){let l=va[o];l.instanceId=r,l.object=this,e.push(l)}va.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Fn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Kn(new Float32Array(s*this.count),s,this.count,Tr,Bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},As=new $n,nm=new Ht(.5,.5),ya=new et,Is=class{constructor(t=new fi,e=new fi,i=new fi,s=new fi,r=new fi,o=new fi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Jn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],d=r[5],h=r[6],p=r[7],u=r[8],x=r[9],m=r[10],y=r[11],b=r[12],M=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-o,p-f,y-u,w-b).normalize(),s[1].setComponents(c+o,p+f,y+u,w+b).normalize(),s[2].setComponents(c+a,p+d,y+x,w+M).normalize(),s[3].setComponents(c-a,p-d,y-x,w-M).normalize(),i)s[4].setComponents(l,h,m,_).normalize(),s[5].setComponents(c-l,p-h,y-m,w-_).normalize();else if(s[4].setComponents(c-l,p-h,y-m,w-_).normalize(),e===Jn)s[5].setComponents(c+l,p+h,y+m,w+_).normalize();else if(e===to)s[5].setComponents(l,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){As.center.set(0,0,0);let e=nm.distanceTo(t.center);return As.radius=.7071067811865476+e,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ya.x=s.normal.x>0?t.max.x:t.min.x,ya.y=s.normal.y>0?t.max.y:t.min.y,ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gu=new ve,Ha=class n{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Is),i[s].setFromProjectionMatrix(Gu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Is),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var lo=class extends An{constructor(t=[],e=Ji,i,s,r,o,a,l,c,f){super(t,e,i,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rs=class extends An{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qi=class extends An{constructor(t,e,i=xi,s,r,o,a=$e,l=$e,c,f=Ri,d=1){if(f!==Ri&&f!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,o,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},co=class extends qi{constructor(t,e=xi,i=Ji,s,r,o=$e,a=$e,l,c=Ri){let f={width:t,height:t,depth:1},d=[f,f,f,f,f,f];super(t,t,e,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ho=class extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},os=class n extends Fe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],d=[],h=0,p=0;u("z","y","x",-1,-1,i,e,t,o,r,0),u("z","y","x",1,-1,i,e,-t,o,r,1),u("x","z","y",1,1,t,i,e,s,o,2),u("x","z","y",1,-1,t,i,-e,s,o,3),u("x","y","z",1,-1,t,e,i,s,r,4),u("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2));function u(x,m,y,b,M,_,w,S,g,v,R){let T=_/g,O=w/v,X=_/2,F=w/2,Z=S/2,j=g+1,lt=v+1,I=0,D=0,V=new et;for(let K=0;K<lt;K++){let st=K*O-F;for(let ut=0;ut<j;ut++){let Ut=ut*T-X;V[x]=Ut*b,V[m]=st*M,V[y]=Z,c.push(V.x,V.y,V.z),V[x]=0,V[m]=0,V[y]=S>0?1:-1,f.push(V.x,V.y,V.z),d.push(ut/g),d.push(1-K/v),I+=1}}for(let K=0;K<v;K++)for(let st=0;st<g;st++){let ut=h+st+j*K,Ut=h+st+j*(K+1),ot=h+(st+1)+j*(K+1),Nt=h+(st+1)+j*K;l.push(ut,Ut,Nt),l.push(Ut,ot,Nt),D+=6}a.addGroup(p,D,R),p+=D,h+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var On=class n extends Fe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new et,f=new Ht;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let p=i+d/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[h]/t+1)/2,f.y=(o[h+1]/t+1)/2,l.push(f.x,f.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cn=class n extends Fe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],h=[],p=[],u=0,x=[],m=i/2,y=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(p,2));function b(){let _=new et,w=new et,S=0,g=(e-t)/i;for(let v=0;v<=r;v++){let R=[],T=v/r,O=T*(e-t)+t;for(let X=0;X<=s;X++){let F=X/s,Z=F*l+a,j=Math.sin(Z),lt=Math.cos(Z);w.x=O*j,w.y=-T*i+m,w.z=O*lt,d.push(w.x,w.y,w.z),_.set(j,g,lt).normalize(),h.push(_.x,_.y,_.z),p.push(F,1-T),R.push(u++)}x.push(R)}for(let v=0;v<s;v++)for(let R=0;R<r;R++){let T=x[R][v],O=x[R+1][v],X=x[R+1][v+1],F=x[R][v+1];(t>0||R!==0)&&(f.push(T,O,F),S+=3),(e>0||R!==r-1)&&(f.push(O,X,F),S+=3)}c.addGroup(y,S,0),y+=S}function M(_){let w=u,S=new Ht,g=new et,v=0,R=_===!0?t:e,T=_===!0?1:-1;for(let X=1;X<=s;X++)d.push(0,m*T,0),h.push(0,T,0),p.push(.5,.5),u++;let O=u;for(let X=0;X<=s;X++){let Z=X/s*l+a,j=Math.cos(Z),lt=Math.sin(Z);g.x=R*lt,g.y=m*T,g.z=R*j,d.push(g.x,g.y,g.z),h.push(0,T,0),S.x=j*.5+.5,S.y=lt*.5*T+.5,p.push(S.x,S.y),u++}for(let X=0;X<s;X++){let F=w+X,Z=O+X;_===!0?f.push(Z,Z+1,F):f.push(Z+1,Z,F),v+=3}c.addGroup(y,v,_===!0?1:2),y+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},as=class n extends Cn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Va=class n extends Fe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),f(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let M=new et,_=new et,w=new et;for(let S=0;S<e.length;S+=3)p(e[S+0],M),p(e[S+1],_),p(e[S+2],w),l(M,_,w,b)}function l(b,M,_,w){let S=w+1,g=[];for(let v=0;v<=S;v++){g[v]=[];let R=b.clone().lerp(_,v/S),T=M.clone().lerp(_,v/S),O=S-v;for(let X=0;X<=O;X++)X===0&&v===S?g[v][X]=R:g[v][X]=R.clone().lerp(T,X/O)}for(let v=0;v<S;v++)for(let R=0;R<2*(S-v)-1;R++){let T=Math.floor(R/2);R%2===0?(h(g[v][T+1]),h(g[v+1][T]),h(g[v][T])):(h(g[v][T+1]),h(g[v+1][T+1]),h(g[v+1][T]))}}function c(b){let M=new et;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(b),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function f(){let b=new et;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let _=m(b)/2/Math.PI+.5,w=y(b)/Math.PI+.5;o.push(_,1-w)}u(),d()}function d(){for(let b=0;b<o.length;b+=6){let M=o[b+0],_=o[b+2],w=o[b+4],S=Math.max(M,_,w),g=Math.min(M,_,w);S>.9&&g<.1&&(M<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),w<.2&&(o[b+4]+=1))}}function h(b){r.push(b.x,b.y,b.z)}function p(b,M){let _=b*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function u(){let b=new et,M=new et,_=new et,w=new et,S=new Ht,g=new Ht,v=new Ht;for(let R=0,T=0;R<r.length;R+=9,T+=6){b.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),S.set(o[T+0],o[T+1]),g.set(o[T+2],o[T+3]),v.set(o[T+4],o[T+5]),w.copy(b).add(M).add(_).divideScalar(3);let O=m(w);x(S,T+0,b,O),x(g,T+2,M,O),x(v,T+4,_,O)}}function x(b,M,_,w){w<0&&b.x===1&&(o[M]=b.x-1),_.x===0&&_.z===0&&(o[M]=w/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function y(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){fe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let f=i[s],h=i[s+1]-f,p=(o-f)/h;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ht:new et);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new et,s=[],r=[],o=[],a=new et,l=new ve;for(let p=0;p<=t;p++){let u=p/t;s[p]=this.getTangentAt(u,new et)}r[0]=new et,o[0]=new et;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let u=Math.acos(Te(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,u))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Te(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let u=1;u<=t;u++)r[u].applyMatrix4(l.makeRotationAxis(s[u],p*u)),o[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},gr=class extends Wn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ht){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*f-p*d+this.aX,c=h*d+p*f+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wa=class extends gr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,d){let h=(o-r)/c-(a-r)/(c+f)+(a-o)/f,p=(a-o)/f-(l-o)/(f+d)+(l-a)/d;h*=f,p*=f,s(o,a,h,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Xu=new et,qu=new et,Hc=new Ch,Vc=new Ch,Wc=new Ch,ls=class extends Wn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new et){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(qu.subVectors(s[0],s[1]).add(s[0]),c=qu);let d=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Xu.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Xu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(f),p);x<1e-4&&(x=1),u<1e-4&&(u=x),m<1e-4&&(m=x),Hc.initNonuniformCatmullRom(c.x,d.x,h.x,f.x,u,x,m),Vc.initNonuniformCatmullRom(c.y,d.y,h.y,f.y,u,x,m),Wc.initNonuniformCatmullRom(c.z,d.z,h.z,f.z,u,x,m)}else this.curveType==="catmullrom"&&(Hc.initCatmullRom(c.x,d.x,h.x,f.x,this.tension),Vc.initCatmullRom(c.y,d.y,h.y,f.y,this.tension),Wc.initCatmullRom(c.z,d.z,h.z,f.z,this.tension));return i.set(Hc.calc(l),Vc.calc(l),Wc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new et().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function im(n,t){let e=1-n;return e*e*t}function sm(n,t){return 2*(1-n)*n*t}function rm(n,t){return n*n*t}function $r(n,t,e,i){return im(n,t)+sm(n,e)+rm(n,i)}function om(n,t){let e=1-n;return e*e*e*t}function am(n,t){let e=1-n;return 3*e*e*n*t}function lm(n,t){return 3*(1-n)*n*n*t}function cm(n,t){return n*n*n*t}function Kr(n,t,e,i,s){return om(n,t)+am(n,e)+lm(n,i)+cm(n,s)}var uo=class extends Wn{constructor(t=new Ht,e=new Ht,i=new Ht,s=new Ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ht){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Kr(t,s.x,r.x,o.x,a.x),Kr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ga=class extends Wn{constructor(t=new et,e=new et,i=new et,s=new et){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new et){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Kr(t,s.x,r.x,o.x,a.x),Kr(t,s.y,r.y,o.y,a.y),Kr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fo=class extends Wn{constructor(t=new Ht,e=new Ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ht){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends Wn{constructor(t=new et,e=new et){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new et){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends Wn{constructor(t=new Ht,e=new Ht,i=new Ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ht){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set($r(t,s.x,r.x,o.x),$r(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yi=class extends Wn{constructor(t=new et,e=new et,i=new et){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new et){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set($r(t,s.x,r.x,o.x),$r(t,s.y,r.y,o.y),$r(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ht){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(Yu(a,l.x,c.x,f.x,d.x),Yu(a,l.y,c.y,f.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ht().fromArray(s))}return this}},qa=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:ls,CubicBezierCurve:uo,CubicBezierCurve3:Ga,EllipseCurve:gr,LineCurve:fo,LineCurve3:Xa,QuadraticBezierCurve:po,QuadraticBezierCurve3:Yi,SplineCurve:mo}),Ya=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qa[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new qa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},go=class extends Ya{constructor(t){super(),this.type="Path",this.currentPoint=new Ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new fo(this.currentPoint.clone(),new Ht(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new po(this.currentPoint.clone(),new Ht(t,e),new Ht(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new uo(this.currentPoint.clone(),new Ht(t,e),new Ht(i,s),new Ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new mo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new gr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xr=class extends go{constructor(t){super(t),this.uuid=Os(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new go().fromJSON(s))}return this}};function hm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Hf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=mm(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let f=a,d=l;for(let h=e;h<s;h+=e){let p=n[h],u=n[h+1];p<a&&(a=p),u<l&&(l=u),p>f&&(f=p),u>d&&(d=u)}c=Math.max(f-a,d-l),c=c!==0?32767/c:0}return xo(r,o,e,a,l,c,0),o}function Hf(n,t,e,i,s){let r;if(s===Em(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Zu(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Zu(o/i|0,n[o],n[o+1],r);return r&&vr(r,r.next)&&(yo(r),r=r.next),r}function Ls(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(vr(e,e.next)||Je(e.prev,e,e.next)===0)){if(yo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function xo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&_m(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?fm(n,i,s,r):um(n)){t.push(l.i,n.i,c.i),yo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=dm(Ls(n),t),xo(n,t,e,i,s,r,2)):o===2&&pm(n,t,e,i,s,r):xo(Ls(n),t,e,i,s,r,1);break}}}function um(n){let t=n.prev,e=n,i=n.next;if(Je(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,f=Math.min(s,r,o),d=Math.min(a,l,c),h=Math.max(s,r,o),p=Math.max(a,l,c),u=i.next;for(;u!==t;){if(u.x>=f&&u.x<=h&&u.y>=d&&u.y<=p&&Jr(s,a,r,l,o,c,u.x,u.y)&&Je(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function fm(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Je(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,d=r.y,h=o.y,p=Math.min(a,l,c),u=Math.min(f,d,h),x=Math.max(a,l,c),m=Math.max(f,d,h),y=Jc(p,u,t,e,i),b=Jc(x,m,t,e,i),M=n.prevZ,_=n.nextZ;for(;M&&M.z>=y&&_&&_.z<=b;){if(M.x>=p&&M.x<=x&&M.y>=u&&M.y<=m&&M!==s&&M!==o&&Jr(a,f,l,d,c,h,M.x,M.y)&&Je(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=p&&_.x<=x&&_.y>=u&&_.y<=m&&_!==s&&_!==o&&Jr(a,f,l,d,c,h,_.x,_.y)&&Je(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=y;){if(M.x>=p&&M.x<=x&&M.y>=u&&M.y<=m&&M!==s&&M!==o&&Jr(a,f,l,d,c,h,M.x,M.y)&&Je(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=b;){if(_.x>=p&&_.x<=x&&_.y>=u&&_.y<=m&&_!==s&&_!==o&&Jr(a,f,l,d,c,h,_.x,_.y)&&Je(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function dm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!vr(i,s)&&Wf(i,e,e.next,s)&&vo(i,s)&&vo(s,i)&&(t.push(i.i,e.i,s.i),yo(e),yo(e.next),e=n=s),e=e.next}while(e!==n);return Ls(e)}function pm(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sm(o,a)){let l=Gf(o,a);o=Ls(o,o.next),l=Ls(l,l.next),xo(o,t,e,i,s,r,0),xo(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function mm(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Hf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(bm(c))}s.sort(gm);for(let r=0;r<s.length;r++)e=xm(s[r],e);return e}function gm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function xm(n,t){let e=vm(n,t);if(!e)return t;let i=Gf(e,n);return Ls(i,i.next),Ls(e,e.next)}function vm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(vr(n,e))return e;do{if(vr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,f=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Vf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);vo(e,n)&&(d<f||d===f&&(e.x>o.x||e.x===o.x&&ym(o,e)))&&(o=e,f=d)}e=e.next}while(e!==a);return o}function ym(n,t){return Je(n.prev,n,t.prev)<0&&Je(t.next,n,n.next)<0}function _m(n,t,e,i){let s=n;do s.z===0&&(s.z=Jc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Mm(s)}function Mm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Jc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function bm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Vf(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Jr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Vf(n,t,e,i,s,r,o,a)}function Sm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!wm(n,t)&&(vo(n,t)&&vo(t,n)&&Tm(n,t)&&(Je(n.prev,n,t.prev)||Je(n,t.prev,t))||vr(n,t)&&Je(n.prev,n,n.next)>0&&Je(t.prev,t,t.next)>0)}function Je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function vr(n,t){return n.x===t.x&&n.y===t.y}function Wf(n,t,e,i){let s=Ma(Je(n,t,e)),r=Ma(Je(n,t,i)),o=Ma(Je(e,i,n)),a=Ma(Je(e,i,t));return!!(s!==r&&o!==a||s===0&&_a(n,e,t)||r===0&&_a(n,i,t)||o===0&&_a(e,n,i)||a===0&&_a(e,t,i))}function _a(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ma(n){return n>0?1:n<0?-1:0}function wm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Wf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function vo(n,t){return Je(n.prev,n,n.next)<0?Je(n,t,n.next)>=0&&Je(n,n.prev,t)>=0:Je(n,t,n.prev)<0||Je(n,n.next,t)<0}function Tm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Gf(n,t){let e=$c(n.i,n.x,n.y),i=$c(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Zu(n,t,e,i){let s=$c(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function yo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function $c(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Em(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Kc=class{static triangulate(t,e,i=2){return hm(t,e,i)}},Rs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Ju(t),$u(i,t);let o=t.length;e.forEach(Ju);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,$u(i,e[l]);let a=Kc.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ju(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function $u(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var _o=class n extends Fe{constructor(t=new xr([new Ht(.5,.5),new Ht(-.5,.5),new Ht(-.5,-.5),new Ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,u=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,y=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Am,M,_=!1,w,S,g,v;if(y){M=y.getSpacedPoints(f),_=!0,h=!1;let C=y.isCatmullRomCurve3?y.closed:!1;w=y.computeFrenetFrames(f,C),S=new et,g=new et,v=new et}h||(m=0,p=0,u=0,x=0);let R=a.extractPoints(c),T=R.shape,O=R.holes;!Rs.isClockWise(T)&&(T=T.reverse());for(let C=0,q=O.length;C<q;C++){let k=O[C];Rs.isClockWise(k)&&(O[C]=k.reverse())}function F(C){let k=10000000000000001e-36,ct=C[0];for(let xt=1;xt<=C.length;xt++){let _t=xt%C.length,Rt=C[_t],Ct=Rt.x-ct.x,z=Rt.y-ct.y,H=Ct*Ct+z*z,A=Math.max(Math.abs(Rt.x),Math.abs(Rt.y),Math.abs(ct.x),Math.abs(ct.y)),Q=k*A*A;if(H<=Q){C.splice(_t,1),xt--;continue}ct=Rt}}F(T),O.forEach(F);let Z=O.length,j=T;for(let C=0;C<Z;C++){let q=O[C];T=T.concat(q)}function lt(C,q,k){return q||de("ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(q,k)}let I=T.length;function D(C,q,k){let ct,xt,_t,Rt=C.x-q.x,Ct=C.y-q.y,z=k.x-C.x,H=k.y-C.y,A=Rt*Rt+Ct*Ct,Q=Rt*H-Ct*z;if(Math.abs(Q)>Number.EPSILON){let nt=Math.sqrt(A),$=Math.sqrt(z*z+H*H),U=q.x-Ct/nt,rt=q.y+Rt/nt,ft=k.x-H/$,St=k.y+z/$,P=((ft-U)*H-(St-rt)*z)/(Rt*H-Ct*z);ct=U+Rt*P-C.x,xt=rt+Ct*P-C.y;let E=ct*ct+xt*xt;if(E<=2)return new Ht(ct,xt);_t=Math.sqrt(E/2)}else{let nt=!1;Rt>Number.EPSILON?z>Number.EPSILON&&(nt=!0):Rt<-Number.EPSILON?z<-Number.EPSILON&&(nt=!0):Math.sign(Ct)===Math.sign(H)&&(nt=!0),nt?(ct=-Ct,xt=Rt,_t=Math.sqrt(A)):(ct=Rt,xt=Ct,_t=Math.sqrt(A/2))}return new Ht(ct/_t,xt/_t)}let V=[];for(let C=0,q=j.length,k=q-1,ct=C+1;C<q;C++,k++,ct++)k===q&&(k=0),ct===q&&(ct=0),V[C]=D(j[C],j[k],j[ct]);let K=[],st,ut=V.concat();for(let C=0,q=Z;C<q;C++){let k=O[C];st=[];for(let ct=0,xt=k.length,_t=xt-1,Rt=ct+1;ct<xt;ct++,_t++,Rt++)_t===xt&&(_t=0),Rt===xt&&(Rt=0),st[ct]=D(k[ct],k[_t],k[Rt]);K.push(st),ut=ut.concat(st)}let Ut;if(m===0)Ut=Rs.triangulateShape(j,O);else{let C=[],q=[];for(let k=0;k<m;k++){let ct=k/m,xt=p*Math.cos(ct*Math.PI/2),_t=u*Math.sin(ct*Math.PI/2)+x;for(let Rt=0,Ct=j.length;Rt<Ct;Rt++){let z=lt(j[Rt],V[Rt],_t);B(z.x,z.y,-xt),ct===0&&C.push(z)}for(let Rt=0,Ct=Z;Rt<Ct;Rt++){let z=O[Rt];st=K[Rt];let H=[];for(let A=0,Q=z.length;A<Q;A++){let nt=lt(z[A],st[A],_t);B(nt.x,nt.y,-xt),ct===0&&H.push(nt)}ct===0&&q.push(H)}}Ut=Rs.triangulateShape(C,q)}let ot=Ut.length,Nt=u+x;for(let C=0;C<I;C++){let q=h?lt(T[C],ut[C],Nt):T[C];_?(g.copy(w.normals[0]).multiplyScalar(q.x),S.copy(w.binormals[0]).multiplyScalar(q.y),v.copy(M[0]).add(g).add(S),B(v.x,v.y,v.z)):B(q.x,q.y,0)}for(let C=1;C<=f;C++)for(let q=0;q<I;q++){let k=h?lt(T[q],ut[q],Nt):T[q];_?(g.copy(w.normals[C]).multiplyScalar(k.x),S.copy(w.binormals[C]).multiplyScalar(k.y),v.copy(M[C]).add(g).add(S),B(v.x,v.y,v.z)):B(k.x,k.y,d/f*C)}for(let C=m-1;C>=0;C--){let q=C/m,k=p*Math.cos(q*Math.PI/2),ct=u*Math.sin(q*Math.PI/2)+x;for(let xt=0,_t=j.length;xt<_t;xt++){let Rt=lt(j[xt],V[xt],ct);B(Rt.x,Rt.y,d+k)}for(let xt=0,_t=O.length;xt<_t;xt++){let Rt=O[xt];st=K[xt];for(let Ct=0,z=Rt.length;Ct<z;Ct++){let H=lt(Rt[Ct],st[Ct],ct);_?B(H.x,H.y+M[f-1].y,M[f-1].x+k):B(H.x,H.y,d+k)}}}Ot(),kt();function Ot(){let C=s.length/3;if(h){let q=0,k=I*q;for(let ct=0;ct<ot;ct++){let xt=Ut[ct];at(xt[2]+k,xt[1]+k,xt[0]+k)}q=f+m*2,k=I*q;for(let ct=0;ct<ot;ct++){let xt=Ut[ct];at(xt[0]+k,xt[1]+k,xt[2]+k)}}else{for(let q=0;q<ot;q++){let k=Ut[q];at(k[2],k[1],k[0])}for(let q=0;q<ot;q++){let k=Ut[q];at(k[0]+I*f,k[1]+I*f,k[2]+I*f)}}i.addGroup(C,s.length/3-C,0)}function kt(){let C=s.length/3,q=0;bt(j,q),q+=j.length;for(let k=0,ct=O.length;k<ct;k++){let xt=O[k];bt(xt,q),q+=xt.length}i.addGroup(C,s.length/3-C,1)}function bt(C,q){let k=C.length;for(;--k>=0;){let ct=k,xt=k-1;xt<0&&(xt=C.length-1);for(let _t=0,Rt=f+m*2;_t<Rt;_t++){let Ct=I*_t,z=I*(_t+1),H=q+ct+Ct,A=q+xt+Ct,Q=q+xt+z,nt=q+ct+z;J(H,A,Q,nt)}}}function B(C,q,k){l.push(C),l.push(q),l.push(k)}function at(C,q,k){yt(C),yt(q),yt(k);let ct=s.length/3,xt=b.generateTopUV(i,s,ct-3,ct-2,ct-1);N(xt[0]),N(xt[1]),N(xt[2])}function J(C,q,k,ct){yt(C),yt(q),yt(ct),yt(q),yt(k),yt(ct);let xt=s.length/3,_t=b.generateSideWallUV(i,s,xt-6,xt-3,xt-2,xt-1);N(_t[0]),N(_t[1]),N(_t[3]),N(_t[1]),N(_t[2]),N(_t[3])}function yt(C){s.push(l[C*3+0]),s.push(l[C*3+1]),s.push(l[C*3+2])}function N(C){r.push(C.x),r.push(C.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Rm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new qa[s.type]().fromJSON(s)),new n(i,t.options)}},Am={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],f=t[s*3+1];return[new Ht(r,o),new Ht(a,l),new Ht(c,f)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],f=t[i*3+1],d=t[i*3+2],h=t[s*3],p=t[s*3+1],u=t[s*3+2],x=t[r*3],m=t[r*3+1],y=t[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new Ht(o,1-l),new Ht(c,1-d),new Ht(h,1-u),new Ht(x,1-y)]:[new Ht(a,1-l),new Ht(f,1-d),new Ht(p,1-u),new Ht(m,1-y)]}};function Rm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ns=class n extends Va{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},yr=class n extends Fe{constructor(t=[new Ht(0,-.5),new Ht(.5,0),new Ht(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Te(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],f=1/e,d=new et,h=new Ht,p=new et,u=new et,x=new et,m=0,y=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,y=t[b+1].y-t[b].y,p.x=y*1,p.y=-m,p.z=y*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[b+1].x-t[b].x,y=t[b+1].y-t[b].y,p.x=y*1,p.y=-m,p.z=y*0,u.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(u)}for(let b=0;b<=e;b++){let M=i+b*f*s,_=Math.sin(M),w=Math.cos(M);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*_,d.y=t[S].y,d.z=t[S].x*w,o.push(d.x,d.y,d.z),h.x=b/e,h.y=S/(t.length-1),a.push(h.x,h.y);let g=l[3*S+0]*_,v=l[3*S+1],R=l[3*S+0]*w;c.push(g,v,R)}}for(let b=0;b<e;b++)for(let M=0;M<t.length-1;M++){let _=M+b*t.length,w=_,S=_+t.length,g=_+t.length+1,v=_+1;r.push(w,S,v),r.push(g,v,S)}this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Pn=class n extends Fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,f=l+1,d=t/a,h=e/l,p=[],u=[],x=[],m=[];for(let y=0;y<f;y++){let b=y*h-o;for(let M=0;M<c;M++){let _=M*d-r;u.push(_,-b,0),x.push(0,0,1),m.push(M/a),m.push(1-y/l)}}for(let y=0;y<l;y++)for(let b=0;b<a;b++){let M=b+c*y,_=b+c*(y+1),w=b+1+c*(y+1),S=b+1+c*y;p.push(M,_,S),p.push(_,w,S)}this.setIndex(p),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},_r=class n extends Fe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],f=[],d=t,h=(e-t)/s,p=new et,u=new Ht;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let y=r+m/i*o;p.x=d*Math.cos(y),p.y=d*Math.sin(y),l.push(p.x,p.y,p.z),c.push(0,0,1),u.x=(p.x/e+1)/2,u.y=(p.y/e+1)/2,f.push(u.x,u.y)}d+=h}for(let x=0;x<s;x++){let m=x*(i+1);for(let y=0;y<i;y++){let b=y+m,M=b,_=b+i+1,w=b+i+2,S=b+1;a.push(M,_,S),a.push(_,w,S)}}this.setIndex(a),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var je=class n extends Fe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,f=[],d=new et,h=new et,p=[],u=[],x=[],m=[];for(let y=0;y<=i;y++){let b=[],M=y/i,_=o+M*a,w=t*Math.cos(_),S=Math.sqrt(t*t-w*w),g=0;y===0&&o===0?g=.5/e:y===i&&l===Math.PI&&(g=-.5/e);for(let v=0;v<=e;v++){let R=v/e,T=s+R*r;d.x=-S*Math.cos(T),d.y=w,d.z=S*Math.sin(T),u.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(R+g,1-M),b.push(c++)}f.push(b)}for(let y=0;y<i;y++)for(let b=0;b<e;b++){let M=f[y][b+1],_=f[y][b],w=f[y+1][b],S=f[y+1][b+1];(y!==0||o>0)&&p.push(M,_,S),(y!==i-1||l<Math.PI)&&p.push(_,w,S)}this.setIndex(p),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ii=class n extends Fe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],d=[],h=new et,p=new et,u=new et;for(let x=0;x<=i;x++){let m=o+x/i*a;for(let y=0;y<=s;y++){let b=y/s*r;p.x=(t+e*Math.cos(m))*Math.cos(b),p.y=(t+e*Math.cos(m))*Math.sin(b),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),h.x=t*Math.cos(b),h.y=t*Math.sin(b),u.subVectors(p,h).normalize(),f.push(u.x,u.y,u.z),d.push(y/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let y=(s+1)*x+m-1,b=(s+1)*(x-1)+m-1,M=(s+1)*(x-1)+m,_=(s+1)*x+m;l.push(y,b,_),l.push(b,M,_)}this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var mi=class n extends Fe{constructor(t=new Yi(new et(-1,-1,0),new et(-1,1,0),new et(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new et,l=new et,c=new Ht,f=new et,d=[],h=[],p=[],u=[];x(),this.setIndex(u),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(p,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),b(),y()}function m(M){f=t.getPointAt(M/e,f);let _=o.normals[M],w=o.binormals[M];for(let S=0;S<=s;S++){let g=S/s*Math.PI*2,v=Math.sin(g),R=-Math.cos(g);l.x=R*_.x+v*w.x,l.y=R*_.y+v*w.y,l.z=R*_.z+v*w.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=f.x+i*l.x,a.y=f.y+i*l.y,a.z=f.z+i*l.z,d.push(a.x,a.y,a.z)}}function y(){for(let M=1;M<=e;M++)for(let _=1;_<=s;_++){let w=(s+1)*(M-1)+(_-1),S=(s+1)*M+(_-1),g=(s+1)*M+_,v=(s+1)*(M-1)+_;u.push(w,S,v),u.push(S,g,v)}}function b(){for(let M=0;M<=e;M++)for(let _=0;_<=s;_++)c.x=M/e,c.y=_/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new qa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function zs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Ku(s))s.isRenderTargetTexture?(fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Ku(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function _n(n){let t={};for(let e=0;e<n.length;e++){let i=zs(n[e]);for(let s in i)t[s]=i[s]}return t}function Ku(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Cm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ph(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var Xf={clone:zs,merge:_n},Pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends Cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pm,this.fragmentShader=Im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=Cm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ae().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ht().fromArray(s.value);break;case"v3":this.uniforms[i].value=new et().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Se().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ge().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ve().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Za=class extends fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ja=class extends Cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$a=class extends Cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ba(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var cs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ka=class extends cs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qc,endingEnd:qc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yc:r=t,a=2*e-i;break;case Zc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Yc:o=t,l=2*i-e;break;case Zc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,u=(i-e)/(s-e),x=u*u,m=x*u,y=-h*m+2*h*x-h*u,b=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*u+1,M=(-1-p)*m+(1.5+p)*x+.5*u,_=p*m-p*x;for(let w=0;w!==a;++w)r[w]=y*o[f+w]+b*o[c+w]+M*o[l+w]+_*o[d+w];return r}},ja=class extends cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(i-e)/(s-e),d=1-f;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*f;return r}},Qa=class extends cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},tl=class extends cs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this.inTangents,d=this.outTangents;if(!f||!d){let u=(i-e)/(s-e),x=1-u;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*u;return r}let h=a*2,p=t-1;for(let u=0;u!==a;++u){let x=o[c+u],m=o[l+u],y=p*h+u*2,b=d[y],M=d[y+1],_=t*h+u*2,w=f[_],S=f[_+1],g=Nm(i,e,b,w,s);r[u]=qf(g,x,M,S,m)}return r}};function qf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Lm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Nm(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=qf(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Lm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Gn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sr(e,this.TimeBufferType),this.values=sr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:sr(t.times,Array),values:sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ba(t.settings)&&(i.settings={inTangents:sr(t.settings.inTangents,Array),outTangents:sr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new tl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case Fa:e=this.InterpolantFactoryMethodLinear;break;case Ea:e=this.InterpolantFactoryMethodSmooth;break;case Xc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return fe("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return Ea;case this.InterpolantFactoryMethodBezier:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ba(this.settings)&&(ju(this.settings.inTangents,t),ju(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ba(this.settings)&&(Qu(this.settings.inTangents,t),Qu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(de("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(de("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){de("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){de("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Lp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){de("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ea,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,h=d-i,p=d+i;for(let u=0;u!==i;++u){let x=e[d+u];if(x!==e[h+u]||x!==e[p+u]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,h=o*i;for(let p=0;p!==i;++p)e[h+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ju(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Qu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Fa;var hs=class extends Gn{constructor(t,e,i){super(t,e,i)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=jr;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};el.prototype.ValueTypeName="color";var nl=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};nl.prototype.ValueTypeName="number";var il=class extends cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Mo=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}};Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Gn{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=jr;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};sl.prototype.ValueTypeName="vector";var rl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],u=c[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yf=new rl,ol=class{constructor(t){this.manager=t!==void 0?t:Yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sa=new et,wa=new cn,Ti=new et,fs=class extends pi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sa,wa,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,wa,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Sa,wa,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,wa,Ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ss=new et,tf=new Ht,ef=new Ht,yn=class extends fs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,tf,ef),e.subVectors(ef,tf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var al=class extends fs{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var gi=class extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var rr=-90,or=1,Mr=class extends pi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(rr,or,t,e);s.layers=this.layers,this.add(s);let r=new yn(rr,or,t,e);r.layers=this.layers,this.add(r);let o=new yn(rr,or,t,e);o.layers=this.layers,this.add(o);let a=new yn(rr,or,t,e);a.layers=this.layers,this.add(a);let l=new yn(rr,or,t,e);l.layers=this.layers,this.add(l);let c=new yn(rr,or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===to)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(d,h,p),t.xr.enabled=u,i.texture.needsPMREMUpdate=!0}},ll=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ih="\\[\\]\\.:\\/",Dm=new RegExp("["+Ih+"]","g"),Lh="[^"+Ih+"]",Um="[^"+Ih.replace("\\.","")+"]",Fm=/((?:WC+[\/:])*)/.source.replace("WC",Lh),Om=/(WCOD+)?/.source.replace("WCOD",Um),zm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),Bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),km=new RegExp("^"+Fm+Om+zm+Bm+"$"),Hm=["material","materials","bones","map"],Ta=["__proto__","constructor","prototype"],jc=class{constructor(t,e,i){let s=i||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dm,"")}static parseTrackName(t){let e=km.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Hm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ta.includes(i)||Ta.includes(e.objectIndex)||Ta.includes(s)||Ta.includes(r)){de("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){de("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){de("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){de("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){de("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){de("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;de("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){de("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=jc;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var by=new Float32Array(1);var nf=new ve,bo=class{constructor(t,e,i=0,s=1/0){this.ray=new pr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):de("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return nf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nf),this}intersectObject(t,e=!0,i=[]){return Qc(t,this,i,e),i.sort(sf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Qc(t[s],this,i,e);return i.sort(sf),i}};function sf(n,t){return n.distance-t.distance}function Qc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Qc(r[o],t,e,!0)}}var zh=class zh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};zh.prototype.isMatrix2=!0;var th=zh;function Nh(n,t,e,i){let s=Vm(i);switch(e){case _h:return n*t;case Tr:return n*t/s.components*s.byteLength;case ml:return n*t/s.components*s.byteLength;case Ni:return n*t*2/s.components*s.byteLength;case gl:return n*t*2/s.components*s.byteLength;case Mh:return n*t*3/s.components*s.byteLength;case ei:return n*t*4/s.components*s.byteLength;case xl:return n*t*4/s.components*s.byteLength;case Ao:case Ro:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Co:case Po:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yl:case Ml:return Math.max(n,16)*Math.max(t,8)/4;case vl:case _l:return Math.max(n,8)*Math.max(t,8)/2;case bl:case Sl:case Tl:case El:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wl:case Io:case Al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Il:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case zl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case kl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Vl:case Wl:case Gl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Xl:case ql:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Lo:case Yl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vm(n){switch(n){case In:case gh:return{byteLength:1,components:1};case wr:case xh:case vi:return{byteLength:2,components:1};case dl:case pl:return{byteLength:2,components:4};case xi:case fl:case Bn:return{byteLength:4,components:1};case vh:case yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function md(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Gm(n){let t=new WeakMap;function e(l,c){let f=l.array,d=l.usage,h=f.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,f,d),l.onUploadCallback();let u;if(f instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)u=n.HALF_FLOAT;else if(f instanceof Uint16Array)u=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)u=n.SHORT;else if(f instanceof Uint32Array)u=n.UNSIGNED_INT;else if(f instanceof Int32Array)u=n.INT;else if(f instanceof Int8Array)u=n.BYTE;else if(f instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:u,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,f){let d=c.array,h=c.updateRanges;if(n.bindBuffer(f,l),h.length===0)n.bufferSubData(f,0,d);else{h.sort(s);let p=0;for(let u=1;u<h.length;u++){let x=h[p],m=h[u];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,h[p]=m)}h.length=p+1;for(let u=0,x=h.length;u<x;u++){let m=h[u];n.bufferSubData(f,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:r,remove:o,update:a}}var Xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qm=`#ifdef USE_ALPHAHASH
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
#endif`,Ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Km=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qm=`#ifdef USE_BATCHING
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
#endif`,t0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s0=`#ifdef USE_IRIDESCENCE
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
#endif`,r0=`#ifdef USE_BUMPMAP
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,p0=`#define PI 3.141592653589793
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
} // validated`,m0=`vec3 transformedNormal = objectNormal;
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
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_0="gl_FragColor = linearToOutputTexel( gl_FragColor );",M0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,L0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,F0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,O0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,V0=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,W0=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,G0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tg=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`#ifdef USE_MORPHTARGETS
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
#endif`,ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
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
#endif`,pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cg=`float getShadowMask() {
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
}`,Pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xg=`uniform sampler2D t2D;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`#include <common>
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
}`,Kg=`#if DEPTH_PACKING == 3200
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
}`,jg=`#define DISTANCE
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
}`,Qg=`#define DISTANCE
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`uniform float scale;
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
}`,ix=`uniform vec3 diffuse;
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
}`,sx=`#include <common>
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
}`,rx=`uniform vec3 diffuse;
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
}`,ox=`#define LAMBERT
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
}`,ax=`#define LAMBERT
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
}`,lx=`#define MATCAP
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
}`,cx=`#define MATCAP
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
}`,hx=`#define NORMAL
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
}`,ux=`#define NORMAL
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
}`,fx=`#define PHONG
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
}`,dx=`#define PHONG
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
}`,px=`#define STANDARD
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
}`,mx=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,gx=`#define TOON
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
}`,xx=`#define TOON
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
}`,vx=`uniform float size;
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
}`,yx=`uniform vec3 diffuse;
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
}`,_x=`#include <common>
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
}`,Mx=`uniform vec3 color;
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
}`,bx=`uniform float rotation;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:Xm,alphahash_pars_fragment:qm,alphamap_fragment:Ym,alphamap_pars_fragment:Zm,alphatest_fragment:Jm,alphatest_pars_fragment:$m,aomap_fragment:Km,aomap_pars_fragment:jm,batching_pars_vertex:Qm,batching_vertex:t0,begin_vertex:e0,beginnormal_vertex:n0,bsdfs:i0,iridescence_fragment:s0,bumpmap_pars_fragment:r0,clipping_planes_fragment:o0,clipping_planes_pars_fragment:a0,clipping_planes_pars_vertex:l0,clipping_planes_vertex:c0,color_fragment:h0,color_pars_fragment:u0,color_pars_vertex:f0,color_vertex:d0,common:p0,defaultnormal_vertex:m0,displacementmap_pars_vertex:g0,displacementmap_vertex:x0,emissivemap_fragment:v0,emissivemap_pars_fragment:y0,colorspace_fragment:_0,colorspace_pars_fragment:M0,envmap_fragment:b0,envmap_common_pars_fragment:S0,envmap_pars_fragment:w0,envmap_pars_vertex:T0,envmap_physical_pars_fragment:F0,envmap_vertex:E0,fog_vertex:A0,fog_pars_vertex:R0,fog_fragment:C0,fog_pars_fragment:P0,gradientmap_pars_fragment:I0,lightmap_pars_fragment:L0,lights_lambert_fragment:N0,lights_lambert_pars_fragment:D0,lights_pars_begin:U0,lights_toon_fragment:O0,lights_toon_pars_fragment:z0,lights_phong_fragment:B0,lights_phong_pars_fragment:k0,lights_physical_fragment:H0,lights_physical_pars_fragment:V0,lights_fragment_begin:W0,lights_fragment_maps:G0,lights_fragment_end:X0,lightprobes_pars_fragment:q0,logdepthbuf_fragment:Y0,logdepthbuf_pars_fragment:Z0,logdepthbuf_pars_vertex:J0,logdepthbuf_vertex:$0,map_fragment:K0,map_pars_fragment:j0,map_particle_fragment:Q0,map_particle_pars_fragment:tg,metalnessmap_fragment:eg,metalnessmap_pars_fragment:ng,morphinstance_vertex:ig,morphcolor_vertex:sg,morphnormal_vertex:rg,morphtarget_pars_vertex:og,morphtarget_vertex:ag,normal_fragment_begin:lg,normal_fragment_maps:cg,normal_pars_fragment:hg,normal_pars_vertex:ug,normal_vertex:fg,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:pg,clearcoat_normal_fragment_maps:mg,clearcoat_pars_fragment:gg,iridescence_pars_fragment:xg,opaque_fragment:vg,packing:yg,premultiplied_alpha_fragment:_g,project_vertex:Mg,dithering_fragment:bg,dithering_pars_fragment:Sg,roughnessmap_fragment:wg,roughnessmap_pars_fragment:Tg,shadowmap_pars_fragment:Eg,shadowmap_pars_vertex:Ag,shadowmap_vertex:Rg,shadowmask_pars_fragment:Cg,skinbase_vertex:Pg,skinning_pars_vertex:Ig,skinning_vertex:Lg,skinnormal_vertex:Ng,specularmap_fragment:Dg,specularmap_pars_fragment:Ug,tonemapping_fragment:Fg,tonemapping_pars_fragment:Og,transmission_fragment:zg,transmission_pars_fragment:Bg,uv_pars_fragment:kg,uv_pars_vertex:Hg,uv_vertex:Vg,worldpos_vertex:Wg,background_vert:Gg,background_frag:Xg,backgroundCube_vert:qg,backgroundCube_frag:Yg,cube_vert:Zg,cube_frag:Jg,depth_vert:$g,depth_frag:Kg,distance_vert:jg,distance_frag:Qg,equirect_vert:tx,equirect_frag:ex,linedashed_vert:nx,linedashed_frag:ix,meshbasic_vert:sx,meshbasic_frag:rx,meshlambert_vert:ox,meshlambert_frag:ax,meshmatcap_vert:lx,meshmatcap_frag:cx,meshnormal_vert:hx,meshnormal_frag:ux,meshphong_vert:fx,meshphong_frag:dx,meshphysical_vert:px,meshphysical_frag:mx,meshtoon_vert:gx,meshtoon_frag:xx,points_vert:vx,points_frag:yx,shadow_vert:_x,shadow_frag:Mx,sprite_vert:bx,sprite_frag:Sx},Uo=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new lo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new os(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:Ds});r.uniforms.tEquirect.value=e;let o=new he(s,r),a=e.minFilter;return e.minFilter===zn&&(e.minFilter=Ye),new Mr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Kl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new he(new os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ji||t.mapping===ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jl(n,t,e){return new Uo(n,{minFilter:zn,generateMipmaps:t,type:vi,colorSpace:Xi,depthBuffer:e})}function Rr(n,t,e){return new fn({name:n,uniforms:t,vertexShader:we.cube_vert,fragmentShader:e,side:rn,blending:Ds,depthTest:!1,depthWrite:!1})}function Zf(n){return Rr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Jf(n){return Rr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wx=256,$f=256,Tx=512,Hh=class{constructor(t){this._cubeMapGenerator=new Kl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Zl(6/r),16),wx),a=Math.min(2*o,$f),l=2/a,c=2/o,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=jl(o,!1,!1),i.texture.minFilter=Ye);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ex());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(d.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ji||t.mapping===ds?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Zl(s),$f),Tx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ex(){return Rr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var jt={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Ui={basic:{uniforms:_n([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:_n([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:_n([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:_n([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:_n([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new Ae(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:_n([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:_n([jt.points,jt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:_n([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:_n([jt.common,jt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:_n([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:_n([jt.sprite,jt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:_n([jt.common,jt.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:_n([jt.lights,jt.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Ui.physical={uniforms:_n([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var Jl={r:0,b:0,g:0},Ax=new ve,gd=new ge;gd.set(-1,0,0,0,1,0,0,0,1);function Rx(n,t,e,i,s,r){let o=new Ae(0),a=s===!0?0:1,l,c,f=null,d=0,h=null,p=new WeakMap,u=null;function x(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let g=S.mapping;(g===Ji||g===ds||g===To||g===Eo)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=t.get(S)}return S}function m(w){let S=w.background,g=p.get(w);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(w,g));let v=w.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==v){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;u===null&&(u=new Hh(n)),g.renderTarget=u.fromTexture(S,v,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=v}return g.renderTarget.texture}function y(w){let S=!1,g=x(w);g===null?M(o,a):g&&g.isColor&&(M(g,1),S=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(w,S){let g=x(S);g&&g.isCubeTexture?(c===void 0&&(c=new he(new os(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:zs(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gd),c.material.toneMapped=Ce.getTransfer(g.colorSpace)!==Ue,(f!==g||d!==g.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=g,d=g.version,h=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new he(new Pn(2,2),new fn({name:"BackgroundMaterial",uniforms:zs(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(g.colorSpace)!==Ue,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||d!==g.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=g,d=g.version,h=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,S){w.getRGB(Jl,Ph(n)),e.buffers.color.setClear(Jl.r,Jl.g,Jl.b,S,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),a=S,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,M(o,a)},render:y,addToRenderList:b,dispose:_}}function Cx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(O,X,F,Z,j){let lt=!1,I=d(O,Z,F,X);r!==I&&(r=I,c(r.object)),lt=p(O,Z,F,j),lt&&u(O,Z,F,j),j!==null&&t.update(j,n.ELEMENT_ARRAY_BUFFER),(lt||o)&&(o=!1,_(O,X,F,Z),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function f(O){return n.deleteVertexArray(O)}function d(O,X,F,Z){let j=Z.wireframe===!0,lt=i[X.id];lt===void 0&&(lt={},i[X.id]=lt);let I=O.isInstancedMesh===!0?O.id:0,D=lt[I];D===void 0&&(D={},lt[I]=D);let V=D[F.id];V===void 0&&(V={},D[F.id]=V);let K=V[j];return K===void 0&&(K=h(l()),V[j]=K),K}function h(O){let X=[],F=[],Z=[];for(let j=0;j<e;j++)X[j]=0,F[j]=0,Z[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:F,attributeDivisors:Z,object:O,attributes:{},index:null}}function p(O,X,F,Z){let j=r.attributes,lt=X.attributes,I=0,D=F.getAttributes();for(let V in D)if(D[V].location>=0){let st=j[V],ut=lt[V];if(ut===void 0&&(V==="instanceMatrix"&&O.instanceMatrix&&(ut=O.instanceMatrix),V==="instanceColor"&&O.instanceColor&&(ut=O.instanceColor)),st===void 0||st.attribute!==ut||ut&&st.data!==ut.data)return!0;I++}return r.attributesNum!==I||r.index!==Z}function u(O,X,F,Z){let j={},lt=X.attributes,I=0,D=F.getAttributes();for(let V in D)if(D[V].location>=0){let st=lt[V];st===void 0&&(V==="instanceMatrix"&&O.instanceMatrix&&(st=O.instanceMatrix),V==="instanceColor"&&O.instanceColor&&(st=O.instanceColor));let ut={};ut.attribute=st,st&&st.data&&(ut.data=st.data),j[V]=ut,I++}r.attributes=j,r.attributesNum=I,r.index=Z}function x(){let O=r.newAttributes;for(let X=0,F=O.length;X<F;X++)O[X]=0}function m(O){y(O,0)}function y(O,X){let F=r.newAttributes,Z=r.enabledAttributes,j=r.attributeDivisors;F[O]=1,Z[O]===0&&(n.enableVertexAttribArray(O),Z[O]=1),j[O]!==X&&(n.vertexAttribDivisor(O,X),j[O]=X)}function b(){let O=r.newAttributes,X=r.enabledAttributes;for(let F=0,Z=X.length;F<Z;F++)X[F]!==O[F]&&(n.disableVertexAttribArray(F),X[F]=0)}function M(O,X,F,Z,j,lt,I){I===!0?n.vertexAttribIPointer(O,X,F,j,lt):n.vertexAttribPointer(O,X,F,Z,j,lt)}function _(O,X,F,Z){x();let j=Z.attributes,lt=F.getAttributes(),I=X.defaultAttributeValues;for(let D in lt){let V=lt[D];if(V.location>=0){let K=j[D];if(K===void 0&&(D==="instanceMatrix"&&O.instanceMatrix&&(K=O.instanceMatrix),D==="instanceColor"&&O.instanceColor&&(K=O.instanceColor)),K!==void 0){let st=K.normalized,ut=K.itemSize,Ut=t.get(K);if(Ut===void 0)continue;let ot=Ut.buffer,Nt=Ut.type,Ot=Ut.bytesPerElement,kt=Nt===n.INT||Nt===n.UNSIGNED_INT||K.gpuType===fl;if(K.isInterleavedBufferAttribute){let bt=K.data,B=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,at=K.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let J=0;J<V.locationSize;J++)y(V.location+J,bt.meshPerAttribute);O.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let J=0;J<V.locationSize;J++)m(V.location+J);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let J=0;J<V.locationSize;J++)M(V.location+J,ut/V.locationSize,Nt,st,B*Ot,(at+ut/V.locationSize*J)*Ot,kt)}else{if(K.isInstancedBufferAttribute){for(let bt=0;bt<V.locationSize;bt++)y(V.location+bt,K.meshPerAttribute);O.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let bt=0;bt<V.locationSize;bt++)m(V.location+bt);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let bt=0;bt<V.locationSize;bt++)M(V.location+bt,ut/V.locationSize,Nt,st,ut*Ot,ut/V.locationSize*bt*Ot,kt)}}else if(I!==void 0){let st=I[D];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(V.location,st);break;case 3:n.vertexAttrib3fv(V.location,st);break;case 4:n.vertexAttrib4fv(V.location,st);break;default:n.vertexAttrib1fv(V.location,st)}}}}b()}function w(){R();for(let O in i){let X=i[O];for(let F in X){let Z=X[F];for(let j in Z){let lt=Z[j];for(let I in lt)f(lt[I].object),delete lt[I];delete Z[j]}}delete i[O]}}function S(O){if(i[O.id]===void 0)return;let X=i[O.id];for(let F in X){let Z=X[F];for(let j in Z){let lt=Z[j];for(let I in lt)f(lt[I].object),delete lt[I];delete Z[j]}}delete i[O.id]}function g(O){for(let X in i){let F=i[X];for(let Z in F){let j=F[Z];if(j[O.id]===void 0)continue;let lt=j[O.id];for(let I in lt)f(lt[I].object),delete lt[I];delete j[O.id]}}}function v(O){for(let X in i){let F=i[X],Z=O.isInstancedMesh===!0?O.id:0,j=F[Z];if(j!==void 0){for(let lt in j){let I=j[lt];for(let D in I)f(I[D].object),delete I[D];delete j[lt]}delete F[Z],Object.keys(F).length===0&&delete i[X]}}}function R(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function Px(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),e.update(c,i,f))}function a(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let h=0;for(let p=0;p<f;p++)h+=c[p];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ix(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==ei&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let v=g===vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==In&&g!==Bn&&!v&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(fe("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:u,maxTextureSize:x,maxCubemapSize:m,maxAttributes:y,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:_,maxSamples:w,samples:S}}function Lx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new fi,a=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||i!==0||s;return s=h,i=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=f(d,h,0)},this.setState=function(d,h,p){let u=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,y=n.get(d);if(!s||u===null||u.length===0||r&&!m)r?f(null):c();else{let b=r?0:i,M=b*4,_=y.clippingState||null;l.value=_,_=f(u,h,M,p);for(let w=0;w!==M;++w)_[w]=e[w];y.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(d,h,p,u){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,u!==!0||m===null){let y=p+x*4,b=h.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<y)&&(m=new Float32Array(y));for(let M=0,_=p;M!==x;++M,_+=4)o.copy(d[M]).applyMatrix4(b,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Kf=256,Nx=3,Dx=20,xd=256,vd=16,Ux=3,Fx=new et,Ox=new Ae,Ql=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Fx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,u=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Ox));let m=new Mr(i,s,f);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=u,t.background=x,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Kf,Zl(t))}_fromTexture(t,e){t.mapping===Ji||t.mapping===ds?this._setSize(t.image.length===0?Kf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=jl(t,!1,!1),i=Math.log2(t)-Nx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=jl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zx(),this._integrationMaterial=Bx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/vd);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Ux)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(xd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=kx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function zx(){return Rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Bx(){return Rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function kx(){return Rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Hx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,p=!1){return h==null?null:p?o(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===To||p===Eo)if(t.has(h)){let u=t.get(h).texture;return a(u,h.mapping)}else{let u=h.image;if(u&&u.height>0){let x=new Uo(u.height);return x.fromEquirectangularTexture(n,h),t.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,u=p===To||p===Eo,x=p===Ji||p===ds;if(u||x){let m=e.get(h),y=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==y)return i===null&&(i=new Ql(n)),m=u?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let b=h.image;return u&&b&&b.height>0||x&&b&&l(b)?(i===null&&(i=new Ql(n)),m=u?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function a(h,p){return p===To?h.mapping=Ji:p===Eo&&(h.mapping=ds),h}function l(h){let p=0,u=6;for(let x=0;x<u;x++)h[x]!==void 0&&p++;return p===u}function c(h){let p=h.target;p.removeEventListener("dispose",c);let u=t.get(p);u!==void 0&&(t.delete(p),u.dispose())}function f(h){let p=h.target;p.removeEventListener("dispose",f);let u=e.get(p);u!==void 0&&(e.delete(p),u.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Vx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ai("WebGLRenderer: "+i+" extension not supported."),s}}}function Wx(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(u=>delete s[u]);function a(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete s[u.id],o.unregister(u);let x=r.get(u);x&&(t.remove(x),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function c(u,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function f(u){let x=u.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function d(u){let x=u.index,m=u.attributes.position,y=0;if(m===void 0)return;let b=x!==null?x.count:m.count-1,M=m.count>=65535?ro:so,_=new M(Math.ceil(b/3)*6,1),w=_.array;if(x!==null){let g=x.array;y=x.version;for(let v=0,R=0;v<b;v+=3){let T=g[v+0],O=g[v+1],X=g[v+2];w[R++]=T,w[R++]=O,w[R++]=O,w[R++]=X,w[R++]=X,w[R++]=T}}else{y=m.version;for(let g=0,v=0;g<b;g+=3){let R=g+0,T=g+1,O=g+2;w[v++]=R,w[v++]=T,w[v++]=T,w[v++]=O,w[v++]=O,w[v++]=R}}_.version=y;let S=r.get(u);S&&t.remove(S),r.set(u,_)}function h(u){let x=r.get(u);if(x){let m=u.index;m!==null&&x.version<m.version&&d(u)}else d(u);return r.get(u)}function p(){for(let u in s){let x=s[u].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:h,dispose:p}}function Gx(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*o),e.update(h,i,1)}function c(d,h,p){p!==0&&(n.drawElementsInstanced(i,h,r,d*o,p),e.update(h,i,p))}function f(d,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,p);let x=0;for(let m=0;m<p;m++)x+=h[m];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Xx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:de("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function qx(n,t,e){let i=new WeakMap,s=new Se;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0,h=i.get(a);if(h===void 0||h.count!==d){let R=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,u=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;p===!0&&(M=1),u===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*w*4*d),g=new no(S,_,w,d);g.type=Bn,g.needsUpdate=!0;let v=M*4;for(let T=0;T<d;T++){let O=m[T],X=y[T],F=b[T],Z=_*w*4*T;for(let j=0;j<O.count;j++){let lt=j*v;p===!0&&(s.fromBufferAttribute(O,j),S[Z+lt+0]=s.x,S[Z+lt+1]=s.y,S[Z+lt+2]=s.z,S[Z+lt+3]=0),u===!0&&(s.fromBufferAttribute(X,j),S[Z+lt+4]=s.x,S[Z+lt+5]=s.y,S[Z+lt+6]=s.z,S[Z+lt+7]=0),x===!0&&(s.fromBufferAttribute(F,j),S[Z+lt+8]=s.x,S[Z+lt+9]=s.y,S[Z+lt+10]=s.z,S[Z+lt+11]=F.itemSize===4?s.w:1)}}h={count:d,texture:g,size:new Ht(_,w)},i.set(a,h),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let u=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",u),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Yx(n,t,e,i,s){let r=new WeakMap;function o(c){let f=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return h}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var Zx={[ah]:"LINEAR_TONE_MAPPING",[lh]:"REINHARD_TONE_MAPPING",[ch]:"CINEON_TONE_MAPPING",[hh]:"ACES_FILMIC_TONE_MAPPING",[fh]:"AGX_TONE_MAPPING",[dh]:"NEUTRAL_TONE_MAPPING",[uh]:"CUSTOM_TONE_MAPPING"};function Jx(n,t,e,i,s,r){let o=new hn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new Fe;f.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ce([0,2,0,0,2,0],2));let d=new Za({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new he(f,d),p=new al(-1,1,1,-1,0,1),u=null,x=null,m=!1,y,b=null,M=[],_=!1,w=performance.now();this.setSize=function(S,g){o.setSize(S,g),a!==null&&a.setSize(S,g),l!==null&&l.setSize(S,g);for(let v=0;v<M.length;v++){let R=M[v];R.setSize&&R.setSize(S,g)}},this.setEffects=function(S){M=S,_=M.length>0&&M[0].isRenderPass===!0;let g=o.width,v=o.height;M.length>0&&a===null&&(a=new hn(g,v,{type:vi,depthBuffer:!1,stencilBuffer:!1}),l=new hn(g,v,{type:vi,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&M.some(T=>T.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new qi(g,v),r===!0&&(c.format=Li,c.type=Fs)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let T=0;T<M.length;T++){let O=M[T];O.setSize&&O.setSize(g,v),R&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(S,g){if(m||S.toneMapping===ti&&M.length===0)return!1;if(b=g,g!==null){let v=g.width,R=g.height;(o.width!==v||o.height!==R)&&this.setSize(v,R)}return _===!1&&S.setRenderTarget(o),y=S.toneMapping,S.toneMapping=ti,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=y,m=!0;let g=performance.now(),v=(g-w)/1e3;w=g;let R=o,T=a;for(let O=0;O<M.length;O++){let X=M[O];X.enabled!==!1&&(X.render(S,T,R,v),X.needsSwap!==!1&&(R=T,T=T===a?l:a))}if(u!==S.outputColorSpace||x!==S.toneMapping){u=S.outputColorSpace,x=S.toneMapping,d.defines={},Ce.getTransfer(u)===Ue&&(d.defines.SRGB_TRANSFER="");let O=Zx[x];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(b),S.render(h,p),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),d.dispose()}}var yd=new An,_d=new qi(1,1),Md=new co(1),bd=new no,Sd=new ur,wd=new lo,jf=[],Qf=[],td=new Float32Array(16),ed=new Float32Array(9),nd=new Float32Array(4);function Cr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=jf[s];if(r===void 0&&(r=new Float32Array(s),jf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function on(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function an(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ec(n,t){let e=Qf[t];e===void 0&&(e=new Int32Array(t),Qf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function $x(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2fv(this.addr,t),an(e,t)}}function jx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;n.uniform3fv(this.addr,t),an(e,t)}}function Qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4fv(this.addr,t),an(e,t)}}function tv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;nd.set(i),n.uniformMatrix2fv(this.addr,!1,nd),an(e,i)}}function ev(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;ed.set(i),n.uniformMatrix3fv(this.addr,!1,ed),an(e,i)}}function nv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;td.set(i),n.uniformMatrix4fv(this.addr,!1,td),an(e,i)}}function iv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2iv(this.addr,t),an(e,t)}}function rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3iv(this.addr,t),an(e,t)}}function ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4iv(this.addr,t),an(e,t)}}function av(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2uiv(this.addr,t),an(e,t)}}function cv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3uiv(this.addr,t),an(e,t)}}function hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4uiv(this.addr,t),an(e,t)}}function nc(n){return n.version===0&&(n.compareFunction=Th,n.needsUpdate=!0),n}function uv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=nc(_d):r=yd,e.setTexture2D(t||r,s)}function fv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Sd,s)}function dv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=nc(Md):r=wd,e.setTextureCube(t||r,s)}function pv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||bd,s)}function mv(n){switch(n){case 5126:return $x;case 35664:return Kx;case 35665:return jx;case 35666:return Qx;case 35674:return tv;case 35675:return ev;case 35676:return nv;case 5124:case 35670:return iv;case 35667:case 35671:return sv;case 35668:case 35672:return rv;case 35669:case 35673:return ov;case 5125:return av;case 36294:return lv;case 36295:return cv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return pv}}function gv(n,t){n.uniform1fv(this.addr,t)}function xv(n,t){let e=Cr(t,this.size,2);n.uniform2fv(this.addr,e)}function vv(n,t){let e=Cr(t,this.size,3);n.uniform3fv(this.addr,e)}function yv(n,t){let e=Cr(t,this.size,4);n.uniform4fv(this.addr,e)}function _v(n,t){let e=Cr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Mv(n,t){let e=Cr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function bv(n,t){let e=Cr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Sv(n,t){n.uniform1iv(this.addr,t)}function wv(n,t){n.uniform2iv(this.addr,t)}function Tv(n,t){n.uniform3iv(this.addr,t)}function Ev(n,t){n.uniform4iv(this.addr,t)}function Av(n,t){n.uniform1uiv(this.addr,t)}function Rv(n,t){n.uniform2uiv(this.addr,t)}function Cv(n,t){n.uniform3uiv(this.addr,t)}function Pv(n,t){n.uniform4uiv(this.addr,t)}function Iv(n,t,e){let i=this.cache,s=t.length,r=ec(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=nc(_d):o=yd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Lv(n,t,e){let i=this.cache,s=t.length,r=ec(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Sd,r[o])}function Nv(n,t,e){let i=this.cache,s=t.length,r=ec(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=nc(Md):o=wd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Dv(n,t,e){let i=this.cache,s=t.length,r=ec(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||bd,r[o])}function Uv(n){switch(n){case 5126:return gv;case 35664:return xv;case 35665:return vv;case 35666:return yv;case 35674:return _v;case 35675:return Mv;case 35676:return bv;case 5124:case 35670:return Sv;case 35667:case 35671:return wv;case 35668:case 35672:return Tv;case 35669:case 35673:return Ev;case 5125:return Av;case 36294:return Rv;case 36295:return Cv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return Dv}}var Vh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=mv(e.type)}},Wh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Uv(e.type)}},Gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Bh=/(\w+)(\])?(\[|\.)?/g;function id(n,t){n.seq.push(t),n.map[t.id]=t}function Fv(n,t,e){let i=n.name,s=i.length;for(Bh.lastIndex=0;;){let r=Bh.exec(i),o=Bh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){id(e,c===void 0?new Vh(a,n,t):new Wh(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new Gh(a),id(e,d)),e=d}}}var Ar=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Fv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function sd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ov=37297,zv=0;function Bv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var rd=new ge;function kv(n){Ce._getMatrix(rd,Ce.workingColorSpace,n);let t=`mat3( ${rd.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(n)){case Qr:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return fe("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function od(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Bv(n.getShaderSource(t),a)}else return r}function Hv(n,t){let e=kv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vv={[ah]:"Linear",[lh]:"Reinhard",[ch]:"Cineon",[hh]:"ACESFilmic",[fh]:"AgX",[dh]:"Neutral",[uh]:"Custom"};function Wv(n,t){let e=Vv[t];return e===void 0?(fe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $l=new et;function Gv(){Ce.getLuminanceCoefficients($l);let n=$l.x.toFixed(4),t=$l.y.toFixed(4),e=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function qv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Yv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Do(n){return n!==""}function ad(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ld(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xh(n){return n.replace(Zv,Jv)}function Jv(n,t){let e=we[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xh(e)}var $v=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(n){return n.replace($v,Kv)}function Kv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hd(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var jv={[So]:"SHADOWMAP_TYPE_PCF",[br]:"SHADOWMAP_TYPE_VSM"};function Qv(n){return jv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var t1={[ds]:"ENVMAP_MODE_REFRACTION"};function e1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":t1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var n1={[oh]:"ENVMAP_BLENDING_MULTIPLY",[Sf]:"ENVMAP_BLENDING_MIX",[wf]:"ENVMAP_BLENDING_ADD"};function i1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":n1[n.combine]||"ENVMAP_BLENDING_NONE"}function s1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Qv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=e1(e),d=i1(e),h=Xv(e),p=qv(r),u=s.createProgram(),x,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Do).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Do).join(`
`),m.length>0&&(m+=`
`)):(x=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),m=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?we.tonemapping_pars_fragment:"",e.toneMapping!==ti?Wv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,Hv("linearToOutputTexel",e.outputColorSpace),Gv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Do).join(`
`)),o=Xh(o),o=ad(o,e),o=ld(o,e),a=Xh(a),a=ad(a,e),a=ld(a,e),o=cd(o),a=cd(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=y+x+o,M=y+m+a,_=sd(s,s.VERTEX_SHADER,b),w=sd(s,s.FRAGMENT_SHADER,M);s.attachShader(u,_),s.attachShader(u,w),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function S(T){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(u)||"",X=s.getShaderInfoLog(_)||"",F=s.getShaderInfoLog(w)||"",Z=O.trim(),j=X.trim(),lt=F.trim(),I=!0,D=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,u,_,w);else{let V=od(s,_,"vertex"),K=od(s,w,"fragment");de("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+Z+`
`+V+`
`+K)}else Z!==""?fe("WebGLProgram: Program Info Log:",Z):(j===""||lt==="")&&(D=!1);D&&(T.diagnostics={runnable:I,programLog:Z,vertexShader:{log:j,prefix:x},fragmentShader:{log:lt,prefix:m}})}s.deleteShader(_),s.deleteShader(w),g=new Ar(s,u),v=Yv(s,u)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(u,Ov)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zv++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=_,this.fragmentShader=w,this}var r1=0,qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Yh(t),e.set(t,i)),i}},Yh=class{constructor(t){this.id=r1++,this.code=t,this.usedTimes=0}};function o1(n){return n===Ni||n===Io||n===Lo}function a1(n,t,e,i,s,r){let o=new fr,a=new qh,l=new Set,c=[],f=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function u(g,v,R,T,O,X){let F=T.fog,Z=O.geometry,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,lt=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,I=t.get(g.envMap||j,lt),D=h[g.type],V=i.precision;g.precision!==null&&(V=i.getMaxPrecision(g.precision),V!==g.precision&&fe("WebGLProgram.getParameters:",g.precision,"not supported, using",V,"instead."));let K=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,st=K!==void 0?K.length:0,ut=0;Z.morphAttributes.position!==void 0&&(ut=1),Z.morphAttributes.normal!==void 0&&(ut=2),Z.morphAttributes.color!==void 0&&(ut=3);let Ut,ot,Nt,Ot;if(D){let Kt=Ui[D];Ut=Kt.vertexShader,ot=Kt.fragmentShader}else{Ut=g.vertexShader,ot=g.fragmentShader;let Kt=a.getVertexShaderStage(g),be=a.getFragmentShaderStage(g);a.update(g,Kt,be),Nt=Kt.id,Ot=be.id}let kt=n.getRenderTarget(),bt=n.state.buffers.depth.getReversed(),B=O.isInstancedMesh===!0,at=O.isBatchedMesh===!0,J=!!g.map,yt=!!g.matcap,N=!!I,C=N&&I.isPMREMTexture===!0,q=!!g.aoMap,k=!!g.lightMap,ct=!!g.bumpMap&&g.wireframe===!1,xt=!!g.normalMap,_t=!!g.displacementMap,Rt=!!g.emissiveMap,Ct=!!g.metalnessMap,z=!!g.roughnessMap,H=g.anisotropy>0,A=g.clearcoat>0,Q=g.diffuseRoughness>0,nt=g.dispersion>0,$=g.retroreflectivity>0,U=g.iridescence>0,rt=g.sheen>0,ft=g.transmission>0,St=H&&!!g.anisotropyMap,P=A&&!!g.clearcoatMap,E=A&&!!g.clearcoatNormalMap,G=A&&!!g.clearcoatRoughnessMap,pt=Q&&!!g.diffuseRoughnessMap,mt=U&&!!g.iridescenceMap,Pt=U&&!!g.iridescenceThicknessMap,Lt=rt&&!!g.sheenColorMap,Mt=rt&&!!g.sheenRoughnessMap,Et=!!g.specularMap,Gt=!!g.specularColorMap,ne=!!g.specularIntensityMap,Y=ft&&!!g.transmissionMap,At=ft&&!!g.thicknessMap,zt=!!g.gradientMap,Vt=!!g.alphaMap,Zt=g.alphaTest>0,$t=!!g.alphaHash,pe=!!g.extensions,Bt=ti;g.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(Bt=n.toneMapping);let Me=C?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,ae={shaderID:D,shaderType:g.type,shaderName:g.name,vertexShader:Ut,fragmentShader:ot,defines:g.defines,customVertexShaderID:Nt,customFragmentShaderID:Ot,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:V,batching:at,batchingColor:at&&O._colorsTexture!==null,instancing:B,instancingColor:B&&O.instanceColor!==null,instancingMorph:B&&O.morphTexture!==null,outputColorSpace:kt===null?n.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:J,matcap:yt,envMap:N,envMapMode:N&&I.mapping,envMapPMREM:C,envMapMaxLod:C?Me.length-1:null,envMapSize:C?Me[0].width:null,aoMap:q,lightMap:k,bumpMap:ct,normalMap:xt,displacementMap:_t,emissiveMap:Rt,normalMapObjectSpace:xt&&g.normalMapType===Rf,normalMapTangentSpace:xt&&g.normalMapType===bh,packedNormalMap:xt&&g.normalMapType===bh&&o1(g.normalMap.format),metalnessMap:Ct,roughnessMap:z,anisotropy:H,anisotropyMap:St,clearcoat:A,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:Q,diffuseRoughnessMap:pt,dispersion:nt,retroreflection:$,iridescence:U,iridescenceMap:mt,iridescenceThicknessMap:Pt,sheen:rt,sheenColorMap:Lt,sheenRoughnessMap:Mt,specularMap:Et,specularColorMap:Gt,specularIntensityMap:ne,transmission:ft,transmissionMap:Y,thicknessMap:At,gradientMap:zt,opaque:g.transparent===!1&&g.blending===Qn&&g.alphaToCoverage===!1,alphaMap:Vt,alphaTest:Zt,alphaHash:$t,combine:g.combine,mapUv:J&&p(g.map.channel),aoMapUv:q&&p(g.aoMap.channel),lightMapUv:k&&p(g.lightMap.channel),bumpMapUv:ct&&p(g.bumpMap.channel),normalMapUv:xt&&p(g.normalMap.channel),displacementMapUv:_t&&p(g.displacementMap.channel),emissiveMapUv:Rt&&p(g.emissiveMap.channel),metalnessMapUv:Ct&&p(g.metalnessMap.channel),roughnessMapUv:z&&p(g.roughnessMap.channel),anisotropyMapUv:St&&p(g.anisotropyMap.channel),clearcoatMapUv:P&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&p(g.sheenRoughnessMap.channel),specularMapUv:Et&&p(g.specularMap.channel),specularColorMapUv:Gt&&p(g.specularColorMap.channel),specularIntensityMapUv:ne&&p(g.specularIntensityMap.channel),transmissionMapUv:Y&&p(g.transmissionMap.channel),thicknessMapUv:At&&p(g.thicknessMap.channel),alphaMapUv:Vt&&p(g.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(xt||H),vertexNormals:!!Z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Z.attributes.uv&&(J||Vt),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||Z.attributes.normal===void 0&&xt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:bt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ut,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(Kt=>Kt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Bt,decodeVideoTexture:J&&g.map.isVideoTexture===!0&&Ce.getTransfer(g.map.colorSpace)===Ue,decodeVideoTextureEmissive:Rt&&g.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(g.emissiveMap.colorSpace)===Ue,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Qe,flipSided:g.side===rn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:pe&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&g.extensions.multiDraw===!0||at)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function x(g){let v=[];if(g.shaderID?v.push(g.shaderID):(v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)v.push(R),v.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(m(v,g),y(v,g)),v.push(g.customProgramCacheKey),v.join()}function m(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapPMREM),g.push(v.envMapMaxLod),g.push(v.envMapSize),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.diffuseRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.numSunLights),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numSunLightShadows),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbeGrids),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function y(g,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function b(g){let v=h[g.type],R;if(v){let T=Ui[v];R=Xf.clone(T.uniforms)}else R=g.uniforms;return R}function M(g,v){let R=f.get(v);return R!==void 0?++R.usedTimes:(R=new s1(n,v,g,s),c.push(R),f.set(v,R)),R}function _(g){if(--g.usedTimes===0){let v=c.indexOf(g);c[v]=c[c.length-1],c.pop(),f.delete(g.cacheKey),g.destroy()}}function w(g){a.remove(g)}function S(){a.dispose()}return{getParameters:u,getProgramCacheKey:x,getUniforms:b,acquireProgram:M,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:S}}function l1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function c1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function ud(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function fd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,u,x,m,y){let b=n[t];return b===void 0?(b={id:h.id,object:h,geometry:p,material:u,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:y},n[t]=b):(b.id=h.id,b.object=h,b.geometry=p,b.material=u,b.materialVariant=o(h),b.groupOrder=x,b.renderOrder=h.renderOrder,b.z=m,b.group=y),t++,b}function l(h,p,u,x,m,y,b){b.reversedDepth===!0&&(m=-m);let M=a(h,p,u,x,m,y);u.transmission>0?i.push(M):u.transparent===!0?s.push(M):e.push(M)}function c(h,p,u,x,m,y){let b=a(h,p,u,x,m,y);u.transmission>0?i.unshift(b):u.transparent===!0?s.unshift(b):e.unshift(b)}function f(h,p){e.length>1&&e.sort(h||c1),i.length>1&&i.sort(p||ud),s.length>1&&s.sort(p||ud)}function d(){for(let h=t,p=n.length;h<p;h++){let u=n[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:f}}function h1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new fd,n.set(i,[o])):s>=r.length?(o=new fd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function u1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new et,color:new Ae};break;case"SpotLight":e={position:new et,direction:new et,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new et,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new et,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":e={color:new Ae,position:new et,halfWidth:new et,halfHeight:new et};break}return n[t.id]=e,e}}}function f1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var d1=0;function p1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function m1(n){let t=new u1,e=f1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new et,r=new ve,o=new ve;function a(c){let f=0,d=0,h=0,p=0,u=0,x=0,m=0,y=0,b=0,M=0,_=0,w=0,S=0,g=0,v=0,R=0;c.sort(p1);for(let O=0,X=c.length;O<X;O++){let F=c[O],Z=F.color,j=F.intensity,lt=F.distance,I=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Ni?I=F.shadow.map.texture:I=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)f+=Z.r*j,d+=Z.g*j,h+=Z.b*j;else if(F.isSunLight){let D=t.get(F);if(D.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let V=F.shadow,K=e.get(F);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[u]=K,i.sunShadowMap[u]=I;let st=V.getViewportCount();for(let ut=0;ut<st;ut++)i.sunShadowMatrix[x+ut]=V.getMatrix(ut),i.sunShadowCascade[x+ut]=V._cascadeData[ut];x+=st,u++}i.sun[p]=D,p++}else if(F.isDirectionalLight){let D=t.get(F);if(D.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let V=F.shadow,K=e.get(F);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=I,i.directionalShadowMatrix[m]=F.shadow.matrix,w++}i.directional[m]=D,m++}else if(F.isSpotLight){let D=t.get(F);D.position.setFromMatrixPosition(F.matrixWorld),D.color.copy(Z).multiplyScalar(j),D.distance=lt,D.coneCos=Math.cos(F.angle),D.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),D.decay=F.decay,i.spot[b]=D;let V=F.shadow;if(F.map&&(i.spotLightMap[v]=F.map,v++,V.updateMatrices(F),F.castShadow&&R++),i.spotLightMatrix[b]=V.matrix,F.castShadow){let K=e.get(F);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,i.spotShadow[b]=K,i.spotShadowMap[b]=I,g++}b++}else if(F.isRectAreaLight){let D=t.get(F);D.color.copy(Z).multiplyScalar(j),D.halfWidth.set(F.width*.5,0,0),D.halfHeight.set(0,F.height*.5,0),i.rectArea[M]=D,M++}else if(F.isPointLight){let D=t.get(F);if(D.color.copy(F.color).multiplyScalar(F.intensity),D.distance=F.distance,D.decay=F.decay,F.castShadow){let V=F.shadow,K=e.get(F);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,K.shadowCameraNear=V.camera.near,K.shadowCameraFar=V.camera.far,i.pointShadow[y]=K,i.pointShadowMap[y]=I,i.pointShadowMatrix[y]=F.shadow.matrix,S++}i.point[y]=D,y++}else if(F.isHemisphereLight){let D=t.get(F);D.skyColor.copy(F.color).multiplyScalar(j),D.groundColor.copy(F.groundColor).multiplyScalar(j),i.hemi[_]=D,_++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=jt.LTC_FLOAT_1,i.rectAreaLTC2=jt.LTC_FLOAT_2):(i.rectAreaLTC1=jt.LTC_HALF_1,i.rectAreaLTC2=jt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=h;let T=i.hash;(T.sunLength!==p||T.directionalLength!==m||T.pointLength!==y||T.spotLength!==b||T.rectAreaLength!==M||T.hemiLength!==_||T.numSunShadows!==u||T.numDirectionalShadows!==w||T.numPointShadows!==S||T.numSpotShadows!==g||T.numSpotMaps!==v)&&(i.sun.length=p,i.directional.length=m,i.spot.length=b,i.rectArea.length=M,i.point.length=y,i.hemi.length=_,i.sunShadow.length=u,i.sunShadowMap.length=u,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+v-R,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=R,T.sunLength=p,T.directionalLength=m,T.pointLength=y,T.spotLength=b,T.rectAreaLength=M,T.hemiLength=_,T.numSunShadows=u,T.numDirectionalShadows=w,T.numPointShadows=S,T.numSpotShadows=g,T.numSpotMaps=v,i.version=d1++)}function l(c,f){let d=0,h=0,p=0,u=0,x=0,m=0,y=f.matrixWorldInverse;for(let b=0,M=c.length;b<M;b++){let _=c[b];if(_.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(y),d++}else if(_.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(y),h++}else if(_.isSpotLight){let w=i.spot[u];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(y),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(y),u++}else if(_.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(y),o.identity(),r.copy(_.matrixWorld),r.premultiply(y),o.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let w=i.point[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(y),p++}else if(_.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(y),m++}}}return{setup:a,setupView:l,state:i}}function dd(n){let t=new m1(n),e=[],i=[],s=[];function r(d){f.camera=d,e.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){i.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function g1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new dd(n),t.set(s,[a])):r>=o.length?(a=new dd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var x1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,y1=[new et(1,0,0),new et(-1,0,0),new et(0,1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1)],_1=[new et(0,-1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1),new et(0,-1,0),new et(0,-1,0)],pd=new ve,No=new et,kh=new et;function M1(n,t,e){let i=new Is,s=new Ht,r=new Ht,o=new Se,a=new Ja,l=new $a,c={},f=e.maxTextureSize,d={[jn]:rn,[rn]:jn,[Qe]:Qe},h=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:x1,fragmentShader:v1}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let u=new Fe;u.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new he(u,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=So;let y=this.type;this.render=function(S,g,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===af&&(fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=So);let R=n.getRenderTarget(),T=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),X=n.state;X.setBlending(Ds),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let F=y!==this.type;F&&g.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(j=>j.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,j=S.length;Z<j;Z++){let lt=S[Z],I=lt.shadow;if(I===void 0){fe("WebGLShadowMap:",lt,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let D=I.getFrameExtents();s.multiply(D),r.copy(I.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/D.x),s.x=r.x*D.x,I.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/D.y),s.y=r.y*D.y,I.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=V,I.map===null||F===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===br){if(lt.isPointLight){fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new hn(s.x,s.y,{format:Ni,type:vi,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),I.map.texture.name=lt.name+".shadowMap",I.map.depthTexture=new qi(s.x,s.y,Bn),I.map.depthTexture.name=lt.name+".shadowMapDepth",I.map.depthTexture.format=Ri,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=$e,I.map.depthTexture.magFilter=$e}else lt.isPointLight?(I.map=new Uo(s.x),I.map.depthTexture=new co(s.x,xi)):(I.map=new hn(s.x,s.y),I.map.depthTexture=new qi(s.x,s.y,xi)),I.map.depthTexture.name=lt.name+".shadowMap",I.map.depthTexture.format=Ri,this.type===So?(I.map.depthTexture.compareFunction=V?wh:Sh,I.map.depthTexture.minFilter=Ye,I.map.depthTexture.magFilter=Ye):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=$e,I.map.depthTexture.magFilter=$e);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let K=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();lt.isPointLight!==!0&&I.updateMatrices(lt,v);let st=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:v.layers;for(let ut=0;ut<K;ut++){let Ut=I.getCamera(ut);if(lt.isPointLight){let ot=I.camera,Nt=I.matrix,Ot=lt.distance||ot.far;Ot!==ot.far&&(ot.far=Ot,ot.updateProjectionMatrix()),No.setFromMatrixPosition(lt.matrixWorld),ot.position.copy(No),kh.copy(ot.position),kh.add(y1[ut]),ot.up.copy(_1[ut]),ot.lookAt(kh),ot.updateMatrixWorld(),Nt.makeTranslation(-No.x,-No.y,-No.z),pd.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),I._frustum.setFromProjectionMatrix(pd,ot.coordinateSystem,ot.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,ut),n.clear();else{ut===0&&(n.setRenderTarget(I.map),n.clear());let ot=I.getViewport(ut);o.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),X.viewport(o)}i=I.getFrustum(ut),_(g,v,Ut,lt,st,this.type)}I.isPointLightShadow!==!0&&this.type===br&&b(I,v),I.needsUpdate=!1}y=this.type,m.needsUpdate=!1,n.setRenderTarget(R,T,O)};function b(S,g){let v=t.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new hn(s.x,s.y,{format:Ni,type:vi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(g,null,v,h,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(g,null,v,p,x,null)}function M(S,g,v,R){let T=null,O=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(O!==void 0)T=O;else if(T=v.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let X=T.uuid,F=g.uuid,Z=c[X];Z===void 0&&(Z={},c[X]=Z);let j=Z[F];j===void 0&&(j=T.clone(),Z[F]=j,g.addEventListener("dispose",w)),T=j}if(T.visible=g.visible,T.wireframe=g.wireframe,R===br?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:d[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,v.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let X=n.properties.get(T);X.light=v}return T}function _(S,g,v,R,T,O){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&O===br)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);let Z=t.update(S),j=S.material;if(Array.isArray(j)){let lt=Z.groups;for(let I=0,D=lt.length;I<D;I++){let V=lt[I],K=j[V.materialIndex];if(K&&K.visible){let st=M(S,K,R,O);S.onBeforeShadow(n,S,g,v,Z,st,V),n.renderBufferDirect(v,null,Z,st,S,V),S.onAfterShadow(n,S,g,v,Z,st,V)}}}else if(j.visible){let lt=M(S,j,R,O);S.onBeforeShadow(n,S,g,v,Z,lt,null),n.renderBufferDirect(v,null,Z,lt,S,null),S.onAfterShadow(n,S,g,v,Z,lt,null)}}let F=S.children;for(let Z=0,j=F.length;Z<j;Z++)_(F[Z],g,v,R,T,O)}function w(S){S.target.removeEventListener("dispose",w);for(let v in c){let R=c[v],T=S.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function b1(n,t){function e(){let Y=!1,At=new Se,zt=null,Vt=new Se(0,0,0,0);return{setMask:function(Zt){zt!==Zt&&!Y&&(n.colorMask(Zt,Zt,Zt,Zt),zt=Zt)},setLocked:function(Zt){Y=Zt},setClear:function(Zt,$t,pe,Bt,Me){Me===!0&&(Zt*=Bt,$t*=Bt,pe*=Bt),At.set(Zt,$t,pe,Bt),Vt.equals(At)===!1&&(n.clearColor(Zt,$t,pe,Bt),Vt.copy(At))},reset:function(){Y=!1,zt=null,Vt.set(-1,0,0,0)}}}function i(){let Y=!1,At=!1,zt=null,Vt=null,Zt=null;return{setReversed:function($t){if(At!==$t){let pe=t.get("EXT_clip_control");$t?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT),At=$t;let Bt=Zt;Zt=null,this.setClear(Bt)}},getReversed:function(){return At},setTest:function($t){$t?bt(n.DEPTH_TEST):B(n.DEPTH_TEST)},setMask:function($t){zt!==$t&&!Y&&(n.depthMask($t),zt=$t)},setFunc:function($t){if(At&&($t=Bf[$t]),Vt!==$t){switch($t){case Ra:n.depthFunc(n.NEVER);break;case Ca:n.depthFunc(n.ALWAYS);break;case Pa:n.depthFunc(n.LESS);break;case lr:n.depthFunc(n.LEQUAL);break;case Ia:n.depthFunc(n.EQUAL);break;case La:n.depthFunc(n.GEQUAL);break;case Na:n.depthFunc(n.GREATER);break;case Da:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Vt=$t}},setLocked:function($t){Y=$t},setClear:function($t){Zt!==$t&&(Zt=$t,At&&($t=1-$t),n.clearDepth($t))},reset:function(){Y=!1,zt=null,Vt=null,Zt=null,At=!1}}}function s(){let Y=!1,At=null,zt=null,Vt=null,Zt=null,$t=null,pe=null,Bt=null,Me=null;return{setTest:function(ae){Y||(ae?bt(n.STENCIL_TEST):B(n.STENCIL_TEST))},setMask:function(ae){At!==ae&&!Y&&(n.stencilMask(ae),At=ae)},setFunc:function(ae,Kt,be){(zt!==ae||Vt!==Kt||Zt!==be)&&(n.stencilFunc(ae,Kt,be),zt=ae,Vt=Kt,Zt=be)},setOp:function(ae,Kt,be){($t!==ae||pe!==Kt||Bt!==be)&&(n.stencilOp(ae,Kt,be),$t=ae,pe=Kt,Bt=be)},setLocked:function(ae){Y=ae},setClear:function(ae){Me!==ae&&(n.clearStencil(ae),Me=ae)},reset:function(){Y=!1,At=null,zt=null,Vt=null,Zt=null,$t=null,pe=null,Bt=null,Me=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,f={},d={},h={},p=new WeakMap,u=[],x=null,m=!1,y=null,b=null,M=null,_=null,w=null,S=null,g=null,v=new Ae(0,0,0),R=0,T=!1,O=null,X=null,F=null,Z=null,j=null,lt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,D=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(V)[1]),I=D>=1):V.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),I=D>=2);let K=null,st={},ut=n.getParameter(n.SCISSOR_BOX),Ut=n.getParameter(n.VIEWPORT),ot=new Se().fromArray(ut),Nt=new Se().fromArray(Ut);function Ot(Y,At,zt,Vt){let Zt=new Uint8Array(4),$t=n.createTexture();n.bindTexture(Y,$t),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let pe=0;pe<zt;pe++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(At,0,n.RGBA,1,1,Vt,0,n.RGBA,n.UNSIGNED_BYTE,Zt):n.texImage2D(At+pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Zt);return $t}let kt={};kt[n.TEXTURE_2D]=Ot(n.TEXTURE_2D,n.TEXTURE_2D,1),kt[n.TEXTURE_CUBE_MAP]=Ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[n.TEXTURE_2D_ARRAY]=Ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),kt[n.TEXTURE_3D]=Ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),bt(n.DEPTH_TEST),o.setFunc(lr),xt(!1),_t(eh),bt(n.CULL_FACE),k(Ds);function bt(Y){f[Y]!==!0&&(n.enable(Y),f[Y]=!0)}function B(Y){f[Y]!==!1&&(n.disable(Y),f[Y]=!1)}function at(Y,At){return Y===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===At&&h[n.READ_FRAMEBUFFER]===At?!1:(n.bindFramebuffer(n.FRAMEBUFFER,At),h[n.DRAW_FRAMEBUFFER]=At,h[n.READ_FRAMEBUFFER]=At,!0):h[Y]===At?!1:(n.bindFramebuffer(Y,At),h[Y]=At,!0)}function J(Y){return Y===n.FRAMEBUFFER&&(Y=n.DRAW_FRAMEBUFFER),h[Y]||null}function yt(Y,At){let zt=u,Vt=!1;if(Y){zt=p.get(At),zt===void 0&&(zt=[],p.set(At,zt));let Zt=Y.textures;if(zt.length!==Zt.length||zt[0]!==n.COLOR_ATTACHMENT0){for(let $t=0,pe=Zt.length;$t<pe;$t++)zt[$t]=n.COLOR_ATTACHMENT0+$t;zt.length=Zt.length,Vt=!0}}else zt[0]!==n.BACK&&(zt[0]=n.BACK,Vt=!0);Vt&&n.drawBuffers(zt)}function N(Y){return x!==Y?(n.useProgram(Y),x=Y,!0):!1}let C={[Zi]:n.FUNC_ADD,[lf]:n.FUNC_SUBTRACT,[cf]:n.FUNC_REVERSE_SUBTRACT};C[hf]=n.MIN,C[hl]=n.MAX;let q={[uf]:n.ZERO,[Us]:n.ONE,[ff]:n.SRC_COLOR,[rh]:n.SRC_ALPHA,[vf]:n.SRC_ALPHA_SATURATE,[gf]:n.DST_COLOR,[pf]:n.DST_ALPHA,[df]:n.ONE_MINUS_SRC_COLOR,[wo]:n.ONE_MINUS_SRC_ALPHA,[xf]:n.ONE_MINUS_DST_COLOR,[mf]:n.ONE_MINUS_DST_ALPHA,[yf]:n.CONSTANT_COLOR,[_f]:n.ONE_MINUS_CONSTANT_COLOR,[Mf]:n.CONSTANT_ALPHA,[bf]:n.ONE_MINUS_CONSTANT_ALPHA};function k(Y,At,zt,Vt,Zt,$t,pe,Bt,Me,ae){if(Y===Ds){m===!0&&(B(n.BLEND),m=!1);return}if(m===!1&&(bt(n.BLEND),m=!0),Y!==Sr){if(Y!==y||ae!==T){if((b!==Zi||w!==Zi)&&(n.blendEquation(n.FUNC_ADD),b=Zi,w=Zi),ae)switch(Y){case Qn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nh:n.blendFunc(n.ONE,n.ONE);break;case ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:de("WebGLState: Invalid blending: ",Y);break}else switch(Y){case Qn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ih:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sh:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",Y);break}M=null,_=null,S=null,g=null,v.set(0,0,0),R=0,y=Y,T=ae}return}Zt=Zt||At,$t=$t||zt,pe=pe||Vt,(At!==b||Zt!==w)&&(n.blendEquationSeparate(C[At],C[Zt]),b=At,w=Zt),(zt!==M||Vt!==_||$t!==S||pe!==g)&&(n.blendFuncSeparate(q[zt],q[Vt],q[$t],q[pe]),M=zt,_=Vt,S=$t,g=pe),(Bt.equals(v)===!1||Me!==R)&&(n.blendColor(Bt.r,Bt.g,Bt.b,Me),v.copy(Bt),R=Me),y=Y,T=!1}function ct(Y,At){Y.side===Qe?B(n.CULL_FACE):bt(n.CULL_FACE);let zt=Y.side===rn;At&&(zt=!zt),xt(zt),Y.blending===Qn&&Y.transparent===!1?k(Ds):k(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Vt=Y.stencilWrite;a.setTest(Vt),Vt&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Ct(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?bt(n.SAMPLE_ALPHA_TO_COVERAGE):B(n.SAMPLE_ALPHA_TO_COVERAGE)}function xt(Y){O!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),O=Y)}function _t(Y){Y!==rf?(bt(n.CULL_FACE),Y!==X&&(Y===eh?n.cullFace(n.BACK):Y===of?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):B(n.CULL_FACE),X=Y}function Rt(Y){Y!==F&&(I&&n.lineWidth(Y),F=Y)}function Ct(Y,At,zt){Y?(bt(n.POLYGON_OFFSET_FILL),(Z!==At||j!==zt)&&(Z=At,j=zt,o.getReversed()&&(At=-At,zt=-zt),n.polygonOffset(At,zt))):B(n.POLYGON_OFFSET_FILL)}function z(Y){Y?bt(n.SCISSOR_TEST):B(n.SCISSOR_TEST)}function H(Y){Y===void 0&&(Y=n.TEXTURE0+lt-1),K!==Y&&(n.activeTexture(Y),K=Y)}function A(Y,At,zt){zt===void 0&&(K===null?zt=n.TEXTURE0+lt-1:zt=K);let Vt=st[zt];Vt===void 0&&(Vt={type:void 0,texture:void 0},st[zt]=Vt),(Vt.type!==Y||Vt.texture!==At)&&(K!==zt&&(n.activeTexture(zt),K=zt),n.bindTexture(Y,At||kt[Y]),Vt.type=Y,Vt.texture=At)}function Q(){let Y=st[K];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function nt(){try{n.compressedTexImage2D(...arguments)}catch(Y){de("WebGLState:",Y)}}function $(){try{n.compressedTexImage3D(...arguments)}catch(Y){de("WebGLState:",Y)}}function U(){try{n.texSubImage2D(...arguments)}catch(Y){de("WebGLState:",Y)}}function rt(){try{n.texSubImage3D(...arguments)}catch(Y){de("WebGLState:",Y)}}function ft(){try{n.compressedTexSubImage2D(...arguments)}catch(Y){de("WebGLState:",Y)}}function St(){try{n.compressedTexSubImage3D(...arguments)}catch(Y){de("WebGLState:",Y)}}function P(){try{n.texStorage2D(...arguments)}catch(Y){de("WebGLState:",Y)}}function E(){try{n.texStorage3D(...arguments)}catch(Y){de("WebGLState:",Y)}}function G(){try{n.texImage2D(...arguments)}catch(Y){de("WebGLState:",Y)}}function pt(){try{n.texImage3D(...arguments)}catch(Y){de("WebGLState:",Y)}}function mt(Y){return d[Y]!==void 0?d[Y]:n.getParameter(Y)}function Pt(Y,At){d[Y]!==At&&(n.pixelStorei(Y,At),d[Y]=At)}function Lt(Y){ot.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),ot.copy(Y))}function Mt(Y){Nt.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),Nt.copy(Y))}function Et(Y,At){let zt=c.get(At);zt===void 0&&(zt=new WeakMap,c.set(At,zt));let Vt=zt.get(Y);Vt===void 0&&(Vt=n.getUniformBlockIndex(At,Y.name),n.uniformBlockBinding(At,Vt,Vt),zt.set(Y,Vt))}function Gt(Y,At,zt){let Zt=c.get(At).get(Y);l[Zt]!==zt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Zt,zt),l[Zt]=zt)}function ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},K=null,st={},h={},l={},p=new WeakMap,u=[],x=null,m=!1,y=null,b=null,M=null,_=null,w=null,S=null,g=null,v=new Ae(0,0,0),R=0,T=!1,O=null,X=null,F=null,Z=null,j=null,ot.set(0,0,n.canvas.width,n.canvas.height),Nt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:bt,disable:B,bindFramebuffer:at,getBoundFramebuffer:J,drawBuffers:yt,useProgram:N,setBlending:k,setMaterial:ct,setFlipSided:xt,setCullFace:_t,setLineWidth:Rt,setPolygonOffset:Ct,setScissorTest:z,activeTexture:H,bindTexture:A,unbindTexture:Q,compressedTexImage2D:nt,compressedTexImage3D:$,texImage2D:G,texImage3D:pt,pixelStorei:Pt,getParameter:mt,updateUBOMapping:Et,uniformBlockBinding:Gt,texStorage2D:P,texStorage3D:E,texSubImage2D:U,texSubImage3D:rt,compressedTexSubImage2D:ft,compressedTexSubImage3D:St,scissor:Lt,viewport:Mt,reset:ne}}function S1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ht,f=new WeakMap,d=new Set,h,p=new WeakMap,u=new Set,x=new FinalizationRegistry(P=>u.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(P,E){return m?new OffscreenCanvas(P,E):eo("canvas")}function b(P,E,G){let pt=1,mt=St(P);if((mt.width>G||mt.height>G)&&(pt=G/Math.max(mt.width,mt.height)),pt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Pt=Math.floor(pt*mt.width),Lt=Math.floor(pt*mt.height);h===void 0&&(h=y(Pt,Lt));let Mt=E?y(Pt,Lt):h;return Mt.width=Pt,Mt.height=Lt,Mt.getContext("2d").drawImage(P,0,0,Pt,Lt),fe("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Pt+"x"+Lt+")."),Mt}else return"data"in P&&fe("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),P;return P}function M(P){return P.type===Bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function _(P){n.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(P,E,G,pt,mt,Pt=!1){if(P!==null){if(n[P]!==void 0)return n[P];fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Lt;pt&&(Lt=t.get("EXT_texture_norm16"),Lt||fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Mt=E;if(E===n.RED&&(G===n.FLOAT&&(Mt=n.R32F),G===n.HALF_FLOAT&&(Mt=n.R16F),G===n.UNSIGNED_BYTE&&(Mt=n.R8),G===n.UNSIGNED_SHORT&&Lt&&(Mt=Lt.R16_EXT),G===n.SHORT&&Lt&&(Mt=Lt.R16_SNORM_EXT)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Mt=n.R8UI),G===n.UNSIGNED_SHORT&&(Mt=n.R16UI),G===n.UNSIGNED_INT&&(Mt=n.R32UI),G===n.BYTE&&(Mt=n.R8I),G===n.SHORT&&(Mt=n.R16I),G===n.INT&&(Mt=n.R32I)),E===n.RG&&(G===n.FLOAT&&(Mt=n.RG32F),G===n.HALF_FLOAT&&(Mt=n.RG16F),G===n.UNSIGNED_BYTE&&(Mt=n.RG8),G===n.UNSIGNED_SHORT&&Lt&&(Mt=Lt.RG16_EXT),G===n.SHORT&&Lt&&(Mt=Lt.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Mt=n.RG8UI),G===n.UNSIGNED_SHORT&&(Mt=n.RG16UI),G===n.UNSIGNED_INT&&(Mt=n.RG32UI),G===n.BYTE&&(Mt=n.RG8I),G===n.SHORT&&(Mt=n.RG16I),G===n.INT&&(Mt=n.RG32I)),E===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Mt=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Mt=n.RGB16UI),G===n.UNSIGNED_INT&&(Mt=n.RGB32UI),G===n.BYTE&&(Mt=n.RGB8I),G===n.SHORT&&(Mt=n.RGB16I),G===n.INT&&(Mt=n.RGB32I)),E===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Mt=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Mt=n.RGBA16UI),G===n.UNSIGNED_INT&&(Mt=n.RGBA32UI),G===n.BYTE&&(Mt=n.RGBA8I),G===n.SHORT&&(Mt=n.RGBA16I),G===n.INT&&(Mt=n.RGBA32I)),E===n.RGB&&(G===n.UNSIGNED_SHORT&&Lt&&(Mt=Lt.RGB16_EXT),G===n.SHORT&&Lt&&(Mt=Lt.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Mt=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Mt=n.R11F_G11F_B10F)),E===n.RGBA){let Et=Pt?Qr:Ce.getTransfer(mt);G===n.FLOAT&&(Mt=n.RGBA32F),G===n.HALF_FLOAT&&(Mt=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Mt=Et===Ue?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&Lt&&(Mt=Lt.RGBA16_EXT),G===n.SHORT&&Lt&&(Mt=Lt.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Mt=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Mt=n.RGB5_A1)}return(Mt===n.R16F||Mt===n.R32F||Mt===n.RG16F||Mt===n.RG32F||Mt===n.RGBA16F||Mt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Mt}function g(P,E){let G;return P?E===null||E===xi||E===Fs?G=n.DEPTH24_STENCIL8:E===Bn?G=n.DEPTH32F_STENCIL8:E===wr&&(G=n.DEPTH24_STENCIL8,fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===xi||E===Fs?G=n.DEPTH_COMPONENT24:E===Bn?G=n.DEPTH_COMPONENT32F:E===wr&&(G=n.DEPTH_COMPONENT16),G}function v(P,E){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==$e&&P.minFilter!==Ye?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function R(P){let E=new WeakRef(P);i.get(P).__ref=E,u.add(E),x.register(P,E,E)}function T(P){let E=i.get(P).__ref;E!==void 0&&(u.delete(E),x.unregister(E))}function O(P){F(P.target)}function X(P){Z(P.target)}function F(P){P.removeEventListener("dispose",O),T(P),lt(P),P.isVideoTexture&&f.delete(P),P.isHTMLTexture&&d.delete(P)}function Z(P){P.removeEventListener("dispose",X),T(P),D(P)}function j(){for(let P of u){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?Z(E):F(E))}u.clear(),d.clear()}function lt(P){let E=i.get(P);if(E.__webglInit===void 0)return;let G=P.source,pt=p.get(G);if(pt){let mt=pt[E.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&I(P),Object.keys(pt).length===0&&p.delete(G)}i.remove(P)}function I(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let G=P.source,pt=p.get(G);delete pt[E.__cacheKey],o.memory.textures--}function D(P){let E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=P.depthTexture;if(G&&G.renderTarget===P&&F(G),P.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(E.__webglFramebuffer[mt]))for(let Pt=0;Pt<E.__webglFramebuffer[mt].length;Pt++)n.deleteFramebuffer(E.__webglFramebuffer[mt][Pt]);else n.deleteFramebuffer(E.__webglFramebuffer[mt]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[mt])}else{if(Array.isArray(E.__webglFramebuffer))for(let mt=0;mt<E.__webglFramebuffer.length;mt++)n.deleteFramebuffer(E.__webglFramebuffer[mt]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let mt=0;mt<E.__webglColorRenderbuffer.length;mt++)E.__webglColorRenderbuffer[mt]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[mt]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let pt=P.textures;for(let mt=0,Pt=pt.length;mt<Pt;mt++){let Lt=i.get(pt[mt]);Lt.__webglTexture&&(n.deleteTexture(Lt.__webglTexture),o.memory.textures--),i.remove(pt[mt])}i.remove(P)}let V=0;function K(){V=0}function st(){return V}function ut(P){V=P}function Ut(){let P=V;return P>=s.maxTextures&&fe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,P}function ot(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function Nt(P,E){let G=i.get(P);if(P.isVideoTexture&&rt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let pt=P.image;if(pt===null)fe("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)fe("WebGLRenderer: Texture marked for update but image is incomplete");else{k(G,P,E);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}function Ot(P,E){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){k(G,P,E);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)}function kt(P,E){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){k(G,P,E);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)}function bt(P,E){let G=i.get(P);if(P.version>0&&G.__version!==P.version){ct(G,P,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)}let B={[di]:n.REPEAT,[Ei]:n.CLAMP_TO_EDGE,[Ua]:n.MIRRORED_REPEAT},at={[$e]:n.NEAREST,[ul]:n.NEAREST_MIPMAP_NEAREST,[mh]:n.NEAREST_MIPMAP_LINEAR,[Ye]:n.LINEAR,[Ef]:n.LINEAR_MIPMAP_NEAREST,[zn]:n.LINEAR_MIPMAP_LINEAR},J={[Pf]:n.NEVER,[Th]:n.ALWAYS,[If]:n.LESS,[Sh]:n.LEQUAL,[Lf]:n.EQUAL,[wh]:n.GEQUAL,[Nf]:n.GREATER,[Df]:n.NOTEQUAL};function yt(P,E){let G=E.magFilter,pt=E.minFilter;if(E.type===Bn&&E.format!==Ri&&E.format!==Li&&t.has("OES_texture_float_linear")===!1&&((G!==$e||pt!==$e&&pt!==ul)&&Ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=$e,pt=pt!==$e&&pt!==Ye&&E.mipmaps.length>0?ul:$e),n.texParameteri(P,n.TEXTURE_WRAP_S,B[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,B[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,B[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,at[G]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,at[pt]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,J[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===$e||E.minFilter!==mh&&E.minFilter!==zn||E.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let mt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function N(P,E){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",O),R(E));let pt=E.source,mt=p.get(pt);mt===void 0&&(mt={},p.set(pt,mt));let Pt=ot(E);if(Pt!==P.__cacheKey){mt[Pt]===void 0&&(mt[Pt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),mt[Pt].usedTimes++;let Lt=mt[P.__cacheKey];Lt!==void 0&&(mt[P.__cacheKey].usedTimes--,Lt.usedTimes===0&&I(E)),P.__cacheKey=Pt,P.__webglTexture=mt[Pt].texture}return G}function C(P,E,G){return Math.floor(Math.floor(P/G)/E)}function q(P,E,G,pt){let Pt=P.updateRanges;if(Pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,G,pt,E.data);else{Pt.sort((ne,Y)=>ne.start-Y.start);let Lt=0;for(let ne=1;ne<Pt.length;ne++){let Y=Pt[Lt],At=Pt[ne],zt=Y.start+Y.count,Vt=C(At.start,E.width,4),Zt=C(Y.start,E.width,4);At.start<=zt+1&&Vt===Zt&&C(At.start+At.count-1,E.width,4)===Vt?Y.count=Math.max(Y.count,At.start+At.count-Y.start):(++Lt,Pt[Lt]=At)}Pt.length=Lt+1;let Mt=e.getParameter(n.UNPACK_ROW_LENGTH),Et=e.getParameter(n.UNPACK_SKIP_PIXELS),Gt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let ne=0,Y=Pt.length;ne<Y;ne++){let At=Pt[ne],zt=Math.floor(At.start/4),Vt=Math.ceil(At.count/4),Zt=zt%E.width,$t=Math.floor(zt/E.width),pe=Vt,Bt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Zt),e.pixelStorei(n.UNPACK_SKIP_ROWS,$t),e.texSubImage2D(n.TEXTURE_2D,0,Zt,$t,pe,Bt,G,pt,E.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Mt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(n.UNPACK_SKIP_ROWS,Gt)}}function k(P,E,G){let pt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(pt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(pt=n.TEXTURE_3D);let mt=N(P,E),Pt=E.source;e.bindTexture(pt,P.__webglTexture,n.TEXTURE0+G);let Lt=i.get(Pt);if(Pt.version!==Lt.__version||mt===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Bt=Ce.getPrimaries(Ce.workingColorSpace),Me=E.colorSpace===$i?null:Ce.getPrimaries(E.colorSpace),ae=E.colorSpace===$i||Bt===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let Et=b(E.image,!1,s.maxTextureSize);Et=ft(E,Et);let Gt=r.convert(E.format,E.colorSpace),ne=r.convert(E.type),Y=S(E.internalFormat,Gt,ne,E.normalized,E.colorSpace,E.isVideoTexture);yt(pt,E);let At,zt=E.mipmaps,Vt=E.isVideoTexture!==!0,Zt=Lt.__version===void 0||mt===!0,$t=Pt.dataReady,pe=v(E,Et);if(E.isDepthTexture)Y=g(E.format===Li,E.type),Zt&&(Vt?e.texStorage2D(n.TEXTURE_2D,1,Y,Et.width,Et.height):e.texImage2D(n.TEXTURE_2D,0,Y,Et.width,Et.height,0,Gt,ne,null));else if(E.isDataTexture)if(zt.length>0){Vt&&Zt&&e.texStorage2D(n.TEXTURE_2D,pe,Y,zt[0].width,zt[0].height);for(let Bt=0,Me=zt.length;Bt<Me;Bt++)At=zt[Bt],Vt?$t&&e.texSubImage2D(n.TEXTURE_2D,Bt,0,0,At.width,At.height,Gt,ne,At.data):e.texImage2D(n.TEXTURE_2D,Bt,Y,At.width,At.height,0,Gt,ne,At.data);E.generateMipmaps=!1}else Vt?(Zt&&e.texStorage2D(n.TEXTURE_2D,pe,Y,Et.width,Et.height),$t&&q(E,Et,Gt,ne)):e.texImage2D(n.TEXTURE_2D,0,Y,Et.width,Et.height,0,Gt,ne,Et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Vt&&Zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pe,Y,zt[0].width,zt[0].height,Et.depth);for(let Bt=0,Me=zt.length;Bt<Me;Bt++)if(At=zt[Bt],E.format!==ei)if(Gt!==null)if(Vt){if($t)if(E.layerUpdates.size>0){let ae=Nh(At.width,At.height,E.format,E.type);for(let Kt of E.layerUpdates){let be=At.data.subarray(Kt*ae/At.data.BYTES_PER_ELEMENT,(Kt+1)*ae/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Bt,0,0,Kt,At.width,At.height,1,Gt,be)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Bt,0,0,0,At.width,At.height,Et.depth,Gt,At.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Bt,Y,At.width,At.height,Et.depth,0,At.data,0,0);else fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?$t&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Bt,0,0,0,At.width,At.height,Et.depth,Gt,ne,At.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Bt,Y,At.width,At.height,Et.depth,0,Gt,ne,At.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Vt&&Zt&&e.texStorage2D(n.TEXTURE_2D,pe,Y,zt[0].width,zt[0].height);for(let Bt=0,Me=zt.length;Bt<Me;Bt++)At=zt[Bt],E.format!==ei?Gt!==null?Vt?$t&&e.compressedTexSubImage2D(n.TEXTURE_2D,Bt,0,0,At.width,At.height,Gt,At.data):e.compressedTexImage2D(n.TEXTURE_2D,Bt,Y,At.width,At.height,0,At.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?$t&&e.texSubImage2D(n.TEXTURE_2D,Bt,0,0,At.width,At.height,Gt,ne,At.data):e.texImage2D(n.TEXTURE_2D,Bt,Y,At.width,At.height,0,Gt,ne,At.data)}else if(E.isDataArrayTexture)if(Vt){if(Zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pe,Y,Et.width,Et.height,Et.depth),$t)if(E.layerUpdates.size>0){let Bt=Nh(Et.width,Et.height,E.format,E.type);for(let Me of E.layerUpdates){let ae=Et.data.subarray(Me*Bt/Et.data.BYTES_PER_ELEMENT,(Me+1)*Bt/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Me,Et.width,Et.height,1,Gt,ne,ae)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Gt,ne,Et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Y,Et.width,Et.height,Et.depth,0,Gt,ne,Et.data);else if(E.isData3DTexture)Vt?(Zt&&e.texStorage3D(n.TEXTURE_3D,pe,Y,Et.width,Et.height,Et.depth),$t&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Gt,ne,Et.data)):e.texImage3D(n.TEXTURE_3D,0,Y,Et.width,Et.height,Et.depth,0,Gt,ne,Et.data);else if(E.isFramebufferTexture){if(Zt)if(Vt)e.texStorage2D(n.TEXTURE_2D,pe,Y,Et.width,Et.height);else{let Bt=Et.width,Me=Et.height;for(let ae=0;ae<pe;ae++)e.texImage2D(n.TEXTURE_2D,ae,Y,Bt,Me,0,Gt,ne,null),Bt>>=1,Me>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Bt=n.canvas;if(Bt.getAttribute("content")!=="drawable"&&Bt.setAttribute("content","drawable"),Et.hasAttribute("drawable")||Et.setAttribute("drawable",""),Et.parentNode!==Bt){Bt.appendChild(Et),d.add(E),Bt.onpaint=be=>{let tn=be.changedElements;for(let oi of d)tn.includes(oi.image)&&(oi.needsUpdate=!0)},Bt.requestPaint();return}let Me;try{Me=Bt.getElementImageDefaultSize(Et)}catch(be){if(be.name!=="InvalidStateError")throw be;Bt.requestPaint();return}let ae=Math.ceil(Me.width),Kt=Math.ceil(Me.height);if(ae===0||Kt===0)return;(Zt||P.__width!==ae||P.__height!==Kt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ae,Kt,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=ae,P.__height=Kt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Et,{width:ae,height:Kt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(zt.length>0){if(Vt&&Zt){let Bt=St(zt[0]);e.texStorage2D(n.TEXTURE_2D,pe,Y,Bt.width,Bt.height)}for(let Bt=0,Me=zt.length;Bt<Me;Bt++)At=zt[Bt],Vt?$t&&e.texSubImage2D(n.TEXTURE_2D,Bt,0,0,Gt,ne,At):e.texImage2D(n.TEXTURE_2D,Bt,Y,Gt,ne,At);E.generateMipmaps=!1}else if(Vt){if(Zt){let Bt=St(Et);e.texStorage2D(n.TEXTURE_2D,pe,Y,Bt.width,Bt.height)}$t&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Gt,ne,Et)}else e.texImage2D(n.TEXTURE_2D,0,Y,Gt,ne,Et);M(E)&&E.mipmapsAutoUpdate===!0&&_(pt),Lt.__version=Pt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ct(P,E,G){if(E.image.length!==6)return;let pt=N(P,E),mt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+G);let Pt=i.get(mt);if(mt.version!==Pt.__version||pt===!0){e.activeTexture(n.TEXTURE0+G);let Lt=Ce.getPrimaries(Ce.workingColorSpace),Mt=E.colorSpace===$i?null:Ce.getPrimaries(E.colorSpace),Et=E.colorSpace===$i||Lt===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Gt=E.isCompressedTexture||E.image[0].isCompressedTexture,ne=E.image[0]&&E.image[0].isDataTexture,Y=[];for(let Kt=0;Kt<6;Kt++)!Gt&&!ne?Y[Kt]=b(E.image[Kt],!0,s.maxCubemapSize):Y[Kt]=ne?E.image[Kt].image:E.image[Kt],Y[Kt]=ft(E,Y[Kt]);let At=Y[0],zt=r.convert(E.format,E.colorSpace),Vt=r.convert(E.type),Zt=S(E.internalFormat,zt,Vt,E.normalized,E.colorSpace),$t=E.isVideoTexture!==!0,pe=Pt.__version===void 0||pt===!0,Bt=mt.dataReady,Me=v(E,At);yt(n.TEXTURE_CUBE_MAP,E);let ae;if(E.isDepthTexture){if(Zt=g(E.format===Li,E.type),pe)if($t)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Zt,At.width,At.height);else for(let Kt=0;Kt<6;Kt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,Zt,At.width,At.height,0,zt,Vt,null)}else if(Gt){$t&&pe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Zt,At.width,At.height);for(let Kt=0;Kt<6;Kt++){ae=Y[Kt].mipmaps;for(let be=0;be<ae.length;be++){let tn=ae[be];E.format!==ei?zt!==null?$t?Bt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,be,0,0,tn.width,tn.height,zt,tn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,be,Zt,tn.width,tn.height,0,tn.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?Bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,be,0,0,tn.width,tn.height,zt,Vt,tn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,be,Zt,tn.width,tn.height,0,zt,Vt,tn.data)}}}else{if(ae=E.mipmaps,$t&&pe){ae.length>0&&Me++;let Kt=St(Y[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Zt,Kt.width,Kt.height)}for(let Kt=0;Kt<6;Kt++)if(ne){$t?Bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,0,0,Y[Kt].width,Y[Kt].height,zt,Vt,Y[Kt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,Zt,Y[Kt].width,Y[Kt].height,0,zt,Vt,Y[Kt].data);for(let be=0;be<ae.length;be++){let oi=ae[be].image[Kt].image;$t?Bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,be+1,0,0,oi.width,oi.height,zt,Vt,oi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,be+1,Zt,oi.width,oi.height,0,zt,Vt,oi.data)}}else{$t?Bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,0,0,zt,Vt,Y[Kt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,Zt,zt,Vt,Y[Kt]);for(let be=0;be<ae.length;be++){let tn=ae[be];$t?Bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,be+1,0,0,zt,Vt,tn.image[Kt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,be+1,Zt,zt,Vt,tn.image[Kt])}}}M(E)&&E.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Pt.__version=mt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function xt(P,E,G,pt,mt,Pt){let Lt=r.convert(G.format,G.colorSpace),Mt=r.convert(G.type),Et=S(G.internalFormat,Lt,Mt,G.normalized,G.colorSpace),Gt=i.get(E),ne=i.get(G);if(ne.__renderTarget=E,!Gt.__hasExternalTextures){let Y=Math.max(1,E.width>>Pt),At=Math.max(1,E.height>>Pt);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,Pt,Et,Y,At,E.depth,0,Lt,Mt,null):e.texImage2D(mt,Pt,Et,Y,At,0,Lt,Mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),U(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,mt,ne.__webglTexture,0,$(E)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pt,mt,ne.__webglTexture,Pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(P,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let pt=E.depthTexture,mt=pt&&pt.isDepthTexture?pt.type:null,Pt=g(E.stencilBuffer,mt),Lt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;U(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$(E),Pt,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,$(E),Pt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,P)}else{let pt=E.textures;for(let mt=0;mt<pt.length;mt++){let Pt=pt[mt],Lt=r.convert(Pt.format,Pt.colorSpace),Mt=r.convert(Pt.type),Et=S(Pt.internalFormat,Lt,Mt,Pt.normalized,Pt.colorSpace);U(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$(E),Et,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,$(E),Et,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Et,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(P,E,G){let pt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=i.get(E.depthTexture);mt.__renderTarget=E;let Pt=pt?E.depthTexture.image[0]:E.depthTexture.image;(!mt.__webglTexture||Pt.width!==E.width||Pt.height!==E.height)&&(Pt.width=E.width,Pt.height=E.height,E.depthTexture.needsUpdate=!0),pt?bt(E.depthTexture,0):Nt(E.depthTexture,0);let Lt=mt.__webglTexture,Mt=$(E),Et=pt?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,Gt=E.depthTexture.format===Li?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ri)U(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Gt,Et,Lt,0,Mt):n.framebufferTexture2D(n.FRAMEBUFFER,Gt,Et,Lt,0);else if(E.depthTexture.format===Li)U(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Gt,Et,Lt,0,Mt):n.framebufferTexture2D(n.FRAMEBUFFER,Gt,Et,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ct(P){let E=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let pt=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),pt){let mt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,pt.removeEventListener("dispose",mt)};pt.addEventListener("dispose",mt),E.__depthDisposeCallback=mt}E.__boundDepthTexture=pt}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let pt=0;pt<6;pt++)Rt(E.__webglFramebuffer[pt],P,pt);else P.texture.mipmaps.length>0?Rt(E.__webglFramebuffer[0],P,0):Rt(E.__webglFramebuffer,P,0);else if(G){E.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[pt]),E.__webglDepthbuffer[pt]===void 0)E.__webglDepthbuffer[pt]=n.createRenderbuffer(),_t(E.__webglDepthbuffer[pt],P,!1);else{let mt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=E.__webglDepthbuffer[pt];n.bindRenderbuffer(n.RENDERBUFFER,Pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,Pt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),_t(E.__webglDepthbuffer,P,!1);else{let mt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,Pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function z(P,E,G){let pt=i.get(P);E!==void 0&&xt(pt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ct(P)}function H(P){let E=P.texture,G=i.get(P),pt=i.get(E);P.addEventListener("dispose",X),R(P);let mt=P.textures,Pt=P.isWebGLCubeRenderTarget===!0,Lt=mt.length>1;if(Lt||(pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture()),pt.__version=E.version,o.memory.textures++),Pt){G.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(E.mipmaps.length>0){G.__webglFramebuffer[Mt]=[];for(let Et=0;Et<E.mipmaps.length;Et++)G.__webglFramebuffer[Mt][Et]=n.createFramebuffer()}else G.__webglFramebuffer[Mt]=n.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let Mt=0;Mt<E.mipmaps.length;Mt++)G.__webglFramebuffer[Mt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let Mt=0,Et=mt.length;Mt<Et;Mt++){let Gt=i.get(mt[Mt]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&U(P)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Mt=0;Mt<mt.length;Mt++){let Et=mt[Mt];G.__webglColorRenderbuffer[Mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Mt]);let Gt=r.convert(Et.format,Et.colorSpace),ne=r.convert(Et.type),Y=S(Et.internalFormat,Gt,ne,Et.normalized,Et.colorSpace,P.isXRRenderTarget===!0),At=$(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,At,Y,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,G.__webglColorRenderbuffer[Mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),_t(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(n.TEXTURE_CUBE_MAP,pt.__webglTexture),yt(n.TEXTURE_CUBE_MAP,E);for(let Mt=0;Mt<6;Mt++)if(E.mipmaps.length>0)for(let Et=0;Et<E.mipmaps.length;Et++)xt(G.__webglFramebuffer[Mt][Et],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Et);else xt(G.__webglFramebuffer[Mt],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);M(E)?_(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Lt){for(let Mt=0,Et=mt.length;Mt<Et;Mt++){let Gt=mt[Mt],ne=i.get(Gt),Y=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Y=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Y,ne.__webglTexture),yt(Y,Gt),xt(G.__webglFramebuffer,P,Gt,n.COLOR_ATTACHMENT0+Mt,Y,0),M(Gt)&&_(Y)}e.unbindTexture()}else{let Mt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Mt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,pt.__webglTexture),yt(Mt,E),E.mipmaps.length>0)for(let Et=0;Et<E.mipmaps.length;Et++)xt(G.__webglFramebuffer[Et],P,E,n.COLOR_ATTACHMENT0,Mt,Et);else xt(G.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,Mt,0);M(E)?_(Mt):E.mipmaps.length>0&&n.texParameteri(Mt,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Ct(P)}function A(P){let E=P.textures;for(let G=0,pt=E.length;G<pt;G++){let mt=E[G];if(M(mt)&&mt.mipmapsAutoUpdate===!0){let Pt=w(P),Lt=i.get(mt).__webglTexture;e.bindTexture(Pt,Lt),_(Pt),e.unbindTexture()}}}let Q=[];function nt(P){if(P.samples>0){if(U(P)===!1){let E=P.textures,G=P.width,pt=P.height,mt=n.COLOR_BUFFER_BIT,Pt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(P),Mt=E.length>1;if(Mt)for(let Gt=0;Gt<E.length;Gt++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Gt=0;Gt<E.length;Gt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),Mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Gt]);let ne=i.get(E[Gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ne,0)}n.blitFramebuffer(0,0,G,pt,0,0,G,pt,mt,n.NEAREST),l===!0&&(Q.length=0,Q.push(n.COLOR_ATTACHMENT0+Gt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Q.push(Pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Mt)for(let Gt=0;Gt<E.length;Gt++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Gt,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Gt]);let ne=i.get(E[Gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Gt,n.TEXTURE_2D,ne,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function $(P){return Math.min(s.maxSamples,P.samples)}function U(P){let E=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function rt(P){let E=o.render.frame;f.get(P)!==E&&(f.set(P,E),P.update())}function ft(P,E){let G=P.colorSpace,pt=P.format,mt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Xi&&G!==$i&&(Ce.getTransfer(G)===Ue?(pt!==ei||mt!==In)&&fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",G)),E}function St(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ut,this.resetTextureUnits=K,this.getTextureUnits=st,this.setTextureUnits=ut,this.setTexture2D=Nt,this.setTexture2DArray=Ot,this.setTexture3D=kt,this.setTextureCube=bt,this.rebindTextures=z,this.setupRenderTarget=H,this.updateRenderTargetMipmap=A,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=U,this.dispose=j}function w1(n,t){function e(i,s=$i){let r,o=Ce.getTransfer(s);if(i===In)return n.UNSIGNED_BYTE;if(i===dl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gh)return n.BYTE;if(i===xh)return n.SHORT;if(i===wr)return n.UNSIGNED_SHORT;if(i===fl)return n.INT;if(i===xi)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===vi)return n.HALF_FLOAT;if(i===_h)return n.ALPHA;if(i===Mh)return n.RGB;if(i===ei)return n.RGBA;if(i===Ri)return n.DEPTH_COMPONENT;if(i===Li)return n.DEPTH_STENCIL;if(i===Tr)return n.RED;if(i===ml)return n.RED_INTEGER;if(i===Ni)return n.RG;if(i===gl)return n.RG_INTEGER;if(i===xl)return n.RGBA_INTEGER;if(i===Ao||i===Ro||i===Co||i===Po)if(o===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vl||i===yl||i===_l||i===Ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bl||i===Sl||i===wl||i===Tl||i===El||i===Io||i===Al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bl||i===Sl)return o===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Tl)return r.COMPRESSED_R11_EAC;if(i===El)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Io)return r.COMPRESSED_RG11_EAC;if(i===Al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Rl||i===Cl||i===Pl||i===Il||i===Ll||i===Nl||i===Dl||i===Ul||i===Fl||i===Ol||i===zl||i===Bl||i===kl||i===Hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Rl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Il)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ll)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ul)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ol)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vl||i===Wl||i===Gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Vl)return o===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xl||i===ql||i===Lo||i===Yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var T1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E1=`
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

}`,Zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new fn({vertexShader:T1,fragmentShader:E1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new Pn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jh=class extends Ci{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,d=null,h=null,p=null,u=null,x=typeof XRWebGLBinding<"u",m=new Zh,y={},b=e.getContextAttributes(),M=null,_=null,w=[],S=[],g=new Ht,v=null,R=null,T=new yn;T.viewport=new Se;let O=new yn;O.viewport=new Se;let X=[T,O],F=new ll,Z=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let Nt=w[ot];return Nt===void 0&&(Nt=new dr,w[ot]=Nt),Nt.getTargetRaySpace()},this.getControllerGrip=function(ot){let Nt=w[ot];return Nt===void 0&&(Nt=new dr,w[ot]=Nt),Nt.getGripSpace()},this.getHand=function(ot){let Nt=w[ot];return Nt===void 0&&(Nt=new dr,w[ot]=Nt),Nt.getHandSpace()};function lt(ot){let Nt=S.indexOf(ot.inputSource);if(Nt===-1)return;let Ot=w[Nt];Ot!==void 0&&(Ot.update(ot.inputSource,ot.frame,c||o),Ot.dispatchEvent({type:ot.type,data:ot.inputSource}))}function I(){s.removeEventListener("select",lt),s.removeEventListener("selectstart",lt),s.removeEventListener("selectend",lt),s.removeEventListener("squeeze",lt),s.removeEventListener("squeezestart",lt),s.removeEventListener("squeezeend",lt),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",D);for(let ot=0;ot<w.length;ot++){let Nt=S[ot];Nt!==null&&(S[ot]=null,w[ot].disconnect(Nt))}Z=null,j=null,m.reset();for(let ot in y)delete y[ot];if(t.setRenderTarget(M),p=null,h=null,d=null,s=null,_=null,Ut.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(g.width,g.height,!1),R!==null){let ot=R.camera;ot.fov=R.fov,ot.zoom=R.zoom,ot.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){r=ot,i.isPresenting===!0&&fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){a=ot,i.isPresenting===!0&&fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ot){c=ot},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",lt),s.addEventListener("selectstart",lt),s.addEventListener("selectend",lt),s.addEventListener("squeeze",lt),s.addEventListener("squeezestart",lt),s.addEventListener("squeezeend",lt),s.addEventListener("end",I),s.addEventListener("inputsourceschange",D),b.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ot=null,kt=null,bt=null;b.depth&&(bt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ot=b.stencil?Li:Ri,kt=b.stencil?Fs:xi);let B={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(B),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new hn(h.textureWidth,h.textureHeight,{format:ei,type:In,depthTexture:new qi(h.textureWidth,h.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Ot),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ot={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Ot),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new hn(p.framebufferWidth,p.framebufferHeight,{format:ei,type:In,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ut.setContext(s),Ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function D(ot){for(let Nt=0;Nt<ot.removed.length;Nt++){let Ot=ot.removed[Nt],kt=S.indexOf(Ot);kt>=0&&(S[kt]=null,w[kt].disconnect(Ot))}for(let Nt=0;Nt<ot.added.length;Nt++){let Ot=ot.added[Nt],kt=S.indexOf(Ot);if(kt===-1){for(let B=0;B<w.length;B++)if(B>=S.length){S.push(Ot),kt=B;break}else if(S[B]===null){S[B]=Ot,kt=B;break}if(kt===-1)break}let bt=w[kt];bt&&bt.connect(Ot)}}function V(ot,Nt){Nt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(Nt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let Nt=ot.near,Ot=ot.far;m.texture!==null&&(m.depthNear>0&&(Nt=m.depthNear),m.depthFar>0&&(Ot=m.depthFar)),F.near=O.near=T.near=Nt,F.far=O.far=T.far=Ot,(Z!==F.near||j!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),Z=F.near,j=F.far),F.layers.mask=ot.layers.mask|6,T.layers.mask=F.layers.mask&-5,O.layers.mask=F.layers.mask&-3;let kt=ot.parent,bt=F.cameras;V(F,kt);for(let B=0;B<bt.length;B++)V(bt[B],kt);F.projectionMatrix.copy(T.projectionMatrix),F.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&ot.isPerspectiveCamera&&(R={camera:ot,fov:ot.fov,zoom:ot.zoom}),K(ot,F,kt)};function K(ot,Nt,Ot){Ot===null?ot.matrix.copy(Nt.matrixWorld):(ot.matrix.copy(Ot.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(Nt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(Nt.projectionMatrix),ot.projectionMatrixInverse.copy(Nt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=Oa*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(ot){l=ot,h!==null&&(h.fixedFoveation=ot),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ot)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(ot){return y[ot]};let st=null;function ut(ot,Nt){if(f=Nt.getViewerPose(c||o),u=Nt,f!==null){let Ot=f.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let kt=!1;Ot.length!==F.cameras.length&&(F.cameras.length=0,kt=!0);for(let J=0;J<Ot.length;J++){let yt=Ot[J],N=null;if(p!==null)N=p.getViewport(yt);else{let q=d.getViewSubImage(h,yt);N=q.viewport,J===0&&(t.setRenderTargetTextures(_,q.colorTexture,q.depthStencilTexture),t.setRenderTarget(_))}let C=X[J];C===void 0&&(C=new yn,C.layers.enable(J),C.viewport=new Se,X[J]=C),C.matrix.fromArray(yt.transform.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale),C.projectionMatrix.fromArray(yt.projectionMatrix),C.projectionMatrixInverse.copy(C.projectionMatrix).invert(),C.viewport.set(N.x,N.y,N.width,N.height),J===0&&(F.matrix.copy(C.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),kt===!0&&F.cameras.push(C)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let J=d.getDepthInformation(Ot[0]);J&&J.isValid&&J.texture&&m.init(J,s.renderState)}if(bt&&bt.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let J=0;J<Ot.length;J++){let yt=Ot[J].camera;if(yt){let N=y[yt];N||(N=new ho,y[yt]=N);let C=d.getCameraImage(yt);N.sourceTexture=C}}}}for(let Ot=0;Ot<w.length;Ot++){let kt=S[Ot],bt=w[Ot];kt!==null&&bt!==void 0&&bt.update(kt,Nt,c||o)}st&&st(ot,Nt),Nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Nt}),u=null}let Ut=new md;Ut.setAnimationLoop(ut),this.setAnimationLoop=function(ot){st=ot},this.dispose=function(){}}},A1=new ve,Td=new ge;Td.set(-1,0,0,0,1,0,0,0,1);function R1(n,t){function e(m,y){m.matrixAutoUpdate===!0&&m.updateMatrix(),y.value.copy(m.matrix)}function i(m,y){y.color.getRGB(m.fogColor.value,Ph(n)),y.isFog?(m.fogNear.value=y.near,m.fogFar.value=y.far):y.isFogExp2&&(m.fogDensity.value=y.density)}function s(m,y,b,M,_){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?r(m,y):y.isMeshLambertMaterial?(r(m,y),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(r(m,y),d(m,y)):y.isMeshPhongMaterial?(r(m,y),f(m,y),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(r(m,y),h(m,y),y.isMeshPhysicalMaterial&&p(m,y,_)):y.isMeshMatcapMaterial?(r(m,y),u(m,y)):y.isMeshDepthMaterial?r(m,y):y.isMeshDistanceMaterial?(r(m,y),x(m,y)):y.isMeshNormalMaterial?r(m,y):y.isLineBasicMaterial?(o(m,y),y.isLineDashedMaterial&&a(m,y)):y.isPointsMaterial?l(m,y,b,M):y.isSpriteMaterial?c(m,y):y.isShadowMaterial?(m.color.value.copy(y.color),m.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(m,y){m.opacity.value=y.opacity,y.color&&m.diffuse.value.copy(y.color),y.emissive&&m.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(m.map.value=y.map,e(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.bumpMap&&(m.bumpMap.value=y.bumpMap,e(y.bumpMap,m.bumpMapTransform),m.bumpScale.value=y.bumpScale,y.side===rn&&(m.bumpScale.value*=-1)),y.normalMap&&(m.normalMap.value=y.normalMap,e(y.normalMap,m.normalMapTransform),m.normalScale.value.copy(y.normalScale),y.side===rn&&m.normalScale.value.negate()),y.displacementMap&&(m.displacementMap.value=y.displacementMap,e(y.displacementMap,m.displacementMapTransform),m.displacementScale.value=y.displacementScale,m.displacementBias.value=y.displacementBias),y.emissiveMap&&(m.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,m.emissiveMapTransform)),y.specularMap&&(m.specularMap.value=y.specularMap,e(y.specularMap,m.specularMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest);let b=t.get(y),M=b.envMap,_=b.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(A1.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Td),m.reflectivity.value=y.reflectivity,m.ior.value=y.ior,m.refractionRatio.value=y.refractionRatio),y.lightMap&&(m.lightMap.value=y.lightMap,m.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,m.lightMapTransform)),y.aoMap&&(m.aoMap.value=y.aoMap,m.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,m.aoMapTransform))}function o(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,y.map&&(m.map.value=y.map,e(y.map,m.mapTransform))}function a(m,y){m.dashSize.value=y.dashSize,m.totalSize.value=y.dashSize+y.gapSize,m.scale.value=y.scale}function l(m,y,b,M){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.size.value=y.size*b,m.scale.value=M*.5,y.map&&(m.map.value=y.map,e(y.map,m.uvTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function c(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.rotation.value=y.rotation,y.map&&(m.map.value=y.map,e(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function f(m,y){m.specular.value.copy(y.specular),m.shininess.value=Math.max(y.shininess,1e-4)}function d(m,y){y.gradientMap&&(m.gradientMap.value=y.gradientMap)}function h(m,y){m.metalness.value=y.metalness,y.metalnessMap&&(m.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,m.metalnessMapTransform)),m.roughness.value=y.roughness,y.roughnessMap&&(m.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,m.roughnessMapTransform)),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)}function p(m,y,b){m.ior.value=y.ior,y.diffuseRoughness>0&&(m.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),y.sheen>0&&(m.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),m.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(m.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,m.sheenColorMapTransform)),y.sheenRoughnessMap&&(m.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,m.sheenRoughnessMapTransform))),y.clearcoat>0&&(m.clearcoat.value=y.clearcoat,m.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(m.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,m.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(m.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===rn&&m.clearcoatNormalScale.value.negate())),y.dispersion>0&&(m.dispersion.value=y.dispersion),y.retroreflectivity>0&&(m.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(m.iridescence.value=y.iridescence,m.iridescenceIOR.value=y.iridescenceIOR,m.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(m.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,m.iridescenceMapTransform)),y.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),y.transmission>0&&(m.transmission.value=y.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),y.transmissionMap&&(m.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,m.transmissionMapTransform)),m.thickness.value=y.thickness,y.thicknessMap&&(m.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=y.attenuationDistance,m.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(m.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(m.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=y.specularIntensity,m.specularColor.value.copy(y.specularColor),y.specularColorMap&&(m.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,m.specularColorMapTransform)),y.specularIntensityMap&&(m.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,m.specularIntensityMapTransform))}function u(m,y){y.matcap&&(m.matcap.value=y.matcap)}function x(m,y){let b=t.get(y).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function C1(n,t,e,i){let s={},r={};function o(b,M){let _=M.program;i.uniformBlockBinding(b,_,s[b.id])}function a(b,M){let _=s[b.id];_===void 0&&(u(b),_=l(b),s[b.id]=_,b.addEventListener("dispose",m));let w=M.program;i.updateUBOMapping(b,w);let S=t.render.frame;r[b.id]!==S&&(c(b),r[b.id]=S)}function l(b){let M=n.createBuffer(),_=b.__size,w=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,_,w),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(b){let M=s[b.id],_=b.uniforms,w=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,g=_.length;S<g;S++){let v=_[S];if(Array.isArray(v))for(let R=0,T=v.length;R<T;R++)f(v[R],S,R,w);else f(v,S,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,M,_,w){if(h(b,M,_,w)===!0){let S=b.__offset,g=b.value;if(Array.isArray(g)){let v=0;for(let R=0;R<g.length;R++){let T=g[R],O=x(T,!0);d(T,b.__data,v),v+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,b.__data)}}function d(b,M,_){typeof b=="number"||typeof b=="boolean"?M[_]=b:b.isMatrix3?(M[_]=b.elements[0],M[_+1]=b.elements[1],M[_+2]=b.elements[2],M[_+3]=0,M[_+4]=b.elements[3],M[_+5]=b.elements[4],M[_+6]=b.elements[5],M[_+7]=0,M[_+8]=b.elements[6],M[_+9]=b.elements[7],M[_+10]=b.elements[8],M[_+11]=0):ArrayBuffer.isView(b)?M.set(b.subarray(0,M.length-_),_):b.toArray(M,_)}function h(b,M,_,w){let S=b.value,g=M+"_"+_;if(Array.isArray(S)){w[g]===void 0&&(w[g]=[]);let v=w[g],R=!1;for(let T=0;T<S.length;T++)p(S[T],v,T)===!0&&(R=!0);return R}return p(S,w,g)}function p(b,M,_){if(M[_]===void 0)return typeof b=="number"||typeof b=="boolean"?M[_]=b:ArrayBuffer.isView(b)?M[_]=b.slice():M[_]=b.clone(),!0;{let w=M[_];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return M[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(w.equals(b)===!1)return w.copy(b),!0}}return!1}function u(b){let M=b.uniforms,_=0,w=16;for(let g=0,v=M.length;g<v;g++){let R=Array.isArray(M[g])?M[g]:[M[g]];for(let T=0,O=R.length;T<O;T++){let X=R[T],F=Array.isArray(X.value)?X.value:[X.value],Z=Array.isArray(M[g])||Array.isArray(X.value),j=_;for(let I=0,D=F.length;I<D;I++){let V=F[I],K=x(V,Z),st=_%w,ut=st%K.boundary,Ut=st+ut;_+=ut,Ut!==0&&w-Ut<K.storage&&(_+=w-Ut),I===0&&(j=_),_+=K.storage}let lt=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new lt((_-j)/Float32Array.BYTES_PER_ELEMENT),X.__offset=j}}let S=_%w;return S>0&&(_+=w-S),b.__size=_,b.__cache={},this}function x(b,M){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):fe("WebGLRenderer: Unsupported uniform value type.",b),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(b){let M=b.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function y(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:y}}var P1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function I1(){return Di===null&&(Di=new Kn(P1,16,16,Ni,vi),Di.name="DFG_LUT",Di.minFilter=Ye,Di.magFilter=Ye,Di.wrapS=Ei,Di.wrapT=Ei,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var tc=class{constructor(t={}){let{canvas:e=Ff(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=In}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let x=p,m=new Set([xl,gl,ml]),y=new Set([In,xi,wr,Fs,dl,pl]),b=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,g=[],v=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,O=!1,X=null,F=null,Z=null,j=null;this._outputColorSpace=En;let lt=0,I=0,D=null,V=-1,K=null,st=new Se,ut=new Se,Ut=null,ot=new Ae(0),Nt=0,Ot=e.width,kt=e.height,bt=1,B=null,at=null,J=new Se(0,0,Ot,kt),yt=new Se(0,0,Ot,kt),N=!1,C=new Is,q=new Ha,k=!1,ct=!1,xt=new ve,_t=new et,Rt=new Se,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},z=!1;function H(){return D===null?bt:1}let A=i;function Q(L,tt){return e.getContext(L,tt)}let nt,$,U,rt,ft,St,P,E,G,pt,mt,Pt,Lt,Mt,Et,Gt,ne,Y,At,zt,Vt,Zt,$t;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Me,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",Kt,!1),A===null){let tt="webgl2";if(A=Q(tt,L),A===null)throw Q(tt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pe()}catch(L){throw e.removeEventListener("webglcontextlost",Me,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Kt,!1),de("WebGLRenderer: "+L.message),L}function pe(){nt=new Vx(A),nt.init(),Vt=new w1(A,nt),$=new Ix(A,nt,t,Vt),U=new b1(A,nt),$.reversedDepthBuffer&&h&&U.buffers.depth.setReversed(!0),F=A.createFramebuffer(),Z=A.createFramebuffer(),j=A.createFramebuffer(),rt=new Xx(A),ft=new l1,St=new S1(A,nt,U,ft,$,Vt,rt),P=new Hx(T),E=new Gm(A),Zt=new Cx(A,E),G=new Wx(A,E,rt,Zt),pt=new Yx(A,G,E,Zt,rt),Y=new qx(A,$,St),Et=new Lx(ft),mt=new a1(T,P,nt,$,Zt,Et),Pt=new R1(T,ft),Lt=new h1,Mt=new g1(nt),ne=new Rx(T,P,U,pt,u,l),Gt=new M1(T,pt,$),$t=new C1(A,rt,$,U),At=new Px(A,nt,rt),zt=new Gx(A,nt,rt),rt.programs=mt.programs,T.capabilities=$,T.extensions=nt,T.properties=ft,T.renderLists=Lt,T.shadowMap=Gt,T.state=U,T.info=rt}x!==In&&(R=new Jx(x,e.width,e.height,a,s,r));let Bt=new Jh(T,A);this.xr=Bt,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let L=nt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=nt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(L){L===void 0||L===bt||(bt=L,this.setSize(Ot,kt,!1))},this.getSize=function(L){return L.set(Ot,kt)},this.setSize=function(L,tt,wt=!0){if(Bt.isPresenting){fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ot=L,kt=tt,e.width=Math.floor(L*bt),e.height=Math.floor(tt*bt),wt===!0&&(e.style.width=L+"px",e.style.height=tt+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,L,tt)},this.getDrawingBufferSize=function(L){return L.set(Ot*bt,kt*bt).floor()},this.setDrawingBufferSize=function(L,tt,wt){Ot=L,kt=tt,bt=wt,e.width=Math.floor(L*wt),e.height=Math.floor(tt*wt),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,L,tt)},this.setEffects=function(L){if(x===In){de("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let tt=0;tt<L.length;tt++)if(L[tt].isOutputPass===!0){fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(st)},this.getViewport=function(L){return L.copy(J)},this.setViewport=function(L,tt,wt,gt){L.isVector4?J.set(L.x,L.y,L.z,L.w):J.set(L,tt,wt,gt),U.viewport(st.copy(J).multiplyScalar(H()).round())},this.getScissor=function(L){return L.copy(yt)},this.setScissor=function(L,tt,wt,gt){L.isVector4?yt.set(L.x,L.y,L.z,L.w):yt.set(L,tt,wt,gt),U.scissor(ut.copy(yt).multiplyScalar(H()).round())},this.getScissorTest=function(){return N},this.setScissorTest=function(L){U.setScissorTest(N=L)},this.setOpaqueSort=function(L){B=L},this.setTransparentSort=function(L){at=L},this.getClearColor=function(L){return L.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(L=!0,tt=!0,wt=!0){let gt=0;if(L){let vt=!1;if(D!==null){let qt=D.texture.format;vt=m.has(qt)}if(vt){let qt=D.texture.type,ie=y.has(qt),Yt=ne.getClearColor(),te=ne.getClearAlpha(),ue=Yt.r,me=Yt.g,Re=Yt.b;ie?(b[0]=ue,b[1]=me,b[2]=Re,b[3]=te,A.clearBufferuiv(A.COLOR,0,b)):(M[0]=ue,M[1]=me,M[2]=Re,M[3]=te,A.clearBufferiv(A.COLOR,0,M))}else gt|=A.COLOR_BUFFER_BIT}tt&&(gt|=A.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),wt&&(gt|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),gt!==0&&A.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),X=L},this.dispose=function(){e.removeEventListener("webglcontextlost",Me,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Kt,!1),R!==null&&R.dispose(),ne.dispose(),Lt.dispose(),Mt.dispose(),St.dispose(),ft.dispose(),P.dispose(),pt.dispose(),G.dispose(),Zt.dispose(),$t.dispose(),mt.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",cu),Bt.removeEventListener("sessionend",hu),_s.stop()};function Me(L){L.preventDefault(),Ah("WebGLRenderer: Context Lost."),O=!0}function ae(){Ah("WebGLRenderer: Context Restored."),O=!1;let L=rt.autoReset,tt=Gt.enabled,wt=Gt.autoUpdate,gt=Gt.needsUpdate,vt=Gt.type;pe(),rt.autoReset=L,Gt.enabled=tt,Gt.autoUpdate=wt,Gt.needsUpdate=gt,Gt.type=vt}function Kt(L){de("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function be(L){let tt=L.target;tt.removeEventListener("dispose",be),tn(tt)}function tn(L){oi(L),ft.remove(L)}function oi(L){let tt=ft.get(L).programs;tt!==void 0&&(tt.forEach(function(wt){mt.releaseProgram(wt)}),(L.isShaderMaterial||L.isNodeMaterial)&&mt.releaseShaderCache(L))}this.renderBufferDirect=function(L,tt,wt,gt,vt,qt){tt===null&&(tt=Ct);let ie=vt.isMesh&&vt.matrixWorld.determinantAffine()<0,Yt=Ap(L,tt,wt,gt,vt);U.setMaterial(gt,ie);let te=wt.index,ue=1;if(gt.wireframe===!0){if(te=G.getWireframeAttribute(wt),te===void 0)return;ue=2}let me=wt.drawRange,Re=wt.attributes.position,re=me.start*ue,Ee=(me.start+me.count)*ue;qt!==null&&(re=Math.max(re,qt.start*ue),Ee=Math.min(Ee,(qt.start+qt.count)*ue)),te!==null?(re=Math.max(re,0),Ee=Math.min(Ee,te.count)):Re!=null&&(re=Math.max(re,0),Ee=Math.min(Ee,Re.count));let Ke=Ee-re;if(Ke<0||Ke===1/0)return;Zt.setup(vt,gt,Yt,wt,te);let ke,Be=At;if(te!==null&&(ke=E.get(te),Be=zt,Be.setIndex(ke)),vt.isMesh)gt.wireframe===!0?(U.setLineWidth(gt.wireframeLinewidth*H()),Be.setMode(A.LINES)):Be.setMode(A.TRIANGLES);else if(vt.isLine){let mn=gt.linewidth;mn===void 0&&(mn=1),U.setLineWidth(mn*H()),vt.isLineSegments?Be.setMode(A.LINES):vt.isLineLoop?Be.setMode(A.LINE_LOOP):Be.setMode(A.LINE_STRIP)}else vt.isPoints?Be.setMode(A.POINTS):vt.isSprite&&Be.setMode(A.TRIANGLES);if(vt.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))Be.renderMultiDraw(vt._multiDrawStarts,vt._multiDrawCounts,vt._multiDrawCount);else{let mn=vt._multiDrawStarts,se=vt._multiDrawCounts,Tn=vt._multiDrawCount,Ne=te?E.get(te).bytesPerElement:1,Ms=ft.get(gt).currentProgram.getUniforms();for(let gn=0;gn<Tn;gn++)Ms.setValue(A,"_gl_DrawID",gn),Be.render(mn[gn]/Ne,se[gn])}else if(vt.isInstancedMesh)Be.renderInstances(re,Ke,vt.count);else if(wt.isInstancedBufferGeometry){let mn=wt._maxInstanceCount!==void 0?wt._maxInstanceCount:1/0,se=Math.min(wt.instanceCount,mn);Be.renderInstances(re,Ke,se)}else Be.render(re,Ke)};function lu(L,tt,wt,gt){X!==null&&L.isNodeMaterial&&X.setObject(gt,L),k===!0&&Et.setState(L,wt,!1),L.transparent===!0&&L.side===Qe&&L.forceSinglePass===!1?(L.side=rn,L.needsUpdate=!0,kr(L,tt,gt),L.side=jn,L.needsUpdate=!0,kr(L,tt,gt),L.side=Qe):kr(L,tt,gt)}this.compile=function(L,tt,wt=null){wt===null&&(wt=L),X!==null&&X.renderStart(L,tt,wt),S=Mt.get(wt),S.init(tt),v.push(S),wt.traverseVisible(function(vt){vt.isLight&&vt.layers.test(tt.layers)&&(S.pushLight(vt),vt.castShadow&&S.pushShadow(vt))}),L!==wt&&L.traverseVisible(function(vt){vt.isLight&&vt.layers.test(tt.layers)&&(S.pushLight(vt),vt.castShadow&&S.pushShadow(vt))}),S.setupLights(),X!==null&&X.updateLights(S.state.lightsArray),ct=this.localClippingEnabled,k=Et.init(this.clippingPlanes,ct),k===!0&&Et.setGlobalState(this.clippingPlanes,tt),X!==null&&Gt.render(S.state.shadowsArray,wt,tt);let gt=new Set;return L.traverse(function(vt){if(!(vt.isMesh||vt.isPoints||vt.isLine||vt.isSprite))return;let qt=vt.material;if(qt)if(Array.isArray(qt))for(let ie=0;ie<qt.length;ie++){let Yt=qt[ie];lu(Yt,wt,tt,vt),gt.add(Yt)}else lu(qt,wt,tt,vt),gt.add(qt)}),S=v.pop(),X!==null&&X.renderEnd(),gt},this.compileAsync=function(L,tt,wt=null){let gt=this.compile(L,tt,wt);return new Promise(vt=>{function qt(){if(gt.forEach(function(ie){let te=ft.get(ie).currentProgram;(te===void 0||te.isReady())&&gt.delete(ie)}),gt.size===0){vt(L);return}setTimeout(qt,10)}nt.get("KHR_parallel_shader_compile")!==null?qt():setTimeout(qt,10)})};let pc=null;function Tp(L){pc&&pc(L)}function cu(){_s.stop()}function hu(){_s.start()}let _s=new md;_s.setAnimationLoop(Tp),typeof self<"u"&&_s.setContext(self),this.setAnimationLoop=function(L){pc=L,Bt.setAnimationLoop(L),L===null?_s.stop():_s.start()},Bt.addEventListener("sessionstart",cu),Bt.addEventListener("sessionend",hu),this.render=function(L,tt){if(tt!==void 0&&tt.isCamera!==!0){de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;X!==null&&X.renderStart(L,tt);let wt=Bt.enabled===!0&&Bt.isPresenting===!0,gt=R!==null&&(D===null||wt)&&R.begin(T,D);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),Bt.enabled===!0&&Bt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(tt),tt=Bt.getCamera()),L.isScene===!0&&L.onBeforeRender(T,L,tt,D),S=Mt.get(L,v.length),S.init(tt),S.state.textureUnits=St.getTextureUnits(),v.push(S),xt.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),tt.isArrayCamera?q.setFromArrayCamera(tt):C.setFromProjectionMatrix(xt,Jn,tt.reversedDepth),ct=this.localClippingEnabled,k=Et.init(this.clippingPlanes,ct),w=Lt.get(L,g.length),w.init(),g.push(w),this.info.render.frame++,Bt.enabled===!0&&Bt.isPresenting===!0){let ie=T.xr.getDepthSensingMesh();ie!==null&&mc(ie,tt,-1/0,T.sortObjects)}mc(L,tt,0,T.sortObjects),w.finish(),X!==null&&X.updateLights(S.state.lightsArray),T.sortObjects===!0&&w.sort(B,at),z=Bt.enabled===!1||Bt.isPresenting===!1||Bt.hasDepthSensing()===!1,z&&ne.addToRenderList(w,L),this.info.autoReset===!0&&this.info.reset(),k===!0&&Et.beginShadows();let vt=S.state.shadowsArray;if(Gt.render(vt,L,tt),k===!0&&Et.endShadows(),(gt&&R.hasRenderPass())===!1){let ie=w.opaque,Yt=w.transmissive;if(S.setupLights(),tt.isArrayCamera){let te=tt.cameras;if(Yt.length>0)for(let ue=0,me=te.length;ue<me;ue++){let Re=te[ue];fu(ie,Yt,L,Re)}z&&ne.render(L);for(let ue=0,me=te.length;ue<me;ue++){let Re=te[ue];uu(w,L,Re,Re.viewport)}}else Yt.length>0&&fu(ie,Yt,L,tt),z&&ne.render(L),uu(w,L,tt)}D!==null&&I===0&&(St.updateMultisampleRenderTarget(D),St.updateRenderTargetMipmap(D)),gt&&R.end(T),L.isScene===!0&&L.onAfterRender(T,L,tt),Zt.resetDefaultState(),V=-1,K=null,v.pop(),v.length>0?(S=v[v.length-1],St.setTextureUnits(S.state.textureUnits),k===!0&&Et.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,X!==null&&X.renderEnd()};function mc(L,tt,wt,gt){if(L.visible===!1)return;if(L.layers.test(tt.layers)){if(L.isGroup)wt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(tt);else if(L.isLight)S.pushLight(L),L.castShadow&&S.pushShadow(L);else if(L.isSprite){let ie=tt.isArrayCamera?q:C;if(!L.frustumCulled||L.intersectsFrustum(ie)){gt&&Rt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(xt);let Yt=pt.update(L),te=L.material;te.visible&&w.push(L,Yt,te,wt,Rt.z,null,tt)}}else if(L.isMesh||L.isLine||L.isPoints){let ie=tt.isArrayCamera?q:C;if(!L.frustumCulled||L.intersectsFrustum(ie)){let Yt=pt.update(L),te=L.material;if(gt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Rt.copy(L.boundingSphere.center)):(Yt.boundingSphere===null&&Yt.computeBoundingSphere(),Rt.copy(Yt.boundingSphere.center)),Rt.applyMatrix4(L.matrixWorld).applyMatrix4(xt)),Array.isArray(te)){let ue=Yt.groups;for(let me=0,Re=ue.length;me<Re;me++){let re=ue[me],Ee=te[re.materialIndex];Ee&&Ee.visible&&w.push(L,Yt,Ee,wt,Rt.z,re,tt)}}else te.visible&&w.push(L,Yt,te,wt,Rt.z,null,tt)}}}let qt=L.children;for(let ie=0,Yt=qt.length;ie<Yt;ie++)mc(qt[ie],tt,wt,gt)}function uu(L,tt,wt,gt){let{opaque:vt,transmissive:qt,transparent:ie}=L;S.setupLightsView(wt),k===!0&&Et.setGlobalState(T.clippingPlanes,wt),gt&&U.viewport(st.copy(gt)),vt.length>0&&Jo(vt,tt,wt),qt.length>0&&Jo(qt,tt,wt),ie.length>0&&Jo(ie,tt,wt),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function fu(L,tt,wt,gt){if((wt.isScene===!0?wt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[gt.id]===void 0){let re=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[gt.id]=new hn(1,1,{generateMipmaps:!0,type:re?vi:In,minFilter:zn,samples:Math.max(4,$.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}let qt=S.state.transmissionRenderTarget[gt.id],ie=gt.viewport||st;qt.setSize(ie.z*T.transmissionResolutionScale,ie.w*T.transmissionResolutionScale);let Yt=T.getRenderTarget(),te=T.getActiveCubeFace(),ue=T.getActiveMipmapLevel();T.setRenderTarget(qt),T.getClearColor(ot),Nt=T.getClearAlpha(),Nt<1&&T.setClearColor(16777215,.5),T.clear(),z&&ne.render(wt);let me=T.toneMapping;T.toneMapping=ti;let Re=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),S.setupLightsView(gt),k===!0&&Et.setGlobalState(T.clippingPlanes,gt),Jo(L,wt,gt),St.updateMultisampleRenderTarget(qt),St.updateRenderTargetMipmap(qt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Ee=0,Ke=tt.length;Ee<Ke;Ee++){let ke=tt[Ee],{object:Be,geometry:mn,material:se,group:Tn}=ke;if(se.side===Qe&&Be.layers.test(gt.layers)){let Ne=se.side;se.side=rn,se.needsUpdate=!0,du(Be,wt,gt,mn,se,Tn),se.side=Ne,se.needsUpdate=!0,re=!0}}re===!0&&(St.updateMultisampleRenderTarget(qt),St.updateRenderTargetMipmap(qt))}T.setRenderTarget(Yt,te,ue),T.setClearColor(ot,Nt),Re!==void 0&&(gt.viewport=Re),T.toneMapping=me}function Jo(L,tt,wt){let gt=tt.isScene===!0?tt.overrideMaterial:null;for(let vt=0,qt=L.length;vt<qt;vt++){let ie=L[vt],{object:Yt,geometry:te,group:ue}=ie,me=ie.material;me.allowOverride===!0&&gt!==null&&(me=gt),Yt.layers.test(wt.layers)&&du(Yt,tt,wt,te,me,ue)}}function du(L,tt,wt,gt,vt,qt){X!==null&&vt.isNodeMaterial&&X.setObject(L,vt),L.onBeforeRender(T,tt,wt,gt,vt,qt),L.modelViewMatrix.multiplyMatrices(wt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),vt.onBeforeRender(T,tt,wt,gt,L,qt),vt.transparent===!0&&vt.side===Qe&&vt.forceSinglePass===!1?(vt.side=rn,vt.needsUpdate=!0,T.renderBufferDirect(wt,tt,gt,vt,L,qt),vt.side=jn,vt.needsUpdate=!0,T.renderBufferDirect(wt,tt,gt,vt,L,qt),vt.side=Qe):T.renderBufferDirect(wt,tt,gt,vt,L,qt),L.onAfterRender(T,tt,wt,gt,vt,qt)}function pu(L){let tt=0;for(let wt of L)wt.texture!==null&&tt++;return tt}function kr(L,tt,wt){tt.isScene!==!0&&(tt=Ct);let gt=ft.get(L),vt=S.state.lights,qt=S.state.shadowsArray,ie=vt.state.version,Yt=mt.getParameters(L,vt.state,qt,tt,wt,S.state.lightProbeGridArray),te=mt.getProgramCacheKey(Yt),ue=gt.programs;gt.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?tt.environment:null,gt.fog=tt.fog;let me=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;gt.envMap=P.get(L.envMap||gt.environment,me),gt.envMapRotation=gt.environment!==null&&L.envMap===null?tt.environmentRotation:L.envMapRotation,ue===void 0&&(L.addEventListener("dispose",be),ue=new Map,gt.programs=ue,gt.programVariants=new Map);let Re=ue.get(te);if(Re!==void 0){if(gt.currentProgram===Re&&gt.lightsStateVersion===ie)return gu(L,Yt),Re}else Yt.uniforms=mt.getUniforms(L),X!==null&&L.isNodeMaterial&&X.build(L,wt,Yt),L.onBeforeCompile(Yt,T),Re=mt.acquireProgram(Yt,te),ue.set(te,Re),gt.uniforms=Yt.uniforms;let re=gt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(re.clippingPlanes=Et.uniform),gu(L,Yt),gt.needsLights=Cp(L),gt.lightsStateVersion=ie,gt.needsLights&&(re.ambientLightColor.value=vt.state.ambient,re.sunLights.value=vt.state.sun,re.sunLightShadows.value=vt.state.sunShadow,re.directionalLights.value=vt.state.directional,re.directionalLightShadows.value=vt.state.directionalShadow,re.spotLights.value=vt.state.spot,re.spotLightShadows.value=vt.state.spotShadow,re.rectAreaLights.value=vt.state.rectArea,re.ltc_1.value=vt.state.rectAreaLTC1,re.ltc_2.value=vt.state.rectAreaLTC2,re.pointLights.value=vt.state.point,re.pointLightShadows.value=vt.state.pointShadow,re.hemisphereLights.value=vt.state.hemi,re.sunShadowMatrix.value=vt.state.sunShadowMatrix,re.sunShadowCascade.value=vt.state.sunShadowCascade,re.directionalShadowMatrix.value=vt.state.directionalShadowMatrix,re.spotLightMatrix.value=vt.state.spotLightMatrix,re.spotLightMap.value=vt.state.spotLightMap,re.pointShadowMatrix.value=vt.state.pointShadowMatrix),gt.numLightProbeGrids=pu(S.state.lightProbeGridArray),gt.currentProgram=Re,gt.uniformsList=null,Re}function Ep(L,tt,wt,gt,vt){let qt=ft.get(L),ie=qt.currentProgram.id+","+gt+","+vt,Yt=qt.programVariants.get(ie);return Yt===void 0?(Yt=kr(L,tt,wt),qt.programVariants.set(ie,Yt)):(qt.currentProgram=Yt,qt.uniformsList=null,qt.outputColorSpace=gt,qt.toneMapping=vt),Yt}function mu(L){if(L.uniformsList===null){let tt=L.currentProgram.getUniforms();L.uniformsList=Ar.seqWithValue(tt.seq,L.uniforms)}return L.uniformsList}function gu(L,tt){let wt=ft.get(L);wt.outputColorSpace=tt.outputColorSpace,wt.batching=tt.batching,wt.batchingColor=tt.batchingColor,wt.instancing=tt.instancing,wt.instancingColor=tt.instancingColor,wt.instancingMorph=tt.instancingMorph,wt.skinning=tt.skinning,wt.morphTargets=tt.morphTargets,wt.morphNormals=tt.morphNormals,wt.morphColors=tt.morphColors,wt.morphTargetsCount=tt.morphTargetsCount,wt.numClippingPlanes=tt.numClippingPlanes,wt.numIntersection=tt.numClipIntersection,wt.vertexAlphas=tt.vertexAlphas,wt.vertexTangents=tt.vertexTangents,wt.toneMapping=tt.toneMapping}function Ap(L,tt,wt,gt,vt){tt.isScene!==!0&&(tt=Ct),St.resetTextureUnits();let qt=tt.fog,ie=gt.isMeshStandardMaterial||gt.isMeshLambertMaterial||gt.isMeshPhongMaterial?tt.environment:null,Yt=D===null?T.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ce.workingColorSpace,te=gt.isMeshStandardMaterial||gt.isMeshLambertMaterial&&!gt.envMap||gt.isMeshPhongMaterial&&!gt.envMap,ue=P.get(gt.envMap||ie,te),me=gt.vertexColors===!0&&!!wt.attributes.color&&wt.attributes.color.itemSize===4,Re=!!wt.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),re=!!wt.morphAttributes.position,Ee=!!wt.morphAttributes.normal,Ke=!!wt.morphAttributes.color,ke=ti;gt.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ke=T.toneMapping);let Be=wt.morphAttributes.position||wt.morphAttributes.normal||wt.morphAttributes.color,mn=Be!==void 0?Be.length:0,se=ft.get(gt),Tn=S.state.lights;if(k===!0&&(ct===!0||L!==K)){let We=L===K&&gt.id===V;Et.setState(gt,L,We)}let Ne=!1,Ms=!1;gt.version===se.__version?se.needsLights&&se.lightsStateVersion!==Tn.state.version||vt.isBatchedMesh&&se.batching===!1||!vt.isBatchedMesh&&se.batching===!0||vt.isBatchedMesh&&se.batchingColor===!0&&vt._colorsTexture===null||vt.isBatchedMesh&&se.batchingColor===!1&&vt._colorsTexture!==null||vt.isInstancedMesh&&se.instancing===!1||!vt.isInstancedMesh&&se.instancing===!0||vt.isSkinnedMesh&&se.skinning===!1||!vt.isSkinnedMesh&&se.skinning===!0||vt.isInstancedMesh&&se.instancingColor===!0&&vt.instanceColor===null||vt.isInstancedMesh&&se.instancingColor===!1&&vt.instanceColor!==null||vt.isInstancedMesh&&se.instancingMorph===!0&&vt.morphTexture===null||vt.isInstancedMesh&&se.instancingMorph===!1&&vt.morphTexture!==null||se.envMap!==ue||gt.fog===!0&&se.fog!==qt||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==Et.numPlanes||se.numIntersection!==Et.numIntersection)||se.vertexAlphas!==me||se.vertexTangents!==Re||se.morphTargets!==re||se.morphNormals!==Ee||se.morphColors!==Ke||se.morphTargetsCount!==mn||se.numLightProbeGrids!==pu(S.state.lightProbeGridArray)?Ne=!0:(se.outputColorSpace!==Yt||se.toneMapping!==ke)&&(Ms=!0):(Ne=!0,se.__version=gt.version);let gn=se.currentProgram;(Ne===!0||Ms===!0)&&(gn=Ms===!0?Ep(gt,tt,vt,Yt,ke):kr(gt,tt,vt),X&&gt.isNodeMaterial&&X.onUpdateProgram(gt,gn,se));let $o=!1,ts=!1,bs=!1,Le=gn.getUniforms(),ln=se.uniforms;if(U.useProgram(gn.program)&&($o=!0,ts=!0,bs=!0),gt.id!==V&&(V=gt.id,ts=!0),$o||K!==L){U.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Le.setValue(A,"projectionMatrix",L.projectionMatrix),Le.setValue(A,"viewMatrix",L.matrixWorldInverse);let sn=Le.map.cameraPosition;sn!==void 0&&sn.setValue(A,_t.setFromMatrixPosition(L.matrixWorld)),$.logarithmicDepthBuffer&&Le.setValue(A,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&Le.setValue(A,"isOrthographic",L.isOrthographicCamera===!0),K!==L&&(K=L,ts=!0,bs=!0)}if(se.needsLights&&(Tn.state.sunShadowMap.length>0&&Le.setValue(A,"sunShadowMap",Tn.state.sunShadowMap,St),Tn.state.directionalShadowMap.length>0&&Le.setValue(A,"directionalShadowMap",Tn.state.directionalShadowMap,St),Tn.state.spotShadowMap.length>0&&Le.setValue(A,"spotShadowMap",Tn.state.spotShadowMap,St),Tn.state.pointShadowMap.length>0&&Le.setValue(A,"pointShadowMap",Tn.state.pointShadowMap,St)),vt.isSkinnedMesh){Le.setOptional(A,vt,"bindMatrix"),Le.setOptional(A,vt,"bindMatrixInverse");let We=vt.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Le.setValue(A,"boneTexture",We.boneTexture,St))}vt.isBatchedMesh&&(Le.setOptional(A,vt,"batchingTexture"),Le.setValue(A,"batchingTexture",vt._matricesTexture,St),Le.setOptional(A,vt,"batchingIdTexture"),Le.setValue(A,"batchingIdTexture",vt._indirectTexture,St),Le.setOptional(A,vt,"batchingColorTexture"),vt._colorsTexture!==null&&Le.setValue(A,"batchingColorTexture",vt._colorsTexture,St));let ai=wt.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&Y.update(vt,wt,gn),(ts||se.receiveShadow!==vt.receiveShadow)&&(se.receiveShadow=vt.receiveShadow,Le.setValue(A,"receiveShadow",vt.receiveShadow)),(gt.isMeshStandardMaterial||gt.isMeshLambertMaterial||gt.isMeshPhongMaterial)&&gt.envMap===null&&tt.environment!==null&&(ln.envMapIntensity.value=tt.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=I1()),ts){if(Le.setValue(A,"toneMappingExposure",T.toneMappingExposure),se.needsLights&&Rp(ln,bs),qt&&gt.fog===!0&&Pt.refreshFogUniforms(ln,qt),Pt.refreshMaterialUniforms(ln,gt,bt,kt,S.state.transmissionRenderTarget[L.id]),se.needsLights&&se.numLightProbeGrids>0){let We=_,sn=0;for(let Si of S.state.lightProbeGridArray)Si.texture!==null&&(We.textures[sn]=Si.texture,We.min[sn]=Si.boundingBox.min,We.max[sn]=Si.boundingBox.max,We.resolution[sn]=Si.resolution,We.intensity[sn]=Si.intensity,sn++);for(let Si in We)We[Si].length=sn;ln.probesSH.value=We.textures,ln.probesMin.value=We.min,ln.probesMax.value=We.max,ln.probesResolution.value=We.resolution,ln.probesIntensity.value=We.intensity}Ar.upload(A,mu(se),ln,St)}if(gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(Ar.upload(A,mu(se),ln,St),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&Le.setValue(A,"center",vt.center),Le.setValue(A,"modelViewMatrix",vt.modelViewMatrix),Le.setValue(A,"normalMatrix",vt.normalMatrix),Le.setValue(A,"modelMatrix",vt.matrixWorld),gt.uniformsGroups!==void 0){let We=gt.uniformsGroups;for(let sn=0,Si=We.length;sn<Si;sn++){let vu=We[sn];$t.update(vu,gn),$t.bind(vu,gn)}}return gn}function Rp(L,tt){L.ambientLightColor.needsUpdate=tt,L.sunLights.needsUpdate=tt,L.sunLightShadows.needsUpdate=tt,L.directionalLights.needsUpdate=tt,L.directionalLightShadows.needsUpdate=tt,L.pointLights.needsUpdate=tt,L.pointLightShadows.needsUpdate=tt,L.spotLights.needsUpdate=tt,L.spotLightShadows.needsUpdate=tt,L.rectAreaLights.needsUpdate=tt,L.hemisphereLights.needsUpdate=tt}function Cp(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return lt},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(L,tt,wt){let gt=ft.get(L);gt.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,gt.__autoAllocateDepthBuffer===!1&&(gt.__useRenderToTexture=!1),ft.get(L.texture).__webglTexture=tt,ft.get(L.depthTexture).__webglTexture=gt.__autoAllocateDepthBuffer?void 0:wt,gt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,tt){let wt=ft.get(L);wt.__webglFramebuffer=tt,wt.__useDefaultFramebuffer=tt===void 0},this.setRenderTarget=function(L,tt=0,wt=0){D=L,lt=tt,I=wt;let gt=null,vt=!1,qt=!1;if(L){let Yt=ft.get(L);if(Yt.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(A.FRAMEBUFFER,Yt.__webglFramebuffer),st.copy(L.viewport),ut.copy(L.scissor),Ut=L.scissorTest,U.viewport(st),U.scissor(ut),U.setScissorTest(Ut),V=-1;return}else if(Yt.__webglFramebuffer===void 0)St.setupRenderTarget(L);else if(Yt.__hasExternalTextures)St.rebindTextures(L,ft.get(L.texture).__webglTexture,ft.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let me=L.depthTexture;if(Yt.__boundDepthTexture!==me){if(me!==null&&ft.has(me)&&(L.width!==me.image.width||L.height!==me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");St.setupDepthRenderbuffer(L)}}let te=L.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(qt=!0);let ue=ft.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ue[tt])?gt=ue[tt][wt]:gt=ue[tt],vt=!0):L.samples>0&&St.useMultisampledRTT(L)===!1?gt=ft.get(L).__webglMultisampledFramebuffer:Array.isArray(ue)?gt=ue[wt]:gt=ue,st.copy(L.viewport),ut.copy(L.scissor),Ut=L.scissorTest}else st.copy(J).multiplyScalar(bt).round(),ut.copy(yt).multiplyScalar(bt).round(),Ut=N;if(wt!==0&&(gt=F),U.bindFramebuffer(A.FRAMEBUFFER,gt)&&U.drawBuffers(L,gt),U.viewport(st),U.scissor(ut),U.setScissorTest(Ut),vt){let Yt=ft.get(L.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Yt.__webglTexture,wt)}else if(qt){let Yt=tt;for(let te=0;te<L.textures.length;te++){let ue=ft.get(L.textures[te]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+te,ue.__webglTexture,wt,Yt)}}else if(L!==null&&wt!==0){let Yt=ft.get(L.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Yt.__webglTexture,wt)}V=-1};function xu(L){let tt=ft.get(L);return(tt.__readFormat!==L.format||tt.__readType!==L.type)&&(tt.__readFormat=L.format,tt.__readType=L.type,tt.__formatReadable=$.textureFormatReadable(L.format),tt.__typeReadable=$.textureTypeReadable(L.type)),tt}this.readRenderTargetPixels=function(L,tt,wt,gt,vt,qt,ie,Yt=0){if(!(L&&L.isWebGLRenderTarget)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let te=ft.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ie!==void 0&&(te=te[ie]),Array.isArray(te)&&(te=te[0]),te){let ue=U.getBoundFramebuffer(A.READ_FRAMEBUFFER);U.bindFramebuffer(A.READ_FRAMEBUFFER,te);try{let me=L.textures[Yt],Re=me.format,re=me.type;L.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Yt);let Ee=xu(me);if(Ee.__formatReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=L.width-gt&&wt>=0&&wt<=L.height-vt&&A.readPixels(tt,wt,gt,vt,Vt.convert(Re),Vt.convert(re),qt)}finally{U.bindFramebuffer(A.READ_FRAMEBUFFER,ue)}}},this.readRenderTargetPixelsAsync=async function(L,tt,wt,gt,vt,qt,ie,Yt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let te=ft.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ie!==void 0&&(te=te[ie]),Array.isArray(te)&&(te=te[0]),te)if(tt>=0&&tt<=L.width-gt&&wt>=0&&wt<=L.height-vt){let ue=U.getBoundFramebuffer(A.READ_FRAMEBUFFER);U.bindFramebuffer(A.READ_FRAMEBUFFER,te);let me=L.textures[Yt],Re=me.format,re=me.type;L.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Yt);let Ee=xu(me);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Ke),A.bufferData(A.PIXEL_PACK_BUFFER,qt.byteLength,A.STREAM_READ),A.readPixels(tt,wt,gt,vt,Vt.convert(Re),Vt.convert(re),0),A.bindBuffer(A.PIXEL_PACK_BUFFER,null),U.bindFramebuffer(A.READ_FRAMEBUFFER,ue);let ke=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await zf(A,ke,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Ke),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,qt),A.bindBuffer(A.PIXEL_PACK_BUFFER,null),A.deleteBuffer(Ke),A.deleteSync(ke),qt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,tt=null,wt=0){let gt=Math.pow(2,-wt),vt=Math.floor(L.image.width*gt),qt=Math.floor(L.image.height*gt),ie=tt!==null?tt.x:0,Yt=tt!==null?tt.y:0;St.setTexture2D(L,0),U.activeTexture(A.TEXTURE0),A.copyTexSubImage2D(A.TEXTURE_2D,wt,0,0,ie,Yt,vt,qt),U.unbindTexture()},this.copyTextureToTexture=function(L,tt,wt=null,gt=null,vt=0,qt=0){let ie,Yt,te,ue,me,Re,re,Ee,Ke,ke=L.isCompressedTexture?L.mipmaps[qt]:L.image;if(wt!==null)ie=wt.max.x-wt.min.x,Yt=wt.max.y-wt.min.y,te=wt.isBox3?wt.max.z-wt.min.z:1,ue=wt.min.x,me=wt.min.y,Re=wt.isBox3?wt.min.z:0;else{let Le=Math.pow(2,-vt);ie=Math.floor(L.width*Le),Yt=Math.floor(L.height*Le),L.isDataArrayTexture?te=ke.depth:L.isData3DTexture?te=Math.floor(ke.depth*Le):te=1,ue=0,me=0,Re=0}gt!==null?(re=gt.x,Ee=gt.y,Ke=gt.z):(re=0,Ee=0,Ke=0);let Be=Vt.convert(tt.format),mn=Vt.convert(tt.type),se;tt.isData3DTexture?(St.setTexture3D(tt,0),se=A.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(St.setTexture2DArray(tt,0),se=A.TEXTURE_2D_ARRAY):(St.setTexture2D(tt,0),se=A.TEXTURE_2D),U.activeTexture(A.TEXTURE0),U.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,tt.flipY),U.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),U.pixelStorei(A.UNPACK_ALIGNMENT,tt.unpackAlignment);let Tn=U.getParameter(A.UNPACK_ROW_LENGTH),Ne=U.getParameter(A.UNPACK_IMAGE_HEIGHT),Ms=U.getParameter(A.UNPACK_SKIP_PIXELS),gn=U.getParameter(A.UNPACK_SKIP_ROWS),$o=U.getParameter(A.UNPACK_SKIP_IMAGES);U.pixelStorei(A.UNPACK_ROW_LENGTH,ke.width),U.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ke.height),U.pixelStorei(A.UNPACK_SKIP_PIXELS,ue),U.pixelStorei(A.UNPACK_SKIP_ROWS,me),U.pixelStorei(A.UNPACK_SKIP_IMAGES,Re);let ts=L.isDataArrayTexture||L.isData3DTexture,bs=tt.isDataArrayTexture||tt.isData3DTexture;if(L.isDepthTexture){let Le=ft.get(L),ln=ft.get(tt),ai=ft.get(Le.__renderTarget),We=ft.get(ln.__renderTarget);U.bindFramebuffer(A.READ_FRAMEBUFFER,ai.__webglFramebuffer),U.bindFramebuffer(A.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let sn=0;sn<te;sn++)ts&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ft.get(L).__webglTexture,vt,Re+sn),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ft.get(tt).__webglTexture,qt,Ke+sn)),A.blitFramebuffer(ue,me,ue+ie,me+Yt,re,Ee,re+ie,Ee+Yt,A.DEPTH_BUFFER_BIT,A.NEAREST);U.bindFramebuffer(A.READ_FRAMEBUFFER,null),U.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(vt!==0||L.isRenderTargetTexture||ft.has(L)){let Le=ft.get(L),ln=ft.get(tt);U.bindFramebuffer(A.READ_FRAMEBUFFER,Z),U.bindFramebuffer(A.DRAW_FRAMEBUFFER,j);for(let ai=0;ai<te;ai++)ts?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Le.__webglTexture,vt,Re+ai):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Le.__webglTexture,vt),bs?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ln.__webglTexture,qt,Ke+ai):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,ln.__webglTexture,qt),vt!==0?A.blitFramebuffer(ue,me,ue+ie,me+Yt,re,Ee,re+ie,Ee+Yt,A.COLOR_BUFFER_BIT,A.NEAREST):bs?A.copyTexSubImage3D(se,qt,re,Ee,Ke+ai,ue,me,ie,Yt):A.copyTexSubImage2D(se,qt,re,Ee,ue,me,ie,Yt);U.bindFramebuffer(A.READ_FRAMEBUFFER,null),U.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else bs?L.isDataTexture||L.isData3DTexture?A.texSubImage3D(se,qt,re,Ee,Ke,ie,Yt,te,Be,mn,ke.data):tt.isCompressedArrayTexture?A.compressedTexSubImage3D(se,qt,re,Ee,Ke,ke.width,ke.height,te,Be,ke.data):A.texSubImage3D(se,qt,re,Ee,Ke,ie,Yt,te,Be,mn,ke):L.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,qt,re,Ee,ie,Yt,Be,mn,ke.data):L.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,qt,re,Ee,ke.width,ke.height,Be,ke.data):A.texSubImage2D(A.TEXTURE_2D,qt,re,Ee,ie,Yt,Be,mn,ke);U.pixelStorei(A.UNPACK_ROW_LENGTH,Tn),U.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ne),U.pixelStorei(A.UNPACK_SKIP_PIXELS,Ms),U.pixelStorei(A.UNPACK_SKIP_ROWS,gn),U.pixelStorei(A.UNPACK_SKIP_IMAGES,$o),qt===0&&tt.generateMipmaps===!0&&tt.mipmapsAutoUpdate===!0&&A.generateMipmap(se),U.unbindTexture()},this.initRenderTarget=function(L){ft.get(L).__webglFramebuffer===void 0&&St.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?St.setTextureCube(L,0):L.isData3DTexture?St.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?St.setTexture2DArray(L,0):St.setTexture2D(L,0),U.unbindTexture()},this.resetState=function(){lt=0,I=0,D=null,U.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var ee=Math.PI*2,Wt=(n,t=0,e=1)=>n<t?t:n>e?e:n,Ft=(n,t,e)=>n+(t-n)*e,It=(n,t,e)=>(e=Wt((e-n)/(t-n)),e*e*(3-2*e)),oe=(n,t,e,i)=>Ft(n,t,1-Math.exp(-e*i)),ni=n=>(n=(n+Math.PI)%ee,n<0&&(n+=ee),n-Math.PI),Ze=(n,t,e,i)=>n+ni(t-n)*(1-Math.exp(-e*i)),Nn=n=>()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Ie=n=>n[Math.random()*n.length|0],ht=(n=1,t)=>t===void 0?Math.random()*n:n+Math.random()*(t-n),ic=(n,t)=>{let e=Math.imul(n,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Oe=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r);return Ft(Ft(ic(e,i),ic(e+1,i),o),Ft(ic(e,i+1),ic(e+1,i+1),o),a)*2-1},sc=(n,t,e=4)=>{let i=0,s=.5;for(let r=0;r<e;r++)i+=s*Oe(n,t),n=n*2.03+17.1,t=t*2.03+9.7,s*=.5;return i},it=(n=0,t=0,e=0)=>new et(n,t,e),Dt=n=>new Ae(n),Pr=(n,t=n)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,[e,e.getContext("2d",{willReadFrequently:!0})]},Ln=class{constructor(t=120,e=12,i=0){this.k=t,this.d=e,this.x=i,this.v=0}step(t,e){let i=Math.max(1,Math.ceil(e/.012)),s=e/i;for(;i--;)this.v+=((t-this.x)*this.k-this.v*this.d)*s,this.x+=this.v*s;return this.x}};var Rd=new Kn(new Uint8Array([255,255,255,255]),1,1);Rd.needsUpdate=!0;var le={uTime:{value:0},uWave:{value:new Se(0,0,0,999)},uWaveN:{value:it(0,0,0)},uBub:{value:new Se(0,0,0,0)},uBubN:{value:new Ht(1,0)},uSunD:{value:it(-.66,.62,-.36).normalize()},uMoonD:{value:it(.55,.7,-.42).normalize()},uSunC:{value:Dt(16777215)},uMoonC:{value:Dt(16777215)},uDayT:{value:Dt(16777215)},uDayB:{value:Dt(16777215)},uNigT:{value:Dt(16777215)},uNigB:{value:Dt(16777215)},uFogD:{value:Dt(16777215)},uFogN:{value:Dt(16777215)},uShad:{value:Rd},uBlob:{value:[0,1,2,3,4].map(()=>new Se(0,0,1,0))},uFoot:{value:[0,1,2].map(()=>new Se(999,999,1,0))},uAur:{value:1},uAurA:{value:Dt(2883488)},uAurB:{value:Dt(9067775)},uTrail:{value:null},uRoom:{value:0},uFire:{value:new Se(0,0,0,0)},uSee:{value:new Se(0,0,0,0)},uFogK:{value:new Ht(24,.0135)},uExpo:{value:1}},L1=(n,t,e=1)=>(n.set(t),n.r*=e,n.g*=e,n.b*=e,n);[["uSunC",16768156,2.65],["uDayT",10473471,.78],["uDayB",10469242,.42],["uFogD",12904164,.92],["uMoonC",13163263,1.65],["uNigT",8823538,.8],["uNigB",6262744,.5],["uFogN",4879032,.74]].forEach(([n,t,e])=>L1(le[n].value,t,e));var Ed=`
precision highp float; precision highp int;
uniform float uTime, uAur, uExpo, uRoom;
uniform vec4 uFire, uSee; uniform vec2 uFogK; uniform vec3 uAurA, uAurB; uniform sampler2D uTrail;
vec3 gP=vec3(0.);
uniform vec4 uWave, uBub; uniform vec3 uWaveN; uniform vec2 uBubN;
uniform vec3 uSunD, uMoonD, uSunC, uMoonC, uDayT, uDayB, uNigT, uNigB, uFogD, uFogN;
uniform vec4 uBlob[5]; uniform vec4 uFoot[3];
uniform sampler2D uShad;
/* x: night amount, y: wave rim, z: bubble rim, w: inside bubble */
vec4 timeAt(vec3 p){
  gP=p;
  float w = sin(p.x*1.35+uTime*1.3)*.22 + sin(p.z*1.75-uTime*1.05)*.2 + sin((p.x+p.y*1.4-p.z)*2.9+uTime*1.8)*.09;
  float d = distance(p,uWave.xyz) + w - uWave.w;
  float n = mix(uWaveN.y,uWaveN.x,smoothstep(-.7,.7,d));
  float rim = exp(-d*d*(d>0.?3.:.45))*uWaveN.z;
  float b = distance(p,uBub.xyz) + w*.38 - uBub.w;
  float k = 1.-smoothstep(-.42,.12,b);
  n = mix(n,uBubN.x,k*step(.01,uBub.w));
  return vec4(n,rim,exp(-b*b*(b>0.?30.:15.))*uBubN.y,k);
}
vec2 shadAt(vec3 p){
  gP=p; if(uRoom>.5) return vec2(1.);
  vec2 a = p.xz - uSunD.xz/uSunD.y*p.y, b = p.xz - uMoonD.xz/uMoonD.y*p.y;
  return vec2(texture(uShad,a/120.+.5).r, texture(uShad,b/120.+.5).g);
}
float blobs(vec3 p){
  float s=1.;
  for(int i=0;i<5;i++){ vec4 b=uBlob[i]; vec2 d=(p.xz-b.xy)/max(b.z,.01); s*=1.-b.w*exp(-dot(d,d)*2.2); }
  return s;
}
vec3 lit(vec3 alb, vec3 N, float n, vec2 sh, float ao, float wrap){
  float s = max((dot(N,uSunD)+wrap)/(1.+wrap),0.), m = max((dot(N,uMoonD)+wrap)/(1.+wrap),0.);
  float u = N.y*.5+.5;
  if(uRoom>.5){ /* indoors: warm lamplight, the hearth and a little of the season through the window */
    vec3 f=uFire.xyz-gP; float d=length(f); vec3 c=mix(vec3(.68,.50,.42),vec3(1.12,.95,.78),u)*ao;
    c+=vec3(1.9,.86,.32)*uFire.w*max(dot(N,f/d)*.6+.4,0.)/(1.+d*d*.16); c*=mix(vec3(1.12,1.08,.98),vec3(.84,.84,1.),n); return alb*c; }
  vec3 day = uSunC*s*sh.x + mix(uDayB,uDayT,u)*ao;
  vec3 nig = uMoonC*m*sh.y + mix(uNigB,uNigT,u)*ao;
  /* at night colours drift towards moonlit blue but keep their character */
  float g = dot(alb,vec3(.3,.55,.15));
  return mix(alb*day, mix(alb,vec3(g)*vec3(.72,.95,1.25),.42)*nig, n);
}
vec3 rimGlow(vec4 t){
  vec3 c = mix(vec3(1.7,1.05,.42),vec3(.35,.75,1.9),uWaveN.y);
  vec3 b = mix(vec3(1.5,1.0,.45),vec3(.38,.62,1.7),uBubN.x);
  return c*t.y*1.25 + b*t.z*.42;
}
vec3 fogged(vec3 c, vec3 P, float n, float k){
  float d = distance(P,cameraPosition);
  if(uRoom>.5) return c;
  float f = 1.-exp(-pow(max(d-uFogK.x,0.)*uFogK.y*k,1.35));
  f *= mix(1.,.55,smoothstep(0.,14.,P.y));
  return mix(c, mix(uFogD,uFogN,n), clamp(f,0.,.93));
}
vec4 fin(vec3 c){
  c *= uExpo;
  c = c*(1.+c*.12)/(1.+c*.42);              /* soft shoulder */
  c = mix(vec3(dot(c,vec3(.25,.6,.15))),c,1.12);
  return vec4(pow(max(c,0.),vec3(1./2.2)),1.);
}
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
const vec3 SNOW=vec3(.88,.93,1.);
/* how much snow lies on a surface that faces N */
float snowOn(vec3 N, vec3 P, float n, float bias){ return uRoom>.5?0.:n*smoothstep(.22,.55,N.y+bias+(vn(P.xz*1.9+P.y)-.5)*.35); }
/* tree parts between the camera and the fox dissolve */
void seeThrough(vec3 P, vec2 fc){ float nd=distance(P,cameraPosition); if(uRoom<.5&&nd<2.6&&h21(floor(fc)+.5)>smoothstep(1.,2.6,nd)) discard; if(uSee.w<.01) return; vec3 a=uSee.xyz-cameraPosition; float L=length(a); a/=L; vec3 q=P-cameraPosition; float t=dot(q,a); if(t>L-.9) return; float r=length(q-a*t); if(h21(floor(fc))<smoothstep(1.,.55,r/(uSee.w*(.45+.55*t/L)))*.97||t<1.1) discard; }
float fb(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*vn(p); p=p*2.03+vec2(7.1,3.7); a*=.5; } return s; }
`,Ad=/precision highp float; precision highp int;\n/;function Ve(n){let t=new fn({vertexShader:Ed.replace(Ad,"").replace(/void seeThrough.*\n/,"")+n.v,fragmentShader:Ed.replace(Ad,"")+n.f,uniforms:Object.assign({},le,n.u||{}),defines:n.d||{},side:n.side??jn,transparent:!!n.blend,depthWrite:n.dw??!n.blend,blending:n.blend||Qn});return n.a2c&&(t.alphaToCoverage=!0),n.pre&&(t.premultipliedAlpha=!0),t}var Cd=(n,t,e)=>{let i=le.uWave.value;return Math.hypot(n-i.x,t-i.y,e-i.z)<i.w?le.uWaveN.value.y:le.uWaveN.value.x};function ii(n,t,e){let i=le.uWave.value,s=le.uBub.value,r=Math.hypot(n-i.x,t-i.y,e-i.z)<i.w?le.uWaveN.value.y:le.uWaveN.value.x;return s.w>.01&&(r=Ft(r,le.uBubN.value.x,1-It(-.42,.12,Math.hypot(n-s.x,t-s.y,e-s.z)-s.w))),r}function Pd(n){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!1,antialias:!0,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!n});if(!e)return null;let i=new tc({canvas:t,context:e,antialias:!0});return i.outputColorSpace=Xi,i.toneMapping=ti,i}var Xe=60,ye=-.25,Oo=0,zo=-5,Nd=50,Dd=38,Jt={home:{x:0,z:0},den:{x:-9,z:-8},door:{x:-8.3,z:-4.3},sit:{x:4.6,z:-5.4,r:1.35},meadow:{x:2.5,z:4.5},lake:{x:17,z:-14,rx:10.2,rz:7.6},fall:{x:17,z:-23.2},hill:{x:-40,z:3},foot:{x:-13.5,z:3},oak:{x:14,z:12,r:1.7},beach:{x:39.5,z:15},peak:{x:-27,z:-33},bear:{x:-5,z:-27},grove:{x:40,z:-11},hare:{x:-8,z:18},nest:{x:-15.5,z:-4.5}},Kh=(n,t,e,i)=>{let s=1e9;for(let r=0;r<e.length-1;r++){let[o,a,l=0]=e[r],[c,f,d=0]=e[r+1],h=c-o,p=f-a,u=Wt(((n-o)*h+(t-a)*p)/(h*h+p*p)),x=n-o-h*u,m=t-a-p*u,y=Math.sqrt(x*x+m*m)-(i?Ft(l,d,u):0);y<s&&(s=y)}return s},N1=[[25.4,-11.5,2],[30.5,-8.5,1.7],[33,-2,1.7],[36.5,2.6,2],[46,3.4,3.4]],Fi=(n,t)=>{let e=Jt.lake,i=(n-e.x)/e.rx,s=(t-e.z)/e.rz,r=Math.atan2(s,i);return(Math.sqrt(i*i+s*s)-1-.07*Math.sin(r*3+1)-.04*Math.sin(r*5))*8.4},Mn=(n,t)=>43.5+1.6*Math.sin(t*.16)+It(-6,-28,t)*22+It(27,48,t)*16-n,bn=(n,t)=>Math.min(Fi(n,t),Kh(n,t,N1,1),Mn(n,t)),D1=[[[.5,22],[1,10],[0,1.5],[3.4,-3.2],[8.2,-8]],[[0,1.5],[-5,-.6],[-8.2,-3.4]],[[0,1.5],[-7,3.2],[-14,5.6],[-22,10.6],[-33,11.6],[-40,7],[-41,0],[-40,-11],[-36,-20],[-33.5,-27],[-28,-32]],[[1,8],[7,11],[11.5,14.8],[19,16.4],[29,13.6],[38,14.5]],[[-5,-.6],[-13.5,-9],[-11,-19],[-6,-23.5]],[[37.6,-4.6],[40,-10]]],Bs=(n,t)=>{let e=99;for(let i of D1)e=Math.min(e,Kh(n,t,i));return e+Oe(n*.9,t*.9)*.26},Id=(n,t,e)=>{let i=Math.max(e-Math.abs(n-t),0)/e;return Math.max(n,t)+i*i*e*.25},Ld=(n,t,e,i,s,r,o)=>{let a=(n-e)/s,l=(t-i)/r,c=Math.sqrt(a*a+l*l);return c<1?o*It(1,0,c):0};function U1(n,t){let e=bn(n,t),i=8.6*It(-14,-39,n)*It(19,8,Math.abs(t-3)),s=8.6*It(12,3,Kh(n,t,[[-42,0],[-40,-11],[-35,-22]])),r=sc(n*.11+5,t*.11+2,3)*.95+Oe(n*.8,t*.8)*.035,o=It(0,6,Math.min(Math.hypot(n+0,(t-1)*1.1)-6,Math.hypot(n+9,t+4)-2,Math.abs(t-3)+(n<-8&&n>-38?0:20)-3.5));r*=Ft(.25,1,o),r+=Id(Id(i,s,3),Ld(n,t,Jt.peak.x,Jt.peak.z,25,25,15),3),r+=6.4*It(-22.4,-24.3,t)*It(17,10,Math.abs(n-17));for(let[c,f]of[[-31,.6],[-24,5.2],[-19.5,1.2]]){let d=n-c;d>-3&&d<.3&&(r+=.62*It(-3,-.2,d)*It(1.9,1.2,Math.abs(t-f)))}r+=Ld(n,t,Jt.den.x,Jt.den.z,6,5.2,2.9);let a=Math.hypot((n-Oo)/Nd,(t-zo)/Dd);r+=It(1.02,1.4,a)*3.2*It(30,24,n),r=r*It(0,5,e)-.42*It(1.3,-.5,e);let l=Mn(n,t)<0?2.6:Fi(n,t)<0?1.6:1.15;return r-l*It(-.2,-4,e)}var yi=241,si=Xe*2/(yi-1),Fo=new Float32Array(yi*yi);for(let n=0;n<yi;n++)for(let t=0;t<yi;t++)Fo[t+yi*n]=U1(t*si-Xe,n*si-Xe);var jh=[],_i=(n,t)=>{if(n<100)return null;for(let e of jh)if(Math.abs(n-e.x)<20&&Math.abs(t-e.z)<20)return e;return null},Xt=(n,t)=>{if(n>100){let c=_i(n,t);return c&&c.h?c.h(n,t):0}let e=Wt((n+Xe)/si,0,yi-1.001),i=Wt((t+Xe)/si,0,yi-1.001),s=e|0,r=i|0,o=e-s,a=i-r,l=s+yi*r;return(Fo[l]*(1-o)+Fo[l+1]*o)*(1-a)+(Fo[l+yi]*(1-o)+Fo[l+yi+1]*o)*a},Sn=(n,t)=>n>100?0:Math.max(0,ye-Xt(n,t)),$h=new Map,F1=(n,t)=>(Math.floor(n/5)+500)*1e3+Math.floor(t/5)+500,O1=[];function Ki(n,t,e,i={}){let s={x:n,z:t,r:e,...i};O1.push(s);for(let r=Math.floor((n-e-1.2)/5);r<=Math.floor((n+e+1.2)/5);r++)for(let o=Math.floor((t-e-1.2)/5);o<=Math.floor((t+e+1.2)/5);o++){let a=(r+500)*1e3+o+500;($h.get(a)||$h.set(a,[]).get(a)).push(s)}return s}var z1=[],ps=(n,t)=>$h.get(F1(n,t))||z1,Qh=(n,t,e=.5)=>{for(let i of ps(n,t))if(Math.hypot(n-i.x,t-i.z)<i.r+e)return!1;return!0},Mi=(n,t)=>Math.hypot((n-Oo)/Nd,(t-zo)/Dd);function B1(n=256){let t=new Uint8Array(n*n*4),e=Nn(3),i=[4,8,16,32,64,128].map(o=>{let a=new Float32Array(o*o*4);for(let l=0;l<a.length;l++)a[l]=e();return[o,a]}),s=([o,a],l,c,f)=>{l*=o,c*=o;let d=Math.floor(l),h=Math.floor(c),p=l-d,u=c-h;p=p*p*(3-2*p),u=u*u*(3-2*u);let x=(m,y)=>a[(m%o+o*(y%o))*4+f];return Ft(Ft(x(d,h),x(d+1,h),p),Ft(x(d,h+1),x(d+1,h+1),p),u)};for(let o=0;o<n;o++)for(let a=0;a<n;a++){let l=a/n,c=o/n,f=(a+n*o)*4;t[f]=255*Wt((s(i[0],l,c,0)*.5+s(i[1],l,c,0)*.27+s(i[2],l,c,0)*.15+s(i[3],l,c,0)*.08)*1.5-.25),t[f+1]=255*Wt((s(i[2],l,c,1)*.5+s(i[3],l,c,1)*.3+s(i[4],l,c,1)*.2)*1.5-.25),t[f+2]=255*Wt((s(i[1],l,c,2)*.5+s(i[2],l,c,2)*.3+s(i[3],l,c,2)*.2)*1.5-.25),t[f+3]=255*s(i[5],l,c,3)}let r=new Kn(t,n,n);return r.wrapS=r.wrapT=di,r.minFilter=zn,r.magFilter=Ye,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}var Xn={value:null};function k1(){let[e,i]=Pr(1024),s=Nn(11),r=(d,h,p,u,x,m,y)=>{i.save(),i.translate(d,h),i.rotate(p);let b=i.createLinearGradient(0,0,u,0),M=_=>`rgb(${_},${_},${_})`;b.addColorStop(0,M(m*.72)),b.addColorStop(1,M(Math.min(255,m*1.08))),i.fillStyle=b,i.beginPath(),i.moveTo(0,0),y?(i.bezierCurveTo(u*.12,-x*1.1,u*.55,-x*.95,u,0),i.bezierCurveTo(u*.55,x*.95,u*.12,x*1.1,0,0)):(i.bezierCurveTo(u*.2,-x*1.25,u*.85,-x*1.1,u,0),i.bezierCurveTo(u*.85,x*1.1,u*.2,x*1.25,0,0)),i.fill(),i.strokeStyle="rgba(255,255,255,.28)",i.lineWidth=u*.035,i.beginPath(),i.moveTo(u*.05,0),i.lineTo(u*.9,0),i.stroke(),i.restore()},o=(d,h,p)=>{i.save(),i.beginPath(),i.rect(d*512+3,h*512+3,506,506),i.clip(),i.translate(d*512+512/2,h*512+512/2),p(),i.restore()},a=d=>()=>{let h=[];for(let p=0;p<74;p++){let u=s()*ee,x=Math.sqrt(s())*512*.37;h.push([Math.cos(u)*x,Math.sin(u)*x,u+(s()-.5)*1.8,x])}h.sort((p,u)=>u[3]-p[3]),h.forEach(([p,u,x,m],y)=>r(p,u,x,512*(d?.125:.14)*(.8+s()*.5),512*(d?.048:.055),Ft(135,238,y/74)*(.9+s()*.15),d))};o(0,0,a(0)),o(1,0,a(1)),o(0,1,()=>{let d=(h,p,u,x,m)=>{i.strokeStyle="rgb(96,84,70)",i.lineWidth=4,i.beginPath(),i.moveTo(h,p),i.lineTo(h+Math.cos(u)*x,p+Math.sin(u)*x),i.stroke();for(let y=0;y<m;y++){let b=y/m,M=h+Math.cos(u)*x*b,_=p+Math.sin(u)*x*b;for(let w of[1,-1]){let S=u+w*(.75-.25*b)+(s()-.5)*.3,g=512*.062*(1-.4*b),v=120+125*s()*(.55+.45*b);i.strokeStyle=`rgb(${v},${v},${v})`,i.lineWidth=4.2,i.lineCap="round",i.beginPath(),i.moveTo(M,_),i.lineTo(M+Math.cos(S)*g,_+Math.sin(S)*g),i.stroke()}}};for(let h=0;h<9;h++){let p=h/9,u=-512*.46+p*512*.8;for(let x of[1,-1])d(u,0,x*(.95-.3*p),512*.4*(1-p*.72),15)}d(-512*.47,0,0,512*.92,34)}),o(1,1,()=>{for(let d=0;d<22;d++){let h=d/22,p=512*.46-h*512*.9,u=512*.4*Math.sin(Math.PI*Math.min(1,.22+h*.8));for(let x of[1,-1])r(0,p,x>0?-.35-h*.5:Math.PI+.35+h*.5,u,512*.03,150+85*h,1)}i.strokeStyle="rgb(170,170,140)",i.lineWidth=5,i.beginPath(),i.moveTo(0,512*.48),i.lineTo(0,-512*.42),i.stroke()});let l=i.getImageData(0,0,1024,1024).data,c=new Uint8Array(1024*1024*4);for(let d=0;d<c.length;d+=4){let h=l[d+3];c[d]=c[d+1]=c[d+2]=h>40?l[d]:170,c[d+3]=h}let f=new Kn(c,1024,1024);return f.minFilter=zn,f.magFilter=Ye,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0,f}var ks=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.a=[],this.i=[]}v(t,e,i,s,r){return this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.c.push(i.r,i.g,i.b),this.u.push(s[0],s[1]),this.a.push(...r),this.p.length/3-1}geo(t,e,i,s,r){let o=this.p.length/3,a=t.attributes.position,l=t.attributes.normal,c=t.attributes.uv,f=new ge().getNormalMatrix(e),d=it(),h=it();for(let p=0;p<a.count;p++){d.fromBufferAttribute(a,p),h.fromBufferAttribute(l,p);let u=r?r(d,h,i):i;d.applyMatrix4(e),h.applyMatrix3(f).normalize(),this.v(d,h,u,c?[c.getX(p),c.getY(p)]:[0,0],s)}if(t.index)for(let p of t.index.array)this.i.push(p+o);else for(let p=0;p<a.count;p++)this.i.push(p+o)}build(){let t=new Fe,e=(i,s)=>new un(new Float32Array(i),s);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("color",e(this.c,3)),t.setAttribute("uv",e(this.u,2)),t.setAttribute("aux",e(this.a,4)),t.setIndex(this.i),t.computeBoundingSphere(),t}},ri=(n,t,e,i=1,s=i,r=i,o=0,a=0,l=0)=>new ve().compose(it(n,t,e),new cn().setFromEuler(new Un(a,o,l)),it(i,s,r)),Ud=`
attribute vec3 color; attribute vec4 aux; varying vec3 vC,vN,vP; varying vec2 vU; varying vec4 vA;
void main(){ vC=color; vU=uv; vA=aux; mat4 M=modelMatrix;
  #ifdef USE_INSTANCING
  M=M*instanceMatrix;
  #endif
  vec3 q=position;
  #ifdef SEASON
  float se=timeAt(M[3].xyz+vec3(0.,.3,0.)).x; q*=smoothstep(.12,.88,SEASON>.5?se:1.-se);
  #endif
  vN=normalize(mat3(M)*normal); vec4 w=M*vec4(q,1.); w.x+=sin(uTime*1.3+w.z)*aux.z; vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,H1=`
uniform sampler2D uNo; uniform float uPulse; varying vec3 vC,vN,vP; varying vec2 vU; varying vec4 vA;
void main(){
  vec3 N=normalize(vN), a=vC; vec4 t=timeAt(vP); float m=vA.x;
  if(m>.5&&m<3.5) seeThrough(vP,gl_FragCoord.xy);
  if(m>.5&&m<1.5){ float s=texture(uNo,vU*vec2(1.,.55)).g, d=texture(uNo,vU*vec2(2.,.13)+.3).r; a=mix(a,vec3(.05,.045,.05),smoothstep(.62,.72,s)*.85); a*=.82+.3*d; a=mix(a,vec3(.10,.085,.07),smoothstep(.9,.0,vU.y)*smoothstep(.35,.6,d)*.8); }
  else if(m>1.5&&m<2.5){ float r=texture(uNo,vU*vec2(3.,.28)).g, q=texture(uNo,vU*vec2(1.,.4)).r; a*=.45+.95*r; a=mix(a,vec3(.16,.27,.06),smoothstep(.5,.75,q)*smoothstep(2.6,.2,vU.y)*.75); a=mix(a,SNOW*.8,t.x*smoothstep(.55,.75,q+N.x*.25)*.7); N=normalize(N+vec3(r-.5,0.,r-.5)*.6); }
  else if(m>2.5&&m<3.5){ float r=texture(uNo,vP.xz*.35+vP.y*.31).g, q=texture(uNo,(vP.xy+vP.zz)*.17).r; a*=.7+.6*r; float k=smoothstep(.62,.86,N.y*.62+q*.42); a=mix(a,vec3(.17,.30,.055)*(.65+.8*r),k); N=normalize(N+(r-.5)*.5); }
  float sn=m>4.5?0.:snowOn(N,vP,t.x,-.12); a=mix(a,SNOW,sn);
  vec2 sh=mix(shadAt(vP),vec2(.88),max(smoothstep(2.,6.5,vP.y),m>.5&&m<2.5?.75:0.));
  vec3 c=lit(a,N,t.x,sh,vA.w,.15);
  c+=vC*vA.y*(1.-sn)*mix(mix(.35,1.,t.x),.6,uRoom)*(1.25+.25*sin(uTime*1.6+vP.x*3.))*(1.+uPulse*2.);
  vec3 V=normalize(cameraPosition-vP); c+=pow(1.-max(dot(N,V),0.),3.)*mix(uSunC*.10*sh.x,uMoonC*.22,t.x)*a*2.*(1.-uRoom);
  c+=rimGlow(t)*.55;
  gl_FragColor=fin(fogged(c,vP,t.x,1.));
}`,wn=(n={})=>Ve({v:Ud,f:H1,d:n.season===void 0?{}:{SEASON:n.season.toFixed(1)},side:n.two?Qe:jn,u:{uNo:Xn,uPulse:{value:0}}}),Hs=(n={})=>Ve({v:Ud,d:n.season===void 0?{}:{SEASON:n.season.toFixed(1)},blend:n.solid?void 0:Qn,dw:!!n.solid,u:{uNo:Xn,uPulse:{value:0}},f:`uniform sampler2D uNo; uniform float uPulse; varying vec3 vC,vN,vP; varying vec2 vU; varying vec4 vA;
void main(){ vec3 N=normalize(vN), V=normalize(cameraPosition-vP), R=reflect(-V,N); vec4 t=timeAt(vP); float f=pow(1.-max(dot(N,V),0.),2.), n=texture(uNo,vP.xy*.4+vP.z*.3).g; vec2 sh=shadAt(vP);
  vec3 c=vC*(.34+.5*n)*(.55+.45*N.y)*mix(1.,.62+.5*sh.y,t.x)+vec3(.55,.8,1.)*f*.75; c+=vec3(.75,.9,1.)*smoothstep(.55,.95,R.y+n*.25)*.38; c+=vC*(vA.y+uPulse)*(.8+.2*sin(uTime*2.+vP.x*4.)); c+=step(.985,h21(floor(vP.xy*26.+vP.z*9.)))*(.5+.5*sin(uTime*3.+vP.x*30.))*.8; c+=rimGlow(t)*.4;
  gl_FragColor=vec4(fin(fogged(c,vP,t.x,1.)).rgb,mix(.62,.95,f)*vA.w); }`}),V1=`
attribute vec3 color; attribute vec4 aux; varying vec3 vC,vN,vP; varying vec2 vU; varying vec4 vT; varying vec3 vO;
void main(){
  vec4 w=modelMatrix*vec4(position,1.); float s=aux.x; vT=timeAt(w.xyz); s*=1.-.6*vT.x;
  w.x+=(sin(uTime*1.1+aux.y+w.y*.5)+.5*sin(uTime*2.7+aux.y*3.))*s; w.y+=sin(uTime*1.7+aux.y*2.)*s*.5; w.z+=cos(uTime*.9+aux.y*1.7)*s*.7;
  vP=w.xyz; vN=normalize(normal); vC=color; vU=uv; vO=vec3(aux.w,aux.z,h11(aux.y*7.3)); gl_Position=projectionMatrix*viewMatrix*w; }`,W1=`
uniform sampler2D uLf; varying vec3 vC,vN,vP; varying vec2 vU; varying vec4 vT; varying vec3 vO;
void main(){
  float n=vT.x, k=vO.y; if(k>.5&&k<1.5&&vO.z<n*.42) discard; if(k>1.5&&k<2.5&&n>.5) discard;
  vec4 x=texture(uLf,vU); float a=clamp((x.a-.42)/max(fwidth(x.a),.02)+.5,0.,1.); if(a<.1) discard;
  seeThrough(vP,gl_FragCoord.xy);
  vec3 al=vC*(x.r*1.25), N=normalize(vN), V=normalize(cameraPosition-vP);
  float sn=k<.5? smoothstep(.42,.80,N.y*.45+x.r*.42+vO.z*.18) : .93; al=mix(al,SNOW*(.55+.62*x.r),n*sn);
  vec2 sh=mix(vec2(1.),shadAt(vP),step(vP.y,2.2));
  vec3 c=lit(al,N,n,sh,vO.x,.35)*mix(.62,1.,vO.x);
  float back=pow(max(dot(-V,uSunD),0.),2.); c+=(1.-n)*al*vec3(1.2,1.25,.35)*(back*1.3+.22)*vO.x*sh.x;
  float mb=pow(max(dot(-V,uMoonD),0.),2.); c+=n*al*vec3(.35,.55,.95)*(mb*.7+.10)*vO.x;
  c+=n*step(.93,h21(floor(vU*190.)+floor(vP.xz)))*(.5+.5*sin(uTime*2.5+vO.z*90.+vU.x*200.))*vec3(.5,.7,1.)*sn*.55;
  c+=rimGlow(vT)*.6*x.r;
  gl_FragColor=vec4(fin(fogged(c,vP,n,1.)).rgb,a);
}`,G1=`
uniform sampler2D uNo,uGT; varying vec3 vP,vN;
void main(){
  vec2 gu=vP.xz/${(Xe*2).toFixed(1)}+.5; vec3 a=texture(uGT,gu).rgb; vec4 n1=texture(uNo,vP.xz*.21), n2=texture(uNo,vP.xz*.83);
  a*=.70+.62*n2.g; a*=.88+.24*n1.r;
  vec4 t=timeAt(vP); vec2 sh=shadAt(vP); vec3 G=normalize(vN), N=normalize(vN+vec3(n2.g-.5,0.,n2.b-.5)*.35);
  float st=smoothstep(.84,.70,G.y+(n1.g-.5)*.16); float r=texture(uNo,vec2(vP.x+vP.z,vP.y*1.6)*.16).g; float r2=texture(uNo,vec2((vP.x-vP.z)*.10,vP.y*.55)).r; a=mix(a,mix(vec3(.30,.28,.27),vec3(.44,.41,.38),r2)*(.45+1.05*r)*(.8+.4*n2.g),st); N=normalize(N+vec3(r-.5,r2-.5,r-.5)*st*1.5);
  float sn=max(t.x*smoothstep(.36,.60,G.y+(n1.g-.5)*.25),smoothstep(10.2,12.6,vP.y+n1.r*2.5)*smoothstep(.55,.75,G.y));
  float wt=smoothstep(-.02,-.24,vP.y); a*=1.-wt*.35;
  if(sn>.01){ vec2 e=vec2(.0009,0.); float q=texture(uTrail,gu).r, qx=texture(uTrail,gu+e).r-texture(uTrail,gu-e).r, qz=texture(uTrail,gu+e.yx).r-texture(uTrail,gu-e.yx).r;
    vec3 s=SNOW*(.84+.17*n1.g+.05*n2.g); s=mix(s,vec3(.40,.54,.86),q*.62); vec3 M=normalize(G+vec3(n1.r-.5,0.,n1.b-.5)*.62+vec3(n2.g-.5,0.,n2.b-.5)*.20+vec3(qx,0.,qz)*1.2); a=mix(a,s,sn); N=normalize(mix(N,M,sn)); }
  vec3 c=lit(a,N,t.x,sh,.95,.1);
  c*=mix(1.,blobs(vP),.92);
  vec2 sg=floor(vP.xz*17.); float sp=h21(sg); c+=sn*step(.975,sp)*smoothstep(.5,.1,length(fract(vP.xz*17.)-.5))*pow(.5+.5*sin(uTime*2.2+sp*900.+dot(cameraPosition.xz,vec2(1.7,2.3))),3.)*mix(vec3(.5),vec3(.55,.75,1.25),t.x)*smoothstep(16.,5.,distance(vP,cameraPosition));
  float d=pow(n2.a,7.)*smoothstep(.55,.9,n1.g); c+=rimGlow(t)*(.55+.9*n2.g)+t.w*mix(vec3(.9,.6,.2),vec3(.18,.32,1.),uBubN.x)*d*1.6;
  gl_FragColor=fin(fogged(c,vP,t.x,1.));
}`,tu="varying vec3 vP,vN; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",Fd=`
vec3 shove(vec3 r,float k){ vec3 o=vec3(0.); for(int i=0;i<3;i++){ vec2 d=r.xz-uFoot[i].xy; float l=length(d), q=smoothstep(uFoot[i].z,uFoot[i].z*.25,l); o.xz+=d/max(l,.05)*q*.42*k; o.y-=q*.55*k; } return o; }
float gust(vec2 p){ return sin(p.x*.55+uTime*1.25)*.5+sin(p.y*.8-uTime*.95+p.x*.3)*.35+sin((p.x+p.y)*2.1+uTime*2.9)*.15; }`,X1=`
attribute vec4 aI; attribute vec3 aR; attribute vec3 aC; varying vec3 vC,vP; varying float vH; varying vec4 vT; varying vec2 vS; varying float vB;
${Fd}
void main(){
  float a=aI.w, h=aR.x, y=position.y; vec2 f=vec2(cos(a),sin(a)), sd=vec2(-f.y,f.x);
  vec3 root=aI.xyz; vT=timeAt(root); float n=vT.x; h*=mix(1.,step(.86,fract(a*7.7))*.8,smoothstep(.1,.9,n))*smoothstep(27.,19.,distance(root,cameraPosition))*smoothstep(1.4,3.4,distance(root,cameraPosition)); float g=(gust(root.xz)*.16+.05)*(1.-.6*n);
  vec3 b=vec3(f.x,0.,f.y)*position.z*h*.9; b.xz+=f*aR.y*y*y*h; b.xz+=vec2(1.,.45)*g*y*y*h*1.8;
  b.y=y*h*(1.-.18*y*abs(aR.y)); b.xz+=sd*position.x*aR.z*step(.01,h);
  b+=shove(root,1.)*y*h*1.35; b.y=max(b.y,.02*step(.01,h));
  vec3 w=root+b; vP=w; vH=y; vC=mix(aC,vec3(.62,.72,.86),n); vS=shadAt(root+vec3(0.,.2,0.)); vB=blobs(root); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,q1=`
varying vec3 vC,vP; varying float vH; varying vec4 vT; varying vec2 vS; varying float vB;
void main(){
  vec3 V=normalize(cameraPosition-vP); vec3 al=vC*mix(.55,1.55,vH)+vec3(.07,.08,0.)*vH*vH*(1.-vT.x);
  vec3 c=lit(al,normalize(vec3(0.,1.,.15)),vT.x,vS,mix(.6,1.1,vH),.2);
  c+=(1.-vT.x)*al*vec3(1.35,1.2,.25)*vH*vH*vS.x*(.16+.9*pow(max(dot(-V,uSunD),0.),2.));
  c*=mix(vB,1.,vH*.35); c+=rimGlow(vT)*(.35+vH*1.1);
  gl_FragColor=fin(fogged(c,vP,vT.x,1.));
}`,Y1=`
attribute vec4 aI; attribute vec4 aR; attribute vec3 aC; attribute vec4 aP; varying vec3 vC,vP; varying vec4 vT; varying float vG,vY; varying vec2 vS;
${Fd}
void main(){
  vec3 root=aI.xyz; float h=aR.x; vT=timeAt(root+vec3(0.,h,0.)); vS=shadAt(root+vec3(0.,.3,0.));
  float night=aR.z, op=smoothstep(.12,.88,mix(1.-vT.x,vT.x,night)); h*=op*mix(1.,.55,night)*smoothstep(30.,24.,distance(root,cameraPosition)); vec3 p=vec3(0.); vG=0.; vY=0.;
  float sw=gust(root.xz)*.10*(1.-night); vec3 sh=shove(root,1.)*h*1.1; vec3 top=vec3(sw,h,sw*.5)+sh;
  if(aP.w<.5){ float y=position.y; p=vec3(position.x*.02*step(.01,h),y*h,position.z*.02*step(.01,h)); p.xz+=(vec2(sw,sw*.5))*y*y*op; p+=sh*y*y; vC=mix(vec3(.12,.30,.06),vec3(.5,.75,1.),night); vY=y; }
  else {
    float s=aR.y*op*step(.01,h), ti=aP.w<1.5? mix(1.42,.18+aP.y,op) : 0.; float c=cos(ti), sn=sin(ti);
    vec3 q=aP.w<1.5? vec3(position.x*mix(1.,.6,night),0.,position.y): position; float cu=position.y*position.y*.35*op; if(aP.w<1.5){ q=vec3(q.x,q.z*sn+cu*c,q.z*c-cu*sn); }
    float a=aP.x+aI.w; q=vec3(q.x*cos(a)+q.z*sin(a),q.y,-q.x*sin(a)+q.z*cos(a))*s;
    float fx=.55; q=vec3(q.x,q.y*cos(fx)-q.z*sin(fx),q.y*sin(fx)+q.z*cos(fx)); p=top*op+q; vY=position.y;
    vC=aP.w<1.5? aC*mix(.72,1.12,position.y) : mix(vec3(1.,.62,.08),vec3(.95,.98,1.),night); vG=night*vT.x*(aP.w<1.5? .55+.5*position.y:1.3); }
  vP=root+p; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,Z1=`
varying vec3 vC,vP; varying vec4 vT; varying float vG,vY; varying vec2 vS;
void main(){ vec3 c=lit(vC,normalize(vec3(0.,1.,.35)),vT.x,vS,1.,.35)+vC*(1.-vT.x)*.22*vS.x; c+=vC*vG*.95+rimGlow(vT)*.6; gl_FragColor=fin(fogged(c,vP,vT.x,1.)); }`,J1=`
uniform sampler2D uNo; uniform float uCloud; varying vec3 vD;
vec3 aurora(vec3 d){
  float az=atan(d.x,-d.z)*.1591549, y=d.y; vec3 o=vec3(0.);
  for(int i=0;i<3;i++){ float f=float(i); float w=texture(uNo,vec2(az+f*.31+uTime*.004,.1+f*.27+uTime*.003)).r;
    float base=.16+f*.13+(w-.5)*.42; float h=y-base; float ray=texture(uNo,vec2(az*7.+w*.8+f*.4+uTime*.008,f*.33+uTime*.006)).g;
    float v=smoothstep(-.012,.035,h)*exp(-max(h,0.)*mix(10.,3.6,ray)); v*=.30+1.15*ray*ray; v*=.45+.75*smoothstep(.35,.7,texture(uNo,vec2(az*2.+f*.2,.6+uTime*.002)).r);
    o+=mix(uAurA,uAurB,smoothstep(0.,.32,h))*v*(1.-.22*f); }
  return o;
}
void main(){
  vec3 d=normalize(vD); float y=d.y; vec4 t=timeAt(cameraPosition*vec3(1.,0.,1.)+d*62.);
  vec2 q=d.xz/(max(y,0.)+.32);
  float c1=texture(uNo,q*.085+vec2(uTime*.0022,0.)).r, c2=texture(uNo,q*.21+vec2(uTime*.0035,.4)).b; float cl=smoothstep(.62-uCloud*.5,.92-uCloud*.4,c1*.74+c2*.42)*smoothstep(-.02,.16,y);
  vec3 sd=normalize(vec3(-.40,.30,-.85)); float sg=max(dot(d,sd),0.);
  vec3 day=mix(vec3(1.02,.96,.74),vec3(.36,.74,.98),smoothstep(-.05,.17,y)); day=mix(day,vec3(.09,.38,.86),smoothstep(.10,.75,y));
  day+=vec3(1.,.72,.34)*(pow(sg,8.)*.26+pow(sg,60.)*.5); day=mix(day,vec3(1.12,1.06,.98)-vec3(.16,.13,.05)*smoothstep(.4,.9,c2)-uCloud*.3,cl*.82);
  vec3 nig=mix(vec3(.15,.34,.58),vec3(.045,.11,.34),smoothstep(-.03,.34,y)); nig=mix(nig,vec3(.014,.022,.12),smoothstep(.3,1.,y));
  float mw=exp(-pow(dot(d,normalize(vec3(.72,.35,.42)))*2.6,2.)); nig+=mw*(vec3(.10,.10,.26)*c1+vec3(.12,.05,.16)*c2*c2)*smoothstep(.0,.3,y);
  vec2 su=vec2(atan(d.x,-d.z)*26.,asin(clamp(y,-1.,1.))*30.); vec2 si=floor(su), sf=fract(su)-.5; float h=h21(si); vec2 so=(vec2(h21(si+3.1),h21(si+7.7))-.5)*.6;
  float sz=.030+.11*pow(h21(si+1.7),9.); float st=smoothstep(sz,0.,length(sf-so)*(y>.8?1.6:1.))*step(.45,h)*(.55+.45*sin(uTime*(1.+3.*h)+h*40.)); vec3 stars=mix(vec3(1.,.86,.72),vec3(.72,.85,1.2),h21(si+9.))*st*1.5*smoothstep(.02,.22,y);
  vec3 md=normalize(vec3(.34,.42,-.84)); vec3 mx=normalize(cross(vec3(0.,1.,0.),md)), my=cross(md,mx); vec2 mp=vec2(dot(d,mx),dot(d,my)); float mr=length(mp), front=step(0.,dot(d,md));
  float disc=smoothstep(.062,.058,mr)*front; vec3 mc=vec3(1.25,1.2,1.02)*(.80+.28*texture(uNo,mp*2.2+.2).r)*(1.-.35*smoothstep(.0,.062,mr)*smoothstep(-.03,.05,mp.x-mp.y*.6));
  nig+=stars*(1.-disc)*(1.-cl*.6); nig=mix(nig,mc,disc); nig+=front*vec3(.42,.52,.85)*(exp(-mr*9.)*.42+exp(-mr*32.)*.5)*(1.-disc);
  nig+=vec3(.06,.09,.17)*cl*.55;
  if(t.x>.01) nig+=aurora(d)*1.3*uAur*(1.-disc)*(1.-uCloud)*smoothstep(.02,.1,y);
  nig=mix(nig,vec3(.22,.32,.52),uCloud*.8);
  vec3 c=mix(day,nig,t.x)+rimGlow(t)*.8;
  c=mix(c,mix(uFogD,uFogN,t.x),smoothstep(.10,-.04,y)*.85);
  gl_FragColor=fin(c);
}`,$1="varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=p.xyww; }",K1=`
uniform sampler2D uNo; uniform vec4 uRip[6]; varying vec3 vP,vN; varying float vE;
void main(){
  vec2 p=vP.xz; vec3 V=normalize(cameraPosition-vP); vec4 t=timeAt(vP); float I=smoothstep(.35,.6,t.x), tl=.5+.5*sin(vP.x*.2); vec2 sh=shadAt(vP); vec3 c=vec3(0.);
  if(I<.99){
  vec2 g=vec2(texture(uNo,p*.17+vec2(uTime*.012,uTime*.006)).g-texture(uNo,p*.17+vec2(uTime*.012+.012,uTime*.006)).g, texture(uNo,p*.23-vec2(uTime*.010,uTime*.013)).g-texture(uNo,p*.23-vec2(uTime*.010,uTime*.013+.012)).g)*1.1;
  g*=smoothstep(.16,.02,length(fwidth(p)));
  float ring=0.; for(int i=0;i<6;i++){ vec2 d=p-uRip[i].xy; float l=length(d), a=uRip[i].z; float w=(l-a*1.35)*7.; float e=exp(-w*w*.12)*exp(-a*1.3)*uRip[i].w; g+=d/max(l,.05)*sin(w*2.2)*e*.22; ring+=e*max(sin(w*2.2),0.); }
  vec3 N=normalize(vec3(g.x,.55,g.y)); vec3 R=reflect(-V,N); float y=clamp(R.y,0.,1.); float fr=.08+.80*pow(1.-max(dot(N,V),0.),2.6);
  float tree=smoothstep(.24,.14,R.y+(texture(uNo,vec2(atan(R.x,-R.z)*.6366,.3)).g-.5)*.22)*smoothstep(46.,38.,vP.x);
  vec3 ds=mix(vec3(.98,.97,.85),vec3(.40,.70,.95),smoothstep(.0,.55,y)); ds=mix(ds,vec3(.16,.34,.18),tree*.72);
  float dp=1.-vE; vec3 b=mix(vec3(.26,.62,.50),vec3(.05,.36,.42),smoothstep(.12,.55,dp)); b=mix(b,vec3(.03,.22,.34),smoothstep(.5,1.,dp)); b*=.72+.5*sh.x;
  /* sunlight wobbling on the bottom */
  float ca=texture(uNo,p*.42+vec2(uTime*.03,uTime*.02)).g*texture(uNo,p*.36-vec2(uTime*.024,uTime*.03)).g; b+=vec3(.55,.9,.7)*smoothstep(.34,.60,ca)*.34*smoothstep(1.,.1,dp)*sh.x;
  c=mix(b,ds,clamp(fr,0.,1.));
  float gl=pow(max(dot(R,normalize(vec3(-.40,.34,-.85))),0.),90.); c+=vec3(2.,1.7,1.2)*gl;
  float sp=smoothstep(.86,1.,texture(uNo,p*1.5+vec2(uTime*.05,0.)).g*.6+texture(uNo,p*1.2-vec2(0.,uTime*.045)).b*.5); c+=sp*vec3(.6,.62,.5)*smoothstep(30.,8.,distance(vP,cameraPosition));
  float sw=sin(vE*26.-uTime*1.5+texture(uNo,p*.12).r*6.)*.5+.5; float edge=smoothstep(.86,1.,vE+(texture(uNo,p*.5+uTime*.01).g-.5)*.10)+smoothstep(.80,.98,vE)*smoothstep(.72,.95,sw)*.55; c=mix(c,vec3(.88,.97,.92),clamp(edge,0.,1.)*.55);
  c+=ring*vec3(.3); }
  if(I>.01){
  float a1=texture(uNo,p*.055).r, a2=texture(uNo,p*.13+.4).r, fz=texture(uNo,p*.45).g, ds=smoothstep(.56,.74,texture(uNo,p*.075+.2).r*.7+fz*.36);
  float cr=smoothstep(.014,.0,abs(a1-.5))*.8+smoothstep(.012,.0,abs(a2-.52))*.5+smoothstep(.03,.0,abs(texture(uNo,p*.21+a1*.1).r-.47))*.25;
  vec3 N=normalize(vec3((fz-.5)*.10,1.,(a2-.5)*.10)), R=reflect(-V,N); float fr=.10+.75*pow(1.-max(dot(N,V),0.),3.);
  vec3 ic=mix(vec3(.12,.34,.62),vec3(.34,.62,.90),.25+.6*fz-.25*(1.-vE)); ic+=cr*vec3(.40,.52,.62); float tr=texture(uTrail,p/120.+.5).r; ic=mix(ic,vec3(.80,.92,1.05),tr*.75); ic=mix(ic,SNOW*.92,ds*.8*(1.-tr*.7)); ic=mix(ic,SNOW,smoothstep(.80,.97,vE+fz*.08));
  float mg=max(dot(R,normalize(vec3(.34,.42,-.84))),0.);
  vec3 k=ic*(.40+.62*sh.y)*vec3(.80,.90,1.08); vec3 rf=mix(vec3(.16,.36,.60),vec3(.05,.12,.36),smoothstep(0.,.6,R.y))+uAurA*uAur*(.10+.55*texture(uNo,vec2(p.x*.05+R.x*.3,uTime*.01)).r)*smoothstep(.1,.5,R.y); k=mix(k,rf,fr*(1.-ds*.8)); k+=vec3(1.,1.05,1.2)*(pow(mg,260.)*.9+pow(mg,30.)*.10)*(1.-ds*.7); k*=mix(1.,blobs(vP),.7);
  k+=step(.985,h21(floor(p*15.)))*pow(.5+.5*sin(uTime*2.+p.x*40.),3.)*vec3(.5,.7,1.)*.7; c=mix(c,k,I); c+=vec3(.7,.9,1.1)*smoothstep(.5,.0,abs(I-.5))*step(.01,I)*.25; }
  c+=rimGlow(t)*.8;
  gl_FragColor=fin(fogged(c,vP,t.x,.8));
}`;function j1(n){let e=new hn(2048,2048,{format:Tr,depthBuffer:!1,minFilter:Ye,magFilter:Ye}),i=40,s=new Float32Array(i*4),r=new Float32Array(i*4),o=new gi;o.setAttribute("position",new ce([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),o.setIndex([0,1,2,0,2,3]);let a=[s,r].map((b,M)=>{let _=new Fn(b,4);return _.setUsage(Er),o.setAttribute("i"+"AB"[M],_),_}),l=new fn({side:Qe,depthTest:!1,depthWrite:!1,transparent:!0,blending:Sr,blendEquation:hl,blendSrc:Us,blendDst:Us,vertexShader:`attribute vec4 iA,iB; varying vec2 u; varying vec2 k; void main(){ u=position.xy; k=vec2(iB.x,iA.w); vec2 q=position.xy*vec2(iA.z,iA.z*iB.z); float c=cos(iB.y),s=sin(iB.y); q=vec2(q.x*c+q.y*s,-q.x*s+q.y*c); gl_Position=vec4((iA.xy+q)/${Xe}.,0.,1.); }`,fragmentShader:`varying vec2 u; varying vec2 k; float e(vec2 p,vec2 c,vec2 r){ return smoothstep(1.15,.7,length((p-c)/r)); }
      void main(){ float v; if(k.x<.5) v=smoothstep(1.,.45,length(u)); else if(k.x<1.5){ v=e(u,vec2(0.,-.25),vec2(.5,.42)); for(int i=0;i<3;i++){ float f=float(i)-1.; v=max(v,e(u,vec2(f*.42,.42-abs(f)*.14),vec2(.2,.26))); } }
        else if(k.x<2.5){ v=max(e(u,vec2(0.,-.12),vec2(.2,.34)),e(u,vec2(0.,.42),vec2(.27,.22))); v=max(v,max(e(u,vec2(.22,.72),vec2(.10,.17)),e(u,vec2(-.22,.72),vec2(.10,.17)))); vec2 p=vec2(abs(u.x),u.y+.02); float r=length(p), an=atan(p.y,p.x); v=max(v,smoothstep(.72,.62,r)*smoothstep(-.35,-.2,an)*smoothstep(.75,.6,an)*.9); vec2 h=vec2(abs(u.x),u.y+.36); an=atan(h.y,h.x); v=max(v,smoothstep(.58,.48,length(h))*smoothstep(-1.45,-1.3,an)*smoothstep(-.5,-.7,an)*.9); }
        else v=smoothstep(1.,.3,abs(u.x))*smoothstep(1.,.94,abs(u.y)); gl_FragColor=vec4(v*k.y,0.,0.,1.); }`}),c=new he(o,l),f=new Pi,d=new fs,h=[];c.frustumCulled=!1,f.add(c);let p=new fn({side:Qe,depthTest:!1,transparent:!0,uniforms:{f:{value:1}},vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform float f; void main(){ gl_FragColor=vec4(0.,0.,0.,f); }"}),u=new he(new Pn(2,2),p),x=new Pi;u.frustumCulled=!1,x.add(u);let m=b=>{let M=n.autoClear;n.autoClear=!1,n.setRenderTarget(e),n.render(b,d),n.setRenderTarget(null),n.autoClear=M};p.uniforms.f.value=1,m(x),le.uTrail.value=e.texture;let y=0;return{stamp(b,M,_,w=1,S=0,g=0,v=1){b<100&&h.push([b,M,_,w,S,g,v])},line(b,M,_,w,S,g=1){let v=Math.hypot(_-b,w-M);v>.01&&v<3&&h.push([(b+_)/2,(M+w)/2,S,g,3,Math.atan2(_-b,w-M),(v/2+S*.3)/S])},clear(){h.length=0,y=1},fade(b){y=Math.max(y,b)},flush(){if(y&&(p.uniforms.f.value=y,y=0,m(x)),!h.length)return;let b=Math.min(i,h.length);h.splice(0,b).forEach((M,_)=>{s.set([M[0],M[1],M[2],M[3]],_*4),r.set([M[4],M[5],M[6],0],_*4)}),o.instanceCount=b,a.forEach(M=>M.needsUpdate=!0),m(f)}}}function Od(n,t,e){let i=new He;i.matrixAutoUpdate=!1,n.add(i),Xn.value=B1();let s=Nn(77),r={R:s},o={value:k1()},a=(z,H,A={})=>{let Q=new he(z,H);return A.position&&(Q.position.copy(A.position),A={...A},delete A.position),Object.assign(Q,A),Q.matrixAutoUpdate=!!A.move,Q.updateMatrix(),i.add(Q),Q};r.trail=j1(t);let l=512,c=new Uint8Array(l*l*4),f=new Float32Array(l*l),d=Dt(6265388),h=Dt(4161326),p=Dt(9286970),u=Dt(11111e3),x=Dt(14205068),m=Dt(4876836),y=Dt(5982762),b=Dt(0),M=z=>255*Math.sqrt(Math.sqrt(Wt(z))*Math.pow(Wt(z),.41)),_=[[Jt.sit,1.35],[Jt.den,2.2],[Jt.door,1.6],[Jt.oak,2.2],[Jt.nest,1.5],[Jt.bear,2.6]];for(let z=0;z<l;z++)for(let H=0;H<l;H++){let A=(H+.5)/l*2*Xe-Xe,Q=(z+.5)/l*2*Xe-Xe,nt=sc(A*.16,Q*.16,3),$=Oe(A*.7+9,Q*.7)*.5,U=bn(A,Q),rt=Xt(A,Q),ft=Mn(A,Q);b.copy(d).lerp(h,It(-.25,.35,nt)).lerp(p,It(.05,.5,$+nt*.4)*.65);let St=It(.95,.35,Bs(A,Q)),P=Math.max(It(1.1,.3,U),It(7.2,5.4,ft+$*2)),E=It(.92,1.06,Mi(A,Q)+nt*.08);b.lerp(m,E*.7).lerp(y,E*It(-.1,.4,$)*.55);for(let[Pt,Lt]of _)Math.abs(A-Pt.x)+Math.abs(Q-Pt.z)<Lt*3&&b.lerp(y,It(Lt*1.4,Lt*.5,Math.hypot(A-Pt.x,Q-Pt.z)+$)*.6);b.lerp(u,St*.8).lerp(x,P);let G=(H+l*z)*4;c[G]=M(b.r),c[G+1]=M(b.g),c[G+2]=M(b.b),c[G+3]=255;let pt=Math.hypot(Xt(A+.5,Q)-Xt(A-.5,Q),Xt(A,Q+.5)-Xt(A,Q-.5)),mt=(1-St)*(1-P)*(1-E*.5)*It(-.85,-.2,nt+.3)*It(.95,.6,pt)*It(13,9,rt)*It(.2,.8,U);for(let[Pt,Lt]of _)mt*=It(Lt*.7,Lt*1.15,Math.hypot(A-Pt.x,Q-Pt.z));f[H+l*z]=mt}let w=new Kn(c,l,l);w.colorSpace=En,w.minFilter=zn,w.magFilter=Ye,w.generateMipmaps=!0,w.anisotropy=4,w.needsUpdate=!0,r.groundPix={TD:c,TN:l};let S=(z,H)=>Wt(Math.floor((z+Xe)/(2*Xe)*l),0,l-1)+l*Wt(Math.floor((H+Xe)/(2*Xe)*l),0,l-1),g=(z,H)=>{let A=S(z,H)*4,Q=nt=>{let $=c[A+nt]/255;return $*$*(.86+.14*$)};return Dt(0).setRGB(Q(0),Q(1),Q(2),Xi)};r.dens=(z,H)=>f[S(z,H)];{let z=Ve({v:tu,f:G1,u:{uNo:Xn,uGT:{value:w}}}),H=30,A=(Q,nt)=>it(Xt(Q-si,nt)-Xt(Q+si,nt),2*si,Xt(Q,nt-si)-Xt(Q,nt+si)).normalize();for(let Q=0;Q<240;Q+=H)for(let nt=0;nt<240;nt+=H){let $=[],U=[],rt=[];for(let St=0;St<=H;St++)for(let P=0;P<=H;P++){let E=(nt+P)*si-Xe,G=(Q+St)*si-Xe;$.push(E,Xt(E,G),G);let pt=A(E,G);if(U.push(pt.x,pt.y,pt.z),P<H&&St<H){let mt=P+St*(H+1);rt.push(mt,mt+H+1,mt+1,mt+1,mt+H+1,mt+H+2)}}let ft=new Fe;ft.setAttribute("position",new ce($,3)),ft.setAttribute("normal",new ce(U,3)),ft.setIndex(rt),ft.computeBoundingSphere(),a(ft,z)}}let v=17,R=(z,H)=>Math.floor((z+100)/v)+","+Math.floor((H+100)/v),T={},O={},X=(z,H)=>T[R(z,H)]||=new ks,F=(z,H)=>O[R(z,H)]||=new ks,Z=X(0,0),j=(z,H,A,Q,nt=9,$=1)=>{let U=z.length,rt=Z.p.length/3,ft=0;for(let St=0;St<U;St++){let P=(z[St+1]||z[St]).clone().sub(z[St-1]||z[St]).normalize(),E=it(1,0,0).addScaledVector(P,-P.x).normalize(),G=P.clone().cross(E);St&&(ft+=z[St].distanceTo(z[St-1]));for(let pt=0;pt<=nt;pt++){let mt=pt/nt*ee,Pt=E.clone().multiplyScalar(Math.cos(mt)).addScaledVector(G,Math.sin(mt)),Lt=typeof H=="function"?H(St/(U-1),mt):Ft(H,H*.25,St/(U-1));Z.v(z[St].clone().addScaledVector(Pt,Lt),Pt,A,[pt/nt*$,ft],[Q,0,0,Ft(.62,1,It(0,.8,ft))])}}for(let St=0;St<U-1;St++)for(let P=0;P<nt;P++){let E=rt+St*(nt+1)+P,G=E+nt+1;Z.i.push(E,E+1,G,G,E+1,G+1)}},lt=(z,H,A,Q,nt,$,U,rt,ft,St,P,E,G=0)=>{let pt=ft%2*.5,mt=(ft>>1)*.5,Pt=z.p.length/3;for(let Lt=0;Lt<4;Lt++){let Mt=Lt===1||Lt===2?1:-1,Et=Lt>1?1:-1;z.p.push(H.x+A.x*Mt*nt+Q.x*Et*$,H.y+A.y*Mt*nt+Q.y*Et*$,H.z+A.z*Mt*nt+Q.z*Et*$),z.n.push(U.x,U.y,U.z),z.c.push(rt.r,rt.g,rt.b),z.u.push(pt+.006+(Mt*.5+.5)*.488,mt+.006+(.5-Et*.5)*.488),z.a.push(P,St,G,E)}z.i.push(Pt,Pt+1,Pt+2,Pt,Pt+2,Pt+3)},I=it(0,1,0),D=(z,H,A,Q,nt,$,U=.05,rt=1)=>{let ft=F(z.x,z.z);for(let St=0;St<A;St++){let P=it(s()*2-1,s()*2-1,s()*2-1).normalize();P.y=P.y*.9+.1;let E=Math.pow(s(),.45),G=z.clone().add(it(P.x*H*E,P.y*H*.78*E,P.z*H*E)),pt=it(s()-.5,s()*.5-.25,s()-.5).normalize(),mt=I.clone().cross(pt).normalize().applyAxisAngle(pt,s()*ee),Pt=pt.clone().cross(mt),Lt=Q.clone().multiplyScalar(.78+s()*.42).lerp(Dt(11980602),s()*.16),Mt=$*(.75+s()*.5);lt(ft,G,mt,Pt,Mt,Mt,P,Lt,nt,G.x+G.z+G.y,U,Wt(.42+.62*E*(.62+.38*P.y)),rt)}},V=(z,H,A)=>{Z=X(z,H);let Q=Xt(z,H)-.15,nt=(s()-.5)*.9,$=(s()-.5)*.7,U=ft=>it(z+nt*ft*ft+Math.sin(ft*5+z)*.08,Q+A*ft,H+$*ft*ft),rt=.13+A*.012;j([0,.05,.15,.35,.6,.85,1].map(U),ft=>rt*(1.35-ft*1.15)*(ft<.02?1.35:1),Dt(15789282),1,8);for(let ft=0;ft<10;ft++){let St=.36+.62*ft/10,P=ft*2.4+z,E=Ft(1.5,.5,It(.3,1,St))*A/8.5,G=U(St).add(it(Math.cos(P)*E*.8,.2,Math.sin(P)*E*.8));ft<8&&j([U(St-.05),U(St-.02).lerp(G,.5),G],.045,Dt(12169892),1,4),D(G,E,17,Dt(8369198),1,.66,.07)}Ki(z,H,.28,{tree:1})},K=(z,H,A)=>{Z=X(z,H);let Q=Xt(z,H)-.1,nt=Dt(s()<.5?3107381:3963448),$=F(z,H);j([it(z,Q,H),it(z,Q+A*.5,H),it(z,Q+A,H)],.1+A*.017,Dt(8018498),2,6);let U=Math.round(A*1.75);for(let rt=0;rt<U;rt++){let ft=rt/U,St=Ft(A*.27,.25,Math.pow(ft,.85)),P=Q+.55+ft*(A-.6),E=Math.round(Ft(8,5,ft));for(let G=0;G<E;G++){let pt=G/E*ee+rt*1.3+s()*.3,mt=-.34-.16*(1-ft)+s()*.1,Pt=it(Math.cos(pt)*Math.cos(mt),Math.sin(mt),Math.sin(pt)*Math.cos(mt)),Lt=it(-Math.sin(pt),0,Math.cos(pt)),Mt=St*(.85+s()*.3),Et=it(z,P,H).addScaledVector(Pt,Mt*.5);lt($,Et,Pt,Lt,Mt*.55,Mt*.42+.16,it(Math.cos(pt),.75,Math.sin(pt)).normalize(),nt.clone().multiplyScalar(.75+s()*.4),2,z+P+G,.025,Ft(.5,1,.4+.6*ft),0)}}Ki(z,H,.34,{tree:1})},st=(z,H,A,Q=6265396,nt=0)=>{let $=Xt(z,H);for(let U=0;U<4;U++){let rt=U*1.7+z;D(it(z+Math.cos(rt)*A*.5,$+A*(.42+.22*(U%2)),H+Math.sin(rt)*A*.4),A*.62,15,Dt(Q),nt,.42*A,.03,3)}},ut=(z,H,A)=>{let Q=Xt(z,H),nt=F(z,H),$=7;for(let U=0;U<$;U++){let rt=U/$*ee+s(),ft=it(Math.cos(rt)*.75,.66,Math.sin(rt)*.75).normalize(),St=it(-Math.sin(rt),0,Math.cos(rt));lt(nt,it(z,Q,H).addScaledVector(ft,A*.5),St,ft,A*.3,A*.55,it(ft.x*.4,1,ft.z*.4).normalize(),Dt(7319098).multiplyScalar(.8+s()*.4),3,z+U,.025,.85,2)}},Ut=z=>{let H=z.attributes.position,A=z.attributes.normal,Q={};for(let nt=0;nt<H.count;nt++){let $=H.getX(nt).toFixed(3)+H.getY(nt).toFixed(3)+H.getZ(nt).toFixed(3);(Q[$]||=[]).push(nt)}for(let nt in Q){let $=it(),U=it();Q[nt].forEach(rt=>$.add(U.fromBufferAttribute(A,rt))),$.normalize(),Q[nt].forEach(rt=>A.setXYZ(rt,$.x,$.y,$.z))}return z},ot=(z,H,A=3)=>{let Q=new Ns(1,A),nt=Q.attributes.position,$=it();for(let U=0;U<nt.count;U++){$.fromBufferAttribute(nt,U);let rt=1+Oe($.x*1.6+z,$.y*1.6+$.z*1.3+H)*.22;nt.setXYZ(U,$.x*rt,$.y*rt,$.z*rt)}return Q.computeVertexNormals(),Ut(Q)};r.rockG=ot,r.smoothN=Ut;let Nt=(z,H,A,Q=.7,nt=0,$=0,U=10131342)=>{X(z,H).geo(ot(z,H,A>.9?3:2),ri(z,Xt(z,H)+A*Q*.25+$,H,A,A*Q,A,nt),Dt(U),[3,0,0,.9]),A>.42&&Q>.3&&Ki(z,H,A*.82,{rock:1})},Ot=(z,H)=>{let A=[[0,1,12],[Jt.den.x,Jt.den.z+2,6.5],[Jt.oak.x,Jt.oak.z,7.5],[Jt.hare.x,Jt.hare.z,7.5],[Jt.bear.x,Jt.bear.z,5.5],[Jt.peak.x,Jt.peak.z,13],[Jt.fall.x,-25,7]];for(let[Q,nt,$]of A)if(Math.hypot(z-Q,H-nt)<$)return!1;return bn(z,H)>1.5&&Bs(z,H)>1.7&&!(z<-10&&z>-46&&Math.abs(H-3)<8.5)&&Xt(z,H)<10.5},kt=[],bt=(z,H,A)=>kt.some(Q=>Math.abs(Q[0]-z)<2.1&&Math.abs(Q[1]-H)<2.1)?!1:(kt.push([z,H]),(s()<(A?.56:.3)?V:K)(z,H,A?6+s()*3.5:8+s()*5),!0),B=0,at=0,J=0;for(;at<e.ring&&B++<6e3;){let z=s()*ee,H=1+Math.pow(s(),.9)*.3,A=Oo+Math.cos(z)*H*50,Q=zo+Math.sin(z)*H*38;Math.abs(A)>58||Math.abs(Q)>58||Mn(A,Q)<9||bn(A,Q)<1.8||Xt(A,Q)>11.5||Q>16&&H<1.06||bt(A,Q,H<1.1)&&at++}for(B=0;J<e.inner&&B++<9e3;){let z=-47+s()*88,H=-40+s()*70;Mi(z,H)>.98||Mn(z,H)<7||!Ot(z,H)||Oe(z*.085+3,H*.085)+(H<-14?.25:0)+(z>33?.5:0)<.02+s()*.3||bt(z,H,1)&&J++}let yt=0,N=0;for(;yt<90&&N++<4e3;){let z=-48+s()*90,H=-42+s()*76;Mn(z,H)<7||bn(z,H)<1||Bs(z,H)<1.5||Xt(z,H)>10||Math.hypot(z,H-1)<9.5||z<-10&&Math.abs(H-3)<7.5||!kt.some(Q=>Math.hypot(Q[0]-z,Q[1]-H)<3.4)&&s()<.85||(s()<.45?st(z,H,.8+s()*.7,s()<.5?5212720:7316026):ut(z,H,.9+s()*.5),yt++)}r.hides=[];for(let[z,H,A,Q]of[[-4.6,7.2,1.25,6265396],[7.6,1.4,1.2,5212720],[-12.8,9.2,1.3,7316026],[9.4,7.4,1.2,6265396],[2.8,13.6,1.3,5212720],[-3.6,-13.8,1.3,6265396],[-15.6,14.2,1.3,7316026],[20.4,9.6,1.25,6265396],[26.5,4.6,1.3,5212720],[27,16.6,1.2,7316026],[-14.6,-14.6,1.3,6265396]])st(z,H,A,Q),Ki(z,H,A*.75,{bush:1}),r.hides.push({x:z,z:H,r:A});for(let z=0;z<26;z++){let H=z*2.39,A=Jt.lake.x+Math.cos(H)*(Jt.lake.rx*1.06+s()*.5),Q=Jt.lake.z+Math.sin(H)*(Jt.lake.rz*1.07+s()*.5);bn(A,Q)>-.6&&Nt(A,Q,.2+s()*.32,.7,s()*6)}for(let[z,H,A]of[[-12.6,-10.6,.8],[12.2,-3.8,.6],[-4.2,11,.5],[6.6,16.6,.9],[22.5,4.6,1],[30.2,8.8,.8],[-20.5,14.5,1.1],[-11.4,-16.2,1.2],[-19,-23,1.6],[-33,-21,1.3],[-41,-18,1.5],[41,-5,.8],[36,21,1],[40.6,24,.7],[37.5,9.4,.55],[2.2,-23.6,1.3],[-32,-35,1.8],[-23,-36.5,1.5],[-29.8,-29,.9]])Nt(z,H,A,.75,z),r.hides.push(...A>.95?[{x:z,z:H,r:A}]:[]);Nt(Jt.sit.x,Jt.sit.z,1.5,.26,.3,.02);for(let[z,H,A,Q,nt]of[[13.6,-24,1.9,1.7,1.2],[20.5,-24,2,1.8,1.2],[11,-24.8,1.8,1.3,1.8],[23.4,-24.8,1.9,1.4,1.6],[14,-22.5,.9,.8,0],[20.2,-22.4,1,.8,0],[15,-25.4,1.5,1,5],[19.2,-25.6,1.5,1,4.9],[8.4,-24.6,1.6,1.3,.7],[26.2,-24.2,1.5,1.2,.8]])X(z,H).geo(ot(z,H,3),ri(z,-.3+A*Q*.5+nt,H,A,A*Q,A*.9,z),Dt(9276296),[3,0,0,.9]),nt<2&&Ki(z,H,A*.8);{let{x:z,z:H}=Jt.oak,A=Xt(z,H)-.25,Q=10;Z=X(z,H);let nt=St=>it(z+Math.sin(St*3)*.3,A+Q*St,H-St*.6);Ki(z,H,1.35),j([0,.03,.07,.12,.2,.32,.48,.66,.84,1].map(nt),(St,P)=>{let E=Math.pow(1-Wt(St/.16),2)*(.6+.6*Math.max(0,Math.sin(P*5+1)));return 1.05*(1-St*.55)+E*.9+Math.sin(P*3+St*9)*.05},Dt(9071180),2,26,3);for(let[St,P,E]of[[.15,.42,4.8],[2.6,.5,4],[4,.56,4],[5.3,.48,4.2],[1.4,.66,3.2],[3.3,.76,2.8]]){let G=nt(P),pt=G.clone().add(it(Math.cos(St)*E,.9+s(),Math.sin(St)*E));j([G,G.clone().lerp(pt,.5).add(it(0,.35,0)),pt],.34,Dt(8676682),2,8),D(pt,1.9,40,Dt(6987820),0,.92,.05),D(pt.clone().lerp(G,.4).add(it(0,1,0)),1.7,32,Dt(6067248),0,.9,.05)}D(nt(1).add(it(0,.6,0)),2.4,46,Dt(7645744),0,.95,.05),r.oakP=nt,r.oakArm=it(z+Math.cos(.15)*3.1,A+Q*.42+.95,H+Math.sin(.15)*3.1);let $=it(-.8,0,.6).normalize(),U=it(z,A+.85,H).addScaledVector($,.86);r.hollow=U.clone().addScaledVector($,.8).setY(Xt(U.x,U.z));let rt=new cn().setFromUnitVectors(it(0,0,1),$),ft=new ve().compose(U,rt,it(1,1,1));Z.geo(new je(.5,20,14).scale(.72,1.26,.3),ft,Dt(1839628),[5,0,0,.3]),Z.geo(new Ii(.53,.095,8,26).scale(.72,1.24,1.2),ft,Dt(8215874),[2,0,0,.85])}{let z=Jt.door.x,H=Jt.door.z-.9,A=Xt(z,H+.8);Z=X(z,H),Z.geo(ot(3,8,3),ri(z-.1,A+.55,H-1.75,2.5,2.15,2),Dt(9407090),[3,0,0,.9]),Ki(z-1,H-1.4,1.7),Ki(z+.9,H-1.4,1.7),r.den={x:z,y:A,z:H+.12};for(let nt=0;nt<15;nt++){let $=-.35+nt/14*(Math.PI+.7);Z.geo(ot(nt,2,1),ri(z+Math.cos($)*1.04,A+.82+Math.sin($)*1.04,H+.02,.2,.19,.26,0,0,$),Dt(12102548).multiplyScalar(.85+s()*.3),[0,0,0,.95])}Z.geo(new Cn(.95,.95,.5,28).rotateX(Math.PI/2),ri(z,A+.82,H-.3),Dt(2759184),[5,.25,0,.5]),Z.geo(new Cn(1,1.1,.12,20),ri(z,A-.02,H+.5),Dt(10721928),[3,0,0,1]);let Q=it(z+1,A+2.35,H-1.8);j([Q.clone().add(it(0,-.6,0)),Q,Q.clone().add(it(.02,.55,0))],()=>.26,Dt(10123880),3,9),r.chimney=Q.clone().add(it(0,.6,0));for(let nt of[-1,1]){let $=z+nt*1.75,U=H-.62-(nt>0?.02:0);Z.geo(new Ii(.3,.07,8,20),ri($,A+.95,U+.32,1,1,1,nt*.55),Dt(9067576),[5,0,0,1]),Z.geo(new On(.29,20),ri($,A+.95,U+.32,1,1,1,nt*.55),Dt(16761962),[5,1.5,0,1])}ut(z-2.9,H-.2,.9),ut(z+2.8,H-.3,.8),st(z-2.9,H-2.4,1.3)}st(Jt.nest.x-1.3,Jt.nest.z-.9,1.6,6002230),ut(Jt.nest.x+1.1,Jt.nest.z-1.2,.9);let C=new je(1,12,6,0,ee,0,Math.PI*.52),q=new Cn(.6,1,1,7,1,!0),k=[16743004,16757596,15227466,14256730,16748480];r.capG=C;for(let z=0;z<90;z++){let H=kt[s()*kt.length|0],A=H[0]+(s()-.5)*3,Q=H[1]+(s()-.5)*3,nt=.13+s()*.16;if(bn(A,Q)<.8||Bs(A,Q)<.7)continue;let $=Xt(A,Q),U=X(A,Q);U.geo(q,ri(A,$+nt*.5,Q,nt*.16,nt,nt*.16),Dt(15984338),[0,0,0,.9]),U.geo(C,ri(A,$+nt*.82,Q,nt*.52,nt*.46,nt*.52,0,s()*.2-.1,s()*.2-.1),Dt(k[z%5]),[0,0,0,1])}let ct=r.sm=wn(),xt=Object.values(T).map(z=>a(z.build(),ct)),_t=Ve({v:V1,f:W1,a2c:!0,side:Qe,u:{uLf:o}}),Rt=Object.values(O).map(z=>a(z.build(),_t));r.solids=xt,r.leafs=Rt;{let z=new On(1,20,.25,ee-.5);z.rotateX(-Math.PI/2);let H=new ks;H.geo(z,new ve,Dt(6134332),[5,0,0,1],($,U,rt)=>rt.clone().multiplyScalar(.72+.55*Math.hypot($.x,$.z)));let A=Jt.lake,Q=[];r.pads=[];for(let $=0;$<34;$++){let U=$*2.399,rt=Math.sqrt(($+4)/38)*.93,ft=A.x+Math.cos(U)*A.rx*rt,St=A.z+Math.sin(U)*A.rz*rt;if(Fi(ft,St)>-.8||Fi(ft,St)<-4.2)continue;let P=.3+s()*.32;Q.push(ri(ft,ye+.03,St,P,1,P,U)),r.pads.push(it(ft,ye+.03,St))}let nt=new Ps(H.build(),wn({season:0,two:1}),Q.length);Q.forEach(($,U)=>nt.setMatrixAt(U,$)),nt.computeBoundingSphere(),i.add(nt)}{let z=(P,E)=>new hn(P,P,Object.assign({depthBuffer:!1,minFilter:Ye},E)),H=z(2048),A=z(2048),Q=z(1024,{generateMipmaps:!0,minFilter:zn}),nt=new Pi,$=new fs,U=(P,E)=>new fn({side:Qe,depthTest:!1,uniforms:{L:{value:E},T:o},vertexShader:`attribute vec4 aux; uniform vec3 L; varying vec2 u; varying float y; void main(){ u=uv; y=aux.x>2.5&&aux.x<3.5?1.:position.y; vec2 p=position.xz-L.xz/L.y*position.y; gl_Position=vec4(p.x/${Xe}.,p.y/${Xe}.,0.,1.); }`,fragmentShader:`uniform sampler2D T; varying vec2 u; varying float y; void main(){ ${P?"if(texture(T,u).a<.42) discard;":""} gl_FragColor=vec4(0.,0.,0.,1.); }`}),rt=t.getClearColor(Dt(0)).clone(),ft=t.getClearAlpha();t.setClearColor(16777215,1);for(let[P,E]of[[H,le.uSunD.value],[A,le.uMoonD.value]]){nt.clear();for(let[G,pt]of[[xt,U(0,E)],[Rt,U(1,E)]])G.forEach(mt=>{let Pt=new he(mt.geometry,pt);Pt.frustumCulled=!1,nt.add(Pt)});t.setRenderTarget(P),t.clear(),t.render(nt,$)}nt.clear();let St=new he(new Pn(2,2),new fn({depthTest:!1,uniforms:{A:{value:H.texture},B:{value:A.texture}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform sampler2D A,B; varying vec2 u; void main(){ vec2 s=vec2(0.); float w=0.; for(int i=-3;i<=3;i++) for(int j=-3;j<=3;j++){ vec2 o=vec2(float(i),float(j))*.0007; float k=exp(-dot(vec2(float(i),float(j)),vec2(float(i),float(j)))*.16); s+=k*vec2(texture(A,u+o).r,texture(B,u+o).r); w+=k; } s/=w; gl_FragColor=vec4(mix(vec2(.24,.34),vec2(1.),s),1.,1.); }"}));St.frustumCulled=!1,nt.add(St),t.setRenderTarget(Q),t.render(nt,$),t.setRenderTarget(null),t.setClearColor(rt,ft),le.uShad.value=Q.texture,H.dispose(),A.dispose()}let Ct=(z,H,A,Q,nt)=>Object.values(z).map($=>{let U=new gi;for(let G in H.attributes)U.setAttribute(G,H.attributes[G]);U.setIndex(H.index),Q.forEach(([G,pt],mt)=>U.setAttribute(G,new Fn(new Float32Array($[mt]),pt)));let rt=$[0].length/4;U.instanceCount=rt;let ft=it(1e9,1e9,1e9),St=it(-1e9,-1e9,-1e9),P=it();for(let G=0;G<rt;G++)P.set($[0][G*4],$[0][G*4+1],$[0][G*4+2]),ft.min(P),St.max(P);let E=ft.clone().add(St).multiplyScalar(.5);return U.boundingSphere=new $n(E,ft.distanceTo(St)/2+.8),U.userData={full:rt,c:E},a(U,A,nt)});{let z=[],H=[];for(let[rt,ft,St]of[[0,0,1],[.5,.35,.82],[-.45,.4,.7]]){let P=z.length/3;for(let[E,G]of[[-1,0],[1,0],[-.72,.5],[.72,.5],[0,1]])z.push(E+rt*5,G*St,ft*.16);H.push(P,P+1,P+2,P+2,P+1,P+3,P+2,P+3,P+4)}let A=new Fe;A.setAttribute("position",new ce(z,3)),A.setIndex(H);let Q={},nt=9,$=0,U=0;for(;$<e.grass&&U++<e.grass*6;){let rt=-50+s()*100,ft=-44+s()*80;if(Mi(rt,ft)>1.06)continue;let St=f[S(rt,ft)];if(s()>St)continue;let P=Xt(rt,ft),E=(.18+s()*.17+It(.8,1.05,Mi(rt,ft))*.22+Math.max(0,Oe(rt*.35,ft*.35))*.2)*(.5+.5*St),G=Q[Math.floor(rt/nt)+","+Math.floor(ft/nt)]||=[[],[],[]],pt=g(rt,ft).multiplyScalar(.92+s()*.42);G[0].push(rt,P-.02,ft,s()*ee),G[1].push(E,.25+s()*.55,.032+s()*.022),G[2].push(pt.r,pt.g,pt.b),$++}r.grass=Ct(Q,A,Ve({v:X1,f:q1,side:Qe}),[["aI",4],["aR",3],["aC",3]])}{let z=[],H=[],A=[],Q=(...G)=>{let pt=z.length/3;G.forEach(([mt,Pt])=>{z.push(...mt),H.push(...Pt)});for(let mt=1;mt<G.length-1;mt++)A.push(pt,pt+mt,pt+mt+1)};Q([[-1,0,0],[0,0,0,0]],[[1,0,0],[0,0,0,0]],[[1,1,0],[0,0,0,0]],[[-1,1,0],[0,0,0,0]]),Q([[0,0,-1],[0,0,0,0]],[[0,0,1],[0,0,0,0]],[[0,1,1],[0,0,0,0]],[[0,1,-1],[0,0,0,0]]);for(let G=0;G<7;G++){let pt=[G/7*ee,G%2*.22,0,1];Q([[0,.05,0],pt],[[.2,.42,0],pt],[[.23,.72,0],pt],[[.1,.97,0],pt],[[-.1,.97,0],pt],[[-.23,.72,0],pt],[[-.2,.42,0],pt])}let nt=[0,0,0,2],$=[...Array(7)].map((G,pt)=>[[Math.cos(pt/7*ee)*.24,.06,Math.sin(pt/7*ee)*.24],nt]);Q([[0,.16,0],nt],...$,$[0]);let U=new Fe;U.setAttribute("position",new ce(z,3)),U.setAttribute("aP",new ce(H,4)),U.setIndex(A);let rt={},ft=[16777215,16767050,16746168,11111423,16740193],St=[10477823,12834047],P=0,E=0;for(r.flowers=[];P<e.flowers&&E++<4e4;){let G=s(),pt=s()*ee,mt=Math.sqrt(s()),Pt,Lt;if(G<.22)Pt=Jt.meadow.x+Math.cos(pt)*mt*4.6,Lt=Jt.meadow.z+Math.sin(pt)*mt*3.6;else if(G<.5)Pt=-38+s()*23,Lt=3+(s()-.5)*13;else if(G<.62)Pt=Jt.hare.x+Math.cos(pt)*mt*6,Lt=Jt.hare.z+Math.sin(pt)*mt*5;else if(Pt=-46+s()*86,Lt=-36+s()*66,Oe(Pt*.3+40,Lt*.3)<.15)continue;if(f[S(Pt,Lt)]<.5||Mi(Pt,Lt)>.97)continue;let Mt=s()<.24,Et=Oe(Pt*.3+7,Lt*.3),Gt=Dt(Mt?St[s()*2|0]:ft[Wt(Math.floor((Et*.5+.5)*5+(s()-.5)*2),0,4)]),ne=Xt(Pt,Lt),Y=.22+s()*.24,At=rt[Math.floor(Pt/9)+","+Math.floor(Lt/9)]||=[[],[],[]];At[0].push(Pt,ne,Lt,s()*ee),At[1].push(Y,.085+s()*.06,Mt?1:0,s()),At[2].push(Gt.r,Gt.g,Gt.b),Mt||r.flowers.push(it(Pt,ne+Y,Lt)),P++}r.blooms=Ct(rt,U,Ve({v:Y1,f:Z1,side:Qe}),[["aI",4],["aR",4],["aC",3]])}{let z={},A=(U,rt)=>Xt(U,rt)<ye+.12,Q=(U,rt,ft)=>{let St=U+","+rt;if(ft.m[St]!==void 0)return ft.m[St];let P=ye-(Math.abs(U)<=Xe&&Math.abs(rt)<=Xe?Xt(U,rt):-4);return ft.p.push(U,ye,rt),ft.e.push(Wt(1-P/1.5)),ft.m[St]=ft.p.length/3-1};for(let U=-Xe;U<Xe;U+=1)for(let rt=-4;rt<Xe;rt+=1){if(!A(rt,U)&&!A(rt+1,U)&&!A(rt,U+1)&&!A(rt+1,U+1)&&!A(rt+.5,U+.5))continue;let ft=z[Math.floor(rt/16)+","+Math.floor(U/16)]||={p:[],e:[],i:[],m:{}},St=Q(rt,U,ft),P=Q(rt+1,U,ft),E=Q(rt,U+1,ft),G=Q(rt+1,U+1,ft);ft.i.push(St,E,P,P,E,G)}let nt=z.far={p:[],e:[],i:[],m:{}};for(let[U,rt,ft,St]of[[60,-200,260,200],[20,60,60,200],[30,-200,60,-60]]){let P=nt.p.length/3;nt.p.push(U,ye,rt,ft,ye,rt,U,ye,St,ft,ye,St),nt.e.push(0,0,0,0),nt.i.push(P,P+2,P+1,P+1,P+2,P+3)}r.rip={value:[0,1,2,3,4,5].map(()=>new Se(0,0,9,0))},r.ripple=(U,rt,ft=1)=>{r.rip.value.reduce((P,E)=>P.z>E.z?P:E).set(U,rt,0,ft)};let $=Ve({v:tu.replace("void main(){","attribute float aE; varying float vE; void main(){ vE=aE;"),f:K1,u:{uNo:Xn,uRip:r.rip}});r.water=Object.values(z).map(U=>{let rt=new Fe;return rt.setAttribute("position",new ce(U.p,3)),rt.setAttribute("normal",new ce(U.p.map((ft,St)=>St%3===1?1:0),3)),rt.setAttribute("aE",new ce(U.e,1)),rt.setIndex(U.i),rt.computeBoundingSphere(),a(rt,$)})}{let A=[],Q=[],nt=[],$=rt=>[Ft(Xt(17,-25.4)+.1,ye,Math.pow(rt,1.5)),Ft(-24.9,-22.5,Math.pow(rt,.62))];for(let rt=0;rt<=20;rt++)for(let ft=0;ft<=10;ft++){let[St,P]=$(rt/20),E=ft/10*2-1;if(A.push(17+E*2.5*(1+rt/20*.16),St,P+(1-E*E)*.5*It(0,.2,rt/20)),Q.push(ft/10,rt/20),rt<20&&ft<10){let G=rt*11+ft;nt.push(G,G+11,G+1,G+1,G+11,G+12)}}let U=new Fe;U.setAttribute("position",new ce(A,3)),U.setAttribute("uv",new ce(Q,2)),U.setIndex(nt),U.computeVertexNormals(),r.fall=a(U,Ve({side:Qe,a2c:!0,u:{uNo:Xn},v:"varying vec3 vP,vN; varying vec2 vU; void main(){ vU=uv; vP=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",f:`uniform sampler2D uNo; varying vec3 vP,vN; varying vec2 vU; void main(){ vec4 t=timeAt(vP); float I=smoothstep(.35,.6,t.x); vec3 N=normalize(vN), V=normalize(cameraPosition-vP); float x=vU.x*4.6, y=vP.y;
      float ed=smoothstep(.0,.10,vU.x+(texture(uNo,vec2(y*.2,.1)).g-.5)*.12)*smoothstep(1.,.90,vU.x+(texture(uNo,vec2(y*.2,.6)).g-.5)*.12);
      float a1=texture(uNo,vec2(x*.32,y*.05+uTime*.42)).g, a2=texture(uNo,vec2(x*.75+.3,y*.09+uTime*.62)).g; float f=smoothstep(.35,.75,a1*.6+a2*.5); vec3 w=mix(vec3(.16,.50,.60),vec3(.95,1.02,1.),f)+smoothstep(.75,1.,vU.y)*.35*a2; w*=.85+.3*shadAt(vP).x;
      float s1=texture(uNo,vec2(x*.30,y*.02)).g, s2=texture(uNo,vec2(x*.9,y*.05+.4)).g; float rd=abs(fract(x*1.9+s1*1.4)-.5)*2.; vec3 ic=mix(vec3(.22,.46,.78),vec3(.72,.88,1.05),smoothstep(.1,.9,rd)*.7+s2*.35)*(.55+.5*max(N.z,0.)); ic+=pow(1.-abs(dot(N,V)),2.)*vec3(.4,.6,.9)*.5+step(.985,h21(floor(vP.xy*18.)))*(.5+.5*sin(uTime*2.5+vP.x*20.))*.8;
      float door=length((vP.xy-vec2(17.,.35))/vec2(.95,1.55))+(rd-.5)*.14; float al=ed; if(I>.5&&door<1.) discard; ic=mix(ic,vec3(.9,1.,1.15),smoothstep(1.16,1.0,door)*.7);
      vec3 c=mix(w,ic,I)+rimGlow(t)*.7; if(al<.2) discard; gl_FragColor=vec4(fin(fogged(c,vP,t.x,.8)).rgb,al); }`})),a(new Cn(1.7,1.7,3.6,18,1,!0,Math.PI/2,Math.PI),Ve({side:rn,v:tu,u:{uNo:Xn},f:"uniform sampler2D uNo; varying vec3 vP,vN; void main(){ vec4 t=timeAt(vP); float n=texture(uNo,vP.xy*.4).g; vec3 c=mix(vec3(.03,.05,.06),vec3(.10,.30,.62)*(.4+n),t.x)*(1.2-vP.y*.18); gl_FragColor=fin(c); }"}),{position:it(17,1.3,-22.6)})}{let z=new je(1,32,20),H=Ve({v:$1,f:J1,side:rn,dw:!1,u:{uNo:Xn,uCloud:r.cloud={value:0}}});r.sky=a(z,H,{frustumCulled:!1,renderOrder:5})}{let z=A=>It(.62,.95,Math.abs(A-Math.PI/2)),H=(A,Q,nt)=>{let[$,U]=Pr(2048,256),rt=Nn(A);if(U.fillStyle="#fff",nt){U.beginPath(),U.moveTo(0,256);for(let St=0;St<=2048;St+=8){let P=St/2048,E=P*ee-Math.PI,G=Math.abs(Math.sin(P*ee*3+1))*.35+Math.abs(Math.sin(P*ee*7+2.2))*.28+Math.sin(P*ee*19)*.05+Math.sin(P*ee*41)*.02;U.lineTo(St,256-250*(G*.95+.12)*z(E))}U.lineTo(2048,256),U.fill()}else for(let St=0;St<230;St++){let P=St/230*2048+rt()*9,E=z(P/2048*ee-Math.PI),G=(60+rt()*120)*Q*E,pt=G*(.15+rt()*.05);if(!(G<12))for(let mt of[-2048,0,2048]){U.beginPath(),U.moveTo(P+mt,256-G);let Pt=7;for(let Lt=1;Lt<=Pt;Lt++){let Mt=Lt/Pt;U.lineTo(P+mt+pt*Mt*(1+.1*rt()),256-G+G*Mt+5),U.lineTo(P+mt+pt*Mt*.62,256-G+G*Mt)}for(let Lt=Pt;Lt>=1;Lt--){let Mt=Lt/Pt;U.lineTo(P+mt-pt*Mt*.62,256-G+G*Mt),U.lineTo(P+mt-pt*Mt,256-G+G*Mt+5)}U.fill()}}if(!nt)for(let St=0;St<2048;St+=4)U.fillRect(St,256-34*z(St/2048*ee-Math.PI),5,40);let ft=new rs($);return ft.wrapS=di,ft.anisotropy=4,ft};[[72,22,21,.34,1,0],[92,30,8,.58,.92,0],[116,62,3,.74,1,1]].forEach(([A,Q,nt,$,U,rt])=>{let ft=new Cn(A,A,Q,64,1,!0,0,ee),St=Ve({side:rn,a2c:!0,u:{T:{value:H(nt,U,rt)},uF:{value:$},uNo:Xn},d:rt?{FELL:1}:{},v:"varying vec2 vU; varying vec3 vP; void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",f:`uniform sampler2D T,uNo; uniform float uF; varying vec2 vU; varying vec3 vP; void main(){ float az=atan(vP.x,-vP.z-5.)/6.2831853+.5; float a=texture(T,vec2(az,vU.y)).a, ab=texture(T,vec2(az,vU.y+.10)).a; a=clamp((a-.45)/max(fwidth(a),.02)+.5,0.,1.); if(a<.1) discard; vec4 t=timeAt(vP); float n=texture(uNo,vec2(az*14.,vU.y*2.)).g;
      #ifdef FELL
      float cap=smoothstep(.75,.2,ab+(n-.5)*.8); vec3 d=mix(mix(vec3(.26,.38,.46),vec3(.95,.97,1.),cap*.8),uFogD,uF+.2*(1.-vU.y)), w=mix(mix(vec3(.16,.26,.50),vec3(.52,.66,1.),.35+.65*cap),uFogN,uF*.6+.3*(1.-vU.y));
      #else
      vec3 d=mix(vec3(.10,.24,.11),uFogD,uF+.10*(1.-vU.y)), w=mix(mix(vec3(.05,.12,.22),vec3(.42,.56,.86),smoothstep(.42,.72,n)*.75),uFogN,uF*.62+.16*(1.-vU.y));
      #endif
      gl_FragColor=vec4(fin(mix(d,w,t.x)+rimGlow(t)*.4).rgb,a); }`});a(ft,St,{position:it(Oo,Q/2-(rt?6:1.5),zo),frustumCulled:!1})})}return r.gcol=g,r.M4=ri,r.add=a,r.kit={tube:(z,...H)=>{Z=z,j(...H)},rockG:ot},r.trees=kt,r.cull=z=>{let H=z.position,A=le.uRoom.value>.5;i.visible=!A,t.setClearColor(A?r.roomCol||2364170:10470616,1);for(let[Q,nt]of[[r.grass,27],[r.blooms,30]])for(let $ of Q){let U=$.geometry.boundingSphere;$.visible=!A&&Math.hypot(U.center.x-H.x,U.center.z-H.z)-U.radius<nt}},r.update=z=>{r.rip.value.forEach(H=>H.z+=z),r.trail.flush()},r}var Bo={glow:0,star:1,heart:2,leaf:3,note:4,z:5,puff:6,ring:7,petal:8,bang:9,drop:10,scent:11};function Q1(){let[t,e]=Pr(512),i=(o,a)=>{e.save(),e.translate(o%4*128+128/2,(o>>2)*128+128/2),e.fillStyle=e.strokeStyle="#fff",e.lineCap=e.lineJoin="round",a(),e.restore()},s=(o,a)=>{let l=e.createRadialGradient(0,0,0,0,0,o);a.forEach(([c,f])=>l.addColorStop(c,`rgba(255,255,255,${f})`)),e.fillStyle=l,e.fillRect(-o,-o,o*2,o*2)};i(0,()=>s(60,[[0,1],[.12,.85],[.3,.32],[.6,.08],[1,0]])),i(1,()=>{s(58,[[0,.7],[.2,.25],[.6,0]]),e.beginPath();for(let o=0;o<8;o++){let a=o%2?7:o%4?34:56,l=o/8*ee;e.lineTo(Math.cos(l)*a,Math.sin(l)*a)}e.fill()}),i(2,()=>{e.beginPath(),e.moveTo(0,42),e.bezierCurveTo(-68,-4,-40,-54,0,-22),e.bezierCurveTo(40,-54,68,-4,0,42),e.fill(),e.fillStyle="rgba(255,255,255,.0)"}),i(3,()=>{e.beginPath(),e.moveTo(-50,0),e.bezierCurveTo(-20,-40,30,-34,52,0),e.bezierCurveTo(30,34,-20,40,-50,0),e.fill(),e.globalCompositeOperation="destination-out",e.lineWidth=3,e.globalAlpha=.5,e.beginPath(),e.moveTo(-44,0),e.lineTo(40,0),e.stroke()}),i(4,()=>{e.beginPath(),e.ellipse(-14,30,18,13,-.4,0,ee),e.fill(),e.lineWidth=7,e.beginPath(),e.moveTo(1,26),e.lineTo(1,-42),e.quadraticCurveTo(10,-18,30,-12),e.stroke()}),i(5,()=>{e.lineWidth=13,e.beginPath(),e.moveTo(-26,-30),e.lineTo(26,-30),e.lineTo(-26,30),e.lineTo(26,30),e.stroke()}),i(6,()=>{[[0,0,46],[-18,8,34],[20,6,32]].forEach(([o,a,l])=>{e.save(),e.translate(o,a),s(l,[[0,.7],[.5,.42],[1,0]]),e.restore()})}),i(7,()=>{e.lineWidth=5,e.beginPath(),e.arc(0,0,52,0,ee),e.stroke(),e.globalAlpha=.25,e.lineWidth=14,e.beginPath(),e.arc(0,0,46,0,ee),e.stroke()}),i(8,()=>{e.beginPath(),e.ellipse(0,0,40,22,.3,0,ee),e.fill()}),i(9,()=>{e.beginPath(),e.roundRect(-9,-46,18,56,9),e.fill(),e.beginPath(),e.arc(0,34,11,0,ee),e.fill()}),i(10,()=>{e.beginPath(),e.arc(0,8,24,0,ee),e.fill()}),i(11,()=>{e.lineWidth=9,e.globalAlpha=.8,e.beginPath();for(let o=0;o<=24;o++){let a=o/24;e.lineTo(Math.sin(a*7)*18,46-a*92)}e.stroke()});let r=new rs(t);return r.premultiplyAlpha=!1,r}function zd(n,t,e){let s=new Float32Array(1440),r=new Float32Array(360*4),o=new Float32Array(360*4),a=[],l={value:Q1()},c=()=>{let g=new gi;return g.setAttribute("position",new ce([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),g.setIndex([0,1,2,0,2,3]),g},f={blending:Sr,blendEquation:Zi,blendSrc:Us,blendDst:wo,transparent:!0,depthWrite:!1},d=c(),h=[s,r,o].map((g,v)=>{let R=new Fn(g,4);return R.setUsage(Er),d.setAttribute("i"+"ABC"[v],R),R}),p=Ve({u:{T:l},v:"attribute vec4 iA,iB,iC; varying vec2 vU; varying vec4 vC; varying float vA; void main(){ float c=cos(iC.x),s=sin(iC.x); vec2 p=mat2(c,s,-s,c)*position.xy*iA.w; float i=iC.y; vU=(vec2(mod(i,4.),floor(i/4.))+vec2(position.x*.5+.5,.5-position.y*.5)*.96+.02)/4.; vU.y=1.-vU.y; vC=iB; vA=iC.z; vec4 v=viewMatrix*vec4(iA.xyz,1.); if(iC.w>.5) v=viewMatrix*vec4(iA.xyz+vec3(p.x,0.,p.y),1.); else v.xy+=p; gl_Position=projectionMatrix*v; }",f:"uniform sampler2D T; varying vec2 vU; varying vec4 vC; varying float vA; void main(){ float a=texture(T,vU).a*vC.a; if(a<.004) discard; gl_FragColor=vec4(vC.rgb*a,a*(1.-vA)); }"});Object.assign(p,f);let u=new he(d,p);u.frustumCulled=!1,u.renderOrder=20,n.add(u);let x={T:Bo,L:a,fall:{value:1},wind:{value:0},put(g){if(a.length>=360){let v=a.findIndex(R=>!R.keep);a.splice(Math.max(0,v),1)}return g.age=0,g.v||=it(),g.life||=1,g.rot||=0,g.a??=1,g.s2??=g.s,a.push(g),g},burst(g,v,R,T={}){for(let O=0;O<R;O++){let X=ht(ee),F=T.sp||1.6;x.put({t:g,p:v.clone().add(it(ht(-.2,.2),ht(.1),ht(-.2,.2)).multiplyScalar(T.w||1)),v:it(Math.cos(X)*ht(F),ht(.4,1)*(T.up??F),Math.sin(X)*ht(F)),g:T.g??0,s:ht(.6,1.2)*(T.s||.12),s2:T.s2,c:Dt(Ie(T.c||[16777215])),life:ht(.7,1.2)*(T.life||1),rot:ht(ee),vr:ht(-3,3)*(T.vr??1),add:T.add??1,drag:T.drag??1.4,wob:T.wob||0,a:T.a??1})}},hearts(g,v=4){for(let R=0;R<v;R++)x.put({t:Bo.heart,p:g.clone().add(it(ht(-.35,.35),ht(.2),ht(-.1,.2))),v:it(ht(-.2,.2),ht(.6,1),0),s:ht(.1,.17),c:Dt(Ie([16736138,16748464,16756928])),life:ht(1,1.6),rot:ht(-.3,.3),add:.1,wob:.5,drag:.6})},sparkle(g,v=10,R=[16773296,16765562,16777215]){x.burst(Bo.star,g,v,{c:R,s:.13,sp:1.3,up:1.6,g:-.6,life:1.1})},leaves(g,v=26){x.burst(Bo.leaf,g,v,{c:[14715436,14244138,15775290,12154668,13222458],s:.15,sp:2.4,up:4.2,g:-4.2,life:2.1,add:0,vr:2,drag:1.5,wob:1.2})},ringAt(g,v=16777215,R=.7){x.put({t:Bo.ring,p:g.clone().add(it(0,.06,0)),s:R*.25,s2:R,c:Dt(v),life:.55,add:.5,flat:1,a:.8})},update(g){for(let R=a.length-1;R>=0;R--){let T=a[R];if((T.age+=g)>=T.life){a.splice(R,1);continue}let O=Math.exp(-(T.drag??0)*g);if(T.v.multiplyScalar(O),T.v.y+=(T.g||0)*g,T.p.addScaledVector(T.v,g),T.rot+=(T.vr||0)*g,T.wob&&(T.p.x+=Math.sin(T.age*5+T.life*40)*T.wob*g*.5),T.g<-3){let X=Xt(T.p.x,T.p.z)+.04;T.p.y<X&&(T.p.y=X,T.v.set(0,0,0),T.vr=0)}T.fn&&T.fn(T,g)}let v=a.length;for(let R=0;R<v;R++){let T=a[R],O=T.age/T.life,X=T.keep?T.a:T.a*It(0,.12,O)*It(1,.6,O),F=R*4;s[F]=T.p.x,s[F+1]=T.p.y,s[F+2]=T.p.z,s[F+3]=Ft(T.s,T.s2,1-(1-O)*(1-O)),r[F]=T.c.r,r[F+1]=T.c.g,r[F+2]=T.c.b,r[F+3]=X,o[F]=T.rot,o[F+1]=T.t,o[F+2]=T.add??1,o[F+3]=T.flat?1:0}d.instanceCount=v,u.visible=v>0,h.forEach(R=>{R.clearUpdateRanges(),R.addUpdateRange(0,v*4),R.needsUpdate=!0}),S(g)}};{let g=c(),v=e.motes,R=new Float32Array(v*4);for(let X=0;X<R.length;X++)R[X]=Math.random();g.setAttribute("iS",new Fn(R,4)),g.instanceCount=v;let T=Ve({u:{T:l,uC:x.center={value:it()},uFall:x.fall,uWind:x.wind},v:`attribute vec4 iS; uniform vec3 uC; uniform float uFall,uWind; varying vec2 vU; varying vec4 vC; varying float vA; void main(){ vec3 c=(iS.xyz-.5)*vec3(26.,5.,26.); c+=vec3(sin(uTime*.31+iS.w*40.),sin(uTime*.47+iS.x*30.)*.5,cos(uTime*.27+iS.y*50.))*1.3; c.x+=uTime*uWind*(3.+3.*iS.w); vec2 b=vec2(26.); c.xz=mod(c.xz-uC.xz+b*.5,b)-b*.5+uC.xz;
      float n=timeAt(vec3(c.x,uC.y+1.,c.z)).x; float y0=abs(c.y)*.95+.25, y1=mod(iS.y*9.-uTime*(.55+.5*iS.w)*(1.+uWind*1.6),9.)-.6; c.y=uC.y+mix(y0,y1,step(.5,n)); float ed=smoothstep(13.,9.,abs(c.x-uC.x))*smoothstep(13.,9.,abs(c.z-uC.z)); float s=mix(.028+.03*iS.w,(.030+.035*iS.w*iS.w)*step(iS.z,uFall),n);
      vC=mix(vec4(1.,.93,.66,.55),vec4(.86,.93,1.,1.),n)*vec4(1.,1.,1.,ed*(1.-uRoom)); vA=n*.8; float tl=mix(0.,10.,n); vU=(vec2(mod(tl,4.),floor(tl/4.))+vec2(position.x*.5+.5,.5-position.y*.5)*.96+.02)/4.; vU.y=1.-vU.y; vec4 v=viewMatrix*vec4(c,1.); v.xy+=position.xy*s*(1.+uWind*.6); gl_Position=projectionMatrix*v; }`,f:"uniform sampler2D T; varying vec2 vU; varying vec4 vC; varying float vA; void main(){ float a=texture(T,vU).a*vC.a; if(a<.01) discard; gl_FragColor=vec4(vC.rgb*a*mix(1.25,.95,vA),a*vA); }"});Object.assign(T,f);let O=new he(g,T);O.frustumCulled=!1,O.renderOrder=19,n.add(O),x.motes=O}{let g=Ve({v:"varying vec3 vN,vP; void main(){ vec4 w=vec4(uBub.xyz+position*uBub.w,1.); vP=w.xyz; vN=position; gl_Position=projectionMatrix*viewMatrix*w; }",f:"varying vec3 vN,vP; void main(){ vec3 V=normalize(cameraPosition-vP), N=normalize(vN); float f=pow(1.-abs(dot(N,V)),2.4); float sh=.5+.5*sin(vP.y*3.+vP.x*2.+uTime*.9); vec3 c=mix(mix(vec3(1.,.72,.30),vec3(1.,.90,.62),sh),mix(vec3(.30,.45,1.),vec3(.58,.40,1.),sh),uBubN.x); vec2 g=vec2(atan(N.x,N.z)*5.,N.y*7.); float h=h21(floor(g)); float s=smoothstep(.13,.0,length(fract(g)-.5+(h-.5)*.4))*step(.72,h)*(.4+.6*sin(uTime*2.+h*60.)); float a=f*.30+max(s,0.)*.55; gl_FragColor=vec4(c*a*uBubN.y*smoothstep(.02,.18,N.y),0.); }"});Object.assign(g,f);let v=new he(new je(1,36,18,0,ee,0,Math.PI*.55),g);v.frustumCulled=!1,v.renderOrder=18,n.add(v),x.dome=v}let m=13,y=()=>{let g=x.center.value,v=t.flowers.filter(R=>Math.abs(R.x-g.x)<11&&Math.abs(R.z-g.z)<11);return Ie(v.length?v:t.flowers)},b=[],M=new Float32Array(m*4),_=new Float32Array(m*4),w=new Float32Array(m*4);{let[g,v]=Pr(128);v.fillStyle="#fff",v.beginPath(),v.moveTo(4,70),v.bezierCurveTo(20,2,110,-8,122,26),v.bezierCurveTo(126,60,80,74,4,74),v.fill(),v.beginPath(),v.moveTo(4,72),v.bezierCurveTo(60,70,100,84,92,108),v.bezierCurveTo(76,130,22,116,4,76),v.fill(),v.globalCompositeOperation="source-atop";let R=v.createRadialGradient(10,70,6,10,70,124);R.addColorStop(0,"rgb(255,255,255)"),R.addColorStop(.62,"rgb(205,205,205)"),R.addColorStop(.86,"rgb(60,60,60)"),R.addColorStop(1,"rgb(20,20,20)"),v.fillStyle=R,v.fillRect(0,0,128,128),v.fillStyle="#fff",[[96,26,7],[78,42,5],[74,100,5]].forEach(([j,lt,I])=>{v.beginPath(),v.arc(j,lt,I,0,ee),v.fill()});let T=new rs(g);T.generateMipmaps=!0;let O=new gi;O.setAttribute("position",new ce([0,0,-1,1,0,-1,1,0,1,0,0,1,0,0,-1,-1,0,-1,-1,0,1,0,0,1],3)),O.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]);let X=(j,lt)=>{let I=new Fn(lt,4);return I.setUsage(Er),O.setAttribute(j,I),I};x.bAt=[X("iA",M),X("iB",_),X("iC",w)],O.instanceCount=m;let F=Ve({side:Qe,a2c:!0,u:{T:{value:T}},v:"attribute vec4 iA,iB,iC; varying vec2 vU; varying vec3 vC; varying float vN,vG; void main(){ float f=iC.y*sign(position.x+1e-4), c=cos(f), s=sin(f); vec3 p=vec3(position.x*c,abs(position.x)*sin(iC.y),position.z*.78)*iA.w; float cy=cos(iC.x), sy=sin(iC.x); p=vec3(p.x*cy+p.z*sy,p.y,-p.x*sy+p.z*cy); vU=vec2(abs(position.x),position.z*-.5+.5); vC=iB.rgb; vG=iC.z; p*=smoothstep(1.2,4.,distance(iA.xyz,cameraPosition)); vec3 w=iA.xyz+p; vN=timeAt(w).x; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",f:"uniform sampler2D T; varying vec2 vU; varying vec3 vC; varying float vN,vG; void main(){ vec4 x=texture(T,vU); if(x.a<.4) discard; vec3 c=x.rgb*vC; c=mix(c*1.45,c*vec3(.30,.42,.75),vN)+vC*x.rgb*vG*vN*1.8; gl_FragColor=vec4(fin(c).rgb,1.); }"}),Z=new he(O,F);Z.frustumCulled=!1,n.add(Z);for(let j=0;j<m;j++){let lt=j>7,I=Ie(t.flowers).clone();b.push({moth:lt,p:lt?it(ht(-9,9),1.4,ht(-4,5)):I,yaw:ht(ee),t:ht(6),tgt:I.clone(),rest:0,sit:null,c:Dt(lt?Ie([10475775,13215487,10483160]):[16747068,16765500,7321599,16744368,16777215,11898111,16753226,7985151][j]),s:ht(.13,.18),fl:ht(9),v:it()})}}x.butter=b;function S(g){b.forEach((v,R)=>{let T=ii(v.p.x,v.p.y,v.p.z)*1,O=v.moth?T>.5:T<.5;if(v.fl+=g*(v.flap=oe(v.flap??1,v.landed?.12:1,5,g))*21,v.t-=g,v.sit)v.tgt.copy(v.sit),v.p.distanceTo(v.sit)<.12&&(v.p.copy(v.sit),v.landed=!0);else if(O){v.home=null;let Z=x.center.value;if(Math.hypot(v.p.x-Z.x,v.p.z-Z.z)>20){let j=y();v.p.set(j.x+ht(-6,6),j.y+ht(2,5),j.z+ht(-6,6)),v.t=0}if(v.landed&&(v.landed=!1,v.t=ht(.6,2.4)),v.t<0||v.p.distanceTo(v.tgt)<.3){v.t=ht(1.4,4.5);let j=x.lure&&Math.random()<.4?x.lure:y();v.tgt.set(j.x+ht(-1.2,1.2),Xt(j.x,j.z)+ht(.7,2.1),j.z+ht(-1.2,1.2))}}else{let Z=v.home||=v.moth?it(v.p.x,Xt(v.p.x,v.p.z)+.3,v.p.z):Ie(t.flowers);v.tgt.copy(Z),v.p.distanceTo(Z)<.15&&(v.landed=!0)}if(!v.landed){let Z=v.tgt.clone().sub(v.p),j=Z.length();Z.multiplyScalar(Math.min(1.6,j*1.4+.3)/Math.max(j,.01)),v.v.lerp(Z,1-Math.exp(-2.4*g));let lt=v.sit||!O?It(.1,1,j):1;v.p.addScaledVector(v.v,g),v.p.y+=Math.sin(v.fl*.9)*.35*g*lt,v.p.x+=Math.sin(v.fl*.23+R)*.5*g*lt,j<.25&&(v.sit||!O)&&v.p.lerp(v.tgt,1-Math.exp(-6*g)),v.yaw=Ze(v.yaw,Math.atan2(v.v.x,v.v.z),4,g)}let X=v.landed?1.15+Math.sin(v.fl*.9)*.22:.25+Math.sin(v.fl)*.95,F=R*4;M[F]=v.p.x,M[F+1]=v.p.y,M[F+2]=v.p.z,M[F+3]=v.s,_[F]=v.c.r,_[F+1]=v.c.g,_[F+2]=v.c.b,w[F]=v.yaw,w[F+1]=X,w[F+2]=v.moth?1:0}),x.bAt.forEach(v=>v.needsUpdate=!0)}return x}function Bd(n,t,e,i){if(n.e){let y=t-n.e[0],b=e-n.e[1],M=i-n.e[2];if(n.rx){let j=Math.cos(n.rx),lt=Math.sin(n.rx),I=b*j+M*lt;M=-b*lt+M*j,b=I}if(n.rz){let j=Math.cos(n.rz),lt=Math.sin(n.rz),I=y*j+b*lt;b=-y*lt+b*j,y=I}let[_,w,S]=n.r,g=y/_,v=b/w,R=M/S,T=Math.sqrt(g*g+v*v+R*R),O=g/_,X=v/w,F=R/S,Z=Math.sqrt(O*O+X*X+F*F);return Z<1e-6?-Math.min(_,w,S):T*(T-1)/Z}let[s,r,o]=n.p,a=n.q[0]-s,l=n.q[1]-r,c=n.q[2]-o,f=t-s,d=e-r,h=i-o,p=Wt((f*a+d*l+h*c)/(a*a+l*l+c*c)),u=f-a*p,x=d-l*p,m=h-c*p;return Math.sqrt(u*u+x*x+m*m)-Ft(n.r1,n.r2,p)}function Dn(n,t,e,i){let s=1e9;for(let r of n){let o=Bd(r,t,e,i),a=r.k||.1,l=Math.max(a-Math.abs(s-o),0)/a;s=Math.min(s,o)-l*l*a*.25}return s}function kd(n,t,e,i,s=.004){return it(Dn(n,t+s,e,i)-Dn(n,t-s,e,i),Dn(n,t,e+s,i)-Dn(n,t,e-s,i),Dn(n,t,e,i+s)-Dn(n,t,e,i-s)).normalize()}function ty(n,t,e,i){let s=Math.ceil((e[0]-t[0])/i)+1,r=Math.ceil((e[1]-t[1])/i)+1,o=Math.ceil((e[2]-t[2])/i)+1,a=new Float32Array(s*r*o),l=(u,x,m)=>u+s*(x+r*m);for(let u=0;u<o;u++)for(let x=0;x<r;x++)for(let m=0;m<s;m++)a[l(m,x,u)]=Dn(n,t[0]+m*i,t[1]+x*i,t[2]+u*i);let c=new Int32Array(s*r*o).fill(-1),f=[],d=[],h=[0,1,2,3,4,5,6,7].map(u=>[u&1,u>>1&1,u>>2&1]);for(let u=0;u<o-1;u++)for(let x=0;x<r-1;x++)for(let m=0;m<s-1;m++){let y=h.map(v=>a[l(m+v[0],x+v[1],u+v[2])]),b=0;if(y.forEach((v,R)=>{v<0&&(b|=1<<R)}),b===0||b===255)continue;let M=0,_=0,w=0,S=0;for(let v=0;v<8;v++)for(let R of[1,2,4]){let T=v|R;if(T===v||y[v]<0==y[T]<0)continue;let O=y[v]/(y[v]-y[T]);M+=Ft(h[v][0],h[T][0],O),_+=Ft(h[v][1],h[T][1],O),w+=Ft(h[v][2],h[T][2],O),S++}c[l(m,x,u)]=f.length/3;let g=[t[0]+(m+M/S)*i,t[1]+(x+_/S)*i,t[2]+(u+w/S)*i];for(let v=0;v<2;v++){let R=Dn(n,...g),T=kd(n,...g);g=[g[0]-T.x*R,g[1]-T.y*R,g[2]-T.z*R]}f.push(...g)}let p=(u,x,m,y,b)=>b?d.push(u,x,m,u,m,y):d.push(u,m,x,u,y,m);for(let u=1;u<o-1;u++)for(let x=1;x<r-1;x++)for(let m=1;m<s-1;m++){let y=a[l(m,x,u)]<0;y!==a[l(m+1,x,u)]<0&&p(c[l(m,x-1,u-1)],c[l(m,x,u-1)],c[l(m,x,u)],c[l(m,x-1,u)],y),y!==a[l(m,x+1,u)]<0&&p(c[l(m-1,x,u-1)],c[l(m-1,x,u)],c[l(m,x,u)],c[l(m,x,u-1)],y),y!==a[l(m,x,u+1)]<0&&p(c[l(m-1,x-1,u)],c[l(m,x-1,u)],c[l(m,x,u)],c[l(m-1,x,u)],y)}return{pos:f,idx:d}}var Ir;function ey(){if(Ir)return Ir;let n=64,t=16,e=n/t,i=Nn(5),s=[];for(let o=0;o<t*t*t;o++)s.push([i(),i(),i(),.45+.55*i(),i()]);let r=new Uint8Array(n*n*n*2);for(let o=0;o<n;o++)for(let a=0;a<n;a++)for(let l=0;l<n;l++){let c=(l+.5)/e,f=(a+.5)/e,d=(o+.5)/e,h=Math.floor(c),p=Math.floor(f),u=Math.floor(d),x=0,m=.5;for(let b=-1;b<2;b++)for(let M=-1;M<2;M++)for(let _=-1;_<2;_++){let w=s[(h+_+t)%t+t*((p+M+t)%t+t*((u+b+t)%t))],S=h+_+w[0]-c,g=p+M+w[1]-f,v=u+b+w[2]-d,R=Math.sqrt(S*S+g*g+v*v),T=w[3]*(1-Math.pow(R/.82,1.6));T>x&&(x=T,m=w[4])}let y=(l+n*(a+n*o))*2;r[y]=x*255,r[y+1]=m*255}return Ir=new ur(r,n,n,n),Object.assign(Ir,{format:Ni,type:In,minFilter:zn,magFilter:Ye,wrapS:di,wrapT:di,wrapR:di,generateMipmaps:!0,unpackAlignment:1}),Ir.needsUpdate=!0,Ir}var ny=`
attribute vec3 color; attribute vec4 aFur; attribute float aShell;
uniform vec3 uLag; uniform float uFluff;
varying vec3 vC, vN, vP, vR; varying float vH, vL;
#include <skinning_pars_vertex>
void main(){
  vH=aShell; vC=color; vL=aFur.w; vR=position;
  float len=aFur.w*uFluff;
  vec3 objectNormal=normal;
  vec3 transformed=position+normal*len*aShell+aFur.xyz*len*aShell*aShell;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  vN=normalize(mat3(modelMatrix)*objectNormal);
  vec4 w=modelMatrix*vec4(transformed,1.);
  float sway=sin(uTime*1.7+w.x*2.+w.y*3.)*.12;
  w.xyz+=(uLag+vec3(sway,0.,sway*.5))*len*aShell*aShell;
  vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;
}`,iy=`
precision highp sampler3D;
uniform sampler3D uFurT; uniform float uFreq, uN, uGlow, uSpike; uniform vec3 uTipC;
varying vec3 vC, vN, vP, vR; varying float vH, vL;
void main(){
  vec2 s=texture(uFurT,vR*uFreq).rg;
  float far=smoothstep(.4,1.5,length(fwidth(vR))*uFreq*16.); s=mix(s,vec2(.62,.5),far*.6);
  float a=1.;
  if(vH>.01){ float cut=pow(vH,uSpike); float w=max(fwidth(s.r)*.9,.03); a=clamp((s.r-cut)/w+.5,0.,1.); if(a<.12||vL<.004) discard; }
  vec3 N=normalize(vN), V=normalize(cameraPosition-vP);
  float ao=mix(mix(.42,.66,smoothstep(.45,.9,min(vC.r,min(vC.g,vC.b)))),1.08,smoothstep(0.,.75,vH)); ao=mix(ao,.93,far*.6); if(vL<.012) ao=.92;
  vec3 alb=vC*ao*(vL<.012?1.:.84+.32*s.g);
  alb=mix(alb,uTipC*alb*1.6+uTipC*.05,uTipC.r>0.?smoothstep(.55,1.,vH):0.);
  vec2 sh=shadAt(vP); sh=mix(vec2(1.),sh,.72);
  vec3 c=lit(alb,N,uN,sh,.55+.45*ao,.45);
  float f=pow(1.-max(dot(N,V),0.),2.6)*(.3+.7*vH);
  float back=pow(max(dot(-V,mix(uSunD,uMoonD,uN)),0.)*.6+.4,1.5);
  vec3 rc=mix(uSunC*sh.x*vec3(.55,.46,.34),uMoonC*sh.y*vec3(.5,.62,1.)*.95,uN);
  c+=rc*f*back*(alb*1.7+.05);
  /* a soft light from the camera side keeps faces readable */
  c+=alb*max(dot(N,V),0.)*mix(vec3(.62,.54,.44),vec3(.42,.50,.74),uN);
  c+=alb*uGlow;
  gl_FragColor=vec4(fin(fogged(c,vP,uN,.55)).rgb,a);
}`,sy=`
varying vec3 vQ, vN, vP;
void main(){ vQ=normal; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,ry=`
uniform vec3 uIrisA,uIrisB,uLidC; uniform vec2 uLook; uniform float uLid,uJoy,uN,uPup;
varying vec3 vQ, vN, vP;
void main(){
  vec3 q=normalize(vQ), N=normalize(vN), V=normalize(cameraPosition-vP);
  vec2 e=q.xy-uLook*.34; float r=length(e);
  float px=fwidth(r)+.006;
  float ang=atan(e.y,e.x);
  vec3 iris=mix(uIrisA,uIrisB,smoothstep(uPup,uPup+.32,r)+.16*sin(ang*2.+1.2));
  iris*=.82+.35*smoothstep(-.5,.8,q.y*-1.)+.12*sin(ang*46.)*smoothstep(uPup+.3,uPup,r);
  vec3 alb=mix(vec3(.012,.010,.014),iris,smoothstep(uPup-px,uPup+px,r));
  alb*=1.-.75*smoothstep(.86,1.,r);
  vec3 lightD=mix(vec3(1.05,1.02,.95),vec3(.62,.74,1.1),uN);
  vec3 c=alb*lightD*(.75+.35*N.y);
  /* window-like reflections, always lively */
  vec3 R=reflect(-V,N); vec3 vr=(viewMatrix*vec4(R,0.)).xyz, vn3=(viewMatrix*vec4(N,0.)).xyz;
  float sky=smoothstep(.0,1.,R.y);
  c+=mix(vec3(.20,.27,.33),vec3(.10,.16,.36),uN)*sky*.34;
  c+=mix(vec3(.12,.16,.05),vec3(.02,.07,.10),uN)*smoothstep(.2,-.9,R.y)*.28;
  vec2 h1=vn3.xy-vec2(-.34,.42), h2=vn3.xy-vec2(.30,-.30);
  float s1=1.-smoothstep(.20,.235,length(h1*vec2(1.,1.12))), s2=1.-smoothstep(.075,.10,length(h2));
  c=mix(c,vec3(2.6),s1*.96); c+=vec3(1.3)*s2*.55;
  c+=pow(1.-max(dot(N,V),0.),3.)*mix(vec3(.35,.3,.22),vec3(.16,.26,.6),uN);
  /* lids: upper one slides down, lower one rises when happy */
  float up=mix(1.25,-.34,uLid)+q.x*q.x*.28*(uLid-.35), lo=mix(-1.25,.10,uJoy)-q.x*q.x*.75*uJoy;
  float d=max(q.y-up,lo-q.y), fw=fwidth(q.y)+.004;
  float lid=smoothstep(-fw,fw,d), lash=smoothstep(.075+fw,.075-fw,abs(d));
  vec3 lc=uLidC*(lit(vec3(1.),N,uN,vec2(1.),1.,.6)+mix(vec3(.25),vec3(.3,.36,.5),uN));
  lc*=.88+.12*h21(floor(q.xy*46.));
  c=mix(c,lc,lid); c=mix(c,vec3(.02,.015,.02),lash*max(smoothstep(.02,.2,uLid),smoothstep(.02,.2,uJoy)));
  gl_FragColor=fin(fogged(c,vP,uN,.5));
}`,oy=`
attribute vec3 color; varying vec3 vC, vN, vP;
void main(){ vC=color; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,ay=`
uniform float uN; varying vec3 vC, vN, vP;
void main(){
  vec3 N=normalize(vN), V=normalize(cameraPosition-vP); vec3 vn3=(viewMatrix*vec4(N,0.)).xyz;
  vec3 c=lit(vC,N,uN,vec2(1.),1.,.4)+vC*.3;
  float g=smoothstep(.42,.22,length(vn3.xy-vec2(-.22,.48)));
  c+=mix(vec3(1.),vec3(.7,.85,1.2),uN)*g*.62*step(vC.r,.06);
  c+=pow(1.-max(dot(N,V),0.),3.)*mix(vec3(.3),vec3(.15,.22,.45),uN);
  gl_FragColor=fin(fogged(c,vP,uN,.5));
}`,eu={v:16},Hd=[],Vd=n=>{let t=Math.max(4,Math.round(Math.min(eu.v,n.userData.max)*(n.userData.lod??1)));if(n.geometry.instanceCount===t&&n.userData.set)return;n.userData.set=1,n.geometry.instanceCount=t;let e=n.geometry.attributes.aShell;for(let i=0;i<t;i++)e.array[i]=i/(t-1)*.97;e.needsUpdate=!0};function Wd(n){eu.v=n,Hd.forEach(Vd)}function Gd(n,t){n.userData.lod!==t&&(n.userData.lod=t,Vd(n))}function ko(n){let{pos:t,idx:e}=ty(n.prims,n.lo,n.hi,n.cell),i=t.length/3,s=[],r=[],o=[],a=[],l=[];for(let M=0;M<i;M++){let _=t[M*3],w=t[M*3+1],S=t[M*3+2],g=kd(n.prims,_,w,S);s.push(g.x,g.y,g.z);let v=n.paint(_,w,S,g);r.push(v.c.r,v.c.g,v.c.b);let R=it(...v.comb);R.addScaledVector(g,-R.dot(g)*.85),o.push(R.x,R.y,R.z,v.len);let T={};for(let F of n.prims){let Z=Math.max(Bd(F,_,w,S),0),j=Math.exp(-Z*(F.wk||16));T[F.b]=Math.max(T[F.b]||0,j)}let O=Object.entries(T).sort((F,Z)=>Z[1]-F[1]).slice(0,4);for(;O.length<4;)O.push([0,0]);let X=O.reduce((F,Z)=>F+Z[1],0);O.forEach(F=>{a.push(+F[0]),l.push(F[1]/X)})}for(let M of n.extra||[]){let _=t.length/3;t.push(...M.pos),s.push(...M.nor),r.push(...M.col),o.push(...M.fur);for(let w=0;w<M.pos.length/3;w++)a.push(M.bone,0,0,0),l.push(1,0,0,0);M.idx.forEach(w=>e.push(w+_))}let c=new gi,f=(M,_)=>new un(new Float32Array(M),_);c.setAttribute("position",f(t,3)),c.setAttribute("normal",f(s,3)),c.setAttribute("color",f(r,3)),c.setAttribute("aFur",f(o,4)),c.setAttribute("skinIndex",new un(new Uint16Array(a),4)),c.setAttribute("skinWeight",f(l,4)),c.setIndex(e);let d=n.shells||16,h=Math.min(d,eu.v),p=new Float32Array(d);for(let M=0;M<h;M++)p[M]=M/(h-1)*.97;c.setAttribute("aShell",new Fn(p,1)),c.instanceCount=h;let u={value:0},x=Ve({v:ny,f:iy,a2c:!0,u:{uFurT:{value:ey()},uFreq:{value:n.freq||2.6},uSpike:{value:n.spike||1},uN:u,uGlow:{value:0},uLag:{value:it()},uFluff:{value:1},uTipC:{value:n.tip||new Ae(0,0,0)}}}),m=new oo(c,x);m.frustumCulled=!1,m.userData.max=d;let y=n.joints.map(M=>{let _=new mr;return _.name=M.n,_}),b={};return n.joints.forEach((M,_)=>{let w=y[_],S=M.parent===void 0?null:n.joints[M.parent];w.position.set(M.p[0]-(S?S.p[0]:0),M.p[1]-(S?S.p[1]:0),M.p[2]-(S?S.p[2]:0)),w.userData.o=w.position.clone(),(S?y[M.parent]:m).add(w),b[M.n]=w}),m.updateMatrixWorld(!0),m.bind(new ao(y)),Hd.push(m),{mesh:m,bones:b,joints:n.joints,uN:u,mat:x}}function rc(n,t,e,i,s,r=.66){let o=Ve({v:sy,f:ry,u:{uIrisA:{value:t},uIrisB:{value:e},uLidC:{value:i},uLook:{value:new Ht},uLid:{value:0},uJoy:{value:0},uPup:{value:r},uN:s}});return new he(new je(n,28,20),o)}function Vs(n,t,e){let i=n.attributes.position.count,s=new Float32Array(i*3);for(let r=0;r<i;r++)s.set([t.r,t.g,t.b],r*3);return n.setAttribute("color",new un(s,3)),new he(n,Ve({v:oy,f:ay,u:{uN:e}}))}function Lr(n,t,e,i=.004){let s=t.map(([r,o])=>{let a=2.2;for(let l=0;l<80;l++){let c=Dn(n,r,o,a);if(c<.001)break;a-=c*.8}return it(r,o,a+i)});return new mi(new ls(s),t.length*5,e,6)}function Ho({at:n,h:t,w:e,tilt:i,yaw:s,roll:r,back:o,inner:a,bone:l,fur:c,thick:f=.035,cup:d=.5,tipW:h=.16}){let p=new ve().makeRotationFromEuler(new Un(i,s,r,"YZX")).setPosition(...n),u=16,x=14,m={pos:[],nor:[],col:[],fur:[],idx:[],bone:l},y=M=>e*(Math.pow(Math.sin(Math.PI*Wt(.17+M*.83)),.72)*(1-.22*M)+h*0)*(M>.97?.75:1),b=(M,_,w)=>{let S=_*Math.PI/2*.98,g=Math.sin(S)*y(M),v=Math.cos(S),R=-d*e*v*(1-.55*M)*(.55+.45*Math.sin(Math.PI*Math.min(1,M+.25)));return it(g,M*t-.02,R*1+(w?-f*v:f*0)+M*M*t*.08)};for(let M of[0,1]){let _=m.pos.length/3;for(let w=0;w<=u;w++)for(let S=0;S<=x;S++){let g=w/u,v=S/x*2-1,R=.01,T=b(g,v,M),O=b(Math.min(1,g+R),v,M).sub(b(Math.max(0,g-R),v,M)),X=b(g,Math.min(1,v+R),M).sub(b(g,Math.max(-1,v-R),M)),F=O.cross(X).normalize();F.lengthSq()<.5&&F.set(0,1,0),F.z>0==!!M&&F.negate(),T.applyMatrix4(p),F.transformDirection(p);let Z=Math.max(Math.abs(v),It(.86,1,g)),j=M?o:a,lt=M?1-.3*It(.9,1,Z):0,I=M?1:.8+.2*It(.1,.9,g)*(1-.25*(1-Math.abs(v))),D=it(0,1,-.3).transformDirection(p);m.pos.push(T.x,T.y,T.z),m.nor.push(F.x,F.y,F.z),m.col.push(j.r*I,j.g*I,j.b*I),m.fur.push(D.x*.9,D.y*.9,D.z*.9,M?c*lt:.003)}for(let w=0;w<u;w++)for(let S=0;S<x;S++){let g=_+w*(x+1)+S,v=g+1,R=g+x+1,T=R+1;M?m.idx.push(g,R,v,v,R,T):m.idx.push(g,v,R,v,T,R)}}return m}var Xd=[{n:"hips",p:[0,.5,-.36]},{n:"chest",parent:0,p:[0,.56,.06]},{n:"head",parent:1,p:[0,.8,.16]},{n:"fl",parent:1,p:[.165,.42,.15]},{n:"fr",parent:1,p:[-.165,.42,.15]},{n:"hl",parent:0,p:[.175,.4,-.4]},{n:"hr",parent:0,p:[-.175,.4,-.4]},{n:"t1",parent:0,p:[0,.56,-.6]},{n:"t2",parent:7,p:[0,.64,-.8]},{n:"t3",parent:8,p:[0,.76,-.98]},{n:"t4",parent:9,p:[0,.92,-1.1]},{n:"el",parent:2,p:[.31,1.36,.1]},{n:"er",parent:2,p:[-.31,1.36,.1]}],qd=[{b:0,e:[0,.5,-.38],r:[.285,.285,.31],k:.1},{b:1,e:[0,.56,.02],r:[.265,.29,.3],k:.22},{b:1,p:[0,.6,.08],q:[0,.82,.17],r1:.24,r2:.23,k:.14},...[1,-1].flatMap(n=>[{b:n>0?3:4,p:[.165*n,.42,.15],q:[.17*n,.16,.16],r1:.135,r2:.125,k:.08},{b:n>0?3:4,e:[.172*n,.105,.205],r:[.142,.105,.175],k:.07},{b:n>0?5:6,p:[.17*n,.42,-.42],q:[.18*n,.16,-.42],r1:.16,r2:.13,k:.08},{b:n>0?5:6,e:[.182*n,.105,-.375],r:[.142,.105,.175],k:.07}]),{b:7,p:[0,.54,-.6],q:[0,.64,-.8],r1:.105,r2:.13,k:.08},{b:8,p:[0,.64,-.8],q:[0,.76,-.98],r1:.13,r2:.155,k:.06},{b:9,p:[0,.76,-.98],q:[0,.92,-1.1],r1:.155,r2:.14,k:.06},{b:10,p:[0,.92,-1.1],q:[0,1.1,-1.14],r1:.14,r2:.055,k:.06},{b:2,e:[0,1.13,.24],r:[.485,.425,.43],k:.06,wk:30},{b:2,e:[.23,.955,.3],r:[.265,.215,.29],k:.12,wk:30},{b:2,e:[-.23,.955,.3],r:[.265,.215,.29],k:.12,wk:30},{b:2,e:[0,.945,.645],r:[.15,.11,.205],k:.09,wk:30}],Vo=qd.slice(-4),Ws={x:.218,y:1.115,z:.54,r:.158},ly={paavo:{fur:16743700,deep:16015882,pale:16774114,inner:16771548,muzz:16747298,irisA:16761402,irisB:10115592,tail:15885322},pomppu:{fur:5941488,deep:3112920,pale:16777215,inner:2848968,muzz:4954342,irisA:16762070,irisB:12159704,tail:4888808}};function cy(n){let t=Object.fromEntries(Object.entries(n).map(([i,s])=>[i,Dt(s)])),e=Dt(1512218);return(i,s,r,o)=>{let a=Oe(i*21+3,s*21+r*17)*.022,l=t.fur.clone(),c=.062,f=[0,-.55,-.55],d=Math.abs(i);if(Dn(Vo,i,s,r)<.012&&s>.74){let h=.985+d*.3-Math.max(0,r-.35)*.02,p=It(h+.03,h-.03,s+a);r<.02&&(p*=It(-.16,.02,r+a));let u=It(.155,.115,d+a*.5)*It(.945,.975,s+a*.4)*It(.3,.5,r);l.lerp(t.deep,It(.3,.05,Math.hypot(d-.05,s-1.17,r-.62))*.55),l.lerp(t.pale,p),l.lerp(t.muzz,u);let x=It(.6,.7,r);c=Ft(.058,.014,Math.max(x,It(.22,.165,Math.hypot(d-Ws.x,s-Ws.y)+(r<.3?1:0))*.8)),c+=.03*p*(1-x)*It(.12,.34,d),f=[i*1.4,.15-.75*p-.3,-.75+.35*p],s>1.38&&(f=[i*.8,.25,-.8])}else{let h=It(.155,.115,d+a)*It(.02,.2,r+(s-.5)*.4)*It(-.1,.3,o.z)+It(.12,.06,d+a)*It(-.2,-.6,o.y)*It(-.4,-.2,r);if(l.lerp(t.pale,Wt(h)),h>.5&&(c=.075),r<-.62){let p=It(.965,1,s+a*1.2-(r+1.1)*.15);l.copy(t.tail).lerp(t.pale,p),c=.085,f=[0,.7,-.35]}else if(s<.42){let p=It(.285,.255,s+a);l.lerp(e,p),c=Ft(c,.045,p),f=[0,-.8,-.1]}}return l.multiplyScalar(.94+Oe(i*6,s*6+r*5)*.08),{c:l,len:c,comb:f}}}var hy=n=>{let t=2;for(let e=0;e<90;e++)t-=Dn(Vo,Ws.x,Ws.y,t)*.7;return it(Ws.x*n,Ws.y,t-.035)},Nr=class{constructor(t){this.kind=t;let e=ly[t],i=h=>Dt(h),s=i(1380890),r=h=>Ho({at:[.27*h,1.36,.13],h:.62,w:.245,tilt:-.12,yaw:.26*h,roll:-.47*h,back:s,inner:i(e.inner),bone:h>0?11:12,fur:.05}),o=this.p=ko({joints:Xd,prims:qd,lo:[-.62,-.06,-1.34],hi:[.62,1.66,.98],cell:.043,paint:cy(e),extra:[r(1),r(-1)],freq:3.1,shells:18});this.g=new He,this.g.add(o.mesh),this.b=o.bones,this.uN=o.uN;let a=this.b.head,l=Xd[2].p,c=h=>(h.position.sub(it(...l)),a.add(h),h);this.eyes=[1,-1].map(h=>{let p=rc(Ws.r,i(e.irisA),i(e.irisB),i(e.fur),o.uN,.74);return p.position.copy(hy(h)),p.rotation.set(-.06,.34*h,0),p.scale.set(1,1.03,.74),c(p)});let f=Vs(new je(.058,18,14),i(789004),o.uN);f.scale.set(1.18,.86,.8),f.position.set(0,.985,.838),c(f);let d=[Lr(Vo,[[0,.952],[0,.925],[0,.902]],.0075),Lr(Vo,[[0,.902],[.022,.882],[.055,.878],[.088,.896],[.104,.922]],.0075),Lr(Vo,[[0,.902],[-.022,.882],[-.055,.878],[-.088,.896],[-.104,.922]],.0075)];for(let h of[1,-1])for(let[p,u,x]of[[.02,.42,.02],[-.02,.46,-.08],[-.055,.38,-.17]])d.push(new mi(new Yi(it(.128*h,.945+p*.5,.7),it((.128+u*.5)*h,.955+p+x*.1,.72),it((.128+u)*h,.945+p+x,.6)),9,.0038,4));d.forEach(h=>c(Vs(h,i(657418),o.uN))),this.pos=it(),this.vel=it(),this.yaw=0,this.speed=0,this.phase=0,this.pose="stand",this.P={},this.t=Math.random()*9,this.sp={earL:new Ln(160,11),earR:new Ln(150,10),tail:new Ln(60,7),tailY:new Ln(50,6),sq:new Ln(240,15),nod:new Ln(120,13),roll:new Ln(80,10)},this.blink=2,this.lid=0,this.joy=0,this.look=it(0,0,0),this.lookW=0,this.hop=0,this.act=null,this.wag=0,this.happy=0,this.earTwitch=0,this.pyaw=0,this.lag=it(),this.swim=this.swimW=0,this.skate=this.skateW=0,this.tumble=0,this.pitch=this.pitchW=0,this.lean=this.leanW=0,this.lift=0}set(t){this.pose=t}play(t,e,i){this.act={n:t,t:0,d:e,cb:i}}target(){let t=this.pose;return t==="sit"?{hp:-.56,hy:-.215,cp:-.1,hd:.6,fl:.66,hl:-.72,hz:0,fs:1.17,tl:-.45,tb:0,ly:0}:t==="flop"?{hp:0,hy:-.3,cp:0,hd:-.1,fl:-1.45,hl:1.45,hz:0,fs:1.05,tl:.2,tb:0,ly:-.02}:t==="ride"?{hp:-.5,hy:-.235,cp:-.06,hd:.52,fl:-.62,hl:-1.35,hz:0,fs:1,tl:-.2,tb:0,ly:0}:t==="lie"?{hp:-.05,hy:-.235,cp:.02,hd:-.02,fl:-1.15,hl:-1.05,hz:0,fs:1,tl:-.55,tb:1,ly:-.02}:t==="sleep"?{hp:0,hy:-.24,cp:.1,hd:.3,fl:-1.2,hl:-1.1,hz:0,fs:1,tl:-.5,tb:1.5,ly:-.05}:{hp:0,hy:0,cp:0,hd:0,fl:0,hl:0,hz:0,fs:1,tl:0,tb:0,ly:0}}at(t,e=it()){return t==="mouth"?this.b.head.localToWorld(e.set(0,.1,.8)):t==="top"?this.b.head.localToWorld(e.set(0,.78,-.04)):this.b.chest.localToWorld(e.set(0,.45,-.2))}update(t,e){this.t+=t;let i=this.t,s=this.target(),r=this.P,o=this.b,a=this.sp;for(let $ in s)r[$]=r[$]===void 0?s[$]:oe(r[$],s[$],7.5,t);let l=this.speed,c=It(.05,.6,l),f=this.kind==="pomppu";this.phase+=l*t*(f?4.1:5.4);let d=this.phase,h=Math.sin,p=It(2.2,4.4,l),u=0,x=0,m,y,b,M,_=0,w=0;if(f)u=Math.max(0,h(d))*(.1+.14*p)*c,x=(h(d)*.1-.05)*c,_=Math.cos(d)*-.17*c,m=h(d+.5)*.75*c,y=h(d+.25)*.75*c,b=h(d+2.9)*.75*c,M=h(d+3.15)*.75*c;else{let $=.55+.25*p;m=h(d)*$*c,y=h(d+Math.PI)*$*c,b=h(d+Math.PI+.3)*$*c,M=h(d+.3)*$*c,u=Math.abs(h(d))*(.045+.05*p)*c,x=h(d*2+1)*.025*c,_=h(d*2)*.035*c,w=h(d)*.05*c}let S=this.swimW=oe(this.swimW,this.swim,7,t),g=this.skateW=oe(this.skateW,this.skate,5,t);if(S>.01){let $=i*(5+l*1.6),U=.35+.4*c;u=Ft(u,0,S),x=Ft(x,0,S),_=Ft(_,-.1+h(i*2.1)*.03,S),w=Ft(w,h($*.5)*.05,S),m=Ft(m,-.5+h($)*U,S),y=Ft(y,-.5+h($+Math.PI)*U,S),b=Ft(b,.4+h($+1)*U,S),M=Ft(M,.4+h($+4)*U,S)}if(g>.01){let $=i*3.4,U=.55*It(.6,3,l)*(this.glide?1:.25);u=Ft(u,0,g),x=Ft(x,0,g),_=Ft(_,.05*c,g),w=Ft(w,h($)*.1*U,g),m=Ft(m,h($)*U*.7-.1,g),y=Ft(y,-h($)*U*.7-.1,g),b=Ft(b,-h($)*U,g),M=Ft(M,h($)*U,g)}let v=h(i*1.9+(f?1:0)),R=0,T=0,O=0,X=0,F=0,Z=0,j=0,lt=0,I=0,D=0,V=0,K=this.happy>0?1:0,st=0,ut=this.act;if(ut){ut.t+=t;let $=Wt(ut.t/ut.d),U=h(Math.PI*$);ut.n==="hop"&&(I=4*$*(1-$)*(ut.h||.55),x+=$<.12||$>.9?-.1:.07,R=-.25*U,F=-.5*U),ut.n==="spin"&&(lt=$*$*(3-2*$)*ee,I=4*$*(1-$)*.5,K=1),ut.n==="shake"&&(j=h(ut.t*42)*U,O=h(ut.t*42+.6)*.35*U,V=.9),ut.n==="dig"&&(st=It(0,.2,$)*It(1,.85,$),Z=h(ut.t*26)*st),ut.n==="sniff"&&(st=.85*It(0,.15,$)*It(1,.8,$),R=h(ut.t*14)*.05,T=h(ut.t*2.6)*.4*st),ut.n==="listen"&&(O=.34*It(0,.2,$)*It(1,.8,$),F=-.25*U,V=.75*U),ut.n==="yawn"&&(R=-.42*U,V=1.15*U,F=.35*U),ut.n==="throw"&&(R=$<.45?It(0,.45,$)*-.55:Ft(-.55,.45,It(.45,.62,$))*It(1,.7,$),F=-.3*U,x+=$>.45&&$<.7?.1:-.03),ut.n==="blow"&&(R=-.16*U,K=0,F=.2*U),ut.n==="fan"&&(m=y=h(ut.t*9)*.45*U,b=M=-h(ut.t*9)*.45*U,O=h(ut.t*4.5)*.12*U,K=1),ut.n==="twirl"&&(lt=$*$*(3-2*$)*ee*3,F=-.5*U,K=1),ut.n==="nod"&&(R=h($*ee*2)*.16*U),ut.n==="no"&&(T=h($*ee*2)*.3*U),$>=1&&(this.act=null,ut.cb&&ut.cb())}this.happy=Math.max(0,this.happy-t),this.wag=Math.max(0,this.wag-t),this.pose==="sleep"&&(V=1);let Ut=0,ot=0,Nt=this.lookW;if(Nt>.01){let $=this.look.x-this.pos.x,U=this.look.z-this.pos.z,rt=this.look.y-(this.pos.y+1.05),ft=Math.hypot($,U);Ut=Wt(ni(Math.atan2($,U)-this.yaw),-1.15,1.15)*Nt,ot=Wt(-Math.atan2(rt,ft),-.6,.5)*Nt}Ut+=h(i*.53)*.1*(1-c)+h(i*.31+2)*.08*(1-c),this.hy=oe(this.hy||0,Ut,6,t),this.hp=oe(this.hp||0,ot,6,t);let Ot=ni(this.yaw-this.pyaw)/Math.max(t,.001);this.pyaw=this.yaw;let kt=a.sq.step(x,t),bt=this.g;bt.position.set(this.pos.x,this.pos.y+u+I+this.hop,this.pos.z);let B=this.pitchW=oe(this.pitchW,this.pitch,8,t),at=this.leanW=oe(this.leanW,this.lean,6,t),J=this.tumble+B;if(bt.rotation.set(J,this.yaw+lt,at,"YXZ"),this.tumble){let U=-Math.sin(this.tumble)*.62;bt.position.x+=Math.sin(this.yaw)*U,bt.position.z+=Math.cos(this.yaw)*U,bt.position.y+=.62*(1-Math.cos(this.tumble))}let yt=1+kt,N=1-kt*.55;bt.scale.set(this.sc*N,this.sc*yt,this.sc*N);let C=$=>o[$].userData.o;o.hips.position.set(0,C("hips").y+r.hy-st*.02,C("hips").z+r.hz),o.hips.rotation.set(r.hp+_+st*.22,j*.1,w+j*.22),o.chest.rotation.set(r.cp+v*.012+st*.2,0,-w*.5-j*.4),o.chest.scale.setScalar(1+v*.012);let q=a.nod.step(-u*1.2-_*.8,t);o.head.rotation.set(r.hd+q+R+this.hp+st*.55,this.hy+T,O+a.roll.step(Wt(-Ot*.035,-.25,.25),t),"YXZ"),o.head.position.copy(C("head")),o.head.position.y+=r.ly*2-st*.06,o.head.position.z+=st*.12;let k=($,U,rt,ft)=>{o[$].rotation.set(U,0,ft),o[$].scale.set(1,rt,1)};k("fl",r.fl+m+Math.max(0,Z)*-1.1-st*.42,r.fs,0),k("fr",r.fr0||r.fl+y+Math.max(0,-Z)*-1.1-st*.42,r.fs,0),k("hl",r.hl+b-st*.2,1,r.hl*-.16),k("hr",r.hl+M-st*.2,1,r.hl*.16);let ct=this.wag>0||this.happy>0?h(i*13)*.55:h(i*1.6)*.16+h(d)*.14*c,xt=a.tailY.step(ct-Wt(Ot*.05,-.6,.6)+r.tb,t),_t=a.tail.step(-u*1.6+I*-1.1+r.tl-p*.28*c,t);o.t1.rotation.set(-_t*.7,xt*.45,0),o.t2.rotation.set(-_t*.3+h(i*1.4)*.04,xt*.35,0),o.t3.rotation.set(-_t*.1,xt*.35,0),o.t4.rotation.set(h(i*1.2)*.06,xt*.3,0),(this.earTwitch-=t)<-ht(2,6)&&(this.earTwitch=.16);let Rt=this.earTwitch>0?h(this.earTwitch/.16*Math.PI)*.32:0,Ct=-p*.3*c+F;o.el.rotation.set(a.earL.step(Ct-u*1.4-I*.5,t),0,Rt-Ut*.06),o.er.rotation.set(a.earR.step(Ct-u*1.3-I*.5,t),0,-Ut*.06),(this.blink-=t)<0&&(this.blink=Math.random()<.2?.28:ht(1.8,5.2));let z=this.blink<.13?1:0;this.lid=oe(this.lid,Math.max(V,z*1.05),z?38:16,t),this.joy=oe(this.joy,K,12,t);let H=Math.floor(i*.7),A=Oe(H,3)*.16*(1-Nt*.6),Q=Oe(H,9)*.1;this.eyes.forEach(($,U)=>{let rt=$.material.uniforms;rt.uLid.value=Math.min(1,this.lid),rt.uJoy.value=this.joy,rt.uLook.value.x=oe(rt.uLook.value.x,Wt(Ut*.12+A-(U?-.1:.1),-.3,.3),18,t),rt.uLook.value.y=oe(rt.uLook.value.y,Wt(-this.hp*.15+Q,-.2,.2),18,t)});let nt=this.p.mat.uniforms.uLag.value;nt.x=oe(nt.x,-this.vel.x*.22,9,t),nt.z=oe(nt.z,-this.vel.z*.22,9,t),nt.y=oe(nt.y,-(u*2+I),9,t)}};Nr.prototype.sc=.92;var uy=(n,t)=>{let e=(n-Jt.sit.x)/1.42,i=(t-Jt.sit.z)/1.42,s=Math.sqrt(e*e+i*i);return s<1?.4*Math.sqrt(1-s*s*s*s):0},nu=(n,t,e=ii(n,ye,t))=>{let i=Sn(n,t);return i<.02?0:e>.5?2:i>.4?1:0},ms=(n,t,e)=>{let i=Xt(n,t)+(n<100?uy(n,t):0);if(n>100||i>ye)return i;let s=nu(n,t,e);return s===2?ye:s===1?ye-.56:Math.max(i,ye-.56)};function Gs(n,t,e,i,s=8){let r=n.rad||.5;for(let c of ps(n.pos.x,n.pos.z)){if(n.climb&&c.climb)continue;let f=n.pos.x-c.x,d=n.pos.z-c.z,h=Math.sqrt(f*f+d*d)||.01,p=h-c.r-r;if(p>.7)continue;let u=f/h,x=d/h,m=t*u+e*x;if(m<0){let y=It(.7,0,p),b=Math.sign(t*-x+e*u)||1;t-=u*m*y,e-=x*m*y,t+=-x*b*-m*y*.9,e+=u*b*-m*y*.9}if(p<0){n.pos.x-=u*p,n.pos.z-=x*p;let y=n.vel.x*u+n.vel.z*x;y<0&&(n.vel.x-=u*y*1.3,n.vel.z-=x*y*1.3)}}n.vel.x=oe(n.vel.x,t,s,i),n.vel.z=oe(n.vel.z,e,s,i);let o=n.pos.x+n.vel.x*i,a=n.pos.z+n.vel.z*i,l=_i(o,a);if(l)l.keep&&([o,a]=l.keep(o,a,r));else{let c=Xt(n.pos.x,n.pos.z),f=Xt(o,a)-c,d=Math.hypot(o-n.pos.x,a-n.pos.z);if(f>d*1.2+.002&&c>ye-.3){let x=Xt(o+.4,a)-Xt(o-.4,a),m=Xt(o,a+.4)-Xt(o,a-.4),y=Math.hypot(x,m)||1,b=(n.vel.x*x+n.vel.z*m)/y;b>0&&(n.vel.x-=x/y*b*1.05,n.vel.z-=m/y*b*1.05,o=n.pos.x+n.vel.x*i,a=n.pos.z+n.vel.z*i,Xt(o,a)-c>d*1.5+.004&&(o=n.pos.x,a=n.pos.z))}let h=Mi(o,a);h>1&&(o=Ft(o,o/h,.9),a=-5+(a+5)/h);let p=Mn(o,a)+7;p<0&&(o+=p)}n.pos.x=o,n.pos.z=a,n.speed=Math.sqrt(n.vel.x*n.vel.x+n.vel.z*n.vel.z)}function Yd(n,t,e,i,s,r=.12,o=9,a=8){let l=t-n.pos.x,c=e-n.pos.z,f=Math.sqrt(l*l+c*c),d=0,h=0;if(f>r){let p=Math.min(i,f*3.2+.25);d=l/f*p,h=c/f*p}return Gs(n,d,h,s,a),n.speed>.25&&(n.yaw=Ze(n.yaw,Math.atan2(n.vel.x,n.vel.z),o,s)),f<=r+.04}function oc(n,t,e){let i=t===n.lead?n.season:void 0,s=nu(t.pos.x,t.pos.z,i),r=ms(t.pos.x,t.pos.z,i),o=t.medium;if(t.medium=s,t.swim=s===1?1:0,t.skate=s===2?1:0,t.lean=s===2?Wt(-(t.turn||0)*.1,-.35,.35):0,r<t.pos.y-.5&&s!==1?(t.fall=(t.fall||0)+22*e,t.pos.y=Math.max(r,t.pos.y-t.fall*e)):r<t.pos.y-.25?(t.fall=(t.fall||0)+16*e,t.pos.y=Math.max(r,t.pos.y-t.fall*e)):(t.fall=0,t.pos.y=oe(t.pos.y,r,s===1?5:14,e)),s===1&&o!==void 0&&o!==1&&(n.splash(t.pos.x,t.pos.z,1),t.fall=1.5,t.pos.y-=.1),o===1&&s!==1&&t.pos.x<100&&(t.dry=.7),t.dry>0&&t.speed<1.2&&(t.dry-=e)<=0&&!t.act){t.play("shake",.9),n.snd("shake");for(let a=0;a<16;a++)n.F.put({t:n.F.T.drop,p:t.pos.clone().add(it(ht(-.4,.4),ht(.4,1.2),ht(-.4,.4))),v:it(ht(-2.4,2.4),ht(.6,2.4),ht(-2.4,2.4)),g:-7,s:ht(.03,.06),c:n.C.drop,life:.8,add:.3})}if(s===1&&(t.rp=(t.rp||0)-e*(1+t.speed),t.rp<0&&(t.rp=1.25,n.W.ripple(t.pos.x,t.pos.z,.3+.16*t.speed),t.speed>1&&n.snd("swim"))),s===0&&t.pos.x<100){let l=Math.sin(t.yaw),c=Math.cos(t.yaw);t.pitch=Wt(-Math.atan2(Xt(t.pos.x+l*.55,t.pos.z+c*.55)-Xt(t.pos.x-l*.55,t.pos.z-c*.55),2*.55),-.55,.55)}else t.pitch=0}function Zd(n,t){let e=n.lead,i=n.mate,s=n.joy,r=e.medium===2,o=e.medium===1,a=_i(e.pos.x,e.pos.z);if(!n.swap){let l=0,c=0,f=a?3.2:r?6.6:o?2.9:5;if(s.on){let p=Math.sin(n.camYaw),u=Math.cos(n.camYaw),x=Ft(1.1,f,It(.12,1,s.m));l=(u*s.x+p*s.y)/(s.m||1)*x,c=(-p*s.x+u*s.y)/(s.m||1)*x,n.goal=null,n.idle=0,e.set("stand")}else if(n.goal){let p=n.goal.x-e.pos.x,u=n.goal.z-e.pos.z,x=Math.hypot(p,u),m=n.goal.stop??.2;if(e.set("stand"),n.idle=0,n.stuck=e.speed<.35?(n.stuck||0)+t:0,x<m+(r?.5:0)||n.stuck>1){let y=n.goal;n.goal=null,y.then&&x<m+1.6&&y.then()}else{let y=Math.min(x>4||n.goal.run?f*.92:f*.62,x*3+.3);l=p/x*y,c=u/x*y}}else n.idle+=t;let d=Math.hypot(l,c),h=e.yaw;Gs(e,l,c,t,r?d>.1?1.5:.55:o?2.8:9),e.glide=d>.1,d>.2?e.yaw=Ze(e.yaw,Math.atan2(l,c),r?5:10,t):e.speed>.4&&!r&&(e.yaw=Ze(e.yaw,Math.atan2(e.vel.x,e.vel.z),8,t)),e.turn=oe(e.turn||0,(e.yaw-h)/Math.max(t,.001),6,t)}if(n.swap!==i&&!i.free){let l=Math.sin(n.camYaw),c=Math.cos(n.camYaw),f=It(.4,2.5,e.speed),d=n.side||=1,h,p;if(n.spot)h=n.spot.x,p=n.spot.z;else{let M=Ft(1.75,1.35,f);h=e.pos.x+c*d*M-Math.sin(e.yaw)*1.25*f+l*.2,p=e.pos.z-l*d*M-Math.cos(e.yaw)*1.25*f+c*.2,a&&a.keep&&([h,p]=a.keep(h,p,.6))}let u=h-i.pos.x,x=p-i.pos.z,m=Math.hypot(u,x),y=i.medium===2,b=i.yaw;if(n.mw=m>(i.speed>.3?.25:.7),i.glide=n.mw,n.mw){i.set("stand");let M=Wt(m*2.1,1.2,y?7.4:i.medium===1?3.6:6);Gs(i,u/m*M,x/m*M,t,y?2.6:i.medium===1?3.4:8),i.speed>.3&&(i.yaw=Ze(i.yaw,Math.atan2(i.vel.x,i.vel.z),8,t))}else Gs(i,0,0,t,y?1.6:8);if(i.turn=oe(i.turn||0,(i.yaw-b)/Math.max(t,.001),6,t),n.far=m>9||m>3&&i.speed<.5?(n.far||0)+t:0,n.far>2.2&&!n.spot){n.far=0;let M=n.free(e.pos.x+l*2.2,e.pos.z+c*2.2);i.pos.x=M[0],i.pos.z=M[1],i.pos.y=ms(M[0],M[1]),i.medium=void 0,i.play("hop",.5),n.F.burst(n.F.T.puff,i.pos.clone().setY(i.pos.y+.4),8,{c:[16777215],s:.3,sp:1.4,up:1,life:.7,add:.2,a:.5})}}if(!n.swap&&!i.free){let l=i.pos.x-e.pos.x,c=i.pos.z-e.pos.z,f=Math.hypot(l,c)||.01;if(f<1.05){let d=(1.05-f)*.7;i.pos.x+=l/f*d,i.pos.z+=c/f*d}}oc(n,e,t),i.free||oc(n,i,t)}var Wo=class{constructor(t,e){Object.assign(this,{c:t,st:"asleep",t:0,busy:!1,step:null,prog:null,zz:0,wakeIn:.6},e);let i=e.home;t.pos.set(i.x,Xt(i.x,i.z)+(i.y||0),i.z),t.yaw=t.pyaw=i.yaw,t.rad||=.32}right(){let t=this.c.pos,e=i=>this.likes==="both"||(this.likes==="summer"?i<.5:i>.5);return e(Cd(t.x,t.y+.3,t.z))||e(ii(t.x,t.y+.3,t.z))}get awake(){return this.st==="awake"||this.st==="late"||this.st==="tired"}go(t){this.st=t,this.t=0}run(t){let e=this.c;if(!this.step){let r=this.prog.next();if(r.done){this.prog=null;return}this.step={...r.value,t:0},this.step.act&&e.play(this.step.act,this.step.d||1),this.step.on&&this.step.on()}let i=this.step;i.t+=t;let s;i.go?(s=Yd(e,i.go[0],i.go[1],i.v||this.speed,t,.15),i.t>(i.max||9)&&(s=!0)):(this.still(t),i.face!==void 0&&(e.yaw=Ze(e.yaw,i.face,5,t)),s=i.t>(i.act?i.d||1:i.wait||0)),s&&(this.step=null,i.end&&i.end())}still(t){Gs(this.c,0,0,t)}then(t){this.prog=t,this.step=null}update(t){let e=this.c,i=this.G,s=this.right(),r=this.home;this.t+=t;let o=i.lead,a=Math.min(Math.hypot(o.pos.x-e.pos.x,o.pos.z-e.pos.z),Math.hypot(i.mate.pos.x-e.pos.x,i.mate.pos.z-e.pos.z));if(this.near=a,a>34&&!this.always){s!==this.awake&&this.t>6&&(this.go(s?"awake":"asleep"),this.prog=this.step=null,e.set(s?"stand":"sleep"),s||(e.pos.x=r.x,e.pos.z=r.z)),e.g.visible=!1;return}e.g.visible=i.inView(e.pos,1),Gd(e.p.mesh,a>16?.3:a>8?.55:a>4?.8:1),e.lookW=oe(e.lookW,this.awake&&a<4.5?1:0,5,t),e.look.set(o.pos.x,o.pos.y+.9,o.pos.z),e.drowsy=oe(e.drowsy,this.awake&&this.likes!=="both"&&i.season>.5==(this.likes==="summer")?1:0,2,t),this.awake?this.st==="tired"?(s?(this.turn=(this.turn||0)+t,this.turn>2.2&&(this.turn=0,this.prog=this.step=null,e.play("huh",1.1),i.emote(e,"huh",1.8),this.go("awake"),this.pause=2.2)):this.turn=0,this.st==="tired"&&(this.yawn>0?(this.yawn-=t,this.still(t)):Yd(e,r.x,r.z,this.speed*.55,t,.16)||this.t>16?(this.go("settle"),e.set("sleep")):this.t>5.5&&!this.y2&&(this.y2=1,this.yawn=1.7,e.play("yawn",1.6),i.snd("yawn",this.voice)))):(this.pause=Math.max(0,(this.pause||0)-t),e.drowsy>.5&&!this.step&&(this.pause=.5),this.pause>0&&!this.step?(this.still(t),a<4&&(e.yaw=Ze(e.yaw,Math.atan2(o.pos.x-e.pos.x,o.pos.z-e.pos.z),4,t))):(this.prog||=this.acts(this),this.run(t)),this.st==="awake"?s||(this.go("late"),this.wait=ht(6.5,9)):s?this.go("awake"):this.t>this.wait&&!this.step&&(this.prog=null,this.go("tired"),this.turn=0,this.y2=0,this.yawn=1.8,e.play("yawn",1.7),i.snd("yawn",this.voice),i.emote(e,"zz",2))):this.st==="settle"?(this.still(t),e.yaw=Ze(e.yaw,r.yaw,2.4,t),s&&this.t>.8?(e.set("stand"),e.play("huh",1),this.go("awake"),this.pause=1.4):this.t>3.4&&this.go("asleep")):this.st==="asleep"?(this.still(t),e.yaw=Ze(e.yaw,r.yaw,3,t),this.wk=s?(this.wk||0)+t:0,(this.zz-=t)<0&&(this.zz=1.5,i.zzz(e,this.headUp||.6)),this.wk>this.wakeIn&&(this.wk=0,this.wakeIn=ht(.5,.9),this.go("wake"),e.play("huh",.6))):this.st==="wake"&&(this.still(t),this.t>.6&&e.pose==="sleep"&&(e.set("stand"),e.play("stretch",1.15),i.snd("squeak",this.voice*1.4)),this.t>1.9&&(this.go("awake"),this.prog=null,this.pause=.5)),this.ly=oe(this.ly??(r.y||0),Math.hypot(e.pos.x-r.x,e.pos.z-r.z)<.7&&r.y||0,5,t);let l=nu(e.pos.x,e.pos.z);e.pos.y=oe(e.pos.y,ms(e.pos.x,e.pos.z)+this.ly+(l===1?this.float??.3:0),16,t),e.medium=l,e.uN.value=oe(e.uN.value,ii(e.pos.x,e.pos.y+.3,e.pos.z),9,t),e.update(t)}};function Jd(n,t){let e={p:it(),l:it(),f:50,k:3},i={p:it(),l:it(),f:50,k:3},s=0;return n.camYaw=0,n.camLift=0,n.setAspect=r=>{s=It(1.35,.62,r),t.aspect=r,t.updateProjectionMatrix()},n.orbit=(r,o,a,l,c,f,d,h,p=1)=>{let u=Math.sin(c),x=Math.cos(c);return r.p.set(o+u*f,a+d,l+x*f),r.l.set(o-u*p,a+h,l-x*p),r},n.portrait=()=>s,r=>{var h;let o=n.lead.pos,a=n.mate.pos,l=i,c=_i(o.x,o.z);if(l.k=3.4,n.started){if(!((h=n.act)!=null&&h.cam&&n.act.cam(l,r)!==!1))if(c)c.cam(l,o,a,s);else{let p=n.lead.speed,u=Math.atan2(n.lead.vel.x,n.lead.vel.z),x=ni(u-(n.camYaw+Math.PI));p>.8&&!n.swap&&!n.goal&&(n.camYaw+=Math.sin(x)*(Math.cos(x)>-.4?1.05:.28)*r*Wt(p/3.6));let m=.22*It(7,4,Math.hypot(a.x-o.x,a.z-o.z)),y=Ft(o.x,a.x,m)+n.lead.vel.x*.16,b=Ft(o.z,a.z,m)+n.lead.vel.z*.16,M=Ft(o.y,Xt(y,b),.3);n.orbit(l,y,M,b,n.camYaw,Ft(7.6,8.8,s),Ft(3,3.7,s),Ft(1.15,1.75,s),1.4),l.f=Ft(40,55,s);for(let _ of[.35,.65,1]){let w=Ft(y,l.p.x,_),S=Ft(b,l.p.z,_),g=Xt(w,S)+(_===1?.9:.5),v=Ft(M+1,l.p.y,_);g>v&&(l.p.y+=(g-v)/_)}}}else{let p=Xt(Jt.sit.x,Jt.sit.z),u=le.uTime.value;n.orbit(l,Jt.sit.x,p,Jt.sit.z,n.titleYaw+Math.sin(u*.12)*.05,Ft(5.4,7,s),Ft(1.1,1.3,s),Ft(1.6,2.35,s)),l.f=Ft(38,48,s),l.k=8}e.k=oe(e.k,l.k,2.5,r);let f=1-Math.exp(-e.k*r);e.p.lerp(l.p,f),e.l.lerp(l.l,f),e.f=Ft(e.f,l.f,f);let d=le.uTime.value;if(t.position.copy(e.p),t.position.y+=Math.sin(d*.29)*.03,n.shakeT>0&&(n.shakeT-=r,t.position.y+=Math.sin(d*60)*.05*n.shakeT),!c){let p=Xt(t.position.x,t.position.z)+.55;t.position.y<p&&(t.position.y=p)}t.lookAt(e.l),Math.abs(t.fov-e.f)>.01&&(t.fov=e.f,t.updateProjectionMatrix()),le.uSee.value.set(o.x,o.y+.8,o.z,c||!n.started?0:1.5),n.cutCam=()=>{e.k=1e4,e.cut=1},e.cut&&(e.cut=0,e.k=3)}}function $d(n,t,e){let i=new bo,s=new Ht,r=it(),o=n.joy={on:!1,x:0,y:0,m:0},a=58,l=null,c=null;n.toScreen=u=>(r.copy(u).project(e),{x:(r.x*.5+.5)*innerWidth,y:(.5-r.y*.5)*innerHeight,z:r.z}),n.inView=(u,x=.6)=>{let m=n.toScreen(r.set(u.x,u.y+.5,u.z)),y=90+x*60;return m.z<1&&m.x>-y&&m.x<innerWidth+y&&m.y>-y&&m.y<innerHeight+y*2},n.rayTo=(u,x)=>(s.set(u/innerWidth*2-1,1-x/innerHeight*2),i.setFromCamera(s,e),i.ray),n.ground=(u,x)=>{let m=n.rayTo(u,x),y=m.origin,b=m.direction,M=1,_=it();for(let w=0;w<90;w++){_.copy(y).addScaledVector(b,M);let S=Math.max(Xt(_.x,_.z),_.x<100?ye:-9);if(_.y<=S)return _.y=S,_;if(M+=Math.max(.12,(_.y-S)*.45),M>60)break}return null};let f=(u,x)=>{var v;if(n.ui.hint(null),n.ui.playsOpen()&&n.ui.plays(!1),(v=n.act)!=null&&v.tap)return n.act.tap(u,x);if(n.act||n.lock||n.swap)return;let m=innerHeight/(2*Math.tan(e.fov*Math.PI/360)),y=null,b=1,M=(R,T,O,X=14)=>{let F=n.toScreen(R);if(F.z>1)return;let Z=Math.hypot(F.x-u,F.y-x)/(T*m/e.position.distanceTo(R)+X);Z<b&&(b=Z,y=O)};for(let R of n.taps)if(!R.when||R.when()){let T=R.p();T&&M(T,R.r,()=>R.do(u,x),R.pad)}if(M(n.mate.pos.clone().setY(n.mate.pos.y+.75),.8,()=>n.swapFox()),M(n.lead.pos.clone().setY(n.lead.pos.y+.75),.7,()=>n.pet(n.lead),4),y)return n.idle=0,y();let _=n.ground(u,x);if(!_)return;n.snd("tap"),Sn(_.x,_.z)>.05&&n.season<.5?n.W.ripple(_.x,_.z,.8):n.F.ringAt(_,n.season>.5?11128063:16773304,.55);let S=n.free(_.x,_.z),g=_i(_.x,_.z);if(g&&g.keep){let R=g.keep(S[0],S[1],.5);S[0]=R[0],S[1]=R[1]}n.goal={x:S[0],z:S[1]},n.stuck=0,n.tutor("walk")};t.addEventListener("pointerdown",u=>{var x;if(l){c||(c={id:u.pointerId,x:u.clientX});return}l={id:u.pointerId,x0:u.clientX,y0:u.clientY,drag:!1},(x=n.act)!=null&&x.down&&(l.act=n.act.down(u.clientX,u.clientY))}),addEventListener("pointermove",u=>{var b,M;if(c&&u.pointerId===c.id){n.camYaw-=(u.clientX-c.x)*.006,c.x=u.clientX;return}if(!l||u.pointerId!==l.id)return;if(l.act){(M=(b=n.act)==null?void 0:b.move)==null||M.call(b,u.clientX,u.clientY);return}let x=u.clientX-l.x0,m=u.clientY-l.y0,y=Math.hypot(x,m);if(!l.drag&&y>14&&n.started&&!n.lock&&(l.drag=!0,n.ui.hint(null),n.ui.playsOpen()&&n.ui.plays(!1)),l.drag){let _=Math.min(1,y/a);if(y>a*1.5){let g=1-a*1.5/y;l.x0+=x*g,l.y0+=m*g,x=u.clientX-l.x0,m=u.clientY-l.y0}let w=Math.hypot(x,m)||1;o.x=x/w*_,o.y=m/w*_,o.m=_,o.on=!n.lock;let S=Math.min(w,a)/w;n.ui.stick(l.x0,l.y0,x*S,m*S)}});let d=u=>{var m,y;if(c&&u.pointerId===c.id){c=null;return}if(!l||u.pointerId!==l.id)return;let x=l;if(l=null,n.ui.stick(),x.act){(y=(m=n.act)==null?void 0:m.up)==null||y.call(m,u.clientX,u.clientY);return}x.drag?(o.on=!1,o.m=o.x=o.y=0,n.tutor("walk")):u.type!=="pointercancel"&&n.started&&!n.paused&&f(u.clientX,u.clientY)};addEventListener("pointerup",d),addEventListener("pointercancel",d),addEventListener("blur",()=>{l=c=null,o.on=!1,o.m=o.x=o.y=0,n.ui.stick()}),addEventListener("contextmenu",u=>u.preventDefault()),n.tap=f;let h={},p=0;return addEventListener("keydown",u=>{u.key===" "&&n.started&&!u.repeat&&n.swapFox(),h[u.key]=1}),addEventListener("keyup",u=>{h[u.key]=0}),()=>{let u=(h.ArrowRight||h.d||0)-(h.ArrowLeft||h.a||0),x=(h.ArrowDown||h.s||0)-(h.ArrowUp||h.w||0);if(u||x){let m=Math.hypot(u,x);o.on=!n.lock,o.x=u/m,o.y=x/m,o.m=1,p=1}else p&&(p=0,o.on=!1,o.m=o.x=o.y=0)}}var De=(n,t="")=>`<path d="${n}" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" ${t}/>`,kn=(n,t="currentColor")=>`<path d="${n}" fill="${t}"/>`,qn=(n,t,e,i="currentColor")=>`<circle cx="${n}" cy="${t}" r="${e}" fill="${i}"/>`,Dr=(n,t,e)=>`<circle cx="${n}" cy="${t}" r="${e}" fill="none" stroke="currentColor" stroke-width="3.4"/>`,Kd={paw:kn("M24 23c7 0 12 7 12 12 0 5-5 6-12 6s-12-1-12-6c0-5 5-12 12-12z")+qn(10,22,4.6)+qn(18.5,12.5,5)+qn(29.5,12.5,5)+qn(38,22,4.6),book:kn("M24 12C19 8 11 7 5 9v28c6-2 14-1 19 3 5-4 13-5 19-3V9c-6-2-14-1-19 3z")+'<path d="M24 12v28" stroke="#c9854a" stroke-width="2.5"/><path d="M33.5 15l1.9 3.9 4.2.6-3 3 .7 4.2-3.8-2-3.8 2 .7-4.2-3-3 4.2-.6z" fill="#ffb52e"/>',home:De("M7 25L24 9l17 16")+kn("M12 24v14a3 3 0 003 3h18a3 3 0 003-3V24L24 13z")+'<path d="M19 41V31a5 5 0 0110 0v10z" fill="#c9854a"/>',out:De("M21 8H11v32h10M20 24h20M32 15l9 9-9 9"),on:kn("M8 19h7l10-8v26l-10-8H8z")+De("M31 18c3 3 3 9 0 12M36 13c6 6 6 16 0 22"),off:kn("M8 19h7l10-8v26l-10-8H8z")+De("M32 19l9 10M41 19l-9 10"),ball:Dr(28,28,12)+De("M23 24c1-2 3-3 5-3M6 14h8M4 23h6M9 5l6 4"),angel:qn(24,13,6)+kn("M24 20l5 18H19z")+De("M17 22C8 20 5 13 5 9M31 22c9-2 12-9 12-13M8 18l5-3M40 18l-5-3"),man:Dr(24,34,9.5)+Dr(24,18,7)+De("M16 11h16M19 11V5h10v6")+qn(21.5,17,1.6)+qn(26.5,17,1.6),bubble:Dr(18,28,11)+Dr(35,16,6.5)+De("M12 27c0-3 2-5 5-6")+qn(36,34,3),seek:De("M5 24s7-11 19-11 19 11 19 11-7 11-19 11S5 24 5 24z")+qn(24,24,6),sled:De("M5 34h30c6 0 8-4 7-8M12 34v-8M29 34v-8M7 26h27")+De("M8 40l-4 2M44 12l-6 5M36 8l-5 5"),roll:Dr(24,25,13)+De("M24 25c0-4 5-4 5 0s-10 6-10-1 12-10 15-1")+De("M6 8l5 4M42 8l-5 4"),dive:De("M5 16c4-4 8-4 12 0s8 4 12 0 8-4 14 0")+De("M24 23v17M16 33l8 8 8-8"),twirl:De("M24 24c0-5 7-5 7 0s-13 8-13-1S36 9 39 23 20 44 9 33"),up:De("M9 38L24 10l15 28M17 26l7-5 7 5"),heart:kn("M24 41C6 29 4 18 9 12s12-3 15 3c3-6 10-9 15-3s3 17-15 29z","#ff5f8a"),huh:De("M17 17c0-10 15-10 15 0 0 6-8 6-8 12")+qn(24,38,2.8),bang:De("M24 8v20")+qn(24,38,3),zz:De("M8 14h14L8 32h14M29 20h11L29 34h11"),sun:qn(24,24,9,"#ffb52e")+'<g style="color:#ffa21f">'+De("M24 5v5M24 38v5M5 24h5M38 24h5M10.500 10.500l3.500 3.500M34 34l3.500 3.500M37.500 10.500L34 14M14 34l-3.500 3.500")+"</g>",snow:'<g style="color:#4f9be8">'+De("M24 5v38M7.500 14.500l33 19M40.500 14.500l-33 19M18 8l6 5 6-5M18 40l6-5 6 5")+"</g>",shore:'<g style="color:#3f8fd0">'+De("M4 38c4-4 8-4 12 0s8 4 12 0 8-4 16 0")+'</g><g style="color:#d98a34">'+De("M30 27H14M20 19l-8 8 8 8")+"</g>"+kn("M32 30c0-8 5-12 12-13v13z","#d8b878"),sofa:kn("M10 21c-4 0-6 3-6 6v9a3 3 0 003 3h34a3 3 0 003-3v-9c0-3-2-6-6-6-3 0-5 2-5 6H15c0-4-2-6-5-6z")+De("M11 20v-5c0-4 3-6 7-6h12c4 0 7 2 7 6v5"),back:De("M29 10L15 24l14 14"),turn:De("M38 18A16 16 0 1040 28M40 9v10H30"),bin:De("M9 14h30M19 14V9h10v5M13 14l2 25h18l2-25"),note:qn(16,35,6)+De("M22 34V9c6 0 11 3 12 10"),carrot:kn("M20 16c6-4 14 4 10 10L9 41z","#ff8a2c")+'<g style="color:#4f9a34">'+De("M29 17l8-9M32 20l10-3M27 14l1-9")+"</g>",gift:kn("M8 20h32v20H8z","#ff6f7f")+kn("M6 14h36v8H6z","#ff8f9b")+kn("M21 14h6v26h-6z","#fff1c0")+'<g style="color:#ffd35c">'+De("M24 14c-10-1-10-9-4-8 3 1 4 5 4 8zm0 0c10-1 10-9 4-8-3 1-4 5-4 8z")+"</g>",star:kn("M24 5l5.700 12 13 1.600-9.600 9 2.500 13L24 34l-11.600 6.600 2.500-13-9.600-9 13-1.600z","#ffc23a")},ji=n=>`<svg viewBox="0 0 48 48">${(Kd[n]||Kd.huh).replace(/(\.\d)00/g,"$1")}</svg>`;var xe=(n,t,e,i)=>{let s=document.createElement(n);return t&&(s.className=t),i!==void 0&&(s.innerHTML=i),e&&e.append(s),s};function jd(n){let t=xe("div","ui",document.body),e={root:t,$:xe,icon:ji},i=xe("div","wd",t),s=(I,D,V,K,st="rb")=>{let ut=xe("button",st,I,ji(D));return ut.setAttribute("aria-label",V),ut.onclick=Ut=>{Ut.stopPropagation(),n.snd("tap"),K(ut)},ut};e.rb=s;let r=xe("div","top",t),o=s(r,"book","Muistokirja",()=>e.open()),a=xe("i","dot",o);e.homeB=s(r,"home","Pes\xE4\xE4n",()=>n.homeKey());let l=s(r,n.save.mute?"off":"on","\xC4\xE4ni",()=>{n.save.mute=!n.save.mute,l.innerHTML=ji(n.save.mute?"off":"on"),n.A.mute(n.save.mute),n.store()});e.dot=I=>a.classList.toggle("show",I);let c=xe("button","swap",t,'<canvas width="168" height="168"></canvas>');c.setAttribute("aria-label","Vaihda kettua"),c.onclick=I=>{I.stopPropagation(),n.swapFox()},e.swapC=c.firstChild,e.swap=c;let f=xe("div","bag",t),d={};e.bag=(I,D)=>{f.innerHTML="";for(let V of I){let K=d[V.id]=xe("span","",f),st=xe("img","",K);st.src=V.img,st.alt=V.t,xe("b","",K).textContent=n.save.bag[V.id]||0,V.id===D&&(K.offsetWidth,K.classList.add("bump"))}},e.bagAt=I=>{let D=d[I];if(!D||!D.isConnected)return null;let V=D.getBoundingClientRect();return[V.x+18,V.y+18]},e.fly=(I,D,V,K)=>{let st=xe("img","fly",t);st.src=I,st.style.transform=`translate(${D-24}px,${V-24}px)`,requestAnimationFrame(()=>requestAnimationFrame(()=>{st.style.transform=`translate(${K[0]-24}px,${K[1]-24}px) scale(.55)`,st.style.opacity=.4})),setTimeout(()=>st.remove(),650)};let h=xe("div","plays",t),p=xe("div","pl",h),u=s(h,"paw","Leikit",()=>{m?n.startPlay(m):e.plays(!h.classList.contains("on"))},"paw"),x="",m=null,y="paw";e.paw=u,e.plays=I=>{h.classList.toggle("on",I),I&&(x="",e.playList())},e.playsOpen=()=>h.classList.contains("on"),e.playList=()=>{let I=n.plays.filter(V=>!V.when||V.when()),D=I.map(V=>V.id).join();D!==x&&(x=D,p.innerHTML="",I.forEach((V,K)=>{let st=xe("button","pb",p,ji(V.icon)+`<span>${V.label}</span>`);st.style.transitionDelay=(I.length-K)*35+"ms",st.onclick=ut=>{ut.stopPropagation(),n.snd("tap"),e.plays(!1),n.startPlay(V)}}))};let b={};e.spots=I=>{for(let D in b)I.some(V=>V.id===D)||b[D].classList.remove("on");for(let D of I){let V=b[D.id];V||(V=b[D.id]=xe("button","spot",i),V.onclick=K=>{K.stopPropagation(),n.snd("tap"),V.s.do()}),V.k!==D.icon&&(V.k=D.icon,V.innerHTML=ji(D.icon),V.setAttribute("aria-label",D.label||"")),V.s=D,V.classList.add("on"),V.style.transform=`translate(${Wt(D.x,40,innerWidth-40).toFixed(1)}px,${Wt(D.y,100,innerHeight-150).toFixed(1)}px)`}};let M=new Map;e.emote=(I,D,V)=>{let K=M.get(I);K||(K={el:xe("div","em",i)},M.set(I,K)),K.t=V,K.el.innerHTML=ji(D),K.el.classList.remove("on"),K.el.offsetWidth,K.el.classList.add("on")},e.tick=(I,D)=>{M.forEach((K,st)=>{if(K.t<=0)return;K.t-=I;let ut=D(st);if(K.t<=0||!ut){K.el.classList.remove("on");return}K.el.classList.add("on"),K.el.style.transform=`translate(${Wt(ut.x,40,innerWidth-40).toFixed(1)}px,${Wt(ut.y,90,innerHeight-60).toFixed(1)}px)`}),e.playsOpen()&&e.playList(),m=n.plays.find(K=>K.solo&&K.when())||null;let V=m?m.icon:"paw";V!==y&&(y=V,u.innerHTML=ji(V),m&&e.plays(!1))};let _=xe("div","hint",t),w;e.hint=(I,D=9e3)=>{if(clearTimeout(w),!I)return _.classList.remove("on");_.textContent=I,_.classList.add("on"),D&&(w=setTimeout(()=>_.classList.remove("on"),D))};let S=xe("div","big",t),g;e.banner=(I,D=3600)=>{clearTimeout(g),S.textContent=I,S.classList.add("on"),g=setTimeout(()=>S.classList.remove("on"),D)};let v=xe("div","toast",t),R;e.toast=(I,D,V)=>{clearTimeout(R),v.innerHTML="";let K=xe("div","pol",v);if(V){let ut=xe("img","",K);ut.src=V,ut.alt=""}let st=xe("div","pt",v);xe("small","",st).textContent=I,xe("b","",st).textContent=D,v.classList.add("on"),R=setTimeout(()=>v.classList.remove("on"),3600)},e.found=(I,D)=>{e.toast("Uusi muisto!",I.t,D),e.dot(!0)},v.onclick=()=>v.classList.remove("on");let T=xe("div","iris",t);e.iris=I=>{T.classList.add("on"),setTimeout(()=>{I(),setTimeout(()=>T.classList.remove("on"),160)},480)};let O=xe("div","sheet",t);e.sheet=I=>{if(!I){O.classList.remove("on");return}O.innerHTML="",I(O),O.classList.add("on")},e.sheetOpen=()=>O.classList.contains("on");let X=xe("div","book",t);e.isOpen=()=>X.classList.contains("on");let F=()=>{X.classList.remove("on"),n.paused=!1};e.open=()=>{e.dot(!1),e.plays(!1),n.paused=!0,X.innerHTML="";let I=xe("div","pg",X),D=xe("div","bh",I);xe("h2","",D,"Muistokirja");let V=[...n.memories.values()],K=V.filter(Ot=>n.save.f[Ot.id]).length;xe("p","",D,K===V.length?"Melkoinen seikkailu! Kaikki muistot ovat tallessa.":K?"Kuvia yhteisist\xE4 seikkailuista.":"Kirja t\xE4yttyy kuvista, kun ketut seikkailevat.");let st=xe("button","x",I,'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg>');st.setAttribute("aria-label","Sulje"),st.onclick=F;let ut=xe("div","gr",I);[...V].sort((Ot,kt)=>!!n.save.f[kt.id]-!!n.save.f[Ot.id]).forEach((Ot,kt)=>{let bt=n.save.f[Ot.id],B=xe("div","cd"+(bt?" f":""),ut);B.style.setProperty("--r",(kt*37%7-3)*.55+"deg");let at=xe("div","ph",B);if(bt&&bt.i){let J=xe("img","",at);J.src=bt.i,J.alt=""}else xe("span","",at,bt?"\u2605":ji(Ot.icon||"huh"));xe("b","",B).textContent=bt?Ot.t:"???",!bt&&Ot.h&&(xe("p","",B).textContent=Ot.h)});let Ut=xe("div","ft",I),ot=xe("button","again",Ut,"Aloita alusta"),Nt=0;ot.onclick=()=>{Nt?n.reset():(Nt=1,ot.textContent="Tyhjennet\xE4\xE4nk\xF6 kaikki varmasti?",setTimeout(()=>{Nt=0,ot.textContent="Aloita alusta"},3500))},X.classList.add("on"),I.scrollTop=0},X.onclick=I=>{I.target===X&&F()};let Z=xe("div","title",t);xe("h1","",Z,'<span class="o">Paavo-Poju</span><small>ja</small><span class="b">Pomppu</span>'),xe("p","go",Z,"Kosketa ja l\xE4hde seikkailuun");let j=xe("button","ins",Z,"Asenna puhelimeen"),lt;return addEventListener("beforeinstallprompt",I=>{I.preventDefault(),lt=I,j.classList.add("on")}),j.onclick=I=>{I.stopPropagation(),lt&&lt.prompt(),j.classList.remove("on")},e.title=Z,e.joy=xe("div","joy",t,"<i></i>"),e.stick=(I,D,V,K)=>{if(I===void 0)return e.joy.classList.remove("on");e.joy.style.transform=`translate(${I}px,${D}px)`,e.joy.firstChild.style.transform=`translate(${V}px,${K}px)`,e.joy.classList.add("on")},e.cine=I=>t.classList.toggle("cine",I),e.play=I=>t.classList.toggle("play",I),e.mode=(I,D)=>t.classList.toggle(I,D),e}var xs=n=>440*Math.pow(2,(n-69)/12),Pe,Go,Xs,Oi,qe,cc,Yo,Qd=!1,Or=0,fy=0;var Yn=n=>{let t=Pe.createGain();return t.gain.value=n,t};function nn(n,t,e,i,s,r=qe,o="bandpass",a){let l=Pe.createBufferSource();l.buffer=Yo,l.loop=!0;let c=Pe.createBiquadFilter();c.type=o,c.frequency.setValueAtTime(e,n),a&&c.frequency.exponentialRampToValueAtTime(a,n+t),c.Q.value=i;let f=Yn(0);f.gain.setValueAtTime(0,n),f.gain.linearRampToValueAtTime(s,n+Math.min(.02,t*.3)),f.gain.exponentialRampToValueAtTime(1e-4,n+t),l.connect(c).connect(f).connect(r),l.start(n,Math.random()*1.5),l.stop(n+t+.05)}function _e(n,t,e,i,{type:s="sine",bus:r=qe,a:o=.005,f2:a,f3:l,send:c=.3,det:f=0}={}){let d=Pe.createOscillator(),h=Yn(0);if(d.type=s,d.detune.value=f,d.frequency.setValueAtTime(t,n),a&&d.frequency.exponentialRampToValueAtTime(a,n+e*(l?.5:1)),l&&d.frequency.exponentialRampToValueAtTime(l,n+e),h.gain.setValueAtTime(0,n),h.gain.linearRampToValueAtTime(i,n+o),h.gain.exponentialRampToValueAtTime(1e-4,n+e),d.connect(h),h.connect(r),c){let p=Yn(c);h.connect(p),p.connect(cc)}d.start(n),d.stop(n+e+.05)}var iu=(n,t,e=.16)=>{let i=xs(t);_e(n,i,1.5,e,{bus:Xs,send:.35}),_e(n,i*2,.5,e*.22,{bus:Xs,send:.1}),_e(n,i*5.42,.09,e*.25,{bus:Xs,send:0})},bi=(n,t,e=.1,i=Xs)=>{let s=xs(t);_e(n,s,2.8,e,{bus:i,send:.8}),_e(n,s*2.76,1.1,e*.28,{bus:i,send:.5}),_e(n,s*5.4,.4,e*.12,{bus:i,send:.3})},op=(n,t,e,i)=>t.forEach(s=>[-6,5].forEach(r=>{let o=Pe.createOscillator(),a=Yn(0),l=Pe.createBiquadFilter();l.type="lowpass",l.frequency.value=780,o.type="triangle",o.frequency.value=xs(s),o.detune.value=r,a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(i,n+e*.35),a.gain.linearRampToValueAtTime(0,n+e),o.connect(l).connect(a),a.connect(Xs);let c=Yn(.5);a.connect(c),c.connect(cc),o.start(n),o.stop(n+e+.1)})),dy=[[50,57,62,66],[47,54,62,66],[43,55,59,62],[45,57,61,64]],py=[[47,54,59,62],[43,50,59,62],[50,57,62,66],[45,52,57,61]],su=[62,64,66,69,71,74,76,78,81,83],Qi=0,Xo=0,gs=0,ac=4,tp=[];function my(){let n=Pe.currentTime;for(Qi<n&&(Qi=n+.1);Qi<n+.35;){let t=Or>.5,e=t?.4:.31,i=(t?py:dy)[Xo%4],s=Xo%12>9;if(gs===0&&(op(Qi,i.slice(1).map(r=>r+0),e*8.6,t?.02:.013),iu(Qi,i[0],.13),Xo%4===0&&(tp=[...Array(8)].map((r,o)=>o%2?Math.random()<.35?Ie([-1,1]):null:Math.random()<.72?Ie([-2,-1,1,2,1,-1]):null))),!s){let r=tp[(gs+Xo%2*3)%8];r!=null&&(ac=Wt(ac+r,1,su.length-1),t?bi(Qi+ht(.012),su[ac]+12*(Math.random()<.2),.048+ht(.02)):iu(Qi+ht(.01),su[ac]+(Math.random()<.12?12:0),.085+ht(.04)))}(gs===3||gs===6)&&!s&&iu(Qi,i[1+(gs===6)]+(t?12:0),.05),Qi+=e*(gs%2?.96:1.04),++gs>7&&(gs=0,Xo++)}}var Ur=0,ep=1,np=1,ip=8,ru,lc=0,ap=0,qo={},zr={},sp={},Fr={skate:["bandpass",1500,1.2,.05,1700],slide:["bandpass",700,.6,.075,900],water:["lowpass",900,.5,.055,300],fall:["lowpass",1500,.4,.11,500],sea:["lowpass",520,.5,.09,120],fire:["lowpass",340,.6,.06,60],roll:["lowpass",420,.8,.09,300]};function gy(n){let t=Pe.currentTime;for(let e in qo)zr[e]=Math.max(zr[e]||0,qo[e]);for(let e in Fr){let i=zr[e]||0,s=sp[e];if(!s&&i>.01){let r=Pe.createBufferSource(),o=Pe.createBiquadFilter(),a=Yn(0);r.buffer=Yo,r.loop=!0,o.type=Fr[e][0],o.Q.value=Fr[e][2],r.connect(o).connect(a).connect(qe),r.start(t,Math.random()),s=sp[e]={g:a,b:o}}s&&(s.g.gain.setTargetAtTime(i*Fr[e][3]*(e==="sea"?.6+.4*Math.sin(t*.8):1),t,.12),s.b.frequency.setTargetAtTime(Fr[e][1]+Fr[e][4]*i,t,.12)),zr[e]=0}qo.fire>.1&&Math.random()<n*5&&nn(t,.03,ht(1800,4200),2,.03*qo.fire)}function xy(n){let t=Pe.currentTime,e=(1-Or)*(1-lc),i=Or*0;if((ep-=n)<0&&(ep=ht(.7,3.6),Math.random()<e)){let s=Math.random()*3|0,r=ht(2300,3900),o=ht(.008,.024);if(s===0)for(let a=0;a<3+Math.random()*3;a++)_e(t+a*.11,r,.09,o,{bus:Oi,f2:r*1.25,f3:r*.9,send:1});else if(s===1)_e(t,r*.8,.24,o,{bus:Oi,f2:r*.62,send:1}),_e(t+.3,r,.3,o,{bus:Oi,f2:r*.72,send:1});else for(let a=0;a<7;a++)_e(t+a*.055,r*(1+a%2*.16),.05,o*.8,{bus:Oi,send:1})}if((np-=n)<0&&(np=ht(.55,1.3),Math.random()<i)){let s=ht(4100,4500),r=ht(.0025,.006);for(let o=0;o<4;o++)_e(t+o*.045,s,.035,r,{bus:Oi,a:.008,send:.4})}(ip-=n)<0&&(ip=ht(14,26),Or>.8&&!lc&&(_e(t,392,.3,.022,{bus:Oi,a:.08,f2:370,send:2}),_e(t+.52,370,.75,.026,{bus:Oi,a:.1,f2:345,send:2}))),ru.gain.setTargetAtTime((.016+.012*Or+.01*Math.sin(t*.23)+.006*Math.sin(t*.61)+ap*.09*(1+.4*Math.sin(t*.9)))*(1-lc*.75),t,.6)}var rp={paavo:[330,"triangle",.055],pomppu:[440,"sine",.07],orava:[690,"triangle",.045],siili:[235,"triangle",.07],sammakko:[180,"sawtooth",.02]},vs={start(){if(Pe){Pe.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Pe=new n({latencyHint:"interactive"}),Go=Yn(Qd?0:.9);let t=Pe.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=3,Go.connect(t).connect(Pe.destination),Xs=Yn(.85),Oi=Yn(1),qe=Yn(.95),[Xs,Oi,qe].forEach(l=>l.connect(Go)),Yo=Pe.createBuffer(1,Pe.sampleRate*2,Pe.sampleRate);let e=Yo.getChannelData(0);for(let l=0;l<e.length;l++)e[l]=Math.random()*2-1;let i=Pe.createBuffer(2,Pe.sampleRate*2.4,Pe.sampleRate);for(let l=0;l<2;l++){let c=i.getChannelData(l),f=0;for(let d=0;d<c.length;d++){let h=Math.pow(1-d/c.length,3.2);f+=(Math.random()*2-1-f)*(.55-.4*d/c.length),c[d]=f*h}}let s=Pe.createConvolver();s.buffer=i,cc=Yn(1);let r=Yn(.55);cc.connect(s).connect(r).connect(Go);let o=Pe.createBufferSource();o.buffer=Yo,o.loop=!0;let a=Pe.createBiquadFilter();a.type="lowpass",a.frequency.value=420,ru=Yn(0),o.connect(a).connect(ru).connect(Oi),o.start()},tick(n,t){!Pe||Pe.state!=="running"||(Or=t.season,lc=t.U.uRoom.value,fy=0,ap=t.storm||0,qo=t.near||{},my(),xy(n),gy(n))},loop(n,t=1){zr[n]=Math.max(zr[n]||0,t)},mute(n){Qd=n,Pe&&Go.gain.setTargetAtTime(n?0:.9,Pe.currentTime,.08)},hold(n){Pe&&(n?Pe.suspend():Pe.resume())},play(n,t=0){var i,s;if(!Pe||Pe.state!=="running")return;let e=Pe.currentTime+.005;(s=(i={step:()=>nn(e,.07,240+ht(140),.8,.03*(t||1),qe,"lowpass"),crunch:()=>{nn(e,.09,1500+ht(700),.7,.032*(t||1),qe,"bandpass",700),nn(e+.03,.05,3200,1,.01)},swim:()=>nn(e,.3,700,.7,.03,qe,"bandpass",1300),shake:()=>{for(let r=0;r<9;r++)nn(e+r*.06,.05,ht(900,2200),1,.035)},place:()=>[62,69,74,81].forEach((r,o)=>bi(e+o*.13,r,.07,qe)),get:()=>{let r=[74,76,78,81,83,86,88,90][Math.min(7,t|0)];bi(e,r,.075,qe),bi(e+.07,r+12,.03,qe)},pop:()=>{_e(e,900+ht(500),.07,.05,{f2:1900,send:.1}),nn(e,.03,3e3,1,.02)},blow:()=>nn(e,.8,600,.6,.035,qe,"bandpass",1100),throw:()=>nn(e,.22,900,.8,.05,qe,"bandpass",2400),puff:()=>{nn(e,.22,900,.5,.09,qe,"lowpass",260)},catch:()=>{_e(e,420,.1,.07,{f2:760}),_e(e+.09,640,.14,.06,{f2:1100})},wee:()=>_e(e,620,.55,.05,{type:"triangle",f2:1250,f3:800,send:.3}),giggle:()=>{for(let r=0;r<4;r++)_e(e+r*.09,(t||620)*(1.1-r*.05),.06,.045,{type:"triangle",f2:(t||620)*1.35,send:.15})},knock:()=>{_e(e,1250,.06,.07,{f2:1050,send:.3}),_e(e+.13,1320,.06,.06,{f2:1100,send:.3})},crack:()=>{for(let r=0;r<6;r++)nn(e+r*.09+ht(.04),.05,ht(2200,5e3),3,.06),_e(e+r*.09,ht(1500,2600),.08,.025,{send:.4})},melt:()=>{for(let r=0;r<8;r++)_e(e+r*.12+ht(.06),700+ht(700),.09,.03,{f2:1500,send:.3})},tune:()=>{let r=[62,66,69,71,74,78,81];Ur=(Ur+Ie([1,1,2,-1,-2,3]))%7,Ur<0&&(Ur+=7),_e(e,xs(r[Ur]+12),.5,.055,{type:"triangle",send:.3}),Math.random()<.5&&_e(e,xs(r[Ur]-12),.4,.05,{type:"triangle",send:.1})},put:()=>{_e(e,190,.12,.1,{f2:120,send:.05}),nn(e,.05,500,1,.04)},open:()=>{_e(e,170,.35,.03,{type:"sawtooth",f2:230}),bi(e+.2,74,.05,qe)},dive:()=>{nn(e,.5,900,.6,.08,qe,"lowpass",240);for(let r=0;r<9;r++)_e(e+.3+r*.13,380+ht(260),.09,.03,{f2:800,send:.2})},gift:()=>[74,78,81,86,90,93].forEach((r,o)=>bi(e+o*.08,r,.08,qe)),hop:()=>_e(e,260,.2,.05,{f2:520,send:.2}),tap:()=>_e(e,620,.1,.05,{f2:880,send:.2}),swap:()=>{let r=t?[74,71,69,66,62,59]:[62,66,69,74,78,81];nn(e,1.7,t?2600:380,.7,.085,qe,"bandpass",t?260:3800),r.forEach((o,a)=>bi(e+a*.085,o+(t?12:0),.085,qe))},find:()=>[69,74,78,81,86].forEach((r,o)=>bi(e+o*.1,r,.1,qe)),spark:()=>bi(e,Ie([86,88,90,93]),.035,qe),shroom:()=>{let r=[62,66,69,74,78][t%5];_e(e,xs(r)*.97,.9,.17,{f2:xs(r),send:.7}),_e(e,xs(r)*2,.5,.05,{send:.7}),nn(e,.06,700,1,.05)},dull:()=>{_e(e,150+t*18,.16,.1,{f2:95,send:.05}),nn(e,.05,400,1,.03)},dig:()=>nn(e,.12,ht(700,1300),.9,.085),leaf:()=>{for(let r=0;r<5;r++)nn(e+r*.035+ht(.03),.12,ht(2600,5200),.8,.04)},splash:()=>{nn(e,.35,1700,.8,.07,qe,"bandpass",500),_e(e+.05,520,.14,.04,{f2:900}),_e(e+.16,640,.12,.03,{f2:1100})},frog:()=>[0,.15,.3].forEach(r=>{_e(e+r,175,.11,.045,{type:"sawtooth",f2:230,send:.2})}),love:()=>{_e(e,720,.14,.05,{f2:980}),_e(e+.13,900,.2,.05,{f2:1240})},yawn:()=>{let r=t||420;_e(e,r*.8,1,.045,{type:"triangle",a:.2,f2:r*1.35,f3:r*.55,send:.3})},squeak:()=>_e(e,t||900,.1,.035,{type:"triangle",f2:(t||900)*1.5,send:.2}),door:()=>{_e(e,210,.5,.025,{type:"sawtooth",f2:330}),[78,81,85,90].forEach((r,o)=>bi(e+.35+o*.12,r,.06,qe))},bee:()=>_e(e,150,.7,.022,{type:"sawtooth",a:.1,f2:190,f3:140,send:.1}),aurora:()=>{[[50,57,62,66,69],[55,59,62,67,71],[57,61,64,69,73],[62,66,69,74,78]].forEach((r,o)=>op(e+o*1.9,r,4.2,.03));for(let r=0;r<34;r++)bi(e+.5+r*.23+ht(.1),Ie([74,78,81,83,86,88,90])+(r>20?12:0)*(Math.random()<.3),.028+.03*Math.sin(r/34*Math.PI),qe);nn(e,5,300,.5,.05,qe,"bandpass",4200)},talk:()=>{let[r,o,a]=rp[t]||rp.paavo,l=r*ht(.9,1.16);_e(e,l,.075,a,{type:o,f2:l*ht(.88,1.18),send:.12})}})[n])==null||s.call(i)}};var dt=(n,t,e,i=1,s=i,r=i,o=0,a=0,l=0)=>new ve().compose(it(n,t,e),new cn().setFromEuler(new Un(a,o,l,"YXZ")),it(i,s,r)),ze=class extends ks{put(t,e,i,{m:s=0,g:r=0,s:o=0,ao:a=1}={},l){return this.geo(t,e,i.isColor?i:Dt(i),[s,r,o,a],l),this}},Tt={ball:(n=16,t=12)=>new je(1,n,t),dome:(n=18,t=8)=>new je(1,n,t,0,ee,0,Math.PI/2),cyl:(n=1,t=1,e=16,i=!1)=>new Cn(n,t,1,e,1,i),cone:(n=14)=>new as(1,1,n),box:()=>new os(1,1,1),ring:(n=.2,t=28,e=10)=>new Ii(1,n,e,t),disc:(n=28)=>new On(1,n).rotateX(-Math.PI/2),tube:(n,t,e=20,i=8)=>new mi(new ls(n.map(s=>it(...s))),e,t,i),soft:(n,t,e,i=.5)=>{let s=new je(1,24,16),r=s.attributes.position,o=1-i;for(let a=0;a<r.count;a++){let l=c=>Math.sign(c)*Math.pow(Math.abs(c),o);r.setXYZ(a,l(r.getX(a))*n,l(r.getY(a))*t,l(r.getZ(a))*e)}return s.computeVertexNormals(),s},star:(n=5,t=.45,e=.3)=>{let i=new xr;for(let r=0;r<n*2;r++){let o=r/n*Math.PI+Math.PI/2,a=r%2?t:1;i[r?"lineTo":"moveTo"](Math.cos(o)*a,Math.sin(o)*a)}let s=new _o(i,{depth:e,bevelEnabled:!0,bevelSize:.1,bevelThickness:.12,bevelSegments:3});return s.translate(0,0,-e/2),s},petal:(n,t,e=.25)=>{let i=new Pn(1,1,2,5),s=i.attributes.position;for(let r=0;r<s.count;r++){let o=s.getY(r)+.5,a=s.getX(r)*2,l=n*Math.pow(Math.sin(Math.PI*Math.min(1,.1+o*.86)),.8);s.setXYZ(r,a*l,Math.sin(o*2.2)*e*t+a*a*n*.3,o*t)}return i.computeVertexNormals(),i}},vy=Nn(5),zi=[{id:"shell",t:"Simpukat",one:"Simpukka",s:0,build(){let n=new ze,t=36,e=7,i=s=>{let r=[],o=[];for(let l=0;l<=e;l++)for(let c=0;c<=t;c++){let f=l/e,d=(c/t*2-1)*1.28,h=Math.cos(d*14.7),p=f*(1+.05*h*f)*.34;if(r.push(Math.sin(d)*p,Math.cos(d)*p,s*(.115*Math.sin(Math.PI*Math.pow(f,.8))*Math.cos(d*.9)+.014*h*f)),l<e&&c<t){let u=l*(t+1)+c;s>0?o.push(u,u+1,u+t+1,u+1,u+t+2,u+t+1):o.push(u,u+t+1,u+1,u+1,u+t+1,u+t+2)}}let a=new Fe;return a.setAttribute("position",new ce(r,3)),a.setIndex(o),a.computeVertexNormals(),a};for(let s of[1,-1])n.put(i(s),dt(0,.02,0,1,1,1,0,-.42),16752522,{g:.1},(r,o,a)=>a.clone().lerp(Dt(16773340),.5+.5*Math.sin(Math.hypot(r.x,r.y)*52)).multiplyScalar(.92+.16*Math.cos(Math.atan2(r.x,r.y)*14.7)));return n.put(Tt.soft(.1,.035,.05),dt(0,.035,0,1,1,1,0,-.42),16758172),n}},{id:"flower",t:"Kukat",one:"Kukka",s:0,build(){let n=new ze;n.put(Tt.tube([[0,0,0],[.03,.12,.01],[0,.27,0]],.018,8,6),dt(0,0,0),6268474);for(let t of[.6,3.6])n.put(Tt.petal(.05,.2,.3),dt(0,.05,0,1,1,1,t,-.3),7124290);for(let t=0;t<2;t++)for(let e=0;e<6;e++)n.put(Tt.petal(t?.062:.078,t?.15:.2,.12),dt(0,.28+t*.02,0,1,1,1,e/6*ee+t*.5,t?-.55:-.12),t?16754904:16740280,{g:.22});return n.put(Tt.ball(12,8),dt(0,.315,0,.055,.04,.055),16765503,{g:.3}),n}},{id:"berry",t:"Marjat",one:"Mansikka",s:0,build(){let n=new ze,t=new je(1,14,10),e=t.attributes.position;for(let i=0;i<e.count;i++){let s=e.getY(i),r=s>0?1:1-.42*s*s;e.setXYZ(i,e.getX(i)*r,s*1.12,e.getZ(i)*r)}t.computeVertexNormals(),n.put(t,dt(0,.19,0,.155),15740988,{g:.12},(i,s,r)=>Math.sin(Math.atan2(i.z,i.x)*9+Math.floor(i.y*6)*1.6)*Math.cos(i.y*19)>.72?Dt(16767370):r);for(let i=0;i<6;i++)n.put(Tt.petal(.045,.14,.2),dt(0,.345,0,1,1,1,i/6*ee,.25),5810234);return n.put(Tt.cyl(.012,.016,6),dt(0,.39,0,1,.1,1),5017396),n}},{id:"crystal",t:"J\xE4\xE4kiteet",one:"J\xE4\xE4kide",s:1,ice:1,build(){let n=new ze,t=new Cn(.55,1,1,6,1),e=new as(.55,.6,6);for(let[i,s,r,o,a,l]of[[0,0,.34,.085,0,0],[.11,.03,.22,.062,0,-.38],[-.1,.04,.25,.06,0,.36],[.02,-.1,.2,.055,-.4,0],[-.02,.11,.15,.05,.45,.05]]){let c=dt(i,0,s,1,1,1,0,a,l);n.put(t.clone().translate(0,.5,0).toNonIndexed(),c.clone().multiply(dt(0,0,0,o,r,o)),10476799,{g:.55}),n.put(e.clone().translate(0,.3,0).toNonIndexed(),c.clone().multiply(dt(0,r,0,o,o*1.5,o)),13824767,{g:.7})}return n}},{id:"cone",t:"K\xE4vyt",one:"K\xE4py",s:1,build(){let n=new ze,t=new je(1,7,5);n.put(Tt.ball(10,8),dt(0,.19,0,.09,.16,.09),6963240,{m:5});for(let e=0;e<42;e++){let i=e/42,s=e*2.4,r=.115*Math.sin(Math.PI*(.12+.8*(1-i)))+.012;n.put(t,dt(Math.cos(s)*r,.04+i*.31,Math.sin(s)*r,.04*(1.1-i*.5),.014,.044*(1.1-i*.5),-s+Math.PI/2,-.5),Dt(12089928).multiplyScalar(.85+vy()*.4),{m:5,g:.1})}return n.put(Tt.soft(.07,.03,.07),dt(0,.35,0),16054783,{m:5,g:.2}),n}},{id:"star",t:"T\xE4hdet",one:"T\xE4hti",s:1,build(){let n=new ze;return n.put(Tt.star(5,.5,.26),dt(0,.24,0,.2,.2,.2),16768874,{m:5,g:1.1}),n}}];var lp=n=>{let{W:t,F:e,save:i}=n,s=Nn(4242),r=0,o=0,a=0;n.kinds=zi;for(let _ of zi){_.geo=_.build().build();let w=new he(_.geo,_.ice?Hs({solid:1}):wn({two:1}));_.img=n.pictureOf(w,.5),_.ice&&(_.iceM=w.material)}let l={shell:(_,w)=>Mn(_,w)>.3&&Mn(_,w)<5.6&&w>5||Fi(_,w)>.15&&Fi(_,w)<1.1&&s()<.25,flower:(_,w)=>t.dens(_,w)>.55&&(Math.hypot(_-2,w-4)<9||_<-14&&_>-38&&Math.abs(w-3)<7||Math.hypot(_-Jt.hare.x,w-Jt.hare.z)<7||s()<.12),berry:(_,w)=>bn(_,w)>1.5&&ps(_,w).some(S=>(S.tree||S.bush)&&Math.hypot(S.x-_,S.z-w)<2.6),crystal:(_,w)=>{let S=bn(_,w);return S<1.5&&S>-5.5||Xt(_,w)>8&&s()<.25},cone:(_,w)=>ps(_,w).some(S=>S.tree&&Math.hypot(S.x-_,S.z-w)<2.4),star:(_,w)=>Xt(_,w)>5.5&&bn(_,w)>1},c={shell:34,flower:42,berry:34,crystal:44,cone:40,star:9},f=[];for(let _ of zi){let w=[],S=0;for(;w.length<c[_.id]&&S++<3e4;){let R=-46+s()*92,T=-41+s()*73;Mi(R,T)>.95||Bs(R,T)<.3||!Qh(R,T,.35)||!l[_.id](R,T)||w.some(O=>Math.hypot(O.x-R,O.z-T)<2.2)||w.push({k:_,x:R,z:T,y:Math.max(Xt(R,T),_.s?ye:-9)+.03,yaw:s()*ee,sc:_.id==="flower"?1.8:_.id==="shell"?1.3:1.45,out:0})}let g=w.length+4,v=_.mesh=new Ps(_.geo,_.ice?Hs({solid:1,season:_.s}):wn({two:1,season:_.s}),g);v.frustumCulled=!1,n.scene.add(v),_.list=w,_.spare=4,v.count=0,f.push(...w)}let d=1,h=0,p=()=>{d=1},u=()=>{d=0,h=.4;let _=n.lead.pos;for(let w of zi){let S=0;for(let g of w.list)g.out<=0&&Math.abs(g.x-_.x)<34&&Math.abs(g.z-_.z)<34&&w.mesh.setMatrixAt(S++,dt(g.x,g.y,g.z,g.sc,g.sc,g.sc,g.yaw));w.mesh.count=S,w.mesh.visible=S>0,w.mesh.instanceMatrix.needsUpdate=!0}};n.bagKinds=()=>zi.filter(_=>_.s===n.season);let x=_=>n.ui.bag(n.bagKinds(),_);n.give=(_,w=1,S,g)=>{let v=zi.find(R=>R.id===_);if(i.bag[_]=(i.bag[_]||0)+w,n.store(),g||(a=2.2,n.snd("get",o++)),S){let R=n.toScreen(S),T=n.ui.bagAt(_)||[40,40];R.z<1&&n.ui.fly(v.img,R.x,R.y,T)}setTimeout(()=>x(_),S?520:0)},n.drop=(_,w,S,g,v=90)=>{let R=zi.find(O=>O.id===_);if(!R.spare)return null;R.spare--;let T={k:R,x:w,z:S,y:g??Math.max(Xt(w,S),R.s?ye:-9)+.03,yaw:ht(ee),sc:1.45,out:0,loose:v};return R.list.push(T),f.push(T),p(T,1),T},n.memory("aarre",{t:"Ensimm\xE4inen aarre",icon:"star"}),n.memory("tahti",{t:"T\xE4hti putosi taivaalta",icon:"star",h:"Talvitaivaalla vilahtaa joskus jotakin."}),x();let m=14,y=null,b=0;function M(){let _=n.camYaw+Math.PI+ht(-.7,.7),w=ht(7,12),S=n.lead.pos,[g,v]=n.free(S.x+Math.sin(_)*w,S.z+Math.cos(_)*w,.8);if(Mi(g,v)>.93||!Qh(g,v,.6))return;let R=Math.max(Xt(g,v),ye),T=Math.random()<.5?-1:1,O=Math.cos(n.camYaw),X=Math.sin(n.camYaw);y={t:0,a:it(g-O*11*T-X*9,R+17,v+X*11*T-O*9),b:it(g,R+.25,v)},n.snd("spark")}return{id:"collect",season(){n.after(.9,()=>x())},update(_){var g;(a-=_)<0&&(o=0),((h-=_)<0||d)&&u();let w=n.lead.pos,S=n.mate.pos;for(let v=f.length-1;v>=0;v--){let R=f[v];if(R.out>0){R.out-=_,R.out<=0&&(Math.hypot(R.x-w.x,R.z-w.z)<14?R.out=6:p(R,1));continue}if(R.loose&&(R.loose-=_)<=0){p(R,0),R.k.spare++,f.splice(v,1),R.k.list.splice(R.k.list.indexOf(R),1);continue}let T=R.x-w.x,O=R.z-w.z,X=T*T+O*O,F=(R.x-S.x)**2+(R.z-S.z)**2;if(X>1.5&&F>.8||n.lead.medium===1&&Sn(R.x,R.z)>1||n.nAt(R.x,R.z)>.5!=(R.k.s===1)||n.wait)continue;let Z=it(R.x,R.y+.3,R.z);e.sparkle(Z,9,R.k.s?[12575999,16777215,14207231]:[16773296,16756944,16777215]),n.give(R.k.id,1,Z),p(R,0),R.loose?R.loose=.001:R.out=ht(80,140),n.find("aarre",()=>n.both(),2),R.k.id==="star"&&n.find("tahti",()=>n.both(),2)}if((b-=_)<0){b=.28;let v=f.filter(R=>R.out<=0&&R.k.s===1==n.season>.5&&Math.abs(R.x-w.x)<15&&Math.abs(R.z-w.z)<15);if(v.length){let R=Ie(v);e.put({t:e.T.star,p:it(R.x+ht(-.15,.15),R.y+ht(.2,.6),R.z+ht(-.15,.15)),v:it(0,.15,0),s:.16,c:Dt(R.k.s?14085375:16774080),life:.8,vr:1})}}if(n.season>.5&&w.x<100&&!n.act&&(m-=_)<0&&(m=ht(26,46),M()),y){let v=y;v.t+=_/1.15;let R=Math.min(1,v.t),T=v.a.clone().lerp(v.b,R*R*.4+R*.6);for(let O=0;O<3;O++)e.put({t:e.T.star,p:T.clone().add(it(ht(-.2,.2),ht(-.2,.2),ht(-.2,.2))),v:it(ht(-.3,.3),.3,ht(-.3,.3)),s:ht(.12,.3),s2:.02,c:Dt(Ie([16774064,16769146,16777215])),life:.9});R>=1&&(y=null,e.burst(e.T.star,v.b,26,{c:[16774064,16777215,12574975],s:.18,sp:3,up:3.4,g:-4,life:1.1}),e.ringAt(v.b,16773296,1.8),n.snd("gift"),n.drop("star",v.b.x,v.b.z,v.b.y-.2),(g=n.trail)==null||g.call(n,v.b),t.trail.stamp(v.b.x,v.b.z,.7,.9))}}}};var cp=n=>{let{F:t,W:e}=n,i=null,s=0,r=0;n.memory("uinti",{t:"Pulahdus veteen",icon:"dive",h:"Kes\xE4ll\xE4 vesi on l\xE4mmint\xE4."}),n.memory("sukellus",{t:"Sukellus pohjaan",icon:"dive"}),n.memory("luistelu",{t:"Luistelua j\xE4\xE4ll\xE4",icon:"twirl",h:"Mit\xE4 j\xE4rvelle tapahtuu talvella?"});let o=(a,l=1)=>{for(let c=0;c<l;c++)t.put({t:t.T.ring,p:it(a.x+ht(-.35,.35),ye+.03,a.z+ht(-.35,.35)),s:.03,s2:ht(.07,.15),c:n.C.white,life:ht(.5,.9),add:.4,a:.8})};return n.plays.push({id:"dive",icon:"dive",label:"Sukella",solo:1,when:()=>n.lead.medium===1&&!i,do(){let a=n.lead;i={t:0,d:2.5,f:a,got:0},a.play("hop",.5),a.act.h=.5}}),n.plays.push({id:"twirl",icon:"twirl",label:"Piruetti",solo:1,when:()=>n.lead.medium===2,do(){let a=n.lead,l=n.mate;if(!a.act){a.play("twirl",1.5),a.happy=1.6,n.snd("wee");for(let c=0;c<14;c++){let f=c/14*ee;e.trail.line(a.pos.x+Math.cos(f)*.5,a.pos.z+Math.sin(f)*.5,a.pos.x+Math.cos(f+.45)*.5,a.pos.z+Math.sin(f+.45)*.5,.05,.9)}t.burst(t.T.star,a.pos.clone().setY(a.pos.y+.3),20,{c:[16777215,12575999],s:.1,sp:2.4,up:2,g:-3,life:1}),n.after(.45,()=>{l.medium===2&&(l.play("twirl",1.5),l.happy=1.6)}),n.find("luistelu",n.both,2.2,.8)}}}),{id:"lake",update(a){let l=n.lead;if(l.medium===1?(s+=a)>1.6&&n.find("uinti",n.both,2.4):s=0,l.medium===2&&l.speed>3?(r+=a)>2.5&&n.find("luistelu",n.both,2.2):r=0,!i)return;let c=i.f;if(i.t+=a,i.t<.35)return;i.in||(i.in=1,n.splash(c.pos.x,c.pos.z,.9),n.snd("dive"),n.mate.lookAt=c.pos,n.mate.act||n.mate.play("listen",1.6),n.emote(n.mate,"huh",1.5));let f=Wt((i.t-.35)/i.d),d=It(0,.18,f)*It(1,.84,f);if(c.pos.y=ye-.56-d*1.35,c.pitch=f<.5?.9*It(.35,0,f):-.8*It(.6,.9,f),n.noBubble=!1,Math.random()<a*16&&o(c.pos),Math.random()<a*3&&n.snd("pop"),c.dv=1,c.medium!==1&&!i.end&&(i.t=Math.max(i.t,i.d*.84+.35)),f>=.9&&!i.got){i.got=1,n.splash(c.pos.x,c.pos.z,1.1),c.happy=1.4;let h=Sn(c.pos.x,c.pos.z)>.8,p=h?Ie([1,2,2,3]):1;for(let u=0;u<p;u++)n.after(.12+u*.22,()=>n.give("shell",1,c.pos.clone().setY(ye+.9)));n.find("sukellus",()=>c.pos.clone().setY(ye+.5),1.5,.35)}f>=1&&(i=null,n.mate.lookAt=null,n.mate.act||n.mate.play("nod",.8),t.hearts(n.mate.pos.clone().setY(n.mate.pos.y+1.7),2))}}};var hp=n=>{let{F:t,W:e}=n;n.memory("kierinta",{t:"Kierimist\xE4 kukkarinteess\xE4",icon:"roll",h:"M\xE4en p\xE4\xE4ll\xE4 voi keksi\xE4 jotain hauskaa."}),n.memory("pulkka",{t:"Pulkkam\xE4ess\xE4",icon:"sled",h:"Talvella m\xE4ell\xE4 on kovempi vauhti."}),n.memory("hyppyri",{t:"Iso ilmalento",icon:"up"});let i=new ze,s=13208138;for(let h of[-.24,0,.24])i.put(Tt.soft(.115,.035,.98,.6),dt(h,.2,0),Dt(s).multiplyScalar(h?1:1.12),{m:5});for(let h of[-.6,0,.55])i.put(Tt.soft(.4,.03,.06,.6),dt(0,.16,h),10117682,{m:5});for(let h of[-1,1])i.put(Tt.tube([[h*.3,.05,-.95],[h*.3,.04,.5],[h*.3,.1,.95],[h*.27,.36,1.18],[h*.24,.5,1.02]],.035,26,7),dt(0,0,0),14697786,{m:5});i.put(Tt.tube([[-.24,.5,1.02],[0,.52,1.04],[.24,.5,1.02]],.032,8,7),dt(0,0,0),14697786,{m:5});let r=new he(i.build(),wn({two:1}));r.visible=!1,r.rotation.order="YXZ",r.scale.set(1.45,1.2,1.32),n.scene.add(r),n.sled=r;let o=0;function a(h){let p=n.lead,u={pos:p.pos.clone(),vel:it(Math.sin(h)*2.4,0,Math.cos(h)*2.4),rad:.55,speed:2.4},x=0,m=0,y=h,b=0,M=0,_=u.pos.y,w=0,S=0,g=null,v=n.mate;v.free=!0,n.foxes.forEach(T=>{T.play("hop",.4)}),n.snd("wee");let R=[];n.start({id:"slide",bubble:0,swap(T){n.F.burst(t.T.puff,u.pos.clone().setY(u.pos.y+.4),12,{c:[T?16777215:16762846],s:.3,sp:2,up:1.5,life:.7,add:.2,a:.6}),n.foxes.forEach(O=>{O.tumble=0})},stop(){r.visible=!1,n.camYaw=ni(y+Math.PI);let T=n.lead,O=n.mate;T.vel.set(u.vel.x*.4,0,u.vel.z*.4),O.vel.set(0,0,0),T.lean=O.lean=0},update(T){M+=T;let O=n.lead,X=n.mate,F=n.nAt(u.pos.x,u.pos.z)>.5,Z=u.speed,j=.45,lt=(Xt(u.pos.x+j,u.pos.z)-Xt(u.pos.x-j,u.pos.z))/(2*j),I=(Xt(u.pos.x,u.pos.z+j)-Xt(u.pos.x,u.pos.z-j))/(2*j),D=n.joy,V=u.vel.x,K=u.vel.z,st=F?7.2:6;m<=0&&(V-=Wt(lt,-.8,.8)*st*T,K-=Wt(I,-.8,.8)*st*T);let ut=Math.hypot(V,K)||.01,Ut=Math.atan2(V,K),ot=-(D.on?D.x:0)*(F?1.9:1.5)*T*(m>0?.3:1);Ut+=ot;let Nt=(F?.55:.95)+ut*ut*(F?.02:.03)+(Sn(u.pos.x,u.pos.z)>.1&&!F?6:0);ut=Wt(ut-(m>0?0:Nt*T),.02,13),D.on&&D.y<-.4&&ut<2.4&&(ut+=2.4*T),n.push(u,Math.sin(Ut)*ut,Math.cos(Ut)*ut,T,40),u.speed<ut*.55&&ut>4&&(n.snd("puff"),t.burst(t.T.puff,u.pos.clone().setY(u.pos.y+.8),14,{c:[16777215],s:.34,sp:2.4,up:2,g:-2,life:.9,add:.2,a:.7}),n.shakeT=.4,navigator.vibrate&&navigator.vibrate(30)),y=Ze(y,Ut,9,T);let Ot=Math.max(Xt(u.pos.x,u.pos.z),F?ye:ye-.3);x-=15*T;let kt=u.pos.y+x*T;kt<=Ot?(x<-4.2&&m>.22&&(n.snd("puff"),n.shakeT=.3,t.burst(t.T.puff,u.pos.clone().setY(Ot+.1),14,{c:[F?16777215:15269840],s:.3,sp:3,up:1.6,life:.7,add:.2,a:.6}),m>.45&&(n.find("hyppyri",n.both,2),n.foxes.forEach(N=>N.happy=1.4))),kt=Ot,x=Wt((Ot-_)/Math.max(T,.001),-9,6),m=0):m+=T,_=Ot,u.pos.y=kt,S=Math.max(S,Z);let bt=Math.sin(y),B=Math.cos(y),at=.8,J=m>.1?Wt(-x*.05,-.4,.5):-Math.atan2(Xt(u.pos.x+bt*at,u.pos.z+B*at)-Xt(u.pos.x-bt*at,u.pos.z-B*at),2*at),yt=Wt(-ot/Math.max(T,.001)*.16,-.3,.3);if(r.pt=oe(r.pt??J,J,12,T),r.ln=oe(r.ln||0,yt,7,T),R.unshift([u.pos.x,u.pos.y,u.pos.z,y,Z*T]),R.length>90&&R.pop(),F)if(r.visible=!0,r.position.copy(u.pos),r.rotation.set(r.pt,y,r.ln),n.foxes.forEach(N=>{let C=N===O?.32:-.5,q=Math.cos(r.pt);N.tumble=0,N.pos.set(u.pos.x+bt*C*q,u.pos.y+.24-Math.sin(r.pt)*C,u.pos.z+B*C*q),N.yaw=y,N.pitch=r.pt,N.lean=r.ln*1.4,N.set("ride"),N.speed=0,N.vel.copy(u.vel),N.happy=Math.max(N.happy,Z>4?.3:0)}),m<=.05){if(g)for(let N of[-.29,.29])e.trail.line(g.x+B*N,g.z-bt*N,u.pos.x+B*N,u.pos.z-bt*N,.1,.85);if(g={x:u.pos.x,z:u.pos.z},n.A.loop("slide",It(1,9,Z)),Math.random()<T*Z*5){let N=ht()<.5?-1:1;t.put({t:t.T.puff,p:it(u.pos.x-bt*.8+B*N*.35,u.pos.y+.1,u.pos.z-B*.8-bt*N*.35),v:it(u.vel.x*.25+B*N*ht(1.6),ht(.6,1.6+Z*.12),u.vel.z*.25-bt*N*ht(1.6)),g:-3,s:ht(.12,.28),s2:.4,c:Dt(15923199),life:ht(.5,.9),a:.75,add:.2})}}else g=null;else{r.visible=!1,g=null;let N=0,C=R[R.length-1];for(let q of R)if(N+=q[4],N>1.45){C=q;break}O.pos.copy(u.pos),O.yaw=y,X.pos.set(C[0]+B*.25,C[1],C[2]-bt*.25),X.yaw=C[3],n.foxes.forEach((q,k)=>{q.tumble+=Z*T/.62,q.set("stand"),q.pitch=0,q.lean=0,q.speed=0,q.vel.copy(u.vel),q.happy=Math.max(q.happy,.3)}),m<=.05&&(n.A.loop("roll",It(1,8,Z)),Math.random()<T*Z*4&&t.put({t:Ie([t.T.petal,t.T.petal,t.T.leaf]),p:u.pos.clone().add(it(ht(-.5,.5),.2,ht(-.5,.5))),v:it(ht(-1.4,1.4),ht(1,3),ht(-1.4,1.4)),g:-2.4,s:ht(.05,.09),c:Dt(Ie([16746168,16767050,16777215,11111423,10475594])),life:1.5,add:0,vr:4,rot:ht(6),wob:1}))}if(b=Z<1.1&&M>1.2?b+T:0,b>.35||M>45){o++;let N=F;n.stop(),n.foxes.forEach((C,q)=>{C.happy=1.6,n.after(.15+q*.2,()=>C.play(N?"hop":"shake",.8))}),t.hearts(O.pos.clone().setY(O.pos.y+1.8),4)}(w+=T)>1.6&&(w=-99,n.find(F?"pulkka":"kierinta",n.both,2.4,.2))},cam(T){let O=n.portrait(),X=u.pos.y;n.orbit(T,u.pos.x,X,u.pos.z,y+Math.PI,Ft(6.4,7.6,O),Ft(3.2,4.1,O),Ft(1,1.3,O),2.4),T.f=Ft(44,58,O)+Wt(u.speed-4,0,8)*1.1,T.k=6,n.camYaw=ni(y+Math.PI)}})}n.slide=a;let l=h=>()=>{let p=n.lead;n.joy.on=!1,p.yaw=h,a(h)},c=()=>n.season>.5?"sled":"roll",f=(h,p)=>it(h,Xt(h,p)+1,p);Object.defineProperty(n,"hillIcon",{get:c});let d=(h,p,u,x,m)=>{let y={id:h,label:"Alas m\xE4ke\xE4",r:x,p:()=>f(p,u),do:l(m)};Object.defineProperty(y,"icon",{enumerable:!0,get:c}),n.spots.push(y)};return d("hill",-37.6,3,6.5,Math.PI/2),d("peak",-23.5,-30.2,6,.85),n.spots.push({id:"again",icon:"up",label:"Takaisin m\xE4en p\xE4\xE4lle",r:7,when:()=>o>0||n.save.pl.maki,p:()=>f(-12.5,4.5),do:()=>n.travel(()=>{n.place(n.lead,-39.5,3,Math.PI/2),n.place(n.mate,-40.3,4.6,Math.PI/2),n.camYaw=-Math.PI/2})}),{id:"hill"}};var up=n=>{let{F:t,W:e,save:i}=n,s=(I,D)=>{let V=new he(I.build(),D||wn());return n.scene.add(V),V};n.memory("lumisota",{t:"Lumipallo koppiin",icon:"ball"}),n.memory("enkeli",{t:"Lumienkelit",icon:"angel",h:"Pehme\xE4\xE4n lumeen on mukava heitt\xE4yty\xE4."}),n.memory("lumiukko",{t:"Oma lumiukko",icon:"man",h:"Lumesta voi py\xF6ritt\xE4\xE4 isoja palloja."}),n.memory("sulanut",{t:"Lumiukko suli",icon:"carrot"});let r=(()=>{let I=new Ns(1,4),D=I.attributes.position;for(let V=0;V<D.count;V++){let K=D.getX(V),st=D.getY(V),ut=D.getZ(V),Ut=1+Math.sin(K*5+st*3)*.014+Math.sin(ut*6-st*4)*.014;D.setXYZ(V,K*Ut,st*Ut,ut*Ut)}return I.computeVertexNormals(),e.smoothN(I)})(),o=15331839,a=()=>new ze().put(r,dt(0,0,0),o,{m:5}),l=a().build(),c=wn(),f=()=>n.season>.5&&n.lead.pos.x<100&&n.lead.medium===0,d=(I,D=1,V=14)=>{t.burst(t.T.puff,I,V,{c:[16777215,14872063],s:.22*D,sp:2.2*D,up:2*D,g:-3,life:.8,add:.2,a:.85}),n.snd("puff")};n.puff=d;let h=[],p=(I,D,V,K=2.2)=>{let st=new he(l,c);st.scale.setScalar(.17),n.scene.add(st),I.play("throw",.55),n.snd("throw");let ut=I.at("mouth");h.push({m:st,a:ut,b:D,h:K,t:-.24,d:Wt(ut.distanceTo(D)/9,.5,1.1),c:V})};n.throwBall=p;function u(){let I=n.lead,D=n.mate,V=n.camYaw,K=0,st=0,ut=null,Ut=0,ot=0;D.free=!0;let Nt=n.free(I.pos.x-Math.sin(V)*5.2,I.pos.z-Math.cos(V)*5.2);ut={x:Nt[0],z:Nt[1]},n.ui.hint("Napauta, minne lumipallo lent\xE4\xE4",5200),n.snd("giggle",700),I.yaw=V+Math.PI;let Ot={x:ut.x,z:ut.z},kt=null;n.start({id:"ball",bubble:1,tap(bt,B){if(Ut>0)return;let at=n.ground(bt,B)||it(ut.x,0,ut.z),J=at.x-I.pos.x,yt=at.z-I.pos.z,N=Math.hypot(J,yt)||1,C=Wt(N,3.5,9.5),q=n.free(I.pos.x+J/N*C,I.pos.z+yt/N*C);Ut=1.35,st=0,K++,I.yaw=Math.atan2(J,yt);let k=K%4===3,ct=it(q[0],Xt(q[0],q[1])+(k?1:1.7),q[1]);p(I,ct,D),Ot={x:q[0],z:q[1],fast:1},kt={t:.24+h[h.length-1].d,miss:k,to:ct}},stop(){D.free=!1,n.ui.hint(null)},update(bt){if(Ut-=bt,st+=bt,n.joy.on||st>16||n.season<.5)return n.stop();let B=Ot.x-D.pos.x,at=Ot.z-D.pos.z,J=Math.hypot(B,at),yt=kt?Wt(J/Math.max(.12,kt.t-.18),0,11):Wt(J*2,0,5);if(n.push(D,J>.08?B/J*yt:0,J>.08?at/J*yt:0,bt,14),D.speed>.5?D.yaw=Ze(D.yaw,Math.atan2(D.vel.x,D.vel.z),12,bt):D.yaw=Ze(D.yaw,Math.atan2(I.pos.x-D.pos.x,I.pos.z-D.pos.z),7,bt),n.push(I,0,0,bt),n.settle(n,I,bt),n.settle(n,D,bt),I.set("stand"),D.set("stand"),kt&&(kt.t-=bt,kt.t<.26&&!kt.up&&!kt.miss&&(kt.up=1,D.play("hop",.6),D.act.h=.9,n.snd("hop")),kt.t<=0)){let N=D.at("mouth");kt.miss?(d(N,1.1,18),D.play("shake",1),n.snd("shake"),I.happy=1.6,n.snd("giggle",560),n.emote(I,"heart",1.4)):(d(N,.6,8),n.snd("catch"),D.happy=1.5,D.wag=2,t.hearts(N,2),K>1&&n.find("lumisota",()=>N,1.8,.05)),kt=null}},cam(bt){let B=n.portrait(),at=Ft(I.pos.x,D.pos.x,.45),J=Ft(I.pos.z,D.pos.z,.45);n.orbit(bt,at,Xt(at,J),J,V,Ft(9.5,11.5,B),Ft(3.4,4.6,B),1.1),bt.f=Ft(42,56,B),bt.k=2.6}})}n.plays.push({id:"ball",icon:"ball",label:"Lumipallo",when:f,do:u}),n.plays.push({id:"angel",icon:"angel",label:"Lumienkeli",when:f,do(){let I=n.lead,D=n.mate,V=n.camYaw,K=Math.cos(V),st=Math.sin(V),ut=n.free(I.pos.x+K*1.15,I.pos.z-st*1.15,1.1),Ut=[[I.pos.x-K*1.05+(ut[0]-I.pos.x-K*1.15)*.5,I.pos.z+st*1.05],[I.pos.x+K*1.05,I.pos.z-st*1.05]],ot=0,Nt=0,Ot=n.side>0?[I,D]:[D,I];D.free=!0;let kt=Ot.map(bt=>bt.pos.clone());n.start({id:"angel",bubble:0,stop(){n.foxes.forEach(bt=>{bt.tumble=0,bt.lift=0}),D.free=!1},update(bt){if(ot+=bt,Ot.forEach((B,at)=>{let[J,yt]=Ut[at],N=It(0,.55,ot);if(ot<3.9){B.pos.x=Ft(kt[at].x,J,N),B.pos.z=Ft(kt[at].z,yt,N),B.yaw=Ze(B.yaw,V,9,bt),B.speed=0,B.vel.set(0,0,0),B.set("stand");let C=Xt(B.pos.x,B.pos.z),q=It(.55,.95,ot);B.tumble=-Math.PI/2*q,B.pos.y=C-.34*q+Math.sin(Wt((ot-.2)/.7)*Math.PI)*.55}else{let C=Wt((ot-3.9)/.6),q=yt+K*1.9,k=J+st*1.9;B.tumble=-Math.PI/2*(1-It(0,.6,C)),B.pos.x=Ft(J,k,C),B.pos.z=Ft(yt,q,C),B.pos.y=Xt(B.pos.x,B.pos.z)+Math.sin(C*Math.PI)*.9-.34*(1-C)}}),Nt===0&&ot>.92&&(Nt=1,Ot.forEach((B,at)=>{d(it(Ut[at][0],Xt(...Ut[at])+.2,Ut[at][1]),1,12),B.play("fan",2.7),B.happy=3}),n.snd("giggle",640)),ot>1.1&&ot<3.7){if(Math.random()<bt*14){let B=Math.random()*2|0,at=ht(ee);t.put({t:t.T.puff,p:it(Ut[B][0]+Math.cos(at)*.7,Xt(...Ut[B])+.1,Ut[B][1]+Math.sin(at)*.7),v:it(Math.cos(at),.6,Math.sin(at)),s:.14,life:.5,c:n.C.white,a:.7,add:.2})}Math.random()<bt*5&&n.snd("crunch",.7)}Nt===1&&ot>2&&(Nt=2,Ut.forEach(B=>e.trail.stamp(B[0]-st*.1,B[1]-K*.1,1.12,1,2,V+Math.PI))),Nt===2&&ot>4.6&&(Nt=3,Ot.forEach(B=>{B.yaw=V+Math.PI,B.play("shake",.9)}),n.snd("shake"),n.find("enkeli",()=>it((Ut[0][0]+Ut[1][0])/2,Xt(...Ut[0])+.3,(Ut[0][1]+Ut[1][1])/2),2.3,.5)),(ot>6.6||ot>4.8&&n.joy.on)&&n.stop()},cam(bt){let B=(Ut[0][0]+Ut[1][0])/2,at=(Ut[0][1]+Ut[1][1])/2,J=n.portrait();n.orbit(bt,B,Xt(B,at),at+0,V,Ft(3.8,4.6,J),Ft(4.6,6.6,J),.2,.3),bt.f=Ft(44,52,J),bt.k=3}})}});let x=(()=>{let I=new ze,D=1841696;I.put(Tt.ball(10,8),dt(.12,.08,.29,.038),D,{m:5}),I.put(Tt.ball(10,8),dt(-.12,.08,.29,.038),D,{m:5});for(let V=-2;V<3;V++)I.put(Tt.ball(8,6),dt(V*.055,-.12+V*V*.012,.305-V*V*.008,.022),D,{m:5});return I.build()})(),m=new ze().put(Tt.cone(12).translate(0,.5,0),dt(0,0,0,.055,.34,.055),16745504,{m:5,g:.15}).put(Tt.cyl(.2,.7,6),dt(0,-.05,0,.03,.12,.03),5216820,{m:5}).build(),y=(()=>{let I=new ze;return I.put(Tt.cyl(1,1,22),dt(0,.3,0,.36,.035,.36),3814472,{m:5}),I.put(Tt.cyl(.92,1,22),dt(0,.46,0,.24,.32,.24),4537686,{m:5}),I.put(Tt.cyl(1,1,22),dt(0,.35,0,.247,.07,.247),14697786,{m:5}),I.build()})(),b=(()=>{let I=new ze;return I.put(Tt.ring(.17,30,10).rotateX(Math.PI/2),dt(0,0,0,.33,.42,.33),14697786,{m:5},(D,V,K)=>Math.sin(Math.atan2(D.z,D.x)*9)>0?Dt(16773596):K),I.put(Tt.soft(.07,.2,.035,.6),dt(.17,-.2,.32,1,1,1,.3,0,.15),14697786,{m:5},(D,V,K)=>Math.sin(D.y*40)>0?Dt(16773596):K),I.build()})(),M=new ze().put(Tt.tube([[0,0,0],[.28,.14,0],[.62,.3,.04]],.024,10,6),dt(0,0,0),6965808,{m:5}).put(Tt.tube([[.4,.2,0],[.5,.36,0]],.016,4,5),dt(0,0,0),6965808,{m:5}).put(Tt.tube([[.46,.23,0],[.62,.18,.08]],.016,4,5),dt(0,0,0),6965808,{m:5}).build(),_=Ve({blend:Qn,u:{uNo:Xn},v:"varying vec3 vP; varying vec2 vQ; void main(){ vQ=position.xz; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",f:"uniform sampler2D uNo; varying vec3 vP; varying vec2 vQ; void main(){ vec4 t=timeAt(vP); float r=length(vQ)+(texture(uNo,vP.xz*.25).r-.5)*.5; float a=smoothstep(.95,.80,r); if(a<.02) discard; vec3 V=normalize(cameraPosition-vP); vec2 g=vec2(texture(uNo,vP.xz*.3+uTime*.02).g-.5,texture(uNo,vP.xz*.3-uTime*.02).b-.5); vec3 N=normalize(vec3(g.x*.25,1.,g.y*.25)), R=reflect(-V,N); vec3 s=mix(vec3(.90,.95,.86),vec3(.36,.66,.93),smoothstep(0.,.6,R.y)), n=mix(vec3(.55,.75,1.),vec3(.75,.88,1.),g.x+.5); float fr=.35+.6*pow(1.-max(dot(N,V),0.),2.); vec3 c=mix(mix(vec3(.16,.20,.16),s,fr),n,t.x); c+=smoothstep(.80,.93,r)*.25; gl_FragColor=vec4(fin(fogged(c,vP,t.x,1.)).rgb,a*.9); }"}),w=Tt.disc(30);n.puddle=(I,D,V)=>{let K=new he(w,_);return K.scale.set(V,1,V),K.position.set(I,Xt(I,D)+.035,D),K.renderOrder=2,n.scene.add(K),K};let S=[];i.men||=[];function g(I,D){let V=new He,K=(B,at,J,yt=c)=>{let N=new he(B,yt);return N.position.y=at,N.scale.setScalar(J),V.add(N),N},st=Xt(I.x,I.z),ut=[K(l,.5,.62),K(l,1.34,.46),K(l,1.98,.335)],Ut=new He;Ut.position.y=1.98,V.add(Ut);for(let B of[x,y]){let at=new he(B,c);at.position.y=0,Ut.add(at)}let ot=new he(m,c);ot.position.set(0,-.01,.3),ot.rotation.x=Math.PI/2,Ut.add(ot);let Nt=K(b,1.68,1),Ot=[1,-1].map(B=>{let at=K(M,1.42,1);return at.position.x=.36*B,B<0&&(at.rotation.y=Math.PI),at});V.position.set(I.x,st,I.z),V.rotation.y=I.yaw,n.scene.add(V);let kt=n.puddle(I.x,I.z,1),bt={o:I,g:V,b:ut,top:Ut,ca:ot,sc:Nt,ar:Ot,pd:kt,m:I.gone?1:0,pop:D?0:1,carrot:null,block:null};return S.push(bt),bt}for(let I of i.men)g(I);let v=null,R=[.62,.46,.335],T=(I,D)=>bn(I,D)>1.6&&S.every(V=>Math.hypot(V.o.x-I,V.o.z-D)>2.5);n.plays.push({id:"man",icon:"man",label:"Lumiukko",when:()=>f()&&!v,do(){v={n:0,r:.16,m:new he(l,c),done:[],q:new cn},n.scene.add(v.m),n.ui.hint("Juokse, niin lumipallo kasvaa",6e3),n.snd("pop");let I=n.lead;v.m.position.set(I.pos.x+Math.sin(I.yaw)*.9,I.pos.y+.16,I.pos.z+Math.cos(I.yaw)*.9)}});let O=()=>{v&&(n.scene.remove(v.m),v.done.forEach(I=>n.scene.remove(I.m)),d(v.m.position.clone(),.8),v=null)},X=it(),F=new cn;function Z(I){let D=n.lead;if(n.season<.5||D.pos.x>100||n.act&&!n.act.quiet)return O();let V=R[v.n];if(v.fly){let J=v.fly;J.t=Math.min(1,J.t+I/.7);let yt=J.t;v.m.position.lerpVectors(J.a,J.b,yt),v.m.position.y+=Math.sin(yt*Math.PI)*1.3,yt>=1&&(d(J.b.clone().setY(J.b.y-.2),.7,10),n.snd("put"),v.done.push({m:v.m}),v.fly=null,j());return}let K=D.speed,st=K*I;v.r=Math.min(V,v.r+st*(v.n?.04:.046));let ut=v.r+.62,Ut=D.pos.x+Math.sin(D.yaw)*ut,ot=D.pos.z+Math.cos(D.yaw)*ut,Nt=v.m.position.x,Ot=v.m.position.z;v.m.position.x=oe(Nt,Ut,16,I),v.m.position.z=oe(Ot,ot,16,I);let kt=v.m.position.x-Nt,bt=v.m.position.z-Ot,B=Math.hypot(kt,bt),at=Math.max(Xt(v.m.position.x,v.m.position.z),ye);v.m.position.y=at+v.r*.88,B>5e-4&&(X.set(bt/B,0,-kt/B),F.setFromAxisAngle(X,B/v.r),v.m.quaternion.premultiply(F),B<1&&e.trail.line(Nt,Ot,v.m.position.x,v.m.position.z,v.r*.72,.9)),v.m.scale.setScalar(v.r),K>.8&&(n.A.loop("roll",.45),Math.random()<I*6&&n.snd("crunch",.8),D.lean=0),v.r>=V-.001&&T(v.m.position.x,v.m.position.z)&&(n.snd("catch"),v.n===0?(v.x=v.m.position.x,v.z=v.m.position.z,v.y=Xt(v.x,v.z),v.m.position.y=v.y+.5,v.done.push({m:v.m}),d(v.m.position.clone().setY(v.y+.1),.8),j()):v.fly={t:0,a:v.m.position.clone(),b:it(v.x,v.y+(v.n===1?1.34:1.98),v.z)})}function j(){let I=n.lead;if(v.n++,v.n<3){v.r=.15,v.m=new he(l,c),v.m.scale.setScalar(.15),v.m.position.set(I.pos.x+Math.sin(I.yaw)*.8,I.pos.y+.15,I.pos.z+Math.cos(I.yaw)*.8),n.scene.add(v.m);return}let D={x:+v.x.toFixed(2),z:+v.z.toFixed(2),yaw:Math.atan2(I.pos.x-v.x,I.pos.z-v.z)};v.done.forEach(K=>n.scene.remove(K.m)),v=null,S.length>2&&lt(S[0]),i.men.push(D),n.store();let V=g(D,!0);d(it(D.x,V.g.position.y+2,D.z),1,16),n.snd("gift"),n.foxes.forEach((K,st)=>{K.happy=2,n.after(st*.15,()=>K.play("spin",.9))}),n.find("lumiukko",()=>it(D.x,V.g.position.y+1.2,D.z),1.9,1)}let lt=I=>{n.scene.remove(I.g,I.pd),S.splice(S.indexOf(I),1),i.men=i.men.filter(D=>D!==I.o),n.store()};return n.snowmen=S,n.eatCarrot=I=>lt(I),n.taps.push({r:.9,p:()=>{let I=S.find(D=>D.m<.1&&Math.hypot(D.o.x-n.lead.pos.x,D.o.z-n.lead.pos.z)<9);return I?it(I.o.x,I.g.position.y+1.3,I.o.z):null},do(){let I=S.find(D=>D.m<.1&&Math.hypot(D.o.x-n.lead.pos.x,D.o.z-n.lead.pos.z)<9);I.wob=1,n.snd("giggle",420),t.hearts(it(I.o.x,I.g.position.y+2.3,I.o.z),3),n.foxes.forEach(D=>D.happy=1.2)}}),{id:"snow",update(I){for(let D=h.length-1;D>=0;D--){let V=h[D];if(V.t+=I,V.t<0){V.m.visible=!1;continue}V.m.visible=!0;let K=Math.min(1,V.t/V.d);V.m.position.lerpVectors(V.a,V.b,K),V.m.position.y+=Math.sin(K*Math.PI)*V.h*.5,V.m.rotation.x+=I*9,Math.random()<I*20&&t.put({t:t.T.puff,p:V.m.position.clone(),s:.07,life:.35,c:n.C.white,a:.6,add:.2}),K>=1&&(n.scene.remove(V.m),h.splice(D,1),V.hit&&V.hit(V.b))}v&&Z(I);for(let D of S){let V=n.nAt(D.o.x,D.o.z),K=Math.hypot(D.o.x-n.lead.pos.x,D.o.z-n.lead.pos.z);if(D.pop=Math.min(1,D.pop+I*2.2),V<.5)D.m<1&&(D.m=Math.min(1,D.m+I/3.4),K<12&&Math.random()<I*9&&t.put({t:t.T.drop,p:it(D.o.x+ht(-.5,.5),D.g.position.y+ht(.4,1.6)*(1-D.m),D.o.z+ht(-.5,.5)),g:-6,s:.05,c:n.C.drop,life:.5,add:.3}),D.m===1&&(D.o.gone=1,n.store(),K<12&&n.find("sulanut",()=>it(D.o.x,D.g.position.y+.3,D.o.z),1.6)));else if(D.m>0&&!D.o.gone)D.m=Math.max(0,D.m-I);else if(D.o.gone&&V>.5&&(D.fz=(D.fz||0)+I)>3&&K>16){lt(D);break}let st=D.m,ut=1-st,Ut=D.wob?D.wob=Math.max(0,D.wob-I):0,ot=Math.sin(Ut*16)*.09*Ut,Nt=[.5,1.34,1.98],Ot=R;D.b.forEach((at,J)=>{let yt=Ot[J]*(.12+.88*Math.pow(ut,.6));at.visible=st<.97,at.scale.set(yt*(1+st*.7),yt*Math.max(.05,ut),yt*(1+st*.7)),at.position.y=Nt[J]*ut*(1-st*.3)+.02,at.position.x=ot*J});let kt=1.98*ut*(1-st*.3);D.top.position.set(ot*2,kt+(st>.9?.02:0),st*.25);let bt=D.pop<1?1+Math.sin(D.pop*Math.PI)*.35:1;D.top.scale.setScalar(bt),D.top.children[0].visible=st<.55,D.top.children[1].position.set(st*.55,st>.6?-.24:0,0),D.top.children[1].rotation.z=-st*.5,D.sc.position.y=1.68*ut+.03,D.sc.scale.set(1+st*.3,1-st*.7,1+st*.3),D.ca.rotation.x=Math.PI/2-(st>.8,0),D.ca.position.y=st>.7?.06:-.01,D.ar.forEach((at,J)=>{at.position.y=1.42*ut+.04,at.rotation.z=(J?1:-1)*-st*.3});let B=It(.1,1,st)*1.15;D.pd.visible=B>.02,D.pd.scale.set(Math.max(.01,B),1,Math.max(.01,B)),D.g.visible=D.g.visible=K<60}}}};var Qt={m:5},pn=n=>({m:5,g:n}),qs=Nn(9),hc=12157516,Zo=9396022,fp,dp,yy=()=>{fp||=wn({two:1}),dp||=Hs()},_y=(n,t,e,i,s,r=1)=>{for(let o=0;o<6;o++)n.put(Tt.petal(.055*r,.13*r,.15),dt(t,e,i,1,1,1,o/6*ee,-.35),s,Qt);n.put(Tt.ball(8,6),dt(t,e+.02*r,i,.035*r),16765503,Qt)},pp=[{id:"matto",t:"Raitamatto",at:"floor",r:1.15,flat:1,cost:{flower:2},k(n){let t=new On(1.15,48,0,ee).rotateX(-Math.PI/2),e=new _r(.02,1.12,48,14).rotateX(-Math.PI/2),i=[15886396,16763228,16773590,5812392,16773590,14701898,16763228].map(s=>Dt(s));n.put(e,dt(0,.03,0),16777215,Qt,s=>i[Math.min(6,Math.floor(Math.hypot(s.x,s.z)/1.13*7))].clone().multiplyScalar(.88+.12*Math.sin(Math.atan2(s.z,s.x)*60))),n.put(Tt.ring(.02,48,6).rotateX(Math.PI/2),dt(0,.02,0,1.12,1,1.12),14701898,Qt)}},{id:"lehtimatto",t:"Lehtimatto",at:"floor",r:1,flat:1,cost:{cone:2,flower:1},k(n){let t=new Pn(1,1,10,18),e=t.attributes.position;for(let i=0;i<e.count;i++){let s=e.getX(i)*2,r=e.getY(i)+.5,o=.72*Math.pow(Math.sin(Math.PI*Math.pow(r,.75)),.8);e.setXYZ(i,s*o,.028+.02*Math.abs(Math.sin(r*30+Math.abs(s)*6))*(1-Math.abs(s)),1.15-r*2.3)}t.computeVertexNormals(),n.put(t,dt(0,0,0),7320906,Qt,(i,s,r)=>Math.abs(i.x)<.035?Dt(14282672):r.clone().multiplyScalar(.82+.25*Math.abs(Math.sin(i.z*13+Math.abs(i.x)*8))))}},{id:"tyynyO",t:"Oranssi tyyny",at:"floor",r:.5,cost:{flower:2,cone:1},k(n){n.put(Tt.soft(.5,.2,.5,.45),dt(0,.2,0),16747322,Qt,(t,e,i)=>(Math.floor((t.x+5)*5)+Math.floor((t.z+5)*5))%2?i:i.clone().multiplyScalar(.86)),n.put(Tt.ball(10,6),dt(0,.4,0,.05,.03,.05),16773590,Qt);for(let[t,e]of[[1,1],[1,-1],[-1,1],[-1,-1]])n.put(Tt.ball(8,6),dt(t*.42,.2,e*.42,.07),16773590,Qt)}},{id:"tyynyS",t:"Sininen tyyny",at:"floor",r:.5,cost:{crystal:2,shell:1},k(n){n.put(Tt.soft(.52,.19,.46,.3),dt(0,.19,0),5217256,Qt);for(let t=0;t<9;t++){let e=t*2.4,i=.1+t%3*.13;n.put(Tt.star(5,.45,.1).rotateX(-Math.PI/2),dt(Math.cos(e)*i,.375-i*i*.16,Math.sin(e)*i,.045,.03,.045,e),16774340,Qt)}}},{id:"lyhty",t:"Lyhty",at:"floor",r:.3,cost:{shell:2,star:1},k(n){n.put(Tt.cyl(.9,1,6),dt(0,.05,0,.24,.1,.24),5917272,Qt),n.put(Tt.cyl(1,1,6),dt(0,.33,0,.17,.46,.17),16764784,pn(1.3));for(let t=0;t<6;t++){let e=(t+.5)/6*ee;n.put(Tt.cyl(1,1,5),dt(Math.sin(e)*.2,.33,Math.cos(e)*.2,.018,.48,.018),5917272,Qt)}n.put(Tt.cone(6),dt(0,.67,0,.27,.22,.27),5917272,Qt),n.put(Tt.ring(.14,18,6),dt(0,.84,0,.08),5917272,Qt)}},{id:"valot",t:"Valoketju",at:"wall",h:2.3,cost:{star:2},k(n){let t=[16765788,16744298,8378623,10936426,16751312],e=[];for(let i=0;i<=24;i++){let s=i/24*2-1;e.push([s*1.5,-.16*(1-Math.pow(Math.abs((s*2+4)%2-1),2))-.04,.05])}n.put(Tt.tube(e,.012,48,5),dt(0,0,0),4151864,Qt),e.forEach((i,s)=>{s%2||n.put(Tt.ball(10,8),dt(i[0],i[1]-.075,.07,.055,.07,.055),t[s/2%5],pn(1.4))})}},{id:"poyta",t:"Teep\xF6yt\xE4",at:"floor",r:.75,use:"tea",cost:{cone:3,berry:2},k(n){n.put(Tt.cyl(1,1.08,26),dt(0,.24,0,.52,.48,.52),8215100,Qt,(e,i,s)=>s.clone().multiplyScalar(.8+.3*Math.abs(Math.sin(Math.atan2(e.x,e.z)*11))));let t=new _r(.001,.6,34,12).rotateX(-Math.PI/2);n.put(Tt.cyl(1,1,30),dt(0,.5,0,.61,.07,.61),13211746,Qt),n.put(t,dt(0,.538,0),14726782,Qt,(e,i,s)=>s.clone().multiplyScalar(.84+.2*Math.abs(Math.sin(Math.hypot(e.x,e.z)*34))));for(let[e,i,s]of[[.3,.12,16747322],[-.28,.16,5941488]])n.put(Tt.cyl(1,.72,14,!0),dt(e,.61,i,.095,.13,.095),s,Qt),n.put(Tt.disc(14),dt(e,.655,i,.088),10111522,Qt),n.put(Tt.ring(.2,14,6),dt(e+(e>0?.11:-.11),.61,i,.045),s,Qt);n.put(Tt.ball(16,12),dt(0,.65,-.18,.15,.13,.15),16773596,Qt),n.put(Tt.ball(8,6),dt(0,.8,-.18,.03),14701898,Qt),n.put(Tt.tube([[.12,.62,-.18],[.22,.66,-.18],[.25,.76,-.18]],.028,8,6),dt(0,0,0),16773596,Qt),n.put(Tt.ring(.16,14,6),dt(-.17,.66,-.18,.07),16773596,Qt)}},{id:"tuoli",t:"Nojatuoli",at:"floor",r:.75,use:"sit",seat:.34,cost:{flower:3,cone:2},k(n){n.put(Tt.soft(.66,.18,.58,.5),dt(0,.24,.04),14243434,Qt),n.put(Tt.soft(.56,.12,.48,.45),dt(0,.42,.08),15695750,Qt),n.put(Tt.soft(.64,.52,.17,.45),dt(0,.72,-.46,1,1,1,0,-.14),14243434,Qt),n.put(Tt.soft(.5,.38,.1,.45),dt(0,.74,-.33,1,1,1,0,-.14),15695750,Qt);for(let i of[1,-1]){n.put(Tt.soft(.15,.26,.52,.5),dt(i*.62,.42,.04),14243434,Qt);for(let s of[.44,-.38])n.put(Tt.ball(10,8),dt(i*.48,.05,s,.07),Zo,Qt)}}},{id:"maljakko",t:"Kukkamaljakko",at:"floor",r:.32,cost:{flower:3},k(n){let t=[];for(let e=0;e<=14;e++){let i=e/14;t.push(new Ht(.09+.12*Math.sin(Math.PI*Math.min(1,i*1.25+.1)),i*.48))}n.put(new yr(t,24),dt(0,0,0),4165592,Qt,(e,i,s)=>Math.abs(e.y-.24)<.05?Dt(16773596):s);for(let[e,i,s,r]of[[0,.95,0,16740272],[.17,.82,.06,16767050],[-.16,.85,.04,16777215],[.05,.78,.17,11111423],[-.05,.8,-.15,16747100]])n.put(Tt.tube([[e*.2,.4,s*.2],[e*.6,i*.7,s*.6],[e,i,s]],.013,6,5),dt(0,0,0),6268474,Qt),_y(n,e,i,s,r,1.25)}},{id:"hylly",t:"Kirjahylly",at:"floor",r:.62,cost:{cone:4},k(n){for(let e of[-.55,.55])n.put(Tt.box(),dt(e,.62,0,.07,1.24,.34),hc,Qt);for(let e of[.05,.45,.85,1.24])n.put(Tt.box(),dt(0,e,0,1.17,.06,.36),hc,Qt);n.put(Tt.box(),dt(0,.62,-.16,1.1,1.2,.03),Zo,Qt);let t=[14701898,5217256,16763228,5812392,11111423,16747322,8369482];for(let e=0;e<3;e++){let i=-.48;for(;i<(e===1?.1:.42);){let s=.05+qs()*.05,r=.22+qs()*.1;n.put(Tt.box(),dt(i+s/2,.09+e*.4+r/2,.02,s*.92,r,.22,0,0,qs()<.15?.12:0),t[qs()*7|0],Qt),i+=s}}n.put(Tt.ball(14,10),dt(.32,.6,.02,.12),16758172,Qt)}},{id:"kuusi",t:"Joulukuusi",at:"floor",r:.75,use:"tree",cost:{cone:3,star:1,berry:2},k(n){n.put(Tt.cyl(1,.8,14),dt(0,.16,0,.24,.32,.24),12603452,Qt),n.put(Tt.cyl(1,1,8),dt(0,.42,0,.07,.3,.07),Zo,Qt);let t=[16765788,16738908,7325951,16777215];for(let e=0;e<4;e++){let i=.78-e*.17,s=.44+e*.4,r=new as(1,1,26,3),o=r.attributes.position;for(let a=0;a<o.count;a++){let l=Math.atan2(o.getX(a),o.getZ(a)),c=.5-o.getY(a),f=1+.13*Math.cos(l*13)*c;o.setXYZ(a,o.getX(a)*f,o.getY(a)-.1*Math.cos(l*13)*c,o.getZ(a)*f)}r.computeVertexNormals(),n.put(r,dt(0,s+.3,0,i,.66,i,e),Dt(3115594).multiplyScalar(.9+e*.1),Qt);for(let a=0;a<9-e*2;a++){let l=a/(9-e*2)*ee+e;n.put(Tt.ball(10,8),dt(Math.cos(l)*i*.9,s+.03,Math.sin(l)*i*.9,.055),t[(a+e)%4],pn((a+e)%4===0?1.2:.35))}}n.put(Tt.star(5,.48,.3),dt(0,2.16,0,.15),16768874,pn(1.4))}},{id:"mobile",t:"T\xE4htimobile",at:"air",h:2.75,r:.5,cost:{star:2,crystal:2},k(n){n.put(Tt.ring(.05,30,6).rotateX(Math.PI/2),dt(0,0,0,.42),hc,Qt),n.put(Tt.cyl(1,1,5),dt(0,.28,0,.008,.56,.008),15260868,Qt);for(let t=0;t<5;t++){let e=t/5*ee,i=.28+t%3*.17;n.put(Tt.cyl(1,1,4),dt(Math.cos(e)*.42,-i/2,Math.sin(e)*.42,.006,i,.006),15260868,Qt),n.put(t%2?Tt.star(5,.48,.25):Tt.ball(12,8),dt(Math.cos(e)*.42,-i-.08,Math.sin(e)*.42,t%2?.11:.075,t%2?.11:.075,t%2?.11:.075,e),t%2?16768874:10475775,pn(.9))}n.put(Tt.star(5,.48,.25),dt(0,-.42,0,.14),16773296,pn(1.2))}},{id:"kello",t:"Simpukkakello",at:"air",h:2.6,r:.4,use:"chime",cost:{shell:5},k(n){n.put(Tt.cyl(1,1,5),dt(0,.28,0,.008,.56,.008),15260868,Qt),n.put(Tt.tube([[-.4,0,0],[0,.06,.02],[.4,0,0]],.028,10,7),dt(0,0,0),13217930,Qt);let t=zi[0].build().build();for(let e=0;e<6;e++){let i=-.36+e*.145,s=.26+e%3*.16;n.put(Tt.cyl(1,1,4),dt(i,-s/2,0,.006,s,.006),15260868,Qt),n.put(t.clone(),dt(i,-s-.2,0,.62,.62,.62,e),[16758172,16773340,16765096][e%3],Qt)}}},{id:"taulu",t:"Revontulitaulu",at:"wall",h:1.75,cost:{shell:2,crystal:2},k(n){let t=new Pn(1.05,.74,34,24);n.put(t,dt(0,0,.035),16777215,pn(.18),e=>{let i=e.x,s=e.y/.37,r=-.42+.16*Math.sin(i*5+1)+.07*Math.sin(i*13);if(s<r)return Dt(15397631).multiplyScalar(.75+.25*Oe(i*9,s*5));let o=Math.exp(-Math.pow((s-.28-.22*Math.sin(i*4.2))*2.6,2));return Dt(1387110).lerp(Dt(3993768),o).lerp(Dt(10120447),Wt((s-.4)*o*2))});for(let[e,i,s,r]of[[0,.41,1.24,.09],[0,-.41,1.24,.09],[.57,0,.09,.9],[-.57,0,.09,.9]])n.put(Tt.soft(s/2,r/2,.045,.7),dt(e,i,.03),14262352,Qt)}},{id:"arkku",t:"Aarrearkku",at:"floor",r:.6,ice:1,use:"chest",k(n){n.put(Tt.box(),dt(0,.24,0,.86,.46,.54),Zo,Qt);let t=new Cn(1,1,1,18,1,!1,0,Math.PI).rotateZ(Math.PI/2);n.put(t,dt(0,.47,0,.86,.24,.27,0,-Math.PI/2),hc,Qt);for(let e of[-.4,0,.4]){n.put(Tt.box(),dt(e,.24,0,.07,.48,.56),15249978,pn(.12));let i=new Ii(1,.06,6,16,Math.PI).rotateY(Math.PI/2);n.put(i,dt(e,.47,0,1,.25,.28),15249978,pn(.12))}n.put(Tt.soft(.09,.1,.04),dt(0,.42,.29),16765788,pn(.3))}},{id:"gramofoni",t:"Gramofoni",at:"floor",r:.45,ice:1,use:"music",k(n){n.put(Tt.box(),dt(0,.2,0,.62,.36,.56),10115636,Qt),n.put(Tt.box(),dt(0,.4,0,.68,.05,.62),12153663,Qt),n.put(Tt.cyl(1,1,30),dt(0,.445,.02,.25,.025,.25),2761776,Qt),n.put(Tt.cyl(1,1,16),dt(0,.46,.02,.08,.02,.08),14701898,Qt),n.put(Tt.tube([[.2,.44,-.2],[.18,.62,-.24],[.05,.74,-.2]],.03,10,7),dt(0,0,0),15249978,Qt);let t=[];for(let e=0;e<=12;e++){let i=e/12;t.push(new Ht(.03+.36*Math.pow(i,2.4),i*.62))}n.put(new yr(t,24),dt(.06,.72,-.2,1,1,1,.5,.85),16763228,pn(.14),(e,i,s)=>s.clone().multiplyScalar(.85+.15*Math.cos(Math.atan2(e.x,e.z)*8)))}},{id:"kaukoputki",t:"Kaukoputki",at:"floor",r:.5,ice:1,k(n){for(let i=0;i<3;i++){let s=i/3*ee;n.put(Tt.tube([[Math.cos(s)*.36,0,Math.sin(s)*.36],[Math.cos(s)*.06,.82,Math.sin(s)*.06]],.028,4,6),dt(0,0,0),Zo,Qt)}n.put(Tt.ball(12,8),dt(0,.86,0,.09),15249978,Qt);let t=dt(0,.95,0,1,1,1,.5,-.95),e=(i,s,r,o=Qt)=>n.put(i,t.clone().multiply(s),r,o);e(Tt.cyl(1,1,18),dt(0,.1,0,.12,.7,.12),4157368),e(Tt.cyl(1,1,18),dt(0,.48,0,.145,.16,.145),15249978),e(Tt.cyl(1,1,18),dt(0,-.34,0,.085,.24,.085),15249978),e(Tt.disc(18),dt(0,.565,0,.13),12576511,pn(.6))}},{id:"jaalyhty",t:"J\xE4\xE4lyhty",at:"floor",r:.35,ice:1,glass:1,k(n,t){t.put(Tt.cyl(1,.86,12).toNonIndexed(),dt(0,.3,0,.27,.58,.27),10476799,{g:.4}),n.put(Tt.cyl(1,1,10),dt(0,.13,0,.07,.2,.07),16774108,pn(.5)),n.put(Tt.ball(10,8),dt(0,.3,0,.045,.09,.045),16761418,pn(3))}},{id:"lumisade",t:"Lumisadepallo",at:"floor",r:.45,ice:1,glass:1,k(n,t){n.put(Tt.cyl(.86,1,24),dt(0,.1,0,.36,.2,.36),11027770,Qt),n.put(Tt.ring(.06,28,6).rotateX(Math.PI/2),dt(0,.2,0,.32),15249978,Qt),n.put(Tt.dome(20,6),dt(0,.2,0,.3,.1,.3),16054527,pn(.3)),n.put(Tt.box(),dt(.05,.36,0,.16,.14,.14),14256714,Qt),n.put(Tt.cone(4),dt(.05,.49,0,.15,.13,.15,.78),14701898,Qt);for(let[e,i]of[[-.13,.02],[-.08,-.13],[.18,-.12]])n.put(Tt.cone(8),dt(e,.4,i,.06,.24,.06),4168280,Qt);for(let e=0;e<22;e++)n.put(Tt.ball(5,4),dt((qs()-.5)*.44,.34+qs()*.34,(qs()-.5)*.44,.011),16777215,pn(.8));t.put(Tt.ball(26,18),dt(0,.49,0,.36),11066623,{g:.05,ao:.55})}},{id:"keinuhevonen",t:"Keinuporo",at:"floor",r:.6,ice:1,use:"rock",k(n){for(let i of[-.2,.2]){let s=[];for(let r=0;r<=10;r++){let o=(r/10-.5)*1.5;s.push([i,.62-Math.cos(o)*.6,Math.sin(o)*.78])}n.put(Tt.tube(s,.035,18,7),dt(0,0,0),14701898,Qt);for(let r of[-.26,.26])n.put(Tt.tube([[i,.08,r*1.25],[i*.8,.5,r]],.05,4,7),dt(0,0,0),9067066,Qt)}n.put(Tt.ball(20,14),dt(0,.62,0,.23,.21,.4),13208154,Qt),n.put(Tt.tube([[0,.68,.28],[0,.88,.4],[0,1,.44]],.11,8,10),dt(0,0,0),13208154,Qt),n.put(Tt.ball(16,12),dt(0,1.05,.52,.13,.13,.2),13208154,Qt),n.put(Tt.ball(12,8),dt(0,1.02,.7,.065),14692410,pn(.4));for(let i of[1,-1])n.put(Tt.ball(8,6),dt(i*.105,1.1,.58,.026),1709080,Qt),n.put(Tt.tube([[i*.07,1.15,.44],[i*.18,1.34,.38],[i*.15,1.52,.42]],.022,8,6),dt(0,0,0),15785144,Qt),n.put(Tt.tube([[i*.16,1.3,.39],[i*.29,1.4,.44]],.018,4,5),dt(0,0,0),15785144,Qt);n.put(Tt.soft(.25,.05,.24,.5),dt(0,.82,-.04),5217256,Qt),n.put(Tt.ball(8,6),dt(0,.7,-.4,.07),16773596,Qt)}}],ys=pp;for(let n of pp)n.mesh=()=>{if(yy(),!n.geo){let i=new ze,s=new ze;n.k(i,s),n.geo=i.build(),n.gg=n.glass?s.build():null}let t=new He,e=new he(n.geo,fp);if(t.add(e),n.gg){let i=new he(n.gg,dp);i.renderOrder=3,t.add(i)}return t};var mp=n=>{let{F:t,W:e,save:i}=n;n.memory("jaassa",{t:"Aarre j\xE4\xE4n sis\xE4ll\xE4",icon:"gift",h:"Jotakin v\xE4lkkyy j\xE4\xE4lohkareen sis\xE4ll\xE4."}),n.memory("sulatus",{t:"Kes\xE4 sulatti aarteen",icon:"sun"});let s=[[10.6,-10.2],[21.5,-9.2],[-10.8,8.2],[35.5,19.6],[-9.2,-21.5],[-30.4,-30.2],[20.6,15.6],[39.2,-8.4]],r=ys.filter(h=>h.ice);i.ice||={};let o=(()=>{let h=new ze,p=e.rockG(5,9,2),u=p.attributes.position;for(let m=0;m<u.count;m++){let y=b=>Math.sign(b)*Math.pow(Math.abs(b),.62);u.setXYZ(m,y(u.getX(m))*.8,y(u.getY(m))*.86,y(u.getZ(m))*.74)}let x=p.toNonIndexed();return x.computeVertexNormals(),h.put(x,dt(0,.72,0),9425151,{ao:1}),h.build()})(),a=Hs(),l=[];s.forEach(([h,p],u)=>{let x=Math.max(Xt(h,p),ye),m=new he(o,a);m.renderOrder=3,m.position.set(h,x-.06,p),m.rotation.y=u*1.3,m.scale.setScalar(1.15),n.scene.add(m);let y={i:u,x:h,z:p,y:x,m,melt:1,item:null,float:Sn(h,p)>.3,wob:0,sl:0,pd:null};y.float||(y.pd=n.puddle(h,p,.01)),l.push(y),c(y)});function c(h){let p=l.map(M=>M.id),u=r.find(M=>!i.own[M.id]&&!p.includes(M.id));h.id=u?u.id:"mix",h.item=u?u.mesh():(()=>{let M=new He;return n.kinds.forEach((_,w)=>{let S=new he(_.geo,wn({two:1}));S.position.set(Math.cos(w)*.22,.1+w*.09,Math.sin(w)*.22),M.add(S)}),M})();let x=new Rn().setFromObject(h.item),m=x.getSize(it()),y=x.getCenter(it()),b=h.holder=new He;h.item.position.sub(y),b.add(h.item),b.scale.setScalar(.92/Math.max(m.x,m.y,m.z)),b.position.set(h.x,h.y+.72,h.z),n.scene.add(b),h.state="ice"}let f=h=>l.find(p=>p.state==="ice"&&p.melt<.3&&Math.hypot(p.x-n.lead.pos.x,p.z-n.lead.pos.z)<h),d=h=>{h.wob=1,n.snd("knock"),t.burst(t.T.star,it(h.x,h.y+1,h.z),8,{c:[14676735,16777215],s:.1,sp:1.6,up:1.5,life:.8}),n.lead.play("sniff",1),n.after(.7,()=>{n.emote(n.mate,"sun",2.6),n.find("jaassa",()=>it(h.x,h.y+.7,h.z),1.3,.1)})};return n.taps.push({r:.9,p:()=>{let h=f(12);return h?it(h.x,h.y+.7,h.z):null},do(){let h=f(12),p=Math.atan2(n.lead.pos.x-h.x,n.lead.pos.z-h.z);n.goal={x:h.x+Math.sin(p)*1.55,z:h.z+Math.cos(p)*1.55,then:()=>d(h)}}}),{id:"ice",update(h){var u;let p=n.lead.pos;for(let x of l){let m=Math.hypot(x.x-p.x,x.z-p.z),y=(n.started&&!n.waving?n.season:n.nAt(x.x,x.z))>.5;if(y&&n.started&&n.season>.5&&x.melt<.2&&(x.w=1),!y&&!x.w){x.melt=1,x.m.visible=!1,x.holder&&(x.holder.visible=!1),x.pd&&(x.pd.visible=!1);continue}if(m>45&&x.state!=="free"){x.m.visible=x.holder?x.holder.visible=!1:!1,!y&&x.state==="ice"&&(x.melt=1),y&&(x.melt=0);continue}if(x.wob=Math.max(0,x.wob-h*1.6),x.state==="gone"){x.m.visible=!1,y&&m>20&&(x.sl+=h)>45&&(x.sl=0,c(x),x.melt=0),x.pd&&x.pd.scale.setScalar(oe(x.pd.scale.x,.01,.3,h));continue}if(x.state==="ice"){let g=x.melt;x.melt=Wt(x.melt+(y?-h*1.6:h/2.6)),g<.05&&x.melt>=.05&&m<16&&(n.snd("crack"),n.after(.5,()=>n.snd("melt"))),!y&&x.melt<1&&Math.random()<h*16&&t.put({t:t.T.drop,p:it(x.x+ht(-.7,.7),x.y+ht(.2,1.3)*(1-x.melt),x.z+ht(-.7,.7)),v:it(ht(-.6,.6),.6,ht(-.6,.6)),g:-7,s:.06,c:n.C.drop,life:.6,add:.4}),x.melt>=1&&m<40&&!y&&(x.state="free",t.sparkle(it(x.x,x.y+.8,x.z),20),m<14&&(n.snd("gift"),n.foxes.forEach(v=>v.happy=1.5),n.find("sulatus",()=>it(x.x,x.y+.7,x.z),1.5,.5)))}let b=1-It(0,1,x.melt),M=Math.sin(x.wob*22)*.07*x.wob;x.m.visible=b>.02,x.m.scale.set(1.15*(.35+.65*b)*(x.melt>.01?1+x.melt*.25:1),1.15*b,1.15*(.35+.65*b)),x.m.rotation.z=M;let _=x.holder;_.visible=!0;let w=n.U.uTime.value,S=x.state==="free";if(S?(x.fy=oe(x.fy??.5,x.float?.3:.62,3,h),_.position.y=(x.float?ye:x.y)+x.fy+Math.sin(w*2.2+x.i)*.07,_.rotation.y+=h*1.1,Math.random()<h*4&&t.put({t:t.T.star,p:it(x.x+ht(-.5,.5),_.position.y+ht(-.2,.6),x.z+ht(-.5,.5)),v:it(0,.3,0),s:.12,c:Dt(16773296),life:.8})):(x.fy=void 0,_.position.y=x.y+.72,_.rotation.y=x.i+Math.sin(w*.5)*.1,_.rotation.z=M,m<18&&y&&Math.random()<h*1.6&&t.put({t:t.T.star,p:it(x.x+ht(-.4,.4),x.y+ht(.4,1.2),x.z+ht(-.4,.4)),s:.2,c:Dt(16774088),life:.8})),x.pd){let g=S||!y?It(.2,1,x.melt)*1.1:.01;x.pd.scale.setScalar(oe(x.pd.scale.x,Math.max(.01,g),3,h)),x.pd.visible=x.pd.scale.x>.03}if(S&&m<1.35&&!n.lock)if(x.state="gone",x.sl=0,n.scene.remove(_),x.holder=null,t.sparkle(it(x.x,x.y+.9,x.z),26),n.snd("gift"),n.foxes.forEach((g,v)=>n.after(v*.12,()=>{g.play("hop",.7),g.happy=1.6})),navigator.vibrate&&navigator.vibrate([20,40,20]),x.id==="mix")n.kinds.forEach((g,v)=>n.after(v*.15,()=>n.give(g.id,2,it(x.x,x.y+1,x.z))));else{let g=ys.find(v=>v.id===x.id);i.own[g.id]=1,n.store(),n.ui.toast("Pes\xE4\xE4n uutta!",g.t,g.img),(u=n.newDecor)==null||u.call(n,g)}else S&&y&&(x.state="ice",x.melt=.99)}}}};var gp=async n=>{let{F:t,W:e,save:i,scene:s}=n,r=200,o=5,a=Nn(31),l=wn({two:1}),c={m:5},f=Dt(2889225),d=(B,at=l)=>{let J=new he(B.build(),at);return s.add(J),J};n.memory("koti",{t:"Oma pes\xE4",icon:"home",h:"Kumpareessa on py\xF6re\xE4 ovi."}),n.memory("sisustus",{t:"Pes\xE4st\xE4 tuli kodikas",icon:"sofa"});let h=(B,at,J)=>{let yt=B-r,N=at,C=Math.hypot(yt,N),q=o-.35-J;C>q&&(yt*=q/C,N*=q/C),N>3.1&&(N=3.1);let k=r+yt,ct=N,xt=k-(r+2.75),_t=ct+3.35,Rt=Math.hypot(xt,_t),Ct=1+J;return Rt<Ct?[r+2.75+xt/Rt*Ct,-3.35+_t/Rt*Ct]:[k,ct]},p={id:"den",x:r,z:0,h:()=>0,keep:h,cam(B,at,J,yt){let N=n.decorating?0:1,C=Ft(at.x,J.x,.3)-r;B.p.set(r+(n.panX??Wt(C,-3.4,3.4)*Ft(.5,.86,yt)),Ft(3.6,5.2,yt),Ft(8.6,9.8,yt)),B.l.set(r+(n.panX??Wt(C,-3.4,3.4)*Ft(.55,.9,yt)),Ft(1.15,1,yt),-.9),B.f=Ft(44,57,yt),B.k=3.4}};jh.push(p),e.roomCol=2889225;{let B=new ze;for(let Ct=-14;Ct<14;Ct++){let z=new Pn(.62,16,4,30).rotateX(-Math.PI/2),H=.84+a()*.22,A=a()*4;B.put(z,dt(r+(Ct+.5)*.62,0,2),12618324,c,(Q,nt,$)=>{let U=(Ct+.5)*.62+Q.x,rt=Q.z+2,ft=Math.abs(Q.x)>.3,St=Math.abs((rt+A+40)%4.2-2.1)<.24;return $.clone().multiplyScalar(H*(ft?.62:1)*(St?.86:1)*(.93+.12*Oe(U*14,rt*.8+A))).lerp(f,It(4.9,7.4,Math.hypot(U,rt)))})}let at=96,J=22,yt=[],N=[],C=-Math.PI*.6,q=Math.PI*.6;for(let Ct=0;Ct<=J;Ct++)for(let z=0;z<=at;z++){let H=Ft(C,q,z/at),A=Ct/J,Q=A<.55?A/.55*2.5:2.5+Math.sin((A-.55)/.45*Math.PI/2)*3,nt=A<.55?o+.12*Math.sin(A*5):o*Math.cos((A-.55)/.45*Math.PI/2*.9),$=Oe(H*6,Q*1.6)*.07;if(yt.push(r+Math.sin(H)*(nt+$),Q,-Math.cos(H)*(nt+$)),z<at&&Ct<J){let U=Ct*(at+1)+z;N.push(U,U+1,U+at+1,U+1,U+at+2,U+at+1)}}let k=new Fe;k.setAttribute("position",new ce(yt,3)),k.setIndex(N),k.computeVertexNormals();let ct=Dt(15981748),xt=Dt(13081190),_t=Dt(8214070);B.put(k,dt(0,0,0),16777215,c,Ct=>{let z=Ct.y,H=Oe(Ct.x*3,Ct.y*3+Ct.z*2);if(z<.95){let A=Math.atan2(Ct.x-r,-Ct.z),Q=Math.abs(A*9%1);return xt.clone().multiplyScalar(.72+.1*H).lerp(f,It(1.6,1.86,Math.abs(Math.atan2(Ct.x-r,-Ct.z))))}return ct.clone().lerp(xt,Wt((z-2.2)*.5+H*.22)).lerp(_t,It(3,4,z)*.5).lerp(f,Math.max(It(3.2,5,z),It(1.6,1.86,Math.abs(Math.atan2(Ct.x-r,-Ct.z)))))});for(let Ct=0;Ct<=44;Ct++){let z=Ft(-1.86,1.86,Ct/44);Math.abs(z-.7)<.28||B.put(Tt.soft(.165,.5,.05,.7),dt(r+Math.sin(z)*(o-.1),.47,-Math.cos(z)*(o-.1),1,1,1,-z),Dt(11565640).multiplyScalar(.86+a()*.24).lerp(f,It(1.55,1.84,Math.abs(z))),c)}let Rt=(Ct,z,H,A,Q=-1.88,nt=1.88)=>{let $=[];for(let U=0;U<=40;U++){let rt=Ft(Q,nt,U/40);$.push([r+Math.sin(rt)*Ct,z,-Math.cos(rt)*Ct])}B.put(Tt.tube($,H,70,7),dt(0,0,0),A,c,(U,rt,ft)=>ft.clone().lerp(f,It(1.55,1.84,Math.abs(Math.atan2(U.x-r,-U.z)))))};Rt(o-.1,1,.065,9396022,-1.88,.42),Rt(o-.1,1,.065,9396022,.98,1.88),Rt(o-.05,.06,.07,8015660);for(let[Ct,z,H]of[[-1.5,-.9,.15],[-.55,-.1,.13],[.25,.6,.16],[1,1.55,.14]]){let A=[];for(let Q=0;Q<=10;Q++){let nt=Q/10,$=Ft(Ct,z,nt),U=Ft(2.35,5.2,Math.pow(nt,.8)),rt=Ft(o+.02,o*.16,Math.pow(nt,1.5));A.push([r+Math.sin($)*rt,U,-Math.cos($)*rt])}B.put(Tt.tube(A,H,26,9),dt(0,0,0),9069122,c,(Q,nt,$)=>$.clone().multiplyScalar(.8+.3*Math.abs(Oe(Q.y*6,Q.x*4))).lerp(f,It(3.3,4.7,Q.y)))}B.put(Tt.ring(.2,40,10).rotateX(Math.PI/2),dt(r-2.95,.26,-2.55,1.22,1.25,1.02,.62),12157516,c,(Ct,z,H)=>H.clone().multiplyScalar(.78+.3*Math.abs(Math.sin(Math.atan2(Ct.x,Ct.z)*26+Ct.y*14)))),B.put(Tt.soft(1.12,.2,.92,.3),dt(r-2.95,.24,-2.55,1,1,1,.62),16773336,c),B.put(Tt.soft(.4,.13,.25,.4),dt(r-3.45,.5,-2.75,1,1,1,.62,.25),16751178,c),B.put(Tt.soft(.4,.13,.25,.4),dt(r-2.75,.5,-3.22,1,1,1,.62,.25),6992114,c),d(B),await 0}{let at=new He;at.position.set(r+Math.sin(-.62)*(o-.16),1.95,-Math.cos(-.62)*(o-.16)),at.rotation.y=.62;let J=new ze;J.put(Tt.ring(.11,40,10),dt(0,0,0,.8),10118712,c),J.put(Tt.box(),dt(0,0,.02,.07,1.5,.06),10118712,c),J.put(Tt.box(),dt(0,0,.02,1.5,.07,.06),10118712,c),J.put(Tt.soft(.92,.05,.2,.6),dt(0,-.84,.14),12157516,c),at.add(new he(J.build(),l));let yt=new On(.79,40),N=Ve({u:{uNo:Xn},v:"varying vec2 vQ; varying vec3 vP; void main(){ vQ=position.xy/.79; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",f:"uniform sampler2D uNo; varying vec2 vQ; varying vec3 vP; void main(){ vec4 t=timeAt(vP); vec3 V=normalize(vP-cameraPosition); vec2 q=vQ+V.xy*.35; float h1=-.18+.14*sin(q.x*2.6+1.)+.03*sin(q.x*17.), h2=-.42+.10*sin(q.x*3.4+3.); float tr=texture(uNo,vec2(q.x*.8,.3)).g; h1+=tr*.24; vec3 d=mix(vec3(1.,.96,.80),vec3(.38,.74,.98),smoothstep(-.3,.7,q.y)); d=mix(d,vec3(.34,.56,.28),smoothstep(.01,-.01,q.y-h1)); d=mix(d,vec3(.46,.72,.22),smoothstep(.01,-.01,q.y-h2)); vec3 n=mix(vec3(.16,.34,.60),vec3(.03,.06,.24),smoothstep(-.2,.9,q.y)); float w=texture(uNo,vec2(q.x*.25+uTime*.006,.2)).r; float au=exp(-pow((q.y-.28-(w-.5)*.8)*3.6,2.)); n+=mix(uAurA,uAurB,smoothstep(.2,.8,q.y))*au*.6; n=mix(n,vec3(.30,.44,.72),smoothstep(.01,-.01,q.y-h1)); n=mix(n,vec3(.70,.82,1.),smoothstep(.01,-.01,q.y-h2)); for(int i=0;i<3;i++){ float f=float(i)+1.; vec2 s=q*(3.+f*1.5)+vec2(sin(uTime*.4+f)*.4,uTime*(.35+.12*f)); vec2 c=floor(s); float r=h21(c+f*7.); n+=smoothstep(.10,.03,length(fract(s)-.5-(vec2(r,h21(c+3.))-.5)*.6))*step(.55,r)*.8; } vec3 c=mix(d*1.15,n,t.x); c+=smoothstep(.62,1.05,length(vQ))*mix(vec3(0.),vec3(.8,.9,1.),t.x)*.9; c+=smoothstep(.03,.0,abs(dot(vQ,vec2(.7,.7))-.25))*.06; gl_FragColor=fin(c); }"}),C=new he(yt,N);C.position.z=-.02,at.add(C),s.add(at)}let u=r+2.95,x=-3.65;{let B=new ze,at=12102552,J=-.69,yt=(A,Q,nt)=>{let $=Math.sin(J),U=Math.cos(J);return[u+A*U+nt*$,Q,x-A*$+nt*U]};for(let A=0;A<9;A++){let Q=A/8*Math.PI,[nt,$,U]=yt(Math.cos(Q)*.66,.62+Math.sin(Q)*.62,.3);B.put(e.rockG(A,4,1),dt(nt,$,U,.23,.21,.3,J,0,Q),Dt(at).multiplyScalar(.82+a()*.34),c)}for(let A of[1,-1])for(let Q=0;Q<2;Q++){let[nt,$,U]=yt(A*.68,.16+Q*.3,.3);B.put(e.rockG(Q+A,7,1),dt(nt,$,U,.25,.2,.32,J),Dt(at).multiplyScalar(.82+a()*.34),c)}let[N,,C]=yt(0,0,-.1);B.put(Tt.soft(1.06,1.05,.42,.55),dt(N,1.05,C,1,1,1,J),14206116,c);let[q,k,ct]=yt(0,1.52,.22);B.put(Tt.soft(1.15,.07,.36,.6),dt(q,k,ct,1,1,1,J),10118712,c),B.put(Tt.cyl(.55,.75,16),dt(N,2.9,C,.85,1.9,.5,J),14206116,c);let[xt,,_t]=yt(0,0,.345);B.put(new On(.62,28).scale(1,1.05,1),dt(xt,.58,_t,1,1,1,J),1838858,c);for(let[A,Q]of[[-.2,.3],[.2,-.3],[0,0]]){let[nt,$,U]=yt(A,.16+(A?0:.12),.48);B.put(Tt.cyl(1,1,9),dt(nt,$,U,.075,.62,.075,J+Q,0,Math.PI/2),6964784,c)}let[Rt,,Ct]=yt(0,0,.52);B.put(Tt.soft(.44,.07,.16),dt(Rt,.07,Ct,1,1,1,J),16738852,{m:5,g:.9});let[z,,H]=yt(0,0,.75);B.put(Tt.soft(1,.045,.42,.6),dt(z,.03,H,1,1,1,J),11049608,c),d(B),n.hearth=it(Rt,.35,Ct)}let m=new He;{let B=new ze;for(let J of[0,.62]){B.put(Tt.box(),dt(0,J,0,2.5,.07,.42),11565640,c);for(let yt of[-1.05,1.05])B.put(Tt.tube([[yt,J-.03,.16],[yt,J-.12,-.02],[yt,J-.26,-.12]],.03,6,6),dt(0,0,0),9396022,c)}let at=.02;m.position.set(r+Math.sin(at)*(o-.34),1.52,-Math.cos(at)*(o-.34)),m.rotation.y=-at,m.add(new he(B.build(),l)),s.add(m)}let y=[],b=()=>{y.forEach(B=>m.remove(B)),y.length=0,n.kinds.forEach((B,at)=>{let J=Math.min(3,i.bag[B.id]||0),yt=B.shelfM||=B.ice?B.iceM:l;for(let N=0;N<J;N++){let C=new he(B.geo,B.shelfM);C.position.set(-.82+at%3*.82+(N-(J-1)/2)*.23,(at<3?.62:0)+.04,.02+N%2*.06),C.scale.setScalar(.92),C.rotation.y=N*1.3,m.add(C),y.push(C)}})},M=new He,_=-1.42;{let B=new ze,at=r+Math.sin(_)*(o-.16),J=-Math.cos(_)*(o-.16),yt=new He;yt.position.set(at,0,J),yt.rotation.y=-_,B.put(Tt.ring(.1,44,10),dt(0,1.02,.04,1.04),9396022,c),yt.add(new he(B.build(),l));let N=Ve({v:"varying vec2 vQ; varying vec3 vP; void main(){ vQ=position.xy; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",f:"varying vec2 vQ; varying vec3 vP; void main(){ vec4 t=timeAt(vP); float h=-.35+.08*sin(vQ.x*4.); vec3 d=mix(vec3(1.15,1.1,.9),vec3(.55,.85,1.),smoothstep(-.2,.9,vQ.y)); d=mix(d,vec3(.52,.78,.26)*(1.-.35*(h-vQ.y)),smoothstep(.02,-.02,vQ.y-h)); vec3 n=mix(vec3(.62,.76,1.),vec3(.08,.14,.36),smoothstep(-.4,.5,vQ.y)); gl_FragColor=fin(mix(d*1.2,n,t.x)); }"}),C=new he(new On(1,40),N);C.position.set(0,1.02,-.02),yt.add(C);let q=new ze;q.put(Tt.cyl(1,1,40).rotateX(Math.PI/2),dt(.98,0,0,.98,.98,.1),14711356,c,(ct,xt,_t)=>_t.clone().multiplyScalar(Math.abs((ct.x*2.5+10)%1-.5)>.46?.72:.92+.1*Oe(ct.x*3,ct.y))),q.put(Tt.ball(12,8),dt(1.62,0,.1,.07),16765788,{m:5,g:.3});for(let ct of[.45,-.45])q.put(Tt.soft(.42,.045,.03,.6),dt(.48,ct,.07),5917272,c);q.put(Tt.ring(.16,22,7),dt(.98,.32,.06,.22),9396022,c),q.put(Tt.disc(20).rotateX(Math.PI/2),dt(.98,.32,.056,.21),12576511,{m:5,g:.5});let k=new he(q.build(),l);k.position.set(-.98,1.02,.06),yt.add(k),M.leaf=k,yt.updateMatrixWorld(!0),s.add(yt),M.p=it(at,1.1,J)}i.own.matto||=1,i.den||=[{id:"matto",x:.1,z:.7,a:0},{id:"lyhty",x:-4,z:-.9,a:0}],i.own.lyhty||=1;let w=[],S=B=>B.d.at==="air";for(let B of ys){let at=B.mesh();B.img=n.pictureOf(at,B.at==="wall"?.25:.5,128,B.flat?.7:.25),ys.indexOf(B)%4===3&&await new Promise(J=>setTimeout(J,0))}let g=B=>{if(B.d.at==="wall"){let at=B.s.x,J=o-.13;B.g.position.set(r+Math.sin(at)*J,B.s.z,-Math.cos(at)*J),B.g.rotation.y=-at}else B.g.position.set(r+B.s.x,(B.d.at==="air"?B.d.h:B.d.flat?.002*(w.indexOf(B)+1):0)+(B.lift||0),B.s.z),B.g.rotation.y=B.s.a},v=B=>{let at=ys.find(yt=>yt.id===B.id);if(!at)return null;let J={d:at,s:B,g:at.mesh(),lift:0};return s.add(J.g),w.push(J),g(J),J};i.den.forEach(v);let R=null,T=null,O=n.ui.$("div","tool",n.ui.root),X=(B,at,J)=>{let yt=n.ui.$("button","",O,n.ui.icon(B));yt.setAttribute("aria-label",at),yt.onclick=N=>{N.stopPropagation(),J()}};X("turn","K\xE4\xE4nn\xE4",()=>{T&&(T.s.a+=Math.PI/4,g(T),n.snd("put"),n.store())}),X("bin","Laita talteen",()=>{if(!T)return;let B=T;T=null,F(B),n.snd("pop"),I()});let F=B=>{s.remove(B.g),w.splice(w.indexOf(B),1),i.den.splice(i.den.indexOf(B.s),1),n.store()},Z=B=>{let at=n.panX??0,J=[0,.9],yt=-9;if(B.at==="floor")for(let k=0;k<60;k++){let ct=h(r+at+ht(-1.9,1.9),ht(-2.2,2),.5+(B.r||.5)*.6),xt=1.4;for(let _t of w)!_t.d.flat==!B.flat&&_t.d.at==="floor"&&(xt=Math.min(xt,Math.hypot(_t.g.position.x-ct[0],_t.g.position.z-ct[1])-(_t.d.r||.5)-(B.r||.5)));xt-=Math.abs(ct[1]-.6)*.12,xt=Math.min(xt,Math.hypot(ct[0]-r+2.95,ct[1]+2.55)-1.2-(B.r||.5)),xt>yt&&(yt=xt,J=[ct[0]-r,ct[1]])}let N=B.at==="wall"?{id:B.id,x:Ie([-1.15,.28,1.2,-.12]),z:B.h,a:0}:{id:B.id,x:B.at==="air"?Wt(at,-2.6,2.6):J[0],z:B.at==="air"?-.4:J[1],a:0};i.den.push(N);let C=v(N);T=C,C.pop=1;let q=C.g.position.clone();return q.y+=.5,t.sparkle(q,18),n.snd("gift"),n.foxes.forEach(k=>{k.happy=1.6,k.wag=2}),n.store(),i.den.length>4&&n.find("sisustus",()=>it(r,1.2,-1),3.4,.8),C};n.den={x:r,placed:w,inside:h,put(B,at,J,yt=0){i.own[B]=1;let N={id:B,x:at,z:J,a:yt};return i.den.push(N),v(N)}};let j=B=>B.cost&&Object.entries(B.cost).every(([at,J])=>(i.bag[at]||0)>=J),lt=null,I=()=>{if(!lt)return;let B=lt.scrollLeft;lt.innerHTML="";let at=J=>{let yt=i.own[J.id],N=w.some(C=>C.d===J);return yt&&!N?0:j(J)&&!yt?1:!yt&&J.cost?2:N?3:4};[...ys].sort((J,yt)=>at(J)-at(yt)).forEach(J=>{let yt=i.own[J.id],N=w.find(ct=>ct.d===J);if(J.ice&&!yt)return;let C=n.ui.$("button","it"+(yt||j(J)?"":" no")+(N?" in":""),lt),q=n.ui.$("img","",C);q.src=J.img,q.alt="",n.ui.$("span","",C).textContent=J.t;let k=n.ui.$("div","pr",C);if(yt)k.textContent=N?"pes\xE4ss\xE4":"aseta";else for(let ct in J.cost){let xt=n.ui.$("span",(i.bag[ct]||0)>=J.cost[ct]?"ok":"",k),_t=n.ui.$("img","",xt);_t.src=n.kinds.find(Rt=>Rt.id===ct).img,_t.alt="",xt.append(" "+Math.min(i.bag[ct]||0,J.cost[ct])+"/"+J.cost[ct])}C.onclick=()=>{if(N){T=N,n.panX=Wt(N.g.position.x-r,-3,3),n.snd("tap");return}if(!yt){if(!j(J)){n.snd("dull",1),C.animate([{transform:"translateX(-5px)"},{transform:"translateX(5px)"},{transform:"none"}],{duration:220});return}for(let ct in J.cost)i.bag[ct]-=J.cost[ct];i.own[J.id]=1,b()}Z(J),I()}}),lt.scrollLeft=B};function D(){n.decorating=!0,n.panX=Wt(n.lead.pos.x-r,-2.4,2.4),n.ui.mode("pick",!0),T=null;let B=[[r-3.7,-.6,.9],[r-3,.5,.9]],at=0,J=null,yt=null,N=(C,q)=>{let k=null,ct=1,xt=innerHeight/(2*Math.tan(n.camera.fov*Math.PI/360));for(let _t of w){let Rt=_t.g.position.clone();Rt.y+=_t.d.at==="floor"?_t.d.flat?0:.4:_t.d.at==="air"?-.25:0;let Ct=n.toScreen(Rt),z=Math.hypot(Ct.x-C,Ct.y-q)/((_t.d.r||.7)*xt/n.camera.position.distanceTo(Rt)+12)*(_t.d.flat?1.7:1);z<ct&&(ct=z,k=_t)}return k};n.start({id:"decor",quiet:1,down(C,q){let k=N(C,q);if(k){J=k,T=k,k.pop=.5,n.snd("hop");let ct=n.ground(C,q);J.ox=k.d.at==="floor"&&ct?k.g.position.x-ct.x:0,J.oz=k.d.at==="floor"&&ct?k.g.position.z-ct.z:0,Math.abs(J.ox)>1.4&&(J.ox=0),Math.abs(J.oz)>1.4&&(J.oz=0)}else yt={x:C,p:n.panX},T=null;return!0},move(C,q){if(yt){n.panX=Wt(yt.p-(C-yt.x)*.011,-3.4,3.4);return}if(!J)return;let k=J,ct=n.rayTo(C,q);if(k.d.at==="wall"){let xt=ct.origin.x-r,_t=ct.origin.z,Rt=ct.direction.x**2+ct.direction.z**2,Ct=xt*ct.direction.x+_t*ct.direction.z,z=xt*xt+_t*_t-(o-.2)**2,H=Ct*Ct-Rt*z;if(H>0){let A=(-Ct+Math.sqrt(H))/Rt,Q=xt+ct.direction.x*A,nt=_t+ct.direction.z*A,$=ct.origin.y+ct.direction.y*A;k.s.x=Wt(Math.atan2(Q,-nt),-1.75,1.75),k.s.z=Wt($,1.25,2.6)}}else{let xt=k.d.at==="air"?k.d.h-.3:0,_t=(xt-ct.origin.y)/ct.direction.y;if(_t>0){let Rt=ct.origin.x+ct.direction.x*_t+(J.ox||0),Ct=ct.origin.z+ct.direction.z*_t+(J.oz||0);[Rt,Ct]=h(Rt,Ct,(k.d.flat?.1:.15)+(k.d.r||.5)*.5),k.s.x=Rt-r,k.s.z=Ct}}n.panX=Wt(oe(n.panX,k.g.position.x-r,1.2,1/60),-3.4,3.4),g(k)},up(){J&&(J.pop=.6,n.snd("put"),t.burst(t.T.puff,J.g.position.clone(),5,{c:[16773336],s:.16,sp:1,up:.4,life:.5,add:.2,a:.5}),n.store()),J=yt=null},stop(){n.decorating=!1,n.foxes.forEach(C=>{C.lookAt=null,C.set("stand")}),n.panX=void 0,T=null,lt=null,n.ui.sheet(null),n.ui.mode("pick",!1),O.classList.remove("on")},update(C){for(let q of w)q.lift=oe(q.lift,q===J?.22:0,14,C);at+=C,n.foxes.forEach((q,k)=>{let[ct,xt,_t]=B[k],Rt=Math.hypot(ct-q.pos.x,xt-q.pos.z);if(Rt>.25&&at<5){let Ct=Math.min(3.4,Rt*4);q.yaw=Ze(q.yaw,Math.atan2(ct-q.pos.x,xt-q.pos.z),9,C),q.pos.x+=(ct-q.pos.x)/Rt*Ct*C,q.pos.z+=(xt-q.pos.z)/Rt*Ct*C,q.speed=Ct,q.set("stand")}else q.speed=0,q.yaw=Ze(q.yaw,_t,6,C),q.set("sit"),q.lookAt=J?J.g.position:null})}}),n.ui.sheet(C=>{let q=n.ui.$("div","sh",C);n.ui.$("span","",q,"Sisusta pes\xE4\xE4");let k=n.ui.$("button","x",q,'<svg viewBox="0 0 24 24"><path d="M5 13l5 5L19 7" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>');k.setAttribute("aria-label","Valmis"),k.onclick=()=>n.stop(),lt=n.ui.$("div","row",C),I()})}let V=n.ui.$("div","fur",n.ui.root);n.denBar=V;{let B=n.ui.$("button","",V,n.ui.icon("sofa")+"<span>Sisusta</span>");B.onclick=at=>{at.stopPropagation(),n.snd("tap"),!n.act&&!n.lock&&D()}}let K={tea(B){n.foxes.forEach((J,yt)=>{J.play("nod",1),J.happy=1.8});let at=B.g.position.clone();at.y=.75;for(let J=0;J<6;J++)n.after(J*.25,()=>t.put({t:t.T.puff,p:at.clone().add(it(ht(-.3,.3),0,ht(-.1,.2))),v:it(0,.5,0),s:.08,s2:.2,life:1.4,a:.45,add:.2,c:n.C.white,wob:.6}));n.snd("pop")},chime(B){for(let at=0;at<6;at++)n.after(at*.11,()=>n.snd("spark"));B.wob=1.6},tree(B){for(let at=0;at<5;at++)n.after(at*.14,()=>t.sparkle(B.g.position.clone().add(it(ht(-.5,.5),ht(.6,2),.4)),6));n.snd("gift")},music(B){B.play=B.play>0?0:16,n.snd("tap")},rock(B){B.rock=5,n.snd("giggle",700)},chest(B){n.snd("open"),n.kinds.forEach((at,J)=>n.after(.2+J*.06,()=>t.burst(t.T.star,B.g.position.clone().setY(.7),4,{c:[16765788,16777215],s:.14,sp:1.2,up:2.6,g:-3,life:1})))}};for(let B=0;B<14;B++)n.taps.push({r:.6,when:()=>n.U.uRoom.value>.5&&w[B]&&!w[B].d.flat,p:()=>w[B].g.position.clone().setY(w[B].d.at==="floor"?.5:w[B].g.position.y),do(){let at=w[B],J=()=>{at.wob=1,n.snd("put"),K[at.d.use]?K[at.d.use](at):n.foxes.forEach(yt=>yt.happy=1.1)};if(at.d.at==="floor"){let yt=Math.atan2(n.lead.pos.x-at.g.position.x,n.lead.pos.z-at.g.position.z),N=(at.d.r||.5)+.75,C=h(at.g.position.x+Math.sin(yt)*N,at.g.position.z+Math.cos(yt)*N,.5);n.goal={x:C[0],z:C[1],then:J}}else J()}});let st=it(r-2.95,0,-2.55);n.spots.push({id:"bed",icon:"zz",label:"Torkuille",r:2.3,p:()=>st.clone().setY(1),do(){let B=0,at=[[-.6,.22,.9],[.5,-.34,-.6]],J=n.foxes.map(yt=>yt.pos.clone());n.start({id:"nap",update(yt){B+=yt,n.foxes.forEach((N,C)=>{let[q,k,ct]=at[C],xt=It(0,.7,B-C*.12);N.pos.set(Ft(J[C].x,st.x+q,xt),Ft(0,.42,xt)+Math.sin(xt*Math.PI)*.6,Ft(J[C].z,st.z+k,xt)),N.yaw=Ze(N.yaw,.62+ct,5,yt),N.speed=0,N.vel.set(0,0,0),B>.9+C*.3&&N.set("sleep"),B>2&&(N.zt=(N.zt||0)-yt)<0&&(N.zt=1.6,n.zzz(N,.9))}),n.joy.on&&B>1.2&&n.stop()},tap(){B>1.2&&n.stop()},stop(){n.foxes.forEach((yt,N)=>{let C=h(st.x+1.6+N*1.1,st.z+1.4,.5);n.place(yt,C[0],C[1],.4),yt.play(N?"yawn":"shake",1)})},cam(yt){n.orbit(yt,st.x+.2,0,st.z,.22,5,2.4,.7),yt.f=Ft(40,50,n.portrait()),yt.k=2}})}});let ut=e.den,Ut=null,ot=()=>{let B=n.lead.pos;Ut=null,n.travel(()=>{n.yawOut=n.camYaw,n.place(n.lead,r-2.6,.2,.9),n.place(n.mate,r-3.3,1.2,.9),n.season>.5&&e.trail.fade(0),b(),n.after(.9,()=>n.find("koti",()=>it(r-1,1.1,0),3))}),n.snd("open")},Nt=()=>n.travel(()=>{n.place(n.lead,ut.x-.1,ut.z+2.2,0),n.place(n.mate,ut.x+1.4,ut.z+2.4,0),n.camYaw=.1});n.enterDen=ot,n.leaveDen=Nt,n.homeKey=()=>{!n.started||n.lock||n.swap||n.act&&!n.act.swap||(n.act&&n.stop(),n.U.uRoom.value>.5?Nt():ot())};let Ot=null;n.spots.push({id:"door",icon:"home",label:"Pes\xE4\xE4n",r:3,p:()=>it(ut.x,ut.y+1,ut.z+.4),do:ot},{id:"exit",icon:"out",label:"Ulos",r:2.4,p:()=>it(M.p.x+.5,1.2,M.p.z+.1),do:Nt}),n.newDecor=()=>{};let kt=0,bt=0;return{id:"den",update(B){let at=le.uRoom.value>.5;if(at!==Ot&&(Ot=at,n.ui.homeB.innerHTML=n.ui.icon(at?"out":"home"),at&&b()),!at){n.season>.5&&Math.hypot(ut.x-n.lead.pos.x,ut.z-n.lead.pos.z)<26&&(kt-=B)<0&&(kt=.35,t.put({t:t.T.puff,p:e.chimney.clone(),v:it(.12,.55,0),s:.18,s2:.6,life:3.2,a:.28,add:.1,c:Dt(14213876),wob:.4}));return}let J=ii(r,1,0);M.o=oe(M.o??(J>.5?0:1),J>.5?0:1,2.4,B),M.leaf.rotation.y=-M.o*1.9;let yt=J*(.85+.15*Math.sin(le.uTime.value*9)*Math.sin(le.uTime.value*5.3));le.uFire.value.set(n.hearth.x-.3,1,n.hearth.z+.6,.12+yt*1.15),n.near={fire:J},Math.random()<B*(2+26*J)&&t.put({t:t.T.puff,p:n.hearth.clone().add(it(ht(-.24,.24),ht(-.12,0),ht(-.08,.1))),v:it(ht(-.1,.1),ht(.7,1.3),0),s:ht(.14,.24),s2:.03,c:Dt(Ie([16747050,16758858,16734748])),life:ht(.35,.7),add:1,a:.9}),Math.random()<B*2*J&&t.put({t:t.T.glow,p:n.hearth.clone(),v:it(ht(-.3,.3),1.2,.2),s:.04,c:Dt(16760928),life:1.2,wob:1});for(let C of w){C.pop=Math.max(0,(C.pop||0)-B*2),C.wob=Math.max(0,(C.wob||0)-B);let q=1+Math.sin(C.pop*Math.PI*2)*.12*C.pop;if(C.g.scale.set(1/Math.sqrt(q),q,1/Math.sqrt(q)),g(C),S(C)&&(C.g.rotation.z=Math.sin(le.uTime.value*1.1+C.s.x)*.04+Math.sin(C.wob*11)*.22*C.wob),C.d.at==="air"&&(C.g.rotation.y+=Math.sin(le.uTime.value*.4)*.5),C.rock>0?(C.rock-=B,C.g.rotation.x=Math.sin(C.rock*5)*.22*Math.min(1,C.rock)):C.g.rotation.x=0,C.play>0&&(C.play-=B,(bt-=B)<0&&(bt=.42,n.snd("tune"),t.put({t:t.T.note,p:C.g.position.clone().add(it(.2,1.1,.2)),v:it(ht(-.2,.4),.7,0),s:.13,c:Dt(Ie([16765788,16751312,10475775])),life:1.6,add:.1,wob:1}),Math.random()<.3))){let k=Ie(n.foxes);!k.act&&k.speed<.3&&k.play(Ie(["hop","spin","nod"]),.8)}}let N=T;if(O.classList.toggle("on",!!N&&n.decorating),N&&n.decorating){let C=N.g.position.clone();C.y+=N.d.at==="floor"?N.d.flat?.3:1.4:.55;let q=n.toScreen(C);O.style.transform=`translate(${Wt(q.x-61,8,innerWidth-130).toFixed(1)}px,${Wt(q.y-66,8,innerHeight-300).toFixed(1)}px)`,O.firstChild.style.display=N.d.at==="wall"?"none":""}}}};var uc=class{init(){this.g=new He,this.pos=it(),this.vel=it(),this.yaw=this.pyaw=0,this.speed=0,this.phase=0,this.pose="stand",this.P={},this.t=Math.random()*9,this.act=null,this.blink=1,this.lid=0,this.joy=0,this.happy=0,this.look=it(),this.lookW=0,this.hy=this.hp=0,this.drowsy=0,this.vis=1,this.sp={a:new Ln(90,8),b:new Ln(70,6),e:new Ln(170,11),sq:new Ln(240,15)},this.twitch=2}play(t,e,i){this.act={n:t,t:0,d:e,cb:i}}set(t){this.pose=t}damped(t,e,i=6){let s=this.P;for(let r in t)s[r]=s[r]===void 0?t[r]:oe(s[r],t[r],i,e);return s}gaze(t){let e=0,i=0,s=this.lookW;if(s>.01){let r=this.look.x-this.pos.x,o=this.look.z-this.pos.z;e=Wt(ni(Math.atan2(r,o)-this.yaw),-.9,.9)*s,i=Wt(-Math.atan2(this.look.y-this.pos.y-this.headH,Math.hypot(r,o)),-.6,.4)*s}this.hy=oe(this.hy,e+Math.sin(this.t*.6)*.09,6,t),this.hp=oe(this.hp,i,6,t)}face(t,e,i){(this.blink-=t)<0&&(this.blink=ht(1.6,4.5)),e=Math.max(e,this.drowsy*(.45+.12*Math.sin(this.t*1.3)));let s=this.blink<.13;this.lid=oe(this.lid,Math.max(e,s?1.05:0),s?38:9,t),this.joy=oe(this.joy,i,12,t);let r=Math.floor(this.t*.8),o=Oe(r,5)*.16,a=Oe(r,8)*.1;this.eyes.forEach(l=>{let c=l.material.uniforms;c.uLid.value=Math.min(1,this.lid),c.uJoy.value=this.joy,c.uLook.value.x=oe(c.uLook.value.x,Wt(this.hy*.15+o,-.3,.3),16,t),c.uLook.value.y=oe(c.uLook.value.y,a,16,t)})}parts(t,e,i,s,r){let o=this.b.head,a=u=>(u.position.sub(it(...e)),o.add(u),u),l=Dt,c=(u,x,m)=>{let y=2;for(let b=0;b<90;b++)y-=Dn(t,u,x,y)*.7;return y};this.eyes=[1,-1].map(u=>{let x=rc(i.r,l(s.irisA),l(s.irisB),l(s.lid),this.uN,i.pup||.8);return x.position.set(i.x*u,i.y,c(i.x,i.y)-i.r*i.in),x.rotation.set(i.rx||-.04,i.ry*u,0),x.scale.z=.78,a(x)});let f=c(0,s.nose[0]),d=Vs(new je(s.nose[1],16,12),l(789004),this.uN);d.scale.set(1.15,.9,.85),d.position.set(0,s.nose[0],f),a(d);let h=s.mouth,p=s.mr;for(let u of[1,-1])a(Vs(Lr(t,[[0,h[0]+h[2]*1.2],[0,h[0]],[h[1]*.3*u,h[0]-h[2]*.8],[h[1]*.7*u,h[0]-h[2]*.6],[h[1]*u,h[0]+h[2]*.4]],p),l(1313804),this.uN));if(r)for(let u of[1,-1])for(let x of[.03,-.03])a(Vs(new mi(new Yi(it(r[0]*u,r[1]+x*.5,f-.06),it((r[0]+.12)*u,r[1]+x,f-.06),it((r[0]+.24)*u,r[1]+x*2.2-.02,f-.12)),7,.0026,4),l(1313804),this.uN))}finish(t,e,i,s){let r=this.sp.sq.step(i,t);this.g.position.set(this.pos.x,this.pos.y+e,this.pos.z),this.g.rotation.y=this.yaw+(this.spin||0),this.g.scale.set(s*(1-r*.5),s*(1+r),s*(1-r*.5));let o=this.p.mat.uniforms.uLag.value;o.x=oe(o.x,-this.vel.x*.2,9,t),o.z=oe(o.z,-this.vel.z*.2,9,t),o.y=oe(o.y,-e*.8,9,t)}},xp=[{n:"hips",p:[0,.24,-.02]},{n:"chest",parent:0,p:[0,.44,0]},{n:"head",parent:1,p:[0,.66,.04]},{n:"al",parent:1,p:[.155,.55,.08]},{n:"ar",parent:1,p:[-.155,.55,.08]},{n:"ll",parent:0,p:[.17,.2,0]},{n:"lr",parent:0,p:[-.17,.2,0]},{n:"t1",parent:0,p:[0,.14,-.2]},{n:"t2",parent:7,p:[0,.3,-.44]},{n:"t3",parent:8,p:[0,.62,-.52]},{n:"t4",parent:9,p:[0,.92,-.46]}],vp=[{b:0,e:[0,.27,0],r:[.235,.25,.235],k:.1},{b:1,e:[0,.47,.035],r:[.185,.21,.175],k:.14},...[1,-1].flatMap(n=>[{b:n>0?3:4,p:[.155*n,.54,.09],q:[.115*n,.42,.25],r1:.068,r2:.05,k:.05},{b:n>0?5:6,e:[.185*n,.19,.05],r:[.105,.155,.165],k:.05},{b:n>0?5:6,e:[.175*n,.05,.17],r:[.075,.05,.14],k:.04}]),{b:7,p:[0,.14,-.2],q:[0,.3,-.44],r1:.08,r2:.15,k:.06},{b:8,p:[0,.3,-.44],q:[0,.62,-.52],r1:.15,r2:.195,k:.06},{b:9,p:[0,.62,-.52],q:[0,.92,-.46],r1:.195,r2:.19,k:.06},{b:10,p:[0,.92,-.46],q:[0,1.04,-.62],r1:.19,r2:.09,k:.08},{b:2,e:[0,.84,.085],r:[.285,.245,.25],k:.05,wk:34},{b:2,e:[.12,.765,.17],r:[.14,.12,.15],k:.08,wk:34},{b:2,e:[-.12,.765,.17],r:[.14,.12,.15],k:.08,wk:34},{b:2,e:[0,.765,.315],r:[.085,.068,.09],k:.06,wk:34}],fc=class extends uc{constructor(){super(),this.init(),this.headH=.85*.95;let t=Dt(14243356),e=Dt(11024912),i=Dt(16773598),s=Dt(15775642),r=Dt(2758418),o=vp.slice(-4),a=(f,d,h,p)=>{let u=Oe(f*26,d*26+h*21)*.02,x=t.clone(),m=Math.abs(f),y=.05,b=[0,-.5,-.5];if(h<-.2){let M=It(0,.16,m+u);x.lerp(e,.55*(1-M)),y=.135,b=[f*2.2,.6,-.35],d>.95&&(y=.11)}else if(Dn(o,f,d,h)<.012&&d>.62){let M=It(.8,.765,d-m*.12+u)*It(0,.1,h);x.lerp(i,M),x.lerp(e,.35*It(.12,0,m)*It(.8,.95,d)),y=Ft(.048,.016,It(.24,.31,h)),b=[f*1.2,-.1,-.8],Math.hypot(m-.135,d-.855)<.105&&h>.1&&(y=.01)}else{let M=It(.135,.1,m+u)*It(.02,.12,h);x.lerp(i,M),(d<.11||d<.5&&h>.22)&&x.lerp(e,.6)}return{c:x,len:y,comb:b}},l=f=>Ho({at:[.155*f,1.02,.05],h:.2,w:.078,tilt:-.05,yaw:.3*f,roll:-.24*f,back:e,inner:s,bone:2,fur:.1,thick:.02}),c=this.p=ko({joints:xp,prims:vp,lo:[-.38,-.04,-.78],hi:[.38,1.18,.46],cell:.03,paint:a,extra:[l(1),l(-1)],freq:4.2,shells:14,tip:void 0});this.g.add(c.mesh),this.b=c.bones,this.uN=c.uN,this.parts(o,xp[2].p,{x:.135,y:.855,r:.092,in:.22,ry:.42,pup:.84},{irisA:9062938,irisB:4858376,lid:14243356,nose:[.795,.026],mouth:[.742,.05,.016],mr:.0045},[.07,.765])}update(t){this.t+=t;let e=Math.sin,i=this.t,s=this.b,r=this.pose,o=r==="sleep"?{hy:-.07,hp:.3,cp:.55,hd:.52,arm:-.2,t1:.55,t2:.75,t3:.8,t4:.55,tw:.25}:r==="four"?{hy:-.03,hp:.55,cp:.5,hd:-.95,arm:.75,t1:-.9,t2:.15,t3:.1,t4:0,tw:0}:{hy:0,hp:0,cp:0,hd:0,arm:0,t1:0,t2:0,t3:0,t4:0,tw:0},a=It(.05,.5,this.speed);r!=="sleep"&&a>.3&&Object.assign(o,{hp:.55,cp:.45,hd:-.88,arm:.6,t1:-.75,t2:.1,hy:-.03});let l=this.damped(o,t,r==="sleep"?3:7);this.phase+=this.speed*t*5.2;let f=Math.max(0,e(this.phase))*.17*a,d=(e(this.phase)*.12-.05)*a,h=0,p=0,u=0,x=0,m=r==="sleep"?1:0,y=this.happy>0?1:0,b=0;this.happy=Math.max(0,this.happy-t),this.spin=0;let M=this.act;if(M){M.t+=t;let X=Wt(M.t/M.d),F=e(Math.PI*X);M.n==="hop"&&(f+=4*X*(1-X)*.32,d+=X<.15||X>.9?-.12:.06),M.n==="yawn"&&(u=-.4*F,m=Math.max(m,1.1*F),p=-1.2*F,b=-1.2*F),M.n==="wave"&&(p=-2.3*Math.min(1,F*2.4)+e(M.t*15)*.35*F),M.n==="count"&&(u=.28*F+e(M.t*6)*.06,b=e(M.t*9)*.4*F),M.n==="spin"&&(this.spin=X*X*(3-2*X)*ee,f+=4*X*(1-X)*.4,y=1),M.n==="stretch"&&(d+=.12*F,u=-.3*F,p=b=-2.2*F,m=Math.max(m,.9*F)),M.n==="huh"&&(x=.35*F),X>=1&&(this.act=null,M.cb&&M.cb())}this.gaze(t);let _=e(i*(r==="sleep"?1.3:2.6))*(r==="sleep"?.035:.015),w=r==="stand"&&a<.1&&!M?Math.max(0,e(i*.7))*e(i*19)*.05:0,S=X=>s[X].userData.o;s.hips.position.y=S("hips").y+l.hy,s.hips.rotation.set(l.hp+e(this.phase+.6)*.2*a,0,0),s.chest.rotation.set(l.cp,0,0),s.chest.scale.setScalar(1+_);let g=r==="sleep"?0:1;s.head.rotation.set(l.hd+u+this.hp*g+w,this.hy*g+l.tw,x+e(i*.9)*.03,"YXZ"),s.al.rotation.set(l.arm+p+w*2+e(this.phase)*.6*a,0,p*-.25),s.ar.rotation.set(l.arm+b+w*2+e(this.phase+.4)*.6*a,0,b*.25);let v=e(this.phase+2.6)*.6*a;s.ll.rotation.x=v-l.hp*.8,s.lr.rotation.x=v-l.hp*.8,(this.twitch-=t)<0&&(this.twitch=ht(1.5,4));let R=this.twitch<.3?e(this.twitch*42)*.16*g:0,T=this.sp.a.step(-f*2.2+R,t),O=this.sp.b.step(e(i*1.5)*.07+Wt(-ni(this.yaw-this.pyaw)/Math.max(t,.001)*.05,-.5,.5),t);this.pyaw=this.yaw,s.t1.rotation.set(l.t1+T,O,0),s.t2.rotation.set(l.t2+T*.8,O*.7,O*.4),s.t3.rotation.set(l.t3+T*.6+_*1.4,0,O*.5),s.t4.rotation.set(l.t4+T*.5,0,O*.6),this.face(t,m,y),this.finish(t,f,d,.98)}},yp=[{n:"body",p:[0,.28,-.05]},{n:"head",parent:0,p:[0,.3,.2]},{n:"fl",parent:0,p:[.17,.13,.2]},{n:"fr",parent:0,p:[-.17,.13,.2]},{n:"hl",parent:0,p:[.19,.13,-.22]},{n:"hr",parent:0,p:[-.19,.13,-.22]}],_p=[{b:0,e:[0,.345,-.09],r:[.375,.325,.41],k:.1},...[[2,.17,.24],[3,-.17,.24],[4,.19,-.2],[5,-.19,-.2]].map(([n,t,e])=>({b:n,e:[t,.065,e],r:[.085,.068,.115],k:.06})),{b:1,e:[0,.335,.27],r:[.265,.245,.22],k:.08,wk:26},{b:1,e:[.11,.265,.36],r:[.14,.12,.13],k:.08,wk:26},{b:1,e:[-.11,.265,.36],r:[.14,.12,.13],k:.08,wk:26},{b:1,e:[0,.265,.5],r:[.092,.078,.13],k:.08,wk:26}],dc=class extends uc{constructor(){super(),this.init(),this.headH=.4;let t=Dt(15913898),e=Dt(4927266),i=Dt(9067068),s=Dt(15772064),r=_p.slice(-4),o=(c,f,d,h)=>{let p=Oe(c*24,f*24+d*19)*.025,u=Math.abs(c),x=d-.3+Math.max(0,.34-f)*.9+u*.35-Math.max(0,f-.42)*.9,m=It(.02,-.04,x+p)*It(.09,.17,f+p),y=t.clone(),b=.028,M=[c,-.2,-.8];return f<.1&&y.lerp(i,.75),d>.46&&(b=.012),Math.hypot(u-.125,f-.375)<.11&&d>.3&&(b=.008),y.lerp(e,m),m>.4&&(b=.155,M=[c*.5,.25,-.75]),{c:y,len:b,comb:M}},a=c=>Ho({at:[.205*c,.5,.27],h:.13,w:.075,tilt:-.1,yaw:.4*c,roll:-.5*c,back:i,inner:s,bone:1,fur:.012,thick:.018}),l=this.p=ko({joints:yp,prims:_p,lo:[-.46,-.05,-.58],hi:[.46,.76,.72],cell:.032,paint:o,extra:[a(1),a(-1)],freq:2.7,spike:.72,shells:18,tip:Dt(16178356)});this.g.add(l.mesh),this.b=l.bones,this.uN=l.uN,this.parts(r,yp[1].p,{x:.128,y:.372,r:.088,in:.25,ry:.36,pup:.85},{irisA:8014378,irisB:3808268,lid:15913898,nose:[.3,.036],mouth:[.236,.055,.016],mr:.0048})}update(t){this.t+=t;let e=Math.sin,i=this.t,s=this.b,r=this.pose==="sleep",o=this.damped(r?{by:-.05,bx:.1,hd:.85,hz:-.17,hyy:-.05,ft:0}:{by:0,bx:0,hd:0,hz:0,hyy:0,ft:1},t,r?2.6:8),a=It(.04,.4,this.speed);this.phase+=this.speed*t*10.5;let l=this.phase,c=Math.abs(e(l))*.025*a,f=0,d=0,h=0,p=r?1:0,u=this.happy>0?1:0,x=0;this.happy=Math.max(0,this.happy-t),this.spin=0;let m=this.act;if(m){m.t+=t;let _=Wt(m.t/m.d),w=e(Math.PI*_);m.n==="hop"&&(c+=4*_*(1-_)*.2,f+=_<.15||_>.9?-.12:.06),m.n==="yawn"&&(d=-.42*w,p=Math.max(p,1.1*w)),m.n==="sniff"&&(d=.22*w+e(m.t*17)*.05,h=e(m.t*3)*.1),m.n==="stretch"&&(f+=.1*w,x=-.16*w,d=-.25*w,p=Math.max(p,.8*w)),m.n==="nose"&&(d=e(m.t*26)*.06*w),m.n==="huh"&&(h=.3*w),m.n==="spin"&&(this.spin=_*_*(3-2*_)*ee,c+=4*_*(1-_)*.25,u=1),_>=1&&(this.act=null,m.cb&&m.cb())}this.gaze(t);let y=e(i*(r?1.25:2.3))*(r?.035:.012),b=r?0:1;s.body.position.y=s.body.userData.o.y+o.by,s.body.rotation.set(o.bx+x+y*.4,e(l)*.05*a,e(l)*.1*a),s.body.scale.setScalar(1+y);let M=s.head.userData.o;s.head.position.set(M.x,M.y+o.hyy,M.z+o.hz),s.head.rotation.set(o.hd+d+this.hp*b+e(l*2)*.04*a,this.hy*b,h,"YXZ"),[["fl",0],["fr",Math.PI],["hl",Math.PI],["hr",0]].forEach(([_,w])=>{s[_].rotation.x=e(l+w)*.6*a}),this.p.mat.uniforms.uFluff.value=1+(r?.1:0)+y,this.face(t,p,u),this.finish(t,c,f,1)}};var Mp=async n=>{let{F:t,W:e}=n,i=()=>new Promise(c=>setTimeout(c,0));n.memory("orava",{t:"Tammen orava",icon:"gift",h:"Joku kipitt\xE4\xE4 ison tammen juurella."}),n.memory("siili",{t:"L\xE4mmin siili",icon:"sun",h:"Lehtikasa tuhisee talvella."}),await i();let s=(c,f,d)=>{for(let h=0;h<12;h++){let p=ht(ee),u=ht(d*.3,d),x=n.free(c+Math.cos(p)*u,f+Math.sin(p)*u,.4);if(Sn(x[0],x[1])<.05)return x}return[c,f]},r=c=>c.pos.clone().setY(c.pos.y+.1),o=new Wo(new fc,{G:n,likes:"both",home:{x:e.hollow.x,z:e.hollow.z,yaw:Math.atan2(-.8,.6)},speed:4.2,voice:1500,headUp:.8,acts:function*(c){let f=c.c,d=n.lead.pos;if(Math.hypot(d.x-f.pos.x,d.z-f.pos.z)<11&&Math.random()<.5){let p=ht(ee);yield{go:s(d.x+Math.cos(p)*1.8,d.z+Math.sin(p)*1.8,.4),max:4},yield{act:"hop",d:.5,face:Math.atan2(d.x-f.pos.x,d.z-f.pos.z),on:()=>n.snd("squeak",1500)},yield{go:s(Jt.oak.x,Jt.oak.z,6),v:5.4,max:5}}else yield{go:s(Jt.oak.x,Jt.oak.z,7),max:6},yield{act:"dig",d:1.4,on:()=>t.burst(t.T.puff,r(f),6,{c:[n.season>.5?16777215:10119746],s:.1,sp:1,up:1.2,g:-4,life:.5,add:0,a:.8})},yield{act:"nod",d:.7};yield{wait:ht(.4,1.6)}}});await i();let a=new Wo(new dc,{G:n,likes:"summer",home:{x:Jt.nest.x,z:Jt.nest.z,yaw:.7},speed:1.2,voice:900,headUp:.5,acts:function*(c){let f=c.c;yield{go:s(Jt.nest.x+1.5,Jt.nest.z+1.5,4.5),max:8},yield{act:"sniff",d:1.3},yield{wait:ht(.5,2)}}}),l=[o,a];n.scene.add(o.c.g,a.c.g),n.animals=l;for(let c of l)n.taps.push({r:.5,when:()=>c.c.g.visible,p:()=>c.c.pos.clone().setY(c.c.pos.y+.5),do(){let f=c.c,d=Math.atan2(n.lead.pos.x-f.pos.x,n.lead.pos.z-f.pos.z);n.goal={x:f.pos.x+Math.sin(d)*1.2,z:f.pos.z+Math.cos(d)*1.2,then(){if(n.lead.play("nod",.8),!c.awake){n.zzz(f,.6),n.lead.happy=1;return}f.yaw=Math.atan2(n.lead.pos.x-f.pos.x,n.lead.pos.z-f.pos.z),c.then((function*(){yield{act:c===o?"hop":"huh",d:.6,face:f.yaw,on:()=>{n.snd("squeak",c.voice),t.hearts(r(f).setY(f.pos.y+1.1),3)}},yield{wait:.8,face:f.yaw}})()),!(c===a&&n.season>.5)&&n.find(c===o?"orava":"siili",()=>r(f).setY(f.pos.y+.5),1.3,.4)}}}});return{id:"animals",update(c){if(n.lead.pos.x<100)for(let f of l)f.update(c);else for(let f of l)f.c.g.visible=!1}}};var bp=n=>{let{F:t,W:e}=n,i=0;return{id:"ambient",update(s){let r=n.lead.pos;if(r.x>100)return;let o=Math.hypot(r.x-Jt.fall.x,r.z-Jt.fall.z),a=n.season<.5;n.near={fall:a?It(26,5,o):0,sea:a?It(16,0,Mn(r.x,r.z)):0,water:a?It(6,0,bn(r.x,r.z))*.5:0},a&&o<30&&(i-=s)<0&&(i=.05,t.put({t:t.T.puff,p:it(17+ht(-2.6,2.6),ye+.15,-22.1+ht(.8)),v:it(ht(-.5,.5),ht(.4,1.5),ht(.3,1.1)),s:ht(.2,.4),s2:.8,life:ht(.8,1.4),a:.28,add:.3,c:n.C.white}),Math.random()<.2&&e.ripple(17+ht(-2.4,2.4),-21.2,.5))}}};var Sp=[lp,gp,cp,hp,up,mp,Mp,bp];var au="fox:2",ou=new URLSearchParams(location.search).has("dev"),wp;try{wp=JSON.parse(localStorage.getItem(au)),localStorage.removeItem("fox:1")}catch{}var W=window.G_={save:Object.assign({f:{},bag:{},own:{},pl:{},mute:!1,tut:0},wp||{}),A:vs,U:le,season:0,idle:0,swap:null,goal:null,act:null,timers:[],plays:[],spots:[],taps:[],mods:[],memories:new Map,started:!1,lock:!0,C:{drop:Dt(14677247),white:Dt(16777215)},side:1};W.store=()=>{try{localStorage.setItem(au,JSON.stringify(W.save))}catch{}};W.reset=()=>{W.store=()=>{};try{localStorage.removeItem(au)}catch{}location.reload()};var Br=()=>new Promise(n=>setTimeout(n,0));async function My(){var yt;let n=document.getElementById("l"),t=Pd(ou);if(!t){n.innerHTML="<p>T\xE4m\xE4 laite ei valitettavasti jaksa piirt\xE4\xE4 mets\xE4\xE4.</p>";return}t.domElement.id="c",document.body.prepend(t.domElement),await Br();let e=performance.now(),i=W.marks=[],s=N=>i.push([N,Math.round(performance.now()-e)]),r=Math.min(screen.width,screen.height)<700,o={ring:150,inner:95,grass:r?62e3:8e4,flowers:1300,motes:300},a=W.scene=new Pi,l=W.camera=new yn(50,1,.15,240);W.R=t,le.uWaveN.value.set(0,0,0);let c=W.W=Od(a,t,o);s("maa"),await Br();let f=W.F=zd(a,c,o);await Br();let d=W.paavo=new Nr("paavo");await Br();let h=W.pomppu=new Nr("pomppu");await Br(),W.lead=d,W.mate=h;let p=W.foxes=[d,h];a.add(d.g,h.g),s("ketut"),W.snd=(N,C)=>vs.play(N,C);let u=W.ui=jd(W);W.after=(N,C)=>W.timers.push({t:N,f:C}),W.sleep=N=>new Promise(C=>W.after(N,C)),W.emote=(N,C,q=1.8)=>u.emote(N,C,q),W.zzz=(N,C)=>{N.pos.distanceTo(W.lead.pos)<13&&f.put({t:f.T.z,p:N.pos.clone().add(it(.1,C,.1)),v:it(.16,.42,0),s:.07,s2:.15,c:Dt(14674431),life:2.3,a:.85,add:.2,wob:.5})},W.free=(N,C,q=.62)=>{for(let k=0;k<3;k++)for(let ct of ps(N,C)){let xt=N-ct.x,_t=C-ct.z,Rt=Math.hypot(xt,_t)||.01,Ct=ct.r+q;Rt<Ct&&(N=ct.x+xt/Rt*Ct,C=ct.z+_t/Rt*Ct)}return[N,C]},W.splash=(N,C,q=1)=>{c.ripple(N,C,q),W.snd("splash"),f.burst(f.T.drop,it(N,ye+.15,C),Math.round(20*q),{c:[14677247,16777215],s:.06,sp:2*q,up:4.2*q,g:-9,life:.9,add:.3}),f.burst(f.T.puff,it(N,ye+.1,C),6,{c:[16777215],s:.28*q,sp:1.6,up:.8,life:.6,add:.2,a:.5})},W.place=(N,C,q,k)=>{N.pos.set(C,ms(C,q),q),N.vel.set(0,0,0),N.speed=0,k!==void 0&&(N.yaw=N.pyaw=k),N.medium=void 0},W.travel=N=>{W.traveling||(W.traveling=!0,W.lock=!0,W.goal=null,u.iris(()=>{N(),W.goal=W.spot=null,W.swap=null,W.cutCam(),W.lock=!1,W.traveling=!1}))},W.pet=N=>{N.happy=1.6,N.wag=2.2,N.play(Ie(["hop","spin","nod"]),.8),f.hearts(N.pos.clone().setY(N.pos.y+1.7),5),W.snd("love",N===d?1:1.25)},W.start=N=>(W.act&&W.stop(),W.act=N,W.goal=W.spot=null,u.mode("busy",!N.quiet),N),W.stop=()=>{var C;let N=W.act;if(N){W.act=null,(C=N.stop)==null||C.call(N),u.mode("busy",!1);for(let q of p)q.set("stand"),q.tumble=0,q.free=!1}},W.startPlay=N=>{!W.act&&!W.lock&&!W.swap&&N.do()},W.nAt=(N,C)=>ii(N,Xt(N,C)+.3,C),W.memory=(N,C)=>W.memories.set(N,{id:N,...C}),W.find=(N,C,q=1.2,k=.55)=>W.save.f[N]||!W.memories.has(N)?!1:(W.save.f[N]={},W.store(),W.snd("find"),navigator.vibrate&&navigator.vibrate([25,50,25]),W.after(k,()=>{W.shot={d:W.memories.get(N),p:C,r:q}}),!0);let x=document.createElement("canvas");x.width=x.height=256;let m=x.getContext("2d");function y(){let N=W.shot;W.shot=null;let C=t.domElement,q=C.width,k=C.height,ct=q/2,xt=k*.5,_t=Math.min(q,k)*.96,Rt=N.p&&N.p();if(Rt){let z=Rt.clone().project(l),H=l.position.distanceTo(Rt);ct=(z.x*.5+.5)*q,xt=(.5-z.y*.5)*k,_t=Wt(N.r*2.5/(H*Math.tan(l.fov*Math.PI/360))*k*.5,k*.12,Math.min(q,k))}ct=Wt(ct,_t/2,q-_t/2),xt=Wt(xt,_t/2,k-_t/2);let Ct=null;try{m.drawImage(C,ct-_t/2,xt-_t/2,_t,_t,0,0,256,256),Ct=x.toDataURL("image/jpeg",.82)}catch{}W.save.f[N.d.id]={i:Ct},W.store(),u.found(N.d,Ct)}let b=()=>d.pos.clone().add(h.pos).multiplyScalar(.5).setY(Math.max(d.pos.y,h.pos.y)+.8);W.both=b;let M={on:!1,t:0},_={r:0,n:1,hold:0};W.setSeason=(N,C,q=.4)=>{let k=le.uWave.value,ct=le.uWaveN.value;ct.x=W.season,ct.y=N,ct.z=1,k.set(C.x,C.y,C.z,q),M.on=!0,M.t=0,M.r0=q,W.season=N,_.r=0,_.hold=.95,W.snd("swap",N),N||W.after(2.2,()=>{W.season<.5&&c.trail.clear()}),W.mods.forEach(xt=>{var _t;return(_t=xt.season)==null?void 0:_t.call(xt,N)})};let w=()=>W.lead.medium===1||W.lock||W.act&&!W.act.swap;W.swapFox=()=>{if(!W.started||W.lock||W.swap||M.on&&M.t<1||W.paused)return;let N=W.lead,C=W.mate;if(u.plays(!1),N.medium===1){N.play("no",.8),W.emote(N,"shore",2.2),W.snd("dull",2),(W.save.wet=(W.save.wet||0)+1)<4&&u.hint("Uidaan ensin rannalle, sitten voi vaihtaa",4200);return}if(W.act){if(!W.act.swap)return;let Rt=1-W.season;W.lead=C,W.mate=N,W.setSeason(Rt,C.pos.clone().setY(C.pos.y+.5)),W.act.swap(Rt),W.drawSwap(),C.wag=1.6;return}W.swap=C,W.goal=null,W.spot=null,u.swap.classList.remove("call"),C.set("stand"),N.set("stand"),W.snd("hop");let q=C.pos.clone(),k=Math.sin(W.camYaw),ct=Math.cos(W.camYaw),xt=_i(N.pos.x,N.pos.z),_t=W.free(N.pos.x+k*1.25,N.pos.z+ct*1.25);xt!=null&&xt.keep&&(_t=xt.keep(_t[0],_t[1],.6)),C.play("hop",.66),C.act.h=1.15,C.hopA=q,C.hopB=it(_t[0],0,_t[1]),C.hopT=0,W.idle=0};function S(N){let C=W.swap;if(!C)return;C.hopT=Math.min(1,C.hopT+N/.62);let q=C.hopT,k=C.hopA,ct=C.hopB;if(C.pos.x=Ft(k.x,ct.x,q),C.pos.z=Ft(k.z,ct.z,q),C.pos.y=Ft(k.y,ms(ct.x,ct.z),q),C.vel.set((ct.x-k.x)*.8,0,(ct.z-k.z)*.8),C.yaw=Ze(C.yaw,Math.atan2(ct.x-k.x,ct.z-k.z),9,N),q>=1){let xt=W.lead;W.lead=C,W.mate=xt,W.swap=null,C.vel.set(0,0,0);let _t=C===h?1:0,Rt=C.pos.clone();Rt.y+=.5,W.setSeason(_t,Rt,Math.max(.4,_.r)),f.burst(_t?f.T.star:f.T.petal,Rt,30,{c:_t?[10470655,15266559,16777215]:[16765040,16751296,16773296,10477658],s:_t?.16:.09,sp:4.2,up:3.4,life:1.3,add:_t?1:.2,g:_t?0:-1.5}),navigator.vibrate&&navigator.vibrate(22),C.wag=1.6,C.happy=.9,W.drawSwap(),W.idle=0,W.store(),W.tutor("swap"),W.find(_t?"talvi":"kesa",b,2.2,1.7)}}W.memory("talvi",{t:"Pomppu toi talven",icon:"snow"}),W.memory("kesa",{t:"Paavo-Poju toi kes\xE4n",icon:"sun"});{let C=new hn(320,320,{samples:4}),q=new Pi,k=new yn(20,1,.1,30),ct=new Uint8Array(25600*16),xt=document.createElement("canvas"),_t=document.createElement("canvas"),Rt=_t.getContext("2d"),Ct=xt.getContext("2d",{willReadFrequently:!0});xt.width=xt.height=320;let z=(H,A)=>{let Q=t.getClearColor(Dt(0)).clone(),nt=t.getClearAlpha();t.setRenderTarget(C),t.setClearColor(H,A),t.clear(),t.render(q,k),t.readRenderTargetPixels(C,0,0,320,320,ct),t.setRenderTarget(null),t.setClearColor(Q,nt);let $=Ct.createImageData(320,320),U=1280;for(let rt=0;rt<320;rt++)$.data.set(ct.subarray((319-rt)*U,(320-rt)*U),rt*U);return $};W.portraitOf=(H,A)=>{H.uN.value=A;let Q=H.g.parent,nt=[H.pos.clone(),H.yaw,H.pose];H.pos.set(0,60,0),H.yaw=H.pyaw=A?-.28:.28,H.set("stand"),H.blink=2;for(let rt=0;rt<40;rt++)H.update(1/60);H.eyes.forEach(rt=>{rt.material.uniforms.uLid.value=0,rt.material.uniforms.uLook.value.set(0,0)}),q.add(H.g),k.fov=19.5,k.updateProjectionMatrix(),k.position.set(0,61.15,5),k.lookAt(0,61.14,0);let $=z(A?2375807:16764782,1);q.remove(H.g),Q&&Q.add(H.g),H.pos.copy(nt[0]),H.yaw=H.pyaw=nt[1],H.set(nt[2]);for(let rt=3;rt<$.data.length;rt+=4)$.data[rt]=255;let U=document.createElement("canvas");return U.width=U.height=320,U.getContext("2d").putImageData($,0,0),U},W.pictureOf=(H,A=.5,Q=112,nt=.32)=>{let $=H.parent,U=[H.position.clone(),H.quaternion.clone(),H.visible,le.uRoom.value,le.uFire.value.clone(),le.uBub.value.w,le.uWaveN.value.clone()];H.position.set(0,0,0),H.visible=!0,le.uRoom.value=1,le.uFire.value.set(3,5,6,.8),le.uBub.value.w=0,le.uWaveN.value.set(0,0,0),q.add(H),H.updateMatrixWorld(!0);let rt=new Rn().setFromObject(H),ft=rt.getCenter(it()),St=rt.getSize(it()).length()/2||.5,P=St/Math.sin(.17)*.92;k.fov=20,k.updateProjectionMatrix(),k.position.set(ft.x+Math.sin(A)*Math.cos(nt)*P,ft.y+Math.sin(nt)*P,ft.z+Math.cos(A)*Math.cos(nt)*P),k.near=.05,k.far=P*3,k.updateProjectionMatrix(),k.lookAt(ft);let E=z(0,0);return q.remove(H),$&&$.add(H),H.position.copy(U[0]),H.quaternion.copy(U[1]),H.visible=U[2],le.uRoom.value=U[3],le.uFire.value.copy(U[4]),le.uBub.value.w=U[5],le.uWaveN.value.copy(U[6]),H.updateMatrixWorld(!0),Ct.putImageData(E,0,0),_t.width=_t.height=Q,Rt.imageSmoothingQuality="high",Rt.drawImage(xt,0,0,Q,Q),k.near=.1,k.far=30,_t.toDataURL("image/png")}}let g={paavo:W.portraitOf(d,0),pomppu:W.portraitOf(h,1)};W.drawSwap=()=>{let N=u.swapC.getContext("2d"),C=W.mate.kind;N.clearRect(0,0,168,168),N.save(),N.beginPath(),N.arc(84,84,76,0,ee),N.clip(),N.drawImage(g[C],0,0,168,168),N.restore(),N.lineWidth=9,N.strokeStyle=C==="pomppu"?"#a9cbff":"#ffe2a0",N.beginPath(),N.arc(84,84,78,0,ee),N.stroke()},W.drawSwap(),s("kuvat"),W.tutor=N=>{let C=W.save;N==="start"&&C.tut===0&&u.hint("Ved\xE4 sormella, niin ketut juoksevat",0),N==="walk"&&C.tut===0&&(C.tut=1,u.hint(null),W.after(5,()=>{C.tut===1&&W.season<.5&&(u.hint("Napauta Pomppua, niin tulee talvi",0),u.swap.classList.add("call"))})),N==="swap"&&(u.hint(null),C.tut<2?(C.tut=2,W.after(7,()=>{C.tut===2&&W.season>.5&&!W.act&&u.hint("Paavo-Poju tuo kes\xE4n takaisin",7e3)})):C.tut===2&&(C.tut=3,W.after(4,()=>{W.act||(u.hint("Tassunapista l\xF6ytyy leikkej\xE4",7e3),u.paw.classList.add("call"),W.after(8,()=>u.paw.classList.remove("call")))}))),W.store()};let v=$d(W,t.domElement,l),R=Jd(W,l);W.footY=ms,W.push=Gs,W.settle=oc;for(let N of Sp){let C=await N(W);C&&W.mods.push(C),await Br()}s("puuhat");let T=3;W.dpr=1;let O=Math.min(devicePixelRatio||1,2);function X(){let N=innerWidth,C=innerHeight;t.setPixelRatio(W.dpr),t.setSize(N,C,!1),W.setAspect(N/C)}addEventListener("resize",X);{W.titleYaw=-.5;let N=Math.sin(W.titleYaw),C=Math.cos(W.titleYaw),q=ms(Jt.sit.x,Jt.sit.z);p.forEach((k,ct)=>{let xt=ct?.64:-.64;k.pos.set(Jt.sit.x+C*xt,q,Jt.sit.z-N*xt),k.yaw=k.pyaw=W.titleYaw+(ct?-.16:.16),k.set("sit")}),le.uWave.value.set(Jt.sit.x+C*400,0,Jt.sit.z-N*400,400),le.uWaveN.value.set(0,1,.55),W.camYaw=W.titleYaw}function F(N){let C=W.lead,q=W.mate;T-=N;for(let k of p){let ct=k===W.swap||k.free||W.act&&!W.act.quiet,xt=k.speed>.35,_t=k.medium===1;if(xt&&(k.faceTo=void 0),!xt&&!ct&&!_t){let A;W.started?k.faceTo!==void 0?A=k.faceTo:W.idle>.8&&(A=W.camYaw+(k===C?-.22:.22)*(W.side||1)*-1):A=W.titleYaw+(k===d?.16:-.16),A!==void 0&&(k.yaw=Ze(k.yaw,A,5,N)),W.started&&W.idle>4&&!W.lock&&k.medium!==2&&k.set("sit")}if(k.lookAt)k.look.copy(k.lookAt),k.lookW=oe(k.lookW,1,6,N);else{let A=k===C?q:C,Q=0;!xt&&Math.sin(le.uTime.value*.45+(k===C?0:2))>.55&&(!W.started||W.idle>1.5)?(k.look.set(A.pos.x,A.pos.y+1.1,A.pos.z),Q=.75):k===q&&xt&&(k.look.set(C.pos.x,C.pos.y+1,C.pos.z),Q=.35),k.lookW=oe(k.lookW,Q,4,N)}let Rt=W.started?k===q&&_.r>.6?_.n:k===C&&!M.on?W.season:ii(k.pos.x,k.pos.y+.5,k.pos.z):k===h?1:0;k.uN.value=oe(k.uN.value,k===d?Rt*.55:Rt,12,N),k.update(N);let Ct=Math.floor(k.phase/Math.PI),z=ii(k.pos.x,k.pos.y+.2,k.pos.z)>.5,H=k.pos.x<100;if(xt&&!_t&&k.medium!==2&&Ct!==k.ph&&!k.tumble){if(k.ph=Ct,k===C&&W.snd(H&&z?"crunch":"step",k===d?.8:1.1),z&&H){let A=(Ct&1?1:-1)*.15,Q=Math.cos(k.yaw),nt=Math.sin(k.yaw);for(let $ of[.22,-.36])c.trail.stamp(k.pos.x+Q*A+nt*$,k.pos.z-nt*A+Q*$,.2,.95,1,k.yaw)}H&&Math.random()<.6&&f.put({t:z?f.T.puff:f.T.petal,p:k.pos.clone().add(it(ht(-.2,.2),.08,ht(-.2,.2))),v:it(ht(-.4,.4),ht(.4,1),ht(-.4,.4)),g:z?-1.2:-1.6,s:z?.1:.04,c:Dt(z?15134975:Ie([16774080,12904554,16762846])),life:z?.6:1,a:z?.7:1,add:z?.2:0,rot:ht(3),vr:2})}if(k.medium===2&&k.ice)for(let A of[.13,-.13]){let Q=Math.cos(k.yaw);c.trail.line(k.ice.x+Q*A,k.ice.z-Math.sin(k.yaw)*A,k.pos.x+Q*A,k.pos.z-Math.sin(k.yaw)*A,.045,.8)}k.ice=k.medium===2&&k.speed>.6?{x:k.pos.x,z:k.pos.z}:null,k.ice&&k===C&&k.speed>1.5&&vs.loop("skate",It(1.5,6,k.speed))}if(T<0&&W.started&&(T=ht(3.5,8),W.idle>1&&!W.act&&!W.lock)){let k=Ie(p);!k.act&&k.medium!==1&&k.play(Ie(k===d?["sniff","shake","yawn","nod"]:["listen","nod","yawn","listen"]),1.4)}}let Z=[["jarvi","J\xE4rvi",(N,C)=>Fi(N,C)<1.2],["putous","Vesiputous",(N,C)=>Math.hypot(N-17,C+20)<5.5],["maki","Pulkkam\xE4ki",(N,C)=>Math.hypot(N+38,C-3)<8],["vuori","Vuoren huippu",(N,C)=>Math.hypot(N-Jt.peak.x,C-Jt.peak.z)<5],["ranta","Ranta",(N,C)=>Mn(N,C)<6&&C>2],["tammi","Iso tammi",(N,C)=>Math.hypot(N-Jt.oak.x,C-Jt.oak.z)<6],["lehto","Salainen lehto",(N,C)=>Math.hypot(N-Jt.grove.x,C-Jt.grove.z)<6.5]],j=0,lt=N=>{if((j-=N)>0||W.act||le.uRoom.value>.5||W.save.tut<2)return;j=.5;let C=W.lead.pos;for(let[q,k,ct]of Z)if(!W.save.pl[q]&&ct(C.x,C.z)){W.save.pl[q]=1,W.store(),u.banner(k),W.snd("place");break}},I=N=>N.at?it(N.pos.x,N.g.position.y+(N.swimW>.5?1.45:1.9),N.pos.z):it(N.pos.x,N.pos.y+(N.tall||1.1),N.pos.z),D=N=>{let C=W.toScreen(N.isVector3?N:I(N));return C.z<1&&C.x>-40&&C.x<innerWidth+40?C:null},V=0;function K(N){var xt;le.uTime.value+=N,v();for(let _t=W.timers.length-1;_t>=0;_t--){let Rt=W.timers[_t];(Rt.t-=N)<=0&&(W.timers.splice(_t,1),Rt.f())}W.started&&(W.act&&W.act.update(N),(!W.act||W.act.quiet)&&(Zd(W,N),S(N)));for(let _t of W.mods)(xt=_t.update)==null||xt.call(_t,N);F(N),lt(N);let C=_i(W.lead.pos.x,W.lead.pos.z);if(le.uRoom.value=C?1:0,u.mode("room",!!C),M.on){M.t+=N;let _t=M.t,Rt=Math.max(0,_t-.85);le.uWave.value.w=M.r0+2.4*_t+11*_t*_t+40*Rt*Rt,le.uWaveN.value.z=It(2.6,1.3,_t),W.waving=!0,_t>2.7&&(M.on=W.waving=!1,le.uWaveN.value.set(W.season,W.season,0),le.uWave.value.w=999)}let q=W.swap||W.mate;_.hold-=N,_.hold<0&&(_.n=1-W.season);let k=_.hold<0&&W.started&&!C&&!(W.act&&!W.act.bubble&&!W.act.quiet)&&!(W.season>.5&&Sn(q.pos.x,q.pos.z)>0)&&!W.noBubble?1.85:0;if(_.r=oe(_.r,k,k?3:7,N),le.uBub.value.set(q.pos.x,q.pos.y+.55,q.pos.z,_.r<.02?0:_.r),le.uBubN.value.set(_.n,It(.1,1,_.r)),f.dome.visible=_.r>.05,W.bub=_,Math.random()<N*8&&_.r>1.2){let _t=ht(ee),Rt=ht(.3,1.5),Ct=_.n>.5;f.put({t:Ct?f.T.star:f.T.petal,p:it(q.pos.x+Math.cos(_t)*Rt,q.pos.y+ht(.4,1.9),q.pos.z+Math.sin(_t)*Rt),v:it(0,Ct?-.35:.15,0),s:Ct?ht(.03,.08):ht(.03,.06),c:Dt(Ct?Ie([15003391,16777215,13623551]):Ie([16768400,16752836])),life:1.6,a:.9,add:Ct?.6:0,wob:.5,vr:1.5})}if(p.forEach((_t,Rt)=>{let Ct=_t.g.position.y-_t.pos.y,z=_t.medium===1;le.uBlob.value[Rt].set(_t.pos.x,_t.pos.z,.62*(1+Ct*.4),z?0:.66/(1+Ct*1.6)),le.uFoot.value[Rt].set(_t.pos.x,_t.pos.z,.7,0)}),f.center.value.set(W.lead.pos.x-Math.sin(W.camYaw)*3,W.lead.pos.y,W.lead.pos.z-Math.cos(W.camYaw)*3),c.update(N),f.update(N),R(N),l.updateMatrixWorld(),c.cull(l),u.swap.classList.toggle("dim",w()),(V-=N)<0){V=0;let _t=[];if(W.started&&!W.act&&!W.lock&&!W.swap)for(let Rt of W.spots){if(Rt.when&&!Rt.when())continue;let Ct=Rt.p(),z=Math.hypot(Ct.x-W.lead.pos.x,Ct.z-W.lead.pos.z);if(z>Rt.r)continue;let H=W.toScreen(Ct);if(H.z<1){for(let A of p){let Q=W.toScreen(I(A));Math.abs(H.x-Q.x)<74&&H.y>Q.y-20&&H.y<Q.y+150&&(H.y=Q.y-46)}_t.push({...Rt,x:H.x,y:H.y,d:z})}}_t.sort((Rt,Ct)=>Rt.d-Ct.d),u.spots(_t.slice(0,2))}u.tick(N,D),vs.tick(N,W)}let st=[2,1.7,1.45,1.2,1],ut=[15,13,11,9,8],Ut=-1,ot=0,Nt=0,Ot=0;W.level=N=>{Ut=Wt(N,0,4),W.dpr=Math.min(O,st[Ut]),Wd(ut[Ut]),c.grass.forEach(C=>C.geometry.instanceCount=Math.round(C.geometry.userData.full*[1,.85,.7,.55,.4][Ut])),X()},W.level(r?1:0);function kt(N){if(ot+=N,++Nt<45)return;let C=ot/Nt;ot=Nt=0,C>20.5&&Ut<4?(W.level(Ut+(C>34?2:1)),Ot=0):C<13&&Ut>0&&++Ot>10&&(W.level(Ut-1),Ot=0)}let bt=0,B=()=>{t.render(a,l),W.shot&&y()};function at(N){if(requestAnimationFrame(at),document.hidden){bt=0;return}let C=bt?N-bt:16;bt=N,!W.paused&&(C<200&&kt(C),K(Math.min(.05,C/1e3)),B())}W.info=()=>[t.info.render.triangles,t.info.render.calls],W.debug={step:K,draw:B,frames(N,C=1/30){for(let q=0;q<N;q++)K(C);B()},cam:l,scene:a,R:t,wave:M,bub:_},W.begin=()=>{W.started||(vs.start(),W.started=!0,u.title.classList.remove("on"),p.forEach(N=>{N.play("hop",.5),N.wag=2,N.set("stand")}),W.idle=0,W.season=1,W.setSeason(0,d.pos.clone().setY(d.pos.y+.5),.8),W.snd("hop"),W.after(.6,()=>{let N=Math.sin(W.titleYaw),C=Math.cos(W.titleYaw);W.goal={x:Jt.sit.x+N*3.2-C*1.2,z:Jt.sit.z+C*3.2+N*1.2}}),W.after(2.3,()=>{W.lock=!1,u.play(!0),W.tutor("start")}),J())};let J=()=>{var N;try{(N=navigator.wakeLock)==null||N.request("screen").catch(()=>{})}catch{}};t.domElement.addEventListener("pointerup",()=>{!W.started&&W.ready&&W.begin()}),history.pushState(1,""),addEventListener("popstate",()=>{var C;let N=document.querySelector(".book.on .x");if(N)N.click();else if(W.act)W.stop();else if(le.uRoom.value>.5)(C=W.homeKey)==null||C.call(W);else if(W.leaving){history.back();return}else W.leaving=1,setTimeout(()=>W.leaving=0,2500),u.hint("Paina uudelleen, jos haluat lopettaa",2400);history.pushState(1,"")}),document.addEventListener("visibilitychange",()=>{vs.hold(document.hidden),document.hidden?W.store():W.started&&J()}),vs.mute(W.save.mute),(yt=W.cutCam)==null||yt.call(W);for(let N=0;N<24;N++)K(1/30);W.cutCam(),K(1/60),t.compile(a,l),B(),s("valmis"),W.ready=!0,n.classList.add("off"),u.title.classList.add("on"),setTimeout(()=>n.remove(),1300),ou||requestAnimationFrame(at)}My();"serviceWorker"in navigator&&!ou&&addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
