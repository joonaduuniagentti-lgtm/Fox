/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var xu=0,_c=1,vu=2;var Wr=1,_u=2,$s=3,hi=0,$e=1,He=2,ps=0,ui=1,ms=2,yc=3,Mc=4,Ro=5;var Ci=100,yu=101,Mu=102,Su=103,bu=104,wu=200,Co=201,Tu=202,Eu=203,Sc=204,Xr=205,Au=206,Ru=207,Cu=208,Pu=209,Iu=210,Lu=211,Nu=212,Du=213,Uu=214,Xa=0,qa=1,Ya=2,zs=3,Ja=4,Za=5,Ka=6,$a=7,bc=0,Fu=1,Ou=2,Ln=0,wc=1,Tc=2,Ec=3,Ac=4,Rc=5,Cc=6,Pc=7,lc="attached",ku="detached",Ic=300,Pi=301,Yi=302,qr=303,Yr=304,Gn=1e3,ei=1001,ja=1002,ze=1003,Po=1004;var Lc=1005;var Ge=1006,Bu=1007;var vn=1008;var pn=1009,Nc=1010,Dc=1011,js=1012,Io=1013,Zn=1014,En=1015,Kn=1016,Lo=1017,No=1018,gs=1020,Uc=35902,Fc=35899,Oc=1021,kc=1022,Nn=1023,si=1026,di=1027,Bc=1028,Do=1029,fi=1030,Uo=1031;var Fo=1033,Jr=33776,Zr=33777,Kr=33778,$r=33779,Oo=35840,ko=35841,Bo=35842,zo=35843,Ho=36196,Vo=37492,Go=37496,Wo=37488,Xo=37489,jr=37490,qo=37491,Yo=37808,Jo=37809,Zo=37810,Ko=37811,$o=37812,jo=37813,Qo=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,al=37821,ol=36492,ll=36494,cl=36495,hl=36283,ul=36284,Qr=36285,dl=36286;var vr=2300,Qa=2301,Ga=2302,cc=2303,hc=2400,uc=2401,dc=2402;var zu=3200;var zc=0,Hu=1,Ii="",un="srgb",wi="srgb-linear",_r="linear",Re="srgb";var Wa=7680;var Vu=519,Gu=512,Wu=513,Xu=514,Hc=515,qu=516,Yu=517,Vc=518,Gc=519,Ju=35044,fl=35048;var Wc="300 es",Pn=2e3,yr=2001;function Rf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Cf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cf.Float16Array=Float16Array);function Pf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zu(){let i=Mr("canvas");return i.style.display="block",i}var Dh={},Hs=null;function Xc(...i){let t="THREE."+i.shift();Hs?Hs("log",t,...i):console.log(t,...i)}function Ku(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ie(...i){i=Ku(i);let t="THREE."+i.shift();if(Hs)Hs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function se(...i){i=Ku(i);let t="THREE."+i.shift();if(Hs)Hs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ni(...i){let t=i.join(" ");t in Dh||(Dh[t]=!0,ie(...i))}function $u(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ju={[Xa]:Xa,[Ya]:Ka,[Ja]:Ja,[zs]:Za,[qa]:qa,[Ka]:Ya,[$a]:$a,[Za]:zs},ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dl=Math.PI/180,to=180/Math.PI;function xs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function If(i,t){return(i%t+t)%t}function Ul(i,t,e){return(1-e)*i+e*t}function pl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function qc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Nf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var jc=class jc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};jc.prototype.isVector2=!0;var Dt=jc,ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],h=n[s+3],u=r[a+0],p=r[a+1],m=r[a+2],v=r[a+3];if(h!==v||l!==u||c!==p||d!==m){let g=l*u+c*p+d*m+h*v;g<0&&(u=-u,p=-p,m=-m,v=-v,g=-g);let x=1-o;if(g<.9995){let _=Math.acos(g),y=Math.sin(_);x=Math.sin(x*_)/y,o=Math.sin(o*_)/y,l=l*x+u*o,c=c*x+p*o,d=d*x+m*o,h=h*x+v*o}else{l=l*x+u*o,c=c*x+p*o,d=d*x+m*o,h=h*x+v*o;let _=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=_,c*=_,d*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],h=r[a],u=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+d*h+l*p-c*u,t[e+1]=l*m+d*u+c*h-o*p,t[e+2]=c*m+d*p+o*u-l*h,t[e+3]=d*m-o*h-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),h=o(r/2),u=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*d*h+c*p*m,this._y=c*p*h-u*d*m,this._z=c*d*m+u*p*h,this._w=c*d*h-u*p*m;break;case"YXZ":this._x=u*d*h+c*p*m,this._y=c*p*h-u*d*m,this._z=c*d*m-u*p*h,this._w=c*d*h+u*p*m;break;case"ZXY":this._x=u*d*h-c*p*m,this._y=c*p*h+u*d*m,this._z=c*d*m+u*p*h,this._w=c*d*h-u*p*m;break;case"ZYX":this._x=u*d*h-c*p*m,this._y=c*p*h+u*d*m,this._z=c*d*m-u*p*h,this._w=c*d*h+u*p*m;break;case"YZX":this._x=u*d*h+c*p*m,this._y=c*p*h+u*d*m,this._z=c*d*m-u*p*h,this._w=c*d*h-u*p*m;break;case"XZY":this._x=u*d*h-c*p*m,this._y=c*p*h-u*d*m,this._z=c*d*m+u*p*h,this._w=c*d*h+u*p*m;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=n+o+h;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(d-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+d)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Qc=class Qc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),d=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*d,this.y=n+l*d+o*c-r*h,this.z=s+l*h+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fl.copy(this).projectOnVector(t),this.sub(Fl)}reflect(t){return this.sub(Fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Qc.prototype.isVector3=!0;var J=Qc,Fl=new J,Uh=new ln,th=class th{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],p=n[5],m=n[8],v=s[0],g=s[3],x=s[6],_=s[1],y=s[4],w=s[7],T=s[2],S=s[5],f=s[8];return r[0]=a*v+o*_+l*T,r[3]=a*g+o*y+l*S,r[6]=a*x+o*w+l*f,r[1]=c*v+d*_+h*T,r[4]=c*g+d*y+h*S,r[7]=c*x+d*w+h*f,r[2]=u*v+p*_+m*T,r[5]=u*g+p*y+m*S,r[8]=u*x+p*w+m*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=d*a-o*c,u=o*l-d*r,p=c*r-a*l,m=e*h+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=h*v,t[1]=(s*c-d*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(d*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ol.makeScale(t,e)),this}rotate(t){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ol.makeRotation(-t)),this}translate(t,e){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ol.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};th.prototype.isMatrix3=!0;var le=th,Ol=new le,Fh=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oh=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Df(){let i={enabled:!0,workingColorSpace:wi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Re&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Re&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?_r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wi]:{primaries:t,whitePoint:n,transfer:_r,toXYZ:Fh,fromXYZ:Oh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:Fh,fromXYZ:Oh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}var be=Df();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Es,eo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Es===void 0&&(Es=Mr("canvas")),Es.width=t.width,Es.height=t.height;let s=Es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Uf=0,Vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(kl(s[a].image)):r.push(kl(s[a]))}else r=kl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var Ff=0,Bl=new J,dn=class i extends ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ei,s=ei,r=Ge,a=vn,o=Nn,l=pn,c=i.DEFAULT_ANISOTROPY,d=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=xs(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bl).x}get height(){return this.source.getSize(Bl).y}get depth(){return this.source.getSize(Bl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ic)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gn:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gn:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Ic;dn.DEFAULT_ANISOTROPY=1;var eh=class eh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=_e(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],p=l[5],m=l[9],v=l[2],g=l[6],x=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,w=(p+1)/2,T=(x+1)/2,S=(d+u)/4,f=(h+v)/4,M=(m+g)/4;return y>w&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=f/n):w>T?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=S/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=f/r,s=M/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(h-v)/_,this.z=(u-d)/_,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};eh.prototype.isVector4=!0;var he=eh,no=class extends ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends no{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Sr=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gs=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ao=class Ao{constructor(t,e,n,s,r,a,o,l,c,d,h,u,p,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,d,h,u,p,m,v,g)}set(t,e,n,s,r,a,o,l,c,d,h,u,p,m,v,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=d,x[10]=h,x[14]=u,x[3]=p,x[7]=m,x[11]=v,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ao().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),a=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*d,p=a*h,m=o*d,v=o*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=p+m*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*d,p=l*h,m=c*d,v=c*h;e[0]=u+v*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*h,e[5]=a*d,e[9]=-o,e[2]=p*o-m,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*d,p=l*h,m=c*d,v=c*h;e[0]=u-v*o,e[4]=-a*h,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*d,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*d,p=a*h,m=o*d,v=o*h;e[0]=l*d,e[4]=m*c-p,e[8]=u*c+v,e[1]=l*h,e[5]=v*c+u,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,m=o*l,v=o*c;e[0]=l*d,e[4]=v-u*h,e[8]=m*h+p,e[1]=h,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=p*h+m,e[10]=u-v*h}else if(t.order==="XZY"){let u=a*l,p=a*c,m=o*l,v=o*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+v,e[5]=a*d,e[9]=p*h-m,e[2]=m*h-p,e[6]=o*d,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Of,t,kf)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Oi.crossVectors(n,Sn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Oi.crossVectors(n,Sn)),Oi.normalize(),ma.crossVectors(Sn,Oi),s[0]=Oi.x,s[4]=ma.x,s[8]=Sn.x,s[1]=Oi.y,s[5]=ma.y,s[9]=Sn.y,s[2]=Oi.z,s[6]=ma.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],p=n[13],m=n[2],v=n[6],g=n[10],x=n[14],_=n[3],y=n[7],w=n[11],T=n[15],S=s[0],f=s[4],M=s[8],C=s[12],P=s[1],N=s[5],F=s[9],I=s[13],O=s[2],q=s[6],nt=s[10],tt=s[14],et=s[3],it=s[7],pt=s[11],Pt=s[15];return r[0]=a*S+o*P+l*O+c*et,r[4]=a*f+o*N+l*q+c*it,r[8]=a*M+o*F+l*nt+c*pt,r[12]=a*C+o*I+l*tt+c*Pt,r[1]=d*S+h*P+u*O+p*et,r[5]=d*f+h*N+u*q+p*it,r[9]=d*M+h*F+u*nt+p*pt,r[13]=d*C+h*I+u*tt+p*Pt,r[2]=m*S+v*P+g*O+x*et,r[6]=m*f+v*N+g*q+x*it,r[10]=m*M+v*F+g*nt+x*pt,r[14]=m*C+v*I+g*tt+x*Pt,r[3]=_*S+y*P+w*O+T*et,r[7]=_*f+y*N+w*q+T*it,r[11]=_*M+y*F+w*nt+T*pt,r[15]=_*C+y*I+w*tt+T*Pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],p=t[14],m=t[3],v=t[7],g=t[11],x=t[15],_=l*p-c*u,y=o*p-c*h,w=o*u-l*h,T=a*p-c*d,S=a*u-l*d,f=a*h-o*d;return e*(v*_-g*y+x*w)-n*(m*_-g*T+x*S)+s*(m*y-v*T+x*f)-r*(m*w-v*S+g*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],p=t[11],m=t[12],v=t[13],g=t[14],x=t[15],_=e*o-n*a,y=e*l-s*a,w=e*c-r*a,T=n*l-s*o,S=n*c-r*o,f=s*c-r*l,M=d*v-h*m,C=d*g-u*m,P=d*x-p*m,N=h*g-u*v,F=h*x-p*v,I=u*x-p*g,O=_*I-y*F+w*N+T*P-S*C+f*M;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/O;return t[0]=(o*I-l*F+c*N)*q,t[1]=(s*F-n*I-r*N)*q,t[2]=(v*f-g*S+x*T)*q,t[3]=(u*S-h*f-p*T)*q,t[4]=(l*P-a*I-c*C)*q,t[5]=(e*I-s*P+r*C)*q,t[6]=(g*w-m*f-x*y)*q,t[7]=(d*f-u*w+p*y)*q,t[8]=(a*F-o*P+c*M)*q,t[9]=(n*P-e*F-r*M)*q,t[10]=(m*S-v*w+x*_)*q,t[11]=(h*w-d*S-p*_)*q,t[12]=(o*C-a*N-l*M)*q,t[13]=(e*N-n*C+s*M)*q,t[14]=(v*y-m*T-g*_)*q,t[15]=(d*T-h*y+u*_)*q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,h=o+o,u=r*c,p=r*d,m=r*h,v=a*d,g=a*h,x=o*h,_=l*c,y=l*d,w=l*h,T=n.x,S=n.y,f=n.z;return s[0]=(1-(v+x))*T,s[1]=(p+w)*T,s[2]=(m-y)*T,s[3]=0,s[4]=(p-w)*S,s[5]=(1-(u+x))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(m+y)*f,s[9]=(g-_)*f,s[10]=(1-(u+v))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=As.set(s[0],s[1],s[2]).length(),o=As.set(s[4],s[5],s[6]).length(),l=As.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);let c=1/a,d=1/o,h=1/l;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=d,kn.elements[5]*=d,kn.elements[6]*=d,kn.elements[8]*=h,kn.elements[9]*=h,kn.elements[10]*=h,e.setFromRotationMatrix(kn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Pn,l=!1){let c=this.elements,d=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===Pn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===yr)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Pn,l=!1){let c=this.elements,d=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===Pn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===yr)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ao.prototype.isMatrix4=!0;var ge=Ao,As=new J,kn=new ge,Of=new J(0,0,0),kf=new J(1,1,1),Oi=new J,ma=new J,Sn=new J,kh=new ge,Bh=new ln,xn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bh.setFromEuler(this),this.setFromQuaternion(Bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var Ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bf=0,zh=new J,Rs=new ln,vi=new ge,ga=new J,cr=new J,zf=new J,Hf=new ln,Hh=new J(1,0,0),Vh=new J(0,1,0),Gh=new J(0,0,1),Wh={type:"added"},Vf={type:"removed"},Cs={type:"childadded",child:null},zl={type:"childremoved",child:null},Hl=!0,Vl=!0,Wn=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new J,e=new xn,n=new ln,s=new J(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new le}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Hl,this.matrixWorldAutoUpdate=Vl,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(Hh,t)}rotateY(t){return this.rotateOnAxis(Vh,t)}rotateZ(t){return this.rotateOnAxis(Gh,t)}translateOnAxis(t,e){return zh.copy(t).applyQuaternion(this.quaternion),this.position.add(zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hh,t)}translateY(t){return this.translateOnAxis(Vh,t)}translateZ(t){return this.translateOnAxis(Gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ga.copy(t):ga.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(cr,ga,this.up):vi.lookAt(ga,cr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(vi),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wh),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vf),zl.child=t,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wh),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,zf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Hf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),h=a(t.shapes),u=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vl=t}};Wn.DEFAULT_UP=new J(0,1,0);var Qe=class extends Wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gf={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),x=this._getHandJoint(c,v);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},is={h:0,s:0,l:0};function Gl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Me=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=If(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Gl(a,r,t+1/3),this.g=Gl(a,r,t),this.b=Gl(a,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=un){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){let n=Qu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return be.workingToColorSpace(an.copy(this),t),Math.round(_e(an.r*255,0,255))*65536+Math.round(_e(an.g*255,0,255))*256+Math.round(_e(an.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(an.copy(this),e);let n=an.r,s=an.g,r=an.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=d<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=un){be.workingToColorSpace(an.copy(this),t);let e=an.r,n=an.g,s=an.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bn),this.setHSL(Bn.h+t,Bn.s+e,Bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bn),t.getHSL(is),Bn.s===0&&(Bn.h=is.h),is.s===0&&(is.h=Bn.h);let n=Ul(Bn.h,is.h,e),s=Ul(Bn.s,is.s,e),r=Ul(Bn.l,is.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Me;Me.NAMES=Qu;var Hi=class extends Wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zn=new J,_i=new J,Wl=new J,yi=new J,Ps=new J,Is=new J,Xh=new J,Xl=new J,ql=new J,Yl=new J,Jl=new he,Zl=new he,Kl=new he,br=class i{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),_i.subVectors(n,e),Wl.subVectors(t,e);let a=zn.dot(zn),o=zn.dot(_i),l=zn.dot(Wl),c=_i.dot(_i),d=_i.dot(Wl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,p=(c*l-o*d)*u,m=(a*d-o*l)*u;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(a,yi.y),l.addScaledVector(o,yi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Jl.setScalar(0),Zl.setScalar(0),Kl.setScalar(0),Jl.fromBufferAttribute(t,e),Zl.fromBufferAttribute(t,n),Kl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Jl,r.x),a.addScaledVector(Zl,r.y),a.addScaledVector(Kl,r.z),a}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),_i.subVectors(t,e),zn.cross(_i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),zn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ps.subVectors(s,n),Is.subVectors(r,n),Xl.subVectors(t,n);let l=Ps.dot(Xl),c=Is.dot(Xl);if(l<=0&&c<=0)return e.copy(n);ql.subVectors(t,s);let d=Ps.dot(ql),h=Is.dot(ql);if(d>=0&&h<=d)return e.copy(s);let u=l*h-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(n).addScaledVector(Ps,a);Yl.subVectors(t,r);let p=Ps.dot(Yl),m=Is.dot(Yl);if(m>=0&&p<=m)return e.copy(r);let v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Is,o);let g=d*m-p*h;if(g<=0&&h-d>=0&&p-m>=0)return Xh.subVectors(r,s),o=(h-d)/(h-d+(p-m)),e.copy(s).addScaledVector(Xh,o);let x=1/(g+v+u);return a=v*x,o=u*x,e.copy(n).addScaledVector(Ps,a).addScaledVector(Is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(t.matrixWorld),this.union(xa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(hr),va.subVectors(this.max,hr),Ls.subVectors(t.a,hr),Ns.subVectors(t.b,hr),Ds.subVectors(t.c,hr),!$l(Wf,Ls,Ns,Ds,va)))return!1;ki.subVectors(Ns,Ls),Bi.subVectors(Ds,Ns),ss.subVectors(Ls,Ds);let e=[0,-ki.z,ki.y,0,-Bi.z,Bi.y,0,-ss.z,ss.y,ki.z,0,-ki.x,Bi.z,0,-Bi.x,ss.z,0,-ss.x,-ki.y,ki.x,0,-Bi.y,Bi.x,0,-ss.y,ss.x,0];return $l(e,Ls,Ns,Ds,va)?(_a.crossVectors(ki,Bi),e=[_a.x,_a.y,_a.z],$l(e,Ls,Ns,Ds,va)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mi=[new J,new J,new J,new J,new J,new J,new J,new J],Hn=new J,xa=new Ti,Ls=new J,Ns=new J,Ds=new J,ki=new J,Bi=new J,ss=new J,hr=new J,va=new J,_a=new J,rs=new J,Wf=[1,0,0,0,1,0,0,0,1];function $l(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rs.fromArray(i,r);let o=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=t.dot(rs),c=e.dot(rs),d=n.dot(rs);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var qe=new J,ya=new Dt,Xf=0,tn=class extends ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ju,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?qc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ya.fromBufferAttribute(this,e),ya.applyMatrix3(t),this.setXY(e,ya.x,ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nf(t,this.array)}};var wr=class extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Tr=class extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},qf=new Ti,ur=new J,jl=new J,ai=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):qf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(jl)),this.expandByPoint(ur.copy(t.center).sub(jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yf=0,Cn=new ge,Ql=new Wn,Us=new J,bn=new Ti,dr=new Ti,Qn=new J,Ma=new J,Sa=new J,Ne=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rf(t)?Tr:wr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return Ql.lookAt(t),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ma.addVectors(this.boundingBox.min,bn.min),Sa.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Ma),this.boundingBox.expandByPoint(Sa)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ma.addVectors(bn.min,dr.min),Sa.addVectors(bn.max,dr.max),bn.expandByPoint(Ma),bn.expandByPoint(Sa)):(bn.expandByPoint(dr.min),bn.expandByPoint(dr.max))}bn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Qn.fromBufferAttribute(o,c),l&&(Us.fromBufferAttribute(t,c),Qn.add(Us)),s=Math.max(s,n.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new J,l[C]=new J;let d=new J,h=new J,u=new J,p=new Dt,m=new Dt,v=new Dt,g=new J,x=new J;function _(C,P,N){c[C]=c[P]=c[N]=1,d.fromBufferAttribute(n,C),h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,N),p.fromBufferAttribute(r,C),m.fromBufferAttribute(r,P),v.fromBufferAttribute(r,N),h.sub(d),u.sub(d),m.sub(p),v.sub(p);let F=1/(m.x*v.y-v.x*m.y);isFinite(F)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(F),x.copy(u).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(F),o[C].add(g),o[P].add(g),o[N].add(g),l[C].add(x),l[P].add(x),l[N].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,P=y.length;C<P;++C){let N=y[C],F=N.start,I=N.count;for(let O=F,q=Math.min(t.count,F+I);O<q;O+=3)_(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let w=new J,T=new J,S=new J,f=new J;function M(C){S.fromBufferAttribute(s,C),f.copy(S);let P=o[C];w.copy(P),w.sub(S.multiplyScalar(S.dot(P))).normalize(),w.lengthSq()===0&&(Math.abs(f.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(f,w).normalize()),T.crossVectors(f,P);let F=T.dot(l[C])<0?-1:1;a.setXYZW(C,w.x,w.y,w.z,F)}for(let C=0,P=n.count;C<P;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new J,r=new J,a=new J,o=new J,l=new J,c=new J,d=new J,h=new J;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(d),l.add(d),c.add(d),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qn.fromBufferAttribute(t,e),Qn.normalize(),t.setXYZ(e,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d),p=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*d;for(let x=0;x<d;x++)u[m++]=c[p++]}return new tn(u,d,h)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,h=c.length;d<h;d++){let u=c[d],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){let p=c[h];d.push(p.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],h=r[c];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,d=a.length;c<d;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var tc=new J,Jf=new J,Zf=new le,Vn=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=tc.subVectors(n,e).cross(Jf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(tc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zf.getNormalMatrix(t),s=this.coplanarPoint(tc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Kf=0,ls=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=ui,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sc,this.blendDst=Xr,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wa,this.stencilZFail=Wa,this.stencilZPass=Wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Si=new J,ec=new J,ba=new J,wa=new J,qs=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ec.copy(t).add(e).multiplyScalar(.5),ba.copy(e).sub(t).normalize(),wa.copy(this.origin).sub(ec);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ba),o=wa.dot(this.direction),l=-wa.dot(ba),c=wa.lengthSq(),d=Math.abs(1-a*a),h,u,p,m;if(d>0)if(h=a*l-o,u=a*o-l,m=r*d,h>=0)if(u>=-m)if(u<=m){let v=1/d;h*=v,u*=v,p=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u<=-m?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+u*(u+2*l)+c):u<=m?(h=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ec).addScaledVector(ba,u),p}intersectSphere(t,e){if(t.radius<0)return null;Si.subVectors(t.center,this.origin);let n=Si.dot(this.direction),s=Si.dot(Si)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),d>=0?(r=(t.min.y-u.y)*d,a=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,a=(t.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,h=t.x-a.x,u=t.y-a.y,p=t.z-a.z,m=e.x-a.x,v=e.y-a.y,g=e.z-a.z,x=n.x-a.x,_=n.y-a.y,y=n.z-a.z,w=Math.abs(l),T=Math.abs(c),S=Math.abs(d),f,M,C,P,N,F,I,O,q,nt,tt,et;if(w>=T&&w>=S?(C=l,F=h,q=m,et=x,l>=0?(f=c,M=d,P=u,N=p,I=v,O=g,nt=_,tt=y):(f=d,M=c,P=p,N=u,I=g,O=v,nt=y,tt=_)):T>=S?(C=c,F=u,q=v,et=_,c>=0?(f=d,M=l,P=p,N=h,I=g,O=m,nt=y,tt=x):(f=l,M=d,P=h,N=p,I=m,O=g,nt=x,tt=y)):(C=d,F=p,q=g,et=y,d>=0?(f=l,M=c,P=h,N=u,I=m,O=v,nt=x,tt=_):(f=c,M=l,P=u,N=h,I=v,O=m,nt=_,tt=x)),C===0)return null;let it=f/C,pt=M/C,Pt=1/C,Ot=P-it*F,Jt=N-pt*F,ft=I-it*q,Tt=O-pt*q,Vt=nt-it*et,Y=tt-pt*et,R=Vt*Tt-Y*ft,D=Ot*Y-Jt*Vt,K=ft*Jt-Tt*Ot;if(s){if(R<0||D<0||K<0)return null}else if((R<0||D<0||K<0)&&(R>0||D>0||K>0))return null;let j=R+D+K;if(j===0)return null;let ct=Pt*(R*F+D*q+K*et);return(j>0?ct<0:ct>0)?null:this.at(ct/j,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},io=class extends ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qh=new ge,as=new qs,Ta=new ai,Yh=new J,Ea=new J,Aa=new J,Ra=new J,Jh=new J,Zh=new J,Kh=new J,Ca=new Dt,Pa=new Dt,Ia=new Dt,nc=new he,La=new he,$h=new J,Na=new J,Ae=class extends Wn{constructor(t=new Ne,e=new io){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){La.setScalar(0);for(let c=0,d=a.length;c<d;c++){let h=l[c];h!==0&&(nc.fromBufferAttribute(a[c],e),o?La.addScaledVector(nc,h):La.addScaledVector(nc.sub(n),h))}n.add(La)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(Ta.containsPoint(as.origin)===!1&&(as.intersectSphere(Ta,Yh)===null||as.origin.distanceToSquared(Yh)>(t.far-t.near)**2))&&(qh.copy(r).invert(),as.copy(t.ray).applyMatrix4(qh),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],x=a[g.materialIndex],_=Math.max(g.start,p.start),y=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let w=_,T=y;w<T;w+=3){let S=o.getX(w),f=o.getX(w+1),M=o.getX(w+2);s=Da(this,x,t,n,c,d,h,S,f,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=m,x=v;g<x;g+=3){let _=o.getX(g),y=o.getX(g+1),w=o.getX(g+2);s=Da(this,a,t,n,c,d,h,_,y,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],x=a[g.materialIndex],_=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let w=_,T=y;w<T;w+=3){let S=w,f=w+1,M=w+2;s=Da(this,x,t,n,c,d,h,S,f,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=m,x=v;g<x;g+=3){let _=g,y=g+1,w=g+2;s=Da(this,a,t,n,c,d,h,_,y,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function $f(i,t,e,n,s,r,a,o){let l;if(t.side===$e?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===hi,o),l===null)return null;Na.copy(o),Na.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Na);return c<e.near||c>e.far?null:{distance:c,point:Na.clone(),object:i}}function Da(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ea),i.getVertexAttribute("position",l,Aa),i.getVertexAttribute("position",c,Ra);let d=$f(i,t,e,n,Ea,Aa,Ra,$h);if(d){let h=new J;br.getBarycoord($h,Ea,Aa,Ra,h),s&&(i.getVertexAttribute("uv",o,Ca),i.getVertexAttribute("uv",l,Pa),i.getVertexAttribute("uv",c,Ia),d.uv=new Dt().addScaledVector(Ca,h.x).addScaledVector(Pa,h.y).addScaledVector(Ia,h.z)),r&&(i.getVertexAttribute("uv1",o,Ca),i.getVertexAttribute("uv1",l,Pa),i.getVertexAttribute("uv1",c,Ia),d.uv1=new Dt().addScaledVector(Ca,h.x).addScaledVector(Pa,h.y).addScaledVector(Ia,h.z)),a&&(i.getVertexAttribute("normal",o,Jh),i.getVertexAttribute("normal",l,Zh),i.getVertexAttribute("normal",c,Kh),d.normal=new J().addScaledVector(Jh,h.x).addScaledVector(Zh,h.y).addScaledVector(Kh,h.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new J,materialIndex:0};br.getNormal(Ea,Aa,Ra,u.normal),d.face=u,d.barycoord=h}return d}var fr=new he,jh=new he,Qh=new he,tu=new he,pr=new he,Ua=new J,ic=new ai,eu=new ge,sc=new qs,Er=class extends Ae{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=lc,this.bindMatrix=new ge,this.bindMatrixInverse=new ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ti),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ua),this.boundingBox.expandByPoint(Ua)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ai),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ua),this.boundingSphere.expandByPoint(Ua)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ic.copy(this.boundingSphere),ic.applyMatrix4(s),t.ray.intersectsSphere(ic)!==!1&&(eu.copy(s).invert(),sc.copy(t.ray).applyMatrix4(eu),!(this.boundingBox!==null&&sc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,sc)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(pr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,pr),n.x=pr.x,n.y=pr.y,n.z=pr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new he,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===lc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ku?this.bindMatrixInverse.copy(this.bindMatrix).invert():ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;jh.fromBufferAttribute(s.attributes.skinIndex,t),Qh.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(fr.copy(e),e.set(0,0,0,0)):(fr.set(e.x,e.y,e.z,1),e.set(0,0,0)),fr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Qh.getComponent(r);if(a!==0){let o=jh.getComponent(r);tu.copy(fr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(tu,a)}}return e.isVector4&&(e.w=fr.w),e.applyMatrix4(this.bindMatrixInverse)}},Ys=class extends Wn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xn=class extends dn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ze,d=ze,h,u){super(null,a,o,l,c,d,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nu=new ge,jf=new ge,Ar=class i{constructor(t=[],e=[]){this.uuid=xs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ge)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ge;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:jf;nu.multiplyMatrices(o,e[r]),nu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Xn(e,t,t,Nn,En);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(ie("Skeleton: No bone found with UUID:",r),a=new Ys),this.bones.push(a),this.boneInverses.push(new ge().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},In=class extends tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var os=new ai,Qf=new Dt(.5,.5),Fa=new J,cs=class{constructor(t=new Vn,e=new Vn,n=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],h=r[5],u=r[6],p=r[7],m=r[8],v=r[9],g=r[10],x=r[11],_=r[12],y=r[13],w=r[14],T=r[15];if(s[0].setComponents(c-a,p-d,x-m,T-_).normalize(),s[1].setComponents(c+a,p+d,x+m,T+_).normalize(),s[2].setComponents(c+o,p+h,x+v,T+y).normalize(),s[3].setComponents(c-o,p-h,x-v,T-y).normalize(),n)s[4].setComponents(l,u,g,w).normalize(),s[5].setComponents(c-l,p-u,x-g,T-w).normalize();else if(s[4].setComponents(c-l,p-u,x-g,T-w).normalize(),e===Pn)s[5].setComponents(c+l,p+u,x+g,T+w).normalize();else if(e===yr)s[5].setComponents(l,u,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){os.center.set(0,0,0);let e=Qf.distanceTo(t.center);return os.radius=.7071067811865476+e,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fa.x=s.normal.x>0?t.max.x:t.min.x,Fa.y=s.normal.y>0?t.max.y:t.min.y,Fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},iu=new ge,so=class i{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];iu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new cs),n[s].setFromProjectionMatrix(iu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new cs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Rr=class extends dn{constructor(t=[],e=Pi,n,s,r,a,o,l,c,d){super(t,e,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oi=class extends dn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ei=class extends dn{constructor(t,e,n=Zn,s,r,a,o=ze,l=ze,c,d=si,h=1){if(d!==si&&d!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Cr=class extends Ei{constructor(t,e=Zn,n=Pi,s,r,a=ze,o=ze,l,c=si){let d={width:t,height:t,depth:1},h=[d,d,d,d,d,d];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pr=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qn=class i extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],h=[],u=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(h,2));function m(v,g,x,_,y,w,T,S,f,M,C){let P=w/f,N=T/M,F=w/2,I=T/2,O=S/2,q=f+1,nt=M+1,tt=0,et=0,it=new J;for(let pt=0;pt<nt;pt++){let Pt=pt*N-I;for(let Ot=0;Ot<q;Ot++){let Jt=Ot*P-F;it[v]=Jt*_,it[g]=Pt*y,it[x]=O,c.push(it.x,it.y,it.z),it[v]=0,it[g]=0,it[x]=S>0?1:-1,d.push(it.x,it.y,it.z),h.push(Ot/f),h.push(1-pt/M),tt+=1}}for(let pt=0;pt<M;pt++)for(let Pt=0;Pt<f;Pt++){let Ot=u+Pt+q*pt,Jt=u+Pt+q*(pt+1),ft=u+(Pt+1)+q*(pt+1),Tt=u+(Pt+1)+q*pt;l.push(Ot,Jt,Tt),l.push(Jt,ft,Tt),et+=6}o.addGroup(p,et,C),p+=et,u+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ai=class i extends Ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new J,d=new Dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let p=n+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[u]/t+1)/2,d.y=(a[u+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},li=class i extends Ne{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],h=[],u=[],p=[],m=0,v=[],g=n/2,x=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(p,2));function _(){let w=new J,T=new J,S=0,f=(e-t)/n;for(let M=0;M<=r;M++){let C=[],P=M/r,N=P*(e-t)+t;for(let F=0;F<=s;F++){let I=F/s,O=I*l+o,q=Math.sin(O),nt=Math.cos(O);T.x=N*q,T.y=-P*n+g,T.z=N*nt,h.push(T.x,T.y,T.z),w.set(q,f,nt).normalize(),u.push(w.x,w.y,w.z),p.push(I,1-P),C.push(m++)}v.push(C)}for(let M=0;M<s;M++)for(let C=0;C<r;C++){let P=v[C][M],N=v[C+1][M],F=v[C+1][M+1],I=v[C][M+1];(t>0||C!==0)&&(d.push(P,N,I),S+=3),(e>0||C!==r-1)&&(d.push(N,F,I),S+=3)}c.addGroup(x,S,0),x+=S}function y(w){let T=m,S=new Dt,f=new J,M=0,C=w===!0?t:e,P=w===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,g*P,0),u.push(0,P,0),p.push(.5,.5),m++;let N=m;for(let F=0;F<=s;F++){let O=F/s*l+o,q=Math.cos(O),nt=Math.sin(O);f.x=C*nt,f.y=g*P,f.z=C*q,h.push(f.x,f.y,f.z),u.push(0,P,0),S.x=q*.5+.5,S.y=nt*.5*P+.5,p.push(S.x,S.y),m++}for(let F=0;F<s;F++){let I=T+F,O=N+F;w===!0?d.push(O,O+1,I):d.push(O+1,O,I),M+=3}c.addGroup(x,M,w===!0?1:2),x+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ro=class i extends Ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),d(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new J,w=new J,T=new J;for(let S=0;S<e.length;S+=3)p(e[S+0],y),p(e[S+1],w),p(e[S+2],T),l(y,w,T,_)}function l(_,y,w,T){let S=T+1,f=[];for(let M=0;M<=S;M++){f[M]=[];let C=_.clone().lerp(w,M/S),P=y.clone().lerp(w,M/S),N=S-M;for(let F=0;F<=N;F++)F===0&&M===S?f[M][F]=C:f[M][F]=C.clone().lerp(P,F/N)}for(let M=0;M<S;M++)for(let C=0;C<2*(S-M)-1;C++){let P=Math.floor(C/2);C%2===0?(u(f[M][P+1]),u(f[M+1][P]),u(f[M][P])):(u(f[M][P+1]),u(f[M+1][P+1]),u(f[M+1][P]))}}function c(_){let y=new J;for(let w=0;w<r.length;w+=3)y.x=r[w+0],y.y=r[w+1],y.z=r[w+2],y.normalize().multiplyScalar(_),r[w+0]=y.x,r[w+1]=y.y,r[w+2]=y.z}function d(){let _=new J;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let w=g(_)/2/Math.PI+.5,T=x(_)/Math.PI+.5;a.push(w,1-T)}m(),h()}function h(){for(let _=0;_<a.length;_+=6){let y=a[_+0],w=a[_+2],T=a[_+4],S=Math.max(y,w,T),f=Math.min(y,w,T);S>.9&&f<.1&&(y<.2&&(a[_+0]+=1),w<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function p(_,y){let w=_*3;y.x=t[w+0],y.y=t[w+1],y.z=t[w+2]}function m(){let _=new J,y=new J,w=new J,T=new J,S=new Dt,f=new Dt,M=new Dt;for(let C=0,P=0;C<r.length;C+=9,P+=6){_.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),w.set(r[C+6],r[C+7],r[C+8]),S.set(a[P+0],a[P+1]),f.set(a[P+2],a[P+3]),M.set(a[P+4],a[P+5]),T.copy(_).add(y).add(w).divideScalar(3);let N=g(T);v(S,P+0,_,N),v(f,P+2,y,N),v(M,P+4,w,N)}}function v(_,y,w,T){T<0&&_.x===1&&(a[y]=_.x-1),w.x===0&&w.z===0&&(a[y]=T/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let d=n[s],u=n[s+1]-d,p=(a-d)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Dt:new J);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new J,s=[],r=[],a=[],o=new J,l=new ge;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new J)}r[0]=new J,a[0]=new J;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(_e(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(_e(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Js=class extends wn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*d-p*h+this.aX,c=u*h+p*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ao=class extends Js{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Yc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,h){let u=(a-r)/c-(o-r)/(c+d)+(o-a)/d,p=(o-a)/d-(l-a)/(d+h)+(l-o)/h;u*=d,p*=d,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var su=new J,ru=new J,rc=new Yc,ac=new Yc,oc=new Yc,Vi=class extends wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new J){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(ru.subVectors(s[0],s[1]).add(s[0]),c=ru);let h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(su.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=su),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),rc.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,m,v,g),ac.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,m,v,g),oc.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,m,v,g)}else this.curveType==="catmullrom"&&(rc.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),ac.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),oc.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return n.set(rc.calc(l),ac.calc(l),oc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new J().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function au(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function tp(i,t){let e=1-i;return e*e*t}function ep(i,t){return 2*(1-i)*i*t}function np(i,t){return i*i*t}function gr(i,t,e,n){return tp(i,t)+ep(i,e)+np(i,n)}function ip(i,t){let e=1-i;return e*e*e*t}function sp(i,t){let e=1-i;return 3*e*e*i*t}function rp(i,t){return 3*(1-i)*i*i*t}function ap(i,t){return i*i*i*t}function xr(i,t,e,n,s){return ip(i,t)+sp(i,e)+rp(i,n)+ap(i,s)}var Ir=class extends wn{constructor(t=new Dt,e=new Dt,n=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xr(t,s.x,r.x,a.x,o.x),xr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oo=class extends wn{constructor(t=new J,e=new J,n=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xr(t,s.x,r.x,a.x,o.x),xr(t,s.y,r.y,a.y,o.y),xr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lr=class extends wn{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends wn{constructor(t=new J,e=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new J){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new J){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nr=class extends wn{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(gr(t,s.x,r.x,a.x),gr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ri=class extends wn{constructor(t=new J,e=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(gr(t,s.x,r.x,a.x),gr(t,s.y,r.y,a.y),gr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(au(o,l.x,c.x,d.x,h.x),au(o,l.y,c.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},co=Object.freeze({__proto__:null,ArcCurve:ao,CatmullRomCurve3:Vi,CubicBezierCurve:Ir,CubicBezierCurve3:oo,EllipseCurve:Js,LineCurve:Lr,LineCurve3:lo,QuadraticBezierCurve:Nr,QuadraticBezierCurve3:Ri,SplineCurve:Dr}),ho=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new co[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new co[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ur=class extends ho{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Lr(this.currentPoint.clone(),new Dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Nr(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ir(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s),new Dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Dr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Js(t,e,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},hs=class extends Ur{constructor(t){super(t),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ur().fromJSON(s))}return this}};function op(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=td(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=dp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let d=o,h=l;for(let u=e;u<s;u+=e){let p=i[u],m=i[u+1];p<o&&(o=p),m<l&&(l=m),p>d&&(d=p),m>h&&(h=m)}c=Math.max(d-o,h-l),c=c!==0?32767/c:0}return Fr(r,a,e,o,l,c,0),a}function td(i,t,e,n,s){let r;if(s===bp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=ou(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=ou(a/n|0,i[a],i[a+1],r);return r&&Zs(r,r.next)&&(kr(r),r=r.next),r}function us(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Zs(e,e.next)||Be(e.prev,e,e.next)===0)){if(kr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&xp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?cp(i,n,s,r):lp(i)){t.push(l.i,i.i,c.i),kr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=hp(us(i),t),Fr(i,t,e,n,s,r,2)):a===2&&up(i,t,e,n,s,r):Fr(us(i),t,e,n,s,r,1);break}}}function lp(i){let t=i.prev,e=i,n=i.next;if(Be(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,d=Math.min(s,r,a),h=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=d&&m.x<=u&&m.y>=h&&m.y<=p&&mr(s,o,r,l,a,c,m.x,m.y)&&Be(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function cp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Be(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,h=r.y,u=a.y,p=Math.min(o,l,c),m=Math.min(d,h,u),v=Math.max(o,l,c),g=Math.max(d,h,u),x=fc(p,m,t,e,n),_=fc(v,g,t,e,n),y=i.prevZ,w=i.nextZ;for(;y&&y.z>=x&&w&&w.z<=_;){if(y.x>=p&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&mr(o,d,l,h,c,u,y.x,y.y)&&Be(y.prev,y,y.next)>=0||(y=y.prevZ,w.x>=p&&w.x<=v&&w.y>=m&&w.y<=g&&w!==s&&w!==a&&mr(o,d,l,h,c,u,w.x,w.y)&&Be(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;y&&y.z>=x;){if(y.x>=p&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&mr(o,d,l,h,c,u,y.x,y.y)&&Be(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;w&&w.z<=_;){if(w.x>=p&&w.x<=v&&w.y>=m&&w.y<=g&&w!==s&&w!==a&&mr(o,d,l,h,c,u,w.x,w.y)&&Be(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function hp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Zs(n,s)&&nd(n,e,e.next,s)&&Or(n,s)&&Or(s,n)&&(t.push(n.i,e.i,s.i),kr(e),kr(e.next),e=i=s),e=e.next}while(e!==i);return us(e)}function up(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&yp(a,o)){let l=id(a,o);a=us(a,a.next),l=us(l,l.next),Fr(a,t,e,n,s,r,0),Fr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function dp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=td(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(_p(c))}s.sort(fp);for(let r=0;r<s.length;r++)e=pp(s[r],e);return e}function fp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function pp(i,t){let e=mp(i,t);if(!e)return t;let n=id(e,i);return us(n,n.next),us(e,e.next)}function mp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Zs(i,e))return e;do{if(Zs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ed(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Or(e,i)&&(h<d||h===d&&(e.x>a.x||e.x===a.x&&gp(a,e)))&&(a=e,d=h)}e=e.next}while(e!==o);return a}function gp(i,t){return Be(i.prev,i,t.prev)<0&&Be(t.next,i,i.next)<0}function xp(i,t,e,n){let s=i;do s.z===0&&(s.z=fc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vp(s)}function vp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function fc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function _p(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ed(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function mr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&ed(i,t,e,n,s,r,a,o)}function yp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Mp(i,t)&&(Or(i,t)&&Or(t,i)&&Sp(i,t)&&(Be(i.prev,i,t.prev)||Be(i,t.prev,t))||Zs(i,t)&&Be(i.prev,i,i.next)>0&&Be(t.prev,t,t.next)>0)}function Be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Zs(i,t){return i.x===t.x&&i.y===t.y}function nd(i,t,e,n){let s=ka(Be(i,t,e)),r=ka(Be(i,t,n)),a=ka(Be(e,n,i)),o=ka(Be(e,n,t));return!!(s!==r&&a!==o||s===0&&Oa(i,e,t)||r===0&&Oa(i,n,t)||a===0&&Oa(e,i,n)||o===0&&Oa(e,t,n))}function Oa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ka(i){return i>0?1:i<0?-1:0}function Mp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&nd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Or(i,t){return Be(i.prev,i,i.next)<0?Be(i,t,i.next)>=0&&Be(i,i.prev,t)>=0:Be(i,t,i.prev)<0||Be(i,i.next,t)<0}function Sp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function id(i,t){let e=pc(i.i,i.x,i.y),n=pc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ou(i,t,e,n){let s=pc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function pc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var mc=class{static triangulate(t,e,n=2){return op(t,e,n)}},ii=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];lu(t),cu(n,t);let a=t.length;e.forEach(lu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,cu(n,e[l]);let o=mc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function lu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function cu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Br=class i extends Ne{constructor(t=new hs([new Dt(.5,.5),new Dt(-.5,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:wp,y,w=!1,T,S,f,M;if(x){y=x.getSpacedPoints(d),w=!0,u=!1;let z=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(d,z),S=new J,f=new J,M=new J}u||(g=0,p=0,m=0,v=0);let C=o.extractPoints(c),P=C.shape,N=C.holes;!ii.isClockWise(P)&&(P=P.reverse());for(let z=0,B=N.length;z<B;z++){let W=N[z];ii.isClockWise(W)&&(N[z]=W.reverse())}function I(z){let W=10000000000000001e-36,Q=z[0];for(let st=1;st<=z.length;st++){let _t=st%z.length,St=z[_t],mt=St.x-Q.x,At=St.y-Q.y,It=mt*mt+At*At,U=Math.max(Math.abs(St.x),Math.abs(St.y),Math.abs(Q.x),Math.abs(Q.y)),fe=W*U*U;if(It<=fe){z.splice(_t,1),st--;continue}Q=St}}I(P),N.forEach(I);let O=N.length,q=P;for(let z=0;z<O;z++){let B=N[z];P=P.concat(B)}function nt(z,B,W){return B||se("ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(B,W)}let tt=P.length;function et(z,B,W){let Q,st,_t,St=z.x-B.x,mt=z.y-B.y,At=W.x-z.x,It=W.y-z.y,U=St*St+mt*mt,fe=St*It-mt*At;if(Math.abs(fe)>Number.EPSILON){let ce=Math.sqrt(U),Z=Math.sqrt(At*At+It*It),H=B.x-mt/ce,Lt=B.y+St/ce,xt=W.x-It/Z,vt=W.y+At/Z,E=((xt-H)*It-(vt-Lt)*At)/(St*It-mt*At);Q=H+St*E-z.x,st=Lt+mt*E-z.y;let b=Q*Q+st*st;if(b<=2)return new Dt(Q,st);_t=Math.sqrt(b/2)}else{let ce=!1;St>Number.EPSILON?At>Number.EPSILON&&(ce=!0):St<-Number.EPSILON?At<-Number.EPSILON&&(ce=!0):Math.sign(mt)===Math.sign(It)&&(ce=!0),ce?(Q=-mt,st=St,_t=Math.sqrt(U)):(Q=St,st=mt,_t=Math.sqrt(U/2))}return new Dt(Q/_t,st/_t)}let it=[];for(let z=0,B=q.length,W=B-1,Q=z+1;z<B;z++,W++,Q++)W===B&&(W=0),Q===B&&(Q=0),it[z]=et(q[z],q[W],q[Q]);let pt=[],Pt,Ot=it.concat();for(let z=0,B=O;z<B;z++){let W=N[z];Pt=[];for(let Q=0,st=W.length,_t=st-1,St=Q+1;Q<st;Q++,_t++,St++)_t===st&&(_t=0),St===st&&(St=0),Pt[Q]=et(W[Q],W[_t],W[St]);pt.push(Pt),Ot=Ot.concat(Pt)}let Jt;if(g===0)Jt=ii.triangulateShape(q,N);else{let z=[],B=[];for(let W=0;W<g;W++){let Q=W/g,st=p*Math.cos(Q*Math.PI/2),_t=m*Math.sin(Q*Math.PI/2)+v;for(let St=0,mt=q.length;St<mt;St++){let At=nt(q[St],it[St],_t);D(At.x,At.y,-st),Q===0&&z.push(At)}for(let St=0,mt=O;St<mt;St++){let At=N[St];Pt=pt[St];let It=[];for(let U=0,fe=At.length;U<fe;U++){let ce=nt(At[U],Pt[U],_t);D(ce.x,ce.y,-st),Q===0&&It.push(ce)}Q===0&&B.push(It)}}Jt=ii.triangulateShape(z,B)}let ft=Jt.length,Tt=m+v;for(let z=0;z<tt;z++){let B=u?nt(P[z],Ot[z],Tt):P[z];w?(f.copy(T.normals[0]).multiplyScalar(B.x),S.copy(T.binormals[0]).multiplyScalar(B.y),M.copy(y[0]).add(f).add(S),D(M.x,M.y,M.z)):D(B.x,B.y,0)}for(let z=1;z<=d;z++)for(let B=0;B<tt;B++){let W=u?nt(P[B],Ot[B],Tt):P[B];w?(f.copy(T.normals[z]).multiplyScalar(W.x),S.copy(T.binormals[z]).multiplyScalar(W.y),M.copy(y[z]).add(f).add(S),D(M.x,M.y,M.z)):D(W.x,W.y,h/d*z)}for(let z=g-1;z>=0;z--){let B=z/g,W=p*Math.cos(B*Math.PI/2),Q=m*Math.sin(B*Math.PI/2)+v;for(let st=0,_t=q.length;st<_t;st++){let St=nt(q[st],it[st],Q);D(St.x,St.y,h+W)}for(let st=0,_t=N.length;st<_t;st++){let St=N[st];Pt=pt[st];for(let mt=0,At=St.length;mt<At;mt++){let It=nt(St[mt],Pt[mt],Q);w?D(It.x,It.y+y[d-1].y,y[d-1].x+W):D(It.x,It.y,h+W)}}}Vt(),Y();function Vt(){let z=s.length/3;if(u){let B=0,W=tt*B;for(let Q=0;Q<ft;Q++){let st=Jt[Q];K(st[2]+W,st[1]+W,st[0]+W)}B=d+g*2,W=tt*B;for(let Q=0;Q<ft;Q++){let st=Jt[Q];K(st[0]+W,st[1]+W,st[2]+W)}}else{for(let B=0;B<ft;B++){let W=Jt[B];K(W[2],W[1],W[0])}for(let B=0;B<ft;B++){let W=Jt[B];K(W[0]+tt*d,W[1]+tt*d,W[2]+tt*d)}}n.addGroup(z,s.length/3-z,0)}function Y(){let z=s.length/3,B=0;R(q,B),B+=q.length;for(let W=0,Q=N.length;W<Q;W++){let st=N[W];R(st,B),B+=st.length}n.addGroup(z,s.length/3-z,1)}function R(z,B){let W=z.length;for(;--W>=0;){let Q=W,st=W-1;st<0&&(st=z.length-1);for(let _t=0,St=d+g*2;_t<St;_t++){let mt=tt*_t,At=tt*(_t+1),It=B+Q+mt,U=B+st+mt,fe=B+st+At,ce=B+Q+At;j(It,U,fe,ce)}}}function D(z,B,W){l.push(z),l.push(B),l.push(W)}function K(z,B,W){ct(z),ct(B),ct(W);let Q=s.length/3,st=_.generateTopUV(n,s,Q-3,Q-2,Q-1);ot(st[0]),ot(st[1]),ot(st[2])}function j(z,B,W,Q){ct(z),ct(B),ct(Q),ct(B),ct(W),ct(Q);let st=s.length/3,_t=_.generateSideWallUV(n,s,st-6,st-3,st-2,st-1);ot(_t[0]),ot(_t[1]),ot(_t[3]),ot(_t[1]),ot(_t[2]),ot(_t[3])}function ct(z){s.push(l[z*3+0]),s.push(l[z*3+1]),s.push(l[z*3+2])}function ot(z){r.push(z.x),r.push(z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Tp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new co[s.type]().fromJSON(s)),new i(n,t.options)}},wp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],d=t[s*3+1];return[new Dt(r,a),new Dt(o,l),new Dt(c,d)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],d=t[n*3+1],h=t[n*3+2],u=t[s*3],p=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new Dt(a,1-l),new Dt(c,1-h),new Dt(u,1-m),new Dt(v,1-x)]:[new Dt(o,1-l),new Dt(d,1-h),new Dt(p,1-m),new Dt(g,1-x)]}};function Tp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ds=class i extends ro{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ci=class i extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,h=t/o,u=e/l,p=[],m=[],v=[],g=[];for(let x=0;x<d;x++){let _=x*u-a;for(let y=0;y<c;y++){let w=y*h-r;m.push(w,-_,0),v.push(0,0,1),g.push(y/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<o;_++){let y=_+c*x,w=_+c*(x+1),T=_+1+c*(x+1),S=_+1+c*x;p.push(y,w,S),p.push(w,T,S)}this.setIndex(p),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},zr=class i extends Ne{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],d=[],h=t,u=(e-t)/s,p=new J,m=new Dt;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let x=r+g/n*a;p.x=h*Math.cos(x),p.y=h*Math.sin(x),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,d.push(m.x,m.y)}h+=u}for(let v=0;v<s;v++){let g=v*(n+1);for(let x=0;x<n;x++){let _=x+g,y=_,w=_+n+1,T=_+n+2,S=_+1;o.push(y,w,S),o.push(w,T,S)}}this.setIndex(o),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Hr=class i extends Ne{constructor(t=new hs([new Dt(0,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let d=0;d<t.length;d++)c(t[d]),this.addGroup(o,l,d),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(a,2));function c(d){let h=s.length/3,u=d.extractPoints(e),p=u.shape,m=u.holes;ii.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,x=m.length;g<x;g++){let _=m[g];ii.isClockWise(_)===!0&&(m[g]=_.reverse())}let v=ii.triangulateShape(p,m);for(let g=0,x=m.length;g<x;g++){let _=m[g];p=p.concat(_)}for(let g=0,x=p.length;g<x;g++){let _=p[g];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,x=v.length;g<x;g++){let _=v[g],y=_[0]+h,w=_[1]+h,T=_[2]+h;n.push(y,w,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ep(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Ep(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Fe=class i extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,d=[],h=new J,u=new J,p=[],m=[],v=[],g=[];for(let x=0;x<=n;x++){let _=[],y=x/n,w=a+y*o,T=t*Math.cos(w),S=Math.sqrt(t*t-T*T),f=0;x===0&&a===0?f=.5/e:x===n&&l===Math.PI&&(f=-.5/e);for(let M=0;M<=e;M++){let C=M/e,P=s+C*r;h.x=-S*Math.cos(P),h.y=T,h.z=S*Math.sin(P),m.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(C+f,1-y),_.push(c++)}d.push(_)}for(let x=0;x<n;x++)for(let _=0;_<e;_++){let y=d[x][_+1],w=d[x][_],T=d[x+1][_],S=d[x+1][_+1];(x!==0||a>0)&&p.push(y,w,S),(x!==n-1||l<Math.PI)&&p.push(w,T,S)}this.setIndex(p),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Gi=class i extends Ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],d=[],h=[],u=new J,p=new J,m=new J;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let x=0;x<=s;x++){let _=x/s*r;p.x=(t+e*Math.cos(g))*Math.cos(_),p.y=(t+e*Math.cos(g))*Math.sin(_),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),m.subVectors(p,u).normalize(),d.push(m.x,m.y,m.z),h.push(x/s),h.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let x=(s+1)*v+g-1,_=(s+1)*(v-1)+g-1,y=(s+1)*(v-1)+g,w=(s+1)*v+g;l.push(x,_,w),l.push(_,y,w)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Yn=class i extends Ne{constructor(t=new Ri(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new J,l=new J,c=new Dt,d=new J,h=[],u=[],p=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(p,2));function v(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),_(),x()}function g(y){d=t.getPointAt(y/e,d);let w=a.normals[y],T=a.binormals[y];for(let S=0;S<=s;S++){let f=S/s*Math.PI*2,M=Math.sin(f),C=-Math.cos(f);l.x=C*w.x+M*T.x,l.y=C*w.y+M*T.y,l.z=C*w.z+M*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,h.push(o.x,o.y,o.z)}}function x(){for(let y=1;y<=e;y++)for(let w=1;w<=s;w++){let T=(s+1)*(y-1)+(w-1),S=(s+1)*y+(w-1),f=(s+1)*y+w,M=(s+1)*(y-1)+w;m.push(T,S,M),m.push(S,f,M)}}function _(){for(let y=0;y<=e;y++)for(let w=0;w<=s;w++)c.x=y/e,c.y=w/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new co[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(hu(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(hu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function cn(i){let t={};for(let e=0;e<i.length;e++){let n=vs(i[e]);for(let s in n)t[s]=n[s]}return t}function hu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ap(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Jc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var sd={clone:vs,merge:cn},Rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rp,this.fragmentShader=Cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=Ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Me().setHex(s.value);break;case"v2":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new he().fromArray(s.value);break;case"m3":this.uniforms[n].value=new le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},uo=class extends fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var fo=class extends ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},po=class extends ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ba(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Wi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mo=class extends Wi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hc,endingEnd:hc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uc:r=t,o=2*e-n;break;case dc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uc:a=t,l=2*n-e;break;case dc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,d=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),v=m*m,g=v*m,x=-u*g+2*u*v-u*m,_=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,y=(-1-p)*g+(1.5+p)*v+.5*m,w=p*g-p*v;for(let T=0;T!==o;++T)r[T]=x*a[d+T]+_*a[c+T]+y*a[l+T]+w*a[h+T];return r}},go=class extends Wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(n-e)/(s-e),h=1-d;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*d;return r}},xo=class extends Wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vo=class extends Wi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this.inTangents,h=this.outTangents;if(!d||!h){let m=(n-e)/(s-e),v=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*m;return r}let u=o*2,p=t-1;for(let m=0;m!==o;++m){let v=a[c+m],g=a[l+m],x=p*u+m*2,_=h[x],y=h[x+1],w=t*u+m*2,T=d[w],S=d[w+1],f=Ip(n,e,_,T,s);r[m]=rd(f,v,y,S,g)}return r}};function rd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Pp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ip(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=rd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Pp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fs(e,this.TimeBufferType),this.values=Fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fs(t.times,Array),values:Fs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ba(t.settings)&&(n.settings={inTangents:Fs(t.settings.inTangents,Array),outTangents:Fs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case vr:e=this.InterpolantFactoryMethodDiscrete;break;case Qa:e=this.InterpolantFactoryMethodLinear;break;case Ga:e=this.InterpolantFactoryMethodSmooth;break;case cc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Ga;case this.InterpolantFactoryMethodBezier:return cc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ba(this.settings)&&(uu(this.settings.inTangents,t),uu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ba(this.settings)&&(du(this.settings.inTangents,t),du(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){se("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Pf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){se("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ga,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,u=h-n,p=h+n;for(let m=0;m!==n;++m){let v=e[h+m];if(v!==e[u+m]||v!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[h+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function uu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function du(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Qa;var Xi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=vr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};_o.prototype.ValueTypeName="color";var yo=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};yo.prototype.ValueTypeName="number";var Mo=class extends Wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let d=c+o;c!==d;c+=4)ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vr=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Mo(this.times,this.values,this.getValueSize(),t)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Tn{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=vr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};So.prototype.ValueTypeName="vector";var bo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){let h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){let p=c[h],m=c[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ad=new bo,wo=class{constructor(t){this.manager=t!==void 0?t:ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var za=new J,Ha=new ln,ti=new J,fs=class extends Wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(za,Ha,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ha,ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(za,Ha,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ha,ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},zi=new J,fu=new Dt,pu=new Dt,on=class extends fs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=to*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return to*2*Math.atan(Math.tan(Dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,fu,pu),e.subVectors(pu,fu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var To=class extends fs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Jn=class extends Ne{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Os=-90,ks=1,Ks=class extends Wn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(Os,ks,t,e);s.layers=this.layers,this.add(s);let r=new on(Os,ks,t,e);r.layers=this.layers,this.add(r);let a=new on(Os,ks,t,e);a.layers=this.layers,this.add(a);let o=new on(Os,ks,t,e);o.layers=this.layers,this.add(o);let l=new on(Os,ks,t,e);l.layers=this.layers,this.add(l);let c=new on(Os,ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(h,u,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Eo=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Zc="\\[\\]\\.:\\/",Lp=new RegExp("["+Zc+"]","g"),Kc="[^"+Zc+"]",Np="[^"+Zc.replace("\\.","")+"]",Dp=/((?:WC+[\/:])*)/.source.replace("WC",Kc),Up=/(WCOD+)?/.source.replace("WCOD",Np),Fp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kc),Op=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kc),kp=new RegExp("^"+Dp+Up+Fp+Op+"$"),Bp=["material","materials","bones","map"],Va=["__proto__","constructor","prototype"],gc=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lp,"")}static parseTrackName(t){let e=kp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(Va.includes(n)||Va.includes(e.objectIndex)||Va.includes(s)||Va.includes(r)){se("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;se("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){se("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=gc;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u_=new Float32Array(1);var mu=new ge,Gr=class{constructor(t,e,n=0,s=1/0){this.ray=new qs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return mu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mu),this}intersectObject(t,e=!0,n=[]){return xc(t,this,n,e),n.sort(gu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)xc(t[s],this,n,e);return n.sort(gu),n}};function gu(i,t){return i.distance-t.distance}function xc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)xc(r[a],t,e,!0)}}var nh=class nh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};nh.prototype.isMatrix2=!0;var vc=nh;function $c(i,t,e,n){let s=zp(n);switch(e){case Oc:return i*t;case Bc:return i*t/s.components*s.byteLength;case Do:return i*t/s.components*s.byteLength;case fi:return i*t*2/s.components*s.byteLength;case Uo:return i*t*2/s.components*s.byteLength;case kc:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case Fo:return i*t*4/s.components*s.byteLength;case Jr:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Kr:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:case zo:return Math.max(i,16)*Math.max(t,8)/4;case Oo:case Bo:return Math.max(i,8)*Math.max(t,8)/2;case Ho:case Vo:case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Go:case jr:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ol:case ll:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qr:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zp(i){switch(i){case pn:case Nc:return{byteLength:1,components:1};case js:case Dc:case Kn:return{byteLength:2,components:1};case Lo:case No:return{byteLength:2,components:4};case Zn:case Io:case En:return{byteLength:4,components:1};case Uc:case Fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vp(i){let t=new WeakMap;function e(l,c){let d=l.array,h=l.usage,u=d.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,d,h),l.onUploadCallback();let m;if(d instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)m=i.HALF_FLOAT;else if(d instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=i.SHORT;else if(d instanceof Uint32Array)m=i.UNSIGNED_INT;else if(d instanceof Int32Array)m=i.INT;else if(d instanceof Int8Array)m=i.BYTE;else if(d instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,d){let h=c.array,u=c.updateRanges;if(i.bindBuffer(d,l),u.length===0)i.bufferSubData(d,0,h);else{u.sort(s);let p=0;for(let m=1;m<u.length;m++){let v=u[p],g=u[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++p,u[p]=g)}u.length=p+1;for(let m=0,v=u.length;m<v;m++){let g=u[m];i.bufferSubData(d,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=t.get(l);if(d===void 0)t.set(l,e(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var Gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wp=`#ifdef USE_ALPHAHASH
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
#endif`,Xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zp=`#ifdef USE_AOMAP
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
#endif`,Kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$p=`#ifdef USE_BATCHING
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
#endif`,jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nm=`#ifdef USE_IRIDESCENCE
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
#endif`,im=`#ifdef USE_BUMPMAP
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dm=`#define PI 3.141592653589793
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
} // validated`,fm=`vec3 transformedNormal = objectNormal;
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
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",_m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ym=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cm=`#ifdef USE_GRADIENTMAP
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
}`,Pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dm=`#ifdef USE_ANISOTROPY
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
#endif`,Um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Om=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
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
#endif`,zm=`uniform sampler2D dfgLUT;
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
}`,Hm=`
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jm=`#if defined( USE_POINTS_UV )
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
#endif`,Qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n0=`#if defined( USE_MORPHCOLORS )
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
#endif`,i0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`#ifdef USE_MORPHTARGETS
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
#endif`,r0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,u0=`#ifdef USE_NORMALMAP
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
#endif`,d0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,v0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A0=`float getShadowMask() {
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
}`,R0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,P0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,L0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F0=`#ifdef USE_TRANSMISSION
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
#endif`,O0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G0=`uniform sampler2D t2D;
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`uniform float backgroundBlurriness;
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`#include <common>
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
}`,Z0=`#if DEPTH_PACKING == 3200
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
}`,K0=`#define DISTANCE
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
}`,$0=`#define DISTANCE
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`uniform float scale;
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
}`,eg=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,ig=`uniform vec3 diffuse;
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define LAMBERT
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
}`,ag=`#define MATCAP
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
}`,og=`#define MATCAP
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
}`,lg=`#define NORMAL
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
}`,cg=`#define NORMAL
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
}`,hg=`#define PHONG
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
}`,ug=`#define PHONG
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
}`,dg=`#define STANDARD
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
}`,fg=`#define STANDARD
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
}`,pg=`#define TOON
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
}`,mg=`#define TOON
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
}`,gg=`uniform float size;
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
}`,xg=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,_g=`uniform vec3 color;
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
}`,yg=`uniform float rotation;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:Gp,alphahash_pars_fragment:Wp,alphamap_fragment:Xp,alphamap_pars_fragment:qp,alphatest_fragment:Yp,alphatest_pars_fragment:Jp,aomap_fragment:Zp,aomap_pars_fragment:Kp,batching_pars_vertex:$p,batching_vertex:jp,begin_vertex:Qp,beginnormal_vertex:tm,bsdfs:em,iridescence_fragment:nm,bumpmap_pars_fragment:im,clipping_planes_fragment:sm,clipping_planes_pars_fragment:rm,clipping_planes_pars_vertex:am,clipping_planes_vertex:om,color_fragment:lm,color_pars_fragment:cm,color_pars_vertex:hm,color_vertex:um,common:dm,defaultnormal_vertex:fm,displacementmap_pars_vertex:pm,displacementmap_vertex:mm,emissivemap_fragment:gm,emissivemap_pars_fragment:xm,colorspace_fragment:vm,colorspace_pars_fragment:_m,envmap_fragment:ym,envmap_common_pars_fragment:Mm,envmap_pars_fragment:Sm,envmap_pars_vertex:bm,envmap_physical_pars_fragment:Dm,envmap_vertex:wm,fog_vertex:Tm,fog_pars_vertex:Em,fog_fragment:Am,fog_pars_fragment:Rm,gradientmap_pars_fragment:Cm,lightmap_pars_fragment:Pm,lights_lambert_fragment:Im,lights_lambert_pars_fragment:Lm,lights_pars_begin:Nm,lights_toon_fragment:Um,lights_toon_pars_fragment:Fm,lights_phong_fragment:Om,lights_phong_pars_fragment:km,lights_physical_fragment:Bm,lights_physical_pars_fragment:zm,lights_fragment_begin:Hm,lights_fragment_maps:Vm,lights_fragment_end:Gm,lightprobes_pars_fragment:Wm,logdepthbuf_fragment:Xm,logdepthbuf_pars_fragment:qm,logdepthbuf_pars_vertex:Ym,logdepthbuf_vertex:Jm,map_fragment:Zm,map_pars_fragment:Km,map_particle_fragment:$m,map_particle_pars_fragment:jm,metalnessmap_fragment:Qm,metalnessmap_pars_fragment:t0,morphinstance_vertex:e0,morphcolor_vertex:n0,morphnormal_vertex:i0,morphtarget_pars_vertex:s0,morphtarget_vertex:r0,normal_fragment_begin:a0,normal_fragment_maps:o0,normal_pars_fragment:l0,normal_pars_vertex:c0,normal_vertex:h0,normalmap_pars_fragment:u0,clearcoat_normal_fragment_begin:d0,clearcoat_normal_fragment_maps:f0,clearcoat_pars_fragment:p0,iridescence_pars_fragment:m0,opaque_fragment:g0,packing:x0,premultiplied_alpha_fragment:v0,project_vertex:_0,dithering_fragment:y0,dithering_pars_fragment:M0,roughnessmap_fragment:S0,roughnessmap_pars_fragment:b0,shadowmap_pars_fragment:w0,shadowmap_pars_vertex:T0,shadowmap_vertex:E0,shadowmask_pars_fragment:A0,skinbase_vertex:R0,skinning_pars_vertex:C0,skinning_vertex:P0,skinnormal_vertex:I0,specularmap_fragment:L0,specularmap_pars_fragment:N0,tonemapping_fragment:D0,tonemapping_pars_fragment:U0,transmission_fragment:F0,transmission_pars_fragment:O0,uv_pars_fragment:k0,uv_pars_vertex:B0,uv_vertex:z0,worldpos_vertex:H0,background_vert:V0,background_frag:G0,backgroundCube_vert:W0,backgroundCube_frag:X0,cube_vert:q0,cube_frag:Y0,depth_vert:J0,depth_frag:Z0,distance_vert:K0,distance_frag:$0,equirect_vert:j0,equirect_frag:Q0,linedashed_vert:tg,linedashed_frag:eg,meshbasic_vert:ng,meshbasic_frag:ig,meshlambert_vert:sg,meshlambert_frag:rg,meshmatcap_vert:ag,meshmatcap_frag:og,meshnormal_vert:lg,meshnormal_frag:cg,meshphong_vert:hg,meshphong_frag:ug,meshphysical_vert:dg,meshphysical_frag:fg,meshtoon_vert:pg,meshtoon_frag:mg,points_vert:gg,points_frag:xg,shadow_vert:vg,shadow_frag:_g,sprite_vert:yg,sprite_frag:Mg},na=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:ps});r.uniforms.tEquirect.value=e;let a=new Ae(s,r),o=e.minFilter;return e.minFilter===vn&&(e.minFilter=Ge),new Ks(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},xl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ks(1,10,null),this._boxMesh=new Ae(new qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Pi||t.mapping===Yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=od(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=od(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vl(i,t,e){return new na(i,{minFilter:vn,generateMipmaps:t,type:Kn,colorSpace:wi,depthBuffer:e})}function tr(i,t,e){return new fn({name:i,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:$e,blending:ps,depthTest:!1,depthWrite:!1})}function od(i){return tr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ld(i){return tr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Sg=256,cd=256,bg=512,rh=class{constructor(t){this._cubeMapGenerator=new xl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(pl(6/r),16),Sg),o=Math.min(2*a,cd),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=vl(a,!1,!1),n.texture.minFilter=Ge);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=wg());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Pi||t.mapping===Yi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(pl(s),cd),bg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function wg(){return tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Xt={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},mi={basic:{uniforms:cn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:cn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:cn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:cn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:cn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new Me(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:cn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:cn([Xt.points,Xt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:cn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:cn([Xt.common,Xt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:cn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:cn([Xt.sprite,Xt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:cn([Xt.common,Xt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:cn([Xt.lights,Xt.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};mi.physical={uniforms:cn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var ml={r:0,b:0,g:0},Tg=new ge,Cd=new le;Cd.set(-1,0,0,0,1,0,0,0,1);function Eg(i,t,e,n,s,r){let a=new Me(0),o=s===!0?0:1,l,c,d=null,h=0,u=null,p=new WeakMap,m=null;function v(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let f=S.mapping;(f===Pi||f===Yi||f===qr||f===Yr)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(T):S=t.get(S)}return S}function g(T){let S=T.background,f=p.get(T);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(T,f));let M=T.backgroundBlurriness;if(f.texture!==S||f.version!==S.pmremVersion||f.blurriness!==M){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new rh(i)),f.renderTarget=m.fromTexture(S,M,f.renderTarget),f.texture!==S&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),S.addEventListener("dispose",f.onTextureDispose),f.texture=S),f.version=S.pmremVersion,f.blurriness=M}return f.renderTarget.texture}function x(T){let S=!1,f=v(T);f===null?y(a,o):f&&f.isColor&&(y(f,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(T,S){let f=v(S);f&&f.isCubeTexture?(c===void 0&&(c=new Ae(new qn(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:vs(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(S.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cd),c.material.toneMapped=be.getTransfer(f.colorSpace)!==Re,(d!==f||h!==f.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=f,h=f.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new Ae(new ci(2,2),new fn({name:"BackgroundMaterial",uniforms:vs(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=be.getTransfer(f.colorSpace)!==Re,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(d!==f||h!==f.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=f,h=f.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function y(T,S){T.getRGB(ml,Jc(i)),e.buffers.color.setClear(ml.r,ml.g,ml.b,S,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,y(a,o)},render:x,addToRenderList:_,dispose:w}}function Ag(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,F,I,O,q){let nt=!1,tt=h(N,O,I,F);r!==tt&&(r=tt,c(r.object)),nt=p(N,O,I,q),nt&&m(N,O,I,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(nt||a)&&(a=!1,w(N,F,I,O),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function d(N){return i.deleteVertexArray(N)}function h(N,F,I,O){let q=O.wireframe===!0,nt=n[F.id];nt===void 0&&(nt={},n[F.id]=nt);let tt=N.isInstancedMesh===!0?N.id:0,et=nt[tt];et===void 0&&(et={},nt[tt]=et);let it=et[I.id];it===void 0&&(it={},et[I.id]=it);let pt=it[q];return pt===void 0&&(pt=u(l()),it[q]=pt),pt}function u(N){let F=[],I=[],O=[];for(let q=0;q<e;q++)F[q]=0,I[q]=0,O[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:I,attributeDivisors:O,object:N,attributes:{},index:null}}function p(N,F,I,O){let q=r.attributes,nt=F.attributes,tt=0,et=I.getAttributes();for(let it in et)if(et[it].location>=0){let Pt=q[it],Ot=nt[it];if(Ot===void 0&&(it==="instanceMatrix"&&N.instanceMatrix&&(Ot=N.instanceMatrix),it==="instanceColor"&&N.instanceColor&&(Ot=N.instanceColor)),Pt===void 0||Pt.attribute!==Ot||Ot&&Pt.data!==Ot.data)return!0;tt++}return r.attributesNum!==tt||r.index!==O}function m(N,F,I,O){let q={},nt=F.attributes,tt=0,et=I.getAttributes();for(let it in et)if(et[it].location>=0){let Pt=nt[it];Pt===void 0&&(it==="instanceMatrix"&&N.instanceMatrix&&(Pt=N.instanceMatrix),it==="instanceColor"&&N.instanceColor&&(Pt=N.instanceColor));let Ot={};Ot.attribute=Pt,Pt&&Pt.data&&(Ot.data=Pt.data),q[it]=Ot,tt++}r.attributes=q,r.attributesNum=tt,r.index=O}function v(){let N=r.newAttributes;for(let F=0,I=N.length;F<I;F++)N[F]=0}function g(N){x(N,0)}function x(N,F){let I=r.newAttributes,O=r.enabledAttributes,q=r.attributeDivisors;I[N]=1,O[N]===0&&(i.enableVertexAttribArray(N),O[N]=1),q[N]!==F&&(i.vertexAttribDivisor(N,F),q[N]=F)}function _(){let N=r.newAttributes,F=r.enabledAttributes;for(let I=0,O=F.length;I<O;I++)F[I]!==N[I]&&(i.disableVertexAttribArray(I),F[I]=0)}function y(N,F,I,O,q,nt,tt){tt===!0?i.vertexAttribIPointer(N,F,I,q,nt):i.vertexAttribPointer(N,F,I,O,q,nt)}function w(N,F,I,O){v();let q=O.attributes,nt=I.getAttributes(),tt=F.defaultAttributeValues;for(let et in nt){let it=nt[et];if(it.location>=0){let pt=q[et];if(pt===void 0&&(et==="instanceMatrix"&&N.instanceMatrix&&(pt=N.instanceMatrix),et==="instanceColor"&&N.instanceColor&&(pt=N.instanceColor)),pt!==void 0){let Pt=pt.normalized,Ot=pt.itemSize,Jt=t.get(pt);if(Jt===void 0)continue;let ft=Jt.buffer,Tt=Jt.type,Vt=Jt.bytesPerElement,Y=Tt===i.INT||Tt===i.UNSIGNED_INT||pt.gpuType===Io;if(pt.isInterleavedBufferAttribute){let R=pt.data,D=R.isInterleavedBuffer===!0?R.stride:R.itemSize,K=pt.offset;if(R.isInstancedInterleavedBuffer||R.isInstancedBufferAttribute){for(let j=0;j<it.locationSize;j++)x(it.location+j,R.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let j=0;j<it.locationSize;j++)g(it.location+j);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let j=0;j<it.locationSize;j++)y(it.location+j,Ot/it.locationSize,Tt,Pt,D*Vt,(K+Ot/it.locationSize*j)*Vt,Y)}else{if(pt.isInstancedBufferAttribute){for(let R=0;R<it.locationSize;R++)x(it.location+R,pt.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let R=0;R<it.locationSize;R++)g(it.location+R);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let R=0;R<it.locationSize;R++)y(it.location+R,Ot/it.locationSize,Tt,Pt,Ot*Vt,Ot/it.locationSize*R*Vt,Y)}}else if(tt!==void 0){let Pt=tt[et];if(Pt!==void 0)switch(Pt.length){case 2:i.vertexAttrib2fv(it.location,Pt);break;case 3:i.vertexAttrib3fv(it.location,Pt);break;case 4:i.vertexAttrib4fv(it.location,Pt);break;default:i.vertexAttrib1fv(it.location,Pt)}}}}_()}function T(){C();for(let N in n){let F=n[N];for(let I in F){let O=F[I];for(let q in O){let nt=O[q];for(let tt in nt)d(nt[tt].object),delete nt[tt];delete O[q]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let F=n[N.id];for(let I in F){let O=F[I];for(let q in O){let nt=O[q];for(let tt in nt)d(nt[tt].object),delete nt[tt];delete O[q]}}delete n[N.id]}function f(N){for(let F in n){let I=n[F];for(let O in I){let q=I[O];if(q[N.id]===void 0)continue;let nt=q[N.id];for(let tt in nt)d(nt[tt].object),delete nt[tt];delete q[N.id]}}}function M(N){for(let F in n){let I=n[F],O=N.isInstancedMesh===!0?N.id:0,q=I[O];if(q!==void 0){for(let nt in q){let tt=q[nt];for(let et in tt)d(tt[et].object),delete tt[et];delete q[nt]}delete I[O],Object.keys(I).length===0&&delete n[F]}}}function C(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:f,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function Rg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),e.update(c,n,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let p=0;p<d;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Cg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Nn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let M=f===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==pn&&f!==En&&!M&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(ie("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:w,maxSamples:T,samples:S}}function Pg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Vn,o=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||s;return s=u,n=h.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,p){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,x=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?d(null):c();else{let _=r?0:n,y=_*4,w=x.clippingState||null;l.value=w,w=d(m,u,y,p);for(let T=0;T!==y;++T)w[T]=e[T];x.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,p,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let x=p+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<x)&&(g=new Float32Array(x));for(let y=0,w=p;y!==v;++y,w+=4)a.copy(h[y]).applyMatrix4(_,o),a.normal.toArray(g,w),g[w+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var hd=256,Ig=3,Lg=20,Pd=256,Id=16,Ng=3,Dg=new J,Ug=new Me,_l=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Dg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Ug));let g=new Ks(n,s,d);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=m,t.background=v,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hd,pl(t))}_fromTexture(t,e){t.mapping===Pi||t.mapping===Yi?this._setSize(t.image.length===0?hd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=vl(t,!1,!1),n=Math.log2(t)-Ig;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Fg(),this._integrationMaterial=Og());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Id);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ng)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Pd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=kg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Fg(){return tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pd}u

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
	`)}function Og(){return tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Id}},`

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
	`)}function kg(){return tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Lg}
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
	`)}function Bg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===qr||p===Yr)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new na(m.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===qr||p===Yr,v=p===Pi||p===Yi;if(m||v){let g=e.get(u),x=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new _l(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return m&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new _l(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",d),g.texture):null}}}return u}function o(u,p){return p===qr?u.mapping=Pi:p===Yr&&(u.mapping=Yi),u}function l(u){let p=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&p++;return p===m}function c(u){let p=u.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function d(u){let p=u.target;p.removeEventListener("dispose",d);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function zg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ni("WebGLRenderer: "+n+" extension not supported."),s}}}function Hg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function d(m){let v=m.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function h(m){let v=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,y=g.count>=65535?Tr:wr,w=new y(Math.ceil(_/3)*6,1),T=w.array;if(v!==null){let f=v.array;x=v.version;for(let M=0,C=0;M<_;M+=3){let P=f[M+0],N=f[M+1],F=f[M+2];T[C++]=P,T[C++]=N,T[C++]=N,T[C++]=F,T[C++]=F,T[C++]=P}}else{x=g.version;for(let f=0,M=0;f<_;f+=3){let C=f+0,P=f+1,N=f+2;T[M++]=C,T[M++]=P,T[M++]=P,T[M++]=N,T[M++]=N,T[M++]=C}}w.version=x;let S=r.get(m);S&&t.remove(S),r.set(m,w)}function u(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&h(m)}else h(m);return r.get(m)}function p(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:d,getWireframeAttribute:u,dispose:p}}function Vg(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){i.drawElements(n,u,r,h*a),e.update(u,n,1)}function c(h,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,h*a,p),e.update(u,n,p))}function d(h,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,p);let v=0;for(let g=0;g<p;g++)v+=u[g];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Gg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:se("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Wg(i,t,e){let n=new WeakMap,s=new he;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,u=n.get(o);if(u===void 0||u.count!==h){let C=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),v===!0&&(y=3);let w=o.attributes.position.count*y,T=1;w>t.maxTextureSize&&(T=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let S=new Float32Array(w*T*4*h),f=new Sr(S,w,T,h);f.type=En,f.needsUpdate=!0;let M=y*4;for(let P=0;P<h;P++){let N=g[P],F=x[P],I=_[P],O=w*T*4*P;for(let q=0;q<N.count;q++){let nt=q*M;p===!0&&(s.fromBufferAttribute(N,q),S[O+nt+0]=s.x,S[O+nt+1]=s.y,S[O+nt+2]=s.z,S[O+nt+3]=0),m===!0&&(s.fromBufferAttribute(F,q),S[O+nt+4]=s.x,S[O+nt+5]=s.y,S[O+nt+6]=s.z,S[O+nt+7]=0),v===!0&&(s.fromBufferAttribute(I,q),S[O+nt+8]=s.x,S[O+nt+9]=s.y,S[O+nt+10]=s.z,S[O+nt+11]=I.itemSize===4?s.w:1)}}u={count:h,texture:f,size:new Dt(w,T)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Xg(i,t,e,n,s){let r=new WeakMap;function a(c){let d=s.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==d&&(t.update(u),r.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return u}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var qg={[wc]:"LINEAR_TONE_MAPPING",[Tc]:"REINHARD_TONE_MAPPING",[Ec]:"CINEON_TONE_MAPPING",[Ac]:"ACES_FILMIC_TONE_MAPPING",[Cc]:"AGX_TONE_MAPPING",[Pc]:"NEUTRAL_TONE_MAPPING",[Rc]:"CUSTOM_TONE_MAPPING"};function Yg(i,t,e,n,s,r){let a=new en(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new Ne;d.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let h=new uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ae(d,h),p=new To(-1,1,1,-1,0,1),m=null,v=null,g=!1,x,_=null,y=[],w=!1,T=performance.now();this.setSize=function(S,f){a.setSize(S,f),o!==null&&o.setSize(S,f),l!==null&&l.setSize(S,f);for(let M=0;M<y.length;M++){let C=y[M];C.setSize&&C.setSize(S,f)}},this.setEffects=function(S){y=S,w=y.length>0&&y[0].isRenderPass===!0;let f=a.width,M=a.height;y.length>0&&o===null&&(o=new en(f,M,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new en(f,M,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&y.some(P=>P.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Ei(f,M),r===!0&&(c.format=di,c.type=gs)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let P=0;P<y.length;P++){let N=y[P];N.setSize&&N.setSize(f,M),C&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,f){if(g||S.toneMapping===Ln&&y.length===0)return!1;if(_=f,f!==null){let M=f.width,C=f.height;(a.width!==M||a.height!==C)&&this.setSize(M,C)}return w===!1&&S.setRenderTarget(a),x=S.toneMapping,S.toneMapping=Ln,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=x,g=!0;let f=performance.now(),M=(f-T)/1e3;T=f;let C=a,P=o;for(let N=0;N<y.length;N++){let F=y[N];F.enabled!==!1&&(F.render(S,P,C,M),F.needsSwap!==!1&&(C=P,P=P===o?l:o))}if(m!==S.outputColorSpace||v!==S.toneMapping){m=S.outputColorSpace,v=S.toneMapping,h.defines={},be.getTransfer(m)===Re&&(h.defines.SRGB_TRANSFER="");let N=qg[v];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(_),S.render(u,p),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}var Ld=new dn,Nd=new Ei(1,1),Dd=new Cr(1),Ud=new Sr,Fd=new Gs,Od=new Rr,ud=[],dd=[],fd=new Float32Array(16),pd=new Float32Array(9),md=new Float32Array(4);function er(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ud[s];if(r===void 0&&(r=new Float32Array(s),ud[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ml(i,t){let e=dd[t];e===void 0&&(e=new Int32Array(t),dd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function jg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Je(e,n))return;md.set(n),i.uniformMatrix2fv(this.addr,!1,md),Ze(e,n)}}function Qg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Je(e,n))return;pd.set(n),i.uniformMatrix3fv(this.addr,!1,pd),Ze(e,n)}}function tx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Je(e,n))return;fd.set(n),i.uniformMatrix4fv(this.addr,!1,fd),Ze(e,n)}}function ex(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function rx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function Sl(i){return i.version===0&&(i.compareFunction=Gc,i.needsUpdate=!0),i}function cx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Sl(Nd):r=Ld,e.setTexture2D(t||r,s)}function hx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Fd,s)}function ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Sl(Dd):r=Od,e.setTextureCube(t||r,s)}function dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ud,s)}function fx(i){switch(i){case 5126:return Jg;case 35664:return Zg;case 35665:return Kg;case 35666:return $g;case 35674:return jg;case 35675:return Qg;case 35676:return tx;case 5124:case 35670:return ex;case 35667:case 35671:return nx;case 35668:case 35672:return ix;case 35669:case 35673:return sx;case 5125:return rx;case 36294:return ax;case 36295:return ox;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return dx}}function px(i,t){i.uniform1fv(this.addr,t)}function mx(i,t){let e=er(t,this.size,2);i.uniform2fv(this.addr,e)}function gx(i,t){let e=er(t,this.size,3);i.uniform3fv(this.addr,e)}function xx(i,t){let e=er(t,this.size,4);i.uniform4fv(this.addr,e)}function vx(i,t){let e=er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _x(i,t){let e=er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yx(i,t){let e=er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Mx(i,t){i.uniform1iv(this.addr,t)}function Sx(i,t){i.uniform2iv(this.addr,t)}function bx(i,t){i.uniform3iv(this.addr,t)}function wx(i,t){i.uniform4iv(this.addr,t)}function Tx(i,t){i.uniform1uiv(this.addr,t)}function Ex(i,t){i.uniform2uiv(this.addr,t)}function Ax(i,t){i.uniform3uiv(this.addr,t)}function Rx(i,t){i.uniform4uiv(this.addr,t)}function Cx(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Sl(Nd):a=Ld;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Px(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Fd,r[a])}function Ix(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Sl(Dd):a=Od;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Lx(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ud,r[a])}function Nx(i){switch(i){case 5126:return px;case 35664:return mx;case 35665:return gx;case 35666:return xx;case 35674:return vx;case 35675:return _x;case 35676:return yx;case 5124:case 35670:return Mx;case 35667:case 35671:return Sx;case 35668:case 35672:return bx;case 35669:case 35673:return wx;case 5125:return Tx;case 36294:return Ex;case 36295:return Ax;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Lx}}var ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fx(e.type)}},oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nx(e.type)}},lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ih=/(\w+)(\])?(\[|\.)?/g;function gd(i,t){i.seq.push(t),i.map[t.id]=t}function Dx(i,t,e){let n=i.name,s=n.length;for(ih.lastIndex=0;;){let r=ih.exec(n),a=ih.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){gd(e,c===void 0?new ah(o,i,t):new oh(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new lh(o),gd(e,h)),e=h}}}var Qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Dx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function xd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ux=37297,Fx=0;function Ox(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var vd=new le;function kx(i){be._getMatrix(vd,be.workingColorSpace,i);let t=`mat3( ${vd.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case _r:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _d(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ox(i.getShaderSource(t),o)}else return r}function Bx(i,t){let e=kx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zx={[wc]:"Linear",[Tc]:"Reinhard",[Ec]:"Cineon",[Ac]:"ACESFilmic",[Cc]:"AgX",[Pc]:"Neutral",[Rc]:"Custom"};function Hx(i,t){let e=zx[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gl=new J;function Vx(){be.getLuminanceCoefficients(gl);let i=gl.x.toFixed(4),t=gl.y.toFixed(4),e=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function Wx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ea(i){return i!==""}function yd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Md(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(i){return i.replace(qx,Yx)}function Yx(i,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ch(e)}var Jx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(i){return i.replace(Jx,Zx)}function Zx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bd(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Kx={[Wr]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function $x(i){return Kx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jx={[Yi]:"ENVMAP_MODE_REFRACTION"};function Qx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tv={[bc]:"ENVMAP_BLENDING_MULTIPLY",[Fu]:"ENVMAP_BLENDING_MIX",[Ou]:"ENVMAP_BLENDING_ADD"};function ev(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":tv[i.combine]||"ENVMAP_BLENDING_NONE"}function nv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=$x(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Qx(e),h=ev(e),u=Gx(e),p=Wx(r),m=s.createProgram(),v,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ea).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ea).join(`
`),g.length>0&&(g+=`
`)):(v=[bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),g=[bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?xe.tonemapping_pars_fragment:"",e.toneMapping!==Ln?Hx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,Bx("linearToOutputTexel",e.outputColorSpace),Vx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ea).join(`
`)),a=ch(a),a=yd(a,e),a=Md(a,e),o=ch(o),o=yd(o,e),o=Md(o,e),a=Sd(a),o=Sd(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+v+a,y=x+g+o,w=xd(s,s.VERTEX_SHADER,_),T=xd(s,s.FRAGMENT_SHADER,y);s.attachShader(m,w),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(P){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(w)||"",I=s.getShaderInfoLog(T)||"",O=N.trim(),q=F.trim(),nt=I.trim(),tt=!0,et=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,w,T);else{let it=_d(s,w,"vertex"),pt=_d(s,T,"fragment");se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+it+`
`+pt)}else O!==""?ie("WebGLProgram: Program Info Log:",O):(q===""||nt==="")&&(et=!1);et&&(P.diagnostics={runnable:tt,programLog:O,vertexShader:{log:q,prefix:v},fragmentShader:{log:nt,prefix:g}})}s.deleteShader(w),s.deleteShader(T),f=new Qs(s,m),M=Xx(s,m)}let f;this.getUniforms=function(){return f===void 0&&S(this),f};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,Ux)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=T,this}var iv=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new uh(t),e.set(t,n)),n}},uh=class{constructor(t){this.id=iv++,this.code=t,this.usedTimes=0}};function sv(i){return i===fi||i===jr||i===Qr}function rv(i,t,e,n,s,r){let a=new Ws,o=new hh,l=new Set,c=[],d=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return l.add(f),f===0?"uv":`uv${f}`}function m(f,M,C,P,N,F){let I=P.fog,O=N.geometry,q=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?P.environment:null,nt=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,tt=t.get(f.envMap||q,nt),et=u[f.type],it=n.precision;f.precision!==null&&(it=n.getMaxPrecision(f.precision),it!==f.precision&&ie("WebGLProgram.getParameters:",f.precision,"not supported, using",it,"instead."));let pt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Pt=pt!==void 0?pt.length:0,Ot=0;O.morphAttributes.position!==void 0&&(Ot=1),O.morphAttributes.normal!==void 0&&(Ot=2),O.morphAttributes.color!==void 0&&(Ot=3);let Jt,ft,Tt,Vt;if(et){let Wt=mi[et];Jt=Wt.vertexShader,ft=Wt.fragmentShader}else{Jt=f.vertexShader,ft=f.fragmentShader;let Wt=o.getVertexShaderStage(f),me=o.getFragmentShaderStage(f);o.update(f,Wt,me),Tt=Wt.id,Vt=me.id}let Y=i.getRenderTarget(),R=i.state.buffers.depth.getReversed(),D=N.isInstancedMesh===!0,K=N.isBatchedMesh===!0,j=!!f.map,ct=!!f.matcap,ot=!!tt,z=ot&&tt.isPMREMTexture===!0,B=!!f.aoMap,W=!!f.lightMap,Q=!!f.bumpMap&&f.wireframe===!1,st=!!f.normalMap,_t=!!f.displacementMap,St=!!f.emissiveMap,mt=!!f.metalnessMap,At=!!f.roughnessMap,It=f.anisotropy>0,U=f.clearcoat>0,fe=f.diffuseRoughness>0,ce=f.dispersion>0,Z=f.retroreflectivity>0,H=f.iridescence>0,Lt=f.sheen>0,xt=f.transmission>0,vt=It&&!!f.anisotropyMap,E=U&&!!f.clearcoatMap,b=U&&!!f.clearcoatNormalMap,V=U&&!!f.clearcoatRoughnessMap,yt=fe&&!!f.diffuseRoughnessMap,$=H&&!!f.iridescenceMap,wt=H&&!!f.iridescenceThicknessMap,Et=Lt&&!!f.sheenColorMap,ht=Lt&&!!f.sheenRoughnessMap,dt=!!f.specularMap,Rt=!!f.specularColorMap,kt=!!f.specularIntensityMap,k=xt&&!!f.transmissionMap,gt=xt&&!!f.thicknessMap,bt=!!f.gradientMap,Nt=!!f.alphaMap,Ht=f.alphaTest>0,Gt=!!f.alphaHash,re=!!f.extensions,Ct=Ln;f.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ct=i.toneMapping);let pe=z?tt.isCompressedCubeTexture?tt.image[0].mipmaps:tt.mipmaps:null,jt={shaderID:et,shaderType:f.type,shaderName:f.name,vertexShader:Jt,fragmentShader:ft,defines:f.defines,customVertexShaderID:Tt,customFragmentShaderID:Vt,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:it,batching:K,batchingColor:K&&N._colorsTexture!==null,instancing:D,instancingColor:D&&N.instanceColor!==null,instancingMorph:D&&N.morphTexture!==null,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:j,matcap:ct,envMap:ot,envMapMode:ot&&tt.mapping,envMapPMREM:z,envMapMaxLod:z?pe.length-1:null,envMapSize:z?pe[0].width:null,aoMap:B,lightMap:W,bumpMap:Q,normalMap:st,displacementMap:_t,emissiveMap:St,normalMapObjectSpace:st&&f.normalMapType===Hu,normalMapTangentSpace:st&&f.normalMapType===zc,packedNormalMap:st&&f.normalMapType===zc&&sv(f.normalMap.format),metalnessMap:mt,roughnessMap:At,anisotropy:It,anisotropyMap:vt,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:fe,diffuseRoughnessMap:yt,dispersion:ce,retroreflection:Z,iridescence:H,iridescenceMap:$,iridescenceThicknessMap:wt,sheen:Lt,sheenColorMap:Et,sheenRoughnessMap:ht,specularMap:dt,specularColorMap:Rt,specularIntensityMap:kt,transmission:xt,transmissionMap:k,thicknessMap:gt,gradientMap:bt,opaque:f.transparent===!1&&f.blending===ui&&f.alphaToCoverage===!1,alphaMap:Nt,alphaTest:Ht,alphaHash:Gt,combine:f.combine,mapUv:j&&p(f.map.channel),aoMapUv:B&&p(f.aoMap.channel),lightMapUv:W&&p(f.lightMap.channel),bumpMapUv:Q&&p(f.bumpMap.channel),normalMapUv:st&&p(f.normalMap.channel),displacementMapUv:_t&&p(f.displacementMap.channel),emissiveMapUv:St&&p(f.emissiveMap.channel),metalnessMapUv:mt&&p(f.metalnessMap.channel),roughnessMapUv:At&&p(f.roughnessMap.channel),anisotropyMapUv:vt&&p(f.anisotropyMap.channel),clearcoatMapUv:E&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:$&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:ht&&p(f.sheenRoughnessMap.channel),specularMapUv:dt&&p(f.specularMap.channel),specularColorMapUv:Rt&&p(f.specularColorMap.channel),specularIntensityMapUv:kt&&p(f.specularIntensityMap.channel),transmissionMapUv:k&&p(f.transmissionMap.channel),thicknessMapUv:gt&&p(f.thicknessMap.channel),alphaMapUv:Nt&&p(f.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(st||It),vertexNormals:!!O.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(j||Nt),fog:!!I,useFog:f.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||O.attributes.normal===void 0&&st===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:R,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:Ot,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Wt=>Wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ct,decodeVideoTexture:j&&f.map.isVideoTexture===!0&&be.getTransfer(f.map.colorSpace)===Re,decodeVideoTextureEmissive:St&&f.emissiveMap.isVideoTexture===!0&&be.getTransfer(f.emissiveMap.colorSpace)===Re,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===He,flipSided:f.side===$e,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:re&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&f.extensions.multiDraw===!0||K)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function v(f){let M=[];if(f.shaderID?M.push(f.shaderID):(M.push(f.customVertexShaderID),M.push(f.customFragmentShaderID)),f.defines!==void 0)for(let C in f.defines)M.push(C),M.push(f.defines[C]);return f.isRawShaderMaterial===!1&&(g(M,f),x(M,f)),M.push(f.customProgramCacheKey),M.join()}function g(f,M){f.push(M.precision),f.push(M.outputColorSpace),f.push(M.envMapMode),f.push(M.envMapPMREM),f.push(M.envMapMaxLod),f.push(M.envMapSize),f.push(M.mapUv),f.push(M.alphaMapUv),f.push(M.lightMapUv),f.push(M.aoMapUv),f.push(M.bumpMapUv),f.push(M.normalMapUv),f.push(M.displacementMapUv),f.push(M.emissiveMapUv),f.push(M.metalnessMapUv),f.push(M.roughnessMapUv),f.push(M.anisotropyMapUv),f.push(M.clearcoatMapUv),f.push(M.clearcoatNormalMapUv),f.push(M.clearcoatRoughnessMapUv),f.push(M.diffuseRoughnessMapUv),f.push(M.iridescenceMapUv),f.push(M.iridescenceThicknessMapUv),f.push(M.sheenColorMapUv),f.push(M.sheenRoughnessMapUv),f.push(M.specularMapUv),f.push(M.specularColorMapUv),f.push(M.specularIntensityMapUv),f.push(M.transmissionMapUv),f.push(M.thicknessMapUv),f.push(M.combine),f.push(M.fogExp2),f.push(M.sizeAttenuation),f.push(M.morphTargetsCount),f.push(M.numSunLights),f.push(M.numDirLights),f.push(M.numPointLights),f.push(M.numSpotLights),f.push(M.numSpotLightMaps),f.push(M.numHemiLights),f.push(M.numRectAreaLights),f.push(M.numSunLightShadows),f.push(M.numDirLightShadows),f.push(M.numPointLightShadows),f.push(M.numSpotLightShadows),f.push(M.numSpotLightShadowsWithMaps),f.push(M.numLightProbeGrids),f.push(M.shadowMapType),f.push(M.toneMapping),f.push(M.numClippingPlanes),f.push(M.numClipIntersection),f.push(M.depthPacking)}function x(f,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function _(f){let M=u[f.type],C;if(M){let P=mi[M];C=sd.clone(P.uniforms)}else C=f.uniforms;return C}function y(f,M){let C=d.get(M);return C!==void 0?++C.usedTimes:(C=new nv(i,M,f,s),c.push(C),d.set(M,C)),C}function w(f){if(--f.usedTimes===0){let M=c.indexOf(f);c[M]=c[c.length-1],c.pop(),d.delete(f.cacheKey),f.destroy()}}function T(f){o.remove(f)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:w,releaseShaderCache:T,programs:c,dispose:S}}function av(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ov(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function wd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Td(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,m,v,g,x){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:p,material:m,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:x},i[t]=_):(_.id=u.id,_.object=u,_.geometry=p,_.material=m,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=g,_.group=x),t++,_}function l(u,p,m,v,g,x,_){_.reversedDepth===!0&&(g=-g);let y=o(u,p,m,v,g,x);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):e.push(y)}function c(u,p,m,v,g,x){let _=o(u,p,m,v,g,x);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function d(u,p){e.length>1&&e.sort(u||ov),n.length>1&&n.sort(p||wd),s.length>1&&s.sort(p||wd)}function h(){for(let u=t,p=i.length;u<p;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:d}}function lv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Td,i.set(n,[a])):s>=r.length?(a=new Td,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function cv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new J,color:new Me};break;case"SpotLight":e={position:new J,direction:new J,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new Me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":e={color:new Me,position:new J,halfWidth:new J,halfHeight:new J};break}return i[t.id]=e,e}}}function hv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var uv=0;function dv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fv(i){let t=new cv,e=hv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,r=new ge,a=new ge;function o(c){let d=0,h=0,u=0,p=0,m=0,v=0,g=0,x=0,_=0,y=0,w=0,T=0,S=0,f=0,M=0,C=0;c.sort(dv);for(let N=0,F=c.length;N<F;N++){let I=c[N],O=I.color,q=I.intensity,nt=I.distance,tt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===fi?tt=I.shadow.map.texture:tt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=O.r*q,h+=O.g*q,u+=O.b*q;else if(I.isSunLight){let et=t.get(I);if(et.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let it=I.shadow,pt=e.get(I);pt.shadowIntensity=it.intensity,pt.shadowBias=it.bias,pt.shadowNormalBias=it.normalBias,pt.shadowRadius=it.radius,pt.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),n.sunShadow[m]=pt,n.sunShadowMap[m]=tt;let Pt=it.getViewportCount();for(let Ot=0;Ot<Pt;Ot++)n.sunShadowMatrix[v+Ot]=it.getMatrix(Ot),n.sunShadowCascade[v+Ot]=it._cascadeData[Ot];v+=Pt,m++}n.sun[p]=et,p++}else if(I.isDirectionalLight){let et=t.get(I);if(et.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let it=I.shadow,pt=e.get(I);pt.shadowIntensity=it.intensity,pt.shadowBias=it.bias,pt.shadowNormalBias=it.normalBias,pt.shadowRadius=it.radius,pt.shadowMapSize=it.mapSize,n.directionalShadow[g]=pt,n.directionalShadowMap[g]=tt,n.directionalShadowMatrix[g]=I.shadow.matrix,T++}n.directional[g]=et,g++}else if(I.isSpotLight){let et=t.get(I);et.position.setFromMatrixPosition(I.matrixWorld),et.color.copy(O).multiplyScalar(q),et.distance=nt,et.coneCos=Math.cos(I.angle),et.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),et.decay=I.decay,n.spot[_]=et;let it=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,it.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[_]=it.matrix,I.castShadow){let pt=e.get(I);pt.shadowIntensity=it.intensity,pt.shadowBias=it.bias,pt.shadowNormalBias=it.normalBias,pt.shadowRadius=it.radius,pt.shadowMapSize=it.mapSize,n.spotShadow[_]=pt,n.spotShadowMap[_]=tt,f++}_++}else if(I.isRectAreaLight){let et=t.get(I);et.color.copy(O).multiplyScalar(q),et.halfWidth.set(I.width*.5,0,0),et.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=et,y++}else if(I.isPointLight){let et=t.get(I);if(et.color.copy(I.color).multiplyScalar(I.intensity),et.distance=I.distance,et.decay=I.decay,I.castShadow){let it=I.shadow,pt=e.get(I);pt.shadowIntensity=it.intensity,pt.shadowBias=it.bias,pt.shadowNormalBias=it.normalBias,pt.shadowRadius=it.radius,pt.shadowMapSize=it.mapSize,pt.shadowCameraNear=it.camera.near,pt.shadowCameraFar=it.camera.far,n.pointShadow[x]=pt,n.pointShadowMap[x]=tt,n.pointShadowMatrix[x]=I.shadow.matrix,S++}n.point[x]=et,x++}else if(I.isHemisphereLight){let et=t.get(I);et.skyColor.copy(I.color).multiplyScalar(q),et.groundColor.copy(I.groundColor).multiplyScalar(q),n.hemi[w]=et,w++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xt.LTC_FLOAT_1,n.rectAreaLTC2=Xt.LTC_FLOAT_2):(n.rectAreaLTC1=Xt.LTC_HALF_1,n.rectAreaLTC2=Xt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;let P=n.hash;(P.sunLength!==p||P.directionalLength!==g||P.pointLength!==x||P.spotLength!==_||P.rectAreaLength!==y||P.hemiLength!==w||P.numSunShadows!==m||P.numDirectionalShadows!==T||P.numPointShadows!==S||P.numSpotShadows!==f||P.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=g,n.spot.length=_,n.rectArea.length=y,n.point.length=x,n.hemi.length=w,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,P.sunLength=p,P.directionalLength=g,P.pointLength=x,P.spotLength=_,P.rectAreaLength=y,P.hemiLength=w,P.numSunShadows=m,P.numDirectionalShadows=T,P.numPointShadows=S,P.numSpotShadows=f,P.numSpotMaps=M,n.version=uv++)}function l(c,d){let h=0,u=0,p=0,m=0,v=0,g=0,x=d.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let w=c[_];if(w.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(x),h++}else if(w.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),u++}else if(w.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),m++}else if(w.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(x),a.identity(),r.copy(w.matrixWorld),r.premultiply(x),a.extractRotation(r),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(x),p++}else if(w.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function Ed(i){let t=new fv(i),e=[],n=[],s=[];function r(h){d.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){t.setupView(e,h)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function pv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ed(i),t.set(s,[o])):r>=a.length?(o=new Ed(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gv=`uniform sampler2D shadow_pass;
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
}`,xv=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],vv=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Ad=new ge,ta=new J,sh=new J;function _v(i,t,e){let n=new cs,s=new Dt,r=new Dt,a=new he,o=new fo,l=new po,c={},d=e.maxTextureSize,h={[hi]:$e,[$e]:hi,[He]:He},u=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:mv,fragmentShader:gv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ne;m.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ae(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wr;let x=this.type;this.render=function(S,f,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===_u&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wr);let C=i.getRenderTarget(),P=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ps),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let I=x!==this.type;I&&f.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(q=>q.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,q=S.length;O<q;O++){let nt=S[O],tt=nt.shadow;if(tt===void 0){ie("WebGLShadowMap:",nt,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let et=tt.getFrameExtents();s.multiply(et),r.copy(tt.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/et.x),s.x=r.x*et.x,tt.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/et.y),s.y=r.y*et.y,tt.mapSize.y=r.y));let it=i.state.buffers.depth.getReversed();if(tt.camera._reversedDepth=it,tt.map===null||I===!0){if(tt.map!==null&&(tt.map.depthTexture!==null&&(tt.map.depthTexture.dispose(),tt.map.depthTexture=null),tt.map.dispose()),this.type===$s){if(nt.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}tt.map=new en(s.x,s.y,{format:fi,type:Kn,minFilter:Ge,magFilter:Ge,generateMipmaps:!1}),tt.map.texture.name=nt.name+".shadowMap",tt.map.depthTexture=new Ei(s.x,s.y,En),tt.map.depthTexture.name=nt.name+".shadowMapDepth",tt.map.depthTexture.format=si,tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=ze,tt.map.depthTexture.magFilter=ze}else nt.isPointLight?(tt.map=new na(s.x),tt.map.depthTexture=new Cr(s.x,Zn)):(tt.map=new en(s.x,s.y),tt.map.depthTexture=new Ei(s.x,s.y,Zn)),tt.map.depthTexture.name=nt.name+".shadowMap",tt.map.depthTexture.format=si,this.type===Wr?(tt.map.depthTexture.compareFunction=it?Vc:Hc,tt.map.depthTexture.minFilter=Ge,tt.map.depthTexture.magFilter=Ge):(tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=ze,tt.map.depthTexture.magFilter=ze);tt.camera.updateProjectionMatrix()}tt.map.isWebGLCubeRenderTarget!==!0&&(tt.map.width!==s.x||tt.map.height!==s.y)&&tt.map.setSize(s.x,s.y);let pt=tt.map.isWebGLCubeRenderTarget?6:tt.getViewportCount();nt.isPointLight!==!0&&tt.updateMatrices(nt,M);let Pt=(tt.camera.layers.mask&4294967294)!==0?tt.camera.layers:M.layers;for(let Ot=0;Ot<pt;Ot++){let Jt=tt.getCamera(Ot);if(nt.isPointLight){let ft=tt.camera,Tt=tt.matrix,Vt=nt.distance||ft.far;Vt!==ft.far&&(ft.far=Vt,ft.updateProjectionMatrix()),ta.setFromMatrixPosition(nt.matrixWorld),ft.position.copy(ta),sh.copy(ft.position),sh.add(xv[Ot]),ft.up.copy(vv[Ot]),ft.lookAt(sh),ft.updateMatrixWorld(),Tt.makeTranslation(-ta.x,-ta.y,-ta.z),Ad.multiplyMatrices(ft.projectionMatrix,ft.matrixWorldInverse),tt._frustum.setFromProjectionMatrix(Ad,ft.coordinateSystem,ft.reversedDepth)}if(tt.map.isWebGLCubeRenderTarget)i.setRenderTarget(tt.map,Ot),i.clear();else{Ot===0&&(i.setRenderTarget(tt.map),i.clear());let ft=tt.getViewport(Ot);a.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),F.viewport(a)}n=tt.getFrustum(Ot),w(f,M,Jt,nt,Pt,this.type)}tt.isPointLightShadow!==!0&&this.type===$s&&_(tt,M),tt.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(C,P,N)};function _(S,f){let M=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new en(s.x,s.y,{format:fi,type:Kn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(f,null,M,u,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(f,null,M,p,v,null)}function y(S,f,M,C){let P=null,N=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)P=N;else if(P=M.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let F=P.uuid,I=f.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let q=O[I];q===void 0&&(q=P.clone(),O[I]=q,f.addEventListener("dispose",T)),P=q}if(P.visible=f.visible,P.wireframe=f.wireframe,C===$s?P.side=f.shadowSide!==null?f.shadowSide:f.side:P.side=f.shadowSide!==null?f.shadowSide:h[f.side],P.alphaMap=f.alphaMap,P.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,P.map=f.map,P.clipShadows=f.clipShadows,P.clippingPlanes=f.clippingPlanes,P.clipIntersection=f.clipIntersection,P.displacementMap=f.displacementMap,P.displacementScale=f.displacementScale,P.displacementBias=f.displacementBias,P.wireframeLinewidth=f.wireframeLinewidth,P.linewidth=f.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let F=i.properties.get(P);F.light=M}return P}function w(S,f,M,C,P,N){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===$s)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let O=t.update(S),q=S.material;if(Array.isArray(q)){let nt=O.groups;for(let tt=0,et=nt.length;tt<et;tt++){let it=nt[tt],pt=q[it.materialIndex];if(pt&&pt.visible){let Pt=y(S,pt,C,N);S.onBeforeShadow(i,S,f,M,O,Pt,it),i.renderBufferDirect(M,null,O,Pt,S,it),S.onAfterShadow(i,S,f,M,O,Pt,it)}}}else if(q.visible){let nt=y(S,q,C,N);S.onBeforeShadow(i,S,f,M,O,nt,null),i.renderBufferDirect(M,null,O,nt,S,null),S.onAfterShadow(i,S,f,M,O,nt,null)}}let I=S.children;for(let O=0,q=I.length;O<q;O++)w(I[O],f,M,C,P,N)}function T(S){S.target.removeEventListener("dispose",T);for(let M in c){let C=c[M],P=S.target.uuid;P in C&&(C[P].dispose(),delete C[P])}}}function yv(i,t){function e(){let k=!1,gt=new he,bt=null,Nt=new he(0,0,0,0);return{setMask:function(Ht){bt!==Ht&&!k&&(i.colorMask(Ht,Ht,Ht,Ht),bt=Ht)},setLocked:function(Ht){k=Ht},setClear:function(Ht,Gt,re,Ct,pe){pe===!0&&(Ht*=Ct,Gt*=Ct,re*=Ct),gt.set(Ht,Gt,re,Ct),Nt.equals(gt)===!1&&(i.clearColor(Ht,Gt,re,Ct),Nt.copy(gt))},reset:function(){k=!1,bt=null,Nt.set(-1,0,0,0)}}}function n(){let k=!1,gt=!1,bt=null,Nt=null,Ht=null;return{setReversed:function(Gt){if(gt!==Gt){let re=t.get("EXT_clip_control");Gt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),gt=Gt;let Ct=Ht;Ht=null,this.setClear(Ct)}},getReversed:function(){return gt},setTest:function(Gt){Gt?R(i.DEPTH_TEST):D(i.DEPTH_TEST)},setMask:function(Gt){bt!==Gt&&!k&&(i.depthMask(Gt),bt=Gt)},setFunc:function(Gt){if(gt&&(Gt=ju[Gt]),Nt!==Gt){switch(Gt){case Xa:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case Ja:i.depthFunc(i.EQUAL);break;case Za:i.depthFunc(i.GEQUAL);break;case Ka:i.depthFunc(i.GREATER);break;case $a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Nt=Gt}},setLocked:function(Gt){k=Gt},setClear:function(Gt){Ht!==Gt&&(Ht=Gt,gt&&(Gt=1-Gt),i.clearDepth(Gt))},reset:function(){k=!1,bt=null,Nt=null,Ht=null,gt=!1}}}function s(){let k=!1,gt=null,bt=null,Nt=null,Ht=null,Gt=null,re=null,Ct=null,pe=null;return{setTest:function(jt){k||(jt?R(i.STENCIL_TEST):D(i.STENCIL_TEST))},setMask:function(jt){gt!==jt&&!k&&(i.stencilMask(jt),gt=jt)},setFunc:function(jt,Wt,me){(bt!==jt||Nt!==Wt||Ht!==me)&&(i.stencilFunc(jt,Wt,me),bt=jt,Nt=Wt,Ht=me)},setOp:function(jt,Wt,me){(Gt!==jt||re!==Wt||Ct!==me)&&(i.stencilOp(jt,Wt,me),Gt=jt,re=Wt,Ct=me)},setLocked:function(jt){k=jt},setClear:function(jt){pe!==jt&&(i.clearStencil(jt),pe=jt)},reset:function(){k=!1,gt=null,bt=null,Nt=null,Ht=null,Gt=null,re=null,Ct=null,pe=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,d={},h={},u={},p=new WeakMap,m=[],v=null,g=!1,x=null,_=null,y=null,w=null,T=null,S=null,f=null,M=new Me(0,0,0),C=0,P=!1,N=null,F=null,I=null,O=null,q=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,et=0,it=i.getParameter(i.VERSION);it.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(it)[1]),tt=et>=1):it.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),tt=et>=2);let pt=null,Pt={},Ot=i.getParameter(i.SCISSOR_BOX),Jt=i.getParameter(i.VIEWPORT),ft=new he().fromArray(Ot),Tt=new he().fromArray(Jt);function Vt(k,gt,bt,Nt){let Ht=new Uint8Array(4),Gt=i.createTexture();i.bindTexture(k,Gt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let re=0;re<bt;re++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,Nt,0,i.RGBA,i.UNSIGNED_BYTE,Ht):i.texImage2D(gt+re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ht);return Gt}let Y={};Y[i.TEXTURE_2D]=Vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),R(i.DEPTH_TEST),a.setFunc(zs),st(!1),_t(_c),R(i.CULL_FACE),W(ps);function R(k){d[k]!==!0&&(i.enable(k),d[k]=!0)}function D(k){d[k]!==!1&&(i.disable(k),d[k]=!1)}function K(k,gt){return k===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===gt&&u[i.READ_FRAMEBUFFER]===gt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,gt),u[i.DRAW_FRAMEBUFFER]=gt,u[i.READ_FRAMEBUFFER]=gt,!0):u[k]===gt?!1:(i.bindFramebuffer(k,gt),u[k]=gt,!0)}function j(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),u[k]||null}function ct(k,gt){let bt=m,Nt=!1;if(k){bt=p.get(gt),bt===void 0&&(bt=[],p.set(gt,bt));let Ht=k.textures;if(bt.length!==Ht.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let Gt=0,re=Ht.length;Gt<re;Gt++)bt[Gt]=i.COLOR_ATTACHMENT0+Gt;bt.length=Ht.length,Nt=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,Nt=!0);Nt&&i.drawBuffers(bt)}function ot(k){return v!==k?(i.useProgram(k),v=k,!0):!1}let z={[Ci]:i.FUNC_ADD,[yu]:i.FUNC_SUBTRACT,[Mu]:i.FUNC_REVERSE_SUBTRACT};z[Su]=i.MIN,z[bu]=i.MAX;let B={[wu]:i.ZERO,[Co]:i.ONE,[Tu]:i.SRC_COLOR,[Sc]:i.SRC_ALPHA,[Iu]:i.SRC_ALPHA_SATURATE,[Cu]:i.DST_COLOR,[Au]:i.DST_ALPHA,[Eu]:i.ONE_MINUS_SRC_COLOR,[Xr]:i.ONE_MINUS_SRC_ALPHA,[Pu]:i.ONE_MINUS_DST_COLOR,[Ru]:i.ONE_MINUS_DST_ALPHA,[Lu]:i.CONSTANT_COLOR,[Nu]:i.ONE_MINUS_CONSTANT_COLOR,[Du]:i.CONSTANT_ALPHA,[Uu]:i.ONE_MINUS_CONSTANT_ALPHA};function W(k,gt,bt,Nt,Ht,Gt,re,Ct,pe,jt){if(k===ps){g===!0&&(D(i.BLEND),g=!1);return}if(g===!1&&(R(i.BLEND),g=!0),k!==Ro){if(k!==x||jt!==P){if((_!==Ci||T!==Ci)&&(i.blendEquation(i.FUNC_ADD),_=Ci,T=Ci),jt)switch(k){case ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ms:i.blendFunc(i.ONE,i.ONE);break;case yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:se("WebGLState: Invalid blending: ",k);break}else switch(k){case ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yc:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",k);break}y=null,w=null,S=null,f=null,M.set(0,0,0),C=0,x=k,P=jt}return}Ht=Ht||gt,Gt=Gt||bt,re=re||Nt,(gt!==_||Ht!==T)&&(i.blendEquationSeparate(z[gt],z[Ht]),_=gt,T=Ht),(bt!==y||Nt!==w||Gt!==S||re!==f)&&(i.blendFuncSeparate(B[bt],B[Nt],B[Gt],B[re]),y=bt,w=Nt,S=Gt,f=re),(Ct.equals(M)===!1||pe!==C)&&(i.blendColor(Ct.r,Ct.g,Ct.b,pe),M.copy(Ct),C=pe),x=k,P=!1}function Q(k,gt){k.side===He?D(i.CULL_FACE):R(i.CULL_FACE);let bt=k.side===$e;gt&&(bt=!bt),st(bt),k.blending===ui&&k.transparent===!1?W(ps):W(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Nt=k.stencilWrite;o.setTest(Nt),Nt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),mt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?R(i.SAMPLE_ALPHA_TO_COVERAGE):D(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(k){N!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),N=k)}function _t(k){k!==xu?(R(i.CULL_FACE),k!==F&&(k===_c?i.cullFace(i.BACK):k===vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):D(i.CULL_FACE),F=k}function St(k){k!==I&&(tt&&i.lineWidth(k),I=k)}function mt(k,gt,bt){k?(R(i.POLYGON_OFFSET_FILL),(O!==gt||q!==bt)&&(O=gt,q=bt,a.getReversed()&&(gt=-gt,bt=-bt),i.polygonOffset(gt,bt))):D(i.POLYGON_OFFSET_FILL)}function At(k){k?R(i.SCISSOR_TEST):D(i.SCISSOR_TEST)}function It(k){k===void 0&&(k=i.TEXTURE0+nt-1),pt!==k&&(i.activeTexture(k),pt=k)}function U(k,gt,bt){bt===void 0&&(pt===null?bt=i.TEXTURE0+nt-1:bt=pt);let Nt=Pt[bt];Nt===void 0&&(Nt={type:void 0,texture:void 0},Pt[bt]=Nt),(Nt.type!==k||Nt.texture!==gt)&&(pt!==bt&&(i.activeTexture(bt),pt=bt),i.bindTexture(k,gt||Y[k]),Nt.type=k,Nt.texture=gt)}function fe(){let k=Pt[pt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ce(){try{i.compressedTexImage2D(...arguments)}catch(k){se("WebGLState:",k)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(k){se("WebGLState:",k)}}function H(){try{i.texSubImage2D(...arguments)}catch(k){se("WebGLState:",k)}}function Lt(){try{i.texSubImage3D(...arguments)}catch(k){se("WebGLState:",k)}}function xt(){try{i.compressedTexSubImage2D(...arguments)}catch(k){se("WebGLState:",k)}}function vt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){se("WebGLState:",k)}}function E(){try{i.texStorage2D(...arguments)}catch(k){se("WebGLState:",k)}}function b(){try{i.texStorage3D(...arguments)}catch(k){se("WebGLState:",k)}}function V(){try{i.texImage2D(...arguments)}catch(k){se("WebGLState:",k)}}function yt(){try{i.texImage3D(...arguments)}catch(k){se("WebGLState:",k)}}function $(k){return h[k]!==void 0?h[k]:i.getParameter(k)}function wt(k,gt){h[k]!==gt&&(i.pixelStorei(k,gt),h[k]=gt)}function Et(k){ft.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ft.copy(k))}function ht(k){Tt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Tt.copy(k))}function dt(k,gt){let bt=c.get(gt);bt===void 0&&(bt=new WeakMap,c.set(gt,bt));let Nt=bt.get(k);Nt===void 0&&(Nt=i.getUniformBlockIndex(gt,k.name),i.uniformBlockBinding(gt,Nt,Nt),bt.set(k,Nt))}function Rt(k,gt,bt){let Ht=c.get(gt).get(k);l[Ht]!==bt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ht,bt),l[Ht]=bt)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},pt=null,Pt={},u={},l={},p=new WeakMap,m=[],v=null,g=!1,x=null,_=null,y=null,w=null,T=null,S=null,f=null,M=new Me(0,0,0),C=0,P=!1,N=null,F=null,I=null,O=null,q=null,ft.set(0,0,i.canvas.width,i.canvas.height),Tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:R,disable:D,bindFramebuffer:K,getBoundFramebuffer:j,drawBuffers:ct,useProgram:ot,setBlending:W,setMaterial:Q,setFlipSided:st,setCullFace:_t,setLineWidth:St,setPolygonOffset:mt,setScissorTest:At,activeTexture:It,bindTexture:U,unbindTexture:fe,compressedTexImage2D:ce,compressedTexImage3D:Z,texImage2D:V,texImage3D:yt,pixelStorei:wt,getParameter:$,updateUBOMapping:dt,uniformBlockBinding:Rt,texStorage2D:E,texStorage3D:b,texSubImage2D:H,texSubImage3D:Lt,compressedTexSubImage2D:xt,compressedTexSubImage3D:vt,scissor:Et,viewport:ht,reset:kt}}function Mv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,d=new WeakMap,h=new Set,u,p=new WeakMap,m=new Set,v=new FinalizationRegistry(E=>m.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,b){return g?new OffscreenCanvas(E,b):Mr("canvas")}function _(E,b,V){let yt=1,$=vt(E);if(($.width>V||$.height>V)&&(yt=V/Math.max($.width,$.height)),yt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let wt=Math.floor(yt*$.width),Et=Math.floor(yt*$.height);u===void 0&&(u=x(wt,Et));let ht=b?x(wt,Et):u;return ht.width=wt,ht.height=Et,ht.getContext("2d").drawImage(E,0,0,wt,Et),ie("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+wt+"x"+Et+")."),ht}else return"data"in E&&ie("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),E;return E}function y(E){return E.type===En&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function w(E){i.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,b,V,yt,$,wt=!1){if(E!==null){if(i[E]!==void 0)return i[E];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Et;yt&&(Et=t.get("EXT_texture_norm16"),Et||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=b;if(b===i.RED&&(V===i.FLOAT&&(ht=i.R32F),V===i.HALF_FLOAT&&(ht=i.R16F),V===i.UNSIGNED_BYTE&&(ht=i.R8),V===i.UNSIGNED_SHORT&&Et&&(ht=Et.R16_EXT),V===i.SHORT&&Et&&(ht=Et.R16_SNORM_EXT)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ht=i.R8UI),V===i.UNSIGNED_SHORT&&(ht=i.R16UI),V===i.UNSIGNED_INT&&(ht=i.R32UI),V===i.BYTE&&(ht=i.R8I),V===i.SHORT&&(ht=i.R16I),V===i.INT&&(ht=i.R32I)),b===i.RG&&(V===i.FLOAT&&(ht=i.RG32F),V===i.HALF_FLOAT&&(ht=i.RG16F),V===i.UNSIGNED_BYTE&&(ht=i.RG8),V===i.UNSIGNED_SHORT&&Et&&(ht=Et.RG16_EXT),V===i.SHORT&&Et&&(ht=Et.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ht=i.RG8UI),V===i.UNSIGNED_SHORT&&(ht=i.RG16UI),V===i.UNSIGNED_INT&&(ht=i.RG32UI),V===i.BYTE&&(ht=i.RG8I),V===i.SHORT&&(ht=i.RG16I),V===i.INT&&(ht=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),V===i.UNSIGNED_INT&&(ht=i.RGB32UI),V===i.BYTE&&(ht=i.RGB8I),V===i.SHORT&&(ht=i.RGB16I),V===i.INT&&(ht=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),V===i.UNSIGNED_INT&&(ht=i.RGBA32UI),V===i.BYTE&&(ht=i.RGBA8I),V===i.SHORT&&(ht=i.RGBA16I),V===i.INT&&(ht=i.RGBA32I)),b===i.RGB&&(V===i.UNSIGNED_SHORT&&Et&&(ht=Et.RGB16_EXT),V===i.SHORT&&Et&&(ht=Et.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(ht=i.R11F_G11F_B10F)),b===i.RGBA){let dt=wt?_r:be.getTransfer($);V===i.FLOAT&&(ht=i.RGBA32F),V===i.HALF_FLOAT&&(ht=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ht=dt===Re?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&Et&&(ht=Et.RGBA16_EXT),V===i.SHORT&&Et&&(ht=Et.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function f(E,b){let V;return E?b===null||b===Zn||b===gs?V=i.DEPTH24_STENCIL8:b===En?V=i.DEPTH32F_STENCIL8:b===js&&(V=i.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Zn||b===gs?V=i.DEPTH_COMPONENT24:b===En?V=i.DEPTH_COMPONENT32F:b===js&&(V=i.DEPTH_COMPONENT16),V}function M(E,b){return y(E)===!0||E.isFramebufferTexture&&E.minFilter!==ze&&E.minFilter!==Ge?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function C(E){let b=new WeakRef(E);n.get(E).__ref=b,m.add(b),v.register(E,b,b)}function P(E){let b=n.get(E).__ref;b!==void 0&&(m.delete(b),v.unregister(b))}function N(E){I(E.target)}function F(E){O(E.target)}function I(E){E.removeEventListener("dispose",N),P(E),nt(E),E.isVideoTexture&&d.delete(E),E.isHTMLTexture&&h.delete(E)}function O(E){E.removeEventListener("dispose",F),P(E),et(E)}function q(){for(let E of m){let b=E.deref();b!==void 0&&(b.isRenderTarget===!0?O(b):I(b))}m.clear(),h.clear()}function nt(E){let b=n.get(E);if(b.__webglInit===void 0)return;let V=E.source,yt=p.get(V);if(yt){let $=yt[b.__cacheKey];$.usedTimes--,$.usedTimes===0&&tt(E),Object.keys(yt).length===0&&p.delete(V)}n.remove(E)}function tt(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let V=E.source,yt=p.get(V);delete yt[b.__cacheKey],a.memory.textures--}function et(E){let b=n.get(E);b.__depthDisposeCallback&&b.__depthDisposeCallback();let V=E.depthTexture;if(V&&V.renderTarget===E&&I(V),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let wt=0;wt<b.__webglFramebuffer[$].length;wt++)i.deleteFramebuffer(b.__webglFramebuffer[$][wt]);else i.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)i.deleteFramebuffer(b.__webglFramebuffer[$]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let yt=E.textures;for(let $=0,wt=yt.length;$<wt;$++){let Et=n.get(yt[$]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),a.memory.textures--),n.remove(yt[$])}n.remove(E)}let it=0;function pt(){it=0}function Pt(){return it}function Ot(E){it=E}function Jt(){let E=it;return E>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),it+=1,E}function ft(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.mipmapsAutoUpdate),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function Tt(E,b){let V=n.get(E);if(E.isVideoTexture&&Lt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let yt=E.image;if(yt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{W(V,E,b);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function Vt(E,b){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){W(V,E,b);return}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function Y(E,b){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){W(V,E,b);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function R(E,b){let V=n.get(E);if(E.version>0&&V.__version!==E.version){Q(V,E,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}let D={[Gn]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},K={[ze]:i.NEAREST,[Po]:i.NEAREST_MIPMAP_NEAREST,[Lc]:i.NEAREST_MIPMAP_LINEAR,[Ge]:i.LINEAR,[Bu]:i.LINEAR_MIPMAP_NEAREST,[vn]:i.LINEAR_MIPMAP_LINEAR},j={[Gu]:i.NEVER,[Gc]:i.ALWAYS,[Wu]:i.LESS,[Hc]:i.LEQUAL,[Xu]:i.EQUAL,[Vc]:i.GEQUAL,[qu]:i.GREATER,[Yu]:i.NOTEQUAL};function ct(E,b){let V=b.magFilter,yt=b.minFilter;if(b.type===En&&b.format!==si&&b.format!==di&&t.has("OES_texture_float_linear")===!1&&((V!==ze||yt!==ze&&yt!==Po)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=ze,yt=yt!==ze&&yt!==Ge&&b.mipmaps.length>0?Po:ze),i.texParameteri(E,i.TEXTURE_WRAP_S,D[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,D[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,D[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,K[V]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,K[yt]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,j[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ze||b.minFilter!==Lc&&b.minFilter!==vn||b.type===En&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ot(E,b){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",N),C(b));let yt=b.source,$=p.get(yt);$===void 0&&($={},p.set(yt,$));let wt=ft(b);if(wt!==E.__cacheKey){$[wt]===void 0&&($[wt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),$[wt].usedTimes++;let Et=$[E.__cacheKey];Et!==void 0&&($[E.__cacheKey].usedTimes--,Et.usedTimes===0&&tt(b)),E.__cacheKey=wt,E.__webglTexture=$[wt].texture}return V}function z(E,b,V){return Math.floor(Math.floor(E/V)/b)}function B(E,b,V,yt){let wt=E.updateRanges;if(wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,V,yt,b.data);else{wt.sort((kt,k)=>kt.start-k.start);let Et=0;for(let kt=1;kt<wt.length;kt++){let k=wt[Et],gt=wt[kt],bt=k.start+k.count,Nt=z(gt.start,b.width,4),Ht=z(k.start,b.width,4);gt.start<=bt+1&&Nt===Ht&&z(gt.start+gt.count-1,b.width,4)===Nt?k.count=Math.max(k.count,gt.start+gt.count-k.start):(++Et,wt[Et]=gt)}wt.length=Et+1;let ht=e.getParameter(i.UNPACK_ROW_LENGTH),dt=e.getParameter(i.UNPACK_SKIP_PIXELS),Rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let kt=0,k=wt.length;kt<k;kt++){let gt=wt[kt],bt=Math.floor(gt.start/4),Nt=Math.ceil(gt.count/4),Ht=bt%b.width,Gt=Math.floor(bt/b.width),re=Nt,Ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,Ht,Gt,re,Ct,V,yt,b.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ht),e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function W(E,b,V){let yt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(yt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(yt=i.TEXTURE_3D);let $=ot(E,b),wt=b.source;e.bindTexture(yt,E.__webglTexture,i.TEXTURE0+V);let Et=n.get(wt);if(wt.version!==Et.__version||$===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Ct=be.getPrimaries(be.workingColorSpace),pe=b.colorSpace===Ii?null:be.getPrimaries(b.colorSpace),jt=b.colorSpace===Ii||Ct===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let dt=_(b.image,!1,s.maxTextureSize);dt=xt(b,dt);let Rt=r.convert(b.format,b.colorSpace),kt=r.convert(b.type),k=S(b.internalFormat,Rt,kt,b.normalized,b.colorSpace,b.isVideoTexture);ct(yt,b);let gt,bt=b.mipmaps,Nt=b.isVideoTexture!==!0,Ht=Et.__version===void 0||$===!0,Gt=wt.dataReady,re=M(b,dt);if(b.isDepthTexture)k=f(b.format===di,b.type),Ht&&(Nt?e.texStorage2D(i.TEXTURE_2D,1,k,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,k,dt.width,dt.height,0,Rt,kt,null));else if(b.isDataTexture)if(bt.length>0){Nt&&Ht&&e.texStorage2D(i.TEXTURE_2D,re,k,bt[0].width,bt[0].height);for(let Ct=0,pe=bt.length;Ct<pe;Ct++)gt=bt[Ct],Nt?Gt&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,gt.width,gt.height,Rt,kt,gt.data):e.texImage2D(i.TEXTURE_2D,Ct,k,gt.width,gt.height,0,Rt,kt,gt.data);b.generateMipmaps=!1}else Nt?(Ht&&e.texStorage2D(i.TEXTURE_2D,re,k,dt.width,dt.height),Gt&&B(b,dt,Rt,kt)):e.texImage2D(i.TEXTURE_2D,0,k,dt.width,dt.height,0,Rt,kt,dt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Nt&&Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,k,bt[0].width,bt[0].height,dt.depth);for(let Ct=0,pe=bt.length;Ct<pe;Ct++)if(gt=bt[Ct],b.format!==Nn)if(Rt!==null)if(Nt){if(Gt)if(b.layerUpdates.size>0){let jt=$c(gt.width,gt.height,b.format,b.type);for(let Wt of b.layerUpdates){let me=gt.data.subarray(Wt*jt/gt.data.BYTES_PER_ELEMENT,(Wt+1)*jt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,Wt,gt.width,gt.height,1,Rt,me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,gt.width,gt.height,dt.depth,Rt,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ct,k,gt.width,gt.height,dt.depth,0,gt.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,gt.width,gt.height,dt.depth,Rt,kt,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ct,k,gt.width,gt.height,dt.depth,0,Rt,kt,gt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Nt&&Ht&&e.texStorage2D(i.TEXTURE_2D,re,k,bt[0].width,bt[0].height);for(let Ct=0,pe=bt.length;Ct<pe;Ct++)gt=bt[Ct],b.format!==Nn?Rt!==null?Nt?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ct,0,0,gt.width,gt.height,Rt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,Ct,k,gt.width,gt.height,0,gt.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?Gt&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,gt.width,gt.height,Rt,kt,gt.data):e.texImage2D(i.TEXTURE_2D,Ct,k,gt.width,gt.height,0,Rt,kt,gt.data)}else if(b.isDataArrayTexture)if(Nt){if(Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,k,dt.width,dt.height,dt.depth),Gt)if(b.layerUpdates.size>0){let Ct=$c(dt.width,dt.height,b.format,b.type);for(let pe of b.layerUpdates){let jt=dt.data.subarray(pe*Ct/dt.data.BYTES_PER_ELEMENT,(pe+1)*Ct/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,dt.width,dt.height,1,Rt,kt,jt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Rt,kt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,k,dt.width,dt.height,dt.depth,0,Rt,kt,dt.data);else if(b.isData3DTexture)Nt?(Ht&&e.texStorage3D(i.TEXTURE_3D,re,k,dt.width,dt.height,dt.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Rt,kt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,k,dt.width,dt.height,dt.depth,0,Rt,kt,dt.data);else if(b.isFramebufferTexture){if(Ht)if(Nt)e.texStorage2D(i.TEXTURE_2D,re,k,dt.width,dt.height);else{let Ct=dt.width,pe=dt.height;for(let jt=0;jt<re;jt++)e.texImage2D(i.TEXTURE_2D,jt,k,Ct,pe,0,Rt,kt,null),Ct>>=1,pe>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ct=i.canvas;if(Ct.getAttribute("content")!=="drawable"&&Ct.setAttribute("content","drawable"),dt.hasAttribute("drawable")||dt.setAttribute("drawable",""),dt.parentNode!==Ct){Ct.appendChild(dt),h.add(b),Ct.onpaint=me=>{let Xe=me.changedElements;for(let Fn of h)Xe.includes(Fn.image)&&(Fn.needsUpdate=!0)},Ct.requestPaint();return}let pe;try{pe=Ct.getElementImageDefaultSize(dt)}catch(me){if(me.name!=="InvalidStateError")throw me;Ct.requestPaint();return}let jt=Math.ceil(pe.width),Wt=Math.ceil(pe.height);if(jt===0||Wt===0)return;(Ht||E.__width!==jt||E.__height!==Wt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,jt,Wt,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=jt,E.__height=Wt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,dt,{width:jt,height:Wt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(Nt&&Ht){let Ct=vt(bt[0]);e.texStorage2D(i.TEXTURE_2D,re,k,Ct.width,Ct.height)}for(let Ct=0,pe=bt.length;Ct<pe;Ct++)gt=bt[Ct],Nt?Gt&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,Rt,kt,gt):e.texImage2D(i.TEXTURE_2D,Ct,k,Rt,kt,gt);b.generateMipmaps=!1}else if(Nt){if(Ht){let Ct=vt(dt);e.texStorage2D(i.TEXTURE_2D,re,k,Ct.width,Ct.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,kt,dt)}else e.texImage2D(i.TEXTURE_2D,0,k,Rt,kt,dt);y(b)&&b.mipmapsAutoUpdate===!0&&w(yt),Et.__version=wt.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Q(E,b,V){if(b.image.length!==6)return;let yt=ot(E,b),$=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+V);let wt=n.get($);if($.version!==wt.__version||yt===!0){e.activeTexture(i.TEXTURE0+V);let Et=be.getPrimaries(be.workingColorSpace),ht=b.colorSpace===Ii?null:be.getPrimaries(b.colorSpace),dt=b.colorSpace===Ii||Et===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Rt=b.isCompressedTexture||b.image[0].isCompressedTexture,kt=b.image[0]&&b.image[0].isDataTexture,k=[];for(let Wt=0;Wt<6;Wt++)!Rt&&!kt?k[Wt]=_(b.image[Wt],!0,s.maxCubemapSize):k[Wt]=kt?b.image[Wt].image:b.image[Wt],k[Wt]=xt(b,k[Wt]);let gt=k[0],bt=r.convert(b.format,b.colorSpace),Nt=r.convert(b.type),Ht=S(b.internalFormat,bt,Nt,b.normalized,b.colorSpace),Gt=b.isVideoTexture!==!0,re=wt.__version===void 0||yt===!0,Ct=$.dataReady,pe=M(b,gt);ct(i.TEXTURE_CUBE_MAP,b);let jt;if(b.isDepthTexture){if(Ht=f(b.format===di,b.type),re)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ht,gt.width,gt.height);else for(let Wt=0;Wt<6;Wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,Ht,gt.width,gt.height,0,bt,Nt,null)}else if(Rt){Gt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ht,gt.width,gt.height);for(let Wt=0;Wt<6;Wt++){jt=k[Wt].mipmaps;for(let me=0;me<jt.length;me++){let Xe=jt[me];b.format!==Nn?bt!==null?Gt?Ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,me,0,0,Xe.width,Xe.height,bt,Xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,me,Ht,Xe.width,Xe.height,0,Xe.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,me,0,0,Xe.width,Xe.height,bt,Nt,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,me,Ht,Xe.width,Xe.height,0,bt,Nt,Xe.data)}}}else{if(jt=b.mipmaps,Gt&&re){jt.length>0&&pe++;let Wt=vt(k[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ht,Wt.width,Wt.height)}for(let Wt=0;Wt<6;Wt++)if(kt){Gt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,k[Wt].width,k[Wt].height,bt,Nt,k[Wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,Ht,k[Wt].width,k[Wt].height,0,bt,Nt,k[Wt].data);for(let me=0;me<jt.length;me++){let Fn=jt[me].image[Wt].image;Gt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,me+1,0,0,Fn.width,Fn.height,bt,Nt,Fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,me+1,Ht,Fn.width,Fn.height,0,bt,Nt,Fn.data)}}else{Gt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,bt,Nt,k[Wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,Ht,bt,Nt,k[Wt]);for(let me=0;me<jt.length;me++){let Xe=jt[me];Gt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,me+1,0,0,bt,Nt,Xe.image[Wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,me+1,Ht,bt,Nt,Xe.image[Wt])}}}y(b)&&b.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),wt.__version=$.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function st(E,b,V,yt,$,wt){let Et=r.convert(V.format,V.colorSpace),ht=r.convert(V.type),dt=S(V.internalFormat,Et,ht,V.normalized,V.colorSpace),Rt=n.get(b),kt=n.get(V);if(kt.__renderTarget=b,!Rt.__hasExternalTextures){let k=Math.max(1,b.width>>wt),gt=Math.max(1,b.height>>wt);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,wt,dt,k,gt,b.depth,0,Et,ht,null):e.texImage2D($,wt,dt,k,gt,0,Et,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),H(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,$,kt.__webglTexture,0,Z(b)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,yt,$,kt.__webglTexture,wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(E,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let yt=b.depthTexture,$=yt&&yt.isDepthTexture?yt.type:null,wt=f(b.stencilBuffer,$),Et=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;H(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z(b),wt,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z(b),wt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,wt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,E)}else{let yt=b.textures;for(let $=0;$<yt.length;$++){let wt=yt[$],Et=r.convert(wt.format,wt.colorSpace),ht=r.convert(wt.type),dt=S(wt.internalFormat,Et,ht,wt.normalized,wt.colorSpace);H(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z(b),dt,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z(b),dt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,dt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(E,b,V){let yt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(b.depthTexture);$.__renderTarget=b;let wt=yt?b.depthTexture.image[0]:b.depthTexture.image;(!$.__webglTexture||wt.width!==b.width||wt.height!==b.height)&&(wt.width=b.width,wt.height=b.height,b.depthTexture.needsUpdate=!0),yt?R(b.depthTexture,0):Tt(b.depthTexture,0);let Et=$.__webglTexture,ht=Z(b),dt=yt?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,Rt=b.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===si)H(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,dt,Et,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,dt,Et,0);else if(b.depthTexture.format===di)H(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,dt,Et,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,dt,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(E){let b=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let yt=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),yt){let $=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,yt.removeEventListener("dispose",$)};yt.addEventListener("dispose",$),b.__depthDisposeCallback=$}b.__boundDepthTexture=yt}if(E.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let yt=0;yt<6;yt++)St(b.__webglFramebuffer[yt],E,yt);else E.texture.mipmaps.length>0?St(b.__webglFramebuffer[0],E,0):St(b.__webglFramebuffer,E,0);else if(V){b.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[yt]),b.__webglDepthbuffer[yt]===void 0)b.__webglDepthbuffer[yt]=i.createRenderbuffer(),_t(b.__webglDepthbuffer[yt],E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=b.__webglDepthbuffer[yt];i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,wt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),_t(b.__webglDepthbuffer,E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(E,b,V){let yt=n.get(E);b!==void 0&&st(yt.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&mt(E)}function It(E){let b=E.texture,V=n.get(E),yt=n.get(b);E.addEventListener("dispose",F),C(E);let $=E.textures,wt=E.isWebGLCubeRenderTarget===!0,Et=$.length>1;if(Et||(yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture()),yt.__version=b.version,a.memory.textures++),wt){V.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(b.mipmaps.length>0){V.__webglFramebuffer[ht]=[];for(let dt=0;dt<b.mipmaps.length;dt++)V.__webglFramebuffer[ht][dt]=i.createFramebuffer()}else V.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let ht=0;ht<b.mipmaps.length;ht++)V.__webglFramebuffer[ht]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Et)for(let ht=0,dt=$.length;ht<dt;ht++){let Rt=n.get($[ht]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&H(E)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ht=0;ht<$.length;ht++){let dt=$[ht];V.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ht]);let Rt=r.convert(dt.format,dt.colorSpace),kt=r.convert(dt.type),k=S(dt.internalFormat,Rt,kt,dt.normalized,dt.colorSpace,E.isXRRenderTarget===!0),gt=Z(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,k,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,V.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(V.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(wt){e.bindTexture(i.TEXTURE_CUBE_MAP,yt.__webglTexture),ct(i.TEXTURE_CUBE_MAP,b);for(let ht=0;ht<6;ht++)if(b.mipmaps.length>0)for(let dt=0;dt<b.mipmaps.length;dt++)st(V.__webglFramebuffer[ht][dt],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,dt);else st(V.__webglFramebuffer[ht],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);y(b)?w(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let ht=0,dt=$.length;ht<dt;ht++){let Rt=$[ht],kt=n.get(Rt),k=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(k=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(k,kt.__webglTexture),ct(k,Rt),st(V.__webglFramebuffer,E,Rt,i.COLOR_ATTACHMENT0+ht,k,0),y(Rt)&&w(k)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ht=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,yt.__webglTexture),ct(ht,b),b.mipmaps.length>0)for(let dt=0;dt<b.mipmaps.length;dt++)st(V.__webglFramebuffer[dt],E,b,i.COLOR_ATTACHMENT0,ht,dt);else st(V.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,ht,0);y(b)?w(ht):b.mipmaps.length>0&&i.texParameteri(ht,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&mt(E)}function U(E){let b=E.textures;for(let V=0,yt=b.length;V<yt;V++){let $=b[V];if(y($)&&$.mipmapsAutoUpdate===!0){let wt=T(E),Et=n.get($).__webglTexture;e.bindTexture(wt,Et),w(wt),e.unbindTexture()}}}let fe=[];function ce(E){if(E.samples>0){if(H(E)===!1){let b=E.textures,V=E.width,yt=E.height,$=i.COLOR_BUFFER_BIT,wt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(E),ht=b.length>1;if(ht)for(let Rt=0;Rt<b.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Rt=0;Rt<b.length;Rt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Rt]);let kt=n.get(b[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,V,yt,0,0,V,yt,$,i.NEAREST),l===!0&&(fe.length=0,fe.push(i.COLOR_ATTACHMENT0+Rt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&fe.push(wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let Rt=0;Rt<b.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Rt]);let kt=n.get(b[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Z(E){return Math.min(s.maxSamples,E.samples)}function H(E){let b=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Lt(E){let b=a.render.frame;d.get(E)!==b&&(d.set(E,b),E.update())}function xt(E,b){let V=E.colorSpace,yt=E.format,$=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==wi&&V!==Ii&&(be.getTransfer(V)===Re?(yt!==Nn||$!==pn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",V)),b}function vt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Jt,this.resetTextureUnits=pt,this.getTextureUnits=Pt,this.setTextureUnits=Ot,this.setTexture2D=Tt,this.setTexture2DArray=Vt,this.setTexture3D=Y,this.setTextureCube=R,this.rebindTextures=At,this.setupRenderTarget=It,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=H,this.dispose=q}function Sv(i,t){function e(n,s=Ii){let r,a=be.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===Lo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===No)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nc)return i.BYTE;if(n===Dc)return i.SHORT;if(n===js)return i.UNSIGNED_SHORT;if(n===Io)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Kn)return i.HALF_FLOAT;if(n===Oc)return i.ALPHA;if(n===kc)return i.RGB;if(n===Nn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===Bc)return i.RED;if(n===Do)return i.RED_INTEGER;if(n===fi)return i.RG;if(n===Uo)return i.RG_INTEGER;if(n===Fo)return i.RGBA_INTEGER;if(n===Jr||n===Zr||n===Kr||n===$r)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oo||n===ko||n===Bo||n===zo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ho||n===Vo||n===Go||n===Wo||n===Xo||n===jr||n===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ho||n===Vo)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Go)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wo)return r.COMPRESSED_R11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===jr)return r.COMPRESSED_RG11_EAC;if(n===qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yo||n===Jo||n===Zo||n===Ko||n===$o||n===jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jo)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zo)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$o)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qo)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===ll||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===Qr||n===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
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

}`,dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fn({vertexShader:bv,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fh=class extends ri{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,p=null,m=null,v=typeof XRWebGLBinding<"u",g=new dh,x={},_=e.getContextAttributes(),y=null,w=null,T=[],S=[],f=new Dt,M=null,C=null,P=new on;P.viewport=new he;let N=new on;N.viewport=new he;let F=[P,N],I=new Eo,O=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ft){let Tt=T[ft];return Tt===void 0&&(Tt=new Xs,T[ft]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function(ft){let Tt=T[ft];return Tt===void 0&&(Tt=new Xs,T[ft]=Tt),Tt.getGripSpace()},this.getHand=function(ft){let Tt=T[ft];return Tt===void 0&&(Tt=new Xs,T[ft]=Tt),Tt.getHandSpace()};function nt(ft){let Tt=S.indexOf(ft.inputSource);if(Tt===-1)return;let Vt=T[Tt];Vt!==void 0&&(Vt.update(ft.inputSource,ft.frame,c||a),Vt.dispatchEvent({type:ft.type,data:ft.inputSource}))}function tt(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",et);for(let ft=0;ft<T.length;ft++){let Tt=S[ft];Tt!==null&&(S[ft]=null,T[ft].disconnect(Tt))}O=null,q=null,g.reset();for(let ft in x)delete x[ft];if(t.setRenderTarget(y),p=null,u=null,h=null,s=null,w=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(f.width,f.height,!1),C!==null){let ft=C.camera;ft.fov=C.fov,ft.zoom=C.zoom,ft.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ft){r=ft,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ft){o=ft,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ft){c=ft},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ft){if(s=ft,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",et),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(f),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Vt=null,Y=null,R=null;_.depth&&(R=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Vt=_.stencil?di:si,Y=_.stencil?gs:Zn);let D={colorFormat:e.RGBA8,depthFormat:R,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(D),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new en(u.textureWidth,u.textureHeight,{format:Nn,type:pn,depthTexture:new Ei(u.textureWidth,u.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,Vt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Vt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Vt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new en(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function et(ft){for(let Tt=0;Tt<ft.removed.length;Tt++){let Vt=ft.removed[Tt],Y=S.indexOf(Vt);Y>=0&&(S[Y]=null,T[Y].disconnect(Vt))}for(let Tt=0;Tt<ft.added.length;Tt++){let Vt=ft.added[Tt],Y=S.indexOf(Vt);if(Y===-1){for(let D=0;D<T.length;D++)if(D>=S.length){S.push(Vt),Y=D;break}else if(S[D]===null){S[D]=Vt,Y=D;break}if(Y===-1)break}let R=T[Y];R&&R.connect(Vt)}}function it(ft,Tt){Tt===null?ft.matrixWorld.copy(ft.matrix):ft.matrixWorld.multiplyMatrices(Tt.matrixWorld,ft.matrix),ft.matrixWorldInverse.copy(ft.matrixWorld).invert()}this.updateCamera=function(ft){if(s===null)return;let Tt=ft.near,Vt=ft.far;g.texture!==null&&(g.depthNear>0&&(Tt=g.depthNear),g.depthFar>0&&(Vt=g.depthFar)),I.near=N.near=P.near=Tt,I.far=N.far=P.far=Vt,(O!==I.near||q!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,q=I.far),I.layers.mask=ft.layers.mask|6,P.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let Y=ft.parent,R=I.cameras;it(I,Y);for(let D=0;D<R.length;D++)it(R[D],Y);I.projectionMatrix.copy(P.projectionMatrix),I.projectionMatrixInverse.copy(P.projectionMatrixInverse),C===null&&ft.isPerspectiveCamera&&(C={camera:ft,fov:ft.fov,zoom:ft.zoom}),pt(ft,I,Y)};function pt(ft,Tt,Vt){Vt===null?ft.matrix.copy(Tt.matrixWorld):(ft.matrix.copy(Vt.matrixWorld),ft.matrix.invert(),ft.matrix.multiply(Tt.matrixWorld)),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.updateMatrixWorld(!0),ft.projectionMatrix.copy(Tt.projectionMatrix),ft.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),ft.isPerspectiveCamera&&(ft.fov=to*2*Math.atan(1/ft.projectionMatrix.elements[5]),ft.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(ft){l=ft,u!==null&&(u.fixedFoveation=ft),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ft)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(ft){return x[ft]};let Pt=null;function Ot(ft,Tt){if(d=Tt.getViewerPose(c||a),m=Tt,d!==null){let Vt=d.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let Y=!1;Vt.length!==I.cameras.length&&(I.cameras.length=0,Y=!0);for(let j=0;j<Vt.length;j++){let ct=Vt[j],ot=null;if(p!==null)ot=p.getViewport(ct);else{let B=h.getViewSubImage(u,ct);ot=B.viewport,j===0&&(t.setRenderTargetTextures(w,B.colorTexture,B.depthStencilTexture),t.setRenderTarget(w))}let z=F[j];z===void 0&&(z=new on,z.layers.enable(j),z.viewport=new he,F[j]=z),z.matrix.fromArray(ct.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(ct.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(ot.x,ot.y,ot.width,ot.height),j===0&&(I.matrix.copy(z.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Y===!0&&I.cameras.push(z)}let R=s.enabledFeatures;if(R&&R.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let j=h.getDepthInformation(Vt[0]);j&&j.isValid&&j.texture&&g.init(j,s.renderState)}if(R&&R.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let j=0;j<Vt.length;j++){let ct=Vt[j].camera;if(ct){let ot=x[ct];ot||(ot=new Pr,x[ct]=ot);let z=h.getCameraImage(ct);ot.sourceTexture=z}}}}for(let Vt=0;Vt<T.length;Vt++){let Y=S[Vt],R=T[Vt];Y!==null&&R!==void 0&&R.update(Y,Tt,c||a)}Pt&&Pt(ft,Tt),Tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Tt}),m=null}let Jt=new Rd;Jt.setAnimationLoop(Ot),this.setAnimationLoop=function(ft){Pt=ft},this.dispose=function(){}}},Tv=new ge,kd=new le;kd.set(-1,0,0,0,1,0,0,0,1);function Ev(i,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Jc(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,_,y,w){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),h(g,x)):x.isMeshPhongMaterial?(r(g,x),d(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),u(g,x),x.isMeshPhysicalMaterial&&p(g,x,w)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),v(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,_,y):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===$e&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===$e&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let _=t.get(x),y=_.envMap,w=_.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(w)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(kd),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,_,y){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*_,g.scale.value=y*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function d(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function h(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function u(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function p(g,x,_){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===$e&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function v(g,x){let _=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Av(i,t,e,n){let s={},r={};function a(_,y){let w=y.program;n.uniformBlockBinding(_,w,s[_.id])}function o(_,y){let w=s[_.id];w===void 0&&(m(_),w=l(_),s[_.id]=w,_.addEventListener("dispose",g));let T=y.program;n.updateUBOMapping(_,T);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let y=i.createBuffer(),w=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],w=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,f=w.length;S<f;S++){let M=w[S];if(Array.isArray(M))for(let C=0,P=M.length;C<P;C++)d(M[C],S,C,T);else d(M,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,y,w,T){if(u(_,y,w,T)===!0){let S=_.__offset,f=_.value;if(Array.isArray(f)){let M=0;for(let C=0;C<f.length;C++){let P=f[C],N=v(P,!0);h(P,_.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(f,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function h(_,y,w){typeof _=="number"||typeof _=="boolean"?y[w]=_:_.isMatrix3?(y[w]=_.elements[0],y[w+1]=_.elements[1],y[w+2]=_.elements[2],y[w+3]=0,y[w+4]=_.elements[3],y[w+5]=_.elements[4],y[w+6]=_.elements[5],y[w+7]=0,y[w+8]=_.elements[6],y[w+9]=_.elements[7],y[w+10]=_.elements[8],y[w+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-w),w):_.toArray(y,w)}function u(_,y,w,T){let S=_.value,f=y+"_"+w;if(Array.isArray(S)){T[f]===void 0&&(T[f]=[]);let M=T[f],C=!1;for(let P=0;P<S.length;P++)p(S[P],M,P)===!0&&(C=!0);return C}return p(S,T,f)}function p(_,y,w){if(y[w]===void 0)return typeof _=="number"||typeof _=="boolean"?y[w]=_:ArrayBuffer.isView(_)?y[w]=_.slice():y[w]=_.clone(),!0;{let T=y[w];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return y[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function m(_){let y=_.uniforms,w=0,T=16;for(let f=0,M=y.length;f<M;f++){let C=Array.isArray(y[f])?y[f]:[y[f]];for(let P=0,N=C.length;P<N;P++){let F=C[P],I=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(y[f])||Array.isArray(F.value),q=w;for(let tt=0,et=I.length;tt<et;tt++){let it=I[tt],pt=v(it,O),Pt=w%T,Ot=Pt%pt.boundary,Jt=Pt+Ot;w+=Ot,Jt!==0&&T-Jt<pt.storage&&(w+=T-Jt),tt===0&&(q=w),w+=pt.storage}let nt=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new nt((w-q)/Float32Array.BYTES_PER_ELEMENT),F.__offset=q}}let S=w%T;return S>0&&(w+=T-S),_.__size=w,_.__cache={},this}function v(_,y){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(_){let y=_.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function x(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:x}}var Rv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function Cv(){return pi===null&&(pi=new Xn(Rv,16,16,fi,Kn),pi.name="DFG_LUT",pi.minFilter=Ge,pi.magFilter=Ge,pi.wrapS=ei,pi.wrapT=ei,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var yl=class{constructor(t={}){let{canvas:e=Zu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:p=pn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=p,g=new Set([Fo,Uo,Do]),x=new Set([pn,Zn,js,gs,Lo,No]),_=new Uint32Array(4),y=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,f=[],M=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,F=null,I=null,O=null,q=null;this._outputColorSpace=un;let nt=0,tt=0,et=null,it=-1,pt=null,Pt=new he,Ot=new he,Jt=null,ft=new Me(0),Tt=0,Vt=e.width,Y=e.height,R=1,D=null,K=null,j=new he(0,0,Vt,Y),ct=new he(0,0,Vt,Y),ot=!1,z=new cs,B=new so,W=!1,Q=!1,st=new ge,_t=new J,St=new he,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function It(){return et===null?R:1}let U=n;function fe(A,X){return e.getContext(A,X)}let ce,Z,H,Lt,xt,vt,E,b,V,yt,$,wt,Et,ht,dt,Rt,kt,k,gt,bt,Nt,Ht,Gt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",Wt,!1),U===null){let X="webgl2";if(U=fe(X,A),U===null)throw fe(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(A){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),se("WebGLRenderer: "+A.message),A}function re(){ce=new zg(U),ce.init(),Nt=new Sv(U,ce),Z=new Cg(U,ce,t,Nt),H=new yv(U,ce),Z.reversedDepthBuffer&&u&&H.buffers.depth.setReversed(!0),I=U.createFramebuffer(),O=U.createFramebuffer(),q=U.createFramebuffer(),Lt=new Gg(U),xt=new av,vt=new Mv(U,ce,H,xt,Z,Nt,Lt),E=new Bg(P),b=new Vp(U),Ht=new Ag(U,b),V=new Hg(U,b,Lt,Ht),yt=new Xg(U,V,b,Ht,Lt),k=new Wg(U,Z,vt),dt=new Pg(xt),$=new rv(P,E,ce,Z,Ht,dt),wt=new Ev(P,xt),Et=new lv,ht=new pv(ce),kt=new Eg(P,E,H,yt,m,l),Rt=new _v(P,yt,Z),Gt=new Av(U,Lt,Z,H),gt=new Rg(U,ce,Lt),bt=new Vg(U,ce,Lt),Lt.programs=$.programs,P.capabilities=Z,P.extensions=ce,P.properties=xt,P.renderLists=Et,P.shadowMap=Rt,P.state=H,P.info=Lt}v!==pn&&(C=new Yg(v,e.width,e.height,o,s,r));let Ct=new fh(P,U);this.xr=Ct,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=ce.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ce.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(A){A===void 0||A===R||(R=A,this.setSize(Vt,Y,!1))},this.getSize=function(A){return A.set(Vt,Y)},this.setSize=function(A,X,ut=!0){if(Ct.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}Vt=A,Y=X,e.width=Math.floor(A*R),e.height=Math.floor(X*R),ut===!0&&(e.style.width=A+"px",e.style.height=X+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(Vt*R,Y*R).floor()},this.setDrawingBufferSize=function(A,X,ut){Vt=A,Y=X,R=ut,e.width=Math.floor(A*ut),e.height=Math.floor(X*ut),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,X)},this.setEffects=function(A){if(v===pn){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let X=0;X<A.length;X++)if(A[X].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Pt)},this.getViewport=function(A){return A.copy(j)},this.setViewport=function(A,X,ut,rt){A.isVector4?j.set(A.x,A.y,A.z,A.w):j.set(A,X,ut,rt),H.viewport(Pt.copy(j).multiplyScalar(It()).round())},this.getScissor=function(A){return A.copy(ct)},this.setScissor=function(A,X,ut,rt){A.isVector4?ct.set(A.x,A.y,A.z,A.w):ct.set(A,X,ut,rt),H.scissor(Ot.copy(ct).multiplyScalar(It()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(A){H.setScissorTest(ot=A)},this.setOpaqueSort=function(A){D=A},this.setTransparentSort=function(A){K=A},this.getClearColor=function(A){return A.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,ut=!0){let rt=0;if(A){let at=!1;if(et!==null){let Bt=et.texture.format;at=g.has(Bt)}if(at){let Bt=et.texture.type,Zt=x.has(Bt),zt=kt.getClearColor(),qt=kt.getClearAlpha(),ee=zt.r,oe=zt.g,Se=zt.b;Zt?(_[0]=ee,_[1]=oe,_[2]=Se,_[3]=qt,U.clearBufferuiv(U.COLOR,0,_)):(y[0]=ee,y[1]=oe,y[2]=Se,y[3]=qt,U.clearBufferiv(U.COLOR,0,y))}else rt|=U.COLOR_BUFFER_BIT}X&&(rt|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(rt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&U.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),C!==null&&C.dispose(),kt.dispose(),Et.dispose(),ht.dispose(),vt.dispose(),xt.dispose(),E.dispose(),yt.dispose(),V.dispose(),Ht.dispose(),Gt.dispose(),$.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",wh),Ct.removeEventListener("sessionend",Th),ts.stop()};function pe(A){A.preventDefault(),Xc("WebGLRenderer: Context Lost."),N=!0}function jt(){Xc("WebGLRenderer: Context Restored."),N=!1;let A=Lt.autoReset,X=Rt.enabled,ut=Rt.autoUpdate,rt=Rt.needsUpdate,at=Rt.type;re(),Lt.autoReset=A,Rt.enabled=X,Rt.autoUpdate=ut,Rt.needsUpdate=rt,Rt.type=at}function Wt(A){se("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function me(A){let X=A.target;X.removeEventListener("dispose",me),Xe(X)}function Xe(A){Fn(A),xt.remove(A)}function Fn(A){let X=xt.get(A).programs;X!==void 0&&(X.forEach(function(ut){$.releaseProgram(ut)}),(A.isShaderMaterial||A.isNodeMaterial)&&$.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,ut,rt,at,Bt){X===null&&(X=mt);let Zt=at.isMesh&&at.matrixWorld.determinantAffine()<0,zt=Tf(A,X,ut,rt,at);H.setMaterial(rt,Zt);let qt=ut.index,ee=1;if(rt.wireframe===!0){if(qt=V.getWireframeAttribute(ut),qt===void 0)return;ee=2}let oe=ut.drawRange,Se=ut.attributes.position,$t=oe.start*ee,ve=(oe.start+oe.count)*ee;Bt!==null&&($t=Math.max($t,Bt.start*ee),ve=Math.min(ve,(Bt.start+Bt.count)*ee)),qt!==null?($t=Math.max($t,0),ve=Math.min(ve,qt.count)):Se!=null&&($t=Math.max($t,0),ve=Math.min(ve,Se.count));let Ve=ve-$t;if(Ve<0||Ve===1/0)return;Ht.setup(at,rt,zt,ut,qt);let Le,Ie=gt;if(qt!==null&&(Le=b.get(qt),Ie=bt,Ie.setIndex(Le)),at.isMesh)rt.wireframe===!0?(H.setLineWidth(rt.wireframeLinewidth*It()),Ie.setMode(U.LINES)):Ie.setMode(U.TRIANGLES);else if(at.isLine){let nn=rt.linewidth;nn===void 0&&(nn=1),H.setLineWidth(nn*It()),at.isLineSegments?Ie.setMode(U.LINES):at.isLineLoop?Ie.setMode(U.LINE_LOOP):Ie.setMode(U.LINE_STRIP)}else at.isPoints?Ie.setMode(U.POINTS):at.isSprite&&Ie.setMode(U.TRIANGLES);if(at.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))Ie.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let nn=at._multiDrawStarts,Kt=at._multiDrawCounts,hn=at._multiDrawCount,Ee=qt?b.get(qt).bytesPerElement:1,es=xt.get(rt).currentProgram.getUniforms();for(let sn=0;sn<hn;sn++)es.setValue(U,"_gl_DrawID",sn),Ie.render(nn[sn]/Ee,Kt[sn])}else if(at.isInstancedMesh)Ie.renderInstances($t,Ve,at.count);else if(ut.isInstancedBufferGeometry){let nn=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Kt=Math.min(ut.instanceCount,nn);Ie.renderInstances($t,Ve,Kt)}else Ie.render($t,Ve)};function bh(A,X,ut,rt){F!==null&&A.isNodeMaterial&&F.setObject(rt,A),W===!0&&dt.setState(A,ut,!1),A.transparent===!0&&A.side===He&&A.forceSinglePass===!1?(A.side=$e,A.needsUpdate=!0,lr(A,X,rt),A.side=hi,A.needsUpdate=!0,lr(A,X,rt),A.side=He):lr(A,X,rt)}this.compile=function(A,X,ut=null){ut===null&&(ut=A),F!==null&&F.renderStart(A,X,ut),S=ht.get(ut),S.init(X),M.push(S),ut.traverseVisible(function(at){at.isLight&&at.layers.test(X.layers)&&(S.pushLight(at),at.castShadow&&S.pushShadow(at))}),A!==ut&&A.traverseVisible(function(at){at.isLight&&at.layers.test(X.layers)&&(S.pushLight(at),at.castShadow&&S.pushShadow(at))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),Q=this.localClippingEnabled,W=dt.init(this.clippingPlanes,Q),W===!0&&dt.setGlobalState(this.clippingPlanes,X),F!==null&&Rt.render(S.state.shadowsArray,ut,X);let rt=new Set;return A.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let Bt=at.material;if(Bt)if(Array.isArray(Bt))for(let Zt=0;Zt<Bt.length;Zt++){let zt=Bt[Zt];bh(zt,ut,X,at),rt.add(zt)}else bh(Bt,ut,X,at),rt.add(Bt)}),S=M.pop(),F!==null&&F.renderEnd(),rt},this.compileAsync=function(A,X,ut=null){let rt=this.compile(A,X,ut);return new Promise(at=>{function Bt(){if(rt.forEach(function(Zt){let qt=xt.get(Zt).currentProgram;(qt===void 0||qt.isReady())&&rt.delete(Zt)}),rt.size===0){at(A);return}setTimeout(Bt,10)}ce.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let Ll=null;function bf(A){Ll&&Ll(A)}function wh(){ts.stop()}function Th(){ts.start()}let ts=new Rd;ts.setAnimationLoop(bf),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(A){Ll=A,Ct.setAnimationLoop(A),A===null?ts.stop():ts.start()},Ct.addEventListener("sessionstart",wh),Ct.addEventListener("sessionend",Th),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(A,X);let ut=Ct.enabled===!0&&Ct.isPresenting===!0,rt=C!==null&&(et===null||ut)&&C.begin(P,et);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(X),X=Ct.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,X,et),S=ht.get(A,M.length),S.init(X),S.state.textureUnits=vt.getTextureUnits(),M.push(S),st.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?B.setFromArrayCamera(X):z.setFromProjectionMatrix(st,Pn,X.reversedDepth),Q=this.localClippingEnabled,W=dt.init(this.clippingPlanes,Q),T=Et.get(A,f.length),T.init(),f.push(T),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){let Zt=P.xr.getDepthSensingMesh();Zt!==null&&Nl(Zt,X,-1/0,P.sortObjects)}Nl(A,X,0,P.sortObjects),T.finish(),F!==null&&F.updateLights(S.state.lightsArray),P.sortObjects===!0&&T.sort(D,K),At=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,At&&kt.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),W===!0&&dt.beginShadows();let at=S.state.shadowsArray;if(Rt.render(at,A,X),W===!0&&dt.endShadows(),(rt&&C.hasRenderPass())===!1){let Zt=T.opaque,zt=T.transmissive;if(S.setupLights(),X.isArrayCamera){let qt=X.cameras;if(zt.length>0)for(let ee=0,oe=qt.length;ee<oe;ee++){let Se=qt[ee];Ah(Zt,zt,A,Se)}At&&kt.render(A);for(let ee=0,oe=qt.length;ee<oe;ee++){let Se=qt[ee];Eh(T,A,Se,Se.viewport)}}else zt.length>0&&Ah(Zt,zt,A,X),At&&kt.render(A),Eh(T,A,X)}et!==null&&tt===0&&(vt.updateMultisampleRenderTarget(et),vt.updateRenderTargetMipmap(et)),rt&&C.end(P),A.isScene===!0&&A.onAfterRender(P,A,X),Ht.resetDefaultState(),it=-1,pt=null,M.pop(),M.length>0?(S=M[M.length-1],vt.setTextureUnits(S.state.textureUnits),W===!0&&dt.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,f.pop(),f.length>0?T=f[f.length-1]:T=null,F!==null&&F.renderEnd()};function Nl(A,X,ut,rt){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)ut=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Zt=X.isArrayCamera?B:z;if(!A.frustumCulled||A.intersectsFrustum(Zt)){rt&&St.setFromMatrixPosition(A.matrixWorld).applyMatrix4(st);let zt=yt.update(A),qt=A.material;qt.visible&&T.push(A,zt,qt,ut,St.z,null,X)}}else if(A.isMesh||A.isLine||A.isPoints){let Zt=X.isArrayCamera?B:z;if(!A.frustumCulled||A.intersectsFrustum(Zt)){let zt=yt.update(A),qt=A.material;if(rt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),St.copy(A.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),St.copy(zt.boundingSphere.center)),St.applyMatrix4(A.matrixWorld).applyMatrix4(st)),Array.isArray(qt)){let ee=zt.groups;for(let oe=0,Se=ee.length;oe<Se;oe++){let $t=ee[oe],ve=qt[$t.materialIndex];ve&&ve.visible&&T.push(A,zt,ve,ut,St.z,$t,X)}}else qt.visible&&T.push(A,zt,qt,ut,St.z,null,X)}}}let Bt=A.children;for(let Zt=0,zt=Bt.length;Zt<zt;Zt++)Nl(Bt[Zt],X,ut,rt)}function Eh(A,X,ut,rt){let{opaque:at,transmissive:Bt,transparent:Zt}=A;S.setupLightsView(ut),W===!0&&dt.setGlobalState(P.clippingPlanes,ut),rt&&H.viewport(Pt.copy(rt)),at.length>0&&fa(at,X,ut),Bt.length>0&&fa(Bt,X,ut),Zt.length>0&&fa(Zt,X,ut),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function Ah(A,X,ut,rt){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[rt.id]===void 0){let $t=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[rt.id]=new en(1,1,{generateMipmaps:!0,type:$t?Kn:pn,minFilter:vn,samples:Math.max(4,Z.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let Bt=S.state.transmissionRenderTarget[rt.id],Zt=rt.viewport||Pt;Bt.setSize(Zt.z*P.transmissionResolutionScale,Zt.w*P.transmissionResolutionScale);let zt=P.getRenderTarget(),qt=P.getActiveCubeFace(),ee=P.getActiveMipmapLevel();P.setRenderTarget(Bt),P.getClearColor(ft),Tt=P.getClearAlpha(),Tt<1&&P.setClearColor(16777215,.5),P.clear(),At&&kt.render(ut);let oe=P.toneMapping;P.toneMapping=Ln;let Se=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),S.setupLightsView(rt),W===!0&&dt.setGlobalState(P.clippingPlanes,rt),fa(A,ut,rt),vt.updateMultisampleRenderTarget(Bt),vt.updateRenderTargetMipmap(Bt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let ve=0,Ve=X.length;ve<Ve;ve++){let Le=X[ve],{object:Ie,geometry:nn,material:Kt,group:hn}=Le;if(Kt.side===He&&Ie.layers.test(rt.layers)){let Ee=Kt.side;Kt.side=$e,Kt.needsUpdate=!0,Rh(Ie,ut,rt,nn,Kt,hn),Kt.side=Ee,Kt.needsUpdate=!0,$t=!0}}$t===!0&&(vt.updateMultisampleRenderTarget(Bt),vt.updateRenderTargetMipmap(Bt))}P.setRenderTarget(zt,qt,ee),P.setClearColor(ft,Tt),Se!==void 0&&(rt.viewport=Se),P.toneMapping=oe}function fa(A,X,ut){let rt=X.isScene===!0?X.overrideMaterial:null;for(let at=0,Bt=A.length;at<Bt;at++){let Zt=A[at],{object:zt,geometry:qt,group:ee}=Zt,oe=Zt.material;oe.allowOverride===!0&&rt!==null&&(oe=rt),zt.layers.test(ut.layers)&&Rh(zt,X,ut,qt,oe,ee)}}function Rh(A,X,ut,rt,at,Bt){F!==null&&at.isNodeMaterial&&F.setObject(A,at),A.onBeforeRender(P,X,ut,rt,at,Bt),A.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),at.onBeforeRender(P,X,ut,rt,A,Bt),at.transparent===!0&&at.side===He&&at.forceSinglePass===!1?(at.side=$e,at.needsUpdate=!0,P.renderBufferDirect(ut,X,rt,at,A,Bt),at.side=hi,at.needsUpdate=!0,P.renderBufferDirect(ut,X,rt,at,A,Bt),at.side=He):P.renderBufferDirect(ut,X,rt,at,A,Bt),A.onAfterRender(P,X,ut,rt,at,Bt)}function Ch(A){let X=0;for(let ut of A)ut.texture!==null&&X++;return X}function lr(A,X,ut){X.isScene!==!0&&(X=mt);let rt=xt.get(A),at=S.state.lights,Bt=S.state.shadowsArray,Zt=at.state.version,zt=$.getParameters(A,at.state,Bt,X,ut,S.state.lightProbeGridArray),qt=$.getProgramCacheKey(zt),ee=rt.programs;rt.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?X.environment:null,rt.fog=X.fog;let oe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;rt.envMap=E.get(A.envMap||rt.environment,oe),rt.envMapRotation=rt.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,ee===void 0&&(A.addEventListener("dispose",me),ee=new Map,rt.programs=ee,rt.programVariants=new Map);let Se=ee.get(qt);if(Se!==void 0){if(rt.currentProgram===Se&&rt.lightsStateVersion===Zt)return Ih(A,zt),Se}else zt.uniforms=$.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,ut,zt),A.onBeforeCompile(zt,P),Se=$.acquireProgram(zt,qt),ee.set(qt,Se),rt.uniforms=zt.uniforms;let $t=rt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&($t.clippingPlanes=dt.uniform),Ih(A,zt),rt.needsLights=Af(A),rt.lightsStateVersion=Zt,rt.needsLights&&($t.ambientLightColor.value=at.state.ambient,$t.sunLights.value=at.state.sun,$t.sunLightShadows.value=at.state.sunShadow,$t.directionalLights.value=at.state.directional,$t.directionalLightShadows.value=at.state.directionalShadow,$t.spotLights.value=at.state.spot,$t.spotLightShadows.value=at.state.spotShadow,$t.rectAreaLights.value=at.state.rectArea,$t.ltc_1.value=at.state.rectAreaLTC1,$t.ltc_2.value=at.state.rectAreaLTC2,$t.pointLights.value=at.state.point,$t.pointLightShadows.value=at.state.pointShadow,$t.hemisphereLights.value=at.state.hemi,$t.sunShadowMatrix.value=at.state.sunShadowMatrix,$t.sunShadowCascade.value=at.state.sunShadowCascade,$t.directionalShadowMatrix.value=at.state.directionalShadowMatrix,$t.spotLightMatrix.value=at.state.spotLightMatrix,$t.spotLightMap.value=at.state.spotLightMap,$t.pointShadowMatrix.value=at.state.pointShadowMatrix),rt.numLightProbeGrids=Ch(S.state.lightProbeGridArray),rt.currentProgram=Se,rt.uniformsList=null,Se}function wf(A,X,ut,rt,at){let Bt=xt.get(A),Zt=Bt.currentProgram.id+","+rt+","+at,zt=Bt.programVariants.get(Zt);return zt===void 0?(zt=lr(A,X,ut),Bt.programVariants.set(Zt,zt)):(Bt.currentProgram=zt,Bt.uniformsList=null,Bt.outputColorSpace=rt,Bt.toneMapping=at),zt}function Ph(A){if(A.uniformsList===null){let X=A.currentProgram.getUniforms();A.uniformsList=Qs.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function Ih(A,X){let ut=xt.get(A);ut.outputColorSpace=X.outputColorSpace,ut.batching=X.batching,ut.batchingColor=X.batchingColor,ut.instancing=X.instancing,ut.instancingColor=X.instancingColor,ut.instancingMorph=X.instancingMorph,ut.skinning=X.skinning,ut.morphTargets=X.morphTargets,ut.morphNormals=X.morphNormals,ut.morphColors=X.morphColors,ut.morphTargetsCount=X.morphTargetsCount,ut.numClippingPlanes=X.numClippingPlanes,ut.numIntersection=X.numClipIntersection,ut.vertexAlphas=X.vertexAlphas,ut.vertexTangents=X.vertexTangents,ut.toneMapping=X.toneMapping}function Tf(A,X,ut,rt,at){X.isScene!==!0&&(X=mt),vt.resetTextureUnits();let Bt=X.fog,Zt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?X.environment:null,zt=et===null?P.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:be.workingColorSpace,qt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,ee=E.get(rt.envMap||Zt,qt),oe=rt.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,Se=!!ut.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),$t=!!ut.morphAttributes.position,ve=!!ut.morphAttributes.normal,Ve=!!ut.morphAttributes.color,Le=Ln;rt.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Le=P.toneMapping);let Ie=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,nn=Ie!==void 0?Ie.length:0,Kt=xt.get(rt),hn=S.state.lights;if(W===!0&&(Q===!0||A!==pt)){let De=A===pt&&rt.id===it;dt.setState(rt,A,De)}let Ee=!1,es=!1;rt.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==hn.state.version||at.isBatchedMesh&&Kt.batching===!1||!at.isBatchedMesh&&Kt.batching===!0||at.isBatchedMesh&&Kt.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&Kt.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&Kt.instancing===!1||!at.isInstancedMesh&&Kt.instancing===!0||at.isSkinnedMesh&&Kt.skinning===!1||!at.isSkinnedMesh&&Kt.skinning===!0||at.isInstancedMesh&&Kt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Kt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Kt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Kt.instancingMorph===!1&&at.morphTexture!==null||Kt.envMap!==ee||rt.fog===!0&&Kt.fog!==Bt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==dt.numPlanes||Kt.numIntersection!==dt.numIntersection)||Kt.vertexAlphas!==oe||Kt.vertexTangents!==Se||Kt.morphTargets!==$t||Kt.morphNormals!==ve||Kt.morphColors!==Ve||Kt.morphTargetsCount!==nn||Kt.numLightProbeGrids!==Ch(S.state.lightProbeGridArray)?Ee=!0:(Kt.outputColorSpace!==zt||Kt.toneMapping!==Le)&&(es=!0):(Ee=!0,Kt.__version=rt.version);let sn=Kt.currentProgram;(Ee===!0||es===!0)&&(sn=es===!0?wf(rt,X,at,zt,Le):lr(rt,X,at),F&&rt.isNodeMaterial&&F.onUpdateProgram(rt,sn,Kt));let pa=!1,Fi=!1,ns=!1,we=sn.getUniforms(),Ke=Kt.uniforms;if(H.useProgram(sn.program)&&(pa=!0,Fi=!0,ns=!0),rt.id!==it&&(it=rt.id,Fi=!0),pa||pt!==A){H.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),we.setValue(U,"projectionMatrix",A.projectionMatrix),we.setValue(U,"viewMatrix",A.matrixWorldInverse);let Ye=we.map.cameraPosition;Ye!==void 0&&Ye.setValue(U,_t.setFromMatrixPosition(A.matrixWorld)),Z.logarithmicDepthBuffer&&we.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&we.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),pt!==A&&(pt=A,Fi=!0,ns=!0)}if(Kt.needsLights&&(hn.state.sunShadowMap.length>0&&we.setValue(U,"sunShadowMap",hn.state.sunShadowMap,vt),hn.state.directionalShadowMap.length>0&&we.setValue(U,"directionalShadowMap",hn.state.directionalShadowMap,vt),hn.state.spotShadowMap.length>0&&we.setValue(U,"spotShadowMap",hn.state.spotShadowMap,vt),hn.state.pointShadowMap.length>0&&we.setValue(U,"pointShadowMap",hn.state.pointShadowMap,vt)),at.isSkinnedMesh){we.setOptional(U,at,"bindMatrix"),we.setOptional(U,at,"bindMatrixInverse");let De=at.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),we.setValue(U,"boneTexture",De.boneTexture,vt))}at.isBatchedMesh&&(we.setOptional(U,at,"batchingTexture"),we.setValue(U,"batchingTexture",at._matricesTexture,vt),we.setOptional(U,at,"batchingIdTexture"),we.setValue(U,"batchingIdTexture",at._indirectTexture,vt),we.setOptional(U,at,"batchingColorTexture"),at._colorsTexture!==null&&we.setValue(U,"batchingColorTexture",at._colorsTexture,vt));let On=ut.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&k.update(at,ut,sn),(Fi||Kt.receiveShadow!==at.receiveShadow)&&(Kt.receiveShadow=at.receiveShadow,we.setValue(U,"receiveShadow",at.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&X.environment!==null&&(Ke.envMapIntensity.value=X.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=Cv()),Fi){if(we.setValue(U,"toneMappingExposure",P.toneMappingExposure),Kt.needsLights&&Ef(Ke,ns),Bt&&rt.fog===!0&&wt.refreshFogUniforms(Ke,Bt),wt.refreshMaterialUniforms(Ke,rt,R,Y,S.state.transmissionRenderTarget[A.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let De=w,Ye=0;for(let jn of S.state.lightProbeGridArray)jn.texture!==null&&(De.textures[Ye]=jn.texture,De.min[Ye]=jn.boundingBox.min,De.max[Ye]=jn.boundingBox.max,De.resolution[Ye]=jn.resolution,De.intensity[Ye]=jn.intensity,Ye++);for(let jn in De)De[jn].length=Ye;Ke.probesSH.value=De.textures,Ke.probesMin.value=De.min,Ke.probesMax.value=De.max,Ke.probesResolution.value=De.resolution,Ke.probesIntensity.value=De.intensity}Qs.upload(U,Ph(Kt),Ke,vt)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Qs.upload(U,Ph(Kt),Ke,vt),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&we.setValue(U,"center",at.center),we.setValue(U,"modelViewMatrix",at.modelViewMatrix),we.setValue(U,"normalMatrix",at.normalMatrix),we.setValue(U,"modelMatrix",at.matrixWorld),rt.uniformsGroups!==void 0){let De=rt.uniformsGroups;for(let Ye=0,jn=De.length;Ye<jn;Ye++){let Nh=De[Ye];Gt.update(Nh,sn),Gt.bind(Nh,sn)}}return sn}function Ef(A,X){A.ambientLightColor.needsUpdate=X,A.sunLights.needsUpdate=X,A.sunLightShadows.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function Af(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return tt},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(A,X,ut){let rt=xt.get(A);rt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),xt.get(A.texture).__webglTexture=X,xt.get(A.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:ut,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){let ut=xt.get(A);ut.__webglFramebuffer=X,ut.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,ut=0){et=A,nt=X,tt=ut;let rt=null,at=!1,Bt=!1;if(A){let zt=xt.get(A);if(zt.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(U.FRAMEBUFFER,zt.__webglFramebuffer),Pt.copy(A.viewport),Ot.copy(A.scissor),Jt=A.scissorTest,H.viewport(Pt),H.scissor(Ot),H.setScissorTest(Jt),it=-1;return}else if(zt.__webglFramebuffer===void 0)vt.setupRenderTarget(A);else if(zt.__hasExternalTextures)vt.rebindTextures(A,xt.get(A.texture).__webglTexture,xt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let oe=A.depthTexture;if(zt.__boundDepthTexture!==oe){if(oe!==null&&xt.has(oe)&&(A.width!==oe.image.width||A.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(A)}}let qt=A.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Bt=!0);let ee=xt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ee[X])?rt=ee[X][ut]:rt=ee[X],at=!0):A.samples>0&&vt.useMultisampledRTT(A)===!1?rt=xt.get(A).__webglMultisampledFramebuffer:Array.isArray(ee)?rt=ee[ut]:rt=ee,Pt.copy(A.viewport),Ot.copy(A.scissor),Jt=A.scissorTest}else Pt.copy(j).multiplyScalar(R).round(),Ot.copy(ct).multiplyScalar(R).round(),Jt=ot;if(ut!==0&&(rt=I),H.bindFramebuffer(U.FRAMEBUFFER,rt)&&H.drawBuffers(A,rt),H.viewport(Pt),H.scissor(Ot),H.setScissorTest(Jt),at){let zt=xt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+X,zt.__webglTexture,ut)}else if(Bt){let zt=X;for(let qt=0;qt<A.textures.length;qt++){let ee=xt.get(A.textures[qt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+qt,ee.__webglTexture,ut,zt)}}else if(A!==null&&ut!==0){let zt=xt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,zt.__webglTexture,ut)}it=-1};function Lh(A){let X=xt.get(A);return(X.__readFormat!==A.format||X.__readType!==A.type)&&(X.__readFormat=A.format,X.__readType=A.type,X.__formatReadable=Z.textureFormatReadable(A.format),X.__typeReadable=Z.textureTypeReadable(A.type)),X}this.readRenderTargetPixels=function(A,X,ut,rt,at,Bt,Zt,zt=0){if(!(A&&A.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Zt!==void 0&&(qt=qt[Zt]),Array.isArray(qt)&&(qt=qt[0]),qt){let ee=H.getBoundFramebuffer(U.READ_FRAMEBUFFER);H.bindFramebuffer(U.READ_FRAMEBUFFER,qt);try{let oe=A.textures[zt],Se=oe.format,$t=oe.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+zt);let ve=Lh(oe);if(ve.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-rt&&ut>=0&&ut<=A.height-at&&U.readPixels(X,ut,rt,at,Nt.convert(Se),Nt.convert($t),Bt)}finally{H.bindFramebuffer(U.READ_FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(A,X,ut,rt,at,Bt,Zt,zt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Zt!==void 0&&(qt=qt[Zt]),Array.isArray(qt)&&(qt=qt[0]),qt)if(X>=0&&X<=A.width-rt&&ut>=0&&ut<=A.height-at){let ee=H.getBoundFramebuffer(U.READ_FRAMEBUFFER);H.bindFramebuffer(U.READ_FRAMEBUFFER,qt);let oe=A.textures[zt],Se=oe.format,$t=oe.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+zt);let ve=Lh(oe);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.bufferData(U.PIXEL_PACK_BUFFER,Bt.byteLength,U.STREAM_READ),U.readPixels(X,ut,rt,at,Nt.convert(Se),Nt.convert($t),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),H.bindFramebuffer(U.READ_FRAMEBUFFER,ee);let Le=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await $u(U,Le,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Bt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ve),U.deleteSync(Le),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,ut=0){let rt=Math.pow(2,-ut),at=Math.floor(A.image.width*rt),Bt=Math.floor(A.image.height*rt),Zt=X!==null?X.x:0,zt=X!==null?X.y:0;vt.setTexture2D(A,0),H.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,ut,0,0,Zt,zt,at,Bt),H.unbindTexture()},this.copyTextureToTexture=function(A,X,ut=null,rt=null,at=0,Bt=0){let Zt,zt,qt,ee,oe,Se,$t,ve,Ve,Le=A.isCompressedTexture?A.mipmaps[Bt]:A.image;if(ut!==null)Zt=ut.max.x-ut.min.x,zt=ut.max.y-ut.min.y,qt=ut.isBox3?ut.max.z-ut.min.z:1,ee=ut.min.x,oe=ut.min.y,Se=ut.isBox3?ut.min.z:0;else{let we=Math.pow(2,-at);Zt=Math.floor(A.width*we),zt=Math.floor(A.height*we),A.isDataArrayTexture?qt=Le.depth:A.isData3DTexture?qt=Math.floor(Le.depth*we):qt=1,ee=0,oe=0,Se=0}rt!==null?($t=rt.x,ve=rt.y,Ve=rt.z):($t=0,ve=0,Ve=0);let Ie=Nt.convert(X.format),nn=Nt.convert(X.type),Kt;X.isData3DTexture?(vt.setTexture3D(X,0),Kt=U.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(vt.setTexture2DArray(X,0),Kt=U.TEXTURE_2D_ARRAY):(vt.setTexture2D(X,0),Kt=U.TEXTURE_2D),H.activeTexture(U.TEXTURE0),H.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,X.flipY),H.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),H.pixelStorei(U.UNPACK_ALIGNMENT,X.unpackAlignment);let hn=H.getParameter(U.UNPACK_ROW_LENGTH),Ee=H.getParameter(U.UNPACK_IMAGE_HEIGHT),es=H.getParameter(U.UNPACK_SKIP_PIXELS),sn=H.getParameter(U.UNPACK_SKIP_ROWS),pa=H.getParameter(U.UNPACK_SKIP_IMAGES);H.pixelStorei(U.UNPACK_ROW_LENGTH,Le.width),H.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Le.height),H.pixelStorei(U.UNPACK_SKIP_PIXELS,ee),H.pixelStorei(U.UNPACK_SKIP_ROWS,oe),H.pixelStorei(U.UNPACK_SKIP_IMAGES,Se);let Fi=A.isDataArrayTexture||A.isData3DTexture,ns=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){let we=xt.get(A),Ke=xt.get(X),On=xt.get(we.__renderTarget),De=xt.get(Ke.__renderTarget);H.bindFramebuffer(U.READ_FRAMEBUFFER,On.__webglFramebuffer),H.bindFramebuffer(U.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ye=0;Ye<qt;Ye++)Fi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xt.get(A).__webglTexture,at,Se+Ye),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xt.get(X).__webglTexture,Bt,Ve+Ye)),U.blitFramebuffer(ee,oe,ee+Zt,oe+zt,$t,ve,$t+Zt,ve+zt,U.DEPTH_BUFFER_BIT,U.NEAREST);H.bindFramebuffer(U.READ_FRAMEBUFFER,null),H.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(at!==0||A.isRenderTargetTexture||xt.has(A)){let we=xt.get(A),Ke=xt.get(X);H.bindFramebuffer(U.READ_FRAMEBUFFER,O),H.bindFramebuffer(U.DRAW_FRAMEBUFFER,q);for(let On=0;On<qt;On++)Fi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,we.__webglTexture,at,Se+On):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,we.__webglTexture,at),ns?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ke.__webglTexture,Bt,Ve+On):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ke.__webglTexture,Bt),at!==0?U.blitFramebuffer(ee,oe,ee+Zt,oe+zt,$t,ve,$t+Zt,ve+zt,U.COLOR_BUFFER_BIT,U.NEAREST):ns?U.copyTexSubImage3D(Kt,Bt,$t,ve,Ve+On,ee,oe,Zt,zt):U.copyTexSubImage2D(Kt,Bt,$t,ve,ee,oe,Zt,zt);H.bindFramebuffer(U.READ_FRAMEBUFFER,null),H.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ns?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Kt,Bt,$t,ve,Ve,Zt,zt,qt,Ie,nn,Le.data):X.isCompressedArrayTexture?U.compressedTexSubImage3D(Kt,Bt,$t,ve,Ve,Le.width,Le.height,qt,Ie,Le.data):U.texSubImage3D(Kt,Bt,$t,ve,Ve,Zt,zt,qt,Ie,nn,Le):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Bt,$t,ve,Zt,zt,Ie,nn,Le.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Bt,$t,ve,Le.width,Le.height,Ie,Le.data):U.texSubImage2D(U.TEXTURE_2D,Bt,$t,ve,Zt,zt,Ie,nn,Le);H.pixelStorei(U.UNPACK_ROW_LENGTH,hn),H.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ee),H.pixelStorei(U.UNPACK_SKIP_PIXELS,es),H.pixelStorei(U.UNPACK_SKIP_ROWS,sn),H.pixelStorei(U.UNPACK_SKIP_IMAGES,pa),Bt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&U.generateMipmap(Kt),H.unbindTexture()},this.initRenderTarget=function(A){xt.get(A).__webglFramebuffer===void 0&&vt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?vt.setTextureCube(A,0):A.isData3DTexture?vt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?vt.setTexture2DArray(A,0):vt.setTexture2D(A,0),H.unbindTexture()},this.resetState=function(){nt=0,tt=0,et=null,H.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var te=Math.PI*2,ne=(i,t=0,e=1)=>i<t?t:i>e?e:i,Yt=(i,t,e)=>i+(t-i)*e,Ft=(i,t,e)=>(e=ne((e-i)/(t-i)),e*e*(3-2*e)),ae=(i,t,e,n)=>Yt(i,t,1-Math.exp(-e*n)),_s=i=>(i=(i+Math.PI)%te,i<0&&(i+=te),i-Math.PI),An=(i,t,e,n)=>i+_s(t-i)*(1-Math.exp(-e*n)),Li=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Ce=i=>i[Math.random()*i.length|0],Ut=(i=1,t)=>t===void 0?Math.random()*i:i+Math.random()*(t-i),bl=(i,t)=>{let e=Math.imul(i,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},We=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return Yt(Yt(bl(e,n),bl(e+1,n),a),Yt(bl(e,n+1),bl(e+1,n+1),a),o)*2-1},ys=(i,t,e=4)=>{let n=0,s=.5;for(let r=0;r<e;r++)n+=s*We(i,t),i=i*2.03+17.1,t=t*2.03+9.7,s*=.5;return n},lt=(i=0,t=0,e=0)=>new J(i,t,e),Mt=i=>new Me(i),Ji=(i,t=i)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d",{willReadFrequently:!0})]},je=class{constructor(t=120,e=12,n=0){this.k=t,this.d=e,this.x=n,this.v=0}step(t,e){let n=Math.max(1,Math.ceil(e/.012)),s=e/n;for(;n--;)this.v+=((t-this.x)*this.k-this.v*this.d)*s,this.x+=this.v*s;return this.x}};var Vd=new Xn(new Uint8Array([255,255,255,255]),1,1);Vd.needsUpdate=!0;var ue={uTime:{value:0},uWave:{value:new he(0,0,0,999)},uWaveN:{value:lt(0,0,0)},uBub:{value:new he(0,0,0,0)},uBubN:{value:new Dt(1,0)},uSunD:{value:lt(-.66,.62,-.36).normalize()},uMoonD:{value:lt(.55,.7,-.42).normalize()},uSunC:{value:Mt(16777215)},uMoonC:{value:Mt(16777215)},uDayT:{value:Mt(16777215)},uDayB:{value:Mt(16777215)},uNigT:{value:Mt(16777215)},uNigB:{value:Mt(16777215)},uFogD:{value:Mt(16777215)},uFogN:{value:Mt(16777215)},uShad:{value:Vd},uBlob:{value:[new he,new he,new he,new he]},uFoot:{value:[new he,new he,new he,new he]},uAur:{value:0},uExpo:{value:1}},Pv=(i,t,e=1)=>(i.set(t),i.r*=e,i.g*=e,i.b*=e,i),Bd={base:[[16768162,2.35],[10469631,1.4],[10473471,.78],[10469242,.42],[4483292,.5],[2783884,.28],[14085318,.95],[1783655,.62]],dusk:[[16751196,2],[16752006,1.15],[12164072,.72],[14256774,.42],[10518496,.62],[12611471,.36],[16758682,.82],[15043232,.55]]},ph={};for(let i in Bd)ph[i]=Bd[i].map(([t,e])=>Pv(Mt(0),t,e));function mh(i){[ue.uSunC,ue.uMoonC,ue.uDayT,ue.uDayB,ue.uNigT,ue.uNigB,ue.uFogD,ue.uFogN].forEach((t,e)=>t.value.copy(ph.base[e]).lerp(ph.dusk[e],i))}mh(0);var zd=`
precision highp float; precision highp int;
uniform float uTime, uAur, uExpo;
uniform vec4 uWave, uBub; uniform vec3 uWaveN; uniform vec2 uBubN;
uniform vec3 uSunD, uMoonD, uSunC, uMoonC, uDayT, uDayB, uNigT, uNigB, uFogD, uFogN;
uniform vec4 uBlob[4]; uniform vec4 uFoot[4];
uniform sampler2D uShad;
/* x: night amount, y: wave rim, z: bubble rim, w: inside bubble */
vec4 timeAt(vec3 p){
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
  vec2 a = p.xz - uSunD.xz/uSunD.y*p.y, b = p.xz - uMoonD.xz/uMoonD.y*p.y;
  return vec2(texture(uShad,a/44.+.5).r, texture(uShad,b/44.+.5).g);
}
float blobs(vec3 p){
  float s=1.;
  for(int i=0;i<4;i++){ vec4 b=uBlob[i]; vec2 d=(p.xz-b.xy)/max(b.z,.01); s*=1.-b.w*exp(-dot(d,d)*2.2); }
  return s;
}
vec3 lit(vec3 alb, vec3 N, float n, vec2 sh, float ao, float wrap){
  float s = max((dot(N,uSunD)+wrap)/(1.+wrap),0.), m = max((dot(N,uMoonD)+wrap)/(1.+wrap),0.);
  float u = N.y*.5+.5;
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
  float f = 1.-exp(-pow(max(d-10.,0.)*.027*k,1.35));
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
float fb(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*vn(p); p=p*2.03+vec2(7.1,3.7); a*=.5; } return s; }
`,Hd=/precision highp float; precision highp int;\n/;function Oe(i){let t=new fn({vertexShader:zd.replace(Hd,"")+i.v,fragmentShader:zd.replace(Hd,"")+i.f,uniforms:Object.assign({},ue,i.u||{}),defines:i.d||{},side:i.side??hi,transparent:!!i.blend,depthWrite:i.dw??!i.blend,blending:i.blend||ui});return i.a2c&&(t.alphaToCoverage=!0),i.pre&&(t.premultipliedAlpha=!0),t}var Gd=(i,t,e)=>{let n=ue.uWave.value;return Math.hypot(i-n.x,t-n.y,e-n.z)<n.w?ue.uWaveN.value.y:ue.uWaveN.value.x};function mn(i,t,e){let n=ue.uWave.value,s=ue.uBub.value,r=Math.hypot(i-n.x,t-n.y,e-n.z)<n.w?ue.uWaveN.value.y:ue.uWaveN.value.x;return s.w>.01&&(r=Yt(r,ue.uBubN.value.x,1-Ft(-.42,.12,Math.hypot(i-s.x,t-s.y,e-s.z)-s.w))),r}function Wd(i){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!1,antialias:!0,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!i});if(!e)return null;let n=new yl({canvas:t,context:e,antialias:!0});return n.outputColorSpace=wi,n.toneMapping=Ln,n}var Ni=11.4,Dn=22,G={pond:{x:1.4,z:-7.6,rx:4.6,rz:2.7},sit:{x:.9,z:-3.5,r:1.35},oak:{x:8.9,z:-4,r:1.35},cones:{x:6.9,z:-2},nest:{x:-8.3,z:-3.2},stump:{x:-6.1,z:3.4,r:.85},mush:{x:6.3,z:5.2},rune:{x:-4.7,z:-6.3,r:.75},bud:{x:9.6,z:1.9},door:{x:-10.9,z:.6,r:1},leaves:{x:-2.4,z:7.4},dig:{x:2.6,z:8.2},meadow:{x:1.9,z:1.6},flies:{x:-8.6,z:6.6},log:{x:4.4,z:-4.6}},Ms=(i,t)=>{let e=Math.atan2((t-G.pond.z)/G.pond.rz,(i-G.pond.x)/G.pond.rx);return Math.hypot((i-G.pond.x)/G.pond.rx,(t-G.pond.z)/G.pond.rz)-(1+.1*Math.sin(e*3+1)+.05*Math.sin(e*5))},de=(i,t)=>{let e=Math.hypot(i,t*1.04),n=Ms(i,t),s=ys(i*.16+5,t*.16+2,3)*.55+We(i*.9,t*.9)*.035;return s*=Ft(-.1,1.2,n)*.8+.2,s+=Ft(12,23,e)*(t<0&&Math.abs(i-1)<9?Yt(.5,2.4,Ft(3,9,Math.abs(i-1))):2.4)*(t>4?.35:1),s-(1-Ft(-.35,.16,n))*.75},nr=-.22,Iv=[[[0,13],[.4,6],[-.6,1.5],[.2,-2]],[[-.6,1.5],[-4,.4],[-7,-1.6]],[[-.2,.8],[3.6,-.6],[6.6,-1.4]],[[.3,5],[3.2,4.6],[5.4,4.6]],[[-3.6,.5],[-5.2,2],[-9.4,.9]]],Xd=(i,t)=>{let e=99;for(let n of Iv)for(let s=0;s<n.length-1;s++){let[r,a]=n[s],o=n[s+1][0]-r,l=n[s+1][1]-a,c=ne(((i-r)*o+(t-a)*l)/(o*o+l*l));e=Math.min(e,Math.hypot(i-r-o*c,t-a-l*c))}return e+We(i*1.1,t*1.1)*.22},wl=[{x:G.oak.x,z:G.oak.z,r:1.15},{x:G.stump.x,z:G.stump.z,r:.92},{x:G.rune.x,z:G.rune.z,r:.75},{x:G.door.x,z:G.door.z,r:1.15},{x:G.bud.x,z:G.bud.z,r:.5},{x:G.pond.x-2.2,z:G.pond.z,r:2.75},{x:G.pond.x+2.2,z:G.pond.z,r:2.75},{x:G.pond.x,z:G.pond.z,r:2.95}];function Lv(i=256){let t=new Uint8Array(i*i*4),e=Li(3),n=[4,8,16,32,64,128].map(a=>{let o=new Float32Array(a*a*4);for(let l=0;l<o.length;l++)o[l]=e();return[a,o]}),s=([a,o],l,c,d)=>{l*=a,c*=a;let h=Math.floor(l),u=Math.floor(c),p=l-h,m=c-u;p=p*p*(3-2*p),m=m*m*(3-2*m);let v=(g,x)=>o[(g%a+a*(x%a))*4+d];return Yt(Yt(v(h,u),v(h+1,u),p),Yt(v(h,u+1),v(h+1,u+1),p),m)};for(let a=0;a<i;a++)for(let o=0;o<i;o++){let l=o/i,c=a/i,d=(o+i*a)*4;t[d]=255*ne((s(n[0],l,c,0)*.5+s(n[1],l,c,0)*.27+s(n[2],l,c,0)*.15+s(n[3],l,c,0)*.08)*1.5-.25),t[d+1]=255*ne((s(n[2],l,c,1)*.5+s(n[3],l,c,1)*.3+s(n[4],l,c,1)*.2)*1.5-.25),t[d+2]=255*ne((s(n[1],l,c,2)*.5+s(n[2],l,c,2)*.3+s(n[3],l,c,2)*.2)*1.5-.25),t[d+3]=255*s(n[5],l,c,3)}let r=new Xn(t,i,i);return r.wrapS=r.wrapT=Gn,r.minFilter=vn,r.magFilter=Ge,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}var Ss={value:null};function Nv(){let[e,n]=Ji(1024),s=Li(11),r=(h,u,p,m,v,g,x)=>{n.save(),n.translate(h,u),n.rotate(p);let _=n.createLinearGradient(0,0,m,0),y=w=>`rgb(${w},${w},${w})`;_.addColorStop(0,y(g*.72)),_.addColorStop(1,y(Math.min(255,g*1.08))),n.fillStyle=_,n.beginPath(),n.moveTo(0,0),x?(n.bezierCurveTo(m*.12,-v*1.1,m*.55,-v*.95,m,0),n.bezierCurveTo(m*.55,v*.95,m*.12,v*1.1,0,0)):(n.bezierCurveTo(m*.2,-v*1.25,m*.85,-v*1.1,m,0),n.bezierCurveTo(m*.85,v*1.1,m*.2,v*1.25,0,0)),n.fill(),n.strokeStyle="rgba(255,255,255,.28)",n.lineWidth=m*.035,n.beginPath(),n.moveTo(m*.05,0),n.lineTo(m*.9,0),n.stroke(),n.restore()},a=(h,u,p)=>{n.save(),n.beginPath(),n.rect(h*512+3,u*512+3,506,506),n.clip(),n.translate(h*512+512/2,u*512+512/2),p(),n.restore()},o=h=>()=>{let u=[];for(let p=0;p<74;p++){let m=s()*te,v=Math.sqrt(s())*512*.37;u.push([Math.cos(m)*v,Math.sin(m)*v,m+(s()-.5)*1.8,v])}u.sort((p,m)=>m[3]-p[3]),u.forEach(([p,m,v,g],x)=>r(p,m,v,512*(h?.125:.14)*(.8+s()*.5),512*(h?.048:.055),Yt(135,238,x/74)*(.9+s()*.15),h))};a(0,0,o(0)),a(1,0,o(1)),a(0,1,()=>{let h=(u,p,m,v,g)=>{n.strokeStyle="rgb(96,84,70)",n.lineWidth=4,n.beginPath(),n.moveTo(u,p),n.lineTo(u+Math.cos(m)*v,p+Math.sin(m)*v),n.stroke();for(let x=0;x<g;x++){let _=x/g,y=u+Math.cos(m)*v*_,w=p+Math.sin(m)*v*_;for(let T of[1,-1]){let S=m+T*(.75-.25*_)+(s()-.5)*.3,f=512*.062*(1-.4*_),M=120+125*s()*(.55+.45*_);n.strokeStyle=`rgb(${M},${M},${M})`,n.lineWidth=4.2,n.lineCap="round",n.beginPath(),n.moveTo(y,w),n.lineTo(y+Math.cos(S)*f,w+Math.sin(S)*f),n.stroke()}}};for(let u=0;u<9;u++){let p=u/9,m=-512*.46+p*512*.8;for(let v of[1,-1])h(m,0,v*(.95-.3*p),512*.4*(1-p*.72),15)}h(-512*.47,0,0,512*.92,34)}),a(1,1,()=>{for(let h=0;h<22;h++){let u=h/22,p=512*.46-u*512*.9,m=512*.4*Math.sin(Math.PI*Math.min(1,.22+u*.8));for(let v of[1,-1])r(0,p,v>0?-.35-u*.5:Math.PI+.35+u*.5,m,512*.03,150+85*u,1)}n.strokeStyle="rgb(170,170,140)",n.lineWidth=5,n.beginPath(),n.moveTo(0,512*.48),n.lineTo(0,-512*.42),n.stroke()});let l=n.getImageData(0,0,1024,1024).data,c=new Uint8Array(1024*1024*4);for(let h=0;h<c.length;h+=4){let u=l[h+3];c[h]=c[h+1]=c[h+2]=u>40?l[h]:170,c[h+3]=u}let d=new Xn(c,1024,1024);return d.minFilter=vn,d.magFilter=Ge,d.generateMipmaps=!0,d.anisotropy=4,d.needsUpdate=!0,d}var _n=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.a=[],this.i=[]}v(t,e,n,s,r){return this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.c.push(n.r,n.g,n.b),this.u.push(s[0],s[1]),this.a.push(...r),this.p.length/3-1}geo(t,e,n,s,r){let a=this.p.length/3,o=t.attributes.position,l=t.attributes.normal,c=t.attributes.uv,d=new le().getNormalMatrix(e),h=lt(),u=lt();for(let p=0;p<o.count;p++){h.fromBufferAttribute(o,p),u.fromBufferAttribute(l,p);let m=r?r(h,u,n):n;h.applyMatrix4(e),u.applyMatrix3(d).normalize(),this.v(h,u,m,c?[c.getX(p),c.getY(p)]:[0,0],s)}if(t.index)for(let p of t.index.array)this.i.push(p+a);else for(let p=0;p<o.count;p++)this.i.push(p+a)}build(){let t=new Ne,e=(n,s)=>new tn(new Float32Array(n),s);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("color",e(this.c,3)),t.setAttribute("uv",e(this.u,2)),t.setAttribute("aux",e(this.a,4)),t.setIndex(this.i),t.computeBoundingSphere(),t}},ir=(i,t,e,n=1,s=n,r=n,a=0,o=0,l=0)=>new ge().compose(lt(i,t,e),new ln().setFromEuler(new xn(o,a,l)),lt(n,s,r)),Dv=`
attribute vec3 color; attribute vec4 aux; varying vec3 vC,vN,vP; varying vec2 vU; varying vec4 vA;
void main(){ vC=color; vU=uv; vA=aux; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); w.x+=sin(uTime*1.3+w.z)*aux.z; vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,Uv=`
uniform sampler2D uNo; uniform float uPulse; varying vec3 vC,vN,vP; varying vec2 vU; varying vec4 vA;
void main(){
  vec3 N=normalize(vN), a=vC; vec4 t=timeAt(vP); float m=vA.x;
  if(m>.5&&m<1.5){ float s=texture(uNo,vU*vec2(1.,.55)).g, d=texture(uNo,vU*vec2(2.,.13)+.3).r; a=mix(a,vec3(.05,.045,.05),smoothstep(.62,.72,s)*.85); a*=.82+.3*d; a=mix(a,vec3(.10,.085,.07),smoothstep(.9,.0,vU.y)*smoothstep(.35,.6,d)*.8); }
  else if(m>1.5&&m<2.5){ float r=texture(uNo,vU*vec2(3.,.28)).g, q=texture(uNo,vU*vec2(1.,.4)).r; a*=.45+.95*r; a=mix(a,vec3(.16,.27,.06),smoothstep(.5,.75,q)*smoothstep(2.6,.2,vP.y)*.75); N=normalize(N+vec3(r-.5,0.,r-.5)*.6); }
  else if(m>2.5&&m<3.5){ float r=texture(uNo,vP.xz*.35+vP.y*.31).g, q=texture(uNo,(vP.xy+vP.zz)*.17).r; a*=.7+.6*r; float k=smoothstep(.62,.86,N.y*.62+q*.42); a=mix(a,vec3(.17,.30,.055)*(.65+.8*r),k); N=normalize(N+(r-.5)*.5); }
  vec2 sh=shadAt(vP); if(vP.y>4.) sh=vec2(1.);
  vec3 c=lit(a,N,t.x,sh,vA.w,.15);
  c+=vC*vA.y*t.x*(1.25+.25*sin(uTime*1.6+vP.x*3.))*(1.+uPulse*2.);
  vec3 V=normalize(cameraPosition-vP); c+=pow(1.-max(dot(N,V),0.),3.)*mix(uSunC*.10*sh.x,uMoonC*.22,t.x)*a*2.;
  c+=rimGlow(t)*.55;
  gl_FragColor=fin(fogged(c,vP,t.x,1.));
}`,ia=()=>Oe({v:Dv,f:Uv,u:{uNo:Ss,uPulse:{value:0}}}),Fv=`
attribute vec3 color; attribute vec4 aux; varying vec3 vC,vN,vP; varying vec2 vU; varying vec4 vT; varying float vO;
void main(){
  vec4 w=modelMatrix*vec4(position,1.); float s=aux.x;
  w.x+=(sin(uTime*1.1+aux.y+w.y*.5)+.5*sin(uTime*2.7+aux.y*3.))*s; w.y+=sin(uTime*1.7+aux.y*2.)*s*.5; w.z+=cos(uTime*.9+aux.y*1.7)*s*.7;
  vP=w.xyz; vN=normalize(normal); vC=color; vU=uv; vO=aux.w; vT=timeAt(vP); gl_Position=projectionMatrix*viewMatrix*w; }`,Ov=`
uniform sampler2D uLf; varying vec3 vC,vN,vP; varying vec2 vU; varying vec4 vT; varying float vO;
void main(){
  vec4 x=texture(uLf,vU); float a=clamp((x.a-.42)/max(fwidth(x.a),.02)+.5,0.,1.); if(a<.1) discard;
  vec3 al=vC*(x.r*1.25), N=normalize(vN), V=normalize(cameraPosition-vP);
  vec2 sh=mix(vec2(1.),shadAt(vP),step(vP.y,2.2));
  vec3 c=lit(al,N,vT.x,sh,vO,.35)*mix(.62,1.,vO);
  float back=pow(max(dot(-V,uSunD),0.),2.); c+=(1.-vT.x)*al*vec3(1.2,1.25,.35)*(back*1.3+.22)*vO*sh.x;
  float mb=pow(max(dot(-V,uMoonD),0.),2.); c+=vT.x*al*vec3(.35,.65,1.1)*(mb*.9+.06)*vO;
  c+=rimGlow(vT)*.6*x.r;
  gl_FragColor=vec4(fin(fogged(c,vP,vT.x,1.)).rgb,a);
}`,kv=`
uniform sampler2D uNo,uGT; varying vec3 vP,vN;
void main(){
  vec3 a=texture(uGT,vP.xz/${(Dn*2).toFixed(1)}+.5).rgb; vec4 n1=texture(uNo,vP.xz*.21), n2=texture(uNo,vP.xz*.83);
  a*=.70+.62*n2.g; a*=.88+.24*n1.r;
  vec4 t=timeAt(vP); vec2 sh=shadAt(vP); vec3 N=normalize(vN+vec3(n2.g-.5,0.,n2.b-.5)*.35);
  vec3 c=lit(a,N,t.x,sh,.95,.1);
  c*=mix(1.,blobs(vP),.92);
  float d=pow(n2.a,7.)*smoothstep(.55,.9,n1.g); c+=rimGlow(t)*(.55+.9*n2.g)+t.w*mix(vec3(.9,.6,.2),vec3(.18,.32,1.),uBubN.x)*d*1.6;
  gl_FragColor=fin(fogged(c,vP,t.x,1.));
}`,qd="varying vec3 vP,vN; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",Yd=`
vec3 shove(vec3 r,float k){ vec3 o=vec3(0.); for(int i=0;i<4;i++){ vec2 d=r.xz-uFoot[i].xy; float l=length(d), q=smoothstep(uFoot[i].z,uFoot[i].z*.25,l); o.xz+=d/max(l,.05)*q*.42*k; o.y-=q*.55*k; } return o; }
float gust(vec2 p){ return sin(p.x*.55+uTime*1.25)*.5+sin(p.y*.8-uTime*.95+p.x*.3)*.35+sin((p.x+p.y)*2.1+uTime*2.9)*.15; }`,Bv=`
attribute vec4 aI; attribute vec3 aR; attribute vec3 aC; varying vec3 vC,vP; varying float vH; varying vec4 vT; varying vec2 vS; varying float vB;
${Yd}
void main(){
  float a=aI.w, h=aR.x, y=position.y; vec2 f=vec2(cos(a),sin(a)), sd=vec2(-f.y,f.x);
  vec3 root=aI.xyz; float g=gust(root.xz)*.16+.05;
  vec3 b=vec3(f.x,0.,f.y)*position.z*h*.9; b.xz+=f*aR.y*y*y*h; b.xz+=vec2(1.,.45)*g*y*y*h*1.8;
  b.y=y*h*(1.-.18*y*abs(aR.y)); b.xz+=sd*position.x*aR.z;
  b+=shove(root,1.)*y*h*1.35; b.y=max(b.y,.02);
  vec3 w=root+b; vP=w; vH=y; vC=aC; vT=timeAt(root); vS=shadAt(root+vec3(0.,.2,0.)); vB=blobs(root); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,zv=`
varying vec3 vC,vP; varying float vH; varying vec4 vT; varying vec2 vS; varying float vB;
void main(){
  vec3 V=normalize(cameraPosition-vP); vec3 al=vC*mix(.55,1.55,vH)+vec3(.07,.08,0.)*vH*vH;
  vec3 c=lit(al,normalize(vec3(0.,1.,.15)),vT.x,vS,mix(.6,1.1,vH),.2);
  c+=(1.-vT.x)*al*vec3(1.35,1.2,.25)*vH*vH*vS.x*(.16+.9*pow(max(dot(-V,uSunD),0.),2.));
  c+=vT.x*al*vec3(.35,.8,1.25)*vH*vH*vS.y*(.24+.9*pow(max(dot(-V,uMoonD),0.),2.));
  c*=mix(vB,1.,vH*.35); c+=rimGlow(vT)*(.35+vH*1.1);
  gl_FragColor=fin(fogged(c,vP,vT.x,1.));
}`,Hv=`
attribute vec4 aI; attribute vec4 aR; attribute vec3 aC; attribute vec4 aP; varying vec3 vC,vP; varying vec4 vT; varying float vG,vY; varying vec2 vS;
${Yd}
void main(){
  vec3 root=aI.xyz; float h=aR.x; vT=timeAt(root+vec3(0.,h,0.)); vS=shadAt(root+vec3(0.,.3,0.));
  float night=aR.z, op=smoothstep(.12,.88,mix(1.-vT.x,vT.x,night)); vec3 p=vec3(0.); vG=0.; vY=0.;
  float sw=gust(root.xz)*.10; vec3 sh=shove(root,1.)*h*1.1; vec3 top=vec3(sw,h,sw*.5)+sh;
  if(aP.w<.5){ float y=position.y; p=vec3(position.x*.02,y*h,position.z*.02); p.xz+=(vec2(sw,sw*.5))*y*y; p+=sh*y*y; vC=vec3(.12,.30,.06); vY=y; }
  else {
    float s=aR.y, ti=aP.w<1.5? mix(1.42,.18+aP.y,op) : 0.; float c=cos(ti), sn=sin(ti);
    vec3 q=aP.w<1.5? vec3(position.x*mix(.55,1.,op),0.,position.y): position; float cu=position.y*position.y*.35*op; if(aP.w<1.5){ q=vec3(q.x,q.z*sn+cu*c,q.z*c-cu*sn); }
    float a=aP.x+aI.w; q=vec3(q.x*cos(a)+q.z*sin(a),q.y,-q.x*sin(a)+q.z*cos(a))*s;
    float fx=.55; q=vec3(q.x,q.y*cos(fx)-q.z*sin(fx),q.y*sin(fx)+q.z*cos(fx)); p=top+q; vY=position.y;
    vC=aP.w<1.5? aC*mix(.72,1.12,position.y) : mix(vec3(1.,.62,.08),vec3(.95,.95,.8),night); vG=night*vT.x*(aP.w<1.5? .55+.5*position.y:1.3); }
  vP=root+p; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,Vv=`
varying vec3 vC,vP; varying vec4 vT; varying float vG,vY; varying vec2 vS;
void main(){ vec3 c=lit(vC,normalize(vec3(0.,1.,.35)),vT.x,vS,1.,.35)+vC*(1.-vT.x)*.22*vS.x; c+=vC*vG*1.35+rimGlow(vT)*.6; gl_FragColor=fin(fogged(c,vP,vT.x,1.)); }`,Gv=`
uniform sampler2D uNo; uniform float uDusk; uniform vec3 uAurA,uAurB; varying vec3 vD;
vec3 aurora(vec3 d,float n){
  float az=atan(d.x,-d.z), y=d.y; vec3 o=vec3(0.);
  for(int i=0;i<3;i++){ float f=float(i); float w=texture(uNo,vec2(az*.16+f*.31+uTime*.004,.1+f*.27+uTime*.003)).r;
    float base=.16+f*.13+(w-.5)*.42; float h=y-base; float ray=texture(uNo,vec2(az*1.15+w*.8+f*.4+uTime*.008,f*.33+uTime*.006)).g;
    float v=smoothstep(-.012,.035,h)*exp(-max(h,0.)*mix(10.,3.6,ray)); v*=.30+1.15*ray*ray; v*=smoothstep(1.9,.5,abs(az-.1+f*.2));
    o+=mix(uAurA,uAurB,smoothstep(0.,.32,h))*v*(1.-.22*f); }
  return o;
}
void main(){
  vec3 d=normalize(vD); float y=d.y; vec4 t=timeAt(cameraPosition*vec3(1.,0.,1.)+d*62.);
  vec2 q=d.xz/(max(y,0.)+.32);
  float c1=texture(uNo,q*.085+vec2(uTime*.0022,0.)).r, c2=texture(uNo,q*.21+vec2(uTime*.0035,.4)).b; float cl=smoothstep(.62,.92,c1*.74+c2*.42)*smoothstep(-.02,.16,y);
  vec3 sd=normalize(vec3(-.40,.30,-.85)); float sg=max(dot(d,sd),0.);
  vec3 day=mix(vec3(1.02,.96,.74),vec3(.36,.74,.98),smoothstep(-.05,.17,y)); day=mix(day,vec3(.09,.38,.86),smoothstep(.10,.75,y));
  day+=vec3(1.,.72,.34)*(pow(sg,8.)*.26+pow(sg,60.)*.5); day=mix(day,vec3(1.12,1.06,.98)-vec3(.16,.13,.05)*smoothstep(.4,.9,c2),cl*.82);
  vec3 nig=mix(vec3(.10,.27,.45),vec3(.030,.075,.24),smoothstep(-.03,.34,y)); nig=mix(nig,vec3(.010,.016,.085),smoothstep(.3,1.,y));
  float mw=exp(-pow(dot(d,normalize(vec3(.72,.35,.42)))*2.6,2.)); nig+=mw*(vec3(.10,.10,.26)*c1+vec3(.12,.05,.16)*c2*c2)*smoothstep(.0,.3,y);
  vec2 su=vec2(atan(d.x,-d.z)*26.,asin(clamp(y,-1.,1.))*30.); vec2 si=floor(su), sf=fract(su)-.5; float h=h21(si); vec2 so=(vec2(h21(si+3.1),h21(si+7.7))-.5)*.6;
  float sz=.030+.11*pow(h21(si+1.7),9.); float st=smoothstep(sz,0.,length(sf-so)*(y>.8?1.6:1.))*step(.45,h)*(.55+.45*sin(uTime*(1.+3.*h)+h*40.)); vec3 stars=mix(vec3(1.,.86,.72),vec3(.72,.85,1.2),h21(si+9.))*st*1.5*smoothstep(.02,.22,y);
  vec3 md=normalize(vec3(.34,.42,-.84)); vec3 mx=normalize(cross(vec3(0.,1.,0.),md)), my=cross(md,mx); vec2 mp=vec2(dot(d,mx),dot(d,my)); float mr=length(mp), front=step(0.,dot(d,md));
  float disc=smoothstep(.062,.058,mr)*front; vec3 mc=vec3(1.25,1.2,1.02)*(.80+.28*texture(uNo,mp*2.2+.2).r)*(1.-.35*smoothstep(.0,.062,mr)*smoothstep(-.03,.05,mp.x-mp.y*.6));
  nig+=stars*(1.-disc)*(1.-cl*.6); nig=mix(nig,mc,disc); nig+=front*vec3(.42,.52,.85)*(exp(-mr*9.)*.42+exp(-mr*32.)*.5)*(1.-disc);
  nig+=vec3(.06,.09,.17)*cl*.55;
  vec3 dk=mix(vec3(1.22,.66,.36),vec3(.98,.42,.46),smoothstep(-.02,.17,y)); dk=mix(dk,vec3(.44,.27,.62),smoothstep(.10,.42,y)); dk=mix(dk,vec3(.12,.12,.40),smoothstep(.36,1.,y));
  dk+=vec3(1.1,.45,.12)*(pow(max(dot(d,normalize(vec3(-.12,.02,-1.))),0.),14.)*.7); dk=mix(dk,vec3(1.25,.60,.52),cl*.55*smoothstep(.6,.1,y)); vec3 dks=dk+stars*.7*smoothstep(.2,.6,y);
  dks=mix(dks,mc,disc*.85);
  day=mix(day,dks,uDusk); nig=mix(nig,dks,uDusk);
  vec3 au=aurora(d,t.x); float ga=dot(au,vec3(.33)); nig+=mix(vec3(.16,.19,.24)*ga*.42,au*1.35,uAur)*(1.-disc)*(1.-uDusk*.6)*smoothstep(.02,.1,y);
  vec3 c=mix(day,nig,t.x)+rimGlow(t)*.8;
  c=mix(c,mix(uFogD,uFogN,t.x),smoothstep(.10,-.04,y)*.85);
  gl_FragColor=fin(c);
}`,Wv="varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=p.xyww; }",Xv=`
uniform sampler2D uNo; uniform vec4 uRip[4]; uniform float uDusk; uniform vec3 uAurA; varying vec3 vP,vN; varying float vE;
void main(){
  vec2 p=vP.xz; vec3 V=normalize(cameraPosition-vP); vec4 t=timeAt(vP);
  vec2 g=vec2(texture(uNo,p*.17+vec2(uTime*.012,uTime*.006)).g-texture(uNo,p*.17+vec2(uTime*.012+.012,uTime*.006)).g, texture(uNo,p*.23-vec2(uTime*.010,uTime*.013)).g-texture(uNo,p*.23-vec2(uTime*.010,uTime*.013+.012)).g)*1.1;
  g*=smoothstep(.16,.02,length(fwidth(p)));
  float ring=0.; for(int i=0;i<4;i++){ vec2 d=p-uRip[i].xy; float l=length(d), a=uRip[i].z; float w=(l-a*1.35)*7.; float e=exp(-w*w*.12)*exp(-a*1.3)*uRip[i].w; g+=d/max(l,.05)*sin(w*2.2)*e*.22; ring+=e*max(sin(w*2.2),0.); }
  vec3 N=normalize(vec3(g.x,.55,g.y)); vec3 R=reflect(-V,N); float y=clamp(R.y,0.,1.); float fr=.10+.90*pow(1.-max(dot(N,V),0.),2.6);
  float tree=smoothstep(.30,.20,R.y+(texture(uNo,vec2(atan(R.x,-R.z)*.6,.3)).g-.5)*.26)*smoothstep(.04,.12,abs(R.x+.02));
  vec3 ds=mix(vec3(.98,.97,.85),vec3(.40,.70,.95),smoothstep(.0,.55,y)); ds=mix(ds,vec3(.16,.30,.12),tree*.72);
  vec3 ns=mix(vec3(.13,.30,.50),vec3(.03,.06,.22),smoothstep(0.,.6,y)); ns=mix(ns,vec3(.012,.04,.08),tree*.75);
  vec3 md=normalize(vec3(.34,.42,-.84)); float mg=max(dot(normalize(R*vec3(1.,.8,1.)),md),0.); ns+=vec3(1.1,1.1,1.)*(smoothstep(.9965,.998,mg)*1.1+pow(mg,70.)*.55);
  vec2 sg=p*5.; float sh=h21(floor(sg)); ns+=vec3(.8,.9,1.2)*smoothstep(.16,.0,length(fract(sg+g*1.5)-.5))*step(.86,sh)*(.5+.5*sin(uTime*2.+sh*50.))*(1.-tree);
  ns+=uAurA*uAur*(.10+.5*texture(uNo,vec2(p.x*.09+g.x,uTime*.01)).r)*smoothstep(.1,.5,y);
  vec3 k=mix(vec3(1.2,.62,.38),vec3(.52,.30,.62),smoothstep(.02,.5,y)); ds=mix(ds,mix(k,vec3(.20,.10,.20),tree*.6),uDusk); ns=mix(ns,mix(k,vec3(.20,.10,.20),tree*.6),uDusk);
  vec3 deep=mix(vec3(.05,.24,.25),vec3(.012,.055,.13),t.x), shal=mix(vec3(.22,.48,.34),vec3(.03,.14,.22),t.x); vec3 b=mix(deep,shal,smoothstep(.72,1.,vE));
  vec3 c=mix(b,mix(ds,ns,t.x),clamp(fr,0.,1.));
  float gl=pow(max(dot(R,normalize(vec3(-.40,.34,-.85))),0.),90.); c+=(1.-t.x)*vec3(2.,1.7,1.2)*gl*(1.-uDusk*.4);
  float sp=smoothstep(.84,.97,texture(uNo,p*.62+vec2(uTime*.03,0.)).g*.6+texture(uNo,p*.51-vec2(0.,uTime*.026)).b*.5); c+=sp*mix(vec3(.55,.5,.36),vec3(.16,.26,.5),t.x);
  float edge=smoothstep(.93,1.,vE+(texture(uNo,p*.5+uTime*.01).g-.5)*.08); c=mix(c,mix(vec3(.85,.95,.85),vec3(.25,.45,.65),t.x),edge*.45);
  c+=ring*mix(vec3(.3),vec3(.18,.3,.5),t.x)+rimGlow(t)*.8;
  gl_FragColor=fin(fogged(c,vP,t.x,.8));
}`;function Jd(i,t,e){Ss.value=Lv();let n=Li(77),s={spots:[]},r={value:Nv()},a=(Y,R,D={})=>{let K=new Ae(Y,R);return D.position&&(K.position.copy(D.position),D={...D},delete D.position),Object.assign(K,D),K.matrixAutoUpdate=!!D.move,K.updateMatrix(),i.add(K),K},o=512,l=new Uint8Array(o*o*4),c=new Float32Array(o*o),d=Mt(6265388),h=Mt(4161326),u=Mt(9286970),p=Mt(11111e3),m=Mt(12034674),v=Mt(4876836),g=Mt(5982762),x=Mt(0),_=Y=>255*Math.pow(ne(Y),1/2.2);for(let Y=0;Y<o;Y++)for(let R=0;R<o;R++){let D=(R+.5)/o*2*Dn-Dn,K=(Y+.5)/o*2*Dn-Dn,j=Math.hypot(D,K),ct=ys(D*.22,K*.22,3),ot=ys(D*.7+9,K*.7,2);x.copy(d).lerp(h,Ft(-.25,.35,ct)).lerp(u,Ft(.05,.5,ot)*.65);let z=Xd(D,K),B=Ms(D,K),W=Ft(.62,.18,z)*Ft(13,11,j),Q=Ft(.24,.04,B),st=Ft(11.5,15.5,j+ct*2.5)*(K>5?.35:1);x.lerp(v,st*.7).lerp(g,st*Ft(-.1,.4,ot)*.55);for(let mt of[G.nest,G.oak])x.lerp(g,Ft(2.3,.8,Math.hypot(D-mt.x,K-mt.z)+ot)*.6);x.lerp(p,W*.85).lerp(m,Q);let _t=(R+o*Y)*4;l[_t]=_(x.r),l[_t+1]=_(x.g),l[_t+2]=_(x.b),l[_t+3]=255;let St=(1-W)*(1-Ft(.2,.06,B))*(1-st*.55)*Ft(-.75,-.1,ct+.3);for(let[mt,At]of[[G.sit,1.35],[G.stump,1],[G.nest,1.5],[G.leaves,1],[G.cones,.55],[G.rune,.7],[G.oak,1.7],[G.door,1.3],[G.dig,.35]])St*=Ft(At*.7,At*1.15,Math.hypot(D-mt.x,K-mt.z));c[R+o*Y]=St}let y=new Xn(l,o,o);y.colorSpace=un,y.minFilter=vn,y.magFilter=Ge,y.generateMipmaps=!0,y.anisotropy=4,y.needsUpdate=!0;let w=(Y,R)=>ne(Math.floor((Y+Dn)/(2*Dn)*o),0,o-1)+o*ne(Math.floor((R+Dn)/(2*Dn)*o),0,o-1),T=(Y,R)=>{let D=w(Y,R)*4,K=j=>Math.pow(l[D+j]/255,2.2);return Mt(0).setRGB(K(0),K(1),K(2),wi)};{let R=[],D=[],K=[];for(let ot=0;ot<=150;ot++)for(let z=0;z<=150;z++){let B=z*.4-30,W=ot*.4-38;R.push(B,de(B,W),W);let Q=.12,st=lt(de(B-Q,W)-de(B+Q,W),2*Q,de(B,W-Q)-de(B,W+Q)).normalize();if(D.push(st.x,st.y,st.z),z<150&&ot<150){let _t=z+ot*151;K.push(_t,_t+150+1,_t+1,_t+1,_t+150+1,_t+150+2)}}let ct=new Ne;ct.setAttribute("position",new Qt(R,3)),ct.setAttribute("normal",new Qt(D,3)),ct.setIndex(K),a(ct,Oe({v:qd,f:kv,u:{uNo:Ss,uGT:{value:y}}}))}let S=new _n,f={},M=(Y,R)=>{let D=Math.floor((Math.atan2(Y,-R)/te+.5)*7);return f[D]||=new _n},C=(Y,R,D,K,j=9,ct=1)=>{let ot=Y.length,z=S.p.length/3,B=0;for(let W=0;W<ot;W++){let Q=(Y[W+1]||Y[W]).clone().sub(Y[W-1]||Y[W]).normalize(),st=lt(1,0,0).addScaledVector(Q,-Q.x).normalize(),_t=Q.clone().cross(st);W&&(B+=Y[W].distanceTo(Y[W-1]));for(let St=0;St<=j;St++){let mt=St/j*te,At=st.clone().multiplyScalar(Math.cos(mt)).addScaledVector(_t,Math.sin(mt)),It=typeof R=="function"?R(W/(ot-1),mt):Yt(R,R*.25,W/(ot-1));S.v(Y[W].clone().addScaledVector(At,It),At,D,[St/j*ct,B],[K,0,0,Yt(.62,1,Ft(0,.8,B))])}}for(let W=0;W<ot-1;W++)for(let Q=0;Q<j;Q++){let st=z+W*(j+1)+Q,_t=st+j+1;S.i.push(st,st+1,_t,_t,st+1,_t+1)}},P=(Y,R,D,K,j,ct,ot,z,B,W,Q,st,_t=0)=>{let[St,mt]=[[0,0],[.5,0],[0,.5],[.5,.5]][B],At=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([It,U])=>{let fe=R.clone().addScaledVector(D,It*j).addScaledVector(K,U*ct),ce=ot.clone().addScaledVector(D,It*_t).addScaledVector(K,U*_t).normalize();return Y.v(fe,ce,z,[St+.006+(It*.5+.5)*.488,mt+.006+(.5-U*.5)*.488],[Q,W,0,st])});Y.i.push(At[0],At[1],At[2],At[0],At[2],At[3])},N=(Y,R,D,K,j,ct,ot=.05)=>{let z=M(Y.x,Y.z);for(let B=0;B<D;B++){let W=lt(n()*2-1,n()*2-1,n()*2-1).normalize();W.y=W.y*.9+.1;let Q=Math.pow(n(),.45),st=Y.clone().add(lt(W.x*R*Q,W.y*R*.78*Q,W.z*R*Q)),_t=lt(n()-.5,n()-.5,n()*.6+.5).normalize(),St=lt(0,1,0).cross(_t).normalize().applyAxisAngle(_t,n()*te),mt=_t.clone().cross(St),At=K.clone().multiplyScalar(.78+n()*.42).lerp(Mt(11980602),n()*.16),It=ct*(.75+n()*.5);P(z,st,St,mt,It,It,W,At,j,st.x+st.z,ot,ne(.42+.62*Q*(.62+.38*W.y)))}},F=(Y,R,D)=>{let K=de(Y,R)-.15,j=(n()-.5)*.9,ct=(n()-.5)*.7,ot=B=>lt(Y+j*B*B+Math.sin(B*5+Y)*.08,K+D*B,R+ct*B*B),z=.13+D*.012;C([0,.05,.15,.3,.45,.6,.75,.9,1].map(ot),B=>z*(1.35-B*1.15)*(B<.02?1.35:1),Mt(15789282),1,9);for(let B=0;B<11;B++){let W=.36+.62*B/11,Q=B*2.4+Y,st=Yt(1.5,.5,Ft(.3,1,W))*D/8.5,_t=ot(W).add(lt(Math.cos(Q)*st*.8,.2,Math.sin(Q)*st*.8));B<8&&C([ot(W-.05),ot(W-.02).lerp(_t,.5),_t],.045,Mt(12169892),1,5),N(_t,st,22,Mt(8369198),1,.62,.07)}},I=(Y,R,D)=>{let K=de(Y,R)-.1,j=Mt(n()<.5?3107381:3963448),ct=M(Y,R);C([lt(Y,K,R),lt(Y,K+D*.5,R),lt(Y,K+D,R)],.1+D*.017,Mt(8018498),2,7);let ot=Math.round(D*1.9);for(let z=0;z<ot;z++){let B=z/ot,W=Yt(D*.27,.25,Math.pow(B,.85)),Q=K+.35+B*(D-.4),st=Math.round(Yt(9,5,B));for(let _t=0;_t<st;_t++){let St=_t/st*te+z*1.3+n()*.3,mt=-.34-.16*(1-B)+n()*.1,At=lt(Math.cos(St)*Math.cos(mt),Math.sin(mt),Math.sin(St)*Math.cos(mt)),It=lt(-Math.sin(St),0,Math.cos(St)),U=At.clone().cross(It).negate(),fe=W*(.85+n()*.3),ce=lt(Y,Q,R).addScaledVector(At,fe*.5);P(ct,ce,At,It,fe*.55,fe*.4+.16,lt(Math.cos(St),.55,Math.sin(St)).normalize(),j.clone().multiplyScalar(.75+n()*.4),2,Y+Q,.025,Yt(.5,1,.4+.6*B))}}},O=(Y,R,D,K=6265396,j=0)=>{let ct=de(Y,R);for(let ot=0;ot<4;ot++){let z=ot*1.7+Y;N(lt(Y+Math.cos(z)*D*.5,ct+D*(.42+.22*(ot%2)),R+Math.sin(z)*D*.4),D*.62,16,Mt(K),j,.4*D,.03)}},q=(Y,R,D)=>{let K=de(Y,R),j=M(Y,R),ct=7;for(let ot=0;ot<ct;ot++){let z=ot/ct*te+n(),B=lt(Math.cos(z)*.75,.66,Math.sin(z)*.75).normalize(),W=lt(-Math.sin(z),0,Math.cos(z));P(j,lt(Y,K,R).addScaledVector(B,D*.5),W,B,D*.3,D*.55,lt(B.x*.4,1,B.z*.4).normalize(),Mt(7319098).multiplyScalar(.8+n()*.4),3,Y+ot,.025,.85)}},nt=(Y,R,D,K=.7,j=0,ct=0)=>{let ot=new ds(1,3),z=ot.attributes.position,B=lt();for(let W=0;W<z.count;W++){B.fromBufferAttribute(z,W);let Q=1+We(B.x*1.6+Y,B.y*1.6+B.z*1.3+R)*.22;z.setXYZ(W,B.x*Q,B.y*Q,B.z*Q)}ot.computeVertexNormals(),S.geo(tt(ot),ir(Y,de(Y,R)+D*K*.25+ct,R,D,D*K,D,j),Mt(10131342),[3,0,0,.9])},tt=Y=>{let R=Y.attributes.position,D=Y.attributes.normal,K={};for(let j=0;j<R.count;j++){let ct=[R.getX(j),R.getY(j),R.getZ(j)].map(ot=>ot.toFixed(3)).join();(K[ct]||=[]).push(j)}for(let j in K){let ct=lt();K[j].forEach(ot=>ct.add(lt().fromBufferAttribute(D,ot))),ct.normalize(),K[j].forEach(ot=>D.setXYZ(ot,ct.x,ct.y,ct.z))}return Y},et=[],it=0;for(;et.length<e.trees&&it++<4e3;){let Y=n()*te,R=13.2+Math.pow(n(),.8)*12,D=Math.sin(Y)*R,K=-Math.cos(Y)*R*.92-.6;if(K>9||K>3&&Math.abs(D)<13.6||K<-9&&Math.abs(D-1.2)<3.4+(-K-9)*.28||et.some(ct=>Math.hypot(ct[0]-D,ct[1]-K)<1.9+R*.02)||Math.hypot(D-G.oak.x,K-G.oak.z)<3.4||Math.hypot(D-G.door.x,K-G.door.z)<2.6)continue;et.push([D,K]);let j=R<17;(n()<(j?.52:.25)?F:I)(D,K,j?6.5+n()*3.5:8+n()*5)}for(let Y=0;Y<34;Y++){let R=Y/34*te+n()*.15,D=12.6+n()*2.2,K=Math.sin(R)*D,j=-Math.cos(R)*D;j>8.5||j<-10&&Math.abs(K-1.2)<3||(n()<.5?O(K,j,.8+n()*.7,n()<.5?5212720:7316026):q(K,j,.9+n()*.5),n()<.5&&q(K*.95+n(),j*.95,.7+n()*.4))}for(let Y=0;Y<12;Y++)nt(G.pond.x+Math.cos(Y*1.9)*(G.pond.rx*1.12+n()*.3),G.pond.z+Math.sin(Y*1.9)*(G.pond.rz*1.16+n()*.3),.18+n()*.28,.7,n()*6);[[-11.2,-4.6,.8],[11.3,-1.2,.6],[-3.1,-5,.28],[10.6,5.4,.7],[-9.6,5,.5],[3.6,9.6,.35]].forEach(([Y,R,D])=>nt(Y,R,D,.75,Y)),nt(G.sit.x,G.sit.z,1.5,.26,.3,.02);{let{x:Y,z:R}=G.oak,D=de(Y,R)-.25,K=8.2,j=Math.atan2(.55,-.9),ct=Q=>lt(Y+Math.sin(Q*3)*.28,D+K*Q,R-Q*.6);C([0,.03,.07,.12,.2,.32,.48,.66,.84,1].map(ct),(Q,st)=>{let _t=Math.pow(1-ne(Q/.16),2)*(.55+.5*Math.max(0,Math.sin(st*5+1)));return .86*(1-Q*.55)+_t*.8+Math.sin(st*3+Q*9)*.05},Mt(9071180),2,26,3);for(let[Q,st,_t]of[[.4,.5,3.4],[2.4,.55,3.2],[4,.6,3],[5.4,.48,3.2],[1.4,.7,2.6],[3.2,.8,2.2]]){let St=ct(st),mt=St.clone().add(lt(Math.cos(Q)*_t,1.1+n(),Math.sin(Q)*_t));C([St,St.clone().lerp(mt,.5).add(lt(0,.35,0)),mt],.3,Mt(8676682),2,8),N(mt,1.75,44,Mt(6987820),0,.82,.05),N(mt.clone().lerp(St,.4).add(lt(0,.9,0)),1.5,34,Mt(6067248),0,.8,.05)}N(ct(1).add(lt(0,.6,0)),2,44,Mt(7645744),0,.85,.05);let ot=lt(-.8,0,.6).normalize(),z=lt(Y,D+.78,R).addScaledVector(ot,.68);s.hollow=z.clone().addScaledVector(ot,.74).setY(de(z.x,z.z));let B=new ln().setFromUnitVectors(lt(0,0,1),ot),W=new ge().compose(z,B,lt(1,1,1));S.geo(new Fe(.5,20,14).scale(.7,1.24,.3),W,Mt(1839628),[0,0,0,.3]),S.geo(new Gi(.53,.095,8,26).scale(.7,1.22,1.2),W,Mt(8215874),[2,0,0,.85])}{let{x:Y,z:R}=G.door,D=de(Y,R)-.2,K=j=>lt(Y-j*.9,D+7.6*j,R-j*.7);C([0,.03,.08,.16,.3,.5,.75,1].map(K),(j,ct)=>.8*(1-j*.55)+Math.pow(1-ne(j/.14),2)*(.4+.4*Math.max(0,Math.sin(ct*4))),Mt(8151632),2,24,3);for(let[j,ct,ot]of[[.6,.55,2.8],[2.6,.6,2.6],[4.4,.66,2.6],[5.6,.8,2]]){let z=K(ct),B=z.clone().add(lt(Math.cos(j)*ot,1+n(),Math.sin(j)*ot));C([z,z.clone().lerp(B,.5).add(lt(0,.3,0)),B],.24,Mt(8019787),2,7),N(B,1.6,40,Mt(6265396),0,.8,.05)}N(K(1),1.8,40,Mt(6989366),0,.8,.05),s.doorF=lt(.9,0,.44).normalize(),s.doorP=lt(Y,D+.62,R).addScaledVector(s.doorF,.97)}{let{x:Y,z:R}=G.stump,D=de(Y,R)-.1;C([lt(Y,D,R),lt(Y,D+.12,R),lt(Y,D+.3,R),lt(Y+.03,D+.72,R)],(ot,z)=>.7+Math.pow(1-ot,3)*(.18+.24*Math.max(0,Math.sin(z*5)))+Math.sin(z*4)*.02,Mt(9267786),2,24,3);let K=new Ai(.715,30);K.rotateX(-Math.PI/2);let j=K.attributes.position,ct=new zr(.001,.71,34,14);ct.rotateX(-Math.PI/2),S.geo(ct,ir(Y+.03,D+.722,R),Mt(14267004),[0,0,0,1],(ot,z,B)=>B.clone().multiplyScalar(.78+.3*Math.abs(Math.sin(Math.hypot(ot.x,ot.z)*32+We(ot.x*4,ot.z*4))))),s.stumpTop=lt(Y,D+.75,R)}{let{x:Y,z:R}=G.log,D=de(Y,R);C([lt(Y-1.2,D+.14,R+.5),lt(Y,D+.2,R),lt(Y+1.2,D+.22,R-.35)],()=>.2,Mt(15723232),1,10)}O(G.nest.x-1.5,G.nest.z-.9,1.7,6002230),O(G.nest.x+.4,G.nest.z-1.9,1.35,6989114),q(G.nest.x-1.3,G.nest.z+.9,.9),O(G.bud.x+1.6,G.bud.z-.6,1.2,5214010),q(G.bud.x+.8,G.bud.z+1,.8),q(G.rune.x-1.1,G.rune.z-.4,.9),q(G.rune.x+1,G.rune.z-.7,.7),q(G.stump.x-1,G.stump.z-.6,.8),q(G.door.x+.5,G.door.z-1.5,.8);let pt=new Fe(1,14,8,0,te,0,Math.PI*.52),Pt=new li(.6,1,1,8,1,!0);s.capG=pt;let Ot=(Y,R,D,K,j=.9)=>{let ct=de(Y,R);S.geo(Pt,ir(Y,ct+D*.5,R,D*.16,D,D*.16),Mt(15984338),[0,j*.12,0,.9]),S.geo(pt,ir(Y,ct+D*.82,R,D*.52,D*.46,D*.52,0,n()*.2-.1,n()*.2-.1),Mt(K),[0,j,0,1])},Jt=[16743004,16757596,7329512,12029183,16748480];for(let[Y,R,D]of[[-7.4,4.6,5],[-9.6,1.9,4],[8,-5.6,4],[-5.6,-5.7,4],[10.4,.9,3],[-10.6,-2,4],[7.7,6.4,3],[-3.4,9,3]])for(let K=0;K<D;K++)Ot(Y+(n()-.5)*1.1,R+(n()-.5)*.9,.13+n()*.16,Jt[(K+D)%5]);s.pads=[[-.8,.5,.52],[.5,-.6,.42],[2.1,.7,.48],[-2.4,-.4,.36],[2.9,-.5,.34],[1,1.1,.34],[-1.6,1.2,.3]].map(([Y,R,D],K)=>{let j=new Ai(D,22,.25,te-.5);return j.rotateX(-Math.PI/2),j.rotateY(K*1.7),S.geo(j,ir(G.pond.x+Y,nr+.025,G.pond.z+R),Mt(6134332),[0,0,0,1],(ct,ot,z)=>z.clone().multiplyScalar(.72+.55*Math.hypot(ct.x,ct.z)/D)),lt(G.pond.x+Y,nr+.03,G.pond.z+R)});let ft=ia();s.solid=a(S.build(),ft);let Tt=Oe({v:Fv,f:Ov,a2c:!0,side:He,u:{uLf:r}}),Vt=Object.values(f).map(Y=>a(Y.build(),Tt));s.leafs=Vt;{let Y=(Q,st)=>new en(Q,Q,Object.assign({depthBuffer:!1,minFilter:Ge},st)),R=Y(1024),D=Y(1024),K=Y(512,{generateMipmaps:!0,minFilter:vn}),j=new Hi,ct=new fs,ot=(Q,st)=>new fn({side:He,depthTest:!1,uniforms:{L:{value:st},T:r},vertexShader:`uniform vec3 L; varying vec2 u; varying float y; void main(){ u=uv; y=position.y; vec2 p=position.xz-L.xz/L.y*max(position.y,0.); gl_Position=vec4(p.x/${Dn}.,p.y/${Dn}.,0.,1.); }`,fragmentShader:`uniform sampler2D T; varying vec2 u; varying float y; void main(){ ${Q?"if(texture(T,u).a<.42) discard;":"if(y<.1) discard;"} gl_FragColor=vec4(0.,0.,0.,1.); }`}),z=t.getClearColor(Mt(0)).clone(),B=t.getClearAlpha();t.setClearColor(16777215,1);for(let[Q,st]of[[R,ue.uSunD.value],[D,ue.uMoonD.value]]){j.clear();let _t=new Ae(s.solid.geometry,ot(0,st));_t.frustumCulled=!1,j.add(_t);let St=ot(1,st);Vt.forEach(mt=>{let At=new Ae(mt.geometry,St);At.frustumCulled=!1,j.add(At)}),t.setRenderTarget(Q),t.clear(),t.render(j,ct)}j.clear();let W=new Ae(new ci(2,2),new fn({depthTest:!1,uniforms:{A:{value:R.texture},B:{value:D.texture}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform sampler2D A,B; varying vec2 u; void main(){ vec2 s=vec2(0.); float w=0.; for(int i=-4;i<=4;i++) for(int j=-4;j<=4;j++){ vec2 o=vec2(float(i),float(j))*.00125; float k=exp(-dot(vec2(float(i),float(j)),vec2(float(i),float(j)))*.11); s+=k*vec2(texture(A,u+o).r,texture(B,u+o).r); w+=k; } s/=w; gl_FragColor=vec4(mix(vec2(.24,.30),vec2(1.),s),1.,1.); }"}));W.frustumCulled=!1,j.add(W),t.setRenderTarget(K),t.render(j,ct),t.setRenderTarget(null),t.setClearColor(z,B),ue.uShad.value=K.texture,R.dispose(),D.dispose()}{let Y=[];for(let[z,B,W,Q]of[[0,0,0,1],[.5,.35,1.9,.82],[-.45,.4,3.9,.7]])Y.push([z,B,W,Q]);let R=[],D=[];for(let[z,B,,W]of Y){let Q=R.length/3;for(let[st,_t]of[[-1,0],[1,0],[-.72,.5],[.72,.5],[0,1]])R.push(st+z*5,_t*W,B*.16);D.push(Q,Q+1,Q+2,Q+2,Q+1,Q+3,Q+2,Q+3,Q+4)}let K=Oe({v:Bv,f:zv,side:He}),j={},ct=0,ot=0;for(;ct<e.grass&&ot++<e.grass*9;){let z=Math.sqrt(n())*17.5,B=n()*te,W=Math.cos(B)*z,Q=Math.sin(B)*z*.95-.5,st=c[w(W,Q)];if(n()>st)continue;let _t=Ft(8,14,z),St=de(W,Q),mt=(.18+n()*.17+_t*.22+Math.max(0,ys(W*.35,Q*.35,2))*.34)*(.5+.5*st)*Yt(.55,1,Ft(1,2.6,Math.min(Math.hypot(W-G.sit.x,Q-G.sit.z-2.3),Math.hypot(W-G.cones.x,Q-G.cones.z),Math.hypot(W-G.nest.x-.4,Q-G.nest.z-.8)))),At=Math.floor((W+18)/9)+","+Math.floor((Q+18)/9),It=j[At]||={i:[],r:[],c:[]},U=T(W,Q).multiplyScalar(.92+n()*.42);It.i.push(W,St-.02,Q,n()*te),It.r.push(mt,.25+n()*.55,.03+n()*.02),It.c.push(U.r,U.g,U.b),ct++}s.grass=Object.values(j).map(z=>{let B=new Jn;B.setAttribute("position",new Qt(R,3)),B.setIndex(D);let W=(It,U,fe)=>B.setAttribute(It,new In(new Float32Array(U),fe));W("aI",z.i,4),W("aR",z.r,3),W("aC",z.c,3);let Q=z.i.length/4;B.instanceCount=Q;let st=0,_t=0,St=0;for(let It=0;It<Q;It++)st+=z.i[It*4],_t+=z.i[It*4+1],St+=z.i[It*4+2];let mt=lt(st/Q,_t/Q,St/Q),At=0;for(let It=0;It<Q;It++)At=Math.max(At,mt.distanceTo(lt(z.i[It*4],z.i[It*4+1],z.i[It*4+2])));return B.boundingSphere=new ai(mt,At+.8),B.userData={full:Q},a(B,K)})}{let Y=[],R=[],D=[],K=(...mt)=>{let At=Y.length/3;mt.forEach(([It,U])=>{Y.push(...It),R.push(...U)});for(let It=1;It<mt.length-1;It++)D.push(At,At+It,At+It+1)};K([[-1,0,0],[0,0,0,0]],[[1,0,0],[0,0,0,0]],[[1,1,0],[0,0,0,0]],[[-1,1,0],[0,0,0,0]]),K([[0,0,-1],[0,0,0,0]],[[0,0,1],[0,0,0,0]],[[0,1,1],[0,0,0,0]],[[0,1,-1],[0,0,0,0]]);for(let mt=0;mt<7;mt++){let At=[mt/7*te,mt%2*.22,0,1];K([[0,.05,0],At],[[.2,.42,0],At],[[.23,.72,0],At],[[.1,.97,0],At],[[-.1,.97,0],At],[[-.23,.72,0],At],[[-.2,.42,0],At])}let j=[0,0,0,2],ct=[...Array(7)].map((mt,At)=>[[Math.cos(At/7*te)*.24,.06,Math.sin(At/7*te)*.24],j]);K([[0,.16,0],j],...ct,ct[0]);let ot=[],z=[],B=[],W=[[16777215,0],[16767050,0],[16746168,0],[11111423,0],[16740193,0],[8382207,1],[13083903,1]],Q=0,st=0;for(s.flowers=[];Q<e.flowers&&st++<9e3;){let mt=n()<.45,At=Math.sqrt(n())*(mt?3.6:14),It=n()*te,U=(mt?G.meadow.x:0)+Math.cos(It)*At,fe=(mt?G.meadow.z:0)+Math.sin(It)*At;if(c[w(U,fe)]<.55||!mt&&ys(U*.5+40,fe*.5,2)<.02)continue;let ce=We(U*.45+7,fe*.45),Z=n()<(mt?.16:.34),H=W[Z?5+(n()*2|0):ne(Math.floor((ce*.5+.5)*5+(n()-.5)*2),0,4)],Lt=Mt(H[0]),xt=de(U,fe),vt=.2+n()*.22;Math.abs(U-G.sit.x)<1.5&&fe>-2.6&&fe<.4&&n()<.85||(ot.push(U,xt,fe,n()*te),z.push(vt,.08+n()*.055,H[1],n()),B.push(Lt.r,Lt.g,Lt.b),H[1]||s.flowers.push(lt(U,xt+vt,fe)),Q++)}let _t=new Jn;_t.setAttribute("position",new Qt(Y,3)),_t.setAttribute("aP",new Qt(R,4)),_t.setIndex(D);let St=(mt,At,It)=>_t.setAttribute(mt,new In(new Float32Array(At),It));St("aI",ot,4),St("aR",z,4),St("aC",B,3),_t.instanceCount=Q,a(_t,Oe({v:Hv,f:Vv,side:He}),{frustumCulled:!1})}{let Y=[],R=[],D=[];for(let ot=0;ot<=5;ot++)for(let z=0;z<56;z++){let B=z/56*te,W=ot/5*(1+.1*Math.sin(B*3+1)+.05*Math.sin(B*5))*1.04;if(Y.push(G.pond.x+Math.cos(B)*G.pond.rx*W,nr,G.pond.z+Math.sin(B)*G.pond.rz*W),R.push(ot/5),ot<5){let Q=ot*56+z,st=ot*56+(z+1)%56;D.push(Q,st,Q+56,st,st+56,Q+56)}}let ct=new Ne;ct.setAttribute("position",new Qt(Y,3)),ct.setAttribute("normal",new Qt(Y.map((ot,z)=>z%3===1?1:0),3)),ct.setAttribute("aE",new Qt(R,1)),ct.setIndex(D),s.rip={value:[0,1,2,3].map(()=>new he(0,0,9,0))},s.ripple=(ot,z,B=1)=>{s.rip.value.reduce((Q,st)=>Q.z>st.z?Q:st).set(ot,z,0,B)},a(ct,Oe({v:qd.replace("void main(){","attribute float aE; varying float vE; void main(){ vE=aE;"),f:Xv,side:He,u:{uNo:Ss,uRip:s.rip,uDusk:s.dusk={value:0},uAurA:s.aurA={value:Mt(2883488)}}}))}s.aurB={value:Mt(1620168)};{let Y=new Fe(1,32,20),R=Oe({v:Wv,f:Gv,side:$e,dw:!1,u:{uNo:Ss,uDusk:s.dusk,uAurA:s.aurA,uAurB:s.aurB}});s.sky=a(Y,R,{frustumCulled:!1,renderOrder:5})}{let Y=(R,D,K)=>{let[j,ct]=Ji(2048,256),ot=Li(R);ct.fillStyle="#fff";for(let B=0;B<150;B++){let W=B/150*2048+ot()*12,Q=W/2048*te-Math.PI,st=Ft(.1,.34,Math.abs(Q)),_t=(60+ot()*120)*K*(.32+.68*st),St=_t*(.17+ot()*.06);for(let mt of[-2048,0,2048]){ct.beginPath(),ct.moveTo(W+mt,256-_t);let At=7;for(let It=1;It<=At;It++){let U=It/At;ct.lineTo(W+mt+St*U*(1+.1*ot()),256-_t+_t*U+5),ct.lineTo(W+mt+St*U*.62,256-_t+_t*U)}for(let It=At;It>=1;It--){let U=It/At;ct.lineTo(W+mt-St*U*.62,256-_t+_t*U),ct.lineTo(W+mt-St*U,256-_t+_t*U+5)}ct.fill()}}ct.fillRect(0,226,2048,30);let z=new oi(j);return z.wrapS=Gn,z.anisotropy=4,z};[[27,9,21,.55,1],[36,12.5,8,.82,.92]].forEach(([R,D,K,j,ct])=>{let ot=new li(R,R,D,64,1,!0,0,te),z=Oe({side:$e,a2c:!0,u:{T:{value:Y(K,0,ct)},uF:{value:j}},v:"varying vec2 vU; varying vec3 vP; void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",f:"uniform sampler2D T; uniform float uF; varying vec2 vU; varying vec3 vP; void main(){ float az=atan(vP.x,-vP.z)/6.2831853+.5; float a=texture(T,vec2(az,vU.y)).a; a=clamp((a-.45)/max(fwidth(a),.02)+.5,0.,1.); if(a<.1) discard; vec4 t=timeAt(vP); vec3 d=mix(vec3(.10,.24,.11),uFogD,uF+.10*(1.-vU.y)), n=mix(vec3(.012,.04,.07),uFogN,uF*.62+.16*(1.-vU.y)); gl_FragColor=vec4(fin(mix(d,n,t.x)+rimGlow(t)*.4).rgb,a); }"});a(ot,z,{position:lt(0,D/2-1.2,-1)})})}{let Y=[],R=[],D=[];for(let j=0;j<7;j++){let ct=-9+j*2.7+n(),ot=-9+n()*8,z=.8+n()*1.1,B=11,W=-.66/.62*B*.72,Q=-.36/.62*B*.5,st=Y.length/3;Y.push(ct-z,-.2,ot,ct+z,-.2,ot,ct+W+z*.7,B,ot+Q,ct+W-z*.7,B,ot+Q),R.push(0,0,1,0,1,1,0,1);for(let _t=0;_t<4;_t++);D.push(st,st+1,st+2,st,st+2,st+3)}let K=new Ne;K.setAttribute("position",new Qt(Y,3)),K.setAttribute("uv",new Qt(R,2)),K.setIndex(D),a(K,Oe({side:He,blend:ms,u:{uDusk:s.dusk},v:"varying vec2 vU; varying vec3 vP; void main(){ vU=uv; vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",f:"uniform float uDusk; varying vec2 vU; varying vec3 vP; void main(){ vec4 t=timeAt(vP); float e=sin(vU.x*3.14159); float a=e*e*smoothstep(0.,.22,vU.y)*smoothstep(1.,.45,vU.y)*(.65+.35*sin(uTime*.35+vP.x*1.3)); a*=smoothstep(3.,8.,distance(vP,cameraPosition)); gl_FragColor=vec4(mix(vec3(1.,.85,.5),vec3(.30,.45,.9)*.45,t.x)*a*.060*smoothstep(7.5,3.,vP.y)*(1.-uDusk*.5),1.); }"}),{frustumCulled:!1,renderOrder:8})}return s.gcol=T,s.M4=ir,s.add=a,s.update=Y=>{s.rip.value.forEach(R=>R.z+=Y)},s}function Zd(i,t,e,n){if(i.e){let m=t-i.e[0],v=e-i.e[1],g=n-i.e[2];if(i.rx){let S=Math.cos(i.rx),f=Math.sin(i.rx),M=v*S+g*f;g=-v*f+g*S,v=M}if(i.rz){let S=Math.cos(i.rz),f=Math.sin(i.rz),M=m*S+v*f;v=-m*f+v*S,m=M}let[x,_,y]=i.r,w=Math.hypot(m/x,v/_,g/y),T=Math.hypot(m/(x*x),v/(_*_),g/(y*y));return T<1e-6?-Math.min(x,_,y):w*(w-1)/T}let[s,r,a]=i.p,o=i.q[0]-s,l=i.q[1]-r,c=i.q[2]-a,d=t-s,h=e-r,u=n-a,p=ne((d*o+h*l+u*c)/(o*o+l*l+c*c));return Math.hypot(d-o*p,h-l*p,u-c*p)-Yt(i.r1,i.r2,p)}function gn(i,t,e,n){let s=1e9;for(let r of i){let a=Zd(r,t,e,n),o=r.k||.1,l=Math.max(o-Math.abs(s-a),0)/o;s=Math.min(s,a)-l*l*o*.25}return s}function Kd(i,t,e,n,s=.004){return lt(gn(i,t+s,e,n)-gn(i,t-s,e,n),gn(i,t,e+s,n)-gn(i,t,e-s,n),gn(i,t,e,n+s)-gn(i,t,e,n-s)).normalize()}function qv(i,t,e,n){let s=Math.ceil((e[0]-t[0])/n)+1,r=Math.ceil((e[1]-t[1])/n)+1,a=Math.ceil((e[2]-t[2])/n)+1,o=new Float32Array(s*r*a),l=(m,v,g)=>m+s*(v+r*g);for(let m=0;m<a;m++)for(let v=0;v<r;v++)for(let g=0;g<s;g++)o[l(g,v,m)]=gn(i,t[0]+g*n,t[1]+v*n,t[2]+m*n);let c=new Int32Array(s*r*a).fill(-1),d=[],h=[],u=[0,1,2,3,4,5,6,7].map(m=>[m&1,m>>1&1,m>>2&1]);for(let m=0;m<a-1;m++)for(let v=0;v<r-1;v++)for(let g=0;g<s-1;g++){let x=u.map(M=>o[l(g+M[0],v+M[1],m+M[2])]),_=0;if(x.forEach((M,C)=>{M<0&&(_|=1<<C)}),_===0||_===255)continue;let y=0,w=0,T=0,S=0;for(let M=0;M<8;M++)for(let C of[1,2,4]){let P=M|C;if(P===M||x[M]<0==x[P]<0)continue;let N=x[M]/(x[M]-x[P]);y+=Yt(u[M][0],u[P][0],N),w+=Yt(u[M][1],u[P][1],N),T+=Yt(u[M][2],u[P][2],N),S++}c[l(g,v,m)]=d.length/3;let f=[t[0]+(g+y/S)*n,t[1]+(v+w/S)*n,t[2]+(m+T/S)*n];for(let M=0;M<2;M++){let C=gn(i,...f),P=Kd(i,...f);f=[f[0]-P.x*C,f[1]-P.y*C,f[2]-P.z*C]}d.push(...f)}let p=(m,v,g,x,_)=>_?h.push(m,v,g,m,g,x):h.push(m,g,v,m,x,g);for(let m=1;m<a-1;m++)for(let v=1;v<r-1;v++)for(let g=1;g<s-1;g++){let x=o[l(g,v,m)]<0;x!==o[l(g+1,v,m)]<0&&p(c[l(g,v-1,m-1)],c[l(g,v,m-1)],c[l(g,v,m)],c[l(g,v-1,m)],x),x!==o[l(g,v+1,m)]<0&&p(c[l(g-1,v,m-1)],c[l(g-1,v,m)],c[l(g,v,m)],c[l(g,v,m-1)],x),x!==o[l(g,v,m+1)]<0&&p(c[l(g-1,v-1,m)],c[l(g,v-1,m)],c[l(g,v,m)],c[l(g-1,v,m)],x)}return{pos:d,idx:h}}var sr;function Yv(){if(sr)return sr;let i=64,t=16,e=i/t,n=Li(5),s=[];for(let a=0;a<t*t*t;a++)s.push([n(),n(),n(),.45+.55*n(),n()]);let r=new Uint8Array(i*i*i*2);for(let a=0;a<i;a++)for(let o=0;o<i;o++)for(let l=0;l<i;l++){let c=(l+.5)/e,d=(o+.5)/e,h=(a+.5)/e,u=Math.floor(c),p=Math.floor(d),m=Math.floor(h),v=0,g=.5;for(let _=-1;_<2;_++)for(let y=-1;y<2;y++)for(let w=-1;w<2;w++){let T=s[(u+w+t)%t+t*((p+y+t)%t+t*((m+_+t)%t))],S=Math.hypot(u+w+T[0]-c,p+y+T[1]-d,m+_+T[2]-h),f=T[3]*(1-Math.pow(S/.82,1.6));f>v&&(v=f,g=T[4])}let x=(l+i*(o+i*a))*2;r[x]=v*255,r[x+1]=g*255}return sr=new Gs(r,i,i,i),Object.assign(sr,{format:fi,type:pn,minFilter:vn,magFilter:Ge,wrapS:Gn,wrapT:Gn,wrapR:Gn,generateMipmaps:!0,unpackAlignment:1}),sr.needsUpdate=!0,sr}var Jv=`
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
}`,Zv=`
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
}`,Kv=`
varying vec3 vQ, vN, vP;
void main(){ vQ=normal; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,$v=`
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
}`,jv=`
attribute vec3 color; varying vec3 vC, vN, vP;
void main(){ vC=color; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,Qv=`
uniform float uN; varying vec3 vC, vN, vP;
void main(){
  vec3 N=normalize(vN), V=normalize(cameraPosition-vP); vec3 vn3=(viewMatrix*vec4(N,0.)).xyz;
  vec3 c=lit(vC,N,uN,vec2(1.),1.,.4)+vC*.3;
  float g=smoothstep(.42,.22,length(vn3.xy-vec2(-.22,.48)));
  c+=mix(vec3(1.),vec3(.7,.85,1.2),uN)*g*.62*step(vC.r,.06);
  c+=pow(1.-max(dot(N,V),0.),3.)*mix(vec3(.3),vec3(.15,.22,.45),uN);
  gl_FragColor=fin(fogged(c,vP,uN,.5));
}`,$d={v:16},jd=[];function Qd(i){$d.v=i,jd.forEach(t=>{t.geometry.instanceCount=Math.min(i,t.userData.max);let e=t.geometry.attributes.aShell,n=t.geometry.instanceCount;for(let s=0;s<n;s++)e.array[s]=s/Math.max(1,n-1)*.97;e.needsUpdate=!0})}function Zi(i){let{pos:t,idx:e}=qv(i.prims,i.lo,i.hi,i.cell),n=t.length/3,s=[],r=[],a=[],o=[],l=[];for(let y=0;y<n;y++){let w=t[y*3],T=t[y*3+1],S=t[y*3+2],f=Kd(i.prims,w,T,S);s.push(f.x,f.y,f.z);let M=i.paint(w,T,S,f);r.push(M.c.r,M.c.g,M.c.b);let C=lt(...M.comb);C.addScaledVector(f,-C.dot(f)*.85),a.push(C.x,C.y,C.z,M.len);let P={};for(let I of i.prims){let O=Math.max(Zd(I,w,T,S),0),q=Math.exp(-O*(I.wk||16));P[I.b]=Math.max(P[I.b]||0,q)}let N=Object.entries(P).sort((I,O)=>O[1]-I[1]).slice(0,4);for(;N.length<4;)N.push([0,0]);let F=N.reduce((I,O)=>I+O[1],0);N.forEach(I=>{o.push(+I[0]),l.push(I[1]/F)})}for(let y of i.extra||[]){let w=t.length/3;t.push(...y.pos),s.push(...y.nor),r.push(...y.col),a.push(...y.fur);for(let T=0;T<y.pos.length/3;T++)o.push(y.bone,0,0,0),l.push(1,0,0,0);y.idx.forEach(T=>e.push(T+w))}let c=new Jn,d=(y,w)=>new tn(new Float32Array(y),w);c.setAttribute("position",d(t,3)),c.setAttribute("normal",d(s,3)),c.setAttribute("color",d(r,3)),c.setAttribute("aFur",d(a,4)),c.setAttribute("skinIndex",new tn(new Uint16Array(o),4)),c.setAttribute("skinWeight",d(l,4)),c.setIndex(e);let h=i.shells||16,u=Math.min(h,$d.v),p=new Float32Array(h);for(let y=0;y<u;y++)p[y]=y/(u-1)*.97;c.setAttribute("aShell",new In(p,1)),c.instanceCount=u;let m={value:0},v=Oe({v:Jv,f:Zv,a2c:!0,u:{uFurT:{value:Yv()},uFreq:{value:i.freq||2.6},uSpike:{value:i.spike||1},uN:m,uGlow:{value:0},uLag:{value:lt()},uFluff:{value:1},uTipC:{value:i.tip||new Me(0,0,0)}}}),g=new Er(c,v);g.frustumCulled=!1,g.userData.max=h;let x=i.joints.map(y=>{let w=new Ys;return w.name=y.n,w}),_={};return i.joints.forEach((y,w)=>{let T=x[w],S=y.parent===void 0?null:i.joints[y.parent];T.position.set(y.p[0]-(S?S.p[0]:0),y.p[1]-(S?S.p[1]:0),y.p[2]-(S?S.p[2]:0)),T.userData.o=T.position.clone(),(S?x[y.parent]:g).add(T),_[y.n]=T}),g.updateMatrixWorld(!0),g.bind(new Ar(x)),jd.push(g),{mesh:g,bones:_,joints:i.joints,uN:m,mat:v}}function bs(i,t,e,n,s,r=.66){let a=Oe({v:Kv,f:$v,u:{uIrisA:{value:t},uIrisB:{value:e},uLidC:{value:n},uLook:{value:new Dt},uLid:{value:0},uJoy:{value:0},uPup:{value:r},uN:s}});return new Ae(new Fe(i,28,20),a)}function Di(i,t,e){let n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s.set([t.r,t.g,t.b],r*3);return i.setAttribute("color",new tn(s,3)),new Ae(i,Oe({v:jv,f:Qv,u:{uN:e}}))}function Ki(i,t,e,n=.004){let s=t.map(([r,a])=>{let o=2.2;for(let l=0;l<80;l++){let c=gn(i,r,a,o);if(c<.001)break;o-=c*.8}return lt(r,a,o+n)});return new Yn(new Vi(s),t.length*5,e,6)}function sa({at:i,h:t,w:e,tilt:n,yaw:s,roll:r,back:a,inner:o,bone:l,fur:c,thick:d=.035,cup:h=.5,tipW:u=.16}){let p=new ge().makeRotationFromEuler(new xn(n,s,r,"YZX")).setPosition(...i),m=16,v=14,g={pos:[],nor:[],col:[],fur:[],idx:[],bone:l},x=y=>e*(Math.pow(Math.sin(Math.PI*ne(.17+y*.83)),.72)*(1-.22*y)+u*0)*(y>.97?.75:1),_=(y,w,T)=>{let S=w*Math.PI/2*.98,f=Math.sin(S)*x(y),M=Math.cos(S),C=-h*e*M*(1-.55*y)*(.55+.45*Math.sin(Math.PI*Math.min(1,y+.25)));return lt(f,y*t-.02,C*1+(T?-d*M:d*0)+y*y*t*.08)};for(let y of[0,1]){let w=g.pos.length/3;for(let T=0;T<=m;T++)for(let S=0;S<=v;S++){let f=T/m,M=S/v*2-1,C=.01,P=_(f,M,y),N=_(Math.min(1,f+C),M,y).sub(_(Math.max(0,f-C),M,y)),F=_(f,Math.min(1,M+C),y).sub(_(f,Math.max(-1,M-C),y)),I=N.cross(F).normalize();I.lengthSq()<.5&&I.set(0,1,0),I.z>0==!!y&&I.negate(),P.applyMatrix4(p),I.transformDirection(p);let O=Math.max(Math.abs(M),Ft(.86,1,f)),q=y?a:o,nt=y?1-.3*Ft(.9,1,O):0,tt=y?1:.8+.2*Ft(.1,.9,f)*(1-.25*(1-Math.abs(M))),et=lt(0,1,-.3).transformDirection(p);g.pos.push(P.x,P.y,P.z),g.nor.push(I.x,I.y,I.z),g.col.push(q.r*tt,q.g*tt,q.b*tt),g.fur.push(et.x*.9,et.y*.9,et.z*.9,y?c*nt:.003)}for(let T=0;T<m;T++)for(let S=0;S<v;S++){let f=w+T*(v+1)+S,M=f+1,C=f+v+1,P=C+1;y?g.idx.push(f,C,M,M,C,P):g.idx.push(f,M,C,M,P,C)}}return g}var ke=(i,t,e,n=1,s=n,r=n,a=0,o=0,l=0)=>new ge().compose(lt(i,t,e),new ln().setFromEuler(new xn(o,a,l)),lt(n,s,r)),yn=Li(21);function tf(i,t,e=0){let n=new _n,s=new Fe(1,7,5);n.geo(new Fe(1,10,8),ke(0,.16,0,.085,.15,.085),Mt(t),[0,e*.5,0,.8]);for(let r=0;r<46;r++){let a=r/46,o=r*2.4,l=.02+a*.29,c=.105*Math.sin(Math.PI*(.12+.8*(1-a)))+.012;n.geo(s,ke(Math.cos(o)*c,l,Math.sin(o)*c,.034*(1.1-a*.5),.013,.038*(1.1-a*.5),-o+Math.PI/2,-.5,0),Mt(i).multiplyScalar(.8+yn()*.4),[0,e,0,1])}return n.build()}function ef(i,t,e,n,s,r,a){let o=de(t,e),l=[14256692,13197866,15118400,10119732,11903034,9064234];for(let c=0;c<r;c++){let d=yn()*te,h=Math.pow(yn(),.6),u=h*n,p=Math.cos(d)*u,m=Math.sin(d)*u,v=s*(1-h*h)*(.75+yn()*.3);if(a){let _=Math.hypot(p-a[0],m-a[1]);v*=Ft(.15,.85,_),v+=Ft(.5,.9,_)*Ft(1.35,.9,_)*.16}let g=ke(t+p,o+v+.02,e+m,.13+yn()*.09,1,.13+yn()*.09,yn()*te,(yn()-.5)*1.1,(yn()-.5)*1.1),x=t_;i.geo(x,g,Mt(l[yn()*6|0]).multiplyScalar(.75+yn()*.5),[0,0,0,Yt(.55,1,yn())])}}var t_=(()=>{let i=new Ne;return i.setAttribute("position",new Qt([-1,0,0,-.3,.16,.5,.45,.16,.42,1,.04,0,.45,.16,-.42,-.3,.16,-.5,0,.02,0],3)),i.setAttribute("uv",new Qt(new Float32Array(14),2)),i.setIndex([6,0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0]),i.computeVertexNormals(),i})();function nf(i,t){let e={},n=ia(),s=ia();s.side=He;let r=(a,o=n)=>{let l=new Ae(a,o);return i.add(l),l};{let a=new _n;ef(a,G.nest.x,G.nest.z,1.25,.62,420,[.25,.35]),ef(a,G.leaves.x,G.leaves.z,1,.62,330),r(a.build(),s)}e.coneG=tf(10117688,5912608),e.goldG=tf(16766554,14719018,.75),e.stash=[];{let{x:a,z:o}=G.cones,l=de(a,o);[[0,0,0],[.26,0,.1],[-.24,0,.12],[.1,0,.3],[-.1,0,-.22],[.03,.16,.08]].forEach(([c,d,h],u)=>{let p=r(e.coneG);p.position.set(a+c,l+d,o+h),p.rotation.set(1.3+yn()*.4,yn()*6,0),p.scale.setScalar(1.25),e.stash.push(p)})}e.gold=r(e.goldG),e.gold.scale.setScalar(1.35),e.gold.visible=!1,e.carry=r(e.coneG),e.carry.scale.setScalar(.95);{let[a,o]=Ji(256,384);o.strokeStyle=o.fillStyle="#fff",o.lineWidth=11,o.lineCap=o.lineJoin="round",o.shadowColor="#fff",o.shadowBlur=10,((...m)=>{o.beginPath(),m.forEach(([v,g])=>o.lineTo(v,g)),o.stroke()})([62,92],[74,178],[128,250],[182,178],[194,92],[152,132],[104,132],[62,92]),[[102,172],[154,172],[128,222]].forEach(([m,v])=>{o.beginPath(),o.arc(m,v,9,0,te),o.fill()}),o.beginPath(),o.arc(128,316,26,.4,5.2),o.stroke(),[[52,292],[204,292],[128,48],[40,50],[216,50]].forEach(([m,v],g)=>{o.beginPath(),o.arc(m,v,g<2?8:6,0,te),o.fill()});let c=new oi(a),d=new ds(1,4),h=d.attributes.position,u=lt();for(let m=0;m<h.count;m++){u.fromBufferAttribute(h,m);let v=1+We(u.x*1.7+3,u.y*1.7+u.z*1.9)*.13;u.multiplyScalar(v),u.z=ne(u.z,-.62,.62),u.x=ne(u.x,-.8,.8),h.setXYZ(m,u.x,u.y,u.z)}d.computeVertexNormals(),e.runeU={value:0};let p=Oe({u:{T:{value:c},uNo:Ss,uOn:e.runeU},v:"varying vec3 vL,vN,vP; void main(){ vL=position; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",f:"uniform sampler2D T,uNo; uniform float uOn; varying vec3 vL,vN,vP; void main(){ vec3 N=normalize(vN); vec4 t=timeAt(vP); float r=texture(uNo,vL.xy*.33+vL.z*.2).g, q=texture(uNo,vL.xy*.12).r; vec3 a=vec3(.30,.31,.33)*(.65+.7*r); a=mix(a,vec3(.16,.29,.06),smoothstep(.60,.85,N.y*.55+q*.5+smoothstep(-.35,-.95,vL.y)*.35)); vec2 u=vec2(vL.x/1.18+.5,(vL.y+.02)/1.62+.5); float g=texture(T,u).a*step(.2,vL.z)*step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.); a*=1.-g*.42; vec3 c=lit(a,normalize(N+(r-.5)*.4),t.x,shadAt(vP),.9,.2); float pu=.72+.28*sin(uTime*1.7); c+=mix(vec3(.15,.75,1.3),vec3(.5,1.1,1.6),uOn)*g*t.x*(pu*1.25+uOn*1.6); c+=rimGlow(t)*.5; gl_FragColor=fin(fogged(c,vP,t.x,1.)); }"});e.rune=r(d,p),e.rune.scale.set(.86,1.22,.62),e.rune.position.set(G.rune.x,de(G.rune.x,G.rune.z)+.92,G.rune.z),e.rune.rotation.set(-.06,.42,.05)}e.mush=[[-1.5,-.2,.66,16743018],[-.75,-.85,.86,16758344],[.15,-1.05,1.05,6476526],[1.05,-.75,.8,11898111],[1.7,0,.6,16747716]].map(([a,o,l,c],d)=>{let h=new _n,u=new li(.13,.19,.62,14,3),p=new Fe(.46,26,14,0,te,0,Math.PI*.56);h.geo(u,ke(0,.31,0),Mt(16181974),[0,.22,0,.85]),h.geo(new Fe(.44,24,8,0,te,Math.PI*.5,Math.PI*.22),ke(0,.58,0,1,.55,1),Mt(16771535),[0,.55,0,.55],(_,y,w)=>w.clone().multiplyScalar(.8+.3*Math.sin(Math.atan2(_.z,_.x)*26))),h.geo(p,ke(0,.56,0,1,.82,1),Mt(c),[0,.62,0,1]);for(let _=0;_<9;_++){let y=_*2.4+d,w=.25+_%3*.36,T=lt(Math.cos(y)*Math.sin(w),Math.cos(w),Math.sin(y)*Math.sin(w));h.geo(new Fe(.075-_%3*.012,10,6),new ge().compose(lt(T.x*.455,.56+T.y*.375,T.z*.455),new ln().setFromUnitVectors(lt(0,1,0),T),lt(1,.32,1)),Mt(16774886),[0,.9,0,1])}let m=ia(),v=r(h.build(),m),g=G.mush.x+a,x=G.mush.z+o;return v.position.set(g,de(g,x)-.02,x),v.rotation.y=d,{m:v,s:l,sp:new je(210,7),i:d,hit:0,u:m.uniforms.uPulse,top:lt(g,de(g,x)+l*.8,x),c:Mt(c)}});{let{x:a,z:o}=G.bud,l=de(a,o);e.budP=lt(a,l+1.05,o);let c=new _n,d=new Vi([lt(0,0,0),lt(.06,.4,.03),lt(-.03,.8,0),lt(0,1.02,0)]);c.geo(new Yn(d,14,.055,8),ke(a,l,o),Mt(5214004),[0,0,0,1]);let h=new ci(1,1,4,8),u=h.attributes.position;for(let I=0;I<u.count;I++){let O=u.getY(I)+.5,q=u.getX(I)*2;u.setXYZ(I,q*.2*Math.sin(Math.PI*Math.pow(O,.75)),.05+Math.sin(O*2.3)*.34-q*q*.05,O*.95)}h.computeVertexNormals();for(let I of[.5,2.2,3.9,5.2])c.geo(h,ke(a,l,o,1,1,1,I),Mt(6137146),[0,0,.004,1]);r(c.build(),s);let p=new ci(1,1,8,12),m=p.attributes.position;for(let I=0;I<m.count;I++){let O=m.getY(I)+.5,q=m.getX(I)*2,nt=.3*Math.pow(Math.sin(Math.PI*Math.min(1,.1+O*.86)),.8);m.setXYZ(I,Math.sin(q*1.1)*nt,O*.86,.2*Math.sin(O*Math.PI*.92)-(1-Math.cos(q*1.1))*nt*.9+O*O*-.05)}p.computeVertexNormals();let v=(I,O,q)=>{let nt=new _n;return nt.geo(p,ke(0,0,0),Mt(I),[0,q,0,1],(tt,et,it)=>it.clone().lerp(Mt(O),Ft(.55,0,tt.y/.86)).multiplyScalar(.9+.12*Math.cos(tt.x*60))),nt.build()},g=v(16748484,16773304,.16),x=v(16740270,16766688,.16);e.petals=[];for(let I=0;I<2;I++)for(let O=0;O<6;O++){let q=new Ae(I?x:g,s),nt=new Qe;nt.position.copy(e.budP),nt.rotation.y=O/6*te+I*.52,nt.scale.setScalar(I?1:.86),q.position.z=.05,nt.add(q),i.add(nt),e.petals.push({m:q,l:I})}e.budOpen=0;let _=Mt(16760878),y=Mt(2759188),w=Mt(16774106),f=Zi({joints:[{n:"b",p:[0,.2,0]}],prims:[{b:0,e:[0,.2,-.03],r:[.16,.15,.2],k:.05},{b:0,e:[0,.22,.17],r:[.115,.11,.1],k:.05}],lo:[-.22,0,-.3],hi:[.22,.4,.32],cell:.034,freq:5,shells:9,paint:(I,O,q)=>({c:q>.11?y.clone().lerp(_,.12):q<-.17?w.clone():Math.sin(q*34+1.2)>.1?_.clone():y.clone(),len:.035,comb:[0,.1,-.9]})}),M=new Qe;M.add(f.mesh);let C=[1,-1].map(I=>{let O=bs(.042,Mt(6965802),Mt(3808268),Mt(16760878),f.uN,.86);return O.position.set(.062*I,.245,.235),O.rotation.y=.35*I,M.add(O),O}),P=new Ai(.15,16);P.scale(1,.62,1),P.translate(.15,0,0),P.rotateX(-Math.PI/2);let N=Oe({side:He,blend:ui,v:"varying vec3 vP; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",f:"varying vec3 vP; void main(){ float n=timeAt(vP).x; gl_FragColor=vec4(mix(vec3(.95,.98,1.),vec3(.4,.55,.85),n),.55); }"}),F=[1,-1].map(I=>{let O=new Ae(P,N);return O.position.set(.05*I,.34,-.02),O.scale.x=I,M.add(O),O});i.add(M),e.bee={g:M,ey:C,wings:F,uN:f.uN,p:e.budP.clone().add(lt(0,.1,0)),out:!1,t:0,yaw:0,lid:1}}{let a=t.doorF,o=new Qe;o.position.copy(t.doorP),o.rotation.y=Math.atan2(a.x,a.z),i.add(o);let l=(v,g)=>{let x=new hs;return x.moveTo(-v,0),x.lineTo(v,0),x.lineTo(v,g-v),x.absarc(0,g-v,v,0,Math.PI),x.lineTo(-v,0),x},c=(v,g)=>new Br(v,{depth:g,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:14}),d=new _n;d.geo(c(l(.31,.84),.05),ke(0,-.4,-.04),Mt(6966324),[2,0,0,.8]),d.geo(c(l(.25,.76),.02),ke(0,-.38,.012),Mt(2759184),[0,0,0,.5]);for(let[v,g,x]of[[-.44,-.52,.1],[.42,-.54,.13]])d.geo(new Fe(x,10,8),ke(v,g,.06,1,.7,1),Mt(9407878),[3,0,0,1]);d.geo(new qn(.6,.07,.22),ke(0,-.46,.1),Mt(9407878),[3,0,0,1]);let h=new Ae(d.build(),n);o.add(h);let u=new _n;u.geo(c(l(.235,.74),.03),ke(.235,0,0),Mt(11032634),[2,0,0,1]);for(let v of[.14,.44])u.geo(new qn(.24,.028,.012),ke(.12,v,.05),Mt(3812386),[0,0,0,1]);u.geo(new Fe(.024,10,8),ke(.41,.3,.06),Mt(16765018),[0,.8,0,1]),u.geo(new Ai(.085,18),ke(.235,.52,.046),Mt(16764522),[0,1.9,0,1]),u.geo(new Gi(.088,.014,6,20),ke(.235,.52,.046),Mt(4862498),[0,0,0,1]),u.geo(new qn(.17,.012,.01),ke(.235,.52,.052),Mt(4862498),[0,0,0,1]),u.geo(new qn(.012,.17,.01),ke(.235,.52,.052),Mt(4862498),[0,0,0,1]);let p=new Qe;p.position.set(-.235,-.37,.035),p.add(new Ae(u.build(),n)),o.add(p);let m=new Ae(new Hr(l(.225,.72),14),Oe({u:{uO:e.doorO={value:0}},v:"varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",f:"uniform float uO; varying vec2 vQ; void main(){ float r=length(vQ-vec2(0.,.30)); vec3 c=mix(vec3(2.2,1.7,.8),vec3(1.2,.55,.18),smoothstep(0.,.45,r)); gl_FragColor=fin(mix(vec3(.02,.01,.01),c,uO)); }"}));m.position.set(0,-.37,.036),o.add(m),e.door=p,e.doorA=0}{let a=Mt(8175683),o=Mt(15332016),l=[{n:"b",p:[0,.12,0]}],c=[{b:0,e:[0,.15,-.02],r:[.2,.145,.21],k:.05},{b:0,e:[.105,.285,.04],r:[.075,.07,.07],k:.05},{b:0,e:[-.105,.285,.04],r:[.075,.07,.07],k:.05},...[1,-1].flatMap(m=>[{b:0,e:[.17*m,.08,-.08],r:[.09,.08,.13],k:.03},{b:0,e:[.14*m,.025,.15],r:[.06,.025,.075],k:.03}])],d=Zi({joints:l,prims:c,lo:[-.32,-.03,-.3],hi:[.32,.42,.3],cell:.03,freq:6,shells:6,paint:(m,v,g)=>({c:a.clone().lerp(o,Ft(.17,.11,v)*Ft(.02,.1,g)).multiplyScalar(.9+We(m*16,g*16)*.14),len:.012,comb:[0,0,-.4]})}),h=new Qe;h.add(d.mesh);let u=[1,-1].map(m=>{let v=bs(.056,Mt(16767050),Mt(13212186),a,d.uN,.72);return v.position.set(.108*m,.3,.075),v.rotation.y=.3*m,h.add(v),v}),p=Di(Ki(c,[[-.12,.165],[-.06,.145],[0,.14],[.06,.145],[.12,.165]],.005),Mt(2767378),d.uN);h.add(p),i.add(h),e.frog={g:h,get pos(){return this.p},ey:u,uN:d.uN,pad:2,p:t.pads[2].clone(),yaw:.2,t:3,j:null,sq:new je(200,10)}}{let a=new _n;a.geo(new li(.17,.17,.045,26),ke(0,0,0),Mt(16762170),[0,.5,0,1]),a.geo(new Gi(.15,.03,8,28),ke(0,.02,0,1,1,1,0,Math.PI/2),Mt(16768368),[0,.5,0,1]);for(let[o,l]of[[1,1],[1,-1],[-1,1],[-1,-1]])a.geo(new li(.022,.022,.055,8),ke(o*.045,0,l*.045),Mt(5911560),[0,0,0,1]);e.button=r(a.build()),e.button.visible=!1}e.mound=[G.dig,{x:G.stump.x+1.05,z:G.stump.z+.55}].map(a=>{let o=new Fe(.42,18,8,0,te,0,Math.PI/2),l=o.attributes.position;for(let h=0;h<l.count;h++)l.setY(h,l.getY(h)*(1+We(l.getX(h)*9,l.getZ(h)*9)*.5));o.computeVertexNormals();let c=new _n;c.geo(o,ke(0,0,0,1,.3,1),Mt(8017462),[2,0,0,.95]);let d=r(c.build());return d.position.set(a.x,de(a.x,a.z)-.02,a.z),d}),e.moundS=[1,1];{let a=[[-.9,.75],[-.62,-.02],[0,-.72],[.62,-.02],[.9,.75],[.38,.34],[-.38,.34],[-.27,.02],[.27,.02],[0,-.42]],o=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0]],l=[],c=[],d=[],h=(m,v,g,x,_,y,w)=>{let T=l.length/3,S=Math.cos(_),f=Math.sin(_);[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([M,C])=>{l.push(m+(M*g*S-C*x*f),v+(M*g*f+C*x*S),0),c.push(M,C,y,w)}),d.push(T,T+1,T+2,T,T+2,T+3)};o.forEach(([m,v],g)=>{let x=a[m],_=a[v];h((x[0]+_[0])/2,(x[1]+_[1])/2,Math.hypot(x[0]-_[0],x[1]-_[1])/2,.022,Math.atan2(_[1]-x[1],_[0]-x[0]),g/9,0)}),a.forEach(([m,v],g)=>h(m,v,.11,.11,0,g/10,1));let u=new Ne;u.setAttribute("position",new Qt(l,3)),u.setAttribute("aQ",new Qt(c,4)),u.setIndex(d),e.starO={value:0};let p=Oe({side:He,blend:ms,u:{uO:e.starO},v:"attribute vec4 aQ; varying vec4 vQ; varying vec3 vP; void main(){ vQ=aQ; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vec4 q=projectionMatrix*vec4(mat3(viewMatrix)*w.xyz,1.); gl_Position=q.xyww; }",f:"uniform float uO; varying vec4 vQ; varying vec3 vP; void main(){ float n=timeAt(cameraPosition*vec3(1.,0.,1.)+normalize(vP)*62.).x; float on=smoothstep(vQ.z,vQ.z+.12,uO*1.15); float a; if(vQ.w<.5) a=exp(-vQ.y*vQ.y*5.)*.42; else { float r=length(vQ.xy); a=smoothstep(1.,0.,r)*.5+smoothstep(.34,.18,r)*1.6+exp(-abs(vQ.x*vQ.y)*70.)*smoothstep(1.,.2,r)*.5; } gl_FragColor=vec4(vec3(.62,.86,1.25)*a*on*n,1.); }"});p.depthTest=!0,e.star=r(u,p),e.star.frustumCulled=!1,e.star.renderOrder=6,e.star.position.set(-5,41,-43),e.star.scale.setScalar(7.8),e.star.rotation.set(.76,.115,0,"YXZ")}return e.update=(a,o,l)=>{e.mush.forEach(h=>{let u=h.sp.step(0,a);h.m.scale.set(h.s*(1-u*.5),h.s*(1+u),h.s*(1-u*.5)),h.hit=Math.max(0,h.hit-a*1.4),h.u.value=h.hit});let c=mn(e.budP.x,e.budP.y,e.budP.z);e.budOpen=ae(e.budOpen,e.budWant&&c<.5?1:0,e.budWant&&c<.5?1.5:1.1,a);let d=Math.sin(o*1.6)*.02;e.petals.forEach(({m:h,l:u})=>{h.rotation.x=Yt(-.1,u?1.18:.8,e.budOpen)+d});{let h=e.bee,u=h.out?1:0;if(h.t+=a,h.lid=ae(h.lid,h.out?0:1,3,a),h.out){let m=h.goal||e.budP,v=h.t*1.1,x=lt(m.x+Math.cos(v)*.9,m.y+.75+Math.sin(h.t*2.3)*.16,m.z+Math.sin(v)*.7).clone().sub(h.p);h.p.addScaledVector(x,1-Math.exp(-2.4*a)),h.yaw=Math.atan2(x.x,x.z)}else{let m=e.budP.clone().add(lt(0,.06,0)),v=m.sub(h.p);h.p.addScaledVector(v,1-Math.exp(-2*a)),h.yaw=ae(h.yaw,.3,2,a)}h.g.position.copy(h.p),h.g.position.y+=h.out?0:Math.sin(o*1.5)*.008-.06,h.g.rotation.set(0,h.yaw,h.out?Math.sin(o*5)*.08:0);let p=u?Math.sin(o*95)*.7:.15;h.wings[0].rotation.z=.35+p,h.wings[1].rotation.z=-.35-p,h.ey.forEach(m=>m.material.uniforms.uLid.value=h.lid),h.uN.value=mn(h.p.x,h.p.y,h.p.z),h.g.visible=h.out||e.budOpen>.12}e.doorA=ae(e.doorA,e.doorWant?1:0,2.2,a),e.door.rotation.y=-e.doorA*1.9,e.doorO.value=ae(e.doorO.value,e.doorWant?1:0,4,a);{let h=e.frog;h.t-=a;let u=0,p=Math.sin(o*3.1)*.03;if(h.j){h.j.t+=a/.75;let g=Math.min(1,h.j.t);h.p.lerpVectors(h.j.a,h.j.b,g),u=4*g*(1-g)*.85,p=g<.15?-.1:.12,g>=1&&(h.j.done&&h.j.done(),h.j=null,t.ripple(h.p.x,h.p.z,.8))}let m=h.sq.step(p,a);h.g.position.set(h.p.x,h.p.y+u,h.p.z),h.g.rotation.y=h.yaw,h.g.scale.set(1-m*.5,1+m,1-m*.5),h.uN.value=mn(h.p.x,h.p.y,h.p.z);let v=o*.37%1<.035?1:0;h.ey.forEach(g=>g.material.uniforms.uLid.value=v)}e.mound.forEach((h,u)=>{h.scale.setScalar(Math.max(.001,h.scale.x+(e.moundS[u]-h.scale.x)*(1-Math.exp(-6*a))))}),e.runeU.value=ae(e.runeU.value,e.runeWant?1:0,1.5,a),e.starO.value=ae(e.starO.value,e.runeWant?1:0,e.runeWant?.9:2,a)},e.frogJump=(a,o)=>{let l=e.frog,c=t.pads[a];l.yaw=Math.atan2(c.x-l.p.x,c.z-l.p.z),l.pad=a,t.ripple(l.p.x,l.p.z,1),l.j={a:l.p.clone(),b:c.clone(),t:0,done:o}},e}var ra={glow:0,star:1,heart:2,leaf:3,note:4,z:5,puff:6,ring:7,petal:8,bang:9,drop:10,scent:11};function e_(){let[t,e]=Ji(512),n=(a,o)=>{e.save(),e.translate(a%4*128+128/2,(a>>2)*128+128/2),e.fillStyle=e.strokeStyle="#fff",e.lineCap=e.lineJoin="round",o(),e.restore()},s=(a,o)=>{let l=e.createRadialGradient(0,0,0,0,0,a);o.forEach(([c,d])=>l.addColorStop(c,`rgba(255,255,255,${d})`)),e.fillStyle=l,e.fillRect(-a,-a,a*2,a*2)};n(0,()=>s(60,[[0,1],[.12,.85],[.3,.32],[.6,.08],[1,0]])),n(1,()=>{s(58,[[0,.7],[.2,.25],[.6,0]]),e.beginPath();for(let a=0;a<8;a++){let o=a%2?7:a%4?34:56,l=a/8*te;e.lineTo(Math.cos(l)*o,Math.sin(l)*o)}e.fill()}),n(2,()=>{e.beginPath(),e.moveTo(0,42),e.bezierCurveTo(-68,-4,-40,-54,0,-22),e.bezierCurveTo(40,-54,68,-4,0,42),e.fill(),e.fillStyle="rgba(255,255,255,.0)"}),n(3,()=>{e.beginPath(),e.moveTo(-50,0),e.bezierCurveTo(-20,-40,30,-34,52,0),e.bezierCurveTo(30,34,-20,40,-50,0),e.fill(),e.globalCompositeOperation="destination-out",e.lineWidth=3,e.globalAlpha=.5,e.beginPath(),e.moveTo(-44,0),e.lineTo(40,0),e.stroke()}),n(4,()=>{e.beginPath(),e.ellipse(-14,30,18,13,-.4,0,te),e.fill(),e.lineWidth=7,e.beginPath(),e.moveTo(1,26),e.lineTo(1,-42),e.quadraticCurveTo(10,-18,30,-12),e.stroke()}),n(5,()=>{e.lineWidth=13,e.beginPath(),e.moveTo(-26,-30),e.lineTo(26,-30),e.lineTo(-26,30),e.lineTo(26,30),e.stroke()}),n(6,()=>{[[0,0,46],[-18,8,34],[20,6,32]].forEach(([a,o,l])=>{e.save(),e.translate(a,o),s(l,[[0,.7],[.5,.42],[1,0]]),e.restore()})}),n(7,()=>{e.lineWidth=5,e.beginPath(),e.arc(0,0,52,0,te),e.stroke(),e.globalAlpha=.25,e.lineWidth=14,e.beginPath(),e.arc(0,0,46,0,te),e.stroke()}),n(8,()=>{e.beginPath(),e.ellipse(0,0,40,22,.3,0,te),e.fill()}),n(9,()=>{e.beginPath(),e.roundRect(-9,-46,18,56,9),e.fill(),e.beginPath(),e.arc(0,34,11,0,te),e.fill()}),n(10,()=>{e.beginPath(),e.arc(0,8,24,0,te),e.fill()}),n(11,()=>{e.lineWidth=9,e.globalAlpha=.8,e.beginPath();for(let a=0;a<=24;a++){let o=a/24;e.lineTo(Math.sin(o*7)*18,46-o*92)}e.stroke()});let r=new oi(t);return r.premultiplyAlpha=!1,r}function sf(i,t,e){let s=new Float32Array(1440),r=new Float32Array(360*4),a=new Float32Array(360*4),o=[],l={value:e_()},c=()=>{let S=new Jn;return S.setAttribute("position",new Qt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),S.setIndex([0,1,2,0,2,3]),S},d={blending:Ro,blendEquation:Ci,blendSrc:Co,blendDst:Xr,transparent:!0,depthWrite:!1},h=c(),u=[s,r,a].map((S,f)=>{let M=new In(S,4);return M.setUsage(fl),h.setAttribute("i"+"ABC"[f],M),M}),p=Oe({u:{T:l},v:"attribute vec4 iA,iB,iC; varying vec2 vU; varying vec4 vC; varying float vA; void main(){ float c=cos(iC.x),s=sin(iC.x); vec2 p=mat2(c,s,-s,c)*position.xy*iA.w; float i=iC.y; vU=(vec2(mod(i,4.),floor(i/4.))+vec2(position.x*.5+.5,.5-position.y*.5)*.96+.02)/4.; vU.y=1.-vU.y; vC=iB; vA=iC.z; vec4 v=viewMatrix*vec4(iA.xyz,1.); if(iC.w>.5) v=viewMatrix*vec4(iA.xyz+vec3(p.x,0.,p.y),1.); else v.xy+=p; gl_Position=projectionMatrix*v; }",f:"uniform sampler2D T; varying vec2 vU; varying vec4 vC; varying float vA; void main(){ float a=texture(T,vU).a*vC.a; if(a<.004) discard; gl_FragColor=vec4(vC.rgb*a,a*(1.-vA)); }"});Object.assign(p,d);let m=new Ae(h,p);m.frustumCulled=!1,m.renderOrder=20,i.add(m);let v={T:ra,L:o,put(S){if(o.length>=360){let f=o.findIndex(M=>!M.keep);o.splice(Math.max(0,f),1)}return S.age=0,S.v||=lt(),S.life||=1,S.rot||=0,S.a??=1,S.s2??=S.s,o.push(S),S},burst(S,f,M,C={}){for(let P=0;P<M;P++){let N=Ut(te),F=C.sp||1.6;v.put({t:S,p:f.clone().add(lt(Ut(-.2,.2),Ut(.1),Ut(-.2,.2)).multiplyScalar(C.w||1)),v:lt(Math.cos(N)*Ut(F),Ut(.4,1)*(C.up??F),Math.sin(N)*Ut(F)),g:C.g??0,s:Ut(.6,1.2)*(C.s||.12),s2:C.s2,c:Mt(Ce(C.c||[16777215])),life:Ut(.7,1.2)*(C.life||1),rot:Ut(te),vr:Ut(-3,3)*(C.vr??1),add:C.add??1,drag:C.drag??1.4,wob:C.wob||0,a:C.a??1})}},hearts(S,f=4){for(let M=0;M<f;M++)v.put({t:ra.heart,p:S.clone().add(lt(Ut(-.35,.35),Ut(.2),Ut(-.1,.2))),v:lt(Ut(-.2,.2),Ut(.6,1),0),s:Ut(.1,.17),c:Mt(Ce([16736138,16748464,16756928])),life:Ut(1,1.6),rot:Ut(-.3,.3),add:.1,wob:.5,drag:.6})},sparkle(S,f=10,M=[16773296,16765562,16777215]){v.burst(ra.star,S,f,{c:M,s:.13,sp:1.3,up:1.6,g:-.6,life:1.1})},leaves(S,f=26){v.burst(ra.leaf,S,f,{c:[14715436,14244138,15775290,12154668,13222458],s:.15,sp:2.4,up:4.2,g:-4.2,life:2.1,add:0,vr:2,drag:1.5,wob:1.2})},ringAt(S,f=16777215,M=.7){v.put({t:ra.ring,p:S.clone().add(lt(0,.06,0)),s:M*.25,s2:M,c:Mt(f),life:.55,add:.5,flat:1,a:.8})},update(S){for(let M=o.length-1;M>=0;M--){let C=o[M];if((C.age+=S)>=C.life){o.splice(M,1);continue}let P=Math.exp(-(C.drag??0)*S);if(C.v.multiplyScalar(P),C.v.y+=(C.g||0)*S,C.p.addScaledVector(C.v,S),C.rot+=(C.vr||0)*S,C.wob&&(C.p.x+=Math.sin(C.age*5+C.life*40)*C.wob*S*.5),C.g<-3){let N=de(C.p.x,C.p.z)+.04;C.p.y<N&&(C.p.y=N,C.v.set(0,0,0),C.vr=0)}C.fn&&C.fn(C,S)}let f=o.length;for(let M=0;M<f;M++){let C=o[M],P=C.age/C.life,N=C.keep?C.a:C.a*Ft(0,.12,P)*Ft(1,.6,P),F=M*4;s[F]=C.p.x,s[F+1]=C.p.y,s[F+2]=C.p.z,s[F+3]=Yt(C.s,C.s2,1-(1-P)*(1-P)),r[F]=C.c.r,r[F+1]=C.c.g,r[F+2]=C.c.b,r[F+3]=N,a[F]=C.rot,a[F+1]=C.t,a[F+2]=C.add??1,a[F+3]=C.flat?1:0}h.instanceCount=f,m.visible=f>0,u.forEach(M=>{M.clearUpdateRanges(),M.addUpdateRange(0,f*4),M.needsUpdate=!0}),T(S)}};{let S=c(),f=e.motes,M=new Float32Array(f*4);for(let N=0;N<M.length;N++)M[N]=Math.random();S.setAttribute("iS",new In(M,4)),S.instanceCount=f;let C=Oe({u:{T:l,uC:v.center={value:lt()},uDusk:t.dusk},v:"attribute vec4 iS; uniform vec3 uC; varying vec2 vU; varying vec4 vC; void main(){ vec3 c=(iS.xyz-.5)*vec3(24.,5.,20.); c+=vec3(sin(uTime*.31+iS.w*40.),sin(uTime*.47+iS.x*30.)*.5,cos(uTime*.27+iS.y*50.))*1.3; vec2 b=vec2(24.,20.); c.xz=mod(c.xz-uC.xz+b*.5,b)-b*.5+uC.xz; c.y=abs(c.y)*.95+.25; float n=timeAt(c).x; float bl=pow(.5+.5*sin(uTime*(1.1+iS.w*1.3)+iS.x*60.),3.); float ed=smoothstep(11.5,8.,abs(c.x-uC.x))*smoothstep(9.5,7.,abs(c.z-uC.z)); float s=mix(.028+.03*iS.w,.10+.10*bl,n); vC=mix(vec4(1.,.93,.66,.55),vec4(.85,1.,.38,.18+.82*bl),n)*vec4(1.,1.,1.,ed); vU=(vec2(position.x*.5+.5,.5-position.y*.5)*.96+.02)/4.; vU.y=1.-vU.y; vec4 v=viewMatrix*vec4(c,1.); v.xy+=position.xy*s; gl_Position=projectionMatrix*v; }",f:"uniform sampler2D T; varying vec2 vU; varying vec4 vC; void main(){ float a=texture(T,vU).a*vC.a; gl_FragColor=vec4(vC.rgb*a*1.25,0.); }"});Object.assign(C,d);let P=new Ae(S,C);P.frustumCulled=!1,P.renderOrder=19,i.add(P)}{let S=Oe({v:"varying vec3 vN,vP; void main(){ vec4 w=vec4(uBub.xyz+position*uBub.w,1.); vP=w.xyz; vN=position; gl_Position=projectionMatrix*viewMatrix*w; }",f:"varying vec3 vN,vP; void main(){ vec3 V=normalize(cameraPosition-vP), N=normalize(vN); float f=pow(1.-abs(dot(N,V)),2.4); float sh=.5+.5*sin(vP.y*3.+vP.x*2.+uTime*.9); vec3 c=mix(mix(vec3(1.,.72,.30),vec3(1.,.90,.62),sh),mix(vec3(.30,.45,1.),vec3(.58,.40,1.),sh),uBubN.x); vec2 g=vec2(atan(N.x,N.z)*5.,N.y*7.); float h=h21(floor(g)); float s=smoothstep(.13,.0,length(fract(g)-.5+(h-.5)*.4))*step(.72,h)*(.4+.6*sin(uTime*2.+h*60.)); float a=f*.30+max(s,0.)*.55; gl_FragColor=vec4(c*a*uBubN.y*smoothstep(.02,.18,N.y),0.); }"});Object.assign(S,d);let f=new Ae(new Fe(1,36,18,0,te,0,Math.PI*.55),S);f.frustumCulled=!1,f.renderOrder=18,i.add(f),v.dome=f}let g=13,x=[],_=new Float32Array(g*4),y=new Float32Array(g*4),w=new Float32Array(g*4);{let[S,f]=Ji(128);f.fillStyle="#fff",f.beginPath(),f.moveTo(4,70),f.bezierCurveTo(20,2,110,-8,122,26),f.bezierCurveTo(126,60,80,74,4,74),f.fill(),f.beginPath(),f.moveTo(4,72),f.bezierCurveTo(60,70,100,84,92,108),f.bezierCurveTo(76,130,22,116,4,76),f.fill(),f.globalCompositeOperation="source-atop";let M=f.createRadialGradient(10,70,6,10,70,124);M.addColorStop(0,"rgb(255,255,255)"),M.addColorStop(.62,"rgb(205,205,205)"),M.addColorStop(.86,"rgb(60,60,60)"),M.addColorStop(1,"rgb(20,20,20)"),f.fillStyle=M,f.fillRect(0,0,128,128),f.fillStyle="#fff",[[96,26,7],[78,42,5],[74,100,5]].forEach(([O,q,nt])=>{f.beginPath(),f.arc(O,q,nt,0,te),f.fill()});let C=new oi(S);C.generateMipmaps=!0;let P=new Jn;P.setAttribute("position",new Qt([0,0,-1,1,0,-1,1,0,1,0,0,1,0,0,-1,-1,0,-1,-1,0,1,0,0,1],3)),P.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]);let N=(O,q)=>{let nt=new In(q,4);return nt.setUsage(fl),P.setAttribute(O,nt),nt};v.bAt=[N("iA",_),N("iB",y),N("iC",w)],P.instanceCount=g;let F=Oe({side:He,a2c:!0,u:{T:{value:C}},v:"attribute vec4 iA,iB,iC; varying vec2 vU; varying vec3 vC; varying float vN,vG; void main(){ float f=iC.y*sign(position.x+1e-4), c=cos(f), s=sin(f); vec3 p=vec3(position.x*c,abs(position.x)*sin(iC.y),position.z*.78)*iA.w; float cy=cos(iC.x), sy=sin(iC.x); p=vec3(p.x*cy+p.z*sy,p.y,-p.x*sy+p.z*cy); vU=vec2(abs(position.x),position.z*-.5+.5); vC=iB.rgb; vG=iC.z; p*=smoothstep(1.2,4.,distance(iA.xyz,cameraPosition)); vec3 w=iA.xyz+p; vN=timeAt(w).x; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",f:"uniform sampler2D T; varying vec2 vU; varying vec3 vC; varying float vN,vG; void main(){ vec4 x=texture(T,vU); if(x.a<.4) discard; vec3 c=x.rgb*vC; c=mix(c*1.45,c*vec3(.30,.42,.75),vN)+vC*x.rgb*vG*vN*1.8; gl_FragColor=vec4(fin(c).rgb,1.); }"}),I=new Ae(P,F);I.frustumCulled=!1,i.add(I);for(let O=0;O<g;O++){let q=O>7,nt=Ce(t.flowers).clone();x.push({moth:q,p:q?lt(Ut(-9,9),1.4,Ut(-4,5)):nt,yaw:Ut(te),t:Ut(6),tgt:nt.clone(),rest:0,sit:null,c:Mt(q?Ce([10475775,13215487,10483160]):[16747068,16765500,7321599,16744368,16777215,11898111,16753226,7985151][O]),s:Ut(.13,.18),fl:Ut(9),v:lt()})}}v.butter=x;function T(S){x.forEach((f,M)=>{let C=mn(f.p.x,f.p.y,f.p.z)*(1-t.dusk.value*.6),P=f.moth?C>.5:C<.5;if(f.fl+=S*(f.flap=ae(f.flap??1,f.landed?.12:1,5,S))*21,f.t-=S,f.sit)f.tgt.copy(f.sit),f.p.distanceTo(f.sit)<.12&&(f.p.copy(f.sit),f.landed=!0);else if(P){if(f.home=null,f.landed&&(f.landed=!1,f.t=Ut(.6,2.4)),f.t<0||f.p.distanceTo(f.tgt)<.3){f.t=Ut(1.4,4.5);let O=v.lure&&Math.random()<.4?v.lure:Ce(t.flowers);f.tgt.set(O.x+Ut(-1.2,1.2),de(O.x,O.z)+Ut(.7,2.1),O.z+Ut(-1.2,1.2))}}else{let I=f.home||=f.moth?lt(f.p.x,de(f.p.x,f.p.z)+.3,f.p.z):Ce(t.flowers);f.tgt.copy(I),f.p.distanceTo(I)<.15&&(f.landed=!0)}if(!f.landed){let I=f.tgt.clone().sub(f.p),O=I.length();I.multiplyScalar(Math.min(1.6,O*1.4+.3)/Math.max(O,.01)),f.v.lerp(I,1-Math.exp(-2.4*S));let q=f.sit||!P?Ft(.1,1,O):1;f.p.addScaledVector(f.v,S),f.p.y+=Math.sin(f.fl*.9)*.35*S*q,f.p.x+=Math.sin(f.fl*.23+M)*.5*S*q,O<.25&&(f.sit||!P)&&f.p.lerp(f.tgt,1-Math.exp(-6*S)),f.yaw=An(f.yaw,Math.atan2(f.v.x,f.v.z),4,S)}let N=f.landed?1.15+Math.sin(f.fl*.9)*.22:.25+Math.sin(f.fl)*.95,F=M*4;_[F]=f.p.x,_[F+1]=f.p.y,_[F+2]=f.p.z,_[F+3]=f.s,y[F]=f.c.r,y[F+1]=f.c.g,y[F+2]=f.c.b,w[F]=f.yaw,w[F+1]=N,w[F+2]=f.moth?1:0}),v.bAt.forEach(f=>f.needsUpdate=!0)}return v}var rf=[{n:"hips",p:[0,.5,-.36]},{n:"chest",parent:0,p:[0,.56,.06]},{n:"head",parent:1,p:[0,.8,.16]},{n:"fl",parent:1,p:[.165,.42,.15]},{n:"fr",parent:1,p:[-.165,.42,.15]},{n:"hl",parent:0,p:[.175,.4,-.4]},{n:"hr",parent:0,p:[-.175,.4,-.4]},{n:"t1",parent:0,p:[0,.56,-.6]},{n:"t2",parent:7,p:[0,.64,-.8]},{n:"t3",parent:8,p:[0,.76,-.98]},{n:"t4",parent:9,p:[0,.92,-1.1]},{n:"el",parent:2,p:[.31,1.36,.1]},{n:"er",parent:2,p:[-.31,1.36,.1]}],af=[{b:0,e:[0,.5,-.38],r:[.285,.285,.31],k:.1},{b:1,e:[0,.56,.02],r:[.265,.29,.3],k:.22},{b:1,p:[0,.6,.08],q:[0,.82,.17],r1:.24,r2:.23,k:.14},...[1,-1].flatMap(i=>[{b:i>0?3:4,p:[.165*i,.42,.15],q:[.17*i,.16,.16],r1:.135,r2:.125,k:.08},{b:i>0?3:4,e:[.172*i,.105,.205],r:[.142,.105,.175],k:.07},{b:i>0?5:6,p:[.17*i,.42,-.42],q:[.18*i,.16,-.42],r1:.16,r2:.13,k:.08},{b:i>0?5:6,e:[.182*i,.105,-.375],r:[.142,.105,.175],k:.07}]),{b:7,p:[0,.54,-.6],q:[0,.64,-.8],r1:.105,r2:.13,k:.08},{b:8,p:[0,.64,-.8],q:[0,.76,-.98],r1:.13,r2:.155,k:.06},{b:9,p:[0,.76,-.98],q:[0,.92,-1.1],r1:.155,r2:.14,k:.06},{b:10,p:[0,.92,-1.1],q:[0,1.1,-1.14],r1:.14,r2:.055,k:.06},{b:2,e:[0,1.13,.24],r:[.485,.425,.43],k:.06,wk:30},{b:2,e:[.23,.955,.3],r:[.265,.215,.29],k:.12,wk:30},{b:2,e:[-.23,.955,.3],r:[.265,.215,.29],k:.12,wk:30},{b:2,e:[0,.945,.645],r:[.15,.11,.205],k:.09,wk:30}],aa=af.slice(-4),ws={x:.218,y:1.115,z:.54,r:.158},n_={paavo:{fur:16743700,deep:16015882,pale:16774114,inner:16771548,muzz:16747298,irisA:16761402,irisB:10115592,tail:15885322},pomppu:{fur:5941488,deep:3112920,pale:16777215,inner:2848968,muzz:4954342,irisA:16762070,irisB:12159704,tail:4888808}};function i_(i){let t=Object.fromEntries(Object.entries(i).map(([n,s])=>[n,Mt(s)])),e=Mt(1512218);return(n,s,r,a)=>{let o=We(n*21+3,s*21+r*17)*.022,l=t.fur.clone(),c=.062,d=[0,-.55,-.55],h=Math.abs(n);if(gn(aa,n,s,r)<.012&&s>.74){let u=.985+h*.3-Math.max(0,r-.35)*.02,p=Ft(u+.03,u-.03,s+o);r<.02&&(p*=Ft(-.16,.02,r+o));let m=Ft(.155,.115,h+o*.5)*Ft(.945,.975,s+o*.4)*Ft(.3,.5,r);l.lerp(t.deep,Ft(.3,.05,Math.hypot(h-.05,s-1.17,r-.62))*.55),l.lerp(t.pale,p),l.lerp(t.muzz,m);let v=Ft(.6,.7,r);c=Yt(.058,.014,Math.max(v,Ft(.22,.165,Math.hypot(h-ws.x,s-ws.y)+(r<.3?1:0))*.8)),c+=.03*p*(1-v)*Ft(.12,.34,h),d=[n*1.4,.15-.75*p-.3,-.75+.35*p],s>1.38&&(d=[n*.8,.25,-.8])}else{let u=Ft(.155,.115,h+o)*Ft(.02,.2,r+(s-.5)*.4)*Ft(-.1,.3,a.z)+Ft(.12,.06,h+o)*Ft(-.2,-.6,a.y)*Ft(-.4,-.2,r);if(l.lerp(t.pale,ne(u)),u>.5&&(c=.075),r<-.62){let p=Ft(.965,1,s+o*1.2-(r+1.1)*.15);l.copy(t.tail).lerp(t.pale,p),c=.085,d=[0,.7,-.35]}else if(s<.42){let p=Ft(.285,.255,s+o);l.lerp(e,p),c=Yt(c,.045,p),d=[0,-.8,-.1]}}return l.multiplyScalar(.94+We(n*6,s*6+r*5)*.08),{c:l,len:c,comb:d}}}var s_=i=>{let t=2;for(let e=0;e<90;e++)t-=gn(aa,ws.x,ws.y,t)*.7;return lt(ws.x*i,ws.y,t-.035)},rr=class{constructor(t){this.kind=t;let e=n_[t],n=u=>Mt(u),s=n(1380890),r=u=>sa({at:[.27*u,1.36,.13],h:.62,w:.245,tilt:-.12,yaw:.26*u,roll:-.47*u,back:s,inner:n(e.inner),bone:u>0?11:12,fur:.05}),a=this.p=Zi({joints:rf,prims:af,lo:[-.62,-.06,-1.34],hi:[.62,1.66,.98],cell:.043,paint:i_(e),extra:[r(1),r(-1)],freq:3.1,shells:18});this.g=new Qe,this.g.add(a.mesh),this.b=a.bones,this.uN=a.uN;let o=this.b.head,l=rf[2].p,c=u=>(u.position.sub(lt(...l)),o.add(u),u);this.eyes=[1,-1].map(u=>{let p=bs(ws.r,n(e.irisA),n(e.irisB),n(e.fur),a.uN,.74);return p.position.copy(s_(u)),p.rotation.set(-.06,.34*u,0),p.scale.set(1,1.03,.74),c(p)});let d=Di(new Fe(.058,18,14),n(789004),a.uN);d.scale.set(1.18,.86,.8),d.position.set(0,.985,.838),c(d);let h=[Ki(aa,[[0,.952],[0,.925],[0,.902]],.0075),Ki(aa,[[0,.902],[.022,.882],[.055,.878],[.088,.896],[.104,.922]],.0075),Ki(aa,[[0,.902],[-.022,.882],[-.055,.878],[-.088,.896],[-.104,.922]],.0075)];for(let u of[1,-1])for(let[p,m,v]of[[.02,.42,.02],[-.02,.46,-.08],[-.055,.38,-.17]])h.push(new Yn(new Ri(lt(.128*u,.945+p*.5,.7),lt((.128+m*.5)*u,.955+p+v*.1,.72),lt((.128+m)*u,.945+p+v,.6)),9,.0038,4));h.forEach(u=>c(Di(u,n(657418),a.uN))),this.pos=lt(),this.vel=lt(),this.yaw=0,this.speed=0,this.phase=0,this.pose="stand",this.P={},this.t=Math.random()*9,this.sp={earL:new je(160,11),earR:new je(150,10),tail:new je(60,7),tailY:new je(50,6),sq:new je(240,15),nod:new je(120,13),roll:new je(80,10)},this.blink=2,this.lid=0,this.joy=0,this.look=lt(0,0,0),this.lookW=0,this.hop=0,this.act=null,this.wag=0,this.happy=0,this.earTwitch=0,this.pyaw=0,this.lag=lt()}set(t){this.pose=t}play(t,e,n){this.act={n:t,t:0,d:e,cb:n}}target(){let t=this.pose;return t==="sit"?{hp:-.56,hy:-.215,cp:-.1,hd:.6,fl:.66,hl:-.72,hz:0,fs:1.17,tl:-.45,tb:0,ly:0}:t==="lie"?{hp:-.05,hy:-.235,cp:.02,hd:-.02,fl:-1.15,hl:-1.05,hz:0,fs:1,tl:-.55,tb:1,ly:-.02}:t==="sleep"?{hp:0,hy:-.24,cp:.1,hd:.3,fl:-1.2,hl:-1.1,hz:0,fs:1,tl:-.5,tb:1.5,ly:-.05}:{hp:0,hy:0,cp:0,hd:0,fl:0,hl:0,hz:0,fs:1,tl:0,tb:0,ly:0}}update(t,e){this.t+=t;let n=this.t,s=this.target(),r=this.P,a=this.b,o=this.sp;for(let mt in s)r[mt]=r[mt]===void 0?s[mt]:ae(r[mt],s[mt],7.5,t);let l=this.speed,c=Ft(.05,.6,l),d=this.kind==="pomppu";this.phase+=l*t*(d?4.1:5.4);let h=this.phase,u=Math.sin,p=Ft(2.2,4.4,l),m=0,v=0,g,x,_,y,w=0,T=0;if(d)m=Math.max(0,u(h))*(.1+.14*p)*c,v=(u(h)*.1-.05)*c,w=Math.cos(h)*-.17*c,g=u(h+.5)*.75*c,x=u(h+.25)*.75*c,_=u(h+2.9)*.75*c,y=u(h+3.15)*.75*c;else{let mt=.55+.25*p;g=u(h)*mt*c,x=u(h+Math.PI)*mt*c,_=u(h+Math.PI+.3)*mt*c,y=u(h+.3)*mt*c,m=Math.abs(u(h))*(.045+.05*p)*c,v=u(h*2+1)*.025*c,w=u(h*2)*.035*c,T=u(h)*.05*c}let S=u(n*1.9+(d?1:0)),f=0,M=0,C=0,P=0,N=0,F=0,I=0,O=0,q=0,nt=0,tt=this.happy>0?1:0,et=0,it=this.act;if(it){it.t+=t;let mt=ne(it.t/it.d),At=u(Math.PI*mt);it.n==="hop"&&(O=4*mt*(1-mt)*(it.h||.55),v+=mt<.12||mt>.9?-.1:.07,f=-.25*At,P=-.5*At),it.n==="spin"&&(I=mt*mt*(3-2*mt)*te,O=4*mt*(1-mt)*.5,tt=1),it.n==="shake"&&(F=u(it.t*42)*At,C=u(it.t*42+.6)*.35*At,nt=.9),it.n==="dig"&&(et=Ft(0,.2,mt)*Ft(1,.85,mt),N=u(it.t*26)*et),it.n==="sniff"&&(et=.85*Ft(0,.15,mt)*Ft(1,.8,mt),f=u(it.t*14)*.05,M=u(it.t*2.6)*.4*et),it.n==="listen"&&(C=.34*Ft(0,.2,mt)*Ft(1,.8,mt),P=-.25*At,nt=.75*At),it.n==="yawn"&&(f=-.42*At,nt=1.15*At,P=.35*At),it.n==="nod"&&(f=u(mt*te*2)*.16*At),it.n==="no"&&(M=u(mt*te*2)*.3*At),mt>=1&&(this.act=null,it.cb&&it.cb())}this.happy=Math.max(0,this.happy-t),this.wag=Math.max(0,this.wag-t),this.pose==="sleep"&&(nt=1);let pt=0,Pt=0,Ot=this.lookW;if(Ot>.01){let mt=this.look.x-this.pos.x,At=this.look.z-this.pos.z,It=this.look.y-(this.pos.y+1.05),U=Math.hypot(mt,At);pt=ne(_s(Math.atan2(mt,At)-this.yaw),-1.15,1.15)*Ot,Pt=ne(-Math.atan2(It,U),-.6,.5)*Ot}pt+=u(n*.53)*.1*(1-c)+u(n*.31+2)*.08*(1-c),this.hy=ae(this.hy||0,pt,6,t),this.hp=ae(this.hp||0,Pt,6,t);let Jt=_s(this.yaw-this.pyaw)/Math.max(t,.001);this.pyaw=this.yaw;let ft=o.sq.step(v,t),Tt=this.g;Tt.position.set(this.pos.x,this.pos.y+m+O+this.hop,this.pos.z),Tt.rotation.set(0,this.yaw+I,0);let Vt=1+ft,Y=1-ft*.55;Tt.scale.set(this.sc*Y,this.sc*Vt,this.sc*Y);let R=mt=>a[mt].userData.o;a.hips.position.set(0,R("hips").y+r.hy-et*.02,R("hips").z+r.hz),a.hips.rotation.set(r.hp+w+et*.22,F*.1,T+F*.22),a.chest.rotation.set(r.cp+S*.012+et*.2,0,-T*.5-F*.4),a.chest.scale.setScalar(1+S*.012);let D=o.nod.step(-m*1.2-w*.8,t);a.head.rotation.set(r.hd+D+f+this.hp+et*.55,this.hy+M,C+o.roll.step(ne(-Jt*.035,-.25,.25),t),"YXZ"),a.head.position.copy(R("head")),a.head.position.y+=r.ly*2-et*.06,a.head.position.z+=et*.12;let K=(mt,At,It,U)=>{a[mt].rotation.set(At,0,U),a[mt].scale.set(1,It,1)};K("fl",r.fl+g+Math.max(0,N)*-1.1-et*.42,r.fs,0),K("fr",r.fr0||r.fl+x+Math.max(0,-N)*-1.1-et*.42,r.fs,0),K("hl",r.hl+_-et*.2,1,r.hl*-.16),K("hr",r.hl+y-et*.2,1,r.hl*.16);let j=this.wag>0||this.happy>0?u(n*13)*.55:u(n*1.6)*.16+u(h)*.14*c,ct=o.tailY.step(j-ne(Jt*.05,-.6,.6)+r.tb,t),ot=o.tail.step(-m*1.6+O*-1.1+r.tl-p*.28*c,t);a.t1.rotation.set(-ot*.7,ct*.45,0),a.t2.rotation.set(-ot*.3+u(n*1.4)*.04,ct*.35,0),a.t3.rotation.set(-ot*.1,ct*.35,0),a.t4.rotation.set(u(n*1.2)*.06,ct*.3,0),(this.earTwitch-=t)<-Ut(2,6)&&(this.earTwitch=.16);let z=this.earTwitch>0?u(this.earTwitch/.16*Math.PI)*.32:0,B=-p*.3*c+P;a.el.rotation.set(o.earL.step(B-m*1.4-O*.5,t),0,z-pt*.06),a.er.rotation.set(o.earR.step(B-m*1.3-O*.5,t),0,-pt*.06),(this.blink-=t)<0&&(this.blink=Math.random()<.2?.28:Ut(1.8,5.2));let W=this.blink<.13?1:0;this.lid=ae(this.lid,Math.max(nt,W*1.05),W?38:16,t),this.joy=ae(this.joy,tt,12,t);let Q=Math.floor(n*.7),st=We(Q,3)*.16*(1-Ot*.6),_t=We(Q,9)*.1;this.eyes.forEach((mt,At)=>{let It=mt.material.uniforms;It.uLid.value=Math.min(1,this.lid),It.uJoy.value=this.joy,It.uLook.value.x=ae(It.uLook.value.x,ne(pt*.12+st-(At?-.1:.1),-.3,.3),18,t),It.uLook.value.y=ae(It.uLook.value.y,ne(-this.hp*.15+_t,-.2,.2),18,t)});let St=this.p.mat.uniforms.uLag.value;St.x=ae(St.x,-this.vel.x*.22,9,t),St.z=ae(St.z,-this.vel.z*.22,9,t),St.y=ae(St.y,-(m*2+O),9,t)}};rr.prototype.sc=.92;var Tl=class{init(){this.g=new Qe,this.pos=lt(),this.vel=lt(),this.yaw=this.pyaw=0,this.speed=0,this.phase=0,this.pose="stand",this.P={},this.t=Math.random()*9,this.act=null,this.blink=1,this.lid=0,this.joy=0,this.happy=0,this.look=lt(),this.lookW=0,this.hy=this.hp=0,this.drowsy=0,this.vis=1,this.sp={a:new je(90,8),b:new je(70,6),e:new je(170,11),sq:new je(240,15)},this.twitch=2}play(t,e,n){this.act={n:t,t:0,d:e,cb:n}}set(t){this.pose=t}damped(t,e,n=6){let s=this.P;for(let r in t)s[r]=s[r]===void 0?t[r]:ae(s[r],t[r],n,e);return s}gaze(t){let e=0,n=0,s=this.lookW;if(s>.01){let r=this.look.x-this.pos.x,a=this.look.z-this.pos.z;e=ne(_s(Math.atan2(r,a)-this.yaw),-.9,.9)*s,n=ne(-Math.atan2(this.look.y-this.pos.y-this.headH,Math.hypot(r,a)),-.6,.4)*s}this.hy=ae(this.hy,e+Math.sin(this.t*.6)*.09,6,t),this.hp=ae(this.hp,n,6,t)}face(t,e,n){(this.blink-=t)<0&&(this.blink=Ut(1.6,4.5)),e=Math.max(e,this.drowsy*(.45+.12*Math.sin(this.t*1.3)));let s=this.blink<.13;this.lid=ae(this.lid,Math.max(e,s?1.05:0),s?38:9,t),this.joy=ae(this.joy,n,12,t);let r=Math.floor(this.t*.8),a=We(r,5)*.16,o=We(r,8)*.1;this.eyes.forEach(l=>{let c=l.material.uniforms;c.uLid.value=Math.min(1,this.lid),c.uJoy.value=this.joy,c.uLook.value.x=ae(c.uLook.value.x,ne(this.hy*.15+a,-.3,.3),16,t),c.uLook.value.y=ae(c.uLook.value.y,o,16,t)})}parts(t,e,n,s,r){let a=this.b.head,o=m=>(m.position.sub(lt(...e)),a.add(m),m),l=Mt,c=(m,v,g)=>{let x=2;for(let _=0;_<90;_++)x-=gn(t,m,v,x)*.7;return x};this.eyes=[1,-1].map(m=>{let v=bs(n.r,l(s.irisA),l(s.irisB),l(s.lid),this.uN,n.pup||.8);return v.position.set(n.x*m,n.y,c(n.x,n.y)-n.r*n.in),v.rotation.set(n.rx||-.04,n.ry*m,0),v.scale.z=.78,o(v)});let d=c(0,s.nose[0]),h=Di(new Fe(s.nose[1],16,12),l(789004),this.uN);h.scale.set(1.15,.9,.85),h.position.set(0,s.nose[0],d),o(h);let u=s.mouth,p=s.mr;for(let m of[1,-1])o(Di(Ki(t,[[0,u[0]+u[2]*1.2],[0,u[0]],[u[1]*.3*m,u[0]-u[2]*.8],[u[1]*.7*m,u[0]-u[2]*.6],[u[1]*m,u[0]+u[2]*.4]],p),l(1313804),this.uN));if(r)for(let m of[1,-1])for(let v of[.03,-.03])o(Di(new Yn(new Ri(lt(r[0]*m,r[1]+v*.5,d-.06),lt((r[0]+.12)*m,r[1]+v,d-.06),lt((r[0]+.24)*m,r[1]+v*2.2-.02,d-.12)),7,.0026,4),l(1313804),this.uN))}finish(t,e,n,s){let r=this.sp.sq.step(n,t);this.g.position.set(this.pos.x,this.pos.y+e,this.pos.z),this.g.rotation.y=this.yaw+(this.spin||0),this.g.scale.set(s*(1-r*.5),s*(1+r),s*(1-r*.5));let a=this.p.mat.uniforms.uLag.value;a.x=ae(a.x,-this.vel.x*.2,9,t),a.z=ae(a.z,-this.vel.z*.2,9,t),a.y=ae(a.y,-e*.8,9,t)}},of=[{n:"hips",p:[0,.24,-.02]},{n:"chest",parent:0,p:[0,.44,0]},{n:"head",parent:1,p:[0,.66,.04]},{n:"al",parent:1,p:[.155,.55,.08]},{n:"ar",parent:1,p:[-.155,.55,.08]},{n:"ll",parent:0,p:[.17,.2,0]},{n:"lr",parent:0,p:[-.17,.2,0]},{n:"t1",parent:0,p:[0,.14,-.2]},{n:"t2",parent:7,p:[0,.3,-.44]},{n:"t3",parent:8,p:[0,.62,-.52]},{n:"t4",parent:9,p:[0,.92,-.46]}],lf=[{b:0,e:[0,.27,0],r:[.235,.25,.235],k:.1},{b:1,e:[0,.47,.035],r:[.185,.21,.175],k:.14},...[1,-1].flatMap(i=>[{b:i>0?3:4,p:[.155*i,.54,.09],q:[.115*i,.42,.25],r1:.068,r2:.05,k:.05},{b:i>0?5:6,e:[.185*i,.19,.05],r:[.105,.155,.165],k:.05},{b:i>0?5:6,e:[.175*i,.05,.17],r:[.075,.05,.14],k:.04}]),{b:7,p:[0,.14,-.2],q:[0,.3,-.44],r1:.08,r2:.15,k:.06},{b:8,p:[0,.3,-.44],q:[0,.62,-.52],r1:.15,r2:.195,k:.06},{b:9,p:[0,.62,-.52],q:[0,.92,-.46],r1:.195,r2:.19,k:.06},{b:10,p:[0,.92,-.46],q:[0,1.04,-.62],r1:.19,r2:.09,k:.08},{b:2,e:[0,.84,.085],r:[.285,.245,.25],k:.05,wk:34},{b:2,e:[.12,.765,.17],r:[.14,.12,.15],k:.08,wk:34},{b:2,e:[-.12,.765,.17],r:[.14,.12,.15],k:.08,wk:34},{b:2,e:[0,.765,.315],r:[.085,.068,.09],k:.06,wk:34}],El=class extends Tl{constructor(){super(),this.init(),this.headH=.85*.95;let t=Mt(14243356),e=Mt(11024912),n=Mt(16773598),s=Mt(15775642),r=Mt(2758418),a=lf.slice(-4),o=(d,h,u,p)=>{let m=We(d*26,h*26+u*21)*.02,v=t.clone(),g=Math.abs(d),x=.05,_=[0,-.5,-.5];if(u<-.2){let y=Ft(0,.16,g+m);v.lerp(e,.55*(1-y)),x=.135,_=[d*2.2,.6,-.35],h>.95&&(x=.11)}else if(gn(a,d,h,u)<.012&&h>.62){let y=Ft(.8,.765,h-g*.12+m)*Ft(0,.1,u);v.lerp(n,y),v.lerp(e,.35*Ft(.12,0,g)*Ft(.8,.95,h)),x=Yt(.048,.016,Ft(.24,.31,u)),_=[d*1.2,-.1,-.8],Math.hypot(g-.135,h-.855)<.105&&u>.1&&(x=.01)}else{let y=Ft(.135,.1,g+m)*Ft(.02,.12,u);v.lerp(n,y),(h<.11||h<.5&&u>.22)&&v.lerp(e,.6)}return{c:v,len:x,comb:_}},l=d=>sa({at:[.155*d,1.02,.05],h:.2,w:.078,tilt:-.05,yaw:.3*d,roll:-.24*d,back:e,inner:s,bone:2,fur:.1,thick:.02}),c=this.p=Zi({joints:of,prims:lf,lo:[-.38,-.04,-.78],hi:[.38,1.18,.46],cell:.03,paint:o,extra:[l(1),l(-1)],freq:4.2,shells:14,tip:void 0});this.g.add(c.mesh),this.b=c.bones,this.uN=c.uN,this.parts(a,of[2].p,{x:.135,y:.855,r:.092,in:.22,ry:.42,pup:.84},{irisA:9062938,irisB:4858376,lid:14243356,nose:[.795,.026],mouth:[.742,.05,.016],mr:.0045},[.07,.765])}update(t){this.t+=t;let e=Math.sin,n=this.t,s=this.b,r=this.pose,a=r==="sleep"?{hy:-.07,hp:.3,cp:.55,hd:.52,arm:-.2,t1:.55,t2:.75,t3:.8,t4:.55,tw:.25}:r==="four"?{hy:-.03,hp:.55,cp:.5,hd:-.95,arm:.75,t1:-.9,t2:.15,t3:.1,t4:0,tw:0}:{hy:0,hp:0,cp:0,hd:0,arm:0,t1:0,t2:0,t3:0,t4:0,tw:0},o=Ft(.05,.5,this.speed);r!=="sleep"&&o>.3&&Object.assign(a,{hp:.55,cp:.45,hd:-.88,arm:.6,t1:-.75,t2:.1,hy:-.03});let l=this.damped(a,t,r==="sleep"?3:7);this.phase+=this.speed*t*5.2;let d=Math.max(0,e(this.phase))*.17*o,h=(e(this.phase)*.12-.05)*o,u=0,p=0,m=0,v=0,g=r==="sleep"?1:0,x=this.happy>0?1:0,_=0;this.happy=Math.max(0,this.happy-t),this.spin=0;let y=this.act;if(y){y.t+=t;let F=ne(y.t/y.d),I=e(Math.PI*F);y.n==="hop"&&(d+=4*F*(1-F)*.32,h+=F<.15||F>.9?-.12:.06),y.n==="yawn"&&(m=-.4*I,g=Math.max(g,1.1*I),p=-1.2*I,_=-1.2*I),y.n==="wave"&&(p=-2.3*Math.min(1,I*2.4)+e(y.t*15)*.35*I),y.n==="count"&&(m=.28*I+e(y.t*6)*.06,_=e(y.t*9)*.4*I),y.n==="spin"&&(this.spin=F*F*(3-2*F)*te,d+=4*F*(1-F)*.4,x=1),y.n==="stretch"&&(h+=.12*I,m=-.3*I,p=_=-2.2*I,g=Math.max(g,.9*I)),y.n==="huh"&&(v=.35*I),F>=1&&(this.act=null,y.cb&&y.cb())}this.gaze(t);let w=e(n*(r==="sleep"?1.3:2.6))*(r==="sleep"?.035:.015),T=r==="stand"&&o<.1&&!y?Math.max(0,e(n*.7))*e(n*19)*.05:0,S=F=>s[F].userData.o;s.hips.position.y=S("hips").y+l.hy,s.hips.rotation.set(l.hp+e(this.phase+.6)*.2*o,0,0),s.chest.rotation.set(l.cp,0,0),s.chest.scale.setScalar(1+w);let f=r==="sleep"?0:1;s.head.rotation.set(l.hd+m+this.hp*f+T,this.hy*f+l.tw,v+e(n*.9)*.03,"YXZ"),s.al.rotation.set(l.arm+p+T*2+e(this.phase)*.6*o,0,p*-.25),s.ar.rotation.set(l.arm+_+T*2+e(this.phase+.4)*.6*o,0,_*.25);let M=e(this.phase+2.6)*.6*o;s.ll.rotation.x=M-l.hp*.8,s.lr.rotation.x=M-l.hp*.8,(this.twitch-=t)<0&&(this.twitch=Ut(1.5,4));let C=this.twitch<.3?e(this.twitch*42)*.16*f:0,P=this.sp.a.step(-d*2.2+C,t),N=this.sp.b.step(e(n*1.5)*.07+ne(-_s(this.yaw-this.pyaw)/Math.max(t,.001)*.05,-.5,.5),t);this.pyaw=this.yaw,s.t1.rotation.set(l.t1+P,N,0),s.t2.rotation.set(l.t2+P*.8,N*.7,N*.4),s.t3.rotation.set(l.t3+P*.6+w*1.4,0,N*.5),s.t4.rotation.set(l.t4+P*.5,0,N*.6),this.face(t,g,x),this.finish(t,d,h,.98)}},cf=[{n:"body",p:[0,.28,-.05]},{n:"head",parent:0,p:[0,.3,.2]},{n:"fl",parent:0,p:[.17,.13,.2]},{n:"fr",parent:0,p:[-.17,.13,.2]},{n:"hl",parent:0,p:[.19,.13,-.22]},{n:"hr",parent:0,p:[-.19,.13,-.22]}],hf=[{b:0,e:[0,.345,-.09],r:[.375,.325,.41],k:.1},...[[2,.17,.24],[3,-.17,.24],[4,.19,-.2],[5,-.19,-.2]].map(([i,t,e])=>({b:i,e:[t,.065,e],r:[.085,.068,.115],k:.06})),{b:1,e:[0,.335,.27],r:[.265,.245,.22],k:.08,wk:26},{b:1,e:[.11,.265,.36],r:[.14,.12,.13],k:.08,wk:26},{b:1,e:[-.11,.265,.36],r:[.14,.12,.13],k:.08,wk:26},{b:1,e:[0,.265,.5],r:[.092,.078,.13],k:.08,wk:26}],Al=class extends Tl{constructor(){super(),this.init(),this.headH=.4;let t=Mt(15913898),e=Mt(4927266),n=Mt(9067068),s=Mt(15772064),r=hf.slice(-4),a=(c,d,h,u)=>{let p=We(c*24,d*24+h*19)*.025,m=Math.abs(c),v=h-.3+Math.max(0,.34-d)*.9+m*.35-Math.max(0,d-.42)*.9,g=Ft(.02,-.04,v+p)*Ft(.09,.17,d+p),x=t.clone(),_=.028,y=[c,-.2,-.8];return d<.1&&x.lerp(n,.75),h>.46&&(_=.012),Math.hypot(m-.125,d-.375)<.11&&h>.3&&(_=.008),x.lerp(e,g),g>.4&&(_=.155,y=[c*.5,.25,-.75]),{c:x,len:_,comb:y}},o=c=>sa({at:[.205*c,.5,.27],h:.13,w:.075,tilt:-.1,yaw:.4*c,roll:-.5*c,back:n,inner:s,bone:1,fur:.012,thick:.018}),l=this.p=Zi({joints:cf,prims:hf,lo:[-.46,-.05,-.58],hi:[.46,.76,.72],cell:.032,paint:a,extra:[o(1),o(-1)],freq:2.7,spike:.72,shells:18,tip:Mt(16178356)});this.g.add(l.mesh),this.b=l.bones,this.uN=l.uN,this.parts(r,cf[1].p,{x:.128,y:.372,r:.088,in:.25,ry:.36,pup:.85},{irisA:8014378,irisB:3808268,lid:15913898,nose:[.3,.036],mouth:[.236,.055,.016],mr:.0048})}update(t){this.t+=t;let e=Math.sin,n=this.t,s=this.b,r=this.pose==="sleep",a=this.damped(r?{by:-.05,bx:.1,hd:.85,hz:-.17,hyy:-.05,ft:0}:{by:0,bx:0,hd:0,hz:0,hyy:0,ft:1},t,r?2.6:8),o=Ft(.04,.4,this.speed);this.phase+=this.speed*t*10.5;let l=this.phase,c=Math.abs(e(l))*.025*o,d=0,h=0,u=0,p=r?1:0,m=this.happy>0?1:0,v=0;this.happy=Math.max(0,this.happy-t),this.spin=0;let g=this.act;if(g){g.t+=t;let w=ne(g.t/g.d),T=e(Math.PI*w);g.n==="hop"&&(c+=4*w*(1-w)*.2,d+=w<.15||w>.9?-.12:.06),g.n==="yawn"&&(h=-.42*T,p=Math.max(p,1.1*T)),g.n==="sniff"&&(h=.22*T+e(g.t*17)*.05,u=e(g.t*3)*.1),g.n==="stretch"&&(d+=.1*T,v=-.16*T,h=-.25*T,p=Math.max(p,.8*T)),g.n==="nose"&&(h=e(g.t*26)*.06*T),g.n==="huh"&&(u=.3*T),g.n==="spin"&&(this.spin=w*w*(3-2*w)*te,c+=4*w*(1-w)*.25,m=1),w>=1&&(this.act=null,g.cb&&g.cb())}this.gaze(t);let x=e(n*(r?1.25:2.3))*(r?.035:.012),_=r?0:1;s.body.position.y=s.body.userData.o.y+a.by,s.body.rotation.set(a.bx+v+x*.4,e(l)*.05*o,e(l)*.1*o),s.body.scale.setScalar(1+x);let y=s.head.userData.o;s.head.position.set(y.x,y.y+a.hyy,y.z+a.hz),s.head.rotation.set(a.hd+h+this.hp*_+e(l*2)*.04*o,this.hy*_,u,"YXZ"),[["fl",0],["fr",Math.PI],["hl",Math.PI],["hr",0]].forEach(([w,T])=>{s[w].rotation.x=e(l+T)*.6*o}),this.p.mat.uniforms.uFluff.value=1+(r?.1:0)+x,this.face(t,p,m),this.finish(t,c,d,1)}};function $n(i,t,e,n,s,r=.12,a=9){let o=t-i.pos.x,l=e-i.pos.z,c=Math.hypot(o,l),d=0,h=0;if(c>r){let p=Math.min(n,c*3.2+.25);d=o/c*p,h=l/c*p;for(let m of wl){if(i.climb&&Math.hypot(m.x-G.sit.x,m.z-G.sit.z)<.1)continue;let v=i.pos.x-m.x,g=i.pos.z-m.z,x=Math.hypot(v,g)||.01,_=m.r+(i.rad||.5),y=x-_;if(y<.7){let w=v/x,T=g/x,S=d*w+h*T;if(S<0){let f=Ft(.7,0,y),M=-T,C=w,P=Math.sign(d*M+h*C)||1;d-=w*S*f,h-=T*S*f,d+=M*P*-S*f*.9,h+=C*P*-S*f*.9}y<0&&(i.pos.x-=w*y,i.pos.z-=T*y)}}}i.vel.x=ae(i.vel.x,d,8,s),i.vel.z=ae(i.vel.z,h,8,s),i.pos.x+=i.vel.x*s,i.pos.z+=i.vel.z*s;let u=Math.hypot(i.pos.x,i.pos.z);return u>Ni&&(i.pos.x*=Ni/u,i.pos.z*=Ni/u),i.speed=Math.hypot(i.vel.x,i.vel.z),i.speed>.25&&(i.yaw=An(i.yaw,Math.atan2(i.vel.x,i.vel.z),a,s)),c<=r+.04}var r_=(i,t)=>{let e=Math.hypot((i-G.sit.x)/1.42,(t-G.sit.z)/1.42);return e<1?.4*Math.sqrt(1-Math.pow(e,4)):0},la=(i,t)=>de(i,t)+r_(i,t),oa=class{constructor(t,e){Object.assign(this,{c:t,st:"asleep",t:0,busy:!1,scene:!1,step:null,prog:null,zz:0,met:!1},e);let n=e.home;t.pos.set(n.x,de(n.x,n.z)+(n.y||0),n.z),t.yaw=t.pyaw=n.yaw,t.rad=.32}right(){let t=this.c.pos,e=n=>this.day?n<.5:n>.5;return this.G.started&&this.G.dusk>.5||e(Gd(t.x,t.y+.3,t.z))||e(mn(t.x,t.y+.3,t.z))}get awake(){return this.st==="awake"||this.st==="late"||this.st==="tired"}go(t){this.st=t,this.t=0}run(t){let e=this.c;if(!this.step){let r=this.prog.next();if(r.done)return this.prog=null,!0;this.step={...r.value,t:0},this.step.act&&e.play(this.step.act,this.step.d||1),this.step.on&&this.step.on()}let n=this.step;n.t+=t;let s;return n.go?(s=$n(e,n.go[0],n.go[1],n.v||this.speed,t,.15),n.t>9&&(s=!0)):($n(e,e.pos.x,e.pos.z,0,t),n.face!==void 0&&(e.yaw=An(e.yaw,n.face,5,t)),s=n.t>(n.act?n.d||1:n.wait||0)),s&&(this.step=null),!1}still(t){$n(this.c,this.c.pos.x,this.c.pos.z,0,t)}update(t){let e=this.c,n=this.G,s=this.right(),r=this.home;this.t+=t;let a=n.lead,o=Math.hypot(a.pos.x-e.pos.x,a.pos.z-e.pos.z),l=Math.min(o,Math.hypot(n.mate.pos.x-e.pos.x,n.mate.pos.z-e.pos.z));e.lookW=ae(e.lookW,this.awake&&(this.busy||l<3.4)?1:0,5,t),this.lookAt?e.look.copy(this.lookAt):e.look.set(a.pos.x,a.pos.y+.9,a.pos.z),e.drowsy=ae(e.drowsy,this.awake&&s&&n.dusk<.3&&n.night>.5===this.day?1:0,2,t),this.scene||(this.awake?this.busy?(this.still(t),e.yaw=An(e.yaw,Math.atan2(a.pos.x-e.pos.x,a.pos.z-e.pos.z),5,t)):this.st==="tired"?(s?(this.turn=(this.turn||0)+t,this.turn>2.2&&(this.turn=0,this.prog=this.step=null,e.play("huh",1.1),n.say(this.id,Ce(this.lines.lost),2.6),this.go("awake"),this.pause=2.2)):this.turn=0,this.st==="tired"&&(this.yawn>0?(this.yawn-=t,this.still(t)):$n(e,r.x,r.z,this.speed*.52,t,.14)?(this.go("settle"),e.set("sleep")):this.t>5.5&&!this.y2&&(this.y2=1,this.yawn=1.7,e.play("yawn",1.6),n.snd("yawn",this.voice)))):(this.pause=Math.max(0,(this.pause||0)-t),l<2.3&&!this.step&&n.night>.5!==this.day&&(this.pause=Math.max(this.pause,.4)),e.drowsy>.5&&!this.step&&(this.pause=.5),this.pause>0&&!this.step?(this.still(t),l<3.4&&(e.yaw=An(e.yaw,Math.atan2(a.pos.x-e.pos.x,a.pos.z-e.pos.z),4,t))):(this.prog||=this.acts(this),this.run(t)),this.st==="awake"?s||(this.go("late"),this.wait=Ut(6.5,9)):s?this.go("awake"):this.t>this.wait&&!this.step&&(this.prog=null,this.go("tired"),this.turn=0,this.y2=0,this.yawn=1.8,e.play("yawn",1.7),n.snd("yawn",this.voice),n.say(this.id,Ce(this.lines.tired),2.8))):this.st==="settle"?(this.still(t),e.yaw=An(e.yaw,r.yaw,2.4,t),s&&this.t>.8?(e.set("stand"),e.play("huh",1),this.go("awake"),this.pause=1.4):this.t>3.4&&this.go("asleep")):this.st==="asleep"?(this.still(t),e.yaw=An(e.yaw,r.yaw,3,t),this.wk=s?(this.wk||0)+t:0,(this.zz-=t)<0&&(this.zz=1.5,n.zzz(e,this.headUp)),this.wk>this.wakeIn&&(this.wk=0,this.wakeIn=Ut(.5,.9),this.go("wake"),e.play(this.day?"huh":"nose",.6))):this.st==="wake"&&(this.still(t),this.t>.6&&e.pose==="sleep"&&(e.set("stand"),e.play("stretch",1.15),n.snd("squeak",this.voice*1.4)),this.t>1.9&&(this.go("awake"),this.prog=null,this.pause=.5,this.woke&&this.woke())));let c=this.awake||this.st==="wake"?0:r.y||0;this.ly=ae(this.ly??(r.y||0),Math.hypot(e.pos.x-r.x,e.pos.z-r.z)<.7&&r.y||0,5,t),e.pos.y=la(e.pos.x,e.pos.z)+this.ly,e.uN.value=ae(e.uN.value,mn(e.pos.x,e.pos.y+.3,e.pos.z),9,t),e.update(t)}};function*uf(i){let t=i.c,e=G.cones,n=i.P;for(;;)yield{go:[e.x-.62,e.z+.42]},yield{wait:.3,face:1.9},yield{act:"count",d:2.2,face:1.9},Math.random()<.4&&(yield{act:"huh",d:.9}),yield{wait:Ut(.4,1.6)},yield{go:Ce([[5,.4],[8.2,.7],[4.6,-1.2],[7.9,.5],[4.2,.5]]),v:3.4},yield{act:"hop",d:.5},yield{act:"count",d:1,on:()=>{i.hold=!0}},yield{wait:Ut(.3,1.2)},Math.random()<.35&&(yield{act:"spin",d:.9}),yield{go:[e.x-.55,e.z+.5],v:3.1},yield{act:"hop",d:.45,on:()=>{i.hold=!1}},yield{wait:Ut(.8,2.4)},Math.random()<.5&&(yield{act:"wave",d:1.4})}function*df(i){for(;;){let t=Ce([[-6.4,-1],[-5,-2.6],[-7.6,1.2],[-4.2,1.2],[-6.2,-4.4],[-3,-1.6],[-7,2.2]]);yield{go:t},yield{act:"sniff",d:1.8},Math.random()<.4&&(yield{act:"huh",d:.9}),yield{go:[t[0]+Ut(-.8,.8),t[1]+Ut(.2,.9)]},yield{act:"sniff",d:1.4},yield{wait:Ut(.5,2)},Math.random()<.3&&(yield{act:"hop",d:.5})}}function gh(i,t){let e=i.lead,n=i.mate,s=e.pos.y,r=d=>{let h=la(d.pos.x,d.pos.z);d.pos.y=ae(d.pos.y,h,14,t)};if(!i.swap)if(i.goal){let d=Math.hypot(i.goal.x-e.pos.x,i.goal.z-e.pos.z),h=i.drag?ne(d*1.5,1.4,4.6):d>4?4.3:2.9;if(i.stuck=e.speed<.3?(i.stuck||0)+t:0,e.set("stand"),$n(e,i.goal.x,i.goal.z,h,t,i.goal.stop??.16)||i.stuck>1.1){let u=i.goal,p=i.stuck>1.1;i.goal=i.drag?i.goal:null,i.stuck=0,!i.drag&&(!p||d<1.7)&&u.then&&u.then()}i.idle=0}else $n(e,e.pos.x,e.pos.z,0,t),i.idle+=t;let a=i.sit,o=i.side||=1,l,c;if(a)l=G.sit.x+(n.kind==="paavo"?-.62:.62),c=G.sit.z+.1;else{let d=Math.cos(e.yaw),h=Math.sin(e.yaw),u=Ft(.4,2,e.speed),p=i.spot,m=e.pos.x+o*Yt(2.15,1.75,u)*(Math.abs(h)<.7||u<.3?1:.55)-h*1.05*u,v=e.pos.z-d*1.05*u+(u<.3?.25:0);l=m,c=v,Math.abs(e.pos.x)>8.6?i.side=-Math.sign(e.pos.x):(i.sideT=(i.sideT||0)+t)>3&&e.speed>1&&Math.abs(e.vel.x)>1.4&&(i.side=-Math.sign(e.vel.x),i.sideT=0),p&&(l=p.x,c=p.z)}if(i.swap!==n&&!n.free){let d=Math.hypot(l-n.pos.x,c-n.pos.z);i.mw=d>(n.speed>.3?.2:.65)||a||i.spot;let h=ne(d*2,1.2,5.2);i.mw?(n.set("stand"),$n(n,l,c,h,t,.18,8)):$n(n,n.pos.x,n.pos.z,0,t)}{let d=n.pos.x-e.pos.x,h=n.pos.z-e.pos.z,u=Math.hypot(d,h)||.01;if(u<1.05&&!i.swap){let p=(1.05-u)*.5;a||(n.pos.x+=d/u*p,n.pos.z+=h/u*p)}}r(e),r(n)}var Rl=[{id:"orava",t:"Orava",d:"Laskee k\xE4pyns\xE4 joka p\xE4iv\xE4. Joskus kahdesti.",h:"Kuka laskee k\xE4pyj\xE4 vanhan tammen juurella?"},{id:"siili",t:"Siili",d:"Her\xE4\xE4, kun t\xE4hdet syttyv\xE4t. Tuhisee menness\xE4\xE4n.",h:"Lehtikasa tuhisee. Kuka siell\xE4 nukkuu p\xE4iv\xE4t?"},{id:"kapy",t:"Kultainen k\xE4py",d:"Siili k\xE4tki sen sateelta kannon juurelle.",h:"Joku on kaivanut jotakin kannon viereen."},{id:"revontuli",t:"Vihre\xE4 revontuli",d:"Syttyi, kun orava ja siili yst\xE4vystyiv\xE4t.",h:"Mit\xE4 tapahtuu, kun p\xE4iv\xE4 ja y\xF6 yst\xE4vystyv\xE4t?"},{id:"perhonen",t:"Perhonen kuonolla",d:"Se luuli kettua kukaksi.",h:"Istu p\xE4iv\xE4ll\xE4 kukkaniityll\xE4 ihan hiljaa."},{id:"kiilto",t:"Tulik\xE4rp\xE4set",d:"Ne seuraavat sit\xE4, joka kulkee edell\xE4 y\xF6ss\xE4.",h:"Y\xF6ll\xE4 niityn laidalla vilkkuu pieni\xE4 valoja."},{id:"kivi",t:"Kettujen t\xE4htikuvio",d:"Kivi muistaa sen, mink\xE4 taivas piirt\xE4\xE4.",h:"Kivi n\xE4ytt\xE4\xE4 tavalliselta, mutta vain p\xE4iv\xE4ll\xE4."},{id:"sienet",t:"Soivat sienet",d:"Y\xF6ll\xE4 jokaisella sienell\xE4 on oma s\xE4veli.",h:"Mit\xE4 sienet tekev\xE4t, kun aurinko laskee?"},{id:"kukka",t:"Unikukka",d:"Sis\xE4ll\xE4 nukkui kimalainen. Se tuoksuu hunajalta.",h:"Iso nuppu kaipaa aurinkoa."},{id:"sammakko",t:"Sammakko",d:"Ei nuku p\xE4iv\xE4ll\xE4 eik\xE4 y\xF6ll\xE4. Ainakin se v\xE4itt\xE4\xE4 niin.",h:"Lammella joku loikkii lehdelt\xE4 lehdelle."},{id:"nappi",t:"Kultanappi",d:"Ehk\xE4 se on jonkun pehmolelun vanha silm\xE4.",h:"Paavo-Pojun kuono haistaa aarteen polun p\xE4\xE4ss\xE4."},{id:"rusko",t:"Iltaruskon ovi",d:"Pikkuinen ovi aukeaa vain, kun p\xE4iv\xE4 ja y\xF6 istuvat vierekk\xE4in.",h:"Istuta ketut vierekk\xE4in lammen kivelle."}];function ff(i){let{P:t,F:e,W:n,sq:s,hh:r,paavo:a,pomppu:o,ui:l,A:c}=i,d=i.save,h=d.q,u=(R,D)=>de(R,D),p=(R,D=0)=>lt(R.x,u(R.x,R.z)+D,R.z),m=()=>i.lead===a,v=R=>lt(R.pos.x,R.pos.y+1.1,R.pos.z),g=e.T,x=i.talk,_=(R,D,K)=>i.say(R.kind||R,D,K),y=i.sleep,w=(R,D)=>{R.faceTo=Math.atan2(D.x-R.pos.x,D.z-R.pos.z)},T=(R,D)=>{let K=d.n[R]=(d.n[R]??-1)+1;return i.store(),D[K%D.length]};async function S(){s.busy=!0;let R=[];(s.c.drowsy>.4||i.night>.5)&&!h.e&&R.push(["orava","Mmh... onko jo aamu? T\xE4ss\xE4 paistaa niin mukavasti."]),h.a||(R.push(["orava",h.c?"Hei, ketut! Yksi k\xE4pyni on kadonnut. Se paras, joka kiilt\xE4\xE4 kuin kulta.":"Nelj\xE4, viisi, kuusi... Voi ei! Paras k\xE4pyni puuttuu. Se kiilt\xE4\xE4 kuin kulta."],["orava","Joku liikkuu t\xE4\xE4ll\xE4 \xF6isin. En ole n\xE4hnyt, kuka, koska silloin min\xE4 nukun."]),h.c||R.push(["paavo","Me otetaan selv\xE4\xE4!"],["pomppu","Y\xF6ll\xE4 min\xE4 kuljen edell\xE4."])),h.c&&!h.d?(R.push(["paavo",h.b?"L\xF6ysimme k\xE4pysi! Siili oli pannut sen turvaan sateelta.":"L\xF6ysimme k\xE4pysi! Joku oli k\xE4tkenyt sen kannon juurelle."],["orava",h.b?"Siili? Ja min\xE4 kun luulin varkaaksi! Haluan kiitt\xE4\xE4 sit\xE4.":"Joku halusi siis pit\xE4\xE4 sen turvassa. Kuka se mahtoi olla?",()=>{f()}],h.b?["orava","Mutta miten? Siili her\xE4\xE4 vasta, kun minua jo nukuttaa."]:["pomppu","Kysyt\xE4\xE4n y\xF6ll\xE4. Joku tiet\xE4\xE4 kyll\xE4."]),h.b&&R.push(["pomppu","Min\xE4 luulen, ett\xE4 on hetki, jolloin olette molemmat hereill\xE4."])):h.a&&(h.e?R.push(["orava",T("sq",["Siili sanoo minulle hyv\xE4\xE4 huomenta, kun min\xE4 sanon hyv\xE4\xE4 y\xF6t\xE4. Se on meid\xE4n juttumme.","Seitsem\xE4n k\xE4py\xE4 ja yksi yst\xE4v\xE4. Hyv\xE4 p\xE4iv\xE4!","Kun aurinko laskee, valvon viel\xE4 hetken. Silloin siili her\xE4\xE4.","Arvaa mit\xE4! Siili osaa k\xE4vell\xE4 ihan hiljaa. Min\xE4 en osaa."])]):h.d?R.push(["orava","Kunpa ehtisin n\xE4hd\xE4 siilin! Nukahdan aika hitaasti, jos se auttaa."]):R.push(["orava",T("s0",["L\xF6ytyik\xF6 k\xE4py? Kysyk\xE4\xE4 joltakulta, joka valvoo \xF6isin.","Olen katsonut puun alta, puun takaa ja puun ymp\xE4rilt\xE4. Kahdesti."])])),h.a=1,i.store(),i.after(1.5,()=>i.find("orava",()=>s.c.pos.clone().setY(s.c.pos.y+.62),.85)),await x(R,s.c),s.busy=!1}function f(){h.d=1,i.store(),e.sparkle(t.gold.position.clone(),14),c.play("love"),e.hearts(v(s.c),3),s.c.happy=2.5,a.happy=2}async function M(){r.busy=!0;let R=[];(r.c.drowsy>.4||i.night<.5)&&!h.e&&R.push(["siili","Tuh... Ihan kuin t\xE4hdet olisivat tulleet p\xE4iv\xE4ll\xE4 k\xE4ym\xE4\xE4n."]),h.b?h.e?R.push(["siili",T("hh",["Kultainen k\xE4py hohtaa pes\xE4ss\xE4ni. En\xE4\xE4 ei ole yht\xE4\xE4n yksin\xE4ist\xE4.","Orava opetti minua laskemaan. Yksi, kaksi, viisi!","Aamulla odotan aina, ett\xE4 orava her\xE4\xE4. Sitten vasta nukun.","Kuuletko? Jos on ihan hiljaa, revontulet humisevat."])]):h.d?R.push(["siili","Tapaisin oravan mielell\xE4ni. Min\xE4 her\xE4\xE4n nopeasti, mutta ehtiik\xF6 se valvoa?"]):h.c?R.push(["siili","Veittek\xF6 k\xE4vyn jo oravalle? Se ilahtuu varmasti."]):R.push(["siili","K\xE4py on kannon juurella, siin\xE4 miss\xE4 multa on pehme\xE4\xE4."]):(R.push(["siili","Tuh tuh... Ai, ketut! Harvoin t\xE4\xE4ll\xE4 y\xF6ll\xE4 ket\xE4\xE4n tapaa."]),h.c?R.push(["pomppu","Sin\xE4k\xF6 k\xE4tkit kultaisen k\xE4vyn?"],["siili","Min\xE4. Se makasi polulla sateessa, ja minun tuli sit\xE4 s\xE4\xE4li."]):R.push(["pomppu",h.a?"Etsimme k\xE4py\xE4, joka kiilt\xE4\xE4 kuin kulta.":"Mit\xE4 sin\xE4 puuhaat t\xE4\xE4ll\xE4?"],["siili",h.a?"Sek\xF6? Se makasi polulla sateessa. Kaivoin sen turvaan kannon juurelle.":"L\xF6ysin polulta kiilt\xE4v\xE4n k\xE4vyn. Kaivoin sen kannon juurelle, ettei se kastu."]),R.push(["siili","En tied\xE4, kenen se on. Kun min\xE4 her\xE4\xE4n, kaikki muut jo nukkuvat."]),(h.a||h.d)&&R.push(["pomppu","Se on oravan. Orava haluaisi varmasti tavata sinut."],["siili","Minutko? Kukaan ei ole ennen halunnut."])),h.b=1,i.store(),i.after(1.5,()=>i.find("siili",()=>r.c.pos.clone().setY(r.c.pos.y+.35),.72)),await x(R,r.c),r.busy=!1}let C=(R,D)=>({id:R.id,p:()=>R.c.pos.clone().setY(R.c.pos.y+R.mid),r:R.mid+.25,fn:()=>{let K=R.c.pos,j=()=>{R.busy=R.awake;let st=async()=>{for(let _t=0;_t<60&&!R.awake;_t++)await y(.1);i.approach=null,R.awake&&(await D(),i.spot=null)};i.approach=R,st()},ct=K.x>0?-1:1,ot=[K.x+ct*1.5,K.z+.15],z=[K.x+ct*2.25,K.z-.95],B=(R.day?a:o)===i.lead,W=B?ot:z,Q=B?z:ot;i.spot={x:Q[0],z:Q[1]},i.walk(W[0],W[1],j,.2),R.busy=R.awake&&R.st!=="tired"}});async function P(R,D,K,j,ct,ot){let z=t.mound[R].position;if(!t.moundS[R])return;if(!m()){w(i.lead,z),i.lead.play("sniff",1.2),_(o,"T\xE4ss\xE4 on pehme\xE4\xE4 multaa. Paavo-Poju on meist\xE4 parempi kaivamaan.",3.4),d.f[j]||l.swap.classList.add("call");return}i.lock=!0,i.cam={mode:"talk",c:{pos:z.clone()}},w(a,z),a.play("sniff",1.3),await y(1.3),a.play("dig",2);for(let W=0;W<8;W++)c.play("dig"),e.burst(g.puff,p(z,.1),3,{c:[8017462,6111272],s:.14,sp:1.4,up:2.2,g:-5,life:.8,add:0}),await y(.21),W===4&&(t.moundS[R]=0);t.digging=K===t.gold,ot&&ot(),K.visible=!0,K.rotation.x=K===t.button?1.25:0,K.position.copy(p(z,.1));let B=K.position.y;e.sparkle(p(z,.5),18),c.play("find"),navigator.vibrate&&navigator.vibrate(30),a.happy=2.6,a.wag=3,o.play("hop",.5);for(let W=0;W<=30;W++){let Q=W/30;K.position.y=B+Ft(0,1,Q)*1,K.rotation.y+=.22,W===22&&i.find(j,()=>K.position.clone(),.8),await y(.03)}await y(.9),_(a,ct,3.2),await y(1.4),t.digging=!1,i.cam=null,i.lock=!1}async function N(){h.e=1,i.store(),i.lock=!0,i.goal=null,i.spot=null,l.cine(!0),[s,r].forEach(j=>{j.scene=!0,j.prog=j.step=null,j.c.set("stand"),j.hold=!1});let R=G.sit.x,D=G.sit.z+2.35;i.cam={mode:"two",a:s.c,b:r.c},_("orava","Hei! Tuolla on joku!",2.4),s.c.play("hop",.5),await y(1.4),_("siili","Tuh? Kuka siell\xE4?",2.4),r.c.play("huh",.9),await y(1.5),i.cam={mode:"stage",x:R,z:D},i.sitNow(!0),i.duskWant=1;let K=(j,ct)=>{if(Math.hypot(j.pos.x-ct,j.pos.z-D)>7){let ot=Math.sign(j.pos.x-ct)||1;j.pos.x=ct+ot*6.2,j.pos.z=D+.4}};K(s.c,R+.62),K(r.c,R-.62),await Promise.all([i.move(s.c,R+.62,D,2.7),i.move(r.c,R-.62,D,2.5)]),s.c.faceTo=-Math.PI/2+.45,r.c.faceTo=Math.PI/2-.45,s.lookAt=r.c.pos.clone().setY(u(R,D)+.45),r.lookAt=s.c.pos.clone().setY(u(R,D)+.8),[s,r].forEach(j=>{j.busy=!0}),await y(.7),await x([["orava","Sin\xE4k\xF6 olet se, joka kulkee t\xE4\xE4ll\xE4 \xF6isin?",()=>s.c.play("huh",1)],["siili","Min\xE4. Sinulla on hieno h\xE4nt\xE4.",()=>r.c.play("sniff",1.2)],["orava","Ja sin\xE4 pelastit k\xE4pyni! Kiitos.",()=>{s.c.play("hop",.5),s.c.happy=2}],["orava","Ota se. Se hohtaa pime\xE4ss\xE4kin, niin et ole koskaan yksin.",()=>{i.gift=1,c.play("love")}],["siili","Minulleko? Nyt minulla on k\xE4py ja yst\xE4v\xE4.",()=>{r.c.happy=3,e.hearts(v(r.c).setY(u(R,D)+.8),5),c.play("love")}]],null),s.c.play("spin",.9),r.c.play("spin",.9),c.play("squeak",900),e.hearts(lt(R,u(R,D)+.9,D),8),e.sparkle(lt(R,u(R,D)+.6,D),20),await y(1.5),i.lead=o,i.mate=a,i.drawSwap(),i.duskWant=0,i.setNight(1,lt(R,.5,D)),await y(1.6),i.cam={mode:"sky"},c.play("aurora"),await y(1.1),i.aurWant=1,await y(2.2),l.banner("Revontuliin palasi ensimm\xE4inen v\xE4ri",6500),await y(3.2),i.find("revontuli",null),await y(4.4),i.cam={mode:"stage",x:R,z:D},await y(1.4),await x([["pomppu","Katso, Paavo-Poju. Revontulet!"],["paavo","Ne syttyiv\xE4t, kun p\xE4iv\xE4 ja y\xF6 yst\xE4vystyiv\xE4t."],["pomppu","Taivaalle mahtuu viel\xE4 monta v\xE4ri\xE4..."]],null),i.gift=2,i.store(),[s,r].forEach(j=>{j.scene=!1,j.busy=!1,j.lookAt=null,j.c.faceTo=void 0,j.go("awake")}),i.cam=null,i.sitNow(!1),l.cine(!1),i.lock=!1,i.greet=30}let F=new Set,I=0,O=0;i.things=[C(s,S),C(r,M),{id:"kivi",p:()=>p(G.rune,1),r:.95,fn:()=>{i.spot={x:G.rune.x+1.25,z:G.rune.z+.75},i.walk(G.rune.x+.2,G.rune.z+1.55,async()=>{w(i.lead,G.rune),m()?(a.play("sniff",1.4),await y(1.5),i.spot=null,d.f.kivi?_(a,"P\xE4iv\xE4ll\xE4 se vain lep\xE4\xE4.",2.6):_(a,"Tavallinen kivi. Mutta Pompun kuplassa siin\xE4 vilahti jotakin!",3.6)):(i.lock=!0,o.play("listen",1.3),await y(.8),t.runeWant=!0,c.play("find"),e.burst(g.star,p(G.rune,1.1),22,{c:[9430783,13220095,16777215],s:.13,sp:1.2,up:2.6,g:-.3,life:1.6}),await y(1),i.spot=null,i.cam={mode:"star"},_(o,"Katso yl\xF6s! T\xE4hdet piirt\xE4v\xE4t ketun.",4),await y(3.2),i.find("kivi",()=>"sky",0),await y(1.6),i.cam=null,i.lock=!1)})}},...t.mush.map(R=>({id:"m"+R.i,p:()=>R.top,r:.5*R.s+.12,fn:()=>{let D=mn(R.top.x,R.top.y,R.top.z);R.sp.v-=4.6,D>.5?(R.hit=1,c.play("shroom",R.i),e.put({t:g.note,p:R.top.clone().add(lt(0,.25,0)),v:lt(Ut(-.3,.3),1,0),s:.15,c:R.c.clone(),life:1.5,wob:1,add:.4}),e.burst(g.glow,R.top.clone(),6,{c:[R.c.getHex()],s:.12,sp:.9,up:1.3,life:1.1}),F.add(R.i),I++,e.dance=2.5,[i.lead,i.mate].forEach(j=>{j.wag=1.2,!j.act&&Math.random()<.4&&j.play("nod",.7)}),I>=7&&F.size>=4&&i.find("sienet",()=>p(G.mush,.7),2)&&(i.lead.play("spin",.9),i.mate.play("spin",1))):(c.play("dull",R.i),e.burst(g.puff,R.top.clone(),4,{c:[15984324],s:.12,sp:.5,up:.7,life:.9,add:0,a:.7}),!d.f.sienet&&Math.random()<.4&&_(a,"Pum! P\xE4iv\xE4ll\xE4 ne vain pumpsahtavat.",2.6)),Math.hypot(i.lead.pos.x-G.mush.x,i.lead.pos.z-G.mush.z)>3.2&&i.walk(G.mush.x-.9,G.mush.z+1.25,null)}})),{id:"kukka",p:()=>t.budP.clone().add(lt(0,.25,0)),r:.8,fn:()=>i.walk(G.bud.x-1.35,G.bud.z+1.05,async()=>{if(w(i.lead,G.bud),t.budWant&&mn(t.budP.x,1,t.budP.z)<.5){i.lead.play("sniff",1.2),e.burst(g.petal,t.budP.clone().add(lt(0,.4,0)),8,{c:[16751820,16766694],s:.08,sp:1,up:1.4,g:-.8,add:0,life:1.6});return}if(!m()){o.play("listen",1.6),await y(.7),c.play("bee"),_(o,"Nuppu on kiinni. Joku hyrisee unissaan sen sis\xE4ll\xE4.",3.2);return}i.lock=!0,i.cam={mode:"talk",c:{pos:lt(G.bud.x-.1,0,G.bud.z)}},a.play("sniff",1.2),_(a,"T\xE4m\xE4 kukka odottaa aurinkoa.",2.2),await y(1.3),a.happy=2,t.budWant=!0,e.burst(g.glow,t.budP.clone().add(lt(0,.4,0)),16,{c:[16769162,16761052],s:.16,sp:1,up:1.6,life:1.6}),c.play("swap",0),await y(2.2),t.bee.out=!0,t.bee.t=0,c.play("bee"),await y(.9),i.find("kukka",()=>t.budP.clone().add(lt(0,.45,0)),1.25),await y(2.2),i.cam=null,i.lock=!1})},{id:"sammakko",p:()=>t.frog.p.clone().add(lt(0,.25,0)),r:.5,fn:()=>{let R=t.frog;if(R.j)return;c.play("frog"),R.sq.v+=3;let D=(R.pad+1+(Math.random()*3|0))%n.pads.length;O++,i.after(.45,()=>{t.frogJump(D,()=>{c.play("splash"),O>=2&&i.find("sammakko",()=>R.p.clone().add(lt(0,.22,0)),.75)})}),Ms(i.lead.pos.x,i.lead.pos.z)>.8&&i.walk(G.sit.x-2.1,G.sit.z-.1,()=>w(i.lead,G.pond)),O===1&&i.after(1.6,()=>_(i.lead,"Se hypp\xE4si! Kokeillaan uudestaan.",2.6))}},{id:"nappi",p:()=>p(G.dig,.1),r:.6,on:()=>t.moundS[0]>0,fn:()=>i.walk(G.dig.x-.45,G.dig.z-.95,()=>P(0,G.dig,t.button,"nappi","Nappi! Se on ihan kuin jonkun silm\xE4.",()=>{}))},{id:"kapy",p:()=>t.mound[1].position.clone().add(lt(0,.1,0)),r:.6,on:()=>t.moundS[1]>0,fn:()=>i.walk(t.mound[1].position.x+.85,t.mound[1].position.z+.45,()=>P(1,0,t.gold,"kapy",h.a?"Oravan k\xE4py! Vied\xE4\xE4n se takaisin.":"Kultainen k\xE4py! Kukahan t\xE4t\xE4 kaipaa?",()=>{h.c=1,i.gift=0,i.store()}))},{id:"kanto",p:()=>n.stumpTop.clone().add(lt(0,-.3,0)),r:.75,fn:()=>i.walk(G.stump.x+1,G.stump.z+1.15,()=>{w(i.lead,G.stump),t.moundS[1]>0?_(i.lead,m()?"Kannon vieress\xE4 tuoksuu k\xE4py!":"Multaa on kaivettu. Pienin tassuin.",3):_(i.lead,"Vanha kanto. Vuosirenkaita on enemm\xE4n kuin osaan laskea.",3)})},{id:"ovi",p:()=>n.doorP.clone(),r:.7,fn:()=>i.walk(G.door.x+1.75,G.door.z+.85,async()=>{w(i.lead,G.door),c.play("dull",3),await y(.25),c.play("dull",3),await y(.7),d.f.rusko?_(i.lead,m()?"Hei siell\xE4! N\xE4hd\xE4\xE4n taas iltaruskolla.":"Se hyr\xE4ilee samaa s\xE4velt\xE4 kuin sienet.",3.2):_(i.lead,m()?"Pikkuinen ovi! Lukossa. Kuka t\xE4\xE4ll\xE4 asuu?":"Ikkunassa on valo. Joku hyr\xE4ilee, mutta ei avaa viel\xE4.",3.4)})},{id:"lehdet",p:()=>p(G.leaves,.3),r:.85,fn:()=>i.walk(G.leaves.x+1.5,G.leaves.z-.3,()=>q())},{id:"istu",p:()=>p(G.sit,.4),r:1.05,fn:()=>i.sit?null:i.sitNow(!0)},{id:"pesa",p:()=>p(G.nest,.3),r:.9,on:()=>Math.hypot(r.c.pos.x-G.nest.x,r.c.pos.z-G.nest.z)>1,fn:()=>i.walk(G.nest.x+1.5,G.nest.z+.9,()=>{w(i.lead,G.nest),i.lead.play("sniff",1.2),_(i.lead,"Siilin peti. Lehdet ovat viel\xE4 l\xE4mpim\xE4t.",2.8)})},{id:"kolo",p:()=>n.hollow.clone().add(lt(0,.7,0)),r:.75,on:()=>Math.hypot(s.c.pos.x-s.home.x,s.c.pos.z-s.home.z)>1,fn:()=>i.walk(n.hollow.x-1.2,n.hollow.z+1.1,()=>{w(i.lead,n.hollow),i.lead.play("sniff",1.2),_(i.lead,"Oravan kolo. T\xE4\xE4ll\xE4 tuoksuu pihka.",2.8)})}];async function q(){i.lock=!0;for(let R of[i.lead,i.mate]){R.free=!0;let D=R.pos.clone(),K=p(G.leaves,.25);R.yaw=Math.atan2(K.x-D.x,K.z-D.z),R.play("hop",.62),R.act.h=1.25,c.play("hop");for(let j=0;j<=20;j++){let ct=j/20;R.pos.x=Yt(D.x,K.x+(R===i.mate?.5:0),ct),R.pos.z=Yt(D.z,K.z,ct),R.air=1,await y(.03)}c.play("leaf"),e.leaves(K,34),R.play("shake",.9),R.happy=1.8,navigator.vibrate&&navigator.vibrate(18),await y(.35)}await y(.8),c.play("leaf"),e.leaves(p(G.leaves,.3),14),i.mate.free=!1,i.lead.free=!1,i.lock=!1}let nt=()=>{let R=i.night>.5,D=m()?"paavo":"pomppu";if(!h.a)return R?"Orava nukkuu nyt. P\xE4iv\xE4ll\xE4 se laskee k\xE4pyj\xE4\xE4n tammen juurella.":"Tammen juurella joku laskee \xE4\xE4neen. Menn\xE4\xE4n katsomaan!";if(!h.b)return R?"Lehtikasassa tuhisee joku. K\xE4yd\xE4\xE4n sanomassa hei.":"Kuka t\xE4\xE4ll\xE4 kulkee \xF6isin? Pomppu n\xE4kee pime\xE4ss\xE4 paremmin.";if(!h.c)return R?"Paavo-Poju haistaisi, miss\xE4 k\xE4py on.":"Kannon juurelta tuoksuu k\xE4py!";if(!h.d)return R?"Orava her\xE4\xE4, kun Paavo-Poju kulkee edell\xE4.":"Vied\xE4\xE4n k\xE4py oravalle!";if(!h.e)return"Orava nukahtaa hitaasti, ja siili her\xE4\xE4 nopeasti. Mit\xE4 jos vaihdetaan juuri silloin?";let K=Rl.filter(j=>!d.f[j.id]);return K.length?Ce(K).h:Ce(["T\xE4m\xE4 on maailman paras aukio.","Menn\xE4\xE4nk\xF6 istumaan kivelle?","Min\xE4 pid\xE4n sinusta."])},tt=0;i.pet=R=>{R.happy=1.7,R.wag=2.2,e.hearts(v(R).add(lt(0,.4,0)),3),c.play("love"),R.play(Ce(["nod","spin","hop"]),.8),++tt%2===0&&i.after(.9,()=>_(R,nt(),4))},i.nudge=nt;let et=0,it=0,pt=null,Pt=0,Ot=null,Jt=0,ft=26,Tt=[...Array(18)].map((R,D)=>e.put({t:g.glow,p:p(G.flies,1).add(lt(Ut(-1,1),Ut(-.5,.6),Ut(-1,1))),s:Ut(.1,.17),c:Mt(15138666),life:1e9,keep:1,a:0,fn:(K,j)=>{let ct=ue.uTime.value,ot=i.follow&&i.night>.5,z=ot?i.lead.pos:p(G.flies),B=(e.dance>0?1.7:ot?1.15:1.5)+.3*Math.sin(ct*.7+D),W=ct*(e.dance>0?2.6:.7)*(D%2?1:-1)+D*2.1,Q=z.x+Math.cos(W)*B,st=z.z+Math.sin(W)*B*.8,_t=(ot?i.lead.pos.y:u(G.flies.x,G.flies.z))+1.1+Math.sin(ct*1.3+D*1.7)*.6,St=1-Math.exp(-(ot?2.2:1.4)*j);K.p.x+=(Q-K.p.x)*St,K.p.y+=(_t-K.p.y)*St,K.p.z+=(st-K.p.z)*St,K.a=ae(K.a,mn(K.p.x,K.p.y,K.p.z)*(1-n.dusk.value)*(.35+.65*Math.pow(.5+.5*Math.sin(ct*(1.6+D*.07)+D*2.3),2)),5,j)}}));i.updateStory=R=>{let D=i.lead,K=ue.uTime.value;e.dance=Math.max(0,(e.dance||0)-R),e.lure=G.meadow,i.night>.5&&!i.follow&&Math.hypot(D.pos.x-G.flies.x,D.pos.z-G.flies.z)<2.3&&!i.lock&&(i.follow=!0,e.dance=2,c.play("spark"),c.play("spark"),i.after(1.3,()=>{i.find("kiilto",()=>v(D),1.7)&&_(o,"Ne l\xE4htiv\xE4t mukaan!",2.8)})),i.night<.5&&(i.follow=!1);let j=i.night<.5&&!i.goal&&!i.lock&&!i.inTalk&&!i.sit&&Math.hypot(D.pos.x-G.meadow.x,D.pos.z-G.meadow.z)<4.2;if(it=j?it+R:0,pt){let B=Y(D);pt.sit=B,j?pt.landed&&!pt.ok&&(pt.ok=1,D.wag=1,D.look.copy(B),i.find("perhonen",()=>v(D),1.15)&&_(i.mate,"\xC4l\xE4 liiku. Se luulee sinua kukaksi.",3)):(pt.sit=null,pt.landed=!1,pt.t=0,pt.v.y=1.5,pt=null)}else it>3.6&&(pt=e.butter.filter(B=>!B.moth).sort((B,W)=>B.p.distanceTo(D.pos)-W.p.distanceTo(D.pos))[0],pt.landed=!1,pt.ok=0,pt.s=.15);(Jt-=R)<0&&(Jt=.55,i.night<.5&&t.mound.forEach((B,W)=>{t.moundS[W]>.5&&Math.hypot(B.position.x-D.pos.x,B.position.z-D.pos.z)<7.5&&e.put({t:g.scent,p:B.position.clone().add(lt(Ut(-.2,.2),.25,0)),v:lt(0,.38,0),s:.15,s2:.26,c:Mt(16767370),life:2,a:.75,add:.5,wob:.4})}));let ct=i.sit&&!i.goal&&D.speed<.2&&i.mate.speed<.2&&!i.swap;if(et=ct?et+R:0,(!h.e||!i.lock)&&(i.duskWant=ct&&et>.5?1:0),t.doorWant=i.dusk>.6&&!i.lock,t.doorWant&&et>3.2&&!Ot&&(c.play("door"),Ot=e.put({t:g.glow,p:n.doorP.clone().add(n.doorF.clone().multiplyScalar(.3)),s:.3,c:Mt(16771488),life:1e9,keep:1,a:1,k:0,fn:(B,W)=>{B.k+=W;let Q=i.dusk>.5,st=B.k*1.1,St=(Q?lt(G.sit.x+Math.cos(st)*2.3,u(G.sit.x,G.sit.z)+1.7+Math.sin(B.k*1.7)*.55,G.sit.z-.9+Math.sin(st)*1.7):n.doorP).clone().sub(B.p),mt=St.length();B.p.addScaledVector(St,Math.min(1,W*Math.min(1.5,7/Math.max(mt,.1)))),Math.random()<W*26&&e.put({t:g.star,p:B.p.clone(),v:lt(Ut(-.1,.1),-.25,Ut(-.1,.1)),s:Ut(.04,.09),c:Mt(Ce([16771488,16756944,16777215])),life:1.2,rot:Ut(3)}),Q&&mt<2.6&&!B.ok&&(B.ok=1,c.play("find"),i.find("rusko",()=>"view",0),_(a,"Kuka sin\xE4 olet?",2.6),i.after(3,()=>i.dusk>.5&&_(o,"Se tuli ovesta. Se tulee vain, kun istumme vierekk\xE4in.",4))),!Q&&mt<.5&&(B.age=2e9,Ot=null)}})),h.e&&!i.lock&&!i.inTalk&&(i.greet=Math.max(0,(i.greet||0)-R),i.greet===0&&s.awake&&r.awake&&(s.st==="late"||r.st==="late"))){i.greet=45;let B=i.night<.5;i.after(1.2,()=>{_("siili",B?"Huomenta, orava! Min\xE4 menen kohta nukkumaan.":"Hyv\xE4\xE4 y\xF6t\xE4, orava!",3),r.c.play("hop",.5)}),i.after(3.6,()=>{_("orava",B?"Hyv\xE4\xE4 y\xF6t\xE4, siili!":"Huomenta, siili!",3),s.c.play("wave",1.4)})}h.b&&h.d&&!h.e&&s.awake&&r.awake&&!i.inTalk&&!i.lock&&!i.swap&&!i.approach?(i.meet=(i.meet||0)+R,i.meet>.9&&(i.meet=0,N())):i.meet=0,!i.lock&&!i.inTalk&&!i.goal&&!i.paused&&i.started?(ft-=R)<0&&(ft=Ut(38,60),!pt&&!i.sit&&_(D,nt(),4)):ft=Math.max(ft,16);let ot=t.gold;if(!t.digging&&!(i.lock&&t.moundS[1]&&!h.c)){if(ot.visible=!!h.c||!!h.d,h.e&&i.gift!==void 0&&i.gift<2){let B=i.gift?r.c.pos.clone().add(lt(.62,.02,.3)):Vt(s.c);ot.position.lerp(B,1-Math.exp(-5*R))}else if(h.e)ot.position.set(G.nest.x+.95,u(G.nest.x+.95,G.nest.z+.75)+.02,G.nest.z+.75),ot.rotation.set(0,.4,.2);else if(h.d)ot.position.set(G.cones.x+.02,u(G.cones.x,G.cones.z)+.3,G.cones.z+.08),ot.rotation.y=K*.3;else if(h.c){let B=Y(a,-.13,.02);ot.position.lerp(B,1-Math.exp(-22*R)),ot.rotation.set(0,a.yaw,1.45)}}t.button.visible&&!i.lock&&(t.button.position.y=u(G.dig.x,G.dig.z)+.55+Math.sin(K*1.6)*.05,t.button.rotation.set(1.2,K*.8,0),t.moundS[0]===0&&d.f.nappi&&!i.btn&&(i.btn=1,i.after(5,()=>{e.sparkle(t.button.position,8),t.button.visible=!1})));let z=t.carry;if(z.visible=!!s.hold,s.hold){let B=s.c;z.position.set(B.pos.x+Math.sin(B.yaw)*.28,B.pos.y+.32,B.pos.z+Math.cos(B.yaw)*.28),z.rotation.y=B.yaw}t.bee.goal=t.bee.out?t.budP:null};let Vt=R=>lt(R.pos.x+Math.sin(R.yaw)*.3,R.pos.y+.4,R.pos.z+Math.cos(R.yaw)*.3),Y=(R,D=.3,K=0)=>R.b.head.localToWorld(lt(0,D+.02,.66+K));i.noseOf=Y,d.f.nappi&&(t.moundS[0]=0),h.c&&(t.moundS[1]=0),d.f.kukka&&(t.budWant=!0,t.bee.out=!0),h.e&&(i.gift=2,i.aurWant=1)}var ye=(i,t,e,n)=>{let s=document.createElement(i);return t&&(s.className=t),n!==void 0&&(s.innerHTML=n),e&&e.append(s),s},ca={book:'<svg viewBox="0 0 48 48"><path d="M24 12C19 8 11 7 5 9v28c6-2 14-1 19 3 5-4 13-5 19-3V9c-6-2-14-1-19 3z" fill="#fff6e2"/><path d="M24 12v28" stroke="#c9854a" stroke-width="2.5"/><path d="M10 16c4-.6 7 0 10 1.6M10 22c4-.6 7 0 10 1.6" stroke="#d9a878" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M33.5 15l1.9 3.9 4.2.6-3 3 .7 4.2-3.8-2-3.8 2 .7-4.2-3-3 4.2-.6z" fill="#ffb52e"/></svg>',on:'<svg viewBox="0 0 48 48"><path d="M8 19h7l10-8v26l-10-8H8z" fill="#fff6e2"/><path d="M31 18c3 3 3 9 0 12M36 13c6 6 6 16 0 22" stroke="#fff6e2" stroke-width="3.2" fill="none" stroke-linecap="round"/></svg>',off:'<svg viewBox="0 0 48 48"><path d="M8 19h7l10-8v26l-10-8H8z" fill="#fff6e2" opacity=".75"/><path d="M32 19l9 10M41 19l-9 10" stroke="#fff6e2" stroke-width="3.2" stroke-linecap="round"/></svg>'};function pf(i){let t=ye("div","ui",document.body),e={root:t},n=ye("div","top",t),s=ye("button","rb",n,ca.book),r=ye("i","dot",s);s.setAttribute("aria-label","L\xF6yt\xF6kirja");let a=ye("button","rb",n,i.save.mute?ca.off:ca.on);a.setAttribute("aria-label","\xC4\xE4ni"),a.onclick=()=>{i.save.mute=!i.save.mute,a.innerHTML=i.save.mute?ca.off:ca.on,i.A.mute(i.save.mute),i.store()};let o=ye("button","swap",t,'<canvas width="168" height="168"></canvas>');o.setAttribute("aria-label","Vaihda kettua"),o.onclick=_=>{_.stopPropagation(),i.swapFox()},e.swapC=o.firstChild,e.swap=o,e.dot=_=>r.classList.toggle("show",_);let l={};e.say=(_,y,w=3,T)=>{let S=l[_];S||(S=l[_]={el:ye("div","say "+_,t)},S.tx=ye("span","",S.el),S.more=ye("i","",S.el)),S.text=y,S.n=0,S.hold=w,S.t=0,S.done=!1,S.wait=T,S.el.classList.toggle("w",!!T),S.tx.textContent="",S.f=ye("em","",S.tx),S.r=ye("b","",S.tx),S.f.textContent="",S.r.textContent=y,S.show=M=>{S.f.textContent=y.slice(0,M),S.r.textContent=y.slice(M)},S.tx.style.width="auto";let f=document.createRange();return f.selectNodeContents(S.tx),S.tx.style.width=Math.ceil(f.getBoundingClientRect().width)+2+"px",S.live=!0,S.el.classList.add("on"),S.k=0,S},e.hush=_=>{let y=l[_];y&&(y.live=!1,y.el.classList.remove("on"))},e.skip=_=>{_.n=_.text.length},e.tick=(_,y)=>{for(let w in l){let T=l[w];if(!T.live)continue;T.t+=_;let S=T.text.length;if(T.n<S){let M=Math.floor(T.n);T.n=Math.min(S,T.n+_*34),Math.floor(T.n/3)>T.k&&(T.k=Math.floor(T.n/3),/[a-zäö]/i.test(T.text[Math.floor(T.n)-1]||"")&&i.A.play("talk",w)),T.show(Math.floor(T.n))}else T.done?!T.wait&&T.t>T.hold&&e.hush(w):(T.done=!0,T.show(S),T.t=0,T.el.classList.add("full"));T.done||T.el.classList.remove("full");let f=y(w);if(T.el.classList.toggle("far",!f),f){let M=T.el.offsetWidth,C=T.el.offsetHeight,P=innerWidth,N=innerHeight,F=ne(f.x,M/2+10,P-M/2-10),I=ne(f.y,C+74,N-110);T.el.style.transform=`translate(${(F-M/2).toFixed(1)}px,${(I-C-16).toFixed(1)}px)`,T.el.style.setProperty("--tx",ne(f.x-F+M/2,24,M-24).toFixed(1)+"px")}}};let c=ye("div","hint",t),d;e.hint=(_,y=9e3)=>{if(clearTimeout(d),!_)return c.classList.remove("on");c.textContent=_,c.classList.add("on"),y&&(d=setTimeout(()=>c.classList.remove("on"),y))};let h=ye("div","toast",t),u;e.found=(_,y)=>{clearTimeout(u),h.innerHTML="";let w=ye("div","pol",h);if(y){let S=ye("img","",w);S.src=y,S.alt=""}let T=ye("div","pt",h);ye("small","",T,"Uusi l\xF6yt\xF6!"),ye("b","",T).textContent=_.t,h.classList.add("on"),u=setTimeout(()=>h.classList.remove("on"),4200),e.dot(!0)},h.onclick=()=>{h.classList.remove("on"),e.open()};let p=ye("div","book",t);e.isOpen=()=>p.classList.contains("on");let m=()=>{p.classList.remove("on"),i.paused=!1};e.open=()=>{e.dot(!1),i.paused=!0,p.innerHTML="";let _=ye("div","pg",p),y=ye("div","bh",_);ye("h2","",y,"L\xF6yt\xF6kirja");let w=i.list.filter(P=>i.save.f[P.id]).length;ye("p","",y,w===i.list.length?"Kaikki t\xE4m\xE4n aukion salaisuudet l\xF6ytyiv\xE4t!":w?"Mets\xE4 muistaa kaiken, mit\xE4 olette l\xF6yt\xE4neet.":"Kirja on viel\xE4 tyhj\xE4. Mit\xE4h\xE4n mets\xE4st\xE4 l\xF6ytyy?");let T=ye("button","x",_,'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg>');T.setAttribute("aria-label","Sulje"),T.onclick=m;let S=ye("div","gr",_);i.list.forEach((P,N)=>{let F=i.save.f[P.id],I=ye("div","cd"+(F?" f":""),S);I.style.setProperty("--r",(N*37%7-3)*.55+"deg");let O=ye("div","ph",I);if(F&&F.i){let q=ye("img","",O);q.src=F.i,q.alt=""}else ye("span","",O,F?"\u2605":"?");ye("b","",I).textContent=F?P.t:"???",ye("p","",I).textContent=F?P.d:P.h});let f=ye("div","ft",_),M=ye("button","again",f,"Aloita alusta"),C=0;M.onclick=()=>{C?i.reset():(C=1,M.textContent="Tyhjennet\xE4\xE4nk\xF6 kirja varmasti?",setTimeout(()=>{C=0,M.textContent="Aloita alusta"},3500))},p.classList.add("on"),_.scrollTop=0},p.onclick=_=>{_.target===p&&m()},s.onclick=()=>{i.A.play("tap"),e.open()};let v=ye("div","title",t);ye("h1","",v,'<span class="o">Paavo-Poju</span><small>ja</small><span class="b">Pomppu</span>'),ye("p","go",v,"Kosketa ja l\xE4hde mets\xE4\xE4n");let g=ye("button","ins",v,"Asenna puhelimeen"),x;return addEventListener("beforeinstallprompt",_=>{_.preventDefault(),x=_,g.classList.add("on")}),g.onclick=_=>{_.stopPropagation(),x&&x.prompt(),g.classList.remove("on")},e.title=v,e.big=ye("div","big",t),e.banner=(_,y=5200)=>{e.big.textContent=_,e.big.classList.add("on"),setTimeout(()=>e.big.classList.remove("on"),y)},e.cine=_=>t.classList.toggle("cine",_),e.play=_=>t.classList.toggle("play",_),e}var or=i=>440*Math.pow(2,(i-69)/12),Te,ha,Ts,xi,Rn,Il,Pl,mf=!1,da=0,_h=0;var Un=i=>{let t=Te.createGain();return t.gain.value=i,t};function $i(i,t,e,n,s,r=Rn,a="bandpass",o){let l=Te.createBufferSource();l.buffer=Pl,l.loop=!0;let c=Te.createBiquadFilter();c.type=a,c.frequency.setValueAtTime(e,i),o&&c.frequency.exponentialRampToValueAtTime(o,i+t),c.Q.value=n;let d=Un(0);d.gain.setValueAtTime(0,i),d.gain.linearRampToValueAtTime(s,i+Math.min(.02,t*.3)),d.gain.exponentialRampToValueAtTime(1e-4,i+t),l.connect(c).connect(d).connect(r),l.start(i,Math.random()*1.5),l.stop(i+t+.05)}function Pe(i,t,e,n,{type:s="sine",bus:r=Rn,a=.005,f2:o,f3:l,send:c=.3,det:d=0}={}){let h=Te.createOscillator(),u=Un(0);if(h.type=s,h.detune.value=d,h.frequency.setValueAtTime(t,i),o&&h.frequency.exponentialRampToValueAtTime(o,i+e*(l?.5:1)),l&&h.frequency.exponentialRampToValueAtTime(l,i+e),u.gain.setValueAtTime(0,i),u.gain.linearRampToValueAtTime(n,i+a),u.gain.exponentialRampToValueAtTime(1e-4,i+e),h.connect(u),u.connect(r),c){let p=Un(c);u.connect(p),p.connect(Il)}h.start(i),h.stop(i+e+.05)}var xh=(i,t,e=.16)=>{let n=or(t);Pe(i,n,1.5,e,{bus:Ts,send:.35}),Pe(i,n*2,.5,e*.22,{bus:Ts,send:.1}),Pe(i,n*5.42,.09,e*.25,{bus:Ts,send:0})},ar=(i,t,e=.1,n=Ts)=>{let s=or(t);Pe(i,s,2.8,e,{bus:n,send:.8}),Pe(i,s*2.76,1.1,e*.28,{bus:n,send:.5}),Pe(i,s*5.4,.4,e*.12,{bus:n,send:.3})},Mf=(i,t,e,n)=>t.forEach(s=>[-6,5].forEach(r=>{let a=Te.createOscillator(),o=Un(0),l=Te.createBiquadFilter();l.type="lowpass",l.frequency.value=780,a.type="triangle",a.frequency.value=or(s),a.detune.value=r,o.gain.setValueAtTime(0,i),o.gain.linearRampToValueAtTime(n,i+e*.35),o.gain.linearRampToValueAtTime(0,i+e),a.connect(l).connect(o),o.connect(Ts);let c=Un(.5);o.connect(c),c.connect(Il),a.start(i),a.stop(i+e+.1)})),a_=[[50,57,62,66],[47,54,62,66],[43,55,59,62],[45,57,61,64]],o_=[[47,54,59,62],[43,50,59,62],[50,57,62,66],[45,52,57,61]],vh=[62,64,66,69,71,74,76,78,81,83],Ui=0,ua=0,ji=0,Cl=4,gf=[];function l_(){let i=Te.currentTime;for(Ui<i&&(Ui=i+.1);Ui<i+.35;){let t=da>.5,e=t?.4:.31,n=(t?o_:a_)[ua%4],s=ua%12>9;if(ji===0&&(Mf(Ui,n.slice(1).map(r=>r+0),e*8.6,t?.02:.013),xh(Ui,n[0],.13),ua%4===0&&(gf=[...Array(8)].map((r,a)=>a%2?Math.random()<.35?Ce([-1,1]):null:Math.random()<.72?Ce([-2,-1,1,2,1,-1]):null))),!s){let r=gf[(ji+ua%2*3)%8];r!=null&&(Cl=ne(Cl+r,1,vh.length-1),t?ar(Ui+Ut(.012),vh[Cl]+12*(Math.random()<.2),.048+Ut(.02)):xh(Ui+Ut(.01),vh[Cl]+(Math.random()<.12?12:0),.085+Ut(.04)))}(ji===3||ji===6)&&!s&&xh(Ui,n[1+(ji===6)]+(t?12:0),.05),Ui+=e*(ji%2?.96:1.04),++ji>7&&(ji=0,ua++)}}var xf=1,vf=1,_f=8,yh;function c_(i){let t=Te.currentTime,e=(1-da)*(1-_h*.5),n=Math.max(da,_h*.7);if((xf-=i)<0&&(xf=Ut(.7,3.6),Math.random()<e)){let s=Math.random()*3|0,r=Ut(2300,3900),a=Ut(.008,.024);if(s===0)for(let o=0;o<3+Math.random()*3;o++)Pe(t+o*.11,r,.09,a,{bus:xi,f2:r*1.25,f3:r*.9,send:1});else if(s===1)Pe(t,r*.8,.24,a,{bus:xi,f2:r*.62,send:1}),Pe(t+.3,r,.3,a,{bus:xi,f2:r*.72,send:1});else for(let o=0;o<7;o++)Pe(t+o*.055,r*(1+o%2*.16),.05,a*.8,{bus:xi,send:1})}if((vf-=i)<0&&(vf=Ut(.55,1.3),Math.random()<n)){let s=Ut(4100,4500),r=Ut(.0025,.006);for(let a=0;a<4;a++)Pe(t+a*.045,s,.035,r,{bus:xi,a:.008,send:.4})}(_f-=i)<0&&(_f=Ut(14,26),da>.8&&(Pe(t,392,.3,.022,{bus:xi,a:.08,f2:370,send:2}),Pe(t+.52,370,.75,.026,{bus:xi,a:.1,f2:345,send:2}))),yh.gain.setTargetAtTime(.016+.01*Math.sin(t*.23)+.006*Math.sin(t*.61),t,.6)}var yf={paavo:[330,"triangle",.055],pomppu:[440,"sine",.07],orava:[690,"triangle",.045],siili:[235,"triangle",.07],sammakko:[180,"sawtooth",.02]},Mn={start(){if(Te){Te.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Te=new i({latencyHint:"interactive"}),ha=Un(mf?0:.9);let t=Te.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=3,ha.connect(t).connect(Te.destination),Ts=Un(.85),xi=Un(1),Rn=Un(.95),[Ts,xi,Rn].forEach(l=>l.connect(ha)),Pl=Te.createBuffer(1,Te.sampleRate*2,Te.sampleRate);let e=Pl.getChannelData(0);for(let l=0;l<e.length;l++)e[l]=Math.random()*2-1;let n=Te.createBuffer(2,Te.sampleRate*2.4,Te.sampleRate);for(let l=0;l<2;l++){let c=n.getChannelData(l),d=0;for(let h=0;h<c.length;h++){let u=Math.pow(1-h/c.length,3.2);d+=(Math.random()*2-1-d)*(.55-.4*h/c.length),c[h]=d*u}}let s=Te.createConvolver();s.buffer=n,Il=Un(1);let r=Un(.55);Il.connect(s).connect(r).connect(ha);let a=Te.createBufferSource();a.buffer=Pl,a.loop=!0;let o=Te.createBiquadFilter();o.type="lowpass",o.frequency.value=420,yh=Un(0),a.connect(o).connect(yh).connect(xi),a.start()},tick(i,t,e){!Te||Te.state!=="running"||(da=t,_h=e,l_(),c_(i))},mute(i){mf=i,Te&&ha.gain.setTargetAtTime(i?0:.9,Te.currentTime,.08)},hold(i){Te&&(i?Te.suspend():Te.resume())},play(i,t=0){var n,s;if(!Te||Te.state!=="running")return;let e=Te.currentTime+.005;(s=(n={step:()=>$i(e,.07,240+Ut(140),.8,.03*(t||1),Rn,"lowpass"),hop:()=>Pe(e,260,.2,.05,{f2:520,send:.2}),tap:()=>Pe(e,620,.1,.05,{f2:880,send:.2}),swap:()=>{let r=t?[74,71,69,66,62,59]:[62,66,69,74,78,81];$i(e,1.7,t?2600:380,.7,.085,Rn,"bandpass",t?260:3800),r.forEach((a,o)=>ar(e+o*.085,a+(t?12:0),.085,Rn))},find:()=>[69,74,78,81,86].forEach((r,a)=>ar(e+a*.1,r,.1,Rn)),spark:()=>ar(e,Ce([86,88,90,93]),.035,Rn),shroom:()=>{let r=[62,66,69,74,78][t%5];Pe(e,or(r)*.97,.9,.17,{f2:or(r),send:.7}),Pe(e,or(r)*2,.5,.05,{send:.7}),$i(e,.06,700,1,.05)},dull:()=>{Pe(e,150+t*18,.16,.1,{f2:95,send:.05}),$i(e,.05,400,1,.03)},dig:()=>$i(e,.12,Ut(700,1300),.9,.085),leaf:()=>{for(let r=0;r<5;r++)$i(e+r*.035+Ut(.03),.12,Ut(2600,5200),.8,.04)},splash:()=>{$i(e,.35,1700,.8,.07,Rn,"bandpass",500),Pe(e+.05,520,.14,.04,{f2:900}),Pe(e+.16,640,.12,.03,{f2:1100})},frog:()=>[0,.15,.3].forEach(r=>{Pe(e+r,175,.11,.045,{type:"sawtooth",f2:230,send:.2})}),love:()=>{Pe(e,720,.14,.05,{f2:980}),Pe(e+.13,900,.2,.05,{f2:1240})},yawn:()=>{let r=t||420;Pe(e,r*.8,1,.045,{type:"triangle",a:.2,f2:r*1.35,f3:r*.55,send:.3})},squeak:()=>Pe(e,t||900,.1,.035,{type:"triangle",f2:(t||900)*1.5,send:.2}),door:()=>{Pe(e,210,.5,.025,{type:"sawtooth",f2:330}),[78,81,85,90].forEach((r,a)=>ar(e+.35+a*.12,r,.06,Rn))},bee:()=>Pe(e,150,.7,.022,{type:"sawtooth",a:.1,f2:190,f3:140,send:.1}),aurora:()=>{[[50,57,62,66,69],[55,59,62,67,71],[57,61,64,69,73],[62,66,69,74,78]].forEach((r,a)=>Mf(e+a*1.9,r,4.2,.03));for(let r=0;r<34;r++)ar(e+.5+r*.23+Ut(.1),Ce([74,78,81,83,86,88,90])+(r>20?12:0)*(Math.random()<.3),.028+.03*Math.sin(r/34*Math.PI),Rn);$i(e,5,300,.5,.05,Rn,"bandpass",4200)},talk:()=>{let[r,a,o]=yf[t]||yf.paavo,l=r*Ut(.9,1.16);Pe(e,l,.075,o,{type:a,f2:l*Ut(.88,1.18),send:.12})}})[i])==null||s.call(n)}};var Sh="fox:1",Mh=new URLSearchParams(location.search).has("dev"),Sf;try{Sf=JSON.parse(localStorage.getItem(Sh))}catch{}var L=window.G_={save:Object.assign({f:{},q:{},n:{},mute:!1,tut:0},Sf||{}),list:Rl,A:Mn,night:0,dusk:1,duskWant:1,aur:0,idle:0,swap:null,goal:null,sit:!0,timers:[],movers:[],started:!1,lock:!0};L.store=()=>{try{localStorage.setItem(Sh,JSON.stringify(L.save))}catch{}};L.reset=()=>{try{localStorage.removeItem(Sh)}catch{}location.reload()};var Qi=()=>new Promise(i=>setTimeout(i,0));async function h_(){let i=document.getElementById("l"),t=Wd(Mh);if(!t){i.innerHTML="<p>T\xE4m\xE4 laite ei valitettavasti jaksa piirt\xE4\xE4 mets\xE4\xE4.</p>";return}t.domElement.id="c",document.body.prepend(t.domElement),await Qi();let e=Math.min(screen.width,screen.height)<700,n={trees:62,grass:e?17e3:22e3,flowers:460,motes:170},s=new Hi,r=new on(50,1,.15,140);L.camera=r,ue.uWaveN.value.set(0,0,0);let a=L.W=Jd(s,t,n);await Qi();let o=L.P=nf(s,a);await Qi();let l=L.F=sf(s,a,n);await Qi();let c=L.paavo=new rr("paavo");await Qi();let d=L.pomppu=new rr("pomppu");await Qi(),L.lead=c,L.mate=d;let h=L.say=(Z,H,Lt)=>{L.inTalk&&!L.talkSay||x.say(Z,H,Lt)},u=new El;await Qi();let p=new Al;await Qi(),s.add(c.g,d.g,u.g,p.g),u.mid=.62,u.rad=.3,L.snd=(Z,H)=>Mn.play(Z,H),L.zzz=(Z,H)=>{Z.pos.distanceTo(L.lead.pos)<13&&l.put({t:l.T.z,p:Z.pos.clone().add(lt(.1,H,.1)),v:lt(.16,.42,0),s:.07,s2:.15,c:Mt(14674431),life:2.3,a:.85,add:.2,wob:.5})};let m=L.sq=new oa(u,{G:L,P:o,id:"orava",day:!0,home:{x:a.hollow.x,z:a.hollow.z,yaw:Math.atan2(-.8,.6)+.35,y:.02},acts:uf,speed:2.6,voice:620,mid:.5,headUp:.75,wakeIn:.5,lines:{tired:["Haauuh... Onpa ollut pitk\xE4 p\xE4iv\xE4.","Silm\xE4t lupsahtelevat. Taidan menn\xE4 pes\xE4\xE4n.","Viel\xE4 yksi k\xE4py... haauuh... tai ehk\xE4 huomenna."],lost:["Hetkinen, minne min\xE4 olinkaan menossa?","Hassua. Ei minua v\xE4syt\xE4k\xE4\xE4n.","Ai, nyth\xE4n on valoisaa! Mit\xE4 min\xE4 olinkaan tekem\xE4ss\xE4?"]}}),v=L.hh=new oa(p,{G:L,P:o,id:"siili",day:!1,home:{x:G.nest.x+.25,z:G.nest.z+.35,yaw:.75,y:.1},acts:df,speed:1.35,voice:300,mid:.33,headUp:.6,wakeIn:.6,lines:{tired:["Haauuh... Taitaa tulla aamu.","Tuh tuh... Tassut painavat jo.","Kohta k\xE4perryn lehtien sekaan."],lost:["Tuh? Pimenik\xF6 taas? Jatketaan sitten.","Hetkinen, minne min\xE4 olinkaan menossa?"]}});u.set("stand"),m.st="awake";let g=G.cones;u.pos.set(g.x-.6,0,g.z+.45),u.yaw=u.pyaw=1.6,p.set("sleep");let x=L.ui=pf(L);L.after=(Z,H)=>L.timers.push({t:Z,f:H}),L.sleep=Z=>new Promise(H=>L.after(Z,H)),L.move=(Z,H,Lt,xt)=>new Promise(vt=>L.movers.push({c:Z,x:H,z:Lt,v:xt,r:vt,t:0}));let _={cur:null};L.talk=async(Z,H)=>{L.inTalk=!0,x.hint(null),x.cine(!0);for(let xt of["paavo","pomppu","orava","siili"])x.hush(xt);let Lt=L.cam;H&&(L.cam={mode:"talk",c:H});for(let[xt,vt,E]of Z){L.talkSay=!0;let b=x.say(xt,vt,0,!0);L.talkSay=!1,E&&E();let V={paavo:c,pomppu:d}[xt];V&&!V.act&&V.play("nod",.8),await new Promise(yt=>{_.cur={b,r:yt,t:0,max:2.6+vt.length*.062}}),x.hush(xt)}_.cur=null,L.inTalk=!1,H?L.cam=null:L.cam=Lt,L.lock||x.cine(!1)};let y=()=>{let Z=_.cur;if(Z){if(!Z.b.done){x.skip(Z.b);return}Z.b.t<.12||(_.cur=null,Mn.play("tap"),Z.r())}};L.find=(Z,H,Lt)=>{if(L.save.f[Z])return!1;L.save.f[Z]={},L.store();let xt=Rl.find(vt=>vt.id===Z);return Mn.play("find"),navigator.vibrate&&navigator.vibrate([25,50,25]),H&&typeof H()!="string"&&l.sparkle(H(),16),L.after(.55,()=>{L.shot={id:Z,d:xt,p:H,r:Lt}}),!0};let w=document.createElement("canvas");w.width=w.height=256;let T=w.getContext("2d");function S(){let Z=L.shot;L.shot=null;let H=t.domElement,Lt=H.width,xt=H.height,vt=Lt/2,E=xt*(Z.p?.5:.34),b=Math.min(Lt,xt)*.96,V=Z.p&&Z.p();if(V&&V.isVector3){let $=V.clone().project(r),wt=r.position.distanceTo(V);vt=($.x*.5+.5)*Lt,E=(.5-$.y*.5)*xt,b=ne(Z.r*2.5/(wt*Math.tan(r.fov*Math.PI/360))*xt*.5,xt*.09,Math.min(Lt,xt))}vt=ne(vt,b/2,Lt-b/2),E=ne(E,b/2,xt-b/2);let yt=null;try{T.drawImage(H,vt-b/2,E-b/2,b,b,0,0,256,256),yt=w.toDataURL("image/jpeg",.82)}catch{}L.save.f[Z.id]={i:yt},L.store(),x.found(Z.d,yt)}let f={on:!1,t:0},M={r:0,want:0,n:1};L.setNight=(Z,H,Lt=.4)=>{let xt=ue.uWave.value,vt=ue.uWaveN.value;vt.x=L.night,vt.y=Z,vt.z=1,xt.set(H.x,H.y,H.z,Lt),f.on=!0,f.t=0,f.r0=Lt,L.night=Z,M.r=0,M.want=0,M.hold=.95,Mn.play("swap",Z)},L.swapFox=()=>{if(!L.started||L.lock||L.inTalk||L.swap||f.on&&f.t<1||L.paused)return;L.sit&&L.sitNow(!1);let Z=L.lead,H=L.mate;L.swap=H,L.goal=null,L.spot=null,x.swap.classList.remove("call"),H.set("stand"),Z.set("stand"),Mn.play("hop");let Lt=H.pos.clone(),xt=Z.pos.x-Lt.x,vt=Z.pos.z-Lt.z,E=Math.hypot(xt,vt)||1,b=lt(Z.pos.x-xt/E*.2,0,Z.pos.z-vt/E*.2+1.25);Math.hypot(b.x,b.z)>Ni-.4&&(b.z=Z.pos.z-1.2),H.play("hop",.66),H.act.h=1.15,H.hopA=Lt,H.hopB=b,H.hopT=0,L.idle=0};function C(Z){let H=L.swap;if(!H)return;H.hopT=Math.min(1,H.hopT+Z/.62);let Lt=H.hopT,xt=H.hopA,vt=H.hopB;if(H.pos.x=Yt(xt.x,vt.x,Lt),H.pos.z=Yt(xt.z,vt.z,Lt),H.vel.set((vt.x-xt.x)*.8,0,(vt.z-xt.z)*.8),H.yaw=An(H.yaw,Math.atan2(vt.x-xt.x,vt.z-xt.z),9,Z),Lt>=1){let E=L.lead;L.lead=H,L.mate=E,L.swap=null,H.vel.set(0,0,0);let b=H===d?1:0,V=H.pos.clone();V.y+=.5,L.setNight(b,V,M.r),l.burst(b?l.T.star:l.T.glow,V,26,{c:b?[10470655,13086975,16777215]:[16765040,16773296,16754768],s:.16,sp:4.2,up:3.2,life:1.2}),navigator.vibrate&&navigator.vibrate(22),H.wag=1.6,H.happy=.9,L.drawSwap(),L.idle=0,L.save.sw=(L.save.sw||0)+1,L.store(),Ot("swap")}}let P={};{let H=new en(336,336,{samples:4}),Lt=new Hi,xt=new on(19.5,1,.1,20),vt=new Uint8Array(28224*16),E=ue.uTime.value;L.face=(b,V,yt=336)=>{b.uN.value=V;let $=b.g.parent,wt=[b.pos.clone(),b.yaw,b.pose];b.pos.set(0,60,0),b.yaw=b.pyaw=V?-.28:.28,b.set("stand"),b.blink=2;for(let kt=0;kt<40;kt++)b.update(1/60);b.lid=0,b.eyes.forEach(kt=>{kt.material.uniforms.uLid.value=0,kt.material.uniforms.uLook.value.set(0,0)}),Lt.add(b.g),xt.position.set(0,61.15,5),xt.lookAt(0,61.14,0),t.setRenderTarget(H),t.setClearColor(V?2375807:16764782,1),t.clear(),t.render(Lt,xt),t.readRenderTargetPixels(H,0,0,336,336,vt),t.setRenderTarget(null),$.add(b.g),b.pos.copy(wt[0]),b.yaw=b.pyaw=wt[1],b.set(wt[2]);let Et=document.createElement("canvas");Et.width=Et.height=336;let ht=Et.getContext("2d"),dt=ht.createImageData(336,336),Rt=336;for(let kt=0;kt<Rt;kt++)dt.data.set(vt.subarray((Rt-1-kt)*Rt*4,(Rt-kt)*Rt*4),kt*Rt*4);for(let kt=3;kt<dt.data.length;kt+=4)dt.data[kt]=255;return ht.putImageData(dt,0,0),Et},P.paavo=L.face(c,0),P.pomppu=L.face(d,1)}L.drawSwap=()=>{let Z=x.swapC.getContext("2d"),H=L.mate.kind;Z.clearRect(0,0,168,168),Z.save(),Z.beginPath(),Z.arc(84,84,76,0,te),Z.clip(),Z.drawImage(P[H],0,0,168,168),Z.restore(),Z.lineWidth=9,Z.strokeStyle=H==="pomppu"?"#a9cbff":"#ffe2a0",Z.beginPath(),Z.arc(84,84,78,0,te),Z.stroke()},L.drawSwap();let N=(Z,H)=>{for(let Lt of wl){let xt=Z-Lt.x,vt=H-Lt.z,E=Math.hypot(xt,vt)||.01,b=Lt.r+.62;E<b&&(Z=Lt.x+xt/E*b,H=Lt.z+vt/E*b)}return[Z,H]};L.walk=(Z,H,Lt,xt)=>{L.sit&&L.sitNow(!1);let vt=N(Z,H);L.goal={x:vt[0],z:vt[1],then:Lt,stop:xt},L.idle=0,L.stuck=0},L.sitNow=Z=>{if(L.sit=Z,Z){L.spot=null;let H=L.lead===c?-.62:.62;L.goal={x:G.sit.x+H,z:G.sit.z+.1,stop:.12}}else[c,d].forEach(H=>H.set("stand")),L.duskWant=0};let F=new Gr,I=new Dt;function O(Z,H){I.set(Z/innerWidth*2-1,1-H/innerHeight*2),F.setFromCamera(I,r);let Lt=F.ray.origin,xt=F.ray.direction;xt.y>-.02&&(xt.y=-.02);let vt=0,E;for(let b=0;b<4;b++){let V=(vt-Lt.y)/xt.y;E=lt(Lt.x+xt.x*V,vt,Lt.z+xt.z*V);let yt=Math.hypot(E.x,E.z);yt>Ni&&(E.x*=Ni/yt,E.z*=Ni/yt),vt=de(E.x,E.z)}return E}let q=lt(),nt=Z=>(q.copy(Z).project(r),{x:(q.x*.5+.5)*innerWidth,y:(.5-q.y*.5)*innerHeight,z:q.z});L.touch=Z=>{let H=L.things.find(Lt=>Lt.id===Z);L.focus=H.p(),H.fn()};function tt(Z,H){if(L.inTalk)return y();if(L.lock||!L.started)return;let Lt=innerHeight/(2*Math.tan(r.fov*Math.PI/360)),xt=null,vt=1,E=(V,yt,$,wt=16)=>{let Et=nt(V);if(Et.z>1)return;let ht=Math.hypot(Et.x-Z,Et.y-H)/(yt*Lt/r.position.distanceTo(V)+wt);ht<vt&&(vt=ht,xt=$)};for(let V of L.things)(!V.on||V.on())&&E(V.p(),V.r,()=>L.touch(V.id));if(l.butter.forEach(V=>!V.moth&&L.night<.5&&E(V.p,.2,()=>{h(L.lead,"Perhosia ei saa kiinni juoksemalla. Istutaan niitylle ihan hiljaa.",3.4),V.t=0},10)),E(L.mate.pos.clone().setY(L.mate.pos.y+.75),.8,()=>L.swapFox()),E(L.lead.pos.clone().setY(L.lead.pos.y+.75),.72,()=>L.pet(L.lead),6),x.hint(null),xt)return L.idle=0,L.goal&&(L.goal.then=null),L.spot=null,xt();L.spot=L.focus=null;let b=O(Z,H);if(Ms(b.x,b.z)<.02){a.ripple(b.x,b.z,1),Mn.play("splash"),l.burst(l.T.drop,lt(b.x,nr+.1,b.z),9,{c:[14677247],s:.045,sp:1.1,up:2.4,g:-6,life:.7,add:.3});let V=Math.atan2(b.z-G.pond.z,b.x-G.pond.x);L.walk(G.pond.x+ne(b.x-G.pond.x,-3.4,3.4),G.pond.z+3.5,()=>{L.lead.faceTo=Math.PI});return}Mn.play("tap"),l.ringAt(b,L.night>.5?11128063:16773304,.55),l.burst(l.T.glow,b,5,{c:[L.night>.5?11128063:16773304],s:.07,sp:.5,up:1,life:.8}),L.walk(b.x,b.z,null),Ot("walk")}let et=null,it=t.domElement;it.addEventListener("pointerdown",Z=>{et||(et={id:Z.pointerId,x:Z.clientX,y:Z.clientY,x0:Z.clientX,y0:Z.clientY,t:performance.now(),drag:!1})}),addEventListener("pointermove",Z=>{!et||Z.pointerId!==et.id||(et.x=Z.clientX,et.y=Z.clientY,et.drag&&(L.focus=null),!et.drag&&!L.inTalk&&!L.lock&&L.started&&Math.hypot(et.x-et.x0,et.y-et.y0)>16&&(et.drag=!0,x.hint(null),L.spot=null,L.sit&&L.sitNow(!1)))});let pt=Z=>{if(!et||Z.pointerId!==et.id)return;let H=et;et=null,H.drag?(L.drag=!1,L.goal=null,Ot("walk")):Z.type!=="pointercancel"&&tt(H.x,H.y)};addEventListener("pointerup",pt),addEventListener("pointercancel",pt),addEventListener("contextmenu",Z=>Z.preventDefault());let Pt={};addEventListener("keydown",Z=>{Z.key===" "&&L.started&&(L.inTalk?y():L.swapFox()),Pt[Z.key]=1}),addEventListener("keyup",Z=>{Pt[Z.key]=0});function Ot(Z){let H=L.save;Z==="start"&&H.tut===0&&x.hint("Kosketa maata, niin ketut l\xE4htev\xE4t liikkeelle",0),Z==="walk"&&H.tut===0&&(H.tut=1,L.after(5.5,()=>{H.tut===1&&L.night<.5&&(x.hint("Napauta Pomppua, niin tulee y\xF6",0),x.swap.classList.add("call"))})),Z==="swap"&&(x.hint(null),H.tut<2?(H.tut=2,L.after(1.8,()=>{h("pomppu","Nyt on minun vuoroni. Katso, miten mets\xE4 hohtaa!",3.6)}),L.after(8.5,()=>{H.tut===2&&L.night>.5&&!L.inTalk&&x.hint("Napauta Paavo-Pojua, niin p\xE4iv\xE4 palaa",9e3)})):H.tut===2&&(H.tut=3)),L.store()}let Jt={p:lt(G.sit.x,1.9,4),l:lt(G.sit.x,1.9,-6),f:50,k:3},ft=1,Tt=0;function Vt(){let Z=innerWidth,H=innerHeight;t.setPixelRatio(L.dpr),t.setSize(Z,H,!1),ft=Z/H,Tt=Ft(1.35,.62,ft),r.aspect=ft,r.updateProjectionMatrix()}L.dpr=Math.min(devicePixelRatio||1,2),addEventListener("resize",Vt),Vt();let Y={p:lt(),l:lt(),f:50};function R(Z){let H=L.lead.pos,Lt=L.mate.pos,xt=L.cam,vt=Y,E=2.6,b=de(G.sit.x,G.sit.z);if(L.started)if(xt&&xt.mode==="talk"){let wt=xt.c.pos,Et=(wt.x*1.3+H.x+Lt.x*.5)/2.8,ht=(wt.z*1.3+H.z+Lt.z*.5)/2.8,dt=de(Et,ht),Rt=Yt(5.6,8,Tt);vt.p.set(Et*.96,dt+Yt(1.8,2.3,Tt),ht+Rt),vt.l.set(Et,dt+Yt(.95,1.35,Tt),ht-.6),vt.f=Yt(38,48,Tt)}else if(xt&&xt.mode==="two"){let wt=xt.a.pos,Et=xt.b.pos,ht=(wt.x+Et.x)/2,dt=(wt.z+Et.z)/2,Rt=Math.abs(wt.x-Et.x)/2+1.4,kt=Math.min(15,Rt/(Math.tan(.4)*Math.min(1.7,ft)));vt.p.set(ht,3.4,dt+kt),vt.l.set(ht,1.2,dt),vt.f=Yt(40,58,Tt),E=1.9}else if(xt&&xt.mode==="stage"){let wt=de(xt.x,xt.z);vt.p.set(xt.x,wt+Yt(1.35,1.6,Tt),xt.z+Yt(4.6,6.4,Tt)),vt.l.set(xt.x,wt+Yt(1.05,1.5,Tt),xt.z-1.4),vt.f=Yt(38,46,Tt),E=2.2}else if(xt&&xt.mode==="sky")vt.p.set(G.sit.x,2.3,G.sit.z+7.4),vt.l.set(G.sit.x-.3,Yt(5,6.2,Tt),G.sit.z-5),vt.f=Yt(58,64,Tt),E=.95;else if(xt&&xt.mode==="star")vt.p.set(H.x+.9,1.9,H.z+4.6),vt.l.set(H.x-.1,1.9+Yt(8.6,6.2,Tt),H.z+4.6-9.4),vt.f=Yt(54,66,Tt),E=1.5;else if(L.sit&&!L.goal)vt.p.set(G.sit.x,b+Yt(1.75,2.05,Tt),G.sit.z+Yt(5.4,6.8,Tt)),vt.l.set(G.sit.x,b+Yt(1.75,2.35,Tt),G.sit.z-5),vt.f=Yt(42,52,Tt),E=1.3;else{let wt=ne(H.x*.72+Lt.x*.28+L.lead.vel.x*.28,-9.6,9.6),Et=H.z+L.lead.vel.z*.18,ht=L.focus;ht&&!L.goal&&(wt=Yt(wt,ne(ht.x,-10,10),.55),Et=Yt(Et,ht.z+.8,.3));let dt=Yt(8.2,9.6,Tt),Rt=Yt(2.9,3.6,Tt);vt.p.set(wt*.93,de(wt,Et)*.6+Rt,Et+dt),vt.l.set(wt,de(wt,Et)*.6+Yt(1.2,1.95,Tt),Et-1.6),vt.f=Yt(38,54,Tt),E=3.2}else{let wt=ue.uTime.value;vt.p.set(G.sit.x+Math.sin(wt*.12)*.35,b+Yt(1.05,1.25,Tt),G.sit.z+Yt(5.2,7,Tt)),vt.l.set(G.sit.x,b+Yt(1.55,2.25,Tt),G.sit.z),vt.f=Yt(38,48,Tt),E=8}Jt.k=ae(Jt.k,E,2.5,Z);let V=1-Math.exp(-Jt.k*Z);Jt.p.lerp(vt.p,V),Jt.l.lerp(vt.l,V),Jt.f=Yt(Jt.f,vt.f,V);let yt=ue.uTime.value;r.position.copy(Jt.p),r.position.x+=Math.sin(yt*.37)*.05,r.position.y+=Math.sin(yt*.29)*.04;let $=de(r.position.x,r.position.z)+.7;r.position.y<$&&(r.position.y=$),r.lookAt(Jt.l),Math.abs(r.fov-Jt.f)>.01&&(r.fov=Jt.f,r.updateProjectionMatrix())}L.cutCam=()=>{Jt.k=1e4,R(1),Jt.k=3},ff(L),L.save.q.e&&(L.aur=1);let D=la(G.sit.x,G.sit.z);c.pos.set(G.sit.x-.62,D,G.sit.z+.1),d.pos.set(G.sit.x+.62,D,G.sit.z+.1),c.yaw=c.pyaw=.16,d.yaw=d.pyaw=-.16,c.set("sit"),d.set("sit");let K=3,j=0,ct=[c,d];function ot(Z){var xt,vt,E,b,V,yt;let H=L.lead,Lt=L.mate;K-=Z;for(let $ of ct){let wt=$===L.swap||$.free,Et=$.speed>.35;if(wt&&($.pos.y=la($.pos.x,$.pos.z)),Et&&($.faceTo=void 0),!Et&&!wt){let bt;if(L.sit&&L.started&&!L.goal)bt=((xt=L.cam)==null?void 0:xt.mode)==="stage"?$===c?.12:-.12:Math.PI+($===c?-.1:.1),$.set("sit");else if(!L.started)bt=$===c?.16:-.16,$.set("sit");else if($.faceTo!==void 0)bt=$.faceTo;else if(L.inTalk&&((vt=L.cam)!=null&&vt.c)){let Nt=L.cam.c.pos;bt=Math.atan2(Nt.x-$.pos.x,Nt.z-$.pos.z)}else L.idle>.5&&(bt=ne(-$.pos.x*.02+($===H?-.25:.25)*(L.side||1)*-1,-.5,.5));bt!==void 0&&($.yaw=An($.yaw,bt,5,Z)),L.idle>3&&!L.lock&&!L.inTalk&&$.faceTo===void 0&&!L.sit&&$.set("sit")}let ht=$===H?Lt:H,dt=L.inTalk&&((E=L.cam)!=null&&E.c)?L.cam.c.pos:null,Rt=0;dt?($.look.set(dt.x,dt.y+.6,dt.z),Rt=1):((b=L.cam)==null?void 0:b.mode)==="stage"?($.look.set(L.cam.x,$.pos.y+.3,L.cam.z),Rt=.9):((V=L.cam)==null?void 0:V.mode)==="sky"||((yt=L.cam)==null?void 0:yt.mode)==="star"?($.look.set($.pos.x-1,$.pos.y+8,$.pos.z-9),Rt=1):!Et&&(L.started?L.idle>1.5&&Math.sin(ue.uTime.value*.45+($===H?0:2))>.55:Math.sin(ue.uTime.value*.5+($===H?0:2.4))>.72)?($.look.set(ht.pos.x,ht.pos.y+1.1,ht.pos.z),Rt=.75):$===Lt&&Et&&($.look.set(H.pos.x,H.pos.y+1,H.pos.z),Rt=.4),$.lookW=ae($.lookW,Rt,4,Z);let kt=$===Lt&&M.r>.6?M.n:null,k=kt??($===H&&!f.on?L.night:mn($.pos.x,$.pos.y+.5,$.pos.z));$.uN.value=ae($.uN.value,k,12,Z),$.update(Z);let gt=Math.floor($.phase/Math.PI);if(Et&&gt!==$.ph&&($.ph=gt,$===H&&Mn.play("step",$===c?.8:1.1),Math.random()<.6)){let bt=$.uN.value>.5;l.put({t:bt?l.T.star:l.T.petal,p:$.pos.clone().add(lt(Ut(-.2,.2),.08,Ut(-.2,.2))),v:lt(Ut(-.3,.3),Ut(.4,.9),Ut(-.3,.3)),g:bt?-.2:-1.6,s:bt?.05:.04,c:Mt(bt?Ce([10470655,13680895]):Ce([16774080,12904554,16762846])),life:1,add:bt?1:0,rot:Ut(3),vr:2})}}if(K<0&&L.started&&(K=Ut(3.5,8),!L.goal&&!L.inTalk&&!L.lock)){let $=Ce(ct);$.act||$.play(Ce($===c?["sniff","shake","yawn","nod"]:["listen","nod","yawn","listen"]),1.4)}}let z={paavo:()=>c.pos.clone().setY(c.g.position.y+1.72),pomppu:()=>d.pos.clone().setY(d.g.position.y+1.72),orava:()=>u.pos.clone().setY(u.pos.y+1.24),siili:()=>p.pos.clone().setY(p.pos.y+.86)},B=Z=>{let H=nt(z[Z]());return H.z<1&&(L.inTalk||H.x>-70&&H.x<innerWidth+70)?H:null};function W(Z){ue.uTime.value+=Z;for(let E=L.timers.length-1;E>=0;E--){let b=L.timers[E];(b.t-=Z)<=0&&(L.timers.splice(E,1),b.f())}if(_.cur){let E=_.cur;E.b.done&&(E.t+=Z)>E.max&&(_.cur=null,E.r())}if(et&&!et.drag&&!L.inTalk&&!L.lock&&L.started&&performance.now()-et.t>260){let E=O(et.x,et.y);Math.hypot(E.x-L.lead.pos.x,E.z-L.lead.pos.z)>1.2&&(et.drag=!0,L.sit&&L.sitNow(!1),L.spot=null)}if(et&&et.drag&&!L.lock&&!L.inTalk){let E=O(et.x,et.y),b=N(E.x,E.z);L.drag=!0,L.goal={x:b[0],z:b[1],stop:.5}}let H=(Pt.ArrowRight||Pt.d||0)-(Pt.ArrowLeft||Pt.a||0),Lt=(Pt.ArrowDown||Pt.s||0)-(Pt.ArrowUp||Pt.w||0);(H||Lt)&&L.started&&!L.lock&&!L.inTalk?(L.sit&&L.sitNow(!1),L.key=1,L.drag=!0,L.spot=null,L.goal={x:L.lead.pos.x+H*2.5,z:L.lead.pos.z+Lt*2.5,stop:.1}):L.key&&(L.key=0,L.drag=!1,L.goal=null),L.started&&(gh(L,Z),C(Z)),ot(Z);for(let E=L.movers.length-1;E>=0;E--){let b=L.movers[E];b.t+=Z,($n(b.c,b.x,b.z,b.v,Z,.14)||b.t>7)&&(L.movers.splice(E,1),b.r())}if([m,v].forEach(E=>{E.scene&&(L.movers.some(b=>b.c===E.c)||($n(E.c,E.c.pos.x,E.c.pos.z,0,Z),E.c.faceTo!==void 0&&(E.c.yaw=An(E.c.yaw,E.c.faceTo,5,Z)))),E.update(Z)}),f.on){f.t+=Z;let E=f.t,b=Math.max(0,E-.85);ue.uWave.value.w=f.r0+2.2*E+11*E*E+34*b*b,ue.uWaveN.value.z=Ft(2.3,1.2,E),E>2.4&&(f.on=!1,ue.uWaveN.value.set(L.night,L.night,0),ue.uWave.value.w=999)}L.dusk=ae(L.dusk,L.duskWant,1.5,Z),Math.abs(L.dusk-L.duskWant)<.002&&(L.dusk=L.duskWant),(M.hold=(M.hold||0)-Z)<0&&(M.want=L.started&&L.dusk<.25&&!(L.lock&&L.cam)?1.75:0,M.n=1-L.night),M.r=ae(M.r,M.want,3.4,Z);let xt=ue.uBub.value,vt=L.swap||L.mate;if(xt.set(vt.pos.x,vt.g.position.y+.55,vt.pos.z,M.r<.02?0:M.r),ue.uBubN.value.set(M.n,Ft(.1,1,M.r)),l.dome.visible=M.r>.05,Math.random()<Z*7&&M.r>1.2){let E=Ut(te),b=Ut(.3,1.5);l.put({t:M.n>.5?l.T.star:l.T.glow,p:lt(vt.pos.x+Math.cos(E)*b,vt.pos.y+Ut(.2,1.7),vt.pos.z+Math.sin(E)*b),v:lt(0,.15,0),s:M.n>.5?Ut(.04,.09):Ut(.05,.11),c:Mt(M.n>.5?Ce([12571903,16777215,14271743]):16768400),life:1.4,a:.9})}mh(L.dusk),a.dusk.value=L.dusk,L.aur=ae(L.aur,L.aurWant||0,.55,Z),ue.uAur.value=L.aur,[c,d,u,p].forEach((E,b)=>{let V=E.g.position.y-E.pos.y,yt=b<2?.62:b===2?.42:.5;ue.uBlob.value[b].set(E.pos.x,E.pos.z,yt*(1+V*.4),.66/(1+V*1.6)),ue.uFoot.value[b].set(E.pos.x,E.pos.z,b<2?.66:.72,0)});{let E=b=>{let V=nt(b.pos.clone().setY(b.pos.y+.5));return V.z<1&&V.x>-90&&V.x<innerWidth+90&&V.y<innerHeight+160};u.g.visible=E(u),p.g.visible=E(p),o.frog.g.visible=E(o.frog)}l.center.value.set(L.lead.pos.x,0,L.lead.pos.z-1.5),L.updateStory(Z),a.update(Z),o.update(Z,ue.uTime.value,r),l.update(Z),R(Z),r.updateMatrixWorld(),x.tick(Z,B),Mn.tick(Z,L.night,L.dusk)}let Q=[2,1.7,1.45,1.2,1],st=0,_t=0,St=0,mt=0,At=Math.min(devicePixelRatio||1,2);function It(Z){if(_t+=Z,++St<80)return;let H=_t/St;_t=St=0;let Lt=st;H>23&&st<Q.length-1?(Lt++,mt=0):H<13.5&&st>0&&++mt>6&&(Lt--,mt=0),Lt!==st&&(st=Lt,L.dpr=Math.min(At,Q[st]),Qd([18,15,13,11,9][st]),a.grass.forEach(xt=>xt.geometry.instanceCount=Math.round(xt.geometry.userData.full*[1,.9,.75,.6,.45][st])),Vt())}let U=0,fe=()=>{t.render(s,r),L.shot&&S()};function ce(Z){if(requestAnimationFrame(ce),document.hidden){U=0;return}let H=U?Z-U:16;U=Z,!L.paused&&(H<200&&It(H),W(Math.min(.05,H/1e3)),fe())}L.info=()=>[t.info.render.triangles,t.info.render.calls],L.debug={step:W,draw:fe,frames(Z,H=1/30){for(let Lt=0;Lt<Z;Lt++)W(H);fe()},tap:tt,toScreen:nt,cam:r,scene:s,R:t},L.moveOnly=Z=>gh(L,Z),L.begin=()=>{var H;if(L.started)return;Mn.start(),L.started=!0,L.sit=!1,L.duskWant=0,x.title.classList.remove("on"),[c,d].forEach(Lt=>{Lt.play("hop",.5),Lt.wag=2,Lt.set("stand")}),L.idle=0,L.after(.5,()=>{L.goal={x:G.sit.x-.9,z:G.sit.z+3.6}});let Z=!L.save.tut;L.after(2.4,async()=>{Z&&await L.talk([["paavo","Haistatko, Pomppu? T\xE4\xE4ll\xE4 tuoksuu salaisuuksilta!"],["pomppu","Min\xE4 kuulen ne. Osa niist\xE4 her\xE4\xE4 vasta y\xF6ll\xE4."]],null),L.lock=!1,x.cine(!1),x.play(!0),Ot("start")});try{(H=navigator.wakeLock)==null||H.request("screen").catch(()=>{})}catch{}},it.addEventListener("pointerup",()=>{!L.started&&L.ready&&L.begin()}),document.addEventListener("visibilitychange",()=>{var Z;if(Mn.hold(document.hidden),!document.hidden&&L.started)try{(Z=navigator.wakeLock)==null||Z.request("screen").catch(()=>{})}catch{}}),Mn.mute(L.save.mute),L.duskWant=1;for(let Z=0;Z<30;Z++)W(1/30);L.cutCam(),t.compile(s,r),fe(),L.ready=!0,i.classList.add("off"),x.title.classList.add("on"),setTimeout(()=>i.remove(),1300),Mh||requestAnimationFrame(ce)}h_();"serviceWorker"in navigator&&!Mh&&addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
