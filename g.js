/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var af=0,rh=1,lf=2;var Eo=1,cf=2,Sr=3,Hn=0,un=1,Ke=2,zs=0,Rn=1,Ao=2,oh=3,ah=4,wr=5;var es=100,hf=101,uf=102,ff=103,dl=104,df=200,Os=201,pf=202,mf=203,lh=204,Ro=205,gf=206,xf=207,vf=208,yf=209,_f=210,Mf=211,bf=212,Sf=213,wf=214,Ia=0,La=1,Na=2,ur=3,Da=4,Fa=5,Ua=6,za=7,ch=0,Tf=1,Ef=2,ii=0,hh=1,uh=2,fh=3,dh=4,ph=5,mh=6,gh=7,Zc="attached",Af="detached",xh=300,ns=301,ys=302,Co=303,Po=304,yi=1e3,Ii=1001,Oa=1002,Qe=1003,pl=1004;var vh=1005;var $e=1006,Rf=1007;var Vn=1008;var Un=1009,yh=1010,_h=1011,Tr=1012,ml=1013,wi=1014,Wn=1015,Ti=1016,gl=1017,xl=1018,ks=1020,Mh=35902,bh=35899,Sh=1021,wh=1022,si=1023,Ni=1026,ki=1027,Er=1028,vl=1029,Bi=1030,yl=1031;var _l=1033,Io=33776,Lo=33777,No=33778,Do=33779,Ml=35840,bl=35841,Sl=35842,wl=35843,Tl=36196,El=37492,Al=37496,Rl=37488,Cl=37489,Fo=37490,Pl=37491,Il=37808,Ll=37809,Nl=37810,Dl=37811,Fl=37812,Ul=37813,zl=37814,Ol=37815,kl=37816,Bl=37817,Hl=37818,Vl=37819,Wl=37820,Xl=37821,ql=36492,Yl=36494,Gl=36495,Zl=36283,Jl=36284,Uo=36285,$l=36286;var eo=2300,ka=2301,Ca=2302,Jc=2303,$c=2400,Kc=2401,jc=2402;var Cf=3200;var Th=0,Pf=1,is="",Nn="srgb",Ki="srgb-linear",no="linear",Ve="srgb";var Pa=7680;var If=519,Lf=512,Nf=513,Df=514,Eh=515,Ff=516,Uf=517,Ah=518,Rh=519,zf=35044,Ar=35048;var Ch="300 es",ti=2e3,io=2001;function Vp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Wp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wp.Float16Array=Float16Array);function Xp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function so(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Of(){let n=so("canvas");return n.style.display="block",n}var Mu={},fr=null;function Ph(...n){let t="THREE."+n.shift();fr?fr("log",t,...n):console.log(t,...n)}function kf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function de(...n){n=kf(n);let t="THREE."+n.shift();if(fr)fr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function pe(...n){n=kf(n);let t="THREE."+n.shift();if(fr)fr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Li(...n){let t=n.join(" ");t in Mu||(Mu[t]=!0,de(...n))}function Bf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Hf={[Ia]:Ia,[Na]:Ua,[Da]:Da,[ur]:Fa,[La]:La,[Ua]:Na,[za]:za,[Fa]:ur},Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _c=Math.PI/180,Ba=180/Math.PI;function Bs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function Ce(n,t,e){return Math.max(t,Math.min(e,n))}function qp(n,t){return(n%t+t)%t}function Mc(n,t,e){return(1-e)*n+e*t}function Kl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ih(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Gp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var zh=class zh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zh.prototype.isVector2=!0;var Wt=zh,on=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],f=i[s+2],m=i[s+3],h=r[o+0],v=r[o+1],u=r[o+2],y=r[o+3];if(m!==y||l!==h||c!==v||f!==u){let g=l*h+c*v+f*u+m*y;g<0&&(h=-h,v=-v,u=-u,y=-y,g=-g);let d=1-a;if(g<.9995){let M=Math.acos(g),b=Math.sin(M);d=Math.sin(d*M)/b,a=Math.sin(a*M)/b,l=l*d+h*a,c=c*d+v*a,f=f*d+u*a,m=m*d+y*a}else{l=l*d+h*a,c=c*d+v*a,f=f*d+u*a,m=m*d+y*a;let M=1/Math.sqrt(l*l+c*c+f*f+m*m);l*=M,c*=M,f*=M,m*=M}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=m}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],f=i[s+3],m=r[o],h=r[o+1],v=r[o+2],u=r[o+3];return t[e]=a*u+f*m+l*v-c*h,t[e+1]=l*u+f*h+c*m-a*v,t[e+2]=c*u+f*v+a*h-l*m,t[e+3]=f*u-a*m-l*h-c*v,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(s/2),m=a(r/2),h=l(i/2),v=l(s/2),u=l(r/2);switch(o){case"XYZ":this._x=h*f*m+c*v*u,this._y=c*v*m-h*f*u,this._z=c*f*u+h*v*m,this._w=c*f*m-h*v*u;break;case"YXZ":this._x=h*f*m+c*v*u,this._y=c*v*m-h*f*u,this._z=c*f*u-h*v*m,this._w=c*f*m+h*v*u;break;case"ZXY":this._x=h*f*m-c*v*u,this._y=c*v*m+h*f*u,this._z=c*f*u+h*v*m,this._w=c*f*m-h*v*u;break;case"ZYX":this._x=h*f*m-c*v*u,this._y=c*v*m+h*f*u,this._z=c*f*u-h*v*m,this._w=c*f*m+h*v*u;break;case"YZX":this._x=h*f*m+c*v*u,this._y=c*v*m+h*f*u,this._z=c*f*u-h*v*m,this._w=c*f*m-h*v*u;break;case"XZY":this._x=h*f*m-c*v*u,this._y=c*v*m-h*f*u,this._z=c*f*u+h*v*m,this._w=c*f*m+h*v*u;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],m=e[10],h=i+a+m;if(h>0){let v=.5/Math.sqrt(h+1);this._w=.25/v,this._x=(f-l)*v,this._y=(r-c)*v,this._z=(o-s)*v}else if(i>a&&i>m){let v=2*Math.sqrt(1+i-a-m);this._w=(f-l)/v,this._x=.25*v,this._y=(s+o)/v,this._z=(r+c)/v}else if(a>m){let v=2*Math.sqrt(1+a-i-m);this._w=(r-c)/v,this._x=(s+o)/v,this._y=.25*v,this._z=(l+f)/v}else{let v=2*Math.sqrt(1+m-i-a);this._w=(o-s)/v,this._x=(r+c)/v,this._y=(l+f)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-i*c,this._z=r*f+o*c+i*l-s*a,this._w=o*f-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Oh=class Oh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),f=2*(a*e-r*s),m=2*(r*i-o*e);return this.x=e+l*c+o*m-a*f,this.y=i+l*f+a*c-r*m,this.z=s+l*m+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return bc.copy(this).projectOnVector(t),this.sub(bc)}reflect(t){return this.sub(bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Oh.prototype.isVector3=!0;var lt=Oh,bc=new lt,bu=new on,kh=class kh{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],m=i[7],h=i[2],v=i[5],u=i[8],y=s[0],g=s[3],d=s[6],M=s[1],b=s[4],_=s[7],T=s[2],S=s[5],p=s[8];return r[0]=o*y+a*M+l*T,r[3]=o*g+a*b+l*S,r[6]=o*d+a*_+l*p,r[1]=c*y+f*M+m*T,r[4]=c*g+f*b+m*S,r[7]=c*d+f*_+m*p,r[2]=h*y+v*M+u*T,r[5]=h*g+v*b+u*S,r[8]=h*d+v*_+u*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-i*r*f+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],m=f*o-a*c,h=a*l-f*r,v=c*r-o*l,u=e*m+i*h+s*v;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/u;return t[0]=m*y,t[1]=(s*c-f*i)*y,t[2]=(a*i-s*o)*y,t[3]=h*y,t[4]=(f*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=v*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sc.makeScale(t,e)),this}rotate(t){return Li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sc.makeRotation(-t)),this}translate(t,e){return Li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};kh.prototype.isMatrix3=!0;var ve=kh,Sc=new ve,Su=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wu=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zp(){let n={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ve&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ve&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?no:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ki]:{primaries:t,whitePoint:i,transfer:no,toXYZ:Su,fromXYZ:wu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:i,transfer:Ve,toXYZ:Su,fromXYZ:wu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),n}var De=Zp();function $i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function hr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $s,Ha=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{$s===void 0&&($s=so("canvas")),$s.width=t.width,$s.height=t.height;let s=$s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=$s}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=so("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$i(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($i(e[i]/255)*255):e[i]=$i(e[i]);return{data:e,width:t.width,height:t.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jp=0,dr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wc(s[o].image)):r.push(wc(s[o]))}else r=wc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function wc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ha.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}var $p=0,Tc=new lt,Dn=class n extends Di{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ii,s=Ii,r=$e,o=Vn,a=si,l=Un,c=n.DEFAULT_ANISOTROPY,f=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Bs(),this.name="",this.source=new dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tc).x}get height(){return this.source.getSize(Tc).y}get depth(){return this.source.getSize(Tc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){de(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yi:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yi:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=xh;Dn.DEFAULT_ANISOTROPY=1;var Bh=class Bh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ce(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],f=l[4],m=l[8],h=l[1],v=l[5],u=l[9],y=l[2],g=l[6],d=l[10];if(Math.abs(f-h)<.01&&Math.abs(m-y)<.01&&Math.abs(u-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(m+y)<.1&&Math.abs(u+g)<.1&&Math.abs(c+v+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,_=(v+1)/2,T=(d+1)/2,S=(f+h)/4,p=(m+y)/4,x=(u+g)/4;return b>_&&b>T?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=S/i,r=p/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=S/s,r=x/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=p/r,s=x/r),this.set(i,s,r,e),this}let M=Math.sqrt((g-u)*(g-u)+(m-y)*(m-y)+(h-f)*(h-f));return Math.abs(M)<.001&&(M=1),this.x=(g-u)/M,this.y=(m-y)/M,this.z=(h-f)/M,this.w=Math.acos((c+v+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bh.prototype.isVector4=!0;var Ee=Bh,Va=class extends Di{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new dr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Va{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ro=class extends Dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pr=class extends Dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fl=class fl{constructor(t,e,i,s,r,o,a,l,c,f,m,h,v,u,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,f,m,h,v,u,y,g)}set(t,e,i,s,r,o,a,l,c,f,m,h,v,u,y,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=f,d[10]=m,d[14]=h,d[3]=v,d[7]=u,d[11]=y,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ks.setFromMatrixColumn(t,0).length(),r=1/Ks.setFromMatrixColumn(t,1).length(),o=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let h=o*f,v=o*m,u=a*f,y=a*m;e[0]=l*f,e[4]=-l*m,e[8]=c,e[1]=v+u*c,e[5]=h-y*c,e[9]=-a*l,e[2]=y-h*c,e[6]=u+v*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*f,v=l*m,u=c*f,y=c*m;e[0]=h+y*a,e[4]=u*a-v,e[8]=o*c,e[1]=o*m,e[5]=o*f,e[9]=-a,e[2]=v*a-u,e[6]=y+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*f,v=l*m,u=c*f,y=c*m;e[0]=h-y*a,e[4]=-o*m,e[8]=u+v*a,e[1]=v+u*a,e[5]=o*f,e[9]=y-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*f,v=o*m,u=a*f,y=a*m;e[0]=l*f,e[4]=u*c-v,e[8]=h*c+y,e[1]=l*m,e[5]=y*c+h,e[9]=v*c-u,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,v=o*c,u=a*l,y=a*c;e[0]=l*f,e[4]=y-h*m,e[8]=u*m+v,e[1]=m,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=v*m+u,e[10]=h-y*m}else if(t.order==="XZY"){let h=o*l,v=o*c,u=a*l,y=a*c;e[0]=l*f,e[4]=-m,e[8]=c*f,e[1]=h*m+y,e[5]=o*f,e[9]=v*m-u,e[2]=u*m-v,e[6]=a*f,e[10]=y*m+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kp,t,jp)}lookAt(t,e,i){let s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),as.crossVectors(i,qn),as.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),as.crossVectors(i,qn)),as.normalize(),ta.crossVectors(qn,as),s[0]=as.x,s[4]=ta.x,s[8]=qn.x,s[1]=as.y,s[5]=ta.y,s[9]=qn.y,s[2]=as.z,s[6]=ta.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],m=i[5],h=i[9],v=i[13],u=i[2],y=i[6],g=i[10],d=i[14],M=i[3],b=i[7],_=i[11],T=i[15],S=s[0],p=s[4],x=s[8],E=s[12],w=s[1],R=s[5],P=s[9],L=s[13],U=s[2],k=s[6],V=s[10],A=s[14],F=s[3],B=s[7],j=s[11],st=s[15];return r[0]=o*S+a*w+l*U+c*F,r[4]=o*p+a*R+l*k+c*B,r[8]=o*x+a*P+l*V+c*j,r[12]=o*E+a*L+l*A+c*st,r[1]=f*S+m*w+h*U+v*F,r[5]=f*p+m*R+h*k+v*B,r[9]=f*x+m*P+h*V+v*j,r[13]=f*E+m*L+h*A+v*st,r[2]=u*S+y*w+g*U+d*F,r[6]=u*p+y*R+g*k+d*B,r[10]=u*x+y*P+g*V+d*j,r[14]=u*E+y*L+g*A+d*st,r[3]=M*S+b*w+_*U+T*F,r[7]=M*p+b*R+_*k+T*B,r[11]=M*x+b*P+_*V+T*j,r[15]=M*E+b*L+_*A+T*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],m=t[6],h=t[10],v=t[14],u=t[3],y=t[7],g=t[11],d=t[15],M=l*v-c*h,b=a*v-c*m,_=a*h-l*m,T=o*v-c*f,S=o*h-l*f,p=o*m-a*f;return e*(y*M-g*b+d*_)-i*(u*M-g*T+d*S)+s*(u*b-y*T+d*p)-r*(u*_-y*S+g*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10];return e*(o*f-a*c)-i*(r*f-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],m=t[9],h=t[10],v=t[11],u=t[12],y=t[13],g=t[14],d=t[15],M=e*a-i*o,b=e*l-s*o,_=e*c-r*o,T=i*l-s*a,S=i*c-r*a,p=s*c-r*l,x=f*y-m*u,E=f*g-h*u,w=f*d-v*u,R=m*g-h*y,P=m*d-v*y,L=h*d-v*g,U=M*L-b*P+_*R+T*w-S*E+p*x;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/U;return t[0]=(a*L-l*P+c*R)*k,t[1]=(s*P-i*L-r*R)*k,t[2]=(y*p-g*S+d*T)*k,t[3]=(h*S-m*p-v*T)*k,t[4]=(l*w-o*L-c*E)*k,t[5]=(e*L-s*w+r*E)*k,t[6]=(g*_-u*p-d*b)*k,t[7]=(f*p-h*_+v*b)*k,t[8]=(o*P-a*w+c*x)*k,t[9]=(i*w-e*P-r*x)*k,t[10]=(u*S-y*_+d*M)*k,t[11]=(m*_-f*S-v*M)*k,t[12]=(a*E-o*R-l*x)*k,t[13]=(e*R-i*E+s*x)*k,t[14]=(y*b-u*T-g*M)*k,t[15]=(f*T-m*b+h*M)*k,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+i,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,m=a+a,h=r*c,v=r*f,u=r*m,y=o*f,g=o*m,d=a*m,M=l*c,b=l*f,_=l*m,T=i.x,S=i.y,p=i.z;return s[0]=(1-(y+d))*T,s[1]=(v+_)*T,s[2]=(u-b)*T,s[3]=0,s[4]=(v-_)*S,s[5]=(1-(h+d))*S,s[6]=(g+M)*S,s[7]=0,s[8]=(u+b)*p,s[9]=(g-M)*p,s[10]=(1-(h+y))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Ks.set(s[0],s[1],s[2]).length(),a=Ks.set(s[4],s[5],s[6]).length(),l=Ks.set(s[8],s[9],s[10]).length();r<0&&(o=-o),pi.copy(this);let c=1/o,f=1/a,m=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=f,pi.elements[5]*=f,pi.elements[6]*=f,pi.elements[8]*=m,pi.elements[9]*=m,pi.elements[10]*=m,e.setFromRotationMatrix(pi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=ti,l=!1){let c=this.elements,f=2*r/(e-t),m=2*r/(i-s),h=(e+t)/(e-t),v=(i+s)/(i-s),u,y;if(l)u=r/(o-r),y=o*r/(o-r);else if(a===ti)u=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===io)u=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=m,c[9]=v,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ti,l=!1){let c=this.elements,f=2/(e-t),m=2/(i-s),h=-(e+t)/(e-t),v=-(i+s)/(i-s),u,y;if(l)u=1/(o-r),y=o/(o-r);else if(a===ti)u=-2/(o-r),y=-(o+r)/(o-r);else if(a===io)u=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=m,c[9]=0,c[13]=v,c[2]=0,c[6]=0,c[10]=u,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};fl.prototype.isMatrix4=!0;var be=fl,Ks=new lt,pi=new be,Kp=new lt(0,0,0),jp=new lt(1,1,1),as=new lt,ta=new lt,qn=new lt,Tu=new be,Eu=new on,kn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],m=s[2],h=s[6],v=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,v),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,v),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,v),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,v),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,v));break;case"XZY":this._z=Math.asin(-Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,v),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qp=0,Au=new lt,js=new on,qi=new be,ea=new lt,Xr=new lt,tm=new lt,em=new on,Ru=new lt(1,0,0),Cu=new lt(0,1,0),Pu=new lt(0,0,1),Iu={type:"added"},nm={type:"removed"},Qs={type:"childadded",child:null},Ec={type:"childremoved",child:null},Ac=!0,Rc=!0,_i=class n extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new lt,e=new kn,i=new on,s=new lt(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new ve}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=Ac,this.matrixWorldAutoUpdate=Rc,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.multiply(js),this}rotateOnWorldAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.premultiply(js),this}rotateX(t){return this.rotateOnAxis(Ru,t)}rotateY(t){return this.rotateOnAxis(Cu,t)}rotateZ(t){return this.rotateOnAxis(Pu,t)}translateOnAxis(t,e){return Au.copy(t).applyQuaternion(this.quaternion),this.position.add(Au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ru,t)}translateY(t){return this.translateOnAxis(Cu,t)}translateZ(t){return this.translateOnAxis(Pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ea.copy(t):ea.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Xr,ea,this.up):qi.lookAt(ea,Xr,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),js.setFromRotationMatrix(qi),this.quaternion.premultiply(js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Iu),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null):pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nm),Ec.child=t,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Iu),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,t,tm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),m=o(t.shapes),h=o(t.skeletons),v=o(t.animations),u=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),m.length>0&&(i.shapes=m),h.length>0&&(i.skeletons=h),v.length>0&&(i.animations=v),u.length>0&&(i.nodes=u)}return i.object=s,i;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc=t}};_i.DEFAULT_UP=new lt(0,1,0);var ze=class extends _i{constructor(){super(),this.isGroup=!0,this.type="Group"}},im={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),d=this._getHandJoint(c,y);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let f=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],h=f.position.distanceTo(m.position),v=.02,u=.005;c.inputState.pinching&&h>v+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=v-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(im)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ze;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function Cc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Le=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=i,De.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=De.workingColorSpace){if(t=qp(t,1),e=Ce(e,0,1),i=Ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Cc(o,r,t+1/3),this.g=Cc(o,r,t),this.b=Cc(o,r,t-1/3)}return De.colorSpaceToWorking(this,s),this}setStyle(t,e=Nn){function i(r){r!==void 0&&parseFloat(r)<1&&de("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:de("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);de("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let i=Vf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):de("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}copyLinearToSRGB(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return De.workingToColorSpace(Tn.copy(this),t),Math.round(Ce(Tn.r*255,0,255))*65536+Math.round(Ce(Tn.g*255,0,255))*256+Math.round(Ce(Tn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(Tn.copy(this),e);let i=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let m=o-a;switch(c=f<=.5?m/(o+a):m/(2-o-a),o){case i:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-i)/m+2;break;case r:l=(i-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=Nn){De.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,i=Tn.g,s=Tn.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(Rs),mi.s===0&&(mi.h=Rs.h),Rs.s===0&&(Rs.h=mi.h);let i=Mc(mi.h,Rs.h,e),s=Mc(mi.s,Rs.s,e),r=Mc(mi.l,Rs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Le;Le.NAMES=Vf;var Fi=class extends _i{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gi=new lt,Yi=new lt,Pc=new lt,Gi=new lt,tr=new lt,er=new lt,Lu=new lt,Ic=new lt,Lc=new lt,Nc=new lt,Dc=new Ee,Fc=new Ee,Uc=new Ee,oo=class n{constructor(t=new lt,e=new lt,i=new lt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),gi.subVectors(t,e),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){gi.subVectors(s,e),Yi.subVectors(i,e),Pc.subVectors(t,e);let o=gi.dot(gi),a=gi.dot(Yi),l=gi.dot(Pc),c=Yi.dot(Yi),f=Yi.dot(Pc),m=o*c-a*a;if(m===0)return r.set(0,0,0),null;let h=1/m,v=(c*l-a*f)*h,u=(o*f-a*l)*h;return r.set(1-v-u,u,v)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(o,Gi.y),l.addScaledVector(a,Gi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Dc.setScalar(0),Fc.setScalar(0),Uc.setScalar(0),Dc.fromBufferAttribute(t,e),Fc.fromBufferAttribute(t,i),Uc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Dc,r.x),o.addScaledVector(Fc,r.y),o.addScaledVector(Uc,r.z),o}static isFrontFacing(t,e,i,s){return gi.subVectors(i,e),Yi.subVectors(t,e),gi.cross(Yi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),gi.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;tr.subVectors(s,i),er.subVectors(r,i),Ic.subVectors(t,i);let l=tr.dot(Ic),c=er.dot(Ic);if(l<=0&&c<=0)return e.copy(i);Lc.subVectors(t,s);let f=tr.dot(Lc),m=er.dot(Lc);if(f>=0&&m<=f)return e.copy(s);let h=l*m-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),e.copy(i).addScaledVector(tr,o);Nc.subVectors(t,r);let v=tr.dot(Nc),u=er.dot(Nc);if(u>=0&&v<=u)return e.copy(r);let y=v*c-l*u;if(y<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(i).addScaledVector(er,a);let g=f*u-v*m;if(g<=0&&m-f>=0&&v-u>=0)return Lu.subVectors(r,s),a=(m-f)/(m-f+(v-u)),e.copy(s).addScaledVector(Lu,a);let d=1/(g+y+h);return o=y*d,a=h*d,e.copy(i).addScaledVector(tr,o).addScaledVector(er,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fn=class{constructor(t=new lt(1/0,1/0,1/0),e=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xi):xi.fromBufferAttribute(r,o),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),na.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),na.copy(i.boundingBox)),na.applyMatrix4(t.matrixWorld),this.union(na)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(qr),ia.subVectors(this.max,qr),nr.subVectors(t.a,qr),ir.subVectors(t.b,qr),sr.subVectors(t.c,qr),!zc(sm,nr,ir,sr,ia)))return!1;ls.subVectors(ir,nr),cs.subVectors(sr,ir),Cs.subVectors(nr,sr);let e=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Cs.z,Cs.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Cs.z,0,-Cs.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Cs.y,Cs.x,0];return zc(e,nr,ir,sr,ia)?(sa.crossVectors(ls,cs),e=[sa.x,sa.y,sa.z],zc(e,nr,ir,sr,ia)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zi=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],xi=new lt,na=new Fn,nr=new lt,ir=new lt,sr=new lt,ls=new lt,cs=new lt,Cs=new lt,qr=new lt,ia=new lt,sa=new lt,Ps=new lt,sm=[1,0,0,0,1,0,0,0,1];function zc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ps.fromArray(n,r);let a=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=t.dot(Ps),c=e.dot(Ps),f=i.dot(Ps);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var rn=new lt,ra=new Wt,rm=0,vn=class extends Di{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=zf,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=t!==void 0?Ih(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ra.fromBufferAttribute(this,e),ra.applyMatrix3(t),this.setXY(e,ra.x,ra.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gp(t,this.array)}};var ao=class extends vn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var lo=class extends vn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ae=class extends vn{constructor(t,e,i){super(new Float32Array(t),e,i)}},om=new Fn,Yr=new lt,Oc=new lt,ei=class{constructor(t=new lt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):om.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);let e=Yr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Yr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(Oc)),this.expandByPoint(Yr.copy(t.center).sub(Oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},am=0,Qn=new be,kc=new _i,rr=new lt,Yn=new Fn,Gr=new Fn,Ci=new lt,oa=new lt,aa=new lt,Fe=class n extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vp(t)?lo:ao)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ve().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,i){return Qn.makeTranslation(t,e,i),this.applyMatrix4(Qn),this}scale(t,e,i){return Qn.makeScale(t,e,i),this.applyMatrix4(Qn),this}lookAt(t){return kc.lookAt(t),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ae(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(oa.addVectors(this.boundingBox.min,Yn.min),aa.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(oa),this.boundingBox.expandByPoint(aa)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(t){let i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(oa.addVectors(Yn.min,Gr.min),aa.addVectors(Yn.max,Gr.max),Yn.expandByPoint(oa),Yn.expandByPoint(aa)):(Yn.expandByPoint(Gr.min),Yn.expandByPoint(Gr.max))}Yn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ci.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ci));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Ci.fromBufferAttribute(a,c),l&&(rr.fromBufferAttribute(t,c),Ci.add(rr)),s=Math.max(s,i.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new vn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)a[E]=new lt,l[E]=new lt;let f=new lt,m=new lt,h=new lt,v=new Wt,u=new Wt,y=new Wt,g=new lt,d=new lt;function M(E,w,R){c[E]=c[w]=c[R]=1,f.fromBufferAttribute(i,E),m.fromBufferAttribute(i,w),h.fromBufferAttribute(i,R),v.fromBufferAttribute(r,E),u.fromBufferAttribute(r,w),y.fromBufferAttribute(r,R),m.sub(f),h.sub(f),u.sub(v),y.sub(v);let P=1/(u.x*y.y-y.x*u.y);isFinite(P)&&(g.copy(m).multiplyScalar(y.y).addScaledVector(h,-u.y).multiplyScalar(P),d.copy(h).multiplyScalar(u.x).addScaledVector(m,-y.x).multiplyScalar(P),a[E].add(g),a[w].add(g),a[R].add(g),l[E].add(d),l[w].add(d),l[R].add(d))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,w=b.length;E<w;++E){let R=b[E],P=R.start,L=R.count;for(let U=P,k=Math.min(t.count,P+L);U<k;U+=3)M(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let _=new lt,T=new lt,S=new lt,p=new lt;function x(E){S.fromBufferAttribute(s,E),p.copy(S);let w=a[E];_.copy(w),_.sub(S.multiplyScalar(S.dot(w))).normalize(),_.lengthSq()===0&&(Math.abs(p.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(p,_).normalize()),T.crossVectors(p,w);let P=T.dot(l[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,P)}for(let E=0,w=i.count;E<w;++E)c[E]&&x(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,v=i.count;h<v;h++)i.setXYZ(h,0,0,0);let s=new lt,r=new lt,o=new lt,a=new lt,l=new lt,c=new lt,f=new lt,m=new lt;if(t)for(let h=0,v=t.count;h<v;h+=3){let u=t.getX(h+0),y=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),f.subVectors(o,r),m.subVectors(s,r),f.cross(m),a.fromBufferAttribute(i,u),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(f),l.add(f),c.add(f),i.setXYZ(u,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,v=e.count;h<v;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),f.subVectors(o,r),m.subVectors(s,r),f.cross(m),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ci.fromBufferAttribute(t,e),Ci.normalize(),t.setXYZ(e,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,m=a.normalized,h=new c.constructor(l.length*f),v=0,u=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?v=l[y]*a.data.stride+a.offset:v=l[y]*f;for(let d=0;d<f;d++)h[u++]=c[v++]}return new vn(h,f,m)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,m=c.length;f<m;f++){let h=c[f],v=t(h,i);l.push(v)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let m=0,h=c.length;m<h;m++){let v=c[m];f.push(v.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],m=r[c];for(let h=0,v=m.length;h<v;h++)f.push(m[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Bc=new lt,lm=new lt,cm=new ve,vi=class{constructor(t=new lt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Bc.subVectors(i,e).cross(lm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Bc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||cm.getNormalMatrix(t),s=this.coplanarPoint(Bc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hm=0,Ds=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=Rn,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lh,this.blendDst=Ro,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=If,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pa,this.stencilZFail=Pa,this.stencilZPass=Pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){de(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new vi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ji=new lt,Hc=new lt,la=new lt,ca=new lt,xr=class{constructor(t=new lt,e=new lt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,e),Ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Hc.copy(t).add(e).multiplyScalar(.5),la.copy(e).sub(t).normalize(),ca.copy(this.origin).sub(Hc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(la),a=ca.dot(this.direction),l=-ca.dot(la),c=ca.lengthSq(),f=Math.abs(1-o*o),m,h,v,u;if(f>0)if(m=o*l-a,h=o*a-l,u=r*f,m>=0)if(h>=-u)if(h<=u){let y=1/f;m*=y,h*=y,v=m*(m+o*h+2*a)+h*(o*m+h+2*l)+c}else h=r,m=Math.max(0,-(o*h+a)),v=-m*m+h*(h+2*l)+c;else h=-r,m=Math.max(0,-(o*h+a)),v=-m*m+h*(h+2*l)+c;else h<=-u?(m=Math.max(0,-(-o*r+a)),h=m>0?-r:Math.min(Math.max(-r,-l),r),v=-m*m+h*(h+2*l)+c):h<=u?(m=0,h=Math.min(Math.max(-r,-l),r),v=h*(h+2*l)+c):(m=Math.max(0,-(o*r+a)),h=m>0?r:Math.min(Math.max(-r,-l),r),v=-m*m+h*(h+2*l)+c);else h=o>0?-r:r,m=Math.max(0,-(o*h+a)),v=-m*m+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Hc).addScaledVector(la,h),v}intersectSphere(t,e){if(t.radius<0)return null;Ji.subVectors(t.center,this.origin);let i=Ji.dot(this.direction),s=Ji.dot(Ji)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,o=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,o=(t.min.y-h.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-h.z)*m,l=(t.max.z-h.z)*m):(a=(t.max.z-h.z)*m,l=(t.min.z-h.z)*m),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,m=t.x-o.x,h=t.y-o.y,v=t.z-o.z,u=e.x-o.x,y=e.y-o.y,g=e.z-o.z,d=i.x-o.x,M=i.y-o.y,b=i.z-o.z,_=Math.abs(l),T=Math.abs(c),S=Math.abs(f),p,x,E,w,R,P,L,U,k,V,A,F;if(_>=T&&_>=S?(E=l,P=m,k=u,F=d,l>=0?(p=c,x=f,w=h,R=v,L=y,U=g,V=M,A=b):(p=f,x=c,w=v,R=h,L=g,U=y,V=b,A=M)):T>=S?(E=c,P=h,k=y,F=M,c>=0?(p=f,x=l,w=v,R=m,L=g,U=u,V=b,A=d):(p=l,x=f,w=m,R=v,L=u,U=g,V=d,A=b)):(E=f,P=v,k=g,F=b,f>=0?(p=l,x=c,w=m,R=h,L=u,U=y,V=d,A=M):(p=c,x=l,w=h,R=m,L=y,U=u,V=M,A=d)),E===0)return null;let B=p/E,j=x/E,st=1/E,ot=w-B*P,Pt=R-j*P,tt=L-B*k,St=U-j*k,zt=V-B*F,Nt=A-j*F,mt=zt*St-Nt*tt,W=ot*Nt-Pt*zt,ut=tt*Pt-St*ot;if(s){if(mt<0||W<0||ut<0)return null}else if((mt<0||W<0||ut<0)&&(mt>0||W>0||ut>0))return null;let K=mt+W+ut;if(K===0)return null;let ht=st*(mt*P+W*k+ut*F);return(K>0?ht<0:ht>0)?null:this.at(ht/K,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wa=class extends Ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nu=new be,Is=new xr,ha=new ei,Du=new lt,ua=new lt,fa=new lt,da=new lt,Fu=new lt,Uu=new lt,zu=new lt,pa=new Wt,ma=new Wt,ga=new Wt,Vc=new Ee,xa=new Ee,Ou=new lt,va=new lt,ie=class extends _i{constructor(t=new Fe,e=new Wa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){xa.setScalar(0);for(let c=0,f=o.length;c<f;c++){let m=l[c];m!==0&&(Vc.fromBufferAttribute(o[c],e),a?xa.addScaledVector(Vc,m):xa.addScaledVector(Vc.sub(i),m))}i.add(xa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ha.copy(i.boundingSphere),ha.applyMatrix4(r),Is.copy(t.ray).recast(t.near),!(ha.containsPoint(Is.origin)===!1&&(Is.intersectSphere(ha,Du)===null||Is.origin.distanceToSquared(Du)>(t.far-t.near)**2))&&(Nu.copy(r).invert(),Is.copy(t.ray).applyMatrix4(Nu),!(i.boundingBox!==null&&Is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Is)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,m=r.attributes.normal,h=r.groups,v=r.drawRange;if(a!==null)if(Array.isArray(o))for(let u=0,y=h.length;u<y;u++){let g=h[u],d=o[g.materialIndex],M=Math.max(g.start,v.start),b=Math.min(a.count,Math.min(g.start+g.count,v.start+v.count));for(let _=M,T=b;_<T;_+=3){let S=a.getX(_),p=a.getX(_+1),x=a.getX(_+2);s=ya(this,d,t,i,c,f,m,S,p,x),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let u=Math.max(0,v.start),y=Math.min(a.count,v.start+v.count);for(let g=u,d=y;g<d;g+=3){let M=a.getX(g),b=a.getX(g+1),_=a.getX(g+2);s=ya(this,o,t,i,c,f,m,M,b,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let u=0,y=h.length;u<y;u++){let g=h[u],d=o[g.materialIndex],M=Math.max(g.start,v.start),b=Math.min(l.count,Math.min(g.start+g.count,v.start+v.count));for(let _=M,T=b;_<T;_+=3){let S=_,p=_+1,x=_+2;s=ya(this,d,t,i,c,f,m,S,p,x),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let u=Math.max(0,v.start),y=Math.min(l.count,v.start+v.count);for(let g=u,d=y;g<d;g+=3){let M=g,b=g+1,_=g+2;s=ya(this,o,t,i,c,f,m,M,b,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function um(n,t,e,i,s,r,o,a){let l;if(t.side===un?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Hn,a),l===null)return null;va.copy(a),va.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(va);return c<e.near||c>e.far?null:{distance:c,point:va.clone(),object:n}}function ya(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,ua),n.getVertexAttribute("position",l,fa),n.getVertexAttribute("position",c,da);let f=um(n,t,e,i,ua,fa,da,Ou);if(f){let m=new lt;oo.getBarycoord(Ou,ua,fa,da,m),s&&(n.getVertexAttribute("uv",a,pa),n.getVertexAttribute("uv",l,ma),n.getVertexAttribute("uv",c,ga),f.uv=new Wt().addScaledVector(pa,m.x).addScaledVector(ma,m.y).addScaledVector(ga,m.z)),r&&(n.getVertexAttribute("uv1",a,pa),n.getVertexAttribute("uv1",l,ma),n.getVertexAttribute("uv1",c,ga),f.uv1=new Wt().addScaledVector(pa,m.x).addScaledVector(ma,m.y).addScaledVector(ga,m.z)),o&&(n.getVertexAttribute("normal",a,Fu),n.getVertexAttribute("normal",l,Uu),n.getVertexAttribute("normal",c,zu),f.normal=new lt().addScaledVector(Fu,m.x).addScaledVector(Uu,m.y).addScaledVector(zu,m.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new lt,materialIndex:0};oo.getNormal(ua,fa,da,h.normal),f.face=h,f.barycoord=m}return f}var Zr=new Ee,ku=new Ee,Bu=new Ee,Hu=new Ee,Jr=new Ee,_a=new lt,Wc=new ei,Vu=new be,Xc=new xr,co=class extends ie{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zc,this.bindMatrix=new be,this.bindMatrixInverse=new be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,_a),this.boundingBox.expandByPoint(_a)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ei),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,_a),this.boundingSphere.expandByPoint(_a)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wc.copy(this.boundingSphere),Wc.applyMatrix4(s),t.ray.intersectsSphere(Wc)!==!1&&(Vu.copy(s).invert(),Xc.copy(t.ray).applyMatrix4(Vu),!(this.boundingBox!==null&&Xc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Xc)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(Jr.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,Jr),i.x=Jr.x,i.y=Jr.y,i.z=Jr.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ee,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Zc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Af?this.bindMatrixInverse.copy(this.bindMatrix).invert():de("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;ku.fromBufferAttribute(s.attributes.skinIndex,t),Bu.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Zr.copy(e),e.set(0,0,0,0)):(Zr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Zr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Bu.getComponent(r);if(o!==0){let a=ku.getComponent(r);Hu.copy(Zr).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),e.addScaledVector(Hu,o)}}return e.isVector4&&(e.w=Zr.w),e.applyMatrix4(this.bindMatrixInverse)}},vr=class extends _i{constructor(){super(),this.isBone=!0,this.type="Bone"}},ni=class extends Dn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Qe,f=Qe,m,h){super(null,o,a,l,c,f,s,r,m,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wu=new be,fm=new be,ho=class n{constructor(t=[],e=[]){this.uuid=Bs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){de("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new be)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new be;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:fm;Wu.multiplyMatrices(a,e[r]),Wu.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new ni(e,t,t,si,Wn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(de("Skeleton: No bone found with UUID:",r),o=new vr),this.bones.push(o),this.boneInverses.push(new be().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Bn=class extends vn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},or=new be,Xu=new be,Ma=[],qu=new Fn,dm=new be,$r=new ie,Kr=new ei,Mi=class extends ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,dm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,or),qu.copy(t.boundingBox).applyMatrix4(or),this.boundingBox.union(qu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,or),Kr.copy(t.boundingSphere).applyMatrix4(or),this.boundingSphere.union(Kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(i),t.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),Xu.multiplyMatrices(i,or),$r.matrixWorld=Xu,$r.raycast(t,Ma);for(let o=0,a=Ma.length;o<a;o++){let l=Ma[o];l.instanceId=r,l.object=this,e.push(l)}Ma.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ni(new Float32Array(s*this.count),s,this.count,Er,Wn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ls=new ei,pm=new Wt(.5,.5),ba=new lt,Fs=class{constructor(t=new vi,e=new vi,i=new vi,s=new vi,r=new vi,o=new vi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ti,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],m=r[5],h=r[6],v=r[7],u=r[8],y=r[9],g=r[10],d=r[11],M=r[12],b=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-o,v-f,d-u,T-M).normalize(),s[1].setComponents(c+o,v+f,d+u,T+M).normalize(),s[2].setComponents(c+a,v+m,d+y,T+b).normalize(),s[3].setComponents(c-a,v-m,d-y,T-b).normalize(),i)s[4].setComponents(l,h,g,_).normalize(),s[5].setComponents(c-l,v-h,d-g,T-_).normalize();else if(s[4].setComponents(c-l,v-h,d-g,T-_).normalize(),e===ti)s[5].setComponents(c+l,v+h,d+g,T+_).normalize();else if(e===io)s[5].setComponents(l,h,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(t){Ls.center.set(0,0,0);let e=pm.distanceTo(t.center);return Ls.radius=.7071067811865476+e,Ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ba.x=s.normal.x>0?t.max.x:t.min.x,ba.y=s.normal.y>0?t.max.y:t.min.y,ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yu=new be,Xa=class n{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Yu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Fs),i[s].setFromProjectionMatrix(Yu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var uo=class extends Dn{constructor(t=[],e=ns,i,s,r,o,a,l,c,f){super(t,e,i,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},us=class extends Dn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends Dn{constructor(t,e,i=wi,s,r,o,a=Qe,l=Qe,c,f=Ni,m=1){if(f!==Ni&&f!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:m};super(h,s,r,o,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fo=class extends ji{constructor(t,e=wi,i=ns,s,r,o=Qe,a=Qe,l,c=Ni){let f={width:t,height:t,depth:1},m=[f,f,f,f,f,f];super(t,t,e,i,s,r,o,a,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},po=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fs=class n extends Fe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],m=[],h=0,v=0;u("z","y","x",-1,-1,i,e,t,o,r,0),u("z","y","x",1,-1,i,e,-t,o,r,1),u("x","z","y",1,1,t,i,e,s,o,2),u("x","z","y",1,-1,t,i,-e,s,o,3),u("x","y","z",1,-1,t,e,i,s,r,4),u("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(m,2));function u(y,g,d,M,b,_,T,S,p,x,E){let w=_/p,R=T/x,P=_/2,L=T/2,U=S/2,k=p+1,V=x+1,A=0,F=0,B=new lt;for(let j=0;j<V;j++){let st=j*R-L;for(let ot=0;ot<k;ot++){let Pt=ot*w-P;B[y]=Pt*M,B[g]=st*b,B[d]=U,c.push(B.x,B.y,B.z),B[y]=0,B[g]=0,B[d]=S>0?1:-1,f.push(B.x,B.y,B.z),m.push(ot/p),m.push(1-j/x),A+=1}}for(let j=0;j<x;j++)for(let st=0;st<p;st++){let ot=h+st+k*j,Pt=h+st+k*(j+1),tt=h+(st+1)+k*(j+1),St=h+(st+1)+k*j;l.push(ot,Pt,St),l.push(Pt,tt,St),F+=6}a.addGroup(v,F,E),v+=F,h+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var An=class n extends Fe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new lt,f=new Wt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let m=0,h=3;m<=e;m++,h+=3){let v=i+m/e*s;c.x=t*Math.cos(v),c.y=t*Math.sin(v),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[h]/t+1)/2,f.y=(o[h+1]/t+1)/2,l.push(f.x,f.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(a,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hn=class n extends Fe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],m=[],h=[],v=[],u=0,y=[],g=i/2,d=0;M(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new ae(m,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(v,2));function M(){let _=new lt,T=new lt,S=0,p=(e-t)/i;for(let x=0;x<=r;x++){let E=[],w=x/r,R=w*(e-t)+t;for(let P=0;P<=s;P++){let L=P/s,U=L*l+a,k=Math.sin(U),V=Math.cos(U);T.x=R*k,T.y=-w*i+g,T.z=R*V,m.push(T.x,T.y,T.z),_.set(k,p,V).normalize(),h.push(_.x,_.y,_.z),v.push(L,1-w),E.push(u++)}y.push(E)}for(let x=0;x<s;x++)for(let E=0;E<r;E++){let w=y[E][x],R=y[E+1][x],P=y[E+1][x+1],L=y[E][x+1];(t>0||E!==0)&&(f.push(w,R,L),S+=3),(e>0||E!==r-1)&&(f.push(R,P,L),S+=3)}c.addGroup(d,S,0),d+=S}function b(_){let T=u,S=new Wt,p=new lt,x=0,E=_===!0?t:e,w=_===!0?1:-1;for(let P=1;P<=s;P++)m.push(0,g*w,0),h.push(0,w,0),v.push(.5,.5),u++;let R=u;for(let P=0;P<=s;P++){let U=P/s*l+a,k=Math.cos(U),V=Math.sin(U);p.x=E*V,p.y=g*w,p.z=E*k,m.push(p.x,p.y,p.z),h.push(0,w,0),S.x=k*.5+.5,S.y=V*.5*w+.5,v.push(S.x,S.y),u++}for(let P=0;P<s;P++){let L=T+P,U=R+P;_===!0?f.push(U,U+1,L):f.push(U+1,U,L),x+=3}c.addGroup(d,x,_===!0?1:2),d+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ui=class n extends hn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qa=class n extends Fe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),f(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let b=new lt,_=new lt,T=new lt;for(let S=0;S<e.length;S+=3)v(e[S+0],b),v(e[S+1],_),v(e[S+2],T),l(b,_,T,M)}function l(M,b,_,T){let S=T+1,p=[];for(let x=0;x<=S;x++){p[x]=[];let E=M.clone().lerp(_,x/S),w=b.clone().lerp(_,x/S),R=S-x;for(let P=0;P<=R;P++)P===0&&x===S?p[x][P]=E:p[x][P]=E.clone().lerp(w,P/R)}for(let x=0;x<S;x++)for(let E=0;E<2*(S-x)-1;E++){let w=Math.floor(E/2);E%2===0?(h(p[x][w+1]),h(p[x+1][w]),h(p[x][w])):(h(p[x][w+1]),h(p[x+1][w+1]),h(p[x+1][w]))}}function c(M){let b=new lt;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(M),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function f(){let M=new lt;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let _=g(M)/2/Math.PI+.5,T=d(M)/Math.PI+.5;o.push(_,1-T)}u(),m()}function m(){for(let M=0;M<o.length;M+=6){let b=o[M+0],_=o[M+2],T=o[M+4],S=Math.max(b,_,T),p=Math.min(b,_,T);S>.9&&p<.1&&(b<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function v(M,b){let _=M*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function u(){let M=new lt,b=new lt,_=new lt,T=new lt,S=new Wt,p=new Wt,x=new Wt;for(let E=0,w=0;E<r.length;E+=9,w+=6){M.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),_.set(r[E+6],r[E+7],r[E+8]),S.set(o[w+0],o[w+1]),p.set(o[w+2],o[w+3]),x.set(o[w+4],o[w+5]),T.copy(M).add(b).add(_).divideScalar(3);let R=g(T);y(S,w+0,M,R),y(p,w+2,b,R),y(x,w+4,_,R)}}function y(M,b,_,T){T<0&&M.x===1&&(o[b]=M.x-1),_.x===0&&_.z===0&&(o[b]=T/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){de("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let f=i[s],h=i[s+1]-f,v=(o-f)/h;return(s+v)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Wt:new lt);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new lt,s=[],r=[],o=[],a=new lt,l=new be;for(let v=0;v<=t;v++){let u=v/t;s[v]=this.getTangentAt(u,new lt)}r[0]=new lt,o[0]=new lt;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),m=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),m<=c&&(c=m,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let v=1;v<=t;v++){if(r[v]=r[v-1].clone(),o[v]=o[v-1].clone(),a.crossVectors(s[v-1],s[v]),a.length()>Number.EPSILON){a.normalize();let u=Math.acos(Ce(s[v-1].dot(s[v]),-1,1));r[v].applyMatrix4(l.makeRotationAxis(a,u))}o[v].crossVectors(s[v],r[v])}if(e===!0){let v=Math.acos(Ce(r[0].dot(r[t]),-1,1));v/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(v=-v);for(let u=1;u<=t;u++)r[u].applyMatrix4(l.makeRotationAxis(s[u],v*u)),o[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},yr=class extends Gn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Wt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),m=Math.sin(this.aRotation),h=l-this.aX,v=c-this.aY;l=h*f-v*m+this.aX,c=h*m+v*f+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ya=class extends yr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Lh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,m){let h=(o-r)/c-(a-r)/(c+f)+(a-o)/f,v=(a-o)/f-(l-o)/(f+m)+(l-a)/m;h*=f,v*=f,s(o,a,h,v)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Gu=new lt,Zu=new lt,qc=new Lh,Yc=new Lh,Gc=new Lh,zi=class extends Gn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new lt){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(Zu.subVectors(s[0],s[1]).add(s[0]),c=Zu);let m=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Gu.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Gu),this.curveType==="centripetal"||this.curveType==="chordal"){let v=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(m),v),y=Math.pow(m.distanceToSquared(h),v),g=Math.pow(h.distanceToSquared(f),v);y<1e-4&&(y=1),u<1e-4&&(u=y),g<1e-4&&(g=y),qc.initNonuniformCatmullRom(c.x,m.x,h.x,f.x,u,y,g),Yc.initNonuniformCatmullRom(c.y,m.y,h.y,f.y,u,y,g),Gc.initNonuniformCatmullRom(c.z,m.z,h.z,f.z,u,y,g)}else this.curveType==="catmullrom"&&(qc.initCatmullRom(c.x,m.x,h.x,f.x,this.tension),Yc.initCatmullRom(c.y,m.y,h.y,f.y,this.tension),Gc.initCatmullRom(c.z,m.z,h.z,f.z,this.tension));return i.set(qc.calc(l),Yc.calc(l),Gc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new lt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ju(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function mm(n,t){let e=1-n;return e*e*t}function gm(n,t){return 2*(1-n)*n*t}function xm(n,t){return n*n*t}function Qr(n,t,e,i){return mm(n,t)+gm(n,e)+xm(n,i)}function vm(n,t){let e=1-n;return e*e*e*t}function ym(n,t){let e=1-n;return 3*e*e*n*t}function _m(n,t){return 3*(1-n)*n*n*t}function Mm(n,t){return n*n*n*t}function to(n,t,e,i,s){return vm(n,t)+ym(n,e)+_m(n,i)+Mm(n,s)}var mo=class extends Gn{constructor(t=new Wt,e=new Wt,i=new Wt,s=new Wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Wt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(to(t,s.x,r.x,o.x,a.x),to(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ga=class extends Gn{constructor(t=new lt,e=new lt,i=new lt,s=new lt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new lt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(to(t,s.x,r.x,o.x,a.x),to(t,s.y,r.y,o.y,a.y),to(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},go=class extends Gn{constructor(t=new Wt,e=new Wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Wt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends Gn{constructor(t=new lt,e=new lt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new lt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends Gn{constructor(t=new Wt,e=new Wt,i=new Wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Wt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Qr(t,s.x,r.x,o.x),Qr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qi=class extends Gn{constructor(t=new lt,e=new lt,i=new lt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new lt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Qr(t,s.x,r.x,o.x),Qr(t,s.y,r.y,o.y),Qr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Wt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],m=s[o>s.length-3?s.length-1:o+2];return i.set(Ju(a,l.x,c.x,f.x,m.x),Ju(a,l.y,c.y,f.y,m.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Wt().fromArray(s))}return this}},Ja=Object.freeze({__proto__:null,ArcCurve:Ya,CatmullRomCurve3:zi,CubicBezierCurve:mo,CubicBezierCurve3:Ga,EllipseCurve:yr,LineCurve:go,LineCurve3:Za,QuadraticBezierCurve:xo,QuadraticBezierCurve3:Qi,SplineCurve:vo}),$a=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ja[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ja[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},yo=class extends $a{constructor(t){super(),this.type="Path",this.currentPoint=new Wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new go(this.currentPoint.clone(),new Wt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new xo(this.currentPoint.clone(),new Wt(t,e),new Wt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new mo(this.currentPoint.clone(),new Wt(t,e),new Wt(i,s),new Wt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new vo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new yr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},_r=class extends yo{constructor(t){super(t),this.uuid=Bs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new yo().fromJSON(s))}return this}};function bm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Wf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Am(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let f=a,m=l;for(let h=e;h<s;h+=e){let v=n[h],u=n[h+1];v<a&&(a=v),u<l&&(l=u),v>f&&(f=v),u>m&&(m=u)}c=Math.max(f-a,m-l),c=c!==0?32767/c:0}return _o(r,o,e,a,l,c,0),o}function Wf(n,t,e,i,s){let r;if(s===Om(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=$u(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=$u(o/i|0,n[o],n[o+1],r);return r&&Mr(r,r.next)&&(bo(r),r=r.next),r}function Us(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Mr(e,e.next)||je(e.prev,e,e.next)===0)){if(bo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function _o(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Lm(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?wm(n,i,s,r):Sm(n)){t.push(l.i,n.i,c.i),bo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Tm(Us(n),t),_o(n,t,e,i,s,r,2)):o===2&&Em(n,t,e,i,s,r):_o(Us(n),t,e,i,s,r,1);break}}}function Sm(n){let t=n.prev,e=n,i=n.next;if(je(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,f=Math.min(s,r,o),m=Math.min(a,l,c),h=Math.max(s,r,o),v=Math.max(a,l,c),u=i.next;for(;u!==t;){if(u.x>=f&&u.x<=h&&u.y>=m&&u.y<=v&&jr(s,a,r,l,o,c,u.x,u.y)&&je(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function wm(n,t,e,i){let s=n.prev,r=n,o=n.next;if(je(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,m=r.y,h=o.y,v=Math.min(a,l,c),u=Math.min(f,m,h),y=Math.max(a,l,c),g=Math.max(f,m,h),d=Qc(v,u,t,e,i),M=Qc(y,g,t,e,i),b=n.prevZ,_=n.nextZ;for(;b&&b.z>=d&&_&&_.z<=M;){if(b.x>=v&&b.x<=y&&b.y>=u&&b.y<=g&&b!==s&&b!==o&&jr(a,f,l,m,c,h,b.x,b.y)&&je(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=v&&_.x<=y&&_.y>=u&&_.y<=g&&_!==s&&_!==o&&jr(a,f,l,m,c,h,_.x,_.y)&&je(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=d;){if(b.x>=v&&b.x<=y&&b.y>=u&&b.y<=g&&b!==s&&b!==o&&jr(a,f,l,m,c,h,b.x,b.y)&&je(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=M;){if(_.x>=v&&_.x<=y&&_.y>=u&&_.y<=g&&_!==s&&_!==o&&jr(a,f,l,m,c,h,_.x,_.y)&&je(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Tm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Mr(i,s)&&qf(i,e,e.next,s)&&Mo(i,s)&&Mo(s,i)&&(t.push(i.i,e.i,s.i),bo(e),bo(e.next),e=n=s),e=e.next}while(e!==n);return Us(e)}function Em(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fm(o,a)){let l=Yf(o,a);o=Us(o,o.next),l=Us(l,l.next),_o(o,t,e,i,s,r,0),_o(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Am(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Wf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Dm(c))}s.sort(Rm);for(let r=0;r<s.length;r++)e=Cm(s[r],e);return e}function Rm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Cm(n,t){let e=Pm(n,t);if(!e)return t;let i=Yf(e,n);return Us(i,i.next),Us(e,e.next)}function Pm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Mr(n,e))return e;do{if(Mr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=i&&m>r&&(r=m,o=e.x<e.next.x?e:e.next,m===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,f=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Xf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let m=Math.abs(s-e.y)/(i-e.x);Mo(e,n)&&(m<f||m===f&&(e.x>o.x||e.x===o.x&&Im(o,e)))&&(o=e,f=m)}e=e.next}while(e!==a);return o}function Im(n,t){return je(n.prev,n,t.prev)<0&&je(t.next,n,n.next)<0}function Lm(n,t,e,i){let s=n;do s.z===0&&(s.z=Qc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Nm(s)}function Nm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Qc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Dm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Xf(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function jr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Xf(n,t,e,i,s,r,o,a)}function Fm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Um(n,t)&&(Mo(n,t)&&Mo(t,n)&&zm(n,t)&&(je(n.prev,n,t.prev)||je(n,t.prev,t))||Mr(n,t)&&je(n.prev,n,n.next)>0&&je(t.prev,t,t.next)>0)}function je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Mr(n,t){return n.x===t.x&&n.y===t.y}function qf(n,t,e,i){let s=wa(je(n,t,e)),r=wa(je(n,t,i)),o=wa(je(e,i,n)),a=wa(je(e,i,t));return!!(s!==r&&o!==a||s===0&&Sa(n,e,t)||r===0&&Sa(n,i,t)||o===0&&Sa(e,n,i)||a===0&&Sa(e,t,i))}function Sa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function wa(n){return n>0?1:n<0?-1:0}function Um(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&qf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Mo(n,t){return je(n.prev,n,n.next)<0?je(n,t,n.next)>=0&&je(n,n.prev,t)>=0:je(n,t,n.prev)<0||je(n,n.next,t)<0}function zm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Yf(n,t){let e=th(n.i,n.x,n.y),i=th(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function $u(n,t,e,i){let s=th(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function bo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function th(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Om(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var eh=class{static triangulate(t,e,i=2){return bm(t,e,i)}},Ns=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Ku(t),ju(i,t);let o=t.length;e.forEach(Ku);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ju(i,e[l]);let a=eh.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ku(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ju(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var So=class n extends Fe{constructor(t=new _r([new Wt(.5,.5),new Wt(-.5,.5),new Wt(-.5,-.5),new Wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,v=e.bevelThickness!==void 0?e.bevelThickness:.2,u=e.bevelSize!==void 0?e.bevelSize:v-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:km,b,_=!1,T,S,p,x;if(d){b=d.getSpacedPoints(f),_=!0,h=!1;let N=d.isCatmullRomCurve3?d.closed:!1;T=d.computeFrenetFrames(f,N),S=new lt,p=new lt,x=new lt}h||(g=0,v=0,u=0,y=0);let E=a.extractPoints(c),w=E.shape,R=E.holes;!Ns.isClockWise(w)&&(w=w.reverse());for(let N=0,J=R.length;N<J;N++){let X=R[N];Ns.isClockWise(X)&&(R[N]=X.reverse())}function L(N){let X=10000000000000001e-36,pt=N[0];for(let Mt=1;Mt<=N.length;Mt++){let wt=Mt%N.length,Dt=N[wt],Ft=Dt.x-pt.x,q=Dt.y-pt.y,Y=Ft*Ft+q*q,I=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(pt.x),Math.abs(pt.y)),rt=X*I*I;if(Y<=rt){N.splice(wt,1),Mt--;continue}pt=Dt}}L(w),R.forEach(L);let U=R.length,k=w;for(let N=0;N<U;N++){let J=R[N];w=w.concat(J)}function V(N,J,X){return J||pe("ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(J,X)}let A=w.length;function F(N,J,X){let pt,Mt,wt,Dt=N.x-J.x,Ft=N.y-J.y,q=X.x-N.x,Y=X.y-N.y,I=Dt*Dt+Ft*Ft,rt=Dt*Y-Ft*q;if(Math.abs(rt)>Number.EPSILON){let ct=Math.sqrt(I),nt=Math.sqrt(q*q+Y*Y),H=J.x-Ft/ct,ft=J.y+Dt/ct,gt=X.x-Y/nt,At=X.y+q/nt,D=((gt-H)*Y-(At-ft)*q)/(Dt*Y-Ft*q);pt=H+Dt*D-N.x,Mt=ft+Ft*D-N.y;let C=pt*pt+Mt*Mt;if(C<=2)return new Wt(pt,Mt);wt=Math.sqrt(C/2)}else{let ct=!1;Dt>Number.EPSILON?q>Number.EPSILON&&(ct=!0):Dt<-Number.EPSILON?q<-Number.EPSILON&&(ct=!0):Math.sign(Ft)===Math.sign(Y)&&(ct=!0),ct?(pt=-Ft,Mt=Dt,wt=Math.sqrt(I)):(pt=Dt,Mt=Ft,wt=Math.sqrt(I/2))}return new Wt(pt/wt,Mt/wt)}let B=[];for(let N=0,J=k.length,X=J-1,pt=N+1;N<J;N++,X++,pt++)X===J&&(X=0),pt===J&&(pt=0),B[N]=F(k[N],k[X],k[pt]);let j=[],st,ot=B.concat();for(let N=0,J=U;N<J;N++){let X=R[N];st=[];for(let pt=0,Mt=X.length,wt=Mt-1,Dt=pt+1;pt<Mt;pt++,wt++,Dt++)wt===Mt&&(wt=0),Dt===Mt&&(Dt=0),st[pt]=F(X[pt],X[wt],X[Dt]);j.push(st),ot=ot.concat(st)}let Pt;if(g===0)Pt=Ns.triangulateShape(k,R);else{let N=[],J=[];for(let X=0;X<g;X++){let pt=X/g,Mt=v*Math.cos(pt*Math.PI/2),wt=u*Math.sin(pt*Math.PI/2)+y;for(let Dt=0,Ft=k.length;Dt<Ft;Dt++){let q=V(k[Dt],B[Dt],wt);W(q.x,q.y,-Mt),pt===0&&N.push(q)}for(let Dt=0,Ft=U;Dt<Ft;Dt++){let q=R[Dt];st=j[Dt];let Y=[];for(let I=0,rt=q.length;I<rt;I++){let ct=V(q[I],st[I],wt);W(ct.x,ct.y,-Mt),pt===0&&Y.push(ct)}pt===0&&J.push(Y)}}Pt=Ns.triangulateShape(N,J)}let tt=Pt.length,St=u+y;for(let N=0;N<A;N++){let J=h?V(w[N],ot[N],St):w[N];_?(p.copy(T.normals[0]).multiplyScalar(J.x),S.copy(T.binormals[0]).multiplyScalar(J.y),x.copy(b[0]).add(p).add(S),W(x.x,x.y,x.z)):W(J.x,J.y,0)}for(let N=1;N<=f;N++)for(let J=0;J<A;J++){let X=h?V(w[J],ot[J],St):w[J];_?(p.copy(T.normals[N]).multiplyScalar(X.x),S.copy(T.binormals[N]).multiplyScalar(X.y),x.copy(b[N]).add(p).add(S),W(x.x,x.y,x.z)):W(X.x,X.y,m/f*N)}for(let N=g-1;N>=0;N--){let J=N/g,X=v*Math.cos(J*Math.PI/2),pt=u*Math.sin(J*Math.PI/2)+y;for(let Mt=0,wt=k.length;Mt<wt;Mt++){let Dt=V(k[Mt],B[Mt],pt);W(Dt.x,Dt.y,m+X)}for(let Mt=0,wt=R.length;Mt<wt;Mt++){let Dt=R[Mt];st=j[Mt];for(let Ft=0,q=Dt.length;Ft<q;Ft++){let Y=V(Dt[Ft],st[Ft],pt);_?W(Y.x,Y.y+b[f-1].y,b[f-1].x+X):W(Y.x,Y.y,m+X)}}}zt(),Nt();function zt(){let N=s.length/3;if(h){let J=0,X=A*J;for(let pt=0;pt<tt;pt++){let Mt=Pt[pt];ut(Mt[2]+X,Mt[1]+X,Mt[0]+X)}J=f+g*2,X=A*J;for(let pt=0;pt<tt;pt++){let Mt=Pt[pt];ut(Mt[0]+X,Mt[1]+X,Mt[2]+X)}}else{for(let J=0;J<tt;J++){let X=Pt[J];ut(X[2],X[1],X[0])}for(let J=0;J<tt;J++){let X=Pt[J];ut(X[0]+A*f,X[1]+A*f,X[2]+A*f)}}i.addGroup(N,s.length/3-N,0)}function Nt(){let N=s.length/3,J=0;mt(k,J),J+=k.length;for(let X=0,pt=R.length;X<pt;X++){let Mt=R[X];mt(Mt,J),J+=Mt.length}i.addGroup(N,s.length/3-N,1)}function mt(N,J){let X=N.length;for(;--X>=0;){let pt=X,Mt=X-1;Mt<0&&(Mt=N.length-1);for(let wt=0,Dt=f+g*2;wt<Dt;wt++){let Ft=A*wt,q=A*(wt+1),Y=J+pt+Ft,I=J+Mt+Ft,rt=J+Mt+q,ct=J+pt+q;K(Y,I,rt,ct)}}}function W(N,J,X){l.push(N),l.push(J),l.push(X)}function ut(N,J,X){ht(N),ht(J),ht(X);let pt=s.length/3,Mt=M.generateTopUV(i,s,pt-3,pt-2,pt-1);z(Mt[0]),z(Mt[1]),z(Mt[2])}function K(N,J,X,pt){ht(N),ht(J),ht(pt),ht(J),ht(X),ht(pt);let Mt=s.length/3,wt=M.generateSideWallUV(i,s,Mt-6,Mt-3,Mt-2,Mt-1);z(wt[0]),z(wt[1]),z(wt[3]),z(wt[1]),z(wt[2]),z(wt[3])}function ht(N){s.push(l[N*3+0]),s.push(l[N*3+1]),s.push(l[N*3+2])}function z(N){r.push(N.x),r.push(N.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Bm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ja[s.type]().fromJSON(s)),new n(i,t.options)}},km={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],f=t[s*3+1];return[new Wt(r,o),new Wt(a,l),new Wt(c,f)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],f=t[i*3+1],m=t[i*3+2],h=t[s*3],v=t[s*3+1],u=t[s*3+2],y=t[r*3],g=t[r*3+1],d=t[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new Wt(o,1-l),new Wt(c,1-m),new Wt(h,1-u),new Wt(y,1-d)]:[new Wt(a,1-l),new Wt(f,1-m),new Wt(v,1-u),new Wt(g,1-d)]}};function Bm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ts=class n extends qa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ds=class n extends Fe{constructor(t=[new Wt(0,-.5),new Wt(.5,0),new Wt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ce(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],f=1/e,m=new lt,h=new Wt,v=new lt,u=new lt,y=new lt,g=0,d=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,v.x=d*1,v.y=-g,v.z=d*0,y.copy(v),v.normalize(),l.push(v.x,v.y,v.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,v.x=d*1,v.y=-g,v.z=d*0,u.copy(v),v.x+=y.x,v.y+=y.y,v.z+=y.z,v.normalize(),l.push(v.x,v.y,v.z),y.copy(u)}for(let M=0;M<=e;M++){let b=i+M*f*s,_=Math.sin(b),T=Math.cos(b);for(let S=0;S<=t.length-1;S++){m.x=t[S].x*_,m.y=t[S].y,m.z=t[S].x*T,o.push(m.x,m.y,m.z),h.x=M/e,h.y=S/(t.length-1),a.push(h.x,h.y);let p=l[3*S+0]*_,x=l[3*S+1],E=l[3*S+0]*T;c.push(p,x,E)}}for(let M=0;M<e;M++)for(let b=0;b<t.length-1;b++){let _=b+M*t.length,T=_,S=_+t.length,p=_+t.length+1,x=_+1;r.push(T,S,x),r.push(p,x,S)}this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("uv",new ae(a,2)),this.setAttribute("normal",new ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var yn=class n extends Fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,f=l+1,m=t/a,h=e/l,v=[],u=[],y=[],g=[];for(let d=0;d<f;d++){let M=d*h-o;for(let b=0;b<c;b++){let _=b*m-r;u.push(_,-M,0),y.push(0,0,1),g.push(b/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<a;M++){let b=M+c*d,_=M+c*(d+1),T=M+1+c*(d+1),S=M+1+c*d;v.push(b,_,S),v.push(_,T,S)}this.setIndex(v),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(y,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ps=class n extends Fe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],f=[],m=t,h=(e-t)/s,v=new lt,u=new Wt;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){let d=r+g/i*o;v.x=m*Math.cos(d),v.y=m*Math.sin(d),l.push(v.x,v.y,v.z),c.push(0,0,1),u.x=(v.x/e+1)/2,u.y=(v.y/e+1)/2,f.push(u.x,u.y)}m+=h}for(let y=0;y<s;y++){let g=y*(i+1);for(let d=0;d<i;d++){let M=d+g,b=M,_=M+i+1,T=M+i+2,S=M+1;a.push(b,_,S),a.push(_,T,S)}}this.setIndex(a),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var We=class n extends Fe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,f=[],m=new lt,h=new lt,v=[],u=[],y=[],g=[];for(let d=0;d<=i;d++){let M=[],b=d/i,_=o+b*a,T=t*Math.cos(_),S=Math.sqrt(t*t-T*T),p=0;d===0&&o===0?p=.5/e:d===i&&l===Math.PI&&(p=-.5/e);for(let x=0;x<=e;x++){let E=x/e,w=s+E*r;m.x=-S*Math.cos(w),m.y=T,m.z=S*Math.sin(w),u.push(m.x,m.y,m.z),h.copy(m).normalize(),y.push(h.x,h.y,h.z),g.push(E+p,1-b),M.push(c++)}f.push(M)}for(let d=0;d<i;d++)for(let M=0;M<e;M++){let b=f[d][M+1],_=f[d][M],T=f[d+1][M],S=f[d+1][M+1];(d!==0||o>0)&&v.push(b,_,S),(d!==i-1||l<Math.PI)&&v.push(_,T,S)}this.setIndex(v),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(y,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Oi=class n extends Fe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],m=[],h=new lt,v=new lt,u=new lt;for(let y=0;y<=i;y++){let g=o+y/i*a;for(let d=0;d<=s;d++){let M=d/s*r;v.x=(t+e*Math.cos(g))*Math.cos(M),v.y=(t+e*Math.cos(g))*Math.sin(M),v.z=e*Math.sin(g),c.push(v.x,v.y,v.z),h.x=t*Math.cos(M),h.y=t*Math.sin(M),u.subVectors(v,h).normalize(),f.push(u.x,u.y,u.z),m.push(d/s),m.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=s;g++){let d=(s+1)*y+g-1,M=(s+1)*(y-1)+g-1,b=(s+1)*(y-1)+g,_=(s+1)*y+g;l.push(d,M,_),l.push(M,b,_)}this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var bi=class n extends Fe{constructor(t=new Qi(new lt(-1,-1,0),new lt(-1,1,0),new lt(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new lt,l=new lt,c=new Wt,f=new lt,m=[],h=[],v=[],u=[];y(),this.setIndex(u),this.setAttribute("position",new ae(m,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(v,2));function y(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),M(),d()}function g(b){f=t.getPointAt(b/e,f);let _=o.normals[b],T=o.binormals[b];for(let S=0;S<=s;S++){let p=S/s*Math.PI*2,x=Math.sin(p),E=-Math.cos(p);l.x=E*_.x+x*T.x,l.y=E*_.y+x*T.y,l.z=E*_.z+x*T.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=f.x+i*l.x,a.y=f.y+i*l.y,a.z=f.z+i*l.z,m.push(a.x,a.y,a.z)}}function d(){for(let b=1;b<=e;b++)for(let _=1;_<=s;_++){let T=(s+1)*(b-1)+(_-1),S=(s+1)*b+(_-1),p=(s+1)*b+_,x=(s+1)*(b-1)+_;u.push(T,S,x),u.push(S,p,x)}}function M(){for(let b=0;b<=e;b++)for(let _=0;_<=s;_++)c.x=b/e,c.y=_/s,v.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ja[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Hs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Qu(s))s.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Qu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Cn(n){let t={};for(let e=0;e<n.length;e++){let i=Hs(n[e]);for(let s in i)t[s]=i[s]}return t}function Qu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Hm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Nh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var Gf={clone:Hs,merge:Cn},Vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends Ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vm,this.fragmentShader=Wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=Hm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Le().setHex(s.value);break;case"v2":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new lt().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ee().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ve().fromArray(s.value);break;case"m4":this.uniforms[i].value=new be().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ka=class extends _n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ja=class extends Ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qa=class extends Ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ar(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ta(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ms=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tl=class extends ms{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$c,endingEnd:$c}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kc:r=t,a=2*e-i;break;case jc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Kc:o=t,l=2*i-e;break;case jc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,m=this._offsetNext,h=this._weightPrev,v=this._weightNext,u=(i-e)/(s-e),y=u*u,g=y*u,d=-h*g+2*h*y-h*u,M=(1+h)*g+(-1.5-2*h)*y+(-.5+h)*u+1,b=(-1-v)*g+(1.5+v)*y+.5*u,_=v*g-v*y;for(let T=0;T!==a;++T)r[T]=d*o[f+T]+M*o[c+T]+b*o[l+T]+_*o[m+T];return r}},el=class extends ms{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(i-e)/(s-e),m=1-f;for(let h=0;h!==a;++h)r[h]=o[c+h]*m+o[l+h]*f;return r}},nl=class extends ms{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},il=class extends ms{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this.inTangents,m=this.outTangents;if(!f||!m){let u=(i-e)/(s-e),y=1-u;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*u;return r}let h=a*2,v=t-1;for(let u=0;u!==a;++u){let y=o[c+u],g=o[l+u],d=v*h+u*2,M=m[d],b=m[d+1],_=t*h+u*2,T=f[_],S=f[_+1],p=qm(i,e,M,T,s);r[u]=Zf(p,y,b,S,g)}return r}};function Zf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Xm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function qm(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Zf(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Xm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Zn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ar(e,this.TimeBufferType),this.values=ar(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ar(t.times,Array),values:ar(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ta(t.settings)&&(i.settings={inTangents:ar(t.settings.inTangents,Array),outTangents:ar(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new il(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case eo:e=this.InterpolantFactoryMethodDiscrete;break;case ka:e=this.InterpolantFactoryMethodLinear;break;case Ca:e=this.InterpolantFactoryMethodSmooth;break;case Jc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return de("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return ka;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return Jc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ta(this.settings)&&(tf(this.settings.inTangents,t),tf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ta(this.settings)&&(ef(this.settings.inTangents,t),ef(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(pe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(pe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){pe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){pe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Xp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){pe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ca,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let m=a*i,h=m-i,v=m+i;for(let u=0;u!==i;++u){let y=e[m+u];if(y!==e[h+u]||y!==e[v+u]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let m=a*i,h=o*i;for(let v=0;v!==i;++v)e[h+v]=e[m+v]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function ef(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=ka;var gs=class extends Zn{constructor(t,e,i){super(t,e,i)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=eo;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Zn{constructor(t,e,i,s){super(t,e,i,s)}};sl.prototype.ValueTypeName="color";var rl=class extends Zn{constructor(t,e,i,s){super(t,e,i,s)}};rl.prototype.ValueTypeName="number";var ol=class extends ms{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)on.slerpFlat(r,0,o,c-a,o,c,l);return r}},wo=class extends Zn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ol(this.times,this.values,this.getValueSize(),t)}};wo.prototype.ValueTypeName="quaternion";wo.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Zn{constructor(t,e,i){super(t,e,i)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=eo;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends Zn{constructor(t,e,i,s){super(t,e,i,s)}};al.prototype.ValueTypeName="vector";var ll=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,m){return c.push(f,m),this},this.removeHandler=function(f){let m=c.indexOf(f);return m!==-1&&c.splice(m,2),this},this.getHandler=function(f){for(let m=0,h=c.length;m<h;m+=2){let v=c[m],u=c[m+1];if(v.global&&(v.lastIndex=0),v.test(f))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jf=new ll,cl=class{constructor(t){this.manager=t!==void 0?t:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};cl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ea=new lt,Aa=new on,Pi=new lt,vs=class extends _i{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ea,Aa,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Aa,Pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ea,Aa,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Aa,Pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hs=new lt,nf=new Wt,sf=new Wt,En=class extends vs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_c*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ba*2*Math.atan(Math.tan(_c*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,nf,sf),e.subVectors(sf,nf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_c*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var hl=class extends vs{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Si=class extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var lr=-90,cr=1,br=class extends _i{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(lr,cr,t,e);s.layers=this.layers,this.add(s);let r=new En(lr,cr,t,e);r.layers=this.layers,this.add(r);let o=new En(lr,cr,t,e);o.layers=this.layers,this.add(o);let a=new En(lr,cr,t,e);a.layers=this.layers,this.add(a);let l=new En(lr,cr,t,e);l.layers=this.layers,this.add(l);let c=new En(lr,cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===io)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,m=t.getRenderTarget(),h=t.getActiveCubeFace(),v=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(m,h,v),t.xr.enabled=u,i.texture.needsPMREMUpdate=!0}},ul=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Dh="\\[\\]\\.:\\/",Ym=new RegExp("["+Dh+"]","g"),Fh="[^"+Dh+"]",Gm="[^"+Dh.replace("\\.","")+"]",Zm=/((?:WC+[\/:])*)/.source.replace("WC",Fh),Jm=/(WCOD+)?/.source.replace("WCOD",Gm),$m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),Km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),jm=new RegExp("^"+Zm+Jm+$m+Km+"$"),Qm=["material","materials","bones","map"],Ra=["__proto__","constructor","prototype"],nh=class{constructor(t,e,i){let s=i||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ym,"")}static parseTrackName(t){let e=jm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Qm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){de("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ra.includes(i)||Ra.includes(e.objectIndex)||Ra.includes(s)||Ra.includes(r)){pe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;pe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){pe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=nh;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dy=new Float32Array(1);var rf=new be,To=class{constructor(t,e,i=0,s=1/0){this.ray=new xr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):pe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rf),this}intersectObject(t,e=!0,i=[]){return ih(t,this,i,e),i.sort(of),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)ih(t[s],this,i,e);return i.sort(of),i}};function of(n,t){return n.distance-t.distance}function ih(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)ih(r[o],t,e,!0)}}var Hh=class Hh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Hh.prototype.isMatrix2=!0;var sh=Hh;function Uh(n,t,e,i){let s=t0(i);switch(e){case Sh:return n*t;case Er:return n*t/s.components*s.byteLength;case vl:return n*t/s.components*s.byteLength;case Bi:return n*t*2/s.components*s.byteLength;case yl:return n*t*2/s.components*s.byteLength;case wh:return n*t*3/s.components*s.byteLength;case si:return n*t*4/s.components*s.byteLength;case _l:return n*t*4/s.components*s.byteLength;case Io:case Lo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case No:case Do:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bl:case wl:return Math.max(n,16)*Math.max(t,8)/4;case Ml:case Sl:return Math.max(n,8)*Math.max(t,8)/2;case Tl:case El:case Rl:case Cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Al:case Fo:case Pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case zl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case kl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ql:case Yl:case Gl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Zl:case Jl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Uo:case $l:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t0(n){switch(n){case Un:case yh:return{byteLength:1,components:1};case Tr:case _h:case Ti:return{byteLength:2,components:1};case gl:case xl:return{byteLength:2,components:4};case wi:case ml:case Wn:return{byteLength:4,components:1};case Mh:case bh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xd(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function n0(n){let t=new WeakMap;function e(l,c){let f=l.array,m=l.usage,h=f.byteLength,v=n.createBuffer();n.bindBuffer(c,v),n.bufferData(c,f,m),l.onUploadCallback();let u;if(f instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)u=n.HALF_FLOAT;else if(f instanceof Uint16Array)u=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)u=n.SHORT;else if(f instanceof Uint32Array)u=n.UNSIGNED_INT;else if(f instanceof Int32Array)u=n.INT;else if(f instanceof Int8Array)u=n.BYTE;else if(f instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:v,type:u,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,f){let m=c.array,h=c.updateRanges;if(n.bindBuffer(f,l),h.length===0)n.bufferSubData(f,0,m);else{h.sort(s);let v=0;for(let u=1;u<h.length;u++){let y=h[v],g=h[u];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++v,h[v]=g)}h.length=v+1;for(let u=0,y=h.length;u<y;u++){let g=h[u];n.bufferSubData(f,g.start*m.BYTES_PER_ELEMENT,m,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:r,remove:o,update:a}}var i0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s0=`#ifdef USE_ALPHAHASH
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
#endif`,r0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c0=`#ifdef USE_AOMAP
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
#endif`,h0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u0=`#ifdef USE_BATCHING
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
#endif`,f0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g0=`#ifdef USE_IRIDESCENCE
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
#endif`,x0=`#ifdef USE_BUMPMAP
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,E0=`#define PI 3.141592653589793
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
} // validated`,A0=`vec3 transformedNormal = objectNormal;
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
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L0="gl_FragColor = linearToOutputTexel( gl_FragColor );",N0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W0=`#ifdef USE_GRADIENTMAP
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
}`,X0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Z0=`#ifdef USE_ANISOTROPY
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
#endif`,J0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q0=`PhysicalMaterial material;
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
#endif`,tg=`uniform sampler2D dfgLUT;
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
}`,eg=`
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fg=`#if defined( USE_POINTS_UV )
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
#endif`,dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gg=`#if defined( USE_MORPHCOLORS )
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
#endif`,xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`#ifdef USE_MORPHTARGETS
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
#endif`,yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tg=`#ifdef USE_NORMALMAP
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
#endif`,Eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hg=`float getShadowMask() {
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
}`,Vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wg=`#ifdef USE_SKINNING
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
#endif`,Xg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$g=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform float backgroundBlurriness;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`#include <common>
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
}`,cx=`#if DEPTH_PACKING == 3200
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
}`,hx=`#define DISTANCE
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
}`,ux=`#define DISTANCE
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`uniform float scale;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,xx=`uniform vec3 diffuse;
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
}`,vx=`#define LAMBERT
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
}`,yx=`#define LAMBERT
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
}`,_x=`#define MATCAP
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
}`,Mx=`#define MATCAP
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
}`,bx=`#define NORMAL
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
}`,Sx=`#define NORMAL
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
}`,wx=`#define PHONG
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
}`,Tx=`#define PHONG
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
}`,Ex=`#define STANDARD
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
}`,Ax=`#define STANDARD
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
}`,Rx=`#define TOON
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
}`,Cx=`#define TOON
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
}`,Px=`uniform float size;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Nx=`uniform vec3 color;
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
}`,Dx=`uniform float rotation;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:i0,alphahash_pars_fragment:s0,alphamap_fragment:r0,alphamap_pars_fragment:o0,alphatest_fragment:a0,alphatest_pars_fragment:l0,aomap_fragment:c0,aomap_pars_fragment:h0,batching_pars_vertex:u0,batching_vertex:f0,begin_vertex:d0,beginnormal_vertex:p0,bsdfs:m0,iridescence_fragment:g0,bumpmap_pars_fragment:x0,clipping_planes_fragment:v0,clipping_planes_pars_fragment:y0,clipping_planes_pars_vertex:_0,clipping_planes_vertex:M0,color_fragment:b0,color_pars_fragment:S0,color_pars_vertex:w0,color_vertex:T0,common:E0,defaultnormal_vertex:A0,displacementmap_pars_vertex:R0,displacementmap_vertex:C0,emissivemap_fragment:P0,emissivemap_pars_fragment:I0,colorspace_fragment:L0,colorspace_pars_fragment:N0,envmap_fragment:D0,envmap_common_pars_fragment:F0,envmap_pars_fragment:U0,envmap_pars_vertex:z0,envmap_physical_pars_fragment:Z0,envmap_vertex:O0,fog_vertex:k0,fog_pars_vertex:B0,fog_fragment:H0,fog_pars_fragment:V0,gradientmap_pars_fragment:W0,lightmap_pars_fragment:X0,lights_lambert_fragment:q0,lights_lambert_pars_fragment:Y0,lights_pars_begin:G0,lights_toon_fragment:J0,lights_toon_pars_fragment:$0,lights_phong_fragment:K0,lights_phong_pars_fragment:j0,lights_physical_fragment:Q0,lights_physical_pars_fragment:tg,lights_fragment_begin:eg,lights_fragment_maps:ng,lights_fragment_end:ig,lightprobes_pars_fragment:sg,logdepthbuf_fragment:rg,logdepthbuf_pars_fragment:og,logdepthbuf_pars_vertex:ag,logdepthbuf_vertex:lg,map_fragment:cg,map_pars_fragment:hg,map_particle_fragment:ug,map_particle_pars_fragment:fg,metalnessmap_fragment:dg,metalnessmap_pars_fragment:pg,morphinstance_vertex:mg,morphcolor_vertex:gg,morphnormal_vertex:xg,morphtarget_pars_vertex:vg,morphtarget_vertex:yg,normal_fragment_begin:_g,normal_fragment_maps:Mg,normal_pars_fragment:bg,normal_pars_vertex:Sg,normal_vertex:wg,normalmap_pars_fragment:Tg,clearcoat_normal_fragment_begin:Eg,clearcoat_normal_fragment_maps:Ag,clearcoat_pars_fragment:Rg,iridescence_pars_fragment:Cg,opaque_fragment:Pg,packing:Ig,premultiplied_alpha_fragment:Lg,project_vertex:Ng,dithering_fragment:Dg,dithering_pars_fragment:Fg,roughnessmap_fragment:Ug,roughnessmap_pars_fragment:zg,shadowmap_pars_fragment:Og,shadowmap_pars_vertex:kg,shadowmap_vertex:Bg,shadowmask_pars_fragment:Hg,skinbase_vertex:Vg,skinning_pars_vertex:Wg,skinning_vertex:Xg,skinnormal_vertex:qg,specularmap_fragment:Yg,specularmap_pars_fragment:Gg,tonemapping_fragment:Zg,tonemapping_pars_fragment:Jg,transmission_fragment:$g,transmission_pars_fragment:Kg,uv_pars_fragment:jg,uv_pars_vertex:Qg,uv_vertex:tx,worldpos_vertex:ex,background_vert:nx,background_frag:ix,backgroundCube_vert:sx,backgroundCube_frag:rx,cube_vert:ox,cube_frag:ax,depth_vert:lx,depth_frag:cx,distance_vert:hx,distance_frag:ux,equirect_vert:fx,equirect_frag:dx,linedashed_vert:px,linedashed_frag:mx,meshbasic_vert:gx,meshbasic_frag:xx,meshlambert_vert:vx,meshlambert_frag:yx,meshmatcap_vert:_x,meshmatcap_frag:Mx,meshnormal_vert:bx,meshnormal_frag:Sx,meshphong_vert:wx,meshphong_frag:Tx,meshphysical_vert:Ex,meshphysical_frag:Ax,meshtoon_vert:Rx,meshtoon_frag:Cx,points_vert:Px,points_frag:Ix,shadow_vert:Lx,shadow_frag:Nx,sprite_vert:Dx,sprite_frag:Fx},ko=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new uo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fs(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:Hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:zs});r.uniforms.tEquirect.value=e;let o=new ie(s,r),a=e.minFilter;return e.minFilter===Vn&&(e.minFilter=$e),new br(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},tc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new br(1,10,null),this._boxMesh=new ie(new fs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ns||t.mapping===ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$f(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$f(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ec(n,t,e){return new ko(n,{minFilter:Vn,generateMipmaps:t,type:Ti,colorSpace:Ki,depthBuffer:e})}function Cr(n,t,e){return new _n({name:n,uniforms:t,vertexShader:Ae.cube_vert,fragmentShader:e,side:un,blending:zs,depthTest:!1,depthWrite:!1})}function $f(n){return Cr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kf(n){return Cr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ux=256,jf=256,zx=512,Xh=class{constructor(t){this._cubeMapGenerator=new tc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Kl(6/r),16),Ux),a=Math.min(2*o,jf),l=2/a,c=2/o,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=ec(o,!1,!1),i.texture.minFilter=$e);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ox());let h=this._blurMaterial.uniforms;return h.envMap.value=m.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(m.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ns||t.mapping===ys?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Kl(s),jf),zx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ec(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ox(){return Cr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Qt={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Vi={basic:{uniforms:Cn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Cn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Cn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Cn([Qt.common,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.roughnessmap,Qt.metalnessmap,Qt.fog,Qt.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Cn([Qt.common,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.gradientmap,Qt.fog,Qt.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Cn([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Cn([Qt.points,Qt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Cn([Qt.common,Qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Cn([Qt.common,Qt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Cn([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Cn([Qt.sprite,Qt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:Cn([Qt.common,Qt.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:Cn([Qt.lights,Qt.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};Vi.physical={uniforms:Cn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var jl={r:0,b:0,g:0},kx=new be,vd=new ve;vd.set(-1,0,0,0,1,0,0,0,1);function Bx(n,t,e,i,s,r){let o=new Le(0),a=s===!0?0:1,l,c,f=null,m=0,h=null,v=new WeakMap,u=null;function y(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let p=S.mapping;(p===ns||p===ys||p===Co||p===Po)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(T):S=t.get(S)}return S}function g(T){let S=T.background,p=v.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},v.set(T,p));let x=T.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==x){let E=S.image;if(!(E&&(S.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;u===null&&(u=new Xh(n)),p.renderTarget=u.fromTexture(S,x,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=x}return p.renderTarget.texture}function d(T){let S=!1,p=y(T);p===null?b(o,a):p&&p.isColor&&(b(p,1),S=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?e.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(T,S){let p=y(S);p&&p.isCubeTexture?(c===void 0&&(c=new ie(new fs(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Hs(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kx.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vd),c.material.toneMapped=De.getTransfer(p.colorSpace)!==Ve,(f!==p||m!==p.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=p,m=p.version,h=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new ie(new yn(2,2),new _n({name:"BackgroundMaterial",uniforms:Hs(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=De.getTransfer(p.colorSpace)!==Ve,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(f!==p||m!==p.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=p,m=p.version,h=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function b(T,S){T.getRGB(jl,Nh(n)),e.buffers.color.setClear(jl.r,jl.g,jl.b,S,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),v=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),a=S,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,b(o,a)},render:d,addToRenderList:M,dispose:_}}function Hx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(R,P,L,U,k){let V=!1,A=m(R,U,L,P);r!==A&&(r=A,c(r.object)),V=v(R,U,L,k),V&&u(R,U,L,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(R,P,L,U),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function f(R){return n.deleteVertexArray(R)}function m(R,P,L,U){let k=U.wireframe===!0,V=i[P.id];V===void 0&&(V={},i[P.id]=V);let A=R.isInstancedMesh===!0?R.id:0,F=V[A];F===void 0&&(F={},V[A]=F);let B=F[L.id];B===void 0&&(B={},F[L.id]=B);let j=B[k];return j===void 0&&(j=h(l()),B[k]=j),j}function h(R){let P=[],L=[],U=[];for(let k=0;k<e;k++)P[k]=0,L[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:U,object:R,attributes:{},index:null}}function v(R,P,L,U){let k=r.attributes,V=P.attributes,A=0,F=L.getAttributes();for(let B in F)if(F[B].location>=0){let st=k[B],ot=V[B];if(ot===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(ot=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(ot=R.instanceColor)),st===void 0||st.attribute!==ot||ot&&st.data!==ot.data)return!0;A++}return r.attributesNum!==A||r.index!==U}function u(R,P,L,U){let k={},V=P.attributes,A=0,F=L.getAttributes();for(let B in F)if(F[B].location>=0){let st=V[B];st===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(st=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(st=R.instanceColor));let ot={};ot.attribute=st,st&&st.data&&(ot.data=st.data),k[B]=ot,A++}r.attributes=k,r.attributesNum=A,r.index=U}function y(){let R=r.newAttributes;for(let P=0,L=R.length;P<L;P++)R[P]=0}function g(R){d(R,0)}function d(R,P){let L=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;L[R]=1,U[R]===0&&(n.enableVertexAttribArray(R),U[R]=1),k[R]!==P&&(n.vertexAttribDivisor(R,P),k[R]=P)}function M(){let R=r.newAttributes,P=r.enabledAttributes;for(let L=0,U=P.length;L<U;L++)P[L]!==R[L]&&(n.disableVertexAttribArray(L),P[L]=0)}function b(R,P,L,U,k,V,A){A===!0?n.vertexAttribIPointer(R,P,L,k,V):n.vertexAttribPointer(R,P,L,U,k,V)}function _(R,P,L,U){y();let k=U.attributes,V=L.getAttributes(),A=P.defaultAttributeValues;for(let F in V){let B=V[F];if(B.location>=0){let j=k[F];if(j===void 0&&(F==="instanceMatrix"&&R.instanceMatrix&&(j=R.instanceMatrix),F==="instanceColor"&&R.instanceColor&&(j=R.instanceColor)),j!==void 0){let st=j.normalized,ot=j.itemSize,Pt=t.get(j);if(Pt===void 0)continue;let tt=Pt.buffer,St=Pt.type,zt=Pt.bytesPerElement,Nt=St===n.INT||St===n.UNSIGNED_INT||j.gpuType===ml;if(j.isInterleavedBufferAttribute){let mt=j.data,W=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,ut=j.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let K=0;K<B.locationSize;K++)d(B.location+K,mt.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let K=0;K<B.locationSize;K++)g(B.location+K);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let K=0;K<B.locationSize;K++)b(B.location+K,ot/B.locationSize,St,st,W*zt,(ut+ot/B.locationSize*K)*zt,Nt)}else{if(j.isInstancedBufferAttribute){for(let mt=0;mt<B.locationSize;mt++)d(B.location+mt,j.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let mt=0;mt<B.locationSize;mt++)g(B.location+mt);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let mt=0;mt<B.locationSize;mt++)b(B.location+mt,ot/B.locationSize,St,st,ot*zt,ot/B.locationSize*mt*zt,Nt)}}else if(A!==void 0){let st=A[F];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(B.location,st);break;case 3:n.vertexAttrib3fv(B.location,st);break;case 4:n.vertexAttrib4fv(B.location,st);break;default:n.vertexAttrib1fv(B.location,st)}}}}M()}function T(){E();for(let R in i){let P=i[R];for(let L in P){let U=P[L];for(let k in U){let V=U[k];for(let A in V)f(V[A].object),delete V[A];delete U[k]}}delete i[R]}}function S(R){if(i[R.id]===void 0)return;let P=i[R.id];for(let L in P){let U=P[L];for(let k in U){let V=U[k];for(let A in V)f(V[A].object),delete V[A];delete U[k]}}delete i[R.id]}function p(R){for(let P in i){let L=i[P];for(let U in L){let k=L[U];if(k[R.id]===void 0)continue;let V=k[R.id];for(let A in V)f(V[A].object),delete V[A];delete k[R.id]}}}function x(R){for(let P in i){let L=i[P],U=R.isInstancedMesh===!0?R.id:0,k=L[U];if(k!==void 0){for(let V in k){let A=k[V];for(let F in A)f(A[F].object),delete A[F];delete k[V]}delete L[U],Object.keys(L).length===0&&delete i[P]}}}function E(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:x,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}function Vx(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),e.update(c,i,f))}function a(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let h=0;for(let v=0;v<f;v++)h+=c[v];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Wx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==si&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let x=p===Ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Un&&p!==Wn&&!x&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(de("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&de("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&de("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:m,maxTextures:v,maxVertexTextures:u,maxTextureSize:y,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:_,maxSamples:T,samples:S}}function Xx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new vi,a=new ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){let v=m.length!==0||h||i!==0||s;return s=h,i=m.length,v},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,h){e=f(m,h,0)},this.setState=function(m,h,v){let u=m.clippingPlanes,y=m.clipIntersection,g=m.clipShadows,d=n.get(m);if(!s||u===null||u.length===0||r&&!g)r?f(null):c();else{let M=r?0:i,b=M*4,_=d.clippingState||null;l.value=_,_=f(u,h,b,v);for(let T=0;T!==b;++T)_[T]=e[T];d.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(m,h,v,u){let y=m!==null?m.length:0,g=null;if(y!==0){if(g=l.value,u!==!0||g===null){let d=v+y*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<d)&&(g=new Float32Array(d));for(let b=0,_=v;b!==y;++b,_+=4)o.copy(m[b]).applyMatrix4(M,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var Qf=256,qx=3,Yx=20,yd=256,_d=16,Gx=3,Zx=new lt,Jx=new Le,nc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Zx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,h=l.autoClearColor,v=l.autoClearDepth,u=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Jx));let g=new br(i,s,f);return g.position.copy(a),g.update(l,t),l.autoClear=m,l.autoClearColor=h,l.autoClearDepth=v,l.autoClearStencil=u,t.background=y,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qf,Kl(t))}_fromTexture(t,e){t.mapping===ns||t.mapping===ys?this._setSize(t.image.length===0?Qf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ec(t,!1,!1),i=Math.log2(t)-qx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ec(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$x(),this._integrationMaterial=Kx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/_d);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Gx)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(yd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=jx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function $x(){return Cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yd}u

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
	`)}function Kx(){return Cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_d}},`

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
	`)}function jx(){return Cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yx}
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
	`)}function Qx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,v=!1){return h==null?null:v?o(h):r(h)}function r(h){if(h&&h.isTexture){let v=h.mapping;if(v===Co||v===Po)if(t.has(h)){let u=t.get(h).texture;return a(u,h.mapping)}else{let u=h.image;if(u&&u.height>0){let y=new ko(u.height);return y.fromEquirectangularTexture(n,h),t.set(h,y),h.addEventListener("dispose",c),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let v=h.mapping,u=v===Co||v===Po,y=v===ns||v===ys;if(u||y){let g=e.get(h),d=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new nc(n)),g=u?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let M=h.image;return u&&M&&M.height>0||y&&M&&l(M)?(i===null&&(i=new nc(n)),g=u?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",f),g.texture):null}}}return h}function a(h,v){return v===Co?h.mapping=ns:v===Po&&(h.mapping=ys),h}function l(h){let v=0,u=6;for(let y=0;y<u;y++)h[y]!==void 0&&v++;return v===u}function c(h){let v=h.target;v.removeEventListener("dispose",c);let u=t.get(v);u!==void 0&&(t.delete(v),u.dispose())}function f(h){let v=h.target;v.removeEventListener("dispose",f);let u=e.get(v);u!==void 0&&(e.delete(v),u.dispose())}function m(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function t1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Li("WebGLRenderer: "+i+" extension not supported."),s}}}function e1(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(u=>delete s[u]);function a(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id],o.unregister(u);let y=r.get(u);y&&(t.remove(y),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function c(u,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function f(u){let y=u.attributes;for(let g in y)t.update(y[g],n.ARRAY_BUFFER)}function m(u){let y=u.index,g=u.attributes.position,d=0;if(g===void 0)return;let M=y!==null?y.count:g.count-1,b=g.count>=65535?lo:ao,_=new b(Math.ceil(M/3)*6,1),T=_.array;if(y!==null){let p=y.array;d=y.version;for(let x=0,E=0;x<M;x+=3){let w=p[x+0],R=p[x+1],P=p[x+2];T[E++]=w,T[E++]=R,T[E++]=R,T[E++]=P,T[E++]=P,T[E++]=w}}else{d=g.version;for(let p=0,x=0;p<M;p+=3){let E=p+0,w=p+1,R=p+2;T[x++]=E,T[x++]=w,T[x++]=w,T[x++]=R,T[x++]=R,T[x++]=E}}_.version=d;let S=r.get(u);S&&t.remove(S),r.set(u,_)}function h(u){let y=r.get(u);if(y){let g=u.index;g!==null&&y.version<g.version&&m(u)}else m(u);return r.get(u)}function v(){for(let u in s){let y=s[u].deref();y!==void 0&&l(y)}}return{get:c,update:f,getWireframeAttribute:h,dispose:v}}function n1(n,t,e){let i;function s(m){i=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,h){n.drawElements(i,h,r,m*o),e.update(h,i,1)}function c(m,h,v){v!==0&&(n.drawElementsInstanced(i,h,r,m*o,v),e.update(h,i,v))}function f(m,h,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,m,0,v);let y=0;for(let g=0;g<v;g++)y+=h[g];e.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function i1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:pe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function s1(n,t,e){let i=new WeakMap,s=new Ee;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=f!==void 0?f.length:0,h=i.get(a);if(h===void 0||h.count!==m){let E=function(){p.dispose(),i.delete(a),a.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let v=a.morphAttributes.position!==void 0,u=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;v===!0&&(b=1),u===!0&&(b=2),y===!0&&(b=3);let _=a.attributes.position.count*b,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*T*4*m),p=new ro(S,_,T,m);p.type=Wn,p.needsUpdate=!0;let x=b*4;for(let w=0;w<m;w++){let R=g[w],P=d[w],L=M[w],U=_*T*4*w;for(let k=0;k<R.count;k++){let V=k*x;v===!0&&(s.fromBufferAttribute(R,k),S[U+V+0]=s.x,S[U+V+1]=s.y,S[U+V+2]=s.z,S[U+V+3]=0),u===!0&&(s.fromBufferAttribute(P,k),S[U+V+4]=s.x,S[U+V+5]=s.y,S[U+V+6]=s.z,S[U+V+7]=0),y===!0&&(s.fromBufferAttribute(L,k),S[U+V+8]=s.x,S[U+V+9]=s.y,S[U+V+10]=s.z,S[U+V+11]=L.itemSize===4?s.w:1)}}h={count:m,texture:p,size:new Wt(_,T)},i.set(a,h),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let v=0;for(let y=0;y<c.length;y++)v+=c[y];let u=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(n,"morphTargetBaseInfluence",u),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function r1(n,t,e,i,s){let r=new WeakMap;function o(c){let f=s.render.frame,m=c.geometry,h=t.get(c,m);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let v=c.skeleton;r.get(v)!==f&&(v.update(),r.set(v,f))}return h}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var o1={[hh]:"LINEAR_TONE_MAPPING",[uh]:"REINHARD_TONE_MAPPING",[fh]:"CINEON_TONE_MAPPING",[dh]:"ACES_FILMIC_TONE_MAPPING",[mh]:"AGX_TONE_MAPPING",[gh]:"NEUTRAL_TONE_MAPPING",[ph]:"CUSTOM_TONE_MAPPING"};function a1(n,t,e,i,s,r){let o=new xn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new Fe;f.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ae([0,2,0,0,2,0],2));let m=new Ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ie(f,m),v=new hl(-1,1,1,-1,0,1),u=null,y=null,g=!1,d,M=null,b=[],_=!1,T=performance.now();this.setSize=function(S,p){o.setSize(S,p),a!==null&&a.setSize(S,p),l!==null&&l.setSize(S,p);for(let x=0;x<b.length;x++){let E=b[x];E.setSize&&E.setSize(S,p)}},this.setEffects=function(S){b=S,_=b.length>0&&b[0].isRenderPass===!0;let p=o.width,x=o.height;b.length>0&&a===null&&(a=new xn(p,x,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new xn(p,x,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&b.some(w=>w.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new ji(p,x),r===!0&&(c.format=ki,c.type=ks)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let w=0;w<b.length;w++){let R=b[w];R.setSize&&R.setSize(p,x),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,p){if(g||S.toneMapping===ii&&b.length===0)return!1;if(M=p,p!==null){let x=p.width,E=p.height;(o.width!==x||o.height!==E)&&this.setSize(x,E)}return _===!1&&S.setRenderTarget(o),d=S.toneMapping,S.toneMapping=ii,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=d,g=!0;let p=performance.now(),x=(p-T)/1e3;T=p;let E=o,w=a;for(let R=0;R<b.length;R++){let P=b[R];P.enabled!==!1&&(P.render(S,w,E,x),P.needsSwap!==!1&&(E=w,w=w===a?l:a))}if(u!==S.outputColorSpace||y!==S.toneMapping){u=S.outputColorSpace,y=S.toneMapping,m.defines={},De.getTransfer(u)===Ve&&(m.defines.SRGB_TRANSFER="");let R=o1[y];R&&(m.defines[R]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=E.texture,S.setRenderTarget(M),S.render(h,v),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),m.dispose()}}var Md=new Dn,bd=new ji(1,1),Sd=new fo(1),wd=new ro,Td=new pr,Ed=new uo,td=[],ed=[],nd=new Float32Array(16),id=new Float32Array(9),sd=new Float32Array(4);function Pr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=td[s];if(r===void 0&&(r=new Float32Array(s),td[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function fn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function dn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function sc(n,t){let e=ed[t];e===void 0&&(e=new Int32Array(t),ed[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function l1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function c1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2fv(this.addr,t),dn(e,t)}}function h1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;n.uniform3fv(this.addr,t),dn(e,t)}}function u1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4fv(this.addr,t),dn(e,t)}}function f1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,i))return;sd.set(i),n.uniformMatrix2fv(this.addr,!1,sd),dn(e,i)}}function d1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,i))return;id.set(i),n.uniformMatrix3fv(this.addr,!1,id),dn(e,i)}}function p1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,i))return;nd.set(i),n.uniformMatrix4fv(this.addr,!1,nd),dn(e,i)}}function m1(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function g1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2iv(this.addr,t),dn(e,t)}}function x1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3iv(this.addr,t),dn(e,t)}}function v1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4iv(this.addr,t),dn(e,t)}}function y1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function _1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2uiv(this.addr,t),dn(e,t)}}function M1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3uiv(this.addr,t),dn(e,t)}}function b1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4uiv(this.addr,t),dn(e,t)}}function rc(n){return n.version===0&&(n.compareFunction=Rh,n.needsUpdate=!0),n}function S1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=rc(bd):r=Md,e.setTexture2D(t||r,s)}function w1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Td,s)}function T1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=rc(Sd):r=Ed,e.setTextureCube(t||r,s)}function E1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||wd,s)}function A1(n){switch(n){case 5126:return l1;case 35664:return c1;case 35665:return h1;case 35666:return u1;case 35674:return f1;case 35675:return d1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return x1;case 35669:case 35673:return v1;case 5125:return y1;case 36294:return _1;case 36295:return M1;case 36296:return b1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return E1}}function R1(n,t){n.uniform1fv(this.addr,t)}function C1(n,t){let e=Pr(t,this.size,2);n.uniform2fv(this.addr,e)}function P1(n,t){let e=Pr(t,this.size,3);n.uniform3fv(this.addr,e)}function I1(n,t){let e=Pr(t,this.size,4);n.uniform4fv(this.addr,e)}function L1(n,t){let e=Pr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function N1(n,t){let e=Pr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function D1(n,t){let e=Pr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function F1(n,t){n.uniform1iv(this.addr,t)}function U1(n,t){n.uniform2iv(this.addr,t)}function z1(n,t){n.uniform3iv(this.addr,t)}function O1(n,t){n.uniform4iv(this.addr,t)}function k1(n,t){n.uniform1uiv(this.addr,t)}function B1(n,t){n.uniform2uiv(this.addr,t)}function H1(n,t){n.uniform3uiv(this.addr,t)}function V1(n,t){n.uniform4uiv(this.addr,t)}function W1(n,t,e){let i=this.cache,s=t.length,r=sc(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=rc(bd):o=Md;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function X1(n,t,e){let i=this.cache,s=t.length,r=sc(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Td,r[o])}function q1(n,t,e){let i=this.cache,s=t.length,r=sc(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=rc(Sd):o=Ed;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Y1(n,t,e){let i=this.cache,s=t.length,r=sc(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wd,r[o])}function G1(n){switch(n){case 5126:return R1;case 35664:return C1;case 35665:return P1;case 35666:return I1;case 35674:return L1;case 35675:return N1;case 35676:return D1;case 5124:case 35670:return F1;case 35667:case 35671:return U1;case 35668:case 35672:return z1;case 35669:case 35673:return O1;case 5125:return k1;case 36294:return B1;case 36295:return H1;case 36296:return V1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return Y1}}var qh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=A1(e.type)}},Yh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=G1(e.type)}},Gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Vh=/(\w+)(\])?(\[|\.)?/g;function rd(n,t){n.seq.push(t),n.map[t.id]=t}function Z1(n,t,e){let i=n.name,s=i.length;for(Vh.lastIndex=0;;){let r=Vh.exec(i),o=Vh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){rd(e,c===void 0?new qh(a,n,t):new Yh(a,n,t));break}else{let m=e.map[a];m===void 0&&(m=new Gh(a),rd(e,m)),e=m}}}var Rr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Z1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function od(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var J1=37297,$1=0;function K1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var ad=new ve;function j1(n){De._getMatrix(ad,De.workingColorSpace,n);let t=`mat3( ${ad.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(n)){case no:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ld(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+K1(n.getShaderSource(t),a)}else return r}function Q1(n,t){let e=j1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tv={[hh]:"Linear",[uh]:"Reinhard",[fh]:"Cineon",[dh]:"ACESFilmic",[mh]:"AgX",[gh]:"Neutral",[ph]:"Custom"};function ev(n,t){let e=tv[t];return e===void 0?(de("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ql=new lt;function nv(){De.getLuminanceCoefficients(Ql);let n=Ql.x.toFixed(4),t=Ql.y.toFixed(4),e=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function sv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function rv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Oo(n){return n!==""}function cd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zh(n){return n.replace(ov,av)}function av(n,t){let e=Ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zh(e)}var lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(n){return n.replace(lv,cv)}function cv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var hv={[Eo]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function uv(n){return hv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fv={[ys]:"ENVMAP_MODE_REFRACTION"};function dv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":fv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pv={[ch]:"ENVMAP_BLENDING_MULTIPLY",[Tf]:"ENVMAP_BLENDING_MIX",[Ef]:"ENVMAP_BLENDING_ADD"};function mv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":pv[n.combine]||"ENVMAP_BLENDING_NONE"}function gv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=uv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=dv(e),m=mv(e),h=iv(e),v=sv(r),u=s.createProgram(),y,g,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Oo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Oo).join(`
`),g.length>0&&(g+=`
`)):(y=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),g=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?Ae.tonemapping_pars_fragment:"",e.toneMapping!==ii?ev("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,Q1("linearToOutputTexel",e.outputColorSpace),nv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oo).join(`
`)),o=Zh(o),o=cd(o,e),o=hd(o,e),a=Zh(a),a=cd(a,e),a=hd(a,e),o=ud(o),a=ud(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=d+y+o,b=d+g+a,_=od(s,s.VERTEX_SHADER,M),T=od(s,s.FRAGMENT_SHADER,b);s.attachShader(u,_),s.attachShader(u,T),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function S(w){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(u)||"",P=s.getShaderInfoLog(_)||"",L=s.getShaderInfoLog(T)||"",U=R.trim(),k=P.trim(),V=L.trim(),A=!0,F=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(A=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,u,_,T);else{let B=ld(s,_,"vertex"),j=ld(s,T,"fragment");pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+B+`
`+j)}else U!==""?de("WebGLProgram: Program Info Log:",U):(k===""||V==="")&&(F=!1);F&&(w.diagnostics={runnable:A,programLog:U,vertexShader:{log:k,prefix:y},fragmentShader:{log:V,prefix:g}})}s.deleteShader(_),s.deleteShader(T),p=new Rr(s,u),x=rv(s,u)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let x;this.getAttributes=function(){return x===void 0&&S(this),x};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(u,J1)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$1++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=_,this.fragmentShader=T,this}var xv=0,Jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new $h(t),e.set(t,i)),i}},$h=class{constructor(t){this.id=xv++,this.code=t,this.usedTimes=0}};function vv(n){return n===Bi||n===Fo||n===Uo}function yv(n,t,e,i,s,r){let o=new mr,a=new Jh,l=new Set,c=[],f=new Map,m=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(p){return l.add(p),p===0?"uv":`uv${p}`}function u(p,x,E,w,R,P){let L=w.fog,U=R.geometry,k=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?w.environment:null,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,A=t.get(p.envMap||k,V),F=h[p.type],B=i.precision;p.precision!==null&&(B=i.getMaxPrecision(p.precision),B!==p.precision&&de("WebGLProgram.getParameters:",p.precision,"not supported, using",B,"instead."));let j=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,st=j!==void 0?j.length:0,ot=0;U.morphAttributes.position!==void 0&&(ot=1),U.morphAttributes.normal!==void 0&&(ot=2),U.morphAttributes.color!==void 0&&(ot=3);let Pt,tt,St,zt;if(F){let jt=Vi[F];Pt=jt.vertexShader,tt=jt.fragmentShader}else{Pt=p.vertexShader,tt=p.fragmentShader;let jt=a.getVertexShaderStage(p),Te=a.getFragmentShaderStage(p);a.update(p,jt,Te),St=jt.id,zt=Te.id}let Nt=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),W=R.isInstancedMesh===!0,ut=R.isBatchedMesh===!0,K=!!p.map,ht=!!p.matcap,z=!!A,N=z&&A.isPMREMTexture===!0,J=!!p.aoMap,X=!!p.lightMap,pt=!!p.bumpMap&&p.wireframe===!1,Mt=!!p.normalMap,wt=!!p.displacementMap,Dt=!!p.emissiveMap,Ft=!!p.metalnessMap,q=!!p.roughnessMap,Y=p.anisotropy>0,I=p.clearcoat>0,rt=p.diffuseRoughness>0,ct=p.dispersion>0,nt=p.retroreflectivity>0,H=p.iridescence>0,ft=p.sheen>0,gt=p.transmission>0,At=Y&&!!p.anisotropyMap,D=I&&!!p.clearcoatMap,C=I&&!!p.clearcoatNormalMap,Z=I&&!!p.clearcoatRoughnessMap,vt=rt&&!!p.diffuseRoughnessMap,yt=H&&!!p.iridescenceMap,Ut=H&&!!p.iridescenceThicknessMap,Ot=ft&&!!p.sheenColorMap,Tt=ft&&!!p.sheenRoughnessMap,It=!!p.specularMap,Gt=!!p.specularColorMap,se=!!p.specularIntensityMap,Q=gt&&!!p.transmissionMap,Lt=gt&&!!p.thicknessMap,Ht=!!p.gradientMap,Yt=!!p.alphaMap,$t=p.alphaTest>0,Kt=!!p.alphaHash,ge=!!p.extensions,Vt=ii;p.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(Vt=n.toneMapping);let Se=N?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,ce={shaderID:F,shaderType:p.type,shaderName:p.name,vertexShader:Pt,fragmentShader:tt,defines:p.defines,customVertexShaderID:St,customFragmentShaderID:zt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:B,batching:ut,batchingColor:ut&&R._colorsTexture!==null,instancing:W,instancingColor:W&&R.instanceColor!==null,instancingMorph:W&&R.morphTexture!==null,outputColorSpace:Nt===null?n.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:De.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:K,matcap:ht,envMap:z,envMapMode:z&&A.mapping,envMapPMREM:N,envMapMaxLod:N?Se.length-1:null,envMapSize:N?Se[0].width:null,aoMap:J,lightMap:X,bumpMap:pt,normalMap:Mt,displacementMap:wt,emissiveMap:Dt,normalMapObjectSpace:Mt&&p.normalMapType===Pf,normalMapTangentSpace:Mt&&p.normalMapType===Th,packedNormalMap:Mt&&p.normalMapType===Th&&vv(p.normalMap.format),metalnessMap:Ft,roughnessMap:q,anisotropy:Y,anisotropyMap:At,clearcoat:I,clearcoatMap:D,clearcoatNormalMap:C,clearcoatRoughnessMap:Z,diffuseRoughness:rt,diffuseRoughnessMap:vt,dispersion:ct,retroreflection:nt,iridescence:H,iridescenceMap:yt,iridescenceThicknessMap:Ut,sheen:ft,sheenColorMap:Ot,sheenRoughnessMap:Tt,specularMap:It,specularColorMap:Gt,specularIntensityMap:se,transmission:gt,transmissionMap:Q,thicknessMap:Lt,gradientMap:Ht,opaque:p.transparent===!1&&p.blending===Rn&&p.alphaToCoverage===!1,alphaMap:Yt,alphaTest:$t,alphaHash:Kt,combine:p.combine,mapUv:K&&v(p.map.channel),aoMapUv:J&&v(p.aoMap.channel),lightMapUv:X&&v(p.lightMap.channel),bumpMapUv:pt&&v(p.bumpMap.channel),normalMapUv:Mt&&v(p.normalMap.channel),displacementMapUv:wt&&v(p.displacementMap.channel),emissiveMapUv:Dt&&v(p.emissiveMap.channel),metalnessMapUv:Ft&&v(p.metalnessMap.channel),roughnessMapUv:q&&v(p.roughnessMap.channel),anisotropyMapUv:At&&v(p.anisotropyMap.channel),clearcoatMapUv:D&&v(p.clearcoatMap.channel),clearcoatNormalMapUv:C&&v(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&v(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&v(p.diffuseRoughnessMap.channel),iridescenceMapUv:yt&&v(p.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&v(p.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&v(p.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&v(p.sheenRoughnessMap.channel),specularMapUv:It&&v(p.specularMap.channel),specularColorMapUv:Gt&&v(p.specularColorMap.channel),specularIntensityMapUv:se&&v(p.specularIntensityMap.channel),transmissionMapUv:Q&&v(p.transmissionMap.channel),thicknessMapUv:Lt&&v(p.thicknessMap.channel),alphaMapUv:Yt&&v(p.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Mt||Y),vertexNormals:!!U.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!U.attributes.uv&&(K||Yt),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||U.attributes.normal===void 0&&Mt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:mt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ot,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(jt=>jt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:Vt,decodeVideoTexture:K&&p.map.isVideoTexture===!0&&De.getTransfer(p.map.colorSpace)===Ve,decodeVideoTextureEmissive:Dt&&p.emissiveMap.isVideoTexture===!0&&De.getTransfer(p.emissiveMap.colorSpace)===Ve,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ke,flipSided:p.side===un,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ge&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&p.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce}function y(p){let x=[];if(p.shaderID?x.push(p.shaderID):(x.push(p.customVertexShaderID),x.push(p.customFragmentShaderID)),p.defines!==void 0)for(let E in p.defines)x.push(E),x.push(p.defines[E]);return p.isRawShaderMaterial===!1&&(g(x,p),d(x,p)),x.push(p.customProgramCacheKey),x.join()}function g(p,x){p.push(x.precision),p.push(x.outputColorSpace),p.push(x.envMapMode),p.push(x.envMapPMREM),p.push(x.envMapMaxLod),p.push(x.envMapSize),p.push(x.mapUv),p.push(x.alphaMapUv),p.push(x.lightMapUv),p.push(x.aoMapUv),p.push(x.bumpMapUv),p.push(x.normalMapUv),p.push(x.displacementMapUv),p.push(x.emissiveMapUv),p.push(x.metalnessMapUv),p.push(x.roughnessMapUv),p.push(x.anisotropyMapUv),p.push(x.clearcoatMapUv),p.push(x.clearcoatNormalMapUv),p.push(x.clearcoatRoughnessMapUv),p.push(x.diffuseRoughnessMapUv),p.push(x.iridescenceMapUv),p.push(x.iridescenceThicknessMapUv),p.push(x.sheenColorMapUv),p.push(x.sheenRoughnessMapUv),p.push(x.specularMapUv),p.push(x.specularColorMapUv),p.push(x.specularIntensityMapUv),p.push(x.transmissionMapUv),p.push(x.thicknessMapUv),p.push(x.combine),p.push(x.fogExp2),p.push(x.sizeAttenuation),p.push(x.morphTargetsCount),p.push(x.numSunLights),p.push(x.numDirLights),p.push(x.numPointLights),p.push(x.numSpotLights),p.push(x.numSpotLightMaps),p.push(x.numHemiLights),p.push(x.numRectAreaLights),p.push(x.numSunLightShadows),p.push(x.numDirLightShadows),p.push(x.numPointLightShadows),p.push(x.numSpotLightShadows),p.push(x.numSpotLightShadowsWithMaps),p.push(x.numLightProbeGrids),p.push(x.shadowMapType),p.push(x.toneMapping),p.push(x.numClippingPlanes),p.push(x.numClipIntersection),p.push(x.depthPacking)}function d(p,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function M(p){let x=h[p.type],E;if(x){let w=Vi[x];E=Gf.clone(w.uniforms)}else E=p.uniforms;return E}function b(p,x){let E=f.get(x);return E!==void 0?++E.usedTimes:(E=new gv(n,x,p,s),c.push(E),f.set(x,E)),E}function _(p){if(--p.usedTimes===0){let x=c.indexOf(p);c[x]=c[c.length-1],c.pop(),f.delete(p.cacheKey),p.destroy()}}function T(p){a.remove(p)}function S(){a.dispose()}return{getParameters:u,getProgramCacheKey:y,getUniforms:M,acquireProgram:b,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:S}}function _v(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Mv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function dd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function pd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h){let v=0;return h.isInstancedMesh&&(v+=2),h.isSkinnedMesh&&(v+=1),v}function a(h,v,u,y,g,d){let M=n[t];return M===void 0?(M={id:h.id,object:h,geometry:v,material:u,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:g,group:d},n[t]=M):(M.id=h.id,M.object=h,M.geometry=v,M.material=u,M.materialVariant=o(h),M.groupOrder=y,M.renderOrder=h.renderOrder,M.z=g,M.group=d),t++,M}function l(h,v,u,y,g,d,M){M.reversedDepth===!0&&(g=-g);let b=a(h,v,u,y,g,d);u.transmission>0?i.push(b):u.transparent===!0?s.push(b):e.push(b)}function c(h,v,u,y,g,d){let M=a(h,v,u,y,g,d);u.transmission>0?i.unshift(M):u.transparent===!0?s.unshift(M):e.unshift(M)}function f(h,v){e.length>1&&e.sort(h||Mv),i.length>1&&i.sort(v||dd),s.length>1&&s.sort(v||dd)}function m(){for(let h=t,v=n.length;h<v;h++){let u=n[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:m,sort:f}}function bv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new pd,n.set(i,[o])):s>=r.length?(o=new pd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Sv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new lt,color:new Le};break;case"SpotLight":e={position:new lt,direction:new lt,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new lt,color:new Le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new lt,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":e={color:new Le,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return n[t.id]=e,e}}}function wv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Tv=0;function Ev(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Av(n){let t=new Sv,e=wv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new lt,r=new be,o=new be;function a(c){let f=0,m=0,h=0,v=0,u=0,y=0,g=0,d=0,M=0,b=0,_=0,T=0,S=0,p=0,x=0,E=0;c.sort(Ev);for(let R=0,P=c.length;R<P;R++){let L=c[R],U=L.color,k=L.intensity,V=L.distance,A=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Bi?A=L.shadow.map.texture:A=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=U.r*k,m+=U.g*k,h+=U.b*k;else if(L.isSunLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,j=e.get(L);j.shadowIntensity=B.intensity,j.shadowBias=B.bias,j.shadowNormalBias=B.normalBias,j.shadowRadius=B.radius,j.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[u]=j,i.sunShadowMap[u]=A;let st=B.getViewportCount();for(let ot=0;ot<st;ot++)i.sunShadowMatrix[y+ot]=B.getMatrix(ot),i.sunShadowCascade[y+ot]=B._cascadeData[ot];y+=st,u++}i.sun[v]=F,v++}else if(L.isDirectionalLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,j=e.get(L);j.shadowIntensity=B.intensity,j.shadowBias=B.bias,j.shadowNormalBias=B.normalBias,j.shadowRadius=B.radius,j.shadowMapSize=B.mapSize,i.directionalShadow[g]=j,i.directionalShadowMap[g]=A,i.directionalShadowMatrix[g]=L.shadow.matrix,T++}i.directional[g]=F,g++}else if(L.isSpotLight){let F=t.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy(U).multiplyScalar(k),F.distance=V,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,i.spot[M]=F;let B=L.shadow;if(L.map&&(i.spotLightMap[x]=L.map,x++,B.updateMatrices(L),L.castShadow&&E++),i.spotLightMatrix[M]=B.matrix,L.castShadow){let j=e.get(L);j.shadowIntensity=B.intensity,j.shadowBias=B.bias,j.shadowNormalBias=B.normalBias,j.shadowRadius=B.radius,j.shadowMapSize=B.mapSize,i.spotShadow[M]=j,i.spotShadowMap[M]=A,p++}M++}else if(L.isRectAreaLight){let F=t.get(L);F.color.copy(U).multiplyScalar(k),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),i.rectArea[b]=F,b++}else if(L.isPointLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){let B=L.shadow,j=e.get(L);j.shadowIntensity=B.intensity,j.shadowBias=B.bias,j.shadowNormalBias=B.normalBias,j.shadowRadius=B.radius,j.shadowMapSize=B.mapSize,j.shadowCameraNear=B.camera.near,j.shadowCameraFar=B.camera.far,i.pointShadow[d]=j,i.pointShadowMap[d]=A,i.pointShadowMatrix[d]=L.shadow.matrix,S++}i.point[d]=F,d++}else if(L.isHemisphereLight){let F=t.get(L);F.skyColor.copy(L.color).multiplyScalar(k),F.groundColor.copy(L.groundColor).multiplyScalar(k),i.hemi[_]=F,_++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Qt.LTC_FLOAT_1,i.rectAreaLTC2=Qt.LTC_FLOAT_2):(i.rectAreaLTC1=Qt.LTC_HALF_1,i.rectAreaLTC2=Qt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=m,i.ambient[2]=h;let w=i.hash;(w.sunLength!==v||w.directionalLength!==g||w.pointLength!==d||w.spotLength!==M||w.rectAreaLength!==b||w.hemiLength!==_||w.numSunShadows!==u||w.numDirectionalShadows!==T||w.numPointShadows!==S||w.numSpotShadows!==p||w.numSpotMaps!==x)&&(i.sun.length=v,i.directional.length=g,i.spot.length=M,i.rectArea.length=b,i.point.length=d,i.hemi.length=_,i.sunShadow.length=u,i.sunShadowMap.length=u,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+x-E,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=E,w.sunLength=v,w.directionalLength=g,w.pointLength=d,w.spotLength=M,w.rectAreaLength=b,w.hemiLength=_,w.numSunShadows=u,w.numDirectionalShadows=T,w.numPointShadows=S,w.numSpotShadows=p,w.numSpotMaps=x,i.version=Tv++)}function l(c,f){let m=0,h=0,v=0,u=0,y=0,g=0,d=f.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let _=c[M];if(_.isSunLight){let T=i.sun[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(d),m++}else if(_.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),h++}else if(_.isSpotLight){let T=i.spot[u];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),u++}else if(_.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(d),o.identity(),r.copy(_.matrixWorld),r.premultiply(d),o.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let T=i.point[v];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(d),v++}else if(_.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(d),g++}}}return{setup:a,setupView:l,state:i}}function md(n){let t=new Av(n),e=[],i=[],s=[];function r(m){f.camera=m,e.length=0,i.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):e.push(m)}function a(m){i.push(m)}function l(){t.setup(e),s.sort((m,h)=>m.priority-h.priority||m.id-h.id)}function c(m){t.setupView(e,m)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Rv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new md(n),t.set(s,[a])):r>=o.length?(a=new md(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pv=`uniform sampler2D shadow_pass;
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
}`,Iv=[new lt(1,0,0),new lt(-1,0,0),new lt(0,1,0),new lt(0,-1,0),new lt(0,0,1),new lt(0,0,-1)],Lv=[new lt(0,-1,0),new lt(0,-1,0),new lt(0,0,1),new lt(0,0,-1),new lt(0,-1,0),new lt(0,-1,0)],gd=new be,zo=new lt,Wh=new lt;function Nv(n,t,e){let i=new Fs,s=new Wt,r=new Wt,o=new Ee,a=new ja,l=new Qa,c={},f=e.maxTextureSize,m={[Hn]:un,[un]:Hn,[Ke]:Ke},h=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:Cv,fragmentShader:Pv}),v=h.clone();v.defines.HORIZONTAL_PASS=1;let u=new Fe;u.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ie(u,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eo;let d=this.type;this.render=function(S,p,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===cf&&(de("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Eo);let E=n.getRenderTarget(),w=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),P=n.state;P.setBlending(zs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=d!==this.type;L&&p.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(k=>k.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,k=S.length;U<k;U++){let V=S[U],A=V.shadow;if(A===void 0){de("WebGLShadowMap:",V,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let F=A.getFrameExtents();s.multiply(F),r.copy(A.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/F.x),s.x=r.x*F.x,A.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/F.y),s.y=r.y*F.y,A.mapSize.y=r.y));let B=n.state.buffers.depth.getReversed();if(A.camera._reversedDepth=B,A.map===null||L===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===Sr){if(V.isPointLight){de("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new xn(s.x,s.y,{format:Bi,type:Ti,minFilter:$e,magFilter:$e,generateMipmaps:!1}),A.map.texture.name=V.name+".shadowMap",A.map.depthTexture=new ji(s.x,s.y,Wn),A.map.depthTexture.name=V.name+".shadowMapDepth",A.map.depthTexture.format=Ni,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=Qe,A.map.depthTexture.magFilter=Qe}else V.isPointLight?(A.map=new ko(s.x),A.map.depthTexture=new fo(s.x,wi)):(A.map=new xn(s.x,s.y),A.map.depthTexture=new ji(s.x,s.y,wi)),A.map.depthTexture.name=V.name+".shadowMap",A.map.depthTexture.format=Ni,this.type===Eo?(A.map.depthTexture.compareFunction=B?Ah:Eh,A.map.depthTexture.minFilter=$e,A.map.depthTexture.magFilter=$e):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=Qe,A.map.depthTexture.magFilter=Qe);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==s.x||A.map.height!==s.y)&&A.map.setSize(s.x,s.y);let j=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();V.isPointLight!==!0&&A.updateMatrices(V,x);let st=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:x.layers;for(let ot=0;ot<j;ot++){let Pt=A.getCamera(ot);if(V.isPointLight){let tt=A.camera,St=A.matrix,zt=V.distance||tt.far;zt!==tt.far&&(tt.far=zt,tt.updateProjectionMatrix()),zo.setFromMatrixPosition(V.matrixWorld),tt.position.copy(zo),Wh.copy(tt.position),Wh.add(Iv[ot]),tt.up.copy(Lv[ot]),tt.lookAt(Wh),tt.updateMatrixWorld(),St.makeTranslation(-zo.x,-zo.y,-zo.z),gd.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),A._frustum.setFromProjectionMatrix(gd,tt.coordinateSystem,tt.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)n.setRenderTarget(A.map,ot),n.clear();else{ot===0&&(n.setRenderTarget(A.map),n.clear());let tt=A.getViewport(ot);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),P.viewport(o)}i=A.getFrustum(ot),_(p,x,Pt,V,st,this.type)}A.isPointLightShadow!==!0&&this.type===Sr&&M(A,x),A.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(E,w,R)};function M(S,p){let x=t.update(y);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,v.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,v.needsUpdate=!0),S.mapPass===null?S.mapPass=new xn(s.x,s.y,{format:Bi,type:Ti}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(p,null,x,h,y,null),v.uniforms.shadow_pass.value=S.mapPass.texture,v.uniforms.resolution.value.set(S.map.width,S.map.height),v.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(p,null,x,v,y,null)}function b(S,p,x,E){let w=null,R=x.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)w=R;else if(w=x.isPointLight===!0?l:a,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let P=w.uuid,L=p.uuid,U=c[P];U===void 0&&(U={},c[P]=U);let k=U[L];k===void 0&&(k=w.clone(),U[L]=k,p.addEventListener("dispose",T)),w=k}if(w.visible=p.visible,w.wireframe=p.wireframe,E===Sr?w.side=p.shadowSide!==null?p.shadowSide:p.side:w.side=p.shadowSide!==null?p.shadowSide:m[p.side],w.alphaMap=p.alphaMap,w.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,w.map=p.map,w.clipShadows=p.clipShadows,w.clippingPlanes=p.clippingPlanes,w.clipIntersection=p.clipIntersection,w.displacementMap=p.displacementMap,w.displacementScale=p.displacementScale,w.displacementBias=p.displacementBias,w.wireframeLinewidth=p.wireframeLinewidth,w.linewidth=p.linewidth,x.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let P=n.properties.get(w);P.light=x}return w}function _(S,p,x,E,w,R){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===Sr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,S.matrixWorld);let U=t.update(S),k=S.material;if(Array.isArray(k)){let V=U.groups;for(let A=0,F=V.length;A<F;A++){let B=V[A],j=k[B.materialIndex];if(j&&j.visible){let st=b(S,j,E,R);S.onBeforeShadow(n,S,p,x,U,st,B),n.renderBufferDirect(x,null,U,st,S,B),S.onAfterShadow(n,S,p,x,U,st,B)}}}else if(k.visible){let V=b(S,k,E,R);S.onBeforeShadow(n,S,p,x,U,V,null),n.renderBufferDirect(x,null,U,V,S,null),S.onAfterShadow(n,S,p,x,U,V,null)}}let L=S.children;for(let U=0,k=L.length;U<k;U++)_(L[U],p,x,E,w,R)}function T(S){S.target.removeEventListener("dispose",T);for(let x in c){let E=c[x],w=S.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}function Dv(n,t){function e(){let Q=!1,Lt=new Ee,Ht=null,Yt=new Ee(0,0,0,0);return{setMask:function($t){Ht!==$t&&!Q&&(n.colorMask($t,$t,$t,$t),Ht=$t)},setLocked:function($t){Q=$t},setClear:function($t,Kt,ge,Vt,Se){Se===!0&&($t*=Vt,Kt*=Vt,ge*=Vt),Lt.set($t,Kt,ge,Vt),Yt.equals(Lt)===!1&&(n.clearColor($t,Kt,ge,Vt),Yt.copy(Lt))},reset:function(){Q=!1,Ht=null,Yt.set(-1,0,0,0)}}}function i(){let Q=!1,Lt=!1,Ht=null,Yt=null,$t=null;return{setReversed:function(Kt){if(Lt!==Kt){let ge=t.get("EXT_clip_control");Kt?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),Lt=Kt;let Vt=$t;$t=null,this.setClear(Vt)}},getReversed:function(){return Lt},setTest:function(Kt){Kt?mt(n.DEPTH_TEST):W(n.DEPTH_TEST)},setMask:function(Kt){Ht!==Kt&&!Q&&(n.depthMask(Kt),Ht=Kt)},setFunc:function(Kt){if(Lt&&(Kt=Hf[Kt]),Yt!==Kt){switch(Kt){case Ia:n.depthFunc(n.NEVER);break;case La:n.depthFunc(n.ALWAYS);break;case Na:n.depthFunc(n.LESS);break;case ur:n.depthFunc(n.LEQUAL);break;case Da:n.depthFunc(n.EQUAL);break;case Fa:n.depthFunc(n.GEQUAL);break;case Ua:n.depthFunc(n.GREATER);break;case za:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Yt=Kt}},setLocked:function(Kt){Q=Kt},setClear:function(Kt){$t!==Kt&&($t=Kt,Lt&&(Kt=1-Kt),n.clearDepth(Kt))},reset:function(){Q=!1,Ht=null,Yt=null,$t=null,Lt=!1}}}function s(){let Q=!1,Lt=null,Ht=null,Yt=null,$t=null,Kt=null,ge=null,Vt=null,Se=null;return{setTest:function(ce){Q||(ce?mt(n.STENCIL_TEST):W(n.STENCIL_TEST))},setMask:function(ce){Lt!==ce&&!Q&&(n.stencilMask(ce),Lt=ce)},setFunc:function(ce,jt,Te){(Ht!==ce||Yt!==jt||$t!==Te)&&(n.stencilFunc(ce,jt,Te),Ht=ce,Yt=jt,$t=Te)},setOp:function(ce,jt,Te){(Kt!==ce||ge!==jt||Vt!==Te)&&(n.stencilOp(ce,jt,Te),Kt=ce,ge=jt,Vt=Te)},setLocked:function(ce){Q=ce},setClear:function(ce){Se!==ce&&(n.clearStencil(ce),Se=ce)},reset:function(){Q=!1,Lt=null,Ht=null,Yt=null,$t=null,Kt=null,ge=null,Vt=null,Se=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,f={},m={},h={},v=new WeakMap,u=[],y=null,g=!1,d=null,M=null,b=null,_=null,T=null,S=null,p=null,x=new Le(0,0,0),E=0,w=!1,R=null,P=null,L=null,U=null,k=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,F=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(B)[1]),A=F>=1):B.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),A=F>=2);let j=null,st={},ot=n.getParameter(n.SCISSOR_BOX),Pt=n.getParameter(n.VIEWPORT),tt=new Ee().fromArray(ot),St=new Ee().fromArray(Pt);function zt(Q,Lt,Ht,Yt){let $t=new Uint8Array(4),Kt=n.createTexture();n.bindTexture(Q,Kt),n.texParameteri(Q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ge=0;ge<Ht;ge++)Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?n.texImage3D(Lt,0,n.RGBA,1,1,Yt,0,n.RGBA,n.UNSIGNED_BYTE,$t):n.texImage2D(Lt+ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,$t);return Kt}let Nt={};Nt[n.TEXTURE_2D]=zt(n.TEXTURE_2D,n.TEXTURE_2D,1),Nt[n.TEXTURE_CUBE_MAP]=zt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[n.TEXTURE_2D_ARRAY]=zt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Nt[n.TEXTURE_3D]=zt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(n.DEPTH_TEST),o.setFunc(ur),Mt(!1),wt(rh),mt(n.CULL_FACE),X(zs);function mt(Q){f[Q]!==!0&&(n.enable(Q),f[Q]=!0)}function W(Q){f[Q]!==!1&&(n.disable(Q),f[Q]=!1)}function ut(Q,Lt){return Q===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===Lt&&h[n.READ_FRAMEBUFFER]===Lt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Lt),h[n.DRAW_FRAMEBUFFER]=Lt,h[n.READ_FRAMEBUFFER]=Lt,!0):h[Q]===Lt?!1:(n.bindFramebuffer(Q,Lt),h[Q]=Lt,!0)}function K(Q){return Q===n.FRAMEBUFFER&&(Q=n.DRAW_FRAMEBUFFER),h[Q]||null}function ht(Q,Lt){let Ht=u,Yt=!1;if(Q){Ht=v.get(Lt),Ht===void 0&&(Ht=[],v.set(Lt,Ht));let $t=Q.textures;if(Ht.length!==$t.length||Ht[0]!==n.COLOR_ATTACHMENT0){for(let Kt=0,ge=$t.length;Kt<ge;Kt++)Ht[Kt]=n.COLOR_ATTACHMENT0+Kt;Ht.length=$t.length,Yt=!0}}else Ht[0]!==n.BACK&&(Ht[0]=n.BACK,Yt=!0);Yt&&n.drawBuffers(Ht)}function z(Q){return y!==Q?(n.useProgram(Q),y=Q,!0):!1}let N={[es]:n.FUNC_ADD,[hf]:n.FUNC_SUBTRACT,[uf]:n.FUNC_REVERSE_SUBTRACT};N[ff]=n.MIN,N[dl]=n.MAX;let J={[df]:n.ZERO,[Os]:n.ONE,[pf]:n.SRC_COLOR,[lh]:n.SRC_ALPHA,[_f]:n.SRC_ALPHA_SATURATE,[vf]:n.DST_COLOR,[gf]:n.DST_ALPHA,[mf]:n.ONE_MINUS_SRC_COLOR,[Ro]:n.ONE_MINUS_SRC_ALPHA,[yf]:n.ONE_MINUS_DST_COLOR,[xf]:n.ONE_MINUS_DST_ALPHA,[Mf]:n.CONSTANT_COLOR,[bf]:n.ONE_MINUS_CONSTANT_COLOR,[Sf]:n.CONSTANT_ALPHA,[wf]:n.ONE_MINUS_CONSTANT_ALPHA};function X(Q,Lt,Ht,Yt,$t,Kt,ge,Vt,Se,ce){if(Q===zs){g===!0&&(W(n.BLEND),g=!1);return}if(g===!1&&(mt(n.BLEND),g=!0),Q!==wr){if(Q!==d||ce!==w){if((M!==es||T!==es)&&(n.blendEquation(n.FUNC_ADD),M=es,T=es),ce)switch(Q){case Rn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ao:n.blendFunc(n.ONE,n.ONE);break;case oh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ah:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:pe("WebGLState: Invalid blending: ",Q);break}else switch(Q){case Rn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ao:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case oh:pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ah:pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pe("WebGLState: Invalid blending: ",Q);break}b=null,_=null,S=null,p=null,x.set(0,0,0),E=0,d=Q,w=ce}return}$t=$t||Lt,Kt=Kt||Ht,ge=ge||Yt,(Lt!==M||$t!==T)&&(n.blendEquationSeparate(N[Lt],N[$t]),M=Lt,T=$t),(Ht!==b||Yt!==_||Kt!==S||ge!==p)&&(n.blendFuncSeparate(J[Ht],J[Yt],J[Kt],J[ge]),b=Ht,_=Yt,S=Kt,p=ge),(Vt.equals(x)===!1||Se!==E)&&(n.blendColor(Vt.r,Vt.g,Vt.b,Se),x.copy(Vt),E=Se),d=Q,w=!1}function pt(Q,Lt){Q.side===Ke?W(n.CULL_FACE):mt(n.CULL_FACE);let Ht=Q.side===un;Lt&&(Ht=!Ht),Mt(Ht),Q.blending===Rn&&Q.transparent===!1?X(zs):X(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let Yt=Q.stencilWrite;a.setTest(Yt),Yt&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),Ft(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):W(n.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(Q){R!==Q&&(Q?n.frontFace(n.CW):n.frontFace(n.CCW),R=Q)}function wt(Q){Q!==af?(mt(n.CULL_FACE),Q!==P&&(Q===rh?n.cullFace(n.BACK):Q===lf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):W(n.CULL_FACE),P=Q}function Dt(Q){Q!==L&&(A&&n.lineWidth(Q),L=Q)}function Ft(Q,Lt,Ht){Q?(mt(n.POLYGON_OFFSET_FILL),(U!==Lt||k!==Ht)&&(U=Lt,k=Ht,o.getReversed()&&(Lt=-Lt,Ht=-Ht),n.polygonOffset(Lt,Ht))):W(n.POLYGON_OFFSET_FILL)}function q(Q){Q?mt(n.SCISSOR_TEST):W(n.SCISSOR_TEST)}function Y(Q){Q===void 0&&(Q=n.TEXTURE0+V-1),j!==Q&&(n.activeTexture(Q),j=Q)}function I(Q,Lt,Ht){Ht===void 0&&(j===null?Ht=n.TEXTURE0+V-1:Ht=j);let Yt=st[Ht];Yt===void 0&&(Yt={type:void 0,texture:void 0},st[Ht]=Yt),(Yt.type!==Q||Yt.texture!==Lt)&&(j!==Ht&&(n.activeTexture(Ht),j=Ht),n.bindTexture(Q,Lt||Nt[Q]),Yt.type=Q,Yt.texture=Lt)}function rt(){let Q=st[j];Q!==void 0&&Q.type!==void 0&&(n.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function ct(){try{n.compressedTexImage2D(...arguments)}catch(Q){pe("WebGLState:",Q)}}function nt(){try{n.compressedTexImage3D(...arguments)}catch(Q){pe("WebGLState:",Q)}}function H(){try{n.texSubImage2D(...arguments)}catch(Q){pe("WebGLState:",Q)}}function ft(){try{n.texSubImage3D(...arguments)}catch(Q){pe("WebGLState:",Q)}}function gt(){try{n.compressedTexSubImage2D(...arguments)}catch(Q){pe("WebGLState:",Q)}}function At(){try{n.compressedTexSubImage3D(...arguments)}catch(Q){pe("WebGLState:",Q)}}function D(){try{n.texStorage2D(...arguments)}catch(Q){pe("WebGLState:",Q)}}function C(){try{n.texStorage3D(...arguments)}catch(Q){pe("WebGLState:",Q)}}function Z(){try{n.texImage2D(...arguments)}catch(Q){pe("WebGLState:",Q)}}function vt(){try{n.texImage3D(...arguments)}catch(Q){pe("WebGLState:",Q)}}function yt(Q){return m[Q]!==void 0?m[Q]:n.getParameter(Q)}function Ut(Q,Lt){m[Q]!==Lt&&(n.pixelStorei(Q,Lt),m[Q]=Lt)}function Ot(Q){tt.equals(Q)===!1&&(n.scissor(Q.x,Q.y,Q.z,Q.w),tt.copy(Q))}function Tt(Q){St.equals(Q)===!1&&(n.viewport(Q.x,Q.y,Q.z,Q.w),St.copy(Q))}function It(Q,Lt){let Ht=c.get(Lt);Ht===void 0&&(Ht=new WeakMap,c.set(Lt,Ht));let Yt=Ht.get(Q);Yt===void 0&&(Yt=n.getUniformBlockIndex(Lt,Q.name),n.uniformBlockBinding(Lt,Yt,Yt),Ht.set(Q,Yt))}function Gt(Q,Lt,Ht){let $t=c.get(Lt).get(Q);l[$t]!==Ht&&(n.bindBufferBase(n.UNIFORM_BUFFER,$t,Ht),l[$t]=Ht)}function se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},m={},j=null,st={},h={},l={},v=new WeakMap,u=[],y=null,g=!1,d=null,M=null,b=null,_=null,T=null,S=null,p=null,x=new Le(0,0,0),E=0,w=!1,R=null,P=null,L=null,U=null,k=null,tt.set(0,0,n.canvas.width,n.canvas.height),St.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:W,bindFramebuffer:ut,getBoundFramebuffer:K,drawBuffers:ht,useProgram:z,setBlending:X,setMaterial:pt,setFlipSided:Mt,setCullFace:wt,setLineWidth:Dt,setPolygonOffset:Ft,setScissorTest:q,activeTexture:Y,bindTexture:I,unbindTexture:rt,compressedTexImage2D:ct,compressedTexImage3D:nt,texImage2D:Z,texImage3D:vt,pixelStorei:Ut,getParameter:yt,updateUBOMapping:It,uniformBlockBinding:Gt,texStorage2D:D,texStorage3D:C,texSubImage2D:H,texSubImage3D:ft,compressedTexSubImage2D:gt,compressedTexSubImage3D:At,scissor:Ot,viewport:Tt,reset:se}}function Fv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,f=new WeakMap,m=new Set,h,v=new WeakMap,u=new Set,y=new FinalizationRegistry(D=>u.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(D,C){return g?new OffscreenCanvas(D,C):so("canvas")}function M(D,C,Z){let vt=1,yt=At(D);if((yt.width>Z||yt.height>Z)&&(vt=Z/Math.max(yt.width,yt.height)),vt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Ut=Math.floor(vt*yt.width),Ot=Math.floor(vt*yt.height);h===void 0&&(h=d(Ut,Ot));let Tt=C?d(Ut,Ot):h;return Tt.width=Ut,Tt.height=Ot,Tt.getContext("2d").drawImage(D,0,0,Ut,Ot),de("WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+Ut+"x"+Ot+")."),Tt}else return"data"in D&&de("WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),D;return D}function b(D){return D.type===Wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function _(D){n.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(D,C,Z,vt,yt,Ut=!1){if(D!==null){if(n[D]!==void 0)return n[D];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ot;vt&&(Ot=t.get("EXT_texture_norm16"),Ot||de("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Tt=C;if(C===n.RED&&(Z===n.FLOAT&&(Tt=n.R32F),Z===n.HALF_FLOAT&&(Tt=n.R16F),Z===n.UNSIGNED_BYTE&&(Tt=n.R8),Z===n.UNSIGNED_SHORT&&Ot&&(Tt=Ot.R16_EXT),Z===n.SHORT&&Ot&&(Tt=Ot.R16_SNORM_EXT)),C===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(Tt=n.R8UI),Z===n.UNSIGNED_SHORT&&(Tt=n.R16UI),Z===n.UNSIGNED_INT&&(Tt=n.R32UI),Z===n.BYTE&&(Tt=n.R8I),Z===n.SHORT&&(Tt=n.R16I),Z===n.INT&&(Tt=n.R32I)),C===n.RG&&(Z===n.FLOAT&&(Tt=n.RG32F),Z===n.HALF_FLOAT&&(Tt=n.RG16F),Z===n.UNSIGNED_BYTE&&(Tt=n.RG8),Z===n.UNSIGNED_SHORT&&Ot&&(Tt=Ot.RG16_EXT),Z===n.SHORT&&Ot&&(Tt=Ot.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(Tt=n.RG8UI),Z===n.UNSIGNED_SHORT&&(Tt=n.RG16UI),Z===n.UNSIGNED_INT&&(Tt=n.RG32UI),Z===n.BYTE&&(Tt=n.RG8I),Z===n.SHORT&&(Tt=n.RG16I),Z===n.INT&&(Tt=n.RG32I)),C===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(Tt=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(Tt=n.RGB16UI),Z===n.UNSIGNED_INT&&(Tt=n.RGB32UI),Z===n.BYTE&&(Tt=n.RGB8I),Z===n.SHORT&&(Tt=n.RGB16I),Z===n.INT&&(Tt=n.RGB32I)),C===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(Tt=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(Tt=n.RGBA16UI),Z===n.UNSIGNED_INT&&(Tt=n.RGBA32UI),Z===n.BYTE&&(Tt=n.RGBA8I),Z===n.SHORT&&(Tt=n.RGBA16I),Z===n.INT&&(Tt=n.RGBA32I)),C===n.RGB&&(Z===n.UNSIGNED_SHORT&&Ot&&(Tt=Ot.RGB16_EXT),Z===n.SHORT&&Ot&&(Tt=Ot.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(Tt=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Tt=n.R11F_G11F_B10F)),C===n.RGBA){let It=Ut?no:De.getTransfer(yt);Z===n.FLOAT&&(Tt=n.RGBA32F),Z===n.HALF_FLOAT&&(Tt=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(Tt=It===Ve?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&Ot&&(Tt=Ot.RGBA16_EXT),Z===n.SHORT&&Ot&&(Tt=Ot.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(Tt=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(Tt=n.RGB5_A1)}return(Tt===n.R16F||Tt===n.R32F||Tt===n.RG16F||Tt===n.RG32F||Tt===n.RGBA16F||Tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Tt}function p(D,C){let Z;return D?C===null||C===wi||C===ks?Z=n.DEPTH24_STENCIL8:C===Wn?Z=n.DEPTH32F_STENCIL8:C===Tr&&(Z=n.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===wi||C===ks?Z=n.DEPTH_COMPONENT24:C===Wn?Z=n.DEPTH_COMPONENT32F:C===Tr&&(Z=n.DEPTH_COMPONENT16),Z}function x(D,C){return b(D)===!0||D.isFramebufferTexture&&D.minFilter!==Qe&&D.minFilter!==$e?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function E(D){let C=new WeakRef(D);i.get(D).__ref=C,u.add(C),y.register(D,C,C)}function w(D){let C=i.get(D).__ref;C!==void 0&&(u.delete(C),y.unregister(C))}function R(D){L(D.target)}function P(D){U(D.target)}function L(D){D.removeEventListener("dispose",R),w(D),V(D),D.isVideoTexture&&f.delete(D),D.isHTMLTexture&&m.delete(D)}function U(D){D.removeEventListener("dispose",P),w(D),F(D)}function k(){for(let D of u){let C=D.deref();C!==void 0&&(C.isRenderTarget===!0?U(C):L(C))}u.clear(),m.clear()}function V(D){let C=i.get(D);if(C.__webglInit===void 0)return;let Z=D.source,vt=v.get(Z);if(vt){let yt=vt[C.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&A(D),Object.keys(vt).length===0&&v.delete(Z)}i.remove(D)}function A(D){let C=i.get(D);n.deleteTexture(C.__webglTexture);let Z=D.source,vt=v.get(Z);delete vt[C.__cacheKey],o.memory.textures--}function F(D){let C=i.get(D);C.__depthDisposeCallback&&C.__depthDisposeCallback();let Z=D.depthTexture;if(Z&&Z.renderTarget===D&&L(Z),D.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(C.__webglFramebuffer[yt]))for(let Ut=0;Ut<C.__webglFramebuffer[yt].length;Ut++)n.deleteFramebuffer(C.__webglFramebuffer[yt][Ut]);else n.deleteFramebuffer(C.__webglFramebuffer[yt]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[yt])}else{if(Array.isArray(C.__webglFramebuffer))for(let yt=0;yt<C.__webglFramebuffer.length;yt++)n.deleteFramebuffer(C.__webglFramebuffer[yt]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let yt=0;yt<C.__webglColorRenderbuffer.length;yt++)C.__webglColorRenderbuffer[yt]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[yt]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let vt=D.textures;for(let yt=0,Ut=vt.length;yt<Ut;yt++){let Ot=i.get(vt[yt]);Ot.__webglTexture&&(n.deleteTexture(Ot.__webglTexture),o.memory.textures--),i.remove(vt[yt])}i.remove(D)}let B=0;function j(){B=0}function st(){return B}function ot(D){B=D}function Pt(){let D=B;return D>=s.maxTextures&&de("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,D}function tt(D){let C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.mipmapsAutoUpdate),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function St(D,C){let Z=i.get(D);if(D.isVideoTexture&&ft(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Z.__version!==D.version){let vt=D.image;if(vt===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{X(Z,D,C);return}}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+C)}function zt(D,C){let Z=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){X(Z,D,C);return}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+C)}function Nt(D,C){let Z=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){X(Z,D,C);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+C)}function mt(D,C){let Z=i.get(D);if(D.version>0&&Z.__version!==D.version){pt(Z,D,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+C)}let W={[yi]:n.REPEAT,[Ii]:n.CLAMP_TO_EDGE,[Oa]:n.MIRRORED_REPEAT},ut={[Qe]:n.NEAREST,[pl]:n.NEAREST_MIPMAP_NEAREST,[vh]:n.NEAREST_MIPMAP_LINEAR,[$e]:n.LINEAR,[Rf]:n.LINEAR_MIPMAP_NEAREST,[Vn]:n.LINEAR_MIPMAP_LINEAR},K={[Lf]:n.NEVER,[Rh]:n.ALWAYS,[Nf]:n.LESS,[Eh]:n.LEQUAL,[Df]:n.EQUAL,[Ah]:n.GEQUAL,[Ff]:n.GREATER,[Uf]:n.NOTEQUAL};function ht(D,C){let Z=C.magFilter,vt=C.minFilter;if(C.type===Wn&&C.format!==Ni&&C.format!==ki&&t.has("OES_texture_float_linear")===!1&&((Z!==Qe||vt!==Qe&&vt!==pl)&&Li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Qe,vt=vt!==Qe&&vt!==$e&&C.mipmaps.length>0?pl:Qe),n.texParameteri(D,n.TEXTURE_WRAP_S,W[C.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,W[C.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,W[C.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,ut[Z]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,ut[vt]),C.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,K[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Qe||C.minFilter!==vh&&C.minFilter!==Vn||C.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let yt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,yt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function z(D,C){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",R),E(C));let vt=C.source,yt=v.get(vt);yt===void 0&&(yt={},v.set(vt,yt));let Ut=tt(C);if(Ut!==D.__cacheKey){yt[Ut]===void 0&&(yt[Ut]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),yt[Ut].usedTimes++;let Ot=yt[D.__cacheKey];Ot!==void 0&&(yt[D.__cacheKey].usedTimes--,Ot.usedTimes===0&&A(C)),D.__cacheKey=Ut,D.__webglTexture=yt[Ut].texture}return Z}function N(D,C,Z){return Math.floor(Math.floor(D/Z)/C)}function J(D,C,Z,vt){let Ut=D.updateRanges;if(Ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,Z,vt,C.data);else{Ut.sort((se,Q)=>se.start-Q.start);let Ot=0;for(let se=1;se<Ut.length;se++){let Q=Ut[Ot],Lt=Ut[se],Ht=Q.start+Q.count,Yt=N(Lt.start,C.width,4),$t=N(Q.start,C.width,4);Lt.start<=Ht+1&&Yt===$t&&N(Lt.start+Lt.count-1,C.width,4)===Yt?Q.count=Math.max(Q.count,Lt.start+Lt.count-Q.start):(++Ot,Ut[Ot]=Lt)}Ut.length=Ot+1;let Tt=e.getParameter(n.UNPACK_ROW_LENGTH),It=e.getParameter(n.UNPACK_SKIP_PIXELS),Gt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let se=0,Q=Ut.length;se<Q;se++){let Lt=Ut[se],Ht=Math.floor(Lt.start/4),Yt=Math.ceil(Lt.count/4),$t=Ht%C.width,Kt=Math.floor(Ht/C.width),ge=Yt,Vt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,$t),e.pixelStorei(n.UNPACK_SKIP_ROWS,Kt),e.texSubImage2D(n.TEXTURE_2D,0,$t,Kt,ge,Vt,Z,vt,C.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Tt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,It),e.pixelStorei(n.UNPACK_SKIP_ROWS,Gt)}}function X(D,C,Z){let vt=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(vt=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(vt=n.TEXTURE_3D);let yt=z(D,C),Ut=C.source;e.bindTexture(vt,D.__webglTexture,n.TEXTURE0+Z);let Ot=i.get(Ut);if(Ut.version!==Ot.__version||yt===!0){if(e.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let Vt=De.getPrimaries(De.workingColorSpace),Se=C.colorSpace===is?null:De.getPrimaries(C.colorSpace),ce=C.colorSpace===is||Vt===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let It=M(C.image,!1,s.maxTextureSize);It=gt(C,It);let Gt=r.convert(C.format,C.colorSpace),se=r.convert(C.type),Q=S(C.internalFormat,Gt,se,C.normalized,C.colorSpace,C.isVideoTexture);ht(vt,C);let Lt,Ht=C.mipmaps,Yt=C.isVideoTexture!==!0,$t=Ot.__version===void 0||yt===!0,Kt=Ut.dataReady,ge=x(C,It);if(C.isDepthTexture)Q=p(C.format===ki,C.type),$t&&(Yt?e.texStorage2D(n.TEXTURE_2D,1,Q,It.width,It.height):e.texImage2D(n.TEXTURE_2D,0,Q,It.width,It.height,0,Gt,se,null));else if(C.isDataTexture)if(Ht.length>0){Yt&&$t&&e.texStorage2D(n.TEXTURE_2D,ge,Q,Ht[0].width,Ht[0].height);for(let Vt=0,Se=Ht.length;Vt<Se;Vt++)Lt=Ht[Vt],Yt?Kt&&e.texSubImage2D(n.TEXTURE_2D,Vt,0,0,Lt.width,Lt.height,Gt,se,Lt.data):e.texImage2D(n.TEXTURE_2D,Vt,Q,Lt.width,Lt.height,0,Gt,se,Lt.data);C.generateMipmaps=!1}else Yt?($t&&e.texStorage2D(n.TEXTURE_2D,ge,Q,It.width,It.height),Kt&&J(C,It,Gt,se)):e.texImage2D(n.TEXTURE_2D,0,Q,It.width,It.height,0,Gt,se,It.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Yt&&$t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Q,Ht[0].width,Ht[0].height,It.depth);for(let Vt=0,Se=Ht.length;Vt<Se;Vt++)if(Lt=Ht[Vt],C.format!==si)if(Gt!==null)if(Yt){if(Kt)if(C.layerUpdates.size>0){let ce=Uh(Lt.width,Lt.height,C.format,C.type);for(let jt of C.layerUpdates){let Te=Lt.data.subarray(jt*ce/Lt.data.BYTES_PER_ELEMENT,(jt+1)*ce/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Vt,0,0,jt,Lt.width,Lt.height,1,Gt,Te)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Vt,0,0,0,Lt.width,Lt.height,It.depth,Gt,Lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Vt,Q,Lt.width,Lt.height,It.depth,0,Lt.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?Kt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Vt,0,0,0,Lt.width,Lt.height,It.depth,Gt,se,Lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Vt,Q,Lt.width,Lt.height,It.depth,0,Gt,se,Lt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Yt&&$t&&e.texStorage2D(n.TEXTURE_2D,ge,Q,Ht[0].width,Ht[0].height);for(let Vt=0,Se=Ht.length;Vt<Se;Vt++)Lt=Ht[Vt],C.format!==si?Gt!==null?Yt?Kt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Vt,0,0,Lt.width,Lt.height,Gt,Lt.data):e.compressedTexImage2D(n.TEXTURE_2D,Vt,Q,Lt.width,Lt.height,0,Lt.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?Kt&&e.texSubImage2D(n.TEXTURE_2D,Vt,0,0,Lt.width,Lt.height,Gt,se,Lt.data):e.texImage2D(n.TEXTURE_2D,Vt,Q,Lt.width,Lt.height,0,Gt,se,Lt.data)}else if(C.isDataArrayTexture)if(Yt){if($t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Q,It.width,It.height,It.depth),Kt)if(C.layerUpdates.size>0){let Vt=Uh(It.width,It.height,C.format,C.type);for(let Se of C.layerUpdates){let ce=It.data.subarray(Se*Vt/It.data.BYTES_PER_ELEMENT,(Se+1)*Vt/It.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,It.width,It.height,1,Gt,se,ce)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,It.width,It.height,It.depth,Gt,se,It.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,It.width,It.height,It.depth,0,Gt,se,It.data);else if(C.isData3DTexture)Yt?($t&&e.texStorage3D(n.TEXTURE_3D,ge,Q,It.width,It.height,It.depth),Kt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,It.width,It.height,It.depth,Gt,se,It.data)):e.texImage3D(n.TEXTURE_3D,0,Q,It.width,It.height,It.depth,0,Gt,se,It.data);else if(C.isFramebufferTexture){if($t)if(Yt)e.texStorage2D(n.TEXTURE_2D,ge,Q,It.width,It.height);else{let Vt=It.width,Se=It.height;for(let ce=0;ce<ge;ce++)e.texImage2D(n.TEXTURE_2D,ce,Q,Vt,Se,0,Gt,se,null),Vt>>=1,Se>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Vt=n.canvas;if(Vt.getAttribute("content")!=="drawable"&&Vt.setAttribute("content","drawable"),It.hasAttribute("drawable")||It.setAttribute("drawable",""),It.parentNode!==Vt){Vt.appendChild(It),m.add(C),Vt.onpaint=Te=>{let sn=Te.changedElements;for(let fi of m)sn.includes(fi.image)&&(fi.needsUpdate=!0)},Vt.requestPaint();return}let Se;try{Se=Vt.getElementImageDefaultSize(It)}catch(Te){if(Te.name!=="InvalidStateError")throw Te;Vt.requestPaint();return}let ce=Math.ceil(Se.width),jt=Math.ceil(Se.height);if(ce===0||jt===0)return;($t||D.__width!==ce||D.__height!==jt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ce,jt,0,n.RGBA,n.UNSIGNED_BYTE,null),D.__width=ce,D.__height=jt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,It,{width:ce,height:jt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ht.length>0){if(Yt&&$t){let Vt=At(Ht[0]);e.texStorage2D(n.TEXTURE_2D,ge,Q,Vt.width,Vt.height)}for(let Vt=0,Se=Ht.length;Vt<Se;Vt++)Lt=Ht[Vt],Yt?Kt&&e.texSubImage2D(n.TEXTURE_2D,Vt,0,0,Gt,se,Lt):e.texImage2D(n.TEXTURE_2D,Vt,Q,Gt,se,Lt);C.generateMipmaps=!1}else if(Yt){if($t){let Vt=At(It);e.texStorage2D(n.TEXTURE_2D,ge,Q,Vt.width,Vt.height)}Kt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Gt,se,It)}else e.texImage2D(n.TEXTURE_2D,0,Q,Gt,se,It);b(C)&&C.mipmapsAutoUpdate===!0&&_(vt),Ot.__version=Ut.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function pt(D,C,Z){if(C.image.length!==6)return;let vt=z(D,C),yt=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+Z);let Ut=i.get(yt);if(yt.version!==Ut.__version||vt===!0){e.activeTexture(n.TEXTURE0+Z);let Ot=De.getPrimaries(De.workingColorSpace),Tt=C.colorSpace===is?null:De.getPrimaries(C.colorSpace),It=C.colorSpace===is||Ot===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Gt=C.isCompressedTexture||C.image[0].isCompressedTexture,se=C.image[0]&&C.image[0].isDataTexture,Q=[];for(let jt=0;jt<6;jt++)!Gt&&!se?Q[jt]=M(C.image[jt],!0,s.maxCubemapSize):Q[jt]=se?C.image[jt].image:C.image[jt],Q[jt]=gt(C,Q[jt]);let Lt=Q[0],Ht=r.convert(C.format,C.colorSpace),Yt=r.convert(C.type),$t=S(C.internalFormat,Ht,Yt,C.normalized,C.colorSpace),Kt=C.isVideoTexture!==!0,ge=Ut.__version===void 0||vt===!0,Vt=yt.dataReady,Se=x(C,Lt);ht(n.TEXTURE_CUBE_MAP,C);let ce;if(C.isDepthTexture){if($t=p(C.format===ki,C.type),ge)if(Kt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,$t,Lt.width,Lt.height);else for(let jt=0;jt<6;jt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,$t,Lt.width,Lt.height,0,Ht,Yt,null)}else if(Gt){Kt&&ge&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Se,$t,Lt.width,Lt.height);for(let jt=0;jt<6;jt++){ce=Q[jt].mipmaps;for(let Te=0;Te<ce.length;Te++){let sn=ce[Te];C.format!==si?Ht!==null?Kt?Vt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Te,0,0,sn.width,sn.height,Ht,sn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Te,$t,sn.width,sn.height,0,sn.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?Vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Te,0,0,sn.width,sn.height,Ht,Yt,sn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Te,$t,sn.width,sn.height,0,Ht,Yt,sn.data)}}}else{if(ce=C.mipmaps,Kt&&ge){ce.length>0&&Se++;let jt=At(Q[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Se,$t,jt.width,jt.height)}for(let jt=0;jt<6;jt++)if(se){Kt?Vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,0,0,Q[jt].width,Q[jt].height,Ht,Yt,Q[jt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,$t,Q[jt].width,Q[jt].height,0,Ht,Yt,Q[jt].data);for(let Te=0;Te<ce.length;Te++){let fi=ce[Te].image[jt].image;Kt?Vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Te+1,0,0,fi.width,fi.height,Ht,Yt,fi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Te+1,$t,fi.width,fi.height,0,Ht,Yt,fi.data)}}else{Kt?Vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,0,0,Ht,Yt,Q[jt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,$t,Ht,Yt,Q[jt]);for(let Te=0;Te<ce.length;Te++){let sn=ce[Te];Kt?Vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Te+1,0,0,Ht,Yt,sn.image[jt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Te+1,$t,Ht,Yt,sn.image[jt])}}}b(C)&&C.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Ut.__version=yt.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function Mt(D,C,Z,vt,yt,Ut){let Ot=r.convert(Z.format,Z.colorSpace),Tt=r.convert(Z.type),It=S(Z.internalFormat,Ot,Tt,Z.normalized,Z.colorSpace),Gt=i.get(C),se=i.get(Z);if(se.__renderTarget=C,!Gt.__hasExternalTextures){let Q=Math.max(1,C.width>>Ut),Lt=Math.max(1,C.height>>Ut);yt===n.TEXTURE_3D||yt===n.TEXTURE_2D_ARRAY?e.texImage3D(yt,Ut,It,Q,Lt,C.depth,0,Ot,Tt,null):e.texImage2D(yt,Ut,It,Q,Lt,0,Ot,Tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),H(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,yt,se.__webglTexture,0,nt(C)):(yt===n.TEXTURE_2D||yt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,vt,yt,se.__webglTexture,Ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function wt(D,C,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,D),C.depthBuffer){let vt=C.depthTexture,yt=vt&&vt.isDepthTexture?vt.type:null,Ut=p(C.stencilBuffer,yt),Ot=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;H(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt(C),Ut,C.width,C.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt(C),Ut,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Ut,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ot,n.RENDERBUFFER,D)}else{let vt=C.textures;for(let yt=0;yt<vt.length;yt++){let Ut=vt[yt],Ot=r.convert(Ut.format,Ut.colorSpace),Tt=r.convert(Ut.type),It=S(Ut.internalFormat,Ot,Tt,Ut.normalized,Ut.colorSpace);H(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt(C),It,C.width,C.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt(C),It,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,It,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(D,C,Z){let vt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let yt=i.get(C.depthTexture);yt.__renderTarget=C;let Ut=vt?C.depthTexture.image[0]:C.depthTexture.image;(!yt.__webglTexture||Ut.width!==C.width||Ut.height!==C.height)&&(Ut.width=C.width,Ut.height=C.height,C.depthTexture.needsUpdate=!0),vt?mt(C.depthTexture,0):St(C.depthTexture,0);let Ot=yt.__webglTexture,Tt=nt(C),It=vt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,Gt=C.depthTexture.format===ki?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===Ni)H(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Gt,It,Ot,0,Tt):n.framebufferTexture2D(n.FRAMEBUFFER,Gt,It,Ot,0);else if(C.depthTexture.format===ki)H(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Gt,It,Ot,0,Tt):n.framebufferTexture2D(n.FRAMEBUFFER,Gt,It,Ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ft(D){let C=i.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){let vt=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),vt){let yt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,vt.removeEventListener("dispose",yt)};vt.addEventListener("dispose",yt),C.__depthDisposeCallback=yt}C.__boundDepthTexture=vt}if(D.depthTexture&&!C.__autoAllocateDepthBuffer)if(Z)for(let vt=0;vt<6;vt++)Dt(C.__webglFramebuffer[vt],D,vt);else D.texture.mipmaps.length>0?Dt(C.__webglFramebuffer[0],D,0):Dt(C.__webglFramebuffer,D,0);else if(Z){C.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[vt]),C.__webglDepthbuffer[vt]===void 0)C.__webglDepthbuffer[vt]=n.createRenderbuffer(),wt(C.__webglDepthbuffer[vt],D,!1);else{let yt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=C.__webglDepthbuffer[vt];n.bindRenderbuffer(n.RENDERBUFFER,Ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,Ut)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),wt(C.__webglDepthbuffer,D,!1);else{let yt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,Ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function q(D,C,Z){let vt=i.get(D);C!==void 0&&Mt(vt.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Ft(D)}function Y(D){let C=D.texture,Z=i.get(D),vt=i.get(C);D.addEventListener("dispose",P),E(D);let yt=D.textures,Ut=D.isWebGLCubeRenderTarget===!0,Ot=yt.length>1;if(Ot||(vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture()),vt.__version=C.version,o.memory.textures++),Ut){Z.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(C.mipmaps.length>0){Z.__webglFramebuffer[Tt]=[];for(let It=0;It<C.mipmaps.length;It++)Z.__webglFramebuffer[Tt][It]=n.createFramebuffer()}else Z.__webglFramebuffer[Tt]=n.createFramebuffer()}else{if(C.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Tt=0;Tt<C.mipmaps.length;Tt++)Z.__webglFramebuffer[Tt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Ot)for(let Tt=0,It=yt.length;Tt<It;Tt++){let Gt=i.get(yt[Tt]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&H(D)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Tt=0;Tt<yt.length;Tt++){let It=yt[Tt];Z.__webglColorRenderbuffer[Tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[Tt]);let Gt=r.convert(It.format,It.colorSpace),se=r.convert(It.type),Q=S(It.internalFormat,Gt,se,It.normalized,It.colorSpace,D.isXRRenderTarget===!0),Lt=nt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,Q,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[Tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),wt(Z.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ut){e.bindTexture(n.TEXTURE_CUBE_MAP,vt.__webglTexture),ht(n.TEXTURE_CUBE_MAP,C);for(let Tt=0;Tt<6;Tt++)if(C.mipmaps.length>0)for(let It=0;It<C.mipmaps.length;It++)Mt(Z.__webglFramebuffer[Tt][It],D,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It);else Mt(Z.__webglFramebuffer[Tt],D,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);b(C)?_(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(Ot){for(let Tt=0,It=yt.length;Tt<It;Tt++){let Gt=yt[Tt],se=i.get(Gt),Q=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Q=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,se.__webglTexture),ht(Q,Gt),Mt(Z.__webglFramebuffer,D,Gt,n.COLOR_ATTACHMENT0+Tt,Q,0),b(Gt)&&_(Q)}e.unbindTexture()}else{let Tt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Tt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Tt,vt.__webglTexture),ht(Tt,C),C.mipmaps.length>0)for(let It=0;It<C.mipmaps.length;It++)Mt(Z.__webglFramebuffer[It],D,C,n.COLOR_ATTACHMENT0,Tt,It);else Mt(Z.__webglFramebuffer,D,C,n.COLOR_ATTACHMENT0,Tt,0);b(C)?_(Tt):C.mipmaps.length>0&&n.texParameteri(Tt,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Ft(D)}function I(D){let C=D.textures;for(let Z=0,vt=C.length;Z<vt;Z++){let yt=C[Z];if(b(yt)&&yt.mipmapsAutoUpdate===!0){let Ut=T(D),Ot=i.get(yt).__webglTexture;e.bindTexture(Ut,Ot),_(Ut),e.unbindTexture()}}}let rt=[];function ct(D){if(D.samples>0){if(H(D)===!1){let C=D.textures,Z=D.width,vt=D.height,yt=n.COLOR_BUFFER_BIT,Ut=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ot=i.get(D),Tt=C.length>1;if(Tt)for(let Gt=0;Gt<C.length;Gt++)e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Gt=0;Gt<C.length;Gt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(yt|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(yt|=n.STENCIL_BUFFER_BIT)),Tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Gt]);let se=i.get(C[Gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,Z,vt,0,0,Z,vt,yt,n.NEAREST),l===!0&&(rt.length=0,rt.push(n.COLOR_ATTACHMENT0+Gt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&rt.push(Ut),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Tt)for(let Gt=0;Gt<C.length;Gt++){e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Gt,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Gt]);let se=i.get(C[Gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Gt,n.TEXTURE_2D,se,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let C=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function nt(D){return Math.min(s.maxSamples,D.samples)}function H(D){let C=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ft(D){let C=o.render.frame;f.get(D)!==C&&(f.set(D,C),D.update())}function gt(D,C){let Z=D.colorSpace,vt=D.format,yt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==Ki&&Z!==is&&(De.getTransfer(Z)===Ve?(vt!==si||yt!==Un)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pe("WebGLTextures: Unsupported texture color space:",Z)),C}function At(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=j,this.getTextureUnits=st,this.setTextureUnits=ot,this.setTexture2D=St,this.setTexture2DArray=zt,this.setTexture3D=Nt,this.setTextureCube=mt,this.rebindTextures=q,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=H,this.dispose=k}function Uv(n,t){function e(i,s=is){let r,o=De.getTransfer(s);if(i===Un)return n.UNSIGNED_BYTE;if(i===gl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Mh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===yh)return n.BYTE;if(i===_h)return n.SHORT;if(i===Tr)return n.UNSIGNED_SHORT;if(i===ml)return n.INT;if(i===wi)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===Ti)return n.HALF_FLOAT;if(i===Sh)return n.ALPHA;if(i===wh)return n.RGB;if(i===si)return n.RGBA;if(i===Ni)return n.DEPTH_COMPONENT;if(i===ki)return n.DEPTH_STENCIL;if(i===Er)return n.RED;if(i===vl)return n.RED_INTEGER;if(i===Bi)return n.RG;if(i===yl)return n.RG_INTEGER;if(i===_l)return n.RGBA_INTEGER;if(i===Io||i===Lo||i===No||i===Do)if(o===Ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===No)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ml||i===bl||i===Sl||i===wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tl||i===El||i===Al||i===Rl||i===Cl||i===Fo||i===Pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Tl||i===El)return o===Ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Al)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Rl)return r.COMPRESSED_R11_EAC;if(i===Cl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Fo)return r.COMPRESSED_RG11_EAC;if(i===Pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Il||i===Ll||i===Nl||i===Dl||i===Fl||i===Ul||i===zl||i===Ol||i===kl||i===Bl||i===Hl||i===Vl||i===Wl||i===Xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Il)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ll)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ul)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ol)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ql||i===Yl||i===Gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ql)return o===Ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zl||i===Jl||i===Uo||i===$l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ov=`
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

}`,Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new po(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new _n({vertexShader:zv,fragmentShader:Ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jh=class extends Di{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,m=null,h=null,v=null,u=null,y=typeof XRWebGLBinding<"u",g=new Kh,d={},M=e.getContextAttributes(),b=null,_=null,T=[],S=[],p=new Wt,x=null,E=null,w=new En;w.viewport=new Ee;let R=new En;R.viewport=new Ee;let P=[w,R],L=new ul,U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let St=T[tt];return St===void 0&&(St=new gr,T[tt]=St),St.getTargetRaySpace()},this.getControllerGrip=function(tt){let St=T[tt];return St===void 0&&(St=new gr,T[tt]=St),St.getGripSpace()},this.getHand=function(tt){let St=T[tt];return St===void 0&&(St=new gr,T[tt]=St),St.getHandSpace()};function V(tt){let St=S.indexOf(tt.inputSource);if(St===-1)return;let zt=T[St];zt!==void 0&&(zt.update(tt.inputSource,tt.frame,c||o),zt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function A(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",F);for(let tt=0;tt<T.length;tt++){let St=S[tt];St!==null&&(S[tt]=null,T[tt].disconnect(St))}U=null,k=null,g.reset();for(let tt in d)delete d[tt];if(t.setRenderTarget(b),v=null,h=null,m=null,s=null,_=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(x),t.setSize(p.width,p.height,!1),E!==null){let tt=E.camera;tt.fov=E.fov,tt.zoom=E.zoom,tt.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,i.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return h!==null?h:v},this.getBinding=function(){return m===null&&y&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",A),s.addEventListener("inputsourceschange",F),M.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let zt=null,Nt=null,mt=null;M.depth&&(mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,zt=M.stencil?ki:Ni,Nt=M.stencil?ks:wi);let W={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};m=this.getBinding(),h=m.createProjectionLayer(W),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new xn(h.textureWidth,h.textureHeight,{format:si,type:Un,depthTexture:new ji(h.textureWidth,h.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,zt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let zt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,e,zt),s.updateRenderState({baseLayer:v}),t.setPixelRatio(1),t.setSize(v.framebufferWidth,v.framebufferHeight,!1),_=new xn(v.framebufferWidth,v.framebufferHeight,{format:si,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Pt.setContext(s),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(tt){for(let St=0;St<tt.removed.length;St++){let zt=tt.removed[St],Nt=S.indexOf(zt);Nt>=0&&(S[Nt]=null,T[Nt].disconnect(zt))}for(let St=0;St<tt.added.length;St++){let zt=tt.added[St],Nt=S.indexOf(zt);if(Nt===-1){for(let W=0;W<T.length;W++)if(W>=S.length){S.push(zt),Nt=W;break}else if(S[W]===null){S[W]=zt,Nt=W;break}if(Nt===-1)break}let mt=T[Nt];mt&&mt.connect(zt)}}function B(tt,St){St===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(St.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let St=tt.near,zt=tt.far;g.texture!==null&&(g.depthNear>0&&(St=g.depthNear),g.depthFar>0&&(zt=g.depthFar)),L.near=R.near=w.near=St,L.far=R.far=w.far=zt,(U!==L.near||k!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,k=L.far),L.layers.mask=tt.layers.mask|6,w.layers.mask=L.layers.mask&-5,R.layers.mask=L.layers.mask&-3;let Nt=tt.parent,mt=L.cameras;B(L,Nt);for(let W=0;W<mt.length;W++)B(mt[W],Nt);L.projectionMatrix.copy(w.projectionMatrix),L.projectionMatrixInverse.copy(w.projectionMatrixInverse),E===null&&tt.isPerspectiveCamera&&(E={camera:tt,fov:tt.fov,zoom:tt.zoom}),j(tt,L,Nt)};function j(tt,St,zt){zt===null?tt.matrix.copy(St.matrixWorld):(tt.matrix.copy(zt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(St.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(St.projectionMatrix),tt.projectionMatrixInverse.copy(St.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Ba*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&v===null))return l},this.setFoveation=function(tt){l=tt,h!==null&&(h.fixedFoveation=tt),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=tt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(tt){return d[tt]};let st=null;function ot(tt,St){if(f=St.getViewerPose(c||o),u=St,f!==null){let zt=f.views;v!==null&&(t.setRenderTargetFramebuffer(_,v.framebuffer),t.setRenderTarget(_));let Nt=!1;zt.length!==L.cameras.length&&(L.cameras.length=0,Nt=!0);for(let K=0;K<zt.length;K++){let ht=zt[K],z=null;if(v!==null)z=v.getViewport(ht);else{let J=m.getViewSubImage(h,ht);z=J.viewport,K===0&&(t.setRenderTargetTextures(_,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(_))}let N=P[K];N===void 0&&(N=new En,N.layers.enable(K),N.viewport=new Ee,P[K]=N),N.matrix.fromArray(ht.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(ht.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(z.x,z.y,z.width,z.height),K===0&&(L.matrix.copy(N.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Nt===!0&&L.cameras.push(N)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){m=i.getBinding();let K=m.getDepthInformation(zt[0]);K&&K.isValid&&K.texture&&g.init(K,s.renderState)}if(mt&&mt.includes("camera-access")&&y){t.state.unbindTexture(),m=i.getBinding();for(let K=0;K<zt.length;K++){let ht=zt[K].camera;if(ht){let z=d[ht];z||(z=new po,d[ht]=z);let N=m.getCameraImage(ht);z.sourceTexture=N}}}}for(let zt=0;zt<T.length;zt++){let Nt=S[zt],mt=T[zt];Nt!==null&&mt!==void 0&&mt.update(Nt,St,c||o)}st&&st(tt,St),St.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:St}),u=null}let Pt=new xd;Pt.setAnimationLoop(ot),this.setAnimationLoop=function(tt){st=tt},this.dispose=function(){}}},kv=new be,Ad=new ve;Ad.set(-1,0,0,0,1,0,0,0,1);function Bv(n,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Nh(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,M,b,_){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(g,d):d.isMeshLambertMaterial?(r(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(g,d),m(g,d)):d.isMeshPhongMaterial?(r(g,d),f(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(g,d),h(g,d),d.isMeshPhysicalMaterial&&v(g,d,_)):d.isMeshMatcapMaterial?(r(g,d),u(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),y(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,M,b):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===un&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===un&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let M=t.get(d),b=M.envMap,_=M.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(kv.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ad),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,M,b){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*M,g.scale.value=b*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function f(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function m(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function h(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function v(g,d,M){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===un&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,d){d.matcap&&(g.matcap.value=d.matcap)}function y(g,d){let M=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Hv(n,t,e,i){let s={},r={};function o(M,b){let _=b.program;i.uniformBlockBinding(M,_,s[M.id])}function a(M,b){let _=s[M.id];_===void 0&&(u(M),_=l(M),s[M.id]=_,M.addEventListener("dispose",g));let T=b.program;i.updateUBOMapping(M,T);let S=t.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let b=n.createBuffer(),_=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,_,T),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(M){let b=s[M.id],_=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,p=_.length;S<p;S++){let x=_[S];if(Array.isArray(x))for(let E=0,w=x.length;E<w;E++)f(x[E],S,E,T);else f(x,S,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,b,_,T){if(h(M,b,_,T)===!0){let S=M.__offset,p=M.value;if(Array.isArray(p)){let x=0;for(let E=0;E<p.length;E++){let w=p[E],R=y(w,!0);m(w,M.__data,x),x+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else m(p,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,M.__data)}}function m(M,b,_){typeof M=="number"||typeof M=="boolean"?b[_]=M:M.isMatrix3?(b[_]=M.elements[0],b[_+1]=M.elements[1],b[_+2]=M.elements[2],b[_+3]=0,b[_+4]=M.elements[3],b[_+5]=M.elements[4],b[_+6]=M.elements[5],b[_+7]=0,b[_+8]=M.elements[6],b[_+9]=M.elements[7],b[_+10]=M.elements[8],b[_+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-_),_):M.toArray(b,_)}function h(M,b,_,T){let S=M.value,p=b+"_"+_;if(Array.isArray(S)){T[p]===void 0&&(T[p]=[]);let x=T[p],E=!1;for(let w=0;w<S.length;w++)v(S[w],x,w)===!0&&(E=!0);return E}return v(S,T,p)}function v(M,b,_){if(b[_]===void 0)return typeof M=="number"||typeof M=="boolean"?b[_]=M:ArrayBuffer.isView(M)?b[_]=M.slice():b[_]=M.clone(),!0;{let T=b[_];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return b[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function u(M){let b=M.uniforms,_=0,T=16;for(let p=0,x=b.length;p<x;p++){let E=Array.isArray(b[p])?b[p]:[b[p]];for(let w=0,R=E.length;w<R;w++){let P=E[w],L=Array.isArray(P.value)?P.value:[P.value],U=Array.isArray(b[p])||Array.isArray(P.value),k=_;for(let A=0,F=L.length;A<F;A++){let B=L[A],j=y(B,U),st=_%T,ot=st%j.boundary,Pt=st+ot;_+=ot,Pt!==0&&T-Pt<j.storage&&(_+=T-Pt),A===0&&(k=_),_+=j.storage}let V=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new V((_-k)/Float32Array.BYTES_PER_ELEMENT),P.__offset=k}}let S=_%T;return S>0&&(_+=T-S),M.__size=_,M.__cache={},this}function y(M,b){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):de("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(M){let b=M.target;b.removeEventListener("dispose",g),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:d}}var Vv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function Wv(){return Hi===null&&(Hi=new ni(Vv,16,16,Bi,Ti),Hi.name="DFG_LUT",Hi.minFilter=$e,Hi.magFilter=$e,Hi.wrapS=Ii,Hi.wrapT=Ii,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var ic=class{constructor(t={}){let{canvas:e=Of(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:v=Un}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let y=v,g=new Set([_l,yl,vl]),d=new Set([Un,wi,Tr,ks,gl,xl]),M=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,p=[],x=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,R=!1,P=null,L=null,U=null,k=null;this._outputColorSpace=Nn;let V=0,A=0,F=null,B=-1,j=null,st=new Ee,ot=new Ee,Pt=null,tt=new Le(0),St=0,zt=e.width,Nt=e.height,mt=1,W=null,ut=null,K=new Ee(0,0,zt,Nt),ht=new Ee(0,0,zt,Nt),z=!1,N=new Fs,J=new Xa,X=!1,pt=!1,Mt=new be,wt=new lt,Dt=new Ee,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},q=!1;function Y(){return F===null?mt:1}let I=i;function rt(O,at){return e.getContext(O,at)}let ct,nt,H,ft,gt,At,D,C,Z,vt,yt,Ut,Ot,Tt,It,Gt,se,Q,Lt,Ht,Yt,$t,Kt;try{let O={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Se,!1),e.addEventListener("webglcontextrestored",ce,!1),e.addEventListener("webglcontextcreationerror",jt,!1),I===null){let at="webgl2";if(I=rt(at,O),I===null)throw rt(at)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ge()}catch(O){throw e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",jt,!1),pe("WebGLRenderer: "+O.message),O}function ge(){ct=new t1(I),ct.init(),Yt=new Uv(I,ct),nt=new Wx(I,ct,t,Yt),H=new Dv(I,ct),nt.reversedDepthBuffer&&h&&H.buffers.depth.setReversed(!0),L=I.createFramebuffer(),U=I.createFramebuffer(),k=I.createFramebuffer(),ft=new i1(I),gt=new _v,At=new Fv(I,ct,H,gt,nt,Yt,ft),D=new Qx(w),C=new n0(I),$t=new Hx(I,C),Z=new e1(I,C,ft,$t),vt=new r1(I,Z,C,$t,ft),Q=new s1(I,nt,At),It=new Xx(gt),yt=new yv(w,D,ct,nt,$t,It),Ut=new Bv(w,gt),Ot=new bv,Tt=new Rv(ct),se=new Bx(w,D,H,vt,u,l),Gt=new Nv(w,vt,nt),Kt=new Hv(I,ft,nt,H),Lt=new Vx(I,ct,ft),Ht=new n1(I,ct,ft),ft.programs=yt.programs,w.capabilities=nt,w.extensions=ct,w.properties=gt,w.renderLists=Ot,w.shadowMap=Gt,w.state=H,w.info=ft}y!==Un&&(E=new a1(y,e.width,e.height,a,s,r));let Vt=new jh(w,I);this.xr=Vt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let O=ct.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=ct.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(O){O===void 0||O===mt||(mt=O,this.setSize(zt,Nt,!1))},this.getSize=function(O){return O.set(zt,Nt)},this.setSize=function(O,at,Rt=!0){if(Vt.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}zt=O,Nt=at,e.width=Math.floor(O*mt),e.height=Math.floor(at*mt),Rt===!0&&(e.style.width=O+"px",e.style.height=at+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,O,at)},this.getDrawingBufferSize=function(O){return O.set(zt*mt,Nt*mt).floor()},this.setDrawingBufferSize=function(O,at,Rt){zt=O,Nt=at,mt=Rt,e.width=Math.floor(O*Rt),e.height=Math.floor(at*Rt),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,O,at)},this.setEffects=function(O){if(y===Un){pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(O){for(let at=0;at<O.length;at++)if(O[at].isOutputPass===!0){de("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(O||[])},this.getCurrentViewport=function(O){return O.copy(st)},this.getViewport=function(O){return O.copy(K)},this.setViewport=function(O,at,Rt,_t){O.isVector4?K.set(O.x,O.y,O.z,O.w):K.set(O,at,Rt,_t),H.viewport(st.copy(K).multiplyScalar(Y()).round())},this.getScissor=function(O){return O.copy(ht)},this.setScissor=function(O,at,Rt,_t){O.isVector4?ht.set(O.x,O.y,O.z,O.w):ht.set(O,at,Rt,_t),H.scissor(ot.copy(ht).multiplyScalar(Y()).round())},this.getScissorTest=function(){return z},this.setScissorTest=function(O){H.setScissorTest(z=O)},this.setOpaqueSort=function(O){W=O},this.setTransparentSort=function(O){ut=O},this.getClearColor=function(O){return O.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(O=!0,at=!0,Rt=!0){let _t=0;if(O){let bt=!1;if(F!==null){let Zt=F.texture.format;bt=g.has(Zt)}if(bt){let Zt=F.texture.type,re=d.has(Zt),Jt=se.getClearColor(),ee=se.getClearAlpha(),ue=Jt.r,xe=Jt.g,Ne=Jt.b;re?(M[0]=ue,M[1]=xe,M[2]=Ne,M[3]=ee,I.clearBufferuiv(I.COLOR,0,M)):(b[0]=ue,b[1]=xe,b[2]=Ne,b[3]=ee,I.clearBufferiv(I.COLOR,0,b))}else _t|=I.COLOR_BUFFER_BIT}at&&(_t|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Rt&&(_t|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),_t!==0&&I.clear(_t)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(O){O.setRenderer(this),P=O},this.dispose=function(){e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",jt,!1),E!==null&&E.dispose(),se.dispose(),Ot.dispose(),Tt.dispose(),At.dispose(),gt.dispose(),D.dispose(),vt.dispose(),Z.dispose(),$t.dispose(),Kt.dispose(),yt.dispose(),Vt.dispose(),Vt.removeEventListener("sessionstart",uu),Vt.removeEventListener("sessionend",fu),Ts.stop()};function Se(O){O.preventDefault(),Ph("WebGLRenderer: Context Lost."),R=!0}function ce(){Ph("WebGLRenderer: Context Restored."),R=!1;let O=ft.autoReset,at=Gt.enabled,Rt=Gt.autoUpdate,_t=Gt.needsUpdate,bt=Gt.type;ge(),ft.autoReset=O,Gt.enabled=at,Gt.autoUpdate=Rt,Gt.needsUpdate=_t,Gt.type=bt}function jt(O){pe("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Te(O){let at=O.target;at.removeEventListener("dispose",Te),sn(at)}function sn(O){fi(O),gt.remove(O)}function fi(O){let at=gt.get(O).programs;at!==void 0&&(at.forEach(function(Rt){yt.releaseProgram(Rt)}),(O.isShaderMaterial||O.isNodeMaterial)&&yt.releaseShaderCache(O))}this.renderBufferDirect=function(O,at,Rt,_t,bt,Zt){at===null&&(at=Ft);let re=bt.isMesh&&bt.matrixWorld.determinantAffine()<0,Jt=kp(O,at,Rt,_t,bt);H.setMaterial(_t,re);let ee=Rt.index,ue=1;if(_t.wireframe===!0){if(ee=Z.getWireframeAttribute(Rt),ee===void 0)return;ue=2}let xe=Rt.drawRange,Ne=Rt.attributes.position,le=xe.start*ue,Pe=(xe.start+xe.count)*ue;Zt!==null&&(le=Math.max(le,Zt.start*ue),Pe=Math.min(Pe,(Zt.start+Zt.count)*ue)),ee!==null?(le=Math.max(le,0),Pe=Math.min(Pe,ee.count)):Ne!=null&&(le=Math.max(le,0),Pe=Math.min(Pe,Ne.count));let en=Pe-le;if(en<0||en===1/0)return;$t.setup(bt,_t,Jt,Rt,ee);let qe,Xe=Lt;if(ee!==null&&(qe=C.get(ee),Xe=Ht,Xe.setIndex(qe)),bt.isMesh)_t.wireframe===!0?(H.setLineWidth(_t.wireframeLinewidth*Y()),Xe.setMode(I.LINES)):Xe.setMode(I.TRIANGLES);else if(bt.isLine){let bn=_t.linewidth;bn===void 0&&(bn=1),H.setLineWidth(bn*Y()),bt.isLineSegments?Xe.setMode(I.LINES):bt.isLineLoop?Xe.setMode(I.LINE_LOOP):Xe.setMode(I.LINE_STRIP)}else bt.isPoints?Xe.setMode(I.POINTS):bt.isSprite&&Xe.setMode(I.TRIANGLES);if(bt.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))Xe.renderMultiDraw(bt._multiDrawStarts,bt._multiDrawCounts,bt._multiDrawCount);else{let bn=bt._multiDrawStarts,oe=bt._multiDrawCounts,Ln=bt._multiDrawCount,He=ee?C.get(ee).bytesPerElement:1,Es=gt.get(_t).currentProgram.getUniforms();for(let Sn=0;Sn<Ln;Sn++)Es.setValue(I,"_gl_DrawID",Sn),Xe.render(bn[Sn]/He,oe[Sn])}else if(bt.isInstancedMesh)Xe.renderInstances(le,en,bt.count);else if(Rt.isInstancedBufferGeometry){let bn=Rt._maxInstanceCount!==void 0?Rt._maxInstanceCount:1/0,oe=Math.min(Rt.instanceCount,bn);Xe.renderInstances(le,en,oe)}else Xe.render(le,en)};function hu(O,at,Rt,_t){P!==null&&O.isNodeMaterial&&P.setObject(_t,O),X===!0&&It.setState(O,Rt,!1),O.transparent===!0&&O.side===Ke&&O.forceSinglePass===!1?(O.side=un,O.needsUpdate=!0,Wr(O,at,_t),O.side=Hn,O.needsUpdate=!0,Wr(O,at,_t),O.side=Ke):Wr(O,at,_t)}this.compile=function(O,at,Rt=null){Rt===null&&(Rt=O),P!==null&&P.renderStart(O,at,Rt),S=Tt.get(Rt),S.init(at),x.push(S),Rt.traverseVisible(function(bt){bt.isLight&&bt.layers.test(at.layers)&&(S.pushLight(bt),bt.castShadow&&S.pushShadow(bt))}),O!==Rt&&O.traverseVisible(function(bt){bt.isLight&&bt.layers.test(at.layers)&&(S.pushLight(bt),bt.castShadow&&S.pushShadow(bt))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),pt=this.localClippingEnabled,X=It.init(this.clippingPlanes,pt),X===!0&&It.setGlobalState(this.clippingPlanes,at),P!==null&&Gt.render(S.state.shadowsArray,Rt,at);let _t=new Set;return O.traverse(function(bt){if(!(bt.isMesh||bt.isPoints||bt.isLine||bt.isSprite))return;let Zt=bt.material;if(Zt)if(Array.isArray(Zt))for(let re=0;re<Zt.length;re++){let Jt=Zt[re];hu(Jt,Rt,at,bt),_t.add(Jt)}else hu(Zt,Rt,at,bt),_t.add(Zt)}),S=x.pop(),P!==null&&P.renderEnd(),_t},this.compileAsync=function(O,at,Rt=null){let _t=this.compile(O,at,Rt);return new Promise(bt=>{function Zt(){if(_t.forEach(function(re){let ee=gt.get(re).currentProgram;(ee===void 0||ee.isReady())&&_t.delete(re)}),_t.size===0){bt(O);return}setTimeout(Zt,10)}ct.get("KHR_parallel_shader_compile")!==null?Zt():setTimeout(Zt,10)})};let vc=null;function zp(O){vc&&vc(O)}function uu(){Ts.stop()}function fu(){Ts.start()}let Ts=new xd;Ts.setAnimationLoop(zp),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(O){vc=O,Vt.setAnimationLoop(O),O===null?Ts.stop():Ts.start()},Vt.addEventListener("sessionstart",uu),Vt.addEventListener("sessionend",fu),this.render=function(O,at){if(at!==void 0&&at.isCamera!==!0){pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(O,at);let Rt=Vt.enabled===!0&&Vt.isPresenting===!0,_t=E!==null&&(F===null||Rt)&&E.begin(w,F);if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),at.parent===null&&at.matrixWorldAutoUpdate===!0&&at.updateMatrixWorld(),Vt.enabled===!0&&Vt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Vt.cameraAutoUpdate===!0&&Vt.updateCamera(at),at=Vt.getCamera()),O.isScene===!0&&O.onBeforeRender(w,O,at,F),S=Tt.get(O,x.length),S.init(at),S.state.textureUnits=At.getTextureUnits(),x.push(S),Mt.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),at.isArrayCamera?J.setFromArrayCamera(at):N.setFromProjectionMatrix(Mt,ti,at.reversedDepth),pt=this.localClippingEnabled,X=It.init(this.clippingPlanes,pt),T=Ot.get(O,p.length),T.init(),p.push(T),this.info.render.frame++,Vt.enabled===!0&&Vt.isPresenting===!0){let re=w.xr.getDepthSensingMesh();re!==null&&yc(re,at,-1/0,w.sortObjects)}yc(O,at,0,w.sortObjects),T.finish(),P!==null&&P.updateLights(S.state.lightsArray),w.sortObjects===!0&&T.sort(W,ut),q=Vt.enabled===!1||Vt.isPresenting===!1||Vt.hasDepthSensing()===!1,q&&se.addToRenderList(T,O),this.info.autoReset===!0&&this.info.reset(),X===!0&&It.beginShadows();let bt=S.state.shadowsArray;if(Gt.render(bt,O,at),X===!0&&It.endShadows(),(_t&&E.hasRenderPass())===!1){let re=T.opaque,Jt=T.transmissive;if(S.setupLights(),at.isArrayCamera){let ee=at.cameras;if(Jt.length>0)for(let ue=0,xe=ee.length;ue<xe;ue++){let Ne=ee[ue];pu(re,Jt,O,Ne)}q&&se.render(O);for(let ue=0,xe=ee.length;ue<xe;ue++){let Ne=ee[ue];du(T,O,Ne,Ne.viewport)}}else Jt.length>0&&pu(re,Jt,O,at),q&&se.render(O),du(T,O,at)}F!==null&&A===0&&(At.updateMultisampleRenderTarget(F),At.updateRenderTargetMipmap(F)),_t&&E.end(w),O.isScene===!0&&O.onAfterRender(w,O,at),$t.resetDefaultState(),B=-1,j=null,x.pop(),x.length>0?(S=x[x.length-1],At.setTextureUnits(S.state.textureUnits),X===!0&&It.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,P!==null&&P.renderEnd()};function yc(O,at,Rt,_t){if(O.visible===!1)return;if(O.layers.test(at.layers)){if(O.isGroup)Rt=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(at);else if(O.isLight)S.pushLight(O),O.castShadow&&S.pushShadow(O);else if(O.isSprite){let re=at.isArrayCamera?J:N;if(!O.frustumCulled||O.intersectsFrustum(re)){_t&&Dt.setFromMatrixPosition(O.matrixWorld).applyMatrix4(Mt);let Jt=vt.update(O),ee=O.material;ee.visible&&T.push(O,Jt,ee,Rt,Dt.z,null,at)}}else if(O.isMesh||O.isLine||O.isPoints){let re=at.isArrayCamera?J:N;if(!O.frustumCulled||O.intersectsFrustum(re)){let Jt=vt.update(O),ee=O.material;if(_t&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),Dt.copy(O.boundingSphere.center)):(Jt.boundingSphere===null&&Jt.computeBoundingSphere(),Dt.copy(Jt.boundingSphere.center)),Dt.applyMatrix4(O.matrixWorld).applyMatrix4(Mt)),Array.isArray(ee)){let ue=Jt.groups;for(let xe=0,Ne=ue.length;xe<Ne;xe++){let le=ue[xe],Pe=ee[le.materialIndex];Pe&&Pe.visible&&T.push(O,Jt,Pe,Rt,Dt.z,le,at)}}else ee.visible&&T.push(O,Jt,ee,Rt,Dt.z,null,at)}}}let Zt=O.children;for(let re=0,Jt=Zt.length;re<Jt;re++)yc(Zt[re],at,Rt,_t)}function du(O,at,Rt,_t){let{opaque:bt,transmissive:Zt,transparent:re}=O;S.setupLightsView(Rt),X===!0&&It.setGlobalState(w.clippingPlanes,Rt),_t&&H.viewport(st.copy(_t)),bt.length>0&&jo(bt,at,Rt),Zt.length>0&&jo(Zt,at,Rt),re.length>0&&jo(re,at,Rt),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function pu(O,at,Rt,_t){if((Rt.isScene===!0?Rt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[_t.id]===void 0){let le=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[_t.id]=new xn(1,1,{generateMipmaps:!0,type:le?Ti:Un,minFilter:Vn,samples:Math.max(4,nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:De.workingColorSpace})}let Zt=S.state.transmissionRenderTarget[_t.id],re=_t.viewport||st;Zt.setSize(re.z*w.transmissionResolutionScale,re.w*w.transmissionResolutionScale);let Jt=w.getRenderTarget(),ee=w.getActiveCubeFace(),ue=w.getActiveMipmapLevel();w.setRenderTarget(Zt),w.getClearColor(tt),St=w.getClearAlpha(),St<1&&w.setClearColor(16777215,.5),w.clear(),q&&se.render(Rt);let xe=w.toneMapping;w.toneMapping=ii;let Ne=_t.viewport;if(_t.viewport!==void 0&&(_t.viewport=void 0),S.setupLightsView(_t),X===!0&&It.setGlobalState(w.clippingPlanes,_t),jo(O,Rt,_t),At.updateMultisampleRenderTarget(Zt),At.updateRenderTargetMipmap(Zt),ct.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let Pe=0,en=at.length;Pe<en;Pe++){let qe=at[Pe],{object:Xe,geometry:bn,material:oe,group:Ln}=qe;if(oe.side===Ke&&Xe.layers.test(_t.layers)){let He=oe.side;oe.side=un,oe.needsUpdate=!0,mu(Xe,Rt,_t,bn,oe,Ln),oe.side=He,oe.needsUpdate=!0,le=!0}}le===!0&&(At.updateMultisampleRenderTarget(Zt),At.updateRenderTargetMipmap(Zt))}w.setRenderTarget(Jt,ee,ue),w.setClearColor(tt,St),Ne!==void 0&&(_t.viewport=Ne),w.toneMapping=xe}function jo(O,at,Rt){let _t=at.isScene===!0?at.overrideMaterial:null;for(let bt=0,Zt=O.length;bt<Zt;bt++){let re=O[bt],{object:Jt,geometry:ee,group:ue}=re,xe=re.material;xe.allowOverride===!0&&_t!==null&&(xe=_t),Jt.layers.test(Rt.layers)&&mu(Jt,at,Rt,ee,xe,ue)}}function mu(O,at,Rt,_t,bt,Zt){P!==null&&bt.isNodeMaterial&&P.setObject(O,bt),O.onBeforeRender(w,at,Rt,_t,bt,Zt),O.modelViewMatrix.multiplyMatrices(Rt.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),bt.onBeforeRender(w,at,Rt,_t,O,Zt),bt.transparent===!0&&bt.side===Ke&&bt.forceSinglePass===!1?(bt.side=un,bt.needsUpdate=!0,w.renderBufferDirect(Rt,at,_t,bt,O,Zt),bt.side=Hn,bt.needsUpdate=!0,w.renderBufferDirect(Rt,at,_t,bt,O,Zt),bt.side=Ke):w.renderBufferDirect(Rt,at,_t,bt,O,Zt),O.onAfterRender(w,at,Rt,_t,bt,Zt)}function gu(O){let at=0;for(let Rt of O)Rt.texture!==null&&at++;return at}function Wr(O,at,Rt){at.isScene!==!0&&(at=Ft);let _t=gt.get(O),bt=S.state.lights,Zt=S.state.shadowsArray,re=bt.state.version,Jt=yt.getParameters(O,bt.state,Zt,at,Rt,S.state.lightProbeGridArray),ee=yt.getProgramCacheKey(Jt),ue=_t.programs;_t.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?at.environment:null,_t.fog=at.fog;let xe=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;_t.envMap=D.get(O.envMap||_t.environment,xe),_t.envMapRotation=_t.environment!==null&&O.envMap===null?at.environmentRotation:O.envMapRotation,ue===void 0&&(O.addEventListener("dispose",Te),ue=new Map,_t.programs=ue,_t.programVariants=new Map);let Ne=ue.get(ee);if(Ne!==void 0){if(_t.currentProgram===Ne&&_t.lightsStateVersion===re)return vu(O,Jt),Ne}else Jt.uniforms=yt.getUniforms(O),P!==null&&O.isNodeMaterial&&P.build(O,Rt,Jt),O.onBeforeCompile(Jt,w),Ne=yt.acquireProgram(Jt,ee),ue.set(ee,Ne),_t.uniforms=Jt.uniforms;let le=_t.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(le.clippingPlanes=It.uniform),vu(O,Jt),_t.needsLights=Hp(O),_t.lightsStateVersion=re,_t.needsLights&&(le.ambientLightColor.value=bt.state.ambient,le.sunLights.value=bt.state.sun,le.sunLightShadows.value=bt.state.sunShadow,le.directionalLights.value=bt.state.directional,le.directionalLightShadows.value=bt.state.directionalShadow,le.spotLights.value=bt.state.spot,le.spotLightShadows.value=bt.state.spotShadow,le.rectAreaLights.value=bt.state.rectArea,le.ltc_1.value=bt.state.rectAreaLTC1,le.ltc_2.value=bt.state.rectAreaLTC2,le.pointLights.value=bt.state.point,le.pointLightShadows.value=bt.state.pointShadow,le.hemisphereLights.value=bt.state.hemi,le.sunShadowMatrix.value=bt.state.sunShadowMatrix,le.sunShadowCascade.value=bt.state.sunShadowCascade,le.directionalShadowMatrix.value=bt.state.directionalShadowMatrix,le.spotLightMatrix.value=bt.state.spotLightMatrix,le.spotLightMap.value=bt.state.spotLightMap,le.pointShadowMatrix.value=bt.state.pointShadowMatrix),_t.numLightProbeGrids=gu(S.state.lightProbeGridArray),_t.currentProgram=Ne,_t.uniformsList=null,Ne}function Op(O,at,Rt,_t,bt){let Zt=gt.get(O),re=Zt.currentProgram.id+","+_t+","+bt,Jt=Zt.programVariants.get(re);return Jt===void 0?(Jt=Wr(O,at,Rt),Zt.programVariants.set(re,Jt)):(Zt.currentProgram=Jt,Zt.uniformsList=null,Zt.outputColorSpace=_t,Zt.toneMapping=bt),Jt}function xu(O){if(O.uniformsList===null){let at=O.currentProgram.getUniforms();O.uniformsList=Rr.seqWithValue(at.seq,O.uniforms)}return O.uniformsList}function vu(O,at){let Rt=gt.get(O);Rt.outputColorSpace=at.outputColorSpace,Rt.batching=at.batching,Rt.batchingColor=at.batchingColor,Rt.instancing=at.instancing,Rt.instancingColor=at.instancingColor,Rt.instancingMorph=at.instancingMorph,Rt.skinning=at.skinning,Rt.morphTargets=at.morphTargets,Rt.morphNormals=at.morphNormals,Rt.morphColors=at.morphColors,Rt.morphTargetsCount=at.morphTargetsCount,Rt.numClippingPlanes=at.numClippingPlanes,Rt.numIntersection=at.numClipIntersection,Rt.vertexAlphas=at.vertexAlphas,Rt.vertexTangents=at.vertexTangents,Rt.toneMapping=at.toneMapping}function kp(O,at,Rt,_t,bt){at.isScene!==!0&&(at=Ft),At.resetTextureUnits();let Zt=at.fog,re=_t.isMeshStandardMaterial||_t.isMeshLambertMaterial||_t.isMeshPhongMaterial?at.environment:null,Jt=F===null?w.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:De.workingColorSpace,ee=_t.isMeshStandardMaterial||_t.isMeshLambertMaterial&&!_t.envMap||_t.isMeshPhongMaterial&&!_t.envMap,ue=D.get(_t.envMap||re,ee),xe=_t.vertexColors===!0&&!!Rt.attributes.color&&Rt.attributes.color.itemSize===4,Ne=!!Rt.attributes.tangent&&(!!_t.normalMap||_t.anisotropy>0),le=!!Rt.morphAttributes.position,Pe=!!Rt.morphAttributes.normal,en=!!Rt.morphAttributes.color,qe=ii;_t.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(qe=w.toneMapping);let Xe=Rt.morphAttributes.position||Rt.morphAttributes.normal||Rt.morphAttributes.color,bn=Xe!==void 0?Xe.length:0,oe=gt.get(_t),Ln=S.state.lights;if(X===!0&&(pt===!0||O!==j)){let Ge=O===j&&_t.id===B;It.setState(_t,O,Ge)}let He=!1,Es=!1;_t.version===oe.__version?oe.needsLights&&oe.lightsStateVersion!==Ln.state.version||bt.isBatchedMesh&&oe.batching===!1||!bt.isBatchedMesh&&oe.batching===!0||bt.isBatchedMesh&&oe.batchingColor===!0&&bt._colorsTexture===null||bt.isBatchedMesh&&oe.batchingColor===!1&&bt._colorsTexture!==null||bt.isInstancedMesh&&oe.instancing===!1||!bt.isInstancedMesh&&oe.instancing===!0||bt.isSkinnedMesh&&oe.skinning===!1||!bt.isSkinnedMesh&&oe.skinning===!0||bt.isInstancedMesh&&oe.instancingColor===!0&&bt.instanceColor===null||bt.isInstancedMesh&&oe.instancingColor===!1&&bt.instanceColor!==null||bt.isInstancedMesh&&oe.instancingMorph===!0&&bt.morphTexture===null||bt.isInstancedMesh&&oe.instancingMorph===!1&&bt.morphTexture!==null||oe.envMap!==ue||_t.fog===!0&&oe.fog!==Zt||oe.numClippingPlanes!==void 0&&(oe.numClippingPlanes!==It.numPlanes||oe.numIntersection!==It.numIntersection)||oe.vertexAlphas!==xe||oe.vertexTangents!==Ne||oe.morphTargets!==le||oe.morphNormals!==Pe||oe.morphColors!==en||oe.morphTargetsCount!==bn||oe.numLightProbeGrids!==gu(S.state.lightProbeGridArray)?He=!0:(oe.outputColorSpace!==Jt||oe.toneMapping!==qe)&&(Es=!0):(He=!0,oe.__version=_t.version);let Sn=oe.currentProgram;(He===!0||Es===!0)&&(Sn=Es===!0?Op(_t,at,bt,Jt,qe):Wr(_t,at,bt),P&&_t.isNodeMaterial&&P.onUpdateProgram(_t,Sn,oe));let Qo=!1,os=!1,As=!1,Oe=Sn.getUniforms(),gn=oe.uniforms;if(H.useProgram(Sn.program)&&(Qo=!0,os=!0,As=!0),_t.id!==B&&(B=_t.id,os=!0),Qo||j!==O){H.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),Oe.setValue(I,"projectionMatrix",O.projectionMatrix),Oe.setValue(I,"viewMatrix",O.matrixWorldInverse);let cn=Oe.map.cameraPosition;cn!==void 0&&cn.setValue(I,wt.setFromMatrixPosition(O.matrixWorld)),nt.logarithmicDepthBuffer&&Oe.setValue(I,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(_t.isMeshPhongMaterial||_t.isMeshToonMaterial||_t.isMeshLambertMaterial||_t.isMeshBasicMaterial||_t.isMeshStandardMaterial||_t.isShaderMaterial)&&Oe.setValue(I,"isOrthographic",O.isOrthographicCamera===!0),j!==O&&(j=O,os=!0,As=!0)}if(oe.needsLights&&(Ln.state.sunShadowMap.length>0&&Oe.setValue(I,"sunShadowMap",Ln.state.sunShadowMap,At),Ln.state.directionalShadowMap.length>0&&Oe.setValue(I,"directionalShadowMap",Ln.state.directionalShadowMap,At),Ln.state.spotShadowMap.length>0&&Oe.setValue(I,"spotShadowMap",Ln.state.spotShadowMap,At),Ln.state.pointShadowMap.length>0&&Oe.setValue(I,"pointShadowMap",Ln.state.pointShadowMap,At)),bt.isSkinnedMesh){Oe.setOptional(I,bt,"bindMatrix"),Oe.setOptional(I,bt,"bindMatrixInverse");let Ge=bt.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Oe.setValue(I,"boneTexture",Ge.boneTexture,At))}bt.isBatchedMesh&&(Oe.setOptional(I,bt,"batchingTexture"),Oe.setValue(I,"batchingTexture",bt._matricesTexture,At),Oe.setOptional(I,bt,"batchingIdTexture"),Oe.setValue(I,"batchingIdTexture",bt._indirectTexture,At),Oe.setOptional(I,bt,"batchingColorTexture"),bt._colorsTexture!==null&&Oe.setValue(I,"batchingColorTexture",bt._colorsTexture,At));let di=Rt.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&Q.update(bt,Rt,Sn),(os||oe.receiveShadow!==bt.receiveShadow)&&(oe.receiveShadow=bt.receiveShadow,Oe.setValue(I,"receiveShadow",bt.receiveShadow)),(_t.isMeshStandardMaterial||_t.isMeshLambertMaterial||_t.isMeshPhongMaterial)&&_t.envMap===null&&at.environment!==null&&(gn.envMapIntensity.value=at.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=Wv()),os){if(Oe.setValue(I,"toneMappingExposure",w.toneMappingExposure),oe.needsLights&&Bp(gn,As),Zt&&_t.fog===!0&&Ut.refreshFogUniforms(gn,Zt),Ut.refreshMaterialUniforms(gn,_t,mt,Nt,S.state.transmissionRenderTarget[O.id]),oe.needsLights&&oe.numLightProbeGrids>0){let Ge=_,cn=0;for(let Ri of S.state.lightProbeGridArray)Ri.texture!==null&&(Ge.textures[cn]=Ri.texture,Ge.min[cn]=Ri.boundingBox.min,Ge.max[cn]=Ri.boundingBox.max,Ge.resolution[cn]=Ri.resolution,Ge.intensity[cn]=Ri.intensity,cn++);for(let Ri in Ge)Ge[Ri].length=cn;gn.probesSH.value=Ge.textures,gn.probesMin.value=Ge.min,gn.probesMax.value=Ge.max,gn.probesResolution.value=Ge.resolution,gn.probesIntensity.value=Ge.intensity}Rr.upload(I,xu(oe),gn,At)}if(_t.isShaderMaterial&&_t.uniformsNeedUpdate===!0&&(Rr.upload(I,xu(oe),gn,At),_t.uniformsNeedUpdate=!1),_t.isSpriteMaterial&&Oe.setValue(I,"center",bt.center),Oe.setValue(I,"modelViewMatrix",bt.modelViewMatrix),Oe.setValue(I,"normalMatrix",bt.normalMatrix),Oe.setValue(I,"modelMatrix",bt.matrixWorld),_t.uniformsGroups!==void 0){let Ge=_t.uniformsGroups;for(let cn=0,Ri=Ge.length;cn<Ri;cn++){let _u=Ge[cn];Kt.update(_u,Sn),Kt.bind(_u,Sn)}}return Sn}function Bp(O,at){O.ambientLightColor.needsUpdate=at,O.sunLights.needsUpdate=at,O.sunLightShadows.needsUpdate=at,O.directionalLights.needsUpdate=at,O.directionalLightShadows.needsUpdate=at,O.pointLights.needsUpdate=at,O.pointLightShadows.needsUpdate=at,O.spotLights.needsUpdate=at,O.spotLightShadows.needsUpdate=at,O.rectAreaLights.needsUpdate=at,O.hemisphereLights.needsUpdate=at}function Hp(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(O,at,Rt){let _t=gt.get(O);_t.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,_t.__autoAllocateDepthBuffer===!1&&(_t.__useRenderToTexture=!1),gt.get(O.texture).__webglTexture=at,gt.get(O.depthTexture).__webglTexture=_t.__autoAllocateDepthBuffer?void 0:Rt,_t.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,at){let Rt=gt.get(O);Rt.__webglFramebuffer=at,Rt.__useDefaultFramebuffer=at===void 0},this.setRenderTarget=function(O,at=0,Rt=0){F=O,V=at,A=Rt;let _t=null,bt=!1,Zt=!1;if(O){let Jt=gt.get(O);if(Jt.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(I.FRAMEBUFFER,Jt.__webglFramebuffer),st.copy(O.viewport),ot.copy(O.scissor),Pt=O.scissorTest,H.viewport(st),H.scissor(ot),H.setScissorTest(Pt),B=-1;return}else if(Jt.__webglFramebuffer===void 0)At.setupRenderTarget(O);else if(Jt.__hasExternalTextures)At.rebindTextures(O,gt.get(O.texture).__webglTexture,gt.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let xe=O.depthTexture;if(Jt.__boundDepthTexture!==xe){if(xe!==null&&gt.has(xe)&&(O.width!==xe.image.width||O.height!==xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(O)}}let ee=O.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Zt=!0);let ue=gt.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(ue[at])?_t=ue[at][Rt]:_t=ue[at],bt=!0):O.samples>0&&At.useMultisampledRTT(O)===!1?_t=gt.get(O).__webglMultisampledFramebuffer:Array.isArray(ue)?_t=ue[Rt]:_t=ue,st.copy(O.viewport),ot.copy(O.scissor),Pt=O.scissorTest}else st.copy(K).multiplyScalar(mt).round(),ot.copy(ht).multiplyScalar(mt).round(),Pt=z;if(Rt!==0&&(_t=L),H.bindFramebuffer(I.FRAMEBUFFER,_t)&&H.drawBuffers(O,_t),H.viewport(st),H.scissor(ot),H.setScissorTest(Pt),bt){let Jt=gt.get(O.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+at,Jt.__webglTexture,Rt)}else if(Zt){let Jt=at;for(let ee=0;ee<O.textures.length;ee++){let ue=gt.get(O.textures[ee]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+ee,ue.__webglTexture,Rt,Jt)}}else if(O!==null&&Rt!==0){let Jt=gt.get(O.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Jt.__webglTexture,Rt)}B=-1};function yu(O){let at=gt.get(O);return(at.__readFormat!==O.format||at.__readType!==O.type)&&(at.__readFormat=O.format,at.__readType=O.type,at.__formatReadable=nt.textureFormatReadable(O.format),at.__typeReadable=nt.textureTypeReadable(O.type)),at}this.readRenderTargetPixels=function(O,at,Rt,_t,bt,Zt,re,Jt=0){if(!(O&&O.isWebGLRenderTarget)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ee=gt.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&re!==void 0&&(ee=ee[re]),Array.isArray(ee)&&(ee=ee[0]),ee){let ue=H.getBoundFramebuffer(I.READ_FRAMEBUFFER);H.bindFramebuffer(I.READ_FRAMEBUFFER,ee);try{let xe=O.textures[Jt],Ne=xe.format,le=xe.type;O.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Jt);let Pe=yu(xe);if(Pe.__formatReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}at>=0&&at<=O.width-_t&&Rt>=0&&Rt<=O.height-bt&&I.readPixels(at,Rt,_t,bt,Yt.convert(Ne),Yt.convert(le),Zt)}finally{H.bindFramebuffer(I.READ_FRAMEBUFFER,ue)}}},this.readRenderTargetPixelsAsync=async function(O,at,Rt,_t,bt,Zt,re,Jt=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ee=gt.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&re!==void 0&&(ee=ee[re]),Array.isArray(ee)&&(ee=ee[0]),ee)if(at>=0&&at<=O.width-_t&&Rt>=0&&Rt<=O.height-bt){let ue=H.getBoundFramebuffer(I.READ_FRAMEBUFFER);H.bindFramebuffer(I.READ_FRAMEBUFFER,ee);let xe=O.textures[Jt],Ne=xe.format,le=xe.type;O.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Jt);let Pe=yu(xe);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let en=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,en),I.bufferData(I.PIXEL_PACK_BUFFER,Zt.byteLength,I.STREAM_READ),I.readPixels(at,Rt,_t,bt,Yt.convert(Ne),Yt.convert(le),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),H.bindFramebuffer(I.READ_FRAMEBUFFER,ue);let qe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Bf(I,qe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,en),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Zt),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(en),I.deleteSync(qe),Zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,at=null,Rt=0){let _t=Math.pow(2,-Rt),bt=Math.floor(O.image.width*_t),Zt=Math.floor(O.image.height*_t),re=at!==null?at.x:0,Jt=at!==null?at.y:0;At.setTexture2D(O,0),H.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,Rt,0,0,re,Jt,bt,Zt),H.unbindTexture()},this.copyTextureToTexture=function(O,at,Rt=null,_t=null,bt=0,Zt=0){let re,Jt,ee,ue,xe,Ne,le,Pe,en,qe=O.isCompressedTexture?O.mipmaps[Zt]:O.image;if(Rt!==null)re=Rt.max.x-Rt.min.x,Jt=Rt.max.y-Rt.min.y,ee=Rt.isBox3?Rt.max.z-Rt.min.z:1,ue=Rt.min.x,xe=Rt.min.y,Ne=Rt.isBox3?Rt.min.z:0;else{let Oe=Math.pow(2,-bt);re=Math.floor(O.width*Oe),Jt=Math.floor(O.height*Oe),O.isDataArrayTexture?ee=qe.depth:O.isData3DTexture?ee=Math.floor(qe.depth*Oe):ee=1,ue=0,xe=0,Ne=0}_t!==null?(le=_t.x,Pe=_t.y,en=_t.z):(le=0,Pe=0,en=0);let Xe=Yt.convert(at.format),bn=Yt.convert(at.type),oe;at.isData3DTexture?(At.setTexture3D(at,0),oe=I.TEXTURE_3D):at.isDataArrayTexture||at.isCompressedArrayTexture?(At.setTexture2DArray(at,0),oe=I.TEXTURE_2D_ARRAY):(At.setTexture2D(at,0),oe=I.TEXTURE_2D),H.activeTexture(I.TEXTURE0),H.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,at.flipY),H.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,at.premultiplyAlpha),H.pixelStorei(I.UNPACK_ALIGNMENT,at.unpackAlignment);let Ln=H.getParameter(I.UNPACK_ROW_LENGTH),He=H.getParameter(I.UNPACK_IMAGE_HEIGHT),Es=H.getParameter(I.UNPACK_SKIP_PIXELS),Sn=H.getParameter(I.UNPACK_SKIP_ROWS),Qo=H.getParameter(I.UNPACK_SKIP_IMAGES);H.pixelStorei(I.UNPACK_ROW_LENGTH,qe.width),H.pixelStorei(I.UNPACK_IMAGE_HEIGHT,qe.height),H.pixelStorei(I.UNPACK_SKIP_PIXELS,ue),H.pixelStorei(I.UNPACK_SKIP_ROWS,xe),H.pixelStorei(I.UNPACK_SKIP_IMAGES,Ne);let os=O.isDataArrayTexture||O.isData3DTexture,As=at.isDataArrayTexture||at.isData3DTexture;if(O.isDepthTexture){let Oe=gt.get(O),gn=gt.get(at),di=gt.get(Oe.__renderTarget),Ge=gt.get(gn.__renderTarget);H.bindFramebuffer(I.READ_FRAMEBUFFER,di.__webglFramebuffer),H.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let cn=0;cn<ee;cn++)os&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,gt.get(O).__webglTexture,bt,Ne+cn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,gt.get(at).__webglTexture,Zt,en+cn)),I.blitFramebuffer(ue,xe,ue+re,xe+Jt,le,Pe,le+re,Pe+Jt,I.DEPTH_BUFFER_BIT,I.NEAREST);H.bindFramebuffer(I.READ_FRAMEBUFFER,null),H.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(bt!==0||O.isRenderTargetTexture||gt.has(O)){let Oe=gt.get(O),gn=gt.get(at);H.bindFramebuffer(I.READ_FRAMEBUFFER,U),H.bindFramebuffer(I.DRAW_FRAMEBUFFER,k);for(let di=0;di<ee;di++)os?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Oe.__webglTexture,bt,Ne+di):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Oe.__webglTexture,bt),As?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,gn.__webglTexture,Zt,en+di):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,gn.__webglTexture,Zt),bt!==0?I.blitFramebuffer(ue,xe,ue+re,xe+Jt,le,Pe,le+re,Pe+Jt,I.COLOR_BUFFER_BIT,I.NEAREST):As?I.copyTexSubImage3D(oe,Zt,le,Pe,en+di,ue,xe,re,Jt):I.copyTexSubImage2D(oe,Zt,le,Pe,ue,xe,re,Jt);H.bindFramebuffer(I.READ_FRAMEBUFFER,null),H.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else As?O.isDataTexture||O.isData3DTexture?I.texSubImage3D(oe,Zt,le,Pe,en,re,Jt,ee,Xe,bn,qe.data):at.isCompressedArrayTexture?I.compressedTexSubImage3D(oe,Zt,le,Pe,en,qe.width,qe.height,ee,Xe,qe.data):I.texSubImage3D(oe,Zt,le,Pe,en,re,Jt,ee,Xe,bn,qe):O.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Zt,le,Pe,re,Jt,Xe,bn,qe.data):O.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Zt,le,Pe,qe.width,qe.height,Xe,qe.data):I.texSubImage2D(I.TEXTURE_2D,Zt,le,Pe,re,Jt,Xe,bn,qe);H.pixelStorei(I.UNPACK_ROW_LENGTH,Ln),H.pixelStorei(I.UNPACK_IMAGE_HEIGHT,He),H.pixelStorei(I.UNPACK_SKIP_PIXELS,Es),H.pixelStorei(I.UNPACK_SKIP_ROWS,Sn),H.pixelStorei(I.UNPACK_SKIP_IMAGES,Qo),Zt===0&&at.generateMipmaps===!0&&at.mipmapsAutoUpdate===!0&&I.generateMipmap(oe),H.unbindTexture()},this.initRenderTarget=function(O){gt.get(O).__webglFramebuffer===void 0&&At.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?At.setTextureCube(O,0):O.isData3DTexture?At.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?At.setTexture2DArray(O,0):At.setTexture2D(O,0),H.unbindTexture()},this.resetState=function(){V=0,A=0,F=null,H.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var qt=Math.PI*2,Bt=(n,t=0,e=1)=>n<t?t:n>e?e:n,xt=(n,t,e)=>n+(t-n)*e,Et=(n,t,e)=>(e=Bt((e-n)/(t-n)),e*e*(3-2*e)),ne=(n,t,e,i)=>xt(n,t,1-Math.exp(-e*i)),ri=n=>(n=(n+Math.PI)%qt,n<0&&(n+=qt),n-Math.PI),Re=(n,t,e,i)=>n+ri(t-n)*(1-Math.exp(-e*i)),pn=n=>()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Me=n=>n[Math.random()*n.length|0],et=(n=1,t)=>t===void 0?Math.random()*n:n+Math.random()*(t-n),oc=(n,t)=>{let e=Math.imul(n,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Ie=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r);return xt(xt(oc(e,i),oc(e+1,i),o),xt(oc(e,i+1),oc(e+1,i+1),o),a)*2-1},ac=(n,t,e=4)=>{let i=0,s=.5;for(let r=0;r<e;r++)i+=s*Ie(n,t),n=n*2.03+17.1,t=t*2.03+9.7,s*=.5;return i},$=(n=0,t=0,e=0)=>new lt(n,t,e),Ct=n=>new Le(n),Ir=(n,t=n)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,[e,e.getContext("2d",{willReadFrequently:!0})]},zn=class{constructor(t=120,e=12,i=0){this.k=t,this.d=e,this.x=i,this.v=0}step(t,e){let i=Math.max(1,Math.ceil(e/.012)),s=e/i;for(;i--;)this.v+=((t-this.x)*this.k-this.v*this.d)*s,this.x+=this.v*s;return this.x}};var Pd=new ni(new Uint8Array([255,255,255,255]),1,1);Pd.needsUpdate=!0;var he={uTime:{value:0},uWave:{value:new Ee(0,0,0,999)},uWaveN:{value:$(0,0,0)},uBub:{value:new Ee(0,0,0,0)},uBubN:{value:new Wt(1,0)},uSunD:{value:$(-.66,.62,-.36).normalize()},uMoonD:{value:$(.55,.7,-.42).normalize()},uSunC:{value:Ct(16777215)},uMoonC:{value:Ct(16777215)},uDayT:{value:Ct(16777215)},uDayB:{value:Ct(16777215)},uNigT:{value:Ct(16777215)},uNigB:{value:Ct(16777215)},uFogD:{value:Ct(16777215)},uFogN:{value:Ct(16777215)},uShad:{value:Pd},uBlob:{value:[0,1,2,3,4].map(()=>new Ee(0,0,1,0))},uFoot:{value:[0,1,2].map(()=>new Ee(999,999,1,0))},uAur:{value:1},uAurA:{value:Ct(2883488)},uAurB:{value:Ct(9067775)},uTrail:{value:null},uRoom:{value:0},uFire:{value:new Ee(0,0,0,0)},uSee:{value:new Ee(0,0,0,0)},uFogK:{value:new Wt(24,.0135)},uExpo:{value:1}},Xv=(n,t,e=1)=>(n.set(t),n.r*=e,n.g*=e,n.b*=e,n);[["uSunC",16768156,2.65],["uDayT",10473471,.78],["uDayB",10469242,.42],["uFogD",12904164,.92],["uMoonC",13163263,1.65],["uNigT",8823538,.8],["uNigB",6262744,.5],["uFogN",4879032,.74]].forEach(([n,t,e])=>Xv(he[n].value,t,e));var Rd=`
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
  if(uRoom>1.5){ /* a cave: green water light in summer, blue ice light in winter */
    vec3 f=uFire.xyz-gP; float d=length(f); vec3 c=mix(mix(vec3(.26,.36,.33),vec3(.66,.86,.70),u),mix(vec3(.24,.36,.66),vec3(.52,.76,1.10),u),n)*ao;
    c+=mix(vec3(1.35,1.30,.85),vec3(.55,.95,1.45),n)*uFire.w*max(dot(N,f/d)*.6+.4,0.)/(1.+d*d*.10); return alb*c; }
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
float snowOn(vec3 N, vec3 P, float n, float bias){ return uRoom>.5&&uRoom<1.5?0.:n*smoothstep(.22,.55,N.y+bias+(vn(P.xz*1.9+P.y)-.5)*.35); }
/* tree parts between the camera and the fox dissolve */
void seeThrough(vec3 P, vec2 fc){ float nd=distance(P,cameraPosition); if(uRoom<.5&&nd<2.6&&h21(floor(fc)+.5)>smoothstep(1.,2.6,nd)) discard; if(uSee.w<.01) return; vec3 a=uSee.xyz-cameraPosition; float L=length(a); a/=L; vec3 q=P-cameraPosition; float t=dot(q,a); if(t>L-.9) return; float r=length(q-a*t); if(h21(floor(fc))<smoothstep(1.,.55,r/(uSee.w*(.45+.55*t/L)))*.97||t<1.1) discard; }
float fb(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*vn(p); p=p*2.03+vec2(7.1,3.7); a*=.5; } return s; }
`,Cd=/precision highp float; precision highp int;\n/;function ke(n){let t=new _n({vertexShader:Rd.replace(Cd,"").replace(/void seeThrough.*\n/,"")+n.v,fragmentShader:Rd.replace(Cd,"")+n.f,uniforms:Object.assign({},he,n.u||{}),defines:n.d||{},side:n.side??Hn,transparent:!!n.blend,depthWrite:n.dw??!n.blend,blending:n.blend||Rn});return n.a2c&&(t.alphaToCoverage=!0),n.pre&&(t.premultipliedAlpha=!0),t}var Id=(n,t,e)=>{let i=he.uWave.value;return Math.hypot(n-i.x,t-i.y,e-i.z)<i.w?he.uWaveN.value.y:he.uWaveN.value.x};function oi(n,t,e){let i=he.uWave.value,s=he.uBub.value,r=Math.hypot(n-i.x,t-i.y,e-i.z)<i.w?he.uWaveN.value.y:he.uWaveN.value.x;return s.w>.01&&(r=xt(r,he.uBubN.value.x,1-Et(-.42,.12,Math.hypot(n-s.x,t-s.y,e-s.z)-s.w))),r}function Ld(n){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!1,antialias:!0,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!n});if(!e)return null;let i=new ic({canvas:t,context:e,antialias:!0});return i.outputColorSpace=Ki,i.toneMapping=ii,i}var Je=60,fe=-.25,Ho=0,Vo=-5,Fd=50,Ud=38,Xt={home:{x:0,z:0},den:{x:-9,z:-8},door:{x:-8.3,z:-4.3},sit:{x:4.6,z:-5.4,r:1.35},meadow:{x:2.5,z:4.5},lake:{x:17,z:-14,rx:10.2,rz:7.6},fall:{x:17,z:-23.2},hill:{x:-40,z:3},foot:{x:-13.5,z:3},oak:{x:14,z:12,r:1.7},beach:{x:39.5,z:15},peak:{x:-27,z:-33},bear:{x:-5,z:-27},grove:{x:40,z:-11},hare:{x:-8,z:18},nest:{x:-15.5,z:-4.5}},tu=(n,t,e,i)=>{let s=1e9;for(let r=0;r<e.length-1;r++){let[o,a,l=0]=e[r],[c,f,m=0]=e[r+1],h=c-o,v=f-a,u=Bt(((n-o)*h+(t-a)*v)/(h*h+v*v)),y=n-o-h*u,g=t-a-v*u,d=Math.sqrt(y*y+g*g)-(i?xt(l,m,u):0);d<s&&(s=d)}return s},qv=[[25.4,-11.5,2],[30.5,-8.5,1.7],[33,-2,1.7],[36.5,2.6,2],[46,3.4,3.4]],Wi=(n,t)=>{let e=Xt.lake,i=(n-e.x)/e.rx,s=(t-e.z)/e.rz,r=Math.atan2(s,i);return(Math.sqrt(i*i+s*s)-1-.07*Math.sin(r*3+1)-.04*Math.sin(r*5))*8.4},Pn=(n,t)=>43.5+1.6*Math.sin(t*.16)+Et(-6,-28,t)*22+Et(27,48,t)*16-n,In=(n,t)=>Math.min(Wi(n,t),tu(n,t,qv,1),Pn(n,t)),Yv=[[[.5,22],[1,10],[0,1.5],[3.4,-3.2],[8.2,-8]],[[0,1.5],[-5,-.6],[-8.2,-3.4]],[[0,1.5],[-7,3.2],[-14,5.6],[-22,10.6],[-33,11.6],[-40,7],[-41,0],[-40,-11],[-36,-20],[-33.5,-27],[-28,-32]],[[1,8],[7,11],[11.5,14.8],[19,16.4],[29,13.6],[38,14.5]],[[-5,-.6],[-13.5,-9],[-11,-19],[-6,-23.5]],[[37.6,-4.6],[40,-10]]],Vs=(n,t)=>{let e=99;for(let i of Yv)e=Math.min(e,tu(n,t,i));return e+Ie(n*.9,t*.9)*.26},Nd=(n,t,e)=>{let i=Math.max(e-Math.abs(n-t),0)/e;return Math.max(n,t)+i*i*e*.25},Dd=(n,t,e,i,s,r,o)=>{let a=(n-e)/s,l=(t-i)/r,c=Math.sqrt(a*a+l*l);return c<1?o*Et(1,0,c):0};function Gv(n,t){let e=In(n,t),i=8.6*Et(-14,-39,n)*Et(19,8,Math.abs(t-3)),s=8.6*Et(12,3,tu(n,t,[[-42,0],[-40,-11],[-35,-22]])),r=ac(n*.11+5,t*.11+2,3)*.95+Ie(n*.8,t*.8)*.035,o=Et(0,6,Math.min(Math.hypot(n+0,(t-1)*1.1)-6,Math.hypot(n+9,t+4)-2,Math.abs(t-3)+(n<-8&&n>-38?0:20)-3.5));r*=xt(.25,1,o),r+=Nd(Nd(i,s,3),Dd(n,t,Xt.peak.x,Xt.peak.z,25,25,15),3),r+=6.4*Et(-22.4,-24.3,t)*Et(17,10,Math.abs(n-17));for(let[c,f]of[[-31,.6],[-24,5.2],[-19.5,1.2]]){let m=n-c;m>-3&&m<.3&&(r+=.62*Et(-3,-.2,m)*Et(1.9,1.2,Math.abs(t-f)))}r+=Dd(n,t,Xt.den.x,Xt.den.z,6,5.2,2.9);let a=Math.hypot((n-Ho)/Fd,(t-Vo)/Ud);r+=Et(1.02,1.4,a)*3.2*Et(30,24,n),r=r*Et(0,5,e)-.42*Et(1.3,-.5,e);let l=Pn(n,t)<0?2.6:Wi(n,t)<0?1.6:1.15;return r-l*Et(-.2,-4,e)}var Ei=241,ai=Je*2/(Ei-1),Bo=new Float32Array(Ei*Ei);for(let n=0;n<Ei;n++)for(let t=0;t<Ei;t++)Bo[t+Ei*n]=Gv(t*ai-Je,n*ai-Je);var Wo=[],li=(n,t)=>{if(n<100)return null;for(let e of Wo)if(Math.abs(n-e.x)<20&&Math.abs(t-e.z)<20)return e;return null},kt=(n,t)=>{if(n>100){let c=li(n,t);return c&&c.h?c.h(n,t):0}let e=Bt((n+Je)/ai,0,Ei-1.001),i=Bt((t+Je)/ai,0,Ei-1.001),s=e|0,r=i|0,o=e-s,a=i-r,l=s+Ei*r;return(Bo[l]*(1-o)+Bo[l+1]*o)*(1-a)+(Bo[l+Ei]*(1-o)+Bo[l+Ei+1]*o)*a},nn=(n,t)=>n>100?0:Math.max(0,fe-kt(n,t)),Qh=new Map,Zv=(n,t)=>(Math.floor(n/5)+500)*1e3+Math.floor(t/5)+500,Jv=[];function Jn(n,t,e,i={}){let s={x:n,z:t,r:e,...i};Jv.push(s);for(let r=Math.floor((n-e-1.2)/5);r<=Math.floor((n+e+1.2)/5);r++)for(let o=Math.floor((t-e-1.2)/5);o<=Math.floor((t+e+1.2)/5);o++){let a=(r+500)*1e3+o+500;(Qh.get(a)||Qh.set(a,[]).get(a)).push(s)}return s}var $v=[],_s=(n,t)=>Qh.get(Zv(n,t))||$v,eu=(n,t,e=.5)=>{for(let i of _s(n,t))if(Math.hypot(n-i.x,t-i.z)<i.r+e)return!1;return!0},Ai=(n,t)=>Math.hypot((n-Ho)/Fd,(t-Vo)/Ud);function Kv(n=256){let t=new Uint8Array(n*n*4),e=pn(3),i=[4,8,16,32,64,128].map(o=>{let a=new Float32Array(o*o*4);for(let l=0;l<a.length;l++)a[l]=e();return[o,a]}),s=([o,a],l,c,f)=>{l*=o,c*=o;let m=Math.floor(l),h=Math.floor(c),v=l-m,u=c-h;v=v*v*(3-2*v),u=u*u*(3-2*u);let y=(g,d)=>a[(g%o+o*(d%o))*4+f];return xt(xt(y(m,h),y(m+1,h),v),xt(y(m,h+1),y(m+1,h+1),v),u)};for(let o=0;o<n;o++)for(let a=0;a<n;a++){let l=a/n,c=o/n,f=(a+n*o)*4;t[f]=255*Bt((s(i[0],l,c,0)*.5+s(i[1],l,c,0)*.27+s(i[2],l,c,0)*.15+s(i[3],l,c,0)*.08)*1.5-.25),t[f+1]=255*Bt((s(i[2],l,c,1)*.5+s(i[3],l,c,1)*.3+s(i[4],l,c,1)*.2)*1.5-.25),t[f+2]=255*Bt((s(i[1],l,c,2)*.5+s(i[2],l,c,2)*.3+s(i[3],l,c,2)*.2)*1.5-.25),t[f+3]=255*s(i[5],l,c,3)}let r=new ni(t,n,n);return r.wrapS=r.wrapT=yi,r.minFilter=Vn,r.magFilter=$e,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}var an={value:null};function jv(){let[e,i]=Ir(1024),s=pn(11),r=(m,h,v,u,y,g,d)=>{i.save(),i.translate(m,h),i.rotate(v);let M=i.createLinearGradient(0,0,u,0),b=_=>`rgb(${_},${_},${_})`;M.addColorStop(0,b(g*.72)),M.addColorStop(1,b(Math.min(255,g*1.08))),i.fillStyle=M,i.beginPath(),i.moveTo(0,0),d?(i.bezierCurveTo(u*.12,-y*1.1,u*.55,-y*.95,u,0),i.bezierCurveTo(u*.55,y*.95,u*.12,y*1.1,0,0)):(i.bezierCurveTo(u*.2,-y*1.25,u*.85,-y*1.1,u,0),i.bezierCurveTo(u*.85,y*1.1,u*.2,y*1.25,0,0)),i.fill(),i.strokeStyle="rgba(255,255,255,.28)",i.lineWidth=u*.035,i.beginPath(),i.moveTo(u*.05,0),i.lineTo(u*.9,0),i.stroke(),i.restore()},o=(m,h,v)=>{i.save(),i.beginPath(),i.rect(m*512+3,h*512+3,506,506),i.clip(),i.translate(m*512+512/2,h*512+512/2),v(),i.restore()},a=m=>()=>{let h=[];for(let v=0;v<74;v++){let u=s()*qt,y=Math.sqrt(s())*512*.37;h.push([Math.cos(u)*y,Math.sin(u)*y,u+(s()-.5)*1.8,y])}h.sort((v,u)=>u[3]-v[3]),h.forEach(([v,u,y,g],d)=>r(v,u,y,512*(m?.125:.14)*(.8+s()*.5),512*(m?.048:.055),xt(135,238,d/74)*(.9+s()*.15),m))};o(0,0,a(0)),o(1,0,a(1)),o(0,1,()=>{let m=(h,v,u,y,g)=>{i.strokeStyle="rgb(96,84,70)",i.lineWidth=4,i.beginPath(),i.moveTo(h,v),i.lineTo(h+Math.cos(u)*y,v+Math.sin(u)*y),i.stroke();for(let d=0;d<g;d++){let M=d/g,b=h+Math.cos(u)*y*M,_=v+Math.sin(u)*y*M;for(let T of[1,-1]){let S=u+T*(.75-.25*M)+(s()-.5)*.3,p=512*.062*(1-.4*M),x=120+125*s()*(.55+.45*M);i.strokeStyle=`rgb(${x},${x},${x})`,i.lineWidth=4.2,i.lineCap="round",i.beginPath(),i.moveTo(b,_),i.lineTo(b+Math.cos(S)*p,_+Math.sin(S)*p),i.stroke()}}};for(let h=0;h<9;h++){let v=h/9,u=-512*.46+v*512*.8;for(let y of[1,-1])m(u,0,y*(.95-.3*v),512*.4*(1-v*.72),15)}m(-512*.47,0,0,512*.92,34)}),o(1,1,()=>{for(let m=0;m<22;m++){let h=m/22,v=512*.46-h*512*.9,u=512*.4*Math.sin(Math.PI*Math.min(1,.22+h*.8));for(let y of[1,-1])r(0,v,y>0?-.35-h*.5:Math.PI+.35+h*.5,u,512*.03,150+85*h,1)}i.strokeStyle="rgb(170,170,140)",i.lineWidth=5,i.beginPath(),i.moveTo(0,512*.48),i.lineTo(0,-512*.42),i.stroke()});let l=i.getImageData(0,0,1024,1024).data,c=new Uint8Array(1024*1024*4);for(let m=0;m<c.length;m+=4){let h=l[m+3];c[m]=c[m+1]=c[m+2]=h>40?l[m]:170,c[m+3]=h}let f=new ni(c,1024,1024);return f.minFilter=Vn,f.magFilter=$e,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0,f}var Ws=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.a=[],this.i=[]}v(t,e,i,s,r){return this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.c.push(i.r,i.g,i.b),this.u.push(s[0],s[1]),this.a.push(...r),this.p.length/3-1}geo(t,e,i,s,r){let o=this.p.length/3,a=t.attributes.position,l=t.attributes.normal,c=t.attributes.uv,f=new ve().getNormalMatrix(e),m=$(),h=$();for(let v=0;v<a.count;v++){m.fromBufferAttribute(a,v),h.fromBufferAttribute(l,v);let u=r?r(m,h,i):i;m.applyMatrix4(e),h.applyMatrix3(f).normalize(),this.v(m,h,u,c?[c.getX(v),c.getY(v)]:[0,0],s)}if(t.index)for(let v of t.index.array)this.i.push(v+o);else for(let v=0;v<a.count;v++)this.i.push(v+o)}build(){let t=new Fe,e=(i,s)=>new vn(new Float32Array(i),s);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("color",e(this.c,3)),t.setAttribute("uv",e(this.u,2)),t.setAttribute("aux",e(this.a,4)),t.setIndex(this.i),t.computeBoundingSphere(),t}},ci=(n,t,e,i=1,s=i,r=i,o=0,a=0,l=0)=>new be().compose($(n,t,e),new on().setFromEuler(new kn(a,o,l)),$(i,s,r)),zd=`
attribute vec3 color; attribute vec4 aux; varying vec3 vC,vN,vP; varying vec2 vU; varying vec4 vA;
void main(){ vC=color; vU=uv; vA=aux; mat4 M=modelMatrix;
  #ifdef USE_INSTANCING
  M=M*instanceMatrix;
  #endif
  vec3 q=position;
  #ifdef SEASON
  float se=timeAt(M[3].xyz+vec3(0.,.3,0.)).x; q*=smoothstep(.12,.88,SEASON>.5?se:1.-se);
  #endif
  vN=normalize(mat3(M)*normal); vec4 w=M*vec4(q,1.); w.x+=sin(uTime*1.3+w.z)*aux.z; vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,Qv=`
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
  c+=vC*vA.y*(1.-sn)*mix(mix(.35,1.,t.x),.6,min(uRoom,1.))*(1.25+.25*sin(uTime*1.6+vP.x*3.))*(1.+uPulse*2.);
  vec3 V=normalize(cameraPosition-vP); c+=pow(1.-max(dot(N,V),0.),3.)*mix(uSunC*.10*sh.x,uMoonC*.22,t.x)*a*2.*max(0.,1.-uRoom);
  c+=rimGlow(t)*.55;
  gl_FragColor=fin(fogged(c,vP,t.x,1.));
}`,Be=(n={})=>ke({v:zd,f:Qv,d:n.season===void 0?{}:{SEASON:n.season.toFixed(1)},side:n.two?Ke:Hn,u:{uNo:an,uPulse:{value:0}}}),Xn=(n={})=>ke({v:zd,d:n.season===void 0?{}:{SEASON:n.season.toFixed(1)},blend:n.solid?void 0:Rn,dw:!!n.solid,u:{uNo:an,uPulse:{value:0}},f:`uniform sampler2D uNo; uniform float uPulse; varying vec3 vC,vN,vP; varying vec2 vU; varying vec4 vA;
void main(){ vec3 N=normalize(vN), V=normalize(cameraPosition-vP), R=reflect(-V,N); vec4 t=timeAt(vP); float f=pow(1.-max(dot(N,V),0.),2.), n=texture(uNo,vP.xy*.4+vP.z*.3).g; vec2 sh=shadAt(vP);
  vec3 c=vC*(.34+.5*n)*(.55+.45*N.y)*mix(1.,.62+.5*sh.y,t.x)+vec3(.55,.8,1.)*f*.75; c+=vec3(.75,.9,1.)*smoothstep(.55,.95,R.y+n*.25)*.38; c+=vC*(vA.y+uPulse)*(.8+.2*sin(uTime*2.+vP.x*4.)); c+=step(.985,h21(floor(vP.xy*26.+vP.z*9.)))*(.5+.5*sin(uTime*3.+vP.x*30.))*.8; c+=rimGlow(t)*.4;
  gl_FragColor=vec4(fin(fogged(c,vP,t.x,1.)).rgb,mix(.62,.95,f)*vA.w); }`}),ty=`
attribute vec3 color; attribute vec4 aux; varying vec3 vC,vN,vP; varying vec2 vU; varying vec4 vT; varying vec3 vO;
void main(){
  vec4 w=modelMatrix*vec4(position,1.); float s=aux.x; vT=timeAt(w.xyz); s*=1.-.6*vT.x;
  w.x+=(sin(uTime*1.1+aux.y+w.y*.5)+.5*sin(uTime*2.7+aux.y*3.))*s; w.y+=sin(uTime*1.7+aux.y*2.)*s*.5; w.z+=cos(uTime*.9+aux.y*1.7)*s*.7;
  vP=w.xyz; vN=normalize(normal); vC=color; vU=uv; vO=vec3(aux.w,aux.z,h11(aux.y*7.3)); gl_Position=projectionMatrix*viewMatrix*w; }`,ey=`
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
}`,ny=`
uniform sampler2D uNo,uGT; varying vec3 vP,vN;
void main(){
  vec2 gu=vP.xz/${(Je*2).toFixed(1)}+.5; vec3 a=texture(uGT,gu).rgb; vec4 n1=texture(uNo,vP.xz*.21), n2=texture(uNo,vP.xz*.83);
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
}`,nu="varying vec3 vP,vN; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",Od=`
vec3 shove(vec3 r,float k){ vec3 o=vec3(0.); for(int i=0;i<3;i++){ vec2 d=r.xz-uFoot[i].xy; float l=length(d), q=smoothstep(uFoot[i].z,uFoot[i].z*.25,l); o.xz+=d/max(l,.05)*q*.42*k; o.y-=q*.55*k; } return o; }
float gust(vec2 p){ return sin(p.x*.55+uTime*1.25)*.5+sin(p.y*.8-uTime*.95+p.x*.3)*.35+sin((p.x+p.y)*2.1+uTime*2.9)*.15; }`,iy=`
attribute vec4 aI; attribute vec3 aR; attribute vec3 aC; varying vec3 vC,vP; varying float vH; varying vec4 vT; varying vec2 vS; varying float vB;
${Od}
void main(){
  float a=aI.w, h=aR.x, y=position.y; vec2 f=vec2(cos(a),sin(a)), sd=vec2(-f.y,f.x);
  vec3 root=aI.xyz; vT=timeAt(root); float n=vT.x; h*=mix(1.,step(.86,fract(a*7.7))*.8,smoothstep(.1,.9,n))*smoothstep(27.,19.,distance(root,cameraPosition))*smoothstep(1.4,3.4,distance(root,cameraPosition)); float g=(gust(root.xz)*.16+.05)*(1.-.6*n);
  vec3 b=vec3(f.x,0.,f.y)*position.z*h*.9; b.xz+=f*aR.y*y*y*h; b.xz+=vec2(1.,.45)*g*y*y*h*1.8;
  b.y=y*h*(1.-.18*y*abs(aR.y)); b.xz+=sd*position.x*aR.z*step(.01,h);
  b+=shove(root,1.)*y*h*1.35; b.y=max(b.y,.02*step(.01,h));
  vec3 w=root+b; vP=w; vH=y; vC=mix(aC,vec3(.62,.72,.86),n); vS=shadAt(root+vec3(0.,.2,0.)); vB=blobs(root); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,sy=`
varying vec3 vC,vP; varying float vH; varying vec4 vT; varying vec2 vS; varying float vB;
void main(){
  vec3 V=normalize(cameraPosition-vP); vec3 al=vC*mix(.55,1.55,vH)+vec3(.07,.08,0.)*vH*vH*(1.-vT.x);
  vec3 c=lit(al,normalize(vec3(0.,1.,.15)),vT.x,vS,mix(.6,1.1,vH),.2);
  c+=(1.-vT.x)*al*vec3(1.35,1.2,.25)*vH*vH*vS.x*(.16+.9*pow(max(dot(-V,uSunD),0.),2.));
  c*=mix(vB,1.,vH*.35); c+=rimGlow(vT)*(.35+vH*1.1);
  gl_FragColor=fin(fogged(c,vP,vT.x,1.));
}`,ry=`
attribute vec4 aI; attribute vec4 aR; attribute vec3 aC; attribute vec4 aP; varying vec3 vC,vP; varying vec4 vT; varying float vG,vY; varying vec2 vS;
${Od}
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
  vP=root+p; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,oy=`
varying vec3 vC,vP; varying vec4 vT; varying float vG,vY; varying vec2 vS;
void main(){ vec3 c=lit(vC,normalize(vec3(0.,1.,.35)),vT.x,vS,1.,.35)+vC*(1.-vT.x)*.22*vS.x; c+=vC*vG*.95+rimGlow(vT)*.6; gl_FragColor=fin(fogged(c,vP,vT.x,1.)); }`,ay=`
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
}`,ly="varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=p.xyww; }",cy=`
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
  vec3 ic=mix(vec3(.12,.34,.62),vec3(.34,.62,.90),.25+.6*fz-.25*(1.-vE)); ic+=cr*vec3(.40,.52,.62); float tr=texture(uTrail,p/120.+.5).r; ic=mix(ic,vec3(.80,.92,1.05),tr*.75); ic=mix(ic,SNOW*.92,ds*.8*(1.-tr*.7));
  float mg=max(dot(R,normalize(vec3(.34,.42,-.84))),0.);
  vec3 k=ic*(.40+.62*sh.y)*vec3(.80,.90,1.08); vec3 rf=mix(vec3(.16,.36,.60),vec3(.05,.12,.36),smoothstep(0.,.6,R.y))+uAurA*uAur*(.10+.55*texture(uNo,vec2(p.x*.05+R.x*.3,uTime*.01)).r)*smoothstep(.1,.5,R.y); k=mix(k,rf,fr*(1.-ds*.8)); k+=vec3(1.,1.05,1.2)*(pow(mg,260.)*.9+pow(mg,30.)*.10)*(1.-ds*.7); k=mix(k,lit(SNOW*(.88+.14*fz),normalize(vec3(a1-.5,1.6,a2-.5)),1.,sh,.95,.1),smoothstep(.70,.93,vE+(fz-.5)*.22)); k*=mix(1.,blobs(vP),.7);
  k+=step(.985,h21(floor(p*15.)))*pow(.5+.5*sin(uTime*2.+p.x*40.),3.)*vec3(.5,.7,1.)*.7; c=mix(c,k,I); c+=vec3(.7,.9,1.1)*smoothstep(.5,.0,abs(I-.5))*step(.01,I)*.25; }
  c+=rimGlow(t)*.8;
  gl_FragColor=fin(fogged(c,vP,t.x,.8));
}`;function hy(n){let e=new xn(2048,2048,{format:Er,depthBuffer:!1,minFilter:$e,magFilter:$e}),i=40,s=new Float32Array(i*4),r=new Float32Array(i*4),o=new Si;o.setAttribute("position",new ae([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),o.setIndex([0,1,2,0,2,3]);let a=[s,r].map((M,b)=>{let _=new Bn(M,4);return _.setUsage(Ar),o.setAttribute("i"+"AB"[b],_),_}),l=new _n({side:Ke,depthTest:!1,depthWrite:!1,transparent:!0,blending:wr,blendEquation:dl,blendSrc:Os,blendDst:Os,vertexShader:`attribute vec4 iA,iB; varying vec2 u; varying vec2 k; void main(){ u=position.xy; k=vec2(iB.x,iA.w); vec2 q=position.xy*vec2(iA.z,iA.z*iB.z); float c=cos(iB.y),s=sin(iB.y); q=vec2(q.x*c+q.y*s,-q.x*s+q.y*c); gl_Position=vec4((iA.xy+q)/${Je}.,0.,1.); }`,fragmentShader:`varying vec2 u; varying vec2 k; float e(vec2 p,vec2 c,vec2 r){ return smoothstep(1.15,.7,length((p-c)/r)); }
      void main(){ float v; if(k.x<.5) v=smoothstep(1.,.45,length(u)); else if(k.x<1.5){ v=e(u,vec2(0.,-.25),vec2(.5,.42)); for(int i=0;i<3;i++){ float f=float(i)-1.; v=max(v,e(u,vec2(f*.42,.42-abs(f)*.14),vec2(.2,.26))); } }
        else if(k.x<2.5){ v=max(e(u,vec2(0.,-.12),vec2(.2,.34)),e(u,vec2(0.,.42),vec2(.27,.22))); v=max(v,max(e(u,vec2(.22,.72),vec2(.10,.17)),e(u,vec2(-.22,.72),vec2(.10,.17)))); vec2 p=vec2(abs(u.x),u.y+.02); float r=length(p), an=atan(p.y,p.x); v=max(v,smoothstep(.72,.62,r)*smoothstep(-.35,-.2,an)*smoothstep(.75,.6,an)*.9); vec2 h=vec2(abs(u.x),u.y+.36); an=atan(h.y,h.x); v=max(v,smoothstep(.58,.48,length(h))*smoothstep(-1.45,-1.3,an)*smoothstep(-.5,-.7,an)*.9); }
        else v=smoothstep(1.,.3,abs(u.x))*smoothstep(1.,.94,abs(u.y)); gl_FragColor=vec4(v*k.y,0.,0.,1.); }`}),c=new ie(o,l),f=new Fi,m=new vs,h=[];c.frustumCulled=!1,f.add(c);let v=new _n({side:Ke,depthTest:!1,transparent:!0,uniforms:{f:{value:1}},vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform float f; void main(){ gl_FragColor=vec4(0.,0.,0.,f); }"}),u=new ie(new yn(2,2),v),y=new Fi;u.frustumCulled=!1,y.add(u);let g=M=>{let b=n.autoClear;n.autoClear=!1,n.setRenderTarget(e),n.render(M,m),n.setRenderTarget(null),n.autoClear=b};v.uniforms.f.value=1,g(y),he.uTrail.value=e.texture;let d=0;return{stamp(M,b,_,T=1,S=0,p=0,x=1){M<100&&h.push([M,b,_,T,S,p,x])},line(M,b,_,T,S,p=1){let x=Math.hypot(_-M,T-b);x>.01&&x<3&&h.push([(M+_)/2,(b+T)/2,S,p,3,Math.atan2(_-M,T-b),(x/2+S*.3)/S])},clear(){h.length=0,d=1},fade(M){d=Math.max(d,M)},flush(){if(d&&(v.uniforms.f.value=d,d=0,g(y)),!h.length)return;let M=Math.min(i,h.length);h.splice(0,M).forEach((b,_)=>{s.set([b[0],b[1],b[2],b[3]],_*4),r.set([b[4],b[5],b[6],0],_*4)}),o.instanceCount=M,a.forEach(b=>b.needsUpdate=!0),g(f)}}}function kd(n,t,e){let i=new ze;i.matrixAutoUpdate=!1,n.add(i),an.value=Kv();let s=pn(77),r={R:s},o={value:jv()},a=(q,Y,I={})=>{let rt=new ie(q,Y);return I.position&&(rt.position.copy(I.position),I={...I},delete I.position),Object.assign(rt,I),rt.matrixAutoUpdate=!!I.move,rt.updateMatrix(),i.add(rt),rt};r.trail=hy(t);let l=512,c=new Uint8Array(l*l*4),f=new Float32Array(l*l),m=Ct(6265388),h=Ct(4161326),v=Ct(9286970),u=Ct(11111e3),y=Ct(14205068),g=Ct(4876836),d=Ct(5982762),M=Ct(0),b=q=>255*Math.sqrt(Math.sqrt(Bt(q))*Math.pow(Bt(q),.41)),_=[[Xt.sit,1.35],[Xt.den,2.2],[Xt.door,1.6],[Xt.oak,2.2],[Xt.nest,1.5],[Xt.bear,2.6]];for(let q=0;q<l;q++)for(let Y=0;Y<l;Y++){let I=(Y+.5)/l*2*Je-Je,rt=(q+.5)/l*2*Je-Je,ct=ac(I*.16,rt*.16,3),nt=Ie(I*.7+9,rt*.7)*.5,H=In(I,rt),ft=kt(I,rt),gt=Pn(I,rt);M.copy(m).lerp(h,Et(-.25,.35,ct)).lerp(v,Et(.05,.5,nt+ct*.4)*.65);let At=Et(.95,.35,Vs(I,rt)),D=Math.max(Et(1.1,.3,H),Et(7.2,5.4,gt+nt*2)),C=Et(.92,1.06,Ai(I,rt)+ct*.08);M.lerp(g,C*.7).lerp(d,C*Et(-.1,.4,nt)*.55);for(let[Ut,Ot]of _)Math.abs(I-Ut.x)+Math.abs(rt-Ut.z)<Ot*3&&M.lerp(d,Et(Ot*1.4,Ot*.5,Math.hypot(I-Ut.x,rt-Ut.z)+nt)*.6);M.lerp(u,At*.8).lerp(y,D);let Z=(Y+l*q)*4;c[Z]=b(M.r),c[Z+1]=b(M.g),c[Z+2]=b(M.b),c[Z+3]=255;let vt=Math.hypot(kt(I+.5,rt)-kt(I-.5,rt),kt(I,rt+.5)-kt(I,rt-.5)),yt=(1-At)*(1-D)*(1-C*.5)*Et(-.85,-.2,ct+.3)*Et(.95,.6,vt)*Et(13,9,ft)*Et(.2,.8,H);for(let[Ut,Ot]of _)yt*=Et(Ot*.7,Ot*1.15,Math.hypot(I-Ut.x,rt-Ut.z));f[Y+l*q]=yt}let T=new ni(c,l,l);T.colorSpace=Nn,T.minFilter=Vn,T.magFilter=$e,T.generateMipmaps=!0,T.anisotropy=4,T.needsUpdate=!0,r.groundPix={TD:c,TN:l};let S=(q,Y)=>Bt(Math.floor((q+Je)/(2*Je)*l),0,l-1)+l*Bt(Math.floor((Y+Je)/(2*Je)*l),0,l-1),p=(q,Y)=>{let I=S(q,Y)*4,rt=ct=>{let nt=c[I+ct]/255;return nt*nt*(.86+.14*nt)};return Ct(0).setRGB(rt(0),rt(1),rt(2),Ki)};r.dens=(q,Y)=>f[S(q,Y)];{let q=ke({v:nu,f:ny,u:{uNo:an,uGT:{value:T}}}),Y=30,I=(rt,ct)=>$(kt(rt-ai,ct)-kt(rt+ai,ct),2*ai,kt(rt,ct-ai)-kt(rt,ct+ai)).normalize();for(let rt=0;rt<240;rt+=Y)for(let ct=0;ct<240;ct+=Y){let nt=[],H=[],ft=[];for(let At=0;At<=Y;At++)for(let D=0;D<=Y;D++){let C=(ct+D)*ai-Je,Z=(rt+At)*ai-Je;nt.push(C,kt(C,Z),Z);let vt=I(C,Z);if(H.push(vt.x,vt.y,vt.z),D<Y&&At<Y){let yt=D+At*(Y+1);ft.push(yt,yt+Y+1,yt+1,yt+1,yt+Y+1,yt+Y+2)}}let gt=new Fe;gt.setAttribute("position",new ae(nt,3)),gt.setAttribute("normal",new ae(H,3)),gt.setIndex(ft),gt.computeBoundingSphere(),a(gt,q)}}let x=17,E=(q,Y)=>Math.floor((q+100)/x)+","+Math.floor((Y+100)/x),w={},R={},P=(q,Y)=>w[E(q,Y)]||=new Ws,L=(q,Y)=>R[E(q,Y)]||=new Ws,U=P(0,0),k=(q,Y,I,rt,ct=9,nt=1)=>{let H=q.length,ft=U.p.length/3,gt=0;for(let At=0;At<H;At++){let D=(q[At+1]||q[At]).clone().sub(q[At-1]||q[At]).normalize(),C=$(1,0,0).addScaledVector(D,-D.x).normalize(),Z=D.clone().cross(C);At&&(gt+=q[At].distanceTo(q[At-1]));for(let vt=0;vt<=ct;vt++){let yt=vt/ct*qt,Ut=C.clone().multiplyScalar(Math.cos(yt)).addScaledVector(Z,Math.sin(yt)),Ot=typeof Y=="function"?Y(At/(H-1),yt):xt(Y,Y*.25,At/(H-1));U.v(q[At].clone().addScaledVector(Ut,Ot),Ut,I,[vt/ct*nt,gt],[rt,0,0,xt(.62,1,Et(0,.8,gt))])}}for(let At=0;At<H-1;At++)for(let D=0;D<ct;D++){let C=ft+At*(ct+1)+D,Z=C+ct+1;U.i.push(C,C+1,Z,Z,C+1,Z+1)}},V=(q,Y,I,rt,ct,nt,H,ft,gt,At,D,C,Z=0)=>{let vt=gt%2*.5,yt=(gt>>1)*.5,Ut=q.p.length/3;for(let Ot=0;Ot<4;Ot++){let Tt=Ot===1||Ot===2?1:-1,It=Ot>1?1:-1;q.p.push(Y.x+I.x*Tt*ct+rt.x*It*nt,Y.y+I.y*Tt*ct+rt.y*It*nt,Y.z+I.z*Tt*ct+rt.z*It*nt),q.n.push(H.x,H.y,H.z),q.c.push(ft.r,ft.g,ft.b),q.u.push(vt+.006+(Tt*.5+.5)*.488,yt+.006+(.5-It*.5)*.488),q.a.push(D,At,Z,C)}q.i.push(Ut,Ut+1,Ut+2,Ut,Ut+2,Ut+3)},A=$(0,1,0),F=(q,Y,I,rt,ct,nt,H=.05,ft=1)=>{let gt=L(q.x,q.z);for(let At=0;At<I;At++){let D=$(s()*2-1,s()*2-1,s()*2-1).normalize();D.y=D.y*.9+.1;let C=Math.pow(s(),.45),Z=q.clone().add($(D.x*Y*C,D.y*Y*.78*C,D.z*Y*C)),vt=$(s()-.5,s()*.5-.25,s()-.5).normalize(),yt=A.clone().cross(vt).normalize().applyAxisAngle(vt,s()*qt),Ut=vt.clone().cross(yt),Ot=rt.clone().multiplyScalar(.78+s()*.42).lerp(Ct(11980602),s()*.16),Tt=nt*(.75+s()*.5);V(gt,Z,yt,Ut,Tt,Tt,D,Ot,ct,Z.x+Z.z+Z.y,H,Bt(.42+.62*C*(.62+.38*D.y)),ft)}},B=(q,Y,I)=>{U=P(q,Y);let rt=kt(q,Y)-.15,ct=(s()-.5)*.9,nt=(s()-.5)*.7,H=gt=>$(q+ct*gt*gt+Math.sin(gt*5+q)*.08,rt+I*gt,Y+nt*gt*gt),ft=.13+I*.012;k([0,.05,.15,.35,.6,.85,1].map(H),gt=>ft*(1.35-gt*1.15)*(gt<.02?1.35:1),Ct(15789282),1,8);for(let gt=0;gt<10;gt++){let At=.36+.62*gt/10,D=gt*2.4+q,C=xt(1.5,.5,Et(.3,1,At))*I/8.5,Z=H(At).add($(Math.cos(D)*C*.8,.2,Math.sin(D)*C*.8));gt<8&&k([H(At-.05),H(At-.02).lerp(Z,.5),Z],.045,Ct(12169892),1,4),F(Z,C,17,Ct(8369198),1,.66,.07)}Jn(q,Y,.28,{tree:1})},j=(q,Y,I)=>{U=P(q,Y);let rt=kt(q,Y)-.1,ct=Ct(s()<.5?3107381:3963448),nt=L(q,Y);k([$(q,rt,Y),$(q,rt+I*.5,Y),$(q,rt+I,Y)],.1+I*.017,Ct(8018498),2,6);let H=Math.round(I*1.75);for(let ft=0;ft<H;ft++){let gt=ft/H,At=xt(I*.27,.25,Math.pow(gt,.85)),D=rt+.55+gt*(I-.6),C=Math.round(xt(8,5,gt));for(let Z=0;Z<C;Z++){let vt=Z/C*qt+ft*1.3+s()*.3,yt=-.34-.16*(1-gt)+s()*.1,Ut=$(Math.cos(vt)*Math.cos(yt),Math.sin(yt),Math.sin(vt)*Math.cos(yt)),Ot=$(-Math.sin(vt),0,Math.cos(vt)),Tt=At*(.85+s()*.3),It=$(q,D,Y).addScaledVector(Ut,Tt*.5);V(nt,It,Ut,Ot,Tt*.55,Tt*.42+.16,$(Math.cos(vt),.75,Math.sin(vt)).normalize(),ct.clone().multiplyScalar(.75+s()*.4),2,q+D+Z,.025,xt(.5,1,.4+.6*gt),0)}}Jn(q,Y,.34,{tree:1})},st=(q,Y,I,rt=6265396,ct=0)=>{let nt=kt(q,Y);for(let H=0;H<4;H++){let ft=H*1.7+q;F($(q+Math.cos(ft)*I*.5,nt+I*(.42+.22*(H%2)),Y+Math.sin(ft)*I*.4),I*.62,15,Ct(rt),ct,.42*I,.03,3)}},ot=(q,Y,I)=>{let rt=kt(q,Y),ct=L(q,Y),nt=7;for(let H=0;H<nt;H++){let ft=H/nt*qt+s(),gt=$(Math.cos(ft)*.75,.66,Math.sin(ft)*.75).normalize(),At=$(-Math.sin(ft),0,Math.cos(ft));V(ct,$(q,rt,Y).addScaledVector(gt,I*.5),At,gt,I*.3,I*.55,$(gt.x*.4,1,gt.z*.4).normalize(),Ct(7319098).multiplyScalar(.8+s()*.4),3,q+H,.025,.85,2)}},Pt=q=>{let Y=q.attributes.position,I=q.attributes.normal,rt={};for(let ct=0;ct<Y.count;ct++){let nt=Y.getX(ct).toFixed(3)+Y.getY(ct).toFixed(3)+Y.getZ(ct).toFixed(3);(rt[nt]||=[]).push(ct)}for(let ct in rt){let nt=$(),H=$();rt[ct].forEach(ft=>nt.add(H.fromBufferAttribute(I,ft))),nt.normalize(),rt[ct].forEach(ft=>I.setXYZ(ft,nt.x,nt.y,nt.z))}return q},tt=(q,Y,I=3)=>{let rt=new ts(1,I),ct=rt.attributes.position,nt=$();for(let H=0;H<ct.count;H++){nt.fromBufferAttribute(ct,H);let ft=1+Ie(nt.x*1.6+q,nt.y*1.6+nt.z*1.3+Y)*.22;ct.setXYZ(H,nt.x*ft,nt.y*ft,nt.z*ft)}return rt.computeVertexNormals(),Pt(rt)};r.rockG=tt,r.smoothN=Pt;let St=(q,Y,I,rt=.7,ct=0,nt=0,H=10131342)=>{P(q,Y).geo(tt(q,Y,I>.9?3:2),ci(q,kt(q,Y)+I*rt*.25+nt,Y,I,I*rt,I,ct),Ct(H),[3,0,0,.9]),I>.42&&rt>.3&&Jn(q,Y,I*.82,{rock:1})},zt=(q,Y)=>{let I=[[0,1,12],[Xt.den.x,Xt.den.z+2,6.5],[Xt.oak.x,Xt.oak.z,7.5],[Xt.hare.x,Xt.hare.z,7.5],[Xt.bear.x,Xt.bear.z,5.5],[Xt.peak.x,Xt.peak.z,13],[Xt.fall.x,-25,7]];for(let[rt,ct,nt]of I)if(Math.hypot(q-rt,Y-ct)<nt)return!1;return In(q,Y)>1.5&&Vs(q,Y)>1.7&&!(q<-10&&q>-46&&Math.abs(Y-3)<8.5)&&kt(q,Y)<10.5},Nt=[],mt=(q,Y,I)=>Nt.some(rt=>Math.abs(rt[0]-q)<2.1&&Math.abs(rt[1]-Y)<2.1)?!1:(Nt.push([q,Y]),(s()<(I?.56:.3)?B:j)(q,Y,I?6+s()*3.5:8+s()*5),!0),W=0,ut=0,K=0;for(;ut<e.ring&&W++<6e3;){let q=s()*qt,Y=1+Math.pow(s(),.9)*.3,I=Ho+Math.cos(q)*Y*50,rt=Vo+Math.sin(q)*Y*38;Math.abs(I)>58||Math.abs(rt)>58||Pn(I,rt)<9||In(I,rt)<1.8||kt(I,rt)>11.5||rt>16&&Y<1.06||mt(I,rt,Y<1.1)&&ut++}for(W=0;K<e.inner&&W++<9e3;){let q=-47+s()*88,Y=-40+s()*70;Ai(q,Y)>.98||Pn(q,Y)<7||!zt(q,Y)||Ie(q*.085+3,Y*.085)+(Y<-14?.25:0)+(q>33?.5:0)<.02+s()*.3||mt(q,Y,1)&&K++}let ht=0,z=0;for(;ht<90&&z++<4e3;){let q=-48+s()*90,Y=-42+s()*76;Pn(q,Y)<7||In(q,Y)<1||Vs(q,Y)<1.5||kt(q,Y)>10||Math.hypot(q,Y-1)<9.5||q<-10&&Math.abs(Y-3)<7.5||!Nt.some(rt=>Math.hypot(rt[0]-q,rt[1]-Y)<3.4)&&s()<.85||(s()<.45?st(q,Y,.8+s()*.7,s()<.5?5212720:7316026):ot(q,Y,.9+s()*.5),ht++)}r.hides=[];for(let[q,Y,I,rt]of[[-4.6,7.2,1.25,6265396],[7.6,1.4,1.2,5212720],[-12.8,9.2,1.3,7316026],[9.4,7.4,1.2,6265396],[2.8,13.6,1.3,5212720],[-3.6,-13.8,1.3,6265396],[-15.6,14.2,1.3,7316026],[20.4,9.6,1.25,6265396],[26.5,4.6,1.3,5212720],[27,16.6,1.2,7316026],[-14.6,-14.6,1.3,6265396]])st(q,Y,I,rt),Jn(q,Y,I*.75,{bush:1}),r.hides.push({x:q,z:Y,r:I});for(let q=0;q<26;q++){let Y=q*2.39,I=Xt.lake.x+Math.cos(Y)*(Xt.lake.rx*1.06+s()*.5),rt=Xt.lake.z+Math.sin(Y)*(Xt.lake.rz*1.07+s()*.5);In(I,rt)>-.6&&St(I,rt,.2+s()*.32,.7,s()*6)}for(let[q,Y,I]of[[-12.6,-10.6,.8],[12.2,-3.8,.6],[-4.2,11,.5],[6.6,16.6,.9],[22.5,4.6,1],[30.2,8.8,.8],[-20.5,14.5,1.1],[-11.4,-16.2,1.2],[-19,-23,1.6],[-33,-21,1.3],[-41,-18,1.5],[41,-5,.8],[36,21,1],[40.6,24,.7],[37.5,9.4,.55],[2.2,-23.6,1.3],[-32,-35,1.8],[-23,-36.5,1.5],[-29.8,-29,.9]])St(q,Y,I,.75,q),r.hides.push(...I>.95?[{x:q,z:Y,r:I}]:[]);St(Xt.sit.x,Xt.sit.z,1.5,.26,.3,.02);for(let[q,Y,I,rt,ct]of[[13.6,-24,1.9,1.7,1.2],[20.5,-24,2,1.8,1.2],[11,-24.8,1.8,1.3,1.8],[23.4,-24.8,1.9,1.4,1.6],[14,-22.5,.9,.8,0],[20.2,-22.4,1,.8,0],[15,-25.4,1.5,1,5],[19.2,-25.6,1.5,1,4.9],[8.4,-24.6,1.6,1.3,.7],[26.2,-24.2,1.5,1.2,.8]])P(q,Y).geo(tt(q,Y,3),ci(q,-.3+I*rt*.5+ct,Y,I,I*rt,I*.9,q),Ct(9276296),[3,0,0,.9]),ct<2&&Jn(q,Y,I*.8);{let{x:q,z:Y}=Xt.oak,I=kt(q,Y)-.25,rt=10;U=P(q,Y);let ct=At=>$(q+Math.sin(At*3)*.3,I+rt*At,Y-At*.6);Jn(q,Y,1.35),k([0,.03,.07,.12,.2,.32,.48,.66,.84,1].map(ct),(At,D)=>{let C=Math.pow(1-Bt(At/.16),2)*(.6+.6*Math.max(0,Math.sin(D*5+1)));return 1.05*(1-At*.55)+C*.9+Math.sin(D*3+At*9)*.05},Ct(9071180),2,26,3);for(let[At,D,C]of[[.15,.42,4.8],[2.6,.5,4],[4,.56,4],[5.3,.48,4.2],[1.4,.66,3.2],[3.3,.76,2.8]]){let Z=ct(D),vt=Z.clone().add($(Math.cos(At)*C,.9+s(),Math.sin(At)*C));k([Z,Z.clone().lerp(vt,.5).add($(0,.35,0)),vt],.34,Ct(8676682),2,8),F(vt,1.9,40,Ct(6987820),0,.92,.05),F(vt.clone().lerp(Z,.4).add($(0,1,0)),1.7,32,Ct(6067248),0,.9,.05)}F(ct(1).add($(0,.6,0)),2.4,46,Ct(7645744),0,.95,.05),r.oakP=ct,r.oakArm=$(q+Math.cos(.15)*3.1,I+rt*.42+.95,Y+Math.sin(.15)*3.1);let nt=$(-.8,0,.6).normalize(),H=$(q,I+.85,Y).addScaledVector(nt,.86);r.hollow=H.clone().addScaledVector(nt,.8).setY(kt(H.x,H.z));let ft=new on().setFromUnitVectors($(0,0,1),nt),gt=new be().compose(H,ft,$(1,1,1));U.geo(new We(.5,20,14).scale(.72,1.26,.3),gt,Ct(1839628),[5,0,0,.3]),U.geo(new Oi(.53,.095,8,26).scale(.72,1.24,1.2),gt,Ct(8215874),[2,0,0,.85])}{let q=Xt.door.x,Y=Xt.door.z-.9,I=kt(q,Y+.8);U=P(q,Y),U.geo(tt(3,8,3),ci(q-.1,I+.55,Y-1.75,2.5,2.15,2),Ct(9407090),[3,0,0,.9]),Jn(q-1,Y-1.4,1.7),Jn(q+.9,Y-1.4,1.7),r.den={x:q,y:I,z:Y+.12};for(let ct=0;ct<15;ct++){let nt=-.35+ct/14*(Math.PI+.7);U.geo(tt(ct,2,1),ci(q+Math.cos(nt)*1.04,I+.82+Math.sin(nt)*1.04,Y+.02,.2,.19,.26,0,0,nt),Ct(12102548).multiplyScalar(.85+s()*.3),[0,0,0,.95])}U.geo(new hn(.95,.95,.5,28).rotateX(Math.PI/2),ci(q,I+.82,Y-.3),Ct(2759184),[5,.25,0,.5]),U.geo(new hn(1,1.1,.12,20),ci(q,I-.02,Y+.5),Ct(10721928),[3,0,0,1]);let rt=$(q+1,I+2.35,Y-1.8);k([rt.clone().add($(0,-.6,0)),rt,rt.clone().add($(.02,.55,0))],()=>.26,Ct(10123880),3,9),r.chimney=rt.clone().add($(0,.6,0));for(let ct of[-1,1]){let nt=q+ct*1.75,H=Y-.62-(ct>0?.02:0);U.geo(new Oi(.3,.07,8,20),ci(nt,I+.95,H+.32,1,1,1,ct*.55),Ct(9067576),[5,0,0,1]),U.geo(new An(.29,20),ci(nt,I+.95,H+.32,1,1,1,ct*.55),Ct(16761962),[5,1.5,0,1])}ot(q-2.9,Y-.2,.9),ot(q+2.8,Y-.3,.8),st(q-2.9,Y-2.4,1.3)}st(Xt.nest.x-1.3,Xt.nest.z-.9,1.6,6002230),ot(Xt.nest.x+1.1,Xt.nest.z-1.2,.9);let N=new We(1,12,6,0,qt,0,Math.PI*.52),J=new hn(.6,1,1,7,1,!0),X=[16743004,16757596,15227466,14256730,16748480];r.capG=N;for(let q=0;q<90;q++){let Y=Nt[s()*Nt.length|0],I=Y[0]+(s()-.5)*3,rt=Y[1]+(s()-.5)*3,ct=.13+s()*.16;if(In(I,rt)<.8||Vs(I,rt)<.7)continue;let nt=kt(I,rt),H=P(I,rt);H.geo(J,ci(I,nt+ct*.5,rt,ct*.16,ct,ct*.16),Ct(15984338),[0,0,0,.9]),H.geo(N,ci(I,nt+ct*.82,rt,ct*.52,ct*.46,ct*.52,0,s()*.2-.1,s()*.2-.1),Ct(X[q%5]),[0,0,0,1])}let pt=r.sm=Be(),Mt=Object.values(w).map(q=>a(q.build(),pt)),wt=ke({v:ty,f:ey,a2c:!0,side:Ke,u:{uLf:o}}),Dt=Object.values(R).map(q=>a(q.build(),wt));r.solids=Mt,r.leafs=Dt;{let q=new An(1,20,.25,qt-.5);q.rotateX(-Math.PI/2);let Y=new Ws;Y.geo(q,new be,Ct(6134332),[5,0,0,1],(nt,H,ft)=>ft.clone().multiplyScalar(.72+.55*Math.hypot(nt.x,nt.z)));let I=Xt.lake,rt=[];r.pads=[];for(let nt=0;nt<34;nt++){let H=nt*2.399,ft=Math.sqrt((nt+4)/38)*.93,gt=I.x+Math.cos(H)*I.rx*ft,At=I.z+Math.sin(H)*I.rz*ft;if(Wi(gt,At)>-.8||Wi(gt,At)<-4.2)continue;let D=.3+s()*.32;rt.push(ci(gt,fe+.03,At,D,1,D,H)),r.pads.push($(gt,fe+.03,At))}let ct=new Mi(Y.build(),Be({season:0,two:1}),rt.length);rt.forEach((nt,H)=>ct.setMatrixAt(H,nt)),ct.computeBoundingSphere(),i.add(ct)}{let q=(D,C)=>new xn(D,D,Object.assign({depthBuffer:!1,minFilter:$e},C)),Y=q(2048),I=q(2048),rt=q(1024,{generateMipmaps:!0,minFilter:Vn}),ct=new Fi,nt=new vs,H=(D,C)=>new _n({side:Ke,depthTest:!1,uniforms:{L:{value:C},T:o},vertexShader:`attribute vec4 aux; uniform vec3 L; varying vec2 u; varying float y; void main(){ u=uv; y=aux.x>2.5&&aux.x<3.5?1.:position.y; vec2 p=position.xz-L.xz/L.y*position.y; gl_Position=vec4(p.x/${Je}.,p.y/${Je}.,0.,1.); }`,fragmentShader:`uniform sampler2D T; varying vec2 u; varying float y; void main(){ ${D?"if(texture(T,u).a<.42) discard;":""} gl_FragColor=vec4(0.,0.,0.,1.); }`}),ft=t.getClearColor(Ct(0)).clone(),gt=t.getClearAlpha();t.setClearColor(16777215,1);for(let[D,C]of[[Y,he.uSunD.value],[I,he.uMoonD.value]]){ct.clear();for(let[Z,vt]of[[Mt,H(0,C)],[Dt,H(1,C)]])Z.forEach(yt=>{let Ut=new ie(yt.geometry,vt);Ut.frustumCulled=!1,ct.add(Ut)});t.setRenderTarget(D),t.clear(),t.render(ct,nt)}ct.clear();let At=new ie(new yn(2,2),new _n({depthTest:!1,uniforms:{A:{value:Y.texture},B:{value:I.texture}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform sampler2D A,B; varying vec2 u; void main(){ vec2 s=vec2(0.); float w=0.; for(int i=-3;i<=3;i++) for(int j=-3;j<=3;j++){ vec2 o=vec2(float(i),float(j))*.0007; float k=exp(-dot(vec2(float(i),float(j)),vec2(float(i),float(j)))*.16); s+=k*vec2(texture(A,u+o).r,texture(B,u+o).r); w+=k; } s/=w; gl_FragColor=vec4(mix(vec2(.24,.34),vec2(1.),s),1.,1.); }"}));At.frustumCulled=!1,ct.add(At),t.setRenderTarget(rt),t.render(ct,nt),t.setRenderTarget(null),t.setClearColor(ft,gt),he.uShad.value=rt.texture,Y.dispose(),I.dispose()}let Ft=(q,Y,I,rt,ct)=>Object.values(q).map(nt=>{let H=new Si;for(let Z in Y.attributes)H.setAttribute(Z,Y.attributes[Z]);H.setIndex(Y.index),rt.forEach(([Z,vt],yt)=>H.setAttribute(Z,new Bn(new Float32Array(nt[yt]),vt)));let ft=nt[0].length/4;H.instanceCount=ft;let gt=$(1e9,1e9,1e9),At=$(-1e9,-1e9,-1e9),D=$();for(let Z=0;Z<ft;Z++)D.set(nt[0][Z*4],nt[0][Z*4+1],nt[0][Z*4+2]),gt.min(D),At.max(D);let C=gt.clone().add(At).multiplyScalar(.5);return H.boundingSphere=new ei(C,gt.distanceTo(At)/2+.8),H.userData={full:ft,c:C},a(H,I,ct)});{let q=[],Y=[];for(let[ft,gt,At]of[[0,0,1],[.5,.35,.82],[-.45,.4,.7]]){let D=q.length/3;for(let[C,Z]of[[-1,0],[1,0],[-.72,.5],[.72,.5],[0,1]])q.push(C+ft*5,Z*At,gt*.16);Y.push(D,D+1,D+2,D+2,D+1,D+3,D+2,D+3,D+4)}let I=new Fe;I.setAttribute("position",new ae(q,3)),I.setIndex(Y);let rt={},ct=9,nt=0,H=0;for(;nt<e.grass&&H++<e.grass*6;){let ft=-50+s()*100,gt=-44+s()*80;if(Ai(ft,gt)>1.06)continue;let At=f[S(ft,gt)];if(s()>At)continue;let D=kt(ft,gt),C=(.18+s()*.17+Et(.8,1.05,Ai(ft,gt))*.22+Math.max(0,Ie(ft*.35,gt*.35))*.2)*(.5+.5*At),Z=rt[Math.floor(ft/ct)+","+Math.floor(gt/ct)]||=[[],[],[]],vt=p(ft,gt).multiplyScalar(.92+s()*.42);Z[0].push(ft,D-.02,gt,s()*qt),Z[1].push(C,.25+s()*.55,.032+s()*.022),Z[2].push(vt.r,vt.g,vt.b),nt++}r.grass=Ft(rt,I,ke({v:iy,f:sy,side:Ke}),[["aI",4],["aR",3],["aC",3]])}{let q=[],Y=[],I=[],rt=(...Z)=>{let vt=q.length/3;Z.forEach(([yt,Ut])=>{q.push(...yt),Y.push(...Ut)});for(let yt=1;yt<Z.length-1;yt++)I.push(vt,vt+yt,vt+yt+1)};rt([[-1,0,0],[0,0,0,0]],[[1,0,0],[0,0,0,0]],[[1,1,0],[0,0,0,0]],[[-1,1,0],[0,0,0,0]]),rt([[0,0,-1],[0,0,0,0]],[[0,0,1],[0,0,0,0]],[[0,1,1],[0,0,0,0]],[[0,1,-1],[0,0,0,0]]);for(let Z=0;Z<7;Z++){let vt=[Z/7*qt,Z%2*.22,0,1];rt([[0,.05,0],vt],[[.2,.42,0],vt],[[.23,.72,0],vt],[[.1,.97,0],vt],[[-.1,.97,0],vt],[[-.23,.72,0],vt],[[-.2,.42,0],vt])}let ct=[0,0,0,2],nt=[...Array(7)].map((Z,vt)=>[[Math.cos(vt/7*qt)*.24,.06,Math.sin(vt/7*qt)*.24],ct]);rt([[0,.16,0],ct],...nt,nt[0]);let H=new Fe;H.setAttribute("position",new ae(q,3)),H.setAttribute("aP",new ae(Y,4)),H.setIndex(I);let ft={},gt=[16777215,16767050,16746168,11111423,16740193],At=[10477823,12834047],D=0,C=0;for(r.flowers=[];D<e.flowers&&C++<4e4;){let Z=s(),vt=s()*qt,yt=Math.sqrt(s()),Ut,Ot;if(Z<.22)Ut=Xt.meadow.x+Math.cos(vt)*yt*4.6,Ot=Xt.meadow.z+Math.sin(vt)*yt*3.6;else if(Z<.5)Ut=-38+s()*23,Ot=3+(s()-.5)*13;else if(Z<.62)Ut=Xt.hare.x+Math.cos(vt)*yt*6,Ot=Xt.hare.z+Math.sin(vt)*yt*5;else if(Ut=-46+s()*86,Ot=-36+s()*66,Ie(Ut*.3+40,Ot*.3)<.15)continue;if(f[S(Ut,Ot)]<.5||Ai(Ut,Ot)>.97)continue;let Tt=s()<.24,It=Ie(Ut*.3+7,Ot*.3),Gt=Ct(Tt?At[s()*2|0]:gt[Bt(Math.floor((It*.5+.5)*5+(s()-.5)*2),0,4)]),se=kt(Ut,Ot),Q=.22+s()*.24,Lt=ft[Math.floor(Ut/9)+","+Math.floor(Ot/9)]||=[[],[],[]];Lt[0].push(Ut,se,Ot,s()*qt),Lt[1].push(Q,.085+s()*.06,Tt?1:0,s()),Lt[2].push(Gt.r,Gt.g,Gt.b),Tt||r.flowers.push($(Ut,se+Q,Ot)),D++}r.blooms=Ft(ft,H,ke({v:ry,f:oy,side:Ke}),[["aI",4],["aR",4],["aC",3]])}{let q={},I=(H,ft)=>kt(H,ft)<fe+.12,rt=(H,ft,gt)=>{let At=H+","+ft;if(gt.m[At]!==void 0)return gt.m[At];let D=fe-(Math.abs(H)<=Je&&Math.abs(ft)<=Je?kt(H,ft):-4);return gt.p.push(H,fe,ft),gt.e.push(Bt(1-D/1.5)),gt.m[At]=gt.p.length/3-1};for(let H=-Je;H<Je;H+=1)for(let ft=-4;ft<Je;ft+=1){if(!I(ft,H)&&!I(ft+1,H)&&!I(ft,H+1)&&!I(ft+1,H+1)&&!I(ft+.5,H+.5))continue;let gt=q[Math.floor(ft/16)+","+Math.floor(H/16)]||={p:[],e:[],i:[],m:{}},At=rt(ft,H,gt),D=rt(ft+1,H,gt),C=rt(ft,H+1,gt),Z=rt(ft+1,H+1,gt);gt.i.push(At,C,D,D,C,Z)}let ct=q.far={p:[],e:[],i:[],m:{}};for(let[H,ft,gt,At]of[[60,-200,260,200],[20,60,60,200],[30,-200,60,-60]]){let D=ct.p.length/3;ct.p.push(H,fe,ft,gt,fe,ft,H,fe,At,gt,fe,At),ct.e.push(0,0,0,0),ct.i.push(D,D+2,D+1,D+1,D+2,D+3)}r.rip={value:[0,1,2,3,4,5].map(()=>new Ee(0,0,9,0))},r.ripple=(H,ft,gt=1)=>{r.rip.value.reduce((D,C)=>D.z>C.z?D:C).set(H,ft,0,gt)};let nt=ke({v:nu.replace("void main(){","attribute float aE; varying float vE; void main(){ vE=aE;"),f:cy,u:{uNo:an,uRip:r.rip}});r.water=Object.values(q).map(H=>{let ft=new Fe;return ft.setAttribute("position",new ae(H.p,3)),ft.setAttribute("normal",new ae(H.p.map((gt,At)=>At%3===1?1:0),3)),ft.setAttribute("aE",new ae(H.e,1)),ft.setIndex(H.i),ft.computeBoundingSphere(),a(ft,nt)})}{let I=[],rt=[],ct=[],nt=ft=>[xt(kt(17,-25.4)+.1,fe,Math.pow(ft,1.5)),xt(-24.9,-22.5,Math.pow(ft,.62))];for(let ft=0;ft<=20;ft++)for(let gt=0;gt<=10;gt++){let[At,D]=nt(ft/20),C=gt/10*2-1;if(I.push(17+C*2.5*(1+ft/20*.16),At,D+(1-C*C)*.5*Et(0,.2,ft/20)),rt.push(gt/10,ft/20),ft<20&&gt<10){let Z=ft*11+gt;ct.push(Z,Z+11,Z+1,Z+1,Z+11,Z+12)}}let H=new Fe;H.setAttribute("position",new ae(I,3)),H.setAttribute("uv",new ae(rt,2)),H.setIndex(ct),H.computeVertexNormals(),r.fall=a(H,ke({side:Ke,a2c:!0,u:{uNo:an},v:"varying vec3 vP,vN; varying vec2 vU; void main(){ vU=uv; vP=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",f:`uniform sampler2D uNo; varying vec3 vP,vN; varying vec2 vU; void main(){ vec4 t=timeAt(vP); float I=smoothstep(.35,.6,t.x); vec3 N=normalize(vN), V=normalize(cameraPosition-vP); float x=vU.x*4.6, y=vP.y;
      float ed=smoothstep(.0,.10,vU.x+(texture(uNo,vec2(y*.2,.1)).g-.5)*.12)*smoothstep(1.,.90,vU.x+(texture(uNo,vec2(y*.2,.6)).g-.5)*.12);
      float a1=texture(uNo,vec2(x*.32,y*.05+uTime*.42)).g, a2=texture(uNo,vec2(x*.75+.3,y*.09+uTime*.62)).g; float f=smoothstep(.35,.75,a1*.6+a2*.5); vec3 w=mix(vec3(.16,.50,.60),vec3(.95,1.02,1.),f)+smoothstep(.75,1.,vU.y)*.35*a2; w*=.85+.3*shadAt(vP).x;
      float s1=texture(uNo,vec2(x*.30,y*.02)).g, s2=texture(uNo,vec2(x*.9,y*.05+.4)).g; float rd=abs(fract(x*1.9+s1*1.4)-.5)*2.; vec3 ic=mix(vec3(.22,.46,.78),vec3(.72,.88,1.05),smoothstep(.1,.9,rd)*.7+s2*.35)*(.55+.5*max(N.z,0.)); ic+=pow(1.-abs(dot(N,V)),2.)*vec3(.4,.6,.9)*.5+step(.985,h21(floor(vP.xy*18.)))*(.5+.5*sin(uTime*2.5+vP.x*20.))*.8;
      float door=length((vP.xy-vec2(17.,.35))/vec2(.95,1.55))+(rd-.5)*.14; float al=ed; if(I>.5&&door<1.) discard; ic=mix(ic,vec3(.9,1.,1.15),smoothstep(1.16,1.0,door)*.7);
      vec3 c=mix(w,ic,I)+rimGlow(t)*.7; if(al<.2) discard; gl_FragColor=vec4(fin(fogged(c,vP,t.x,.8)).rgb,al); }`})),a(new hn(1.7,1.7,3.6,18,1,!0,Math.PI/2,Math.PI),ke({side:un,v:nu,u:{uNo:an},f:"uniform sampler2D uNo; varying vec3 vP,vN; void main(){ vec4 t=timeAt(vP); float n=texture(uNo,vP.xy*.4).g; vec3 c=mix(vec3(.03,.05,.06),vec3(.10,.30,.62)*(.4+n),t.x)*(1.2-vP.y*.18); gl_FragColor=fin(c); }"}),{position:$(17,1.3,-22.6)})}{let q=new We(1,32,20),Y=ke({v:ly,f:ay,side:un,dw:!1,u:{uNo:an,uCloud:r.cloud={value:0}}});r.sky=a(q,Y,{frustumCulled:!1,renderOrder:5})}{let q=I=>Et(.62,.95,Math.abs(I-Math.PI/2)),Y=(I,rt,ct)=>{let[nt,H]=Ir(2048,256),ft=pn(I);if(H.fillStyle="#fff",ct){H.beginPath(),H.moveTo(0,256);for(let At=0;At<=2048;At+=8){let D=At/2048,C=D*qt-Math.PI,Z=Math.abs(Math.sin(D*qt*3+1))*.35+Math.abs(Math.sin(D*qt*7+2.2))*.28+Math.sin(D*qt*19)*.05+Math.sin(D*qt*41)*.02;H.lineTo(At,256-250*(Z*.95+.12)*q(C))}H.lineTo(2048,256),H.fill()}else for(let At=0;At<230;At++){let D=At/230*2048+ft()*9,C=q(D/2048*qt-Math.PI),Z=(60+ft()*120)*rt*C,vt=Z*(.15+ft()*.05);if(!(Z<12))for(let yt of[-2048,0,2048]){H.beginPath(),H.moveTo(D+yt,256-Z);let Ut=7;for(let Ot=1;Ot<=Ut;Ot++){let Tt=Ot/Ut;H.lineTo(D+yt+vt*Tt*(1+.1*ft()),256-Z+Z*Tt+5),H.lineTo(D+yt+vt*Tt*.62,256-Z+Z*Tt)}for(let Ot=Ut;Ot>=1;Ot--){let Tt=Ot/Ut;H.lineTo(D+yt-vt*Tt*.62,256-Z+Z*Tt),H.lineTo(D+yt-vt*Tt,256-Z+Z*Tt+5)}H.fill()}}if(!ct)for(let At=0;At<2048;At+=4)H.fillRect(At,256-34*q(At/2048*qt-Math.PI),5,40);let gt=new us(nt);return gt.wrapS=yi,gt.anisotropy=4,gt};[[72,22,21,.34,1,0],[92,30,8,.58,.92,0],[116,62,3,.74,1,1]].forEach(([I,rt,ct,nt,H,ft])=>{let gt=new hn(I,I,rt,64,1,!0,0,qt),At=ke({side:un,a2c:!0,u:{T:{value:Y(ct,H,ft)},uF:{value:nt},uNo:an},d:ft?{FELL:1}:{},v:"varying vec2 vU; varying vec3 vP; void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",f:`uniform sampler2D T,uNo; uniform float uF; varying vec2 vU; varying vec3 vP; void main(){ float az=atan(vP.x,-vP.z-5.)/6.2831853+.5; float a=texture(T,vec2(az,vU.y)).a, ab=texture(T,vec2(az,vU.y+.10)).a; a=clamp((a-.45)/max(fwidth(a),.02)+.5,0.,1.); if(a<.1) discard; vec4 t=timeAt(vP); float n=texture(uNo,vec2(az*14.,vU.y*2.)).g;
      #ifdef FELL
      float cap=smoothstep(.75,.2,ab+(n-.5)*.8); vec3 d=mix(mix(vec3(.26,.38,.46),vec3(.95,.97,1.),cap*.8),uFogD,uF+.2*(1.-vU.y)), w=mix(mix(vec3(.16,.26,.50),vec3(.52,.66,1.),.35+.65*cap),uFogN,uF*.6+.3*(1.-vU.y));
      #else
      vec3 d=mix(vec3(.10,.24,.11),uFogD,uF+.10*(1.-vU.y)), w=mix(mix(vec3(.05,.12,.22),vec3(.42,.56,.86),smoothstep(.42,.72,n)*.75),uFogN,uF*.62+.16*(1.-vU.y));
      #endif
      gl_FragColor=vec4(fin(mix(d,w,t.x)+rimGlow(t)*.4).rgb,a); }`});a(gt,At,{position:$(Ho,rt/2-(ft?6:1.5),Vo),frustumCulled:!1})})}return r.gcol=p,r.M4=ci,r.add=a,r.kit={tube:(q,...Y)=>{U=q,k(...Y)},rockG:tt},r.trees=Nt,r.cull=q=>{let Y=q.position,I=he.uRoom.value>.5;i.visible=!I,t.setClearColor(I?r.roomCol||2364170:10470616,1);for(let[rt,ct]of[[r.grass,27],[r.blooms,30]])for(let nt of rt){let H=nt.geometry.boundingSphere;nt.visible=!I&&Math.hypot(H.center.x-Y.x,H.center.z-Y.z)-H.radius<ct}},r.update=q=>{r.rip.value.forEach(Y=>Y.z+=q),r.trail.flush()},r}var Xo={glow:0,star:1,heart:2,leaf:3,note:4,z:5,puff:6,ring:7,petal:8,bang:9,drop:10,scent:11};function uy(){let[t,e]=Ir(512),i=(o,a)=>{e.save(),e.translate(o%4*128+128/2,(o>>2)*128+128/2),e.fillStyle=e.strokeStyle="#fff",e.lineCap=e.lineJoin="round",a(),e.restore()},s=(o,a)=>{let l=e.createRadialGradient(0,0,0,0,0,o);a.forEach(([c,f])=>l.addColorStop(c,`rgba(255,255,255,${f})`)),e.fillStyle=l,e.fillRect(-o,-o,o*2,o*2)};i(0,()=>s(60,[[0,1],[.12,.85],[.3,.32],[.6,.08],[1,0]])),i(1,()=>{s(58,[[0,.7],[.2,.25],[.6,0]]),e.beginPath();for(let o=0;o<8;o++){let a=o%2?7:o%4?34:56,l=o/8*qt;e.lineTo(Math.cos(l)*a,Math.sin(l)*a)}e.fill()}),i(2,()=>{e.beginPath(),e.moveTo(0,42),e.bezierCurveTo(-68,-4,-40,-54,0,-22),e.bezierCurveTo(40,-54,68,-4,0,42),e.fill(),e.fillStyle="rgba(255,255,255,.0)"}),i(3,()=>{e.beginPath(),e.moveTo(-50,0),e.bezierCurveTo(-20,-40,30,-34,52,0),e.bezierCurveTo(30,34,-20,40,-50,0),e.fill(),e.globalCompositeOperation="destination-out",e.lineWidth=3,e.globalAlpha=.5,e.beginPath(),e.moveTo(-44,0),e.lineTo(40,0),e.stroke()}),i(4,()=>{e.beginPath(),e.ellipse(-14,30,18,13,-.4,0,qt),e.fill(),e.lineWidth=7,e.beginPath(),e.moveTo(1,26),e.lineTo(1,-42),e.quadraticCurveTo(10,-18,30,-12),e.stroke()}),i(5,()=>{e.lineWidth=13,e.beginPath(),e.moveTo(-26,-30),e.lineTo(26,-30),e.lineTo(-26,30),e.lineTo(26,30),e.stroke()}),i(6,()=>{[[0,0,46],[-18,8,34],[20,6,32]].forEach(([o,a,l])=>{e.save(),e.translate(o,a),s(l,[[0,.7],[.5,.42],[1,0]]),e.restore()})}),i(7,()=>{e.lineWidth=5,e.beginPath(),e.arc(0,0,52,0,qt),e.stroke(),e.globalAlpha=.25,e.lineWidth=14,e.beginPath(),e.arc(0,0,46,0,qt),e.stroke()}),i(8,()=>{e.beginPath(),e.ellipse(0,0,40,22,.3,0,qt),e.fill()}),i(9,()=>{e.beginPath(),e.roundRect(-9,-46,18,56,9),e.fill(),e.beginPath(),e.arc(0,34,11,0,qt),e.fill()}),i(10,()=>{e.beginPath(),e.arc(0,8,24,0,qt),e.fill()}),i(11,()=>{e.lineWidth=9,e.globalAlpha=.8,e.beginPath();for(let o=0;o<=24;o++){let a=o/24;e.lineTo(Math.sin(a*7)*18,46-a*92)}e.stroke()});let r=new us(t);return r.premultiplyAlpha=!1,r}function Bd(n,t,e){let s=new Float32Array(1440),r=new Float32Array(360*4),o=new Float32Array(360*4),a=[],l={value:uy()},c=()=>{let p=new Si;return p.setAttribute("position",new ae([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),p.setIndex([0,1,2,0,2,3]),p},f={blending:wr,blendEquation:es,blendSrc:Os,blendDst:Ro,transparent:!0,depthWrite:!1},m=c(),h=[s,r,o].map((p,x)=>{let E=new Bn(p,4);return E.setUsage(Ar),m.setAttribute("i"+"ABC"[x],E),E}),v=ke({u:{T:l},v:"attribute vec4 iA,iB,iC; varying vec2 vU; varying vec4 vC; varying float vA; void main(){ float c=cos(iC.x),s=sin(iC.x); vec2 p=mat2(c,s,-s,c)*position.xy*iA.w; float i=iC.y; vU=(vec2(mod(i,4.),floor(i/4.))+vec2(position.x*.5+.5,.5-position.y*.5)*.96+.02)/4.; vU.y=1.-vU.y; vC=iB; vA=iC.z; vec4 v=viewMatrix*vec4(iA.xyz,1.); if(iC.w>.5) v=viewMatrix*vec4(iA.xyz+vec3(p.x,0.,p.y),1.); else v.xy+=p; gl_Position=projectionMatrix*v; }",f:"uniform sampler2D T; varying vec2 vU; varying vec4 vC; varying float vA; void main(){ float a=texture(T,vU).a*vC.a; if(a<.004) discard; gl_FragColor=vec4(vC.rgb*a,a*(1.-vA)); }"});Object.assign(v,f);let u=new ie(m,v);u.frustumCulled=!1,u.renderOrder=20,n.add(u);let y={T:Xo,L:a,fall:{value:1},wind:{value:0},put(p){if(a.length>=360){let x=a.findIndex(E=>!E.keep);a.splice(Math.max(0,x),1)}return p.age=0,p.v||=$(),p.life||=1,p.rot||=0,p.a??=1,p.s2??=p.s,a.push(p),p},burst(p,x,E,w={}){for(let R=0;R<E;R++){let P=et(qt),L=w.sp||1.6;y.put({t:p,p:x.clone().add($(et(-.2,.2),et(.1),et(-.2,.2)).multiplyScalar(w.w||1)),v:$(Math.cos(P)*et(L),et(.4,1)*(w.up??L),Math.sin(P)*et(L)),g:w.g??0,s:et(.6,1.2)*(w.s||.12),s2:w.s2,c:Ct(Me(w.c||[16777215])),life:et(.7,1.2)*(w.life||1),rot:et(qt),vr:et(-3,3)*(w.vr??1),add:w.add??1,drag:w.drag??1.4,wob:w.wob||0,a:w.a??1})}},hearts(p,x=4){for(let E=0;E<x;E++)y.put({t:Xo.heart,p:p.clone().add($(et(-.35,.35),et(.2),et(-.1,.2))),v:$(et(-.2,.2),et(.6,1),0),s:et(.1,.17),c:Ct(Me([16736138,16748464,16756928])),life:et(1,1.6),rot:et(-.3,.3),add:.1,wob:.5,drag:.6})},sparkle(p,x=10,E=[16773296,16765562,16777215]){y.burst(Xo.star,p,x,{c:E,s:.13,sp:1.3,up:1.6,g:-.6,life:1.1})},leaves(p,x=26){y.burst(Xo.leaf,p,x,{c:[14715436,14244138,15775290,12154668,13222458],s:.15,sp:2.4,up:4.2,g:-4.2,life:2.1,add:0,vr:2,drag:1.5,wob:1.2})},ringAt(p,x=16777215,E=.7){y.put({t:Xo.ring,p:p.clone().add($(0,.06,0)),s:E*.25,s2:E,c:Ct(x),life:.55,add:.5,flat:1,a:.8})},update(p){for(let E=a.length-1;E>=0;E--){let w=a[E];if((w.age+=p)>=w.life){a.splice(E,1);continue}let R=Math.exp(-(w.drag??0)*p);if(w.v.multiplyScalar(R),w.v.y+=(w.g||0)*p,w.p.addScaledVector(w.v,p),w.rot+=(w.vr||0)*p,w.wob&&(w.p.x+=Math.sin(w.age*5+w.life*40)*w.wob*p*.5),w.g<-3){let P=kt(w.p.x,w.p.z)+.04;w.p.y<P&&(w.p.y=P,w.v.set(0,0,0),w.vr=0)}w.fn&&w.fn(w,p)}let x=a.length;for(let E=0;E<x;E++){let w=a[E],R=w.age/w.life,P=w.keep?w.a:w.a*Et(0,.12,R)*Et(1,.6,R),L=E*4;s[L]=w.p.x,s[L+1]=w.p.y,s[L+2]=w.p.z,s[L+3]=xt(w.s,w.s2,1-(1-R)*(1-R)),r[L]=w.c.r,r[L+1]=w.c.g,r[L+2]=w.c.b,r[L+3]=P,o[L]=w.rot,o[L+1]=w.t,o[L+2]=w.add??1,o[L+3]=w.flat?1:0}m.instanceCount=x,u.visible=x>0,h.forEach(E=>{E.clearUpdateRanges(),E.addUpdateRange(0,x*4),E.needsUpdate=!0}),S(p)}};{let p=c(),x=e.motes,E=new Float32Array(x*4);for(let P=0;P<E.length;P++)E[P]=Math.random();p.setAttribute("iS",new Bn(E,4)),p.instanceCount=x;let w=ke({u:{T:l,uC:y.center={value:$()},uFall:y.fall,uWind:y.wind},v:`attribute vec4 iS; uniform vec3 uC; uniform float uFall,uWind; varying vec2 vU; varying vec4 vC; varying float vA; void main(){ vec3 c=(iS.xyz-.5)*vec3(26.,5.,26.); c+=vec3(sin(uTime*.31+iS.w*40.),sin(uTime*.47+iS.x*30.)*.5,cos(uTime*.27+iS.y*50.))*1.3; c.x+=uTime*uWind*(3.+3.*iS.w); vec2 b=vec2(26.); c.xz=mod(c.xz-uC.xz+b*.5,b)-b*.5+uC.xz;
      float n=timeAt(vec3(c.x,uC.y+1.,c.z)).x; float y0=abs(c.y)*.95+.25, y1=mod(iS.y*9.-uTime*(.55+.5*iS.w)*(1.+uWind*1.6),9.)-.6; c.y=uC.y+mix(y0,y1,step(.5,n)); float ed=smoothstep(13.,9.,abs(c.x-uC.x))*smoothstep(13.,9.,abs(c.z-uC.z)); float s=mix(.028+.03*iS.w,(.030+.035*iS.w*iS.w)*step(iS.z,uFall),n);
      vC=mix(vec4(1.,.93,.66,.55),vec4(.86,.93,1.,1.),n)*vec4(1.,1.,1.,ed*max(0.,1.-uRoom)); vA=n*.8; float tl=mix(0.,10.,n); vU=(vec2(mod(tl,4.),floor(tl/4.))+vec2(position.x*.5+.5,.5-position.y*.5)*.96+.02)/4.; vU.y=1.-vU.y; vec4 v=viewMatrix*vec4(c,1.); v.xy+=position.xy*s*(1.+uWind*.6); gl_Position=projectionMatrix*v; }`,f:"uniform sampler2D T; varying vec2 vU; varying vec4 vC; varying float vA; void main(){ float a=texture(T,vU).a*vC.a; if(a<.01) discard; gl_FragColor=vec4(vC.rgb*a*mix(1.25,.95,vA),a*vA); }"});Object.assign(w,f);let R=new ie(p,w);R.frustumCulled=!1,R.renderOrder=19,n.add(R),y.motes=R}{let p=ke({v:"varying vec3 vN,vP; void main(){ vec4 w=vec4(uBub.xyz+position*uBub.w,1.); vP=w.xyz; vN=position; gl_Position=projectionMatrix*viewMatrix*w; }",f:"varying vec3 vN,vP; void main(){ vec3 V=normalize(cameraPosition-vP), N=normalize(vN); float f=pow(1.-abs(dot(N,V)),2.4); float sh=.5+.5*sin(vP.y*3.+vP.x*2.+uTime*.9); vec3 c=mix(mix(vec3(1.,.72,.30),vec3(1.,.90,.62),sh),mix(vec3(.30,.45,1.),vec3(.58,.40,1.),sh),uBubN.x); vec2 g=vec2(atan(N.x,N.z)*5.,N.y*7.); float h=h21(floor(g)); float s=smoothstep(.13,.0,length(fract(g)-.5+(h-.5)*.4))*step(.72,h)*(.4+.6*sin(uTime*2.+h*60.)); float a=f*.30+max(s,0.)*.55; gl_FragColor=vec4(c*a*uBubN.y*smoothstep(.02,.18,N.y),0.); }"});Object.assign(p,f);let x=new ie(new We(1,36,18,0,qt,0,Math.PI*.55),p);x.frustumCulled=!1,x.renderOrder=18,n.add(x),y.dome=x}let g=13,d=()=>{let p=y.center.value,x=t.flowers.filter(E=>Math.abs(E.x-p.x)<11&&Math.abs(E.z-p.z)<11);return Me(x.length?x:t.flowers)},M=[],b=new Float32Array(g*4),_=new Float32Array(g*4),T=new Float32Array(g*4);{let[p,x]=Ir(128);x.fillStyle="#fff",x.beginPath(),x.moveTo(4,70),x.bezierCurveTo(20,2,110,-8,122,26),x.bezierCurveTo(126,60,80,74,4,74),x.fill(),x.beginPath(),x.moveTo(4,72),x.bezierCurveTo(60,70,100,84,92,108),x.bezierCurveTo(76,130,22,116,4,76),x.fill(),x.globalCompositeOperation="source-atop";let E=x.createRadialGradient(10,70,6,10,70,124);E.addColorStop(0,"rgb(255,255,255)"),E.addColorStop(.62,"rgb(205,205,205)"),E.addColorStop(.86,"rgb(60,60,60)"),E.addColorStop(1,"rgb(20,20,20)"),x.fillStyle=E,x.fillRect(0,0,128,128),x.fillStyle="#fff",[[96,26,7],[78,42,5],[74,100,5]].forEach(([k,V,A])=>{x.beginPath(),x.arc(k,V,A,0,qt),x.fill()});let w=new us(p);w.generateMipmaps=!0;let R=new Si;R.setAttribute("position",new ae([0,0,-1,1,0,-1,1,0,1,0,0,1,0,0,-1,-1,0,-1,-1,0,1,0,0,1],3)),R.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]);let P=(k,V)=>{let A=new Bn(V,4);return A.setUsage(Ar),R.setAttribute(k,A),A};y.bAt=[P("iA",b),P("iB",_),P("iC",T)],R.instanceCount=g;let L=ke({side:Ke,a2c:!0,u:{T:{value:w}},v:"attribute vec4 iA,iB,iC; varying vec2 vU; varying vec3 vC; varying float vN,vG; void main(){ float f=iC.y*sign(position.x+1e-4), c=cos(f), s=sin(f); vec3 p=vec3(position.x*c,abs(position.x)*sin(iC.y),position.z*.78)*iA.w; float cy=cos(iC.x), sy=sin(iC.x); p=vec3(p.x*cy+p.z*sy,p.y,-p.x*sy+p.z*cy); vU=vec2(abs(position.x),position.z*-.5+.5); vC=iB.rgb; vG=iC.z; p*=smoothstep(1.2,4.,distance(iA.xyz,cameraPosition)); vec3 w=iA.xyz+p; vN=timeAt(w).x; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",f:"uniform sampler2D T; varying vec2 vU; varying vec3 vC; varying float vN,vG; void main(){ vec4 x=texture(T,vU); if(x.a<.4) discard; vec3 c=x.rgb*vC; c=mix(c*1.45,c*vec3(.30,.42,.75),vN)+vC*x.rgb*vG*vN*1.8; gl_FragColor=vec4(fin(c).rgb,1.); }"}),U=new ie(R,L);U.frustumCulled=!1,n.add(U);for(let k=0;k<g;k++){let V=k>7,A=Me(t.flowers).clone();M.push({moth:V,p:V?$(et(-9,9),1.4,et(-4,5)):A,yaw:et(qt),t:et(6),tgt:A.clone(),rest:0,sit:null,c:Ct(V?Me([10475775,13215487,10483160]):[16747068,16765500,7321599,16744368,16777215,11898111,16753226,7985151][k]),s:et(.13,.18),fl:et(9),v:$()})}}y.butter=M;function S(p){M.forEach((x,E)=>{let w=oi(x.p.x,x.p.y,x.p.z)*1,R=x.moth?w>.5:w<.5;if(x.fl+=p*(x.flap=ne(x.flap??1,x.landed?.12:1,5,p))*21,x.t-=p,x.sit)x.tgt.copy(x.sit),x.p.distanceTo(x.sit)<.12&&(x.p.copy(x.sit),x.landed=!0);else if(R){x.home=null;let U=y.center.value;if(Math.hypot(x.p.x-U.x,x.p.z-U.z)>20){let k=d();x.p.set(k.x+et(-6,6),k.y+et(2,5),k.z+et(-6,6)),x.t=0}if(x.landed&&(x.landed=!1,x.t=et(.6,2.4)),x.t<0||x.p.distanceTo(x.tgt)<.3){x.t=et(1.4,4.5);let k=y.lure&&Math.random()<.4?y.lure:d();x.tgt.set(k.x+et(-1.2,1.2),kt(k.x,k.z)+et(.7,2.1),k.z+et(-1.2,1.2))}}else{let U=x.home||=x.moth?$(x.p.x,kt(x.p.x,x.p.z)+.3,x.p.z):Me(t.flowers);x.tgt.copy(U),x.p.distanceTo(U)<.15&&(x.landed=!0)}if(!x.landed){let U=x.tgt.clone().sub(x.p),k=U.length();U.multiplyScalar(Math.min(1.6,k*1.4+.3)/Math.max(k,.01)),x.v.lerp(U,1-Math.exp(-2.4*p));let V=x.sit||!R?Et(.1,1,k):1;x.p.addScaledVector(x.v,p),x.p.y+=Math.sin(x.fl*.9)*.35*p*V,x.p.x+=Math.sin(x.fl*.23+E)*.5*p*V,k<.25&&(x.sit||!R)&&x.p.lerp(x.tgt,1-Math.exp(-6*p)),x.yaw=Re(x.yaw,Math.atan2(x.v.x,x.v.z),4,p)}let P=x.landed?1.15+Math.sin(x.fl*.9)*.22:.25+Math.sin(x.fl)*.95,L=E*4;b[L]=x.p.x,b[L+1]=x.p.y,b[L+2]=x.p.z,b[L+3]=x.s,_[L]=x.c.r,_[L+1]=x.c.g,_[L+2]=x.c.b,T[L]=x.yaw,T[L+1]=P,T[L+2]=x.moth?1:0}),y.bAt.forEach(x=>x.needsUpdate=!0)}return y}function Hd(n,t,e,i){if(n.e){let d=t-n.e[0],M=e-n.e[1],b=i-n.e[2];if(n.rx){let k=Math.cos(n.rx),V=Math.sin(n.rx),A=M*k+b*V;b=-M*V+b*k,M=A}if(n.rz){let k=Math.cos(n.rz),V=Math.sin(n.rz),A=d*k+M*V;M=-d*V+M*k,d=A}let[_,T,S]=n.r,p=d/_,x=M/T,E=b/S,w=Math.sqrt(p*p+x*x+E*E),R=p/_,P=x/T,L=E/S,U=Math.sqrt(R*R+P*P+L*L);return U<1e-6?-Math.min(_,T,S):w*(w-1)/U}let[s,r,o]=n.p,a=n.q[0]-s,l=n.q[1]-r,c=n.q[2]-o,f=t-s,m=e-r,h=i-o,v=Bt((f*a+m*l+h*c)/(a*a+l*l+c*c)),u=f-a*v,y=m-l*v,g=h-c*v;return Math.sqrt(u*u+y*y+g*g)-xt(n.r1,n.r2,v)}function On(n,t,e,i){let s=1e9;for(let r of n){let o=Hd(r,t,e,i),a=r.k||.1,l=Math.max(a-Math.abs(s-o),0)/a;s=Math.min(s,o)-l*l*a*.25}return s}function Vd(n,t,e,i,s=.004){return $(On(n,t+s,e,i)-On(n,t-s,e,i),On(n,t,e+s,i)-On(n,t,e-s,i),On(n,t,e,i+s)-On(n,t,e,i-s)).normalize()}function fy(n,t,e,i){let s=Math.ceil((e[0]-t[0])/i)+1,r=Math.ceil((e[1]-t[1])/i)+1,o=Math.ceil((e[2]-t[2])/i)+1,a=new Float32Array(s*r*o),l=(u,y,g)=>u+s*(y+r*g);for(let u=0;u<o;u++)for(let y=0;y<r;y++)for(let g=0;g<s;g++)a[l(g,y,u)]=On(n,t[0]+g*i,t[1]+y*i,t[2]+u*i);let c=new Int32Array(s*r*o).fill(-1),f=[],m=[],h=[0,1,2,3,4,5,6,7].map(u=>[u&1,u>>1&1,u>>2&1]);for(let u=0;u<o-1;u++)for(let y=0;y<r-1;y++)for(let g=0;g<s-1;g++){let d=h.map(x=>a[l(g+x[0],y+x[1],u+x[2])]),M=0;if(d.forEach((x,E)=>{x<0&&(M|=1<<E)}),M===0||M===255)continue;let b=0,_=0,T=0,S=0;for(let x=0;x<8;x++)for(let E of[1,2,4]){let w=x|E;if(w===x||d[x]<0==d[w]<0)continue;let R=d[x]/(d[x]-d[w]);b+=xt(h[x][0],h[w][0],R),_+=xt(h[x][1],h[w][1],R),T+=xt(h[x][2],h[w][2],R),S++}c[l(g,y,u)]=f.length/3;let p=[t[0]+(g+b/S)*i,t[1]+(y+_/S)*i,t[2]+(u+T/S)*i];for(let x=0;x<2;x++){let E=On(n,...p),w=Vd(n,...p);p=[p[0]-w.x*E,p[1]-w.y*E,p[2]-w.z*E]}f.push(...p)}let v=(u,y,g,d,M)=>M?m.push(u,y,g,u,g,d):m.push(u,g,y,u,d,g);for(let u=1;u<o-1;u++)for(let y=1;y<r-1;y++)for(let g=1;g<s-1;g++){let d=a[l(g,y,u)]<0;d!==a[l(g+1,y,u)]<0&&v(c[l(g,y-1,u-1)],c[l(g,y,u-1)],c[l(g,y,u)],c[l(g,y-1,u)],d),d!==a[l(g,y+1,u)]<0&&v(c[l(g-1,y,u-1)],c[l(g-1,y,u)],c[l(g,y,u)],c[l(g,y,u-1)],d),d!==a[l(g,y,u+1)]<0&&v(c[l(g-1,y-1,u)],c[l(g,y-1,u)],c[l(g,y,u)],c[l(g-1,y,u)],d)}return{pos:f,idx:m}}var Lr;function dy(){if(Lr)return Lr;let n=64,t=16,e=n/t,i=pn(5),s=[];for(let o=0;o<t*t*t;o++)s.push([i(),i(),i(),.45+.55*i(),i()]);let r=new Uint8Array(n*n*n*2);for(let o=0;o<n;o++)for(let a=0;a<n;a++)for(let l=0;l<n;l++){let c=(l+.5)/e,f=(a+.5)/e,m=(o+.5)/e,h=Math.floor(c),v=Math.floor(f),u=Math.floor(m),y=0,g=.5;for(let M=-1;M<2;M++)for(let b=-1;b<2;b++)for(let _=-1;_<2;_++){let T=s[(h+_+t)%t+t*((v+b+t)%t+t*((u+M+t)%t))],S=h+_+T[0]-c,p=v+b+T[1]-f,x=u+M+T[2]-m,E=Math.sqrt(S*S+p*p+x*x),w=T[3]*(1-Math.pow(E/.82,1.6));w>y&&(y=w,g=T[4])}let d=(l+n*(a+n*o))*2;r[d]=y*255,r[d+1]=g*255}return Lr=new pr(r,n,n,n),Object.assign(Lr,{format:Bi,type:Un,minFilter:Vn,magFilter:$e,wrapS:yi,wrapT:yi,wrapR:yi,generateMipmaps:!0,unpackAlignment:1}),Lr.needsUpdate=!0,Lr}var py=`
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
}`,my=`
precision highp sampler3D;
uniform sampler3D uFurT; uniform float uFreq, uN, uGlow, uSpike, uWhite; uniform vec3 uTipC;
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
  alb=mix(alb,vec3(.86,.89,.95)*ao*(.8+.3*s.g),uWhite*smoothstep(.03,.12,dot(vC,vec3(.33))));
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
}`,gy=`
varying vec3 vQ, vN, vP;
void main(){ vQ=normal; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,xy=`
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
}`,vy=`
attribute vec3 color; varying vec3 vC, vN, vP;
void main(){ vC=color; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,yy=`
uniform float uN; varying vec3 vC, vN, vP;
void main(){
  vec3 N=normalize(vN), V=normalize(cameraPosition-vP); vec3 vn3=(viewMatrix*vec4(N,0.)).xyz;
  vec3 c=lit(vC,N,uN,vec2(1.),1.,.4)+vC*.3;
  float g=smoothstep(.42,.22,length(vn3.xy-vec2(-.22,.48)));
  c+=mix(vec3(1.),vec3(.7,.85,1.2),uN)*g*.62*step(vC.r,.06);
  c+=pow(1.-max(dot(N,V),0.),3.)*mix(vec3(.3),vec3(.15,.22,.45),uN);
  gl_FragColor=fin(fogged(c,vP,uN,.5));
}`,iu={v:16},Wd=[],Xd=n=>{let t=Math.max(4,Math.round(Math.min(iu.v,n.userData.max)*(n.userData.lod??1)));if(n.geometry.instanceCount===t&&n.userData.set)return;n.userData.set=1,n.geometry.instanceCount=t;let e=n.geometry.attributes.aShell;for(let i=0;i<t;i++)e.array[i]=i/(t-1)*.97;e.needsUpdate=!0};function qd(n){iu.v=n,Wd.forEach(Xd)}function Yd(n,t){n.userData.lod!==t&&(n.userData.lod=t,Xd(n))}function Nr(n){let{pos:t,idx:e}=fy(n.prims,n.lo,n.hi,n.cell),i=t.length/3,s=[],r=[],o=[],a=[],l=[];for(let b=0;b<i;b++){let _=t[b*3],T=t[b*3+1],S=t[b*3+2],p=Vd(n.prims,_,T,S);s.push(p.x,p.y,p.z);let x=n.paint(_,T,S,p);r.push(x.c.r,x.c.g,x.c.b);let E=$(...x.comb);E.addScaledVector(p,-E.dot(p)*.85),o.push(E.x,E.y,E.z,x.len);let w={};for(let L of n.prims){let U=Math.max(Hd(L,_,T,S),0),k=Math.exp(-U*(L.wk||16));w[L.b]=Math.max(w[L.b]||0,k)}let R=Object.entries(w).sort((L,U)=>U[1]-L[1]).slice(0,4);for(;R.length<4;)R.push([0,0]);let P=R.reduce((L,U)=>L+U[1],0);R.forEach(L=>{a.push(+L[0]),l.push(L[1]/P)})}for(let b of n.extra||[]){let _=t.length/3;t.push(...b.pos),s.push(...b.nor),r.push(...b.col),o.push(...b.fur);for(let T=0;T<b.pos.length/3;T++)a.push(b.bone,0,0,0),l.push(1,0,0,0);b.idx.forEach(T=>e.push(T+_))}let c=new Si,f=(b,_)=>new vn(new Float32Array(b),_);c.setAttribute("position",f(t,3)),c.setAttribute("normal",f(s,3)),c.setAttribute("color",f(r,3)),c.setAttribute("aFur",f(o,4)),c.setAttribute("skinIndex",new vn(new Uint16Array(a),4)),c.setAttribute("skinWeight",f(l,4)),c.setIndex(e);let m=n.shells||16,h=Math.min(m,iu.v),v=new Float32Array(m);for(let b=0;b<h;b++)v[b]=b/(h-1)*.97;c.setAttribute("aShell",new Bn(v,1)),c.instanceCount=h;let u={value:0},y=ke({v:py,f:my,a2c:!0,u:{uFurT:{value:dy()},uFreq:{value:n.freq||2.6},uSpike:{value:n.spike||1},uN:u,uGlow:{value:0},uWhite:{value:0},uLag:{value:$()},uFluff:{value:1},uTipC:{value:n.tip||new Le(0,0,0)}}}),g=new co(c,y);g.frustumCulled=!1,g.userData.max=m;let d=n.joints.map(b=>{let _=new vr;return _.name=b.n,_}),M={};return n.joints.forEach((b,_)=>{let T=d[_],S=b.parent===void 0?null:n.joints[b.parent];T.position.set(b.p[0]-(S?S.p[0]:0),b.p[1]-(S?S.p[1]:0),b.p[2]-(S?S.p[2]:0)),T.userData.o=T.position.clone(),(S?d[b.parent]:g).add(T),M[b.n]=T}),g.updateMatrixWorld(!0),g.bind(new ho(d)),Wd.push(g),{mesh:g,bones:M,joints:n.joints,uN:u,mat:y}}function lc(n,t,e,i,s,r=.66){let o=ke({v:gy,f:xy,u:{uIrisA:{value:t},uIrisB:{value:e},uLidC:{value:i},uLook:{value:new Wt},uLid:{value:0},uJoy:{value:0},uPup:{value:r},uN:s}});return new ie(new We(n,28,20),o)}function Xs(n,t,e){let i=n.attributes.position.count,s=new Float32Array(i*3);for(let r=0;r<i;r++)s.set([t.r,t.g,t.b],r*3);return n.setAttribute("color",new vn(s,3)),new ie(n,ke({v:vy,f:yy,u:{uN:e}}))}function Dr(n,t,e,i=.004){let s=t.map(([r,o])=>{let a=2.2;for(let l=0;l<80;l++){let c=On(n,r,o,a);if(c<.001)break;a-=c*.8}return $(r,o,a+i)});return new bi(new zi(s),t.length*5,e,6)}function Fr({at:n,h:t,w:e,tilt:i,yaw:s,roll:r,back:o,inner:a,bone:l,fur:c,thick:f=.035,cup:m=.5,tipW:h=.16}){let v=new be().makeRotationFromEuler(new kn(i,s,r,"YZX")).setPosition(...n),u=16,y=14,g={pos:[],nor:[],col:[],fur:[],idx:[],bone:l},d=b=>e*(Math.pow(Math.sin(Math.PI*Bt(.17+b*.83)),.72)*(1-.22*b)+h*0)*(b>.97?.75:1),M=(b,_,T)=>{let S=_*Math.PI/2*.98,p=Math.sin(S)*d(b),x=Math.cos(S),E=-m*e*x*(1-.55*b)*(.55+.45*Math.sin(Math.PI*Math.min(1,b+.25)));return $(p,b*t-.02,E*1+(T?-f*x:f*0)+b*b*t*.08)};for(let b of[0,1]){let _=g.pos.length/3;for(let T=0;T<=u;T++)for(let S=0;S<=y;S++){let p=T/u,x=S/y*2-1,E=.01,w=M(p,x,b),R=M(Math.min(1,p+E),x,b).sub(M(Math.max(0,p-E),x,b)),P=M(p,Math.min(1,x+E),b).sub(M(p,Math.max(-1,x-E),b)),L=R.cross(P).normalize();L.lengthSq()<.5&&L.set(0,1,0),L.z>0==!!b&&L.negate(),w.applyMatrix4(v),L.transformDirection(v);let U=Math.max(Math.abs(x),Et(.86,1,p)),k=b?o:a,V=b?1-.3*Et(.9,1,U):0,A=b?1:.8+.2*Et(.1,.9,p)*(1-.25*(1-Math.abs(x))),F=$(0,1,-.3).transformDirection(v);g.pos.push(w.x,w.y,w.z),g.nor.push(L.x,L.y,L.z),g.col.push(k.r*A,k.g*A,k.b*A),g.fur.push(F.x*.9,F.y*.9,F.z*.9,b?c*V:.003)}for(let T=0;T<u;T++)for(let S=0;S<y;S++){let p=_+T*(y+1)+S,x=p+1,E=p+y+1,w=E+1;b?g.idx.push(p,E,x,x,E,w):g.idx.push(p,x,E,x,w,E)}}return g}var Gd=[{n:"hips",p:[0,.5,-.36]},{n:"chest",parent:0,p:[0,.56,.06]},{n:"head",parent:1,p:[0,.8,.16]},{n:"fl",parent:1,p:[.165,.42,.15]},{n:"fr",parent:1,p:[-.165,.42,.15]},{n:"hl",parent:0,p:[.175,.4,-.4]},{n:"hr",parent:0,p:[-.175,.4,-.4]},{n:"t1",parent:0,p:[0,.56,-.6]},{n:"t2",parent:7,p:[0,.64,-.8]},{n:"t3",parent:8,p:[0,.76,-.98]},{n:"t4",parent:9,p:[0,.92,-1.1]},{n:"el",parent:2,p:[.31,1.36,.1]},{n:"er",parent:2,p:[-.31,1.36,.1]}],Zd=[{b:0,e:[0,.5,-.38],r:[.285,.285,.31],k:.1},{b:1,e:[0,.56,.02],r:[.265,.29,.3],k:.22},{b:1,p:[0,.6,.08],q:[0,.82,.17],r1:.24,r2:.23,k:.14},...[1,-1].flatMap(n=>[{b:n>0?3:4,p:[.165*n,.42,.15],q:[.17*n,.16,.16],r1:.135,r2:.125,k:.08},{b:n>0?3:4,e:[.172*n,.105,.205],r:[.142,.105,.175],k:.07},{b:n>0?5:6,p:[.17*n,.42,-.42],q:[.18*n,.16,-.42],r1:.16,r2:.13,k:.08},{b:n>0?5:6,e:[.182*n,.105,-.375],r:[.142,.105,.175],k:.07}]),{b:7,p:[0,.54,-.6],q:[0,.64,-.8],r1:.105,r2:.13,k:.08},{b:8,p:[0,.64,-.8],q:[0,.76,-.98],r1:.13,r2:.155,k:.06},{b:9,p:[0,.76,-.98],q:[0,.92,-1.1],r1:.155,r2:.14,k:.06},{b:10,p:[0,.92,-1.1],q:[0,1.1,-1.14],r1:.14,r2:.055,k:.06},{b:2,e:[0,1.13,.24],r:[.485,.425,.43],k:.06,wk:30},{b:2,e:[.23,.955,.3],r:[.265,.215,.29],k:.12,wk:30},{b:2,e:[-.23,.955,.3],r:[.265,.215,.29],k:.12,wk:30},{b:2,e:[0,.945,.645],r:[.15,.11,.205],k:.09,wk:30}],qo=Zd.slice(-4),qs={x:.218,y:1.115,z:.54,r:.158},_y={paavo:{fur:16743700,deep:16015882,pale:16774114,inner:16771548,muzz:16747298,irisA:16761402,irisB:10115592,tail:15885322},pomppu:{fur:5941488,deep:3112920,pale:16777215,inner:2848968,muzz:4954342,irisA:16762070,irisB:12159704,tail:4888808}};function My(n){let t=Object.fromEntries(Object.entries(n).map(([i,s])=>[i,Ct(s)])),e=Ct(1512218);return(i,s,r,o)=>{let a=Ie(i*21+3,s*21+r*17)*.022,l=t.fur.clone(),c=.062,f=[0,-.55,-.55],m=Math.abs(i);if(On(qo,i,s,r)<.012&&s>.74){let h=.985+m*.3-Math.max(0,r-.35)*.02,v=Et(h+.03,h-.03,s+a);r<.02&&(v*=Et(-.16,.02,r+a));let u=Et(.155,.115,m+a*.5)*Et(.945,.975,s+a*.4)*Et(.3,.5,r);l.lerp(t.deep,Et(.3,.05,Math.hypot(m-.05,s-1.17,r-.62))*.55),l.lerp(t.pale,v),l.lerp(t.muzz,u);let y=Et(.6,.7,r);c=xt(.058,.014,Math.max(y,Et(.22,.165,Math.hypot(m-qs.x,s-qs.y)+(r<.3?1:0))*.8)),c+=.03*v*(1-y)*Et(.12,.34,m),f=[i*1.4,.15-.75*v-.3,-.75+.35*v],s>1.38&&(f=[i*.8,.25,-.8])}else{let h=Et(.155,.115,m+a)*Et(.02,.2,r+(s-.5)*.4)*Et(-.1,.3,o.z)+Et(.12,.06,m+a)*Et(-.2,-.6,o.y)*Et(-.4,-.2,r);if(l.lerp(t.pale,Bt(h)),h>.5&&(c=.075),r<-.62){let v=Et(.965,1,s+a*1.2-(r+1.1)*.15);l.copy(t.tail).lerp(t.pale,v),c=.085,f=[0,.7,-.35]}else if(s<.42){let v=Et(.285,.255,s+a);l.lerp(e,v),c=xt(c,.045,v),f=[0,-.8,-.1]}}return l.multiplyScalar(.94+Ie(i*6,s*6+r*5)*.08),{c:l,len:c,comb:f}}}var by=n=>{let t=2;for(let e=0;e<90;e++)t-=On(qo,qs.x,qs.y,t)*.7;return $(qs.x*n,qs.y,t-.035)},Ur=class{constructor(t){this.kind=t;let e=_y[t],i=h=>Ct(h),s=i(1380890),r=h=>Fr({at:[.27*h,1.36,.13],h:.62,w:.245,tilt:-.12,yaw:.26*h,roll:-.47*h,back:s,inner:i(e.inner),bone:h>0?11:12,fur:.05}),o=this.p=Nr({joints:Gd,prims:Zd,lo:[-.62,-.06,-1.34],hi:[.62,1.66,.98],cell:.043,paint:My(e),extra:[r(1),r(-1)],freq:3.1,shells:18});this.g=new ze,this.g.add(o.mesh),this.b=o.bones,this.uN=o.uN;let a=this.b.head,l=Gd[2].p,c=h=>(h.position.sub($(...l)),a.add(h),h);this.eyes=[1,-1].map(h=>{let v=lc(qs.r,i(e.irisA),i(e.irisB),i(e.fur),o.uN,.74);return v.position.copy(by(h)),v.rotation.set(-.06,.34*h,0),v.scale.set(1,1.03,.74),c(v)});let f=Xs(new We(.058,18,14),i(789004),o.uN);f.scale.set(1.18,.86,.8),f.position.set(0,.985,.838),c(f);let m=[Dr(qo,[[0,.952],[0,.925],[0,.902]],.0075),Dr(qo,[[0,.902],[.022,.882],[.055,.878],[.088,.896],[.104,.922]],.0075),Dr(qo,[[0,.902],[-.022,.882],[-.055,.878],[-.088,.896],[-.104,.922]],.0075)];for(let h of[1,-1])for(let[v,u,y]of[[.02,.42,.02],[-.02,.46,-.08],[-.055,.38,-.17]])m.push(new bi(new Qi($(.128*h,.945+v*.5,.7),$((.128+u*.5)*h,.955+v+y*.1,.72),$((.128+u)*h,.945+v+y,.6)),9,.0038,4));m.forEach(h=>c(Xs(h,i(657418),o.uN))),this.pos=$(),this.vel=$(),this.yaw=0,this.speed=0,this.phase=0,this.pose="stand",this.P={},this.t=Math.random()*9,this.sp={earL:new zn(160,11),earR:new zn(150,10),tail:new zn(60,7),tailY:new zn(50,6),sq:new zn(240,15),nod:new zn(120,13),roll:new zn(80,10)},this.blink=2,this.lid=0,this.joy=0,this.look=$(0,0,0),this.lookW=0,this.hop=0,this.act=null,this.wag=0,this.happy=0,this.earTwitch=0,this.pyaw=0,this.lag=$(),this.swim=this.swimW=0,this.skate=this.skateW=0,this.tumble=0,this.pitch=this.pitchW=0,this.lean=this.leanW=0,this.lift=0}set(t){this.pose=t}play(t,e,i){this.act={n:t,t:0,d:e,cb:i}}target(){let t=this.pose;return t==="sit"?{hp:-.56,hy:-.215,cp:-.1,hd:.6,fl:.66,hl:-.72,hz:0,fs:1.17,tl:-.45,tb:0,ly:0}:t==="flop"?{hp:0,hy:-.3,cp:0,hd:-.1,fl:-1.45,hl:1.45,hz:0,fs:1.05,tl:.2,tb:0,ly:-.02}:t==="ride"?{hp:-.5,hy:-.235,cp:-.06,hd:.52,fl:-.62,hl:-1.35,hz:0,fs:1,tl:-.2,tb:0,ly:0}:t==="lie"?{hp:-.05,hy:-.235,cp:.02,hd:-.02,fl:-1.15,hl:-1.05,hz:0,fs:1,tl:-.55,tb:1,ly:-.02}:t==="sleep"?{hp:0,hy:-.24,cp:.1,hd:.3,fl:-1.2,hl:-1.1,hz:0,fs:1,tl:-.5,tb:1.5,ly:-.05}:{hp:0,hy:0,cp:0,hd:0,fl:0,hl:0,hz:0,fs:1,tl:0,tb:0,ly:0}}at(t,e=$()){return t==="mouth"?this.b.head.localToWorld(e.set(0,.1,.8)):t==="top"?this.b.head.localToWorld(e.set(0,.78,-.04)):this.b.chest.localToWorld(e.set(0,.45,-.2))}update(t,e){this.t+=t;let i=this.t,s=this.target(),r=this.P,o=this.b,a=this.sp;for(let nt in s)r[nt]=r[nt]===void 0?s[nt]:ne(r[nt],s[nt],7.5,t);let l=this.speed,c=Et(.05,.6,l),f=this.kind==="pomppu";this.phase+=l*t*(f?4.1:5.4);let m=this.phase,h=Math.sin,v=Et(2.2,4.4,l),u=0,y=0,g,d,M,b,_=0,T=0;if(f)u=Math.max(0,h(m))*(.1+.14*v)*c,y=(h(m)*.1-.05)*c,_=Math.cos(m)*-.17*c,g=h(m+.5)*.75*c,d=h(m+.25)*.75*c,M=h(m+2.9)*.75*c,b=h(m+3.15)*.75*c;else{let nt=.55+.25*v;g=h(m)*nt*c,d=h(m+Math.PI)*nt*c,M=h(m+Math.PI+.3)*nt*c,b=h(m+.3)*nt*c,u=Math.abs(h(m))*(.045+.05*v)*c,y=h(m*2+1)*.025*c,_=h(m*2)*.035*c,T=h(m)*.05*c}let S=this.swimW=ne(this.swimW,this.swim,7,t),p=this.skateW=ne(this.skateW,this.skate,5,t);if(S>.01){let nt=i*(5+l*1.6),H=.35+.4*c;u=xt(u,0,S),y=xt(y,0,S),_=xt(_,-.1+h(i*2.1)*.03,S),T=xt(T,h(nt*.5)*.05,S),g=xt(g,-.5+h(nt)*H,S),d=xt(d,-.5+h(nt+Math.PI)*H,S),M=xt(M,.4+h(nt+1)*H,S),b=xt(b,.4+h(nt+4)*H,S)}if(p>.01){let nt=i*3.4,H=.55*Et(.6,3,l)*(this.glide?1:.25);u=xt(u,0,p),y=xt(y,0,p),_=xt(_,.05*c,p),T=xt(T,h(nt)*.1*H,p),g=xt(g,h(nt)*H*.7-.1,p),d=xt(d,-h(nt)*H*.7-.1,p),M=xt(M,-h(nt)*H,p),b=xt(b,h(nt)*H,p)}let x=h(i*1.9+(f?1:0)),E=0,w=0,R=0,P=0,L=0,U=0,k=0,V=0,A=0,F=0,B=0,j=this.happy>0?1:0,st=0,ot=this.act;if(ot){ot.t+=t;let nt=Bt(ot.t/ot.d),H=h(Math.PI*nt);ot.n==="hop"&&(A=4*nt*(1-nt)*(ot.h||.55),y+=nt<.12||nt>.9?-.1:.07,E=-.25*H,L=-.5*H),ot.n==="spin"&&(V=nt*nt*(3-2*nt)*qt,A=4*nt*(1-nt)*.5,j=1),ot.n==="shake"&&(k=h(ot.t*42)*H,R=h(ot.t*42+.6)*.35*H,B=.9),ot.n==="dig"&&(st=Et(0,.2,nt)*Et(1,.85,nt),U=h(ot.t*26)*st),ot.n==="sniff"&&(st=.85*Et(0,.15,nt)*Et(1,.8,nt),E=h(ot.t*14)*.05,w=h(ot.t*2.6)*.4*st),ot.n==="listen"&&(R=.34*Et(0,.2,nt)*Et(1,.8,nt),L=-.25*H,B=.75*H),ot.n==="yawn"&&(E=-.42*H,B=1.15*H,L=.35*H),ot.n==="throw"&&(E=nt<.45?Et(0,.45,nt)*-.55:xt(-.55,.45,Et(.45,.62,nt))*Et(1,.7,nt),L=-.3*H,y+=nt>.45&&nt<.7?.1:-.03),ot.n==="blow"&&(E=-.16*H,j=0,L=.2*H),ot.n==="fan"&&(g=d=h(ot.t*9)*.45*H,M=b=-h(ot.t*9)*.45*H,R=h(ot.t*4.5)*.12*H,j=1),ot.n==="twirl"&&(V=nt*nt*(3-2*nt)*qt*3,L=-.5*H,j=1),ot.n==="nod"&&(E=h(nt*qt*2)*.16*H),ot.n==="no"&&(w=h(nt*qt*2)*.3*H),nt>=1&&(this.act=null,ot.cb&&ot.cb())}this.happy=Math.max(0,this.happy-t),this.wag=Math.max(0,this.wag-t),(this.pose==="sleep"||this.shut)&&(B=1);let Pt=0,tt=0,St=this.lookW;if(St>.01){let nt=this.look.x-this.pos.x,H=this.look.z-this.pos.z,ft=this.look.y-(this.pos.y+1.05),gt=Math.hypot(nt,H);Pt=Bt(ri(Math.atan2(nt,H)-this.yaw),-1.15,1.15)*St,tt=Bt(-Math.atan2(ft,gt),-.6,.5)*St}Pt+=h(i*.53)*.1*(1-c)+h(i*.31+2)*.08*(1-c),this.hy=ne(this.hy||0,Pt,6,t),this.hp=ne(this.hp||0,tt,6,t);let zt=ri(this.yaw-this.pyaw)/Math.max(t,.001);this.pyaw=this.yaw;let Nt=a.sq.step(y,t),mt=this.g;mt.position.set(this.pos.x,this.pos.y+u+A+this.hop,this.pos.z);let W=this.pitchW=ne(this.pitchW,this.pitch,8,t),ut=this.leanW=ne(this.leanW,this.lean,6,t),K=this.tumble+W;if(mt.rotation.set(K,this.yaw+V,ut,"YXZ"),this.tumble){let H=-Math.sin(this.tumble)*.62;mt.position.x+=Math.sin(this.yaw)*H,mt.position.z+=Math.cos(this.yaw)*H,mt.position.y+=.62*(1-Math.cos(this.tumble))}let ht=1+Nt,z=1-Nt*.55;mt.scale.set(this.sc*z,this.sc*ht,this.sc*z);let N=nt=>o[nt].userData.o;o.hips.position.set(0,N("hips").y+r.hy-st*.02,N("hips").z+r.hz),o.hips.rotation.set(r.hp+_+st*.22,k*.1,T+k*.22),o.chest.rotation.set(r.cp+x*.012+st*.2,0,-T*.5-k*.4),o.chest.scale.setScalar(1+x*.012);let J=a.nod.step(-u*1.2-_*.8,t);o.head.rotation.set(r.hd+J+E+this.hp+st*.55,this.hy+w,R+a.roll.step(Bt(-zt*.035,-.25,.25),t),"YXZ"),o.head.position.copy(N("head")),o.head.position.y+=r.ly*2-st*.06,o.head.position.z+=st*.12;let X=(nt,H,ft,gt)=>{o[nt].rotation.set(H,0,gt),o[nt].scale.set(1,ft,1)};X("fl",r.fl+g+Math.max(0,U)*-1.1-st*.42,r.fs,0),X("fr",r.fr0||r.fl+d+Math.max(0,-U)*-1.1-st*.42,r.fs,0),X("hl",r.hl+M-st*.2,1,r.hl*-.16),X("hr",r.hl+b-st*.2,1,r.hl*.16);let pt=this.wag>0||this.happy>0?h(i*13)*.55:h(i*1.6)*.16+h(m)*.14*c,Mt=a.tailY.step(pt-Bt(zt*.05,-.6,.6)+r.tb,t),wt=a.tail.step(-u*1.6+A*-1.1+r.tl-v*.28*c,t);o.t1.rotation.set(-wt*.7,Mt*.45,0),o.t2.rotation.set(-wt*.3+h(i*1.4)*.04,Mt*.35,0),o.t3.rotation.set(-wt*.1,Mt*.35,0),o.t4.rotation.set(h(i*1.2)*.06,Mt*.3,0),(this.earTwitch-=t)<-et(2,6)&&(this.earTwitch=.16);let Dt=this.earTwitch>0?h(this.earTwitch/.16*Math.PI)*.32:0,Ft=-v*.3*c+L;o.el.rotation.set(a.earL.step(Ft-u*1.4-A*.5,t),0,Dt-Pt*.06),o.er.rotation.set(a.earR.step(Ft-u*1.3-A*.5,t),0,-Pt*.06),(this.blink-=t)<0&&(this.blink=Math.random()<.2?.28:et(1.8,5.2));let q=this.blink<.13?1:0;this.lid=ne(this.lid,Math.max(B,q*1.05),q?38:16,t),this.joy=ne(this.joy,j,12,t);let Y=Math.floor(i*.7),I=Ie(Y,3)*.16*(1-St*.6),rt=Ie(Y,9)*.1;this.eyes.forEach((nt,H)=>{let ft=nt.material.uniforms;ft.uLid.value=Math.min(1,this.lid),ft.uJoy.value=this.joy,ft.uLook.value.x=ne(ft.uLook.value.x,Bt(Pt*.12+I-(H?-.1:.1),-.3,.3),18,t),ft.uLook.value.y=ne(ft.uLook.value.y,Bt(-this.hp*.15+rt,-.2,.2),18,t)});let ct=this.p.mat.uniforms.uLag.value;ct.x=ne(ct.x,-this.vel.x*.22,9,t),ct.z=ne(ct.z,-this.vel.z*.22,9,t),ct.y=ne(ct.y,-(u*2+A),9,t)}};Ur.prototype.sc=.92;var Sy=(n,t)=>{let e=(n-Xt.sit.x)/1.42,i=(t-Xt.sit.z)/1.42,s=Math.sqrt(e*e+i*i);return s<1?.4*Math.sqrt(1-s*s*s*s):0},su=(n,t,e=oi(n,fe,t))=>{let i=nn(n,t);return i<.02?0:e>.5?2:i>.4?1:0},Ms=(n,t,e)=>{let i=kt(n,t)+(n<100?Sy(n,t):0);if(n>100||i>fe)return i;let s=su(n,t,e);return s===2?fe:s===1?fe-.56:Math.max(i,fe-.56)};function Ys(n,t,e,i,s=8){let r=n.rad||.5;for(let c of _s(n.pos.x,n.pos.z)){if(n.climb&&c.climb)continue;let f=n.pos.x-c.x,m=n.pos.z-c.z,h=Math.sqrt(f*f+m*m)||.01,v=h-c.r-r;if(v>.7)continue;let u=f/h,y=m/h,g=t*u+e*y;if(g<0){let d=Et(.7,0,v),M=Math.sign(t*-y+e*u)||1;t-=u*g*d,e-=y*g*d,t+=-y*M*-g*d*.9,e+=u*M*-g*d*.9}if(v<0){n.pos.x-=u*v,n.pos.z-=y*v;let d=n.vel.x*u+n.vel.z*y;d<0&&(n.vel.x-=u*d*1.3,n.vel.z-=y*d*1.3)}}n.vel.x=ne(n.vel.x,t,s,i),n.vel.z=ne(n.vel.z,e,s,i);let o=n.pos.x+n.vel.x*i,a=n.pos.z+n.vel.z*i,l=li(o,a);if(l)l.keep&&([o,a]=l.keep(o,a,r));else{let c=kt(n.pos.x,n.pos.z),f=kt(o,a)-c,m=Math.hypot(o-n.pos.x,a-n.pos.z);if(f>m*1.2+.002&&c>fe-.3){let y=kt(o+.4,a)-kt(o-.4,a),g=kt(o,a+.4)-kt(o,a-.4),d=Math.hypot(y,g)||1,M=(n.vel.x*y+n.vel.z*g)/d;M>0&&(n.vel.x-=y/d*M*1.05,n.vel.z-=g/d*M*1.05,o=n.pos.x+n.vel.x*i,a=n.pos.z+n.vel.z*i,kt(o,a)-c>m*1.5+.004&&(o=n.pos.x,a=n.pos.z))}let h=Ai(o,a);h>1&&(o=xt(o,o/h,.9),a=-5+(a+5)/h);let v=Pn(o,a)+7;v<0&&(o+=v)}n.pos.x=o,n.pos.z=a,n.speed=Math.sqrt(n.vel.x*n.vel.x+n.vel.z*n.vel.z)}function Jd(n,t,e,i,s,r=.12,o=9,a=8){let l=t-n.pos.x,c=e-n.pos.z,f=Math.sqrt(l*l+c*c),m=0,h=0;if(f>r){let v=Math.min(i,f*3.2+.25);m=l/f*v,h=c/f*v}return Ys(n,m,h,s,a),n.speed>.25&&(n.yaw=Re(n.yaw,Math.atan2(n.vel.x,n.vel.z),o,s)),f<=r+.04}function cc(n,t,e){let i=t===n.lead?n.season:void 0,s=t.pos.x>100&&li(t.pos.x,t.pos.z),r=s&&s.skate&&n.season>.5?2:su(t.pos.x,t.pos.z,i),o=Ms(t.pos.x,t.pos.z,i),a=t.medium;if(t.medium=r,t.swim=r===1?1:0,t.skate=r===2?1:0,t.lean=r===2?Bt(-(t.turn||0)*.1,-.35,.35):0,o<t.pos.y-.5&&r!==1?(t.fall=(t.fall||0)+22*e,t.pos.y=Math.max(o,t.pos.y-t.fall*e)):o<t.pos.y-.25?(t.fall=(t.fall||0)+16*e,t.pos.y=Math.max(o,t.pos.y-t.fall*e)):(t.fall=0,t.pos.y=ne(t.pos.y,o,r===1?5:14,e)),r===1&&a!==void 0&&a!==1&&(n.splash(t.pos.x,t.pos.z,1),t.fall=1.5,t.pos.y-=.1),a===1&&r!==1&&t.pos.x<100&&(t.dry=.7),t.dry>0&&t.speed<1.2&&(t.dry-=e)<=0&&!t.act){t.play("shake",.9),n.snd("shake");for(let l=0;l<16;l++)n.F.put({t:n.F.T.drop,p:t.pos.clone().add($(et(-.4,.4),et(.4,1.2),et(-.4,.4))),v:$(et(-2.4,2.4),et(.6,2.4),et(-2.4,2.4)),g:-7,s:et(.03,.06),c:n.C.drop,life:.8,add:.3})}if(r===1&&(t.rp=(t.rp||0)-e*(1+t.speed),t.rp<0&&(t.rp=1.25,n.W.ripple(t.pos.x,t.pos.z,.3+.16*t.speed),t.speed>1&&n.snd("swim"))),r===0&&t.pos.x<100){let c=Math.sin(t.yaw),f=Math.cos(t.yaw);t.pitch=Bt(-Math.atan2(kt(t.pos.x+c*.55,t.pos.z+f*.55)-kt(t.pos.x-c*.55,t.pos.z-f*.55),2*.55),-.55,.55)}else t.pitch=0}function $d(n,t){let e=n.lead,i=n.mate,s=n.joy,r=e.medium===2,o=e.medium===1,a=li(e.pos.x,e.pos.z);if(!n.swap){let l=0,c=0,f=a?3.2:r?6.6:o?2.9:5;if(s.on){let v=Math.sin(n.camYaw),u=Math.cos(n.camYaw),y=xt(1.1,f,Et(.12,1,s.m));l=(u*s.x+v*s.y)/(s.m||1)*y,c=(-v*s.x+u*s.y)/(s.m||1)*y,n.goal=null,n.idle=0,e.set("stand")}else if(n.goal){let v=n.goal.x-e.pos.x,u=n.goal.z-e.pos.z,y=Math.hypot(v,u),g=n.goal.stop??.2;if(e.set("stand"),n.idle=0,n.stuck=e.speed<.35?(n.stuck||0)+t:0,y<g+(r?.5:0)||n.stuck>1){let d=n.goal;n.goal=null,d.then&&y<g+1.6&&d.then()}else{let d=Math.min(y>4||n.goal.run?f*.92:f*.62,y*3+.3);l=v/y*d,c=u/y*d}}else n.idle+=t;let m=Math.hypot(l,c),h=e.yaw;Ys(e,l,c,t,r?m>.1?1.5:.55:o?2.8:9),e.glide=m>.1,m>.2?e.yaw=Re(e.yaw,Math.atan2(l,c),r?5:10,t):e.speed>.4&&!r&&(e.yaw=Re(e.yaw,Math.atan2(e.vel.x,e.vel.z),8,t)),e.turn=ne(e.turn||0,(e.yaw-h)/Math.max(t,.001),6,t)}if(n.swap!==i&&!i.free){let l=Math.sin(n.camYaw),c=Math.cos(n.camYaw),f=Et(.4,2.5,e.speed),m=n.side||=1,h,v;if(n.spot)h=n.spot.x,v=n.spot.z;else{let b=xt(1.75,1.35,f);h=e.pos.x+c*m*b-Math.sin(e.yaw)*1.25*f+l*.2,v=e.pos.z-l*m*b-Math.cos(e.yaw)*1.25*f+c*.2,a&&a.keep&&([h,v]=a.keep(h,v,.6))}let u=h-i.pos.x,y=v-i.pos.z,g=Math.hypot(u,y),d=i.medium===2,M=i.yaw;if(n.mw=g>(i.speed>.3?.25:.7),i.glide=n.mw,n.mw){i.set("stand");let b=Bt(g*2.1,1.2,d?7.4:i.medium===1?3.6:6);Ys(i,u/g*b,y/g*b,t,d?2.6:i.medium===1?3.4:8),i.speed>.3&&(i.yaw=Re(i.yaw,Math.atan2(i.vel.x,i.vel.z),8,t))}else Ys(i,0,0,t,d?1.6:8);if(i.turn=ne(i.turn||0,(i.yaw-M)/Math.max(t,.001),6,t),n.far=g>9||g>3&&i.speed<.5?(n.far||0)+t:0,n.far>2.2&&!n.spot){n.far=0;let b=n.free(e.pos.x+l*2.2,e.pos.z+c*2.2);i.pos.x=b[0],i.pos.z=b[1],i.pos.y=Ms(b[0],b[1]),i.medium=void 0,i.play("hop",.5),n.F.burst(n.F.T.puff,i.pos.clone().setY(i.pos.y+.4),8,{c:[16777215],s:.3,sp:1.4,up:1,life:.7,add:.2,a:.5})}}if(!n.swap&&!i.free){let l=i.pos.x-e.pos.x,c=i.pos.z-e.pos.z,f=Math.hypot(l,c)||.01;if(f<1.05){let m=(1.05-f)*.7;i.pos.x+=l/f*m,i.pos.z+=c/f*m}}cc(n,e,t),i.free||cc(n,i,t)}var Gs=class{constructor(t,e){Object.assign(this,{c:t,st:"asleep",t:0,busy:!1,step:null,prog:null,zz:0,wakeIn:.6},e);let i=e.home;t.pos.set(i.x,kt(i.x,i.z)+(i.y||0),i.z),t.yaw=t.pyaw=i.yaw,t.rad||=.32}right(){let t=this.c.pos,e=i=>this.likes==="both"||(this.likes==="summer"?i<.5:i>.5);return e(Id(t.x,t.y+.3,t.z))||e(oi(t.x,t.y+.3,t.z))}get awake(){return this.st==="awake"||this.st==="late"||this.st==="tired"}go(t){this.st=t,this.t=0}run(t){let e=this.c;if(!this.step){let r=this.prog.next();if(r.done){this.prog=null;return}this.step={...r.value,t:0},this.step.act&&e.play(this.step.act,this.step.d||1),this.step.on&&this.step.on()}let i=this.step;i.t+=t;let s;i.go?(s=Jd(e,i.go[0],i.go[1],i.v||this.speed,t,.15),i.t>(i.max||9)&&(s=!0)):(this.still(t),i.face!==void 0&&(e.yaw=Re(e.yaw,i.face,5,t)),s=i.t>(i.act?i.d||1:i.wait||0)),s&&(this.step=null,i.end&&i.end())}still(t){Ys(this.c,0,0,t)}then(t){this.prog=t,this.step=null}update(t){let e=this.c,i=this.G,s=this.right(),r=this.home;this.t+=t;let o=i.lead,a=Math.min(Math.hypot(o.pos.x-e.pos.x,o.pos.z-e.pos.z),Math.hypot(i.mate.pos.x-e.pos.x,i.mate.pos.z-e.pos.z));if(this.near=a,a>34&&!this.always){s!==this.awake&&this.t>6&&(this.go(s?"awake":"asleep"),this.prog=this.step=null,e.set(s?"stand":"sleep"),s||(e.pos.x=r.x,e.pos.z=r.z)),e.g.visible=!1;return}e.g.visible=i.inView(e.pos,1),Yd(e.p.mesh,a>16?.3:a>8?.55:a>4?.8:1),e.lookW=ne(e.lookW,this.awake&&a<4.5?1:0,5,t),e.look.set(o.pos.x,o.pos.y+.9,o.pos.z),e.drowsy=ne(e.drowsy,this.awake&&this.likes!=="both"&&i.season>.5==(this.likes==="summer")?1:0,2,t),this.awake?this.st==="tired"?(s?(this.turn=(this.turn||0)+t,this.turn>2.2&&(this.turn=0,this.prog=this.step=null,e.play("huh",1.1),i.emote(e,"huh",1.8),this.go("awake"),this.pause=2.2)):this.turn=0,this.st==="tired"&&(this.yawn>0?(this.yawn-=t,this.still(t)):Jd(e,r.x,r.z,this.speed*.55,t,.16)||this.t>16?(this.go("settle"),e.set("sleep")):this.t>5.5&&!this.y2&&(this.y2=1,this.yawn=1.7,e.play("yawn",1.6),i.snd("yawn",this.voice)))):(this.pause=Math.max(0,(this.pause||0)-t),e.drowsy>.5&&!this.step&&(this.pause=.5),this.pause>0&&!this.step?(this.still(t),a<4&&(e.yaw=Re(e.yaw,Math.atan2(o.pos.x-e.pos.x,o.pos.z-e.pos.z),4,t))):(this.prog||=this.acts(this),this.run(t)),this.st==="awake"?s||(this.go("late"),this.wait=et(6.5,9)):s?this.go("awake"):this.t>this.wait&&!this.step&&(this.prog=null,this.go("tired"),this.turn=0,this.y2=0,this.yawn=1.8,e.play("yawn",1.7),i.snd("yawn",this.voice),i.emote(e,"zz",2))):this.st==="settle"?(this.still(t),e.yaw=Re(e.yaw,r.yaw,2.4,t),s&&this.t>.8?(e.set("stand"),e.play("huh",1),this.go("awake"),this.pause=1.4):this.t>3.4&&this.go("asleep")):this.st==="asleep"?(this.still(t),e.yaw=Re(e.yaw,r.yaw,3,t),this.wk=s?(this.wk||0)+t:0,(this.zz-=t)<0&&(this.zz=1.5,i.zzz(e,this.headUp||.6)),this.wk>this.wakeIn&&(this.wk=0,this.wakeIn=et(.5,.9),this.go("wake"),e.play("huh",.6))):this.st==="wake"&&(this.still(t),this.t>.6&&e.pose==="sleep"&&(e.set("stand"),e.play("stretch",1.15),i.snd("squeak",this.voice*1.4)),this.t>1.9&&(this.go("awake"),this.prog=null,this.pause=.5)),this.ly=ne(this.ly??(r.y||0),Math.hypot(e.pos.x-r.x,e.pos.z-r.z)<.7&&r.y||0,5,t);let l=su(e.pos.x,e.pos.z);e.pos.y=ne(e.pos.y,Ms(e.pos.x,e.pos.z)+this.ly+(l===1?this.float??.3:0),16,t),e.medium=l,e.uN.value=ne(e.uN.value,oi(e.pos.x,e.pos.y+.3,e.pos.z),9,t),e.update(t)}};function Kd(n,t){let e={p:$(),l:$(),f:50,k:3},i={p:$(),l:$(),f:50,k:3},s=0;return n.camYaw=0,n.camLift=0,n.setAspect=r=>{s=Et(1.35,.62,r),t.aspect=r,t.updateProjectionMatrix()},n.orbit=(r,o,a,l,c,f,m,h,v=1)=>{let u=Math.sin(c),y=Math.cos(c);return r.p.set(o+u*f,a+m,l+y*f),r.l.set(o-u*v,a+h,l-y*v),r},n.portrait=()=>s,r=>{var h,v;let o=n.lead.pos,a=n.mate.pos,l=i,c=li(o.x,o.z);if(l.k=3.4,n.started){if(!((h=n.act)!=null&&h.cam&&n.act.cam(l,r)!==!1))if(c)c.cam(l,o,a,s);else{let u=n.lead.speed,y=Math.atan2(n.lead.vel.x,n.lead.vel.z),g=ri(y-(n.camYaw+Math.PI));u>.8&&!n.swap&&!n.goal&&(n.camYaw+=Math.sin(g)*(Math.cos(g)>-.4?1.05:.28)*r*Bt(u/3.6));let d=.22*Et(7,4,Math.hypot(a.x-o.x,a.z-o.z)),M=xt(o.x,a.x,d)+n.lead.vel.x*.16,b=xt(o.z,a.z,d)+n.lead.vel.z*.16,_=xt(o.y,kt(M,b),.3);n.orbit(l,M,_,b,n.camYaw,xt(7.6,8.8,s),xt(3,3.7,s),xt(1.15,1.75,s),1.4),l.f=xt(40,55,s);for(let T of[.35,.65,1]){let S=xt(M,l.p.x,T),p=xt(b,l.p.z,T),x=kt(S,p)+(T===1?.9:.5),E=xt(_+1,l.p.y,T);x>E&&(l.p.y+=(x-E)/T)}}}else{let u=kt(Xt.sit.x,Xt.sit.z),y=he.uTime.value;n.orbit(l,Xt.sit.x,u,Xt.sit.z,n.titleYaw+Math.sin(y*.12)*.05,xt(5.4,7,s),xt(1.1,1.3,s),xt(1.6,2.35,s)),l.f=xt(38,48,s),l.k=8}e.k=ne(e.k,l.k,2.5,r);let f=1-Math.exp(-e.k*r);e.p.lerp(l.p,f),e.l.lerp(l.l,f),e.f=xt(e.f,l.f,f);let m=he.uTime.value;if(t.position.copy(e.p),t.position.y+=Math.sin(m*.29)*.03,n.shakeT>0&&(n.shakeT-=r,t.position.y+=Math.sin(m*60)*.05*n.shakeT),!c){let u=kt(t.position.x,t.position.z)+.55;t.position.y<u&&(t.position.y=u)}t.lookAt(e.l),Math.abs(t.fov-e.f)>.01&&(t.fov=e.f,t.updateProjectionMatrix()),he.uSee.value.set(o.x,o.y+.8,o.z,c||!n.started?0:((v=n.act)==null?void 0:v.see)||1.5),n.cutCam=()=>{e.k=1e4,e.cut=1},e.cut&&(e.cut=0,e.k=3)}}function jd(n,t,e){let i=new To,s=new Wt,r=$(),o=n.joy={on:!1,x:0,y:0,m:0},a=58,l=null,c=null;n.toScreen=u=>(r.copy(u).project(e),{x:(r.x*.5+.5)*innerWidth,y:(.5-r.y*.5)*innerHeight,z:r.z}),n.inView=(u,y=.6)=>{let g=n.toScreen(r.set(u.x,u.y+.5,u.z)),d=90+y*60;return g.z<1&&g.x>-d&&g.x<innerWidth+d&&g.y>-d&&g.y<innerHeight+d*2},n.rayTo=(u,y)=>(s.set(u/innerWidth*2-1,1-y/innerHeight*2),i.setFromCamera(s,e),i.ray),n.ground=(u,y)=>{let g=n.rayTo(u,y),d=g.origin,M=g.direction,b=1,_=$();for(let T=0;T<90;T++){_.copy(d).addScaledVector(M,b);let S=Math.max(kt(_.x,_.z),_.x<100?fe:-9);if(_.y<=S)return _.y=S,_;if(b+=Math.max(.12,(_.y-S)*.45),b>60)break}return null};let f=(u,y)=>{var x;if(n.ui.hint(null),n.ui.playsOpen()&&n.ui.plays(!1),(x=n.act)!=null&&x.tap)return n.act.tap(u,y);if(n.act||n.lock||n.swap)return;let g=innerHeight/(2*Math.tan(e.fov*Math.PI/360)),d=null,M=1,b=(E,w,R,P=14)=>{let L=n.toScreen(E);if(L.z>1)return;let U=Math.hypot(L.x-u,L.y-y)/(w*g/e.position.distanceTo(E)+P);U<M&&(M=U,d=R)};n.tapAt={x:u,y};for(let E of n.taps)if(!E.when||E.when()){let w=E.p();w&&b(w,E.r,()=>E.do(u,y),E.pad)}if(b(n.mate.pos.clone().setY(n.mate.pos.y+.75),.8,()=>n.swapFox()),b(n.lead.pos.clone().setY(n.lead.pos.y+.75),.7,()=>n.pet(n.lead),4),d)return n.idle=0,d();let _=n.ground(u,y);if(!_)return;n.snd("tap"),nn(_.x,_.z)>.05&&n.season<.5?n.W.ripple(_.x,_.z,.8):n.F.ringAt(_,n.season>.5?11128063:16773304,.55);let S=n.free(_.x,_.z),p=li(_.x,_.z);if(p&&p.keep){let E=p.keep(S[0],S[1],.5);S[0]=E[0],S[1]=E[1]}n.goal={x:S[0],z:S[1]},n.stuck=0,n.tutor("walk")};t.addEventListener("pointerdown",u=>{var y;if(l){c||(c={id:u.pointerId,x:u.clientX});return}l={id:u.pointerId,x0:u.clientX,y0:u.clientY,drag:!1},(y=n.act)!=null&&y.down&&(l.act=n.act.down(u.clientX,u.clientY))}),addEventListener("pointermove",u=>{var M,b;if(c&&u.pointerId===c.id){n.camYaw-=(u.clientX-c.x)*.006,c.x=u.clientX;return}if(!l||u.pointerId!==l.id)return;if(l.act){(b=(M=n.act)==null?void 0:M.move)==null||b.call(M,u.clientX,u.clientY);return}let y=u.clientX-l.x0,g=u.clientY-l.y0,d=Math.hypot(y,g);if(!l.drag&&d>14&&n.started&&!n.lock&&(l.drag=!0,n.ui.hint(null),n.ui.playsOpen()&&n.ui.plays(!1)),l.drag){let _=Math.min(1,d/a);if(d>a*1.5){let p=1-a*1.5/d;l.x0+=y*p,l.y0+=g*p,y=u.clientX-l.x0,g=u.clientY-l.y0}let T=Math.hypot(y,g)||1;o.x=y/T*_,o.y=g/T*_,o.m=_,o.on=!n.lock;let S=Math.min(T,a)/T;n.ui.stick(l.x0,l.y0,y*S,g*S)}});let m=u=>{var g,d;if(c&&u.pointerId===c.id){c=null;return}if(!l||u.pointerId!==l.id)return;let y=l;if(l=null,n.ui.stick(),y.act){(d=(g=n.act)==null?void 0:g.up)==null||d.call(g,u.clientX,u.clientY);return}y.drag?(o.on=!1,o.m=o.x=o.y=0,n.tutor("walk")):u.type!=="pointercancel"&&n.started&&!n.paused&&f(u.clientX,u.clientY)};addEventListener("pointerup",m),addEventListener("pointercancel",m),addEventListener("blur",()=>{l=c=null,o.on=!1,o.m=o.x=o.y=0,n.ui.stick()}),addEventListener("contextmenu",u=>u.preventDefault()),n.tap=f;let h={},v=0;return addEventListener("keydown",u=>{u.key===" "&&n.started&&!u.repeat&&n.swapFox(),h[u.key]=1}),addEventListener("keyup",u=>{h[u.key]=0}),()=>{let u=(h.ArrowRight||h.d||0)-(h.ArrowLeft||h.a||0),y=(h.ArrowDown||h.s||0)-(h.ArrowUp||h.w||0);if(u||y){let g=Math.hypot(u,y);o.on=!n.lock,o.x=u/g,o.y=y/g,o.m=1,v=1}else v&&(v=0,o.on=!1,o.m=o.x=o.y=0)}}var we=(n,t="")=>`<path d="${n}" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" ${t}/>`,mn=(n,t="currentColor")=>`<path d="${n}" fill="${t}"/>`,$n=(n,t,e,i="currentColor")=>`<circle cx="${n}" cy="${t}" r="${e}" fill="${i}"/>`,zr=(n,t,e)=>`<circle cx="${n}" cy="${t}" r="${e}" fill="none" stroke="currentColor" stroke-width="3.4"/>`,Qd={paw:mn("M24 23c7 0 12 7 12 12 0 5-5 6-12 6s-12-1-12-6c0-5 5-12 12-12z")+$n(10,22,4.6)+$n(18.5,12.5,5)+$n(29.5,12.5,5)+$n(38,22,4.6),book:mn("M24 12C19 8 11 7 5 9v28c6-2 14-1 19 3 5-4 13-5 19-3V9c-6-2-14-1-19 3z")+'<path d="M24 12v28" stroke="#c9854a" stroke-width="2.5"/><path d="M33.5 15l1.9 3.9 4.2.6-3 3 .7 4.2-3.8-2-3.8 2 .7-4.2-3-3 4.2-.6z" fill="#ffb52e"/>',home:we("M7 25L24 9l17 16")+mn("M12 24v14a3 3 0 003 3h18a3 3 0 003-3V24L24 13z")+'<path d="M19 41V31a5 5 0 0110 0v10z" fill="#c9854a"/>',out:we("M21 8H11v32h10M20 24h20M32 15l9 9-9 9"),on:mn("M8 19h7l10-8v26l-10-8H8z")+we("M31 18c3 3 3 9 0 12M36 13c6 6 6 16 0 22"),off:mn("M8 19h7l10-8v26l-10-8H8z")+we("M32 19l9 10M41 19l-9 10"),ball:zr(28,28,12)+we("M23 24c1-2 3-3 5-3M6 14h8M4 23h6M9 5l6 4"),angel:$n(24,13,6)+mn("M24 20l5 18H19z")+we("M17 22C8 20 5 13 5 9M31 22c9-2 12-9 12-13M8 18l5-3M40 18l-5-3"),man:zr(24,34,9.5)+zr(24,18,7)+we("M16 11h16M19 11V5h10v6")+$n(21.5,17,1.6)+$n(26.5,17,1.6),bubble:zr(18,28,11)+zr(35,16,6.5)+we("M12 27c0-3 2-5 5-6")+$n(36,34,3),seek:we("M5 24s7-11 19-11 19 11 19 11-7 11-19 11S5 24 5 24z")+$n(24,24,6),sled:we("M5 34h30c6 0 8-4 7-8M12 34v-8M29 34v-8M7 26h27")+we("M8 40l-4 2M44 12l-6 5M36 8l-5 5"),roll:zr(24,25,13)+we("M24 25c0-4 5-4 5 0s-10 6-10-1 12-10 15-1")+we("M6 8l5 4M42 8l-5 4"),dive:we("M5 16c4-4 8-4 12 0s8 4 12 0 8-4 14 0")+we("M24 23v17M16 33l8 8 8-8"),twirl:we("M24 24c0-5 7-5 7 0s-13 8-13-1S36 9 39 23 20 44 9 33"),up:we("M9 38L24 10l15 28M17 26l7-5 7 5"),heart:mn("M24 41C6 29 4 18 9 12s12-3 15 3c3-6 10-9 15-3s3 17-15 29z","#ff5f8a"),huh:we("M17 17c0-10 15-10 15 0 0 6-8 6-8 12")+$n(24,38,2.8),bang:we("M24 8v20")+$n(24,38,3),zz:we("M8 14h14L8 32h14M29 20h11L29 34h11"),sun:$n(24,24,9,"#ffb52e")+'<g style="color:#ffa21f">'+we("M24 5v5M24 38v5M5 24h5M38 24h5M10.500 10.500l3.500 3.500M34 34l3.500 3.500M37.500 10.500L34 14M14 34l-3.500 3.500")+"</g>",snow:'<g style="color:#4f9be8">'+we("M24 5v38M7.500 14.500l33 19M40.500 14.500l-33 19M18 8l6 5 6-5M18 40l6-5 6 5")+"</g>",gem:'<g style="color:#3f8fe0">'+we("M14 8h20l8 11-18 22L6 19zM6 19h36M18 19l6 21 6-21M14 8l4 11 6-11 6 11 4-11")+"</g>",boat:mn("M4 27c6-12 34-14 41 0-7 10-34 11-41 0z","#6fb84a")+'<g style="color:#e6f7c8">'+we("M8 27h20M18 27l6-6M18 27l6 6")+'</g><g style="color:#3f8fd0">'+we("M6 42c4-3 8-3 12 0s8 3 12 0 8-3 12 0")+"</g>",swing:we("M6 7h36M16 7l-4 26M36 7l-4 26M7 34h30")+we("M42 22c2 5 1 9-1 13"),climb:we("M8 41h9v-9h9v-9h9v-9h7")+we("M9 22l9-9M11 13h7v7"),sprout:mn("M24 26c-1-9-8-13-17-12 0 8 6 14 17 12z","#6fb84a")+mn("M25 21c0-9 7-13 16-12 0 8-6 13-16 12z","#8bcc58")+we("M24 42V24")+we("M12 42h24"),fly:mn("M23 22C20 8 6 6 6 14c0 7 8 10 17 9zM25 22C28 8 42 6 42 14c0 7-8 10-17 9z","#ff9a4a")+mn("M23 25c-9 0-13 5-11 10s10 3 11-8zM25 25c9 0 13 5 11 10s-10 3-11-8z","#ffc23a")+we("M24 17v18M24 17l-5-8M24 17l5-8"),shore:'<g style="color:#3f8fd0">'+we("M4 38c4-4 8-4 12 0s8 4 12 0 8-4 16 0")+'</g><g style="color:#d98a34">'+we("M30 27H14M20 19l-8 8 8 8")+"</g>"+mn("M32 30c0-8 5-12 12-13v13z","#d8b878"),sofa:mn("M10 21c-4 0-6 3-6 6v9a3 3 0 003 3h34a3 3 0 003-3v-9c0-3-2-6-6-6-3 0-5 2-5 6H15c0-4-2-6-5-6z")+we("M11 20v-5c0-4 3-6 7-6h12c4 0 7 2 7 6v5"),back:we("M29 10L15 24l14 14"),turn:we("M38 18A16 16 0 1040 28M40 9v10H30"),bin:we("M9 14h30M19 14V9h10v5M13 14l2 25h18l2-25"),note:$n(16,35,6)+we("M22 34V9c6 0 11 3 12 10"),carrot:mn("M20 16c6-4 14 4 10 10L9 41z","#ff8a2c")+'<g style="color:#4f9a34">'+we("M29 17l8-9M32 20l10-3M27 14l1-9")+"</g>",gift:mn("M8 20h32v20H8z","#ff6f7f")+mn("M6 14h36v8H6z","#ff8f9b")+mn("M21 14h6v26h-6z","#fff1c0")+'<g style="color:#ffd35c">'+we("M24 14c-10-1-10-9-4-8 3 1 4 5 4 8zm0 0c10-1 10-9 4-8-3 1-4 5-4 8z")+"</g>",star:mn("M24 5l5.700 12 13 1.600-9.600 9 2.500 13L24 34l-11.600 6.600 2.500-13-9.600-9 13-1.600z","#ffc23a")},ss=n=>`<svg viewBox="0 0 48 48">${(Qd[n]||Qd.huh).replace(/(\.\d)00/g,"$1")}</svg>`;var ye=(n,t,e,i)=>{let s=document.createElement(n);return t&&(s.className=t),i!==void 0&&(s.innerHTML=i),e&&e.append(s),s};function tp(n){let t=ye("div","ui",document.body),e={root:t,$:ye,icon:ss},i=ye("div","wd",t),s=(A,F,B,j,st="rb")=>{let ot=ye("button",st,A,ss(F));return ot.setAttribute("aria-label",B),ot.onclick=Pt=>{Pt.stopPropagation(),n.snd("tap"),j(ot)},ot};e.rb=s;let r=ye("div","top",t),o=s(r,"book","Muistokirja",()=>e.open()),a=ye("i","dot",o);e.homeB=s(r,"home","Pes\xE4\xE4n",()=>n.homeKey());let l=s(r,n.save.mute?"off":"on","\xC4\xE4ni",()=>{n.save.mute=!n.save.mute,l.innerHTML=ss(n.save.mute?"off":"on"),n.A.mute(n.save.mute),n.store()});e.dot=A=>a.classList.toggle("show",A);let c=ye("button","swap",t,'<canvas width="168" height="168"></canvas>');c.setAttribute("aria-label","Vaihda kettua"),c.onclick=A=>{A.stopPropagation(),n.swapFox()},e.swapC=c.firstChild,e.swap=c;let f=ye("div","bag",t),m={};e.bag=(A,F)=>{f.innerHTML="";for(let B of A){let j=m[B.id]=ye("span","",f),st=ye("img","",j);st.src=B.img,st.alt=B.t,ye("b","",j).textContent=n.save.bag[B.id]||0,B.id===F&&(j.offsetWidth,j.classList.add("bump"))}},e.bagAt=A=>{let F=m[A];if(!F||!F.isConnected)return null;let B=F.getBoundingClientRect();return[B.x+18,B.y+18]},e.fly=(A,F,B,j)=>{let st=ye("img","fly",t);st.src=A,st.style.transform=`translate(${F-24}px,${B-24}px)`,requestAnimationFrame(()=>requestAnimationFrame(()=>{st.style.transform=`translate(${j[0]-24}px,${j[1]-24}px) scale(.55)`,st.style.opacity=.4})),setTimeout(()=>st.remove(),650)};let h=ye("div","plays",t),v=ye("div","pl",h),u=s(h,"paw","Leikit",()=>{g?n.startPlay(g):e.plays(!h.classList.contains("on"))},"paw"),y="",g=null,d="paw";e.paw=u,e.plays=A=>{h.classList.toggle("on",A),A&&(y="",e.playList())},e.playsOpen=()=>h.classList.contains("on"),e.playList=()=>{let A=n.plays.filter(B=>!B.when||B.when()),F=A.map(B=>B.id).join();F!==y&&(y=F,v.innerHTML="",A.forEach((B,j)=>{let st=ye("button","pb",v,ss(B.icon)+`<span>${B.label}</span>`);st.style.transitionDelay=(A.length-j)*35+"ms",st.onclick=ot=>{ot.stopPropagation(),n.snd("tap"),e.plays(!1),n.startPlay(B)}}))};let M={};e.spots=A=>{for(let F in M)A.some(B=>B.id===F)||M[F].classList.remove("on");for(let F of A){let B=M[F.id];B||(B=M[F.id]=ye("button","spot",i),B.onclick=j=>{j.stopPropagation(),n.snd("tap"),B.s.do()}),B.k!==F.icon&&(B.k=F.icon,B.innerHTML=ss(F.icon),B.setAttribute("aria-label",F.label||"")),B.s=F,B.classList.add("on"),B.style.transform=`translate(${Bt(F.x,40,innerWidth-40).toFixed(1)}px,${Bt(F.y,100,innerHeight-150).toFixed(1)}px)`}};let b=new Map;e.emote=(A,F,B)=>{let j=b.get(A);j||(j={el:ye("div","em",i)},b.set(A,j)),j.t=B,j.el.innerHTML=ss(F),j.el.classList.remove("on"),j.el.offsetWidth,j.el.classList.add("on")},e.tick=(A,F)=>{b.forEach((j,st)=>{if(j.t<=0)return;j.t-=A;let ot=F(st);if(j.t<=0||!ot){j.el.classList.remove("on");return}j.el.classList.add("on"),j.el.style.transform=`translate(${Bt(ot.x,40,innerWidth-40).toFixed(1)}px,${Bt(ot.y,90,innerHeight-60).toFixed(1)}px)`}),e.playsOpen()&&e.playList(),g=n.plays.find(j=>j.solo&&j.when())||null;let B=g?g.icon:"paw";B!==d&&(d=B,u.innerHTML=ss(B),g&&e.plays(!1))};let _=ye("div","hint",t),T;e.hint=(A,F=9e3)=>{if(clearTimeout(T),!A)return _.classList.remove("on");_.textContent=A,_.classList.add("on"),F&&(T=setTimeout(()=>_.classList.remove("on"),F))};let S=ye("div","big",t),p;e.banner=(A,F=3600)=>{clearTimeout(p),S.textContent=A,S.classList.add("on"),p=setTimeout(()=>S.classList.remove("on"),F)};let x=ye("div","toast",t),E;e.toast=(A,F,B)=>{clearTimeout(E),x.innerHTML="";let j=ye("div","pol",x);if(B){let ot=ye("img","",j);ot.src=B,ot.alt=""}let st=ye("div","pt",x);ye("small","",st).textContent=A,ye("b","",st).textContent=F,x.classList.add("on"),E=setTimeout(()=>x.classList.remove("on"),3600)},e.found=(A,F)=>{e.toast("Uusi muisto!",A.t,F),e.dot(!0)},x.onclick=()=>x.classList.remove("on");let w=ye("div","iris",t);e.iris=A=>{w.classList.add("on"),setTimeout(()=>{A(),setTimeout(()=>w.classList.remove("on"),160)},480)};let R=ye("div","sheet",t);e.sheet=A=>{if(!A){R.classList.remove("on");return}R.innerHTML="",A(R),R.classList.add("on")},e.sheetOpen=()=>R.classList.contains("on");let P=ye("div","book",t);e.isOpen=()=>P.classList.contains("on");let L=()=>{P.classList.remove("on"),n.paused=!1};e.open=()=>{e.dot(!1),e.plays(!1),n.paused=!0,P.innerHTML="";let A=ye("div","pg",P),F=ye("div","bh",A);ye("h2","",F,"Muistokirja");let B=[...n.memories.values()],j=B.filter(zt=>n.save.f[zt.id]).length;ye("p","",F,j===B.length?"Melkoinen seikkailu! Kaikki muistot ovat tallessa.":j?"Kuvia yhteisist\xE4 seikkailuista.":"Kirja t\xE4yttyy kuvista, kun ketut seikkailevat.");let st=ye("button","x",A,'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg>');st.setAttribute("aria-label","Sulje"),st.onclick=L;let ot=ye("div","gr",A);[...B].sort((zt,Nt)=>!!n.save.f[Nt.id]-!!n.save.f[zt.id]).forEach((zt,Nt)=>{let mt=n.save.f[zt.id],W=ye("div","cd"+(mt?" f":""),ot);W.style.setProperty("--r",(Nt*37%7-3)*.55+"deg");let ut=ye("div","ph",W);if(mt&&mt.i){let K=ye("img","",ut);K.src=mt.i,K.alt=""}else ye("span","",ut,mt?"\u2605":ss(zt.icon||"huh"));ye("b","",W).textContent=mt?zt.t:"???",!mt&&zt.h&&(ye("p","",W).textContent=zt.h)});let Pt=ye("div","ft",A),tt=ye("button","again",Pt,"Aloita alusta"),St=0;tt.onclick=()=>{St?n.reset():(St=1,tt.textContent="Tyhjennet\xE4\xE4nk\xF6 kaikki varmasti?",setTimeout(()=>{St=0,tt.textContent="Aloita alusta"},3500))},P.classList.add("on"),A.scrollTop=0},P.onclick=A=>{A.target===P&&L()};let U=ye("div","title",t);ye("h1","",U,'<span class="o">Paavo-Poju</span><small>ja</small><span class="b">Pomppu</span>'),ye("p","go",U,"Kosketa ja l\xE4hde seikkailuun");let k=ye("button","ins",U,"Asenna puhelimeen"),V;return addEventListener("beforeinstallprompt",A=>{A.preventDefault(),V=A,k.classList.add("on")}),k.onclick=A=>{A.stopPropagation(),V&&V.prompt(),k.classList.remove("on")},e.title=U,e.joy=ye("div","joy",t,"<i></i>"),e.stick=(A,F,B,j)=>{if(A===void 0)return e.joy.classList.remove("on");e.joy.style.transform=`translate(${A}px,${F}px)`,e.joy.firstChild.style.transform=`translate(${B}px,${j}px)`,e.joy.classList.add("on")},e.cine=A=>t.classList.toggle("cine",A),e.play=A=>t.classList.toggle("play",A),e.mode=(A,F)=>t.classList.toggle(A,F),e}var ui=n=>440*Math.pow(2,(n-69)/12),Ue,Yo,Zs,Xi,Ye,dc,Jo,ep=!1,Br=0,wy=0;var Kn=n=>{let t=Ue.createGain();return t.gain.value=n,t};function ln(n,t,e,i,s,r=Ye,o="bandpass",a){let l=Ue.createBufferSource();l.buffer=Jo,l.loop=!0;let c=Ue.createBiquadFilter();c.type=o,c.frequency.setValueAtTime(e,n),a&&c.frequency.exponentialRampToValueAtTime(a,n+t),c.Q.value=i;let f=Kn(0);f.gain.setValueAtTime(0,n),f.gain.linearRampToValueAtTime(s,n+Math.min(.02,t*.3)),f.gain.exponentialRampToValueAtTime(1e-4,n+t),l.connect(c).connect(f).connect(r),l.start(n,Math.random()*1.5),l.stop(n+t+.05)}function _e(n,t,e,i,{type:s="sine",bus:r=Ye,a:o=.005,f2:a,f3:l,send:c=.3,det:f=0}={}){let m=Ue.createOscillator(),h=Kn(0);if(m.type=s,m.detune.value=f,m.frequency.setValueAtTime(t,n),a&&m.frequency.exponentialRampToValueAtTime(a,n+e*(l?.5:1)),l&&m.frequency.exponentialRampToValueAtTime(l,n+e),h.gain.setValueAtTime(0,n),h.gain.linearRampToValueAtTime(i,n+o),h.gain.exponentialRampToValueAtTime(1e-4,n+e),m.connect(h),h.connect(r),c){let v=Kn(c);h.connect(v),v.connect(dc)}m.start(n),m.stop(n+e+.05)}var ru=(n,t,e=.16)=>{let i=ui(t);_e(n,i,1.5,e,{bus:Zs,send:.35}),_e(n,i*2,.5,e*.22,{bus:Zs,send:.1}),_e(n,i*5.42,.09,e*.25,{bus:Zs,send:0})},hi=(n,t,e=.1,i=Zs)=>{let s=ui(t);_e(n,s,2.8,e,{bus:i,send:.8}),_e(n,s*2.76,1.1,e*.28,{bus:i,send:.5}),_e(n,s*5.4,.4,e*.12,{bus:i,send:.3})},lp=(n,t,e,i)=>t.forEach(s=>[-6,5].forEach(r=>{let o=Ue.createOscillator(),a=Kn(0),l=Ue.createBiquadFilter();l.type="lowpass",l.frequency.value=780,o.type="triangle",o.frequency.value=ui(s),o.detune.value=r,a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(i,n+e*.35),a.gain.linearRampToValueAtTime(0,n+e),o.connect(l).connect(a),a.connect(Zs);let c=Kn(.5);a.connect(c),c.connect(dc),o.start(n),o.stop(n+e+.1)})),Ty=[[50,57,62,66],[47,54,62,66],[43,55,59,62],[45,57,61,64]],Ey=[[47,54,59,62],[43,50,59,62],[50,57,62,66],[45,52,57,61]],ou=[62,64,66,69,71,74,76,78,81,83],rs=0,Go=0,bs=0,hc=4,np=[];function Ay(){let n=Ue.currentTime;for(rs<n&&(rs=n+.1);rs<n+.35;){let t=Br>.5,e=t?.4:.31,i=(t?Ey:Ty)[Go%4],s=Go%12>9;if(bs===0&&(lp(rs,i.slice(1).map(r=>r+0),e*8.6,t?.02:.013),ru(rs,i[0],.13),Go%4===0&&(np=[...Array(8)].map((r,o)=>o%2?Math.random()<.35?Me([-1,1]):null:Math.random()<.72?Me([-2,-1,1,2,1,-1]):null))),!s){let r=np[(bs+Go%2*3)%8];r!=null&&(hc=Bt(hc+r,1,ou.length-1),t?hi(rs+et(.012),ou[hc]+12*(Math.random()<.2),.048+et(.02)):ru(rs+et(.01),ou[hc]+(Math.random()<.12?12:0),.085+et(.04)))}(bs===3||bs===6)&&!s&&ru(rs,i[1+(bs===6)]+(t?12:0),.05),rs+=e*(bs%2?.96:1.04),++bs>7&&(bs=0,Go++)}}var uc=[62,64,66,69,71,74,76,78],Or=0,ip=1,sp=1,rp=8,au,fc=0,cp=0,Zo={},Hr={},op={},kr={skate:["bandpass",1500,1.2,.05,1700],slide:["bandpass",700,.6,.075,900],water:["lowpass",900,.5,.055,300],fall:["lowpass",1500,.4,.11,500],sea:["lowpass",520,.5,.09,120],fire:["lowpass",340,.6,.06,60],roll:["lowpass",420,.8,.09,300]};function Ry(n){let t=Ue.currentTime;for(let e in Zo)Hr[e]=Math.max(Hr[e]||0,Zo[e]);for(let e in kr){let i=Hr[e]||0,s=op[e];if(!s&&i>.01){let r=Ue.createBufferSource(),o=Ue.createBiquadFilter(),a=Kn(0);r.buffer=Jo,r.loop=!0,o.type=kr[e][0],o.Q.value=kr[e][2],r.connect(o).connect(a).connect(Ye),r.start(t,Math.random()),s=op[e]={g:a,b:o}}s&&(s.g.gain.setTargetAtTime(i*kr[e][3]*(e==="sea"?.6+.4*Math.sin(t*.8):1),t,.12),s.b.frequency.setTargetAtTime(kr[e][1]+kr[e][4]*i,t,.12)),Hr[e]=0}Zo.fire>.1&&Math.random()<n*5&&ln(t,.03,et(1800,4200),2,.03*Zo.fire)}function Cy(n){let t=Ue.currentTime,e=(1-Br)*(1-fc),i=Br*0;if((ip-=n)<0&&(ip=et(.7,3.6),Math.random()<e)){let s=Math.random()*3|0,r=et(2300,3900),o=et(.008,.024);if(s===0)for(let a=0;a<3+Math.random()*3;a++)_e(t+a*.11,r,.09,o,{bus:Xi,f2:r*1.25,f3:r*.9,send:1});else if(s===1)_e(t,r*.8,.24,o,{bus:Xi,f2:r*.62,send:1}),_e(t+.3,r,.3,o,{bus:Xi,f2:r*.72,send:1});else for(let a=0;a<7;a++)_e(t+a*.055,r*(1+a%2*.16),.05,o*.8,{bus:Xi,send:1})}if((sp-=n)<0&&(sp=et(.55,1.3),Math.random()<i)){let s=et(4100,4500),r=et(.0025,.006);for(let o=0;o<4;o++)_e(t+o*.045,s,.035,r,{bus:Xi,a:.008,send:.4})}(rp-=n)<0&&(rp=et(14,26),Br>.8&&!fc&&(_e(t,392,.3,.022,{bus:Xi,a:.08,f2:370,send:2}),_e(t+.52,370,.75,.026,{bus:Xi,a:.1,f2:345,send:2}))),au.gain.setTargetAtTime((.016+.012*Br+.01*Math.sin(t*.23)+.006*Math.sin(t*.61)+cp*.09*(1+.4*Math.sin(t*.9)))*(1-fc*.75),t,.6)}var ap={paavo:[330,"triangle",.055],pomppu:[440,"sine",.07],orava:[690,"triangle",.045],siili:[235,"triangle",.07],sammakko:[180,"sawtooth",.02]},Ss={start(){if(Ue){Ue.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Ue=new n({latencyHint:"interactive"}),Yo=Kn(ep?0:.9);let t=Ue.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=3,Yo.connect(t).connect(Ue.destination),Zs=Kn(.85),Xi=Kn(1),Ye=Kn(.95),[Zs,Xi,Ye].forEach(l=>l.connect(Yo)),Jo=Ue.createBuffer(1,Ue.sampleRate*2,Ue.sampleRate);let e=Jo.getChannelData(0);for(let l=0;l<e.length;l++)e[l]=Math.random()*2-1;let i=Ue.createBuffer(2,Ue.sampleRate*2.4,Ue.sampleRate);for(let l=0;l<2;l++){let c=i.getChannelData(l),f=0;for(let m=0;m<c.length;m++){let h=Math.pow(1-m/c.length,3.2);f+=(Math.random()*2-1-f)*(.55-.4*m/c.length),c[m]=f*h}}let s=Ue.createConvolver();s.buffer=i,dc=Kn(1);let r=Kn(.55);dc.connect(s).connect(r).connect(Yo);let o=Ue.createBufferSource();o.buffer=Jo,o.loop=!0;let a=Ue.createBiquadFilter();a.type="lowpass",a.frequency.value=420,au=Kn(0),o.connect(a).connect(au).connect(Xi),o.start()},tick(n,t){!Ue||Ue.state!=="running"||(Br=t.season,fc=t.U.uRoom.value,wy=0,cp=t.storm||0,Zo=t.near||{},Ay(),Cy(n),Ry(n))},loop(n,t=1){Hr[n]=Math.max(Hr[n]||0,t)},mute(n){ep=n,Ue&&Yo.gain.setTargetAtTime(n?0:.9,Ue.currentTime,.08)},hold(n){Ue&&(n?Ue.suspend():Ue.resume())},play(n,t=0){var i,s;if(!Ue||Ue.state!=="running")return;let e=Ue.currentTime+.005;(s=(i={step:()=>ln(e,.07,240+et(140),.8,.03*(t||1),Ye,"lowpass"),crunch:()=>{ln(e,.09,1500+et(700),.7,.032*(t||1),Ye,"bandpass",700),ln(e+.03,.05,3200,1,.01)},swim:()=>ln(e,.3,700,.7,.03,Ye,"bandpass",1300),shake:()=>{for(let r=0;r<9;r++)ln(e+r*.06,.05,et(900,2200),1,.035)},place:()=>[62,69,74,81].forEach((r,o)=>hi(e+o*.13,r,.07,Ye)),get:()=>{let r=[74,76,78,81,83,86,88,90][Math.min(7,t|0)];hi(e,r,.075,Ye),hi(e+.07,r+12,.03,Ye)},pop:()=>{_e(e,900+et(500),.07,.05,{f2:1900,send:.1}),ln(e,.03,3e3,1,.02)},blow:()=>ln(e,.8,600,.6,.035,Ye,"bandpass",1100),throw:()=>ln(e,.22,900,.8,.05,Ye,"bandpass",2400),puff:()=>{ln(e,.22,900,.5,.09,Ye,"lowpass",260)},catch:()=>{_e(e,420,.1,.07,{f2:760}),_e(e+.09,640,.14,.06,{f2:1100})},wee:()=>_e(e,620,.55,.05,{type:"triangle",f2:1250,f3:800,send:.3}),giggle:()=>{for(let r=0;r<4;r++)_e(e+r*.09,(t||620)*(1.1-r*.05),.06,.045,{type:"triangle",f2:(t||620)*1.35,send:.15})},knock:()=>{_e(e,1250,.06,.07,{f2:1050,send:.3}),_e(e+.13,1320,.06,.06,{f2:1100,send:.3})},crack:()=>{for(let r=0;r<6;r++)ln(e+r*.09+et(.04),.05,et(2200,5e3),3,.06),_e(e+r*.09,et(1500,2600),.08,.025,{send:.4})},melt:()=>{for(let r=0;r<8;r++)_e(e+r*.12+et(.06),700+et(700),.09,.03,{f2:1500,send:.3})},tune:()=>{let r=[62,66,69,71,74,78,81];Or=(Or+Me([1,1,2,-1,-2,3]))%7,Or<0&&(Or+=7),_e(e,ui(r[Or]+12),.5,.055,{type:"triangle",send:.3}),Math.random()<.5&&_e(e,ui(r[Or]-12),.4,.05,{type:"triangle",send:.1})},put:()=>{_e(e,190,.12,.1,{f2:120,send:.05}),ln(e,.05,500,1,.04)},open:()=>{_e(e,170,.35,.03,{type:"sawtooth",f2:230}),hi(e+.2,74,.05,Ye)},dive:()=>{ln(e,.5,900,.6,.08,Ye,"lowpass",240);for(let r=0;r<9;r++)_e(e+.3+r*.13,380+et(260),.09,.03,{f2:800,send:.2})},gift:()=>[74,78,81,86,90,93].forEach((r,o)=>hi(e+o*.08,r,.08,Ye)),hop:()=>_e(e,260,.2,.05,{f2:520,send:.2}),tap:()=>_e(e,620,.1,.05,{f2:880,send:.2}),swap:()=>{let r=t?[74,71,69,66,62,59]:[62,66,69,74,78,81];ln(e,1.7,t?2600:380,.7,.085,Ye,"bandpass",t?260:3800),r.forEach((o,a)=>hi(e+a*.085,o+(t?12:0),.085,Ye))},find:()=>[69,74,78,81,86].forEach((r,o)=>hi(e+o*.1,r,.1,Ye)),bell:()=>{let r=uc[t%uc.length]+12;hi(e,r,.1,Ye),_e(e,ui(r-12),.5,.05,{type:"triangle",send:.5})},icy:()=>{let r=uc[t%uc.length]+24;_e(e,ui(r),1.4,.055,{send:.9}),_e(e,ui(r)*2.76,.5,.018,{send:.9}),_e(e,ui(r)*5.4,.18,.01,{send:.6})},tick:()=>_e(e,700+t%9*70+et(40),.1,.03,{f2:1200+t%9*90,send:.4}),spark:()=>hi(e,Me([86,88,90,93]),.035,Ye),shroom:()=>{let r=[62,66,69,74,78][t%5];_e(e,ui(r)*.97,.9,.17,{f2:ui(r),send:.7}),_e(e,ui(r)*2,.5,.05,{send:.7}),ln(e,.06,700,1,.05)},dull:()=>{_e(e,150+t*18,.16,.1,{f2:95,send:.05}),ln(e,.05,400,1,.03)},dig:()=>ln(e,.12,et(700,1300),.9,.085),leaf:()=>{for(let r=0;r<5;r++)ln(e+r*.035+et(.03),.12,et(2600,5200),.8,.04)},splash:()=>{ln(e,.35,1700,.8,.07,Ye,"bandpass",500),_e(e+.05,520,.14,.04,{f2:900}),_e(e+.16,640,.12,.03,{f2:1100})},frog:()=>[0,.15,.3].forEach(r=>{_e(e+r,175,.11,.045,{type:"sawtooth",f2:230,send:.2})}),love:()=>{_e(e,720,.14,.05,{f2:980}),_e(e+.13,900,.2,.05,{f2:1240})},yawn:()=>{let r=t||420;_e(e,r*.8,1,.045,{type:"triangle",a:.2,f2:r*1.35,f3:r*.55,send:.3})},squeak:()=>_e(e,t||900,.1,.035,{type:"triangle",f2:(t||900)*1.5,send:.2}),door:()=>{_e(e,210,.5,.025,{type:"sawtooth",f2:330}),[78,81,85,90].forEach((r,o)=>hi(e+.35+o*.12,r,.06,Ye))},bee:()=>_e(e,150,.7,.022,{type:"sawtooth",a:.1,f2:190,f3:140,send:.1}),aurora:()=>{[[50,57,62,66,69],[55,59,62,67,71],[57,61,64,69,73],[62,66,69,74,78]].forEach((r,o)=>lp(e+o*1.9,r,4.2,.03));for(let r=0;r<34;r++)hi(e+.5+r*.23+et(.1),Me([74,78,81,83,86,88,90])+(r>20?12:0)*(Math.random()<.3),.028+.03*Math.sin(r/34*Math.PI),Ye);ln(e,5,300,.5,.05,Ye,"bandpass",4200)},talk:()=>{let[r,o,a]=ap[t]||ap.paavo,l=r*et(.9,1.16);_e(e,l,.075,a,{type:o,f2:l*et(.88,1.18),send:.12})}})[n])==null||s.call(i)}};var it=(n,t,e,i=1,s=i,r=i,o=0,a=0,l=0)=>new be().compose($(n,t,e),new on().setFromEuler(new kn(a,o,l,"YXZ")),$(i,s,r)),me=class extends Ws{put(t,e,i,{m:s=0,g:r=0,s:o=0,ao:a=1}={},l){return this.geo(t,e,i.isColor?i:Ct(i),[s,r,o,a],l),this}},dt={ball:(n=16,t=12)=>new We(1,n,t),dome:(n=18,t=8)=>new We(1,n,t,0,qt,0,Math.PI/2),cyl:(n=1,t=1,e=16,i=!1)=>new hn(n,t,1,e,1,i),cone:(n=14)=>new Ui(1,1,n),box:()=>new fs(1,1,1),ring:(n=.2,t=28,e=10)=>new Oi(1,n,e,t),disc:(n=28)=>new An(1,n).rotateX(-Math.PI/2),tube:(n,t,e=20,i=8)=>new bi(new zi(n.map(s=>$(...s))),e,t,i),soft:(n,t,e,i=.5)=>{let s=new We(1,24,16),r=s.attributes.position,o=1-i;for(let a=0;a<r.count;a++){let l=c=>Math.sign(c)*Math.pow(Math.abs(c),o);r.setXYZ(a,l(r.getX(a))*n,l(r.getY(a))*t,l(r.getZ(a))*e)}return s.computeVertexNormals(),s},star:(n=5,t=.45,e=.3)=>{let i=new _r;for(let r=0;r<n*2;r++){let o=r/n*Math.PI+Math.PI/2,a=r%2?t:1;i[r?"lineTo":"moveTo"](Math.cos(o)*a,Math.sin(o)*a)}let s=new So(i,{depth:e,bevelEnabled:!0,bevelSize:.1,bevelThickness:.12,bevelSegments:3});return s.translate(0,0,-e/2),s},petal:(n,t,e=.25)=>{let i=new yn(1,1,2,5),s=i.attributes.position;for(let r=0;r<s.count;r++){let o=s.getY(r)+.5,a=s.getX(r)*2,l=n*Math.pow(Math.sin(Math.PI*Math.min(1,.1+o*.86)),.8);s.setXYZ(r,a*l,Math.sin(o*2.2)*e*t+a*a*n*.3,o*t)}return i.computeVertexNormals(),i}},Py=pn(5),jn=[{id:"shell",t:"Simpukat",one:"Simpukka",s:0,build(){let n=new me,t=36,e=7,i=s=>{let r=[],o=[];for(let l=0;l<=e;l++)for(let c=0;c<=t;c++){let f=l/e,m=(c/t*2-1)*1.28,h=Math.cos(m*14.7),v=f*(1+.05*h*f)*.34;if(r.push(Math.sin(m)*v,Math.cos(m)*v,s*(.115*Math.sin(Math.PI*Math.pow(f,.8))*Math.cos(m*.9)+.014*h*f)),l<e&&c<t){let u=l*(t+1)+c;s>0?o.push(u,u+1,u+t+1,u+1,u+t+2,u+t+1):o.push(u,u+t+1,u+1,u+1,u+t+1,u+t+2)}}let a=new Fe;return a.setAttribute("position",new ae(r,3)),a.setIndex(o),a.computeVertexNormals(),a};for(let s of[1,-1])n.put(i(s),it(0,.02,0,1,1,1,0,-.42),16752522,{g:.1},(r,o,a)=>a.clone().lerp(Ct(16773340),.5+.5*Math.sin(Math.hypot(r.x,r.y)*52)).multiplyScalar(.92+.16*Math.cos(Math.atan2(r.x,r.y)*14.7)));return n.put(dt.soft(.1,.035,.05),it(0,.035,0,1,1,1,0,-.42),16758172),n}},{id:"flower",t:"Kukat",one:"Kukka",s:0,build(){let n=new me;n.put(dt.tube([[0,0,0],[.03,.12,.01],[0,.27,0]],.018,8,6),it(0,0,0),6268474);for(let t of[.6,3.6])n.put(dt.petal(.05,.2,.3),it(0,.05,0,1,1,1,t,-.3),7124290);for(let t=0;t<2;t++)for(let e=0;e<6;e++)n.put(dt.petal(t?.062:.078,t?.15:.2,.12),it(0,.28+t*.02,0,1,1,1,e/6*qt+t*.5,t?-.55:-.12),t?16754904:16740280,{g:.22});return n.put(dt.ball(12,8),it(0,.315,0,.055,.04,.055),16765503,{g:.3}),n}},{id:"berry",t:"Marjat",one:"Mansikka",s:0,build(){let n=new me,t=new We(1,14,10),e=t.attributes.position;for(let i=0;i<e.count;i++){let s=e.getY(i),r=s>0?1:1-.42*s*s;e.setXYZ(i,e.getX(i)*r,s*1.12,e.getZ(i)*r)}t.computeVertexNormals(),n.put(t,it(0,.19,0,.155),15740988,{g:.12},(i,s,r)=>Math.sin(Math.atan2(i.z,i.x)*9+Math.floor(i.y*6)*1.6)*Math.cos(i.y*19)>.72?Ct(16767370):r);for(let i=0;i<6;i++)n.put(dt.petal(.045,.14,.2),it(0,.345,0,1,1,1,i/6*qt,.25),5810234);return n.put(dt.cyl(.012,.016,6),it(0,.39,0,1,.1,1),5017396),n}},{id:"crystal",t:"J\xE4\xE4kiteet",one:"J\xE4\xE4kide",s:1,ice:1,build(){let n=new me,t=new hn(.55,1,1,6,1),e=new Ui(.55,.6,6);for(let[i,s,r,o,a,l]of[[0,0,.34,.085,0,0],[.11,.03,.22,.062,0,-.38],[-.1,.04,.25,.06,0,.36],[.02,-.1,.2,.055,-.4,0],[-.02,.11,.15,.05,.45,.05]]){let c=it(i,0,s,1,1,1,0,a,l);n.put(t.clone().translate(0,.5,0).toNonIndexed(),c.clone().multiply(it(0,0,0,o,r,o)),10476799,{g:.55}),n.put(e.clone().translate(0,.3,0).toNonIndexed(),c.clone().multiply(it(0,r,0,o,o*1.5,o)),13824767,{g:.7})}return n}},{id:"cone",t:"K\xE4vyt",one:"K\xE4py",s:1,build(){let n=new me,t=new We(1,7,5);n.put(dt.ball(10,8),it(0,.19,0,.09,.16,.09),6963240,{m:5});for(let e=0;e<42;e++){let i=e/42,s=e*2.4,r=.115*Math.sin(Math.PI*(.12+.8*(1-i)))+.012;n.put(t,it(Math.cos(s)*r,.04+i*.31,Math.sin(s)*r,.04*(1.1-i*.5),.014,.044*(1.1-i*.5),-s+Math.PI/2,-.5),Ct(12089928).multiplyScalar(.85+Py()*.4),{m:5,g:.1})}return n.put(dt.soft(.07,.03,.07),it(0,.35,0),16054783,{m:5,g:.2}),n}},{id:"star",t:"T\xE4hdet",one:"T\xE4hti",s:1,build(){let n=new me;return n.put(dt.star(5,.5,.26),it(0,.24,0,.2,.2,.2),16768874,{m:5,g:1.1}),n}}];var hp=n=>{let{W:t,F:e,save:i}=n,s=pn(4242),r=0,o=0,a=0;n.kinds=jn;for(let _ of jn){_.geo=_.build().build();let T=new ie(_.geo,_.ice?Xn({solid:1}):Be({two:1}));_.img=n.pictureOf(T,.5),_.ice&&(_.iceM=T.material)}let l={shell:(_,T)=>Pn(_,T)>.3&&Pn(_,T)<5.6&&T>5||Wi(_,T)>.15&&Wi(_,T)<1.1&&s()<.25,flower:(_,T)=>t.dens(_,T)>.55&&(Math.hypot(_-2,T-4)<9||_<-14&&_>-38&&Math.abs(T-3)<7||Math.hypot(_-Xt.hare.x,T-Xt.hare.z)<7||s()<.12),berry:(_,T)=>In(_,T)>1.5&&_s(_,T).some(S=>(S.tree||S.bush)&&Math.hypot(S.x-_,S.z-T)<2.6),crystal:(_,T)=>{let S=In(_,T);return S<1.5&&S>-5.5||kt(_,T)>8&&s()<.25},cone:(_,T)=>_s(_,T).some(S=>S.tree&&Math.hypot(S.x-_,S.z-T)<2.4),star:(_,T)=>kt(_,T)>5.5&&In(_,T)>1},c={shell:34,flower:42,berry:34,crystal:44,cone:40,star:9},f=[];for(let _ of jn){let T=[],S=0;for(;T.length<c[_.id]&&S++<3e4;){let E=-46+s()*92,w=-41+s()*73;Ai(E,w)>.95||Vs(E,w)<.3||!eu(E,w,.35)||!l[_.id](E,w)||T.some(R=>Math.hypot(R.x-E,R.z-w)<2.2)||T.push({k:_,x:E,z:w,y:Math.max(kt(E,w),_.s?fe:-9)+.03,yaw:s()*qt,sc:_.id==="flower"?1.8:_.id==="shell"?1.3:1.45,out:0})}let p=T.length+4,x=_.mesh=new Mi(_.geo,_.ice?Xn({solid:1,season:_.s}):Be({two:1,season:_.s}),p);x.frustumCulled=!1,n.scene.add(x),_.list=T,_.spare=4,x.count=0,f.push(...T)}let m=1,h=0,v=()=>{m=1},u=()=>{m=0,h=.4;let _=n.lead.pos;for(let T of jn){let S=0;for(let p of T.list)p.out<=0&&Math.abs(p.x-_.x)<34&&Math.abs(p.z-_.z)<34&&T.mesh.setMatrixAt(S++,it(p.x,p.y,p.z,p.sc,p.sc,p.sc,p.yaw));T.mesh.count=S,T.mesh.visible=S>0,T.mesh.instanceMatrix.needsUpdate=!0}};n.bagKinds=()=>jn.filter(_=>_.s===n.season);let y=_=>n.ui.bag(n.bagKinds(),_);n.give=(_,T=1,S,p)=>{let x=jn.find(E=>E.id===_);if(i.bag[_]=(i.bag[_]||0)+T,n.store(),p||(a=2.2,n.snd("get",o++)),S){let E=n.toScreen(S),w=n.ui.bagAt(_)||[40,40];E.z<1&&n.ui.fly(x.img,E.x,E.y,w)}setTimeout(()=>y(_),S?520:0)},n.drop=(_,T,S,p,x=90)=>{let E=jn.find(R=>R.id===_);if(!E.spare)return null;E.spare--;let w={k:E,x:T,z:S,y:p??Math.max(kt(T,S),E.s?fe:-9)+.03,yaw:et(qt),sc:1.45,out:0,loose:x};return E.list.push(w),f.push(w),v(w,1),w},n.memory("aarre",{t:"Ensimm\xE4inen aarre",icon:"star"}),n.memory("tahti",{t:"T\xE4hti putosi taivaalta",icon:"star",h:"Talvitaivaalla vilahtaa joskus jotakin."}),y();let g=14,d=null,M=0;function b(){let _=n.camYaw+Math.PI+et(-.7,.7),T=et(7,12),S=n.lead.pos,[p,x]=n.free(S.x+Math.sin(_)*T,S.z+Math.cos(_)*T,.8);if(Ai(p,x)>.93||!eu(p,x,.6))return;let E=Math.max(kt(p,x),fe),w=Math.random()<.5?-1:1,R=Math.cos(n.camYaw),P=Math.sin(n.camYaw);d={t:0,a:$(p-R*11*w-P*9,E+17,x+P*11*w-R*9),b:$(p,E+.25,x)},n.snd("spark")}return{id:"collect",season(){n.after(.9,()=>y())},update(_){var p;(a-=_)<0&&(o=0),((h-=_)<0||m)&&u();let T=n.lead.pos,S=n.mate.pos;for(let x=f.length-1;x>=0;x--){let E=f[x];if(E.out>0){E.out-=_,E.out<=0&&(Math.hypot(E.x-T.x,E.z-T.z)<14?E.out=6:v(E,1));continue}if(E.loose&&(E.loose-=_)<=0){v(E,0),E.k.spare++,f.splice(x,1),E.k.list.splice(E.k.list.indexOf(E),1);continue}let w=E.x-T.x,R=E.z-T.z,P=w*w+R*R,L=(E.x-S.x)**2+(E.z-S.z)**2;if(P>1.5&&L>.8||n.lead.medium===1&&nn(E.x,E.z)>1||n.nAt(E.x,E.z)>.5!=(E.k.s===1)||n.wait)continue;let U=$(E.x,E.y+.3,E.z);e.sparkle(U,9,E.k.s?[12575999,16777215,14207231]:[16773296,16756944,16777215]),n.give(E.k.id,1,U),v(E,0),E.loose?E.loose=.001:E.out=et(80,140),n.find("aarre",()=>n.both(),2),E.k.id==="star"&&n.find("tahti",()=>n.both(),2)}if((M-=_)<0){M=.28;let x=f.filter(E=>E.out<=0&&E.k.s===1==n.season>.5&&Math.abs(E.x-T.x)<15&&Math.abs(E.z-T.z)<15);if(x.length){let E=Me(x);e.put({t:e.T.star,p:$(E.x+et(-.15,.15),E.y+et(.2,.6),E.z+et(-.15,.15)),v:$(0,.15,0),s:.16,c:Ct(E.k.s?14085375:16774080),life:.8,vr:1})}}if(n.season>.5&&T.x<100&&!n.act&&(g-=_)<0&&(g=et(26,46),b()),d){let x=d;x.t+=_/1.15;let E=Math.min(1,x.t),w=x.a.clone().lerp(x.b,E*E*.4+E*.6);for(let R=0;R<3;R++)e.put({t:e.T.star,p:w.clone().add($(et(-.2,.2),et(-.2,.2),et(-.2,.2))),v:$(et(-.3,.3),.3,et(-.3,.3)),s:et(.12,.3),s2:.02,c:Ct(Me([16774064,16769146,16777215])),life:.9});E>=1&&(d=null,e.burst(e.T.star,x.b,26,{c:[16774064,16777215,12574975],s:.18,sp:3,up:3.4,g:-4,life:1.1}),e.ringAt(x.b,16773296,1.8),n.snd("gift"),n.drop("star",x.b.x,x.b.z,x.b.y-.2),(p=n.trail)==null||p.call(n,x.b),t.trail.stamp(x.b.x,x.b.z,.7,.9))}}}};var up=n=>{let{F:t,W:e}=n,i=null,s=0,r=0;n.memory("uinti",{t:"Pulahdus veteen",icon:"dive",h:"Kes\xE4ll\xE4 vesi on l\xE4mmint\xE4."}),n.memory("sukellus",{t:"Sukellus pohjaan",icon:"dive"}),n.memory("luistelu",{t:"Luistelua j\xE4\xE4ll\xE4",icon:"twirl",h:"Mit\xE4 j\xE4rvelle tapahtuu talvella?"});let o=(a,l=1)=>{for(let c=0;c<l;c++)t.put({t:t.T.ring,p:$(a.x+et(-.35,.35),fe+.03,a.z+et(-.35,.35)),s:.03,s2:et(.07,.15),c:n.C.white,life:et(.5,.9),add:.4,a:.8})};return n.plays.push({id:"dive",icon:"dive",label:"Sukella",solo:1,when:()=>n.lead.medium===1&&!i,do(){let a=n.lead;i={t:0,d:2.5,f:a,got:0},a.play("hop",.5),a.act.h=.5}}),n.plays.push({id:"twirl",icon:"twirl",label:"Piruetti",solo:1,when:()=>n.lead.medium===2,do(){let a=n.lead,l=n.mate;if(!a.act){a.play("twirl",1.5),a.happy=1.6,n.snd("wee");for(let c=0;c<14;c++){let f=c/14*qt;e.trail.line(a.pos.x+Math.cos(f)*.5,a.pos.z+Math.sin(f)*.5,a.pos.x+Math.cos(f+.45)*.5,a.pos.z+Math.sin(f+.45)*.5,.05,.9)}t.burst(t.T.star,a.pos.clone().setY(a.pos.y+.3),20,{c:[16777215,12575999],s:.1,sp:2.4,up:2,g:-3,life:1}),n.after(.45,()=>{l.medium===2&&(l.play("twirl",1.5),l.happy=1.6)}),n.find("luistelu",n.both,2.2,.8)}}}),{id:"lake",update(a){let l=n.lead;if(l.medium===1?(s+=a)>1.6&&n.find("uinti",n.both,2.4):s=0,l.medium===2&&l.speed>3?(r+=a)>2.5&&n.find("luistelu",n.both,2.2):r=0,!i)return;let c=i.f;if(i.t+=a,i.t<.35)return;i.in||(i.in=1,n.splash(c.pos.x,c.pos.z,.9),n.snd("dive"),n.mate.lookAt=c.pos,n.mate.act||n.mate.play("listen",1.6),n.emote(n.mate,"huh",1.5));let f=Bt((i.t-.35)/i.d),m=Et(0,.18,f)*Et(1,.84,f);if(c.pos.y=fe-.56-m*1.35,c.pitch=f<.5?.9*Et(.35,0,f):-.8*Et(.6,.9,f),n.noBubble=!1,Math.random()<a*16&&o(c.pos),Math.random()<a*3&&n.snd("pop"),c.dv=1,c.medium!==1&&!i.end&&(i.t=Math.max(i.t,i.d*.84+.35)),f>=.9&&!i.got){i.got=1,n.splash(c.pos.x,c.pos.z,1.1),c.happy=1.4;let h=nn(c.pos.x,c.pos.z)>.8,v=h?Me([1,2,2,3]):1;for(let u=0;u<v;u++)n.after(.12+u*.22,()=>n.give("shell",1,c.pos.clone().setY(fe+.9)));n.find("sukellus",()=>c.pos.clone().setY(fe+.5),1.5,.35)}f>=1&&(i=null,n.mate.lookAt=null,n.mate.act||n.mate.play("nod",.8),t.hearts(n.mate.pos.clone().setY(n.mate.pos.y+1.7),2))}}};var fp=n=>{let{F:t,W:e}=n;n.memory("kierinta",{t:"Kierimist\xE4 kukkarinteess\xE4",icon:"roll",h:"M\xE4en p\xE4\xE4ll\xE4 voi keksi\xE4 jotain hauskaa."}),n.memory("pulkka",{t:"Pulkkam\xE4ess\xE4",icon:"sled",h:"Talvella m\xE4ell\xE4 on kovempi vauhti."}),n.memory("hyppyri",{t:"Iso ilmalento",icon:"up"});let i=new me,s=13208138;for(let h of[-.24,0,.24])i.put(dt.soft(.115,.035,.98,.6),it(h,.2,0),Ct(s).multiplyScalar(h?1:1.12),{m:5});for(let h of[-.6,0,.55])i.put(dt.soft(.4,.03,.06,.6),it(0,.16,h),10117682,{m:5});for(let h of[-1,1])i.put(dt.tube([[h*.3,.05,-.95],[h*.3,.04,.5],[h*.3,.1,.95],[h*.27,.36,1.18],[h*.24,.5,1.02]],.035,26,7),it(0,0,0),14697786,{m:5});i.put(dt.tube([[-.24,.5,1.02],[0,.52,1.04],[.24,.5,1.02]],.032,8,7),it(0,0,0),14697786,{m:5});let r=new ie(i.build(),Be({two:1}));r.visible=!1,r.rotation.order="YXZ",r.scale.set(1.45,1.2,1.32),n.scene.add(r),n.sled=r;let o=0;function a(h){let v=n.lead,u={pos:v.pos.clone(),vel:$(Math.sin(h)*2.4,0,Math.cos(h)*2.4),rad:.55,speed:2.4},y=0,g=0,d=h,M=0,b=0,_=u.pos.y,T=0,S=0,p=null,x=n.mate;x.free=!0,n.foxes.forEach(w=>{w.play("hop",.4)}),n.snd("wee");let E=[];n.start({id:"slide",bubble:0,swap(w){n.F.burst(t.T.puff,u.pos.clone().setY(u.pos.y+.4),12,{c:[w?16777215:16762846],s:.3,sp:2,up:1.5,life:.7,add:.2,a:.6}),n.foxes.forEach(R=>{R.tumble=0})},stop(){r.visible=!1,n.camYaw=ri(d+Math.PI);let w=n.lead,R=n.mate;w.vel.set(u.vel.x*.4,0,u.vel.z*.4),R.vel.set(0,0,0),w.lean=R.lean=0},update(w){b+=w;let R=n.lead,P=n.mate,L=n.nAt(u.pos.x,u.pos.z)>.5,U=u.speed,k=.45,V=(kt(u.pos.x+k,u.pos.z)-kt(u.pos.x-k,u.pos.z))/(2*k),A=(kt(u.pos.x,u.pos.z+k)-kt(u.pos.x,u.pos.z-k))/(2*k),F=n.joy,B=u.vel.x,j=u.vel.z,st=L?7.2:6;g<=0&&(B-=Bt(V,-.8,.8)*st*w,j-=Bt(A,-.8,.8)*st*w);let ot=Math.hypot(B,j)||.01,Pt=Math.atan2(B,j),tt=-(F.on?F.x:0)*(L?1.9:1.5)*w*(g>0?.3:1);Pt+=tt;let St=(L?.55:.95)+ot*ot*(L?.02:.03)+(nn(u.pos.x,u.pos.z)>.1&&!L?6:0);ot=Bt(ot-(g>0?0:St*w),.02,13),F.on&&F.y<-.4&&ot<2.4&&(ot+=2.4*w),n.push(u,Math.sin(Pt)*ot,Math.cos(Pt)*ot,w,40),u.speed<ot*.55&&ot>4&&(n.snd("puff"),t.burst(t.T.puff,u.pos.clone().setY(u.pos.y+.8),14,{c:[16777215],s:.34,sp:2.4,up:2,g:-2,life:.9,add:.2,a:.7}),n.shakeT=.4,navigator.vibrate&&navigator.vibrate(30)),d=Re(d,Pt,9,w);let zt=Math.max(kt(u.pos.x,u.pos.z),L?fe:fe-.3);y-=15*w;let Nt=u.pos.y+y*w;Nt<=zt?(y<-4.2&&g>.22&&(n.snd("puff"),n.shakeT=.3,t.burst(t.T.puff,u.pos.clone().setY(zt+.1),14,{c:[L?16777215:15269840],s:.3,sp:3,up:1.6,life:.7,add:.2,a:.6}),g>.45&&(n.find("hyppyri",n.both,2),n.foxes.forEach(z=>z.happy=1.4))),Nt=zt,y=Bt((zt-_)/Math.max(w,.001),-9,6),g=0):g+=w,_=zt,u.pos.y=Nt,S=Math.max(S,U);let mt=Math.sin(d),W=Math.cos(d),ut=.8,K=g>.1?Bt(-y*.05,-.4,.5):-Math.atan2(kt(u.pos.x+mt*ut,u.pos.z+W*ut)-kt(u.pos.x-mt*ut,u.pos.z-W*ut),2*ut),ht=Bt(-tt/Math.max(w,.001)*.16,-.3,.3);if(r.pt=ne(r.pt??K,K,12,w),r.ln=ne(r.ln||0,ht,7,w),E.unshift([u.pos.x,u.pos.y,u.pos.z,d,U*w]),E.length>90&&E.pop(),L)if(r.visible=!0,r.position.copy(u.pos),r.rotation.set(r.pt,d,r.ln),n.foxes.forEach(z=>{let N=z===R?.32:-.5,J=Math.cos(r.pt);z.tumble=0,z.pos.set(u.pos.x+mt*N*J,u.pos.y+.24-Math.sin(r.pt)*N,u.pos.z+W*N*J),z.yaw=d,z.pitch=r.pt,z.lean=r.ln*1.4,z.set("ride"),z.speed=0,z.vel.copy(u.vel),z.happy=Math.max(z.happy,U>4?.3:0)}),g<=.05){if(p)for(let z of[-.29,.29])e.trail.line(p.x+W*z,p.z-mt*z,u.pos.x+W*z,u.pos.z-mt*z,.1,.85);if(p={x:u.pos.x,z:u.pos.z},n.A.loop("slide",Et(1,9,U)),Math.random()<w*U*5){let z=et()<.5?-1:1;t.put({t:t.T.puff,p:$(u.pos.x-mt*.8+W*z*.35,u.pos.y+.1,u.pos.z-W*.8-mt*z*.35),v:$(u.vel.x*.25+W*z*et(1.6),et(.6,1.6+U*.12),u.vel.z*.25-mt*z*et(1.6)),g:-3,s:et(.12,.28),s2:.4,c:Ct(15923199),life:et(.5,.9),a:.75,add:.2})}}else p=null;else{r.visible=!1,p=null;let z=0,N=E[E.length-1];for(let J of E)if(z+=J[4],z>1.45){N=J;break}R.pos.copy(u.pos),R.yaw=d,P.pos.set(N[0]+W*.25,N[1],N[2]-mt*.25),P.yaw=N[3],n.foxes.forEach((J,X)=>{J.tumble+=U*w/.62,J.set("stand"),J.pitch=0,J.lean=0,J.speed=0,J.vel.copy(u.vel),J.happy=Math.max(J.happy,.3)}),g<=.05&&(n.A.loop("roll",Et(1,8,U)),Math.random()<w*U*4&&t.put({t:Me([t.T.petal,t.T.petal,t.T.leaf]),p:u.pos.clone().add($(et(-.5,.5),.2,et(-.5,.5))),v:$(et(-1.4,1.4),et(1,3),et(-1.4,1.4)),g:-2.4,s:et(.05,.09),c:Ct(Me([16746168,16767050,16777215,11111423,10475594])),life:1.5,add:0,vr:4,rot:et(6),wob:1}))}if(M=U<1.1&&b>1.2?M+w:0,M>.35||b>45){o++;let z=L;n.stop(),n.foxes.forEach((N,J)=>{N.happy=1.6,n.after(.15+J*.2,()=>N.play(z?"hop":"shake",.8))}),t.hearts(R.pos.clone().setY(R.pos.y+1.8),4)}(T+=w)>1.6&&(T=-99,n.find(L?"pulkka":"kierinta",n.both,2.4,.2))},cam(w){let R=n.portrait(),P=u.pos.y;n.orbit(w,u.pos.x,P,u.pos.z,d+Math.PI,xt(6.4,7.6,R),xt(3.2,4.1,R),xt(1,1.3,R),2.4),w.f=xt(44,58,R)+Bt(u.speed-4,0,8)*1.1,w.k=6,n.camYaw=ri(d+Math.PI)}})}n.slide=a;let l=h=>()=>{let v=n.lead;n.joy.on=!1,v.yaw=h,a(h)},c=()=>n.season>.5?"sled":"roll",f=(h,v)=>$(h,kt(h,v)+1,v);Object.defineProperty(n,"hillIcon",{get:c});let m=(h,v,u,y,g)=>{let d={id:h,label:"Alas m\xE4ke\xE4",r:y,p:()=>f(v,u),do:l(g)};Object.defineProperty(d,"icon",{enumerable:!0,get:c}),n.spots.push(d)};return m("hill",-37.6,3,6.5,Math.PI/2),m("peak",-23.5,-30.2,6,.85),n.spots.push({id:"again",icon:"up",label:"Takaisin m\xE4en p\xE4\xE4lle",r:7,when:()=>o>0||n.save.pl.maki,p:()=>f(-12.5,4.5),do:()=>n.travel(()=>{n.place(n.lead,-39.5,3,Math.PI/2),n.place(n.mate,-40.3,4.6,Math.PI/2),n.camYaw=-Math.PI/2})}),{id:"hill"}};var dp=n=>{let{F:t,W:e,save:i}=n,s=(A,F)=>{let B=new ie(A.build(),F||Be());return n.scene.add(B),B};n.memory("lumisota",{t:"Lumipallo koppiin",icon:"ball"}),n.memory("enkeli",{t:"Lumienkelit",icon:"angel",h:"Pehme\xE4\xE4n lumeen on mukava heitt\xE4yty\xE4."}),n.memory("lumiukko",{t:"Oma lumiukko",icon:"man",h:"Lumesta voi py\xF6ritt\xE4\xE4 isoja palloja."}),n.memory("sulanut",{t:"Lumiukko suli",icon:"carrot"});let r=(()=>{let A=new ts(1,4),F=A.attributes.position;for(let B=0;B<F.count;B++){let j=F.getX(B),st=F.getY(B),ot=F.getZ(B),Pt=1+Math.sin(j*5+st*3)*.014+Math.sin(ot*6-st*4)*.014;F.setXYZ(B,j*Pt,st*Pt,ot*Pt)}return A.computeVertexNormals(),e.smoothN(A)})(),o=15331839,a=()=>new me().put(r,it(0,0,0),o,{m:5}),l=a().build(),c=Be(),f=()=>n.season>.5&&n.lead.pos.x<100&&n.lead.medium===0,m=(A,F=1,B=14)=>{t.burst(t.T.puff,A,B,{c:[16777215,14872063],s:.22*F,sp:2.2*F,up:2*F,g:-3,life:.8,add:.2,a:.85}),n.snd("puff")};n.puff=m;let h=[],v=(A,F,B,j=2.2)=>{let st=new ie(l,c);st.scale.setScalar(.17),n.scene.add(st),A.play("throw",.55),n.snd("throw");let ot=A.at("mouth");h.push({m:st,a:ot,b:F,h:j,t:-.24,d:Bt(ot.distanceTo(F)/9,.5,1.1),c:B})};n.throwBall=v;function u(){let A=n.lead,F=n.mate,B=n.camYaw,j=0,st=0,ot=null,Pt=0,tt=0;F.free=!0;let St=n.free(A.pos.x-Math.sin(B)*5.2,A.pos.z-Math.cos(B)*5.2);ot={x:St[0],z:St[1]},n.ui.hint("Napauta, minne lumipallo lent\xE4\xE4",5200),n.snd("giggle",700),A.yaw=B+Math.PI;let zt={x:ot.x,z:ot.z},Nt=null;n.start({id:"ball",bubble:1,tap(mt,W){if(Pt>0)return;let ut=n.ground(mt,W)||$(ot.x,0,ot.z),K=ut.x-A.pos.x,ht=ut.z-A.pos.z,z=Math.hypot(K,ht)||1,N=Bt(z,3.5,9.5),J=n.free(A.pos.x+K/z*N,A.pos.z+ht/z*N);Pt=1.35,st=0,j++,A.yaw=Math.atan2(K,ht);let X=j%4===3,pt=$(J[0],kt(J[0],J[1])+(X?1:1.7),J[1]);v(A,pt,F),zt={x:J[0],z:J[1],fast:1},Nt={t:.24+h[h.length-1].d,miss:X,to:pt}},stop(){F.free=!1,n.ui.hint(null)},update(mt){if(Pt-=mt,st+=mt,n.joy.on||st>16||n.season<.5)return n.stop();let W=zt.x-F.pos.x,ut=zt.z-F.pos.z,K=Math.hypot(W,ut),ht=Nt?Bt(K/Math.max(.12,Nt.t-.18),0,11):Bt(K*2,0,5);if(n.push(F,K>.08?W/K*ht:0,K>.08?ut/K*ht:0,mt,14),F.speed>.5?F.yaw=Re(F.yaw,Math.atan2(F.vel.x,F.vel.z),12,mt):F.yaw=Re(F.yaw,Math.atan2(A.pos.x-F.pos.x,A.pos.z-F.pos.z),7,mt),n.push(A,0,0,mt),n.settle(n,A,mt),n.settle(n,F,mt),A.set("stand"),F.set("stand"),Nt&&(Nt.t-=mt,Nt.t<.26&&!Nt.up&&!Nt.miss&&(Nt.up=1,F.play("hop",.6),F.act.h=.9,n.snd("hop")),Nt.t<=0)){let z=F.at("mouth");Nt.miss?(m(z,1.1,18),F.play("shake",1),n.snd("shake"),A.happy=1.6,n.snd("giggle",560),n.emote(A,"heart",1.4)):(m(z,.6,8),n.snd("catch"),F.happy=1.5,F.wag=2,t.hearts(z,2),j>1&&n.find("lumisota",()=>z,1.8,.05)),Nt=null}},cam(mt){let W=n.portrait(),ut=xt(A.pos.x,F.pos.x,.45),K=xt(A.pos.z,F.pos.z,.45);n.orbit(mt,ut,kt(ut,K),K,B,xt(9.5,11.5,W),xt(3.4,4.6,W),1.1),mt.f=xt(42,56,W),mt.k=2.6}})}n.plays.push({id:"ball",icon:"ball",label:"Lumipallo",when:f,do:u}),n.plays.push({id:"angel",icon:"angel",label:"Lumienkeli",when:f,do(){let A=n.lead,F=n.mate,B=n.camYaw,j=Math.cos(B),st=Math.sin(B),ot=n.free(A.pos.x+j*1.15,A.pos.z-st*1.15,1.1),Pt=[[A.pos.x-j*1.05+(ot[0]-A.pos.x-j*1.15)*.5,A.pos.z+st*1.05],[A.pos.x+j*1.05,A.pos.z-st*1.05]],tt=0,St=0,zt=n.side>0?[A,F]:[F,A];F.free=!0;let Nt=zt.map(mt=>mt.pos.clone());n.start({id:"angel",bubble:0,stop(){n.foxes.forEach(mt=>{mt.tumble=0,mt.lift=0}),F.free=!1},update(mt){if(tt+=mt,zt.forEach((W,ut)=>{let[K,ht]=Pt[ut],z=Et(0,.55,tt);if(tt<3.9){W.pos.x=xt(Nt[ut].x,K,z),W.pos.z=xt(Nt[ut].z,ht,z),W.yaw=Re(W.yaw,B,9,mt),W.speed=0,W.vel.set(0,0,0),W.set("stand");let N=kt(W.pos.x,W.pos.z),J=Et(.55,.95,tt);W.tumble=-Math.PI/2*J,W.pos.y=N-.34*J+Math.sin(Bt((tt-.2)/.7)*Math.PI)*.55}else{let N=Bt((tt-3.9)/.6),J=ht+j*1.9,X=K+st*1.9;W.tumble=-Math.PI/2*(1-Et(0,.6,N)),W.pos.x=xt(K,X,N),W.pos.z=xt(ht,J,N),W.pos.y=kt(W.pos.x,W.pos.z)+Math.sin(N*Math.PI)*.9-.34*(1-N)}}),St===0&&tt>.92&&(St=1,zt.forEach((W,ut)=>{m($(Pt[ut][0],kt(...Pt[ut])+.2,Pt[ut][1]),1,12),W.play("fan",2.7),W.happy=3}),n.snd("giggle",640)),tt>1.1&&tt<3.7){if(Math.random()<mt*14){let W=Math.random()*2|0,ut=et(qt);t.put({t:t.T.puff,p:$(Pt[W][0]+Math.cos(ut)*.7,kt(...Pt[W])+.1,Pt[W][1]+Math.sin(ut)*.7),v:$(Math.cos(ut),.6,Math.sin(ut)),s:.14,life:.5,c:n.C.white,a:.7,add:.2})}Math.random()<mt*5&&n.snd("crunch",.7)}St===1&&tt>2&&(St=2,Pt.forEach(W=>e.trail.stamp(W[0]-st*.1,W[1]-j*.1,1.12,1,2,B+Math.PI))),St===2&&tt>4.6&&(St=3,zt.forEach(W=>{W.yaw=B+Math.PI,W.play("shake",.9)}),n.snd("shake"),n.find("enkeli",()=>$((Pt[0][0]+Pt[1][0])/2,kt(...Pt[0])+.3,(Pt[0][1]+Pt[1][1])/2),2.3,.5)),(tt>6.6||tt>4.8&&n.joy.on)&&n.stop()},cam(mt){let W=(Pt[0][0]+Pt[1][0])/2,ut=(Pt[0][1]+Pt[1][1])/2,K=n.portrait();n.orbit(mt,W,kt(W,ut),ut+0,B,xt(3.8,4.6,K),xt(4.6,6.6,K),.2,.3),mt.f=xt(44,52,K),mt.k=3}})}});let y=(()=>{let A=new me,F=1841696;A.put(dt.ball(10,8),it(.12,.08,.29,.038),F,{m:5}),A.put(dt.ball(10,8),it(-.12,.08,.29,.038),F,{m:5});for(let B=-2;B<3;B++)A.put(dt.ball(8,6),it(B*.055,-.12+B*B*.012,.305-B*B*.008,.022),F,{m:5});return A.build()})(),g=new me().put(dt.cone(12).translate(0,.5,0),it(0,0,0,.055,.34,.055),16745504,{m:5,g:.15}).put(dt.cyl(.2,.7,6),it(0,-.05,0,.03,.12,.03),5216820,{m:5}).build(),d=(()=>{let A=new me;return A.put(dt.cyl(1,1,22),it(0,.3,0,.36,.035,.36),3814472,{m:5}),A.put(dt.cyl(.92,1,22),it(0,.46,0,.24,.32,.24),4537686,{m:5}),A.put(dt.cyl(1,1,22),it(0,.35,0,.247,.07,.247),14697786,{m:5}),A.build()})(),M=(()=>{let A=new me;return A.put(dt.ring(.17,30,10).rotateX(Math.PI/2),it(0,0,0,.33,.42,.33),14697786,{m:5},(F,B,j)=>Math.sin(Math.atan2(F.z,F.x)*9)>0?Ct(16773596):j),A.put(dt.soft(.07,.2,.035,.6),it(.17,-.2,.32,1,1,1,.3,0,.15),14697786,{m:5},(F,B,j)=>Math.sin(F.y*40)>0?Ct(16773596):j),A.build()})(),b=new me().put(dt.tube([[0,0,0],[.28,.14,0],[.62,.3,.04]],.024,10,6),it(0,0,0),6965808,{m:5}).put(dt.tube([[.4,.2,0],[.5,.36,0]],.016,4,5),it(0,0,0),6965808,{m:5}).put(dt.tube([[.46,.23,0],[.62,.18,.08]],.016,4,5),it(0,0,0),6965808,{m:5}).build(),_=ke({blend:Rn,u:{uNo:an},v:"varying vec3 vP; varying vec2 vQ; void main(){ vQ=position.xz; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",f:"uniform sampler2D uNo; varying vec3 vP; varying vec2 vQ; void main(){ vec4 t=timeAt(vP); float r=length(vQ)+(texture(uNo,vP.xz*.25).r-.5)*.5; float a=smoothstep(.95,.80,r); if(a<.02) discard; vec3 V=normalize(cameraPosition-vP); vec2 g=vec2(texture(uNo,vP.xz*.3+uTime*.02).g-.5,texture(uNo,vP.xz*.3-uTime*.02).b-.5); vec3 N=normalize(vec3(g.x*.25,1.,g.y*.25)), R=reflect(-V,N); vec3 s=mix(vec3(.90,.95,.86),vec3(.36,.66,.93),smoothstep(0.,.6,R.y)), n=mix(vec3(.55,.75,1.),vec3(.75,.88,1.),g.x+.5); float fr=.35+.6*pow(1.-max(dot(N,V),0.),2.); vec3 c=mix(mix(vec3(.10,.13,.13),s*1.1,min(1.,fr+.12)),n,t.x); c+=smoothstep(.80,.93,r)*mix(.12,.25,t.x); c*=mix(mix(1.,.72,smoothstep(.70,.95,r)),1.,t.x); gl_FragColor=vec4(fin(fogged(c,vP,t.x,1.)).rgb,a*.9); }"}),T=new ps(.001,1,28,6).rotateX(-Math.PI/2);n.puddle=(A,F,B)=>{let j=T.clone(),st=j.attributes.position,ot=kt(A,F),Pt=Math.max(B,1.15);for(let St=0;St<st.count;St++)st.setY(St,kt(A+st.getX(St)*Pt,F+st.getZ(St)*Pt)-ot);let tt=new ie(j,_);return tt.scale.set(B,1,B),tt.position.set(A,ot+.04,F),tt.renderOrder=2,n.scene.add(tt),tt};let S=[];i.men||=[];function p(A,F){let B=new ze,j=(W,ut,K,ht=c)=>{let z=new ie(W,ht);return z.position.y=ut,z.scale.setScalar(K),B.add(z),z},st=kt(A.x,A.z),ot=[j(l,.5,.62),j(l,1.34,.46),j(l,1.98,.335)],Pt=new ze;Pt.position.y=1.98,B.add(Pt);for(let W of[y,d]){let ut=new ie(W,c);ut.position.y=0,Pt.add(ut)}let tt=new ie(g,c);tt.position.set(0,-.01,.3),tt.rotation.x=Math.PI/2,Pt.add(tt);let St=j(M,1.68,1),zt=[1,-1].map(W=>{let ut=j(b,1.42,1);return ut.position.x=.36*W,W<0&&(ut.rotation.y=Math.PI),ut});B.position.set(A.x,st,A.z),B.rotation.y=A.yaw,n.scene.add(B);let Nt=n.puddle(A.x,A.z,1),mt={o:A,g:B,b:ot,top:Pt,ca:tt,sc:St,ar:zt,pd:Nt,m:A.gone?1:0,pop:F?0:1,carrot:null,block:null};return S.push(mt),mt}for(let A of i.men)p(A);let x=null,E=[.62,.46,.335],w=(A,F)=>In(A,F)>1.6&&S.every(B=>Math.hypot(B.o.x-A,B.o.z-F)>2.5);n.plays.push({id:"man",icon:"man",label:"Lumiukko",when:()=>f()&&!x,do(){x={n:0,r:.16,m:new ie(l,c),done:[],q:new on},n.scene.add(x.m),n.ui.hint("Juokse, niin lumipallo kasvaa",6e3),n.snd("pop");let A=n.lead;x.m.position.set(A.pos.x+Math.sin(A.yaw)*.9,A.pos.y+.16,A.pos.z+Math.cos(A.yaw)*.9)}});let R=()=>{x&&(n.scene.remove(x.m),x.done.forEach(A=>n.scene.remove(A.m)),m(x.m.position.clone(),.8),x=null)},P=$(),L=new on;function U(A){let F=n.lead;if(n.season<.5||F.pos.x>100||n.act&&!n.act.quiet)return R();let B=E[x.n];if(x.fly){let K=x.fly;K.t=Math.min(1,K.t+A/.7);let ht=K.t;x.m.position.lerpVectors(K.a,K.b,ht),x.m.position.y+=Math.sin(ht*Math.PI)*1.3,ht>=1&&(m(K.b.clone().setY(K.b.y-.2),.7,10),n.snd("put"),x.done.push({m:x.m}),x.fly=null,k());return}let j=F.speed,st=j*A;x.r=Math.min(B,x.r+st*(x.n?.04:.046));let ot=x.r+.62,Pt=F.pos.x+Math.sin(F.yaw)*ot,tt=F.pos.z+Math.cos(F.yaw)*ot,St=x.m.position.x,zt=x.m.position.z;x.m.position.x=ne(St,Pt,16,A),x.m.position.z=ne(zt,tt,16,A);let Nt=x.m.position.x-St,mt=x.m.position.z-zt,W=Math.hypot(Nt,mt),ut=Math.max(kt(x.m.position.x,x.m.position.z),fe);x.m.position.y=ut+x.r*.88,W>5e-4&&(P.set(mt/W,0,-Nt/W),L.setFromAxisAngle(P,W/x.r),x.m.quaternion.premultiply(L),W<1&&e.trail.line(St,zt,x.m.position.x,x.m.position.z,x.r*.72,.9)),x.m.scale.setScalar(x.r),j>.8&&(n.A.loop("roll",.45),Math.random()<A*6&&n.snd("crunch",.8),F.lean=0),x.r>=B-.001&&w(x.m.position.x,x.m.position.z)&&(n.snd("catch"),x.n===0?(x.x=x.m.position.x,x.z=x.m.position.z,x.y=kt(x.x,x.z),x.m.position.y=x.y+.5,x.done.push({m:x.m}),m(x.m.position.clone().setY(x.y+.1),.8),k()):x.fly={t:0,a:x.m.position.clone(),b:$(x.x,x.y+(x.n===1?1.34:1.98),x.z)})}function k(){let A=n.lead;if(x.n++,x.n<3){x.r=.15,x.m=new ie(l,c),x.m.scale.setScalar(.15),x.m.position.set(A.pos.x+Math.sin(A.yaw)*.8,A.pos.y+.15,A.pos.z+Math.cos(A.yaw)*.8),n.scene.add(x.m);return}let F={x:+x.x.toFixed(2),z:+x.z.toFixed(2),yaw:Math.atan2(A.pos.x-x.x,A.pos.z-x.z)};x.done.forEach(j=>n.scene.remove(j.m)),x=null,S.length>2&&V(S[0]),i.men.push(F),n.store();let B=p(F,!0);m($(F.x,B.g.position.y+2,F.z),1,16),n.snd("gift"),n.foxes.forEach((j,st)=>{j.happy=2,n.after(st*.15,()=>j.play("spin",.9))}),n.find("lumiukko",()=>$(F.x,B.g.position.y+1.2,F.z),1.9,1)}let V=A=>{n.scene.remove(A.g,A.pd),S.splice(S.indexOf(A),1),i.men=i.men.filter(F=>F!==A.o),n.store()};return n.snowmen=S,n.eatCarrot=A=>V(A),n.taps.push({r:.9,p:()=>{let A=S.find(F=>F.m<.1&&Math.hypot(F.o.x-n.lead.pos.x,F.o.z-n.lead.pos.z)<9);return A?$(A.o.x,A.g.position.y+1.3,A.o.z):null},do(){let A=S.find(F=>F.m<.1&&Math.hypot(F.o.x-n.lead.pos.x,F.o.z-n.lead.pos.z)<9);A.wob=1,n.snd("giggle",420),t.hearts($(A.o.x,A.g.position.y+2.3,A.o.z),3),n.foxes.forEach(F=>F.happy=1.2)}}),{id:"snow",update(A){for(let F=h.length-1;F>=0;F--){let B=h[F];if(B.t+=A,B.t<0){B.m.visible=!1;continue}B.m.visible=!0;let j=Math.min(1,B.t/B.d);B.m.position.lerpVectors(B.a,B.b,j),B.m.position.y+=Math.sin(j*Math.PI)*B.h*.5,B.m.rotation.x+=A*9,Math.random()<A*20&&t.put({t:t.T.puff,p:B.m.position.clone(),s:.07,life:.35,c:n.C.white,a:.6,add:.2}),j>=1&&(n.scene.remove(B.m),h.splice(F,1),B.hit&&B.hit(B.b))}x&&U(A);for(let F of S){let B=n.nAt(F.o.x,F.o.z),j=Math.hypot(F.o.x-n.lead.pos.x,F.o.z-n.lead.pos.z);if(F.pop=Math.min(1,F.pop+A*2.2),B<.5)F.m<1&&(F.m=Math.min(1,F.m+A/3.4),j<12&&Math.random()<A*9&&t.put({t:t.T.drop,p:$(F.o.x+et(-.5,.5),F.g.position.y+et(.4,1.6)*(1-F.m),F.o.z+et(-.5,.5)),g:-6,s:.05,c:n.C.drop,life:.5,add:.3}),F.m===1&&(F.o.gone=1,n.store(),j<12&&n.find("sulanut",()=>$(F.o.x,F.g.position.y+.3,F.o.z),1.6)));else if(F.m>0&&!F.o.gone)F.m=Math.max(0,F.m-A);else if(F.o.gone&&B>.5&&(F.fz=(F.fz||0)+A)>3&&j>16){V(F);break}let st=F.m,ot=1-st,Pt=F.wob?F.wob=Math.max(0,F.wob-A):0,tt=Math.sin(Pt*16)*.09*Pt,St=[.5,1.34,1.98],zt=E;F.b.forEach((ut,K)=>{let ht=zt[K]*(.12+.88*Math.pow(ot,.6));ut.visible=st<.97,ut.scale.set(ht*(1+st*.7),ht*Math.max(.05,ot),ht*(1+st*.7)),ut.position.y=St[K]*ot*(1-st*.3)+.02,ut.position.x=tt*K});let Nt=1.98*ot*(1-st*.3);F.top.position.set(tt*2,Nt+(st>.9?.02:0),st*.25);let mt=F.pop<1?1+Math.sin(F.pop*Math.PI)*.35:1;F.top.scale.setScalar(mt),F.top.children[0].visible=st<.55,F.top.children[1].position.set(st*.55,st>.6?-.24:0,0),F.top.children[1].rotation.z=-st*.5,F.sc.position.y=1.68*ot+.03,F.sc.scale.set(1+st*.3,1-st*.7,1+st*.3),F.ca.rotation.x=Math.PI/2-(st>.8,0),F.ca.position.y=st>.7?.06:-.01,F.ar.forEach((ut,K)=>{ut.position.y=1.42*ot+.04,ut.rotation.z=(K?1:-1)*-st*.3});let W=Et(.1,1,st)*1.15;F.pd.visible=W>.02,F.pd.scale.set(Math.max(.01,W),1,Math.max(.01,W)),F.g.visible=F.g.visible=j<60}}}};var te={m:5},Mn=n=>({m:5,g:n}),Js=pn(9),pc=12157516,$o=9396022,pp,mp,Iy=()=>{pp||=Be({two:1}),mp||=Xn()},Ly=(n,t,e,i,s,r=1)=>{for(let o=0;o<6;o++)n.put(dt.petal(.055*r,.13*r,.15),it(t,e,i,1,1,1,o/6*qt,-.35),s,te);n.put(dt.ball(8,6),it(t,e+.02*r,i,.035*r),16765503,te)},gp=[{id:"matto",t:"Raitamatto",at:"floor",r:1.15,flat:1,cost:{flower:2},k(n){let t=new An(1.15,48,0,qt).rotateX(-Math.PI/2),e=new ps(.02,1.12,48,14).rotateX(-Math.PI/2),i=[15886396,16763228,16773590,5812392,16773590,14701898,16763228].map(s=>Ct(s));n.put(e,it(0,.03,0),16777215,te,s=>i[Math.min(6,Math.floor(Math.hypot(s.x,s.z)/1.13*7))].clone().multiplyScalar(.88+.12*Math.sin(Math.atan2(s.z,s.x)*60))),n.put(dt.ring(.02,48,6).rotateX(Math.PI/2),it(0,.02,0,1.12,1,1.12),14701898,te)}},{id:"lehtimatto",t:"Lehtimatto",at:"floor",r:1,flat:1,cost:{cone:2,flower:1},k(n){let t=new yn(1,1,10,18),e=t.attributes.position;for(let i=0;i<e.count;i++){let s=e.getX(i)*2,r=e.getY(i)+.5,o=.72*Math.pow(Math.sin(Math.PI*Math.pow(r,.75)),.8);e.setXYZ(i,s*o,.028+.02*Math.abs(Math.sin(r*30+Math.abs(s)*6))*(1-Math.abs(s)),1.15-r*2.3)}t.computeVertexNormals(),n.put(t,it(0,0,0),7320906,te,(i,s,r)=>Math.abs(i.x)<.035?Ct(14282672):r.clone().multiplyScalar(.82+.25*Math.abs(Math.sin(i.z*13+Math.abs(i.x)*8))))}},{id:"tyynyO",t:"Oranssi tyyny",at:"floor",r:.5,cost:{flower:2,cone:1},k(n){n.put(dt.soft(.5,.2,.5,.45),it(0,.2,0),16747322,te,(t,e,i)=>(Math.floor((t.x+5)*5)+Math.floor((t.z+5)*5))%2?i:i.clone().multiplyScalar(.86)),n.put(dt.ball(10,6),it(0,.4,0,.05,.03,.05),16773590,te);for(let[t,e]of[[1,1],[1,-1],[-1,1],[-1,-1]])n.put(dt.ball(8,6),it(t*.42,.2,e*.42,.07),16773590,te)}},{id:"tyynyS",t:"Sininen tyyny",at:"floor",r:.5,cost:{crystal:2,shell:1},k(n){n.put(dt.soft(.52,.19,.46,.3),it(0,.19,0),5217256,te);for(let t=0;t<9;t++){let e=t*2.4,i=.1+t%3*.13;n.put(dt.star(5,.45,.1).rotateX(-Math.PI/2),it(Math.cos(e)*i,.375-i*i*.16,Math.sin(e)*i,.045,.03,.045,e),16774340,te)}}},{id:"lyhty",t:"Lyhty",at:"floor",r:.3,cost:{shell:2,star:1},k(n){n.put(dt.cyl(.9,1,6),it(0,.05,0,.24,.1,.24),5917272,te),n.put(dt.cyl(1,1,6),it(0,.33,0,.17,.46,.17),16764784,Mn(1.3));for(let t=0;t<6;t++){let e=(t+.5)/6*qt;n.put(dt.cyl(1,1,5),it(Math.sin(e)*.2,.33,Math.cos(e)*.2,.018,.48,.018),5917272,te)}n.put(dt.cone(6),it(0,.67,0,.27,.22,.27),5917272,te),n.put(dt.ring(.14,18,6),it(0,.84,0,.08),5917272,te)}},{id:"valot",t:"Valoketju",at:"wall",h:2.3,cost:{star:2},k(n){let t=[16765788,16744298,8378623,10936426,16751312],e=[];for(let i=0;i<=24;i++){let s=i/24*2-1;e.push([s*1.5,-.16*(1-Math.pow(Math.abs((s*2+4)%2-1),2))-.04,.05])}n.put(dt.tube(e,.012,48,5),it(0,0,0),4151864,te),e.forEach((i,s)=>{s%2||n.put(dt.ball(10,8),it(i[0],i[1]-.075,.07,.055,.07,.055),t[s/2%5],Mn(1.4))})}},{id:"poyta",t:"Teep\xF6yt\xE4",at:"floor",r:.75,use:"tea",cost:{cone:3,berry:2},k(n){n.put(dt.cyl(1,1.08,26),it(0,.24,0,.52,.48,.52),8215100,te,(e,i,s)=>s.clone().multiplyScalar(.8+.3*Math.abs(Math.sin(Math.atan2(e.x,e.z)*11))));let t=new ps(.001,.6,34,12).rotateX(-Math.PI/2);n.put(dt.cyl(1,1,30),it(0,.5,0,.61,.07,.61),13211746,te),n.put(t,it(0,.538,0),14726782,te,(e,i,s)=>s.clone().multiplyScalar(.84+.2*Math.abs(Math.sin(Math.hypot(e.x,e.z)*34))));for(let[e,i,s]of[[.3,.12,16747322],[-.28,.16,5941488]])n.put(dt.cyl(1,.72,14,!0),it(e,.61,i,.095,.13,.095),s,te),n.put(dt.disc(14),it(e,.655,i,.088),10111522,te),n.put(dt.ring(.2,14,6),it(e+(e>0?.11:-.11),.61,i,.045),s,te);n.put(dt.ball(16,12),it(0,.65,-.18,.15,.13,.15),16773596,te),n.put(dt.ball(8,6),it(0,.8,-.18,.03),14701898,te),n.put(dt.tube([[.12,.62,-.18],[.22,.66,-.18],[.25,.76,-.18]],.028,8,6),it(0,0,0),16773596,te),n.put(dt.ring(.16,14,6),it(-.17,.66,-.18,.07),16773596,te)}},{id:"tuoli",t:"Nojatuoli",at:"floor",r:.75,use:"sit",seat:.34,cost:{flower:3,cone:2},k(n){n.put(dt.soft(.66,.18,.58,.5),it(0,.24,.04),14243434,te),n.put(dt.soft(.56,.12,.48,.45),it(0,.42,.08),15695750,te),n.put(dt.soft(.64,.52,.17,.45),it(0,.72,-.46,1,1,1,0,-.14),14243434,te),n.put(dt.soft(.5,.38,.1,.45),it(0,.74,-.33,1,1,1,0,-.14),15695750,te);for(let i of[1,-1]){n.put(dt.soft(.15,.26,.52,.5),it(i*.62,.42,.04),14243434,te);for(let s of[.44,-.38])n.put(dt.ball(10,8),it(i*.48,.05,s,.07),$o,te)}}},{id:"maljakko",t:"Kukkamaljakko",at:"floor",r:.32,cost:{flower:3},k(n){let t=[];for(let e=0;e<=14;e++){let i=e/14;t.push(new Wt(.09+.12*Math.sin(Math.PI*Math.min(1,i*1.25+.1)),i*.48))}n.put(new ds(t,24),it(0,0,0),4165592,te,(e,i,s)=>Math.abs(e.y-.24)<.05?Ct(16773596):s);for(let[e,i,s,r]of[[0,.95,0,16740272],[.17,.82,.06,16767050],[-.16,.85,.04,16777215],[.05,.78,.17,11111423],[-.05,.8,-.15,16747100]])n.put(dt.tube([[e*.2,.4,s*.2],[e*.6,i*.7,s*.6],[e,i,s]],.013,6,5),it(0,0,0),6268474,te),Ly(n,e,i,s,r,1.25)}},{id:"hylly",t:"Kirjahylly",at:"floor",r:.62,cost:{cone:4},k(n){for(let e of[-.55,.55])n.put(dt.box(),it(e,.62,0,.07,1.24,.34),pc,te);for(let e of[.05,.45,.85,1.24])n.put(dt.box(),it(0,e,0,1.17,.06,.36),pc,te);n.put(dt.box(),it(0,.62,-.16,1.1,1.2,.03),$o,te);let t=[14701898,5217256,16763228,5812392,11111423,16747322,8369482];for(let e=0;e<3;e++){let i=-.48;for(;i<(e===1?.1:.42);){let s=.05+Js()*.05,r=.22+Js()*.1;n.put(dt.box(),it(i+s/2,.09+e*.4+r/2,.02,s*.92,r,.22,0,0,Js()<.15?.12:0),t[Js()*7|0],te),i+=s}}n.put(dt.ball(14,10),it(.32,.6,.02,.12),16758172,te)}},{id:"kuusi",t:"Joulukuusi",at:"floor",r:.75,use:"tree",cost:{cone:3,star:1,berry:2},k(n){n.put(dt.cyl(1,.8,14),it(0,.16,0,.24,.32,.24),12603452,te),n.put(dt.cyl(1,1,8),it(0,.42,0,.07,.3,.07),$o,te);let t=[16765788,16738908,7325951,16777215];for(let e=0;e<4;e++){let i=.78-e*.17,s=.44+e*.4,r=new Ui(1,1,26,3),o=r.attributes.position;for(let a=0;a<o.count;a++){let l=Math.atan2(o.getX(a),o.getZ(a)),c=.5-o.getY(a),f=1+.13*Math.cos(l*13)*c;o.setXYZ(a,o.getX(a)*f,o.getY(a)-.1*Math.cos(l*13)*c,o.getZ(a)*f)}r.computeVertexNormals(),n.put(r,it(0,s+.3,0,i,.66,i,e),Ct(3115594).multiplyScalar(.9+e*.1),te);for(let a=0;a<9-e*2;a++){let l=a/(9-e*2)*qt+e;n.put(dt.ball(10,8),it(Math.cos(l)*i*.9,s+.03,Math.sin(l)*i*.9,.055),t[(a+e)%4],Mn((a+e)%4===0?1.2:.35))}}n.put(dt.star(5,.48,.3),it(0,2.16,0,.15),16768874,Mn(1.4))}},{id:"mobile",t:"T\xE4htimobile",at:"air",h:2.75,r:.5,cost:{star:2,crystal:2},k(n){n.put(dt.ring(.05,30,6).rotateX(Math.PI/2),it(0,0,0,.42),pc,te),n.put(dt.cyl(1,1,5),it(0,.28,0,.008,.56,.008),15260868,te);for(let t=0;t<5;t++){let e=t/5*qt,i=.28+t%3*.17;n.put(dt.cyl(1,1,4),it(Math.cos(e)*.42,-i/2,Math.sin(e)*.42,.006,i,.006),15260868,te),n.put(t%2?dt.star(5,.48,.25):dt.ball(12,8),it(Math.cos(e)*.42,-i-.08,Math.sin(e)*.42,t%2?.11:.075,t%2?.11:.075,t%2?.11:.075,e),t%2?16768874:10475775,Mn(.9))}n.put(dt.star(5,.48,.25),it(0,-.42,0,.14),16773296,Mn(1.2))}},{id:"kello",t:"Simpukkakello",at:"air",h:2.6,r:.4,use:"chime",cost:{shell:5},k(n){n.put(dt.cyl(1,1,5),it(0,.28,0,.008,.56,.008),15260868,te),n.put(dt.tube([[-.4,0,0],[0,.06,.02],[.4,0,0]],.028,10,7),it(0,0,0),13217930,te);let t=jn[0].build().build();for(let e=0;e<6;e++){let i=-.36+e*.145,s=.26+e%3*.16;n.put(dt.cyl(1,1,4),it(i,-s/2,0,.006,s,.006),15260868,te),n.put(t.clone(),it(i,-s-.2,0,.62,.62,.62,e),[16758172,16773340,16765096][e%3],te)}}},{id:"taulu",t:"Revontulitaulu",at:"wall",h:1.75,cost:{shell:2,crystal:2},k(n){let t=new yn(1.05,.74,34,24);n.put(t,it(0,0,.035),16777215,Mn(.18),e=>{let i=e.x,s=e.y/.37,r=-.42+.16*Math.sin(i*5+1)+.07*Math.sin(i*13);if(s<r)return Ct(15397631).multiplyScalar(.75+.25*Ie(i*9,s*5));let o=Math.exp(-Math.pow((s-.28-.22*Math.sin(i*4.2))*2.6,2));return Ct(1387110).lerp(Ct(3993768),o).lerp(Ct(10120447),Bt((s-.4)*o*2))});for(let[e,i,s,r]of[[0,.41,1.24,.09],[0,-.41,1.24,.09],[.57,0,.09,.9],[-.57,0,.09,.9]])n.put(dt.soft(s/2,r/2,.045,.7),it(e,i,.03),14262352,te)}},{id:"arkku",t:"Aarrearkku",at:"floor",r:.6,ice:1,use:"chest",k(n){n.put(dt.box(),it(0,.24,0,.86,.46,.54),$o,te);let t=new hn(1,1,1,18,1,!1,0,Math.PI).rotateZ(Math.PI/2);n.put(t,it(0,.47,0,.86,.24,.27,0,-Math.PI/2),pc,te);for(let e of[-.4,0,.4]){n.put(dt.box(),it(e,.24,0,.07,.48,.56),15249978,Mn(.12));let i=new Oi(1,.06,6,16,Math.PI).rotateY(Math.PI/2);n.put(i,it(e,.47,0,1,.25,.28),15249978,Mn(.12))}n.put(dt.soft(.09,.1,.04),it(0,.42,.29),16765788,Mn(.3))}},{id:"gramofoni",t:"Gramofoni",at:"floor",r:.45,ice:1,use:"music",k(n){n.put(dt.box(),it(0,.2,0,.62,.36,.56),10115636,te),n.put(dt.box(),it(0,.4,0,.68,.05,.62),12153663,te),n.put(dt.cyl(1,1,30),it(0,.445,.02,.25,.025,.25),2761776,te),n.put(dt.cyl(1,1,16),it(0,.46,.02,.08,.02,.08),14701898,te),n.put(dt.tube([[.2,.44,-.2],[.18,.62,-.24],[.05,.74,-.2]],.03,10,7),it(0,0,0),15249978,te);let t=[];for(let e=0;e<=12;e++){let i=e/12;t.push(new Wt(.03+.36*Math.pow(i,2.4),i*.62))}n.put(new ds(t,24),it(.06,.72,-.2,1,1,1,.5,.85),16763228,Mn(.14),(e,i,s)=>s.clone().multiplyScalar(.85+.15*Math.cos(Math.atan2(e.x,e.z)*8)))}},{id:"kaukoputki",t:"Kaukoputki",at:"floor",r:.5,ice:1,k(n){for(let i=0;i<3;i++){let s=i/3*qt;n.put(dt.tube([[Math.cos(s)*.36,0,Math.sin(s)*.36],[Math.cos(s)*.06,.82,Math.sin(s)*.06]],.028,4,6),it(0,0,0),$o,te)}n.put(dt.ball(12,8),it(0,.86,0,.09),15249978,te);let t=it(0,.95,0,1,1,1,.5,-.95),e=(i,s,r,o=te)=>n.put(i,t.clone().multiply(s),r,o);e(dt.cyl(1,1,18),it(0,.1,0,.12,.7,.12),4157368),e(dt.cyl(1,1,18),it(0,.48,0,.145,.16,.145),15249978),e(dt.cyl(1,1,18),it(0,-.34,0,.085,.24,.085),15249978),e(dt.disc(18),it(0,.565,0,.13),12576511,Mn(.6))}},{id:"jaalyhty",t:"J\xE4\xE4lyhty",at:"floor",r:.35,ice:1,glass:1,k(n,t){t.put(dt.cyl(1,.86,12).toNonIndexed(),it(0,.3,0,.27,.58,.27),10476799,{g:.4}),n.put(dt.cyl(1,1,10),it(0,.13,0,.07,.2,.07),16774108,Mn(.5)),n.put(dt.ball(10,8),it(0,.3,0,.045,.09,.045),16761418,Mn(3))}},{id:"lumisade",t:"Lumisadepallo",at:"floor",r:.45,ice:1,glass:1,k(n,t){n.put(dt.cyl(.86,1,24),it(0,.1,0,.36,.2,.36),11027770,te),n.put(dt.ring(.06,28,6).rotateX(Math.PI/2),it(0,.2,0,.32),15249978,te),n.put(dt.dome(20,6),it(0,.2,0,.3,.1,.3),16054527,Mn(.3)),n.put(dt.box(),it(.05,.36,0,.16,.14,.14),14256714,te),n.put(dt.cone(4),it(.05,.49,0,.15,.13,.15,.78),14701898,te);for(let[e,i]of[[-.13,.02],[-.08,-.13],[.18,-.12]])n.put(dt.cone(8),it(e,.4,i,.06,.24,.06),4168280,te);for(let e=0;e<22;e++)n.put(dt.ball(5,4),it((Js()-.5)*.44,.34+Js()*.34,(Js()-.5)*.44,.011),16777215,Mn(.8));t.put(dt.ball(26,18),it(0,.49,0,.36),11066623,{g:.05,ao:.55})}},{id:"keinuhevonen",t:"Keinuporo",at:"floor",r:.6,ice:1,use:"rock",k(n){for(let i of[-.2,.2]){let s=[];for(let r=0;r<=10;r++){let o=(r/10-.5)*1.5;s.push([i,.62-Math.cos(o)*.6,Math.sin(o)*.78])}n.put(dt.tube(s,.035,18,7),it(0,0,0),14701898,te);for(let r of[-.26,.26])n.put(dt.tube([[i,.08,r*1.25],[i*.8,.5,r]],.05,4,7),it(0,0,0),9067066,te)}n.put(dt.ball(20,14),it(0,.62,0,.23,.21,.4),13208154,te),n.put(dt.tube([[0,.68,.28],[0,.88,.4],[0,1,.44]],.11,8,10),it(0,0,0),13208154,te),n.put(dt.ball(16,12),it(0,1.05,.52,.13,.13,.2),13208154,te),n.put(dt.ball(12,8),it(0,1.02,.7,.065),14692410,Mn(.4));for(let i of[1,-1])n.put(dt.ball(8,6),it(i*.105,1.1,.58,.026),1709080,te),n.put(dt.tube([[i*.07,1.15,.44],[i*.18,1.34,.38],[i*.15,1.52,.42]],.022,8,6),it(0,0,0),15785144,te),n.put(dt.tube([[i*.16,1.3,.39],[i*.29,1.4,.44]],.018,4,5),it(0,0,0),15785144,te);n.put(dt.soft(.25,.05,.24,.5),it(0,.82,-.04),5217256,te),n.put(dt.ball(8,6),it(0,.7,-.4,.07),16773596,te)}}],ws=gp;for(let n of gp)n.mesh=()=>{if(Iy(),!n.geo){let i=new me,s=new me;n.k(i,s),n.geo=i.build(),n.gg=n.glass?s.build():null}let t=new ze,e=new ie(n.geo,pp);if(t.add(e),n.gg){let i=new ie(n.gg,mp);i.renderOrder=3,t.add(i)}return t};var xp=n=>{let{F:t,W:e,save:i}=n;n.memory("jaassa",{t:"Aarre j\xE4\xE4n sis\xE4ll\xE4",icon:"gift",h:"Jotakin v\xE4lkkyy j\xE4\xE4lohkareen sis\xE4ll\xE4."}),n.memory("sulatus",{t:"Kes\xE4 sulatti aarteen",icon:"sun"});let s=[[10.6,-10.2],[21.5,-9.2],[-10.8,8.2],[35.5,19.6],[-9.2,-21.5],[-30.4,-30.2],[20.6,15.6],[39.2,-8.4]],r=ws.filter(h=>h.ice);i.ice||={};let o=(()=>{let h=new me,v=e.rockG(5,9,2),u=v.attributes.position;for(let g=0;g<u.count;g++){let d=M=>Math.sign(M)*Math.pow(Math.abs(M),.62);u.setXYZ(g,d(u.getX(g))*.8,d(u.getY(g))*.86,d(u.getZ(g))*.74)}let y=v.toNonIndexed();return y.computeVertexNormals(),h.put(y,it(0,.72,0),9425151,{ao:1}),h.build()})(),a=Xn(),l=[];s.forEach(([h,v],u)=>{let y=Math.max(kt(h,v),fe),g=new ie(o,a);g.renderOrder=3,g.position.set(h,y-.06,v),g.rotation.y=u*1.3,g.scale.setScalar(1.15),n.scene.add(g);let d={i:u,x:h,z:v,y,m:g,melt:1,item:null,float:nn(h,v)>.3,wob:0,sl:0,pd:null};d.float||(d.pd=n.puddle(h,v,.01)),l.push(d),c(d)});function c(h){let v=l.map(b=>b.id),u=r.find(b=>!i.own[b.id]&&!v.includes(b.id));h.id=u?u.id:"mix",h.item=u?u.mesh():(()=>{let b=new ze;return n.kinds.forEach((_,T)=>{let S=new ie(_.geo,Be({two:1}));S.position.set(Math.cos(T)*.22,.1+T*.09,Math.sin(T)*.22),b.add(S)}),b})();let y=new Fn().setFromObject(h.item),g=y.getSize($()),d=y.getCenter($()),M=h.holder=new ze;h.item.position.sub(d),M.add(h.item),M.scale.setScalar(.92/Math.max(g.x,g.y,g.z)),M.position.set(h.x,h.y+.72,h.z),n.scene.add(M),h.state="ice"}let f=h=>l.find(v=>v.state==="ice"&&v.melt<.3&&Math.hypot(v.x-n.lead.pos.x,v.z-n.lead.pos.z)<h),m=h=>{h.wob=1,n.snd("knock"),t.burst(t.T.star,$(h.x,h.y+1,h.z),8,{c:[14676735,16777215],s:.1,sp:1.6,up:1.5,life:.8}),n.lead.play("sniff",1),n.after(.7,()=>{n.emote(n.mate,"sun",2.6),n.find("jaassa",()=>$(h.x,h.y+.7,h.z),1.3,.1)})};return n.taps.push({r:.9,p:()=>{let h=f(12);return h?$(h.x,h.y+.7,h.z):null},do(){let h=f(12),v=Math.atan2(n.lead.pos.x-h.x,n.lead.pos.z-h.z);n.goal={x:h.x+Math.sin(v)*1.55,z:h.z+Math.cos(v)*1.55,then:()=>m(h)}}}),{id:"ice",update(h){var u;let v=n.lead.pos;for(let y of l){let g=Math.hypot(y.x-v.x,y.z-v.z),d=(n.started&&!n.waving?n.season:n.nAt(y.x,y.z))>.5;if(d&&n.started&&n.season>.5&&y.melt<.2&&(y.w=1),!d&&!y.w){y.melt=1,y.m.visible=!1,y.holder&&(y.holder.visible=!1),y.pd&&(y.pd.visible=!1);continue}if(g>45&&y.state!=="free"){y.m.visible=y.holder?y.holder.visible=!1:!1,!d&&y.state==="ice"&&(y.melt=1),d&&(y.melt=0);continue}if(y.wob=Math.max(0,y.wob-h*1.6),y.state==="gone"){y.m.visible=!1,d&&g>20&&(y.sl+=h)>45&&(y.sl=0,c(y),y.melt=0),y.pd&&y.pd.scale.setScalar(ne(y.pd.scale.x,.01,.3,h));continue}if(y.state==="ice"){let p=y.melt;y.melt=Bt(y.melt+(d?-h*1.6:h/2.6)),p<.05&&y.melt>=.05&&g<16&&(n.snd("crack"),n.after(.5,()=>n.snd("melt"))),!d&&y.melt<1&&Math.random()<h*16&&t.put({t:t.T.drop,p:$(y.x+et(-.7,.7),y.y+et(.2,1.3)*(1-y.melt),y.z+et(-.7,.7)),v:$(et(-.6,.6),.6,et(-.6,.6)),g:-7,s:.06,c:n.C.drop,life:.6,add:.4}),y.melt>=1&&g<40&&!d&&(y.state="free",t.sparkle($(y.x,y.y+.8,y.z),20),g<14&&(n.snd("gift"),n.foxes.forEach(x=>x.happy=1.5),n.find("sulatus",()=>$(y.x,y.y+.7,y.z),1.5,.5)))}let M=1-Et(0,1,y.melt),b=Math.sin(y.wob*22)*.07*y.wob;y.m.visible=M>.02,y.m.scale.set(1.15*(.35+.65*M)*(y.melt>.01?1+y.melt*.25:1),1.15*M,1.15*(.35+.65*M)),y.m.rotation.z=b;let _=y.holder;_.visible=!0;let T=n.U.uTime.value,S=y.state==="free";if(S?(y.fy=ne(y.fy??.5,y.float?.3:.62,3,h),_.position.y=(y.float?fe:y.y)+y.fy+Math.sin(T*2.2+y.i)*.07,_.rotation.y+=h*1.1,Math.random()<h*4&&t.put({t:t.T.star,p:$(y.x+et(-.5,.5),_.position.y+et(-.2,.6),y.z+et(-.5,.5)),v:$(0,.3,0),s:.12,c:Ct(16773296),life:.8})):(y.fy=void 0,_.position.y=y.y+.72,_.rotation.y=y.i+Math.sin(T*.5)*.1,_.rotation.z=b,g<18&&d&&Math.random()<h*1.6&&t.put({t:t.T.star,p:$(y.x+et(-.4,.4),y.y+et(.4,1.2),y.z+et(-.4,.4)),s:.2,c:Ct(16774088),life:.8})),y.pd){let p=S||!d?Et(.2,1,y.melt)*1.1:.01;y.pd.scale.setScalar(ne(y.pd.scale.x,Math.max(.01,p),3,h)),y.pd.visible=y.pd.scale.x>.03}if(S&&g<1.35&&!n.lock)if(y.state="gone",y.sl=0,n.scene.remove(_),y.holder=null,t.sparkle($(y.x,y.y+.9,y.z),26),n.snd("gift"),n.foxes.forEach((p,x)=>n.after(x*.12,()=>{p.play("hop",.7),p.happy=1.6})),navigator.vibrate&&navigator.vibrate([20,40,20]),y.id==="mix")n.kinds.forEach((p,x)=>n.after(x*.15,()=>n.give(p.id,2,$(y.x,y.y+1,y.z))));else{let p=ws.find(x=>x.id===y.id);i.own[p.id]=1,n.store(),n.ui.toast("Pes\xE4\xE4n uutta!",p.t,p.img),(u=n.newDecor)==null||u.call(n,p)}else S&&d&&(y.state="ice",y.melt=.99)}}}};var vp=async n=>{let{F:t,W:e,save:i,scene:s}=n,r=200,o=5,a=pn(31),l=Be({two:1}),c={m:5},f=Ct(2889225),m=(W,ut=l)=>{let K=new ie(W.build(),ut);return s.add(K),K};n.memory("koti",{t:"Oma pes\xE4",icon:"home",h:"Kumpareessa on py\xF6re\xE4 ovi."}),n.memory("sisustus",{t:"Pes\xE4st\xE4 tuli kodikas",icon:"sofa"});let h=(W,ut,K)=>{let ht=W-r,z=ut,N=Math.hypot(ht,z),J=o-.35-K;N>J&&(ht*=J/N,z*=J/N),z>3.1&&(z=3.1);let X=r+ht,pt=z,Mt=X-(r+2.75),wt=pt+3.35,Dt=Math.hypot(Mt,wt),Ft=1+K;return Dt<Ft?[r+2.75+Mt/Dt*Ft,-3.35+wt/Dt*Ft]:[X,pt]},v={id:"den",x:r,z:0,h:()=>0,keep:h,cam(W,ut,K,ht){let z=n.decorating?0:1,N=xt(ut.x,K.x,.3)-r;W.p.set(r+(n.panX??Bt(N,-3.4,3.4)*xt(.5,.86,ht)),xt(3.6,5.2,ht),xt(8.6,9.8,ht)),W.l.set(r+(n.panX??Bt(N,-3.4,3.4)*xt(.55,.9,ht)),xt(1.15,1,ht),-.9),W.f=xt(44,57,ht),W.k=3.4}};Wo.push(v),v.col=2889225;{let W=new me;for(let Ft=-14;Ft<14;Ft++){let q=new yn(.62,16,4,30).rotateX(-Math.PI/2),Y=.84+a()*.22,I=a()*4;W.put(q,it(r+(Ft+.5)*.62,0,2),12618324,c,(rt,ct,nt)=>{let H=(Ft+.5)*.62+rt.x,ft=rt.z+2,gt=Math.abs(rt.x)>.3,At=Math.abs((ft+I+40)%4.2-2.1)<.24;return nt.clone().multiplyScalar(Y*(gt?.62:1)*(At?.86:1)*(.93+.12*Ie(H*14,ft*.8+I))).lerp(f,Et(4.9,7.4,Math.hypot(H,ft)))})}let ut=96,K=22,ht=[],z=[],N=-Math.PI*.6,J=Math.PI*.6;for(let Ft=0;Ft<=K;Ft++)for(let q=0;q<=ut;q++){let Y=xt(N,J,q/ut),I=Ft/K,rt=I<.55?I/.55*2.5:2.5+Math.sin((I-.55)/.45*Math.PI/2)*3,ct=I<.55?o+.12*Math.sin(I*5):o*Math.cos((I-.55)/.45*Math.PI/2*.9),nt=Ie(Y*6,rt*1.6)*.07;if(ht.push(r+Math.sin(Y)*(ct+nt),rt,-Math.cos(Y)*(ct+nt)),q<ut&&Ft<K){let H=Ft*(ut+1)+q;z.push(H,H+1,H+ut+1,H+1,H+ut+2,H+ut+1)}}let X=new Fe;X.setAttribute("position",new ae(ht,3)),X.setIndex(z),X.computeVertexNormals();let pt=Ct(15981748),Mt=Ct(13081190),wt=Ct(8214070);W.put(X,it(0,0,0),16777215,c,Ft=>{let q=Ft.y,Y=Ie(Ft.x*3,Ft.y*3+Ft.z*2);if(q<.95){let I=Math.atan2(Ft.x-r,-Ft.z),rt=Math.abs(I*9%1);return Mt.clone().multiplyScalar(.72+.1*Y).lerp(f,Et(1.6,1.86,Math.abs(Math.atan2(Ft.x-r,-Ft.z))))}return pt.clone().lerp(Mt,Bt((q-2.2)*.5+Y*.22)).lerp(wt,Et(3,4,q)*.5).lerp(f,Math.max(Et(3.2,5,q),Et(1.6,1.86,Math.abs(Math.atan2(Ft.x-r,-Ft.z)))))});for(let Ft=0;Ft<=44;Ft++){let q=xt(-1.86,1.86,Ft/44);Math.abs(q-.7)<.28||W.put(dt.soft(.165,.5,.05,.7),it(r+Math.sin(q)*(o-.1),.47,-Math.cos(q)*(o-.1),1,1,1,-q),Ct(11565640).multiplyScalar(.86+a()*.24).lerp(f,Et(1.55,1.84,Math.abs(q))),c)}let Dt=(Ft,q,Y,I,rt=-1.88,ct=1.88)=>{let nt=[];for(let H=0;H<=40;H++){let ft=xt(rt,ct,H/40);nt.push([r+Math.sin(ft)*Ft,q,-Math.cos(ft)*Ft])}W.put(dt.tube(nt,Y,70,7),it(0,0,0),I,c,(H,ft,gt)=>gt.clone().lerp(f,Et(1.55,1.84,Math.abs(Math.atan2(H.x-r,-H.z)))))};Dt(o-.1,1,.065,9396022,-1.88,.42),Dt(o-.1,1,.065,9396022,.98,1.88),Dt(o-.05,.06,.07,8015660);for(let[Ft,q,Y]of[[-1.5,-.9,.15],[-.55,-.1,.13],[.25,.6,.16],[1,1.55,.14]]){let I=[];for(let rt=0;rt<=10;rt++){let ct=rt/10,nt=xt(Ft,q,ct),H=xt(2.35,5.2,Math.pow(ct,.8)),ft=xt(o+.02,o*.16,Math.pow(ct,1.5));I.push([r+Math.sin(nt)*ft,H,-Math.cos(nt)*ft])}W.put(dt.tube(I,Y,26,9),it(0,0,0),9069122,c,(rt,ct,nt)=>nt.clone().multiplyScalar(.8+.3*Math.abs(Ie(rt.y*6,rt.x*4))).lerp(f,Et(3.3,4.7,rt.y)))}W.put(dt.ring(.2,40,10).rotateX(Math.PI/2),it(r-2.95,.26,-2.55,1.22,1.25,1.02,.62),12157516,c,(Ft,q,Y)=>Y.clone().multiplyScalar(.78+.3*Math.abs(Math.sin(Math.atan2(Ft.x,Ft.z)*26+Ft.y*14)))),W.put(dt.soft(1.12,.2,.92,.3),it(r-2.95,.24,-2.55,1,1,1,.62),16773336,c),W.put(dt.soft(.4,.13,.25,.4),it(r-3.45,.5,-2.75,1,1,1,.62,.25),16751178,c),W.put(dt.soft(.4,.13,.25,.4),it(r-2.75,.5,-3.22,1,1,1,.62,.25),6992114,c),m(W),await 0}{let ut=new ze;ut.position.set(r+Math.sin(-.62)*(o-.16),1.95,-Math.cos(-.62)*(o-.16)),ut.rotation.y=.62;let K=new me;K.put(dt.ring(.11,40,10),it(0,0,0,.8),10118712,c),K.put(dt.box(),it(0,0,.02,.07,1.5,.06),10118712,c),K.put(dt.box(),it(0,0,.02,1.5,.07,.06),10118712,c),K.put(dt.soft(.92,.05,.2,.6),it(0,-.84,.14),12157516,c),ut.add(new ie(K.build(),l));let ht=new An(.79,40),z=ke({u:{uNo:an},v:"varying vec2 vQ; varying vec3 vP; void main(){ vQ=position.xy/.79; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",f:"uniform sampler2D uNo; varying vec2 vQ; varying vec3 vP; void main(){ vec4 t=timeAt(vP); vec3 V=normalize(vP-cameraPosition); vec2 q=vQ+V.xy*.35; float h1=-.18+.14*sin(q.x*2.6+1.)+.03*sin(q.x*17.), h2=-.42+.10*sin(q.x*3.4+3.); float tr=texture(uNo,vec2(q.x*.8,.3)).g; h1+=tr*.24; vec3 d=mix(vec3(1.,.96,.80),vec3(.38,.74,.98),smoothstep(-.3,.7,q.y)); d=mix(d,vec3(.34,.56,.28),smoothstep(.01,-.01,q.y-h1)); d=mix(d,vec3(.46,.72,.22),smoothstep(.01,-.01,q.y-h2)); vec3 n=mix(vec3(.16,.34,.60),vec3(.03,.06,.24),smoothstep(-.2,.9,q.y)); float w=texture(uNo,vec2(q.x*.25+uTime*.006,.2)).r; float au=exp(-pow((q.y-.28-(w-.5)*.8)*3.6,2.)); n+=mix(uAurA,uAurB,smoothstep(.2,.8,q.y))*au*.6; n=mix(n,vec3(.30,.44,.72),smoothstep(.01,-.01,q.y-h1)); n=mix(n,vec3(.70,.82,1.),smoothstep(.01,-.01,q.y-h2)); for(int i=0;i<3;i++){ float f=float(i)+1.; vec2 s=q*(3.+f*1.5)+vec2(sin(uTime*.4+f)*.4,uTime*(.35+.12*f)); vec2 c=floor(s); float r=h21(c+f*7.); n+=smoothstep(.10,.03,length(fract(s)-.5-(vec2(r,h21(c+3.))-.5)*.6))*step(.55,r)*.8; } vec3 c=mix(d*1.15,n,t.x); c+=smoothstep(.62,1.05,length(vQ))*mix(vec3(0.),vec3(.8,.9,1.),t.x)*.9; c+=smoothstep(.03,.0,abs(dot(vQ,vec2(.7,.7))-.25))*.06; gl_FragColor=fin(c); }"}),N=new ie(ht,z);N.position.z=-.02,ut.add(N),s.add(ut)}let u=r+2.95,y=-3.65;{let W=new me,ut=12102552,K=-.69,ht=(I,rt,ct)=>{let nt=Math.sin(K),H=Math.cos(K);return[u+I*H+ct*nt,rt,y-I*nt+ct*H]};for(let I=0;I<9;I++){let rt=I/8*Math.PI,[ct,nt,H]=ht(Math.cos(rt)*.66,.62+Math.sin(rt)*.62,.3);W.put(e.rockG(I,4,1),it(ct,nt,H,.23,.21,.3,K,0,rt),Ct(ut).multiplyScalar(.82+a()*.34),c)}for(let I of[1,-1])for(let rt=0;rt<2;rt++){let[ct,nt,H]=ht(I*.68,.16+rt*.3,.3);W.put(e.rockG(rt+I,7,1),it(ct,nt,H,.25,.2,.32,K),Ct(ut).multiplyScalar(.82+a()*.34),c)}let[z,,N]=ht(0,0,-.1);W.put(dt.soft(1.06,1.05,.42,.55),it(z,1.05,N,1,1,1,K),14206116,c);let[J,X,pt]=ht(0,1.52,.22);W.put(dt.soft(1.15,.07,.36,.6),it(J,X,pt,1,1,1,K),10118712,c),W.put(dt.cyl(.55,.75,16),it(z,2.9,N,.85,1.9,.5,K),14206116,c);let[Mt,,wt]=ht(0,0,.345);W.put(new An(.62,28).scale(1,1.05,1),it(Mt,.58,wt,1,1,1,K),1838858,c);for(let[I,rt]of[[-.2,.3],[.2,-.3],[0,0]]){let[ct,nt,H]=ht(I,.16+(I?0:.12),.48);W.put(dt.cyl(1,1,9),it(ct,nt,H,.075,.62,.075,K+rt,0,Math.PI/2),6964784,c)}let[Dt,,Ft]=ht(0,0,.52);W.put(dt.soft(.44,.07,.16),it(Dt,.07,Ft,1,1,1,K),16738852,{m:5,g:.9});let[q,,Y]=ht(0,0,.75);W.put(dt.soft(1,.045,.42,.6),it(q,.03,Y,1,1,1,K),11049608,c),m(W),n.hearth=$(Dt,.35,Ft)}let g=new ze;{let W=new me;for(let K of[0,.62]){W.put(dt.box(),it(0,K,0,2.5,.07,.42),11565640,c);for(let ht of[-1.05,1.05])W.put(dt.tube([[ht,K-.03,.16],[ht,K-.12,-.02],[ht,K-.26,-.12]],.03,6,6),it(0,0,0),9396022,c)}let ut=.02;g.position.set(r+Math.sin(ut)*(o-.34),1.52,-Math.cos(ut)*(o-.34)),g.rotation.y=-ut,g.add(new ie(W.build(),l)),s.add(g)}let d=[],M=()=>{d.forEach(W=>g.remove(W)),d.length=0,n.kinds.forEach((W,ut)=>{let K=Math.min(3,i.bag[W.id]||0),ht=W.shelfM||=W.ice?W.iceM:l;for(let z=0;z<K;z++){let N=new ie(W.geo,W.shelfM);N.position.set(-.82+ut%3*.82+(z-(K-1)/2)*.23,(ut<3?.62:0)+.04,.02+z%2*.06),N.scale.setScalar(.92),N.rotation.y=z*1.3,g.add(N),d.push(N)}})},b=new ze,_=-1.42;{let W=new me,ut=r+Math.sin(_)*(o-.16),K=-Math.cos(_)*(o-.16),ht=new ze;ht.position.set(ut,0,K),ht.rotation.y=-_,W.put(dt.ring(.1,44,10),it(0,1.02,.04,1.04),9396022,c),ht.add(new ie(W.build(),l));let z=ke({v:"varying vec2 vQ; varying vec3 vP; void main(){ vQ=position.xy; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",f:"varying vec2 vQ; varying vec3 vP; void main(){ vec4 t=timeAt(vP); float h=-.35+.08*sin(vQ.x*4.); vec3 d=mix(vec3(1.15,1.1,.9),vec3(.55,.85,1.),smoothstep(-.2,.9,vQ.y)); d=mix(d,vec3(.52,.78,.26)*(1.-.35*(h-vQ.y)),smoothstep(.02,-.02,vQ.y-h)); vec3 n=mix(vec3(.62,.76,1.),vec3(.08,.14,.36),smoothstep(-.4,.5,vQ.y)); gl_FragColor=fin(mix(d*1.2,n,t.x)); }"}),N=new ie(new An(1,40),z);N.position.set(0,1.02,-.02),ht.add(N);let J=new me;J.put(dt.cyl(1,1,40).rotateX(Math.PI/2),it(.98,0,0,.98,.98,.1),14711356,c,(pt,Mt,wt)=>wt.clone().multiplyScalar(Math.abs((pt.x*2.5+10)%1-.5)>.46?.72:.92+.1*Ie(pt.x*3,pt.y))),J.put(dt.ball(12,8),it(1.62,0,.1,.07),16765788,{m:5,g:.3});for(let pt of[.45,-.45])J.put(dt.soft(.42,.045,.03,.6),it(.48,pt,.07),5917272,c);J.put(dt.ring(.16,22,7),it(.98,.32,.06,.22),9396022,c),J.put(dt.disc(20).rotateX(Math.PI/2),it(.98,.32,.056,.21),12576511,{m:5,g:.5});let X=new ie(J.build(),l);X.position.set(-.98,1.02,.06),ht.add(X),b.leaf=X,ht.updateMatrixWorld(!0),s.add(ht),b.p=$(ut,1.1,K)}i.own.matto||=1,i.den||=[{id:"matto",x:.1,z:.7,a:0},{id:"lyhty",x:-4,z:-.9,a:0}],i.own.lyhty||=1;let T=[],S=W=>W.d.at==="air";for(let W of ws){let ut=W.mesh();W.img=n.pictureOf(ut,W.at==="wall"?.25:.5,128,W.flat?.7:.25),ws.indexOf(W)%4===3&&await new Promise(K=>setTimeout(K,0))}let p=W=>{if(W.d.at==="wall"){let ut=W.s.x,K=o-.13;W.g.position.set(r+Math.sin(ut)*K,W.s.z,-Math.cos(ut)*K),W.g.rotation.y=-ut}else W.g.position.set(r+W.s.x,(W.d.at==="air"?W.d.h:W.d.flat?.002*(T.indexOf(W)+1):0)+(W.lift||0),W.s.z),W.g.rotation.y=W.s.a},x=W=>{let ut=ws.find(ht=>ht.id===W.id);if(!ut)return null;let K={d:ut,s:W,g:ut.mesh(),lift:0};return s.add(K.g),T.push(K),p(K),K};i.den.forEach(x);let E=null,w=null,R=n.ui.$("div","tool",n.ui.root),P=(W,ut,K)=>{let ht=n.ui.$("button","",R,n.ui.icon(W));ht.setAttribute("aria-label",ut),ht.onclick=z=>{z.stopPropagation(),K()}};P("turn","K\xE4\xE4nn\xE4",()=>{w&&(w.s.a+=Math.PI/4,p(w),n.snd("put"),n.store())}),P("bin","Laita talteen",()=>{if(!w)return;let W=w;w=null,L(W),n.snd("pop"),A()});let L=W=>{s.remove(W.g),T.splice(T.indexOf(W),1),i.den.splice(i.den.indexOf(W.s),1),n.store()},U=W=>{let ut=n.panX??0,K=[0,.9],ht=-9;if(W.at==="floor")for(let X=0;X<60;X++){let pt=h(r+ut+et(-1.9,1.9),et(-2.2,2),.5+(W.r||.5)*.6),Mt=1.4;for(let wt of T)!wt.d.flat==!W.flat&&wt.d.at==="floor"&&(Mt=Math.min(Mt,Math.hypot(wt.g.position.x-pt[0],wt.g.position.z-pt[1])-(wt.d.r||.5)-(W.r||.5)));Mt-=Math.abs(pt[1]-.6)*.12,Mt=Math.min(Mt,Math.hypot(pt[0]-r+2.95,pt[1]+2.55)-1.2-(W.r||.5)),Mt>ht&&(ht=Mt,K=[pt[0]-r,pt[1]])}let z=W.at==="wall"?{id:W.id,x:Me([-1.15,.28,1.2,-.12]),z:W.h,a:0}:{id:W.id,x:W.at==="air"?Bt(ut,-2.6,2.6):K[0],z:W.at==="air"?-.4:K[1],a:0};i.den.push(z);let N=x(z);w=N,N.pop=1;let J=N.g.position.clone();return J.y+=.5,t.sparkle(J,18),n.snd("gift"),n.foxes.forEach(X=>{X.happy=1.6,X.wag=2}),n.store(),i.den.length>4&&n.find("sisustus",()=>$(r,1.2,-1),3.4,.8),N};n.den={x:r,placed:T,inside:h,put(W,ut,K,ht=0){i.own[W]=1;let z={id:W,x:ut,z:K,a:ht};return i.den.push(z),x(z)}};let k=W=>W.cost&&Object.entries(W.cost).every(([ut,K])=>(i.bag[ut]||0)>=K),V=null,A=()=>{if(!V)return;let W=V.scrollLeft;V.innerHTML="";let ut=K=>{let ht=i.own[K.id],z=T.some(N=>N.d===K);return ht&&!z?0:k(K)&&!ht?1:!ht&&K.cost?2:z?3:4};[...ws].sort((K,ht)=>ut(K)-ut(ht)).forEach(K=>{let ht=i.own[K.id],z=T.find(pt=>pt.d===K);if(K.ice&&!ht)return;let N=n.ui.$("button","it"+(ht||k(K)?"":" no")+(z?" in":""),V),J=n.ui.$("img","",N);J.src=K.img,J.alt="",n.ui.$("span","",N).textContent=K.t;let X=n.ui.$("div","pr",N);if(ht)X.textContent=z?"pes\xE4ss\xE4":"aseta";else for(let pt in K.cost){let Mt=n.ui.$("span",(i.bag[pt]||0)>=K.cost[pt]?"ok":"",X),wt=n.ui.$("img","",Mt);wt.src=n.kinds.find(Dt=>Dt.id===pt).img,wt.alt="",Mt.append(" "+Math.min(i.bag[pt]||0,K.cost[pt])+"/"+K.cost[pt])}N.onclick=()=>{if(z){w=z,n.panX=Bt(z.g.position.x-r,-3,3),n.snd("tap");return}if(!ht){if(!k(K)){n.snd("dull",1),N.animate([{transform:"translateX(-5px)"},{transform:"translateX(5px)"},{transform:"none"}],{duration:220});return}for(let pt in K.cost)i.bag[pt]-=K.cost[pt];i.own[K.id]=1,M()}U(K),A()}}),V.scrollLeft=W};function F(){n.decorating=!0,n.panX=Bt(n.lead.pos.x-r,-2.4,2.4),n.ui.mode("pick",!0),w=null;let W=[[r-3.7,-.6,.9],[r-3,.5,.9]],ut=0,K=null,ht=null,z=(N,J)=>{let X=null,pt=1,Mt=innerHeight/(2*Math.tan(n.camera.fov*Math.PI/360));for(let wt of T){let Dt=wt.g.position.clone();Dt.y+=wt.d.at==="floor"?wt.d.flat?0:.4:wt.d.at==="air"?-.25:0;let Ft=n.toScreen(Dt),q=Math.hypot(Ft.x-N,Ft.y-J)/((wt.d.r||.7)*Mt/n.camera.position.distanceTo(Dt)+12)*(wt.d.flat?1.7:1);q<pt&&(pt=q,X=wt)}return X};n.start({id:"decor",quiet:1,down(N,J){let X=z(N,J);if(X){K=X,w=X,X.pop=.5,n.snd("hop");let pt=n.ground(N,J);K.ox=X.d.at==="floor"&&pt?X.g.position.x-pt.x:0,K.oz=X.d.at==="floor"&&pt?X.g.position.z-pt.z:0,Math.abs(K.ox)>1.4&&(K.ox=0),Math.abs(K.oz)>1.4&&(K.oz=0)}else ht={x:N,p:n.panX},w=null;return!0},move(N,J){if(ht){n.panX=Bt(ht.p-(N-ht.x)*.011,-3.4,3.4);return}if(!K)return;let X=K,pt=n.rayTo(N,J);if(X.d.at==="wall"){let Mt=pt.origin.x-r,wt=pt.origin.z,Dt=pt.direction.x**2+pt.direction.z**2,Ft=Mt*pt.direction.x+wt*pt.direction.z,q=Mt*Mt+wt*wt-(o-.2)**2,Y=Ft*Ft-Dt*q;if(Y>0){let I=(-Ft+Math.sqrt(Y))/Dt,rt=Mt+pt.direction.x*I,ct=wt+pt.direction.z*I,nt=pt.origin.y+pt.direction.y*I;X.s.x=Bt(Math.atan2(rt,-ct),-1.75,1.75),X.s.z=Bt(nt,1.25,2.6)}}else{let Mt=X.d.at==="air"?X.d.h-.3:0,wt=(Mt-pt.origin.y)/pt.direction.y;if(wt>0){let Dt=pt.origin.x+pt.direction.x*wt+(K.ox||0),Ft=pt.origin.z+pt.direction.z*wt+(K.oz||0);[Dt,Ft]=h(Dt,Ft,(X.d.flat?.1:.15)+(X.d.r||.5)*.5),X.s.x=Dt-r,X.s.z=Ft}}n.panX=Bt(ne(n.panX,X.g.position.x-r,1.2,1/60),-3.4,3.4),p(X)},up(){K&&(K.pop=.6,n.snd("put"),t.burst(t.T.puff,K.g.position.clone(),5,{c:[16773336],s:.16,sp:1,up:.4,life:.5,add:.2,a:.5}),n.store()),K=ht=null},stop(){n.decorating=!1,n.foxes.forEach(N=>{N.lookAt=null,N.set("stand")}),n.panX=void 0,w=null,V=null,n.ui.sheet(null),n.ui.mode("pick",!1),R.classList.remove("on")},update(N){for(let J of T)J.lift=ne(J.lift,J===K?.22:0,14,N);ut+=N,n.foxes.forEach((J,X)=>{let[pt,Mt,wt]=W[X],Dt=Math.hypot(pt-J.pos.x,Mt-J.pos.z);if(Dt>.25&&ut<5){let Ft=Math.min(3.4,Dt*4);J.yaw=Re(J.yaw,Math.atan2(pt-J.pos.x,Mt-J.pos.z),9,N),J.pos.x+=(pt-J.pos.x)/Dt*Ft*N,J.pos.z+=(Mt-J.pos.z)/Dt*Ft*N,J.speed=Ft,J.set("stand")}else J.speed=0,J.yaw=Re(J.yaw,wt,6,N),J.set("sit"),J.lookAt=K?K.g.position:null})}}),n.ui.sheet(N=>{let J=n.ui.$("div","sh",N);n.ui.$("span","",J,"Sisusta pes\xE4\xE4");let X=n.ui.$("button","x",J,'<svg viewBox="0 0 24 24"><path d="M5 13l5 5L19 7" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>');X.setAttribute("aria-label","Valmis"),X.onclick=()=>n.stop(),V=n.ui.$("div","row",N),A()})}let B=n.ui.$("div","fur",n.ui.root);n.denBar=B;{let W=n.ui.$("button","",B,n.ui.icon("sofa")+"<span>Sisusta</span>");W.onclick=ut=>{ut.stopPropagation(),n.snd("tap"),!n.act&&!n.lock&&F()}}let j={tea(W){n.foxes.forEach((K,ht)=>{K.play("nod",1),K.happy=1.8});let ut=W.g.position.clone();ut.y=.75;for(let K=0;K<6;K++)n.after(K*.25,()=>t.put({t:t.T.puff,p:ut.clone().add($(et(-.3,.3),0,et(-.1,.2))),v:$(0,.5,0),s:.08,s2:.2,life:1.4,a:.45,add:.2,c:n.C.white,wob:.6}));n.snd("pop")},chime(W){for(let ut=0;ut<6;ut++)n.after(ut*.11,()=>n.snd("spark"));W.wob=1.6},tree(W){for(let ut=0;ut<5;ut++)n.after(ut*.14,()=>t.sparkle(W.g.position.clone().add($(et(-.5,.5),et(.6,2),.4)),6));n.snd("gift")},music(W){W.play=W.play>0?0:16,n.snd("tap")},rock(W){W.rock=5,n.snd("giggle",700)},chest(W){n.snd("open"),n.kinds.forEach((ut,K)=>n.after(.2+K*.06,()=>t.burst(t.T.star,W.g.position.clone().setY(.7),4,{c:[16765788,16777215],s:.14,sp:1.2,up:2.6,g:-3,life:1})))}};for(let W=0;W<14;W++)n.taps.push({r:.6,when:()=>n.room===v&&T[W]&&!T[W].d.flat,p:()=>T[W].g.position.clone().setY(T[W].d.at==="floor"?.5:T[W].g.position.y),do(){let ut=T[W],K=()=>{ut.wob=1,n.snd("put"),j[ut.d.use]?j[ut.d.use](ut):n.foxes.forEach(ht=>ht.happy=1.1)};if(ut.d.at==="floor"){let ht=Math.atan2(n.lead.pos.x-ut.g.position.x,n.lead.pos.z-ut.g.position.z),z=(ut.d.r||.5)+.75,N=h(ut.g.position.x+Math.sin(ht)*z,ut.g.position.z+Math.cos(ht)*z,.5);n.goal={x:N[0],z:N[1],then:K}}else K()}});let st=$(r-2.95,0,-2.55);n.spots.push({id:"bed",icon:"zz",label:"Torkuille",r:2.3,p:()=>st.clone().setY(1),do(){let W=0,ut=[[-.6,.22,.9],[.5,-.34,-.6]],K=n.foxes.map(ht=>ht.pos.clone());n.start({id:"nap",update(ht){W+=ht,n.foxes.forEach((z,N)=>{let[J,X,pt]=ut[N],Mt=Et(0,.7,W-N*.12);z.pos.set(xt(K[N].x,st.x+J,Mt),xt(0,.42,Mt)+Math.sin(Mt*Math.PI)*.6,xt(K[N].z,st.z+X,Mt)),z.yaw=Re(z.yaw,.62+pt,5,ht),z.speed=0,z.vel.set(0,0,0),W>.9+N*.3&&z.set("sleep"),W>2&&(z.zt=(z.zt||0)-ht)<0&&(z.zt=1.6,n.zzz(z,.9))}),n.joy.on&&W>1.2&&n.stop()},tap(){W>1.2&&n.stop()},stop(){n.foxes.forEach((ht,z)=>{let N=h(st.x+1.6+z*1.1,st.z+1.4,.5);n.place(ht,N[0],N[1],.4),ht.play(z?"yawn":"shake",1)})},cam(ht){n.orbit(ht,st.x+.2,0,st.z,.22,5,2.4,.7),ht.f=xt(40,50,n.portrait()),ht.k=2}})}});let ot=e.den,Pt=null,tt=()=>{let W=n.lead.pos;Pt=null,n.travel(()=>{n.yawOut=n.camYaw,n.place(n.lead,r-2.6,.2,.9),n.place(n.mate,r-3.3,1.2,.9),n.season>.5&&e.trail.fade(0),M(),n.after(.9,()=>n.find("koti",()=>$(r-1,1.1,0),3))}),n.snd("open")},St=()=>n.travel(()=>{n.place(n.lead,ot.x-.1,ot.z+2.2,0),n.place(n.mate,ot.x+1.4,ot.z+2.4,0),n.camYaw=.1});n.enterDen=tt,n.leaveDen=St,n.homeKey=()=>{!n.started||n.lock||n.swap||n.act&&!n.act.swap||(n.act&&n.stop(),n.room===v?St():tt())},v.leave=St;let zt=null;n.spots.push({id:"door",icon:"home",label:"Pes\xE4\xE4n",r:3,p:()=>$(ot.x,ot.y+1,ot.z+.4),do:tt},{id:"exit",icon:"out",label:"Ulos",r:2.4,p:()=>$(b.p.x+.5,1.2,b.p.z+.1),do:St}),n.newDecor=()=>{};let Nt=0,mt=0;return{id:"den",update(W){let ut=n.room===v;if(ut!==zt&&(zt=ut,n.ui.homeB.innerHTML=n.ui.icon(ut?"out":"home"),ut&&M()),!ut){n.season>.5&&Math.hypot(ot.x-n.lead.pos.x,ot.z-n.lead.pos.z)<26&&(Nt-=W)<0&&(Nt=.35,t.put({t:t.T.puff,p:e.chimney.clone(),v:$(.12,.55,0),s:.18,s2:.6,life:3.2,a:.28,add:.1,c:Ct(14213876),wob:.4}));return}let K=oi(r,1,0);b.o=ne(b.o??(K>.5?0:1),K>.5?0:1,2.4,W),b.leaf.rotation.y=-b.o*1.9;let ht=K*(.85+.15*Math.sin(he.uTime.value*9)*Math.sin(he.uTime.value*5.3));he.uFire.value.set(n.hearth.x-.3,1,n.hearth.z+.6,.12+ht*1.15),n.near={fire:K},Math.random()<W*(2+26*K)&&t.put({t:t.T.puff,p:n.hearth.clone().add($(et(-.24,.24),et(-.12,0),et(-.08,.1))),v:$(et(-.1,.1),et(.7,1.3),0),s:et(.14,.24),s2:.03,c:Ct(Me([16747050,16758858,16734748])),life:et(.35,.7),add:1,a:.9}),Math.random()<W*2*K&&t.put({t:t.T.glow,p:n.hearth.clone(),v:$(et(-.3,.3),1.2,.2),s:.04,c:Ct(16760928),life:1.2,wob:1});for(let N of T){N.pop=Math.max(0,(N.pop||0)-W*2),N.wob=Math.max(0,(N.wob||0)-W);let J=1+Math.sin(N.pop*Math.PI*2)*.12*N.pop;if(N.g.scale.set(1/Math.sqrt(J),J,1/Math.sqrt(J)),p(N),S(N)&&(N.g.rotation.z=Math.sin(he.uTime.value*1.1+N.s.x)*.04+Math.sin(N.wob*11)*.22*N.wob),N.d.at==="air"&&(N.g.rotation.y+=Math.sin(he.uTime.value*.4)*.5),N.rock>0?(N.rock-=W,N.g.rotation.x=Math.sin(N.rock*5)*.22*Math.min(1,N.rock)):N.g.rotation.x=0,N.play>0&&(N.play-=W,(mt-=W)<0&&(mt=.42,n.snd("tune"),t.put({t:t.T.note,p:N.g.position.clone().add($(.2,1.1,.2)),v:$(et(-.2,.4),.7,0),s:.13,c:Ct(Me([16765788,16751312,10475775])),life:1.6,add:.1,wob:1}),Math.random()<.3))){let X=Me(n.foxes);!X.act&&X.speed<.3&&X.play(Me(["hop","spin","nod"]),.8)}}let z=w;if(R.classList.toggle("on",!!z&&n.decorating),z&&n.decorating){let N=z.g.position.clone();N.y+=z.d.at==="floor"?z.d.flat?.3:1.4:.55;let J=n.toScreen(N);R.style.transform=`translate(${Bt(J.x-61,8,innerWidth-130).toFixed(1)}px,${Bt(J.y-66,8,innerHeight-300).toFixed(1)}px)`,R.firstChild.style.display=z.d.at==="wall"?"none":""}}}};var Ko=class{init(){this.g=new ze,this.pos=$(),this.vel=$(),this.yaw=this.pyaw=0,this.speed=0,this.phase=0,this.pose="stand",this.P={},this.t=Math.random()*9,this.act=null,this.blink=1,this.lid=0,this.joy=0,this.happy=0,this.look=$(),this.lookW=0,this.hy=this.hp=0,this.drowsy=0,this.vis=1,this.sp={a:new zn(90,8),b:new zn(70,6),e:new zn(170,11),sq:new zn(240,15)},this.twitch=2}play(t,e,i){this.act={n:t,t:0,d:e,cb:i}}set(t){this.pose=t}damped(t,e,i=6){let s=this.P;for(let r in t)s[r]=s[r]===void 0?t[r]:ne(s[r],t[r],i,e);return s}gaze(t){let e=0,i=0,s=this.lookW;if(s>.01){let r=this.look.x-this.pos.x,o=this.look.z-this.pos.z;e=Bt(ri(Math.atan2(r,o)-this.yaw),-.9,.9)*s,i=Bt(-Math.atan2(this.look.y-this.pos.y-this.headH,Math.hypot(r,o)),-.6,.4)*s}this.hy=ne(this.hy,e+Math.sin(this.t*.6)*.09,6,t),this.hp=ne(this.hp,i,6,t)}face(t,e,i){(this.blink-=t)<0&&(this.blink=et(1.6,4.5)),e=Math.max(e,this.drowsy*(.45+.12*Math.sin(this.t*1.3)));let s=this.blink<.13;this.lid=ne(this.lid,Math.max(e,s?1.05:0),s?38:9,t),this.joy=ne(this.joy,i,12,t);let r=Math.floor(this.t*.8),o=Ie(r,5)*.16,a=Ie(r,8)*.1;this.eyes.forEach(l=>{let c=l.material.uniforms;c.uLid.value=Math.min(1,this.lid),c.uJoy.value=this.joy,c.uLook.value.x=ne(c.uLook.value.x,Bt(this.hy*.15+o,-.3,.3),16,t),c.uLook.value.y=ne(c.uLook.value.y,a,16,t)})}parts(t,e,i,s,r){let o=this.b.head,a=u=>(u.position.sub($(...e)),o.add(u),u),l=Ct,c=(u,y,g)=>{let d=2;for(let M=0;M<90;M++)d-=On(t,u,y,d)*.7;return d};this.eyes=[1,-1].map(u=>{let y=lc(i.r,l(s.irisA),l(s.irisB),l(s.lid),this.uN,i.pup||.8);return y.position.set(i.x*u,i.y,c(i.x,i.y)-i.r*i.in),y.rotation.set(i.rx||-.04,i.ry*u,0),y.scale.z=.78,a(y)});let f=c(0,s.nose[0]),m=Xs(new We(s.nose[1],16,12),l(789004),this.uN);m.scale.set(1.15,.9,.85),m.position.set(0,s.nose[0],f),a(m);let h=s.mouth,v=s.mr;for(let u of[1,-1])a(Xs(Dr(t,[[0,h[0]+h[2]*1.2],[0,h[0]],[h[1]*.3*u,h[0]-h[2]*.8],[h[1]*.7*u,h[0]-h[2]*.6],[h[1]*u,h[0]+h[2]*.4]],v),l(1313804),this.uN));if(r)for(let u of[1,-1])for(let y of[.03,-.03])a(Xs(new bi(new Qi($(r[0]*u,r[1]+y*.5,f-.06),$((r[0]+.12)*u,r[1]+y,f-.06),$((r[0]+.24)*u,r[1]+y*2.2-.02,f-.12)),7,.0026,4),l(1313804),this.uN))}finish(t,e,i,s){let r=this.sp.sq.step(i,t);this.g.position.set(this.pos.x,this.pos.y+e,this.pos.z),this.g.rotation.y=this.yaw+(this.spin||0),this.g.scale.set(s*(1-r*.5),s*(1+r),s*(1-r*.5));let o=this.p.mat.uniforms.uLag.value;o.x=ne(o.x,-this.vel.x*.2,9,t),o.z=ne(o.z,-this.vel.z*.2,9,t),o.y=ne(o.y,-e*.8,9,t)}},yp=[{n:"hips",p:[0,.24,-.02]},{n:"chest",parent:0,p:[0,.44,0]},{n:"head",parent:1,p:[0,.66,.04]},{n:"al",parent:1,p:[.155,.55,.08]},{n:"ar",parent:1,p:[-.155,.55,.08]},{n:"ll",parent:0,p:[.17,.2,0]},{n:"lr",parent:0,p:[-.17,.2,0]},{n:"t1",parent:0,p:[0,.14,-.2]},{n:"t2",parent:7,p:[0,.3,-.44]},{n:"t3",parent:8,p:[0,.62,-.52]},{n:"t4",parent:9,p:[0,.92,-.46]}],_p=[{b:0,e:[0,.27,0],r:[.235,.25,.235],k:.1},{b:1,e:[0,.47,.035],r:[.185,.21,.175],k:.14},...[1,-1].flatMap(n=>[{b:n>0?3:4,p:[.155*n,.54,.09],q:[.115*n,.42,.25],r1:.068,r2:.05,k:.05},{b:n>0?5:6,e:[.185*n,.19,.05],r:[.105,.155,.165],k:.05},{b:n>0?5:6,e:[.175*n,.05,.17],r:[.075,.05,.14],k:.04}]),{b:7,p:[0,.14,-.2],q:[0,.3,-.44],r1:.08,r2:.15,k:.06},{b:8,p:[0,.3,-.44],q:[0,.62,-.52],r1:.15,r2:.195,k:.06},{b:9,p:[0,.62,-.52],q:[0,.92,-.46],r1:.195,r2:.19,k:.06},{b:10,p:[0,.92,-.46],q:[0,1.04,-.62],r1:.19,r2:.09,k:.08},{b:2,e:[0,.84,.085],r:[.285,.245,.25],k:.05,wk:34},{b:2,e:[.12,.765,.17],r:[.14,.12,.15],k:.08,wk:34},{b:2,e:[-.12,.765,.17],r:[.14,.12,.15],k:.08,wk:34},{b:2,e:[0,.765,.315],r:[.085,.068,.09],k:.06,wk:34}],mc=class extends Ko{constructor(){super(),this.init(),this.headH=.85*.95;let t=Ct(14243356),e=Ct(11024912),i=Ct(16773598),s=Ct(15775642),r=Ct(2758418),o=_p.slice(-4),a=(f,m,h,v)=>{let u=Ie(f*26,m*26+h*21)*.02,y=t.clone(),g=Math.abs(f),d=.05,M=[0,-.5,-.5];if(h<-.2){let b=Et(0,.16,g+u);y.lerp(e,.55*(1-b)),d=.135,M=[f*2.2,.6,-.35],m>.95&&(d=.11)}else if(On(o,f,m,h)<.012&&m>.62){let b=Et(.8,.765,m-g*.12+u)*Et(0,.1,h);y.lerp(i,b),y.lerp(e,.35*Et(.12,0,g)*Et(.8,.95,m)),d=xt(.048,.016,Et(.24,.31,h)),M=[f*1.2,-.1,-.8],Math.hypot(g-.135,m-.855)<.105&&h>.1&&(d=.01)}else{let b=Et(.135,.1,g+u)*Et(.02,.12,h);y.lerp(i,b),(m<.11||m<.5&&h>.22)&&y.lerp(e,.6)}return{c:y,len:d,comb:M}},l=f=>Fr({at:[.155*f,1.02,.05],h:.2,w:.078,tilt:-.05,yaw:.3*f,roll:-.24*f,back:e,inner:s,bone:2,fur:.1,thick:.02}),c=this.p=Nr({joints:yp,prims:_p,lo:[-.38,-.04,-.78],hi:[.38,1.18,.46],cell:.03,paint:a,extra:[l(1),l(-1)],freq:4.2,shells:14,tip:void 0});this.g.add(c.mesh),this.b=c.bones,this.uN=c.uN,this.parts(o,yp[2].p,{x:.135,y:.855,r:.092,in:.22,ry:.42,pup:.84},{irisA:9062938,irisB:4858376,lid:14243356,nose:[.795,.026],mouth:[.742,.05,.016],mr:.0045},[.07,.765])}update(t){this.t+=t;let e=Math.sin,i=this.t,s=this.b,r=this.pose,o=r==="sleep"?{hy:-.07,hp:.3,cp:.55,hd:.52,arm:-.2,t1:.55,t2:.75,t3:.8,t4:.55,tw:.25}:r==="four"?{hy:-.03,hp:.55,cp:.5,hd:-.95,arm:.75,t1:-.9,t2:.15,t3:.1,t4:0,tw:0}:{hy:0,hp:0,cp:0,hd:0,arm:0,t1:0,t2:0,t3:0,t4:0,tw:0},a=Et(.05,.5,this.speed);r!=="sleep"&&a>.3&&Object.assign(o,{hp:.55,cp:.45,hd:-.88,arm:.6,t1:-.75,t2:.1,hy:-.03});let l=this.damped(o,t,r==="sleep"?3:7);this.phase+=this.speed*t*5.2;let f=Math.max(0,e(this.phase))*.17*a,m=(e(this.phase)*.12-.05)*a,h=0,v=0,u=0,y=0,g=r==="sleep"?1:0,d=this.happy>0?1:0,M=0;this.happy=Math.max(0,this.happy-t),this.spin=0;let b=this.act;if(b){b.t+=t;let P=Bt(b.t/b.d),L=e(Math.PI*P);b.n==="hop"&&(f+=4*P*(1-P)*.32,m+=P<.15||P>.9?-.12:.06),b.n==="yawn"&&(u=-.4*L,g=Math.max(g,1.1*L),v=-1.2*L,M=-1.2*L),b.n==="wave"&&(v=-2.3*Math.min(1,L*2.4)+e(b.t*15)*.35*L),b.n==="count"&&(u=.28*L+e(b.t*6)*.06,M=e(b.t*9)*.4*L),b.n==="spin"&&(this.spin=P*P*(3-2*P)*qt,f+=4*P*(1-P)*.4,d=1),b.n==="stretch"&&(m+=.12*L,u=-.3*L,v=M=-2.2*L,g=Math.max(g,.9*L)),b.n==="huh"&&(y=.35*L),P>=1&&(this.act=null,b.cb&&b.cb())}this.gaze(t);let _=e(i*(r==="sleep"?1.3:2.6))*(r==="sleep"?.035:.015),T=r==="stand"&&a<.1&&!b?Math.max(0,e(i*.7))*e(i*19)*.05:0,S=P=>s[P].userData.o;s.hips.position.y=S("hips").y+l.hy,s.hips.rotation.set(l.hp+e(this.phase+.6)*.2*a,0,0),s.chest.rotation.set(l.cp,0,0),s.chest.scale.setScalar(1+_);let p=r==="sleep"?0:1;s.head.rotation.set(l.hd+u+this.hp*p+T,this.hy*p+l.tw,y+e(i*.9)*.03,"YXZ"),s.al.rotation.set(l.arm+v+T*2+e(this.phase)*.6*a,0,v*-.25),s.ar.rotation.set(l.arm+M+T*2+e(this.phase+.4)*.6*a,0,M*.25);let x=e(this.phase+2.6)*.6*a;s.ll.rotation.x=x-l.hp*.8,s.lr.rotation.x=x-l.hp*.8,(this.twitch-=t)<0&&(this.twitch=et(1.5,4));let E=this.twitch<.3?e(this.twitch*42)*.16*p:0,w=this.sp.a.step(-f*2.2+E,t),R=this.sp.b.step(e(i*1.5)*.07+Bt(-ri(this.yaw-this.pyaw)/Math.max(t,.001)*.05,-.5,.5),t);this.pyaw=this.yaw,s.t1.rotation.set(l.t1+w,R,0),s.t2.rotation.set(l.t2+w*.8,R*.7,R*.4),s.t3.rotation.set(l.t3+w*.6+_*1.4,0,R*.5),s.t4.rotation.set(l.t4+w*.5,0,R*.6),this.face(t,g,d),this.finish(t,f,m,.98)}},Mp=[{n:"body",p:[0,.28,-.05]},{n:"head",parent:0,p:[0,.3,.2]},{n:"fl",parent:0,p:[.17,.13,.2]},{n:"fr",parent:0,p:[-.17,.13,.2]},{n:"hl",parent:0,p:[.19,.13,-.22]},{n:"hr",parent:0,p:[-.19,.13,-.22]}],bp=[{b:0,e:[0,.345,-.09],r:[.375,.325,.41],k:.1},...[[2,.17,.24],[3,-.17,.24],[4,.19,-.2],[5,-.19,-.2]].map(([n,t,e])=>({b:n,e:[t,.065,e],r:[.085,.068,.115],k:.06})),{b:1,e:[0,.335,.27],r:[.265,.245,.22],k:.08,wk:26},{b:1,e:[.11,.265,.36],r:[.14,.12,.13],k:.08,wk:26},{b:1,e:[-.11,.265,.36],r:[.14,.12,.13],k:.08,wk:26},{b:1,e:[0,.265,.5],r:[.092,.078,.13],k:.08,wk:26}],gc=class extends Ko{constructor(){super(),this.init(),this.headH=.4;let t=Ct(15913898),e=Ct(4927266),i=Ct(9067068),s=Ct(15772064),r=bp.slice(-4),o=(c,f,m,h)=>{let v=Ie(c*24,f*24+m*19)*.025,u=Math.abs(c),y=m-.3+Math.max(0,.34-f)*.9+u*.35-Math.max(0,f-.42)*.9,g=Et(.02,-.04,y+v)*Et(.09,.17,f+v),d=t.clone(),M=.028,b=[c,-.2,-.8];return f<.1&&d.lerp(i,.75),m>.46&&(M=.012),Math.hypot(u-.125,f-.375)<.11&&m>.3&&(M=.008),d.lerp(e,g),g>.4&&(M=.155,b=[c*.5,.25,-.75]),{c:d,len:M,comb:b}},a=c=>Fr({at:[.205*c,.5,.27],h:.13,w:.075,tilt:-.1,yaw:.4*c,roll:-.5*c,back:i,inner:s,bone:1,fur:.012,thick:.018}),l=this.p=Nr({joints:Mp,prims:bp,lo:[-.46,-.05,-.58],hi:[.46,.76,.72],cell:.032,paint:o,extra:[a(1),a(-1)],freq:2.7,spike:.72,shells:18,tip:Ct(16178356)});this.g.add(l.mesh),this.b=l.bones,this.uN=l.uN,this.parts(r,Mp[1].p,{x:.128,y:.372,r:.088,in:.25,ry:.36,pup:.85},{irisA:8014378,irisB:3808268,lid:15913898,nose:[.3,.036],mouth:[.236,.055,.016],mr:.0048})}update(t){this.t+=t;let e=Math.sin,i=this.t,s=this.b,r=this.pose==="sleep",o=this.damped(r?{by:-.05,bx:.1,hd:.85,hz:-.17,hyy:-.05,ft:0}:{by:0,bx:0,hd:0,hz:0,hyy:0,ft:1},t,r?2.6:8),a=Et(.04,.4,this.speed);this.phase+=this.speed*t*10.5;let l=this.phase,c=Math.abs(e(l))*.025*a,f=0,m=0,h=0,v=r?1:0,u=this.happy>0?1:0,y=0;this.happy=Math.max(0,this.happy-t),this.spin=0;let g=this.act;if(g){g.t+=t;let _=Bt(g.t/g.d),T=e(Math.PI*_);g.n==="hop"&&(c+=4*_*(1-_)*.2,f+=_<.15||_>.9?-.12:.06),g.n==="yawn"&&(m=-.42*T,v=Math.max(v,1.1*T)),g.n==="sniff"&&(m=.22*T+e(g.t*17)*.05,h=e(g.t*3)*.1),g.n==="stretch"&&(f+=.1*T,y=-.16*T,m=-.25*T,v=Math.max(v,.8*T)),g.n==="nose"&&(m=e(g.t*26)*.06*T),g.n==="huh"&&(h=.3*T),g.n==="spin"&&(this.spin=_*_*(3-2*_)*qt,c+=4*_*(1-_)*.25,u=1),_>=1&&(this.act=null,g.cb&&g.cb())}this.gaze(t);let d=e(i*(r?1.25:2.3))*(r?.035:.012),M=r?0:1;s.body.position.y=s.body.userData.o.y+o.by,s.body.rotation.set(o.bx+y+d*.4,e(l)*.05*a,e(l)*.1*a),s.body.scale.setScalar(1+d);let b=s.head.userData.o;s.head.position.set(b.x,b.y+o.hyy,b.z+o.hz),s.head.rotation.set(o.hd+m+this.hp*M+e(l*2)*.04*a,this.hy*M,h,"YXZ"),[["fl",0],["fr",Math.PI],["hl",Math.PI],["hr",0]].forEach(([_,T])=>{s[_].rotation.x=e(l+T)*.6*a}),this.p.mat.uniforms.uFluff.value=1+(r?.1:0)+d,this.face(t,v,u),this.finish(t,c,f,1)}},Sp=[{n:"body",p:[0,.34,-.08]},{n:"head",parent:0,p:[0,.6,.14]},{n:"fl",parent:0,p:[.085,.32,.18]},{n:"fr",parent:0,p:[-.085,.32,.18]},{n:"hl",parent:0,p:[.17,.25,-.16]},{n:"hr",parent:0,p:[-.17,.25,-.16]},{n:"el",parent:1,p:[.075,.9,.14]},{n:"er",parent:1,p:[-.075,.9,.14]}],wp=[{b:0,e:[0,.36,-.1],r:[.225,.235,.31],k:.1},{b:0,e:[0,.4,.1],r:[.175,.2,.18],k:.12},{b:0,e:[0,.4,-.42],r:[.105,.105,.095],k:.04},...[1,-1].flatMap(n=>[{b:n>0?4:5,e:[.165*n,.235,-.17],r:[.115,.165,.185],k:.06},{b:n>0?4:5,e:[.17*n,.05,-.03],r:[.068,.05,.19],k:.05},{b:n>0?2:3,p:[.085*n,.32,.19],q:[.085*n,.07,.25],r1:.07,r2:.055,k:.05},{b:n>0?2:3,e:[.085*n,.045,.28],r:[.058,.045,.08],k:.04}]),{b:1,e:[0,.75,.19],r:[.225,.205,.21],k:.06,wk:30},{b:1,e:[.088,.685,.27],r:[.115,.1,.12],k:.08,wk:30},{b:1,e:[-.088,.685,.27],r:[.115,.1,.12],k:.08,wk:30},{b:1,e:[0,.685,.375],r:[.08,.062,.075],k:.06,wk:30}],xc=class extends Ko{constructor(){super(),this.init(),this.headH=.75;let t=Ct(12159582),e=Ct(9397568),i=Ct(16774372),s=Ct(15775916),r=wp.slice(-4),o=(c,f,m)=>{let h=Ie(c*24,f*24+m*19)*.03,v=Math.abs(c),u=t.clone(),y=.055,g=[c*.4,-.5,-.7];return u.lerp(e,Et(.42,.62,f+h)*Et(.12,-.1,m)*.8),f<.22+h&&m>-.1&&u.lerp(i,.7),m>.16&&f<.52&&v<.12&&u.lerp(i,.85*Et(.12,.06,v+h)),f>.56&&(y=.035,f<.7+h&&m>.24&&u.lerp(i,.9),Math.hypot(v-.12,f-.775)<.1&&m>.25&&(u.lerp(i,.55),y=.008),m>.36&&(y=.012)),m<-.38&&f>.3&&(u.copy(i),y=.1),{c:u,len:y,comb:g}},a=c=>Fr({at:[.078*c,.9,.14],h:.5,w:.105,tilt:-.16,yaw:.35*c,roll:-.16*c,back:t,inner:s,bone:c>0?6:7,fur:.016,thick:.02}),l=this.p=Nr({joints:Sp,prims:wp,lo:[-.36,-.04,-.6],hi:[.36,1.02,.52],cell:.031,paint:o,extra:[a(1),a(-1)],freq:4,shells:13});this.g.add(l.mesh),this.b=l.bones,this.uN=l.uN,this.parts(r,Sp[1].p,{x:.122,y:.775,r:.084,in:.24,ry:.52,pup:.88},{irisA:9065510,irisB:4399887,lid:14267532,nose:[.712,.024],mouth:[.662,.045,.015],mr:.0042})}update(t){this.t+=t;let e=Math.sin,i=this.t,s=this.b,r=this.pose==="sleep",o=this.damped(r?{by:-.1,hd:.5,hyy:-.1,ea:-1.5}:{by:0,hd:0,hyy:0,ea:0},t,r?2.6:8),a=Et(.1,.8,this.speed),l=Et(2,4.5,this.speed);this.phase+=t*(4+this.speed*2.6)*(a>.02?1:0);let c=this.phase,f=Math.max(0,e(c)),m=f*(.1+.24*l)*a,h=(f*.14-.06)*a,v=0,u=0,y=r?1:0,g=this.happy>0?1:0,d=Math.cos(c)*-.26*a*(.5+l),M=-l*.9*a;this.happy=Math.max(0,this.happy-t),this.spin=0;let b=this.act;if(b){b.t+=t;let w=Bt(b.t/b.d),R=e(Math.PI*w);b.n==="hop"&&(m+=4*w*(1-w)*.55,h+=w<.15||w>.9?-.14:.09,M-=R*.5),b.n==="yawn"&&(v=-.4*R,y=Math.max(y,1.1*R)),(b.n==="sniff"||b.n==="nose")&&(v=.1*R+e(b.t*24)*.035),b.n==="eat"&&(v=.62*Math.min(1,R*2)+e(b.t*21)*.07,M-=.3*R),b.n==="huh"&&(u=.28*R,M+=.25*R),b.n==="spin"&&(this.spin=w*w*(3-2*w)*qt,m+=4*w*(1-w)*.6,g=1),b.n==="stretch"&&(h+=.1*R,v=-.2*R),w>=1&&(this.act=null,b.cb&&b.cb())}this.gaze(t);let _=e(i*(r?1.4:3))*(r?.03:.012),T=r?0:1;s.body.position.y=s.body.userData.o.y+o.by,s.body.rotation.set(d+_*.3,0,0),s.body.scale.setScalar(1+_);let S=s.head.userData.o;s.head.position.set(S.x,S.y+o.hyy,S.z),s.head.rotation.set(o.hd+v+this.hp*T-d*.7,this.hy*T,u,"YXZ");let p=Math.cos(c)*.9*a;s.fl.rotation.x=s.fr.rotation.x=-p*.8,s.hl.rotation.x=s.hr.rotation.x=p*.7,(this.twitch-=t)<0&&(this.twitch=et(1.2,4));let x=this.twitch<.18?e(this.twitch/.18*Math.PI)*.4:0,E=this.sp.e.step(M+o.ea-m*1.2,t);s.el.rotation.set(E,0,x-.02),s.er.rotation.set(E*.92,0,.04),this.p.mat.uniforms.uWhite.value=ne(this.p.mat.uniforms.uWhite.value,this.uN.value>.5?1:0,1.6,t),this.face(t,y,g),this.finish(t,m,h,.95)}};var Tp=async n=>{let{F:t,W:e}=n,i=()=>new Promise(c=>setTimeout(c,0));n.memory("orava",{t:"Tammen orava",icon:"gift",h:"Joku kipitt\xE4\xE4 ison tammen juurella."}),n.memory("siili",{t:"L\xE4mmin siili",icon:"sun",h:"Lehtikasa tuhisee talvella."}),await i();let s=(c,f,m)=>{for(let h=0;h<12;h++){let v=et(qt),u=et(m*.3,m),y=n.free(c+Math.cos(v)*u,f+Math.sin(v)*u,.4);if(nn(y[0],y[1])<.05)return y}return[c,f]},r=c=>c.pos.clone().setY(c.pos.y+.1),o=new Gs(new mc,{G:n,likes:"both",home:{x:e.hollow.x,z:e.hollow.z,yaw:Math.atan2(-.8,.6)},speed:4.2,voice:1500,headUp:.8,acts:function*(c){let f=c.c,m=n.lead.pos;if(Math.hypot(m.x-f.pos.x,m.z-f.pos.z)<11&&Math.random()<.5){let v=et(qt);yield{go:s(m.x+Math.cos(v)*1.8,m.z+Math.sin(v)*1.8,.4),max:4},yield{act:"hop",d:.5,face:Math.atan2(m.x-f.pos.x,m.z-f.pos.z),on:()=>n.snd("squeak",1500)},yield{go:s(Xt.oak.x,Xt.oak.z,6),v:5.4,max:5}}else yield{go:s(Xt.oak.x,Xt.oak.z,7),max:6},yield{act:"dig",d:1.4,on:()=>t.burst(t.T.puff,r(f),6,{c:[n.season>.5?16777215:10119746],s:.1,sp:1,up:1.2,g:-4,life:.5,add:0,a:.8})},yield{act:"nod",d:.7};yield{wait:et(.4,1.6)}}});await i();let a=new Gs(new gc,{G:n,likes:"summer",home:{x:Xt.nest.x,z:Xt.nest.z,yaw:.7},speed:1.2,voice:900,headUp:.5,acts:function*(c){let f=c.c;yield{go:s(Xt.nest.x+1.5,Xt.nest.z+1.5,4.5),max:8},yield{act:"sniff",d:1.3},yield{wait:et(.5,2)}}}),l=[o,a];n.scene.add(o.c.g,a.c.g),(n.animals||=[]).push(...l);for(let c of l)n.taps.push({r:.5,when:()=>c.c.g.visible,p:()=>c.c.pos.clone().setY(c.c.pos.y+.5),do(){let f=c.c,m=Math.atan2(n.lead.pos.x-f.pos.x,n.lead.pos.z-f.pos.z);n.goal={x:f.pos.x+Math.sin(m)*1.2,z:f.pos.z+Math.cos(m)*1.2,then(){if(n.lead.play("nod",.8),!c.awake){n.zzz(f,.6),n.lead.happy=1;return}f.yaw=Math.atan2(n.lead.pos.x-f.pos.x,n.lead.pos.z-f.pos.z),c.then((function*(){yield{act:c===o?"hop":"huh",d:.6,face:f.yaw,on:()=>{n.snd("squeak",c.voice),t.hearts(r(f).setY(f.pos.y+1.1),3)}},yield{wait:.8,face:f.yaw}})()),!(c===a&&n.season>.5)&&n.find(c===o?"orava":"siili",()=>r(f).setY(f.pos.y+.5),1.3,.4)}}}});return{id:"animals",update(c){if(n.lead.pos.x<100)for(let f of l)f.update(c);else for(let f of l)f.c.g.visible=!1}}};var Ep=n=>{let{F:t}=n;n.memory("savel",{t:"Mets\xE4 soitti saman s\xE4velen",icon:"note",h:"Kaukana id\xE4ss\xE4 on salainen lehto."}),n.chimes=u=>{let y=u.at.length,g={amp:new Float32Array(y),ph:new Float32Array(y),t:0,log:[],quiet:0,play:null},d=u.at.map(()=>0),M=(b,_)=>{g.amp[b]=1,g.ph[b]=0,n.snd(u.snd(),b),t.put({t:t.T.note,p:u.at[b].clone().setY(u.at[b].y+.3),v:$(et(-.3,.3),1,0),s:.14,c:Ct(u.col(b)),life:1.5,add:.15,wob:1.2}),t.burst(t.T.star,u.at[b],5,{c:[u.col(b),16777215],s:.09,sp:1.3,up:1,life:.7}),_||(g.log.push([g.t,b]),g.log.length>16&&g.log.shift(),g.quiet=0,g.play=null)};return u.at.forEach((b,_)=>n.taps.push({r:u.tr||.55,when:()=>u.when()&&Math.hypot(b.x-n.lead.pos.x,b.z-n.lead.pos.z)<9,p:()=>b,do:()=>{M(_),n.lead.lookAt=b,n.after(.8,()=>{n.lead.lookAt===b&&(n.lead.lookAt=null)})}})),g.hit=M,g.update=b=>{for(let T=0;T<y;T++)g.amp[T]=Math.max(0,g.amp[T]-b*.7),g.ph[T]+=b;if(!u.when()){g.log.length=0,g.play=null;return}if(g.t+=b,g.quiet+=b,u.at.forEach((T,S)=>{let p=0;for(let x of n.foxes)x.speed>.5&&Math.hypot(x.pos.x-T.x,x.pos.z-T.z)<(u.r||.75)&&(p=1);p&&!d[S]&&M(S),d[S]=p}),!g.play&&g.log.length>=5&&g.quiet>2){let T=g.log.splice(0),S=[],p=.2;T.forEach(([x,E],w)=>{w&&(p+=Bt(x-T[w-1][0],.14,.62)),S.push([p,E])}),g.play={t:0,k:0,P:S},n.foxes.forEach((x,E)=>n.after(.2+E*.3,()=>{x.happy=3,x.wag=4,x.act||x.play("spin",.9)}))}let _=g.play;if(_){for(_.t+=b;_.k<_.P.length&&_.P[_.k][0]<=_.t;){if(M(_.P[_.k][1],1),_.k%3===2){let T=n.foxes[_.k&1];!T.act&&T.speed<.4&&T.play("hop",.5)}_.k++}_.k>=_.P.length&&(g.play=null,t.hearts(n.both().setY(n.both().y+1.2),4),n.find("savel",n.both,2.4,.2))}},g};let e=8,i=[16744348,16752220,16765514,10936426,7329992,7320831,11111423,16748504],s=Xt.grove.x,r=Xt.grove.z,o=[],a=[];for(let u=0;u<e;u++){let y=u/e*qt+.3,g=s+Math.cos(y)*2.7,d=r+Math.sin(y)*2.7;a.push($(g,kt(g,d),d)),o.push($(g,kt(g,d)+1.25-u*.06,d))}let l=(()=>{let u=[];for(let y=0;y<=12;y++){let g=y/12;u.push(new Wt(.05+.2*Math.pow(Math.sin(Math.min(1,g*.86+.12)*Math.PI/2),1.4)+(g>.82?(g-.82)*.55:0),-g*.44))}return new ds(u,20)})(),c=[],f=[],m=Be({season:0,two:1}),h=Xn({season:1});a.forEach((u,y)=>{let g=1.86-y*.06,d=1.62-y*.075,M=Ct(i[y]),b=Math.atan2(s-u.x,r-u.z),_=new me;_.put(dt.tube([[0,-.05,-.42],[0,g*.55,-.5],[0,g*.98,-.3],[0,g+.06,-.06],[0,g-.06,0]],.038,16,7),it(0,0,0),6268474,{m:5});for(let[E,w]of[[.25,.7],[.5,-1]])_.put(dt.petal(.12,.55,.3),it(0,E*g,-.48,1,1,1,w,.5),7321674,{m:5});_.put(l,it(0,g-.06,0,d,d,d),M,{m:5,g:.22},(E,w,R)=>R.clone().lerp(Ct(16777215),Et(-.3,-.46,E.y)*.75).multiplyScalar(.86+.16*Math.cos(Math.atan2(E.x,E.z)*6))),_.put(dt.ball(10,8),it(0,g-.06-.44*d,0,.06*d),16770688,{m:5,g:.5});let T=new ie(_.build(),m);T.position.copy(u),T.rotation.y=b,n.scene.add(T),c.push(T);let S=new me,p={m:5,g:.25,ao:1};S.put(dt.tube([[0,-.05,-.42],[0,g*.6,-.46],[0,g,-.24],[0,g+.02,0]],.045,14,6),it(0,0,0),10473727,p),S.put(dt.cone(6),it(0,g-.34*d,0,.13*d,.74*d,.13*d,0,Math.PI),M.clone().lerp(Ct(12576511),.62),p),S.put(dt.cone(6),it(.13,g-.2*d,.02,.06*d,.42*d,.06*d,0,Math.PI),12576511,p),S.put(dt.cone(6),it(-.12,g-.16*d,.03,.05*d,.34*d,.05*d,0,Math.PI),12576511,p);let x=new ie(S.build(),h);x.position.copy(u),x.rotation.y=b,x.renderOrder=2,n.scene.add(x),f.push(x)});let v=n.chimes({at:o,r:.8,when:()=>!n.room&&!n.act,snd:()=>n.season>.5?"icy":"bell",col:u=>i[u]});return{id:"music",update(u){let y=Math.hypot(n.lead.pos.x-s,n.lead.pos.z-r),g=y<40&&!n.room;for(let d=0;d<e;d++){let M=c[d],b=f[d];if(M.visible=g&&n.inView(a[d],1.5),b.visible=M.visible,!M.visible)continue;let _=Math.sin(v.ph[d]*15)*.26*v.amp[d],T=1+Math.sin(v.ph[d]*22)*.08*v.amp[d];M.rotation.x=b.rotation.x=_,M.scale.set(1/T,T,1/T),b.scale.copy(M.scale)}v.update(u)}}};var Ap=n=>{let{F:t,W:e}=n,i=260,s=6.4,r=pn(5),o=new ze;o.position.set(i,0,0),o.visible=!1,n.scene.add(o);let a=(P,L,U)=>{let k=new ie(P,L);return U&&(k.renderOrder=U),o.add(k),k};n.memory("luola",{t:"Sammalluola putouksen takana",icon:"dive",h:"Mit\xE4 on veden takana?"}),n.memory("jaaluola",{t:"Kiteiden j\xE4\xE4luola",icon:"snow",h:"J\xE4\xE4tyneess\xE4 putouksessa on aukko."});let c={id:"cave",x:i,z:0,light:2,col:264722,skate:1,h:()=>0,keep:(P,L,U)=>{let k=P-i,V=L,A=Math.hypot(k,V),F=s-.7-U;return A>F&&(k*=F/A,V*=F/A),[i+k,Math.min(V,3.4)]},cam(P,L,U,k){let V=xt(L.x,U.x,.35)-i,A=xt(L.z,U.z,.3);P.p.set(i+V*xt(.45,.75,k),xt(3.2,4,k),xt(8.6,9.6,k)+A*.2),P.l.set(i+V*xt(.5,.82,k),xt(1.7,2,k),-1.5),P.f=xt(46,58,k),P.k=3.2}};Wo.push(c);let f="varying vec3 vP,vN,vL; void main(){ vL=position; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",m="vec3(.0012,.0030,.0062)";{let U=[],k=[];for(let A=0;A<=30;A++)for(let F=0;F<=80;F++){let B=xt(-1.98,1.98,F/80),j=A/30,st=j*1.42,ot=Ie(B*3.1+5,j*5)*.55+Ie(B*8,j*13)*.2,Pt=(s+ot)*Math.pow(Math.cos(st),.55)*(1+.06*Math.sin(j*9));if(U.push(Math.sin(B)*Pt,Math.sin(st)*5.6+ot*.3,-Math.cos(B)*Pt),F<80&&A<30){let tt=A*81+F;k.push(tt,tt+1,tt+80+1,tt+1,tt+80+2,tt+80+1)}}let V=new Fe;V.setAttribute("position",new ae(U,3)),V.setIndex(k),V.computeVertexNormals(),a(V,ke({side:Ke,u:{uNo:an},v:f,f:`uniform sampler2D uNo; varying vec3 vP,vN,vL; void main(){ vec4 t=timeAt(vP); float I=smoothstep(.3,.65,t.x), an=atan(vL.x,-vL.z); vec3 V=normalize(cameraPosition-vP), N=normalize(vN); if(dot(N,V)<0.) N=-N; vec2 u=vec2(an*1.9,vL.y*.42);
      float a=texture(uNo,u*.62).g,b=texture(uNo,u*.21+.3).r,d=texture(uNo,u*1.9).g; vec3 M=normalize(N+(vec3(a,d,b)-.5)*1.0);
      vec3 r=mix(vec3(.10,.13,.15),vec3(.34,.36,.33),a*.7+d*.3); r=mix(r,vec3(.10,.24,.05)*(.75+.5*a),smoothstep(.52,.78,b+(a-.5)*.35+N.y*.10)); vec3 day=lit(r,M,0.,vec2(1.),1.,.2);
      float ca=texture(uNo,u*.75+uTime*vec2(.018,.024)).g*texture(uNo,u*.66-uTime*vec2(.022,.017)).g; day+=vec3(.55,.95,.70)*smoothstep(.27,.52,ca)*.34*smoothstep(5.4,.4,vL.y);
      float s=abs(fract(vL.y*.55+b*1.5+a*.35)-.5)*2.; vec3 ic=mix(vec3(.02,.09,.30),vec3(.22,.52,.92),s*.5+a*.5); ic=mix(ic,vec3(.62,.80,1.02),smoothstep(.62,.84,b+a*.22-.06)*.45); vec3 ni=lit(ic,M,1.,vec2(1.),1.,.3)+pow(1.-max(dot(M,V),0.),3.)*vec3(.25,.55,.95)*.55; ni+=step(.982,h21(floor(vec2(an*46.,vL.y*9.))))*(.5+.5*sin(uTime*2.4+an*70.+vL.y*20.))*vec3(.8,1.,1.2)*.8;
      vec3 c=mix(day,ni,I)+rimGlow(t)*.5; c=mix(c,${m},max(smoothstep(3.4,5.2,vL.y),smoothstep(1.55,1.95,abs(an)))); gl_FragColor=fin(c); }`}))}a(new An(11,64).rotateX(-Math.PI/2),ke({u:{uNo:an},v:f,f:`uniform sampler2D uNo; varying vec3 vP,vN,vL; void main(){ vec4 t=timeAt(vP); float I=smoothstep(.3,.65,t.x); vec2 p=vL.xz; float a=texture(uNo,p*.35).g,b=texture(uNo,p*.10+.2).r,d=texture(uNo,p*.95).g; vec3 V=normalize(cameraPosition-vP); float r=length(p*vec2(1.,1.15)+(b-.5)*1.6);
      vec3 s=mix(vec3(.24,.25,.23),vec3(.52,.50,.42),a*.6+d*.4); s=mix(s,vec3(.20,.42,.09)*(.6+.8*d),smoothstep(.52,.68,b)*smoothstep(3.6,4.4,r)); float w=smoothstep(3.7,3.2,r); vec3 day=lit(s*mix(1.,.62,smoothstep(4.0,3.5,r)),normalize(vec3(a-.5,1.4,d-.5)),0.,vec2(1.),1.,.2);
      vec2 g=vec2(texture(uNo,p*.5+uTime*.03).g-.5,texture(uNo,p*.5-uTime*.026).b-.5); float fr=pow(1.-max(dot(normalize(vec3(g.x*.5,1.,g.y*.5)),V),0.),3.); float ca=texture(uNo,p*.42+uTime*vec2(.03,.02)).g*texture(uNo,p*.38-uTime*vec2(.024,.03)).g; vec3 wa=day*vec3(.52,.86,.84)+vec3(.02,.13,.13)+vec3(.55,.95,.75)*smoothstep(.27,.55,ca)*.45+vec3(.42,.66,.60)*fr*.8; day=mix(day,wa,w); day+=smoothstep(.10,.0,abs(r-3.45-g.x*.3))*.16;
      float c1=texture(uNo,p*.075).r,c2=texture(uNo,p*.17+.4).r,cr=smoothstep(.013,.0,abs(c1-.5))*.8+smoothstep(.012,.0,abs(c2-.52))*.5; vec3 ic=mix(vec3(.05,.22,.52),vec3(.26,.58,.92),a*.5+c2*.4)+cr*vec3(.35,.5,.6); vec3 Q=reflect(-V,normalize(vec3((a-.5)*.12,1.,(d-.5)*.12))); vec3 rf=mix(vec3(.10,.30,.62),uAurA*.8,smoothstep(.1,.6,Q.y)*texture(uNo,vec2(p.x*.06+uTime*.008,.3)).r); vec3 ni=lit(ic,vec3(0.,1.,0.),1.,vec2(1.),1.,.3)*.72+rf*(.25+.7*pow(1.-max(V.y,0.),3.)); ni=mix(ni,SNOW*vec3(.62,.80,1.05),smoothstep(5.0,6.0,r+d));
      vec3 c=mix(day,ni,I)*mix(1.,blobs(vP),.75)+rimGlow(t)*.6; c=mix(c,${m},smoothstep(5.6,8.6,length(p*vec2(1.,.92)))); gl_FragColor=fin(c); }`}));let h=-.8,v=$(Math.sin(h)*(s-.55),0,-Math.cos(h)*(s-.55));{let P=a(new yn(2.3,3.3,1,1),ke({blend:Rn,u:{uNo:an},v:f,f:"uniform sampler2D uNo; varying vec3 vP,vN,vL; void main(){ vec4 t=timeAt(vP); vec2 q=vL.xy; float n=texture(uNo,vec2(q.x*.5,q.y*.06+uTime*.45)).g,n2=texture(uNo,vec2(q.x*1.1,q.y*.10+uTime*.66)).g; vec3 w=mix(vec3(.45,.88,.92),vec3(1.5,1.55,1.35),smoothstep(.3,.75,n*.6+n2*.45)); float s=texture(uNo,vec2(q.x*.6,q.y*.04)).g,rd=abs(fract(q.x*2.1+s*1.4)-.5)*2.; vec3 i=mix(vec3(.20,.50,.95),vec3(.85,1.1,1.35),rd*.6+s*.4); float e=length(vec2(q.x/1.08,max(q.y-.35,0.)/1.25)); float a=smoothstep(1.,.86,e+(n2-.5)*.08); gl_FragColor=vec4(fin(mix(w,i,smoothstep(.35,.6,t.x))).rgb,a); }"}),1);P.position.set(v.x,1.55,v.z),P.rotation.y=-h;let L=new me;for(let U=0;U<11;U++){let k=xt(-.25,Math.PI+.25,U/10),V=Math.cos(h),A=Math.sin(h),F=Math.cos(k)*1.28,B=1.75+Math.sin(k)*1.45;L.put(e.rockG(U*3,8,2),it(v.x+F*V-.1*A,U===0||U===10?.5:B,v.z+F*A+.12*V,.46+r()*.12,.44+r()*.1,.42,U),Ct(8358534).multiplyScalar(.8+r()*.3),{m:3})}for(let[U,k,V]of[[4.8,-2.6,.8],[5.4,-.6,.6],[-5.5,.4,.7],[-5,2,.55],[1.7,-5.6,.7],[5.2,1.9,.5]])L.put(e.rockG(U,k,3),it(U,.1*V,k,V,V*.75,V*.9,U),8358534,{m:3});a(L.build(),Be())}{let P=new hn(.5,1.7,6.4,28,1,!0),L=a(P,ke({blend:Ao,side:Ke,u:{uNo:an},v:f,f:"uniform sampler2D uNo; varying vec3 vP,vN,vL; void main(){ vec4 t=timeAt(vP); vec3 V=normalize(cameraPosition-vP); float f=pow(abs(dot(normalize(vN),V)),1.6), n=texture(uNo,vec2(atan(vL.x,vL.z)*.7,uTime*.012)).g; vec3 c=mix(vec3(1.,.92,.55),mix(uAurA,uAurB,.5+.5*sin(uTime*.5))*1.1,smoothstep(.35,.6,t.x)); gl_FragColor=vec4(c*f*(.35+n)*.22*smoothstep(-3.2,-1.6,vL.y)*smoothstep(3.2,.5,vL.y),1.); }"}),5);L.position.set(.9,3.1,-1.2),L.rotation.z=.16}let u=(P,L,U,k)=>{let V=new Mi(P,L,U.length);return U.forEach((A,F)=>V.setMatrixAt(F,A)),V.frustumCulled=!1,k&&(V.renderOrder=k),o.add(V),V};{let P=new me;for(let V=0;V<7;V++){let A=V*2.4,F=V?.3+r()*.28:0,B=V?.5+r()*.55:1.35,j=it(0,0,0,1,1,1,A,F).multiply(it(0,B/2,0,.15+(V?0:.06),B,.15+(V?0:.06)));P.put(new hn(.82,1,1,6,1),j,[7324927,10460415,8382704][V%3],{g:.6}),P.put(dt.cone(6),it(0,0,0,1,1,1,A,F).multiply(it(0,B+.11,0,.123+(V?0:.05),.24,.123+(V?0:.05))),[10476799,12631295,11531519][V%3],{g:.9})}let L=[[4.6,-3.2,1.35],[5.6,-.3,1],[-5.7,-.4,1.05],[2.3,-5.4,1.25],[-1.2,-5.9,1],[-5.1,2.4,.8],[5.3,2.6,.85],[.9,-6,.75]].map(([V,A,F],B)=>it(V,-.05,A,F,F,F,B*1.7,0,B%2?.1:-.08)),U=P.build().toNonIndexed();U.computeVertexNormals(),u(U,Xn({season:1,solid:1}),L);let k=new me;for(let V=0;V<9;V++){let A=V/9*qt;k.put(dt.petal(.13,.95,.55),it(0,0,0,1,1,1,A,.75+V%3*.16),[6270522,8176202,5085754][V%3],{m:5,s:.02})}u(k.build(),Be({season:0,two:1}),[[4.9,-2.3,1.2],[5.7,.6,.9],[-5.6,1.2,1.1],[2.9,-5.2,1.2],[-1,-5.9,1.1],[-4.9,2.9,.8],[1.2,-5.8,.9]].map(([V,A,F],B)=>it(V,0,A,F,F,F,B)))}let y=7,g=[16748456,16757596,16769146,10938506,8380640,9419007,13017343],d=[],M=[];for(let P=0;P<y;P++){let L=xt(-.3,1.62,P/(y-1)),U=3.9;M.push([Math.sin(L)*U,-Math.cos(L)*U,L]),d.push($(i+Math.sin(L)*U,.8,-Math.cos(L)*U))}let b=M.map(([P,L,U],k)=>{let V=1.25-k*.075,A=new me;A.put(new hn(.75,1,1,14),it(0,.24*V,0,.13*V,.5*V,.13*V),16773336,{m:5,g:.1}),A.put(new We(1,22,12,0,qt,0,Math.PI*.56),it(0,.46*V,0,.44*V,.36*V,.44*V),g[k],{m:5,g:.55},(B,j,st)=>Ie(B.x*7+k,B.z*7)>.32&&B.y>.1?Ct(16777215):st),A.put(dt.disc(20),it(0,.39*V,0,.4*V,.4,.4*V),16771535,{m:5,g:.3});let F=a(A.build(),e.caveM||=Be({season:0,two:1}));return F.position.set(P,0,L),F}),_=M.map(([P,L,U],k)=>{let V=1.3-k*.085,A=new me;for(let[B,j,st,ot]of[[0,0,1.5,.15],[.17,.05,.9,.1],[-.16,.07,1,.1],[.03,-.16,.7,.08]])A.put(new Ui(1,1,7),it(B,-st*V/2,j,ot*V,st*V,ot*V,0,Math.PI),Ct(g[k]).lerp(Ct(11066623),.3),{g:.62});let F=a(A.build(),e.caveI||=Xn({season:1}),3);return F.position.set(P,3.15,L),F});{let P=new me,L=[];for(let U=0;U<=14;U++){let k=xt(-.75,2,U/14),V=4.05+Math.sin(U*1.7)*.18;L.push([Math.sin(k)*V,3.36+Math.sin(U*1.1)*.16+(U===0||U===14?1:0),-Math.cos(k)*V])}P.put(dt.tube(L,.24,60,9),it(0,0,0),7301726,{m:3},(U,k,V)=>V.clone().multiplyScalar(.7+.4*Math.abs(Ie(U.x*3,U.z*3+U.y)))),a(P.build(),Be())}let T=n.chimes({at:d,r:.95,tr:.8,when:()=>n.room===c&&!n.act,snd:()=>n.season>.5?"icy":"shroom",col:P=>g[P]}),S=17,p=-20.7,x=()=>{n.snd(n.season>.5?"open":"dive"),n.travel(()=>{n.place(n.lead,i-1.5,-.8,.5),n.place(n.mate,i-.2,-1.6,.3),n.after(1,()=>n.find(n.season>.5?"jaaluola":"luola",()=>$(i+.5,1.5,-2),3.6,.3))})},E=()=>n.travel(()=>{n.place(n.lead,S-.4,p+2.3,0),n.place(n.mate,S+1.6,p+2.6,0),n.camYaw=.1});c.leave=E;let w={id:"fall",label:"Putouksen taakse",r:5.2,p:()=>$(S,fe+1.5,-21.8),do:x};Object.defineProperty(w,"icon",{enumerable:!0,get:()=>n.season>.5?"gem":"dive"}),n.spots.push(w,{id:"caveout",icon:"out",label:"Ulos",r:2.6,when:()=>n.room===c,p:()=>$(i+v.x,1.7,v.z),do:E});let R=0;return{id:"cave",season(P){n.room===c&&n.after(1.6,()=>n.find(P?"jaaluola":"luola",()=>$(i+.5,1.5,-2),3.6,.3))},update(P){let L=o.visible=n.room===c;if(T.update(P),!L)return;let U=n.season;n.near=U>.5?{}:{fall:.3,water:.35};let k=he.uFire.value;if(k.set(i+v.x+1.1,2,v.z+1.4,ne(k.w,1.25,4,P)),b.forEach((V,A)=>{let F=Math.sin(T.ph[A]*18)*.22*T.amp[A];V.scale.set(1+F*.7,1-F,1+F*.7)}),_.forEach((V,A)=>{V.rotation.x=Math.sin(T.ph[A]*13)*.12*T.amp[A],V.rotation.z=Math.cos(T.ph[A]*11)*.08*T.amp[A]}),(R-=P)<0&&(R=.14,t.put(U>.5?{t:t.T.star,p:$(i+et(-5,5),et(.6,4),et(-5,2)),v:$(0,-.12,0),s:et(.03,.09),c:Ct(Me([16777215,10475775,13023487])),life:2,vr:1}:{t:t.T.glow,p:$(i+et(-5,5),et(.4,3),et(-5,2)),v:$(et(-.2,.2),et(-.1,.2),0),s:et(.03,.06),c:Ct(16771210),life:3,wob:1}),U<.5&&t.put({t:t.T.puff,p:$(i+v.x+et(-.7,.7)+.3,.1,v.z+et(.2,.7)),v:$(et(.1,.5),et(.3,.8),et(.1,.5)),s:.2,s2:.5,life:.9,a:.25,add:.3,c:n.C.white})),U<.5)for(let V of n.foxes)V.speed>1&&Math.hypot(V.pos.x-i,V.pos.z)<3.2&&Math.random()<P*9&&(t.burst(t.T.drop,V.pos.clone().setY(.1),3,{c:[14678256],s:.06,sp:1.4,up:1.8,g:-7,life:.5,add:.4}),Math.random()<.3&&n.snd("swim",.5))}}};var Rp=n=>{let{F:t,W:e}=n;n.memory("lautta",{t:"Lumpeenlehden kyydiss\xE4 merelle",icon:"boat",h:"Joen alussa keinuu iso lehti."}),n.memory("jaarata",{t:"Valojen j\xE4\xE4rata",icon:"star",h:"J\xE4\xE4tynyt joki tuikkii."});let i=new zi([[23.6,-12.4],[26.4,-11.2],[29.2,-9.9],[31.6,-6.6],[32.9,-2.4],[34.6,1.2],[38,2.9],[42.4,3.3],[45.6,4.2]].map(([M,b])=>$(M,fe,b)),!1,"centripetal"),s=i.getLength(),r=M=>i.getPointAt(Bt(M/s)),o=M=>i.getTangentAt(Bt(M/s)),a=new ze;{let M=new me,b=60,_=10,T=[],S=[];for(let E=0;E<=_;E++)for(let w=0;w<=b;w++){let R=.2+w/b*(qt-.4),P=E/_,L=1.32*P*(1-.1*Et(.55,0,Math.min(R,qt-R)));if(T.push(Math.sin(R)*L,.035+.15*Math.pow(Et(.8,1,P),1.4)+.012*Math.sin(R*11)*P,Math.cos(R)*L),w<b&&E<_){let U=E*(b+1)+w;S.push(U,U+b+1,U+1,U+1,U+b+1,U+b+2)}}let p=new Fe;p.setAttribute("position",new ae(T,3)),p.setIndex(S),p.computeVertexNormals(),M.put(p,it(0,0,0),6140736,{m:5},(E,w,R)=>{let P=Math.atan2(E.x,E.z),L=Math.hypot(E.x,E.z)/1.32,U=Math.pow(Math.abs(Math.cos(P*6.5)),14)*(1-L*.75);return R.clone().multiplyScalar(.82+.22*L).lerp(Ct(14480040),U*.8).lerp(Ct(14250122),Et(.93,1,L)*.55)});for(let E=0;E<2;E++)for(let w=0;w<9-E*2;w++)M.put(dt.petal(.1-E*.02,.36-E*.08,.5),it(-.98,.12+E*.03,-.62,1,1,1,w/(9-E*2)*qt+E,-.72-E*.35),E?16777215:16761564,{m:5});M.put(dt.ball(12,8),it(-.98,.19,-.62,.09,.07,.09),16765503,{m:5,g:.3});let x=new ie(M.build(),Be({season:0,two:1}));a.add(x),n.scene.add(a)}let l={s:4.4,d:0,v:0,sp:0,on:!1,t:0,tilt:0,away:0},c=M=>{let b=r(l.s),_=o(l.s),T=Math.sin(n.U.uTime.value*1.5+l.s)*.025;a.position.set(b.x-_.z*l.d,fe+T+(l.dip||0),b.z+_.x*l.d),a.rotation.set(l.pt||0,l.sp+Math.atan2(_.x,_.z),l.tilt,"YXZ")};c(0);let f=jn.slice(0,3).map(M=>M.geo||=M.build().build()),m=Be({season:0,two:1}),h=[8.5,11.5,14,17,20,23,26].map((M,b)=>{let _=new ie(f[[1,0,2][b%3]],m);return _.scale.setScalar(1.25),n.scene.add(_),{s:M,d:Math.sin(b*2.3)*.95,m:_,k:jn[[1,0,2][b%3]],got:0}}).filter(M=>M.s<s-2);function v(){let M=n.foxes,b=M.map(w=>w.pos.clone()),_=0,T=0,S=0,p=0;l.on=!0,l.v=0,h.forEach(w=>w.got=0),n.snd("hop"),M.forEach(w=>{w.play("hop",.7),w.act.h=.8});let x=w=>{let R=a.rotation.y,P=R+(w?-1.45:1.25),L=.56;return $(a.position.x+Math.sin(P)*L,a.position.y+.05,a.position.z+Math.cos(P)*L)};n.start({id:"boat",bubble:0,update(w){_+=w;let R=o(l.s);if(!_)return;let P=Et(0,.7,_),L=Math.exp(-Math.pow((l.s-s*.52)/2.6,2));l.v=ne(l.v,_<.8?0:l.s>s-1.5?.4:1.9+L*2.6,1.4,w),l.s=Math.min(s,l.s+l.v*w);let U=n.joy.on?n.joy.x:0;l.dv=ne(l.dv||0,U*1.7,3,w);let k=1;l.d+=l.dv*w,Math.abs(l.d)>k&&(Math.abs(l.dv)>.5&&(l.dv*=-.6,n.snd("splash"),e.ripple(a.position.x,a.position.z,1),t.burst(t.T.drop,a.position.clone(),8,{c:[n.C.drop],s:.07,sp:1.6,up:2,g:-7,life:.6,add:.4})),l.d=Bt(l.d,-k,k)),l.sp=Math.sin(_*.45)*.35+(l.dv||0)*-.1,l.tilt=ne(l.tilt,(l.dv||0)*.07+Math.sin(_*5)*.05*L,5,w),l.pt=Math.sin(_*6.3)*.1*L,l.dip=Math.sin(_*7)*.05*L,c(w),L>.5&&(p-=w)<0&&(p=.22,n.snd("splash"),t.burst(t.T.drop,a.position.clone().add($(et(-1,1),0,et(-1,1))),7,{c:[16777215,13628671],s:.08,sp:1.8,up:2.6,g:-8,life:.7,add:.4}),M.forEach(V=>V.happy=.8)),L>.6&&!l.w&&(l.w=1,n.snd("wee")),Math.random()<w*3&&e.ripple(a.position.x,a.position.z,.5),n.near={water:.5+L*.5,sea:Et(s-8,s,l.s)},M.forEach((V,A)=>{let F=x(A);_<.75?V.pos.lerpVectors(b[A],F,P):(V.pos.copy(F),V.set("sit")),V.vel.set(R.x*l.v,0,R.z*l.v),V.speed=0,V.yaw=Re(V.yaw,Math.atan2(R.x,R.z)+(A?.5:-.5)+Math.PI*0,5,w),V.lean=-l.tilt,V.medium=0,V.swim=V.skate=0});for(let V of h)if(!V.got&&Math.hypot(V.m.position.x-a.position.x,V.m.position.z-a.position.z)<1.25){V.got=1;let A=M[V.d-l.d>0?0:1];A.play("nod",.5),A.happy=1,n.give(V.k.id,1,V.m.position.clone().setY(fe+.5))}_>4&&!l.f&&(l.f=1,n.find("lautta",n.both,2.6,.2)),l.s>=s-.4&&!S&&(S=1,E())},stop(){l.on=!1,l.w=l.f=0,l.away=.01,M.forEach(w=>{w.lean=0,w.medium=void 0})},cam(w){let R=n.portrait(),P=o(Math.min(s,l.s+1.5));T=Math.atan2(P.x,P.z)+Math.PI;let L=a.position;n.orbit(w,L.x,fe,L.z,T+.28,xt(6.6,7.8,R),xt(2.9,3.7,R),xt(.8,1.2,R),1.6),w.f=xt(44,58,R),w.k=2.2,n.camYaw=Re(n.camYaw,T,3,1/60)}});let E=()=>{let w=n.free(41.2,7.2),R=[[w[0],w[1]],[w[0]-1.5,w[1]+.9]],P=M.map(U=>U.pos.clone()),L=0;n.snd("hop"),n.start({id:"ashore",bubble:1,update(U){L+=U,M.forEach((k,V)=>{let A=Bt((L-V*.15)/.8),F=kt(...R[V]);k.set("stand"),k.pos.set(xt(P[V].x,R[V][0],A),xt(P[V].y,F,A)+Math.sin(A*Math.PI)*1.4,xt(P[V].z,R[V][1],A)),k.yaw=Re(k.yaw,Math.atan2(R[V][0]-P[V].x,R[V][1]-P[V].z),8,U),k.speed=0}),L>1.1&&(n.stop(),M.forEach((k,V)=>n.after(V*.2,()=>{k.play("shake",.9),k.happy=1.4})),n.snd("shake"))},cam(U){n.orbit(U,w[0],kt(w[0],w[1]),w[1],n.camYaw,8.6,3.6,1.4),U.k=2}})}}n.spots.push({id:"boat",icon:"boat",label:"Lehden kyytiin",r:4.6,when:()=>n.season<.5&&l.away<=0&&!l.on,p:()=>a.position.clone().setY(fe+.8),do:v});let u=[];{let M=dt.star(5,.5,.3),b=new me().put(M,it(0,0,0,.2),16773280,{m:5,g:1.1}),_=b.build(),T=Be({season:1});for(let S=5,p=0;S<s-1.5;S+=1.75,p++){let x=r(S),E=o(S),w=Math.sin(p*.9)*.8,R=new ie(_,T);R.position.set(x.x-E.z*w,fe+.55,x.z+E.x*w),n.scene.add(R),u.push({m:R,x:R.position.x,z:R.position.z,y:fe+.55,on:1,t:0})}}n.riverLit=u;let y=0,g=0,d=0;return{id:"river",update(M){let b=n.lead.pos,_=Math.hypot(b.x-33,b.z+3),T=_<46&&!n.room,S=n.U.uTime.value;a.visible=T,l.away>0&&(l.away+=M)>5&&Math.hypot(a.position.x-b.x,a.position.z-b.z)>9&&(l.away=0,l.s=4.4,l.d=l.dv=0,l.sp=0),l.on||(l.tilt=ne(l.tilt,0,2,M),l.pt=l.dip=0,c(M)),h.forEach((x,E)=>{if(x.m.visible=T&&!x.got,!x.m.visible)return;let w=r(x.s),R=o(x.s);x.m.position.set(w.x-R.z*x.d,fe+.04+Math.sin(S*1.7+E)*.04,w.z+R.x*x.d),x.m.rotation.y=S*.5+E});let p=n.season>.5;g+=M,u.forEach((x,E)=>{if(x.t+=M,x.m.visible=T&&x.on,!!T&&x.on){x.m.rotation.y=S*1.4+E*.5,x.m.position.y=x.y+Math.sin(S*2+E*.7)*.08;let w=Et(0,.5,x.t);x.m.scale.setScalar(w),p&&!n.act&&Math.hypot(x.x-b.x,x.z-b.z)<.85&&(x.on=0,y=g<3?y+1:1,g=0,n.snd("icy",y-1),t.burst(t.T.star,x.m.position,12,{c:[16773280,16777215,10476799],s:.13,sp:2.4,up:1.6,life:.9}),n.lead.happy=1,(y===8||y===15)&&(n.snd("find"),n.give("star",2,x.m.position.clone()),t.hearts(n.both().setY(n.both().y+1),3),n.find("jaarata",n.both,2.4,.3),n.foxes.forEach(R=>R.wag=2)))}}),(!p||u.some(x=>!x.on))&&(d+=M,(d>24||!p&&d>4)&&(d=0,u.forEach((x,E)=>{!x.on&&Math.hypot(x.x-b.x,x.z-b.z)>6&&(x.on=1,x.t=-E*.06)})))}}};var Cp=n=>{let{F:t,W:e}=n;n.memory("keinu",{t:"Korkealla keinussa",icon:"swing",h:"Tammen oksalta roikkuu jotakin."}),n.memory("loikka",{t:"Loikka keinusta",icon:"up"}),n.memory("latva",{t:"Tammen latvassa",icon:"climb",h:"Talvella p\xE4\xE4see korkealle."}),n.memory("hanki",{t:"Suoraan hankeen",icon:"snow"});let i=e.oakArm.clone(),s=kt(i.x,i.z),r=.15,o=$(-Math.sin(r),0,Math.cos(r)),a=Math.atan2(o.x,o.z),l=i.y-s-.8,c=new ze;c.position.copy(i),c.rotation.order="YXZ",c.rotation.y=a;{let w=new me,R={m:5};for(let L of[-.98,.98]){w.put(dt.tube([[L,.3,0],[L*1.02,-l*.5,0],[L,-l+.04,0]],.035,12,6),it(0,0,0),14203e3,R,(U,k,V)=>V.clone().multiplyScalar(.78+.3*Math.abs(Math.sin(U.y*22+Math.atan2(U.x-L,U.z)*1)))),w.put(dt.ring(.32,14,7),it(L,.02,0,.15),13215078,R),w.put(dt.ball(8,6),it(L,-l-.1,0,.075),13215078,R);for(let U=0;U<4;U++)w.put(dt.petal(.075,.24,.3),it(L,-l*(.25+U*.19),0,1,1,1,U*2.2,.5),8176202,R)}w.put(dt.soft(1.2,.055,.3,.6),it(0,-l,0),12154954,R,(L,U,k)=>k.clone().multiplyScalar(.84+.16*Math.abs(Math.sin(L.z*26))));let P=new ie(w.build(),Be({season:0,two:1}));c.add(P),n.scene.add(c)}let f=0,m=0,h=w=>{let R=w?-.44:.44,P=Math.cos(f),L=Math.sin(f);return $(i.x+Math.cos(a)*R+o.x*L*l,i.y-P*l+.06,i.z-Math.sin(a)*R+o.z*L*l)};function v(){let w=n.foxes,R=w.map(A=>A.pos.clone()),P=0,L=0,U=0,k=0;n.ui.hint("Napauta, niin vauhti kasvaa",4200),n.snd("hop"),m=0,w.forEach(A=>{A.play("hop",.7),A.act.h=.5}),n.start({id:"swing",bubble:0,tap(){if(P<.8)return;let A=Math.abs(m)<.05?f>0?-1:1:Math.sign(m);m+=A*(.62-.25*Et(.6,1.2,Math.abs(L))),n.snd("throw"),w.forEach(F=>F.happy=.6),k++},update(A){P+=A;let F=7.2/l*1.4;m+=(-F*Math.sin(f)-m*.1)*A,f=Bt(f+m*A,-1.25,1.25),Math.abs(f)>=1.25&&(m*=.5);let B=m*m/(2*F)+1-Math.cos(f);L=Math.acos(Bt(1-B,-1,1));let j=Math.sign(m);if(j!==U&&Math.abs(f)>.15&&(U=j,L>.75?(n.snd("wee"),w.forEach(st=>st.happy=.9),n.find("keinu",n.both,2.6,.05)):n.snd("knock"),L>.5))for(let st=0;st<3;st++)t.put({t:t.T.leaf,p:i.clone().add($(et(-1.5,1.5),et(-.2,.6),et(-1.5,1.5))),v:$(et(-.4,.4),-.7,et(-.4,.4)),s:et(.1,.16),c:Ct(Me([9225790,10933834,14205514])),life:4,wob:1.4,vr:1.5,add:0});w.forEach((st,ot)=>{let Pt=h(ot),tt=Et(0,.7,P);P<.72?st.pos.lerpVectors(R[ot],Pt,tt):(st.pos.copy(Pt),st.set("ride")),st.yaw=Re(st.yaw,a,9,A),st.pitch=P<.7?0:-f,st.speed=0,st.medium=0,st.vel.set(o.x*m*l*Math.cos(f),0,o.z*m*l*Math.cos(f)),st.wag=.3}),P>1.2&&n.joy.on&&V()},stop(){w.forEach(A=>A.pitch=0),n.ui.hint(null)},cam(A){let F=n.portrait();n.orbit(A,i.x+o.x*Math.sin(f)*l*.45,s,i.z+o.z*Math.sin(f)*l*.45,a+.85,xt(8.2,9.6,F),xt(1.9,2.6,F),xt(1.7,2.1,F),1),A.f=xt(46,60,F),A.k=3,n.camYaw=a+.85}});let V=()=>{let A=m*l,F=w.map(zt=>zt.pos.clone()),B=Math.sign(m||1),j=1.6+Math.min(5.5,Math.abs(A)*.95),st=w.map((zt,Nt)=>{let mt=n.free(F[Nt].x+o.x*B*j,F[Nt].z+o.z*B*j);return $(mt[0],kt(mt[0],mt[1]),mt[1])}),ot=j>4,Pt=.55+j*.09,tt=0,St=0;n.snd(ot?"wee":"hop"),n.start({id:"leap",bubble:0,update(zt){tt+=zt,w.forEach((Nt,mt)=>{let W=Bt(tt/Pt);Nt.set("stand"),Nt.pos.lerpVectors(F[mt],st[mt],W),Nt.pos.y+=Math.sin(W*Math.PI)*(.6+j*.22),Nt.yaw=Re(Nt.yaw,B>0?a:a+Math.PI,8,zt),Nt.tumble=ot?W*qt:0,Nt.pitch=0,Nt.speed=0,Nt.happy=.8}),tt>=Pt&&!St&&(St=1,n.snd("puff"),st.forEach(Nt=>t.burst(t.T.petal,Nt.clone().setY(Nt.y+.2),14,{c:[16751296,16769146,16777215,10936426],s:.08,sp:2.4,up:2.6,g:-2,life:1.3,add:.1})),ot&&n.find("loikka",n.both,2.2,.1)),tt>Pt+.25&&(n.stop(),w.forEach(Nt=>Nt.play("shake",.7)))},cam(zt){let Nt=n.both(),mt=n.portrait();n.orbit(zt,Nt.x,kt(Nt.x,Nt.z),Nt.z,a+.85,xt(8.2,9.6,mt),xt(2.4,3.2,mt),1.7,1),zt.f=xt(46,60,mt),zt.k=3.4}})}}n.spots.push({id:"swing",icon:"swing",label:"Keinu",r:4.4,when:()=>n.season<.5,p:()=>$(i.x,s+1.7,i.z),do:v});let u=Xt.oak,y=kt(u.x,u.z)-.25,g=.3,d=$(u.x+Math.cos(g)*4,0,u.z+Math.sin(g)*4);d.y=kt(d.x,d.z);let M=(w,R,P,L)=>{let U=e.oakP(R);return $(U.x+Math.cos(w)*P,U.y+L,U.z+Math.sin(w)*P)},b=[$(d.x-.5,d.y+1.75,d.z),M(.15,.42,2.6,1.05),M(5.3,.48,2.5,1.15),M(4,.56,2.4,1.15),M(2.6,.62,2.2,1.2),M(1.4,.76,1.9,1.35),e.oakP(1).clone().add($(0,2.45,0))],_=Be({season:1}),T=(w,R,P)=>{let L=new We(1,34,18,0,qt,0,Math.PI*.56),U=L.attributes.position;for(let k=0;k<U.count;k++){let V=U.getX(k),A=U.getY(k),F=U.getZ(k),B=1+Ie(V*2+P,F*2+A)*.13;U.setXYZ(k,V*w*B,A*R*(1+Ie(V*3+P,F*3)*.06),F*w*B)}return L.computeVertexNormals(),L},S=new ie(new me().put(T(2.75,1.85,3),it(0,0,0),15397631,{m:5}).build(),_);S.position.set(d.x,d.y-.15,d.z),n.scene.add(S);let p=b.slice(1).map((w,R)=>{let P=R===b.length-2,L=P?1.75:1,U=new me;U.put(T(L,.42,R),it(0,-.36,0),15397631,{m:5}),U.put(T(L*.97,-.38,R+4),it(0,-.38,0),12176880,{m:5});let k=new ie(U.build(),_);return k.position.copy(w),n.scene.add(k),k}),x=Jn(d.x,d.z,2.1);x.r=-99;function E(){let w=[n.lead,n.mate],R=-1,P=1,L=0,U=0,k=0,V=w.map(ot=>ot.pos.clone()),A=w.map(ot=>ot.pos.clone()),F=.62,B=(ot,Pt)=>{let tt=b[ot],St=ot===b.length-1?.72:.42,zt=n.camYaw;return $(tt.x+Math.cos(zt)*(Pt?-St:St),tt.y+.02,tt.z-Math.sin(zt)*(Pt?-St:St))},j=()=>{if(!(P<1)){if(R===b.length-1)return st();R++,P=0,L=0,w.forEach((ot,Pt)=>{V[Pt].copy(ot.pos),A[Pt].copy(B(R,Pt))}),n.snd("hop"),R===1&&n.ui.hint(null)}};n.ui.hint("Napauta ja hypp\xE4\xE4 ylemm\xE4s",5e3),n.start({id:"climb",bubble:0,see:2.8,tap:j,update(ot){L+=ot;let Pt=P;P<1&&(P=Math.min(1,P+ot/F)),Pt<1&&P===1&&(n.snd("puff"),w.forEach(tt=>t.burst(t.T.puff,tt.pos.clone().setY(tt.pos.y+.1),8,{c:[16777215,14872063],s:.2,sp:1.6,up:1.1,g:-2,life:.7,add:.2,a:.8})),R>0&&(p[R-1].wob=1),R===b.length-1&&(n.snd("place"),n.find("latva",n.both,2.6,.9),n.after(1.4,()=>{var tt;((tt=n.act)==null?void 0:tt.id)==="climb"&&n.ui.hint("Napauta ja loikkaa hankeen",5e3)}),(!e.starT||n.U.uTime.value-e.starT>90)&&(e.starT=n.U.uTime.value,n.after(.7,()=>n.give("star",2,n.both()))))),w.forEach((tt,St)=>{let zt=Bt((P*F-St*.08)/(F-.08));tt.pos.lerpVectors(V[St],A[St],zt),tt.pos.y+=Math.sin(zt*Math.PI)*1.15,P<1?(tt.yaw=Re(tt.yaw,Math.atan2(A[St].x-V[St].x,A[St].z-V[St].z),12,ot),tt.set("stand")):(tt.yaw=Re(tt.yaw,n.camYaw+(St?.2:-.2),5,ot),R===b.length-1&&L>1&&tt.set("sit")),tt.speed=0,tt.medium=0,tt.vel.set(0,0,0),tt.pitch=0}),R<0&&L>.02&&j(),(n.season<.5||P>=1&&n.joy.on&&L>.4)&&st()},stop(){n.ui.hint(null)},cam(ot){let Pt=n.both(),tt=n.portrait(),St=Et(b.length-2.2,b.length-1,R+P-1);n.camYaw=1.05+(R+P)*.1+(R===b.length-1?L*.07:0),n.orbit(ot,Pt.x,Pt.y-.8,Pt.z,n.camYaw,xt(xt(6.8,8.2,tt),xt(8.5,10,tt),St),xt(1.7,2.6,St),xt(.9,.2,St),1),ot.f=xt(48,60,tt),ot.k=2.4}});let st=()=>{let ot=w.map(K=>K.pos.clone()),Pt=ot[0].y-d.y,tt=[$(d.x+.7,d.y+1.1,d.z+.3),$(d.x-.7,d.y+1.1,d.z-.2)],St=.55+Math.sqrt(Math.max(.5,Pt))*.24,zt=n.camYaw,Nt=0,mt=0,W=[n.free(d.x+1.2,d.z+3.4),n.free(d.x-.7,d.z+3.8)],ut=n.season>.5;n.snd("wee"),n.start({id:"drift",bubble:0,update(K){Nt+=K,w.forEach((ht,z)=>{let N=Bt((Nt-z*.12)/St);if(ht.speed=0,ht.medium=0,ht.vel.set(0,0,0),ht.set("stand"),Nt<St+.9)ht.pos.lerpVectors(ot[z],tt[z],N),ht.pos.y=xt(ot[z].y,ut?tt[z].y-.9:d.y,N*N)+Math.sin(Math.min(1,N*1.3)*Math.PI)*.9*(1-N),ht.tumble=N*Math.PI*(Pt>4?4:2),ht.happy=1,N>=1&&(ht.tumble=0,ht.hop=ut?-1:0);else if(Nt<St+2.5)ht.tumble=0,ht.hop=ut?xt(-1,-.12,Et(0,.25,Nt-St-.9-z*.3)):0,ht.pos.y=ut?d.y+.95:d.y,ht.yaw=Re(ht.yaw,zt+(z?.3:-.3),9,K),!ht.act&&Nt>St+1.3+z*.2&&ht.play("shake",.9),ht.happy=1.2;else{let J=Bt((Nt-St-2.5-z*.12)/.6),X=kt(W[z][0],W[z][1]);ht.hop=0,ht.pos.set(xt(tt[z].x,W[z][0],J),xt(d.y+.9,X,J)+Math.sin(J*Math.PI)*.8,xt(tt[z].z,W[z][1],J)),ht.yaw=Re(ht.yaw,Math.atan2(W[z][0]-tt[z].x,W[z][1]-tt[z].z),9,K)}}),mt===0&&Nt>St&&(mt=1,n.snd("puff"),n.snd("crunch"),n.shakeT=.4,tt.forEach(ht=>t.burst(t.T.puff,ht,ut?34:10,{c:[16777215,14674687],s:.42,sp:3.6,up:3.8,g:-5,life:1.2,add:.2,a:.9})),navigator.vibrate&&navigator.vibrate(35),S.wob=1),mt===1&&Nt>St+.95&&(mt=2,n.snd("pop"),n.snd("giggle",640),tt.forEach(ht=>t.burst(t.T.puff,ht.clone().setY(ht.y+.6),10,{c:[16777215],s:.2,sp:2,up:2.4,g:-5,life:.8,add:.2,a:.9})),ut&&n.find("hanki",()=>$(d.x,d.y+1.9,d.z),1.9,.45)),Nt>St+3.3&&n.stop()},stop(){w.forEach(K=>{K.hop=0,K.tumble=0,K.medium=void 0})},cam(K){let ht=n.portrait(),z=n.both();n.orbit(K,xt(z.x,d.x,.5),Math.max(d.y+.2,z.y-1.6),xt(z.z,d.z,.5),zt,xt(7.4,9,ht),xt(2.2,3,ht),1.2,1),K.f=xt(46,58,ht),K.k=4}})}}return n.spots.push({id:"climb",icon:"climb",label:"Kiipe\xE4 latvaan",r:5,when:()=>n.season>.5,p:()=>$(d.x,d.y+2.3,d.z),do:E}),{id:"oak",season(w){var R;if(x.r=w?2.1:-99,w&&((R=n.act)==null?void 0:R.id)!=="swing"){for(let P of n.foxes)if(Math.hypot(P.pos.x-d.x,P.pos.z-d.z)<2.6&&!n.act){let U=Math.atan2(P.pos.x-d.x,P.pos.z-d.z);P.pos.x=d.x+Math.sin(U)*2.7,P.pos.z=d.z+Math.cos(U)*2.7}}},update(w){var L;let R=Math.hypot(n.lead.pos.x-u.x,n.lead.pos.z-u.z),P=R<45&&!n.room;c.visible=S.visible=P,p.forEach(U=>{U.visible=P,U.wob>0&&(U.wob-=w*1.6,U.scale.y=1-Math.sin(U.wob*14)*.2*U.wob)}),S.wob>0&&(S.wob-=w,S.scale.y=1-Math.sin(S.wob*12)*.1*S.wob),P&&(((L=n.act)==null?void 0:L.id)!=="swing"&&(m+=(-1.6*Math.sin(f)-m*.35)*w+(Math.random()-.5)*w*.1,f+=m*w),c.rotation.x=-f)}}};var Pp=async n=>{let{F:t}=n;n.memory("janis",{t:"J\xE4niksen porkkana",icon:"carrot",h:"Mit\xE4 lumiukosta j\xE4\xE4, kun se sulaa?"}),n.memory("hippa",{t:"Hippaa j\xE4niksen kanssa",icon:"heart",h:"Kaksi pitk\xE4\xE4 korvaa liikkuu etel\xE4ss\xE4."}),await 0;let e=(m,h,v,u=.4)=>{for(let y=0;y<14;y++){let g=et(qt),d=et(v*u,v),M=n.free(m+Math.cos(g)*d,h+Math.sin(g)*d,.4);if(nn(M[0],M[1])<.05)return M}return[m,h]},i=0,s=0,r=null,o=new xc,a=new Gs(o,{G:n,likes:"both",home:{x:Xt.hare.x,z:Xt.hare.z,yaw:2.6},speed:4.6,voice:1150,headUp:.8,acts:function*(){let m=n.lead.pos;yield{go:e(Xt.hare.x,Xt.hare.z,7),max:5},yield{act:Me(["sniff","nose","huh"]),d:1.1},Math.hypot(m.x-o.pos.x,m.z-o.pos.z)<12&&Math.random()<.6&&(yield{go:e(m.x,m.z,3.4,.7),v:5,max:4},yield{act:"spin",d:.8,face:Math.atan2(m.x-o.pos.x,m.z-o.pos.z),on:()=>{o.happy=1,n.snd("squeak",1150)}}),yield{wait:et(.4,1.5)}}});n.scene.add(o.g),n.hare=a,(n.animals||=[]).push(a);let l=()=>{let m=n.lead.pos,h=Math.atan2(o.pos.x-m.x,o.pos.z-m.z)+et(-.7,.7),v=n.free(o.pos.x+Math.sin(h)*6,o.pos.z+Math.cos(h)*6,.4),u=Math.hypot(v[0]-Xt.hare.x,v[1]-Xt.hare.z)>24?e(Xt.hare.x,Xt.hare.z,8):nn(v[0],v[1])>.1?e(o.pos.x,o.pos.z,5):v;a.then((function*(){yield{go:u,v:5.6,max:3},yield{act:"hop",d:.5,face:Math.atan2(m.x-u[0],m.z-u[1]),on:()=>{o.happy=.8,n.snd("squeak",1250)}},yield{wait:1.2}})())};n.taps.push({r:.6,when:()=>o.g.visible,p:()=>o.pos.clone().setY(o.pos.y+.5),do(){n.goal={x:o.pos.x,z:o.pos.z,run:1,stop:1.2,then:()=>{n.lead.play("nod",.7)}}}});let c=m=>{r=m;let h=m.o;if(Math.hypot(o.pos.x-h.x,o.pos.z-h.z)>16){let y=Math.sin(n.camYaw),g=Math.cos(n.camYaw),d=Me([-1,1]),M=n.free(h.x-y*5+g*d*8,h.z-g*5-y*d*8,.5);o.pos.set(M[0],kt(...M),M[1]),a.go("awake"),o.set("stand")}let v=Math.atan2(o.pos.x-h.x,o.pos.z-h.z),u=n.free(h.x+Math.sin(v)*.75,h.z+Math.cos(v)*.75,.2);a.then((function*(){yield{go:u,v:5,max:7},yield{act:"sniff",d:.9,face:Math.atan2(h.x-u[0],h.z-u[1]),on:()=>n.emote(o,"carrot",1.6)};for(let y=0;y<3;y++)yield{act:"eat",d:.8,on:()=>{n.snd("leaf"),n.after(.2,()=>t.burst(t.T.puff,$(h.x,kt(h.x,h.z)+.2,h.z),5,{c:[16747052,16756832],s:.06,sp:1,up:1.4,g:-5,life:.5,add:0})),m.ca.scale.multiplyScalar(.72)}};yield{act:"spin",d:.9,on:()=>{o.happy=2.4,n.snd("love",1.4),t.hearts(o.pos.clone().setY(o.pos.y+1.2),5),n.eatCarrot(m),r=null,n.find("janis",()=>o.pos.clone().setY(o.pos.y+.6),1.3,.3),n.after(.5,()=>n.give(Me(["berry","flower"]),2,o.pos.clone().setY(o.pos.y+.8)))}},yield{wait:1}})())},f=0;return{id:"hare",update(m){if(n.room){o.g.visible=!1;return}let h=n.lead,v=Math.hypot(h.pos.x-o.pos.x,h.pos.z-o.pos.z);if(s-=m,(f-=m)<0&&(f=1,r&&!n.snowmen.includes(r)&&(r=null),!r&&n.season<.5)){let u=n.snowmen.find(y=>y.m>=1&&Math.hypot(y.o.x-h.pos.x,y.o.z-h.pos.z)<16);u&&c(u)}!r&&a.awake&&v<2.6&&h.speed>2.2&&s<0&&!n.act&&(s=1.1,l(),++i===3&&n.find("hippa",()=>o.pos.clone().lerp(h.pos,.4).setY(o.pos.y+.7),2.2,.1)),a.update(m)}}};var Ip=n=>{let{F:t,W:e}=n;n.memory("lammikko",{t:"L\xE4t\xE4kk\xF6 l\xE4iskyy",icon:"dive"}),n.memory("kuplat",{t:"Saippuakuplia",icon:"bubble",h:"Kes\xE4ll\xE4 voi puhaltaa kuplia."}),n.memory("kyydissa",{t:"Lento kuplan sis\xE4ll\xE4",icon:"up"}),n.memory("perhonen",{t:"Perhonen kuonolla",icon:"fly",h:"Perhonen laskeutuu, kun sit\xE4 seuraa kiltisti."});let i=[[.75,6.6,.95],[-4,2.45,.85],[4.6,9.8,.95],[1.7,-.9,.75],[-10.4,4.3,.9],[15.2,15.7,1],[-10.6,-6,.8],[24.2,15.1,.9]].map(([S,p,x])=>({x:S,z:p,r:x,m:n.puddle(S,p,x*1.25),y:kt(S,p),inn:0})),s=0,r=0,o=S=>{r-=S;for(let p of i){let x=Math.hypot(p.x-n.lead.pos.x,p.z-n.lead.pos.z);if(p.m.visible=x<40,!(x>6))for(let E of n.foxes){let w=Math.hypot(p.x-E.pos.x,p.z-E.pos.z)<p.r&&E.speed>1,R="_p"+i.indexOf(p);if(w&&(!E[R]||(E[R]-=S)<=0)){E[R]=.26;let P=n.nAt(p.x,p.z)>.5,L=$(E.pos.x,p.y+.06,E.pos.z);if(P)E===n.lead&&n.snd("crack"),t.burst(t.T.star,L,6,{c:[14676735,16777215],s:.09,sp:1.6,up:1.4,g:-4,life:.6});else{let U=Bt(E.speed/4,.5,1.3);n.snd("splash"),t.burst(t.T.drop,L,16,{c:[14218495,16777215,11066608],s:.1*U,sp:2.4*U,up:3.6*U,g:-10,life:.8,add:.35}),E===n.lead&&(E.happy=1,++s%3===0&&(n.snd("giggle",640),n.after(1.1,()=>{for(let k of n.foxes)!k.act&&k.speed<1.5&&(k.play("shake",.9),t.burst(t.T.drop,k.pos.clone().setY(k.pos.y+1),14,{c:[14218495],s:.06,sp:3,up:2,g:-9,life:.6,add:.3}));n.snd("shake")})),s===2&&n.find("lammikko",n.both,2,.05))}}!w&&E[R]&&E[R]<0&&(E[R]=0)}}},a=26,l=new We(1,28,20),c=new Mi(l,ke({blend:Rn,side:Hn,u:{uNo:an},v:"varying vec3 vP,vN,vL; void main(){ mat4 M=modelMatrix*instanceMatrix; vec3 p=position; float r=length(M[0].xyz); p*=1.+sin(uTime*3.1+p.y*3.+M[3].x)*.022+sin(uTime*4.3+p.x*4.)*.016; vL=position; vec4 w=M*vec4(p,1.); vP=w.xyz; vN=normalize(mat3(M)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",f:"uniform sampler2D uNo; varying vec3 vP,vN,vL; void main(){ vec3 N=normalize(vN),V=normalize(cameraPosition-vP); float f=pow(1.-max(dot(N,V),0.),1.7); float n=texture(uNo,vL.xy*.35+vec2(uTime*.03,-uTime*.05)).r; float h=f*1.5+n*1.1+vL.y*.35+uTime*.08; vec3 c=.55+.45*cos(6.283*(h+vec3(0.,.33,.67))); float s=pow(max(dot(N,normalize(vec3(-.45,.75,.35)+V*.4)),0.),46.)+pow(max(dot(N,normalize(vec3(.5,-.6,.3)+V*.5)),0.),60.)*.5; vec4 t=timeAt(vP); vec3 k=mix(c*1.15,vec3(.8,1.,1.3)*(.6+.6*c),t.x); gl_FragColor=vec4(fin(k+s*1.6).rgb,clamp(f*.78+.07+s,0.,1.)); }"}),a);c.frustumCulled=!1,c.renderOrder=6,c.count=0,n.scene.add(c),c.visible=!1;let f=[],m=new be,h=new on,v=$(),u=0,y=null,g=0,d=(S,p)=>{if(!S.dead&&(S.dead=1,n.snd("pop"),t.burst(t.T.drop,S.p,S.big?26:9,{c:[16765168,13694207,16777215,16773312],s:S.big?.1:.05,sp:S.big?3.2:1.6,up:.6,g:-4,life:.55,add:.5}),t.put({t:t.T.ring,p:S.p.clone(),s:S.r*.8,s2:S.r*1.5,life:.25,a:.8,add:.7,c:n.C.white}),!S.big&&++g===6&&n.find("kuplat",()=>n.both(),2.6,.05),S===y)){y=null;let x=S.f;x.free=!1,x.medium=void 0,x.play("spin",.7),x.happy=1.6,x.pitch=0,n.snd("giggle",700)}},M=()=>{let S=n.lead,p=n.mate;if(S.act||n.lock)return;S.yaw=Re(S.yaw,n.camYaw+.35*(n.side||1),8,.3),S.play("blow",1.5),n.snd("blow"),u++;let x=u%3===0&&!y&&!p.free,E=x?4:9;for(let w=0;w<E;w++)n.after(.28+w*.12,()=>{if(f.length>=a)return;let R=S.at("mouth"),P=S.yaw+et(-.6,.6);f.push({p:R,v:$(Math.sin(P)*et(.8,1.9),et(.3,.9),Math.cos(P)*et(.8,1.9)),r:0,R:et(.12,.3),t:0,life:et(8,14),w:et(9)}),n.snd("tick",w)});x&&n.after(1.3,()=>{if(p.free||n.act||n.room)return;p.free=!0,p.set("flop");let w=y={p:p.pos.clone().setY(p.pos.y+.85),v:$(0,.1,0),r:.2,R:1.42,t:0,life:7,w:1,big:1,f:p};f.push(w),n.snd("blow"),n.after(.5,()=>{p.happy=5,n.snd("wee")}),n.after(2.4,()=>n.find("kyydissa",()=>w.p.clone(),2,.1))})};n.plays.push({id:"bubble",icon:"bubble",label:"Saippuakuplat",when:()=>n.season<.5&&n.lead.pos.x<100&&n.lead.medium===0,do:M}),n.taps.push({r:.5,when:()=>f.length>0,p:()=>{let S=null,p=1e9,x=n.tapAt||{x:innerWidth/2,y:innerHeight/2};for(let E of f){let w=n.toScreen(E.p),R=Math.hypot(w.x-x.x,w.y-x.y)-(E.big?60:0);w.z<1&&R<p&&(p=R,S=E)}return n.tapB=S,S?S.p:null},do(){n.tapB&&d(n.tapB)}});let b=S=>{c.visible=f.length>0;let p=n.U.uTime.value,x=0,E=n.mate,w=n.lead;for(let R=f.length-1;R>=0;R--){let P=f[R];if(P.dead){f.splice(R,1);continue}P.t+=S,P.r=ne(P.r,P.R,P.big?2.2:5,S);let L=(P.big,1);P.v.x=ne(P.v.x,Math.sin(p*.5+P.w)*.3+.12,.9,S),P.v.z=ne(P.v.z,Math.cos(p*.43+P.w)*.3,.9,S),P.v.y=ne(P.v.y,P.big?P.t<1?.1:P.p.y<kt(P.p.x,P.p.z)+3.4?.85:.05:.2+Math.sin(p*1.1+P.w)*.22,1.1,S),P.p.addScaledVector(P.v,S);let U=kt(P.p.x,P.p.z)+P.r;if(!P.big&&P.p.y<U&&(P.p.y=U),P.big){let k=P.f;k.pos.set(P.p.x,P.p.y-.8,P.p.z),k.speed=0,k.vel.set(0,0,0),k.yaw+=S*.5,k.pitch=Math.sin(p*1.3)*.12,k.medium=0,(n.swap||n.act||n.room)&&d(P)}else for(let k of[E,w])!k.free&&Math.hypot(k.pos.x-P.p.x,k.pos.z-P.p.z)<.42+P.r&&Math.abs(k.g.position.y+.95-P.p.y)<.75&&P.t>.9&&(d(P),k.happy=.8);P.t>P.life&&d(P),v.setScalar(P.r),c.setMatrixAt(x++,m.compose(P.p,h,v))}if(c.count=x,c.instanceMatrix.needsUpdate=!0,!E.free&&!E.act&&!n.act&&!n.swap&&f.length&&(E.bj=(E.bj||0)-S)<0){let R=f.filter(P=>!P.big&&P.t>1&&Math.hypot(P.p.x-E.pos.x,P.p.z-E.pos.z)<2.6&&P.p.y-E.pos.y<2.6).sort((P,L)=>P.p.y-L.p.y)[0];if(R){E.bj=et(1,1.9),E.yaw=Math.atan2(R.p.x-E.pos.x,R.p.z-E.pos.z),E.play("hop",.6),E.act.h=Bt(R.p.y-E.pos.y-.8,.35,1.5);let P=Math.hypot(R.p.x-E.pos.x,R.p.z-E.pos.z);E.vel.x+=Math.sin(E.yaw)*P*2.4,E.vel.z+=Math.cos(E.yaw)*P*2.4,n.after(.32,()=>{!R.dead&&R.p.distanceTo(E.g.position.clone().setY(E.g.position.y+1))<1.3&&d(R)})}else E.bj=.3}},_=null;for(let S=0;S<8;S++){let p=t.butter[S];n.taps.push({r:.45,when:()=>n.season<.5&&!_&&!n.act&&!n.room&&!p.landed&&Math.hypot(p.p.x-n.lead.pos.x,p.p.z-n.lead.pos.z)<10,p:()=>p.p,do(){_={b:p,t:0,on:0},n.snd("hop"),n.lead.happy=.6}})}let T=S=>{if(!_)return;let p=_.b,x=n.lead;if(_.t+=S,n.joy.on&&_.t>.4||n.act||n.room||n.swap||n.season>.5||_.t>14){p.sit=null,x.lookAt=null,x.shy=0,_=null;return}if(_.on)n.idle=1,x.set("sit"),x.at("mouth",p.sit),p.sit.y+=.13,p.landed&&!_.ok&&(_.ok=1,_.t=0,x.happy=3,x.wag=3,n.snd("love",1.3),t.sparkle(p.sit,10),n.find("perhonen",()=>x.at("mouth"),1.1,.5)),_.ok&&_.t>3.6&&(p.sit=null,p.landed=!1,x.lookAt=null,x.set("stand"),x.play("hop",.5),_=null,n.give("flower",1,x.at("mouth")));else{let E=Math.hypot(p.p.x-x.pos.x,p.p.z-x.pos.z);p.tgt.set(p.p.x+(p.p.x-x.pos.x)/(E||1)*(_.t<2?1.6:.1),kt(p.p.x,p.p.z)+1.3,p.p.z+(p.p.z-x.pos.z)/(E||1)*(_.t<2?1.6:.1)),p.t=1,n.goal={x:p.p.x,z:p.p.z,run:E>2.5,stop:1},x.lookAt=p.p,_.t>2&&E<1.7&&(_.on=1,_.t=0,n.goal=null,p.sit=$(),x.set("sit"))}};return{id:"summer",update(S){if(n.room){c.visible=!1,f.length&&(y&&d(y),f.length=0);return}o(S),b(S),T(S)}}};var Lp=n=>{let{F:t,W:e}=n;n.memory("piilo",{t:"L\xF6ytyi piilosta",icon:"seek",h:"Toinen kettu osaa menn\xE4 piiloon."});let i=null;function s(){let r=n.lead,o=n.mate,a=n.camYaw,l=e.hides.filter(b=>b!==i).map(b=>({h:b,d:Math.hypot(b.x-r.pos.x,b.z-r.pos.z)})).filter(b=>b.d>6&&b.d<24).sort((b,_)=>b.d-_.d).slice(0,4),c=l.length?Me(l).h:e.hides[0];i=c;let f=Math.atan2(c.x-r.pos.x,c.z-r.pos.z),m=n.free(c.x+Math.sin(f)*c.r*1,c.z+Math.cos(f)*c.r*1,.25),h=0,v=0,u=0,y=2.5,g=0;o.free=!0;let d=o.pos.clone();r.vel.set(0,0,0),n.goal=null,n.snd("giggle",700),n.start({id:"count",bubble:0,update(b){h+=b,r.shut=h>.35&&h<3.4,r.set("sit"),r.speed=0,r.yaw=Re(r.yaw,a,6,b),h>.9+v*.75&&v<3&&(n.snd("bell",[0,2,4][v]),v++,r.play("nod",.4));let _=Bt((h-.3)/2),T=Math.sin(a),S=Math.cos(a),p=n.side||1,x=d.x+(S*p*7-T*1)*_*_,E=d.z+(-T*p*7-S*1)*_*_;o.set("stand"),o.speed=_>0&&_<1?5:0,o.yaw=Re(o.yaw,Math.atan2(x-o.pos.x,E-o.pos.z),10,b),o.pos.set(x,kt(x,E),E),o.vel.set(0,0,0),h>3.5&&(r.shut=0,M())},stop(){r.shut=0,u||(o.free=!1)},cam(b){let _=n.portrait();n.orbit(b,r.pos.x,r.pos.y,r.pos.z,a,xt(3.6,4.6,_),xt(1.5,1.7,_),1),b.f=xt(40,50,_),b.k=3}});let M=()=>{if(u=1,o.pos.set(m[0],kt(...m),m[1]),o.vel.set(0,0,0),o.speed=0,o.set("sit"),o.yaw=f+Math.PI+et(-.4,.4),r.set("stand"),n.emote(r,"seek",1.6),n.season>.5){let _=Math.hypot(c.x-r.pos.x,c.z-r.pos.z),T=Math.floor(_/.55);for(let S=3;S<T;S++){let p=S/T,x=Math.sin(p*5)*1.1,E=xt(r.pos.x,m[0],p)+Math.cos(f)*x,w=xt(r.pos.z,m[1],p)-Math.sin(f)*x;nn(E,w)<.05&&e.trail.stamp(E+(S&1?.13:-.13)*Math.cos(f),w-(S&1?.13:-.13)*Math.sin(f),.2,.95,1,f)}}let b=0;n.start({id:"seek",quiet:1,bubble:0,noFollow:1,update(_){b+=_,n.noBubble=!0,o.free=!0,o.speed=0,o.vel.set(0,0,0);let T=Math.hypot(o.pos.x-r.pos.x,o.pos.z-r.pos.z),S=kt(...m);o.pos.y=S+(y<.7?Math.max(0,Math.sin(y/.7*Math.PI))*.55:0),o.lookAt=r.pos,(y-=_)<0&&(y=et(3.2,5.5)*(b>25?.6:1),n.snd("giggle",o.kind==="pomppu"?720:600),n.snd("leaf"),t.burst(n.season>.5?t.T.puff:t.T.leaf,$(c.x,kt(c.x,c.z)+1.3,c.z),9,{c:n.season>.5?[16777215,14674687]:[8176202,10933834],s:.16,sp:1.6,up:2,g:-3,life:1.1,add:0})),!g&&(T<2.3||b>75)&&(g=1,n.stop())},stop(){if(n.noBubble=!1,o.free=!1,o.lookAt=null,o.pos.y=kt(o.pos.x,o.pos.z),o.set("stand"),!g){n.room||o.play("huh",.6);return}n.goal=null,o.play("hop",.7),o.act.h=1.1,o.happy=2.2,r.happy=2.2,o.wag=r.wag=3,n.snd("find"),n.after(.35,()=>{r.play("spin",.8),n.snd("giggle",640)}),t.hearts($(o.pos.x,o.pos.y+1.8,o.pos.z),6),n.find("piilo",n.both,2.3,.4)}})}}return n.taps.push({r:1,when:()=>{var r;return((r=n.act)==null?void 0:r.id)==="seek"},p:()=>$(i.x,kt(i.x,i.z)+.9,i.z),do(){let r=Math.atan2(n.lead.pos.x-i.x,n.lead.pos.z-i.z);n.goal={x:i.x+Math.sin(r)*(i.r+.5),z:i.z+Math.cos(r)*(i.r+.5),run:1}}}),n.plays.push({id:"seek",icon:"seek",label:"Piilosille",when:()=>!n.room&&n.lead.medium===0&&!n.mate.free,do:s}),{id:"hide"}};var Np=n=>{let{F:t,save:e}=n;n.memory("siemen",{t:"Siemen multaan",icon:"sprout",h:"Pes\xE4n l\xE4hell\xE4 on pehme\xE4\xE4 multaa."}),n.memory("kuurankukka",{t:"Kuurankukka",icon:"snow"}),n.memory("jattikukka",{t:"Kukasta tuli j\xE4ttil\xE4inen",icon:"sun",h:"Mit\xE4 k\xE4y kukalle talven yli?"}),e.seed||=[0,0,0];let i=[0,.34,.85,1.55,2.5,3.7],s=[[16747100,16765503],[11111423,16770688],[16744368,16773280]],r=Be({season:0,two:1}),o=Xn({season:1,solid:1}),a={},l=(d,M,b)=>{let _="s"+d+M;if(a[_])return a[_];let T=i[M],S=new me,p={m:5,s:.015*M},x=.018+M*.014;S.put(dt.tube([[0,-.05,0],[.03*M,T*.4,.02*M],[-.02*M,T*.75,0],[0,T,.03*M]],x,16,8),it(0,0,0),6268474,p);for(let E=0;E<1+M*2;E++){let w=.12+E/(2+M*2)*.7;S.put(dt.petal(.06+M*.035,.2+M*.12,.5),it(0,T*w,0,1,1,1,E*2.4,-.5),E%2?7321674:8833370,p)}if(M===1)for(let E of[1,-1])S.put(dt.petal(.07,.22,.4),it(0,T,0,1,1,1,E*1.5,-.35),10476642,p);else{let E=.16+M*.125,w=M===5?3:2;for(let R=0;R<w;R++){let P=9+M-R;for(let L=0;L<P;L++)S.put(dt.petal(E*.26,E*(1-R*.2),.22),it(0,T+R*.02,.03*M,1,1,1,L/P*qt+R*.3,.12+R*-.22,0),Ct(b[0]).lerp(Ct(16777215),R*.28),{m:5,g:.1,s:.015*M},(U,k,V)=>V.clone().multiplyScalar(.8+.25*Et(0,E,Math.hypot(U.x,U.z))))}if(S.put(dt.ball(18,12),it(0,T+.05*M*.5,.03*M,E*.34,E*.2,E*.34),b[1],{m:5,g:.25,s:.015*M},(R,P,L)=>L.clone().multiplyScalar(.78+.3*Math.abs(Math.sin(R.x*60)*Math.sin(R.z*60)))),M>=4)for(let R=0;R<M-2;R++){let P=R*2.3+.6,L=T*(.42+R*.13),U=.5+M*.07;S.put(dt.tube([[0,L-.25,0],[Math.cos(P)*U*.6,L,Math.sin(P)*U*.6],[Math.cos(P)*U,L+.2,Math.sin(P)*U]],.03,8,6),it(0,0,0),6268474,p);for(let k=0;k<8;k++)S.put(dt.petal(.075,.28,.25),it(Math.cos(P)*U,L+.2,Math.sin(P)*U,1,1,1,k/8*qt,.1),b[1],{m:5,g:.1});S.put(dt.ball(10,8),it(Math.cos(P)*U,L+.23,Math.sin(P)*U,.08),b[0],{m:5,g:.2})}}return a[_]=S.build()},c=(d,M)=>{let b="f"+M;if(a[b])return a[b];let _=i[M]*.92,T=new me,S={g:.3},p=.2+M*.135;T.put(dt.tube([[0,-.05,0],[.03*M,_*.5,0],[0,_,0]],.02+M*.012,12,6),it(0,0,0),10475775,S);for(let x=0;x<6;x++){let E=x/6*qt,w=it(0,_,0,1,1,1,0,0,E),R=(P,L)=>T.put(dt.cone(6),w.clone().multiply(P),L,S);R(it(0,p*.5,0,.035+M*.01,p,.035+M*.01),12905727);for(let P of[1,-1])for(let[L,U]of[[.42,.42],[.68,.28]])R(it(P*p*U*.36,p*L+p*U*.36,0,.024+M*.006,p*U,.024+M*.006,0,0,-P*.8),11061503)}T.put(new ts(1,0),it(0,_,0,.06+M*.028),16777215,{g:.7});for(let x=0;x<2+M;x++)T.put(dt.cone(5),it(Math.cos(x*2.4)*(.08+M*.03),.1,Math.sin(x*2.4)*(.08+M*.03),.04,.22+M*.05,.04,0,0,Math.cos(x*2.4)*-.35),12576511,S);return a[b]=T.build()},f=new me;{let d=pn(4),M=new We(1,26,10,0,qt,0,Math.PI/2);f.put(M,it(0,-.05,0,.62,.2,.62),6964784,{m:0},(b,_,T)=>T.clone().multiplyScalar(.7+d()*.5));for(let b=0;b<11;b++){let _=b/11*qt;f.put(n.W.rockG(b,6,1),it(Math.cos(_)*.66,.02,Math.sin(_)*.66,.13,.1,.12,b),11906722,{m:0})}}let m=f.build(),h=Be(),v=[[-3.9,-1.9],[-2.6,-4.4],[-12.6,-1.4]].map(([d,M],b)=>{let _=new ze,T=kt(d,M);_.position.set(d,T,M),n.scene.add(_),_.add(new ie(m,h));let S=new ie(new Fe,r),p=new ie(new Fe,o);return S.position.y=p.position.y=.06,_.add(S,p),Jn(d,M,.35),{k:b,x:d,z:M,y:T,g:_,a:S,b:p,pop:1,w:0,got:0}}),u=d=>{let M=e.seed[d.k];d.a.visible=d.b.visible=M>0,M&&(d.a.geometry=l(d.k,M,s[d.k]),d.b.geometry=c(d.k,M))};v.forEach(u);let y=d=>$(d.x,d.y+Math.max(.7,i[e.seed[d.k]]*.8),d.z);function g(d){let M=0,b=0,_=n.foxes,T=_.map(w=>w.pos.clone()),S=n.camYaw,p=Math.sin(S),x=Math.cos(S),E=[[d.x+x*1.15,d.z-p*1.15],[d.x-x*1.15,d.z+p*1.15]];(T[0].x-d.x)*x-(T[0].z-d.z)*p<0&&E.reverse(),n.start({id:"plant",bubble:0,update(w){M+=w,_.forEach((R,P)=>{let L=Et(0,.5,M);R.pos.set(xt(T[P].x,E[P][0],L),kt(R.pos.x,R.pos.z),xt(T[P].z,E[P][1],L)),R.speed=0,R.vel.set(0,0,0),R.set("stand"),R.yaw=Math.atan2(d.x-R.pos.x,d.z-R.pos.z)}),b===0&&M>.5&&(b=1,_.forEach(R=>R.play("dig",1.3)),n.snd("dig")),b===1&&(Math.random()<w*16&&t.put({t:t.T.puff,p:$(d.x+et(-.3,.3),d.y+.2,d.z+et(-.3,.3)),v:$(et(-1,1),et(1,2.4),et(-1,1)),g:-7,s:.08,c:Ct(8214072),life:.6,add:0}),M>1.8&&(b=2,n.snd("put"),t.sparkle($(d.x,d.y+.4,d.z),14))),b===2&&M>2.4&&(b=3,e.seed[d.k]=1,n.store(),u(d),d.pop=0,n.snd("get",2),_.forEach(R=>{R.happy=1.6,R.play("nod",.8)}),n.find("siemen",()=>$(d.x,d.y+.6,d.z),1.6,.5)),M>3.5&&n.stop()},cam(w){let R=n.portrait();n.orbit(w,d.x,d.y,d.z,S,xt(4.6,5.8,R),xt(2,2.6,R),.6),w.f=xt(42,52,R),w.k=3}})}return v.forEach(d=>{n.spots.push({id:"seed"+d.k,icon:"sprout",label:"Istuta siemen",r:2.6,when:()=>n.season<.5&&!e.seed[d.k],p:()=>y(d),do:()=>g(d)}),n.taps.push({r:.8,when:()=>e.seed[d.k]>0,p:()=>y(d),do(){let M=Math.atan2(n.lead.pos.x-d.x,n.lead.pos.z-d.z);n.goal={x:d.x+Math.sin(M)*1.2,z:d.z+Math.cos(M)*1.2,then(){d.wob=1,n.lead.play("sniff",1);let b=n.season>.5;n.snd(b?"icy":"leaf",4),t.sparkle(y(d),10),d.got||(d.got=1,n.after(.5,()=>n.give(b?"crystal":Me(["flower","berry"]),Math.max(1,e.seed[d.k]-1),y(d))))}}}})}),{id:"seed",season(d){v.forEach((M,b)=>{M.got=0,e.seed[M.k]&&(d?(M.w=1,Math.hypot(M.x-n.lead.pos.x,M.z-n.lead.pos.z)<9&&n.after(1.8,()=>n.find("kuurankukka",()=>y(M),1.4))):M.w&&(M.w=0,e.seed[M.k]<5&&n.after(1.3+b*.35,()=>{e.seed[M.k]++,n.store(),u(M),M.pop=0,Math.hypot(M.x-n.lead.pos.x,M.z-n.lead.pos.z)<14&&(n.snd("get",e.seed[M.k]),t.burst(t.T.petal,y(M),16,{c:s[M.k],s:.08,sp:1.8,up:2,g:-2,life:1.2,add:.1}),n.foxes.forEach(T=>T.happy=1.4),e.seed[M.k]>=4&&n.find("jattikukka",()=>y(M),2.4,.8))})))})},update(d){for(let M of v){let b=Math.hypot(M.x-n.lead.pos.x,M.z-n.lead.pos.z);if(M.g.visible=b<45&&!n.room,!M.g.visible)continue;M.pop=Math.min(1,M.pop+d*.9),M.wob=Math.max(0,(M.wob||0)-d);let _=M.pop,T=_<1?Et(0,.55,_)*(1+Math.sin(_*14)*.16*(1-_)):1,S=e.seed[M.k],p=n.U.uTime.value;M.a.scale.set(T,T,T),M.a.rotation.z=Math.sin(p*1.1+M.k)*.02+Math.sin(M.wob*13)*.1*M.wob,M.b.rotation.z=M.a.rotation.z*.5,M.b.rotation.y=Math.sin(p*.3)*.2+n.camYaw,S>0&&n.season>.5&&Math.random()<d*2*S&&t.put({t:t.T.star,p:y(M).add($(et(-.5,.5),et(-.4,.4),et(-.5,.5))),v:$(0,-.15,0),s:et(.05,.1),c:n.C.white,life:1.2,vr:1})}}}};var Dp=n=>{let{F:t,W:e}=n,i=0;return{id:"ambient",update(s){let r=n.lead.pos;if(r.x>100)return;let o=Math.hypot(r.x-Xt.fall.x,r.z-Xt.fall.z),a=n.season<.5;n.near={fall:a?Et(26,5,o):0,sea:a?Et(16,0,Pn(r.x,r.z)):0,water:a?Et(6,0,In(r.x,r.z))*.5:0},a&&o<30&&(i-=s)<0&&(i=.05,t.put({t:t.T.puff,p:$(17+et(-2.6,2.6),fe+.15,-22.1+et(.8)),v:$(et(-.5,.5),et(.4,1.5),et(.3,1.1)),s:et(.2,.4),s2:.8,life:et(.8,1.4),a:.28,add:.3,c:n.C.white}),Math.random()<.2&&e.ripple(17+et(-2.4,2.4),-21.2,.5))}}};var Fp=[hp,vp,up,fp,dp,xp,Ep,Ap,Rp,Cp,Tp,Pp,Ip,Lp,Np,Dp];var cu="fox:2",lu=new URLSearchParams(location.search).has("dev"),Up;try{Up=JSON.parse(localStorage.getItem(cu)),localStorage.removeItem("fox:1")}catch{}var G=window.G_={save:Object.assign({f:{},bag:{},own:{},pl:{},mute:!1,tut:0},Up||{}),A:Ss,U:he,season:0,idle:0,swap:null,goal:null,act:null,timers:[],plays:[],spots:[],taps:[],mods:[],memories:new Map,started:!1,lock:!0,C:{drop:Ct(14677247),white:Ct(16777215)},side:1};G.store=()=>{try{localStorage.setItem(cu,JSON.stringify(G.save))}catch{}};G.reset=()=>{G.store=()=>{};try{localStorage.removeItem(cu)}catch{}location.reload()};var Vr=()=>new Promise(n=>setTimeout(n,0));async function Ny(){var ht;let n=document.getElementById("l"),t=Ld(lu);if(!t){n.innerHTML="<p>T\xE4m\xE4 laite ei valitettavasti jaksa piirt\xE4\xE4 mets\xE4\xE4.</p>";return}t.domElement.id="c",document.body.prepend(t.domElement),await Vr();let e=performance.now(),i=G.marks=[],s=z=>i.push([z,Math.round(performance.now()-e)]),r=Math.min(screen.width,screen.height)<700,o={ring:150,inner:95,grass:r?62e3:8e4,flowers:1300,motes:300},a=G.scene=new Fi,l=G.camera=new En(50,1,.15,240);G.R=t,he.uWaveN.value.set(0,0,0);let c=G.W=kd(a,t,o);s("maa"),await Vr();let f=G.F=Bd(a,c,o);await Vr();let m=G.paavo=new Ur("paavo");await Vr();let h=G.pomppu=new Ur("pomppu");await Vr(),G.lead=m,G.mate=h;let v=G.foxes=[m,h];a.add(m.g,h.g),s("ketut"),G.snd=(z,N)=>Ss.play(z,N);let u=G.ui=tp(G);G.after=(z,N)=>G.timers.push({t:z,f:N}),G.sleep=z=>new Promise(N=>G.after(z,N)),G.emote=(z,N,J=1.8)=>u.emote(z,N,J),G.zzz=(z,N)=>{z.pos.distanceTo(G.lead.pos)<13&&f.put({t:f.T.z,p:z.pos.clone().add($(.1,N,.1)),v:$(.16,.42,0),s:.07,s2:.15,c:Ct(14674431),life:2.3,a:.85,add:.2,wob:.5})},G.free=(z,N,J=.62)=>{for(let X=0;X<3;X++)for(let pt of _s(z,N)){let Mt=z-pt.x,wt=N-pt.z,Dt=Math.hypot(Mt,wt)||.01,Ft=pt.r+J;Dt<Ft&&(z=pt.x+Mt/Dt*Ft,N=pt.z+wt/Dt*Ft)}return[z,N]},G.splash=(z,N,J=1)=>{c.ripple(z,N,J),G.snd("splash"),f.burst(f.T.drop,$(z,fe+.15,N),Math.round(20*J),{c:[14677247,16777215],s:.06,sp:2*J,up:4.2*J,g:-9,life:.9,add:.3}),f.burst(f.T.puff,$(z,fe+.1,N),6,{c:[16777215],s:.28*J,sp:1.6,up:.8,life:.6,add:.2,a:.5})},G.place=(z,N,J,X)=>{z.pos.set(N,Ms(N,J),J),z.vel.set(0,0,0),z.speed=0,X!==void 0&&(z.yaw=z.pyaw=X),z.medium=void 0},G.travel=z=>{G.traveling||(G.traveling=!0,G.lock=!0,G.goal=null,u.iris(()=>{z(),G.goal=G.spot=null,G.swap=null,G.cutCam(),G.lock=!1,G.traveling=!1}))},G.pet=z=>{z.happy=1.6,z.wag=2.2,z.play(Me(["hop","spin","nod"]),.8),f.hearts(z.pos.clone().setY(z.pos.y+1.7),5),G.snd("love",z===m?1:1.25)},G.start=z=>(G.act&&G.stop(),G.act=z,G.goal=G.spot=null,u.mode("busy",!z.quiet),z),G.stop=()=>{var N;let z=G.act;if(z){G.act=null,(N=z.stop)==null||N.call(z),u.mode("busy",!1);for(let J of v)J.set("stand"),J.tumble=0,J.free=!1}},G.startPlay=z=>{!G.act&&!G.lock&&!G.swap&&z.do()},G.nAt=(z,N)=>oi(z,kt(z,N)+.3,N),G.memory=(z,N)=>G.memories.set(z,{id:z,...N}),G.find=(z,N,J=1.2,X=.55)=>G.save.f[z]||!G.memories.has(z)?!1:(G.save.f[z]={},G.store(),G.snd("find"),navigator.vibrate&&navigator.vibrate([25,50,25]),G.after(X,()=>{G.shot={d:G.memories.get(z),p:N,r:J}}),!0);let y=document.createElement("canvas");y.width=y.height=256;let g=y.getContext("2d");function d(){let z=G.shot;G.shot=null;let N=t.domElement,J=N.width,X=N.height,pt=J/2,Mt=X*.5,wt=Math.min(J,X)*.96,Dt=z.p&&z.p();if(Dt){let q=Dt.clone().project(l),Y=l.position.distanceTo(Dt);pt=(q.x*.5+.5)*J,Mt=(.5-q.y*.5)*X,wt=Bt(z.r*2.5/(Y*Math.tan(l.fov*Math.PI/360))*X*.5,X*.12,Math.min(J,X))}pt=Bt(pt,wt/2,J-wt/2),Mt=Bt(Mt,wt/2,X-wt/2);let Ft=null;try{g.drawImage(N,pt-wt/2,Mt-wt/2,wt,wt,0,0,256,256),Ft=y.toDataURL("image/jpeg",.82)}catch{}G.save.f[z.d.id]={i:Ft},G.store(),u.found(z.d,Ft)}let M=()=>m.pos.clone().add(h.pos).multiplyScalar(.5).setY(Math.max(m.pos.y,h.pos.y)+.8);G.both=M;let b={on:!1,t:0},_={r:0,n:1,hold:0};G.setSeason=(z,N,J=.4)=>{let X=he.uWave.value,pt=he.uWaveN.value;pt.x=G.season,pt.y=z,pt.z=1,X.set(N.x,N.y,N.z,J),b.on=!0,b.t=0,b.r0=J,G.season=z,_.r=0,_.hold=.95,G.snd("swap",z),z||G.after(2.2,()=>{G.season<.5&&c.trail.clear()}),G.mods.forEach(Mt=>{var wt;return(wt=Mt.season)==null?void 0:wt.call(Mt,z)})};let T=()=>G.lead.medium===1||G.lock||G.act&&!G.act.swap;G.swapFox=()=>{if(!G.started||G.lock||G.swap||b.on&&b.t<1||G.paused)return;let z=G.lead,N=G.mate;if(u.plays(!1),z.medium===1){z.play("no",.8),G.emote(z,"shore",2.2),G.snd("dull",2),(G.save.wet=(G.save.wet||0)+1)<4&&u.hint("Uidaan ensin rannalle, sitten voi vaihtaa",4200);return}if(G.act){if(!G.act.swap)return;let Dt=1-G.season;G.lead=N,G.mate=z,G.setSeason(Dt,N.pos.clone().setY(N.pos.y+.5)),G.act.swap(Dt),G.drawSwap(),N.wag=1.6;return}G.swap=N,G.goal=null,G.spot=null,u.swap.classList.remove("call"),N.set("stand"),z.set("stand"),G.snd("hop");let J=N.pos.clone(),X=Math.sin(G.camYaw),pt=Math.cos(G.camYaw),Mt=li(z.pos.x,z.pos.z),wt=G.free(z.pos.x+X*1.25,z.pos.z+pt*1.25);Mt!=null&&Mt.keep&&(wt=Mt.keep(wt[0],wt[1],.6)),N.play("hop",.66),N.act.h=1.15,N.hopA=J,N.hopB=$(wt[0],0,wt[1]),N.hopT=0,G.idle=0};function S(z){let N=G.swap;if(!N)return;N.hopT=Math.min(1,N.hopT+z/.62);let J=N.hopT,X=N.hopA,pt=N.hopB;if(N.pos.x=xt(X.x,pt.x,J),N.pos.z=xt(X.z,pt.z,J),N.pos.y=xt(X.y,Ms(pt.x,pt.z),J),N.vel.set((pt.x-X.x)*.8,0,(pt.z-X.z)*.8),N.yaw=Re(N.yaw,Math.atan2(pt.x-X.x,pt.z-X.z),9,z),J>=1){let Mt=G.lead;G.lead=N,G.mate=Mt,G.swap=null,N.vel.set(0,0,0);let wt=N===h?1:0,Dt=N.pos.clone();Dt.y+=.5,G.setSeason(wt,Dt,Math.max(.4,_.r)),f.burst(wt?f.T.star:f.T.petal,Dt,30,{c:wt?[10470655,15266559,16777215]:[16765040,16751296,16773296,10477658],s:wt?.16:.09,sp:4.2,up:3.4,life:1.3,add:wt?1:.2,g:wt?0:-1.5}),navigator.vibrate&&navigator.vibrate(22),N.wag=1.6,N.happy=.9,G.drawSwap(),G.idle=0,G.store(),G.tutor("swap"),G.find(wt?"talvi":"kesa",M,2.2,1.7)}}G.memory("talvi",{t:"Pomppu toi talven",icon:"snow"}),G.memory("kesa",{t:"Paavo-Poju toi kes\xE4n",icon:"sun"});{let N=new xn(320,320,{samples:4}),J=new Fi,X=new En(20,1,.1,30),pt=new Uint8Array(25600*16),Mt=document.createElement("canvas"),wt=document.createElement("canvas"),Dt=wt.getContext("2d"),Ft=Mt.getContext("2d",{willReadFrequently:!0});Mt.width=Mt.height=320;let q=(Y,I)=>{let rt=t.getClearColor(Ct(0)).clone(),ct=t.getClearAlpha();t.setRenderTarget(N),t.setClearColor(Y,I),t.clear(),t.render(J,X),t.readRenderTargetPixels(N,0,0,320,320,pt),t.setRenderTarget(null),t.setClearColor(rt,ct);let nt=Ft.createImageData(320,320),H=1280;for(let ft=0;ft<320;ft++)nt.data.set(pt.subarray((319-ft)*H,(320-ft)*H),ft*H);return nt};G.portraitOf=(Y,I)=>{Y.uN.value=I;let rt=Y.g.parent,ct=[Y.pos.clone(),Y.yaw,Y.pose];Y.pos.set(0,60,0),Y.yaw=Y.pyaw=I?-.28:.28,Y.set("stand"),Y.blink=2;for(let ft=0;ft<40;ft++)Y.update(1/60);Y.eyes.forEach(ft=>{ft.material.uniforms.uLid.value=0,ft.material.uniforms.uLook.value.set(0,0)}),J.add(Y.g),X.fov=19.5,X.updateProjectionMatrix(),X.position.set(0,61.15,5),X.lookAt(0,61.14,0);let nt=q(I?2375807:16764782,1);J.remove(Y.g),rt&&rt.add(Y.g),Y.pos.copy(ct[0]),Y.yaw=Y.pyaw=ct[1],Y.set(ct[2]);for(let ft=3;ft<nt.data.length;ft+=4)nt.data[ft]=255;let H=document.createElement("canvas");return H.width=H.height=320,H.getContext("2d").putImageData(nt,0,0),H},G.pictureOf=(Y,I=.5,rt=112,ct=.32)=>{let nt=Y.parent,H=[Y.position.clone(),Y.quaternion.clone(),Y.visible,he.uRoom.value,he.uFire.value.clone(),he.uBub.value.w,he.uWaveN.value.clone()];Y.position.set(0,0,0),Y.visible=!0,he.uRoom.value=1,he.uFire.value.set(3,5,6,.8),he.uBub.value.w=0,he.uWaveN.value.set(0,0,0),J.add(Y),Y.updateMatrixWorld(!0);let ft=new Fn().setFromObject(Y),gt=ft.getCenter($()),At=ft.getSize($()).length()/2||.5,D=At/Math.sin(.17)*.92;X.fov=20,X.updateProjectionMatrix(),X.position.set(gt.x+Math.sin(I)*Math.cos(ct)*D,gt.y+Math.sin(ct)*D,gt.z+Math.cos(I)*Math.cos(ct)*D),X.near=.05,X.far=D*3,X.updateProjectionMatrix(),X.lookAt(gt);let C=q(0,0);return J.remove(Y),nt&&nt.add(Y),Y.position.copy(H[0]),Y.quaternion.copy(H[1]),Y.visible=H[2],he.uRoom.value=H[3],he.uFire.value.copy(H[4]),he.uBub.value.w=H[5],he.uWaveN.value.copy(H[6]),Y.updateMatrixWorld(!0),Ft.putImageData(C,0,0),wt.width=wt.height=rt,Dt.imageSmoothingQuality="high",Dt.drawImage(Mt,0,0,rt,rt),X.near=.1,X.far=30,wt.toDataURL("image/png")}}let p={paavo:G.portraitOf(m,0),pomppu:G.portraitOf(h,1)};G.drawSwap=()=>{let z=u.swapC.getContext("2d"),N=G.mate.kind;z.clearRect(0,0,168,168),z.save(),z.beginPath(),z.arc(84,84,76,0,qt),z.clip(),z.drawImage(p[N],0,0,168,168),z.restore(),z.lineWidth=9,z.strokeStyle=N==="pomppu"?"#a9cbff":"#ffe2a0",z.beginPath(),z.arc(84,84,78,0,qt),z.stroke()},G.drawSwap(),s("kuvat"),G.tutor=z=>{let N=G.save;z==="start"&&N.tut===0&&u.hint("Ved\xE4 sormella, niin ketut juoksevat",0),z==="walk"&&N.tut===0&&(N.tut=1,u.hint(null),G.after(5,()=>{N.tut===1&&G.season<.5&&(u.hint("Napauta Pomppua, niin tulee talvi",0),u.swap.classList.add("call"))})),z==="swap"&&(u.hint(null),N.tut<2?(N.tut=2,G.after(7,()=>{N.tut===2&&G.season>.5&&!G.act&&u.hint("Paavo-Poju tuo kes\xE4n takaisin",7e3)})):N.tut===2&&(N.tut=3,G.after(4,()=>{G.act||(u.hint("Tassunapista l\xF6ytyy leikkej\xE4",7e3),u.paw.classList.add("call"),G.after(8,()=>u.paw.classList.remove("call")))}))),G.store()};let x=jd(G,t.domElement,l),E=Kd(G,l);G.footY=Ms,G.push=Ys,G.settle=cc;for(let z of Fp){let N=await z(G);N&&G.mods.push(N),await Vr()}s("puuhat");let w=3;G.dpr=1;let R=Math.min(devicePixelRatio||1,2);function P(){let z=innerWidth,N=innerHeight;t.setPixelRatio(G.dpr),t.setSize(z,N,!1),G.setAspect(z/N)}addEventListener("resize",P);{G.titleYaw=-.5;let z=Math.sin(G.titleYaw),N=Math.cos(G.titleYaw),J=Ms(Xt.sit.x,Xt.sit.z);v.forEach((X,pt)=>{let Mt=pt?.64:-.64;X.pos.set(Xt.sit.x+N*Mt,J,Xt.sit.z-z*Mt),X.yaw=X.pyaw=G.titleYaw+(pt?-.16:.16),X.set("sit")}),he.uWave.value.set(Xt.sit.x+N*400,0,Xt.sit.z-z*400,400),he.uWaveN.value.set(0,1,.55),G.camYaw=G.titleYaw}function L(z){let N=G.lead,J=G.mate;w-=z;for(let X of v){let pt=X===G.swap||X.free||G.act&&!G.act.quiet,Mt=X.speed>.35,wt=X.medium===1;if(Mt&&(X.faceTo=void 0),!Mt&&!pt&&!wt){let I;G.started?X.faceTo!==void 0?I=X.faceTo:G.idle>.8&&(I=G.camYaw+(X===N?-.22:.22)*(G.side||1)*-1):I=G.titleYaw+(X===m?.16:-.16),I!==void 0&&(X.yaw=Re(X.yaw,I,5,z)),G.started&&G.idle>4&&!G.lock&&X.medium!==2&&X.set("sit")}if(X.lookAt)X.look.copy(X.lookAt),X.lookW=ne(X.lookW,1,6,z);else{let I=X===N?J:N,rt=0;!Mt&&Math.sin(he.uTime.value*.45+(X===N?0:2))>.55&&(!G.started||G.idle>1.5)?(X.look.set(I.pos.x,I.pos.y+1.1,I.pos.z),rt=.75):X===J&&Mt&&(X.look.set(N.pos.x,N.pos.y+1,N.pos.z),rt=.35),X.lookW=ne(X.lookW,rt,4,z)}let Dt=G.started?X===J&&_.r>.6?_.n:X===N&&!b.on?G.season:oi(X.pos.x,X.pos.y+.5,X.pos.z):X===h?1:0;X.uN.value=ne(X.uN.value,X===m?Dt*.55:Dt,12,z),X.update(z);let Ft=Math.floor(X.phase/Math.PI),q=oi(X.pos.x,X.pos.y+.2,X.pos.z)>.5,Y=X.pos.x<100;if(Mt&&!wt&&X.medium!==2&&Ft!==X.ph&&!X.tumble){if(X.ph=Ft,X===N&&G.snd(Y&&q?"crunch":"step",X===m?.8:1.1),q&&Y){let I=(Ft&1?1:-1)*.15,rt=Math.cos(X.yaw),ct=Math.sin(X.yaw);for(let nt of[.22,-.36])c.trail.stamp(X.pos.x+rt*I+ct*nt,X.pos.z-ct*I+rt*nt,.2,.95,1,X.yaw)}Y&&Math.random()<.6&&f.put({t:q?f.T.puff:f.T.petal,p:X.pos.clone().add($(et(-.2,.2),.08,et(-.2,.2))),v:$(et(-.4,.4),et(.4,1),et(-.4,.4)),g:q?-1.2:-1.6,s:q?.1:.04,c:Ct(q?15134975:Me([16774080,12904554,16762846])),life:q?.6:1,a:q?.7:1,add:q?.2:0,rot:et(3),vr:2})}if(X.medium===2&&X.ice)for(let I of[.13,-.13]){let rt=Math.cos(X.yaw);c.trail.line(X.ice.x+rt*I,X.ice.z-Math.sin(X.yaw)*I,X.pos.x+rt*I,X.pos.z-Math.sin(X.yaw)*I,.045,.8)}X.ice=X.medium===2&&X.speed>.6?{x:X.pos.x,z:X.pos.z}:null,X.ice&&X===N&&X.speed>1.5&&Ss.loop("skate",Et(1.5,6,X.speed))}if(w<0&&G.started&&(w=et(3.5,8),G.idle>1&&!G.act&&!G.lock)){let X=Me(v);!X.act&&X.medium!==1&&X.play(Me(X===m?["sniff","shake","yawn","nod"]:["listen","nod","yawn","listen"]),1.4)}}let U=[["jarvi","J\xE4rvi",(z,N)=>Wi(z,N)<1.2],["putous","Vesiputous",(z,N)=>Math.hypot(z-17,N+20)<5.5],["maki","Pulkkam\xE4ki",(z,N)=>Math.hypot(z+38,N-3)<8],["vuori","Vuoren huippu",(z,N)=>Math.hypot(z-Xt.peak.x,N-Xt.peak.z)<5],["ranta","Ranta",(z,N)=>Pn(z,N)<6&&N>2],["tammi","Iso tammi",(z,N)=>Math.hypot(z-Xt.oak.x,N-Xt.oak.z)<6],["lehto","Salainen lehto",(z,N)=>Math.hypot(z-Xt.grove.x,N-Xt.grove.z)<6.5]],k=0,V=z=>{if((k-=z)>0||G.act||he.uRoom.value>.5||G.save.tut<2)return;k=.5;let N=G.lead.pos;for(let[J,X,pt]of U)if(!G.save.pl[J]&&pt(N.x,N.z)){G.save.pl[J]=1,G.store(),u.banner(X),G.snd("place");break}},A=z=>z.at?$(z.pos.x,z.g.position.y+(z.swimW>.5?1.45:1.9),z.pos.z):$(z.pos.x,z.pos.y+(z.tall||1.1),z.pos.z),F=z=>{let N=G.toScreen(z.isVector3?z:A(z));return N.z<1&&N.x>-40&&N.x<innerWidth+40?N:null},B=0;function j(z){var Mt;he.uTime.value+=z,x();for(let wt=G.timers.length-1;wt>=0;wt--){let Dt=G.timers[wt];(Dt.t-=z)<=0&&(G.timers.splice(wt,1),Dt.f())}G.started&&(G.act&&G.act.update(z),(!G.act||G.act.quiet)&&($d(G,z),S(z)));for(let wt of G.mods)(Mt=wt.update)==null||Mt.call(wt,z);L(z),V(z);let N=li(G.lead.pos.x,G.lead.pos.z);if(G.room=N,he.uRoom.value=N?N.light||1:0,N&&(c.roomCol=N.col),u.mode("room",(N==null?void 0:N.id)==="den"),b.on){b.t+=z;let wt=b.t,Dt=Math.max(0,wt-.85);he.uWave.value.w=b.r0+2.4*wt+11*wt*wt+40*Dt*Dt,he.uWaveN.value.z=Et(2.6,1.3,wt),G.waving=!0,wt>2.7&&(b.on=G.waving=!1,he.uWaveN.value.set(G.season,G.season,0),he.uWave.value.w=999)}let J=G.swap||G.mate;_.hold-=z,_.hold<0&&(_.n=1-G.season);let X=_.hold<0&&G.started&&!N&&!(G.act&&!G.act.bubble&&!G.act.quiet)&&!(G.season>.5&&nn(J.pos.x,J.pos.z)>0)&&!G.noBubble?1.85:0;if(_.r=ne(_.r,X,X?3:7,z),he.uBub.value.set(J.pos.x,J.pos.y+.55,J.pos.z,_.r<.02?0:_.r),he.uBubN.value.set(_.n,Et(.1,1,_.r)),f.dome.visible=_.r>.05,G.bub=_,Math.random()<z*8&&_.r>1.2){let wt=et(qt),Dt=et(.3,1.5),Ft=_.n>.5;f.put({t:Ft?f.T.star:f.T.petal,p:$(J.pos.x+Math.cos(wt)*Dt,J.pos.y+et(.4,1.9),J.pos.z+Math.sin(wt)*Dt),v:$(0,Ft?-.35:.15,0),s:Ft?et(.03,.08):et(.03,.06),c:Ct(Ft?Me([15003391,16777215,13623551]):Me([16768400,16752836])),life:1.6,a:.9,add:Ft?.6:0,wob:.5,vr:1.5})}if(v.forEach((wt,Dt)=>{let Ft=wt.g.position.y-wt.pos.y,q=wt.medium===1;he.uBlob.value[Dt].set(wt.pos.x,wt.pos.z,.62*(1+Ft*.4),q?0:.66/(1+Ft*1.6)),he.uFoot.value[Dt].set(wt.pos.x,wt.pos.z,.7,0)}),f.center.value.set(G.lead.pos.x-Math.sin(G.camYaw)*3,G.lead.pos.y,G.lead.pos.z-Math.cos(G.camYaw)*3),c.update(z),f.update(z),E(z),l.updateMatrixWorld(),c.cull(l),u.swap.classList.toggle("dim",T()),(B-=z)<0){B=0;let wt=[];if(G.started&&!G.act&&!G.lock&&!G.swap)for(let Dt of G.spots){if(Dt.when&&!Dt.when())continue;let Ft=Dt.p(),q=Math.hypot(Ft.x-G.lead.pos.x,Ft.z-G.lead.pos.z);if(q>Dt.r)continue;let Y=G.toScreen(Ft);if(Y.z<1){for(let I of v){let rt=G.toScreen(A(I));Math.abs(Y.x-rt.x)<74&&Y.y>rt.y-20&&Y.y<rt.y+150&&(Y.y=rt.y-46)}wt.push({...Dt,x:Y.x,y:Y.y,d:q})}}wt.sort((Dt,Ft)=>Dt.d-Ft.d),u.spots(wt.slice(0,2))}u.tick(z,F),Ss.tick(z,G)}let st=[2,1.7,1.45,1.2,1],ot=[15,13,11,9,8],Pt=-1,tt=0,St=0,zt=0;G.level=z=>{Pt=Bt(z,0,4),G.dpr=Math.min(R,st[Pt]),qd(ot[Pt]),c.grass.forEach(N=>N.geometry.instanceCount=Math.round(N.geometry.userData.full*[1,.85,.7,.55,.4][Pt])),P()},G.level(r?1:0);function Nt(z){if(tt+=z,++St<45)return;let N=tt/St;tt=St=0,N>20.5&&Pt<4?(G.level(Pt+(N>34?2:1)),zt=0):N<13&&Pt>0&&++zt>10&&(G.level(Pt-1),zt=0)}let mt=0,W=()=>{t.render(a,l),G.shot&&d()};function ut(z){if(requestAnimationFrame(ut),document.hidden){mt=0;return}let N=mt?z-mt:16;mt=z,!G.paused&&(N<200&&Nt(N),j(Math.min(.05,N/1e3)),W())}G.info=()=>[t.info.render.triangles,t.info.render.calls],G.debug={step:j,draw:W,frames(z,N=1/30){for(let J=0;J<z;J++)j(N);W()},cam:l,scene:a,R:t,wave:b,bub:_},G.begin=()=>{G.started||(Ss.start(),G.started=!0,u.title.classList.remove("on"),v.forEach(z=>{z.play("hop",.5),z.wag=2,z.set("stand")}),G.idle=0,G.season=1,G.setSeason(0,m.pos.clone().setY(m.pos.y+.5),.8),G.snd("hop"),G.after(.6,()=>{let z=Math.sin(G.titleYaw),N=Math.cos(G.titleYaw);G.goal={x:Xt.sit.x+z*3.2-N*1.2,z:Xt.sit.z+N*3.2+z*1.2}}),G.after(2.3,()=>{G.lock=!1,u.play(!0),G.tutor("start")}),K())};let K=()=>{var z;try{(z=navigator.wakeLock)==null||z.request("screen").catch(()=>{})}catch{}};t.domElement.addEventListener("pointerup",()=>{!G.started&&G.ready&&G.begin()}),history.pushState(1,""),addEventListener("popstate",()=>{let z=document.querySelector(".book.on .x");if(z)z.click();else if(G.act)G.stop();else if(G.room)G.room.leave();else if(G.leaving){history.back();return}else G.leaving=1,setTimeout(()=>G.leaving=0,2500),u.hint("Paina uudelleen, jos haluat lopettaa",2400);history.pushState(1,"")}),document.addEventListener("visibilitychange",()=>{Ss.hold(document.hidden),document.hidden?G.store():G.started&&K()}),Ss.mute(G.save.mute),(ht=G.cutCam)==null||ht.call(G);for(let z=0;z<24;z++)j(1/30);G.cutCam(),j(1/60),t.compile(a,l),W(),s("valmis"),G.ready=!0,n.classList.add("off"),u.title.classList.add("on"),setTimeout(()=>n.remove(),1300),lu||requestAnimationFrame(ut)}Ny();"serviceWorker"in navigator&&!lu&&addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
