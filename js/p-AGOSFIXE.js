var H4=0,oo=1,V4=2;var Ks=1,b0=2,li=3,ci=0,Tt=1,kt=2,Ai=0,as=1,lo=2,co=3,ho=4,W4=5;var wi=100,X4=101,q4=102,Y4=103,Z4=104,J4=200,$4=201,K4=202,Q4=203,uo=204,fo=205,j4=206,e1=207,t1=208,n1=209,i1=210,s1=211,r1=212,a1=213,o1=214,zr=0,kr=1,Gr=2,Yi=3,Hr=4,Vr=5,Wr=6,Xr=7,po=0,l1=1,c1=2,Tn=0,mo=1,go=2,_o=3,xo=4,vo=5,yo=6,Qs=7;var Mo=300,Ri=301,os=302,E0=303,T0=304,qr=1e3,Mn=1001,Yr=1002,Pt=1003,h1=1004;var js=1005;var Xt=1006,A0=1007;var Xn=1008;var Jt=1009,So=1010,bo=1011,ls=1012,w0=1013,pn=1014,mn=1015,gn=1016,R0=1017,C0=1018,Ci=1020,Eo=35902,To=35899,Ao=1021,wo=1022,_n=1023,Bn=1026,qn=1027,Ro=1028,P0=1029,hi=1030,I0=1031;var L0=1033,er=33776,tr=33777,nr=33778,ir=33779,D0=35840,N0=35841,U0=35842,F0=35843,O0=36196,B0=37492,z0=37496,k0=37488,G0=37489,sr=37490,H0=37491,V0=37808,W0=37809,X0=37810,q0=37811,Y0=37812,Z0=37813,J0=37814,$0=37815,K0=37816,Q0=37817,j0=37818,ea=37819,ta=37820,na=37821,ia=36492,sa=36494,ra=36495,aa=36283,oa=36284,rr=36285,la=36286;var As=2300,Zr=2301,Or=2302,Za=2303,Ja=2400,$a=2401,Ka=2402;var u1=3200;var ca=0,d1=1,Yn="",Vt="srgb",ws="srgb-linear",Rs="linear",ht="srgb";var Br=7680;var f1=519,p1=512,m1=513,g1=514,Co=515,_1=516,x1=517,Po=518,Io=519,v1=35044;var Lo="300 es",on=2e3,Zi=2001;function R9(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function C9(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Cs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function y1(){let i=Cs("canvas");return i.style.display="block",i}var d4={},Ji=null;function Do(...i){let e="THREE."+i.shift();Ji?Ji("log",e,...i):console.log(e,...i)}function M1(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=M1(i);let e="THREE."+i.shift();if(Ji)Ji("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=M1(i);let e="THREE."+i.shift();if(Ji)Ji("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Si(...i){let e=i.join(" ");e in d4||(d4[e]=!0,Ge(...i))}function S1(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var b1={[zr]:zr,[Gr]:Wr,[Hr]:Hr,[Yi]:Vr,[kr]:kr,[Wr]:Gr,[Xr]:Xr,[Vr]:Yi},Sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],f4=1234567,Ss=Math.PI/180,$i=180/Math.PI;function Pi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function No(i,e){return(i%e+e)%e}function P9(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function I9(i,e,t){return i!==e?(t-i)/(e-i):0}function bs(i,e,t){return(1-t)*i+t*e}function L9(i,e,t,n){return bs(i,e,1-Math.exp(-t*n))}function D9(i,e=1){return e-Math.abs(No(i,e*2)-e)}function N9(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function U9(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function F9(i,e){return i+Math.floor(Math.random()*(e-i+1))}function O9(i,e){return i+Math.random()*(e-i)}function B9(i){return i*(.5-Math.random())}function z9(i){i!==void 0&&(f4=i);let e=f4+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function k9(i){return i*Ss}function G9(i){return i*$i}function H9(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function V9(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Uo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function W9(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*f,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*f,o*l);break;case"ZXZ":i.set(c*f,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*h,o*l);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function E1(i,e){if(e.constructor===Float32Array)return i;let t=Fo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function T1(i,e){if(e.constructor===Float32Array)return i;let t=Fo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var xn={DEG2RAD:Ss,RAD2DEG:$i,generateUUID:Pi,clamp:et,euclideanModulo:No,mapLinear:P9,inverseLerp:I9,lerp:bs,damp:L9,pingpong:D9,smoothstep:N9,smootherstep:U9,randInt:F9,randFloat:O9,randFloatSpread:B9,seededRandom:z9,degToRad:k9,radToDeg:G9,isPowerOfTwo:H9,ceilPowerOfTwo:V9,floorPowerOfTwo:Uo,setQuaternionFromProperEuler:W9,normalize:T1,denormalize:E1},Ho=class Ho{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ho.prototype.isVector2=!0;var Me=Ho,bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],S=r[a+3];if(f!==S||c!==u||l!==p||h!==g){let d=c*u+l*p+h*g+f*S;d<0&&(u=-u,p=-p,g=-g,S=-S,d=-d);let m=1-o;if(d<.9995){let v=Math.acos(d),E=Math.sin(v);m=Math.sin(m*v)/E,o=Math.sin(o*v)/E,c=c*m+u*o,l=l*m+p*o,h=h*m+g*o,f=f*m+S*o}else{c=c*m+u*o,l=l*m+p*o,h=h*m+g*o,f=f*m+S*o;let v=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=v,l*=v,h*=v,f*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*f+c*p-l*u,e[t+1]=c*g+h*u+l*f-o*p,e[t+2]=l*g+h*p+o*u-c*f,e[t+3]=h*g-o*f-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"YZX":this._x=u*h*f+l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f-u*p*g;break;case"XZY":this._x=u*h*f-l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f+u*p*g;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vo=class Vo{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(p4.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(p4.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ta.copy(this).projectOnVector(e),this.sub(Ta)}reflect(e){return this.sub(Ta.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vo.prototype.isVector3=!0;var F=Vo,Ta=new F,p4=new bn,Wo=class Wo{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],S=s[0],d=s[3],m=s[6],v=s[1],E=s[4],M=s[7],T=s[2],w=s[5],_=s[8];return r[0]=a*S+o*v+c*T,r[3]=a*d+o*E+c*w,r[6]=a*m+o*M+c*_,r[1]=l*S+h*v+f*T,r[4]=l*d+h*E+f*w,r[7]=l*m+h*M+f*_,r[2]=u*S+p*v+g*T,r[5]=u*d+p*E+g*w,r[8]=u*m+p*M+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,u=o*c-h*r,p=l*r-a*c,g=t*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return e[0]=f*S,e[1]=(s*l-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=u*S,e[4]=(h*t-s*c)*S,e[5]=(s*r-o*t)*S,e[6]=p*S,e[7]=(n*c-l*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Aa.makeScale(e,t)),this}rotate(e){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Aa.makeRotation(-e)),this}translate(e,t){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Aa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Wo.prototype.isMatrix3=!0;var Ye=Wo,Aa=new Ye,m4=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),g4=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function X9(){let i={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=On(s.r),s.g=On(s.g),s.b=On(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?Rs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ws]:{primaries:e,whitePoint:n,transfer:Rs,toXYZ:m4,fromXYZ:g4,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:m4,fromXYZ:g4,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}var it=X9();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Di,Jr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Di===void 0&&(Di=Cs("canvas")),Di.width=e.width,Di.height=e.height;let s=Di.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Di}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=On(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(On(t[n]/255)*255):t[n]=On(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},q9=0,Ki=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:q9++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wa(s[a].image)):r.push(wa(s[a]))}else r=wa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function wa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var Y9=0,Ra=new F,qt=class i extends Sn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mn,s=Mn,r=Xt,a=Xn,o=_n,c=Jt,l=i.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y9++}),this.uuid=Pi(),this.name="",this.source=new Ki(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ra).x}get height(){return this.source.getSize(Ra).y}get depth(){return this.source.getSize(Ra).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qr:e.x=e.x-Math.floor(e.x);break;case Mn:e.x=e.x<0?0:1;break;case Yr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qr:e.y=e.y-Math.floor(e.y);break;case Mn:e.y=e.y<0?0:1;break;case Yr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=Mo;qt.DEFAULT_ANISOTROPY=1;var Xo=class Xo{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],g=c[9],S=c[2],d=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-S)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+S)<.1&&Math.abs(g+d)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,M=(p+1)/2,T=(m+1)/2,w=(h+u)/4,_=(f+S)/4,b=(g+d)/4;return E>M&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=_/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((d-g)*(d-g)+(f-S)*(f-S)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(d-g)/v,this.y=(f-S)/v,this.z=(u-h)/v,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xo.prototype.isVector4=!0;var gt=Xo,$r=class extends Sn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ki(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends $r{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ps=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kr=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var S0=class S0{constructor(e,t,n,s,r,a,o,c,l,h,f,u,p,g,S,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,f,u,p,g,S,d)}set(e,t,n,s,r,a,o,c,l,h,f,u,p,g,S,d){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=u,m[3]=p,m[7]=g,m[11]=S,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new S0().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ni.setFromMatrixColumn(e,0).length(),r=1/Ni.setFromMatrixColumn(e,1).length(),a=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*f,g=o*h,S=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=p+g*l,t[5]=u-S*l,t[9]=-o*c,t[2]=S-u*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,p=c*f,g=l*h,S=l*f;t[0]=u+S*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=S+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,p=c*f,g=l*h,S=l*f;t[0]=u-S*o,t[4]=-a*f,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=S-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,p=a*f,g=o*h,S=o*f;t[0]=c*h,t[4]=g*l-p,t[8]=u*l+S,t[1]=c*f,t[5]=S*l+u,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,g=o*c,S=o*l;t[0]=c*h,t[4]=S-u*f,t[8]=g*f+p,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*f+g,t[10]=u-S*f}else if(e.order==="XZY"){let u=a*c,p=a*l,g=o*c,S=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+S,t[5]=a*h,t[9]=p*f-g,t[2]=g*f-p,t[6]=o*h,t[10]=S*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Z9,e,J9)}lookAt(e,t,n){let s=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),$n.crossVectors(n,$t),$n.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),$n.crossVectors(n,$t)),$n.normalize(),mr.crossVectors($t,$n),s[0]=$n.x,s[4]=mr.x,s[8]=$t.x,s[1]=$n.y,s[5]=mr.y,s[9]=$t.y,s[2]=$n.z,s[6]=mr.z,s[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],S=n[6],d=n[10],m=n[14],v=n[3],E=n[7],M=n[11],T=n[15],w=s[0],_=s[4],b=s[8],U=s[12],C=s[1],N=s[5],D=s[9],z=s[13],R=s[2],O=s[6],X=s[10],B=s[14],ee=s[3],q=s[7],$=s[11],J=s[15];return r[0]=a*w+o*C+c*R+l*ee,r[4]=a*_+o*N+c*O+l*q,r[8]=a*b+o*D+c*X+l*$,r[12]=a*U+o*z+c*B+l*J,r[1]=h*w+f*C+u*R+p*ee,r[5]=h*_+f*N+u*O+p*q,r[9]=h*b+f*D+u*X+p*$,r[13]=h*U+f*z+u*B+p*J,r[2]=g*w+S*C+d*R+m*ee,r[6]=g*_+S*N+d*O+m*q,r[10]=g*b+S*D+d*X+m*$,r[14]=g*U+S*z+d*B+m*J,r[3]=v*w+E*C+M*R+T*ee,r[7]=v*_+E*N+M*O+T*q,r[11]=v*b+E*D+M*X+T*$,r[15]=v*U+E*z+M*B+T*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],p=e[14],g=e[3],S=e[7],d=e[11],m=e[15],v=c*p-l*u,E=o*p-l*f,M=o*u-c*f,T=a*p-l*h,w=a*u-c*h,_=a*f-o*h;return t*(S*v-d*E+m*M)-n*(g*v-d*T+m*w)+s*(g*E-S*T+m*_)-r*(g*M-S*w+d*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],p=e[11],g=e[12],S=e[13],d=e[14],m=e[15],v=t*o-n*a,E=t*c-s*a,M=t*l-r*a,T=n*c-s*o,w=n*l-r*o,_=s*l-r*c,b=h*S-f*g,U=h*d-u*g,C=h*m-p*g,N=f*d-u*S,D=f*m-p*S,z=u*m-p*d,R=v*z-E*D+M*N+T*C-w*U+_*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/R;return e[0]=(o*z-c*D+l*N)*O,e[1]=(s*D-n*z-r*N)*O,e[2]=(S*_-d*w+m*T)*O,e[3]=(u*w-f*_-p*T)*O,e[4]=(c*C-a*z-l*U)*O,e[5]=(t*z-s*C+r*U)*O,e[6]=(d*M-g*_-m*E)*O,e[7]=(h*_-u*M+p*E)*O,e[8]=(a*D-o*C+l*b)*O,e[9]=(n*C-t*D-r*b)*O,e[10]=(g*w-S*M+m*v)*O,e[11]=(f*M-h*w-p*v)*O,e[12]=(o*U-a*N-c*b)*O,e[13]=(t*N-n*U+s*b)*O,e[14]=(S*E-g*T-d*v)*O,e[15]=(h*T-f*E+u*v)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,u=r*l,p=r*h,g=r*f,S=a*h,d=a*f,m=o*f,v=c*l,E=c*h,M=c*f,T=n.x,w=n.y,_=n.z;return s[0]=(1-(S+m))*T,s[1]=(p+M)*T,s[2]=(g-E)*T,s[3]=0,s[4]=(p-M)*w,s[5]=(1-(u+m))*w,s[6]=(d+v)*w,s[7]=0,s[8]=(g+E)*_,s[9]=(d-v)*_,s[10]=(1-(u+S))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ni.set(s[0],s[1],s[2]).length(),o=Ni.set(s[4],s[5],s[6]).length(),c=Ni.set(s[8],s[9],s[10]).length();r<0&&(a=-a),cn.copy(this);let l=1/a,h=1/o,f=1/c;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=f,cn.elements[9]*=f,cn.elements[10]*=f,t.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=on,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),g,S;if(c)g=r/(a-r),S=a*r/(a-r);else if(o===on)g=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Zi)g=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=on,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),g,S;if(c)g=1/(a-r),S=a/(a-r);else if(o===on)g=-2/(a-r),S=-(a+r)/(a-r);else if(o===Zi)g=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};S0.prototype.isMatrix4=!0;var mt=S0,Ni=new F,cn=new mt,Z9=new F(0,0,0),J9=new F(1,1,1),$n=new F,mr=new F,$t=new F,_4=new mt,x4=new bn,zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _4.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_4,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return x4.setFromEuler(this),this.setFromQuaternion(x4,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$9=0,v4=new F,Ui=new bn,In=new mt,gr=new F,_s=new F,K9=new F,Q9=new bn,y4=new F(1,0,0),M4=new F(0,1,0),S4=new F(0,0,1),b4={type:"added"},j9={type:"removed"},Fi={type:"childadded",child:null},Ca={type:"childremoved",child:null},zt=class i extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$9++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new zn,n=new bn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new Ye}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.premultiply(Ui),this}rotateX(e){return this.rotateOnAxis(y4,e)}rotateY(e){return this.rotateOnAxis(M4,e)}rotateZ(e){return this.rotateOnAxis(S4,e)}translateOnAxis(e,t){return v4.copy(e).applyQuaternion(this.quaternion),this.position.add(v4.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(y4,e)}translateY(e){return this.translateOnAxis(M4,e)}translateZ(e){return this.translateOnAxis(S4,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gr.copy(e):gr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(_s,gr,this.up):In.lookAt(gr,_s,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(In),this.quaternion.premultiply(Ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(b4),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(j9),Ca.child=e,this.dispatchEvent(Ca),Ca.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(b4),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,e,K9),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,Q9,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};zt.DEFAULT_UP=new F(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wt=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},el={type:"move"},Qi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let S of e.hand.values()){let d=t.getJointPose(S,n),m=this._getHandJoint(l,S);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(el)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},A1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},_r={h:0,s:0,l:0};function Pa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=No(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Pa(a,r,e+1/3),this.g=Pa(a,r,e),this.b=Pa(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=A1[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return it.workingToColorSpace(Bt.copy(this),e),Math.round(et(Bt.r*255,0,255))*65536+Math.round(et(Bt.g*255,0,255))*256+Math.round(et(Bt.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Bt.copy(this),t);let n=Bt.r,s=Bt.g,r=Bt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=Vt){it.workingToColorSpace(Bt.copy(this),e);let t=Bt.r,n=Bt.g,s=Bt.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(_r);let n=bs(Kn.h,_r.h,t),s=bs(Kn.s,_r.s,t),r=bs(Kn.l,_r.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new qe;qe.NAMES=A1;var kn=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hn=new F,Ln=new F,Ia=new F,Dn=new F,Oi=new F,Bi=new F,E4=new F,La=new F,Da=new F,Na=new F,Ua=new gt,Fa=new gt,Oa=new gt,ti=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),hn.subVectors(e,t),s.cross(hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){hn.subVectors(s,t),Ln.subVectors(n,t),Ia.subVectors(e,t);let a=hn.dot(hn),o=hn.dot(Ln),c=hn.dot(Ia),l=Ln.dot(Ln),h=Ln.dot(Ia),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Dn.x),c.addScaledVector(a,Dn.y),c.addScaledVector(o,Dn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ua.setScalar(0),Fa.setScalar(0),Oa.setScalar(0),Ua.fromBufferAttribute(e,t),Fa.fromBufferAttribute(e,n),Oa.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ua,r.x),a.addScaledVector(Fa,r.y),a.addScaledVector(Oa,r.z),a}static isFrontFacing(e,t,n,s){return hn.subVectors(n,t),Ln.subVectors(e,t),hn.cross(Ln).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),hn.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Oi.subVectors(s,n),Bi.subVectors(r,n),La.subVectors(e,n);let c=Oi.dot(La),l=Bi.dot(La);if(c<=0&&l<=0)return t.copy(n);Da.subVectors(e,s);let h=Oi.dot(Da),f=Bi.dot(Da);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Oi,a);Na.subVectors(e,r);let p=Oi.dot(Na),g=Bi.dot(Na);if(g>=0&&p<=g)return t.copy(r);let S=p*l-c*g;if(S<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Bi,o);let d=h*g-p*f;if(d<=0&&f-h>=0&&p-g>=0)return E4.subVectors(r,s),o=(f-h)/(f-h+(p-g)),t.copy(s).addScaledVector(E4,o);let m=1/(d+S+u);return a=S*m,o=u*m,t.copy(n).addScaledVector(Oi,a).addScaledVector(Bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ni=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xr.copy(n.boundingBox)),xr.applyMatrix4(e.matrixWorld),this.union(xr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xs),vr.subVectors(this.max,xs),zi.subVectors(e.a,xs),ki.subVectors(e.b,xs),Gi.subVectors(e.c,xs),Qn.subVectors(ki,zi),jn.subVectors(Gi,ki),xi.subVectors(zi,Gi);let t=[0,-Qn.z,Qn.y,0,-jn.z,jn.y,0,-xi.z,xi.y,Qn.z,0,-Qn.x,jn.z,0,-jn.x,xi.z,0,-xi.x,-Qn.y,Qn.x,0,-jn.y,jn.x,0,-xi.y,xi.x,0];return!Ba(t,zi,ki,Gi,vr)||(t=[1,0,0,0,1,0,0,0,1],!Ba(t,zi,ki,Gi,vr))?!1:(yr.crossVectors(Qn,jn),t=[yr.x,yr.y,yr.z],Ba(t,zi,ki,Gi,vr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Nn=[new F,new F,new F,new F,new F,new F,new F,new F],un=new F,xr=new ni,zi=new F,ki=new F,Gi=new F,Qn=new F,jn=new F,xi=new F,xs=new F,vr=new F,yr=new F,vi=new F;function Ba(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vi.fromArray(i,r);let o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),c=e.dot(vi),l=t.dot(vi),h=n.dot(vi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Et=new F,Mr=new Me,tl=0,Qt=class extends Sn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tl++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=v1,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=e!==void 0?Fo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix3(e),this.setXY(t,Mr.x,Mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):E1(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):T1(e,this.array)}};var Ls=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ds=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dt=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},nl=new ni,vs=new F,za=new F,ji=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):nl.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);let t=vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(vs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(za.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(za)),this.expandByPoint(vs.copy(e.center).sub(za))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},il=0,an=new mt,ka=new zt,Hi=new F,Kt=new ni,ys=new ni,Ct=new F,Dt=class i extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:il++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(R9(e)?Ds:Ls)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return ka.lookAt(e),ka.updateMatrix(),this.applyMatrix4(ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ys.setFromBufferAttribute(o),this.morphTargetsRelative?(Ct.addVectors(Kt.min,ys.min),Kt.expandByPoint(Ct),Ct.addVectors(Kt.max,ys.max),Kt.expandByPoint(Ct)):(Kt.expandByPoint(ys.min),Kt.expandByPoint(ys.max))}Kt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ct.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ct));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ct.fromBufferAttribute(o,l),c&&(Hi.fromBufferAttribute(e,l),Ct.add(Hi)),s=Math.max(s,n.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new F,c[U]=new F;let h=new F,f=new F,u=new F,p=new Me,g=new Me,S=new Me,d=new F,m=new F;function v(U,C,N){l[U]=l[C]=l[N]=1,h.fromBufferAttribute(n,U),f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,N),p.fromBufferAttribute(r,U),g.fromBufferAttribute(r,C),S.fromBufferAttribute(r,N),f.sub(h),u.sub(h),g.sub(p),S.sub(p);let D=1/(g.x*S.y-S.x*g.y);isFinite(D)&&(d.copy(f).multiplyScalar(S.y).addScaledVector(u,-g.y).multiplyScalar(D),m.copy(u).multiplyScalar(g.x).addScaledVector(f,-S.x).multiplyScalar(D),o[U].add(d),o[C].add(d),o[N].add(d),c[U].add(m),c[C].add(m),c[N].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let U=0,C=E.length;U<C;++U){let N=E[U],D=N.start,z=N.count;for(let R=D,O=D+z;R<O;R+=3)v(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let M=new F,T=new F,w=new F,_=new F;function b(U){w.fromBufferAttribute(s,U),_.copy(w);let C=o[U];M.copy(C),M.sub(w.multiplyScalar(w.dot(C))).normalize(),T.crossVectors(_,C);let D=T.dot(c[U])<0?-1:1;a.setXYZW(U,M.x,M.y,M.z,D)}for(let U=0,C=n.count;U<C;++U)l[U]&&b(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,c=new F,l=new F,h=new F,f=new F;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),S=e.getX(u+1),d=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,d),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,d),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),p=0,g=0;for(let S=0,d=c.length;S<d;S++){o.isInterleavedBufferAttribute?p=c[S]*o.data.stride+o.offset:p=c[S]*h;for(let m=0;m<h;m++)u[g++]=l[p++]}return new Qt(u,h,f)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],p=e(u,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let p=l[f];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ga=new F,sl=new F,rl=new Ye,dn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ga.subVectors(n,t).cross(sl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ga),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rl.getNormalMatrix(e),s=this.coplanarPoint(Ga).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},al=0,Gn=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:al++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=as,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uo,this.blendDst=fo,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=f1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Br,this.stencilZFail=Br,this.stencilZPass=Br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new dn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Un=new F,Ha=new F,Sr=new F,br=new F,Qr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ha.copy(e).add(t).multiplyScalar(.5),Sr.copy(t).sub(e).normalize(),br.copy(this.origin).sub(Ha);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Sr),o=br.dot(this.direction),c=-br.dot(Sr),l=br.lengthSq(),h=Math.abs(1-a*a),f,u,p,g;if(h>0)if(f=a*c-o,u=a*o-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let S=1/h;f*=S,u*=S,p=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ha).addScaledVector(Sr,u),p}intersectSphere(e,t){if(e.radius<0)return null;Un.subVectors(e.center,this.origin);let n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,p=e.z-a.z,g=t.x-a.x,S=t.y-a.y,d=t.z-a.z,m=n.x-a.x,v=n.y-a.y,E=n.z-a.z,M=Math.abs(c),T=Math.abs(l),w=Math.abs(h),_,b,U,C,N,D,z,R,O,X,B,ee;if(M>=T&&M>=w?(U=c,D=f,O=g,ee=m,c>=0?(_=l,b=h,C=u,N=p,z=S,R=d,X=v,B=E):(_=h,b=l,C=p,N=u,z=d,R=S,X=E,B=v)):T>=w?(U=l,D=u,O=S,ee=v,l>=0?(_=h,b=c,C=p,N=f,z=d,R=g,X=E,B=m):(_=c,b=h,C=f,N=p,z=g,R=d,X=m,B=E)):(U=h,D=p,O=d,ee=E,h>=0?(_=c,b=l,C=f,N=u,z=g,R=S,X=m,B=v):(_=l,b=c,C=u,N=f,z=S,R=g,X=v,B=m)),U===0)return null;let q=_/U,$=b/U,J=1/U,me=C-q*D,Re=N-$*D,k=z-q*O,se=R-$*O,de=X-q*ee,Se=B-$*ee,ae=de*se-Se*k,Ae=me*Se-Re*de,Qe=k*Re-se*me;if(s){if(ae<0||Ae<0||Qe<0)return null}else if((ae<0||Ae<0||Qe<0)&&(ae>0||Ae>0||Qe>0))return null;let Fe=ae+Ae+Qe;if(Fe===0)return null;let Ve=J*(ae*D+Ae*O+Qe*ee);return(Fe>0?Ve<0:Ve>0)?null:this.at(Ve/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends Gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},T4=new mt,yi=new Qr,Er=new ji,A4=new F,Tr=new F,Ar=new F,wr=new F,Va=new F,Rr=new F,w4=new F,Cr=new F,ft=class extends zt{constructor(e=new Dt,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Rr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(Va.fromBufferAttribute(f,e),a?Rr.addScaledVector(Va,h):Rr.addScaledVector(Va.sub(t),h))}t.add(Rr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(r),yi.copy(e.ray).recast(e.near),!(Er.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Er,A4)===null||yi.origin.distanceToSquared(A4)>(e.far-e.near)**2))&&(T4.copy(r).invert(),yi.copy(e.ray).applyMatrix4(T4),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){let d=u[g],m=a[d.materialIndex],v=Math.max(d.start,p.start),E=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let M=v,T=E;M<T;M+=3){let w=o.getX(M),_=o.getX(M+1),b=o.getX(M+2);s=Pr(this,m,e,n,l,h,f,w,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let d=g,m=S;d<m;d+=3){let v=o.getX(d),E=o.getX(d+1),M=o.getX(d+2);s=Pr(this,a,e,n,l,h,f,v,E,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){let d=u[g],m=a[d.materialIndex],v=Math.max(d.start,p.start),E=Math.min(c.count,Math.min(d.start+d.count,p.start+p.count));for(let M=v,T=E;M<T;M+=3){let w=M,_=M+1,b=M+2;s=Pr(this,m,e,n,l,h,f,w,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),S=Math.min(c.count,p.start+p.count);for(let d=g,m=S;d<m;d+=3){let v=d,E=d+1,M=d+2;s=Pr(this,a,e,n,l,h,f,v,E,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function ol(i,e,t,n,s,r,a,o){let c;if(e.side===Tt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ci,o),c===null)return null;Cr.copy(o),Cr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Cr);return l<t.near||l>t.far?null:{distance:l,point:Cr.clone(),object:i}}function Pr(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Tr),i.getVertexPosition(c,Ar),i.getVertexPosition(l,wr);let h=ol(i,e,t,n,Tr,Ar,wr,w4);if(h){let f=new F;ti.getBarycoord(w4,Tr,Ar,wr,f),s&&(h.uv=ti.getInterpolatedAttribute(s,o,c,l,f,new Me)),r&&(h.uv1=ti.getInterpolatedAttribute(r,o,c,l,f,new Me)),a&&(h.normal=ti.getInterpolatedAttribute(a,o,c,l,f,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new F,materialIndex:0};ti.getNormal(Tr,Ar,wr,u.normal),h.face=u,h.barycoord=f}return h}var jr=class extends qt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Pt,h=Pt,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mi=new ji,ll=new Me(.5,.5),Ir=new F,ii=class{constructor(e=new dn,t=new dn,n=new dn,s=new dn,r=new dn,a=new dn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=on,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],p=r[7],g=r[8],S=r[9],d=r[10],m=r[11],v=r[12],E=r[13],M=r[14],T=r[15];if(s[0].setComponents(l-a,p-h,m-g,T-v).normalize(),s[1].setComponents(l+a,p+h,m+g,T+v).normalize(),s[2].setComponents(l+o,p+f,m+S,T+E).normalize(),s[3].setComponents(l-o,p-f,m-S,T-E).normalize(),n)s[4].setComponents(c,u,d,M).normalize(),s[5].setComponents(l-c,p-u,m-d,T-M).normalize();else if(s[4].setComponents(l-c,p-u,m-d,T-M).normalize(),t===on)s[5].setComponents(l+c,p+u,m+d,T+M).normalize();else if(t===Zi)s[5].setComponents(c,u,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);let t=ll.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ir.x=s.normal.x>0?e.max.x:e.min.x,Ir.y=s.normal.y>0?e.max.y:e.min.y,Ir.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},R4=new mt,e0=class i{constructor(){this.coordinateSystem=on,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];R4.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ii),n[s].setFromProjectionMatrix(R4,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ii),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ns=class extends qt{constructor(e=[],t=Ri,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bi=class extends qt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hn=class extends qt{constructor(e,t,n=pn,s,r,a,o=Pt,c=Pt,l,h=Bn,f=1){if(h!==Bn&&h!==qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ki(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Us=class extends Hn{constructor(e,t=pn,n=Ri,s,r,a=Pt,o=Pt,c,l=Bn){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fs=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},es=class i extends Dt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(f,2));function g(S,d,m,v,E,M,T,w,_,b,U){let C=M/_,N=T/b,D=M/2,z=T/2,R=w/2,O=_+1,X=b+1,B=0,ee=0,q=new F;for(let $=0;$<X;$++){let J=$*N-z;for(let me=0;me<O;me++){let Re=me*C-D;q[S]=Re*v,q[d]=J*E,q[m]=R,l.push(q.x,q.y,q.z),q[S]=0,q[d]=0,q[m]=w>0?1:-1,h.push(q.x,q.y,q.z),f.push(me/_),f.push(1-$/b),B+=1}}for(let $=0;$<b;$++)for(let J=0;J<_;J++){let me=u+J+O*$,Re=u+J+O*($+1),k=u+(J+1)+O*($+1),se=u+(J+1)+O*$;c.push(me,Re,se),c.push(Re,k,se),ee+=6}o.addGroup(p,ee,U),p+=ee,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Os=class i extends Dt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,f=Math.PI/2*e,u=t,p=2*f+u,g=n*2+r,S=s+1,d=new F,m=new F;for(let v=0;v<=g;v++){let E=0,M=0,T=0,w=0;if(v<=n){let U=v/n,C=U*Math.PI/2;M=-h-e*Math.cos(C),T=e*Math.sin(C),w=-e*Math.cos(C),E=U*f}else if(v<=n+r){let U=(v-n)/r;M=-h+U*t,T=e,w=0,E=f+U*u}else{let U=(v-n-r)/n,C=U*Math.PI/2;M=h+e*Math.sin(C),T=e*Math.cos(C),w=e*Math.sin(C),E=f+u+U*f}let _=Math.max(0,Math.min(1,E/p)),b=0;v===0?b=.5/s:v===g&&(b=-.5/s);for(let U=0;U<=s;U++){let C=U/s,N=C*Math.PI*2,D=Math.sin(N),z=Math.cos(N);m.x=-T*z,m.y=M,m.z=T*D,o.push(m.x,m.y,m.z),d.set(-T*z,w,T*D),d.normalize(),c.push(d.x,d.y,d.z),l.push(C+b,_)}if(v>0){let U=(v-1)*S;for(let C=0;C<s;C++){let N=U+C,D=U+C+1,z=v*S+C,R=v*S+C+1;a.push(N,D,z),a.push(D,R,z)}}}this.setIndex(a),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Qa=class i extends Dt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],g=0,S=[],d=n/2,m=0;v(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new dt(f,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(p,2));function v(){let M=new F,T=new F,w=0,_=(t-e)/n;for(let b=0;b<=r;b++){let U=[],C=b/r,N=C*(t-e)+e;for(let D=0;D<=s;D++){let z=D/s,R=z*c+o,O=Math.sin(R),X=Math.cos(R);T.x=N*O,T.y=-C*n+d,T.z=N*X,f.push(T.x,T.y,T.z),M.set(O,_,X).normalize(),u.push(M.x,M.y,M.z),p.push(z,1-C),U.push(g++)}S.push(U)}for(let b=0;b<s;b++)for(let U=0;U<r;U++){let C=S[U][b],N=S[U+1][b],D=S[U+1][b+1],z=S[U][b+1];(e>0||U!==0)&&(h.push(C,N,z),w+=3),(t>0||U!==r-1)&&(h.push(N,D,z),w+=3)}l.addGroup(m,w,0),m+=w}function E(M){let T=g,w=new Me,_=new F,b=0,U=M===!0?e:t,C=M===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,d*C,0),u.push(0,C,0),p.push(.5,.5),g++;let N=g;for(let D=0;D<=s;D++){let R=D/s*c+o,O=Math.cos(R),X=Math.sin(R);_.x=U*X,_.y=d*C,_.z=U*O,f.push(_.x,_.y,_.z),u.push(0,C,0),w.x=O*.5+.5,w.y=X*.5*C+.5,p.push(w.x,w.y),g++}for(let D=0;D<s;D++){let z=T+D,R=N+D;M===!0?h.push(R,R+1,z):h.push(R+1,R,z),b+=3}l.addGroup(m,b,M===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Me:new F);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,c=new mt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(et(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(et(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ts=class extends tn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*f+this.aX,l=u*f+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t0=class extends ts{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Oo(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var C4=new F,P4=new F,Wa=new Oo,Xa=new Oo,qa=new Oo,n0=class extends tn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(P4.subVectors(s[0],s[1]).add(s[0]),l=P4);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(C4.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=C4),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),p),S=Math.pow(f.distanceToSquared(u),p),d=Math.pow(u.distanceToSquared(h),p);S<1e-4&&(S=1),g<1e-4&&(g=S),d<1e-4&&(d=S),Wa.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,S,d),Xa.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,S,d),qa.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,S,d)}else this.curveType==="catmullrom"&&(Wa.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Xa.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),qa.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Wa.calc(c),Xa.calc(c),qa.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function I4(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function cl(i,e){let t=1-i;return t*t*e}function hl(i,e){return 2*(1-i)*i*e}function ul(i,e){return i*i*e}function Es(i,e,t,n){return cl(i,e)+hl(i,t)+ul(i,n)}function dl(i,e){let t=1-i;return t*t*t*e}function fl(i,e){let t=1-i;return 3*t*t*i*e}function pl(i,e){return 3*(1-i)*i*i*e}function ml(i,e){return i*i*i*e}function Ts(i,e,t,n,s){return dl(i,e)+fl(i,t)+pl(i,n)+ml(i,s)}var Bs=class extends tn{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ts(e,s.x,r.x,a.x,o.x),Ts(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},i0=class extends tn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ts(e,s.x,r.x,a.x,o.x),Ts(e,s.y,r.y,a.y,o.y),Ts(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zs=class extends tn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},s0=class extends tn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ks=class extends tn{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Es(e,s.x,r.x,a.x),Es(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},r0=class extends tn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Es(e,s.x,r.x,a.x),Es(e,s.y,r.y,a.y),Es(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gs=class extends tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(I4(o,c.x,l.x,h.x,f.x),I4(o,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},ja=Object.freeze({__proto__:null,ArcCurve:t0,CatmullRomCurve3:n0,CubicBezierCurve:Bs,CubicBezierCurve3:i0,EllipseCurve:ts,LineCurve:zs,LineCurve3:s0,QuadraticBezierCurve:ks,QuadraticBezierCurve3:r0,SplineCurve:Gs}),a0=class extends tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ja[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ja[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},si=class extends a0{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new zs(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ks(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Bs(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Gs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new ts(e,t,n,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vn=class extends si{constructor(e){super(e),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new si().fromJSON(s))}return this}};function gl(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=w1(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Ml(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,f=c;for(let u=t;u<s;u+=t){let p=i[u],g=i[u+1];p<o&&(o=p),g<c&&(c=g),p>h&&(h=p),g>f&&(f=g)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return Hs(r,a,t,o,c,l,0),a}function w1(i,e,t,n,s){let r;if(s===Ll(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=L4(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=L4(a/n|0,i[a],i[a+1],r);return r&&ns(r,r.next)&&(Ws(r),r=r.next),r}function Ei(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ns(t,t.next)||St(t.prev,t,t.next)===0)){if(Ws(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Hs(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Al(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?xl(i,n,s,r):_l(i)){e.push(c.i,i.i,l.i),Ws(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=vl(Ei(i),e),Hs(i,e,t,n,s,r,2)):a===2&&yl(i,e,t,n,s,r):Hs(Ei(i),e,t,n,s,r,1);break}}}function _l(i){let e=i.prev,t=i,n=i.next;if(St(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),f=Math.min(o,c,l),u=Math.max(s,r,a),p=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=p&&Ms(s,o,r,c,a,l,g.x,g.y)&&St(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function xl(i,e,t,n){let s=i.prev,r=i,a=i.next;if(St(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,u=a.y,p=Math.min(o,c,l),g=Math.min(h,f,u),S=Math.max(o,c,l),d=Math.max(h,f,u),m=eo(p,g,e,t,n),v=eo(S,d,e,t,n),E=i.prevZ,M=i.nextZ;for(;E&&E.z>=m&&M&&M.z<=v;){if(E.x>=p&&E.x<=S&&E.y>=g&&E.y<=d&&E!==s&&E!==a&&Ms(o,h,c,f,l,u,E.x,E.y)&&St(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=p&&M.x<=S&&M.y>=g&&M.y<=d&&M!==s&&M!==a&&Ms(o,h,c,f,l,u,M.x,M.y)&&St(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=m;){if(E.x>=p&&E.x<=S&&E.y>=g&&E.y<=d&&E!==s&&E!==a&&Ms(o,h,c,f,l,u,E.x,E.y)&&St(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=S&&M.y>=g&&M.y<=d&&M!==s&&M!==a&&Ms(o,h,c,f,l,u,M.x,M.y)&&St(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function vl(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ns(n,s)&&C1(n,t,t.next,s)&&Vs(n,s)&&Vs(s,n)&&(e.push(n.i,t.i,s.i),Ws(t),Ws(t.next),t=i=s),t=t.next}while(t!==i);return Ei(t)}function yl(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Cl(a,o)){let c=P1(a,o);a=Ei(a,a.next),c=Ei(c,c.next),Hs(a,e,t,n,s,r,0),Hs(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ml(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=w1(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Rl(l))}s.sort(Sl);for(let r=0;r<s.length;r++)t=bl(s[r],t);return t}function Sl(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function bl(i,e){let t=El(i,e);if(!t)return e;let n=P1(t,i);return Ei(n,n.next),Ei(t,t.next)}function El(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ns(i,t))return t;do{if(ns(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&R1(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Vs(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&Tl(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function Tl(i,e){return St(i.prev,i,e.prev)<0&&St(e.next,i,i.next)<0}function Al(i,e,t,n){let s=i;do s.z===0&&(s.z=eo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,wl(s)}function wl(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function eo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Rl(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function R1(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ms(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&R1(i,e,t,n,s,r,a,o)}function Cl(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Pl(i,e)&&(Vs(i,e)&&Vs(e,i)&&Il(i,e)&&(St(i.prev,i,e.prev)||St(i,e.prev,e))||ns(i,e)&&St(i.prev,i,i.next)>0&&St(e.prev,e,e.next)>0)}function St(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ns(i,e){return i.x===e.x&&i.y===e.y}function C1(i,e,t,n){let s=Dr(St(i,e,t)),r=Dr(St(i,e,n)),a=Dr(St(t,n,i)),o=Dr(St(t,n,e));return!!(s!==r&&a!==o||s===0&&Lr(i,t,e)||r===0&&Lr(i,n,e)||a===0&&Lr(t,i,n)||o===0&&Lr(t,e,n))}function Lr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Dr(i){return i>0?1:i<0?-1:0}function Pl(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&C1(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Vs(i,e){return St(i.prev,i,i.next)<0?St(i,e,i.next)>=0&&St(i,i.prev,e)>=0:St(i,e,i.prev)<0||St(i,i.next,e)<0}function Il(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function P1(i,e){let t=to(i.i,i.x,i.y),n=to(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function L4(i,e,t,n){let s=to(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ws(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function to(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ll(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var no=class{static triangulate(e,t,n=2){return gl(e,t,n)}},Fn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];D4(e),N4(n,e);let a=e.length;t.forEach(D4);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,N4(n,t[c]);let o=no.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function D4(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function N4(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var is=class i extends Dt{constructor(e=new Vn([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new dt(s,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Dl,E,M=!1,T,w,_,b;if(m){E=m.getSpacedPoints(h),M=!0,u=!1;let te=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,te),w=new F,_=new F,b=new F}u||(d=0,p=0,g=0,S=0);let U=o.extractPoints(l),C=U.shape,N=U.holes;if(!Fn.isClockWise(C)){C=C.reverse();for(let te=0,le=N.length;te<le;te++){let oe=N[te];Fn.isClockWise(oe)&&(N[te]=oe.reverse())}}function z(te){let oe=10000000000000001e-36,be=te[0];for(let ce=1;ce<=te.length;ce++){let He=ce%te.length,Ne=te[He],Ze=Ne.x-be.x,ze=Ne.y-be.y,Je=Ze*Ze+ze*ze,I=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(be.x),Math.abs(be.y)),st=oe*I*I;if(Je<=st){te.splice(He,1),ce--;continue}be=Ne}}z(C),N.forEach(z);let R=N.length,O=C;for(let te=0;te<R;te++){let le=N[te];C=C.concat(le)}function X(te,le,oe){return le||Xe("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(le,oe)}let B=C.length;function ee(te,le,oe){let be,ce,He,Ne=te.x-le.x,Ze=te.y-le.y,ze=oe.x-te.x,Je=oe.y-te.y,I=Ne*Ne+Ze*Ze,st=Ne*Je-Ze*ze;if(Math.abs(st)>Number.EPSILON){let Be=Math.sqrt(I),rt=Math.sqrt(ze*ze+Je*Je),_e=le.x-Ze/Be,ut=le.y+Ne/Be,Ue=oe.x-Je/rt,ke=oe.y+ze/rt,A=((Ue-_e)*Je-(ke-ut)*ze)/(Ne*Je-Ze*ze);be=_e+Ne*A-te.x,ce=ut+Ze*A-te.y;let x=be*be+ce*ce;if(x<=2)return new Me(be,ce);He=Math.sqrt(x/2)}else{let Be=!1;Ne>Number.EPSILON?ze>Number.EPSILON&&(Be=!0):Ne<-Number.EPSILON?ze<-Number.EPSILON&&(Be=!0):Math.sign(Ze)===Math.sign(Je)&&(Be=!0),Be?(be=-Ze,ce=Ne,He=Math.sqrt(I)):(be=Ne,ce=Ze,He=Math.sqrt(I/2))}return new Me(be/He,ce/He)}let q=[];for(let te=0,le=O.length,oe=le-1,be=te+1;te<le;te++,oe++,be++)oe===le&&(oe=0),be===le&&(be=0),q[te]=ee(O[te],O[oe],O[be]);let $=[],J,me=q.concat();for(let te=0,le=R;te<le;te++){let oe=N[te];J=[];for(let be=0,ce=oe.length,He=ce-1,Ne=be+1;be<ce;be++,He++,Ne++)He===ce&&(He=0),Ne===ce&&(Ne=0),J[be]=ee(oe[be],oe[He],oe[Ne]);$.push(J),me=me.concat(J)}let Re;if(d===0)Re=Fn.triangulateShape(O,N);else{let te=[],le=[];for(let oe=0;oe<d;oe++){let be=oe/d,ce=p*Math.cos(be*Math.PI/2),He=g*Math.sin(be*Math.PI/2)+S;for(let Ne=0,Ze=O.length;Ne<Ze;Ne++){let ze=X(O[Ne],q[Ne],He);Ae(ze.x,ze.y,-ce),be===0&&te.push(ze)}for(let Ne=0,Ze=R;Ne<Ze;Ne++){let ze=N[Ne];J=$[Ne];let Je=[];for(let I=0,st=ze.length;I<st;I++){let Be=X(ze[I],J[I],He);Ae(Be.x,Be.y,-ce),be===0&&Je.push(Be)}be===0&&le.push(Je)}}Re=Fn.triangulateShape(te,le)}let k=Re.length,se=g+S;for(let te=0;te<B;te++){let le=u?X(C[te],me[te],se):C[te];M?(_.copy(T.normals[0]).multiplyScalar(le.x),w.copy(T.binormals[0]).multiplyScalar(le.y),b.copy(E[0]).add(_).add(w),Ae(b.x,b.y,b.z)):Ae(le.x,le.y,0)}for(let te=1;te<=h;te++)for(let le=0;le<B;le++){let oe=u?X(C[le],me[le],se):C[le];M?(_.copy(T.normals[te]).multiplyScalar(oe.x),w.copy(T.binormals[te]).multiplyScalar(oe.y),b.copy(E[te]).add(_).add(w),Ae(b.x,b.y,b.z)):Ae(oe.x,oe.y,f/h*te)}for(let te=d-1;te>=0;te--){let le=te/d,oe=p*Math.cos(le*Math.PI/2),be=g*Math.sin(le*Math.PI/2)+S;for(let ce=0,He=O.length;ce<He;ce++){let Ne=X(O[ce],q[ce],be);Ae(Ne.x,Ne.y,f+oe)}for(let ce=0,He=N.length;ce<He;ce++){let Ne=N[ce];J=$[ce];for(let Ze=0,ze=Ne.length;Ze<ze;Ze++){let Je=X(Ne[Ze],J[Ze],be);M?Ae(Je.x,Je.y+E[h-1].y,E[h-1].x+oe):Ae(Je.x,Je.y,f+oe)}}}de(),Se();function de(){let te=s.length/3;if(u){let le=0,oe=B*le;for(let be=0;be<k;be++){let ce=Re[be];Qe(ce[2]+oe,ce[1]+oe,ce[0]+oe)}le=h+d*2,oe=B*le;for(let be=0;be<k;be++){let ce=Re[be];Qe(ce[0]+oe,ce[1]+oe,ce[2]+oe)}}else{for(let le=0;le<k;le++){let oe=Re[le];Qe(oe[2],oe[1],oe[0])}for(let le=0;le<k;le++){let oe=Re[le];Qe(oe[0]+B*h,oe[1]+B*h,oe[2]+B*h)}}n.addGroup(te,s.length/3-te,0)}function Se(){let te=s.length/3,le=0;ae(O,le),le+=O.length;for(let oe=0,be=N.length;oe<be;oe++){let ce=N[oe];ae(ce,le),le+=ce.length}n.addGroup(te,s.length/3-te,1)}function ae(te,le){let oe=te.length;for(;--oe>=0;){let be=oe,ce=oe-1;ce<0&&(ce=te.length-1);for(let He=0,Ne=h+d*2;He<Ne;He++){let Ze=B*He,ze=B*(He+1),Je=le+be+Ze,I=le+ce+Ze,st=le+ce+ze,Be=le+be+ze;Fe(Je,I,st,Be)}}}function Ae(te,le,oe){c.push(te),c.push(le),c.push(oe)}function Qe(te,le,oe){Ve(te),Ve(le),Ve(oe);let be=s.length/3,ce=v.generateTopUV(n,s,be-3,be-2,be-1);We(ce[0]),We(ce[1]),We(ce[2])}function Fe(te,le,oe,be){Ve(te),Ve(le),Ve(be),Ve(le),Ve(oe),Ve(be);let ce=s.length/3,He=v.generateSideWallUV(n,s,ce-6,ce-3,ce-2,ce-1);We(He[0]),We(He[1]),We(He[3]),We(He[1]),We(He[2]),We(He[3])}function Ve(te){s.push(c[te*3+0]),s.push(c[te*3+1]),s.push(c[te*3+2])}function We(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Nl(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ja[s.type]().fromJSON(s)),new i(n,e.options)}},Dl={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Me(r,a),new Me(o,c),new Me(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],p=e[s*3+1],g=e[s*3+2],S=e[r*3],d=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Me(a,1-c),new Me(l,1-f),new Me(u,1-g),new Me(S,1-m)]:[new Me(o,1-c),new Me(h,1-f),new Me(p,1-g),new Me(d,1-m)]}};function Nl(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Zt=class i extends Dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=e/o,u=t/c,p=[],g=[],S=[],d=[];for(let m=0;m<h;m++){let v=m*u-a;for(let E=0;E<l;E++){let M=E*f-r;g.push(M,-v,0),S.push(0,0,1),d.push(E/o),d.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){let E=v+l*m,M=v+l*(m+1),T=v+1+l*(m+1),w=v+1+l*m;p.push(E,M,w),p.push(M,T,w)}this.setIndex(p),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(S,3)),this.setAttribute("uv",new dt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ti=class i extends Dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new F,u=new F,p=[],g=[],S=[],d=[];for(let m=0;m<=n;m++){let v=[],E=m/n,M=a+E*o,T=e*Math.cos(M),w=Math.sqrt(e*e-T*T),_=0;m===0&&a===0?_=.5/t:m===n&&c===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let U=b/t,C=s+U*r;f.x=-w*Math.cos(C),f.y=T,f.z=w*Math.sin(C),g.push(f.x,f.y,f.z),u.copy(f).normalize(),S.push(u.x,u.y,u.z),d.push(U+_,1-E),v.push(l++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let E=h[m][v+1],M=h[m][v],T=h[m+1][v],w=h[m+1][v+1];(m!==0||a>0)&&p.push(E,M,w),(m!==n-1||c<Math.PI)&&p.push(M,T,w)}this.setIndex(p),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(S,3)),this.setAttribute("uv",new dt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var io=class i extends Dt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],f=[],u=new F,p=new F,g=new F;for(let S=0;S<=n;S++){let d=a+S/n*o;for(let m=0;m<=s;m++){let v=m/s*r;p.x=(e+t*Math.cos(d))*Math.cos(v),p.y=(e+t*Math.cos(d))*Math.sin(v),p.z=t*Math.sin(d),l.push(p.x,p.y,p.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),g.subVectors(p,u).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(S/n)}}for(let S=1;S<=n;S++)for(let d=1;d<=s;d++){let m=(s+1)*S+d-1,v=(s+1)*(S-1)+d-1,E=(s+1)*(S-1)+d,M=(s+1)*S+d;c.push(m,v,M),c.push(v,E,M)}this.setIndex(c),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Xs=class extends Gn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new qe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Ii(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(U4(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(U4(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Gt(i){let e={};for(let t=0;t<i.length;t++){let n=Ii(i[t]);for(let s in n)e[s]=n[s]}return e}function U4(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ul(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bo(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var I1={clone:Ii,merge:Gt},Fl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ol=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends Gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fl,this.fragmentShader=Ol,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ii(e.uniforms),this.uniformsGroups=Ul(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[n].value=new mt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},o0=class extends En{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},l0=class extends Gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fn=class extends l0{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ss=class extends Gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=u1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},c0=class extends Gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Nr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ri=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},h0=class extends ri{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ja,endingEnd:Ja}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $a:r=e,o=2*t-n;break;case Ka:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $a:a=e,c=2*n-t;break;case Ka:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),S=g*g,d=S*g,m=-u*d+2*u*S-u*g,v=(1+u)*d+(-1.5-2*u)*S+(-.5+u)*g+1,E=(-1-p)*d+(1.5+p)*S+.5*g,M=p*d-p*S;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+v*a[l+T]+E*a[c+T]+M*a[f+T];return r}},u0=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},d0=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},f0=class extends ri{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),S=1-g;for(let d=0;d!==o;++d)r[d]=a[l+d]*S+a[c+d]*g;return r}let u=o*2,p=e-1;for(let g=0;g!==o;++g){let S=a[l+g],d=a[c+g],m=p*u+g*2,v=f[m],E=f[m+1],M=e*u+g*2,T=h[M],w=h[M+1],_=zl(n,t,v,T,s);r[g]=L1(_,S,E,w,d)}return r}};function L1(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Bl(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function zl(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=L1(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Bl(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vi(t,this.TimeBufferType),this.values=Vi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vi(e.times,Array),values:Vi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Nr(e.settings)&&(n.settings={inTangents:Vi(e.settings.inTangents,Array),outTangents:Vi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new d0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new u0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new h0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new f0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case As:t=this.InterpolantFactoryMethodDiscrete;break;case Zr:t=this.InterpolantFactoryMethodLinear;break;case Or:t=this.InterpolantFactoryMethodSmooth;break;case Za:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return As;case this.InterpolantFactoryMethodLinear:return Zr;case this.InterpolantFactoryMethodSmooth:return Or;case this.InterpolantFactoryMethodBezier:return Za}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Nr(this.settings)&&(F4(this.settings.inTangents,e),F4(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Nr(this.settings)&&(O4(this.settings.inTangents,e),O4(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Xe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Xe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&C9(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Xe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Or,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let S=t[f+g];if(S!==t[u+g]||S!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Nr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function F4(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function O4(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=Zr;var ai=class extends nn{constructor(e,t,n){super(e,t,n)}};ai.prototype.ValueTypeName="bool";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=As;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var p0=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};p0.prototype.ValueTypeName="color";var m0=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};m0.prototype.ValueTypeName="number";var g0=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)bn.slerpFlat(r,0,a,l-o,a,l,c);return r}},qs=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new g0(this.times,this.values,this.getValueSize(),e)}};qs.prototype.ValueTypeName="quaternion";qs.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends nn{constructor(e,t,n){super(e,t,n)}};oi.prototype.ValueTypeName="string";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=As;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var _0=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};_0.prototype.ValueTypeName="vector";var x0=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},D1=new x0,v0=class{constructor(e){this.manager=e!==void 0?e:D1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};v0.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=class extends zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Zs=class extends Ys{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ya=new mt,B4=new F,z4=new F,y0=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=Jt,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ii,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;B4.setFromMatrixPosition(e.matrixWorld),t.position.copy(B4),z4.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(z4),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ya.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ya,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Zi||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Ya)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ur=new F,Fr=new bn,yn=new F,Js=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=on,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ur,Fr,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ur,Fr,yn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ur,Fr,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ur,Fr,yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ei=new F,k4=new Me,G4=new Me,Lt=class extends Js{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$i*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $i*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ei.x,ei.y).multiplyScalar(-e/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-e/ei.z)}getViewSize(e,t){return this.getViewBounds(e,k4,G4),t.subVectors(G4,k4)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ss*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var $s=class extends Js{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},so=class extends y0{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wn=class extends Ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new so}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Wi=-90,Xi=1,rs=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Lt(Wi,Xi,e,t);s.layers=this.layers,this.add(s);let r=new Lt(Wi,Xi,e,t);r.layers=this.layers,this.add(r);let a=new Lt(Wi,Xi,e,t);a.layers=this.layers,this.add(a);let o=new Lt(Wi,Xi,e,t);o.layers=this.layers,this.add(o);let c=new Lt(Wi,Xi,e,t);c.layers=this.layers,this.add(c);let l=new Lt(Wi,Xi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===on)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Zi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},M0=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var zo="\\[\\]\\.:\\/",kl=new RegExp("["+zo+"]","g"),ko="[^"+zo+"]",Gl="[^"+zo.replace("\\.","")+"]",Hl=/((?:WC+[\/:])*)/.source.replace("WC",ko),Vl=/(WCOD+)?/.source.replace("WCOD",Gl),Wl=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ko),Xl=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ko),ql=new RegExp("^"+Hl+Vl+Wl+Xl+"$"),Yl=["material","materials","bones","map"],ro=class{constructor(e,t,n){let s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kl,"")}static parseTrackName(e){let t=ql.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yl.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=ro;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var X5=new Float32Array(1);var qo=class qo{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};qo.prototype.isMatrix2=!0;var ao=qo;function Go(i,e,t,n){let s=Zl(n);switch(t){case Ao:return i*e;case Ro:return i*e/s.components*s.byteLength;case P0:return i*e/s.components*s.byteLength;case hi:return i*e*2/s.components*s.byteLength;case I0:return i*e*2/s.components*s.byteLength;case wo:return i*e*3/s.components*s.byteLength;case _n:return i*e*4/s.components*s.byteLength;case L0:return i*e*4/s.components*s.byteLength;case er:case tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case N0:case F0:return Math.max(i,16)*Math.max(e,8)/4;case D0:case U0:return Math.max(i,8)*Math.max(e,8)/2;case O0:case B0:case k0:case G0:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case z0:case sr:case H0:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case V0:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case W0:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case X0:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case q0:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Y0:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Z0:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case J0:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $0:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case K0:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Q0:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case j0:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ea:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ta:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case na:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ia:case sa:case ra:return Math.ceil(i/4)*Math.ceil(e/4)*16;case aa:case oa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case rr:case la:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zl(i){switch(i){case Jt:case So:return{byteLength:1,components:1};case ls:case bo:case gn:return{byteLength:2,components:1};case R0:case C0:return{byteLength:2,components:4};case pn:case w0:case mn:return{byteLength:4,components:1};case Eo:case To:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function t9(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function $l(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){let g=f[u],S=f[p];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++u,f[u]=S)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){let S=f[p];i.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Kl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ql=`#ifdef USE_ALPHAHASH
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
#endif`,jl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ec=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ic=`#ifdef USE_AOMAP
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
#endif`,sc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rc=`#ifdef USE_BATCHING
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
#endif`,ac=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,oc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hc=`#ifdef USE_IRIDESCENCE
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
#endif`,uc=`#ifdef USE_BUMPMAP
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
#endif`,dc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_c=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yc=`#define PI 3.141592653589793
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
} // validated`,Mc=`vec3 transformedNormal = objectNormal;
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
#endif`,Sc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ec=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ac="gl_FragColor = linearToOutputTexel( gl_FragColor );",wc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rc=`#ifdef USE_ENVMAP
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
#endif`,Cc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pc=`#ifdef USE_ENVMAP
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
#endif`,Ic=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lc=`#ifdef USE_ENVMAP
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
#endif`,Dc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Oc=`#ifdef USE_GRADIENTMAP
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
}`,Bc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gc=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hc=`#ifdef USE_ENVMAP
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,Vc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yc=`PhysicalMaterial material;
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
#endif`,Zc=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,Jc=`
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$c=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,Kc=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qc=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
#endif`,jc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a3=`#if defined( USE_POINTS_UV )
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
#endif`,o3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h3=`#if defined( USE_MORPHCOLORS )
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
#endif`,u3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d3=`#ifdef USE_MORPHTARGETS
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
#endif`,f3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,v3=`#ifdef USE_NORMALMAP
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
#endif`,y3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U3=`float getShadowMask() {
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
}`,F3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O3=`#ifdef USE_SKINNING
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
#endif`,B3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z3=`#ifdef USE_SKINNING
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
#endif`,k3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W3=`#ifdef USE_TRANSMISSION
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
#endif`,X3=`#ifdef USE_TRANSMISSION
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
#endif`,q3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K3=`uniform sampler2D t2D;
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
}`,Q3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j3=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n2=`#include <common>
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
}`,i2=`#if DEPTH_PACKING == 3200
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
}`,s2=`#define DISTANCE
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
}`,r2=`#define DISTANCE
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
}`,a2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l2=`uniform float scale;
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
}`,c2=`uniform vec3 diffuse;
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
}`,h2=`#include <common>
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
}`,u2=`uniform vec3 diffuse;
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
}`,d2=`#define LAMBERT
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
}`,f2=`#define LAMBERT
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
}`,p2=`#define MATCAP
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
}`,m2=`#define MATCAP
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
}`,g2=`#define NORMAL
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
}`,_2=`#define NORMAL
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
}`,x2=`#define PHONG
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
}`,v2=`#define PHONG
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
}`,y2=`#define STANDARD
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
}`,M2=`#define STANDARD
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
}`,S2=`#define TOON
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
}`,b2=`#define TOON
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
}`,E2=`uniform float size;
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
}`,T2=`uniform vec3 diffuse;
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
}`,A2=`#include <common>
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
}`,w2=`uniform vec3 color;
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
}`,R2=`uniform float rotation;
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
}`,C2=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Kl,alphahash_pars_fragment:Ql,alphamap_fragment:jl,alphamap_pars_fragment:ec,alphatest_fragment:tc,alphatest_pars_fragment:nc,aomap_fragment:ic,aomap_pars_fragment:sc,batching_pars_vertex:rc,batching_vertex:ac,begin_vertex:oc,beginnormal_vertex:lc,bsdfs:cc,iridescence_fragment:hc,bumpmap_pars_fragment:uc,clipping_planes_fragment:dc,clipping_planes_pars_fragment:fc,clipping_planes_pars_vertex:pc,clipping_planes_vertex:mc,color_fragment:gc,color_pars_fragment:_c,color_pars_vertex:xc,color_vertex:vc,common:yc,defaultnormal_vertex:Mc,displacementmap_pars_vertex:Sc,displacementmap_vertex:bc,emissivemap_fragment:Ec,emissivemap_pars_fragment:Tc,colorspace_fragment:Ac,colorspace_pars_fragment:wc,envmap_fragment:Rc,envmap_common_pars_fragment:Cc,envmap_pars_fragment:Pc,envmap_pars_vertex:Ic,envmap_physical_pars_fragment:Hc,envmap_vertex:Lc,fog_vertex:Dc,fog_pars_vertex:Nc,fog_fragment:Uc,fog_pars_fragment:Fc,gradientmap_pars_fragment:Oc,lightmap_pars_fragment:Bc,lights_lambert_fragment:zc,lights_lambert_pars_fragment:kc,lights_pars_begin:Gc,lights_toon_fragment:Vc,lights_toon_pars_fragment:Wc,lights_phong_fragment:Xc,lights_phong_pars_fragment:qc,lights_physical_fragment:Yc,lights_physical_pars_fragment:Zc,lights_fragment_begin:Jc,lights_fragment_maps:$c,lights_fragment_end:Kc,lightprobes_pars_fragment:Qc,logdepthbuf_fragment:jc,logdepthbuf_pars_fragment:e3,logdepthbuf_pars_vertex:t3,logdepthbuf_vertex:n3,map_fragment:i3,map_pars_fragment:s3,map_particle_fragment:r3,map_particle_pars_fragment:a3,metalnessmap_fragment:o3,metalnessmap_pars_fragment:l3,morphinstance_vertex:c3,morphcolor_vertex:h3,morphnormal_vertex:u3,morphtarget_pars_vertex:d3,morphtarget_vertex:f3,normal_fragment_begin:p3,normal_fragment_maps:m3,normal_pars_fragment:g3,normal_pars_vertex:_3,normal_vertex:x3,normalmap_pars_fragment:v3,clearcoat_normal_fragment_begin:y3,clearcoat_normal_fragment_maps:M3,clearcoat_pars_fragment:S3,iridescence_pars_fragment:b3,opaque_fragment:E3,packing:T3,premultiplied_alpha_fragment:A3,project_vertex:w3,dithering_fragment:R3,dithering_pars_fragment:C3,roughnessmap_fragment:P3,roughnessmap_pars_fragment:I3,shadowmap_pars_fragment:L3,shadowmap_pars_vertex:D3,shadowmap_vertex:N3,shadowmask_pars_fragment:U3,skinbase_vertex:F3,skinning_pars_vertex:O3,skinning_vertex:B3,skinnormal_vertex:z3,specularmap_fragment:k3,specularmap_pars_fragment:G3,tonemapping_fragment:H3,tonemapping_pars_fragment:V3,transmission_fragment:W3,transmission_pars_fragment:X3,uv_pars_fragment:q3,uv_pars_vertex:Y3,uv_vertex:Z3,worldpos_vertex:J3,background_vert:$3,background_frag:K3,backgroundCube_vert:Q3,backgroundCube_frag:j3,cube_vert:e2,cube_frag:t2,depth_vert:n2,depth_frag:i2,distance_vert:s2,distance_frag:r2,equirect_vert:a2,equirect_frag:o2,linedashed_vert:l2,linedashed_frag:c2,meshbasic_vert:h2,meshbasic_frag:u2,meshlambert_vert:d2,meshlambert_frag:f2,meshmatcap_vert:p2,meshmatcap_frag:m2,meshnormal_vert:g2,meshnormal_frag:_2,meshphong_vert:x2,meshphong_frag:v2,meshphysical_vert:y2,meshphysical_frag:M2,meshtoon_vert:S2,meshtoon_frag:b2,points_vert:E2,points_frag:T2,shadow_vert:A2,shadow_frag:w2,sprite_vert:R2,sprite_frag:C2},Te={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},wn={basic:{uniforms:Gt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Gt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Gt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Gt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Gt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new qe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Gt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Gt([Te.points,Te.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Gt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Gt([Te.common,Te.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Gt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Gt([Te.sprite,Te.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:Gt([Te.common,Te.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:Gt([Te.lights,Te.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};wn.physical={uniforms:Gt([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var ha={r:0,b:0,g:0},P2=new mt,n9=new Ye;n9.set(-1,0,0,0,1,0,0,0,1);function I2(i,e,t,n,s,r){let a=new qe(0),o=s===!0?0:1,c,l,h=null,f=0,u=null;function p(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){let M=v.backgroundBlurriness>0;E=e.get(E,M)}return E}function g(v){let E=!1,M=p(v);M===null?d(a,o):M&&M.isColor&&(d(M,1),E=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(v,E){let M=p(E);M&&M.isCubeTexture?(l===void 0&&(l=new ft(new es(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:Ii(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Tt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(P2.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(n9),l.material.toneMapped=it.getTransfer(M.colorSpace)!==ht,(h!==M||f!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ft(new Zt(2,2),new En({name:"BackgroundMaterial",uniforms:Ii(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=it.getTransfer(M.colorSpace)!==ht,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,E){v.getRGB(ha,Bo(i)),t.buffers.color.setClear(ha.r,ha.g,ha.b,E,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,E=1){a.set(v),o=E,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,d(a,o)},render:g,addToRenderList:S,dispose:m}}function L2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,D,z,R,O){let X=!1,B=f(N,R,z,D);r!==B&&(r=B,l(r.object)),X=p(N,R,z,O),X&&g(N,R,z,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(N,D,z,R),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,D,z,R){let O=R.wireframe===!0,X=n[D.id];X===void 0&&(X={},n[D.id]=X);let B=N.isInstancedMesh===!0?N.id:0,ee=X[B];ee===void 0&&(ee={},X[B]=ee);let q=ee[z.id];q===void 0&&(q={},ee[z.id]=q);let $=q[O];return $===void 0&&($=u(c()),q[O]=$),$}function u(N){let D=[],z=[],R=[];for(let O=0;O<t;O++)D[O]=0,z[O]=0,R[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:R,object:N,attributes:{},index:null}}function p(N,D,z,R){let O=r.attributes,X=D.attributes,B=0,ee=z.getAttributes();for(let q in ee)if(ee[q].location>=0){let J=O[q],me=X[q];if(me===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(me=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(me=N.instanceColor)),J===void 0||J.attribute!==me||me&&J.data!==me.data)return!0;B++}return r.attributesNum!==B||r.index!==R}function g(N,D,z,R){let O={},X=D.attributes,B=0,ee=z.getAttributes();for(let q in ee)if(ee[q].location>=0){let J=X[q];J===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(J=N.instanceColor));let me={};me.attribute=J,J&&J.data&&(me.data=J.data),O[q]=me,B++}r.attributes=O,r.attributesNum=B,r.index=R}function S(){let N=r.newAttributes;for(let D=0,z=N.length;D<z;D++)N[D]=0}function d(N){m(N,0)}function m(N,D){let z=r.newAttributes,R=r.enabledAttributes,O=r.attributeDivisors;z[N]=1,R[N]===0&&(i.enableVertexAttribArray(N),R[N]=1),O[N]!==D&&(i.vertexAttribDivisor(N,D),O[N]=D)}function v(){let N=r.newAttributes,D=r.enabledAttributes;for(let z=0,R=D.length;z<R;z++)D[z]!==N[z]&&(i.disableVertexAttribArray(z),D[z]=0)}function E(N,D,z,R,O,X,B){B===!0?i.vertexAttribIPointer(N,D,z,O,X):i.vertexAttribPointer(N,D,z,R,O,X)}function M(N,D,z,R){S();let O=R.attributes,X=z.getAttributes(),B=D.defaultAttributeValues;for(let ee in X){let q=X[ee];if(q.location>=0){let $=O[ee];if($===void 0&&(ee==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),ee==="instanceColor"&&N.instanceColor&&($=N.instanceColor)),$!==void 0){let J=$.normalized,me=$.itemSize,Re=e.get($);if(Re===void 0)continue;let k=Re.buffer,se=Re.type,de=Re.bytesPerElement,Se=se===i.INT||se===i.UNSIGNED_INT||$.gpuType===w0;if($.isInterleavedBufferAttribute){let ae=$.data,Ae=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Qe=$.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Fe=0;Fe<q.locationSize;Fe++)m(q.location+Fe,ae.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Fe=0;Fe<q.locationSize;Fe++)d(q.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,k);for(let Fe=0;Fe<q.locationSize;Fe++)E(q.location+Fe,me/q.locationSize,se,J,Ae*de,(Qe+me/q.locationSize*Fe)*de,Se)}else{if($.isInstancedBufferAttribute){for(let ae=0;ae<q.locationSize;ae++)m(q.location+ae,$.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ae=0;ae<q.locationSize;ae++)d(q.location+ae);i.bindBuffer(i.ARRAY_BUFFER,k);for(let ae=0;ae<q.locationSize;ae++)E(q.location+ae,me/q.locationSize,se,J,me*de,me/q.locationSize*ae*de,Se)}}else if(B!==void 0){let J=B[ee];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(q.location,J);break;case 3:i.vertexAttrib3fv(q.location,J);break;case 4:i.vertexAttrib4fv(q.location,J);break;default:i.vertexAttrib1fv(q.location,J)}}}}v()}function T(){U();for(let N in n){let D=n[N];for(let z in D){let R=D[z];for(let O in R){let X=R[O];for(let B in X)h(X[B].object),delete X[B];delete R[O]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;let D=n[N.id];for(let z in D){let R=D[z];for(let O in R){let X=R[O];for(let B in X)h(X[B].object),delete X[B];delete R[O]}}delete n[N.id]}function _(N){for(let D in n){let z=n[D];for(let R in z){let O=z[R];if(O[N.id]===void 0)continue;let X=O[N.id];for(let B in X)h(X[B].object),delete X[B];delete O[N.id]}}}function b(N){for(let D in n){let z=n[D],R=N.isInstancedMesh===!0?N.id:0,O=z[R];if(O!==void 0){for(let X in O){let B=O[X];for(let ee in B)h(B[ee].object),delete B[ee];delete O[X]}delete z[R],Object.keys(z).length===0&&delete n[D]}}}function U(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:d,disableUnusedAttributes:v}}function D2(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let p=0;p<h;p++)u+=l[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function N2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==_n&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Jt&&_!==mn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ge("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:M,maxSamples:T,samples:w}}function U2(i){let e=this,t=null,n=0,s=!1,r=!1,a=new dn,o=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,S=f.clipIntersection,d=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!d)r?h(null):l();else{let v=r?0:n,E=v*4,M=m.clippingState||null;c.value=M,M=h(g,u,E,p);for(let T=0;T!==E;++T)M[T]=t[T];m.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,p,g){let S=f!==null?f.length:0,d=null;if(S!==0){if(d=c.value,g!==!0||d===null){let m=p+S*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(d===null||d.length<m)&&(d=new Float32Array(m));for(let E=0,M=p;E!==S;++E,M+=4)a.copy(f[E]).applyMatrix4(v,o),a.normal.toArray(d,M),d[M+3]=a.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,d}}var lr=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ns(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new es(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tt,blending:Ai});r.uniforms.tEquirect.value=t;let a=new ft(s,r),o=t.minFilter;return t.minFilter===Xn&&(t.minFilter=Xt),new rs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},N1=256,F2=3,O2=20,i9=256,s9=16,B2=3,z2=new F,k2=new qe,ui=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rs(1,10,null),this._boxMesh=new ft(new es(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=z2}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,S=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(e.background=c.getClearColor(k2));let d=new rs(n,s,h);return d.position.copy(o),d.update(c,e),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=g,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=O1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=F1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(N1,Uo(e))}_fromTexture(e,t){e.mapping===Ri||e.mapping===os?this._setSize(e.image.length===0?N1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=U1(e,!1,!1),n=Math.log2(e)-F2;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=U1(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ri||e.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=O1()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=F1()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=G2(),this._integrationMaterial=H2());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/s9);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-B2)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(i9*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=V2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function U1(i,e,t){return new lr(i,{minFilter:Xn,generateMipmaps:e,type:gn,colorSpace:ws,depthBuffer:t})}function cr(i,e,t){return new En({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:Tt,blending:Ai,depthTest:!1,depthWrite:!1})}function G2(){return cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${i9}u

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
	`)}function H2(){return cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:s9}},`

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
	`)}function V2(){return cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${O2}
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
	`)}function F1(){return cr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function O1(){return cr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function W2(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===E0||p===T0)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let S=new lr(g.height);return S.fromEquirectangularTexture(i,u),e.set(u,S),u.addEventListener("dispose",l),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===E0||p===T0,S=p===Ri||p===os;if(g||S){let d=t.get(u),m=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new ui(i)),d=g?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),d.texture;if(d!==void 0)return d.texture;{let v=u.image;return g&&v&&v.height>0||S&&v&&c(v)?(n===null&&(n=new ui(i)),d=g?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function o(u,p){return p===E0?u.mapping=Ri:p===T0&&(u.mapping=os),u}function c(u){let p=0,g=6;for(let S=0;S<g;S++)u[S]!==void 0&&p++;return p===g}function l(u){let p=u.target;p.removeEventListener("dispose",l);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function X2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Si("WebGLRenderer: "+n+" extension not supported."),s}}}function q2(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let d in g.attributes)e.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let S=r.get(g);S&&(e.remove(S),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function h(g){let S=g.attributes;for(let d in S)e.update(S[d],i.ARRAY_BUFFER)}function f(g){let S=g.index,d=g.attributes.position,m=0;if(d===void 0)return;let v=S!==null?S.array.length:d.array.length/3-1,E=d.count>=65535?Ds:Ls,M=new E(Math.ceil(v/3)*6,1),T=M.array;if(S!==null){let _=S.array;m=S.version;for(let b=0,U=0;b<v;b+=3){let C=_[b+0],N=_[b+1],D=_[b+2];T[U++]=C,T[U++]=N,T[U++]=N,T[U++]=D,T[U++]=D,T[U++]=C}}else{m=d.version;for(let _=0,b=0;_<v;_+=3){let U=_+0,C=_+1,N=_+2;T[b++]=U,T[b++]=C,T[b++]=C,T[b++]=N,T[b++]=N,T[b++]=U}}M.version=m;let w=r.get(g);w&&e.remove(w),r.set(g,M)}function u(g){let S=r.get(g);if(S){let d=g.index;d!==null&&S.version<d.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let S=s[g].deref();S!==void 0&&c(S)}}return{get:l,update:h,getWireframeAttribute:u,dispose:p}}function Y2(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function l(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*a,p),t.update(u,n,p))}function h(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let S=0;for(let d=0;d<p;d++)S+=u[d];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Z2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function J2(i,e,t){let n=new WeakMap,s=new gt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let U=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),S===!0&&(E=3);let M=o.attributes.position.count*E,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*T*4*f),_=new Ps(w,M,T,f);_.type=mn,_.needsUpdate=!0;let b=E*4;for(let C=0;C<f;C++){let N=d[C],D=m[C],z=v[C],R=M*T*4*C;for(let O=0;O<N.count;O++){let X=O*b;p===!0&&(s.fromBufferAttribute(N,O),w[R+X+0]=s.x,w[R+X+1]=s.y,w[R+X+2]=s.z,w[R+X+3]=0),g===!0&&(s.fromBufferAttribute(D,O),w[R+X+4]=s.x,w[R+X+5]=s.y,w[R+X+6]=s.z,w[R+X+7]=0),S===!0&&(s.fromBufferAttribute(z,O),w[R+X+8]=s.x,w[R+X+9]=s.y,w[R+X+10]=s.z,w[R+X+11]=z.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new Me(M,T)},n.set(o,u),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let S=0;S<l.length;S++)p+=l[S];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function $2(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var K2={[mo]:"LINEAR_TONE_MAPPING",[go]:"REINHARD_TONE_MAPPING",[_o]:"CINEON_TONE_MAPPING",[xo]:"ACES_FILMIC_TONE_MAPPING",[yo]:"AGX_TONE_MAPPING",[Qs]:"NEUTRAL_TONE_MAPPING",[vo]:"CUSTOM_TONE_MAPPING"};function Q2(i,e,t,n,s,r){let a=new jt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Dt;h.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new dt([0,2,0,0,2,0],2));let f=new o0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ft(h,f),p=new $s(-1,1,1,-1,0,1),g=null,S=null,d=!1,m,v=null,E=[],M=!1;this.setSize=function(T,w){a.setSize(T,w),o!==null&&o.setSize(T,w),c!==null&&c.setSize(T,w);for(let _=0;_<E.length;_++){let b=E[_];b.setSize&&b.setSize(T,w)}},this.setEffects=function(T){E=T,M=E.length>0&&E[0].isRenderPass===!0;let w=a.width,_=a.height;E.length>0&&o===null&&(o=new jt(w,_,{type:gn,depthBuffer:!1,stencilBuffer:!1}),c=new jt(w,_,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&E.some(U=>U.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new Hn(w,_),r===!0&&(l.format=qn,l.type=Ci)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let U=0;U<E.length;U++){let C=E[U];C.setSize&&C.setSize(w,_),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(T,w){if(d||T.toneMapping===Tn&&E.length===0)return!1;if(v=w,w!==null){let _=w.width,b=w.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return M===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Tn,!0},this.hasRenderPass=function(){return M},this.end=function(T,w){T.toneMapping=m,d=!0;let _=a,b=o;for(let U=0;U<E.length;U++){let C=E[U];C.enabled!==!1&&(C.render(T,b,_,w),C.needsSwap!==!1&&(_=b,b=b===o?c:o))}if(g!==T.outputColorSpace||S!==T.toneMapping){g=T.outputColorSpace,S=T.toneMapping,f.defines={},it.getTransfer(g)===ht&&(f.defines.SRGB_TRANSFER="");let U=K2[S];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(v),T.render(u,p),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var r9=new qt,a9=new Hn(1,1),o9=new Us(1),l9=new Ps,c9=new Kr,h9=new Ns,B1=[],z1=[],k1=new Float32Array(16),G1=new Float32Array(9),H1=new Float32Array(4);function hs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=B1[s];if(r===void 0&&(r=new Float32Array(s),B1[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function At(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fa(i,e){let t=z1[e];t===void 0&&(t=new Int32Array(e),z1[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function j2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function eh(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2fv(this.addr,e),wt(t,e)}}function th(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;i.uniform3fv(this.addr,e),wt(t,e)}}function nh(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4fv(this.addr,e),wt(t,e)}}function ih(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(At(t,n))return;H1.set(n),i.uniformMatrix2fv(this.addr,!1,H1),wt(t,n)}}function sh(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(At(t,n))return;G1.set(n),i.uniformMatrix3fv(this.addr,!1,G1),wt(t,n)}}function rh(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(At(t,n))return;k1.set(n),i.uniformMatrix4fv(this.addr,!1,k1),wt(t,n)}}function ah(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function oh(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2iv(this.addr,e),wt(t,e)}}function lh(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3iv(this.addr,e),wt(t,e)}}function ch(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4iv(this.addr,e),wt(t,e)}}function hh(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function uh(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2uiv(this.addr,e),wt(t,e)}}function dh(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3uiv(this.addr,e),wt(t,e)}}function fh(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4uiv(this.addr,e),wt(t,e)}}function pa(i){return i.version===0&&(i.compareFunction=Io,i.needsUpdate=!0),i}function ph(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=pa(a9):r=r9,t.setTexture2D(e||r,s)}function mh(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||c9,s)}function gh(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=pa(o9):r=h9,t.setTextureCube(e||r,s)}function _h(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||l9,s)}function xh(i){switch(i){case 5126:return j2;case 35664:return eh;case 35665:return th;case 35666:return nh;case 35674:return ih;case 35675:return sh;case 35676:return rh;case 5124:case 35670:return ah;case 35667:case 35671:return oh;case 35668:case 35672:return lh;case 35669:case 35673:return ch;case 5125:return hh;case 36294:return uh;case 36295:return dh;case 36296:return fh;case 35678:case 36198:case 36298:case 36306:case 35682:return ph;case 35679:case 36299:case 36307:return mh;case 35680:case 36300:case 36308:case 36293:return gh;case 36289:case 36303:case 36311:case 36292:return _h}}function vh(i,e){i.uniform1fv(this.addr,e)}function yh(i,e){let t=hs(e,this.size,2);i.uniform2fv(this.addr,t)}function Mh(i,e){let t=hs(e,this.size,3);i.uniform3fv(this.addr,t)}function Sh(i,e){let t=hs(e,this.size,4);i.uniform4fv(this.addr,t)}function bh(i,e){let t=hs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Eh(i,e){let t=hs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Th(i,e){let t=hs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ah(i,e){i.uniform1iv(this.addr,e)}function wh(i,e){i.uniform2iv(this.addr,e)}function Rh(i,e){i.uniform3iv(this.addr,e)}function Ch(i,e){i.uniform4iv(this.addr,e)}function Ph(i,e){i.uniform1uiv(this.addr,e)}function Ih(i,e){i.uniform2uiv(this.addr,e)}function Lh(i,e){i.uniform3uiv(this.addr,e)}function Dh(i,e){i.uniform4uiv(this.addr,e)}function Nh(i,e,t){let n=this.cache,s=e.length,r=fa(t,s);At(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=pa(a9):a=r9;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Uh(i,e,t){let n=this.cache,s=e.length,r=fa(t,s);At(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||c9,r[a])}function Fh(i,e,t){let n=this.cache,s=e.length,r=fa(t,s);At(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=pa(o9):a=h9;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Oh(i,e,t){let n=this.cache,s=e.length,r=fa(t,s);At(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||l9,r[a])}function Bh(i){switch(i){case 5126:return vh;case 35664:return yh;case 35665:return Mh;case 35666:return Sh;case 35674:return bh;case 35675:return Eh;case 35676:return Th;case 5124:case 35670:return Ah;case 35667:case 35671:return wh;case 35668:case 35672:return Rh;case 35669:case 35673:return Ch;case 5125:return Ph;case 36294:return Ih;case 36295:return Lh;case 36296:return Dh;case 35678:case 36198:case 36298:case 36306:case 35682:return Nh;case 35679:case 36299:case 36307:return Uh;case 35680:case 36300:case 36308:case 36293:return Fh;case 36289:case 36303:case 36311:case 36292:return Oh}}var Jo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xh(t.type)}},$o=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bh(t.type)}},Ko=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Yo=/(\w+)(\])?(\[|\.)?/g;function V1(i,e){i.seq.push(e),i.map[e.id]=e}function zh(i,e,t){let n=i.name,s=n.length;for(Yo.lastIndex=0;;){let r=Yo.exec(n),a=Yo.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){V1(t,l===void 0?new Jo(o,i,e):new $o(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Ko(o),V1(t,f)),t=f}}}var cs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);zh(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function W1(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var kh=37297,Gh=0;function Hh(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var X1=new Ye;function Vh(i){it._getMatrix(X1,it.workingColorSpace,i);let e=`mat3( ${X1.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Rs:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function q1(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Hh(i.getShaderSource(e),o)}else return r}function Wh(i,e){let t=Vh(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xh={[mo]:"Linear",[go]:"Reinhard",[_o]:"Cineon",[xo]:"ACESFilmic",[yo]:"AgX",[Qs]:"Neutral",[vo]:"Custom"};function qh(i,e){let t=Xh[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ua=new F;function Yh(){it.getLuminanceCoefficients(ua);let i=ua.x.toFixed(4),e=ua.y.toFixed(4),t=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zh(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function Jh(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $h(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function or(i){return i!==""}function Y1(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Z1(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Kh=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qo(i){return i.replace(Kh,Qh)}function Qh(i,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qo(t)}var jh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function J1(i){return i.replace(jh,e5)}function e5(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $1(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var t5={[Ks]:"SHADOWMAP_TYPE_PCF",[li]:"SHADOWMAP_TYPE_VSM"};function n5(i){return t5[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var i5={[os]:"ENVMAP_MODE_REFRACTION"};function s5(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":i5[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var r5={[po]:"ENVMAP_BLENDING_MULTIPLY",[l1]:"ENVMAP_BLENDING_MIX",[c1]:"ENVMAP_BLENDING_ADD"};function a5(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":r5[i.combine]||"ENVMAP_BLENDING_NONE"}function o5(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=n5(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=s5(t),f=a5(t),u=Zh(t),p=Jh(r),g=s.createProgram(),S,d,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(or).join(`
`),S.length>0&&(S+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(or).join(`
`),d.length>0&&(d+=`
`)):(S=[$1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),d=[$1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tn?"#define TONE_MAPPING":"",t.toneMapping!==Tn?je.tonemapping_pars_fragment:"",t.toneMapping!==Tn?qh("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Wh("linearToOutputTexel",t.outputColorSpace),Yh(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(or).join(`
`)),a=Qo(a),a=Y1(a,t),a=Z1(a,t),o=Qo(o),o=Y1(o,t),o=Z1(o,t),a=J1(a),o=J1(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,d=["#define varying in",t.glslVersion===Lo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=m+S+a,E=m+d+o,M=W1(s,s.VERTEX_SHADER,v),T=W1(s,s.FRAGMENT_SHADER,E);s.attachShader(g,M),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(M)||"",z=s.getShaderInfoLog(T)||"",R=N.trim(),O=D.trim(),X=z.trim(),B=!0,ee=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,T);else{let q=q1(s,M,"vertex"),$=q1(s,T,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+q+`
`+$)}else R!==""?Ge("WebGLProgram: Program Info Log:",R):(O===""||X==="")&&(ee=!1);ee&&(C.diagnostics={runnable:B,programLog:R,vertexShader:{log:O,prefix:S},fragmentShader:{log:X,prefix:d}})}s.deleteShader(M),s.deleteShader(T),_=new cs(s,g),b=$h(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,kh)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gh++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}var l5=0,jo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new e4(e),t.set(e,n)),n}},e4=class{constructor(e){this.id=l5++,this.code=e,this.usedTimes=0}};function c5(i){return i===hi||i===sr||i===rr}function h5(i,e,t,n,s,r){let a=new Is,o=new jo,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,b,U,C,N,D){let z=C.fog,R=N.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||O,X),ee=u[_.type],q=n.precision;_.precision!==null&&(q=n.getMaxPrecision(_.precision),q!==_.precision&&Ge("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let $=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,J=$!==void 0?$.length:0,me=0;R.morphAttributes.position!==void 0&&(me=1),R.morphAttributes.normal!==void 0&&(me=2),R.morphAttributes.color!==void 0&&(me=3);let Re,k,se,de;if(ee){let Ee=wn[ee];Re=Ee.vertexShader,k=Ee.fragmentShader}else{Re=_.vertexShader,k=_.fragmentShader;let Ee=o.getVertexShaderStage(_),ot=o.getFragmentShaderStage(_);o.update(_,Ee,ot),se=Ee.id,de=ot.id}let Se=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),Ae=N.isInstancedMesh===!0,Qe=N.isBatchedMesh===!0,Fe=!!_.map,Ve=!!_.matcap,We=!!B,te=We&&B.isPMREMTexture===!0,le=!!_.aoMap,oe=!!_.lightMap,be=!!_.bumpMap&&_.wireframe===!1,ce=!!_.normalMap,He=!!_.displacementMap,Ne=!!_.emissiveMap,Ze=!!_.metalnessMap,ze=!!_.roughnessMap,Je=_.anisotropy>0,I=_.clearcoat>0,st=_.diffuseRoughness>0,Be=_.dispersion>0,rt=_.retroreflectivity>0,_e=_.iridescence>0,ut=_.sheen>0,Ue=_.transmission>0,ke=Je&&!!_.anisotropyMap,A=I&&!!_.clearcoatMap,x=I&&!!_.clearcoatNormalMap,G=I&&!!_.clearcoatRoughnessMap,Q=st&&!!_.diffuseRoughnessMap,ie=_e&&!!_.iridescenceMap,pe=_e&&!!_.iridescenceThicknessMap,xe=ut&&!!_.sheenColorMap,K=ut&&!!_.sheenRoughnessMap,j=!!_.specularMap,fe=!!_.specularColorMap,P=!!_.specularIntensityMap,ne=Ue&&!!_.transmissionMap,Z=Ue&&!!_.thicknessMap,ge=!!_.gradientMap,he=!!_.alphaMap,H=_.alphaTest>0,ue=!!_.alphaHash,Pe=!!_.extensions,re=Tn;_.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(re=i.toneMapping);let Ce=te?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ke={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:Re,fragmentShader:k,defines:_.defines,customVertexShaderID:se,customFragmentShaderID:de,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:Qe,batchingColor:Qe&&N._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&N.instanceColor!==null,instancingMorph:Ae&&N.morphTexture!==null,outputColorSpace:Se===null?i.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Fe,matcap:Ve,envMap:We,envMapMode:We&&B.mapping,envMapPMREM:te,envMapMaxLod:te?Ce.length-1:null,envMapSize:te?Ce[0].width:null,aoMap:le,lightMap:oe,bumpMap:be,normalMap:ce,displacementMap:He,emissiveMap:Ne,normalMapObjectSpace:ce&&_.normalMapType===d1,normalMapTangentSpace:ce&&_.normalMapType===ca,packedNormalMap:ce&&_.normalMapType===ca&&c5(_.normalMap.format),metalnessMap:Ze,roughnessMap:ze,anisotropy:Je,anisotropyMap:ke,clearcoat:I,clearcoatMap:A,clearcoatNormalMap:x,clearcoatRoughnessMap:G,diffuseRoughness:st,diffuseRoughnessMap:Q,dispersion:Be,retroreflection:rt,iridescence:_e,iridescenceMap:ie,iridescenceThicknessMap:pe,sheen:ut,sheenColorMap:xe,sheenRoughnessMap:K,specularMap:j,specularColorMap:fe,specularIntensityMap:P,transmission:Ue,transmissionMap:ne,thicknessMap:Z,gradientMap:ge,opaque:_.transparent===!1&&_.blending===as&&_.alphaToCoverage===!1,alphaMap:he,alphaTest:H,alphaHash:ue,combine:_.combine,mapUv:Fe&&p(_.map.channel),aoMapUv:le&&p(_.aoMap.channel),lightMapUv:oe&&p(_.lightMap.channel),bumpMapUv:be&&p(_.bumpMap.channel),normalMapUv:ce&&p(_.normalMap.channel),displacementMapUv:He&&p(_.displacementMap.channel),emissiveMapUv:Ne&&p(_.emissiveMap.channel),metalnessMapUv:Ze&&p(_.metalnessMap.channel),roughnessMapUv:ze&&p(_.roughnessMap.channel),anisotropyMapUv:ke&&p(_.anisotropyMap.channel),clearcoatMapUv:A&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&p(_.sheenRoughnessMap.channel),specularMapUv:j&&p(_.specularMap.channel),specularColorMapUv:fe&&p(_.specularColorMap.channel),specularIntensityMapUv:P&&p(_.specularIntensityMap.channel),transmissionMapUv:ne&&p(_.transmissionMap.channel),thicknessMapUv:Z&&p(_.thicknessMap.channel),alphaMapUv:he&&p(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ce||Je),vertexNormals:!!R.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!R.attributes.uv&&(Fe||he),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&ce===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ae,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:me,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:D.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Fe&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===ht,decodeVideoTextureEmissive:Ne&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===ht,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===kt,flipSided:_.side===Tt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Pe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&_.extensions.multiDraw===!0||Qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ke.vertexUv1s=c.has(1),Ke.vertexUv2s=c.has(2),Ke.vertexUv3s=c.has(3),c.clear(),Ke}function S(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let U in _.defines)b.push(U),b.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(d(b,_),m(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function d(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let b=u[_.type],U;if(b){let C=wn[b];U=I1.clone(C.uniforms)}else U=_.uniforms;return U}function E(_,b){let U=h.get(b);return U!==void 0?++U.usedTimes:(U=new o5(i,b,_,s),l.push(U),h.set(b,U)),U}function M(_){if(--_.usedTimes===0){let b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:v,acquireProgram:E,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:w}}function u5(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function d5(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function K1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Q1(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,S,d,m){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:d,group:m},i[e]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=g,v.materialVariant=a(u),v.groupOrder=S,v.renderOrder=u.renderOrder,v.z=d,v.group=m),e++,v}function c(u,p,g,S,d,m,v){v.reversedDepth===!0&&(d=-d);let E=o(u,p,g,S,d,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function l(u,p,g,S,d,m){let v=o(u,p,g,S,d,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,p){t.length>1&&t.sort(u||d5),n.length>1&&n.sort(p||K1),s.length>1&&s.sort(p||K1)}function f(){for(let u=e,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function f5(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Q1,i.set(n,[a])):s>=r.length?(a=new Q1,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function p5(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new qe};break;case"SpotLight":t={position:new F,direction:new F,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function m5(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var g5=0;function _5(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function x5(i){let e=new p5,t=m5(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new mt,a=new mt;function o(l){let h=0,f=0,u=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let p=0,g=0,S=0,d=0,m=0,v=0,E=0,M=0,T=0,w=0,_=0,b=0,U=0,C=0;l.sort(_5);for(let D=0,z=l.length;D<z;D++){let R=l[D],O=R.color,X=R.intensity,B=R.distance,ee=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===hi?ee=R.shadow.map.texture:ee=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=O.r*X,f+=O.g*X,u+=O.b*X;else if(R.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(R.sh.coefficients[q],X);C++}else if(R.isSunLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let $=R.shadow,J=t.get(R);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[g]=J,n.sunShadowMap[g]=ee;let me=$.getViewportCount();for(let Re=0;Re<me;Re++)n.sunShadowMatrix[S+Re]=$.getMatrix(Re),n.sunShadowCascade[S+Re]=$._cascadeData[Re];S+=me,g++}n.sun[p]=q,p++}else if(R.isDirectionalLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let $=R.shadow,J=t.get(R);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=ee,n.directionalShadowMatrix[d]=R.shadow.matrix,T++}n.directional[d]=q,d++}else if(R.isSpotLight){let q=e.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(O).multiplyScalar(X),q.distance=B,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,n.spot[v]=q;let $=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,$.updateMatrices(R),R.castShadow&&U++),n.spotLightMatrix[v]=$.matrix,R.castShadow){let J=t.get(R);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=ee,_++}v++}else if(R.isRectAreaLight){let q=e.get(R);q.color.copy(O).multiplyScalar(X),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),n.rectArea[E]=q,E++}else if(R.isPointLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){let $=R.shadow,J=t.get(R);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,J.shadowCameraNear=$.camera.near,J.shadowCameraFar=$.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=ee,n.pointShadowMatrix[m]=R.shadow.matrix,w++}n.point[m]=q,m++}else if(R.isHemisphereLight){let q=e.get(R);q.skyColor.copy(R.color).multiplyScalar(X),q.groundColor.copy(R.groundColor).multiplyScalar(X),n.hemi[M]=q,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let N=n.hash;(N.sunLength!==p||N.directionalLength!==d||N.pointLength!==m||N.spotLength!==v||N.rectAreaLength!==E||N.hemiLength!==M||N.numSunShadows!==g||N.numDirectionalShadows!==T||N.numPointShadows!==w||N.numSpotShadows!==_||N.numSpotMaps!==b||N.numLightProbes!==C)&&(n.sun.length=p,n.directional.length=d,n.spot.length=v,n.rectArea.length=E,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-U,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=C,N.sunLength=p,N.directionalLength=d,N.pointLength=m,N.spotLength=v,N.rectAreaLength=E,N.hemiLength=M,N.numSunShadows=g,N.numDirectionalShadows=T,N.numPointShadows=w,N.numSpotShadows=_,N.numSpotMaps=b,N.numLightProbes=C,n.version=g5++)}function c(l,h){let f=0,u=0,p=0,g=0,S=0,d=0,m=h.matrixWorldInverse;for(let v=0,E=l.length;v<E;v++){let M=l[v];if(M.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(M.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let T=n.rectArea[S];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),S++}else if(M.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let T=n.hemi[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),d++}}}return{setup:o,setupView:c,state:n}}function j1(i){let e=new x5(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function c(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function v5(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new j1(i),e.set(s,[o])):r>=a.length?(o=new j1(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var y5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M5=`uniform sampler2D shadow_pass;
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
}`,S5=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],b5=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],e9=new mt,ar=new F,Zo=new F;function E5(i,e,t){let n=new ii,s=new Me,r=new Me,a=new gt,o=new ss,c=new c0,l={},h=t.maxTextureSize,f={[ci]:Tt,[Tt]:ci,[kt]:kt},u=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:y5,fragmentShader:M5}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Dt;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ft(g,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ks;let m=this.type;this.render=function(w,_,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;this.type===b0&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ks);let U=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ai),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let z=m!==this.type;z&&_.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(O=>O.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,O=w.length;R<O;R++){let X=w[R],B=X.shadow;if(B===void 0){Ge("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ee=B.getFrameExtents();s.multiply(ee),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,B.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||z===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===li){if(X.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new jt(s.x,s.y,{format:hi,type:gn,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new Hn(s.x,s.y,mn),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=Bn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Pt,B.map.depthTexture.magFilter=Pt}else X.isPointLight?(B.map=new lr(s.x),B.map.depthTexture=new Us(s.x,pn)):(B.map=new jt(s.x,s.y),B.map.depthTexture=new Hn(s.x,s.y,pn)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=Bn,this.type===Ks?(B.map.depthTexture.compareFunction=q?Po:Co,B.map.depthTexture.minFilter=Xt,B.map.depthTexture.magFilter=Xt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Pt,B.map.depthTexture.magFilter=Pt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let $=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,b);let J=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let me=0;me<$;me++){let Re=B.getCamera(me);if(X.isPointLight){let k=B.camera,se=B.matrix,de=X.distance||k.far;de!==k.far&&(k.far=de,k.updateProjectionMatrix()),ar.setFromMatrixPosition(X.matrixWorld),k.position.copy(ar),Zo.copy(k.position),Zo.add(S5[me]),k.up.copy(b5[me]),k.lookAt(Zo),k.updateMatrixWorld(),se.makeTranslation(-ar.x,-ar.y,-ar.z),e9.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),B._frustum.setFromProjectionMatrix(e9,k.coordinateSystem,k.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,me),i.clear();else{me===0&&(i.setRenderTarget(B.map),i.clear());let k=B.getViewport(me);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),D.viewport(a)}n=B.getFrustum(me),M(_,b,Re,X,J,this.type)}B.isPointLightShadow!==!0&&this.type===li&&v(B,b),B.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(U,C,N)};function v(w,_){let b=e.update(S);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new jt(s.x,s.y,{format:hi,type:gn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,b,u,S,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,b,p,S,null)}function E(w,_,b,U){let C=null,N=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)C=N;else if(C=b.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=C.uuid,z=_.uuid,R=l[D];R===void 0&&(R={},l[D]=R);let O=R[z];O===void 0&&(O=C.clone(),R[z]=O,_.addEventListener("dispose",T)),C=O}if(C.visible=_.visible,C.wireframe=_.wireframe,U===li?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:f[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let D=i.properties.get(C);D.light=b}return C}function M(w,_,b,U,C,N){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===li)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let R=e.update(w),O=w.material;if(Array.isArray(O)){let X=R.groups;for(let B=0,ee=X.length;B<ee;B++){let q=X[B],$=O[q.materialIndex];if($&&$.visible){let J=E(w,$,U,N);w.onBeforeShadow(i,w,_,b,R,J,q),i.renderBufferDirect(b,null,R,J,w,q),w.onAfterShadow(i,w,_,b,R,J,q)}}}else if(O.visible){let X=E(w,O,U,N);w.onBeforeShadow(i,w,_,b,R,X,null),i.renderBufferDirect(b,null,R,X,w,null),w.onAfterShadow(i,w,_,b,R,X,null)}}let z=w.children;for(let R=0,O=z.length;R<O;R++)M(z[R],_,b,U,C,N)}function T(w){w.target.removeEventListener("dispose",T);for(let b in l){let U=l[b],C=w.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}function T5(i,e){function t(){let P=!1,ne=new gt,Z=null,ge=new gt(0,0,0,0);return{setMask:function(he){Z!==he&&!P&&(i.colorMask(he,he,he,he),Z=he)},setLocked:function(he){P=he},setClear:function(he,H,ue,Pe,re){re===!0&&(he*=Pe,H*=Pe,ue*=Pe),ne.set(he,H,ue,Pe),ge.equals(ne)===!1&&(i.clearColor(he,H,ue,Pe),ge.copy(ne))},reset:function(){P=!1,Z=null,ge.set(-1,0,0,0)}}}function n(){let P=!1,ne=!1,Z=null,ge=null,he=null;return{setReversed:function(H){if(ne!==H){let ue=e.get("EXT_clip_control");H?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),ne=H;let Pe=he;he=null,this.setClear(Pe)}},getReversed:function(){return ne},setTest:function(H){H?ae(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(H){Z!==H&&!P&&(i.depthMask(H),Z=H)},setFunc:function(H){if(ne&&(H=b1[H]),ge!==H){switch(H){case zr:i.depthFunc(i.NEVER);break;case kr:i.depthFunc(i.ALWAYS);break;case Gr:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case Hr:i.depthFunc(i.EQUAL);break;case Vr:i.depthFunc(i.GEQUAL);break;case Wr:i.depthFunc(i.GREATER);break;case Xr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=H}},setLocked:function(H){P=H},setClear:function(H){he!==H&&(he=H,ne&&(H=1-H),i.clearDepth(H))},reset:function(){P=!1,Z=null,ge=null,he=null,ne=!1}}}function s(){let P=!1,ne=null,Z=null,ge=null,he=null,H=null,ue=null,Pe=null,re=null;return{setTest:function(Ce){P||(Ce?ae(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(Ce){ne!==Ce&&!P&&(i.stencilMask(Ce),ne=Ce)},setFunc:function(Ce,Ke,Ee){(Z!==Ce||ge!==Ke||he!==Ee)&&(i.stencilFunc(Ce,Ke,Ee),Z=Ce,ge=Ke,he=Ee)},setOp:function(Ce,Ke,Ee){(H!==Ce||ue!==Ke||Pe!==Ee)&&(i.stencilOp(Ce,Ke,Ee),H=Ce,ue=Ke,Pe=Ee)},setLocked:function(Ce){P=Ce},setClear:function(Ce){re!==Ce&&(i.clearStencil(Ce),re=Ce)},reset:function(){P=!1,ne=null,Z=null,ge=null,he=null,H=null,ue=null,Pe=null,re=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},f={},u={},p=new WeakMap,g=[],S=null,d=!1,m=null,v=null,E=null,M=null,T=null,w=null,_=null,b=new qe(0,0,0),U=0,C=!1,N=null,D=null,z=null,R=null,O=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ee=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=ee>=1):q.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=ee>=2);let $=null,J={},me=i.getParameter(i.SCISSOR_BOX),Re=i.getParameter(i.VIEWPORT),k=new gt().fromArray(me),se=new gt().fromArray(Re);function de(P,ne,Z,ge){let he=new Uint8Array(4),H=i.createTexture();i.bindTexture(P,H),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ue=0;ue<Z;ue++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(ne+ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return H}let Se={};Se[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),Se[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Se[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),a.setFunc(Yi),be(!1),ce(oo),ae(i.CULL_FACE),le(Ai);function ae(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Ae(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Qe(P,ne){return u[P]!==ne?(i.bindFramebuffer(P,ne),u[P]=ne,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ne),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function Fe(P,ne){let Z=g,ge=!1;if(P){Z=p.get(ne),Z===void 0&&(Z=[],p.set(ne,Z));let he=P.textures;if(Z.length!==he.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let H=0,ue=he.length;H<ue;H++)Z[H]=i.COLOR_ATTACHMENT0+H;Z.length=he.length,ge=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ge=!0);ge&&i.drawBuffers(Z)}function Ve(P){return S!==P?(i.useProgram(P),S=P,!0):!1}let We={[wi]:i.FUNC_ADD,[X4]:i.FUNC_SUBTRACT,[q4]:i.FUNC_REVERSE_SUBTRACT};We[Y4]=i.MIN,We[Z4]=i.MAX;let te={[J4]:i.ZERO,[$4]:i.ONE,[K4]:i.SRC_COLOR,[uo]:i.SRC_ALPHA,[i1]:i.SRC_ALPHA_SATURATE,[t1]:i.DST_COLOR,[j4]:i.DST_ALPHA,[Q4]:i.ONE_MINUS_SRC_COLOR,[fo]:i.ONE_MINUS_SRC_ALPHA,[n1]:i.ONE_MINUS_DST_COLOR,[e1]:i.ONE_MINUS_DST_ALPHA,[s1]:i.CONSTANT_COLOR,[r1]:i.ONE_MINUS_CONSTANT_COLOR,[a1]:i.CONSTANT_ALPHA,[o1]:i.ONE_MINUS_CONSTANT_ALPHA};function le(P,ne,Z,ge,he,H,ue,Pe,re,Ce){if(P===Ai){d===!0&&(Ae(i.BLEND),d=!1);return}if(d===!1&&(ae(i.BLEND),d=!0),P!==W4){if(P!==m||Ce!==C){if((v!==wi||T!==wi)&&(i.blendEquation(i.FUNC_ADD),v=wi,T=wi),Ce)switch(P){case as:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lo:i.blendFunc(i.ONE,i.ONE);break;case co:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ho:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",P);break}else switch(P){case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case co:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ho:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",P);break}E=null,M=null,w=null,_=null,b.set(0,0,0),U=0,m=P,C=Ce}return}he=he||ne,H=H||Z,ue=ue||ge,(ne!==v||he!==T)&&(i.blendEquationSeparate(We[ne],We[he]),v=ne,T=he),(Z!==E||ge!==M||H!==w||ue!==_)&&(i.blendFuncSeparate(te[Z],te[ge],te[H],te[ue]),E=Z,M=ge,w=H,_=ue),(Pe.equals(b)===!1||re!==U)&&(i.blendColor(Pe.r,Pe.g,Pe.b,re),b.copy(Pe),U=re),m=P,C=!1}function oe(P,ne){P.side===kt?Ae(i.CULL_FACE):ae(i.CULL_FACE);let Z=P.side===Tt;ne&&(Z=!Z),be(Z),P.blending===as&&P.transparent===!1?le(Ai):le(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ge=P.stencilWrite;o.setTest(ge),ge&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ne(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(P){N!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),N=P)}function ce(P){P!==H4?(ae(i.CULL_FACE),P!==D&&(P===oo?i.cullFace(i.BACK):P===V4?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),D=P}function He(P){P!==z&&(B&&i.lineWidth(P),z=P)}function Ne(P,ne,Z){P?(ae(i.POLYGON_OFFSET_FILL),(R!==ne||O!==Z)&&(R=ne,O=Z,a.getReversed()&&(ne=-ne,Z=-Z),i.polygonOffset(ne,Z))):Ae(i.POLYGON_OFFSET_FILL)}function Ze(P){P?ae(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function ze(P){P===void 0&&(P=i.TEXTURE0+X-1),$!==P&&(i.activeTexture(P),$=P)}function Je(P,ne,Z){Z===void 0&&($===null?Z=i.TEXTURE0+X-1:Z=$);let ge=J[Z];ge===void 0&&(ge={type:void 0,texture:void 0},J[Z]=ge),(ge.type!==P||ge.texture!==ne)&&($!==Z&&(i.activeTexture(Z),$=Z),i.bindTexture(P,ne||Se[P]),ge.type=P,ge.texture=ne)}function I(){let P=J[$];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function st(){try{i.compressedTexImage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function Be(){try{i.compressedTexImage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function rt(){try{i.texSubImage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function _e(){try{i.texSubImage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function ut(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function ke(){try{i.texStorage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function A(){try{i.texStorage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function x(){try{i.texImage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function G(){try{i.texImage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function Q(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function ie(P,ne){f[P]!==ne&&(i.pixelStorei(P,ne),f[P]=ne)}function pe(P){k.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),k.copy(P))}function xe(P){se.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),se.copy(P))}function K(P,ne){let Z=l.get(ne);Z===void 0&&(Z=new WeakMap,l.set(ne,Z));let ge=Z.get(P);ge===void 0&&(ge=i.getUniformBlockIndex(ne,P.name),i.uniformBlockBinding(ne,ge,ge),Z.set(P,ge))}function j(P,ne,Z){let he=l.get(ne).get(P);c[he]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,he,Z),c[he]=Z)}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},$=null,J={},u={},c={},p=new WeakMap,g=[],S=null,d=!1,m=null,v=null,E=null,M=null,T=null,w=null,_=null,b=new qe(0,0,0),U=0,C=!1,N=null,D=null,z=null,R=null,O=null,k.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:Ae,bindFramebuffer:Qe,drawBuffers:Fe,useProgram:Ve,setBlending:le,setMaterial:oe,setFlipSided:be,setCullFace:ce,setLineWidth:He,setPolygonOffset:Ne,setScissorTest:Ze,activeTexture:ze,bindTexture:Je,unbindTexture:I,compressedTexImage2D:st,compressedTexImage3D:Be,texImage2D:x,texImage3D:G,pixelStorei:ie,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:j,texStorage2D:ke,texStorage3D:A,texSubImage2D:rt,texSubImage3D:_e,compressedTexSubImage2D:ut,compressedTexSubImage3D:Ue,scissor:pe,viewport:xe,reset:fe}}function A5(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,h=new WeakMap,f=new Set,u,p=new WeakMap,g=new Set,S=new FinalizationRegistry(A=>g.delete(A)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,x){return d?new OffscreenCanvas(A,x):Cs("canvas")}function v(A,x,G){let Q=1,ie=ke(A);if((ie.width>G||ie.height>G)&&(Q=G/Math.max(ie.width,ie.height)),Q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let pe=Math.floor(Q*ie.width),xe=Math.floor(Q*ie.height);u===void 0&&(u=m(pe,xe));let K=x?m(pe,xe):u;return K.width=pe,K.height=xe,K.getContext("2d").drawImage(A,0,0,pe,xe),Ge("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+pe+"x"+xe+")."),K}else return"data"in A&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),A;return A}function E(A){return A.generateMipmaps}function M(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,x,G,Q,ie,pe=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let xe;Q&&(xe=e.get("EXT_texture_norm16"),xe||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=x;if(x===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8),G===i.UNSIGNED_SHORT&&xe&&(K=xe.R16_EXT),G===i.SHORT&&xe&&(K=xe.R16_SNORM_EXT)),x===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),x===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8),G===i.UNSIGNED_SHORT&&xe&&(K=xe.RG16_EXT),G===i.SHORT&&xe&&(K=xe.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),x===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),x===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),x===i.RGB&&(G===i.UNSIGNED_SHORT&&xe&&(K=xe.RGB16_EXT),G===i.SHORT&&xe&&(K=xe.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),x===i.RGBA){let j=pe?Rs:it.getTransfer(ie);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=j===ht?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&xe&&(K=xe.RGBA16_EXT),G===i.SHORT&&xe&&(K=xe.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(A,x){let G;return A?x===null||x===pn||x===Ci?G=i.DEPTH24_STENCIL8:x===mn?G=i.DEPTH32F_STENCIL8:x===ls&&(G=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===pn||x===Ci?G=i.DEPTH_COMPONENT24:x===mn?G=i.DEPTH_COMPONENT32F:x===ls&&(G=i.DEPTH_COMPONENT16),G}function b(A,x){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==Pt&&A.minFilter!==Xt?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function U(A){let x=new WeakRef(A);n.get(A).__ref=x,g.add(x),S.register(A,x,x)}function C(A){let x=n.get(A).__ref;x!==void 0&&(g.delete(x),S.unregister(x))}function N(A){z(A.target)}function D(A){R(A.target)}function z(A){A.removeEventListener("dispose",N),C(A),X(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&f.delete(A)}function R(A){A.removeEventListener("dispose",D),C(A),ee(A)}function O(){for(let A of g){let x=A.deref();x!==void 0&&(x.isRenderTarget===!0?R(x):z(x))}g.clear(),f.clear()}function X(A){let x=n.get(A);if(x.__webglInit===void 0)return;let G=A.source,Q=p.get(G);if(Q){let ie=Q[x.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&B(A),Object.keys(Q).length===0&&p.delete(G)}n.remove(A)}function B(A){let x=n.get(A);i.deleteTexture(x.__webglTexture);let G=A.source,Q=p.get(G);delete Q[x.__cacheKey],a.memory.textures--}function ee(A){let x=n.get(A);x.__depthDisposeCallback&&x.__depthDisposeCallback();let G=A.depthTexture;if(G&&G.renderTarget===A&&z(G),A.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(x.__webglFramebuffer[ie]))for(let pe=0;pe<x.__webglFramebuffer[ie].length;pe++)i.deleteFramebuffer(x.__webglFramebuffer[ie][pe]);else i.deleteFramebuffer(x.__webglFramebuffer[ie]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[ie])}else{if(Array.isArray(x.__webglFramebuffer))for(let ie=0;ie<x.__webglFramebuffer.length;ie++)i.deleteFramebuffer(x.__webglFramebuffer[ie]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ie=0;ie<x.__webglColorRenderbuffer.length;ie++)x.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[ie]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let Q=A.textures;for(let ie=0,pe=Q.length;ie<pe;ie++){let xe=n.get(Q[ie]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),a.memory.textures--),n.remove(Q[ie])}n.remove(A)}let q=0;function $(){q=0}function J(){return q}function me(A){q=A}function Re(){let A=q;return A>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function k(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.mipmapsAutoUpdate),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function se(A,x){let G=n.get(A);if(A.isVideoTexture&&ut(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let Q=A.image;if(Q===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(G,A,x);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+x)}function de(A,x){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){oe(G,A,x);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+x)}function Se(A,x){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){oe(G,A,x);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+x)}function ae(A,x){let G=n.get(A);if(A.version>0&&G.__version!==A.version){be(G,A,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+x)}let Ae={[qr]:i.REPEAT,[Mn]:i.CLAMP_TO_EDGE,[Yr]:i.MIRRORED_REPEAT},Qe={[Pt]:i.NEAREST,[h1]:i.NEAREST_MIPMAP_NEAREST,[js]:i.NEAREST_MIPMAP_LINEAR,[Xt]:i.LINEAR,[A0]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},Fe={[p1]:i.NEVER,[Io]:i.ALWAYS,[m1]:i.LESS,[Co]:i.LEQUAL,[g1]:i.EQUAL,[Po]:i.GEQUAL,[_1]:i.GREATER,[x1]:i.NOTEQUAL};function Ve(A,x){if(x.type===mn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Xt||x.magFilter===A0||x.magFilter===js||x.magFilter===Xn||x.minFilter===Xt||x.minFilter===A0||x.minFilter===js||x.minFilter===Xn)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Ae[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ae[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ae[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Qe[x.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Qe[x.minFilter]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Fe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Pt||x.minFilter!==js&&x.minFilter!==Xn||x.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function We(A,x){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",N),U(x));let Q=x.source,ie=p.get(Q);ie===void 0&&(ie={},p.set(Q,ie));let pe=k(x);if(pe!==A.__cacheKey){ie[pe]===void 0&&(ie[pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ie[pe].usedTimes++;let xe=ie[A.__cacheKey];xe!==void 0&&(ie[A.__cacheKey].usedTimes--,xe.usedTimes===0&&B(x)),A.__cacheKey=pe,A.__webglTexture=ie[pe].texture}return G}function te(A,x,G){return Math.floor(Math.floor(A/G)/x)}function le(A,x,G,Q){let pe=A.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,G,Q,x.data);else{pe.sort((P,ne)=>P.start-ne.start);let xe=0;for(let P=1;P<pe.length;P++){let ne=pe[xe],Z=pe[P],ge=ne.start+ne.count,he=te(Z.start,x.width,4),H=te(ne.start,x.width,4);Z.start<=ge+1&&he===H&&te(Z.start+Z.count-1,x.width,4)===he?ne.count=Math.max(ne.count,Z.start+Z.count-ne.start):(++xe,pe[xe]=Z)}pe.length=xe+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let P=0,ne=pe.length;P<ne;P++){let Z=pe[P],ge=Math.floor(Z.start/4),he=Math.ceil(Z.count/4),H=ge%x.width,ue=Math.floor(ge/x.width),Pe=he,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,H),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue),t.texSubImage2D(i.TEXTURE_2D,0,H,ue,Pe,re,G,Q,x.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function oe(A,x,G){let Q=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Q=i.TEXTURE_3D);let ie=We(A,x),pe=x.source;t.bindTexture(Q,A.__webglTexture,i.TEXTURE0+G);let xe=n.get(pe);if(pe.version!==xe.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let re=it.getPrimaries(it.workingColorSpace),Ce=x.colorSpace===Yn?null:it.getPrimaries(x.colorSpace),Ke=x.colorSpace===Yn||re===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let j=v(x.image,!1,s.maxTextureSize);j=Ue(x,j);let fe=r.convert(x.format,x.colorSpace),P=r.convert(x.type),ne=w(x.internalFormat,fe,P,x.normalized,x.colorSpace,x.isVideoTexture);Ve(Q,x);let Z,ge=x.mipmaps,he=x.isVideoTexture!==!0,H=xe.__version===void 0||ie===!0,ue=pe.dataReady,Pe=b(x,j);if(x.isDepthTexture)ne=_(x.format===qn,x.type),H&&(he?t.texStorage2D(i.TEXTURE_2D,1,ne,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,ne,j.width,j.height,0,fe,P,null));else if(x.isDataTexture)if(ge.length>0){he&&H&&t.texStorage2D(i.TEXTURE_2D,Pe,ne,ge[0].width,ge[0].height);for(let re=0,Ce=ge.length;re<Ce;re++)Z=ge[re],he?ue&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Z.width,Z.height,fe,P,Z.data):t.texImage2D(i.TEXTURE_2D,re,ne,Z.width,Z.height,0,fe,P,Z.data);x.generateMipmaps=!1}else he?(H&&t.texStorage2D(i.TEXTURE_2D,Pe,ne,j.width,j.height),ue&&le(x,j,fe,P)):t.texImage2D(i.TEXTURE_2D,0,ne,j.width,j.height,0,fe,P,j.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){he&&H&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,ne,ge[0].width,ge[0].height,j.depth);for(let re=0,Ce=ge.length;re<Ce;re++)if(Z=ge[re],x.format!==_n)if(fe!==null)if(he){if(ue)if(x.layerUpdates.size>0){let Ke=Go(Z.width,Z.height,x.format,x.type);for(let Ee of x.layerUpdates){let ot=Z.data.subarray(Ee*Ke/Z.data.BYTES_PER_ELEMENT,(Ee+1)*Ke/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Ee,Z.width,Z.height,1,fe,ot)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Z.width,Z.height,j.depth,fe,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,ne,Z.width,Z.height,j.depth,0,Z.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Z.width,Z.height,j.depth,fe,P,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,ne,Z.width,Z.height,j.depth,0,fe,P,Z.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{he&&H&&t.texStorage2D(i.TEXTURE_2D,Pe,ne,ge[0].width,ge[0].height);for(let re=0,Ce=ge.length;re<Ce;re++)Z=ge[re],x.format!==_n?fe!==null?he?ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,Z.width,Z.height,fe,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,re,ne,Z.width,Z.height,0,Z.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?ue&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Z.width,Z.height,fe,P,Z.data):t.texImage2D(i.TEXTURE_2D,re,ne,Z.width,Z.height,0,fe,P,Z.data)}else if(x.isDataArrayTexture)if(he){if(H&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,ne,j.width,j.height,j.depth),ue)if(x.layerUpdates.size>0){let re=Go(j.width,j.height,x.format,x.type);for(let Ce of x.layerUpdates){let Ke=j.data.subarray(Ce*re/j.data.BYTES_PER_ELEMENT,(Ce+1)*re/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ce,j.width,j.height,1,fe,P,Ke)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,fe,P,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,j.width,j.height,j.depth,0,fe,P,j.data);else if(x.isData3DTexture)he?(H&&t.texStorage3D(i.TEXTURE_3D,Pe,ne,j.width,j.height,j.depth),ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,fe,P,j.data)):t.texImage3D(i.TEXTURE_3D,0,ne,j.width,j.height,j.depth,0,fe,P,j.data);else if(x.isFramebufferTexture){if(H)if(he)t.texStorage2D(i.TEXTURE_2D,Pe,ne,j.width,j.height);else{let re=j.width,Ce=j.height;for(let Ke=0;Ke<Pe;Ke++)t.texImage2D(i.TEXTURE_2D,Ke,ne,re,Ce,0,fe,P,null),re>>=1,Ce>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let re=i.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),j.parentNode!==re){re.appendChild(j),f.add(x),re.onpaint=Ce=>{let Ke=Ce.changedElements;for(let Ee of f)Ke.includes(Ee.image)&&(Ee.needsUpdate=!0)},re.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{let Ke=i.RGBA,Ee=i.RGBA,ot=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ke,Ee,ot,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ge.length>0){if(he&&H){let re=ke(ge[0]);t.texStorage2D(i.TEXTURE_2D,Pe,ne,re.width,re.height)}for(let re=0,Ce=ge.length;re<Ce;re++)Z=ge[re],he?ue&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,fe,P,Z):t.texImage2D(i.TEXTURE_2D,re,ne,fe,P,Z);x.generateMipmaps=!1}else if(he){if(H){let re=ke(j);t.texStorage2D(i.TEXTURE_2D,Pe,ne,re.width,re.height)}ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,P,j)}else t.texImage2D(i.TEXTURE_2D,0,ne,fe,P,j);E(x)&&x.mipmapsAutoUpdate===!0&&M(Q),xe.__version=pe.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function be(A,x,G){if(x.image.length!==6)return;let Q=We(A,x),ie=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+G);let pe=n.get(ie);if(ie.version!==pe.__version||Q===!0){t.activeTexture(i.TEXTURE0+G);let xe=it.getPrimaries(it.workingColorSpace),K=x.colorSpace===Yn?null:it.getPrimaries(x.colorSpace),j=x.colorSpace===Yn||xe===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let fe=x.isCompressedTexture||x.image[0].isCompressedTexture,P=x.image[0]&&x.image[0].isDataTexture,ne=[];for(let Ee=0;Ee<6;Ee++)!fe&&!P?ne[Ee]=v(x.image[Ee],!0,s.maxCubemapSize):ne[Ee]=P?x.image[Ee].image:x.image[Ee],ne[Ee]=Ue(x,ne[Ee]);let Z=ne[0],ge=r.convert(x.format,x.colorSpace),he=r.convert(x.type),H=w(x.internalFormat,ge,he,x.normalized,x.colorSpace),ue=x.isVideoTexture!==!0,Pe=pe.__version===void 0||Q===!0,re=ie.dataReady,Ce=b(x,Z);Ve(i.TEXTURE_CUBE_MAP,x);let Ke;if(x.isDepthTexture){if(H=_(x.format===qn,x.type),Pe)if(ue)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,H,Z.width,Z.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,H,Z.width,Z.height,0,ge,he,null)}else if(fe){ue&&Pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,H,Z.width,Z.height);for(let Ee=0;Ee<6;Ee++){Ke=ne[Ee].mipmaps;for(let ot=0;ot<Ke.length;ot++){let yt=Ke[ot];x.format!==_n?ge!==null?ue?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot,0,0,yt.width,yt.height,ge,yt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot,H,yt.width,yt.height,0,yt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot,0,0,yt.width,yt.height,ge,he,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot,H,yt.width,yt.height,0,ge,he,yt.data)}}}else{if(Ke=x.mipmaps,ue&&Pe){Ke.length>0&&Ce++;let Ee=ke(ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,H,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(P){ue?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ne[Ee].width,ne[Ee].height,ge,he,ne[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,H,ne[Ee].width,ne[Ee].height,0,ge,he,ne[Ee].data);for(let ot=0;ot<Ke.length;ot++){let vn=Ke[ot].image[Ee].image;ue?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot+1,0,0,vn.width,vn.height,ge,he,vn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot+1,H,vn.width,vn.height,0,ge,he,vn.data)}}else{ue?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ge,he,ne[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,H,ge,he,ne[Ee]);for(let ot=0;ot<Ke.length;ot++){let yt=Ke[ot];ue?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot+1,0,0,ge,he,yt.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ot+1,H,ge,he,yt.image[Ee])}}}E(x)&&x.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),pe.__version=ie.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function ce(A,x,G,Q,ie,pe){let xe=r.convert(G.format,G.colorSpace),K=r.convert(G.type),j=w(G.internalFormat,xe,K,G.normalized,G.colorSpace),fe=n.get(x),P=n.get(G);if(P.__renderTarget=x,!fe.__hasExternalTextures){let ne=Math.max(1,x.width>>pe),Z=Math.max(1,x.height>>pe);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,pe,j,ne,Z,x.depth,0,xe,K,null):t.texImage2D(ie,pe,j,ne,Z,0,xe,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),_e(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,ie,P.__webglTexture,0,rt(x)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,ie,P.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(A,x,G){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){let Q=x.depthTexture,ie=Q&&Q.isDepthTexture?Q.type:null,pe=_(x.stencilBuffer,ie),xe=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(x),pe,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(x),pe,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,pe,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,A)}else{let Q=x.textures;for(let ie=0;ie<Q.length;ie++){let pe=Q[ie],xe=r.convert(pe.format,pe.colorSpace),K=r.convert(pe.type),j=w(pe.internalFormat,xe,K,pe.normalized,pe.colorSpace);_e(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(x),j,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(x),j,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,j,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(A,x,G){let Q=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(x.depthTexture);ie.__renderTarget=x;let pe=Q?x.depthTexture.image[0]:x.depthTexture.image;(!ie.__webglTexture||pe.width!==x.width||pe.height!==x.height)&&(pe.width=x.width,pe.height=x.height,x.depthTexture.needsUpdate=!0),Q?ae(x.depthTexture,0):se(x.depthTexture,0);let xe=ie.__webglTexture,K=rt(x),j=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,fe=x.depthTexture.format===qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Bn)_e(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,j,xe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,fe,j,xe,0);else if(x.depthTexture.format===qn)_e(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,j,xe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,fe,j,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(A){let x=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let Q=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Q){let ie=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Q.removeEventListener("dispose",ie)};Q.addEventListener("dispose",ie),x.__depthDisposeCallback=ie}x.__boundDepthTexture=Q}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(G)for(let Q=0;Q<6;Q++)Ne(x.__webglFramebuffer[Q],A,Q);else A.texture.mipmaps.length>0?Ne(x.__webglFramebuffer[0],A,0):Ne(x.__webglFramebuffer,A,0);else if(G){x.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Q]),x.__webglDepthbuffer[Q]===void 0)x.__webglDepthbuffer[Q]=i.createRenderbuffer(),He(x.__webglDepthbuffer[Q],A,!1);else{let ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=x.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,pe)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),He(x.__webglDepthbuffer,A,!1);else{let ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(A,x,G){let Q=n.get(A);x!==void 0&&ce(Q.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ze(A)}function Je(A){let x=A.texture,G=n.get(A),Q=n.get(x);A.addEventListener("dispose",D),U(A);let ie=A.textures,pe=A.isWebGLCubeRenderTarget===!0,xe=ie.length>1;if(xe||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=x.version,a.memory.textures++),pe){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(x.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let j=0;j<x.mipmaps.length;j++)G.__webglFramebuffer[K][j]=i.createFramebuffer()}else G.__webglFramebuffer[K]=i.createFramebuffer()}else{if(x.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<x.mipmaps.length;K++)G.__webglFramebuffer[K]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(xe)for(let K=0,j=ie.length;K<j;K++){let fe=n.get(ie[K]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&_e(A)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<ie.length;K++){let j=ie[K];G.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let fe=r.convert(j.format,j.colorSpace),P=r.convert(j.type),ne=w(j.internalFormat,fe,P,j.normalized,j.colorSpace,A.isXRRenderTarget===!0),Z=rt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,ne,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,G.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),He(G.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,x);for(let K=0;K<6;K++)if(x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)ce(G.__webglFramebuffer[K][j],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else ce(G.__webglFramebuffer[K],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(x)?M(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let K=0,j=ie.length;K<j;K++){let fe=ie[K],P=n.get(fe),ne=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ne=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,P.__webglTexture),Ve(ne,fe),ce(G.__webglFramebuffer,A,fe,i.COLOR_ATTACHMENT0+K,ne,0),E(fe)&&M(ne)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,Q.__webglTexture),Ve(K,x),x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)ce(G.__webglFramebuffer[j],A,x,i.COLOR_ATTACHMENT0,K,j);else ce(G.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,K,0);E(x)?M(K):x.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Ze(A)}function I(A){let x=A.textures;for(let G=0,Q=x.length;G<Q;G++){let ie=x[G];if(E(ie)&&ie.mipmapsAutoUpdate===!0){let pe=T(A),xe=n.get(ie).__webglTexture;t.bindTexture(pe,xe),M(pe),t.unbindTexture()}}}let st=[];function Be(A){if(A.samples>0){if(_e(A)===!1){let x=A.textures,G=A.width,Q=A.height,ie=i.COLOR_BUFFER_BIT,pe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(A),K=x.length>1;if(K)for(let fe=0;fe<x.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let fe=0;fe<x.length;fe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[fe]);let P=n.get(x[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,G,Q,0,0,G,Q,ie,i.NEAREST),c===!0&&(st.length=0,st.push(i.COLOR_ATTACHMENT0+fe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&st.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let fe=0;fe<x.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,xe.__webglColorRenderbuffer[fe]);let P=n.get(x[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function rt(A){return Math.min(s.maxSamples,A.samples)}function _e(A){let x=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ut(A){let x=a.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function Ue(A,x){let G=A.colorSpace,Q=A.format,ie=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==ws&&G!==Yn&&(it.getTransfer(G)===ht?(Q!==_n||ie!==Jt)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",G)),x}function ke(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Re,this.resetTextureUnits=$,this.getTextureUnits=J,this.setTextureUnits=me,this.setTexture2D=se,this.setTexture2DArray=de,this.setTexture3D=Se,this.setTextureCube=ae,this.rebindTextures=ze,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=_e,this.dispose=O}function w5(i,e){function t(n,s=Yn){let r,a=it.getTransfer(s);if(n===Jt)return i.UNSIGNED_BYTE;if(n===R0)return i.UNSIGNED_SHORT_4_4_4_4;if(n===C0)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===To)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===So)return i.BYTE;if(n===bo)return i.SHORT;if(n===ls)return i.UNSIGNED_SHORT;if(n===w0)return i.INT;if(n===pn)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===Ao)return i.ALPHA;if(n===wo)return i.RGB;if(n===_n)return i.RGBA;if(n===Bn)return i.DEPTH_COMPONENT;if(n===qn)return i.DEPTH_STENCIL;if(n===Ro)return i.RED;if(n===P0)return i.RED_INTEGER;if(n===hi)return i.RG;if(n===I0)return i.RG_INTEGER;if(n===L0)return i.RGBA_INTEGER;if(n===er||n===tr||n===nr||n===ir)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===D0||n===N0||n===U0||n===F0)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===D0)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===N0)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===U0)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===F0)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===O0||n===B0||n===z0||n===k0||n===G0||n===sr||n===H0)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===O0||n===B0)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===z0)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===k0)return r.COMPRESSED_R11_EAC;if(n===G0)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sr)return r.COMPRESSED_RG11_EAC;if(n===H0)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===V0||n===W0||n===X0||n===q0||n===Y0||n===Z0||n===J0||n===$0||n===K0||n===Q0||n===j0||n===ea||n===ta||n===na)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===V0)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===W0)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===X0)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===q0)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Y0)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Z0)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===J0)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$0)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===K0)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Q0)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===j0)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ea)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ta)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===na)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ia||n===sa||n===ra)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ia)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ra)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===aa||n===oa||n===rr||n===la)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===la)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ci?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var R5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C5=`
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

}`,t4=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new En({vertexShader:R5,fragmentShader:C5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},n4=class extends Sn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,g=null,S=typeof XRWebGLBinding<"u",d=new t4,m={},v=t.getContextAttributes(),E=null,M=null,T=[],w=[],_=new Me,b=null,U=null,C=new Lt;C.viewport=new gt;let N=new Lt;N.viewport=new gt;let D=[C,N],z=new M0,R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let se=T[k];return se===void 0&&(se=new Qi,T[k]=se),se.getTargetRaySpace()},this.getControllerGrip=function(k){let se=T[k];return se===void 0&&(se=new Qi,T[k]=se),se.getGripSpace()},this.getHand=function(k){let se=T[k];return se===void 0&&(se=new Qi,T[k]=se),se.getHandSpace()};function X(k){let se=w.indexOf(k.inputSource);if(se===-1)return;let de=T[se];de!==void 0&&(de.update(k.inputSource,k.frame,l||a),de.dispatchEvent({type:k.type,data:k.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",ee);for(let k=0;k<T.length;k++){let se=w[k];se!==null&&(w[k]=null,T[k].disconnect(se))}R=null,O=null,d.reset();for(let k in m)delete m[k];if(e.setRenderTarget(E),p=null,u=null,f=null,s=null,M=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),U!==null){let k=U.camera;k.fov=U.fov,k.zoom=U.zoom,k.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Se=null,ae=null;v.depth&&(ae=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=v.stencil?qn:Bn,Se=v.stencil?Ci:pn);let Ae={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ae),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new jt(u.textureWidth,u.textureHeight,{format:_n,type:Jt,depthTexture:new Hn(u.textureWidth,u.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let de={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new jt(p.framebufferWidth,p.framebufferHeight,{format:_n,type:Jt,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Re.setContext(s),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ee(k){for(let se=0;se<k.removed.length;se++){let de=k.removed[se],Se=w.indexOf(de);Se>=0&&(w[Se]=null,T[Se].disconnect(de))}for(let se=0;se<k.added.length;se++){let de=k.added[se],Se=w.indexOf(de);if(Se===-1){for(let Ae=0;Ae<T.length;Ae++)if(Ae>=w.length){w.push(de),Se=Ae;break}else if(w[Ae]===null){w[Ae]=de,Se=Ae;break}if(Se===-1)break}let ae=T[Se];ae&&ae.connect(de)}}function q(k,se){se===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(se.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let se=k.near,de=k.far;d.texture!==null&&(d.depthNear>0&&(se=d.depthNear),d.depthFar>0&&(de=d.depthFar)),z.near=N.near=C.near=se,z.far=N.far=C.far=de,(R!==z.near||O!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),R=z.near,O=z.far),z.layers.mask=k.layers.mask|6,C.layers.mask=z.layers.mask&-5,N.layers.mask=z.layers.mask&-3;let Se=k.parent,ae=z.cameras;q(z,Se);for(let Ae=0;Ae<ae.length;Ae++)q(ae[Ae],Se);z.projectionMatrix.copy(C.projectionMatrix),z.projectionMatrixInverse.copy(C.projectionMatrixInverse),U===null&&k.isPerspectiveCamera&&(U={camera:k,fov:k.fov,zoom:k.zoom}),$(k,z,Se)};function $(k,se,de){de===null?k.matrix.copy(se.matrixWorld):(k.matrix.copy(de.matrixWorld),k.matrix.invert(),k.matrix.multiply(se.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(se.projectionMatrix),k.projectionMatrixInverse.copy(se.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=$i*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(k){c=k,u!==null&&(u.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(z)},this.getCameraTexture=function(k){return m[k]};let J=null;function me(k,se){if(h=se.getViewerPose(l||a),g=se,h!==null){let de=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Se=!1;de.length!==z.cameras.length&&(z.cameras.length=0,Se=!0);for(let Fe=0;Fe<de.length;Fe++){let Ve=de[Fe],We=null;if(p!==null)We=p.getViewport(Ve);else{let le=f.getViewSubImage(u,Ve);We=le.viewport,Fe===0&&(e.setRenderTargetTextures(M,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(M))}let te=D[Fe];te===void 0&&(te=new Lt,te.layers.enable(Fe),te.viewport=new gt,D[Fe]=te),te.matrix.fromArray(Ve.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Ve.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(We.x,We.y,We.width,We.height),Fe===0&&(z.matrix.copy(te.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Se===!0&&z.cameras.push(te)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=n.getBinding();let Fe=f.getDepthInformation(de[0]);Fe&&Fe.isValid&&Fe.texture&&d.init(Fe,s.renderState)}if(ae&&ae.includes("camera-access")&&S){e.state.unbindTexture(),f=n.getBinding();for(let Fe=0;Fe<de.length;Fe++){let Ve=de[Fe].camera;if(Ve){let We=m[Ve];We||(We=new Fs,m[Ve]=We);let te=f.getCameraImage(Ve);We.sourceTexture=te}}}}for(let de=0;de<T.length;de++){let Se=w[de],ae=T[de];Se!==null&&ae!==void 0&&ae.update(Se,se,l||a)}J&&J(k,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}let Re=new t9;Re.setAnimationLoop(me),this.setAnimationLoop=function(k){J=k},this.dispose=function(){}}},P5=new mt,u9=new Ye;u9.set(-1,0,0,0,1,0,0,0,1);function I5(i,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,Bo(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,v,E,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),f(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),u(d,m),m.isMeshPhysicalMaterial&&p(d,m,M)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),S(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&o(d,m)):m.isPointsMaterial?c(d,m,v,E):m.isSpriteMaterial?l(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Tt&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Tt&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let v=e.get(m),E=v.envMap,M=v.envMapRotation;E&&(d.envMap.value=E,d.envMapRotation.value.setFromMatrix4(P5.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(u9),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function c(d,m,v,E){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*v,d.scale.value=E*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function l(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function u(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,v){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Tt&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function S(d,m){let v=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L5(i,e,t,n){let s={},r={};function a(v,E){let M=E.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,E){let M=s[v.id];M===void 0&&(g(v),M=c(v),s[v.id]=M,v.addEventListener("dispose",d));let T=E.program;n.updateUBOMapping(v,T);let w=e.render.frame;r[v.id]!==w&&(l(v),r[v.id]=w)}function c(v){let E=i.createBuffer(),M=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(v){let E=s[v.id],M=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,_=M.length;w<_;w++){let b=M[w];if(Array.isArray(b))for(let U=0,C=b.length;U<C;U++)h(b[U],w,U,T);else h(b,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,M,T){if(u(v,E,M,T)===!0){let w=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let U=0;U<_.length;U++){let C=_[U],N=S(C,!0);f(C,v.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function f(v,E,M){typeof v=="number"||typeof v=="boolean"?E[M]=v:v.isMatrix3?(E[M]=v.elements[0],E[M+1]=v.elements[1],E[M+2]=v.elements[2],E[M+3]=0,E[M+4]=v.elements[3],E[M+5]=v.elements[4],E[M+6]=v.elements[5],E[M+7]=0,E[M+8]=v.elements[6],E[M+9]=v.elements[7],E[M+10]=v.elements[8],E[M+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-M),M):v.toArray(E,M)}function u(v,E,M,T){let w=v.value,_=E+"_"+M;if(Array.isArray(w)){T[_]===void 0&&(T[_]=[]);let b=T[_],U=!1;for(let C=0;C<w.length;C++)p(w[C],b,C)===!0&&(U=!0);return U}return p(w,T,_)}function p(v,E,M){if(E[M]===void 0)return typeof v=="number"||typeof v=="boolean"?E[M]=v:ArrayBuffer.isView(v)?E[M]=v.slice():E[M]=v.clone(),!0;{let T=E[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return E[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function g(v){let E=v.uniforms,M=0,T=16;for(let _=0,b=E.length;_<b;_++){let U=Array.isArray(E[_])?E[_]:[E[_]];for(let C=0,N=U.length;C<N;C++){let D=U[C],z=Array.isArray(D.value)?D.value:[D.value],R=Array.isArray(E[_])||Array.isArray(D.value),O=M;for(let B=0,ee=z.length;B<ee;B++){let q=z[B],$=S(q,R),J=M%T,me=J%$.boundary,Re=J+me;M+=me,Re!==0&&T-Re<$.storage&&(M+=T-Re),B===0&&(O=M),M+=$.storage}let X=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new X((M-O)/Float32Array.BYTES_PER_ELEMENT),D.__offset=O}}let w=M%T;return w>0&&(M+=T-w),v.__size=M,v.__cache={},this}function S(v,E){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(v){let E=v.target;E.removeEventListener("dispose",d),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var D5=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),An=null;function N5(){return An===null&&(An=new jr(D5,16,16,hi,gn),An.name="DFG_LUT",An.minFilter=Xt,An.magFilter=Xt,An.wrapS=Mn,An.wrapT=Mn,An.generateMipmaps=!1,An.needsUpdate=!0),An}var da=class{constructor(e={}){let{canvas:t=y1(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Jt}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let S=p,d=new Set([L0,I0,P0]),m=new Set([Jt,pn,ls,Ci,R0,C0]),v=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,w=null,_=[],b=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,D=null,z=null,R=null,O=null;this._outputColorSpace=Vt;let X=0,B=0,ee=null,q=-1,$=null,J=new gt,me=new gt,Re=null,k=new qe(0),se=0,de=t.width,Se=t.height,ae=1,Ae=null,Qe=null,Fe=new gt(0,0,de,Se),Ve=new gt(0,0,de,Se),We=!1,te=new ii,le=new e0,oe=!1,be=!1,ce=new mt,He=new F,Ne=new gt,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function Je(){return ee===null?ae:1}let I=n;function st(y,L){return t.getContext(y,L)}let Be,rt,_e,ut,Ue,ke,A,x,G,Q,ie,pe,xe,K,j,fe,P,ne,Z,ge,he,H,ue;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),I===null){let L="webgl2";if(I=st(L,y),I===null)throw st(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(y){throw t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Xe("WebGLRenderer: "+y.message),y}function Pe(){Be=new X2(I),Be.init(),he=new w5(I,Be),rt=new N2(I,Be,e,he),_e=new T5(I,Be),rt.reversedDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),z=I.createFramebuffer(),R=I.createFramebuffer(),O=I.createFramebuffer(),ut=new Z2(I),Ue=new u5,ke=new A5(I,Be,_e,Ue,rt,he,ut),A=new W2(C),x=new $l(I),H=new L2(I,x),G=new q2(I,x,ut,H),Q=new $2(I,G,x,H,ut),ne=new J2(I,rt,ke),j=new U2(Ue),ie=new h5(C,A,Be,rt,H,j),pe=new I5(C,Ue),xe=new f5,K=new v5(Be),P=new I2(C,A,_e,Q,g,c),fe=new E5(C,Q,rt),ue=new L5(I,ut,rt,_e),Z=new D2(I,Be,ut),ge=new Y2(I,Be,ut),ut.programs=ie.programs,C.capabilities=rt,C.extensions=Be,C.properties=Ue,C.renderLists=xe,C.shadowMap=fe,C.state=_e,C.info=ut}S!==Jt&&(U=new Q2(S,t.width,t.height,o,s,r));let re=new n4(C,I);this.xr=re,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let y=Be.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Be.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(y){y!==void 0&&(ae=y,this.setSize(de,Se,!1))},this.getSize=function(y){return y.set(de,Se)},this.setSize=function(y,L,Y=!0){if(re.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}de=y,Se=L,t.width=Math.floor(y*ae),t.height=Math.floor(L*ae),Y===!0&&(t.style.width=y+"px",t.style.height=L+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,y,L)},this.getDrawingBufferSize=function(y){return y.set(de*ae,Se*ae).floor()},this.setDrawingBufferSize=function(y,L,Y){de=y,Se=L,ae=Y,t.width=Math.floor(y*Y),t.height=Math.floor(L*Y),this.setViewport(0,0,y,L)},this.setEffects=function(y){if(S===Jt){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let L=0;L<y.length;L++)if(y[L].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(J)},this.getViewport=function(y){return y.copy(Fe)},this.setViewport=function(y,L,Y,V){y.isVector4?Fe.set(y.x,y.y,y.z,y.w):Fe.set(y,L,Y,V),_e.viewport(J.copy(Fe).multiplyScalar(Je()).round())},this.getScissor=function(y){return y.copy(Ve)},this.setScissor=function(y,L,Y,V){y.isVector4?Ve.set(y.x,y.y,y.z,y.w):Ve.set(y,L,Y,V),_e.scissor(me.copy(Ve).multiplyScalar(Je()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(y){_e.setScissorTest(We=y)},this.setOpaqueSort=function(y){Ae=y},this.setTransparentSort=function(y){Qe=y},this.getClearColor=function(y){return y.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(y=!0,L=!0,Y=!0){let V=0;if(y){let W=!1;if(ee!==null){let ye=ee.texture.format;W=d.has(ye)}if(W){let ye=ee.texture.type,Ie=m.has(ye),ve=P.getClearColor(),we=P.getClearAlpha(),Oe=ve.r,$e=ve.g,tt=ve.b;Ie?(v[0]=Oe,v[1]=$e,v[2]=tt,v[3]=we,I.clearBufferuiv(I.COLOR,0,v)):(E[0]=Oe,E[1]=$e,E[2]=tt,E[3]=we,I.clearBufferiv(I.COLOR,0,E))}else V|=I.COLOR_BUFFER_BIT}L&&(V|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),D=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),P.dispose(),xe.dispose(),K.dispose(),ke.dispose(),Ue.dispose(),A.dispose(),Q.dispose(),G.dispose(),H.dispose(),ue.dispose(),ie.dispose(),re.dispose(),re.removeEventListener("sessionstart",fr),re.removeEventListener("sessionend",di),rn.stop()};function Ce(y){y.preventDefault(),Do("WebGLRenderer: Context Lost."),N=!0}function Ke(){Do("WebGLRenderer: Context Restored."),N=!1;let y=ut.autoReset,L=fe.enabled,Y=fe.autoUpdate,V=fe.needsUpdate,W=fe.type;Pe(),ut.autoReset=y,fe.enabled=L,fe.autoUpdate=Y,fe.needsUpdate=V,fe.type=W}function Ee(y){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ot(y){let L=y.target;L.removeEventListener("dispose",ot),yt(L)}function yt(y){vn(y),Ue.remove(y)}function vn(y){let L=Ue.get(y).programs;L!==void 0&&(L.forEach(function(Y){ie.releaseProgram(Y)}),y.isShaderMaterial&&ie.releaseShaderCache(y))}this.renderBufferDirect=function(y,L,Y,V,W,ye){L===null&&(L=Ze);let Ie=W.isMesh&&W.matrixWorld.determinantAffine()<0,ve=gs(y,L,Y,V,W);_e.setMaterial(V,Ie);let we=Y.index,Oe=1;if(V.wireframe===!0){if(we=G.getWireframeAttribute(Y),we===void 0)return;Oe=2}let $e=Y.drawRange,tt=Y.attributes.position,Le=$e.start*Oe,nt=($e.start+$e.count)*Oe;ye!==null&&(Le=Math.max(Le,ye.start*Oe),nt=Math.min(nt,(ye.start+ye.count)*Oe)),we!==null?(Le=Math.max(Le,0),nt=Math.min(nt,we.count)):tt!=null&&(Le=Math.max(Le,0),nt=Math.min(nt,tt.count));let bt=nt-Le;if(bt<0||bt===1/0)return;H.setup(W,V,ve,Y,we);let xt,pt=Z;if(we!==null&&(xt=x.get(we),pt=ge,pt.setIndex(xt)),W.isMesh)V.wireframe===!0?(_e.setLineWidth(V.wireframeLinewidth*Je()),pt.setMode(I.LINES)):pt.setMode(I.TRIANGLES);else if(W.isLine){let Ut=V.linewidth;Ut===void 0&&(Ut=1),_e.setLineWidth(Ut*Je()),W.isLineSegments?pt.setMode(I.LINES):W.isLineLoop?pt.setMode(I.LINE_LOOP):pt.setMode(I.LINE_STRIP)}else W.isPoints?pt.setMode(I.POINTS):W.isSprite&&pt.setMode(I.TRIANGLES);if(W.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))pt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ut=W._multiDrawStarts,De=W._multiDrawCounts,Ht=W._multiDrawCount,lt=we?x.get(we).bytesPerElement:1,gi=Ue.get(V).currentProgram.getUniforms();for(let Ft=0;Ft<Ht;Ft++)gi.setValue(I,"_gl_DrawID",Ft),pt.render(Ut[Ft]/lt,De[Ft])}else if(W.isInstancedMesh)pt.renderInstances(Le,bt,W.count);else if(Y.isInstancedBufferGeometry){let Ut=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,De=Math.min(Y.instanceCount,Ut);pt.renderInstances(Le,bt,De)}else pt.render(Le,bt)};function dr(y,L,Y,V){D!==null&&y.isNodeMaterial&&D.setObject(V,y),oe===!0&&j.setState(y,Y,!1),y.transparent===!0&&y.side===kt&&y.forceSinglePass===!1?(y.side=Tt,y.needsUpdate=!0,pi(y,L,V),y.side=ci,y.needsUpdate=!0,pi(y,L,V),y.side=kt):pi(y,L,V)}this.compile=function(y,L,Y=null){Y===null&&(Y=y),D!==null&&D.renderStart(y,L,Y),w=K.get(Y),w.init(L),b.push(w),Y.traverseVisible(function(W){W.isLight&&W.layers.test(L.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),y!==Y&&y.traverseVisible(function(W){W.isLight&&W.layers.test(L.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),be=this.localClippingEnabled,oe=j.init(this.clippingPlanes,be),oe===!0&&j.setGlobalState(this.clippingPlanes,L),D!==null&&fe.render(w.state.shadowsArray,Y,L);let V=new Set;return y.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ye=W.material;if(ye)if(Array.isArray(ye))for(let Ie=0;Ie<ye.length;Ie++){let ve=ye[Ie];dr(ve,Y,L,W),V.add(ve)}else dr(ye,Y,L,W),V.add(ye)}),w=b.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(y,L,Y=null){let V=this.compile(y,L,Y);return new Promise(W=>{function ye(){if(V.forEach(function(Ie){let we=Ue.get(Ie).currentProgram;(we===void 0||we.isReady())&&V.delete(Ie)}),V.size===0){W(y);return}setTimeout(ye,10)}Be.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let fs=null;function ba(y){fs&&fs(y)}function fr(){rn.stop()}function di(){rn.start()}let rn=new t9;rn.setAnimationLoop(ba),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(y){fs=y,re.setAnimationLoop(y),y===null?rn.stop():rn.start()},re.addEventListener("sessionstart",fr),re.addEventListener("sessionend",di),this.render=function(y,L){if(L!==void 0&&L.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;D!==null&&D.renderStart(y,L);let Y=re.enabled===!0&&re.isPresenting===!0,V=U!==null&&(ee===null||Y)&&U.begin(C,ee);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(L),L=re.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,L,ee),w=K.get(y,b.length),w.init(L),w.state.textureUnits=ke.getTextureUnits(),b.push(w),ce.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?le.setFromArrayCamera(L):te.setFromProjectionMatrix(ce,on,L.reversedDepth),be=this.localClippingEnabled,oe=j.init(this.clippingPlanes,be),T=xe.get(y,_.length),T.init(),_.push(T),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Ie=C.xr.getDepthSensingMesh();Ie!==null&&ct(Ie,L,-1/0,C.sortObjects)}ct(y,L,0,C.sortObjects),T.finish(),D!==null&&D.updateLights(w.state.lightsArray),C.sortObjects===!0&&T.sort(Ae,Qe),ze=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,ze&&P.addToRenderList(T,y),this.info.autoReset===!0&&this.info.reset(),oe===!0&&j.beginShadows();let W=w.state.shadowsArray;if(fe.render(W,y,L),oe===!0&&j.endShadows(),(V&&U.hasRenderPass())===!1){let Ie=T.opaque,ve=T.transmissive;if(w.setupLights(),L.isArrayCamera){let we=L.cameras;if(ve.length>0)for(let Oe=0,$e=we.length;Oe<$e;Oe++){let tt=we[Oe];ps(Ie,ve,y,tt)}ze&&P.render(y);for(let Oe=0,$e=we.length;Oe<$e;Oe++){let tt=we[Oe];Cn(T,y,tt,tt.viewport)}}else ve.length>0&&ps(Ie,ve,y,L),ze&&P.render(y),Cn(T,y,L)}ee!==null&&B===0&&(ke.updateMultisampleRenderTarget(ee),ke.updateRenderTargetMipmap(ee)),V&&U.end(C),y.isScene===!0&&y.onAfterRender(C,y,L),H.resetDefaultState(),q=-1,$=null,b.pop(),b.length>0?(w=b[b.length-1],ke.setTextureUnits(w.state.textureUnits),oe===!0&&j.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,D!==null&&D.renderEnd()};function ct(y,L,Y,V){if(y.visible===!1)return;if(y.layers.test(L.layers)){if(y.isGroup)Y=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(L);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){let Ie=L.isArrayCamera?le:te;if(!y.frustumCulled||y.intersectsFrustum(Ie)){V&&Ne.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ce);let ve=Q.update(y),we=y.material;we.visible&&T.push(y,ve,we,Y,Ne.z,null,L)}}else if(y.isMesh||y.isLine||y.isPoints){let Ie=L.isArrayCamera?le:te;if(!y.frustumCulled||y.intersectsFrustum(Ie)){let ve=Q.update(y),we=y.material;if(V&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ne.copy(y.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ne.copy(ve.boundingSphere.center)),Ne.applyMatrix4(y.matrixWorld).applyMatrix4(ce)),Array.isArray(we)){let Oe=ve.groups;for(let $e=0,tt=Oe.length;$e<tt;$e++){let Le=Oe[$e],nt=we[Le.materialIndex];nt&&nt.visible&&T.push(y,ve,nt,Y,Ne.z,Le,L)}}else we.visible&&T.push(y,ve,we,Y,Ne.z,null,L)}}}let ye=y.children;for(let Ie=0,ve=ye.length;Ie<ve;Ie++)ct(ye[Ie],L,Y,V)}function Cn(y,L,Y,V){let{opaque:W,transmissive:ye,transparent:Ie}=y;w.setupLightsView(Y),oe===!0&&j.setGlobalState(C.clippingPlanes,Y),V&&_e.viewport(J.copy(V)),W.length>0&&fi(W,L,Y),ye.length>0&&fi(ye,L,Y),Ie.length>0&&fi(Ie,L,Y),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function ps(y,L,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let Le=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new jt(1,1,{generateMipmaps:!0,type:Le?gn:Jt,minFilter:Xn,samples:Math.max(4,rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let ye=w.state.transmissionRenderTarget[V.id],Ie=V.viewport||J;ye.setSize(Ie.z*C.transmissionResolutionScale,Ie.w*C.transmissionResolutionScale);let ve=C.getRenderTarget(),we=C.getActiveCubeFace(),Oe=C.getActiveMipmapLevel();C.setRenderTarget(ye),C.getClearColor(k),se=C.getClearAlpha(),se<1&&C.setClearColor(16777215,.5),C.clear(),ze&&P.render(Y);let $e=C.toneMapping;C.toneMapping=Tn;let tt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),oe===!0&&j.setGlobalState(C.clippingPlanes,V),fi(y,Y,V),ke.updateMultisampleRenderTarget(ye),ke.updateRenderTargetMipmap(ye),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let nt=0,bt=L.length;nt<bt;nt++){let xt=L[nt],{object:pt,geometry:Ut,material:De,group:Ht}=xt;if(De.side===kt&&pt.layers.test(V.layers)){let lt=De.side;De.side=Tt,De.needsUpdate=!0,Yt(pt,Y,V,Ut,De,Ht),De.side=lt,De.needsUpdate=!0,Le=!0}}Le===!0&&(ke.updateMultisampleRenderTarget(ye),ke.updateRenderTargetMipmap(ye))}C.setRenderTarget(ve,we,Oe),C.setClearColor(k,se),tt!==void 0&&(V.viewport=tt),C.toneMapping=$e}function fi(y,L,Y){let V=L.isScene===!0?L.overrideMaterial:null;for(let W=0,ye=y.length;W<ye;W++){let Ie=y[W],{object:ve,geometry:we,group:Oe}=Ie,$e=Ie.material;$e.allowOverride===!0&&V!==null&&($e=V),ve.layers.test(Y.layers)&&Yt(ve,L,Y,we,$e,Oe)}}function Yt(y,L,Y,V,W,ye){D!==null&&W.isNodeMaterial&&D.setObject(y,W),y.onBeforeRender(C,L,Y,V,W,ye),y.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),W.onBeforeRender(C,L,Y,V,y,ye),W.transparent===!0&&W.side===kt&&W.forceSinglePass===!1?(W.side=Tt,W.needsUpdate=!0,C.renderBufferDirect(Y,L,V,W,y,ye),W.side=ci,W.needsUpdate=!0,C.renderBufferDirect(Y,L,V,W,y,ye),W.side=kt):C.renderBufferDirect(Y,L,V,W,y,ye),y.onAfterRender(C,L,Y,V,W,ye)}function ms(y){let L=0;for(let Y of y)Y.texture!==null&&L++;return L}function pi(y,L,Y){L.isScene!==!0&&(L=Ze);let V=Ue.get(y),W=w.state.lights,ye=w.state.shadowsArray,Ie=W.state.version,ve=ie.getParameters(y,W.state,ye,L,Y,w.state.lightProbeGridArray),we=ie.getProgramCacheKey(ve),Oe=V.programs;V.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,V.fog=L.fog;let $e=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;V.envMap=A.get(y.envMap||V.environment,$e),V.envMapRotation=V.environment!==null&&y.envMap===null?L.environmentRotation:y.envMapRotation,Oe===void 0&&(y.addEventListener("dispose",ot),Oe=new Map,V.programs=Oe,V.programVariants=new Map);let tt=Oe.get(we);if(tt!==void 0){if(V.currentProgram===tt&&V.lightsStateVersion===Ie)return Li(y,ve),tt}else ve.uniforms=ie.getUniforms(y),D!==null&&y.isNodeMaterial&&D.build(y,Y,ve),y.onBeforeCompile(ve,C),tt=ie.acquireProgram(ve,we),Oe.set(we,tt),V.uniforms=ve.uniforms;let Le=V.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Le.clippingPlanes=j.uniform),Li(y,ve),V.needsLights=w9(y),V.lightsStateVersion=Ie,V.needsLights&&(Le.ambientLightColor.value=W.state.ambient,Le.lightProbe.value=W.state.probe,Le.sunLights.value=W.state.sun,Le.sunLightShadows.value=W.state.sunShadow,Le.directionalLights.value=W.state.directional,Le.directionalLightShadows.value=W.state.directionalShadow,Le.spotLights.value=W.state.spot,Le.spotLightShadows.value=W.state.spotShadow,Le.rectAreaLights.value=W.state.rectArea,Le.ltc_1.value=W.state.rectAreaLTC1,Le.ltc_2.value=W.state.rectAreaLTC2,Le.pointLights.value=W.state.point,Le.pointLightShadows.value=W.state.pointShadow,Le.hemisphereLights.value=W.state.hemi,Le.sunShadowMatrix.value=W.state.sunShadowMatrix,Le.sunShadowCascade.value=W.state.sunShadowCascade,Le.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Le.spotLightMatrix.value=W.state.spotLightMatrix,Le.spotLightMap.value=W.state.spotLightMap,Le.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=ms(w.state.lightProbeGridArray),V.currentProgram=tt,V.uniformsList=null,tt}function Ea(y,L,Y,V,W){let ye=Ue.get(y),Ie=ye.currentProgram.id+","+V+","+W,ve=ye.programVariants.get(Ie);return ve===void 0?(ve=pi(y,L,Y),ye.programVariants.set(Ie,ve)):(ye.currentProgram=ve,ye.uniformsList=null,ye.outputColorSpace=V,ye.toneMapping=W),ve}function mi(y){if(y.uniformsList===null){let L=y.currentProgram.getUniforms();y.uniformsList=cs.seqWithValue(L.seq,y.uniforms)}return y.uniformsList}function Li(y,L){let Y=Ue.get(y);Y.outputColorSpace=L.outputColorSpace,Y.batching=L.batching,Y.batchingColor=L.batchingColor,Y.instancing=L.instancing,Y.instancingColor=L.instancingColor,Y.instancingMorph=L.instancingMorph,Y.skinning=L.skinning,Y.morphTargets=L.morphTargets,Y.morphNormals=L.morphNormals,Y.morphColors=L.morphColors,Y.morphTargetsCount=L.morphTargetsCount,Y.numClippingPlanes=L.numClippingPlanes,Y.numIntersection=L.numClipIntersection,Y.vertexAlphas=L.vertexAlphas,Y.vertexTangents=L.vertexTangents,Y.toneMapping=L.toneMapping}function gs(y,L,Y,V,W){L.isScene!==!0&&(L=Ze),ke.resetTextureUnits();let ye=L.fog,Ie=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?L.environment:null,ve=ee===null?C.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:it.workingColorSpace,we=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Oe=A.get(V.envMap||Ie,we),$e=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,tt=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Le=!!Y.morphAttributes.position,nt=!!Y.morphAttributes.normal,bt=!!Y.morphAttributes.color,xt=Tn;V.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(xt=C.toneMapping);let pt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ut=pt!==void 0?pt.length:0,De=Ue.get(V),Ht=w.state.lights;if(oe===!0&&(be===!0||y!==$)){let Mt=y===$&&V.id===q;j.setState(V,y,Mt)}let lt=!1,gi=!1;V.version===De.__version?De.needsLights&&De.lightsStateVersion!==Ht.state.version||W.isBatchedMesh&&De.batching===!1||!W.isBatchedMesh&&De.batching===!0||W.isBatchedMesh&&De.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&De.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&De.instancing===!1||!W.isInstancedMesh&&De.instancing===!0||W.isSkinnedMesh&&De.skinning===!1||!W.isSkinnedMesh&&De.skinning===!0||W.isInstancedMesh&&De.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&De.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&De.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&De.instancingMorph===!1&&W.morphTexture!==null||De.envMap!==Oe||V.fog===!0&&De.fog!==ye||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==j.numPlanes||De.numIntersection!==j.numIntersection)||De.vertexAlphas!==$e||De.vertexTangents!==tt||De.morphTargets!==Le||De.morphNormals!==nt||De.morphColors!==bt||De.morphTargetsCount!==Ut||De.numLightProbeGrids!==ms(w.state.lightProbeGridArray)?lt=!0:(De.outputColorSpace!==ve||De.toneMapping!==xt)&&(gi=!0):(lt=!0,De.__version=V.version);let Ft=De.currentProgram;(lt===!0||gi===!0)&&(Ft=gi===!0?Ea(V,L,W,ve,xt):pi(V,L,W),D&&V.isNodeMaterial&&D.onUpdateProgram(V,Ft,De));let pr=!1,Jn=!1,_i=!1,at=Ft.getUniforms(),It=De.uniforms;if(_e.useProgram(Ft.program)&&(pr=!0,Jn=!0,_i=!0),V.id!==q&&(q=V.id,Jn=!0),pr||$!==y){_e.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),at.setValue(I,"projectionMatrix",y.projectionMatrix),at.setValue(I,"viewMatrix",y.matrixWorldInverse);let Rt=at.map.cameraPosition;Rt!==void 0&&Rt.setValue(I,He.setFromMatrixPosition(y.matrixWorld)),rt.logarithmicDepthBuffer&&at.setValue(I,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&at.setValue(I,"isOrthographic",y.isOrthographicCamera===!0),$!==y&&($=y,Jn=!0,_i=!0)}if(De.needsLights&&(Ht.state.sunShadowMap.length>0&&at.setValue(I,"sunShadowMap",Ht.state.sunShadowMap,ke),Ht.state.directionalShadowMap.length>0&&at.setValue(I,"directionalShadowMap",Ht.state.directionalShadowMap,ke),Ht.state.spotShadowMap.length>0&&at.setValue(I,"spotShadowMap",Ht.state.spotShadowMap,ke),Ht.state.pointShadowMap.length>0&&at.setValue(I,"pointShadowMap",Ht.state.pointShadowMap,ke)),W.isSkinnedMesh){at.setOptional(I,W,"bindMatrix"),at.setOptional(I,W,"bindMatrixInverse");let Mt=W.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),at.setValue(I,"boneTexture",Mt.boneTexture,ke))}W.isBatchedMesh&&(at.setOptional(I,W,"batchingTexture"),at.setValue(I,"batchingTexture",W._matricesTexture,ke),at.setOptional(I,W,"batchingIdTexture"),at.setValue(I,"batchingIdTexture",W._indirectTexture,ke),at.setOptional(I,W,"batchingColorTexture"),W._colorsTexture!==null&&at.setValue(I,"batchingColorTexture",W._colorsTexture,ke));let ln=Y.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&ne.update(W,Y,Ft),(Jn||De.receiveShadow!==W.receiveShadow)&&(De.receiveShadow=W.receiveShadow,at.setValue(I,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&L.environment!==null&&(It.envMapIntensity.value=L.environmentIntensity),It.dfgLUT!==void 0&&(It.dfgLUT.value=N5()),Jn){if(at.setValue(I,"toneMappingExposure",C.toneMappingExposure),De.needsLights&&A9(It,_i),ye&&V.fog===!0&&pe.refreshFogUniforms(It,ye),pe.refreshMaterialUniforms(It,V,ae,Se,w.state.transmissionRenderTarget[y.id]),De.needsLights&&De.numLightProbeGrids>0){let Mt=M,Rt=0;for(let Pn of w.state.lightProbeGridArray)Pn.texture!==null&&(Mt.textures[Rt]=Pn.texture,Mt.min[Rt]=Pn.boundingBox.min,Mt.max[Rt]=Pn.boundingBox.max,Mt.resolution[Rt]=Pn.resolution,Rt++);for(let Pn in Mt)Mt[Pn].length=Rt;It.probesSH.value=Mt.textures,It.probesMin.value=Mt.min,It.probesMax.value=Mt.max,It.probesResolution.value=Mt.resolution}cs.upload(I,mi(De),It,ke)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(cs.upload(I,mi(De),It,ke),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&at.setValue(I,"center",W.center),at.setValue(I,"modelViewMatrix",W.modelViewMatrix),at.setValue(I,"normalMatrix",W.normalMatrix),at.setValue(I,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Mt=V.uniformsGroups;for(let Rt=0,Pn=Mt.length;Rt<Pn;Rt++){let u4=Mt[Rt];ue.update(u4,Ft),ue.bind(u4,Ft)}}return Ft}function A9(y,L){y.ambientLightColor.needsUpdate=L,y.lightProbe.needsUpdate=L,y.sunLights.needsUpdate=L,y.sunLightShadows.needsUpdate=L,y.directionalLights.needsUpdate=L,y.directionalLightShadows.needsUpdate=L,y.pointLights.needsUpdate=L,y.pointLightShadows.needsUpdate=L,y.spotLights.needsUpdate=L,y.spotLightShadows.needsUpdate=L,y.rectAreaLights.needsUpdate=L,y.hemisphereLights.needsUpdate=L}function w9(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(y,L,Y){let V=Ue.get(y);V.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ue.get(y.texture).__webglTexture=L,Ue.get(y.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,L){let Y=Ue.get(y);Y.__webglFramebuffer=L,Y.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(y,L=0,Y=0){ee=y,X=L,B=Y;let V=null,W=!1,ye=!1;if(y){let ve=Ue.get(y);if(ve.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(I.FRAMEBUFFER,ve.__webglFramebuffer),J.copy(y.viewport),me.copy(y.scissor),Re=y.scissorTest,_e.viewport(J),_e.scissor(me),_e.setScissorTest(Re),q=-1;return}else if(ve.__webglFramebuffer===void 0)ke.setupRenderTarget(y);else if(ve.__hasExternalTextures)ke.rebindTextures(y,Ue.get(y.texture).__webglTexture,Ue.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let $e=y.depthTexture;if(ve.__boundDepthTexture!==$e){if($e!==null&&Ue.has($e)&&(y.width!==$e.image.width||y.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(y)}}let we=y.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ye=!0);let Oe=Ue.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Oe[L])?V=Oe[L][Y]:V=Oe[L],W=!0):y.samples>0&&ke.useMultisampledRTT(y)===!1?V=Ue.get(y).__webglMultisampledFramebuffer:Array.isArray(Oe)?V=Oe[Y]:V=Oe,J.copy(y.viewport),me.copy(y.scissor),Re=y.scissorTest}else J.copy(Fe).multiplyScalar(ae).floor(),me.copy(Ve).multiplyScalar(ae).floor(),Re=We;if(Y!==0&&(V=z),_e.bindFramebuffer(I.FRAMEBUFFER,V)&&_e.drawBuffers(y,V),_e.viewport(J),_e.scissor(me),_e.setScissorTest(Re),W){let ve=Ue.get(y.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+L,ve.__webglTexture,Y)}else if(ye){let ve=L;for(let we=0;we<y.textures.length;we++){let Oe=Ue.get(y.textures[we]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+we,Oe.__webglTexture,Y,ve)}}else if(y!==null&&Y!==0){let ve=Ue.get(y.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ve.__webglTexture,Y)}q=-1};function h4(y){let L=Ue.get(y);return(L.__readFormat!==y.format||L.__readType!==y.type)&&(L.__readFormat=y.format,L.__readType=y.type,L.__formatReadable=rt.textureFormatReadable(y.format),L.__typeReadable=rt.textureTypeReadable(y.type)),L}this.readRenderTargetPixels=function(y,L,Y,V,W,ye,Ie,ve=0){if(!(y&&y.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ue.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ie!==void 0&&(we=we[Ie],Array.isArray(we)&&(we=we[0])),we){_e.bindFramebuffer(I.FRAMEBUFFER,we);try{let Oe=y.textures[ve],$e=Oe.format,tt=Oe.type;y.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ve);let Le=h4(Oe);if(Le.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=y.width-V&&Y>=0&&Y<=y.height-W&&I.readPixels(L,Y,V,W,he.convert($e),he.convert(tt),ye)}finally{let Oe=ee!==null?Ue.get(ee).__webglFramebuffer:null;_e.bindFramebuffer(I.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(y,L,Y,V,W,ye,Ie,ve=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ue.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ie!==void 0&&(we=we[Ie],Array.isArray(we)&&(we=we[0])),we)if(L>=0&&L<=y.width-V&&Y>=0&&Y<=y.height-W){_e.bindFramebuffer(I.FRAMEBUFFER,we);let Oe=y.textures[ve],$e=Oe.format,tt=Oe.type;y.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ve);let Le=h4(Oe);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.bufferData(I.PIXEL_PACK_BUFFER,ye.byteLength,I.STREAM_READ),I.readPixels(L,Y,V,W,he.convert($e),he.convert(tt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let bt=ee!==null?Ue.get(ee).__webglFramebuffer:null;_e.bindFramebuffer(I.FRAMEBUFFER,bt);let xt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await S1(I,xt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ye),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(nt),I.deleteSync(xt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,L=null,Y=0){let V=Math.pow(2,-Y),W=Math.floor(y.image.width*V),ye=Math.floor(y.image.height*V),Ie=L!==null?L.x:0,ve=L!==null?L.y:0;ke.setTexture2D(y,0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,Ie,ve,W,ye),_e.unbindTexture()},this.copyTextureToTexture=function(y,L,Y=null,V=null,W=0,ye=0){let Ie,ve,we,Oe,$e,tt,Le,nt,bt,xt=y.isCompressedTexture?y.mipmaps[ye]:y.image;if(Y!==null)Ie=Y.max.x-Y.min.x,ve=Y.max.y-Y.min.y,we=Y.isBox3?Y.max.z-Y.min.z:1,Oe=Y.min.x,$e=Y.min.y,tt=Y.isBox3?Y.min.z:0;else{let at=Math.pow(2,-W);Ie=Math.floor(xt.width*at),ve=Math.floor(xt.height*at),y.isDataArrayTexture?we=xt.depth:y.isData3DTexture?we=Math.floor(xt.depth*at):we=1,Oe=0,$e=0,tt=0}V!==null?(Le=V.x,nt=V.y,bt=V.z):(Le=0,nt=0,bt=0);let pt=he.convert(L.format),Ut=he.convert(L.type),De;L.isData3DTexture?(ke.setTexture3D(L,0),De=I.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(ke.setTexture2DArray(L,0),De=I.TEXTURE_2D_ARRAY):(ke.setTexture2D(L,0),De=I.TEXTURE_2D),_e.activeTexture(I.TEXTURE0),_e.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,L.flipY),_e.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),_e.pixelStorei(I.UNPACK_ALIGNMENT,L.unpackAlignment);let Ht=_e.getParameter(I.UNPACK_ROW_LENGTH),lt=_e.getParameter(I.UNPACK_IMAGE_HEIGHT),gi=_e.getParameter(I.UNPACK_SKIP_PIXELS),Ft=_e.getParameter(I.UNPACK_SKIP_ROWS),pr=_e.getParameter(I.UNPACK_SKIP_IMAGES);_e.pixelStorei(I.UNPACK_ROW_LENGTH,xt.width),_e.pixelStorei(I.UNPACK_IMAGE_HEIGHT,xt.height),_e.pixelStorei(I.UNPACK_SKIP_PIXELS,Oe),_e.pixelStorei(I.UNPACK_SKIP_ROWS,$e),_e.pixelStorei(I.UNPACK_SKIP_IMAGES,tt);let Jn=y.isDataArrayTexture||y.isData3DTexture,_i=L.isDataArrayTexture||L.isData3DTexture;if(y.isDepthTexture){let at=Ue.get(y),It=Ue.get(L),ln=Ue.get(at.__renderTarget),Mt=Ue.get(It.__renderTarget);_e.bindFramebuffer(I.READ_FRAMEBUFFER,ln.__webglFramebuffer),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Rt=0;Rt<we;Rt++)Jn&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ue.get(y).__webglTexture,W,tt+Rt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ue.get(L).__webglTexture,ye,bt+Rt)),I.blitFramebuffer(Oe,$e,Oe+Ie,$e+ve,Le,nt,Le+Ie,nt+ve,I.DEPTH_BUFFER_BIT,I.NEAREST);_e.bindFramebuffer(I.READ_FRAMEBUFFER,null),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(W!==0||y.isRenderTargetTexture||Ue.has(y)){let at=Ue.get(y),It=Ue.get(L);_e.bindFramebuffer(I.READ_FRAMEBUFFER,R),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,O);for(let ln=0;ln<we;ln++)Jn?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,at.__webglTexture,W,tt+ln):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,at.__webglTexture,W),_i?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,It.__webglTexture,ye,bt+ln):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,It.__webglTexture,ye),W!==0?I.blitFramebuffer(Oe,$e,Oe+Ie,$e+ve,Le,nt,Le+Ie,nt+ve,I.COLOR_BUFFER_BIT,I.NEAREST):_i?I.copyTexSubImage3D(De,ye,Le,nt,bt+ln,Oe,$e,Ie,ve):I.copyTexSubImage2D(De,ye,Le,nt,Oe,$e,Ie,ve);_e.bindFramebuffer(I.READ_FRAMEBUFFER,null),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else _i?y.isDataTexture||y.isData3DTexture?I.texSubImage3D(De,ye,Le,nt,bt,Ie,ve,we,pt,Ut,xt.data):L.isCompressedArrayTexture?I.compressedTexSubImage3D(De,ye,Le,nt,bt,Ie,ve,we,pt,xt.data):I.texSubImage3D(De,ye,Le,nt,bt,Ie,ve,we,pt,Ut,xt):y.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ye,Le,nt,Ie,ve,pt,Ut,xt.data):y.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ye,Le,nt,xt.width,xt.height,pt,xt.data):I.texSubImage2D(I.TEXTURE_2D,ye,Le,nt,Ie,ve,pt,Ut,xt);_e.pixelStorei(I.UNPACK_ROW_LENGTH,Ht),_e.pixelStorei(I.UNPACK_IMAGE_HEIGHT,lt),_e.pixelStorei(I.UNPACK_SKIP_PIXELS,gi),_e.pixelStorei(I.UNPACK_SKIP_ROWS,Ft),_e.pixelStorei(I.UNPACK_SKIP_IMAGES,pr),ye===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&I.generateMipmap(De),_e.unbindTexture()},this.initRenderTarget=function(y){Ue.get(y).__webglFramebuffer===void 0&&ke.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?ke.setTextureCube(y,0):y.isData3DTexture?ke.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?ke.setTexture2DArray(y,0):ke.setTexture2D(y,0),_e.unbindTexture()},this.resetState=function(){X=0,B=0,ee=null,_e.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var ga=()=>innerWidth>=900,U5=(i,e)=>Math.min(devicePixelRatio||1,ga()?2:3,Math.sqrt(34e5/Math.max(1,i*e)));function i4(i){let e=new da({canvas:document.createElement("canvas"),antialias:!0,alpha:!0});e.setPixelRatio(1),e.setClearColor(0,0),e.toneMapping=Qs,e.shadowMap.enabled=!0,e.shadowMap.type=i,e.setScissorTest(!0);let t=0,n=0;return{r:e,pintar(s,r,a,o,c){(o>t||c>n)&&(t=Math.max(o,t),n=Math.max(c,n),e.setSize(t,n,!1)),e.setViewport(0,0,o,c),e.setScissor(0,0,o,c),e.clear(),e.render(s,r);let l=a.getContext("2d");l.globalCompositeOperation="copy",l.drawImage(e.domElement,0,n-c,o,c,0,0,o,c)}}}var s4=(i,e,t)=>Promise.race([i.compileAsync(e,t),new Promise(n=>setTimeout(n,4e3))]).catch(()=>{});async function o8(i){let e=Promise.all(['600 40px "IBM Plex Mono"',"500 20px Inter","600 20px Inter"].map(n=>document.fonts.load(n).catch(()=>{}))),t=!1;e.then(()=>{t=!0}),await Promise.race([e,new Promise(n=>setTimeout(n,1500))]),t||e.then(i)}var l8=()=>new Promise(i=>globalThis.requestIdleCallback?requestIdleCallback(()=>i(),{timeout:400}):setTimeout(i,30));function r4(i,e){let t=document.createElement("canvas");return t.className="lona",t.style.zIndex=e,t.setAttribute("aria-hidden","true"),i.append(t),t}function c8(){let i=i4(b0),{r:e}=i,t;{let n=new kn,s=(a,o,c,l,h,f)=>{let u=new ft(new Zt(o,c),new en({color:new qe(a,a,a),side:kt}));u.position.set(l,h,f),u.lookAt(0,0,0),n.add(u)};n.add(new ft(new Ti(20,24,12),new en({color:1780260,side:Tt}))),s(8,7,4,-5,7,5),s(3,2,8,8,1,2),s(5,8,1.5,0,6,-6);let r=new ui(e);t=r.fromScene(n,.04).texture,r.dispose()}return{m:i,palco(n,s,{claro:r=!1,cima:a=110,baixo:o=60}={}){let c=r4(n,1),l=new kn,h=new Lt(24,1,100,9e3);l.environment=t,l.environmentIntensity=.55;let f=new Wn(16775920,2.3);f.castShadow=!0,f.shadow.mapSize.set(1024,1024),f.shadow.radius=6,f.shadow.bias=-8e-4,f.shadow.normalBias=1.2,l.add(f,f.target);let u=new ft(new Zt(1,1),new Xs({opacity:r?.15:.32,depthWrite:!1}));u.receiveShadow=!0,u.renderOrder=-1,l.add(u);let p={left:0,top:0,width:0,height:0,bottom:0},g=0,S=0,d=1,m=0;return{cena:l,cam:h,b:p,lona:c,compilar:()=>s4(e,l,h),medir(){let v=n.getBoundingClientRect(),E=s.getBoundingClientRect(),M=Math.max(0,Math.round(E.top-v.top-a)),T=Math.round(v.width),w=Math.min(Math.round(v.height),Math.round(E.bottom-v.top+o))-M;Object.assign(p,{left:E.left-v.left,top:E.top-v.top-M,width:E.width,height:E.height}),p.bottom=p.top+p.height,m=M,g=T,S=w,d=U5(T,w),c.width=Math.round(T*d),c.height=Math.round(w*d),Object.assign(c.style,{width:T+"px",height:w+"px",top:M+"px"}),h.aspect=T/w,h.position.z=w/2/Math.tan(h.fov*Math.PI/360),h.far=h.position.z+2e3,h.updateProjectionMatrix(),u.position.z=r?ga()?-47:-22:-118,u.scale.set(T*1.4,w*1.4,1),f.position.set(-T*.25-200,w*.45,900);let _=f.shadow.camera,b=T*.62,U=w*.7;Object.assign(_,{left:-b,right:b,top:U,bottom:-U,near:50,far:2800}),_.updateProjectionMatrix()},x:v=>v-g/2,y:v=>S/2-v,ponto(v,E,M,T){v.updateWorldMatrix(!0,!1);let w=new F(E,M,T).applyMatrix4(v.matrixWorld).project(h);return{x:(w.x+1)/2*g,y:(1-w.y)/2*S+m}},desenhar(){i.pintar(l,h,c,c.width,c.height)}}}}}var d9={polo:[.4,-.3],voltas:224,aneis:48,angulo:[0,.0382,.0762,.1139,.1513,.1884,.2251,.2611,.2967,.332,.3669,.4014,.4353,.4688,.5018,.5342,.5659,.5971,.6277,.6577,.6873,.7159,.744,.7718,.7992,.8257,.8516,.8766,.901,.925,.9486,.9718,.9945,1.0169,1.039,1.0606,1.0818,1.1028,1.1236,1.1443,1.165,1.1856,1.2063,1.227,1.2478,1.2689,1.2903,1.3121,1.3343,1.357,1.3801,1.4036,1.4273,1.4509,1.4738,1.4953,1.5148,1.5323,1.5485,1.5642,1.5804,1.5983,1.6185,1.6412,1.6658,1.6917,1.7183,1.7453,1.7726,1.8002,1.8277,1.8552,1.8826,1.9097,1.9367,1.9634,1.9899,2.0162,2.0423,2.0682,2.0939,2.1195,2.1449,2.1701,2.1952,2.2201,2.245,2.2697,2.2943,2.3188,2.3432,2.3676,2.3918,2.4161,2.4402,2.4643,2.4883,2.5123,2.5363,2.5601,2.584,2.6078,2.6316,2.6554,2.6792,2.703,2.7267,2.7505,2.7742,2.7979,2.8216,2.8452,2.8689,2.8926,2.9162,2.9399,2.9636,2.9872,3.0109,3.0345,3.0582,3.082,3.1057,3.1294,3.1532,3.177,3.2007,3.2246,3.2484,3.2722,3.2961,3.3201,3.344,3.368,3.392,3.4161,3.4403,3.4645,3.4887,3.5129,3.5372,3.5615,3.5859,3.6103,3.6348,3.6593,3.684,3.7087,3.7335,3.7584,3.7833,3.8084,3.8336,3.859,3.8845,3.9101,3.9358,3.9617,3.9878,4.0141,4.0405,4.067,4.0939,4.121,4.1481,4.1758,4.2036,4.2316,4.2598,4.2884,4.3172,4.3463,4.3756,4.4052,4.4352,4.4655,4.4962,4.5271,4.5582,4.5898,4.6219,4.6544,4.6871,4.7202,4.7535,4.7872,4.8213,4.8558,4.8907,4.926,4.9615,4.9976,5.0342,5.0709,5.1075,5.1445,5.1821,5.22,5.2581,5.2965,5.3351,5.3739,5.4128,5.452,5.4913,5.5308,5.5705,5.6102,5.65,5.6899,5.7298,5.7698,5.8098,5.8498,5.8898,5.9297,5.9695,6.0093,6.0489,6.0884,6.1278,6.167,6.206,6.2447],raio:[.4193,.4251,.4314,.438,.4449,.4523,.4607,.4701,.4802,.4905,.5011,.5124,.5243,.5367,.5498,.5638,.5786,.594,.6102,.6269,.6441,.6627,.6818,.701,.7206,.7412,.7629,.7856,.809,.8327,.8565,.8809,.9057,.9307,.956,.9816,1.0075,1.0335,1.0595,1.0852,1.1106,1.1355,1.1599,1.1837,1.2066,1.2283,1.2485,1.2668,1.2827,1.2957,1.3054,1.311,1.3119,1.3074,1.2963,1.2782,1.2533,1.2233,1.1902,1.1561,1.1227,1.0918,1.0651,1.0438,1.0276,1.0157,1.0067,1.0001,.9961,.9945,.995,.9972,1.0009,1.0063,1.0129,1.0204,1.0286,1.0376,1.0471,1.057,1.0671,1.0775,1.0882,1.0991,1.11,1.1209,1.1318,1.1426,1.1534,1.164,1.1744,1.1847,1.1947,1.2042,1.2136,1.2227,1.2316,1.2401,1.2483,1.2561,1.2636,1.2706,1.277,1.2827,1.2879,1.2927,1.297,1.301,1.3045,1.3076,1.3101,1.3122,1.3138,1.315,1.3157,1.316,1.3157,1.3146,1.3125,1.3097,1.3069,1.3043,1.3015,1.298,1.2939,1.2893,1.2844,1.279,1.2731,1.2668,1.26,1.2529,1.2453,1.2373,1.2289,1.2204,1.2117,1.2025,1.1927,1.1824,1.1717,1.1604,1.1486,1.1363,1.1239,1.1112,1.098,1.0846,1.071,1.0569,1.0424,1.0277,1.013,.9983,.9833,.9682,.9527,.9371,.9214,.9058,.89,.874,.8584,.8426,.8266,.8113,.796,.7805,.765,.7498,.7347,.7197,.7046,.6897,.6752,.6611,.6471,.6332,.6193,.606,.5933,.581,.5687,.5568,.5449,.5333,.5223,.5117,.5017,.4921,.4827,.4743,.4669,.4591,.4507,.4427,.4362,.4304,.4246,.4193,.4147,.4099,.4055,.4018,.3986,.3957,.3933,.3912,.3895,.3882,.3871,.3864,.3863,.3864,.3867,.388,.39,.3925,.3952,.398,.4011,.4047,.4089,.4139],z:[5091,5091,5092,5092,5093,5093,5094,5095,5096,5096,5097,5098,5099,5100,5102,5103,5104,5105,5107,5108,5110,5111,5113,5115,5117,5119,5121,5123,5125,5127,5130,5132,5135,5137,5140,5143,5146,5149,5152,5156,5159,5163,5166,5170,5174,5178,5182,5187,5191,5195,5200,5204,5208,5212,5215,5218,5220,5221,5222,5222,5222,5223,5224,5225,5227,5229,5231,5234,5236,5239,5242,5245,5248,5251,5254,5257,5260,5263,5266,5270,5273,5276,5279,5282,5285,5287,5290,5293,5296,5298,5300,5303,5305,5307,5309,5311,5313,5314,5316,5317,5318,5319,5320,5321,5321,5321,5322,5322,5321,5321,5321,5320,5319,5318,5317,5316,5315,5313,5311,5309,5307,5305,5303,5300,5298,5295,5292,5289,5286,5283,5280,5277,5273,5270,5266,5262,5258,5255,5251,5247,5243,5239,5235,5230,5226,5222,5218,5214,5210,5205,5201,5197,5193,5189,5185,5181,5177,5173,5169,5166,5162,5158,5155,5151,5148,5145,5141,5138,5135,5132,5130,5127,5124,5122,5119,5117,5115,5113,5111,5109,5107,5106,5104,5103,5101,5100,5099,5097,5096,5095,5094,5094,5093,5092,5091,5091,5090,5090,5089,5089,5089,5088,5088,5088,5088,5087,5087,5087,5087,5087,5087,5087,5087,5087,5088,5088,5088,5088,5088,5089,5089,5089,5090,5090,5033,5034,5035,5037,5038,5039,5041,5042,5043,5045,5047,5049,5051,5053,5055,5057,5060,5062,5065,5068,5071,5074,5077,5080,5084,5088,5092,5095,5100,5104,5108,5113,5118,5123,5128,5133,5139,5145,5151,5157,5163,5170,5177,5184,5192,5199,5207,5215,5223,5232,5240,5248,5256,5264,5270,5276,5280,5283,5285,5286,5287,5289,5291,5294,5298,5302,5306,5311,5316,5322,5327,5333,5338,5344,5350,5356,5362,5368,5373,5379,5385,5391,5396,5402,5407,5412,5417,5422,5427,5432,5436,5440,5444,5448,5451,5455,5458,5461,5463,5465,5468,5469,5471,5472,5473,5473,5474,5474,5473,5473,5472,5471,5469,5467,5465,5463,5460,5457,5454,5450,5447,5443,5438,5434,5429,5424,5419,5414,5408,5402,5396,5390,5383,5377,5370,5363,5356,5349,5342,5334,5327,5319,5311,5303,5295,5288,5280,5272,5264,5256,5248,5240,5232,5224,5217,5209,5201,5194,5187,5179,5172,5165,5159,5152,5145,5139,5133,5127,5121,5115,5110,5105,5100,5095,5090,5086,5081,5077,5073,5070,5066,5063,5060,5057,5054,5052,5049,5047,5045,5043,5041,5039,5038,5036,5035,5034,5033,5032,5031,5030,5029,5029,5028,5028,5027,5027,5027,5027,5027,5027,5027,5027,5027,5027,5028,5028,5028,5029,5029,5030,5030,5031,5032,5033,4974,4975,4977,4978,4980,4982,4984,4986,4988,4991,4993,4996,4999,5002,5005,5009,5012,5016,5020,5024,5028,5032,5037,5042,5047,5052,5058,5063,5069,5075,5081,5088,5095,5102,5109,5117,5124,5132,5141,5149,5158,5168,5177,5187,5198,5209,5220,5231,5243,5255,5267,5279,5290,5301,5311,5319,5326,5331,5335,5338,5341,5344,5347,5352,5358,5364,5371,5378,5386,5393,5401,5409,5417,5425,5434,5442,5450,5458,5467,5475,5483,5491,5498,5506,5513,5520,5527,5534,5540,5547,5553,5558,5564,5569,5574,5578,5582,5586,5590,5593,5595,5598,5600,5601,5602,5603,5603,5603,5603,5602,5601,5599,5597,5594,5592,5588,5585,5581,5576,5571,5566,5560,5554,5548,5541,5534,5527,5520,5512,5504,5495,5486,5477,5468,5458,5449,5439,5429,5418,5408,5397,5386,5375,5364,5353,5342,5331,5319,5308,5296,5285,5274,5263,5251,5240,5229,5218,5208,5197,5187,5176,5166,5157,5147,5137,5128,5119,5110,5102,5094,5086,5078,5071,5063,5057,5050,5044,5038,5032,5027,5022,5017,5012,5008,5004,5e3,4997,4993,4990,4987,4985,4982,4980,4978,4976,4974,4973,4971,4970,4969,4968,4967,4966,4965,4965,4964,4964,4964,4964,4964,4964,4964,4964,4965,4965,4966,4966,4967,4967,4968,4969,4970,4971,4973,4912,4914,4916,4918,4920,4923,4925,4928,4931,4934,4937,4941,4944,4948,4953,4957,4961,4966,4971,4976,4982,4987,4993,4999,5006,5013,5019,5026,5034,5041,5049,5057,5065,5074,5083,5093,5102,5112,5123,5133,5144,5156,5168,5180,5193,5207,5221,5235,5250,5265,5280,5295,5310,5325,5338,5350,5359,5367,5373,5378,5382,5387,5393,5400,5408,5416,5425,5435,5444,5454,5464,5475,5485,5495,5506,5516,5526,5537,5547,5557,5567,5576,5586,5595,5604,5613,5621,5629,5637,5645,5652,5659,5665,5671,5677,5682,5687,5692,5696,5700,5703,5706,5708,5710,5711,5712,5712,5712,5712,5710,5709,5707,5704,5701,5698,5694,5689,5684,5678,5672,5666,5659,5652,5644,5636,5627,5618,5609,5599,5589,5578,5567,5556,5544,5532,5520,5508,5495,5482,5469,5455,5441,5428,5414,5399,5385,5371,5357,5342,5328,5313,5299,5285,5270,5256,5242,5228,5214,5201,5187,5174,5161,5149,5136,5124,5112,5100,5089,5078,5067,5057,5047,5037,5028,5019,5011,5003,4995,4987,4980,4974,4967,4961,4956,4950,4946,4941,4937,4933,4929,4926,4922,4919,4916,4914,4912,4910,4908,4906,4905,4903,4902,4901,4901,4900,4899,4899,4898,4898,4898,4899,4899,4899,4900,4901,4901,4902,4902,4903,4904,4906,4907,4909,4910,4847,4849,4852,4855,4858,4861,4864,4867,4870,4874,4878,4882,4887,4892,4897,4902,4907,4913,4919,4925,4932,4938,4945,4953,4961,4968,4976,4985,4993,5002,5011,5020,5030,5040,5051,5062,5073,5085,5096,5109,5122,5135,5149,5163,5178,5194,5210,5227,5244,5262,5281,5299,5317,5335,5352,5366,5379,5390,5398,5406,5413,5420,5428,5438,5448,5459,5470,5481,5493,5505,5517,5530,5542,5554,5566,5578,5591,5602,5614,5626,5637,5648,5659,5669,5680,5690,5699,5709,5717,5726,5734,5742,5749,5756,5763,5769,5774,5779,5784,5788,5792,5795,5798,5799,5801,5802,5802,5802,5801,5800,5798,5796,5793,5789,5785,5780,5775,5769,5763,5756,5748,5740,5732,5723,5713,5703,5693,5681,5670,5658,5646,5633,5620,5606,5592,5578,5563,5548,5533,5517,5501,5485,5468,5452,5435,5418,5401,5384,5367,5350,5332,5315,5298,5281,5264,5247,5231,5214,5198,5182,5166,5150,5135,5120,5105,5091,5076,5063,5049,5036,5024,5012,5e3,4989,4978,4967,4958,4948,4939,4931,4922,4915,4907,4900,4894,4888,4883,4877,4872,4868,4864,4859,4856,4852,4849,4847,4845,4842,4840,4838,4837,4835,4834,4833,4832,4832,4831,4831,4830,4831,4831,4831,4832,4832,4833,4834,4835,4836,4837,4838,4840,4841,4843,4845,4780,4783,4785,4789,4792,4796,4800,4803,4807,4811,4816,4821,4826,4832,4838,4844,4850,4857,4864,4871,4878,4886,4894,4902,4911,4920,4929,4938,4948,4957,4968,4978,4989,5001,5012,5024,5037,5049,5063,5076,5091,5105,5121,5137,5153,5171,5189,5208,5227,5248,5269,5290,5311,5332,5352,5371,5387,5400,5412,5423,5433,5443,5453,5465,5478,5491,5505,5518,5532,5546,5560,5574,5588,5602,5616,5629,5643,5656,5669,5682,5694,5707,5718,5730,5741,5752,5763,5773,5782,5792,5801,5809,5817,5824,5831,5838,5844,5849,5854,5859,5863,5866,5869,5871,5873,5873,5874,5874,5873,5871,5869,5867,5863,5859,5855,5850,5844,5837,5830,5822,5814,5805,5795,5785,5775,5763,5752,5739,5726,5713,5699,5685,5670,5654,5638,5622,5605,5588,5571,5553,5535,5517,5498,5479,5460,5441,5421,5402,5382,5363,5343,5323,5304,5284,5264,5245,5226,5207,5188,5169,5151,5133,5115,5098,5081,5064,5047,5031,5016,5001,4986,4972,4958,4945,4933,4920,4909,4898,4887,4877,4868,4858,4850,4842,4834,4828,4821,4815,4809,4804,4799,4794,4789,4785,4782,4779,4777,4774,4771,4769,4767,4766,4764,4763,4762,4761,4761,4760,4760,4760,4761,4761,4762,4763,4764,4765,4765,4766,4768,4769,4771,4773,4775,4778,4710,4713,4717,4720,4724,4729,4733,4737,4741,4746,4751,4757,4763,4769,4776,4783,4790,4797,4805,4813,4821,4829,4838,4847,4857,4867,4877,4887,4897,4908,4919,4930,4942,4955,4967,4980,4993,5007,5021,5036,5051,5067,5084,5101,5119,5137,5157,5178,5199,5221,5245,5269,5293,5317,5340,5362,5382,5399,5415,5429,5442,5455,5469,5483,5498,5514,5530,5546,5562,5577,5593,5609,5624,5639,5655,5669,5684,5698,5712,5726,5739,5752,5765,5777,5789,5801,5812,5822,5832,5842,5852,5860,5869,5877,5884,5891,5897,5903,5908,5913,5917,5920,5923,5926,5927,5928,5928,5928,5927,5926,5924,5921,5917,5913,5908,5903,5896,5889,5881,5873,5864,5854,5844,5833,5821,5809,5796,5783,5769,5754,5739,5723,5706,5689,5672,5654,5636,5617,5598,5578,5558,5538,5517,5496,5475,5453,5432,5410,5388,5366,5345,5323,5301,5279,5257,5235,5214,5192,5171,5150,5130,5110,5090,5070,5051,5032,5013,4995,4978,4960,4944,4928,4912,4898,4883,4869,4856,4844,4832,4820,4809,4799,4789,4780,4772,4764,4757,4750,4743,4737,4731,4726,4720,4716,4712,4709,4706,4703,4700,4697,4695,4693,4692,4691,4690,4689,4688,4688,4687,4687,4688,4689,4689,4690,4692,4693,4694,4695,4696,4698,4700,4703,4705,4708,4638,4641,4645,4649,4654,4658,4663,4668,4673,4678,4684,4690,4697,4704,4711,4718,4726,4734,4742,4751,4760,4769,4779,4789,4799,4810,4821,4831,4842,4853,4865,4877,4890,4903,4916,4930,4943,4958,4973,4988,5004,5020,5038,5056,5075,5094,5115,5137,5160,5184,5209,5235,5262,5289,5316,5341,5365,5387,5406,5424,5441,5457,5474,5492,5510,5528,5546,5564,5582,5599,5616,5633,5650,5667,5683,5698,5714,5729,5744,5758,5772,5785,5798,5811,5823,5835,5847,5858,5868,5878,5888,5897,5905,5913,5921,5928,5934,5940,5946,5951,5955,5958,5961,5964,5966,5967,5967,5967,5966,5964,5962,5959,5955,5951,5946,5940,5933,5926,5918,5909,5899,5889,5878,5866,5854,5841,5827,5813,5797,5782,5765,5748,5731,5712,5693,5674,5654,5634,5613,5592,5570,5548,5525,5503,5480,5456,5433,5409,5386,5362,5338,5314,5290,5266,5242,5218,5195,5171,5148,5125,5103,5080,5058,5037,5015,4994,4974,4954,4934,4916,4897,4879,4862,4846,4830,4815,4800,4786,4773,4760,4748,4736,4725,4715,4706,4697,4689,4681,4674,4667,4661,4654,4649,4644,4640,4636,4633,4629,4626,4623,4621,4619,4617,4616,4614,4613,4613,4612,4612,4612,4613,4614,4614,4616,4617,4618,4619,4621,4622,4624,4627,4629,4632,4635,4563,4567,4571,4576,4581,4586,4591,4596,4601,4607,4613,4620,4627,4635,4643,4651,4659,4668,4677,4686,4696,4705,4716,4726,4738,4749,4760,4771,4783,4794,4806,4819,4832,4845,4859,4873,4887,4902,4917,4933,4949,4966,4984,5002,5021,5042,5063,5086,5110,5135,5162,5190,5219,5249,5279,5308,5336,5362,5386,5408,5430,5450,5471,5491,5512,5532,5553,5573,5592,5611,5630,5648,5666,5683,5700,5717,5733,5748,5764,5778,5792,5806,5820,5832,5845,5857,5868,5879,5890,5900,5910,5919,5927,5935,5943,5950,5957,5963,5968,5973,5978,5981,5984,5987,5989,5990,5990,5990,5989,5988,5985,5982,5978,5974,5969,5963,5956,5948,5940,5930,5921,5910,5898,5886,5873,5859,5845,5829,5813,5797,5779,5761,5742,5723,5703,5682,5661,5639,5617,5594,5571,5548,5524,5499,5475,5450,5425,5399,5374,5348,5323,5297,5271,5245,5220,5194,5168,5143,5118,5093,5069,5045,5021,4997,4974,4952,4929,4908,4886,4866,4846,4827,4808,4790,4773,4756,4740,4725,4710,4696,4683,4670,4658,4647,4637,4627,4618,4610,4602,4595,4588,4581,4574,4569,4564,4561,4557,4553,4549,4546,4544,4542,4540,4538,4537,4536,4535,4535,4534,4535,4535,4536,4537,4539,4540,4541,4543,4544,4546,4548,4551,4554,4557,4560,4486,4490,4494,4499,4505,4510,4516,4521,4527,4533,4540,4547,4555,4563,4572,4580,4589,4598,4608,4618,4628,4638,4649,4660,4672,4684,4695,4707,4718,4730,4743,4755,4769,4782,4796,4810,4824,4839,4854,4870,4887,4904,4921,4940,4960,4980,5002,5025,5050,5076,5104,5134,5165,5197,5231,5264,5296,5327,5356,5383,5408,5433,5457,5481,5505,5528,5551,5573,5594,5614,5634,5654,5672,5690,5708,5725,5741,5757,5772,5787,5801,5815,5828,5841,5853,5865,5877,5888,5898,5908,5918,5927,5935,5943,5951,5958,5965,5971,5976,5981,5986,5989,5993,5995,5997,5998,5999,5999,5998,5997,5994,5991,5987,5983,5978,5971,5964,5957,5948,5939,5928,5917,5905,5893,5879,5865,5850,5834,5817,5800,5781,5762,5743,5722,5701,5680,5657,5634,5611,5587,5562,5537,5512,5486,5460,5434,5407,5381,5353,5326,5299,5272,5244,5217,5190,5162,5135,5108,5082,5055,5029,5003,4978,4953,4928,4904,4880,4856,4834,4812,4790,4769,4749,4730,4711,4693,4676,4660,4644,4629,4615,4601,4588,4576,4565,4555,4545,4536,4527,4519,4511,4504,4497,4491,4487,4483,4478,4474,4470,4467,4464,4462,4460,4458,4457,4456,4455,4454,4454,4455,4455,4456,4457,4459,4461,4462,4463,4465,4467,4469,4472,4476,4479,4482,4406,4410,4415,4420,4426,4432,4438,4444,4450,4456,4464,4471,4480,4489,4497,4507,4516,4525,4535,4546,4556,4567,4578,4590,4602,4614,4626,4638,4649,4661,4674,4687,4700,4714,4728,4742,4756,4770,4785,4801,4817,4834,4852,4870,4889,4910,4931,4955,4980,5006,5035,5066,5099,5134,5171,5208,5245,5280,5314,5347,5377,5407,5435,5463,5489,5515,5540,5564,5587,5608,5629,5650,5669,5688,5705,5722,5739,5755,5770,5785,5799,5812,5825,5838,5850,5861,5872,5883,5893,5903,5912,5921,5930,5938,5945,5952,5959,5965,5970,5975,5980,5984,5987,5990,5992,5993,5994,5994,5993,5992,5990,5987,5983,5978,5973,5967,5960,5952,5943,5934,5923,5912,5900,5887,5873,5858,5842,5826,5809,5791,5772,5752,5732,5710,5688,5666,5642,5618,5594,5569,5543,5517,5491,5464,5437,5409,5381,5353,5325,5296,5268,5239,5210,5181,5152,5124,5095,5067,5039,5011,4983,4956,4929,4903,4876,4850,4825,4800,4776,4753,4730,4708,4686,4666,4646,4627,4608,4591,4574,4558,4543,4528,4514,4501,4490,4479,4469,4459,4450,4441,4433,4425,4417,4411,4406,4402,4397,4393,4389,4385,4382,4380,4378,4376,4374,4373,4372,4372,4372,4372,4373,4374,4375,4377,4379,4380,4382,4383,4385,4388,4391,4395,4399,4402,4324,4328,4333,4339,4345,4352,4358,4364,4370,4377,4385,4393,4402,4411,4420,4430,4439,4449,4460,4470,4481,4492,4504,4516,4528,4541,4553,4564,4576,4588,4601,4614,4627,4640,4654,4668,4682,4696,4710,4725,4741,4758,4775,4793,4811,4831,4853,4875,4900,4927,4956,4988,5023,5060,5099,5140,5182,5223,5263,5301,5337,5371,5404,5435,5465,5493,5520,5546,5570,5593,5615,5636,5656,5675,5693,5710,5726,5742,5757,5771,5785,5798,5810,5822,5834,5845,5856,5866,5876,5885,5894,5903,5911,5919,5926,5933,5939,5945,5951,5956,5960,5964,5968,5971,5973,5975,5975,5976,5975,5974,5972,5969,5965,5961,5956,5950,5943,5935,5926,5917,5906,5895,5882,5869,5855,5839,5823,5807,5789,5770,5751,5731,5710,5688,5665,5642,5617,5592,5567,5541,5514,5487,5460,5432,5404,5375,5346,5317,5287,5258,5228,5198,5168,5138,5108,5078,5048,5019,4989,4960,4931,4903,4875,4847,4819,4792,4765,4739,4714,4689,4665,4642,4619,4598,4577,4556,4537,4518,4501,4484,4468,4452,4437,4424,4411,4400,4389,4379,4369,4360,4351,4343,4335,4328,4323,4318,4314,4309,4305,4301,4298,4295,4293,4291,4290,4288,4287,4287,4287,4287,4288,4289,4291,4293,4295,4296,4298,4299,4302,4304,4308,4312,4316,4320,4239,4243,4249,4255,4261,4268,4275,4281,4287,4295,4303,4311,4320,4330,4340,4350,4360,4370,4381,4392,4403,4414,4426,4438,4451,4463,4476,4487,4499,4511,4523,4535,4548,4562,4575,4588,4602,4615,4629,4644,4659,4675,4691,4708,4726,4745,4765,4788,4812,4839,4868,4900,4935,4974,5017,5062,5108,5155,5201,5245,5287,5326,5364,5399,5432,5463,5492,5520,5546,5570,5593,5614,5634,5653,5671,5688,5704,5719,5733,5747,5760,5772,5784,5795,5806,5817,5827,5837,5846,5855,5863,5872,5879,5887,5894,5901,5907,5913,5919,5924,5928,5932,5936,5939,5942,5943,5945,5945,5945,5944,5942,5939,5936,5931,5926,5920,5913,5905,5897,5887,5877,5865,5853,5839,5825,5810,5793,5776,5758,5739,5719,5698,5677,5654,5631,5607,5582,5556,5530,5503,5476,5448,5420,5391,5362,5333,5303,5272,5242,5211,5181,5150,5119,5088,5057,5026,4995,4964,4934,4903,4873,4844,4814,4785,4757,4728,4701,4673,4647,4621,4596,4571,4548,4525,4503,4482,4462,4442,4424,4406,4389,4373,4357,4343,4330,4318,4307,4296,4286,4276,4267,4258,4249,4242,4237,4233,4228,4223,4218,4214,4211,4208,4206,4204,4202,4201,4200,4200,4199,4200,4201,4202,4204,4206,4208,4210,4211,4213,4215,4218,4222,4226,4230,4234,4151,4156,4162,4168,4175,4182,4189,4195,4202,4210,4218,4227,4236,4246,4257,4267,4277,4288,4298,4310,4321,4332,4344,4357,4370,4382,4394,4406,4417,4429,4441,4453,4465,4478,4491,4504,4517,4529,4543,4556,4570,4585,4601,4617,4634,4651,4671,4692,4715,4741,4770,4802,4838,4878,4923,4972,5023,5076,5128,5179,5227,5273,5315,5355,5391,5425,5456,5485,5512,5537,5561,5582,5603,5622,5639,5655,5671,5685,5699,5712,5724,5735,5747,5757,5767,5777,5786,5795,5804,5812,5820,5828,5836,5843,5850,5857,5863,5869,5874,5880,5884,5888,5892,5895,5898,5900,5901,5902,5902,5901,5900,5897,5894,5890,5885,5879,5872,5865,5856,5847,5837,5825,5812,5799,5784,5769,5752,5735,5716,5697,5677,5656,5634,5611,5587,5563,5537,5511,5484,5456,5428,5400,5371,5342,5312,5281,5251,5220,5189,5157,5126,5094,5062,5030,4998,4966,4935,4903,4872,4840,4809,4779,4748,4719,4689,4660,4631,4603,4575,4548,4522,4497,4472,4449,4426,4404,4383,4363,4344,4325,4307,4290,4274,4259,4246,4233,4222,4210,4200,4190,4180,4171,4162,4154,4149,4144,4139,4134,4129,4125,4121,4119,4116,4115,4113,4111,4110,4110,4110,4110,4111,4113,4115,4117,4119,4121,4123,4124,4127,4130,4134,4138,4143,4147,4061,4066,4072,4079,4086,4094,4101,4107,4114,4122,4130,4140,4150,4160,4170,4181,4191,4202,4213,4224,4236,4247,4259,4272,4285,4298,4309,4321,4331,4343,4354,4366,4378,4390,4402,4414,4426,4438,4451,4463,4477,4490,4504,4519,4535,4551,4569,4589,4611,4635,4663,4694,4731,4772,4819,4872,4928,4987,5046,5103,5158,5210,5258,5302,5341,5378,5411,5442,5470,5496,5520,5542,5562,5581,5598,5613,5628,5642,5654,5666,5677,5688,5698,5708,5717,5726,5734,5743,5751,5758,5766,5773,5781,5788,5794,5801,5807,5813,5818,5824,5828,5833,5836,5840,5843,5845,5847,5848,5848,5848,5846,5844,5841,5837,5832,5827,5820,5813,5804,5795,5785,5774,5761,5747,5733,5717,5701,5683,5664,5645,5625,5603,5581,5558,5534,5508,5482,5456,5428,5400,5372,5343,5313,5283,5253,5222,5191,5159,5127,5095,5063,5031,4998,4966,4933,4900,4868,4835,4803,4771,4740,4708,4677,4646,4616,4586,4556,4527,4499,4471,4444,4418,4393,4369,4345,4322,4300,4279,4260,4241,4222,4204,4188,4172,4158,4146,4133,4122,4111,4101,4091,4081,4071,4064,4058,4054,4048,4043,4038,4033,4030,4027,4025,4023,4021,4019,4018,4018,4018,4018,4020,4021,4023,4025,4028,4030,4032,4033,4036,4039,4043,4048,4052,4057,3969,3974,3980,3987,3995,4003,4010,4017,4023,4031,4040,4050,4060,4070,4081,4092,4102,4113,4124,4136,4148,4159,4171,4183,4196,4209,4221,4231,4242,4252,4263,4275,4286,4298,4309,4321,4332,4343,4354,4365,4377,4390,4403,4416,4430,4445,4461,4479,4499,4521,4547,4578,4614,4656,4705,4761,4822,4887,4954,5019,5081,5139,5192,5240,5284,5323,5358,5391,5420,5447,5471,5493,5513,5531,5547,5562,5575,5588,5599,5610,5620,5630,5639,5647,5655,5663,5671,5679,5686,5693,5700,5707,5714,5721,5727,5734,5740,5746,5751,5756,5761,5766,5770,5773,5777,5779,5781,5783,5783,5783,5782,5780,5777,5774,5769,5763,5757,5750,5742,5733,5723,5712,5699,5686,5671,5655,5639,5621,5602,5583,5562,5541,5518,5495,5470,5445,5419,5391,5363,5335,5306,5277,5247,5217,5186,5154,5123,5091,5058,5026,4993,4961,4928,4894,4861,4828,4795,4762,4729,4696,4664,4632,4600,4569,4538,4507,4476,4447,4418,4389,4362,4335,4309,4284,4260,4236,4214,4193,4172,4153,4134,4115,4098,4083,4068,4055,4043,4031,4019,4009,3998,3988,3978,3971,3965,3960,3955,3949,3944,3940,3936,3933,3931,3929,3927,3925,3924,3924,3924,3924,3926,3927,3929,3932,3934,3937,3938,3940,3942,3946,3950,3955,3960,3964,3874,3880,3886,3893,3901,3909,3916,3923,3930,3938,3947,3957,3967,3978,3989,4e3,4011,4022,4033,4044,4056,4067,4079,4092,4105,4117,4128,4139,4148,4158,4169,4180,4190,4201,4212,4222,4232,4242,4252,4263,4273,4284,4296,4307,4319,4332,4346,4362,4380,4400,4424,4453,4488,4530,4580,4639,4706,4778,4852,4924,4994,5059,5118,5171,5218,5260,5297,5331,5362,5389,5413,5435,5455,5472,5487,5501,5513,5525,5535,5544,5553,5561,5569,5576,5583,5590,5597,5604,5611,5617,5624,5630,5637,5643,5650,5656,5662,5668,5673,5679,5683,5688,5692,5696,5700,5703,5705,5707,5708,5708,5707,5705,5703,5699,5695,5690,5684,5677,5669,5661,5651,5640,5627,5614,5599,5584,5567,5549,5531,5511,5490,5469,5446,5423,5398,5372,5346,5318,5290,5261,5232,5202,5172,5142,5111,5079,5047,5015,4982,4949,4916,4883,4850,4816,4782,4749,4715,4682,4649,4616,4583,4550,4518,4486,4455,4423,4392,4362,4332,4303,4275,4248,4222,4196,4171,4147,4124,4103,4082,4062,4042,4023,4006,3990,3975,3962,3949,3937,3925,3914,3904,3893,3883,3875,3869,3865,3859,3854,3848,3843,3839,3836,3834,3832,3830,3829,3828,3827,3827,3828,3829,3831,3833,3836,3839,3841,3843,3844,3847,3850,3855,3860,3865,3869,3777,3783,3789,3796,3805,3813,3820,3827,3834,3842,3851,3861,3872,3883,3894,3905,3916,3927,3938,3950,3961,3972,3984,3996,4009,4021,4032,4042,4051,4061,4071,4081,4091,4101,4110,4120,4129,4138,4147,4156,4165,4175,4184,4194,4204,4215,4227,4240,4255,4273,4294,4321,4354,4395,4446,4508,4580,4658,4740,4821,4898,4970,5036,5093,5144,5189,5229,5264,5295,5323,5347,5369,5388,5404,5418,5431,5442,5451,5460,5468,5476,5482,5489,5495,5501,5507,5513,5519,5525,5531,5537,5543,5549,5555,5562,5568,5574,5580,5585,5591,5596,5600,5605,5609,5613,5616,5619,5621,5622,5623,5622,5621,5619,5615,5611,5606,5600,5594,5587,5579,5569,5558,5546,5532,5518,5502,5486,5468,5450,5430,5409,5388,5365,5341,5317,5291,5264,5236,5208,5179,5150,5120,5090,5059,5028,4996,4964,4931,4898,4865,4832,4799,4765,4731,4697,4663,4629,4596,4562,4529,4496,4463,4431,4398,4366,4335,4303,4272,4242,4213,4184,4157,4130,4104,4079,4054,4031,4009,3988,3967,3947,3928,3910,3894,3879,3866,3853,3840,3828,3817,3806,3796,3785,3777,3771,3767,3761,3755,3750,3745,3741,3738,3736,3734,3732,3730,3729,3728,3728,3729,3731,3733,3735,3738,3741,3743,3745,3746,3749,3753,3757,3762,3767,3772,3678,3683,3690,3697,3706,3714,3722,3729,3736,3744,3753,3763,3774,3785,3796,3807,3818,3829,3840,3852,3863,3874,3886,3898,3911,3923,3933,3942,3951,3959,3969,3978,3987,3996,4005,4014,4022,4029,4037,4045,4053,4060,4068,4076,4084,4093,4102,4113,4125,4140,4158,4181,4212,4252,4303,4367,4444,4529,4618,4708,4794,4874,4945,5008,5063,5110,5152,5188,5221,5249,5273,5294,5312,5327,5340,5351,5361,5369,5376,5382,5388,5394,5399,5404,5409,5414,5419,5424,5429,5434,5440,5445,5451,5458,5464,5470,5476,5482,5487,5493,5498,5503,5508,5512,5517,5520,5523,5525,5527,5528,5527,5526,5524,5522,5518,5513,5507,5501,5494,5487,5477,5467,5454,5441,5427,5411,5395,5378,5359,5340,5319,5298,5275,5251,5227,5201,5174,5146,5118,5089,5059,5029,4999,4968,4937,4905,4873,4840,4807,4774,4741,4708,4674,4640,4606,4572,4538,4504,4470,4437,4404,4371,4338,4306,4273,4241,4209,4178,4148,4118,4089,4061,4034,4008,3983,3958,3934,3912,3891,3870,3850,3830,3812,3795,3780,3767,3754,3741,3729,3718,3707,3696,3685,3677,3671,3667,3661,3655,3649,3644,3640,3637,3635,3633,3631,3629,3628,3628,3628,3629,3630,3632,3635,3638,3641,3643,3645,3646,3649,3652,3657,3663,3668,3673,3576,3581,3588,3596,3605,3613,3621,3628,3635,3643,3652,3662,3673,3684,3696,3707,3718,3728,3740,3751,3762,3773,3784,3796,3809,3820,3830,3839,3847,3855,3863,3872,3880,3888,3896,3904,3911,3917,3924,3930,3936,3943,3949,3955,3961,3967,3973,3981,3990,4001,4016,4036,4063,4101,4151,4218,4298,4390,4488,4586,4681,4769,4847,4915,4973,5024,5067,5105,5138,5166,5190,5211,5228,5242,5253,5263,5270,5277,5282,5287,5292,5295,5299,5303,5307,5310,5314,5319,5323,5328,5333,5339,5344,5350,5357,5363,5369,5375,5380,5386,5391,5396,5401,5406,5411,5415,5418,5421,5422,5423,5424,5423,5421,5418,5415,5410,5405,5399,5393,5386,5377,5366,5354,5341,5327,5312,5296,5278,5260,5241,5220,5199,5176,5153,5128,5102,5075,5048,5019,4990,4961,4931,4901,4870,4839,4807,4775,4742,4709,4677,4644,4610,4576,4542,4508,4474,4440,4407,4373,4339,4306,4273,4240,4208,4176,4143,4111,4080,4049,4020,3990,3962,3935,3909,3883,3858,3834,3812,3790,3769,3749,3729,3711,3694,3679,3665,3652,3639,3627,3616,3605,3593,3582,3574,3569,3564,3559,3553,3547,3542,3537,3534,3532,3530,3528,3526,3525,3525,3525,3526,3527,3530,3532,3535,3538,3541,3542,3544,3546,3550,3555,3561,3566,3571,3472,3478,3484,3492,3501,3510,3518,3524,3531,3539,3549,3559,3570,3581,3593,3604,3614,3625,3636,3647,3658,3669,3680,3691,3704,3715,3725,3732,3739,3747,3754,3762,3770,3777,3784,3791,3797,3802,3807,3812,3817,3822,3826,3830,3834,3838,3841,3846,3852,3859,3870,3885,3908,3943,3992,4059,4144,4242,4348,4456,4560,4655,4741,4814,4877,4929,4975,5014,5047,5076,5099,5119,5135,5148,5157,5165,5171,5176,5179,5183,5185,5188,5190,5192,5195,5198,5201,5205,5209,5213,5218,5223,5228,5234,5240,5246,5253,5259,5264,5270,5275,5281,5286,5291,5296,5300,5304,5307,5309,5310,5311,5310,5309,5306,5303,5299,5294,5288,5282,5276,5267,5257,5245,5232,5218,5203,5187,5170,5152,5133,5113,5092,5070,5046,5022,4996,4969,4941,4913,4884,4855,4825,4795,4765,4734,4702,4670,4638,4605,4572,4539,4506,4473,4439,4405,4371,4337,4303,4270,4237,4204,4171,4138,4105,4073,4041,4009,3977,3947,3917,3887,3859,3832,3806,3780,3755,3731,3708,3687,3666,3645,3625,3606,3590,3575,3561,3548,3535,3523,3512,3500,3489,3477,3469,3464,3460,3454,3448,3442,3437,3432,3429,3427,3425,3423,3421,3420,3420,3420,3421,3423,3425,3428,3431,3434,3437,3438,3439,3442,3446,3451,3457,3462,3467,3366,3371,3378,3386,3395,3404,3412,3419,3425,3433,3442,3453,3464,3475,3487,3498,3508,3519,3530,3541,3551,3562,3572,3584,3596,3607,3616,3623,3629,3635,3642,3649,3656,3663,3669,3675,3679,3684,3687,3691,3694,3698,3701,3703,3704,3705,3707,3708,3710,3714,3720,3731,3749,3779,3826,3893,3980,4085,4199,4316,4430,4534,4627,4706,4772,4828,4875,4915,4949,4977,5e3,5019,5034,5045,5053,5059,5063,5066,5067,5069,5070,5071,5072,5073,5074,5076,5079,5082,5085,5089,5093,5098,5104,5110,5116,5122,5128,5134,5140,5146,5151,5157,5162,5168,5173,5177,5181,5185,5187,5188,5189,5189,5188,5186,5183,5179,5174,5169,5163,5157,5149,5139,5127,5115,5101,5086,5071,5054,5036,5017,4998,4977,4955,4931,4907,4882,4855,4827,4799,4770,4741,4712,4682,4652,4621,4590,4558,4526,4494,4461,4429,4396,4363,4329,4295,4262,4228,4195,4162,4129,4096,4063,4030,3998,3966,3934,3902,3870,3840,3810,3781,3752,3725,3699,3673,3648,3624,3602,3580,3559,3538,3518,3500,3483,3468,3454,3441,3429,3417,3405,3394,3382,3370,3362,3357,3353,3348,3341,3335,3330,3325,3322,3320,3318,3316,3314,3313,3313,3313,3314,3316,3318,3321,3324,3328,3330,3332,3333,3335,3339,3345,3350,3356,3361,3257,3263,3270,3278,3287,3296,3304,3310,3317,3325,3334,3344,3355,3367,3378,3389,3400,3410,3420,3431,3442,3452,3462,3473,3485,3495,3504,3510,3516,3521,3527,3533,3539,3545,3551,3555,3559,3562,3565,3567,3569,3571,3572,3573,3572,3571,3570,3568,3567,3566,3568,3573,3586,3611,3654,3719,3809,3919,4042,4169,4292,4405,4505,4590,4660,4719,4767,4809,4843,4871,4893,4911,4924,4934,4940,4944,4946,4947,4947,4946,4946,4945,4945,4945,4945,4946,4948,4950,4953,4957,4961,4966,4971,4977,4983,4989,4995,5001,5007,5013,5019,5024,5030,5036,5041,5046,5051,5054,5057,5058,5059,5059,5059,5057,5054,5050,5046,5041,5036,5030,5023,5013,5001,4989,4976,4961,4946,4930,4912,4894,4874,4853,4832,4809,4785,4760,4733,4706,4678,4649,4620,4591,4562,4533,4502,4471,4440,4408,4376,4344,4312,4280,4247,4214,4180,4147,4114,4081,4048,4015,3983,3951,3918,3886,3855,3822,3791,3759,3729,3699,3670,3642,3615,3589,3563,3538,3514,3492,3471,3450,3429,3409,3390,3373,3358,3345,3332,3320,3308,3296,3285,3273,3261,3253,3248,3244,3239,3232,3226,3221,3217,3214,3212,3209,3207,3206,3204,3204,3204,3205,3207,3210,3213,3216,3220,3222,3223,3224,3227,3231,3236,3242,3247,3252,3147,3153,3159,3168,3177,3186,3194,3200,3206,3214,3223,3233,3245,3256,3267,3278,3288,3298,3309,3319,3329,3339,3348,3360,3371,3381,3389,3395,3399,3404,3409,3415,3420,3425,3430,3434,3436,3438,3440,3441,3442,3442,3442,3441,3438,3435,3431,3427,3422,3417,3414,3414,3420,3439,3477,3540,3631,3746,3876,4013,4146,4269,4376,4467,4541,4602,4653,4695,4729,4757,4779,4795,4807,4814,4818,4820,4820,4819,4817,4815,4813,4811,4810,4808,4808,4808,4809,4811,4814,4817,4821,4825,4831,4836,4843,4849,4855,4861,4867,4873,4879,4885,4890,4896,4902,4907,4912,4916,4918,4921,4922,4922,4921,4920,4917,4913,4909,4905,4901,4895,4888,4879,4868,4855,4842,4828,4813,4797,4780,4762,4743,4723,4702,4679,4656,4631,4604,4577,4549,4521,4493,4464,4436,4406,4377,4346,4315,4284,4253,4221,4190,4158,4126,4093,4060,4027,3994,3962,3930,3897,3865,3834,3802,3770,3739,3707,3675,3644,3614,3585,3556,3528,3501,3476,3450,3425,3401,3379,3358,3337,3317,3296,3278,3261,3247,3233,3221,3208,3197,3185,3174,3161,3150,3141,3137,3133,3128,3122,3116,3110,3106,3103,3101,3099,3097,3095,3094,3093,3093,3094,3096,3099,3102,3106,3109,3112,3113,3114,3116,3120,3126,3132,3137,3142,3035,3040,3047,3055,3065,3074,3082,3087,3093,3101,3110,3120,3131,3143,3154,3165,3175,3184,3194,3204,3214,3223,3233,3243,3255,3265,3272,3277,3280,3284,3289,3293,3298,3302,3306,3309,3311,3312,3313,3313,3313,3312,3310,3307,3303,3298,3292,3285,3277,3268,3260,3254,3254,3266,3298,3357,3447,3565,3703,3849,3992,4125,4240,4336,4415,4478,4530,4573,4608,4635,4656,4671,4681,4686,4689,4688,4686,4683,4680,4676,4672,4669,4666,4664,4663,4663,4663,4664,4667,4670,4673,4678,4683,4689,4695,4701,4707,4714,4720,4726,4732,4737,4743,4750,4756,4761,4766,4770,4773,4775,4776,4777,4777,4775,4773,4769,4765,4761,4758,4753,4746,4737,4726,4714,4701,4688,4673,4658,4641,4623,4605,4585,4564,4542,4519,4494,4468,4442,4414,4386,4359,4331,4302,4274,4245,4215,4184,4154,4123,4092,4061,4030,3999,3966,3934,3901,3870,3838,3806,3774,3743,3712,3681,3650,3619,3587,3556,3526,3496,3467,3438,3411,3384,3359,3334,3309,3286,3264,3243,3222,3202,3182,3163,3147,3132,3119,3107,3095,3083,3072,3060,3048,3036,3028,3024,3021,3016,3009,3003,2997,2993,2990,2988,2986,2984,2982,2981,2980,2981,2982,2984,2987,2990,2994,2997,3e3,3001,3001,3004,3008,3013,3020,3025,3030,2920,2926,2932,2941,2950,2960,2967,2973,2978,2985,2994,3005,3016,3027,3038,3049,3058,3068,3077,3087,3097,3105,3114,3125,3136,3145,3152,3156,3159,3162,3165,3169,3173,3177,3180,3183,3184,3184,3183,3182,3181,3179,3176,3172,3167,3160,3152,3142,3132,3120,3107,3096,3089,3093,3117,3170,3258,3379,3523,3678,3831,3973,4097,4199,4281,4347,4401,4444,4479,4506,4525,4539,4547,4551,4551,4548,4544,4539,4534,4528,4523,4519,4515,4512,4510,4509,4510,4511,4512,4515,4519,4523,4528,4534,4540,4547,4553,4559,4565,4571,4577,4583,4589,4596,4602,4608,4613,4617,4620,4622,4624,4625,4624,4623,4621,4618,4614,4610,4607,4603,4597,4588,4577,4566,4553,4540,4526,4511,4494,4477,4459,4440,4420,4398,4376,4351,4326,4299,4272,4245,4218,4191,4163,4135,4107,4078,4048,4018,3988,3958,3928,3897,3866,3835,3803,3771,3740,3709,3678,3647,3617,3586,3556,3525,3495,3464,3433,3403,3374,3345,3317,3290,3264,3239,3215,3190,3167,3146,3125,3105,3084,3064,3046,3030,3016,3003,2991,2979,2968,2957,2945,2933,2921,2913,2909,2906,2901,2895,2889,2883,2879,2876,2874,2872,2870,2868,2867,2866,2866,2868,2870,2873,2876,2880,2884,2886,2887,2887,2889,2894,2899,2905,2911,2916,2804,2809,2816,2824,2834,2843,2851,2856,2861,2868,2877,2887,2898,2910,2921,2931,2940,2949,2958,2968,2977,2985,2993,3003,3014,3023,3029,3033,3034,3037,3040,3043,3046,3050,3052,3054,3054,3054,3052,3050,3048,3045,3042,3036,3030,3022,3012,3e3,2987,2972,2956,2939,2926,2922,2937,2983,3066,3187,3336,3500,3663,3815,3946,4055,4141,4209,4264,4308,4343,4369,4387,4399,4405,4407,4405,4401,4394,4387,4380,4373,4367,4362,4357,4353,4351,4350,4349,4350,4352,4354,4358,4362,4367,4373,4379,4386,4392,4398,4404,4410,4416,4422,4428,4435,4441,4447,4452,4457,4460,4463,4464,4465,4465,4464,4462,4459,4455,4452,4450,4446,4440,4432,4421,4410,4398,4385,4371,4357,4341,4324,4307,4288,4268,4248,4226,4202,4177,4151,4124,4098,4071,4044,4018,3991,3963,3934,3906,3876,3847,3818,3789,3759,3729,3698,3667,3636,3606,3576,3545,3515,3486,3456,3426,3397,3367,3337,3306,3277,3248,3220,3193,3166,3141,3117,3092,3068,3046,3025,3005,2985,2964,2945,2927,2911,2897,2885,2873,2862,2850,2840,2828,2816,2804,2796,2792,2790,2785,2779,2773,2767,2763,2760,2758,2756,2754,2752,2751,2750,2751,2752,2754,2757,2760,2764,2768,2770,2771,2771,2773,2777,2783,2790,2795,2800,2686,2691,2698,2706,2716,2725,2732,2737,2742,2748,2757,2767,2778,2790,2801,2810,2819,2828,2836,2846,2854,2862,2870,2880,2890,2899,2905,2907,2908,2909,2911,2914,2917,2920,2923,2923,2923,2922,2919,2917,2914,2910,2906,2900,2892,2883,2872,2859,2844,2826,2807,2785,2766,2754,2760,2796,2873,2992,3145,3316,3489,3650,3789,3903,3994,4064,4120,4165,4199,4224,4241,4251,4256,4256,4251,4245,4237,4228,4219,4211,4204,4198,4192,4188,4185,4183,4183,4183,4185,4187,4191,4195,4200,4206,4212,4219,4225,4231,4237,4243,4249,4255,4261,4268,4274,4281,4286,4290,4294,4296,4298,4299,4299,4298,4296,4293,4290,4288,4285,4282,4277,4269,4259,4248,4236,4224,4210,4196,4181,4165,4148,4130,4111,4091,4069,4046,4022,3996,3970,3944,3918,3893,3867,3840,3814,3786,3758,3729,3701,3673,3645,3616,3587,3557,3526,3496,3467,3438,3408,3379,3350,3322,3293,3264,3235,3206,3176,3148,3120,3092,3065,3039,3015,2991,2967,2944,2921,2901,2882,2862,2842,2823,2805,2789,2776,2764,2753,2742,2731,2721,2709,2697,2685,2677,2674,2672,2668,2661,2655,2649,2645,2642,2641,2639,2637,2635,2634,2633,2633,2634,2637,2639,2643,2647,2651,2653,2654,2654,2656,2660,2666,2672,2677,2682,2567,2572,2578,2586,2596,2605,2612,2616,2621,2627,2636,2646,2657,2668,2678,2688,2696,2704,2713,2721,2730,2737,2745,2754,2765,2773,2778,2779,2779,2780,2781,2784,2787,2789,2791,2791,2790,2788,2785,2782,2778,2774,2769,2762,2754,2744,2732,2718,2702,2683,2660,2635,2610,2591,2587,2613,2681,2795,2949,3126,3308,3478,3625,3746,3840,3913,3969,4014,4048,4072,4088,4096,4099,4097,4090,4082,4072,4062,4052,4042,4034,4027,4021,4016,4013,4011,4010,4010,4012,4014,4018,4022,4027,4033,4039,4046,4052,4058,4064,4070,4076,4082,4088,4095,4101,4108,4113,4117,4121,4124,4126,4127,4127,4126,4124,4121,4119,4116,4114,4112,4107,4100,4090,4079,4068,4056,4043,4029,4014,3999,3983,3965,3947,3928,3907,3884,3860,3836,3810,3785,3760,3735,3710,3685,3659,3632,3605,3578,3550,3523,3496,3468,3440,3411,3381,3352,3324,3296,3267,3239,3211,3184,3156,3128,3100,3071,3043,3015,2988,2961,2934,2909,2886,2862,2839,2816,2795,2775,2757,2738,2718,2699,2681,2666,2653,2642,2631,2621,2610,2600,2589,2576,2564,2556,2553,2552,2548,2542,2536,2530,2526,2523,2522,2520,2518,2516,2515,2514,2514,2515,2518,2521,2524,2528,2532,2535,2535,2535,2536,2541,2547,2553,2558,2562,2445,2450,2456,2465,2475,2484,2490,2494,2498,2504,2512,2522,2533,2544,2554,2563,2571,2579,2587,2595,2603,2610,2617,2626,2637,2645,2649,2649,2648,2648,2649,2651,2654,2656,2657,2657,2655,2652,2649,2645,2641,2637,2632,2624,2616,2605,2593,2578,2561,2541,2517,2489,2460,2433,2420,2435,2492,2599,2751,2932,3121,3300,3456,3582,3679,3754,3812,3856,3890,3913,3927,3934,3935,3930,3922,3912,3900,3889,3877,3867,3858,3850,3844,3839,3835,3833,3832,3832,3834,3836,3839,3843,3849,3855,3861,3867,3873,3880,3885,3891,3897,3903,3909,3916,3922,3929,3934,3939,3942,3945,3947,3948,3949,3948,3946,3943,3941,3939,3938,3936,3932,3924,3915,3904,3893,3882,3869,3856,3842,3827,3811,3795,3777,3759,3739,3717,3694,3670,3645,3621,3596,3572,3548,3524,3499,3473,3447,3421,3394,3368,3342,3316,3289,3260,3232,3204,3177,3150,3122,3095,3069,3042,3015,2989,2962,2934,2906,2879,2853,2827,2801,2777,2754,2731,2709,2687,2666,2647,2629,2611,2592,2573,2555,2540,2528,2517,2507,2497,2487,2477,2467,2454,2442,2434,2432,2431,2428,2421,2415,2409,2405,2403,2402,2400,2398,2396,2395,2394,2394,2395,2397,2400,2404,2408,2412,2414,2414,2414,2416,2420,2426,2432,2437,2441,2323,2327,2333,2342,2351,2361,2367,2370,2373,2379,2387,2397,2408,2419,2429,2437,2444,2451,2459,2467,2474,2481,2487,2497,2507,2514,2518,2517,2515,2514,2515,2517,2520,2521,2522,2521,2519,2516,2512,2508,2504,2499,2493,2486,2477,2466,2454,2439,2422,2401,2376,2347,2314,2282,2261,2264,2309,2405,2552,2734,2930,3117,3280,3411,3512,3589,3647,3692,3724,3746,3759,3764,3763,3757,3747,3735,3722,3709,3697,3686,3676,3668,3661,3656,3652,3650,3649,3649,3650,3653,3656,3660,3665,3671,3677,3684,3690,3696,3702,3707,3712,3718,3724,3731,3738,3744,3750,3754,3758,3761,3763,3764,3765,3764,3762,3760,3757,3756,3755,3754,3750,3743,3734,3723,3713,3702,3690,3677,3664,3650,3635,3619,3602,3584,3565,3544,3522,3498,3475,3451,3428,3405,3382,3359,3335,3310,3285,3259,3234,3209,3184,3159,3133,3106,3079,3052,3026,3e3,2974,2948,2922,2897,2871,2846,2820,2793,2766,2740,2715,2690,2665,2641,2619,2598,2576,2555,2534,2516,2499,2482,2463,2445,2428,2413,2401,2391,2382,2372,2363,2353,2343,2331,2318,2310,2309,2309,2305,2299,2293,2287,2283,2281,2280,2279,2277,2275,2273,2272,2272,2273,2276,2279,2282,2286,2291,2293,2293,2292,2293,2298,2304,2310,2315,2319,2199,2203,2209,2217,2227,2236,2241,2244,2247,2252,2261,2271,2281,2291,2301,2309,2316,2322,2329,2337,2344,2350,2356,2365,2375,2382,2385,2383,2380,2379,2380,2382,2384,2385,2386,2384,2382,2378,2373,2369,2365,2360,2355,2347,2338,2328,2315,2301,2284,2263,2238,2208,2173,2137,2109,2101,2133,2216,2354,2535,2734,2928,3098,3235,3339,3417,3476,3520,3552,3573,3584,3588,3585,3577,3565,3551,3537,3523,3510,3499,3489,3481,3474,3468,3464,3462,3461,3461,3462,3465,3468,3472,3477,3483,3489,3495,3501,3507,3513,3518,3523,3529,3535,3542,3549,3555,3560,3565,3569,3571,3574,3575,3575,3574,3573,3570,3568,3567,3567,3566,3563,3556,3547,3537,3527,3517,3505,3493,3480,3467,3453,3437,3422,3405,3387,3367,3345,3322,3299,3277,3254,3232,3210,3188,3166,3142,3118,3094,3069,3046,3022,2999,2974,2948,2922,2896,2871,2846,2822,2797,2772,2748,2724,2700,2675,2650,2624,2599,2574,2550,2526,2504,2483,2462,2441,2420,2401,2384,2368,2351,2333,2315,2298,2284,2273,2264,2255,2246,2237,2228,2218,2206,2193,2185,2184,2185,2182,2176,2170,2164,2160,2158,2157,2156,2154,2152,2151,2150,2150,2151,2153,2156,2159,2163,2168,2170,2170,2169,2170,2174,2181,2187,2192,2195,2073,2077,2083,2091,2101,2109,2115,2117,2119,2124,2132,2142,2152,2162,2171,2179,2185,2191,2198,2205,2212,2217,2223,2232,2242,2248,2250,2247,2244,2242,2243,2245,2247,2248,2248,2246,2243,2238,2234,2229,2225,2221,2215,2208,2199,2189,2176,2162,2146,2126,2101,2071,2036,1997,1964,1947,1965,2034,2161,2337,2538,2737,2912,3053,3160,3239,3297,3341,3372,3392,3402,3404,3399,3390,3377,3362,3347,3332,3319,3307,3297,3288,3281,3276,3272,3270,3269,3269,3270,3272,3275,3279,3284,3290,3296,3302,3308,3314,3319,3324,3329,3334,3341,3347,3354,3360,3366,3370,3374,3377,3379,3380,3380,3380,3378,3376,3374,3373,3373,3374,3371,3365,3356,3346,3336,3326,3315,3304,3292,3279,3265,3251,3236,3220,3203,3184,3163,3141,3119,3098,3076,3055,3035,3014,2992,2970,2947,2924,2901,2878,2856,2834,2810,2786,2761,2737,2713,2690,2666,2642,2619,2597,2574,2551,2528,2503,2478,2454,2431,2408,2385,2363,2343,2324,2304,2284,2265,2249,2234,2218,2201,2183,2167,2154,2143,2134,2126,2117,2109,2101,2092,2079,2067,2059,2058,2059,2057,2051,2045,2040,2036,2034,2033,2032,2030,2028,2027,2026,2026,2027,2029,2031,2034,2039,2044,2046,2045,2044,2045,2050,2056,2062,2067,2070,1944,1948,1954,1961,1971,1979,1984,1986,1987,1992,2e3,2010,2020,2029,2038,2045,2050,2056,2062,2069,2075,2080,2086,2094,2104,2110,2111,2108,2104,2102,2103,2105,2106,2107,2106,2105,2101,2096,2092,2087,2083,2079,2073,2066,2057,2047,2035,2021,2005,1985,1960,1930,1894,1853,1815,1792,1802,1862,1983,2155,2355,2553,2729,2869,2975,3052,3110,3152,3182,3200,3209,3210,3205,3194,3181,3165,3150,3135,3121,3109,3099,3091,3084,3078,3075,3072,3071,3071,3073,3075,3078,3082,3086,3092,3098,3104,3109,3115,3120,3125,3129,3134,3140,3147,3154,3160,3165,3169,3173,3176,3178,3179,3179,3179,3177,3175,3173,3173,3173,3174,3172,3166,3157,3148,3139,3129,3119,3108,3096,3084,3072,3058,3044,3029,3013,2995,2975,2954,2933,2913,2892,2873,2853,2834,2813,2792,2771,2749,2727,2706,2685,2664,2642,2619,2595,2572,2550,2528,2505,2483,2461,2440,2418,2397,2375,2352,2328,2305,2283,2261,2239,2219,2200,2182,2163,2144,2126,2111,2096,2082,2065,2048,2033,2020,2010,2001,1994,1986,1978,1970,1962,1950,1937,1930,1929,1931,1929,1923,1917,1912,1908,1907,1906,1905,1903,1901,1900,1899,1899,1900,1901,1904,1907,1912,1916,1918,1918,1917,1918,1922,1928,1934,1938,1941,1813,1817,1822,1830,1839,1847,1851,1852,1854,1859,1866,1875,1885,1894,1902,1908,1913,1919,1925,1931,1937,1941,1946,1954,1964,1970,1970,1967,1962,1960,1961,1963,1964,1964,1964,1962,1958,1953,1948,1944,1940,1936,1930,1923,1915,1904,1893,1879,1864,1844,1820,1790,1753,1711,1670,1641,1644,1697,1811,1978,2174,2370,2543,2681,2784,2860,2915,2956,2984,3002,3009,3010,3004,2993,2979,2963,2948,2933,2919,2907,2897,2889,2882,2877,2873,2871,2870,2870,2871,2873,2876,2879,2884,2890,2895,2901,2906,2911,2916,2921,2925,2930,2936,2942,2948,2954,2959,2964,2967,2970,2972,2973,2973,2973,2971,2969,2968,2967,2968,2969,2967,2961,2953,2944,2936,2927,2917,2907,2896,2885,2873,2860,2847,2833,2818,2801,2782,2763,2743,2723,2704,2686,2668,2649,2630,2610,2590,2570,2549,2529,2510,2490,2469,2448,2426,2404,2383,2362,2341,2320,2300,2280,2260,2240,2219,2197,2175,2153,2133,2112,2091,2072,2054,2037,2019,2001,1984,1970,1957,1943,1927,1911,1896,1884,1874,1867,1860,1852,1845,1838,1830,1818,1806,1799,1799,1801,1799,1794,1788,1783,1779,1778,1777,1776,1775,1773,1771,1770,1770,1771,1773,1775,1778,1782,1787,1789,1788,1787,1788,1792,1798,1804,1808,1811,1681,1684,1689,1696,1705,1712,1716,1717,1719,1723,1730,1739,1748,1756,1764,1770,1775,1779,1785,1791,1796,1800,1805,1812,1821,1827,1827,1823,1819,1817,1817,1819,1819,1820,1819,1817,1813,1808,1804,1799,1795,1791,1786,1779,1771,1761,1750,1737,1722,1703,1680,1650,1614,1571,1528,1496,1492,1538,1644,1805,1996,2187,2355,2489,2589,2662,2715,2753,2780,2796,2803,2803,2796,2785,2771,2756,2740,2726,2712,2701,2691,2683,2676,2671,2667,2665,2664,2664,2665,2667,2670,2673,2678,2683,2688,2694,2699,2704,2708,2712,2717,2721,2726,2732,2739,2744,2749,2753,2756,2759,2761,2762,2763,2762,2761,2759,2757,2757,2758,2759,2758,2752,2745,2736,2728,2720,2711,2701,2691,2681,2670,2658,2646,2633,2619,2603,2585,2567,2548,2530,2512,2495,2478,2461,2443,2425,2406,2387,2367,2349,2331,2313,2293,2273,2252,2232,2213,2193,2174,2155,2136,2117,2098,2079,2060,2040,2019,1999,1979,1960,1940,1922,1906,1890,1873,1856,1840,1827,1815,1802,1787,1772,1758,1746,1737,1730,1724,1717,1710,1704,1696,1685,1673,1667,1667,1669,1667,1662,1657,1652,1648,1647,1647,1646,1644,1642,1641,1640,1640,1641,1642,1645,1647,1652,1656,1658,1657,1656,1657,1661,1666,1672,1676,1678,1546,1550,1554,1561,1569,1576,1580,1581,1582,1586,1593,1601,1609,1617,1624,1629,1634,1638,1643,1649,1654,1657,1661,1668,1677,1682,1682,1678,1674,1671,1672,1673,1674,1674,1673,1671,1667,1662,1658,1654,1650,1646,1641,1634,1626,1617,1606,1594,1580,1562,1539,1511,1475,1433,1389,1354,1346,1385,1484,1637,1820,2004,2166,2294,2389,2458,2508,2545,2570,2585,2591,2590,2583,2572,2558,2543,2528,2514,2501,2490,2481,2473,2467,2462,2458,2456,2455,2455,2456,2458,2460,2464,2468,2473,2478,2483,2487,2492,2496,2500,2504,2508,2513,2519,2525,2530,2535,2539,2542,2544,2546,2547,2548,2547,2546,2544,2543,2543,2544,2545,2544,2539,2532,2524,2516,2509,2500,2492,2482,2473,2462,2452,2440,2428,2415,2400,2384,2367,2350,2333,2316,2300,2285,2269,2253,2235,2218,2200,2182,2165,2149,2132,2114,2095,2076,2057,2039,2022,2004,1986,1968,1951,1933,1916,1898,1879,1860,1841,1823,1805,1787,1770,1755,1740,1725,1709,1694,1682,1671,1658,1645,1631,1618,1607,1599,1592,1586,1580,1574,1568,1560,1550,1539,1533,1533,1535,1534,1529,1524,1519,1516,1515,1515,1514,1512,1511,1509,1508,1508,1509,1511,1513,1515,1519,1523,1525,1525,1523,1524,1528,1533,1538,1542,1544,1411,1414,1418,1424,1432,1438,1442,1442,1443,1447,1453,1461,1468,1476,1482,1487,1491,1495,1499,1505,1509,1512,1516,1523,1530,1535,1535,1531,1527,1524,1525,1526,1526,1526,1526,1523,1520,1515,1511,1507,1503,1499,1495,1489,1481,1472,1462,1451,1437,1420,1399,1372,1338,1297,1253,1216,1204,1238,1329,1473,1646,1821,1974,2096,2185,2250,2297,2331,2354,2368,2373,2372,2365,2354,2341,2326,2312,2299,2286,2276,2267,2260,2254,2249,2245,2243,2243,2243,2243,2245,2247,2251,2254,2259,2264,2268,2273,2277,2281,2284,2288,2292,2297,2302,2307,2312,2317,2320,2323,2325,2327,2328,2329,2328,2327,2326,2324,2324,2326,2327,2326,2321,2315,2307,2301,2293,2286,2278,2269,2260,2251,2241,2231,2220,2208,2194,2179,2163,2148,2132,2117,2102,2088,2074,2058,2043,2027,2010,1994,1978,1963,1948,1932,1914,1897,1880,1863,1847,1830,1814,1798,1782,1766,1750,1734,1717,1699,1681,1665,1648,1632,1616,1602,1589,1574,1560,1546,1535,1525,1514,1501,1488,1476,1466,1458,1453,1447,1441,1436,1430,1424,1414,1404,1398,1398,1400,1399,1395,1390,1386,1383,1381,1381,1381,1379,1378,1376,1376,1375,1376,1377,1379,1382,1386,1389,1391,1390,1389,1390,1393,1398,1403,1407,1409,1274,1276,1280,1286,1293,1299,1302,1302,1303,1306,1312,1319,1326,1333,1339,1343,1347,1350,1354,1359,1363,1366,1369,1375,1382,1387,1386,1382,1378,1376,1376,1377,1378,1378,1377,1375,1371,1367,1363,1359,1356,1352,1348,1342,1335,1327,1318,1307,1294,1279,1259,1233,1201,1162,1120,1083,1068,1096,1180,1313,1475,1638,1781,1894,1978,2037,2081,2112,2133,2145,2150,2148,2142,2132,2119,2106,2092,2079,2068,2058,2050,2043,2037,2033,2030,2028,2027,2027,2028,2029,2031,2034,2038,2042,2046,2051,2055,2058,2062,2065,2069,2072,2077,2081,2086,2091,2095,2098,2101,2103,2105,2106,2106,2106,2105,2103,2102,2102,2104,2105,2104,2100,2094,2087,2081,2074,2068,2060,2053,2045,2036,2027,2018,2008,1997,1985,1971,1957,1942,1928,1914,1901,1888,1875,1861,1847,1832,1818,1803,1789,1775,1761,1746,1731,1715,1699,1684,1670,1655,1640,1625,1611,1596,1582,1567,1551,1535,1520,1504,1489,1474,1460,1447,1435,1422,1409,1397,1386,1377,1367,1355,1344,1333,1324,1317,1311,1307,1301,1296,1291,1285,1276,1267,1261,1262,1264,1263,1259,1255,1251,1248,1247,1247,1246,1245,1244,1242,1241,1241,1242,1243,1245,1247,1251,1254,1256,1255,1254,1255,1258,1262,1267,1270,1272,1135,1138,1141,1146,1153,1158,1161,1161,1161,1165,1170,1176,1182,1189,1194,1198,1201,1204,1208,1212,1215,1218,1221,1226,1233,1236,1236,1232,1228,1226,1226,1227,1228,1228,1227,1225,1221,1218,1214,1210,1207,1204,1200,1195,1188,1181,1172,1163,1151,1137,1119,1095,1065,1029,989,953,937,960,1035,1157,1306,1455,1587,1690,1766,1821,1860,1889,1908,1918,1922,1921,1915,1905,1893,1881,1868,1857,1846,1837,1830,1823,1818,1814,1811,1810,1809,1809,1809,1811,1813,1815,1819,1822,1826,1830,1834,1837,1840,1843,1846,1850,1853,1858,1862,1867,1870,1873,1875,1877,1879,1880,1880,1880,1879,1878,1877,1877,1878,1879,1879,1875,1870,1864,1858,1852,1846,1840,1833,1826,1818,1810,1802,1793,1783,1772,1760,1747,1734,1721,1709,1697,1685,1674,1661,1649,1636,1622,1609,1597,1584,1572,1559,1545,1530,1517,1503,1490,1477,1463,1450,1437,1424,1412,1399,1384,1370,1356,1342,1329,1315,1302,1291,1280,1268,1256,1245,1236,1228,1219,1209,1198,1188,1180,1174,1169,1165,1160,1155,1151,1146,1138,1129,1124,1125,1126,1126,1122,1118,1115,1112,1111,1111,1111,1109,1108,1107,1106,1106,1107,1108,1109,1111,1115,1118,1119,1119,1118,1118,1121,1125,1129,1132,1134,996,998,1001,1005,1011,1016,1018,1018,1019,1022,1026,1032,1037,1043,1048,1051,1054,1056,1060,1063,1066,1068,1071,1076,1082,1085,1084,1081,1077,1076,1076,1076,1077,1077,1076,1074,1071,1067,1064,1061,1058,1055,1051,1047,1041,1034,1027,1018,1008,995,979,958,931,897,860,826,810,829,895,1004,1138,1273,1391,1484,1552,1601,1636,1661,1678,1688,1691,1689,1684,1675,1664,1653,1642,1631,1622,1613,1607,1601,1596,1593,1590,1589,1588,1588,1589,1590,1592,1594,1597,1600,1604,1607,1610,1613,1616,1619,1621,1624,1628,1632,1636,1639,1643,1645,1647,1649,1650,1651,1652,1651,1651,1649,1648,1649,1650,1651,1650,1647,1642,1637,1632,1627,1622,1616,1610,1604,1597,1590,1583,1575,1566,1557,1546,1534,1523,1512,1501,1490,1480,1470,1459,1448,1436,1425,1413,1402,1391,1381,1369,1356,1344,1332,1320,1308,1296,1285,1273,1262,1251,1239,1228,1215,1202,1190,1178,1166,1154,1143,1133,1123,1113,1103,1093,1085,1077,1070,1060,1051,1042,1035,1029,1025,1022,1018,1013,1010,1005,998,990,986,986,988,987,984,981,977,975,974,974,974,973,972,971,970,970,970,971,973,975,977,980,982,981,980,981,983,987,991,993,994,855,857,860,864,869,873,875,875,875,878,882,886,891,896,900,903,905,908,910,914,916,918,920,924,929,932,932,929,925,924,924,924,925,925,924,922,919,916,913,910,908,905,902,898,893,887,881,873,864,853,839,820,796,767,733,702,686,702,759,855,972,1091,1194,1276,1335,1378,1408,1430,1445,1453,1456,1454,1449,1442,1432,1422,1412,1403,1395,1387,1381,1377,1373,1369,1367,1366,1365,1365,1366,1367,1368,1370,1373,1376,1379,1382,1384,1387,1389,1392,1394,1397,1399,1403,1406,1410,1413,1415,1417,1418,1419,1420,1420,1420,1419,1418,1418,1418,1419,1420,1420,1417,1413,1408,1404,1399,1395,1390,1385,1379,1374,1367,1361,1355,1347,1339,1329,1319,1310,1300,1290,1281,1273,1264,1255,1245,1235,1225,1215,1206,1196,1187,1177,1166,1155,1145,1135,1125,1115,1104,1095,1085,1075,1065,1056,1045,1034,1023,1013,1002,992,982,974,965,957,947,939,932,926,919,911,903,895,889,884,881,878,874,871,867,863,857,850,846,847,849,848,845,842,839,837,837,837,836,836,835,834,833,833,833,834,835,837,840,842,843,843,842,842,844,848,851,853,854,714,716,718,721,725,729,731,731,731,733,736,740,744,748,752,754,756,758,760,763,765,766,768,772,776,778,778,775,773,771,771,772,772,772,771,770,767,765,762,760,758,755,753,749,745,740,735,728,721,711,699,683,663,637,608,581,567,579,627,708,808,909,997,1066,1116,1152,1178,1196,1209,1216,1218,1216,1212,1205,1197,1189,1180,1173,1165,1159,1154,1150,1147,1144,1142,1141,1140,1140,1141,1142,1143,1145,1147,1149,1152,1154,1157,1159,1161,1163,1165,1167,1169,1172,1175,1178,1180,1182,1184,1185,1186,1187,1187,1187,1186,1185,1185,1185,1186,1187,1186,1184,1181,1177,1173,1170,1166,1162,1157,1153,1148,1143,1138,1132,1126,1119,1111,1103,1094,1086,1078,1071,1064,1056,1048,1040,1032,1024,1015,1007,1e3,992,983,974,965,957,948,940,931,923,914,906,898,890,882,873,863,854,846,837,828,820,813,806,799,791,784,778,773,767,761,754,747,742,738,735,733,730,727,724,721,715,710,706,707,708,708,706,703,701,699,698,698,698,697,697,696,695,695,696,696,697,699,701,703,704,703,703,703,705,708,710,712,713,572,573,575,578,581,584,585,585,585,587,590,593,596,600,602,604,606,607,609,611,613,614,616,619,622,624,623,621,619,618,618,618,618,618,618,616,615,612,610,608,607,605,603,600,596,592,588,583,577,569,559,546,530,509,485,462,450,459,498,564,645,727,798,854,895,924,945,960,970,975,977,976,972,967,960,954,947,940,934,930,925,922,919,917,916,915,914,914,915,915,916,918,919,921,923,925,927,929,931,932,934,935,937,940,942,945,946,948,949,950,951,952,952,952,951,950,950,950,951,952,951,950,947,944,941,938,935,931,928,924,920,916,912,908,903,897,891,884,877,871,865,859,853,847,841,834,827,821,814,808,801,795,788,781,774,767,760,753,746,740,733,727,720,714,707,700,692,685,678,671,664,658,652,646,640,634,628,624,619,615,610,604,599,595,591,589,587,585,582,580,577,573,569,566,566,567,567,565,563,561,560,560,560,559,559,558,557,557,557,557,558,559,560,561,563,564,564,563,563,565,567,569,571,571,430,430,432,434,436,439,440,440,440,441,443,445,448,450,452,454,455,456,457,459,460,461,462,465,467,468,468,467,465,464,464,464,464,464,464,463,461,460,458,457,455,454,452,450,448,445,441,437,433,427,419,410,397,381,362,345,335,342,371,421,483,545,599,642,673,695,711,722,729,733,735,734,731,727,722,717,711,706,702,698,695,693,691,689,688,687,687,687,687,688,688,689,691,692,694,695,697,698,699,700,701,703,704,706,708,710,711,712,713,714,714,715,715,715,715,714,714,714,714,715,715,714,711,709,707,705,702,700,697,694,692,689,685,682,678,674,669,664,659,654,650,645,641,636,632,627,622,617,611,607,602,597,592,587,581,576,571,566,561,556,551,546,541,536,531,525,520,514,509,504,499,494,489,485,481,476,472,468,465,462,458,454,450,446,444,442,441,439,437,436,433,430,427,425,425,426,426,424,423,421,420,420,420,420,419,419,419,418,418,418,419,419,420,421,423,423,423,423,423,424,426,427,428,429,287,287,288,289,291,293,293,293,293,294,296,297,299,300,302,303,304,304,305,306,307,308,309,310,312,313,312,311,310,309,309,310,310,310,309,309,308,307,306,305,304,303,302,300,299,296,294,292,288,285,280,273,264,254,241,229,222,227,246,280,321,363,400,428,449,464,474,482,487,490,491,490,488,485,482,478,475,472,469,466,464,462,461,460,459,459,458,458,459,459,459,460,461,462,463,464,465,466,467,467,468,469,470,471,473,474,475,475,476,477,477,477,477,477,477,477,476,476,477,477,477,476,475,473,472,470,469,467,465,464,462,460,458,455,453,450,447,443,440,437,434,431,428,425,422,418,415,412,408,405,402,399,395,392,388,384,381,378,374,371,368,364,361,358,354,351,347,343,340,336,333,330,327,324,321,318,315,313,310,308,305,303,300,298,296,295,294,293,292,291,289,287,285,283,284,284,284,283,282,281,280,280,280,280,280,280,279,279,279,279,279,280,280,281,282,282,282,282,282,283,284,285,286,286,143,144,144,145,146,146,147,147,147,147,148,149,150,150,151,151,152,152,153,153,154,154,154,155,156,156,156,156,155,155,155,155,155,155,155,154,154,153,153,152,152,151,151,150,149,148,147,146,144,142,140,136,132,127,120,114,111,113,123,140,161,182,200,214,225,232,237,241,244,245,246,245,244,243,241,239,238,236,235,233,232,231,231,230,230,229,229,229,229,230,230,230,231,231,232,232,233,233,233,234,234,235,235,236,236,237,237,238,238,238,239,239,239,239,239,239,238,238,239,239,239,238,238,237,236,235,235,234,233,232,231,230,229,228,227,225,224,222,220,219,217,215,214,212,211,209,208,206,204,203,201,199,198,196,194,192,191,189,187,186,184,182,181,179,177,175,174,172,170,168,167,165,163,162,161,159,158,156,155,154,153,151,150,149,148,148,147,147,146,145,145,144,142,142,142,142,142,142,141,141,140,140,140,140,140,140,140,140,140,140,140,140,140,141,141,141,141,141,141,141,142,143,143,143,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],zPolo:.5161,grade:56,lim:1.05,zMax:.6,u:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,9,27,42,53,60,63,63,60,52,40,25,7,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,10,41,67,90,109,124,135,142,146,146,143,135,124,108,89,66,39,9,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,18,54,88,118,145,168,187,202,213,221,225,225,222,214,203,188,169,146,119,89,54,14,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,48,89,127,161,192,218,241,261,276,288,296,300,301,297,290,279,264,245,223,196,165,131,92,50,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,21,71,116,158,196,230,261,288,311,331,346,358,367,371,372,369,362,351,336,318,295,269,239,204,166,124,77,26,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,33,85,135,181,223,261,296,326,354,377,397,413,425,434,438,439,437,430,419,405,387,364,338,308,274,236,194,147,97,42,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,36,92,145,195,241,283,322,357,388,415,439,459,476,488,497,502,503,500,494,484,470,452,430,404,374,340,302,260,214,164,110,51,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,29,90,148,201,251,298,340,379,414,446,473,497,518,534,547,556,561,563,561,555,545,531,513,491,466,436,403,365,323,278,228,174,116,54,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,15,80,142,199,253,304,350,393,432,468,499,527,552,572,589,602,612,617,619,617,611,601,588,571,549,524,495,461,424,383,338,288,234,177,115,48,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,61,127,189,247,301,352,399,442,481,517,549,577,602,623,640,653,663,669,671,669,664,655,641,624,603,579,550,517,480,439,394,345,291,234,172,106,37,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,33,104,170,232,291,345,396,443,487,527,563,595,623,648,670,687,701,711,717,719,718,713,704,691,675,654,629,601,568,532,491,447,398,345,288,226,161,91,17,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,73,143,210,272,331,386,437,484,528,568,604,637,666,691,712,730,744,754,761,764,763,758,750,737,721,701,677,649,616,580,540,496,448,395,338,277,212,142,69,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,35,109,179,246,308,367,422,473,521,565,605,642,675,704,729,751,769,784,794,801,805,804,800,791,779,764,744,720,693,661,625,585,542,494,442,385,325,260,190,117,39,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,67,141,211,277,340,399,454,506,554,598,639,675,709,738,764,786,804,819,830,838,841,841,837,829,818,802,783,760,733,702,667,627,584,536,485,429,369,304,235,162,84,3,0,0,0,0,0,0,0,0,0,0,0,0,0,17,95,169,239,306,368,428,483,535,583,627,668,705,739,768,794,817,836,851,862,870,874,874,871,864,853,838,819,796,770,739,704,666,623,576,525,469,409,345,277,204,126,43,0,0,0,0,0,0,0,0,0,0,0,0,0,41,119,193,263,330,393,452,508,560,608,652,693,731,765,795,821,844,863,879,890,899,903,904,901,894,883,869,851,829,803,772,738,700,658,612,561,506,447,383,315,243,166,84,3,0,0,0,0,0,0,0,0,0,0,0,0,61,138,213,283,350,413,472,528,580,629,674,715,753,787,817,844,867,886,902,915,923,928,929,927,920,910,897,879,857,832,802,769,731,690,644,594,540,481,418,350,278,202,121,36,0,0,0,0,0,0,0,0,0,0,0,0,76,154,229,299,366,429,489,545,597,646,691,732,770,804,835,862,886,906,922,935,944,949,951,949,943,934,920,903,882,858,829,796,759,718,673,624,570,512,449,383,311,235,155,69,0,0,0,0,0,0,0,0,0,0,0,5,88,166,241,311,378,442,501,557,610,659,704,746,784,818,849,877,901,921,938,951,960,966,968,967,962,953,940,924,904,880,851,819,783,743,698,650,597,540,478,412,341,266,186,101,12,0,0,0,0,0,0,0,0,0,0,16,96,174,249,319,386,450,510,566,618,668,713,755,793,828,860,887,912,932,949,963,973,979,982,981,977,969,957,941,921,898,871,839,804,764,721,673,621,564,503,438,367,293,213,129,41,0,0,0,0,0,0,0,0,0,0,17,100,178,253,323,391,454,514,570,623,672,718,760,799,834,866,894,918,939,957,971,981,988,992,991,988,980,969,954,935,912,886,855,821,782,739,692,641,585,525,460,391,317,238,155,66,0,0,0,0,0,0,0,0,0,0,17,100,178,253,324,391,454,514,571,624,673,719,761,800,836,867,896,921,942,960,975,986,993,997,998,995,988,977,963,945,923,898,868,834,797,755,709,658,603,544,480,412,338,260,178,90,3,0,0,0,0,0,0,0,0,0,16,97,175,249,320,387,450,511,567,620,670,716,758,797,833,865,894,919,941,960,975,986,994,999,1e3,997,991,982,968,951,930,906,877,844,808,767,722,672,618,560,497,429,357,280,198,111,19,0,0,0,0,0,0,0,0,0,10,90,167,241,312,379,443,503,559,612,662,708,751,790,826,859,888,913,936,955,970,982,991,996,998,996,991,982,970,954,934,910,882,851,815,775,731,683,630,573,511,444,373,296,215,129,38,0,0,0,0,0,0,0,0,0,2,78,155,229,300,367,430,491,547,600,650,697,740,779,815,848,877,903,926,946,962,974,984,989,992,991,987,979,967,952,933,911,884,854,819,780,737,690,639,582,521,456,386,310,230,145,54,0,0,0,0,0,0,0,0,0,0,61,139,213,283,350,414,474,531,584,634,681,724,764,800,833,863,889,912,932,949,962,972,978,982,982,978,971,961,947,929,907,882,853,819,782,740,694,644,589,529,465,396,321,242,158,68,0,0,0,0,0,0,0,0,0,0,41,118,192,263,330,394,454,511,564,614,661,704,744,780,814,844,870,894,914,931,945,956,963,967,968,965,959,950,937,921,900,876,848,816,780,740,696,646,593,534,471,403,330,252,168,80,0,0,0,0,0,0,0,0,0,0,16,93,168,238,305,369,429,486,540,590,636,680,720,756,790,820,847,871,892,910,924,935,943,948,950,948,944,935,924,908,889,867,840,810,775,737,693,646,594,537,475,408,336,259,177,89,0,0,0,0,0,0,0,0,0,0,0,65,139,209,277,340,400,457,511,561,608,651,691,728,762,792,820,844,865,883,898,910,919,925,928,927,923,916,906,892,875,854,829,800,767,730,688,642,591,536,476,410,340,264,183,97,5,0,0,0,0,0,0,0,0,0,0,32,106,177,244,307,367,424,478,528,574,618,658,695,729,760,788,812,834,853,868,881,891,897,901,901,899,893,884,872,856,837,813,786,755,719,680,635,586,533,474,410,341,267,187,102,12,0,0,0,0,0,0,0,0,0,0,0,69,139,207,270,330,387,440,490,537,581,621,658,692,723,751,776,798,817,833,847,857,865,869,871,870,866,858,847,833,816,794,769,740,706,668,626,578,526,469,407,340,267,189,106,18,0,0,0,0,0,0,0,0,0,0,0,27,98,165,229,289,345,398,448,495,539,579,616,650,682,710,735,758,777,794,808,819,828,833,836,836,834,828,819,806,791,771,748,721,689,653,613,568,518,463,402,337,265,189,106,18,0,0,0,0,0,0,0,0,0,0,0,0,53,120,183,243,299,352,402,449,492,533,570,604,635,664,689,712,732,749,764,776,786,792,797,798,797,793,786,775,762,745,724,699,669,636,597,554,506,453,395,331,262,186,105,18,0,0,0,0,0,0,0,0,0,0,0,0,3,70,133,193,249,302,352,398,441,482,519,553,585,613,639,662,682,700,715,728,738,746,752,755,755,753,748,740,729,714,696,673,646,615,579,538,493,441,385,323,256,182,103,17,0,0,0,0,0,0,0,0,0,0,0,0,0,18,79,138,194,247,296,343,386,426,463,498,529,557,583,606,627,645,661,675,686,695,702,707,709,709,706,701,692,680,664,644,620,591,558,520,476,427,373,313,248,177,100,17,0,0,0,0,0,0,0,0,0,0,0,0,0,0,21,80,135,187,237,283,326,366,403,437,468,497,523,546,567,585,602,616,628,638,647,653,657,660,659,656,650,641,628,612,590,565,534,499,458,411,359,302,238,169,94,15,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,15,71,124,173,219,261,301,338,372,403,431,457,480,501,520,537,552,565,576,586,594,600,605,607,607,605,599,589,576,558,535,508,475,437,393,344,288,227,160,87,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,55,104,150,192,232,268,302,333,361,386,409,430,449,466,481,495,508,519,529,537,545,550,554,555,552,547,537,523,503,479,449,414,373,326,273,214,149,78,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,30,76,119,158,194,227,257,285,310,333,354,373,390,405,419,433,445,457,468,479,488,495,500,502,500,495,484,469,448,422,389,351,306,256,199,136,67,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,40,79,114,147,177,204,229,251,272,290,307,322,337,351,365,379,392,406,419,431,441,447,451,450,444,432,415,392,363,327,286,238,183,122,55,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,30,63,92,118,142,164,184,201,218,233,247,262,277,292,309,326,344,361,376,389,398,402,401,394,380,361,335,302,263,218,166,107,42,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,27,51,71,90,107,122,136,150,165,180,198,217,239,262,285,307,326,342,352,356,354,345,329,306,276,240,197,147,91,28,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,9,19,32,46,59,74,93,116,142,172,203,233,261,283,300,310,313,308,296,276,250,216,175,128,73,13,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,34,73,114,154,192,223,248,264,271,271,262,246,222,191,153,107,55,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,18,70,121,163,196,218,231,234,229,216,194,166,129,86,36,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,51,106,146,175,192,199,197,186,167,140,106,64,15,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,54,102,135,156,165,165,156,139,114,81,41,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,14,65,100,122,133,135,127,111,88,57,18,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,36,70,92,103,106,99,84,62,32,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,14,44,65,75,77,71,57,35,6,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,21,39,48,50,43,30,8,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,14,22,22,16,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]};var f9={polo:[0,0],voltas:224,aneis:48,angulo:[0,.0342,.0683,.1022,.1359,.1693,.2024,.2349,.267,.2986,.3295,.3598,.3894,.4186,.4475,.4752,.5024,.5292,.5556,.5819,.6075,.6331,.6582,.6833,.7083,.7336,.7592,.7848,.8106,.8365,.8624,.8886,.9147,.9408,.967,.9931,1.0191,1.0449,1.0708,1.0968,1.1228,1.1489,1.1751,1.2016,1.2284,1.2553,1.282,1.309,1.3366,1.3647,1.393,1.4213,1.4498,1.4784,1.5072,1.5362,1.5652,1.5942,1.6231,1.652,1.6807,1.7093,1.7376,1.7659,1.7941,1.8219,1.8491,1.8759,1.9027,1.9297,1.9562,1.9826,2.0087,2.0347,2.0607,2.0866,2.1124,2.1384,2.1645,2.1906,2.2168,2.2429,2.269,2.2951,2.321,2.3468,2.3724,2.3981,2.4235,2.4485,2.4736,2.4987,2.5241,2.5497,2.5757,2.6022,2.6287,2.6558,2.6832,2.7116,2.7408,2.7702,2.8003,2.831,2.8623,2.8941,2.9265,2.9594,2.9926,3.0262,3.0601,3.0941,3.1283,3.1625,3.1967,3.2309,3.2648,3.2984,3.3318,3.365,3.3977,3.4296,3.4609,3.4916,3.5218,3.5518,3.581,3.6101,3.6384,3.6662,3.6932,3.7194,3.7453,3.7708,3.7967,3.8228,3.8487,3.8744,3.8997,3.925,3.9507,3.9768,4.0029,4.029,4.0553,4.0815,4.1078,4.134,4.1602,4.1863,4.2125,4.2386,4.2647,4.2909,4.3171,4.3433,4.3699,4.3969,4.4239,4.4515,4.4791,4.5067,4.5347,4.5629,4.5914,4.62,4.6488,4.6778,4.7068,4.7358,4.7647,4.7936,4.8223,4.8509,4.8792,4.9073,4.935,4.9626,4.9902,5.0174,5.0444,5.0712,5.0975,5.1237,5.1499,5.176,5.2021,5.2283,5.2545,5.2806,5.3068,5.333,5.3593,5.3856,5.4118,5.4379,5.464,5.4899,5.5153,5.5405,5.5661,5.5919,5.6179,5.644,5.6696,5.6952,5.7214,5.7479,5.7756,5.8035,5.8325,5.8615,5.8912,5.9214,5.9519,5.9829,6.0146,6.047,6.0801,6.1134,6.1469,6.1807,6.2148,6.249],raio:[.8481,.8487,.8501,.8526,.8561,.8605,.8658,.8721,.8793,.8874,.8964,.9062,.9168,.9274,.9382,.9507,.9635,.9764,.9893,1.0019,1.015,1.0277,1.0405,1.0528,1.0647,1.0752,1.0837,1.0918,1.0985,1.104,1.1079,1.1095,1.1099,1.1096,1.1094,1.1084,1.105,1.0995,1.0933,1.0871,1.0805,1.0732,1.0659,1.0587,1.0524,1.0457,1.0376,1.0298,1.0236,1.0195,1.0158,1.0114,1.0075,1.0044,1.0021,1.0007,1.0001,1.0004,1.0015,1.0034,1.0062,1.0098,1.0141,1.0181,1.0218,1.0271,1.0345,1.0427,1.05,1.0561,1.0631,1.0703,1.0778,1.0846,1.0909,1.0971,1.1031,1.1074,1.1092,1.1095,1.1098,1.1097,1.1087,1.1058,1.1008,1.0946,1.087,1.0786,1.069,1.0574,1.0453,1.0327,1.02,1.007,.9941,.9816,.9684,.9557,.9429,.9315,.921,.9102,.9001,.8908,.8824,.8748,.8682,.8624,.8577,.8538,.851,.8491,.8482,.8482,.8479,.8489,.8518,.8559,.8606,.865,.8712,.8789,.8876,.8971,.907,.9167,.9275,.9377,.949,.9608,.9734,.9869,1.0002,1.0137,1.0257,1.0365,1.0471,1.0577,1.0685,1.0787,1.0868,1.0924,1.0975,1.1013,1.1029,1.1039,1.105,1.1041,1.1013,1.0972,1.093,1.0877,1.0813,1.0746,1.0672,1.0592,1.0519,1.0455,1.0386,1.0336,1.0279,1.0216,1.0161,1.0114,1.0075,1.0044,1.0021,1.0007,1.0001,1.0004,1.0015,1.0034,1.0062,1.0098,1.0142,1.0194,1.0254,1.0316,1.0365,1.0427,1.0495,1.0561,1.0641,1.0718,1.0788,1.0852,1.0911,1.0956,1.0998,1.1032,1.105,1.1043,1.1032,1.1021,1.0993,1.0944,1.0891,1.0822,1.0726,1.0619,1.0512,1.0407,1.0299,1.0186,1.0055,.992,.9787,.9654,.9537,.9419,.9316,.9208,.9107,.901,.8912,.8822,.8741,.8671,.8623,.8577,.8533,.8499,.848,.8481],z:[5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4998,4998,4998,4998,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4998,4998,4998,4998,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4998,4998,4998,4998,4998,4998,4998,4998,4998,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4998,4998,4998,4998,4998,4998,4998,4998,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4996,4996,4996,4996,4996,4996,4996,4996,4995,4995,4995,4995,4995,4995,4994,4994,4994,4994,4994,4994,4994,4994,4994,4995,4995,4995,4995,4995,4996,4996,4996,4996,4996,4997,4997,4997,4997,4997,4997,4997,4997,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4997,4997,4997,4997,4997,4997,4997,4997,4996,4996,4996,4996,4996,4995,4995,4995,4995,4995,4994,4994,4994,4994,4994,4994,4994,4994,4994,4994,4995,4995,4995,4995,4995,4995,4996,4996,4996,4996,4996,4996,4996,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4996,4996,4996,4996,4996,4996,4996,4995,4995,4995,4995,4995,4995,4994,4994,4994,4994,4994,4994,4994,4994,4994,4994,4994,4995,4995,4995,4995,4995,4996,4996,4996,4996,4996,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4996,4996,4996,4996,4996,4995,4995,4995,4995,4995,4994,4994,4994,4994,4994,4994,4994,4994,4994,4994,4994,4994,4995,4995,4995,4995,4995,4996,4996,4996,4996,4996,4996,4996,4996,4997,4997,4997,4997,4997,4997,4997,4997,4997,4995,4995,4995,4995,4995,4995,4994,4994,4994,4994,4994,4994,4994,4993,4993,4993,4993,4992,4992,4992,4991,4991,4991,4991,4990,4990,4990,4990,4990,4990,4990,4990,4990,4991,4991,4991,4991,4992,4992,4993,4993,4993,4994,4994,4994,4994,4995,4995,4995,4995,4995,4996,4996,4996,4996,4996,4996,4996,4996,4996,4996,4996,4996,4995,4995,4995,4995,4995,4994,4994,4994,4993,4993,4993,4992,4992,4992,4991,4991,4991,4990,4990,4990,4990,4990,4990,4990,4990,4990,4990,4991,4991,4991,4992,4992,4992,4992,4993,4993,4993,4993,4994,4994,4994,4994,4994,4994,4995,4995,4995,4995,4995,4995,4995,4995,4995,4995,4995,4995,4994,4994,4994,4994,4994,4994,4993,4993,4993,4993,4992,4992,4992,4991,4991,4991,4991,4990,4990,4990,4990,4990,4990,4990,4990,4990,4990,4990,4991,4991,4991,4992,4992,4992,4993,4993,4993,4994,4994,4994,4994,4995,4995,4995,4995,4995,4995,4996,4996,4996,4996,4996,4995,4995,4995,4995,4995,4995,4995,4994,4994,4994,4994,4993,4993,4993,4992,4992,4991,4991,4991,4991,4990,4990,4990,4990,4990,4990,4990,4990,4990,4990,4991,4991,4991,4991,4992,4992,4992,4993,4993,4993,4993,4993,4994,4994,4994,4994,4994,4994,4995,4995,4995,4995,4995,4991,4991,4991,4991,4991,4991,4991,4991,4991,4990,4990,4990,4989,4989,4989,4988,4988,4987,4987,4986,4986,4985,4985,4985,4984,4984,4984,4984,4984,4984,4984,4984,4984,4985,4985,4986,4986,4987,4987,4988,4988,4989,4990,4990,4990,4991,4991,4992,4992,4992,4993,4993,4993,4993,4993,4993,4993,4993,4993,4993,4993,4993,4993,4992,4992,4992,4991,4991,4991,4990,4990,4989,4989,4988,4988,4987,4986,4986,4985,4985,4985,4984,4984,4984,4984,4984,4984,4984,4984,4984,4985,4985,4986,4986,4987,4987,4988,4988,4989,4989,4989,4990,4990,4990,4990,4991,4991,4991,4991,4991,4991,4991,4991,4991,4991,4991,4991,4991,4991,4991,4991,4990,4990,4990,4989,4989,4989,4988,4988,4988,4987,4987,4986,4986,4985,4985,4984,4984,4984,4984,4983,4983,4983,4984,4984,4984,4985,4985,4985,4986,4986,4987,4988,4988,4989,4989,4990,4990,4991,4991,4991,4992,4992,4992,4992,4993,4993,4993,4993,4993,4993,4993,4992,4992,4992,4992,4991,4991,4991,4990,4990,4989,4989,4988,4988,4987,4987,4986,4986,4985,4985,4984,4984,4984,4984,4983,4983,4984,4984,4984,4984,4985,4985,4985,4986,4986,4987,4987,4988,4988,4989,4989,4989,4990,4990,4990,4991,4991,4991,4991,4991,4991,4991,4991,4987,4987,4987,4986,4986,4986,4986,4986,4985,4985,4985,4984,4984,4983,4982,4982,4981,4980,4980,4979,4978,4978,4977,4976,4976,4975,4975,4975,4975,4975,4975,4975,4976,4977,4977,4978,4979,4979,4980,4981,4982,4983,4984,4984,4985,4986,4986,4987,4988,4988,4988,4989,4989,4989,4989,4989,4989,4989,4989,4989,4989,4989,4988,4988,4988,4987,4987,4986,4985,4985,4984,4983,4982,4982,4981,4980,4979,4978,4977,4977,4976,4976,4975,4975,4975,4975,4975,4975,4975,4976,4977,4977,4978,4979,4979,4980,4981,4982,4982,4983,4983,4984,4984,4985,4985,4986,4986,4986,4986,4986,4986,4987,4987,4987,4987,4986,4986,4986,4986,4986,4985,4985,4985,4984,4984,4983,4983,4982,4981,4981,4980,4979,4979,4978,4977,4977,4976,4976,4975,4975,4975,4975,4975,4975,4975,4976,4976,4977,4978,4978,4979,4980,4981,4982,4983,4983,4984,4985,4985,4986,4987,4987,4987,4988,4988,4988,4989,4989,4989,4989,4989,4988,4988,4988,4988,4987,4987,4986,4986,4985,4984,4984,4983,4982,4981,4980,4980,4979,4978,4977,4976,4976,4975,4975,4975,4975,4975,4975,4975,4975,4976,4976,4977,4978,4978,4979,4980,4981,4981,4982,4982,4983,4983,4984,4984,4985,4985,4986,4986,4986,4986,4986,4987,4987,4980,4980,4980,4980,4979,4979,4979,4979,4978,4978,4977,4976,4975,4975,4974,4973,4972,4971,4970,4969,4968,4967,4966,4965,4964,4963,4963,4963,4963,4963,4963,4964,4964,4965,4966,4967,4968,4969,4971,4972,4973,4974,4976,4977,4978,4979,4980,4981,4981,4982,4982,4983,4983,4984,4984,4984,4984,4984,4984,4984,4983,4983,4983,4982,4981,4981,4980,4979,4978,4977,4976,4975,4974,4972,4971,4970,4969,4968,4967,4966,4965,4964,4963,4963,4963,4963,4963,4963,4964,4965,4965,4966,4967,4968,4969,4971,4972,4973,4973,4974,4975,4976,4977,4977,4978,4978,4979,4979,4979,4980,4980,4980,4980,4980,4980,4980,4980,4979,4979,4979,4978,4978,4977,4976,4976,4975,4974,4973,4972,4972,4971,4969,4968,4967,4966,4965,4965,4964,4963,4963,4963,4962,4963,4963,4964,4964,4965,4966,4967,4968,4969,4970,4972,4973,4974,4975,4976,4977,4978,4979,4980,4981,4981,4982,4982,4983,4983,4983,4983,4983,4983,4983,4982,4982,4981,4981,4980,4979,4979,4978,4977,4976,4975,4973,4972,4971,4970,4968,4967,4966,4965,4964,4964,4963,4963,4963,4962,4963,4963,4964,4964,4965,4966,4967,4968,4969,4970,4971,4972,4973,4974,4975,4975,4976,4977,4978,4978,4979,4979,4979,4980,4980,4980,4980,4971,4971,4971,4971,4970,4970,4970,4969,4968,4968,4967,4966,4965,4964,4962,4961,4960,4958,4957,4955,4954,4953,4951,4950,4949,4948,4947,4947,4947,4947,4948,4948,4949,4950,4952,4953,4955,4956,4958,4960,4962,4963,4965,4966,4968,4969,4971,4972,4973,4974,4974,4975,4976,4976,4976,4976,4977,4977,4976,4976,4976,4975,4975,4974,4973,4972,4971,4970,4968,4967,4965,4964,4962,4960,4959,4957,4955,4954,4952,4951,4950,4949,4948,4947,4947,4947,4947,4948,4948,4949,4951,4952,4953,4955,4956,4958,4959,4961,4962,4963,4964,4965,4966,4967,4968,4969,4969,4970,4970,4971,4971,4971,4971,4971,4971,4971,4971,4970,4970,4969,4969,4968,4967,4966,4965,4964,4963,4962,4961,4959,4958,4956,4955,4953,4952,4951,4950,4949,4948,4947,4947,4947,4947,4947,4948,4949,4950,4951,4953,4954,4956,4958,4960,4961,4963,4965,4966,4968,4969,4970,4971,4972,4973,4974,4974,4975,4975,4975,4975,4975,4975,4975,4974,4974,4973,4972,4971,4970,4969,4968,4967,4965,4964,4962,4960,4958,4957,4955,4953,4952,4951,4949,4948,4948,4947,4947,4947,4947,4947,4948,4949,4950,4951,4953,4954,4956,4957,4959,4960,4961,4962,4964,4965,4966,4967,4968,4968,4969,4970,4970,4970,4971,4971,4971,4959,4959,4959,4959,4958,4958,4957,4957,4956,4955,4954,4952,4951,4949,4948,4946,4944,4942,4940,4938,4936,4934,4932,4931,4929,4928,4927,4927,4927,4927,4927,4929,4930,4931,4933,4935,4937,4939,4942,4944,4946,4949,4951,4953,4955,4957,4959,4960,4962,4963,4964,4965,4965,4966,4966,4967,4967,4967,4967,4966,4966,4965,4964,4963,4962,4961,4959,4957,4956,4954,4952,4950,4947,4945,4943,4940,4938,4936,4934,4932,4930,4929,4928,4927,4927,4927,4927,4928,4929,4930,4932,4934,4935,4937,4939,4941,4943,4945,4947,4949,4950,4952,4953,4954,4955,4956,4957,4958,4958,4959,4959,4959,4959,4959,4959,4959,4959,4958,4958,4957,4956,4955,4954,4953,4951,4950,4948,4947,4945,4943,4941,4939,4937,4935,4933,4932,4930,4929,4928,4927,4926,4926,4927,4927,4928,4930,4931,4933,4935,4937,4939,4941,4944,4946,4948,4951,4953,4955,4956,4958,4959,4961,4962,4963,4964,4965,4965,4965,4965,4965,4965,4965,4964,4963,4962,4961,4960,4959,4957,4955,4954,4952,4949,4947,4945,4942,4940,4938,4936,4934,4932,4930,4929,4928,4927,4927,4926,4927,4928,4929,4930,4931,4933,4935,4936,4938,4941,4943,4944,4946,4948,4949,4951,4952,4953,4955,4956,4957,4957,4958,4959,4959,4959,4959,4944,4944,4944,4944,4943,4943,4942,4941,4940,4938,4937,4935,4933,4931,4929,4927,4924,4922,4919,4916,4914,4911,4909,4906,4905,4903,4902,4901,4901,4902,4902,4904,4906,4908,4910,4912,4915,4918,4921,4924,4927,4930,4933,4936,4938,4941,4943,4945,4947,4949,4950,4951,4952,4953,4954,4954,4954,4954,4954,4953,4953,4952,4951,4949,4948,4946,4944,4942,4939,4937,4934,4931,4928,4925,4922,4919,4916,4913,4911,4908,4906,4905,4903,4902,4901,4901,4902,4902,4904,4906,4908,4910,4913,4915,4918,4921,4923,4926,4928,4930,4932,4934,4936,4938,4939,4940,4941,4942,4943,4944,4944,4944,4944,4944,4944,4944,4944,4943,4942,4941,4940,4939,4937,4935,4934,4932,4930,4928,4926,4923,4921,4918,4915,4913,4910,4908,4906,4905,4903,4902,4901,4901,4902,4903,4904,4905,4907,4910,4912,4915,4918,4921,4924,4927,4930,4933,4936,4938,4941,4943,4945,4946,4948,4949,4950,4951,4952,4952,4953,4952,4952,4952,4951,4950,4949,4947,4945,4943,4941,4939,4937,4934,4931,4928,4925,4922,4919,4916,4913,4910,4908,4906,4904,4903,4902,4901,4901,4902,4903,4904,4906,4907,4909,4912,4914,4917,4920,4922,4925,4927,4929,4931,4933,4935,4937,4938,4940,4941,4942,4943,4943,4944,4944,4944,4925,4925,4925,4925,4924,4923,4922,4921,4919,4918,4916,4913,4911,4909,4906,4903,4900,4896,4893,4890,4886,4883,4880,4877,4874,4872,4871,4870,4870,4871,4872,4874,4876,4878,4881,4884,4887,4891,4895,4899,4903,4907,4911,4914,4918,4921,4924,4927,4929,4931,4933,4934,4936,4937,4938,4938,4938,4938,4938,4937,4936,4935,4933,4932,4930,4928,4925,4922,4919,4916,4912,4909,4905,4901,4897,4893,4889,4885,4882,4879,4877,4874,4872,4871,4870,4870,4871,4872,4874,4876,4879,4882,4885,4888,4892,4895,4898,4901,4905,4907,4910,4913,4915,4917,4919,4920,4922,4923,4924,4925,4925,4925,4925,4926,4925,4925,4925,4924,4923,4922,4920,4918,4916,4914,4912,4909,4907,4904,4901,4898,4895,4892,4888,4885,4882,4879,4877,4875,4873,4871,4870,4870,4871,4872,4874,4876,4878,4881,4884,4888,4891,4895,4899,4903,4907,4911,4915,4918,4921,4923,4926,4928,4930,4932,4934,4935,4936,4936,4936,4936,4936,4935,4934,4933,4931,4929,4927,4924,4922,4919,4916,4912,4909,4905,4901,4897,4893,4889,4885,4882,4879,4877,4874,4873,4871,4870,4870,4871,4872,4874,4876,4878,4881,4884,4887,4890,4894,4897,4900,4903,4906,4908,4911,4913,4915,4918,4920,4921,4922,4923,4924,4925,4925,4925,4902,4902,4902,4901,4901,4900,4898,4897,4895,4893,4890,4887,4884,4881,4877,4874,4870,4865,4861,4857,4853,4849,4845,4841,4838,4836,4834,4833,4833,4833,4835,4837,4840,4843,4846,4850,4854,4859,4864,4869,4874,4879,4884,4888,4892,4896,4900,4904,4907,4909,4912,4913,4915,4916,4917,4918,4918,4918,4918,4917,4916,4914,4912,4910,4908,4905,4902,4898,4894,4890,4885,4881,4876,4871,4866,4861,4856,4852,4848,4844,4841,4838,4836,4834,4833,4833,4833,4835,4837,4840,4843,4847,4851,4855,4860,4864,4868,4872,4876,4880,4883,4886,4889,4892,4894,4896,4898,4899,4900,4901,4902,4902,4902,4902,4902,4902,4901,4900,4899,4897,4896,4893,4891,4888,4885,4882,4879,4876,4872,4868,4864,4860,4855,4851,4847,4844,4841,4839,4836,4834,4833,4833,4834,4835,4837,4840,4843,4846,4850,4855,4859,4864,4869,4874,4879,4884,4889,4893,4896,4900,4903,4906,4909,4911,4913,4914,4915,4916,4916,4916,4916,4915,4913,4912,4909,4907,4904,4901,4898,4894,4890,4886,4881,4876,4871,4866,4861,4857,4852,4848,4844,4841,4838,4836,4834,4833,4833,4834,4835,4838,4840,4843,4846,4850,4854,4858,4862,4867,4871,4874,4877,4881,4884,4887,4890,4892,4895,4897,4898,4900,4901,4902,4902,4902,4874,4874,4874,4873,4872,4871,4869,4867,4865,4862,4859,4855,4852,4848,4843,4839,4834,4829,4823,4818,4813,4808,4803,4799,4795,4792,4790,4789,4789,4789,4791,4794,4797,4801,4805,4810,4815,4821,4827,4833,4839,4845,4851,4856,4861,4866,4871,4876,4880,4883,4885,4888,4890,4892,4893,4894,4894,4894,4893,4892,4891,4889,4886,4884,4881,4877,4873,4868,4863,4858,4853,4847,4841,4835,4829,4823,4817,4812,4807,4803,4799,4795,4792,4790,4789,4789,4789,4791,4794,4797,4802,4806,4811,4816,4821,4827,4832,4837,4842,4846,4850,4854,4858,4861,4864,4866,4868,4870,4872,4873,4873,4874,4874,4874,4874,4874,4873,4871,4870,4868,4866,4863,4860,4856,4853,4849,4845,4841,4837,4832,4827,4822,4816,4811,4806,4803,4799,4796,4793,4791,4789,4789,4790,4792,4795,4798,4801,4805,4810,4816,4821,4827,4833,4840,4846,4852,4857,4862,4867,4871,4875,4879,4882,4885,4887,4889,4890,4891,4891,4891,4891,4890,4888,4886,4883,4880,4876,4873,4869,4864,4859,4854,4848,4842,4836,4830,4824,4818,4812,4807,4803,4799,4796,4793,4791,4789,4789,4790,4792,4795,4798,4801,4805,4809,4814,4819,4825,4830,4835,4839,4843,4847,4851,4855,4859,4862,4865,4867,4869,4871,4872,4873,4874,4874,4840,4840,4840,4839,4838,4836,4834,4832,4829,4826,4822,4818,4813,4808,4803,4797,4791,4785,4779,4773,4767,4761,4755,4749,4745,4741,4739,4737,4737,4738,4740,4744,4748,4752,4757,4762,4769,4775,4783,4790,4798,4805,4812,4818,4825,4831,4837,4842,4847,4851,4854,4857,4859,4861,4863,4864,4864,4864,4864,4862,4860,4858,4855,4852,4848,4844,4839,4833,4827,4821,4814,4808,4801,4793,4786,4778,4771,4765,4759,4754,4749,4745,4742,4739,4737,4737,4738,4740,4743,4747,4753,4758,4764,4770,4777,4783,4789,4795,4801,4806,4811,4816,4820,4824,4828,4831,4834,4836,4837,4839,4840,4840,4840,4840,4840,4840,4839,4837,4835,4833,4830,4827,4823,4819,4814,4810,4805,4800,4795,4790,4783,4777,4770,4764,4759,4754,4750,4746,4742,4740,4738,4738,4739,4741,4745,4748,4753,4758,4763,4770,4777,4784,4791,4798,4806,4813,4820,4826,4832,4837,4841,4846,4850,4854,4856,4859,4860,4861,4862,4862,4861,4859,4857,4855,4851,4848,4843,4839,4834,4828,4822,4816,4809,4801,4794,4786,4779,4772,4766,4760,4754,4750,4746,4743,4740,4738,4738,4739,4741,4744,4748,4752,4757,4762,4768,4774,4781,4787,4793,4798,4803,4808,4812,4817,4821,4826,4829,4832,4834,4836,4838,4839,4840,4840,4801,4800,4800,4799,4798,4796,4794,4791,4787,4783,4779,4774,4768,4762,4756,4749,4742,4735,4727,4720,4713,4705,4698,4692,4687,4682,4680,4678,4678,4679,4682,4686,4691,4696,4701,4708,4715,4723,4732,4741,4749,4758,4766,4774,4781,4789,4796,4802,4808,4813,4817,4820,4823,4826,4828,4829,4829,4829,4828,4826,4824,4821,4818,4814,4810,4805,4798,4792,4784,4777,4769,4761,4753,4744,4735,4726,4718,4710,4704,4698,4693,4688,4683,4680,4678,4678,4679,4681,4685,4690,4696,4703,4710,4717,4724,4732,4739,4747,4754,4760,4766,4772,4777,4782,4786,4789,4793,4795,4797,4799,4800,4800,4801,4801,4800,4800,4799,4797,4795,4792,4789,4785,4780,4775,4769,4764,4758,4753,4747,4740,4733,4725,4717,4710,4703,4698,4693,4688,4684,4681,4679,4679,4681,4683,4687,4691,4696,4702,4709,4717,4725,4733,4742,4750,4759,4768,4776,4783,4790,4796,4802,4807,4812,4816,4820,4823,4825,4826,4826,4826,4825,4824,4821,4818,4814,4809,4804,4798,4792,4786,4779,4771,4763,4754,4745,4736,4728,4720,4712,4705,4699,4693,4689,4685,4682,4680,4679,4680,4683,4687,4691,4696,4701,4707,4714,4722,4730,4737,4744,4750,4756,4762,4767,4773,4778,4783,4787,4791,4794,4796,4798,4799,4800,4801,4754,4754,4753,4752,4751,4749,4746,4743,4739,4734,4729,4723,4716,4709,4702,4694,4686,4677,4668,4659,4651,4642,4634,4627,4621,4616,4613,4611,4611,4612,4615,4620,4626,4632,4638,4645,4653,4663,4673,4683,4694,4704,4713,4722,4731,4740,4748,4756,4763,4768,4773,4777,4780,4783,4786,4787,4788,4787,4786,4784,4782,4778,4774,4770,4765,4759,4751,4743,4735,4726,4717,4707,4697,4687,4677,4667,4657,4648,4641,4634,4628,4622,4617,4613,4611,4611,4612,4614,4619,4624,4631,4639,4648,4656,4665,4673,4682,4691,4699,4707,4714,4720,4726,4732,4737,4741,4745,4748,4750,4752,4753,4754,4754,4754,4754,4753,4752,4750,4747,4744,4740,4735,4730,4723,4717,4711,4704,4698,4691,4683,4674,4665,4656,4647,4640,4634,4628,4623,4618,4614,4612,4612,4614,4617,4621,4626,4632,4639,4647,4656,4665,4675,4685,4695,4705,4716,4725,4734,4742,4749,4756,4762,4768,4773,4777,4780,4783,4784,4785,4785,4783,4781,4778,4775,4770,4764,4758,4751,4744,4737,4729,4719,4709,4699,4689,4678,4669,4659,4650,4642,4635,4629,4623,4619,4615,4613,4612,4613,4616,4621,4626,4631,4637,4644,4652,4661,4671,4680,4688,4695,4702,4708,4715,4721,4727,4733,4738,4742,4746,4749,4751,4753,4754,4754,4700,4700,4700,4699,4697,4694,4691,4687,4683,4677,4671,4664,4657,4649,4640,4631,4621,4611,4601,4591,4581,4571,4562,4553,4546,4541,4537,4535,4535,4537,4541,4546,4552,4559,4566,4574,4584,4595,4606,4618,4630,4641,4652,4663,4673,4683,4693,4702,4710,4716,4722,4726,4731,4734,4737,4738,4739,4739,4738,4735,4732,4728,4723,4718,4712,4705,4697,4687,4677,4667,4657,4646,4634,4623,4611,4599,4588,4578,4569,4562,4555,4548,4542,4538,4536,4535,4536,4539,4544,4550,4558,4568,4577,4587,4597,4607,4617,4627,4637,4645,4654,4661,4668,4675,4681,4686,4690,4693,4696,4698,4699,4700,4700,4700,4700,4699,4698,4695,4692,4688,4684,4678,4672,4665,4657,4650,4643,4635,4627,4618,4608,4597,4587,4577,4568,4561,4555,4549,4544,4539,4537,4537,4539,4543,4548,4553,4560,4568,4576,4586,4597,4608,4620,4632,4644,4656,4667,4677,4686,4694,4702,4709,4716,4722,4727,4731,4734,4736,4736,4736,4735,4732,4729,4724,4719,4712,4705,4697,4689,4680,4671,4660,4648,4636,4624,4613,4601,4590,4580,4571,4563,4556,4550,4545,4540,4538,4537,4538,4542,4547,4553,4559,4565,4573,4583,4593,4604,4614,4623,4632,4640,4647,4654,4662,4669,4676,4682,4687,4691,4694,4697,4699,4700,4700,4639,4638,4638,4637,4635,4632,4629,4624,4619,4612,4605,4597,4589,4580,4570,4559,4548,4536,4525,4514,4502,4491,4481,4471,4463,4457,4453,4451,4451,4453,4457,4463,4470,4478,4486,4495,4506,4518,4531,4544,4558,4571,4583,4596,4607,4619,4630,4640,4649,4657,4663,4668,4673,4677,4680,4682,4683,4683,4681,4679,4675,4670,4665,4659,4652,4644,4634,4623,4612,4600,4588,4576,4563,4550,4536,4523,4510,4499,4490,4481,4473,4466,4459,4454,4452,4451,4452,4455,4460,4468,4477,4487,4498,4509,4520,4532,4544,4555,4566,4576,4585,4594,4602,4610,4616,4622,4627,4631,4634,4636,4638,4638,4639,4639,4639,4638,4636,4633,4629,4625,4620,4614,4606,4598,4589,4581,4573,4564,4555,4545,4533,4521,4509,4498,4488,4480,4473,4467,4461,4456,4454,4454,4456,4460,4465,4472,4479,4488,4498,4509,4521,4533,4547,4560,4574,4587,4600,4612,4622,4631,4640,4649,4657,4664,4670,4674,4678,4680,4680,4680,4678,4676,4672,4666,4660,4652,4644,4635,4626,4616,4605,4592,4579,4566,4552,4538,4526,4513,4502,4491,4482,4475,4468,4462,4457,4454,4453,4455,4459,4464,4471,4477,4485,4494,4505,4516,4529,4540,4551,4560,4569,4578,4586,4595,4603,4611,4618,4623,4628,4631,4634,4637,4638,4639,4569,4569,4568,4567,4565,4562,4558,4553,4547,4540,4532,4523,4513,4503,4491,4479,4466,4453,4440,4428,4415,4403,4391,4380,4371,4364,4360,4358,4358,4361,4365,4372,4380,4389,4397,4407,4419,4433,4447,4462,4477,4492,4506,4519,4532,4545,4558,4570,4580,4589,4596,4602,4608,4612,4616,4618,4619,4619,4617,4614,4610,4604,4598,4591,4584,4574,4563,4550,4537,4524,4511,4497,4483,4468,4453,4438,4424,4412,4401,4392,4383,4375,4368,4362,4359,4358,4359,4362,4368,4376,4387,4398,4410,4423,4435,4448,4461,4474,4487,4498,4509,4519,4528,4537,4544,4551,4556,4561,4564,4566,4568,4569,4569,4569,4569,4568,4565,4562,4558,4553,4548,4540,4532,4522,4513,4503,4494,4484,4474,4463,4450,4436,4423,4410,4399,4391,4383,4376,4369,4364,4361,4361,4364,4369,4375,4382,4390,4399,4410,4422,4436,4450,4465,4480,4495,4511,4525,4538,4550,4560,4571,4581,4590,4598,4604,4609,4613,4616,4617,4616,4614,4611,4606,4600,4593,4584,4575,4564,4554,4543,4530,4516,4501,4486,4470,4455,4441,4428,4415,4403,4393,4385,4377,4371,4365,4362,4361,4362,4367,4373,4380,4388,4396,4406,4418,4431,4445,4458,4470,4480,4490,4500,4509,4519,4528,4537,4545,4551,4556,4560,4564,4567,4568,4569,4490,4490,4490,4488,4486,4483,4478,4473,4466,4458,4449,4439,4428,4417,4404,4391,4376,4361,4347,4333,4319,4305,4292,4280,4270,4263,4258,4256,4257,4259,4265,4272,4281,4290,4300,4311,4323,4338,4354,4371,4387,4403,4419,4434,4449,4463,4478,4491,4503,4512,4520,4527,4533,4539,4543,4545,4546,4546,4544,4540,4535,4529,4523,4515,4506,4496,4483,4469,4454,4440,4425,4410,4394,4377,4361,4344,4329,4315,4304,4294,4285,4276,4267,4261,4257,4256,4257,4261,4267,4276,4287,4300,4314,4327,4341,4356,4370,4385,4399,4412,4424,4435,4445,4455,4463,4470,4476,4481,4485,4488,4489,4490,4490,4490,4490,4489,4486,4482,4478,4473,4467,4458,4449,4438,4428,4417,4407,4396,4385,4372,4358,4342,4327,4313,4302,4292,4284,4276,4268,4263,4260,4260,4263,4268,4275,4283,4292,4302,4314,4327,4342,4357,4374,4391,4408,4425,4441,4455,4468,4481,4492,4503,4514,4523,4530,4536,4540,4543,4544,4544,4542,4538,4533,4526,4517,4507,4496,4485,4473,4461,4447,4431,4415,4397,4380,4363,4348,4333,4319,4306,4295,4286,4278,4271,4265,4261,4260,4261,4266,4273,4281,4289,4298,4309,4322,4337,4352,4367,4380,4392,4402,4413,4423,4434,4445,4455,4464,4471,4476,4481,4485,4488,4490,4490,4403,4403,4402,4401,4399,4395,4390,4384,4377,4368,4358,4346,4334,4321,4308,4293,4277,4260,4244,4229,4214,4199,4185,4172,4161,4153,4148,4146,4146,4149,4155,4164,4173,4183,4193,4205,4218,4235,4252,4270,4288,4306,4323,4340,4356,4372,4388,4403,4416,4426,4435,4443,4450,4456,4461,4463,4465,4464,4462,4458,4452,4445,4438,4429,4420,4408,4394,4378,4362,4346,4330,4313,4295,4277,4259,4241,4224,4210,4198,4187,4177,4167,4158,4151,4147,4146,4147,4151,4157,4167,4179,4193,4208,4223,4238,4254,4270,4287,4302,4316,4329,4342,4353,4364,4373,4381,4388,4393,4397,4400,4402,4402,4403,4403,4402,4401,4398,4394,4389,4383,4376,4367,4356,4345,4333,4321,4310,4298,4286,4272,4256,4240,4223,4208,4195,4185,4176,4167,4159,4153,4150,4151,4154,4160,4167,4175,4185,4195,4208,4223,4239,4256,4273,4292,4311,4330,4348,4364,4378,4391,4404,4417,4429,4439,4447,4454,4459,4462,4463,4462,4460,4456,4450,4442,4433,4421,4409,4396,4383,4369,4354,4337,4318,4299,4280,4262,4245,4229,4214,4200,4189,4179,4170,4162,4156,4152,4150,4152,4157,4164,4172,4181,4191,4202,4217,4233,4250,4266,4281,4294,4306,4317,4328,4340,4352,4363,4373,4381,4387,4392,4396,4400,4402,4402,4306,4306,4305,4304,4302,4298,4293,4286,4278,4269,4257,4245,4232,4217,4202,4186,4168,4150,4133,4116,4099,4083,4068,4054,4042,4034,4029,4027,4027,4031,4037,4046,4057,4067,4078,4090,4105,4122,4141,4160,4180,4199,4218,4236,4253,4271,4288,4305,4319,4330,4340,4348,4356,4363,4368,4372,4373,4373,4370,4366,4359,4352,4343,4334,4324,4311,4295,4278,4260,4242,4225,4206,4187,4168,4148,4129,4111,4095,4083,4072,4061,4050,4041,4033,4028,4027,4028,4032,4039,4049,4062,4077,4093,4109,4126,4143,4161,4179,4196,4212,4226,4240,4253,4264,4275,4283,4291,4296,4301,4303,4305,4306,4306,4305,4305,4303,4300,4295,4290,4284,4276,4266,4255,4242,4229,4216,4204,4192,4178,4163,4146,4128,4109,4093,4079,4068,4059,4050,4041,4035,4032,4032,4036,4042,4050,4059,4069,4080,4094,4109,4126,4144,4164,4184,4205,4225,4245,4262,4278,4293,4307,4321,4334,4345,4355,4362,4367,4371,4372,4372,4369,4364,4358,4349,4338,4326,4312,4298,4284,4269,4252,4233,4213,4192,4171,4152,4133,4116,4100,4085,4073,4063,4053,4045,4038,4033,4031,4033,4038,4046,4055,4064,4075,4087,4103,4120,4139,4157,4173,4187,4199,4212,4224,4237,4250,4262,4273,4281,4288,4293,4298,4302,4304,4305,4199,4199,4199,4198,4196,4192,4186,4179,4170,4160,4147,4134,4119,4104,4087,4069,4050,4031,4012,3994,3976,3959,3942,3928,3915,3906,3901,3899,3900,3904,3911,3920,3932,3943,3954,3966,3982,4e3,4020,4041,4062,4083,4103,4122,4141,4159,4179,4197,4212,4225,4235,4244,4253,4261,4267,4270,4272,4271,4268,4263,4256,4248,4239,4229,4218,4203,4186,4167,4148,4129,4110,4091,4070,4049,4028,4008,3989,3972,3959,3947,3936,3925,3914,3906,3901,3899,3900,3904,3911,3922,3936,3952,3969,3987,4005,4023,4042,4062,4081,4098,4113,4128,4142,4155,4166,4176,4184,4190,4194,4197,4199,4199,4199,4198,4198,4196,4192,4187,4182,4175,4167,4156,4143,4129,4115,4102,4089,4076,4061,4045,4027,4007,3987,3969,3954,3943,3933,3924,3915,3908,3905,3905,3909,3916,3925,3934,3944,3956,3971,3987,4005,4024,4045,4066,4089,4111,4132,4151,4168,4184,4199,4215,4229,4242,4252,4261,4266,4270,4272,4271,4268,4263,4256,4246,4234,4220,4205,4190,4174,4158,4140,4120,4098,4075,4053,4032,4012,3994,3977,3961,3949,3938,3928,3919,3912,3907,3904,3906,3912,3920,3930,3939,3950,3963,3979,3999,4019,4038,4055,4070,4084,4097,4110,4124,4138,4151,4163,4172,4179,4185,4191,4195,4197,4198,4082,4082,4083,4082,4080,4076,4070,4062,4053,4041,4028,4013,3998,3981,3963,3944,3923,3902,3882,3863,3844,3826,3808,3793,3780,3770,3765,3763,3764,3769,3776,3786,3798,3810,3821,3834,3850,3869,3890,3913,3935,3957,3978,3998,4018,4038,4059,4079,4096,4109,4120,4130,4140,4148,4155,4159,4160,4160,4156,4151,4143,4134,4124,4113,4101,4086,4067,4047,4026,4006,3986,3965,3943,3921,3899,3877,3857,3840,3826,3814,3803,3791,3780,3771,3766,3763,3764,3768,3775,3787,3802,3819,3837,3855,3874,3894,3915,3936,3956,3974,3991,4007,4023,4036,4049,4059,4067,4074,4078,4081,4082,4082,4082,4081,4081,4079,4075,4069,4063,4056,4048,4036,4022,4007,3992,3978,3964,3950,3935,3918,3898,3876,3855,3836,3821,3809,3799,3790,3780,3773,3769,3770,3775,3782,3791,3800,3811,3823,3838,3855,3874,3894,3916,3939,3963,3987,4010,4030,4048,4065,4082,4098,4114,4128,4140,4149,4155,4159,4161,4160,4157,4152,4144,4133,4120,4105,4088,4072,4055,4037,4018,3996,3973,3949,3925,3903,3882,3863,3845,3829,3816,3804,3794,3785,3777,3771,3769,3771,3777,3786,3796,3805,3816,3830,3847,3868,3890,3910,3929,3944,3959,3973,3987,4001,4017,4031,4043,4053,4061,4067,4073,4077,4080,4081,3955,3956,3957,3956,3954,3950,3944,3936,3926,3914,3900,3884,3867,3849,3830,3808,3786,3764,3743,3722,3703,3684,3666,3649,3636,3626,3621,3619,3621,3625,3633,3644,3656,3668,3680,3693,3709,3729,3752,3775,3798,3821,3843,3865,3886,3907,3929,3951,3968,3982,3994,4005,4016,4025,4032,4037,4039,4038,4034,4028,4020,4009,3998,3987,3974,3958,3938,3916,3894,3873,3852,3830,3807,3784,3761,3738,3717,3699,3685,3673,3661,3649,3637,3628,3622,3619,3620,3624,3631,3643,3659,3677,3695,3715,3735,3755,3777,3800,3822,3841,3860,3877,3894,3909,3922,3932,3941,3948,3953,3956,3957,3956,3955,3954,3953,3951,3947,3941,3934,3927,3918,3906,3892,3876,3860,3845,3830,3815,3799,3781,3760,3737,3714,3694,3679,3667,3657,3647,3637,3629,3626,3627,3632,3639,3649,3659,3669,3682,3697,3715,3735,3755,3778,3803,3828,3854,3877,3899,3918,3936,3954,3972,3989,4005,4017,4027,4034,4039,4040,4040,4036,4030,4022,4010,3996,3979,3961,3943,3925,3907,3886,3863,3838,3812,3788,3764,3743,3723,3704,3688,3674,3663,3652,3643,3634,3628,3626,3627,3634,3643,3653,3663,3674,3688,3706,3728,3751,3773,3793,3809,3824,3839,3854,3869,3885,3901,3914,3924,3932,3938,3945,3950,3953,3954,3818,3819,3821,3821,3819,3815,3809,3801,3790,3777,3762,3745,3726,3707,3687,3664,3640,3617,3595,3574,3554,3534,3515,3498,3484,3474,3469,3468,3469,3474,3482,3494,3507,3519,3530,3543,3560,3580,3604,3628,3652,3676,3699,3721,3743,3766,3789,3812,3831,3845,3858,3870,3881,3891,3899,3904,3906,3905,3902,3895,3885,3874,3862,3850,3837,3820,3798,3775,3752,3730,3708,3685,3662,3637,3613,3589,3567,3549,3535,3523,3512,3499,3487,3477,3471,3468,3468,3472,3479,3492,3508,3526,3546,3566,3586,3608,3631,3655,3678,3699,3719,3738,3755,3771,3785,3797,3806,3813,3818,3820,3821,3820,3818,3817,3816,3813,3808,3802,3795,3788,3779,3767,3751,3734,3718,3702,3687,3671,3655,3636,3614,3589,3565,3544,3528,3517,3507,3497,3487,3478,3474,3476,3481,3489,3499,3509,3520,3532,3548,3566,3586,3608,3631,3657,3683,3710,3735,3758,3778,3797,3816,3835,3854,3871,3884,3895,3903,3907,3909,3908,3905,3898,3889,3876,3861,3843,3824,3804,3786,3766,3744,3720,3694,3667,3641,3617,3594,3574,3555,3538,3524,3513,3503,3493,3484,3477,3474,3476,3483,3493,3503,3513,3523,3537,3557,3580,3604,3627,3648,3665,3681,3696,3711,3728,3745,3761,3775,3785,3793,3799,3806,3811,3815,3816,3670,3673,3675,3676,3674,3671,3664,3656,3644,3631,3614,3596,3577,3556,3534,3511,3486,3461,3438,3417,3396,3376,3357,3339,3324,3315,3310,3308,3310,3315,3324,3336,3349,3362,3373,3385,3402,3423,3447,3472,3497,3522,3546,3569,3591,3614,3639,3663,3683,3698,3710,3723,3736,3747,3756,3761,3764,3763,3758,3751,3740,3728,3715,3703,3689,3671,3649,3624,3600,3577,3555,3532,3507,3482,3457,3432,3410,3391,3377,3366,3354,3341,3329,3318,3312,3309,3309,3312,3320,3333,3350,3368,3388,3409,3430,3452,3476,3501,3525,3548,3569,3589,3608,3625,3639,3652,3661,3668,3673,3676,3676,3674,3671,3669,3667,3665,3659,3653,3646,3640,3630,3618,3601,3584,3566,3550,3534,3518,3501,3481,3458,3433,3408,3386,3370,3359,3349,3339,3328,3320,3316,3317,3323,3331,3341,3351,3362,3375,3390,3409,3429,3451,3475,3501,3529,3557,3583,3607,3628,3648,3668,3688,3708,3726,3741,3752,3760,3766,3768,3767,3763,3756,3746,3732,3716,3696,3676,3655,3636,3615,3593,3567,3540,3512,3485,3460,3437,3416,3397,3380,3367,3356,3345,3335,3326,3319,3316,3317,3325,3335,3345,3355,3365,3379,3399,3423,3448,3473,3494,3512,3528,3543,3560,3577,3595,3612,3626,3636,3644,3650,3657,3663,3667,3669,3513,3517,3520,3521,3520,3517,3511,3502,3490,3476,3458,3439,3418,3397,3373,3348,3322,3297,3274,3252,3231,3211,3191,3173,3158,3148,3143,3142,3144,3150,3159,3171,3185,3197,3207,3219,3236,3258,3282,3308,3334,3359,3383,3406,3429,3453,3479,3504,3524,3539,3553,3566,3580,3592,3602,3608,3611,3609,3605,3596,3585,3571,3558,3545,3530,3512,3489,3463,3438,3415,3393,3369,3344,3318,3292,3267,3244,3225,3212,3201,3190,3177,3163,3153,3146,3143,3142,3146,3153,3166,3183,3203,3223,3244,3265,3288,3312,3338,3364,3388,3410,3431,3451,3469,3485,3497,3507,3515,3519,3521,3521,3518,3515,3512,3509,3506,3501,3494,3488,3481,3472,3459,3442,3424,3406,3388,3372,3356,3339,3319,3295,3268,3242,3220,3204,3193,3184,3174,3163,3154,3150,3152,3158,3166,3176,3187,3197,3209,3225,3243,3264,3286,3310,3337,3366,3395,3422,3446,3467,3488,3509,3531,3553,3572,3588,3600,3608,3614,3616,3615,3611,3603,3593,3578,3560,3540,3518,3496,3475,3454,3431,3405,3377,3348,3321,3295,3272,3251,3232,3215,3202,3191,3181,3170,3161,3154,3150,3152,3159,3170,3181,3190,3199,3213,3233,3258,3284,3310,3332,3350,3366,3382,3399,3417,3435,3453,3468,3478,3485,3491,3498,3504,3508,3511,3347,3352,3356,3359,3358,3355,3349,3339,3327,3312,3294,3274,3252,3229,3204,3178,3151,3125,3102,3080,3059,3038,3018,3e3,2985,2975,2970,2969,2972,2977,2987,3e3,3013,3025,3035,3046,3062,3084,3109,3136,3162,3187,3212,3235,3258,3282,3309,3334,3355,3371,3384,3399,3414,3427,3438,3445,3448,3446,3441,3432,3419,3404,3390,3376,3362,3343,3319,3293,3267,3244,3221,3197,3172,3146,3120,3094,3070,3052,3039,3029,3018,3005,2992,2981,2973,2970,2970,2973,2980,2994,3011,3031,3051,3072,3093,3116,3140,3167,3194,3219,3243,3265,3287,3306,3322,3335,3345,3353,3357,3359,3358,3354,3349,3345,3341,3337,3332,3325,3319,3313,3304,3291,3274,3255,3236,3219,3202,3186,3169,3148,3123,3096,3069,3047,3031,3021,3013,3003,2991,2982,2978,2979,2986,2995,3005,3015,3025,3037,3052,3070,3091,3113,3137,3165,3194,3223,3251,3275,3297,3318,3341,3364,3387,3408,3424,3437,3446,3452,3454,3453,3449,3441,3430,3415,3395,3373,3350,3327,3306,3284,3261,3234,3205,3176,3148,3122,3099,3078,3059,3042,3029,3019,3009,2998,2989,2981,2978,2979,2987,2998,3009,3018,3027,3040,3060,3085,3113,3139,3161,3180,3196,3212,3229,3248,3267,3285,3300,3310,3316,3322,3329,3335,3340,3343,3171,3177,3183,3187,3187,3184,3178,3168,3156,3141,3122,3100,3076,3052,3026,2999,2971,2945,2922,2901,2880,2860,2839,2821,2806,2796,2791,2791,2793,2799,2809,2822,2835,2846,2856,2866,2882,2904,2929,2955,2982,3008,3033,3056,3078,3103,3130,3156,3176,3192,3205,3221,3237,3253,3264,3272,3275,3274,3268,3258,3243,3227,3211,3197,3183,3164,3140,3113,3088,3064,3042,3018,2992,2966,2939,2913,2889,2871,2859,2850,2840,2827,2813,2802,2795,2791,2790,2793,2801,2814,2832,2852,2872,2893,2914,2936,2961,2988,3015,3042,3067,3091,3113,3134,3150,3164,3174,3182,3186,3187,3185,3180,3173,3168,3163,3159,3153,3146,3141,3136,3128,3115,3098,3078,3059,3041,3024,3008,2990,2969,2944,2916,2889,2866,2852,2842,2835,2825,2813,2803,2799,2801,2807,2816,2827,2836,2846,2857,2872,2890,2910,2932,2957,2984,3013,3043,3071,3096,3118,3139,3162,3187,3212,3234,3252,3265,3274,3280,3283,3282,3277,3269,3257,3241,3221,3197,3172,3148,3126,3105,3081,3054,3025,2995,2967,2941,2918,2898,2879,2863,2850,2840,2830,2820,2811,2803,2799,2801,2809,2820,2831,2840,2848,2860,2879,2905,2933,2960,2982,3001,3018,3034,3052,3071,3091,3109,3124,3133,3139,3144,3150,3156,3162,3166,2987,2996,3004,3008,3009,3006,3e3,2991,2978,2962,2943,2919,2894,2868,2840,2812,2784,2759,2736,2716,2695,2675,2655,2636,2621,2611,2606,2606,2608,2614,2624,2637,2651,2661,2669,2679,2694,2716,2742,2768,2794,2820,2845,2868,2890,2915,2942,2968,2988,3003,3016,3033,3051,3068,3081,3090,3093,3092,3085,3074,3058,3040,3022,3008,2994,2976,2952,2925,2899,2877,2854,2830,2805,2778,2752,2726,2702,2684,2673,2665,2655,2643,2629,2618,2610,2606,2606,2608,2616,2629,2647,2667,2687,2708,2728,2750,2774,2801,2829,2857,2884,2910,2934,2955,2973,2986,2997,3004,3008,3009,3006,2999,2990,2982,2976,2971,2964,2958,2953,2949,2943,2931,2913,2894,2874,2855,2838,2822,2804,2783,2758,2730,2702,2680,2666,2658,2651,2641,2629,2619,2615,2617,2623,2632,2642,2652,2661,2671,2686,2704,2723,2745,2769,2796,2825,2855,2883,2907,2929,2951,2974,3001,3028,3051,3070,3084,3093,3099,3102,3100,3096,3088,3076,3059,3037,3012,2985,2960,2937,2916,2893,2866,2837,2807,2779,2754,2731,2711,2693,2676,2664,2655,2646,2636,2627,2619,2615,2617,2625,2637,2648,2655,2662,2674,2693,2718,2747,2774,2797,2815,2832,2849,2867,2886,2906,2924,2939,2947,2952,2956,2961,2968,2974,2980,2795,2806,2816,2822,2823,2821,2815,2806,2793,2777,2756,2732,2704,2676,2647,2618,2591,2566,2545,2525,2505,2485,2465,2446,2430,2421,2416,2416,2419,2425,2435,2448,2461,2471,2478,2486,2500,2522,2548,2574,2600,2626,2651,2673,2695,2719,2746,2771,2791,2804,2818,2836,2857,2876,2891,2900,2904,2902,2895,2882,2865,2844,2825,2809,2796,2780,2756,2729,2704,2681,2660,2636,2610,2584,2558,2532,2508,2490,2480,2474,2465,2453,2440,2428,2421,2417,2416,2418,2426,2439,2457,2477,2497,2517,2537,2558,2581,2607,2636,2665,2694,2721,2747,2769,2787,2801,2812,2819,2823,2823,2819,2810,2799,2788,2781,2774,2767,2761,2758,2756,2750,2739,2722,2702,2682,2663,2645,2629,2612,2591,2566,2537,2510,2488,2476,2469,2462,2453,2441,2430,2426,2428,2434,2443,2453,2462,2470,2480,2494,2511,2530,2551,2574,2601,2630,2659,2687,2711,2732,2754,2779,2807,2836,2861,2880,2895,2905,2911,2913,2912,2907,2899,2887,2869,2846,2819,2789,2763,2740,2719,2696,2670,2641,2612,2584,2559,2538,2518,2500,2485,2473,2465,2456,2447,2438,2430,2426,2428,2436,2448,2459,2466,2472,2482,2500,2526,2555,2582,2604,2622,2638,2656,2674,2694,2715,2733,2747,2754,2757,2760,2765,2771,2778,2785,2595,2610,2622,2630,2632,2630,2624,2615,2602,2586,2564,2538,2509,2478,2447,2418,2392,2369,2348,2329,2310,2290,2270,2252,2236,2226,2222,2222,2225,2231,2241,2254,2267,2275,2280,2287,2301,2322,2348,2374,2400,2426,2450,2472,2493,2516,2543,2567,2585,2597,2610,2630,2653,2675,2692,2702,2706,2704,2697,2682,2662,2638,2617,2602,2590,2575,2553,2527,2502,2480,2458,2435,2410,2384,2358,2332,2309,2292,2283,2277,2270,2259,2246,2235,2227,2222,2221,2224,2231,2245,2263,2282,2302,2322,2341,2360,2382,2407,2436,2466,2497,2527,2555,2578,2596,2611,2621,2628,2632,2631,2626,2615,2601,2587,2576,2568,2562,2557,2555,2555,2552,2542,2525,2505,2484,2464,2445,2429,2413,2393,2368,2339,2312,2292,2280,2275,2269,2260,2247,2237,2232,2234,2241,2249,2258,2266,2273,2283,2296,2313,2331,2351,2374,2399,2428,2457,2483,2506,2527,2548,2574,2605,2636,2662,2683,2698,2708,2713,2716,2715,2710,2702,2689,2671,2647,2617,2586,2558,2535,2515,2493,2468,2439,2410,2383,2360,2339,2320,2302,2287,2277,2269,2262,2253,2244,2237,2233,2234,2243,2255,2266,2273,2278,2286,2303,2328,2357,2384,2406,2423,2439,2456,2476,2497,2517,2536,2549,2554,2555,2556,2559,2566,2573,2582,2338,2351,2362,2369,2371,2369,2364,2355,2344,2329,2310,2286,2260,2232,2204,2178,2154,2133,2115,2098,2081,2063,2045,2028,2014,2005,2001,2001,2004,2010,2019,2031,2042,2049,2054,2060,2073,2092,2115,2139,2162,2185,2207,2226,2245,2267,2291,2313,2328,2339,2351,2369,2390,2410,2425,2434,2437,2436,2429,2416,2398,2377,2357,2343,2333,2320,2300,2276,2253,2234,2215,2194,2171,2148,2124,2101,2080,2064,2056,2051,2045,2035,2023,2013,2006,2002,2001,2003,2010,2022,2038,2056,2074,2091,2109,2126,2146,2168,2194,2221,2249,2276,2301,2322,2339,2351,2361,2367,2370,2370,2365,2356,2343,2330,2321,2314,2307,2303,2301,2301,2298,2289,2274,2256,2237,2219,2203,2188,2173,2155,2133,2107,2083,2065,2054,2049,2044,2035,2024,2015,2011,2013,2018,2026,2034,2041,2048,2056,2068,2083,2100,2118,2138,2161,2187,2213,2237,2258,2276,2295,2319,2346,2374,2398,2417,2430,2439,2444,2446,2445,2441,2434,2422,2406,2384,2357,2329,2304,2283,2265,2246,2223,2197,2171,2147,2126,2107,2090,2074,2060,2051,2044,2037,2029,2021,2015,2011,2012,2020,2031,2041,2047,2052,2060,2075,2097,2123,2147,2167,2182,2197,2212,2230,2249,2268,2284,2296,2301,2301,2302,2305,2311,2318,2326,2079,2091,2101,2107,2109,2107,2103,2095,2085,2072,2055,2034,2010,1985,1961,1938,1916,1898,1882,1866,1851,1835,1819,1804,1792,1784,1780,1780,1783,1788,1796,1806,1816,1823,1827,1833,1844,1861,1881,1902,1923,1944,1963,1980,1997,2016,2038,2057,2071,2081,2092,2107,2126,2144,2157,2165,2168,2167,2161,2149,2133,2114,2097,2085,2075,2063,2046,2024,2004,1987,1970,1951,1931,1911,1890,1869,1850,1836,1829,1825,1819,1810,1800,1791,1784,1781,1780,1782,1788,1799,1813,1829,1845,1860,1876,1891,1909,1929,1952,1976,2001,2025,2047,2066,2081,2092,2100,2106,2109,2108,2104,2096,2084,2073,2064,2058,2053,2049,2047,2047,2045,2037,2023,2007,1990,1974,1959,1946,1933,1917,1897,1874,1853,1837,1827,1823,1818,1811,1801,1792,1789,1790,1795,1802,1809,1816,1822,1829,1840,1853,1868,1884,1902,1923,1945,1969,1990,2008,2025,2042,2063,2087,2112,2133,2150,2162,2169,2174,2176,2175,2172,2165,2155,2140,2121,2097,2072,2049,2031,2015,1998,1977,1954,1931,1910,1891,1874,1859,1845,1833,1824,1818,1812,1805,1798,1792,1789,1790,1797,1807,1816,1821,1825,1832,1846,1866,1888,1910,1928,1941,1954,1968,1984,2001,2017,2032,2042,2047,2047,2048,2051,2056,2062,2069,1821,1831,1840,1845,1847,1845,1841,1835,1826,1814,1799,1781,1760,1738,1717,1696,1678,1662,1648,1634,1621,1607,1593,1580,1569,1562,1559,1559,1561,1565,1573,1582,1590,1596,1600,1605,1614,1629,1647,1666,1684,1702,1719,1734,1749,1766,1784,1801,1814,1822,1831,1845,1861,1877,1889,1896,1899,1897,1892,1882,1868,1851,1836,1825,1817,1807,1791,1773,1755,1740,1725,1709,1691,1673,1655,1636,1620,1608,1601,1598,1593,1585,1576,1568,1562,1559,1558,1560,1566,1575,1588,1601,1615,1629,1642,1656,1671,1689,1709,1730,1752,1773,1792,1809,1822,1832,1839,1844,1846,1846,1842,1835,1825,1815,1807,1802,1797,1794,1793,1793,1790,1783,1772,1757,1743,1728,1716,1704,1693,1679,1661,1641,1622,1608,1600,1596,1592,1585,1577,1569,1566,1568,1572,1578,1584,1590,1595,1602,1611,1623,1636,1650,1665,1683,1703,1724,1742,1759,1773,1788,1806,1828,1849,1868,1882,1893,1900,1904,1905,1905,1902,1896,1887,1874,1857,1836,1814,1794,1778,1764,1749,1731,1711,1691,1672,1656,1641,1628,1615,1605,1597,1592,1587,1581,1574,1569,1566,1567,1573,1582,1590,1595,1598,1604,1616,1633,1653,1672,1688,1700,1711,1723,1737,1752,1766,1779,1788,1792,1793,1793,1796,1800,1805,1812,1562,1570,1578,1582,1584,1582,1579,1573,1566,1556,1543,1527,1510,1491,1472,1455,1439,1425,1413,1402,1390,1378,1366,1355,1345,1339,1337,1337,1339,1343,1349,1357,1364,1369,1372,1376,1385,1397,1413,1429,1444,1459,1474,1487,1500,1514,1530,1545,1555,1563,1571,1582,1596,1610,1620,1626,1628,1627,1623,1614,1602,1588,1575,1565,1558,1550,1536,1520,1505,1492,1479,1465,1450,1435,1419,1403,1389,1379,1373,1370,1366,1360,1352,1345,1340,1337,1337,1338,1343,1351,1362,1373,1385,1397,1409,1420,1433,1449,1466,1484,1502,1521,1537,1551,1562,1571,1577,1581,1584,1583,1580,1574,1565,1557,1550,1545,1541,1538,1537,1537,1535,1529,1519,1507,1495,1482,1471,1462,1452,1440,1425,1408,1391,1379,1372,1369,1365,1360,1352,1346,1343,1345,1348,1353,1359,1364,1368,1374,1382,1392,1403,1415,1428,1444,1461,1478,1494,1508,1520,1533,1549,1567,1586,1602,1614,1623,1629,1633,1634,1634,1631,1626,1618,1607,1593,1575,1556,1539,1525,1513,1500,1485,1468,1450,1434,1420,1407,1396,1385,1376,1370,1365,1361,1356,1350,1346,1343,1344,1349,1357,1363,1368,1371,1376,1386,1401,1418,1434,1447,1458,1467,1478,1490,1502,1515,1526,1534,1537,1537,1538,1540,1544,1548,1554,1302,1309,1316,1319,1320,1319,1316,1312,1306,1297,1287,1273,1259,1243,1228,1213,1200,1188,1178,1168,1159,1149,1139,1130,1122,1117,1115,1115,1116,1119,1124,1131,1137,1141,1144,1147,1154,1165,1178,1191,1204,1217,1229,1240,1251,1262,1276,1288,1297,1303,1310,1319,1331,1342,1350,1356,1358,1357,1353,1346,1335,1324,1313,1305,1299,1292,1281,1268,1255,1244,1233,1222,1209,1196,1183,1170,1158,1150,1145,1142,1139,1133,1127,1121,1117,1115,1114,1116,1119,1126,1135,1145,1155,1165,1174,1184,1195,1208,1222,1237,1253,1268,1282,1293,1303,1310,1315,1318,1320,1320,1317,1312,1305,1298,1292,1289,1285,1283,1282,1282,1280,1275,1267,1257,1246,1236,1227,1219,1210,1200,1188,1173,1160,1150,1144,1141,1138,1134,1127,1122,1120,1121,1124,1128,1133,1137,1141,1145,1152,1160,1170,1180,1191,1204,1218,1233,1246,1257,1268,1278,1291,1307,1322,1336,1346,1353,1358,1361,1362,1362,1360,1356,1349,1340,1328,1313,1297,1283,1272,1262,1251,1238,1224,1209,1196,1184,1173,1164,1155,1148,1142,1138,1135,1130,1126,1122,1120,1121,1125,1131,1137,1140,1143,1147,1156,1168,1182,1196,1207,1215,1223,1232,1242,1253,1263,1272,1279,1281,1282,1282,1284,1287,1291,1295,1042,1048,1053,1056,1057,1056,1054,1050,1045,1038,1030,1019,1007,995,983,971,960,951,943,935,927,920,912,904,898,894,892,892,893,896,900,905,910,913,916,918,924,932,943,953,964,974,984,992,1001,1010,1021,1031,1038,1043,1048,1056,1065,1074,1081,1085,1086,1086,1083,1077,1069,1059,1051,1045,1040,1034,1025,1014,1004,996,987,978,968,957,947,936,927,920,916,914,912,907,902,897,894,892,892,893,896,901,909,916,924,932,940,948,956,967,978,990,1002,1015,1026,1035,1042,1048,1052,1055,1057,1056,1054,1050,1044,1039,1034,1031,1029,1026,1026,1026,1025,1020,1014,1006,997,989,982,975,969,961,951,939,928,920,916,913,911,907,902,898,896,897,900,903,907,910,913,917,922,929,936,944,953,963,975,986,997,1006,1015,1023,1034,1046,1058,1069,1077,1083,1087,1089,1090,1090,1088,1085,1080,1072,1063,1051,1038,1027,1018,1010,1001,991,979,968,957,947,939,931,924,918,914,911,908,904,901,898,896,897,900,905,910,913,915,918,925,935,946,957,966,973,979,986,994,1002,1011,1018,1023,1026,1026,1026,1028,1030,1033,1037,782,786,790,792,793,792,790,788,784,779,772,765,756,746,737,728,720,713,707,702,696,690,684,678,674,671,669,669,670,672,675,679,683,685,687,689,693,700,707,715,723,731,738,744,751,758,766,773,779,782,786,792,799,806,811,814,815,815,812,808,802,795,788,784,780,776,769,761,754,747,741,734,726,718,710,703,695,690,688,686,684,681,677,673,671,669,669,670,672,676,682,688,694,699,705,711,718,725,734,743,752,761,770,777,782,786,789,792,793,793,791,788,783,779,776,774,772,770,770,770,769,766,761,755,748,742,737,732,727,721,713,705,697,690,687,685,684,681,677,674,672,673,675,677,680,683,685,688,692,697,702,708,715,723,731,740,748,755,761,768,775,785,794,802,808,813,816,817,818,818,816,814,810,805,797,788,779,770,764,757,751,743,735,726,718,711,705,699,694,689,686,684,681,679,676,674,673,673,676,679,683,685,686,689,694,701,710,718,725,730,735,740,746,752,758,764,768,769,770,770,771,773,775,778,521,524,527,528,529,528,527,525,523,519,515,510,504,498,492,486,480,476,472,468,464,460,456,452,449,447,446,446,447,448,450,453,455,457,458,459,462,466,472,477,482,487,492,496,501,505,511,516,519,522,524,528,533,537,541,543,544,543,542,539,535,530,526,523,520,517,513,507,502,498,494,489,484,479,474,468,464,460,458,457,456,454,451,449,447,446,446,447,448,451,455,458,462,466,470,474,478,484,489,495,501,508,513,518,522,524,526,528,529,529,527,525,522,520,517,516,515,514,513,513,513,510,507,503,499,495,491,488,485,481,476,470,464,460,458,457,456,454,451,449,448,449,450,452,454,455,457,459,461,465,468,472,477,482,488,493,499,503,508,512,517,523,529,535,539,542,544,545,545,545,544,543,540,537,532,526,519,514,509,505,501,496,490,484,479,474,470,466,462,459,457,456,454,452,451,449,448,449,450,453,455,457,458,459,463,468,473,479,483,487,490,493,497,501,506,509,512,513,513,513,514,515,517,519,261,262,263,264,264,264,264,263,261,260,258,255,252,249,246,243,240,238,236,234,232,230,228,226,225,224,223,223,223,224,225,226,228,229,229,230,231,233,236,238,241,244,246,248,250,253,255,258,260,261,262,264,266,269,270,271,272,272,271,269,267,265,263,261,260,259,256,254,251,249,247,245,242,239,237,234,232,230,229,229,228,227,226,224,224,223,223,223,224,225,227,229,231,233,235,237,239,242,245,248,251,254,257,259,261,262,263,264,264,264,264,263,261,260,259,258,257,257,257,257,256,255,254,252,249,247,246,244,242,240,238,235,232,230,229,228,228,227,226,225,224,224,225,226,227,228,228,229,231,232,234,236,238,241,244,247,249,252,254,256,259,262,265,267,269,271,272,273,273,273,272,271,270,268,266,263,260,257,255,253,250,248,245,242,239,237,235,233,231,230,229,228,227,226,225,225,224,224,225,226,228,228,229,230,231,234,237,239,242,243,245,247,249,251,253,255,256,257,257,257,257,258,258,259,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],zPolo:.5,grade:56,lim:1.05,zMax:.5,u:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,3,4,8,11,13,20,24,24,25,25,25,25,25,25,24,24,20,13,11,8,4,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,13,30,51,74,90,110,124,136,153,164,169,172,174,175,175,174,172,169,164,153,136,124,110,90,74,51,30,13,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,20,58,105,148,184,215,240,261,280,296,310,322,330,335,338,340,340,338,335,330,322,310,296,280,261,240,215,184,148,105,58,20,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,7,47,111,171,224,270,308,340,368,391,411,428,443,454,463,469,473,475,475,473,469,463,454,443,428,411,391,368,340,308,270,224,171,111,47,7,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,10,63,141,213,275,329,375,414,447,476,500,520,538,552,564,573,579,583,585,585,583,579,573,564,552,538,520,500,476,447,414,375,329,275,213,141,63,10,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,7,62,151,232,304,366,419,465,504,538,566,590,611,628,642,654,662,669,673,675,675,673,669,662,654,642,628,611,590,566,538,504,465,419,366,304,232,151,62,7,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,43,137,230,312,383,444,497,542,581,614,642,666,686,702,716,727,736,742,746,748,748,746,742,736,727,716,702,686,666,642,614,581,542,497,444,383,312,230,137,43,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,99,206,299,381,451,512,563,608,646,678,705,728,747,763,776,787,795,800,804,806,806,804,800,795,787,776,763,747,728,705,678,646,608,563,512,451,381,299,206,99,13,0,0,0,0,0,0,0,0,0,0,0,0,0,1,40,155,265,359,440,510,570,621,664,700,731,758,779,798,813,825,834,842,847,851,853,853,851,847,842,834,825,813,798,779,758,731,700,664,621,570,510,440,359,265,155,40,1,0,0,0,0,0,0,0,0,0,0,0,0,5,80,206,316,411,492,561,620,669,711,747,776,801,822,839,853,864,873,880,885,888,889,889,888,885,880,873,864,853,839,822,801,776,747,711,669,620,561,492,411,316,206,80,5,0,0,0,0,0,0,0,0,0,0,0,0,17,123,251,362,457,537,605,663,711,752,785,814,837,856,872,885,895,903,909,914,917,918,918,917,914,909,903,895,885,872,856,837,814,785,752,711,663,605,537,457,362,251,123,17,0,0,0,0,0,0,0,0,0,0,0,0,32,159,289,401,496,576,643,700,747,786,818,845,867,885,899,911,920,927,933,937,939,941,941,939,937,933,927,920,911,899,885,867,845,818,786,747,700,643,576,496,401,289,159,32,0,0,0,0,0,0,0,0,0,0,0,1,46,188,322,435,530,609,676,731,777,814,845,870,891,907,921,931,940,946,951,954,956,957,957,956,954,951,946,940,931,921,907,891,870,845,814,777,731,676,609,530,435,322,188,46,1,0,0,0,0,0,0,0,0,0,0,1,62,213,350,464,559,639,704,758,802,839,868,892,911,926,938,947,955,960,964,967,969,970,970,969,967,964,960,955,947,938,926,911,892,868,839,802,758,704,639,559,464,350,213,62,1,0,0,0,0,0,0,0,0,0,0,3,77,235,374,489,585,664,728,781,824,859,887,909,927,941,952,960,966,971,975,977,979,980,980,979,977,975,971,966,960,952,941,927,909,887,859,824,781,728,664,585,489,374,235,77,3,0,0,0,0,0,0,0,0,0,0,4,94,256,396,512,607,685,749,801,843,876,903,923,940,953,962,970,975,980,983,985,986,986,986,986,985,983,980,975,970,962,953,940,923,903,876,843,801,749,685,607,512,396,256,94,4,0,0,0,0,0,0,0,0,0,0,5,105,273,415,531,627,704,767,818,858,890,916,935,950,962,971,977,982,986,988,990,991,991,991,991,990,988,986,982,977,971,962,950,935,916,890,858,818,767,704,627,531,415,273,105,5,0,0,0,0,0,0,0,0,0,0,9,122,290,432,548,643,720,783,832,872,902,926,945,959,969,977,983,987,990,992,993,994,995,995,994,993,992,990,987,983,977,969,959,945,926,902,872,832,783,720,643,548,432,290,122,9,0,0,0,0,0,0,0,0,0,0,12,136,304,446,563,658,734,796,844,883,912,935,953,966,975,982,987,991,993,995,996,997,997,997,997,996,995,993,991,987,982,975,966,953,935,912,883,844,796,734,658,563,446,304,136,12,0,0,0,0,0,0,0,0,0,0,13,142,314,458,575,670,746,807,855,892,921,943,959,971,980,986,990,993,995,997,998,998,998,998,998,998,997,995,993,990,986,980,971,959,943,921,892,855,807,746,670,575,458,314,142,13,0,0,0,0,0,0,0,0,0,0,13,146,322,467,585,680,756,816,863,900,927,948,964,975,983,989,993,995,997,998,999,999,999,999,999,999,998,997,995,993,989,983,975,964,948,927,900,863,816,756,680,585,467,322,146,13,0,0,0,0,0,0,0,0,0,0,13,149,328,475,593,689,764,824,870,906,933,953,968,979,986,991,995,997,998,999,999,999,1e3,1e3,999,999,999,998,997,995,991,986,979,968,953,933,906,870,824,764,689,593,475,328,149,13,0,0,0,0,0,0,0,0,0,0,14,152,333,481,600,696,771,830,876,911,937,957,971,981,988,993,996,998,999,999,1e3,1e3,1e3,1e3,1e3,1e3,999,999,998,996,993,988,981,971,957,937,911,876,830,771,696,600,481,333,152,14,0,0,0,0,0,0,0,0,0,0,14,154,337,486,606,701,777,835,881,915,941,960,974,983,990,994,997,998,999,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,999,998,997,994,990,983,974,960,941,915,881,835,777,701,606,486,337,154,14,0,0,0,0,0,0,0,0,0,0,14,156,341,491,611,706,781,839,884,918,943,962,975,984,991,995,997,999,999,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,999,999,997,995,991,984,975,962,943,918,884,839,781,706,611,491,341,156,14,0,0,0,0,0,0,0,0,0,0,15,160,346,496,615,710,784,842,887,920,945,963,976,985,991,995,998,999,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,999,998,995,991,985,976,963,945,920,887,842,784,710,615,496,346,160,15,0,0,0,0,0,0,0,0,0,0,20,171,353,500,618,712,786,844,888,921,946,964,977,986,992,995,998,999,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,999,998,995,992,986,977,964,946,921,888,844,786,712,618,500,353,171,20,0,0,0,0,0,0,0,0,0,0,27,184,359,504,621,714,787,845,888,922,946,964,977,986,992,995,998,999,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,999,998,995,992,986,977,964,946,922,888,845,787,714,621,504,359,184,27,0,0,0,0,0,0,0,0,0,0,28,189,363,506,622,714,787,844,888,921,946,964,977,986,992,995,998,999,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,999,998,995,992,986,977,964,946,921,888,844,787,714,622,506,363,189,28,0,0,0,0,0,0,0,0,0,0,29,190,364,506,621,713,786,843,886,920,945,963,976,985,991,995,997,999,999,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,999,999,997,995,991,985,976,963,945,920,886,843,786,713,621,506,364,190,29,0,0,0,0,0,0,0,0,0,0,29,190,363,504,619,710,783,840,884,917,943,961,974,984,990,994,997,998,999,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,999,998,997,994,990,984,974,961,943,917,884,840,783,710,619,504,363,190,29,0,0,0,0,0,0,0,0,0,0,28,188,361,501,615,706,779,836,880,914,940,959,972,982,989,993,996,998,999,999,1e3,1e3,1e3,1e3,1e3,1e3,999,999,998,996,993,989,982,972,959,940,914,880,836,779,706,615,501,361,188,28,0,0,0,0,0,0,0,0,0,0,28,186,357,496,610,701,773,831,875,910,936,955,969,980,987,992,995,997,998,999,999,1e3,1e3,1e3,1e3,999,999,998,997,995,992,987,980,969,955,936,910,875,831,773,701,610,496,357,186,28,0,0,0,0,0,0,0,0,0,0,28,183,352,490,602,693,766,824,869,904,931,951,966,976,984,990,993,996,997,998,999,999,999,999,999,999,998,997,996,993,990,984,976,966,951,931,904,869,824,766,693,602,490,352,183,28,0,0,0,0,0,0,0,0,0,0,27,179,344,481,593,684,757,815,861,897,924,945,961,972,981,987,991,994,996,997,998,998,998,998,998,998,997,996,994,991,987,981,972,961,945,924,897,861,815,757,684,593,481,344,179,27,0,0,0,0,0,0,0,0,0,0,25,171,334,471,582,673,746,805,852,888,917,938,955,967,977,983,988,991,994,995,996,997,997,997,997,996,995,994,991,988,983,977,967,955,938,917,888,852,805,746,673,582,471,334,171,25,0,0,0,0,0,0,0,0,0,0,18,156,321,458,569,660,734,793,840,878,907,930,948,961,971,978,984,988,991,993,994,995,995,995,995,994,993,991,988,984,978,971,961,948,930,907,878,840,793,734,660,569,458,321,156,18,0,0,0,0,0,0,0,0,0,0,13,141,307,443,554,645,719,778,827,865,896,920,938,953,964,972,978,983,986,989,990,991,992,992,991,990,989,986,983,978,972,964,953,938,920,896,865,827,778,719,645,554,443,307,141,13,0,0,0,0,0,0,0,0,0,0,12,133,292,426,536,626,701,761,811,850,882,907,927,943,955,964,971,976,980,983,985,986,987,987,986,985,983,980,976,971,964,955,943,927,907,882,850,811,761,701,626,536,426,292,133,12,0,0,0,0,0,0,0,0,0,0,11,123,276,406,515,606,680,741,792,832,865,892,913,930,943,953,962,968,972,976,978,980,980,980,980,978,976,972,968,962,953,943,930,913,892,865,832,792,741,680,606,515,406,276,123,11,0,0,0,0,0,0,0,0,0,0,8,107,255,384,491,581,656,718,769,811,845,873,896,914,929,940,949,956,962,966,968,970,971,971,970,968,966,962,956,949,940,929,914,896,873,845,811,769,718,656,581,491,384,255,107,8,0,0,0,0,0,0,0,0,0,0,4,86,231,357,463,553,628,691,743,786,822,851,875,895,910,923,933,941,947,952,955,957,958,958,957,955,952,947,941,933,923,910,895,875,851,822,786,743,691,628,553,463,357,231,86,4,0,0,0,0,0,0,0,0,0,0,2,64,202,325,431,520,595,659,712,757,794,824,850,871,888,902,913,922,929,934,938,940,942,942,940,938,934,929,922,913,902,888,871,850,824,794,757,712,659,595,520,431,325,202,64,2,0,0,0,0,0,0,0,0,0,0,1,42,167,289,393,481,557,621,676,722,760,792,819,841,860,875,887,897,905,911,915,918,919,919,918,915,911,905,897,887,875,860,841,819,792,760,722,676,621,557,481,393,289,167,42,1,0,0,0,0,0,0,0,0,0,0,0,21,127,245,348,437,513,578,633,680,720,754,782,806,825,842,855,866,874,881,886,889,891,891,889,886,881,874,866,855,842,825,806,782,754,720,680,633,578,513,437,348,245,127,21,0,0,0,0,0,0,0,0,0,0,0,0,7,80,195,297,385,462,527,584,632,673,708,737,762,783,800,815,827,836,843,848,852,854,854,852,848,843,836,827,815,800,783,762,737,708,673,632,584,527,462,385,297,195,80,7,0,0,0,0,0,0,0,0,0,0,0,0,1,34,136,238,326,402,468,526,575,617,653,684,710,731,750,765,778,788,796,801,805,807,807,805,801,796,788,778,765,750,731,710,684,653,617,575,526,468,402,326,238,136,34,1,0,0,0,0,0,0,0,0,0,0,0,0,0,7,71,169,257,333,400,458,508,551,588,619,646,669,688,704,717,728,736,742,746,748,748,746,742,736,728,717,704,688,669,646,619,588,551,508,458,400,333,257,169,71,7,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,19,93,177,253,320,379,429,473,510,542,570,593,612,629,642,653,662,668,673,675,675,673,668,662,653,642,629,612,593,570,542,510,473,429,379,320,253,177,93,19,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,23,86,161,229,287,338,382,419,451,479,502,521,537,550,561,570,577,582,584,584,582,577,570,561,550,537,521,502,479,451,419,382,338,287,229,161,86,23,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,13,59,124,182,232,274,311,343,370,392,411,426,438,449,459,466,471,473,473,471,466,459,449,438,426,411,392,370,343,311,274,232,182,124,59,13,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,4,26,66,109,149,185,215,241,262,279,291,301,312,322,330,335,338,338,335,330,322,312,301,291,279,262,241,215,185,149,109,66,26,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,4,13,29,50,72,92,112,123,130,136,143,158,168,172,174,174,172,168,158,143,136,130,123,112,92,72,50,29,13,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,3,5,9,11,11,12,13,20,24,25,25,25,25,24,20,13,12,11,11,9,5,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},p9={polo:[0,0],voltas:224,aneis:48,angulo:[0,.0279,.0558,.0837,.1116,.1395,.1675,.1954,.2234,.2513,.2791,.3069,.3345,.362,.3891,.4159,.4424,.4684,.4941,.5196,.5447,.5698,.5948,.6197,.6451,.6718,.7012,.7351,.7736,.8136,.8507,.8835,.9133,.9415,.9685,.9946,1.0208,1.0469,1.0728,1.0987,1.1253,1.1521,1.1789,1.2062,1.234,1.2622,1.2906,1.3191,1.3477,1.3763,1.4049,1.4336,1.4623,1.491,1.5196,1.5483,1.577,1.6057,1.6344,1.663,1.6917,1.7204,1.7491,1.7777,1.8063,1.8348,1.8633,1.8916,1.9197,1.9473,1.9743,2.0011,2.0279,2.0542,2.0799,2.106,2.1322,2.1582,2.1846,2.2121,2.2409,2.2718,2.3064,2.3452,2.385,2.4218,2.4536,2.4816,2.5076,2.5327,2.5576,2.5827,2.6077,2.6329,2.6586,2.6844,2.7106,2.7373,2.7642,2.7914,2.819,2.8467,2.8745,2.9024,2.9303,2.9583,2.9862,3.0142,3.0421,3.07,3.0979,3.1258,3.1537,3.1815,3.2094,3.2372,3.265,3.2929,3.3207,3.3486,3.3764,3.4043,3.4321,3.4598,3.4872,3.5146,3.5418,3.5685,3.5947,3.6204,3.6461,3.6716,3.6967,3.7213,3.7459,3.7706,3.7956,3.8219,3.8501,3.8822,3.9187,3.9576,3.9947,4.0277,4.0574,4.0849,4.111,4.1368,4.1625,4.1877,4.2136,4.2397,4.266,4.2927,4.3198,4.3474,4.3755,4.4038,4.4321,4.4606,4.4892,4.5179,4.5466,4.5753,4.604,4.6326,4.6612,4.6899,4.7186,4.7473,4.7759,4.8046,4.8332,4.8619,4.8906,4.9193,4.9479,4.9765,5.0049,5.0333,5.0615,5.0894,5.1167,5.1437,5.1702,5.1964,5.2225,5.248,5.2733,5.2991,5.325,5.3516,5.38,5.4109,5.4457,5.484,5.5223,5.557,5.5872,5.6145,5.6401,5.6649,5.6895,5.7141,5.7389,5.7642,5.7898,5.8154,5.8414,5.8678,5.8947,5.922,5.9494,5.9769,6.0047,6.0325,6.0604,6.0882,6.1161,6.144,6.1718,6.1996,6.2275,6.2553],raio:[1.029,1.0289,1.0276,1.0255,1.0231,1.0202,1.0167,1.0121,1.0068,1.0006,.9934,.985,.9756,.965,.9528,.9394,.9248,.9087,.8918,.874,.8552,.8359,.816,.7954,.7748,.7546,.7361,.7217,.7142,.7156,.7257,.7414,.7594,.7782,.7975,.8169,.8358,.8541,.8722,.8896,.9055,.9204,.9348,.9477,.9585,.9677,.9757,.9823,.9881,.9928,.996,.9983,.9998,1.0008,1.0011,1.0003,1.0001,1.0007,1.0012,1.0003,.9993,.9974,.9948,.991,.9857,.9796,.9724,.9639,.9541,.9423,.9287,.914,.8988,.8822,.8644,.8463,.8278,.8085,.789,.77,.7514,.7342,.7204,.7138,.7164,.7272,.7438,.7632,.7837,.8043,.8247,.8443,.8635,.8819,.8992,.9158,.9313,.9453,.9583,.9698,.9797,.9888,.9966,1.0034,1.0092,1.0142,1.0183,1.0215,1.0242,1.0264,1.0283,1.029,1.0291,1.0298,1.031,1.0308,1.0297,1.0278,1.0255,1.0224,1.0184,1.0135,1.008,1.0009,.992,.9823,.9715,.9589,.9447,.9292,.9129,.8959,.8777,.8586,.8389,.8187,.7984,.7785,.7598,.7443,.7348,.7341,.7426,.7572,.7747,.7936,.8131,.8324,.8514,.8701,.8876,.9042,.92,.9344,.9477,.9591,.9686,.9768,.9838,.9896,.9938,.9967,.9986,1,1.0013,1.002,1.0013,1.0004,1.0001,1.0007,1.0018,1.0018,1.0008,.9994,.9979,.9956,.9922,.9873,.9809,.9734,.9646,.9544,.9421,.9283,.9134,.8971,.8802,.8621,.8432,.8242,.8046,.7853,.7669,.7503,.738,.7331,.738,.7504,.7677,.787,.8072,.8275,.8475,.867,.8857,.9034,.92,.9361,.951,.9646,.9764,.9866,.996,1.0042,1.0105,1.0157,1.0203,1.0239,1.0266,1.0287,1.0302,1.0311,1.0305,1.0294],z:[5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,5e3,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,5e3,5e3,5e3,5e3,5e3,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,5e3,5e3,5e3,5e3,5e3,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4999,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4995,4995,4995,4995,4995,4995,4995,4995,4995,4996,4996,4996,4996,4996,4996,4996,4996,4997,4997,4997,4997,4997,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4997,4997,4997,4997,4997,4996,4996,4996,4996,4995,4995,4995,4995,4995,4995,4994,4994,4994,4994,4994,4994,4994,4994,4994,4994,4994,4994,4994,4994,4994,4995,4995,4995,4995,4995,4995,4996,4996,4996,4996,4997,4997,4997,4997,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4998,4997,4997,4997,4997,4997,4996,4996,4996,4996,4996,4996,4996,4996,4995,4995,4995,4995,4995,4995,4995,4995,4995,4995,4995,4996,4996,4996,4996,4996,4996,4996,4996,4996,4996,4996,4996,4997,4997,4997,4997,4997,4998,4998,4998,4998,4998,4998,4999,4999,4999,4999,4999,4999,4999,4999,4999,4998,4998,4998,4998,4998,4998,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4997,4998,4998,4998,4998,4998,4998,4998,4999,4999,4999,4999,4999,4999,4999,4999,4999,4998,4998,4998,4998,4998,4997,4997,4997,4997,4997,4997,4996,4996,4996,4996,4996,4996,4996,4996,4996,4996,4996,4995,4995,4991,4991,4991,4991,4991,4991,4991,4991,4991,4991,4991,4992,4992,4992,4992,4993,4993,4993,4994,4994,4994,4995,4995,4996,4996,4996,4997,4997,4997,4997,4997,4996,4996,4996,4995,4995,4994,4994,4993,4993,4992,4992,4991,4991,4991,4990,4990,4990,4990,4989,4989,4989,4989,4989,4989,4989,4989,4989,4989,4989,4989,4989,4989,4990,4990,4990,4990,4990,4991,4991,4992,4992,4993,4993,4994,4994,4994,4995,4995,4996,4996,4996,4997,4997,4997,4997,4996,4996,4996,4995,4995,4995,4994,4994,4994,4993,4993,4992,4992,4992,4992,4991,4991,4991,4991,4991,4991,4991,4991,4991,4991,4991,4991,4991,4991,4991,4991,4991,4991,4992,4992,4992,4992,4992,4993,4993,4993,4994,4994,4994,4995,4995,4995,4996,4996,4997,4997,4997,4997,4998,4998,4998,4998,4997,4997,4997,4997,4996,4996,4996,4995,4995,4995,4994,4994,4994,4994,4993,4993,4993,4993,4993,4993,4993,4993,4993,4993,4993,4993,4993,4993,4993,4993,4993,4993,4993,4993,4993,4993,4994,4994,4994,4994,4995,4995,4995,4996,4996,4996,4997,4997,4997,4997,4998,4998,4998,4998,4998,4997,4997,4997,4996,4996,4996,4995,4995,4994,4994,4994,4993,4993,4993,4992,4992,4992,4992,4992,4992,4991,4991,4991,4991,4991,4991,4984,4984,4984,4984,4984,4984,4984,4984,4984,4985,4985,4985,4986,4986,4986,4987,4988,4988,4989,4990,4990,4991,4992,4992,4993,4994,4994,4994,4994,4994,4994,4994,4993,4992,4992,4991,4990,4989,4988,4988,4987,4986,4985,4985,4984,4983,4983,4983,4982,4982,4982,4982,4982,4982,4982,4982,4982,4982,4982,4982,4982,4982,4982,4982,4982,4983,4983,4984,4984,4985,4986,4986,4987,4988,4989,4990,4990,4991,4992,4993,4993,4994,4994,4994,4994,4994,4994,4993,4993,4992,4991,4991,4990,4989,4989,4988,4987,4987,4986,4986,4985,4985,4985,4985,4984,4984,4984,4984,4984,4984,4984,4984,4984,4984,4984,4985,4985,4985,4985,4985,4985,4986,4986,4986,4987,4987,4988,4988,4989,4990,4990,4991,4992,4992,4993,4994,4994,4995,4995,4996,4996,4996,4996,4995,4995,4994,4994,4993,4993,4992,4992,4991,4990,4990,4989,4989,4988,4988,4988,4988,4987,4987,4987,4987,4987,4987,4987,4987,4987,4987,4987,4987,4987,4987,4987,4987,4987,4988,4988,4988,4989,4989,4989,4990,4991,4991,4992,4992,4993,4994,4994,4995,4995,4995,4996,4996,4996,4995,4995,4995,4994,4993,4993,4992,4991,4991,4990,4989,4989,4988,4988,4987,4987,4986,4986,4986,4985,4985,4985,4985,4985,4985,4984,4984,4975,4975,4975,4974,4974,4974,4975,4975,4975,4975,4975,4976,4976,4977,4978,4979,4980,4981,4982,4983,4984,4985,4986,4988,4989,4989,4990,4991,4991,4991,4990,4990,4989,4988,4987,4985,4984,4983,4981,4980,4979,4977,4976,4975,4974,4973,4973,4972,4972,4971,4971,4971,4971,4971,4971,4971,4971,4971,4971,4971,4971,4971,4971,4971,4972,4972,4973,4974,4975,4976,4977,4978,4979,4981,4982,4983,4985,4986,4987,4988,4989,4990,4991,4991,4991,4991,4990,4989,4988,4987,4986,4985,4984,4982,4981,4980,4979,4978,4978,4977,4976,4976,4975,4975,4975,4975,4974,4974,4974,4974,4975,4975,4975,4975,4975,4975,4975,4975,4976,4976,4976,4976,4977,4978,4978,4979,4980,4981,4982,4983,4984,4985,4986,4987,4988,4989,4990,4991,4992,4992,4993,4993,4993,4992,4991,4991,4990,4989,4988,4987,4986,4985,4984,4983,4982,4981,4981,4980,4980,4979,4979,4979,4979,4979,4979,4979,4979,4979,4979,4979,4979,4979,4979,4979,4979,4979,4979,4979,4980,4980,4981,4981,4982,4983,4984,4985,4986,4987,4988,4989,4990,4991,4992,4992,4993,4993,4993,4992,4992,4991,4990,4989,4988,4987,4986,4984,4983,4982,4981,4980,4979,4979,4978,4977,4977,4976,4976,4976,4975,4975,4975,4975,4975,4975,4962,4961,4961,4961,4961,4961,4961,4961,4962,4962,4962,4963,4964,4965,4966,4967,4969,4970,4972,4974,4976,4977,4979,4981,4982,4984,4985,4986,4986,4986,4985,4984,4983,4981,4979,4978,4976,4974,4972,4970,4968,4966,4964,4962,4961,4960,4959,4958,4957,4957,4957,4956,4956,4956,4956,4956,4956,4956,4956,4956,4956,4956,4957,4957,4958,4958,4959,4960,4962,4963,4965,4967,4968,4970,4972,4974,4976,4978,4980,4982,4983,4985,4986,4986,4986,4985,4985,4983,4982,4980,4978,4977,4975,4973,4971,4970,4968,4967,4965,4964,4964,4963,4962,4962,4961,4961,4961,4961,4961,4961,4961,4961,4962,4962,4962,4962,4962,4962,4963,4963,4963,4964,4964,4965,4966,4967,4968,4970,4971,4973,4975,4976,4978,4980,4981,4983,4985,4986,4987,4988,4989,4989,4988,4987,4986,4985,4984,4982,4981,4979,4977,4976,4974,4973,4971,4970,4969,4969,4968,4967,4967,4967,4967,4967,4967,4967,4967,4967,4967,4967,4967,4967,4967,4967,4967,4967,4967,4968,4968,4969,4970,4971,4972,4973,4975,4976,4978,4980,4981,4983,4984,4986,4987,4988,4988,4989,4988,4988,4987,4985,4984,4982,4981,4979,4977,4976,4974,4972,4971,4969,4968,4967,4966,4965,4964,4964,4963,4963,4962,4962,4962,4962,4962,4962,4944,4944,4944,4944,4944,4944,4944,4944,4944,4945,4945,4946,4947,4949,4950,4952,4954,4956,4959,4961,4964,4967,4969,4972,4974,4976,4978,4979,4980,4979,4978,4977,4975,4972,4970,4967,4964,4961,4958,4956,4953,4950,4948,4945,4944,4942,4941,4940,4939,4938,4938,4938,4937,4938,4938,4938,4938,4938,4938,4937,4938,4938,4938,4938,4939,4940,4941,4943,4944,4946,4949,4951,4954,4957,4960,4963,4965,4968,4971,4973,4976,4978,4979,4980,4979,4979,4977,4975,4973,4971,4968,4965,4963,4960,4958,4955,4953,4951,4949,4948,4947,4946,4945,4944,4944,4944,4944,4944,4944,4944,4944,4944,4944,4945,4945,4945,4945,4945,4945,4946,4946,4947,4948,4949,4950,4952,4953,4955,4957,4960,4962,4965,4967,4970,4972,4975,4977,4979,4981,4982,4983,4983,4982,4981,4979,4978,4975,4973,4971,4968,4966,4964,4961,4959,4957,4956,4954,4953,4952,4952,4951,4951,4951,4951,4951,4951,4951,4951,4951,4951,4951,4951,4951,4951,4951,4951,4951,4952,4953,4954,4955,4956,4958,4960,4962,4965,4967,4969,4972,4974,4976,4978,4980,4982,4983,4983,4982,4981,4980,4978,4976,4974,4971,4969,4966,4963,4961,4959,4956,4954,4953,4951,4950,4948,4948,4947,4946,4946,4945,4945,4945,4945,4945,4944,4923,4922,4922,4922,4922,4922,4922,4922,4922,4923,4923,4924,4926,4928,4930,4932,4935,4938,4942,4945,4949,4953,4956,4960,4963,4966,4969,4970,4971,4971,4969,4967,4964,4961,4957,4953,4950,4945,4941,4937,4934,4930,4927,4924,4921,4919,4918,4916,4915,4915,4914,4914,4914,4914,4914,4914,4914,4914,4914,4914,4914,4914,4914,4915,4916,4917,4918,4920,4922,4925,4928,4932,4935,4939,4943,4947,4951,4955,4959,4962,4966,4968,4970,4971,4971,4970,4968,4965,4962,4958,4955,4951,4947,4944,4940,4937,4934,4931,4929,4927,4925,4924,4923,4922,4922,4922,4922,4922,4922,4922,4922,4923,4923,4923,4923,4923,4923,4924,4924,4924,4925,4926,4927,4928,4929,4931,4934,4936,4939,4942,4946,4949,4953,4956,4960,4963,4967,4970,4972,4974,4975,4975,4974,4973,4970,4967,4964,4961,4958,4954,4951,4947,4944,4941,4939,4937,4935,4933,4932,4931,4931,4930,4930,4930,4931,4931,4931,4931,4931,4931,4931,4931,4931,4930,4930,4931,4931,4932,4932,4934,4935,4937,4940,4943,4946,4949,4952,4956,4959,4963,4966,4969,4971,4973,4975,4975,4975,4973,4971,4968,4965,4962,4958,4955,4951,4948,4944,4941,4938,4935,4933,4930,4929,4927,4926,4925,4925,4924,4924,4923,4923,4923,4923,4923,4896,4896,4896,4895,4895,4895,4894,4894,4895,4895,4896,4897,4899,4901,4904,4907,4911,4915,4920,4925,4930,4935,4940,4945,4949,4954,4957,4959,4960,4960,4958,4955,4951,4946,4941,4936,4931,4925,4920,4915,4910,4905,4900,4897,4894,4891,4889,4887,4886,4886,4885,4885,4885,4885,4886,4886,4886,4886,4886,4885,4885,4885,4885,4886,4887,4888,4890,4892,4895,4898,4902,4907,4912,4917,4922,4928,4933,4939,4944,4948,4953,4956,4959,4960,4960,4958,4956,4952,4947,4943,4938,4933,4927,4922,4918,4913,4909,4906,4903,4900,4898,4897,4896,4895,4894,4894,4894,4895,4895,4895,4896,4896,4896,4897,4897,4897,4897,4897,4897,4898,4898,4899,4900,4901,4903,4906,4909,4912,4916,4920,4925,4929,4934,4939,4944,4949,4953,4957,4961,4964,4965,4965,4964,4962,4958,4954,4950,4946,4941,4936,4931,4927,4923,4919,4915,4912,4910,4908,4907,4906,4905,4905,4905,4905,4905,4906,4906,4906,4906,4906,4906,4906,4905,4905,4905,4905,4905,4906,4907,4909,4911,4913,4917,4920,4924,4929,4933,4938,4943,4948,4952,4956,4960,4963,4965,4965,4964,4963,4960,4956,4951,4947,4942,4937,4932,4927,4923,4918,4914,4910,4907,4905,4902,4901,4899,4899,4898,4897,4897,4897,4897,4897,4897,4897,4865,4864,4864,4863,4863,4862,4862,4861,4862,4862,4863,4864,4866,4869,4872,4876,4881,4886,4893,4899,4906,4912,4919,4926,4932,4938,4942,4945,4947,4946,4944,4940,4934,4928,4922,4915,4908,4900,4893,4886,4880,4874,4868,4864,4860,4857,4854,4853,4852,4851,4851,4851,4851,4852,4852,4852,4852,4852,4852,4851,4851,4851,4851,4851,4852,4853,4855,4858,4861,4866,4871,4876,4883,4889,4896,4904,4911,4918,4925,4931,4937,4942,4945,4947,4946,4944,4940,4935,4929,4923,4916,4909,4903,4896,4890,4884,4879,4874,4870,4867,4865,4863,4862,4862,4861,4862,4862,4862,4863,4863,4864,4865,4865,4865,4865,4865,4865,4865,4865,4865,4866,4866,4868,4869,4871,4874,4878,4882,4887,4892,4898,4904,4911,4918,4924,4931,4937,4942,4947,4950,4952,4952,4951,4948,4943,4938,4932,4926,4920,4913,4907,4901,4895,4890,4886,4882,4879,4877,4875,4874,4874,4874,4874,4875,4875,4876,4876,4876,4877,4876,4876,4875,4875,4874,4874,4874,4874,4875,4876,4878,4880,4884,4888,4892,4898,4904,4910,4916,4922,4929,4935,4940,4945,4949,4952,4953,4952,4949,4945,4940,4934,4928,4921,4915,4908,4902,4896,4890,4885,4880,4876,4873,4870,4868,4867,4866,4866,4865,4865,4865,4865,4865,4865,4865,4828,4827,4827,4826,4825,4824,4823,4823,4822,4823,4823,4824,4827,4830,4834,4839,4845,4852,4859,4868,4876,4885,4894,4903,4911,4918,4924,4929,4930,4930,4926,4921,4914,4906,4898,4889,4879,4870,4861,4852,4844,4836,4830,4824,4819,4816,4813,4812,4811,4810,4810,4811,4811,4812,4813,4813,4813,4813,4812,4812,4811,4810,4810,4810,4811,4812,4814,4817,4821,4826,4832,4840,4847,4856,4865,4874,4883,4892,4901,4910,4917,4924,4928,4930,4930,4927,4922,4915,4907,4899,4890,4881,4872,4864,4856,4849,4842,4836,4832,4828,4826,4824,4823,4822,4822,4823,4824,4824,4825,4826,4827,4828,4828,4828,4828,4828,4828,4827,4827,4827,4827,4828,4829,4831,4833,4836,4840,4846,4852,4858,4866,4874,4882,4891,4900,4908,4916,4923,4930,4934,4937,4937,4935,4930,4925,4918,4910,4902,4893,4885,4877,4869,4862,4856,4850,4845,4842,4839,4838,4837,4836,4837,4837,4838,4839,4840,4841,4841,4841,4841,4840,4839,4839,4838,4837,4837,4836,4837,4838,4840,4843,4847,4852,4858,4865,4872,4880,4889,4897,4905,4913,4921,4927,4932,4936,4937,4936,4932,4927,4920,4913,4904,4896,4887,4879,4870,4863,4855,4849,4843,4838,4835,4832,4830,4828,4828,4827,4827,4827,4827,4828,4828,4828,4828,4785,4785,4784,4783,4781,4780,4779,4778,4777,4777,4777,4778,4780,4784,4788,4794,4801,4810,4819,4830,4841,4852,4863,4874,4885,4895,4903,4908,4910,4909,4905,4898,4890,4879,4868,4857,4845,4833,4822,4811,4801,4792,4784,4777,4772,4768,4766,4764,4763,4763,4764,4765,4766,4767,4768,4768,4768,4768,4767,4766,4765,4764,4763,4763,4764,4765,4767,4770,4774,4780,4787,4796,4805,4816,4827,4839,4850,4862,4873,4884,4894,4902,4907,4910,4910,4906,4899,4891,4881,4870,4858,4847,4836,4825,4815,4806,4798,4791,4786,4782,4779,4778,4777,4777,4777,4778,4779,4781,4782,4783,4784,4785,4786,4786,4785,4785,4784,4784,4783,4783,4783,4783,4784,4785,4788,4791,4796,4802,4809,4818,4827,4837,4848,4859,4870,4881,4891,4900,4908,4914,4918,4918,4915,4909,4902,4893,4883,4872,4862,4851,4841,4831,4822,4814,4807,4802,4798,4795,4793,4793,4793,4793,4795,4796,4797,4798,4799,4800,4800,4800,4799,4798,4797,4795,4794,4793,4793,4793,4794,4796,4799,4804,4810,4817,4826,4835,4845,4856,4866,4877,4887,4897,4905,4912,4917,4918,4917,4912,4905,4896,4886,4876,4865,4854,4843,4833,4823,4814,4806,4799,4794,4790,4787,4784,4783,4783,4783,4783,4784,4784,4785,4785,4786,4786,4737,4737,4735,4734,4732,4730,4728,4726,4725,4724,4724,4725,4727,4730,4735,4742,4750,4761,4772,4785,4798,4812,4827,4841,4854,4867,4877,4884,4887,4886,4880,4872,4860,4848,4834,4819,4805,4790,4776,4763,4751,4740,4731,4723,4717,4713,4711,4710,4709,4710,4711,4712,4714,4715,4717,4718,4718,4717,4716,4715,4713,4712,4710,4710,4709,4710,4712,4715,4720,4726,4735,4745,4756,4769,4782,4797,4811,4826,4840,4853,4865,4876,4883,4887,4886,4881,4873,4862,4849,4835,4821,4806,4792,4779,4767,4756,4747,4739,4733,4728,4726,4724,4724,4724,4726,4727,4729,4731,4733,4734,4736,4737,4738,4738,4737,4736,4735,4734,4733,4732,4732,4731,4732,4733,4735,4739,4744,4751,4759,4769,4781,4793,4806,4820,4834,4848,4861,4873,4883,4891,4895,4895,4891,4884,4874,4863,4850,4837,4824,4810,4797,4785,4774,4765,4757,4751,4746,4744,4742,4742,4742,4744,4745,4747,4749,4751,4752,4753,4754,4753,4752,4750,4748,4747,4745,4743,4742,4742,4743,4745,4748,4753,4760,4769,4779,4790,4803,4816,4829,4843,4856,4868,4879,4888,4893,4896,4894,4888,4879,4868,4855,4842,4828,4814,4800,4788,4776,4765,4756,4748,4742,4737,4734,4732,4731,4731,4732,4733,4734,4735,4736,4737,4737,4738,4684,4683,4681,4679,4677,4674,4671,4669,4666,4665,4664,4664,4666,4669,4674,4682,4691,4703,4717,4732,4749,4766,4784,4801,4818,4834,4846,4855,4859,4857,4851,4840,4826,4810,4793,4775,4757,4740,4723,4707,4693,4680,4670,4661,4655,4651,4649,4648,4649,4650,4652,4654,4656,4658,4660,4661,4662,4661,4659,4657,4655,4653,4651,4649,4648,4649,4650,4653,4657,4665,4674,4685,4699,4714,4730,4747,4765,4783,4801,4817,4832,4845,4854,4859,4858,4852,4841,4827,4811,4794,4776,4759,4742,4726,4711,4698,4687,4678,4672,4667,4665,4664,4664,4665,4667,4670,4672,4675,4678,4680,4682,4683,4684,4684,4683,4682,4681,4679,4677,4676,4674,4673,4673,4673,4675,4679,4684,4692,4702,4713,4727,4741,4757,4774,4791,4809,4825,4840,4853,4863,4868,4868,4863,4854,4842,4828,4812,4795,4779,4762,4747,4732,4719,4708,4699,4692,4687,4685,4684,4684,4685,4687,4690,4693,4695,4697,4699,4701,4701,4700,4699,4696,4694,4692,4689,4686,4684,4684,4684,4686,4689,4695,4702,4712,4724,4738,4753,4769,4786,4803,4819,4834,4848,4859,4866,4869,4866,4859,4848,4834,4818,4801,4784,4767,4750,4735,4721,4708,4697,4688,4682,4677,4674,4673,4673,4673,4675,4676,4678,4680,4681,4682,4684,4684,4624,4623,4621,4618,4615,4612,4608,4605,4601,4599,4597,4596,4597,4600,4605,4613,4624,4637,4653,4672,4691,4712,4734,4755,4776,4795,4811,4821,4826,4824,4816,4803,4786,4767,4746,4724,4702,4681,4661,4643,4626,4612,4600,4591,4585,4582,4580,4580,4581,4583,4586,4589,4592,4595,4597,4599,4599,4598,4596,4594,4591,4588,4585,4582,4581,4580,4580,4583,4587,4595,4605,4618,4633,4651,4670,4690,4712,4733,4755,4775,4794,4809,4821,4826,4825,4817,4804,4787,4767,4746,4724,4703,4683,4663,4646,4631,4619,4609,4602,4598,4596,4596,4597,4600,4603,4606,4610,4613,4617,4619,4622,4623,4624,4624,4623,4622,4620,4617,4615,4612,4610,4608,4606,4606,4608,4611,4616,4625,4635,4649,4664,4682,4701,4721,4742,4763,4783,4802,4818,4830,4836,4836,4831,4819,4804,4786,4767,4747,4726,4706,4688,4670,4655,4642,4632,4625,4620,4618,4618,4619,4621,4624,4628,4632,4635,4638,4640,4642,4642,4641,4639,4637,4633,4630,4626,4623,4620,4618,4618,4619,4622,4628,4636,4648,4662,4678,4695,4715,4735,4755,4775,4794,4811,4825,4834,4837,4834,4825,4811,4794,4775,4754,4733,4712,4692,4674,4657,4643,4630,4621,4614,4609,4607,4606,4607,4609,4611,4613,4616,4618,4621,4622,4624,4624,4559,4557,4555,4552,4548,4544,4539,4534,4530,4526,4522,4521,4520,4523,4528,4536,4548,4563,4581,4602,4625,4650,4676,4702,4727,4750,4769,4783,4789,4787,4777,4761,4740,4716,4691,4665,4640,4615,4591,4570,4551,4535,4523,4513,4507,4504,4504,4505,4507,4511,4514,4518,4522,4526,4529,4531,4531,4530,4528,4525,4521,4517,4513,4509,4506,4504,4504,4505,4510,4517,4528,4542,4559,4579,4601,4625,4651,4677,4702,4727,4749,4768,4782,4788,4787,4778,4762,4741,4717,4691,4665,4639,4615,4593,4573,4556,4542,4532,4525,4521,4520,4521,4524,4527,4532,4536,4541,4546,4550,4553,4556,4558,4559,4559,4557,4555,4553,4550,4546,4543,4539,4536,4533,4532,4532,4535,4540,4549,4560,4575,4593,4613,4635,4659,4685,4710,4735,4758,4777,4791,4799,4800,4793,4779,4760,4738,4715,4690,4666,4642,4620,4600,4583,4568,4557,4550,4546,4544,4544,4547,4550,4555,4560,4564,4568,4572,4575,4577,4578,4577,4574,4571,4567,4562,4557,4553,4549,4545,4544,4544,4547,4553,4562,4574,4590,4608,4629,4652,4676,4701,4725,4748,4769,4785,4797,4801,4797,4786,4769,4748,4724,4699,4674,4649,4625,4604,4585,4568,4555,4545,4538,4534,4532,4532,4534,4537,4541,4544,4548,4551,4554,4556,4558,4559,4488,4486,4483,4479,4475,4469,4464,4458,4452,4446,4441,4438,4437,4438,4442,4450,4463,4479,4499,4523,4550,4579,4610,4641,4672,4699,4722,4738,4746,4743,4731,4712,4687,4659,4629,4598,4568,4539,4512,4488,4467,4450,4437,4428,4422,4420,4421,4423,4427,4431,4436,4442,4447,4451,4455,4457,4458,4456,4453,4449,4445,4439,4434,4429,4425,4422,4420,4421,4424,4431,4442,4457,4476,4498,4524,4551,4581,4612,4642,4671,4698,4721,4738,4745,4744,4732,4713,4688,4659,4628,4597,4567,4538,4512,4490,4471,4457,4446,4440,4437,4437,4439,4443,4448,4454,4460,4466,4472,4477,4481,4484,4487,4488,4488,4486,4483,4480,4476,4471,4467,4462,4457,4453,4450,4450,4451,4456,4464,4476,4492,4512,4535,4561,4589,4619,4649,4679,4706,4730,4748,4757,4758,4749,4732,4710,4683,4655,4626,4597,4569,4543,4520,4501,4486,4474,4467,4463,4462,4464,4467,4472,4478,4484,4490,4496,4500,4504,4507,4507,4506,4503,4498,4493,4488,4482,4476,4470,4466,4463,4462,4464,4469,4479,4492,4509,4530,4554,4581,4609,4638,4667,4695,4720,4740,4754,4759,4754,4741,4720,4695,4666,4636,4606,4577,4549,4525,4503,4485,4471,4460,4454,4450,4450,4451,4455,4459,4464,4469,4473,4478,4481,4484,4487,4488,4410,4408,4405,4401,4395,4389,4382,4375,4367,4360,4354,4349,4346,4345,4349,4356,4369,4386,4408,4435,4466,4500,4535,4572,4608,4641,4669,4688,4697,4694,4680,4657,4627,4594,4558,4523,4488,4454,4424,4397,4375,4357,4343,4334,4329,4328,4331,4334,4340,4346,4352,4359,4365,4370,4375,4377,4378,4376,4373,4368,4362,4356,4349,4343,4337,4333,4329,4328,4331,4337,4348,4364,4384,4408,4437,4468,4503,4538,4574,4609,4641,4668,4687,4697,4694,4681,4658,4628,4593,4556,4520,4485,4452,4423,4398,4378,4363,4353,4347,4345,4347,4351,4356,4363,4370,4378,4385,4392,4398,4403,4407,4409,4411,4410,4408,4405,4401,4396,4390,4384,4378,4372,4366,4362,4360,4360,4364,4371,4384,4401,4422,4448,4477,4510,4545,4580,4615,4648,4676,4697,4709,4709,4699,4679,4652,4621,4587,4552,4518,4486,4457,4432,4410,4394,4382,4375,4372,4373,4376,4381,4388,4395,4403,4410,4417,4422,4427,4430,4430,4429,4425,4420,4414,4407,4400,4392,4385,4379,4374,4372,4373,4378,4387,4401,4419,4442,4469,4500,4533,4567,4602,4635,4664,4689,4705,4711,4705,4689,4665,4634,4600,4565,4529,4495,4464,4436,4412,4393,4378,4367,4362,4360,4360,4364,4369,4374,4381,4387,4393,4398,4403,4406,4409,4411,4327,4325,4321,4316,4310,4303,4294,4286,4277,4268,4259,4252,4248,4246,4248,4254,4266,4284,4308,4337,4371,4410,4452,4494,4537,4576,4608,4631,4642,4638,4622,4595,4560,4521,4479,4438,4398,4360,4327,4298,4274,4255,4241,4233,4229,4230,4234,4240,4246,4254,4262,4270,4277,4284,4289,4292,4293,4291,4287,4281,4274,4267,4259,4251,4243,4237,4232,4229,4230,4236,4247,4262,4283,4310,4341,4376,4415,4456,4497,4538,4576,4608,4631,4642,4639,4623,4595,4559,4519,4476,4433,4393,4356,4324,4297,4276,4260,4251,4246,4246,4249,4255,4263,4271,4280,4289,4298,4306,4313,4319,4323,4326,4328,4327,4324,4320,4316,4310,4303,4296,4288,4280,4273,4267,4263,4261,4264,4270,4282,4300,4323,4350,4383,4420,4461,4502,4544,4582,4616,4641,4654,4655,4643,4619,4587,4550,4510,4470,4431,4394,4361,4334,4311,4294,4282,4276,4274,4277,4281,4288,4297,4306,4315,4324,4331,4338,4343,4347,4348,4346,4341,4335,4328,4320,4311,4302,4293,4285,4279,4275,4274,4278,4286,4300,4320,4345,4375,4409,4447,4487,4528,4566,4602,4630,4649,4657,4650,4631,4602,4566,4526,4484,4443,4404,4368,4338,4312,4292,4276,4267,4262,4262,4264,4269,4276,4283,4291,4299,4306,4312,4318,4322,4326,4328,4238,4236,4231,4226,4219,4210,4201,4190,4180,4169,4159,4150,4143,4139,4139,4144,4156,4174,4198,4230,4267,4311,4358,4407,4457,4502,4541,4568,4580,4576,4557,4525,4484,4439,4391,4344,4298,4257,4220,4189,4164,4145,4132,4125,4123,4125,4131,4138,4147,4156,4166,4175,4184,4191,4197,4200,4201,4199,4195,4188,4180,4171,4162,4152,4143,4135,4128,4124,4123,4127,4137,4153,4174,4202,4235,4274,4318,4364,4412,4459,4503,4540,4567,4580,4577,4558,4525,4483,4436,4386,4337,4291,4250,4215,4187,4165,4150,4142,4139,4140,4146,4154,4163,4174,4184,4195,4205,4214,4222,4228,4233,4237,4239,4238,4235,4230,4224,4218,4210,4201,4192,4182,4173,4165,4159,4156,4156,4162,4173,4190,4214,4244,4280,4321,4367,4415,4463,4508,4548,4577,4593,4594,4579,4551,4514,4470,4424,4378,4333,4292,4256,4226,4202,4185,4174,4169,4169,4173,4180,4189,4199,4210,4221,4231,4240,4248,4254,4258,4259,4256,4251,4244,4236,4227,4216,4205,4195,4185,4177,4171,4169,4171,4178,4192,4212,4238,4271,4309,4352,4398,4444,4490,4531,4565,4587,4596,4588,4566,4532,4489,4442,4394,4347,4303,4263,4230,4203,4182,4167,4159,4155,4157,4161,4168,4177,4186,4196,4205,4213,4221,4227,4232,4236,4238,4143,4140,4135,4129,4121,4112,4101,4089,4077,4065,4053,4041,4032,4026,4024,4028,4038,4055,4080,4112,4153,4201,4254,4311,4367,4420,4465,4497,4511,4507,4484,4447,4400,4348,4293,4240,4189,4144,4104,4072,4046,4028,4016,4010,4010,4014,4022,4031,4042,4053,4064,4074,4084,4092,4099,4103,4104,4102,4096,4089,4080,4070,4059,4048,4037,4027,4018,4012,4009,4012,4020,4035,4057,4085,4121,4163,4211,4263,4317,4371,4421,4465,4496,4511,4507,4485,4447,4398,4343,4286,4231,4180,4135,4097,4068,4046,4032,4025,4024,4028,4036,4046,4058,4070,4082,4094,4106,4116,4125,4132,4138,4142,4143,4142,4139,4133,4127,4119,4110,4100,4089,4078,4067,4057,4049,4043,4042,4046,4056,4072,4096,4127,4166,4212,4263,4318,4373,4426,4471,4506,4525,4526,4508,4476,4432,4382,4329,4276,4226,4180,4142,4110,4085,4069,4059,4055,4057,4063,4072,4083,4095,4108,4121,4132,4142,4151,4158,4162,4163,4161,4155,4147,4138,4127,4115,4103,4090,4078,4068,4060,4056,4056,4062,4075,4095,4123,4158,4199,4247,4298,4352,4404,4452,4491,4518,4528,4519,4493,4453,4403,4349,4294,4240,4191,4148,4113,4085,4064,4050,4043,4042,4045,4052,4061,4072,4083,4094,4105,4114,4123,4130,4136,4140,4143,4041,4038,4033,4026,4017,4007,3995,3982,3968,3954,3940,3927,3916,3907,3903,3904,3912,3928,3953,3987,4030,4081,4140,4204,4269,4330,4382,4418,4435,4430,4404,4361,4307,4247,4186,4126,4071,4022,3980,3947,3922,3904,3893,3889,3891,3897,3907,3918,3931,3943,3956,3968,3979,3988,3995,4e3,4001,3998,3992,3984,3974,3963,3950,3938,3925,3913,3902,3894,3889,3890,3897,3911,3931,3960,3997,4042,4094,4151,4212,4274,4332,4382,4418,4435,4431,4405,4361,4304,4241,4176,4114,4058,4010,3971,3941,3920,3908,3903,3904,3910,3920,3933,3946,3960,3974,3988,4e3,4012,4021,4029,4036,4040,4042,4040,4036,4031,4023,4015,4005,3993,3981,3968,3955,3943,3933,3925,3921,3923,3931,3947,3970,4002,4043,4092,4149,4211,4273,4334,4387,4427,4449,4450,4430,4392,4341,4284,4223,4164,4108,4059,4018,3985,3961,3945,3936,3935,3939,3947,3958,3971,3985,4e3,4014,4027,4038,4048,4056,4061,4062,4059,4053,4044,4034,4022,4008,3993,3979,3965,3953,3943,3937,3935,3939,3951,3970,3998,4035,4080,4132,4189,4249,4309,4364,4410,4441,4452,4442,4411,4365,4308,4246,4184,4124,4070,4024,3987,3959,3939,3927,3922,3922,3928,3937,3948,3960,3974,3987,3999,4009,4019,4027,4033,4038,4041,3933,3930,3925,3917,3908,3896,3883,3869,3854,3838,3822,3807,3794,3783,3776,3775,3781,3795,3818,3852,3897,3952,4017,4087,4160,4230,4289,4332,4351,4346,4316,4267,4205,4137,4068,4003,3943,3891,3848,3814,3790,3774,3764,3762,3766,3775,3787,3800,3814,3828,3842,3855,3867,3878,3886,3891,3892,3889,3883,3873,3862,3850,3836,3822,3808,3794,3781,3770,3764,3762,3767,3780,3799,3828,3866,3913,3968,4031,4098,4167,4233,4290,4331,4351,4346,4316,4265,4201,4129,4056,3988,3927,3876,3836,3807,3788,3777,3775,3778,3787,3799,3814,3829,3845,3861,3875,3889,3901,3912,3920,3927,3932,3934,3932,3928,3921,3913,3904,3893,3881,3867,3852,3837,3823,3811,3801,3795,3794,3801,3814,3837,3868,3910,3963,4025,4093,4164,4233,4293,4339,4365,4366,4342,4299,4241,4176,4108,4042,3981,3929,3886,3853,3829,3814,3808,3808,3815,3825,3838,3853,3869,3885,3901,3915,3928,3939,3947,3953,3954,3951,3944,3934,3923,3910,3894,3878,3862,3846,3832,3820,3811,3807,3810,3820,3838,3866,3903,3950,4007,4070,4137,4205,4268,4320,4355,4368,4357,4322,4268,4203,4133,4063,3997,3939,3891,3854,3826,3807,3797,3794,3797,3805,3816,3829,3844,3858,3873,3886,3898,3908,3917,3924,3930,3933,3819,3816,3810,3802,3791,3779,3765,3750,3734,3717,3699,3682,3666,3653,3644,3641,3644,3656,3678,3711,3756,3814,3883,3960,4042,4120,4188,4237,4259,4253,4219,4163,4093,4017,3941,3870,3806,3752,3709,3675,3652,3637,3630,3630,3636,3647,3661,3676,3692,3707,3722,3737,3750,3761,3770,3776,3777,3774,3766,3756,3744,3731,3716,3700,3685,3669,3655,3642,3633,3629,3633,3643,3661,3689,3726,3775,3833,3900,3974,4050,4124,4189,4236,4259,4253,4218,4161,4087,4007,3926,3851,3787,3735,3695,3667,3650,3642,3641,3648,3658,3673,3689,3707,3724,3741,3757,3772,3785,3796,3805,3812,3817,3819,3818,3813,3806,3797,3787,3775,3762,3747,3730,3714,3698,3684,3672,3663,3660,3664,3676,3696,3727,3770,3824,3891,3965,4044,4121,4190,4243,4272,4273,4247,4197,4131,4058,3982,3910,3845,3790,3746,3713,3691,3678,3673,3676,3685,3697,3712,3729,3747,3765,3782,3798,3811,3823,3832,3838,3840,3836,3828,3818,3806,3791,3775,3757,3739,3722,3705,3691,3680,3674,3674,3682,3699,3726,3764,3812,3872,3940,4014,4090,4161,4221,4261,4276,4263,4223,4162,4088,4010,3932,3861,3799,3750,3712,3686,3670,3662,3661,3666,3677,3690,3705,3721,3738,3753,3768,3781,3792,3801,3809,3815,3819,3698,3695,3688,3680,3669,3656,3641,3625,3608,3589,3570,3551,3534,3519,3507,3501,3502,3511,3531,3562,3607,3666,3739,3823,3913,4001,4078,4133,4158,4151,4113,4050,3971,3887,3805,3728,3662,3606,3563,3531,3509,3496,3491,3493,3501,3514,3530,3547,3564,3580,3597,3612,3627,3639,3648,3654,3656,3652,3644,3634,3621,3606,3590,3573,3556,3539,3523,3508,3497,3492,3493,3501,3517,3543,3580,3629,3689,3760,3840,3924,4006,4079,4133,4158,4151,4112,4047,3964,3874,3786,3706,3639,3586,3547,3521,3506,3501,3503,3512,3525,3541,3560,3578,3597,3615,3632,3648,3662,3674,3684,3691,3696,3699,3697,3692,3684,3675,3664,3651,3637,3621,3603,3585,3568,3552,3537,3527,3521,3523,3532,3550,3579,3621,3677,3747,3827,3914,4e3,4078,4138,4171,4172,4142,4086,4012,3929,3846,3769,3700,3643,3599,3568,3547,3536,3534,3539,3549,3564,3581,3599,3619,3638,3657,3674,3688,3701,3711,3718,3719,3715,3707,3696,3682,3667,3649,3630,3610,3591,3573,3557,3544,3536,3534,3540,3555,3580,3617,3666,3728,3801,3882,3966,4045,4113,4159,4176,4160,4115,4046,3963,3876,3791,3715,3651,3601,3565,3541,3527,3521,3523,3531,3543,3558,3575,3593,3611,3628,3643,3657,3669,3679,3687,3694,3698,3571,3567,3560,3551,3540,3527,3511,3494,3476,3456,3436,3416,3397,3379,3366,3358,3356,3363,3380,3409,3452,3511,3587,3677,3774,3872,3957,4019,4049,4041,3997,3927,3840,3748,3659,3578,3509,3454,3411,3381,3361,3351,3348,3352,3362,3376,3394,3412,3430,3448,3466,3482,3497,3510,3520,3527,3528,3524,3516,3505,3491,3475,3458,3441,3422,3404,3386,3370,3357,3349,3348,3354,3368,3393,3428,3476,3538,3612,3697,3788,3879,3960,4020,4049,4041,3996,3923,3830,3732,3636,3552,3484,3431,3394,3371,3359,3356,3360,3371,3387,3405,3425,3445,3465,3484,3502,3518,3533,3545,3555,3563,3569,3571,3569,3564,3556,3546,3535,3521,3506,3489,3470,3451,3432,3414,3398,3386,3378,3377,3384,3399,3426,3466,3522,3594,3679,3773,3869,3955,4023,4060,4062,4028,3964,3882,3791,3701,3618,3547,3490,3447,3416,3398,3389,3389,3396,3409,3426,3444,3464,3485,3506,3526,3543,3559,3572,3583,3590,3592,3588,3579,3567,3552,3536,3517,3497,3476,3455,3436,3418,3403,3392,3388,3392,3405,3428,3463,3513,3576,3653,3739,3831,3919,3995,4047,4066,4048,3997,3920,3828,3732,3641,3561,3496,3447,3413,3391,3380,3376,3380,3391,3405,3422,3440,3459,3478,3496,3513,3527,3540,3550,3559,3566,3571,3437,3433,3426,3417,3405,3391,3375,3358,3338,3318,3297,3275,3255,3236,3220,3210,3206,3210,3224,3250,3291,3350,3427,3521,3626,3732,3827,3897,3930,3921,3873,3794,3699,3599,3504,3420,3351,3296,3255,3227,3209,3201,3200,3206,3218,3234,3253,3272,3292,3311,3329,3346,3362,3375,3386,3393,3395,3391,3382,3370,3355,3339,3321,3303,3283,3264,3244,3226,3212,3203,3200,3204,3215,3237,3271,3318,3379,3455,3544,3642,3741,3831,3898,3930,3921,3871,3789,3687,3579,3478,3391,3322,3271,3237,3216,3207,3207,3214,3227,3244,3263,3285,3306,3327,3347,3365,3382,3397,3410,3421,3429,3435,3437,3435,3429,3421,3411,3399,3385,3369,3351,3332,3311,3291,3272,3255,3240,3230,3227,3231,3244,3268,3306,3361,3433,3522,3623,3727,3823,3898,3940,3942,3904,3833,3742,3643,3546,3460,3387,3330,3289,3261,3245,3238,3240,3249,3264,3282,3302,3323,3345,3367,3388,3407,3423,3437,3449,3456,3458,3454,3444,3431,3416,3399,3379,3358,3336,3314,3294,3274,3257,3245,3238,3240,3250,3271,3305,3353,3417,3496,3587,3686,3783,3867,3925,3946,3927,3869,3783,3682,3578,3482,3399,3334,3287,3255,3237,3228,3228,3234,3246,3262,3280,3300,3320,3340,3359,3376,3391,3404,3415,3425,3432,3437,3297,3292,3285,3276,3264,3249,3233,3215,3195,3174,3153,3130,3108,3088,3071,3059,3052,3054,3065,3088,3127,3183,3260,3356,3468,3583,3687,3765,3801,3792,3738,3652,3548,3441,3342,3256,3187,3133,3095,3069,3054,3048,3049,3056,3069,3087,3107,3128,3148,3168,3186,3204,3221,3235,3246,3253,3255,3251,3241,3229,3214,3197,3178,3159,3139,3119,3098,3079,3063,3052,3047,3049,3059,3078,3110,3155,3215,3291,3383,3487,3594,3692,3766,3802,3791,3736,3645,3534,3418,3312,3224,3156,3108,3076,3059,3052,3054,3063,3078,3096,3118,3140,3162,3184,3204,3223,3240,3256,3269,3280,3288,3295,3297,3295,3288,3280,3269,3257,3243,3226,3208,3188,3167,3146,3126,3107,3091,3079,3074,3075,3085,3105,3140,3193,3266,3357,3463,3575,3680,3763,3810,3812,3769,3691,3592,3485,3384,3294,3222,3166,3127,3101,3088,3083,3087,3098,3115,3134,3155,3178,3200,3223,3245,3264,3281,3296,3308,3316,3318,3313,3303,3290,3274,3256,3236,3213,3190,3168,3146,3126,3107,3093,3085,3084,3092,3111,3142,3188,3251,3331,3426,3531,3637,3729,3793,3817,3795,3731,3636,3526,3416,3315,3232,3168,3123,3095,3079,3074,3075,3084,3097,3115,3134,3155,3176,3197,3216,3234,3249,3263,3274,3284,3292,3296,3150,3145,3138,3128,3116,3102,3085,3067,3047,3026,3003,2980,2958,2936,2918,2904,2896,2895,2903,2923,2958,3012,3087,3185,3301,3424,3537,3622,3663,3652,3594,3499,3388,3275,3173,3086,3018,2967,2931,2907,2895,2891,2893,2902,2917,2936,2957,2978,2999,3019,3039,3057,3073,3088,3100,3107,3109,3105,3095,3082,3067,3049,3030,3011,2990,2969,2948,2927,2910,2898,2892,2892,2899,2916,2945,2987,3045,3121,3215,3323,3437,3543,3624,3663,3651,3590,3491,3371,3249,3140,3051,2986,2941,2913,2898,2894,2898,2909,2925,2945,2967,2990,3013,3035,3056,3075,3093,3108,3122,3133,3141,3148,3150,3148,3141,3132,3121,3109,3095,3078,3059,3039,3017,2995,2975,2955,2938,2925,2917,2916,2923,2940,2972,3022,3092,3184,3294,3413,3527,3618,3669,3672,3625,3540,3432,3319,3213,3123,3051,2998,2961,2939,2927,2925,2931,2944,2961,2982,3004,3026,3050,3074,3096,3116,3133,3148,3161,3169,3172,3166,3156,3142,3126,3107,3086,3063,3040,3017,2994,2973,2953,2937,2928,2925,2931,2947,2975,3018,3080,3160,3257,3368,3480,3580,3651,3677,3653,3582,3479,3361,3245,3142,3059,2997,2956,2931,2919,2916,2920,2930,2945,2963,2983,3005,3026,3048,3068,3086,3101,3115,3126,3136,3145,3150,2996,2992,2984,2974,2962,2948,2931,2913,2893,2872,2849,2826,2802,2780,2761,2746,2736,2733,2739,2756,2787,2837,2909,3007,3126,3256,3377,3470,3515,3503,3439,3338,3219,3102,2997,2912,2846,2798,2764,2744,2733,2731,2735,2745,2760,2780,2802,2825,2846,2866,2885,2904,2921,2935,2948,2956,2958,2953,2943,2929,2914,2896,2877,2857,2837,2815,2793,2771,2753,2740,2733,2731,2737,2751,2777,2816,2872,2946,3040,3151,3271,3385,3473,3515,3502,3435,3327,3199,3072,2962,2875,2813,2772,2747,2736,2734,2740,2752,2769,2790,2812,2836,2859,2881,2902,2921,2939,2954,2968,2979,2988,2994,2997,2995,2988,2978,2968,2955,2941,2924,2905,2884,2862,2840,2819,2799,2781,2767,2758,2755,2759,2773,2801,2847,2914,3005,3117,3242,3363,3462,3519,3521,3470,3378,3263,3145,3036,2947,2877,2827,2793,2773,2764,2764,2771,2785,2803,2825,2847,2871,2894,2918,2941,2961,2978,2994,3007,3016,3019,3013,3002,2987,2971,2953,2931,2908,2884,2860,2837,2815,2795,2778,2767,2763,2767,2780,2805,2846,2904,2983,3081,3195,3314,3422,3498,3527,3500,3423,3312,3187,3067,2963,2882,2824,2787,2765,2756,2755,2761,2772,2788,2808,2828,2850,2872,2893,2914,2932,2947,2961,2972,2983,2991,2996,2837,2832,2825,2815,2803,2788,2772,2754,2734,2713,2690,2667,2643,2621,2601,2585,2574,2569,2573,2587,2615,2660,2729,2824,2944,3079,3208,3307,3356,3344,3275,3167,3042,2922,2817,2734,2671,2626,2596,2577,2569,2569,2574,2584,2601,2621,2644,2666,2687,2707,2727,2745,2762,2777,2790,2798,2800,2795,2785,2771,2755,2737,2719,2699,2678,2657,2634,2612,2593,2579,2571,2568,2572,2584,2607,2643,2696,2767,2860,2972,3096,3217,3311,3357,3342,3269,3154,3020,2890,2780,2696,2638,2601,2580,2570,2570,2578,2591,2609,2631,2654,2677,2700,2722,2743,2762,2779,2795,2808,2819,2828,2835,2838,2835,2828,2819,2808,2796,2781,2765,2746,2725,2703,2681,2660,2639,2621,2606,2596,2591,2593,2604,2628,2669,2733,2822,2934,3062,3190,3296,3357,3360,3305,3206,3085,2963,2854,2766,2700,2653,2622,2605,2598,2600,2608,2623,2642,2664,2686,2710,2734,2758,2780,2801,2818,2834,2848,2857,2860,2854,2842,2827,2811,2792,2771,2748,2723,2700,2677,2654,2633,2616,2603,2598,2600,2611,2634,2671,2726,2802,2899,3015,3139,3253,3335,3366,3337,3254,3136,3005,2883,2780,2703,2649,2615,2598,2591,2592,2599,2611,2628,2648,2669,2690,2712,2734,2754,2772,2788,2801,2813,2823,2832,2837,2672,2667,2659,2649,2637,2623,2607,2589,2570,2549,2527,2504,2481,2458,2438,2421,2409,2403,2405,2417,2442,2483,2547,2638,2757,2894,3029,3135,3187,3175,3101,2987,2858,2736,2634,2553,2494,2452,2425,2409,2403,2404,2409,2420,2437,2458,2481,2504,2525,2545,2564,2582,2598,2613,2626,2634,2637,2631,2621,2607,2591,2574,2556,2536,2516,2494,2471,2449,2429,2415,2406,2403,2405,2415,2435,2469,2517,2585,2676,2787,2914,3040,3139,3188,3172,3094,2972,2833,2702,2595,2516,2463,2430,2411,2403,2405,2413,2428,2446,2468,2491,2514,2537,2558,2578,2597,2614,2629,2643,2654,2663,2670,2673,2670,2663,2654,2643,2631,2617,2600,2581,2561,2539,2517,2496,2476,2457,2442,2431,2426,2425,2433,2453,2491,2550,2635,2745,2874,3007,3119,3184,3187,3129,3025,2900,2776,2668,2583,2521,2477,2450,2435,2430,2433,2442,2457,2477,2499,2522,2545,2568,2592,2615,2635,2652,2668,2682,2692,2695,2689,2676,2661,2645,2627,2605,2582,2558,2535,2512,2489,2468,2450,2437,2431,2432,2441,2460,2494,2546,2618,2712,2828,2955,3074,3161,3194,3163,3075,2951,2817,2694,2595,2522,2472,2443,2429,2425,2428,2435,2448,2465,2485,2505,2526,2548,2570,2590,2607,2623,2636,2648,2658,2667,2672,2501,2496,2488,2478,2467,2453,2437,2420,2401,2381,2359,2337,2314,2292,2272,2254,2241,2235,2236,2246,2268,2305,2364,2450,2565,2702,2841,2952,3008,2995,2918,2799,2668,2547,2447,2371,2315,2277,2253,2239,2235,2237,2243,2254,2270,2292,2315,2337,2358,2377,2396,2413,2430,2444,2457,2466,2468,2462,2452,2438,2423,2406,2388,2369,2349,2328,2305,2282,2263,2248,2240,2235,2236,2244,2262,2292,2337,2401,2488,2597,2725,2854,2958,3009,2992,2909,2783,2642,2512,2409,2335,2286,2257,2240,2235,2237,2246,2262,2280,2302,2324,2347,2369,2390,2409,2427,2444,2459,2472,2483,2492,2499,2502,2500,2493,2483,2472,2461,2447,2431,2412,2392,2370,2349,2329,2309,2291,2276,2265,2258,2256,2262,2278,2312,2366,2445,2552,2681,2816,2932,3001,3004,2943,2835,2707,2584,2480,2399,2341,2301,2277,2264,2261,2264,2273,2289,2309,2330,2353,2375,2398,2422,2444,2464,2481,2496,2511,2522,2524,2518,2505,2489,2474,2456,2435,2412,2388,2365,2343,2321,2300,2281,2268,2262,2261,2268,2286,2316,2364,2431,2522,2636,2763,2886,2977,3011,2978,2886,2758,2623,2502,2408,2340,2295,2270,2258,2257,2261,2269,2282,2299,2318,2338,2358,2380,2401,2421,2438,2453,2466,2477,2487,2496,2502,2325,2320,2312,2302,2291,2277,2262,2246,2228,2209,2188,2166,2145,2123,2103,2086,2072,2065,2065,2074,2094,2127,2181,2261,2371,2506,2645,2760,2819,2806,2726,2605,2473,2355,2260,2188,2137,2102,2080,2068,2065,2067,2073,2084,2101,2122,2145,2168,2188,2206,2224,2241,2256,2270,2283,2292,2294,2289,2278,2264,2250,2233,2216,2198,2179,2158,2136,2113,2093,2079,2070,2066,2066,2072,2088,2115,2156,2216,2298,2404,2529,2660,2767,2821,2802,2716,2586,2445,2320,2223,2155,2110,2084,2069,2064,2067,2077,2093,2112,2132,2154,2176,2197,2217,2236,2253,2269,2283,2296,2306,2315,2323,2326,2324,2317,2307,2297,2286,2273,2257,2239,2219,2198,2178,2159,2140,2122,2107,2097,2090,2087,2090,2103,2133,2182,2255,2356,2482,2617,2735,2807,2811,2747,2637,2510,2389,2289,2214,2161,2125,2103,2092,2089,2093,2102,2118,2137,2159,2181,2202,2224,2247,2269,2288,2304,2320,2335,2346,2349,2342,2328,2313,2297,2280,2260,2238,2215,2193,2171,2150,2128,2110,2098,2090,2089,2095,2110,2138,2181,2244,2329,2439,2565,2688,2782,2817,2783,2688,2558,2425,2309,2220,2157,2118,2095,2087,2087,2092,2101,2113,2129,2148,2167,2187,2207,2227,2247,2264,2278,2291,2302,2311,2320,2326,2145,2139,2131,2121,2110,2098,2083,2068,2051,2033,2013,1992,1972,1952,1933,1915,1902,1894,1894,1902,1919,1950,1999,2072,2175,2305,2443,2560,2621,2608,2526,2404,2275,2161,2071,2004,1957,1926,1906,1896,1894,1897,1902,1912,1929,1950,1973,1995,2014,2032,2048,2064,2078,2092,2104,2113,2115,2110,2099,2086,2072,2057,2041,2024,2006,1986,1963,1941,1921,1907,1900,1896,1895,1900,1913,1938,1976,2031,2107,2208,2330,2460,2569,2623,2603,2514,2384,2246,2127,2037,1975,1935,1911,1897,1893,1896,1907,1923,1941,1961,1981,2001,2022,2041,2059,2075,2090,2103,2115,2126,2135,2142,2146,2144,2137,2127,2118,2107,2094,2079,2061,2042,2022,2003,1985,1968,1951,1937,1927,1920,1916,1917,1928,1954,1998,2065,2159,2279,2411,2529,2602,2606,2542,2432,2307,2192,2098,2029,1980,1947,1928,1918,1917,1920,1930,1944,1964,1985,2005,2026,2047,2069,2090,2108,2123,2138,2153,2165,2168,2161,2146,2131,2117,2101,2081,2059,2037,2017,1996,1975,1955,1937,1925,1918,1917,1921,1935,1960,2e3,2057,2136,2239,2361,2483,2577,2613,2578,2482,2354,2224,2114,2032,1976,1941,1922,1916,1917,1923,1931,1943,1958,1975,1993,2011,2031,2050,2069,2086,2100,2112,2122,2131,2140,2145,1932,1927,1919,1911,1901,1889,1877,1863,1848,1831,1813,1795,1776,1758,1741,1725,1713,1706,1706,1713,1729,1756,1800,1866,1959,2076,2201,2306,2361,2349,2275,2165,2049,1947,1866,1805,1763,1734,1717,1708,1706,1709,1714,1723,1737,1757,1778,1797,1814,1830,1845,1859,1872,1884,1895,1903,1906,1900,1891,1879,1867,1853,1838,1823,1807,1789,1769,1748,1730,1718,1711,1708,1707,1711,1724,1746,1780,1829,1898,1989,2099,2216,2314,2363,2345,2265,2147,2023,1916,1835,1779,1743,1721,1709,1705,1708,1718,1732,1749,1766,1784,1803,1821,1838,1854,1869,1882,1895,1905,1915,1923,1929,1933,1931,1925,1916,1907,1898,1886,1872,1857,1839,1821,1804,1788,1773,1757,1745,1736,1730,1726,1727,1737,1760,1799,1860,1945,2052,2172,2278,2344,2348,2290,2191,2078,1974,1890,1828,1784,1754,1736,1728,1726,1730,1738,1751,1769,1788,1806,1825,1844,1863,1882,1899,1912,1926,1939,1950,1953,1946,1933,1920,1907,1892,1875,1855,1835,1817,1798,1779,1761,1745,1734,1728,1726,1731,1743,1766,1801,1853,1924,2017,2127,2237,2321,2354,2322,2236,2120,2003,1904,1831,1780,1748,1731,1726,1727,1732,1739,1750,1764,1779,1795,1812,1829,1847,1864,1879,1891,1902,1911,1920,1928,1932,1719,1714,1707,1700,1691,1681,1669,1657,1644,1629,1613,1597,1580,1564,1549,1535,1524,1517,1517,1524,1538,1562,1601,1660,1743,1847,1958,2051,2100,2089,2024,1926,1823,1732,1660,1606,1568,1543,1527,1520,1518,1520,1524,1532,1545,1563,1581,1599,1614,1628,1641,1654,1665,1676,1686,1693,1695,1691,1682,1672,1661,1648,1635,1622,1608,1591,1573,1555,1539,1528,1522,1519,1518,1522,1533,1553,1583,1627,1689,1769,1867,1971,2058,2102,2086,2015,1910,1800,1704,1632,1583,1551,1531,1520,1517,1519,1528,1541,1555,1571,1587,1604,1620,1635,1650,1663,1675,1685,1695,1703,1710,1716,1719,1718,1712,1705,1697,1688,1678,1666,1652,1636,1620,1605,1591,1577,1563,1552,1544,1539,1535,1536,1545,1565,1601,1654,1730,1826,1932,2027,2085,2088,2037,1949,1849,1756,1681,1626,1587,1560,1545,1537,1536,1539,1546,1558,1573,1590,1607,1623,1640,1658,1675,1689,1701,1713,1725,1735,1737,1731,1720,1708,1696,1683,1668,1650,1633,1616,1600,1583,1566,1552,1542,1537,1536,1540,1551,1571,1602,1648,1711,1794,1892,1990,2065,2094,2066,1989,1886,1782,1694,1629,1583,1555,1540,1535,1536,1541,1547,1557,1569,1583,1597,1612,1627,1643,1658,1671,1683,1692,1700,1708,1715,1719,1505,1501,1495,1488,1481,1472,1462,1451,1439,1426,1412,1398,1384,1370,1356,1344,1334,1329,1328,1334,1347,1368,1402,1454,1526,1617,1714,1796,1839,1830,1772,1687,1596,1516,1453,1406,1373,1351,1337,1331,1329,1331,1335,1342,1353,1368,1385,1400,1413,1425,1437,1448,1458,1468,1476,1483,1484,1480,1473,1464,1454,1443,1432,1420,1408,1393,1378,1361,1348,1338,1333,1330,1329,1333,1342,1360,1386,1425,1478,1549,1635,1726,1802,1840,1826,1764,1672,1576,1492,1429,1386,1358,1341,1331,1328,1330,1338,1349,1362,1376,1390,1404,1418,1432,1444,1456,1466,1476,1484,1491,1498,1503,1505,1504,1499,1493,1486,1478,1469,1458,1446,1433,1419,1405,1393,1381,1369,1359,1352,1347,1344,1345,1353,1371,1402,1449,1515,1599,1691,1775,1825,1828,1784,1706,1619,1538,1472,1424,1389,1366,1352,1346,1345,1347,1354,1364,1378,1392,1407,1421,1436,1451,1466,1479,1489,1500,1511,1519,1521,1516,1506,1495,1485,1474,1460,1445,1429,1415,1401,1386,1371,1359,1350,1346,1345,1348,1358,1375,1403,1443,1499,1571,1657,1742,1808,1834,1809,1741,1651,1560,1483,1426,1386,1362,1348,1344,1345,1349,1355,1363,1374,1386,1398,1411,1425,1439,1452,1463,1473,1481,1489,1495,1501,1505,1291,1287,1282,1276,1270,1262,1254,1244,1234,1223,1211,1199,1187,1175,1163,1153,1144,1140,1139,1144,1155,1173,1203,1247,1309,1387,1470,1540,1577,1569,1520,1447,1369,1300,1246,1206,1178,1159,1147,1141,1140,1141,1145,1151,1161,1174,1187,1201,1212,1222,1232,1242,1251,1259,1266,1272,1273,1269,1263,1255,1247,1238,1228,1218,1207,1195,1181,1168,1156,1148,1143,1141,1140,1143,1151,1166,1189,1222,1268,1328,1402,1480,1546,1578,1566,1513,1434,1352,1280,1226,1189,1164,1150,1142,1139,1141,1147,1157,1168,1180,1192,1204,1216,1228,1239,1249,1258,1266,1273,1279,1284,1289,1291,1290,1286,1280,1274,1268,1260,1251,1240,1229,1217,1205,1195,1184,1174,1165,1159,1155,1153,1153,1160,1176,1202,1242,1299,1371,1451,1522,1566,1568,1530,1463,1388,1319,1263,1221,1192,1172,1160,1154,1153,1156,1161,1170,1182,1194,1207,1219,1232,1245,1257,1268,1277,1286,1295,1303,1305,1300,1292,1282,1274,1264,1252,1239,1226,1214,1201,1189,1176,1166,1158,1154,1153,1156,1164,1180,1203,1238,1285,1347,1421,1494,1551,1572,1551,1494,1416,1338,1272,1223,1189,1168,1156,1153,1154,1157,1162,1169,1178,1189,1199,1210,1222,1234,1245,1255,1263,1271,1277,1283,1288,1291,1076,1073,1069,1064,1059,1052,1045,1037,1029,1020,1010,1e3,989,979,970,961,954,950,950,954,963,978,1003,1040,1091,1156,1226,1284,1315,1308,1267,1206,1141,1084,1039,1005,982,966,956,951,950,952,954,959,968,978,990,1001,1011,1019,1028,1035,1043,1049,1056,1060,1061,1058,1053,1047,1040,1032,1024,1015,1006,996,985,974,964,957,953,951,951,953,960,972,991,1019,1057,1108,1169,1234,1289,1316,1306,1261,1196,1127,1067,1022,991,971,959,952,950,951,957,965,974,984,994,1004,1014,1024,1033,1041,1048,1055,1061,1066,1071,1075,1076,1075,1072,1067,1062,1057,1050,1043,1034,1024,1014,1005,996,987,979,972,967,963,961,962,967,980,1002,1036,1083,1143,1209,1269,1305,1307,1275,1220,1157,1100,1053,1018,993,977,967,962,961,963,968,975,985,996,1006,1016,1027,1038,1048,1057,1065,1072,1080,1086,1088,1084,1077,1069,1062,1054,1044,1033,1022,1012,1002,991,981,972,966,962,961,964,971,983,1003,1032,1072,1123,1185,1246,1293,1311,1293,1245,1181,1116,1061,1020,991,974,964,961,962,965,969,975,982,991,1e3,1009,1019,1029,1038,1046,1053,1059,1064,1069,1074,1076,861,859,856,852,847,842,836,830,824,816,808,800,792,784,776,769,763,760,760,763,771,783,802,832,873,925,981,1028,1052,1047,1014,965,913,868,832,805,786,773,765,761,761,762,764,768,774,783,792,801,809,816,822,829,834,840,845,848,849,847,843,838,832,826,819,813,805,797,788,779,771,766,763,761,761,763,768,778,793,815,846,886,936,988,1031,1053,1045,1009,957,902,854,818,793,777,767,762,760,761,766,772,779,787,795,804,812,819,827,833,839,845,849,853,857,860,862,861,858,854,850,846,841,835,828,820,812,804,797,790,783,778,774,771,769,770,774,784,802,829,867,915,968,1015,1045,1046,1021,977,926,880,843,815,795,782,774,770,770,771,775,781,788,797,805,813,822,831,839,846,852,858,864,869,871,868,862,856,850,843,836,827,818,810,802,793,785,778,773,770,770,771,777,787,803,826,858,899,948,997,1035,1049,1035,997,945,893,849,816,793,779,772,769,770,772,775,780,786,793,800,808,815,823,831,837,843,848,852,856,859,861,646,644,642,639,636,632,628,623,618,612,606,600,594,588,582,577,573,570,570,573,578,587,602,624,655,694,736,771,789,785,761,724,685,651,624,604,590,580,574,571,571,571,573,576,581,587,594,601,607,612,617,622,626,630,634,637,637,636,632,628,624,620,615,610,604,598,591,585,579,575,572,571,571,572,576,584,595,612,635,665,702,741,774,790,784,757,718,677,641,614,595,583,576,571,570,571,574,579,585,591,597,603,609,615,620,625,630,634,637,640,643,645,646,646,644,641,638,635,631,626,621,615,609,603,598,593,588,583,580,578,577,577,581,588,602,622,650,686,726,762,784,785,766,733,695,660,632,611,597,587,581,578,577,578,581,586,591,598,604,610,617,623,629,635,639,644,649,652,653,651,647,642,638,633,627,620,614,607,601,595,589,584,580,578,577,579,583,591,602,620,643,675,711,748,776,787,777,748,709,670,637,612,595,585,579,577,578,579,582,585,590,595,600,606,612,618,623,628,632,636,639,642,645,646,431,430,428,426,424,421,418,415,412,408,404,400,396,392,388,385,382,380,380,382,386,392,401,416,437,463,491,514,526,524,507,483,457,434,416,403,393,387,383,381,381,381,382,384,387,392,396,401,405,408,411,415,417,420,423,424,425,424,422,419,416,413,410,407,403,399,394,390,386,383,382,381,381,382,384,389,397,408,423,443,468,494,516,527,523,505,479,451,427,409,397,389,384,381,380,381,383,386,390,394,398,402,406,410,414,417,420,422,425,427,429,430,431,431,429,427,425,423,421,418,414,410,406,402,399,395,392,389,387,386,385,385,387,392,401,415,434,458,484,508,523,523,511,489,463,440,421,408,398,391,387,385,385,386,388,391,394,399,403,407,411,416,420,423,426,429,432,435,436,434,431,428,425,422,418,414,409,405,401,397,393,389,387,385,385,386,389,394,402,413,429,450,474,499,518,525,518,499,473,447,425,408,397,390,386,385,385,386,388,390,393,397,400,404,408,412,416,419,422,424,426,428,430,431,215,215,214,213,212,211,209,208,206,204,202,200,198,196,194,192,191,190,190,191,193,196,201,208,218,231,245,257,263,262,254,241,228,217,208,201,197,193,191,190,190,191,191,192,194,196,198,200,202,204,206,207,209,210,211,212,212,212,211,210,208,207,205,203,202,199,197,195,193,192,191,190,190,191,192,195,198,204,212,222,234,247,258,263,261,253,239,226,214,205,198,194,192,191,190,190,192,193,195,197,199,201,203,205,207,208,210,211,212,214,214,215,216,215,215,214,213,212,210,209,207,205,203,201,199,198,196,195,194,193,192,193,194,196,201,207,217,229,242,254,261,262,255,244,232,220,211,204,199,196,194,193,193,193,194,195,197,199,201,203,206,208,210,212,213,215,216,217,218,217,216,214,213,211,209,207,205,203,201,198,196,195,193,193,193,193,194,197,201,207,215,225,237,249,259,262,259,249,236,223,212,204,198,195,193,192,193,193,194,195,197,198,200,202,204,206,208,209,211,212,213,214,215,215,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],zPolo:.5,grade:56,lim:1.05,zMax:.5,u:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,4,7,9,14,14,9,7,4,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,7,22,47,70,87,97,107,107,97,87,70,47,22,7,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,4,28,71,115,153,182,202,216,223,223,216,202,182,153,115,71,28,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,6,45,110,168,216,254,284,306,320,327,327,320,306,284,254,216,168,110,45,6,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,4,46,124,197,257,306,345,375,397,412,419,419,412,397,375,345,306,257,197,124,46,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,29,116,203,276,337,387,427,457,479,493,500,500,493,479,457,427,387,337,276,203,116,29,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,8,80,185,274,349,411,461,500,530,552,566,573,573,566,552,530,500,461,411,349,274,185,80,8,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,29,139,249,341,416,478,527,566,596,617,631,637,637,631,617,596,566,527,478,416,341,249,139,29,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,66,196,310,403,479,540,588,626,654,675,688,694,694,688,675,654,626,588,540,479,403,310,196,66,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,9,111,253,370,463,538,597,644,680,707,726,739,745,745,739,726,707,680,644,597,538,463,370,253,111,9,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,22,161,311,429,522,594,651,695,729,755,773,784,790,790,784,773,755,729,695,651,594,522,429,311,161,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,50,223,376,491,579,648,701,742,774,797,813,824,829,829,824,813,797,774,742,701,648,579,491,376,223,50,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,8,118,306,449,555,637,699,748,785,814,834,849,859,863,863,859,849,834,814,785,748,699,637,555,449,306,118,8,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,5,17,86,249,407,528,620,692,748,791,824,849,867,880,889,893,893,889,880,867,849,824,791,748,692,620,528,407,249,86,17,5,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,9,24,47,70,106,166,271,396,511,607,684,744,792,830,858,880,896,907,914,918,918,914,907,896,880,858,830,792,744,684,607,511,396,271,166,106,70,47,24,9,2,0,0,0,0,0,0,0,0,0,0,0,0,2,15,50,94,140,185,230,283,349,431,520,605,679,742,792,832,864,888,907,920,930,936,938,938,936,930,920,907,888,864,832,792,742,679,605,520,431,349,283,230,185,140,94,50,15,2,0,0,0,0,0,0,0,0,0,4,35,94,156,212,264,315,367,422,483,550,618,684,742,792,834,867,893,914,929,940,948,953,956,956,953,948,940,929,914,893,867,834,792,742,684,618,550,483,422,367,315,264,212,156,94,35,4,0,0,0,0,0,0,0,5,46,117,188,253,313,368,422,474,528,583,640,695,748,795,835,869,896,918,935,948,957,963,967,969,969,967,963,957,948,935,918,896,869,835,795,748,695,640,583,528,474,422,368,313,253,188,117,46,5,0,0,0,0,0,2,34,115,196,269,336,397,453,507,559,610,660,709,756,799,837,870,898,921,938,952,962,970,975,978,979,979,978,975,970,962,952,938,921,898,870,837,799,756,709,660,610,559,507,453,397,336,269,196,115,34,2,0,0,0,0,15,90,181,263,337,405,466,523,576,626,674,719,763,803,839,871,898,921,940,954,965,974,980,984,986,987,987,986,984,980,974,965,954,940,921,898,871,839,803,763,719,674,626,576,523,466,405,337,263,181,90,15,0,0,0,2,49,145,237,320,394,461,522,578,630,679,723,765,804,839,870,897,920,939,955,967,976,982,987,990,992,992,992,992,990,987,982,976,967,955,939,920,897,870,839,804,765,723,679,630,578,522,461,394,320,237,145,49,2,0,0,11,89,191,283,366,440,507,567,623,673,719,761,800,835,866,894,917,937,953,966,976,983,988,992,994,995,996,996,995,994,992,988,983,976,966,953,937,917,894,866,835,800,761,719,673,623,567,507,440,366,283,191,89,11,0,0,27,125,228,320,402,476,543,603,657,706,750,790,826,858,887,911,932,949,963,974,982,988,992,995,997,998,998,998,998,997,995,992,988,982,974,963,949,932,911,887,858,826,790,750,706,657,603,543,476,402,320,228,125,27,0,1,45,153,256,348,430,504,570,629,682,730,773,811,845,875,902,924,943,958,970,980,987,992,995,997,998,999,999,999,999,998,997,995,992,987,980,970,958,943,924,902,875,845,811,773,730,682,629,570,504,430,348,256,153,45,1,3,62,172,275,368,450,523,589,648,700,747,789,826,859,887,912,933,950,964,975,984,990,994,997,998,999,1e3,1e3,1e3,1e3,999,998,997,994,990,984,975,964,950,933,912,887,859,826,789,747,700,648,589,523,450,368,275,172,62,3,4,69,183,287,379,462,535,600,659,711,757,798,835,866,894,918,938,954,968,978,986,991,995,998,999,1e3,1e3,1e3,1e3,1e3,1e3,999,998,995,991,986,978,968,954,938,918,894,866,835,798,757,711,659,600,535,462,379,287,183,69,4,4,71,187,291,384,466,539,605,663,715,761,802,838,870,897,920,940,956,969,979,987,992,996,998,999,1e3,1e3,1e3,1e3,1e3,1e3,999,998,996,992,987,979,969,956,940,920,897,870,838,802,761,715,663,605,539,466,384,291,187,71,4,4,69,183,288,381,463,537,602,661,713,759,800,836,868,896,919,939,955,968,979,986,992,995,998,999,1e3,1e3,1e3,1e3,1e3,1e3,999,998,995,992,986,979,968,955,939,919,896,868,836,800,759,713,661,602,537,463,381,288,183,69,4,3,60,172,277,370,453,527,593,652,704,751,793,830,862,890,914,935,952,966,976,985,990,995,997,999,999,1e3,1e3,1e3,1e3,999,999,997,995,990,985,976,966,952,935,914,890,862,830,793,751,704,652,593,527,453,370,277,172,60,3,1,44,154,258,352,435,509,576,635,689,736,779,817,851,880,906,928,946,961,972,981,988,993,996,998,999,999,1e3,1e3,999,999,998,996,993,988,981,972,961,946,928,906,880,851,817,779,736,689,635,576,509,435,352,258,154,44,1,0,27,127,232,326,409,484,551,612,666,715,759,799,834,865,893,917,937,953,966,977,984,990,994,996,998,998,999,999,998,998,996,994,990,984,977,966,953,937,917,893,865,834,799,759,715,666,612,551,484,409,326,232,127,27,0,0,12,93,197,291,375,450,518,579,635,685,731,773,811,844,875,901,923,942,957,969,979,985,990,993,995,996,997,997,996,995,993,990,985,979,969,957,942,923,901,875,844,811,773,731,685,635,579,518,450,375,291,197,93,12,0,0,3,54,154,247,332,407,476,538,595,646,694,738,779,816,850,880,905,927,945,959,970,979,985,989,992,993,994,994,993,992,989,985,979,970,959,945,927,905,880,850,816,779,738,694,646,595,538,476,407,332,247,154,54,3,0,0,0,19,101,194,278,354,423,486,543,597,647,694,738,779,817,851,881,907,929,946,959,970,977,983,986,989,990,990,989,986,983,977,970,959,946,929,907,881,851,817,779,738,694,647,597,543,486,423,354,278,194,101,19,0,0,0,0,3,43,130,214,290,358,421,479,534,586,636,684,731,774,815,851,881,907,928,945,958,967,974,979,982,983,983,982,979,974,967,958,945,928,907,881,851,815,774,731,684,636,586,534,479,421,358,290,214,130,43,3,0,0,0,0,0,7,60,139,213,281,343,401,456,509,562,615,668,719,768,811,849,880,906,926,942,954,963,968,972,974,974,972,968,963,954,942,926,906,880,849,811,768,719,668,615,562,509,456,401,343,281,213,139,60,7,0,0,0,0,0,0,0,10,57,123,188,249,305,359,412,466,525,586,649,708,762,809,847,879,903,923,937,948,955,960,962,962,960,955,948,937,923,903,879,847,809,762,708,649,586,525,466,412,359,305,249,188,123,57,10,0,0,0,0,0,0,0,0,0,5,32,81,138,190,240,290,343,406,480,558,634,702,760,808,846,876,899,916,929,938,944,947,947,944,938,929,916,899,876,846,808,760,702,634,558,480,406,343,290,240,190,138,81,32,5,0,0,0,0,0,0,0,0,0,0,0,1,8,29,62,100,138,182,245,336,443,544,632,704,762,807,843,871,892,907,918,924,928,928,924,918,907,892,871,843,807,762,704,632,544,443,336,245,182,138,100,62,29,8,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,7,15,26,56,149,300,440,552,641,710,764,806,838,863,881,893,901,905,905,901,893,881,863,838,806,764,710,641,552,440,300,149,56,26,15,7,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,21,147,329,469,574,655,717,765,802,830,850,865,874,878,878,874,865,850,830,802,765,717,655,574,469,329,147,21,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,52,232,391,508,598,667,720,761,793,816,832,842,847,847,842,832,816,793,761,720,667,598,508,391,232,52,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,20,161,321,445,540,615,672,717,751,777,795,806,812,812,806,795,777,751,717,672,615,540,445,321,161,20,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,7,107,260,384,483,560,621,669,706,733,753,765,771,771,765,753,733,706,669,621,560,483,384,260,107,7,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,65,204,326,425,504,567,617,656,685,706,719,726,726,719,706,685,656,617,567,504,425,326,204,65,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,31,149,267,365,445,510,561,601,632,654,668,675,675,668,654,632,601,561,510,445,365,267,149,31,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,9,94,208,304,383,448,501,542,573,596,610,618,618,610,596,573,542,501,448,383,304,208,94,9,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,44,145,238,317,382,434,476,508,531,546,554,554,546,531,508,476,434,382,317,238,145,44,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,10,78,167,245,309,362,404,436,460,475,482,482,475,460,436,404,362,309,245,167,78,10,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,22,90,166,230,283,324,356,380,395,403,403,395,380,356,324,283,230,166,90,22,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,23,82,143,195,236,268,291,306,313,313,306,291,268,236,195,143,82,23,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,14,52,98,138,169,191,205,212,212,205,191,169,138,98,52,14,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,16,38,62,81,91,99,99,91,81,62,38,16,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,3,7,8,12,12,8,7,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]};var sn={tranquilo:{sobrE:[-.498,.294,-.325,.295,-.152,.294,.036],sobrD:[.152,.294,.325,.295,.498,.294,.036],linhaE:[-.4,.1,-.31,.1,-.22,.1,0],linhaD:[.22,.1,.31,.1,.4,.1,0],olhoE:[-.31,.019,.074,.144,0,.5],olhoD:[.31,.019,.074,.144,0,.5],boca:[-.125,-.319,0,-.319,.125,-.319,.027],grito:[0,-.32,0,0,0],postura:[0,0,0,1]},desconfiado:{sobrE:[-.529,.124,-.335,.088,-.146,.044,.038],sobrD:[.146,.044,.335,.088,.529,.124,.038],linhaE:[-.42,.004,-.32,.002,-.22,0,.011],linhaD:[.22,0,.32,.002,.42,.004,.011],olhoE:[-.318,-.05,.078,.135,0,.002],olhoD:[.318,-.05,.078,.135,0,.002],boca:[-.125,-.378,0,-.38,.125,-.38,.027],grito:[0,-.38,0,0,0],postura:[0,0,0,1]},choque:{sobrE:[-.515,.395,-.35,.492,-.16,.451,.034],sobrD:[.16,.451,.35,.492,.515,.395,.034],linhaE:[-.4,.1,-.31,.1,-.22,.1,0],linhaD:[.22,.1,.31,.1,.4,.1,0],olhoE:[-.311,.073,.076,.147,0,.6],olhoD:[.311,.073,.076,.147,0,.6],boca:[-.02,-.295,0,-.295,.02,-.295,0],grito:[0,-.295,.076,.076,0],postura:[0,0,0,1.01]},orgulhoso:{sobrE:[-.51,.321,-.336,.328,-.16,.328,.036],sobrD:[.16,.328,.336,.328,.51,.321,.036],linhaE:[-.4,.1,-.31,.1,-.22,.1,0],linhaD:[.22,.1,.31,.1,.4,.1,0],olhoE:[-.316,.055,.075,.146,0,.5],olhoD:[.316,.055,.075,.146,0,.5],boca:[-.148,-.262,0,-.32,.148,-.262,.027],grito:[0,-.29,0,0,0],postura:[0,.03,0,1.01]}},Nt={tranquilo:{sobrE:[-.48,.221,-.3,.23,-.125,.229,.049],sobrD:[.125,.229,.3,.23,.48,.221,.049],linhaE:[-.4,.06,-.29,.06,-.18,.06,0],linhaD:[.18,.06,.29,.06,.4,.06,0],olhoE:[-.272,-.031,.071,.13,0,.5],olhoD:[.272,-.031,.071,.13,0,.5],boca:[-.14,-.313,0,-.314,.14,-.313,.022],grito:[0,-.32,0,0,0],postura:[0,0,0,1]},desconfiado:{sobrE:[-.499,.139,-.3,.092,-.121,.043,.046],sobrD:[.106,.183,.275,.262,.469,.265,.043],linhaE:[-.462,.02,-.335,.018,-.205,.016,.016],linhaD:[.15,.024,.29,.02,.43,.017,.016],olhoE:[-.262,-.04,.073,.1,0,.015],olhoD:[.33,-.04,.073,.1,0,.018],boca:[.081,-.307,.215,-.296,.329,-.245,.023],grito:[.12,-.31,0,0,0],postura:[0,0,0,1]},choque:{sobrE:[-.444,.314,-.3,.432,-.126,.4,.043],sobrD:[.126,.4,.3,.432,.444,.314,.043],linhaE:[-.4,.06,-.29,.06,-.18,.06,0],linhaD:[.18,.06,.29,.06,.4,.06,0],olhoE:[-.254,.033,.112,.192,0,.6],olhoD:[.254,.033,.112,.192,0,.6],boca:[-.02,-.336,0,-.336,.02,-.336,0],grito:[0,-.336,.092,.142,0],postura:[0,0,0,1]},orgulhoso:{sobrE:[-.477,.384,-.3,.325,-.138,.208,.045],sobrD:[.138,.208,.3,.325,.477,.384,.045],linhaE:[-.5,.028,-.32,.15,-.15,.028,.029],linhaD:[.15,.028,.32,.15,.5,.028,.029],olhoE:[-.32,.05,0,0,0,0],olhoD:[.32,.05,0,0,0,0],boca:[-.135,-.128,0,-.2,.135,-.128,.025],grito:[0,-.16,0,0,0],postura:[0,.03,0,1.02]}},Rn=(i,e)=>({...i,...e}),_a=(i,e)=>i.map((t,n)=>n===1||n===3||n===5?t+e:t);sn.concentrado=Rn(sn.desconfiado,{sobrE:[-.5,.165,-.335,.152,-.165,.135,.038],sobrD:[.165,.135,.335,.152,.5,.165,.038],linhaE:sn.tranquilo.linhaE,linhaD:sn.tranquilo.linhaD,olhoE:[-.312,-.03,.076,.135,0,.06],olhoD:[.312,-.03,.076,.135,0,.06],boca:[-.085,-.35,0,-.351,.085,-.35,.03]});sn.solene=Rn(sn.orgulhoso,{sobrE:_a(sn.orgulhoso.sobrE,.085),sobrD:_a(sn.orgulhoso.sobrD,.085),boca:[-.165,-.25,0,-.33,.165,-.25,.028]});sn.flagrado=Rn(sn.tranquilo,{sobrE:_a(sn.tranquilo.sobrE,.11),sobrD:_a(sn.tranquilo.sobrD,.11)});Nt.susto=Rn(Nt.choque,{olhoE:[-.262,0,.088,.155,0,.6],olhoD:[.262,0,.088,.155,0,.6],grito:[0,-.325,.058,.072,0]});Nt.aperta=Rn(Nt.desconfiado,{sobrE:[-.47,.15,-.3,.11,-.14,.045,.047],sobrD:[.14,.045,.3,.11,.47,.15,.047],linhaE:[-.4,-.04,-.285,-.052,-.165,-.02,.03],linhaD:[.165,-.02,.285,-.052,.4,-.04,.03],olhoE:[-.272,-.04,0,0,0,0],olhoD:[.272,-.04,0,0,0,0],boca:[-.11,-.3,0,-.275,.11,-.3,.027]});Nt.contente=Rn(Nt.tranquilo,{sobrE:[-.47,.24,-.3,.285,-.14,.25,.046],sobrD:[.14,.25,.3,.285,.47,.24,.046],boca:[-.135,-.262,0,-.335,.135,-.262,.025]});Nt.meio=Rn(Nt.contente,{sobrE:Nt.tranquilo.sobrE,sobrD:[.135,.27,.29,.35,.455,.3,.045],boca:[-.075,-.31,.06,-.326,.17,-.262,.024]});Nt.umolho=Rn(Nt.orgulhoso,{sobrD:[.14,.29,.3,.365,.46,.315,.045],linhaD:Nt.tranquilo.linhaD,olhoD:[.29,.02,.08,.14,0,.6]});Nt.percebe=Rn(Nt.tranquilo,{sobrE:[-.45,.175,-.3,.215,-.14,.275,.046],sobrD:[.14,.275,.3,.215,.45,.175,.046],olhoE:[-.272,-.02,.082,.148,0,.6],olhoD:[.272,-.02,.082,.148,0,.6],boca:[-.09,-.325,0,-.325,.09,-.325,.024]});Nt.lamento=Rn(Nt.percebe,{sobrE:[-.46,.1,-.3,.165,-.14,.245,.046],sobrD:[.14,.245,.3,.165,.46,.1,.046],olhoE:[-.272,-.06,.073,.125,0,.02],olhoD:[.272,-.06,.073,.125,0,.02],boca:[-.11,-.375,.01,-.32,.13,-.365,.025]});var hr={nilo:{corpo:f9,expressoes:sn,cor:1758849,brilho:11072975,borda:[.3,.72,.5],fino:[.05,.45,.22],mole:.28,giroOlhar:.12,olhos:1.9,fechado:.19,chao:752197},tino:{corpo:p9,expressoes:Nt,cor:16752726,brilho:16767408,borda:[.72,.54,.34],fino:[.62,.22,.06],mole:.45,giroOlhar:.4,olhos:1.4,fechado:.19,chao:11818524}};var F5={tranquilo:{sobrD:[.14,.262,.34,.356,.52,.29,.04],linhaE:[-.55,.024,-.34,.034,-.13,.086,.028],linhaD:[.3,.1,.36,.12,.42,.1,0],olhoE:[-.285,-.076,.08,.145,0,.035],olhoD:[.355,-.076,.077,.145,0,.2],boca:[-.04,-.422,.11,-.426,.24,-.357,.028],grito:[.1,-.42,0,0,0],postura:[0,0,0,1]},desconfiado:{sobrD:[.15,.27,.34,.492,.585,.415,.041],linhaE:[-.53,-.022,-.31,-.018,-.1,.012,.029],linhaD:[.295,-.024,.42,-.004,.55,.03,.023],olhoE:[-.165,-.076,.08,.145,0,-.012],olhoD:[.5,-.076,.077,.145,0,.008],boca:[-.02,-.424,.075,-.424,.17,-.424,.025],grito:[.08,-.42,0,0,0],postura:[.1,-.02,-.05,1]},choque:{sobrD:[.18,.59,.36,.612,.515,.425,.035],linhaE:[-.47,.408,-.31,.503,-.14,.478,.034],linhaD:[.04,.2,.1,.22,.16,.2,0],olhoE:[-.422,.082,.078,.142,-.2,.4],olhoD:[.093,.01,.08,.147,-.2,.4],boca:[-.32,-.39,-.29,-.39,-.26,-.39,0],grito:[-.29,-.392,.103,.168,-.16],postura:[-.16,-.06,.06,1.05]},orgulhoso:{sobrD:[.11,.326,.32,.404,.54,.34,.037],linhaE:[-.55,.02,-.35,.022,-.13,.058,.028],linhaD:[.15,.046,.33,.046,.515,.052,.028],olhoE:[-.3,-.018,.086,.132,0,.022],olhoD:[.345,-.004,.09,.132,0,.04],boca:[-.035,-.408,.17,-.378,.335,-.26,.031],grito:[.15,-.38,0,0,0],postura:[.08,.1,.05,1.02]},atento:{sobrD:[.15,.33,.34,.425,.52,.35,.038],linhaE:[-.52,.18,-.33,.235,-.14,.205,.03],linhaD:[.3,.14,.36,.16,.42,.14,0],olhoE:[-.3,-.04,.083,.15,0,.4],olhoD:[.35,-.04,.081,.15,0,.4],boca:[-.02,-.412,.1,-.428,.2,-.388,.027],grito:[.1,-.41,0,0,0],postura:[0,0,0,1]},sereno:{sobrD:[.17,.262,.34,.318,.51,.262,.036],linhaE:[-.5,.18,-.33,.232,-.16,.196,.03],linhaD:[.3,.1,.36,.12,.42,.1,0],olhoE:[-.295,-.066,.078,.128,0,.4],olhoD:[.35,-.066,.076,.128,0,.4],boca:[0,-.42,.09,-.424,.18,-.42,.025],grito:[.1,-.42,0,0,0],postura:[0,0,0,1]},sentido:{sobrD:[.17,.345,.33,.3,.5,.195,.036],linhaE:[-.5,.1,-.33,.215,-.17,.262,.03],linhaD:[.3,.1,.36,.12,.42,.1,0],olhoE:[-.295,-.09,.08,.134,0,.4],olhoD:[.345,-.09,.078,.134,0,.4],boca:[-.02,-.446,.09,-.405,.2,-.446,.026],grito:[.1,-.42,0,0,0],postura:[0,-.05,-.03,.97]},sono:{sobrD:[.17,.175,.34,.215,.51,.165,.034],linhaE:[-.42,-.07,-.295,-.118,-.17,-.07,.03],linhaD:[.235,-.07,.355,-.118,.475,-.07,.029],olhoE:[-.295,-.09,0,0,0,0],olhoD:[.355,-.09,0,0,0,0],boca:[.02,-.4,.09,-.404,.16,-.396,.024],grito:[.09,-.4,0,0,0],postura:[0,-.06,.07,.95]},riso:{sobrD:[.12,.345,.33,.44,.54,.345,.038],linhaE:[-.42,-.085,-.295,.035,-.17,-.085,.032],linhaD:[.235,-.085,.355,.035,.475,-.085,.031],olhoE:[-.295,-.05,0,0,0,0],olhoD:[.355,-.05,0,0,0,0],boca:[-.1,-.345,.11,-.5,.33,-.3,.036],grito:[.11,-.38,0,0,0],postura:[.04,.06,.04,1.02]}},Zn={x:0,y:0,giroY:0,giroX:0,incl:0,pontaX:0,pontaZ:0,torce:0,olharX:0,olharY:0,aperto:1,abre:1,abreE:1,abreD:1,loboC:0,loboB:0,loboL:0,loboE:0,loboD:0},a4={suave:i=>i*i*(3-2*i),sai:i=>1-(1-i)**3,entra:i=>i**3,volta:i=>1+2.7*(i-1)**3+1.7*(i-1)**2,corta:i=>i<1?0:1,reta:i=>i};function m9(i,e,t){let n=0,s=t;for(let[r,a,o="suave"]of i){if(e<r)return s+(a-s)*(a4[o]??a4.suave)((e-n)/Math.max(1,r-n));n=r,s=a}return s}var g9=1184019;hr.dita={corpo:d9,expressoes:F5,cor:11241202,brilho:14272255,borda:[.8,.62,1],fino:[.55,.18,.62],mole:1,giroOlhar:1,olhos:1,fechado:.09};function o4(i="dita"){let{corpo:e,expressoes:t,cor:n,brilho:s,borda:r,fino:a,mole:o,giroOlhar:c,olhos:l,fechado:h}=hr[i],f=D=>`vec3(${D.map(z=>z.toFixed(3)).join(",")})`,u=e.grade,p=e.lim;function g(D,z){let R=Math.min(u-1.001,Math.max(0,(D+p)/(2*p)*(u-1))),O=Math.min(u-1.001,Math.max(0,(z+p)/(2*p)*(u-1))),X=R|0,B=O|0,ee=R-X,q=O-B,$=e.u,J=B*u+X;return e.zMax*Math.sqrt(Math.max(0,($[J]*(1-ee)*(1-q)+$[J+1]*ee*(1-q)+$[J+u]*(1-ee)*q+$[J+u+1]*ee*q)/1e3))}function S(){let{voltas:D,aneis:z,raio:R,angulo:O,z:X,polo:B}=e,ee=[B[0],B[1],e.zPolo],q=[];for(let k=0;k<z;k++)for(let se=0;se<D;se++){let de=Math.sin((k+1)/z*Math.PI/2)*R[se],Se=O[se];ee.push(B[0]+de*Math.cos(Se),B[1]+de*Math.sin(Se),X[k*D+se]/1e4)}let $=ee.length/3;ee.push(B[0],B[1],-e.zPolo);for(let k=0;k<z-1;k++)for(let se=0;se<D;se++){let de=3*(1+k*D+se);ee.push(ee[de],ee[de+1],-ee[de+2])}let J=(k,se)=>1+k*D+se%D,me=(k,se)=>k===z-1?J(k,se):$+1+k*D+se%D;for(let k=0;k<D;k++){q.push(0,J(0,k),J(0,k+1),$,me(0,k+1),me(0,k));for(let se=0;se<z-1;se++)q.push(J(se,k),J(se+1,k),J(se+1,k+1),J(se,k),J(se+1,k+1),J(se,k+1)),q.push(me(se,k),me(se+1,k+1),me(se+1,k),me(se,k),me(se,k+1),me(se+1,k+1))}let Re=new Dt;return Re.setAttribute("position",new dt(ee,3)),Re.setIndex(q),Re.computeVertexNormals(),Re}let d={uAperto:{value:1},uPonta:{value:new F},uDedo:{value:new gt(0,0,0,0)},uTorce:{value:0},uLobo:{value:new gt}},m=`
uniform float uAperto; uniform vec3 uPonta; uniform vec4 uDedo; uniform float uTorce; uniform vec4 uLobo;
vec3 deforma(vec3 p){
  float d = distance(p, uDedo.xyz), q = uDedo.w;                       // o dedo afunda e a borda em volta sobe
  p -= normalize(vec3(uDedo.xy * .35, max(abs(uDedo.z), .2) * (uDedo.z < 0. ? -1. : 1.))) * q * (exp(-d*d*11.) - .34 * exp(-(d-.52)*(d-.52)*22.));
  p.y += uLobo.x * smoothstep(.25, 1.05, p.y) - uLobo.y * smoothstep(.25, 1.05, -p.y);   // l\xF3bulos: cima, baixo, esquerdo, direito
  p.x += uLobo.w * smoothstep(.30, 1.05, p.x) - uLobo.z * smoothstep(.30, 1.05, -p.x);
  float w = smoothstep(.15, 1.05, p.y); p += uPonta * w * w;           // a ponta chega depois do corpo
  float a = uTorce * (p.y + .3); p.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.xz;
  float y = uAperto, l = inversesqrt(y); p.y = (p.y + 1.) * y - 1.; p.xz *= l; // volume constante
  return p; }`;function v(D,z){return D.onBeforeCompile=R=>{Object.assign(R.uniforms,d),R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
${m}
varying vec3 vBruto;`).replace("#include <beginnormal_vertex>",`vec3 objectNormal = normal; vec3 t1 = normalize(abs(normal.y) > .9 ? cross(normal, vec3(1.,0.,0.)) : cross(normal, vec3(0.,1.,0.))), t2 = cross(normal, t1);
        vec3 p0 = deforma(position); objectNormal = normalize(cross(deforma(position + t1 * .01) - p0, deforma(position + t2 * .01) - p0)); if (dot(objectNormal, normal) < 0.) objectNormal = -objectNormal;`).replace("#include <begin_vertex>","vec3 transformed = deforma(position); vBruto = position;"),z&&z(R)},D.customProgramCacheKey=()=>i+(z?"corpo":"mole")+D.type,D}function E(D){D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBruto;
float h3(vec3 p){ p = fract(p * vec3(.1031,.1030,.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float r3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
float grao(vec3 p){ return r3(p * vec3(70., 150., 90.)) * .55 + r3(p.yxz * vec3(120., 210., 150.) + 7.) * .45; }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{ float e = .003, g0 = grao(vBruto); vec3 gr = vec3(grao(vBruto + vec3(e,0,0)), grao(vBruto + vec3(0,e,0)), grao(vBruto + vec3(0,0,e))) - g0;
  float longe = clamp(1.6 - fwidth(vBruto.x + vBruto.y) * 70., 0., 1.); normal = normalize(normal - normalMatrix2(gr) * .6 * longe); }`).replace("void main() {",`uniform mat3 uNormalM; vec3 normalMatrix2(vec3 v){ return uNormalM * v; }
void main() {`).replace("#include <opaque_fragment>",`
{ float fino = 1. - smoothstep(.05, .42, abs(vBruto.z)); float borda = pow(1. - saturate(dot(normal, normalize(vViewPosition))), 2.5);
  outgoingLight += ${f(r)} * borda * (.62 + 2.7 * smoothstep(-.6, .9, normal.y - normal.x * .5)) + ${f(a)} * fino * borda * .22; }
#include <opaque_fragment>`),D.uniforms.uNormalM=d.uNormalM}d.uNormalM={value:new Ye};let M=26,T=12;class w{constructor(z){let R=[];this.g=new Dt;for(let O=0;O<M;O++)for(let X=0;X<T;X++){let B=O*T+X,ee=O*T+(X+1)%T;R.push(B,ee,B+T,ee,ee+T,B+T)}this.g.setAttribute("position",new Qt(new Float32Array((M+1)*T*3),3)),this.g.setIndex(R),this.m=new ft(this.g,z)}por(z,R,O){let[X,B,ee,q,$,J,me]=z,Re=this.g.attributes.position;if(this.m.visible=me>.002,!this.m.visible)return;let k=Se=>{let ae=2*(Se-.5)*(Se-1),Ae=4*Se*(1-Se),Qe=2*Se*(Se-.5);return[ae*X+Ae*ee+Qe*$+R,ae*B+Ae*q+Qe*J+O]},se=Math.max(.02,Math.hypot($-X,J-B)),de=Math.min(.45,me/se);for(let Se=0;Se<=M;Se++){let ae=Se/M,Ae=Math.cos(Math.PI*ae),Qe=.5-.5*Math.sign(Ae)*Math.pow(Math.abs(Ae),.8),Fe=Math.min(Qe,1-Qe)/de,Ve=me*(Fe<1?Math.sqrt(Math.max(0,1-(1-Fe)**2)):1),[We,te]=k(Qe),[le,oe]=k(Qe+.01),[be,ce]=k(Qe-.01),He=Math.hypot(le-be,oe-ce)||1,Ne=-(oe-ce)/He,Ze=(le-be)/He;for(let ze=0;ze<T;ze++){let Je=ze/T*2*Math.PI,I=Math.cos(Je)*Ve,st=We+Ne*I,Be=te+Ze*I;Re.setXYZ(Se*T+ze,st,Be,g(st,Be)+me*.3+Math.sin(Je)*Ve*.85)}}Re.needsUpdate=!0,this.g.computeVertexNormals()}}let _=10,b=36;class U{constructor(z){let R=[];for(let O=0;O<b;O++){R.push(0,1+O,1+(O+1)%b);for(let X=0;X<_-1;X++){let B=1+X*b+O,ee=1+X*b+(O+1)%b;R.push(B,B+b,ee,ee,B+b,ee+b)}}this.g=new Dt,this.g.setAttribute("position",new Qt(new Float32Array((1+_*b)*3),3)),this.g.setIndex(R),this.m=new ft(this.g,z)}por([z,R,O,X,B,ee=9],q,$,J=1,me=.04){let Re=this.g.attributes.position;if(this.m.visible=O>.004,!this.m.visible)return;let k=Math.cos(B),se=Math.sin(B),de=X*Math.max(h,J),Se=(ae,Ae,Qe)=>{let Fe=be=>Math.sign(be)*Math.abs(be)**.93,Ve=O*Ae*Fe(Math.cos(Qe)),We=de*Ae*Fe(Math.sin(Qe)),te=z+q+Ve*k-We*se,le=Math.min(R+$+Ve*se+We*k,ee+$),oe=Math.sqrt(Math.max(0,1-Ae**2.6));Re.setXYZ(ae,te,le,g(te,le)+.002+me*Math.min(1,O/.08)*oe)};Se(0,0,0);for(let ae=0;ae<_;ae++)for(let Ae=0;Ae<b;Ae++)Se(1+ae*b+Ae,Math.sin((ae+1)/_*Math.PI/2),Ae/b*2*Math.PI);Re.needsUpdate=!0,this.g.computeVertexNormals()}}class C{constructor(z,R,O){this.x=this.alvo=z,this.v=0,this.k=R,this.c=O}passo(z){return this.v+=((this.alvo-this.x)*this.k-this.v*this.c)*z,this.x+=this.v*z,this.x}}function N({reduzido:D=!1}={}){let z=new Wt,R=new Wt;z.add(R);let O=v(new fn({color:n,roughness:.68,sheen:.35,sheenRoughness:.4,sheenColor:s,specularIntensity:.55}),E),X=v(new fn({color:g9,roughness:.58,specularIntensity:.6})),B=v(new fn({color:g9,roughness:.4,specularIntensity:.8})),ee=v(new fn({color:722697,roughness:1,specularIntensity:.15})),q=v(new ss),$=new ft(S(),O);R.add($);let J=Object.fromEntries(Object.keys(t.tranquilo).filter(H=>t.tranquilo[H].length===7).map(H=>[H,new w(X)])),me={olhoE:new U(B),olhoD:new U(B),grito:new U(ee)};for(let H of[...Object.values(J),...Object.values(me)])H.m.frustumCulled=!1,R.add(H.m);R.traverse(H=>{H.isMesh&&(H.castShadow=H.receiveShadow=!0,H.customDepthMaterial=q)});let Re=new C(0,60,11),k=new C(0,60,11),se=new C(0,70,10),de=new C(1,230,11),Se=new C(0,95,6),ae=new C(0,95,6),Ae=new C(0,260,13),Qe=new C(0,120,12),Fe=new C(0,80,9),Ve=new C(0,300,16),We=new C(0,90,17),te=new C(0,90,17),le=[Re,k,se,de,Se,ae,Ae,Qe,Fe,Ve,We,te],oe={...Zn},be={v:0},ce={y:0,ap:1,g:0},He=new Me,Ne=new F,Ze="tranquilo",ze=structuredClone(t.tranquilo),Je=t.tranquilo,I=structuredClone(ze),st=1,Be=0,rt=1,_e=2.2,ut=[],Ue=null,ke={x:0,y:0},A={y:0,x:0,preso:!1},x=null,G=null,Q={...Zn};function ie(H,{aoFim:ue,derrete:Pe=.16}={}){let re={...Q};re.giroY=Math.atan2(Math.sin(re.giroY),Math.cos(re.giroY)),G={de:re,em:Be,dur:Pe},x=H?{a:H,em:Be,aoFim:ue,rosto:0}:null,Ue=null,ut=[],de.alvo=1}function pe(){for(let H in Zn)Q[H]=Zn[H];if(x){let{a:H}=x,ue=(Be-x.em)*1e3;if(ue>=H.dur&&H.segura)ue=H.dur;else if(ue>=H.dur)if(H.ciclo)x.em+=H.dur/1e3,ue-=H.dur,x.rosto=0;else{let Pe=x.aoFim,re={};for(let Ce in Zn)re[Ce]=H.trilhas[Ce]?m9(H.trilhas[Ce],H.dur,Zn[Ce]):Zn[Ce];return Object.assign(Q,re),ie(null),Pe?.(),pe()}if(x){for(;H.rosto&&x.rosto<H.rosto.length&&H.rosto[x.rosto][0]<=ue;){let[Pe,re,Ce=260]=H.rosto[x.rosto++];j(re,Pe===0&&!K?Math.max(Ce,140):Ce)}if(!D)for(let Pe in H.trilhas)Q[Pe]=m9(H.trilhas[Pe],ue,Zn[Pe])}}if(G){let H=Math.min(1,(Be-G.em)/G.dur);for(let ue in Zn)Q[ue]=G.de[ue]+(Q[ue]-G.de[ue])*a4.suave(H);H>=1&&(G=null)}}let xe=.36,K=!1;function j(H,ue=260){t[H]&&(H===Ze&&st>=1||(Ze=H,ze=structuredClone(I),Je=t[H],st=0,xe=D?.001:ue/1e3))}let fe=(H,ue)=>ut.push({em:Be+H,f:ue});function P(H,{teatro:ue=!0}={}){if(!t[H])return;Ue=null,ut=[],de.alvo=1;let Pe=()=>{Ze=H,ze=structuredClone(I),Je=t[H],st=0};if(D){Ze=H,Je=t[H],ze=structuredClone(Je),st=1;return}if(!ue)return Pe();H==="choque"?(de.alvo=.84,fe(.13,()=>{Pe(),de.alvo=1,de.v=2.3,Qe.v=1.5,ae.v=-2.2})):H==="desconfiado"?(rt=0,fe(.22,()=>{Pe(),Fe.v=1.6,Se.v=1.2})):H==="orgulhoso"?(de.alvo=.95,fe(.26,()=>{Pe(),de.alvo=1,de.v=1.3,Se.v=-1.5})):fe(.08,Pe)}function ne(H){if(d.uDedo.value.set(H.x,H.y,H.z,d.uDedo.value.w),D)return;Ae.v=3.1,de.v-=.9,Se.v+=H.x>.1?-2:2,k.v+=H.y>0?-1.4:1.1,Re.v-=H.x*2.4;let ue=Ue?.nome??Ze;P("choque"),Ue={nome:ue==="choque"?"desconfiado":ue,em:Be+1.5}}let Z=(H,ue,Pe)=>H.map((re,Ce)=>re+(ue[Ce]-re)*Pe);function ge(H){H=Math.min(H,.05),Be+=H,pe();for(let ct of ut.filter(Cn=>Cn.em<=Be))ut.splice(ut.indexOf(ct),1),ct.f();if(Ue&&Be>Ue.em){let ct=Ue.nome;Ue=null,P(ct)}st<1&&(st=Math.min(1,st+H/xe));let ue=1-(1-st)**3;for(let ct in Je)I[ct]=Z(ze[ct],Je[ct],ue);if(st<1){let ct=Je.grito[2]>0;if(ct!==ze.grito[2]>.01){let Cn=Math.min(1,(ct?ue:1-ue)/.4),ps=Math.max(0,((ct?ue:1-ue)-.22)/.78),fi=ct?Je.grito:ze.grito,Yt=ct?ze.boca:Je.boca,ms=ct?ze.grito:Je.grito,pi=I.grito[0]-ms[0],Ea=I.grito[1]-ms[1],mi=1-.75*Cn,Li=Yt[2]+pi,gs=Yt[3]+Ea;I.grito[2]=fi[2]*Math.min(1,ps*3),I.grito[3]=fi[3]*ps,I.boca=[Li+(Yt[0]-Yt[2])*mi,gs+(Yt[1]-Yt[3])*mi,Li,gs,Li+(Yt[4]-Yt[2])*mi,gs+(Yt[5]-Yt[3])*mi,Cn>.7?0:Yt[6]]}}let Pe=D||K?0:1,re=Math.sin(Be*2*Math.PI/5)*Pe;Pe&&Be>_e&&(rt=0,_e=Be+2.4+(Math.sin(Be*91.7)+1)*1.7),rt=Math.min(1,rt+H/.19);let Ce=Q.abre*(Ze==="choque"?1:Math.abs(Math.cos(Math.PI*Math.min(1,rt))));We.alvo=ke.x*Pe+Q.olharX,te.alvo=ke.y*Pe+Q.olharY;let[Ke,Ee,ot]=I.postura;Re.alvo=ce.g+A.y+Ke+(A.preso?0:We.x*.42*c+Math.sin(Be*.7)*.035*Pe),k.alvo=A.x-Ee-(A.preso?0:te.x*.24*c),se.alvo=ot-We.x*.05*c+Math.sin(Be*.9+1)*.012*Pe;let yt=ct=>H>0?xn.clamp((Q[ct]-oe[ct])/H,-14,14):0,vn=yt("x")+be.v,dr=yt("y"),fs=Math.abs(Q.giroY-oe.giroY)>3?0:yt("giroY"),ba=yt("incl");Object.assign(oe,Q);let fr=H/4;for(let ct=0;ct<4;ct++){Se.alvo=-Re.v*.035+se.v*.12-fs*.03+ba*.1-vn*.045,ae.alvo=k.v*.05+yt("giroX")*.04,Ve.alvo=xn.clamp(dr*.02,-.06,.14);for(let Cn of le)Cn.passo(fr)}R.rotation.set(k.x+Q.giroX,Re.x+Q.giroY,se.x+Q.incl),R.position.set(0,-1,0).sub(Ne.set(0,-1,0).applyEuler(R.rotation)).multiplyScalar(.85),He.set(Q.x,Math.max(0,Q.y+Math.max(0,Qe.x))),R.position.x+=Q.x,R.position.y+=re*.008+Math.max(-.06,Qe.x)+Q.y+ce.y,He.y+=ce.y,d.uAperto.value=xn.clamp((de.x+re*.013)*Q.aperto*ce.ap+Ve.x,.5,1.5)*I.postura[3],d.uPonta.value.set(xn.clamp(Se.x*o+Q.pontaX,-.45,.45),0,xn.clamp(ae.x*o+Q.pontaZ,-.4,.4)),d.uLobo.value.set(Q.loboC,Q.loboB,Q.loboL+Q.loboE,Q.loboL+Q.loboD),d.uDedo.value.w=xn.clamp(Ae.x,-.1,.26),d.uTorce.value=xn.clamp(Fe.x+Q.torce,-.8,.8);let di=We.x*.055,rn=te.x*.045;for(let ct in J)J[ct].por(I[ct],di*(ct==="boca"?.7:.9),rn*(ct==="boca"?.7:.9));me.olhoE.por(I.olhoE,di*1.35*l,rn*1.2*l,Ce*Q.abreE),me.olhoD.por(I.olhoD,di*1.35*l,rn*1.2*l,Ce*Q.abreD),me.grito.por([...I.grito,9],di*.7,rn*.7,1,.012)}let he=H=>{R.updateWorldMatrix(!0,!1),d.uNormalM.value.getNormalMatrix(new mt().multiplyMatrices(H.matrixWorldInverse,R.matrixWorld))};return ge(0),{ensaiar(H){K=H},andar:be,solo:He,atuar:ie,trocar:j,saltar(H,ue,Pe){ce.y=H,ce.ap=ue,ce.g=Pe},apertar(H){d.uDedo.value.set(H.x,H.y,H.z,d.uDedo.value.w),D||(Ae.v=3.1,Se.v+=H.x>.1?-2:2)},get atuando(){return x?.a.nome??null},get ms(){return x?(Be-x.em)*1e3:0},raiz:z,corpo:R,casca:$,olhar:ke,livre:A,expressao:P,tocar:ne,passo:ge,antesDeDesenhar:he,get expressaoAtual(){return Ze},get altura(){return R.position.y}}}return{criarPersonagem:N,EXPRESSOES:t}}var{criarPersonagem:_8,EXPRESSOES:x8}=o4("dita");var _t=(i,e,t,n,s=[],r={})=>({nome:i,dur:e,rosto:t,trilhas:n,alvos:s,...r}),_9=[_t("conferida",1700,[],{incl:[[260,.05],[1e3,.05],[1500,0]],abre:[[520,1],[600,1.12],[950,1.12],[1100,1]]},[[0,"lista"],[1050,"pessoa"]]),_t("espreguica",2300,[[0,"sono",240],[1150,"riso",180],[1900,"tranquilo",320]],{aperto:[[300,.88],[750,1.2,"sai"],[1050,1.21],[1250,.93,"entra"],[1500,1.03,"sai"],[1800,1]],incl:[[300,-.04],[750,.1],[1050,.12],[1500,0,"volta"]],pontaX:[[300,.08],[750,-.22],[1050,-.26],[1300,.16,"sai"],[1700,0]],torce:[[750,.22],[1050,.28],[1450,0,"volta"]]}),_t("canto",2100,[[60,"desconfiado",200],[1500,"tranquilo",340]],{olharX:[[90,.95,"sai"],[1300,.95],[1600,0]],giroY:[[590,0],[860,.16,"volta"],[1400,.16],[1850,0]],incl:[[590,0],[860,-.05],[1400,-.05],[1850,0]]}),_t("ponta",1500,[],{pontaX:[[110,.3],[260,-.06],[420,-.06],[530,.3],[700,-.06],[900,0,"volta"]],pontaZ:[[110,.1],[260,0],[420,0],[530,.1],[700,0]]}),_t("piscadela",900,[],{abreD:[[80,.06],[140,.06],[230,1]],abreE:[[45,1],[125,.06],[185,.06],[280,1]],incl:[[200,.03],[700,0]]}),_t("danca",2700,[[0,"riso",260],[2250,"tranquilo",320]],{incl:[[180,.12],[540,-.14],[900,.14],[1260,-.14],[1620,.14],[1980,-.1],[2350,0]],x:[[180,-.05],[540,.08],[900,-.08],[1260,.08],[1620,-.08],[1980,.05],[2350,0]],aperto:[[180,.93],[360,1.05],[540,.93],[720,1.05],[900,.93],[1080,1.05],[1260,.93],[1440,1.05],[1620,.93],[1800,1.05],[1980,.94],[2350,1]]}),_t("pulinho",1250,[],{aperto:[[200,.8],[320,1.16,"sai"],[560,1.02],[660,.82,"entra"],[860,1.07,"sai"],[1100,1]],y:[[200,0],[430,.36,"sai"],[650,0,"entra"],[760,.05,"sai"],[860,0,"entra"]]})],x9={chega:_t("chega",1500,[[0,"riso",1],[980,"tranquilo",300]],{y:[[0,1.6,"corta"],[360,0,"entra"],[560,.3,"sai"],[740,0,"entra"]],aperto:[[0,1.16,"corta"],[350,1.18],[440,.66,"sai"],[600,1.1,"sai"],[740,.88,"entra"],[920,1.03,"sai"],[1140,1]],giroY:[[0,-.5,"corta"],[940,0,"sai"]]},[[0,"pessoa"]]),digitando:_t("digitando",660,[[90,"atento",150]],{incl:[[240,0],[480,.21,"sai"]],x:[[240,0],[480,-.16,"sai"]],aperto:[[240,1],[480,1.05,"sai"]],giroX:[[240,0],[480,.16,"sai"]],pontaX:[[480,0],[560,-.16],[660,-.09]]},[],{segura:!0}),registrando:_t("registrando",4e3,[[0,"desconfiado",110],[160,"atento",160],[900,"desconfiado",700]],{aperto:[[120,.92,"entra"],[300,1.11,"sai"],[540,1]],abre:[[120,.6],[300,1]],giroY:[[300,0],[540,-.17,"sai"],[1800,-.17],[1900,0],[2300,0],[2400,-.17]],pontaX:[[540,0],[680,.14],[900,0]]},[[0,"campo"],[120,"voo"],[300,"valor"],[1800,"pessoa"],[2300,"valor"]],{segura:!0}),comum:_t("comum",700,[[0,"tranquilo",140]],{aperto:[[80,1],[160,1.03],[270,.94,"sai"],[390,1.01],[520,1]],giroX:[[160,-.05],[270,.2,"sai"],[390,.02],[520,0]],incl:[[160,0],[270,.06],[520,0]],abre:[[165,1],[250,.06],[290,.06],[390,1]]},[[0,"valor"],[390,"pessoa"]]),comumCurto:_t("comumCurto",300,[[0,"tranquilo",100]],{giroX:[[110,.13,"sai"],[250,0]],abre:[[60,.06],[120,.06],[210,1]]},[[0,"valor"],[200,"pessoa"]]),entrada:_t("entrada",1500,[[0,"orgulhoso",200],[1200,"tranquilo",300]],{aperto:[[170,.8],[300,1.14,"sai"],[540,1.02],[640,.84,"entra"],[860,1.05,"sai"],[1100,1]],y:[[170,0],[420,.34,"sai"],[630,0,"entra"]],incl:[[170,.05],[420,-.1,"sai"],[860,0,"volta"]]},[[0,"valor"],[700,"pessoa"]]),inusitado:_t("inusitado",3400,[[0,"tranquilo",100],[150,"atento",150],[330,"desconfiado",150],[690,"choque",90],[1800,"desconfiado",260],[2900,"tranquilo",380]],{incl:[[140,0],[320,.14,"suave"],[560,.2,"suave"],[690,.2],[840,-.49,"sai"],[1020,-.44],[1380,-.46],[1550,.05,"entra"],[1800,.03],[2120,0],[2900,0]],x:[[320,0],[560,-.24,"suave"],[690,-.24],[840,.3,"sai"],[1380,.3],[1550,.1,"entra"],[2120,.06],[2900,.06],[3300,0]],y:[[840,0],[1020,.05],[1380,.03],[1550,0,"entra"]],aperto:[[320,1],[560,.88],[690,.88],[840,1.3,"sai"],[1020,1.2],[1380,1.18],[1550,.72,"entra"],[1660,.9,"sai"],[1800,.86],[2120,.9],[2900,.9],[3250,1]],giroX:[[320,0],[560,.18],[690,.18],[840,-.02,"sai"],[1380,-.02],[1550,.06],[2120,0]],olharX:[[690,0],[840,-.3,"sai"],[1500,-.3],[1700,0]],giroY:[[140,0],[320,-.16],[690,-.2],[840,.22,"sai"],[1400,.22],[1550,.05],[1800,-.2],[2120,.02],[3400,0]],pontaZ:[[320,0],[560,.26],[690,.26],[860,-.28,"sai"],[1020,.34,"sai"],[1200,.04],[2120,0],[2650,.14],[3250,0]],pontaX:[[690,0],[860,.26,"sai"],[1020,-.3,"sai"],[1240,.06],[1380,0],[1600,.2],[1800,0]],abre:[[1390,1],[1520,.06],[1600,.06],[1601,1,"corta"]],abreD:[[1600,1],[1601,.06,"corta"],[1960,.06],[2080,1]]},[[0,"valor"],[140,"nome"],[560,"valor"],[690,"pessoa"],[1620,"nome"],[1830,"pessoa"]]),meta:_t("meta",3300,[[0,"atento",130],[200,"riso",160],[1390,"orgulhoso",260],[2850,"tranquilo",340]],{aperto:[[180,1.04],[380,.68],[500,1.24,"sai"],[740,1.06],[980,1.1],[1090,.7,"sai"],[1250,1.1,"sai"],[1400,.94],[1650,1.1,"volta"],[2700,1.08],[3150,1]],y:[[380,0],[700,.82,"sai"],[985,0,"entra"],[1130,0],[1240,.16,"sai"],[1370,0,"entra"]],giroY:[[380,-.42],[980,6.283,"suave"],[981,0,"corta"]],torce:[[180,0],[380,-.32],[560,.3,"sai"],[980,.1],[1130,0]],pontaX:[[180,0],[380,-.3],[980,.1],[1100,.34,"sai"],[1380,.1],[1650,0,"volta"]],pontaZ:[[380,.2],[980,0],[1100,.3,"sai"],[1500,0,"volta"]],incl:[[1390,0],[1700,-.1,"volta"],[2750,-.1],[3200,0]]},[[0,"valor"],[1130,"pessoa"]]),erro:_t("erro",2300,[[0,"atento",150],[200,"desconfiado",220],[1900,"tranquilo",340]],{incl:[[180,0],[420,.31,"volta"],[680,.31],[880,-.21,"volta"],[1300,-.21],[1650,0,"volta"]],pontaX:[[420,0],[680,.22],[880,-.16],[1300,0]],abre:[[680,1],[730,.06],[780,1],[830,.06],[890,1]],giroX:[[180,0],[420,.08],[900,0]]},[[0,"resposta"],[880,"pessoa"]]),saudacao:_t("saudacao",1500,[[150,"tranquilo",180],[350,"orgulhoso",200],[860,"tranquilo",340]],{aperto:[[150,1],[350,.92],[650,1.1,"sai"],[800,1.09],[1200,1,"volta"]],incl:[[350,0],[650,.21,"sai"],[800,.21],[1200,0,"volta"]],pontaX:[[350,.08],[450,.1],[600,-.34,"sai"],[700,-.12],[800,-.3],[920,-.12],[1200,0,"volta"]],pontaZ:[[350,0],[600,.3,"sai"],[800,.2],[1200,0]],abreD:[[650,1],[700,.06],[790,.06],[850,1]]},[[0,"resposta"],[350,"pessoa"],[1e3,"campo"],[1350,"pessoa"]]),duvida:_t("duvida",1400,[[0,"tranquilo",100],[450,"desconfiado",260]],{giroX:[[80,.1],[200,0]],aperto:[[450,1],[650,.94],[900,1]],incl:[[650,0],[900,.31,"volta"],[1400,.31]],pontaZ:[[770,0],[1020,.24,"volta"],[1400,.2]],pontaX:[[770,0],[1020,-.14],[1400,-.1]],abre:[[1080,1],[1180,.06],[1240,.06],[1360,1]]},[[0,"valor"],[200,"nome"],[900,"pessoa"]],{depois:"aguarda"}),aguarda:_t("aguarda",4e3,[[0,"desconfiado",200]],{incl:[[0,.31,"corta"],[4e3,.31]],pontaZ:[[0,.2,"corta"],[4e3,.2]],pontaX:[[0,-.1,"corta"],[1e3,-.02],[2e3,-.1],[3e3,-.02],[4e3,-.1]],abre:[[2600,1],[2690,.06],[2750,.06],[2850,1]]},[[0,"pessoa"],[1700,"campo"],[2600,"pessoa"]],{ciclo:!0}),serio:_t("serio",1200,[[0,"sereno",180]],{incl:[[180,0],[440,.09],[780,.09],[1100,0]],aperto:[[180,1],[440,.97],[780,.97],[1100,1]],abre:[[470,1],[590,.06],[650,.06],[780,1]]},[[0,"valor"],[780,"resposta"],[1100,"pessoa"]],{segura:!0}),cutucada:_t("cutucada",1300,[[0,"sono",60],[250,"orgulhoso",130],[900,"tranquilo",260]],{aperto:[[100,.78,"sai"],[250,1.14,"sai"],[480,.98],[700,1]],torce:[[100,0],[300,.28,"sai"],[480,.26],[850,0,"volta"]],incl:[[250,0],[420,-.1],[850,-.08],[1150,0]],abreE:[[480,1],[560,1],[640,.06],[800,.06],[880,1]]},[[0,"pessoa"]]),esquiva:_t("esquiva",2700,[[0,"choque",70],[380,"desconfiado",240],[2250,"tranquilo",340]],{x:[[110,-.06],[330,.62,"sai"],[1900,.62],[2250,0]],incl:[[110,.08],[330,-.36,"sai"],[620,-.2],[1900,-.18],[2250,.06],[2500,0]],aperto:[[110,.82],[330,1.12,"sai"],[620,.92],[1900,.92],[2100,1.06],[2400,1]],giroY:[[330,.34,"sai"],[900,.34],[1150,-.1],[1900,-.1],[2300,0]],y:[[110,0],[220,.12,"sai"],[340,0,"entra"],[1900,0],[2070,.14,"sai"],[2250,0,"entra"]]},[[0,"pessoa"]]),pego:_t("pego",900,[[0,"choque",90]],{aperto:[[150,1.16,"sai"],[450,1.12],[900,1.16]],incl:[[225,.07],[675,-.07],[900,0]]},[],{ciclo:!0}),pousa:_t("pousa",900,[[0,"choque",60],[330,"desconfiado",240],[800,"tranquilo",300]],{aperto:[[90,.64,"sai"],[260,1.14,"sai"],[420,.93],[620,1]]}),pesa:_t("pesa",6e3,[],{abre:[[900,.55],[1700,.5],[1900,.9],[3200,.45],[4300,.35],[4500,.8],[6e3,.2]],giroX:[[1700,.1],[1900,0],[4300,.16],[4500,.02],[6e3,.14]]}),dorme:_t("dorme",5e3,[[0,"sono",700]],{aperto:[[2e3,.9],[3400,.94],[5e3,.91]],incl:[[2e3,.2],[3400,.18],[5e3,.2]],pontaX:[[2e3,-.3],[3400,-.26],[5e3,-.3]],pontaZ:[[2e3,.38],[3400,.33],[5e3,.38]]},[],{ciclo:!0}),acorda:_t("acorda",1e3,[[0,"atento",60],[600,"tranquilo",260]],{abreE:[[0,.06,"corta"],[90,1]],abreD:[[0,.06,"corta"],[240,.06],[330,1]],aperto:[[90,.86],[310,1.18,"sai"],[520,.96],[700,1]],y:[[90,0],[240,.14,"sai"],[400,0,"entra"]]})};var xa={inusitado:{nome:"inusitado",dur:2800,ciclo:!0,rosto:[[0,"desconfiado",0],[800,"choque",110],[1860,"desconfiado",220]],trilhas:{incl:[[0,-.1],[400,-.12,"suave"],[780,-.2,"suave"],[960,.34,"sai"],[1120,.27,"volta"],[1700,.25,"suave"],[2120,-.16,"suave"],[2480,-.16],[2750,-.1,"suave"],[2800,-.1]],giroY:[[0,-.12],[400,-.16,"suave"],[780,-.2,"suave"],[960,-.06,"sai"],[1700,-.02,"suave"],[2120,-.2,"suave"],[2480,-.2],[2750,-.12,"suave"],[2800,-.12]],giroX:[[0,0],[400,.1,"suave"],[780,.3,"suave"],[960,-.24,"sai"],[1120,-.12,"volta"],[1700,-.1,"suave"],[2120,.2,"suave"],[2480,.2],[2750,0,"suave"],[2800,0]],x:[[0,0],[780,.06,"suave"],[960,-.13,"sai"],[1700,-.11,"suave"],[2120,.05,"suave"],[2480,.05],[2750,0,"suave"],[2800,0]],y:[[0,0],[780,-.04,"suave"],[930,0,"sai"],[1100,-.02,"suave"],[1700,-.02],[2120,-.02,"suave"],[2480,-.02],[2750,0,"suave"],[2800,0]],aperto:[[0,1],[400,.98,"suave"],[780,.78,"suave"],[930,1.13,"sai"],[1080,1.04,"volta"],[1700,1.03,"suave"],[2120,.92,"suave"],[2480,.92],[2750,1,"suave"],[2800,1]],pontaZ:[[0,.1],[780,.28,"suave"],[1020,-.3,"sai"],[1240,.1,"suave"],[1420,-.04,"suave"],[1700,0,"suave"],[2120,.22,"suave"],[2480,.22],[2750,.1,"suave"],[2800,.1]],pontaX:[[0,0],[780,.1,"suave"],[1020,.3,"sai"],[1240,-.12,"suave"],[1440,.05,"suave"],[2120,.08,"suave"],[2480,.08],[2750,0,"suave"],[2800,0]],olharX:[[0,.3],[400,.6,"suave"],[780,.7,"suave"],[960,0,"corta"],[1700,0],[2e3,.7,"suave"],[2480,.7],[2750,.3,"suave"],[2800,.3]],olharY:[[0,-.2],[400,-.7,"suave"],[780,-.8,"suave"],[960,.1,"corta"],[1700,.1],[2e3,-.6,"suave"],[2480,-.6],[2750,-.2,"suave"],[2800,-.2]],abre:[[0,1],[420,1],[780,.62,"suave"],[860,1.12,"sai"],[1700,1.12],[1760,.08,"entra"],[1830,1,"sai"],[1920,1],[1980,.08,"entra"],[2060,1,"sai"],[2800,1]]}},meta:{nome:"meta",dur:2600,ciclo:!0,rosto:[[0,"orgulhoso",0]],trilhas:{giroX:[[0,-.1],[400,-.14,"suave"],[680,.16,"suave"],[900,-.1,"sai"],[1420,.1,"suave"],[1560,.16,"suave"],[1850,-.24,"volta"],[2200,-.18,"suave"],[2600,-.1,"suave"]],giroY:[[0,0],[400,0],[680,-.42,"suave"],[1420,6.283,"suave"],[2600,6.283]],incl:[[0,.04],[400,.05,"suave"],[680,-.08,"suave"],[1e3,.05,"sai"],[1420,0,"suave"],[1850,.1,"volta"],[2600,.04,"suave"]],y:[[0,0],[400,.01,"suave"],[680,-.04,"suave"],[1040,.27,"sai"],[1420,-.02,"entra"],[1560,-.05,"suave"],[1850,.05,"volta"],[2200,.03,"suave"],[2600,0,"suave"]],aperto:[[0,1.03],[400,1.05,"suave"],[680,.72,"suave"],[860,1.12,"sai"],[1080,1,"suave"],[1380,1.08,"suave"],[1500,.7,"sai"],[1620,.76,"suave"],[1850,1.15,"volta"],[2200,1.08,"suave"],[2600,1.03,"suave"]],torce:[[0,0],[400,0],[680,-.38,"suave"],[950,.34,"sai"],[1420,.1,"suave"],[1600,0,"suave"],[2600,0]],pontaX:[[0,0],[680,-.28,"suave"],[960,-.3,"suave"],[1420,.12,"suave"],[1580,.3,"sai"],[1880,-.06,"volta"],[2200,0,"suave"],[2600,0]],pontaZ:[[0,0],[680,.2,"suave"],[960,-.12,"suave"],[1580,.28,"sai"],[1880,-.12,"volta"],[2200,0,"suave"],[2600,0]],olharX:[[0,0],[1480,0],[1620,.7,"suave"],[1800,.2,"suave"],[2600,0,"suave"]],abreE:[[0,.9],[400,.9],[540,.08,"suave"],[1700,.08],[1860,.9,"sai"],[2600,.9]],abreD:[[0,.9],[400,.9],[540,.08,"suave"],[1480,.08],[1580,1.1,"sai"],[1860,.9,"suave"],[2600,.9]]}},primeiro:{nome:"primeiro",dur:2400,ciclo:!0,rosto:[[0,"tranquilo",0]],trilhas:{giroX:[[0,0],[400,0],[680,-.18,"suave"],[1080,.86,"suave"],[1180,.8,"suave"],[1600,.8],[2150,.06,"suave"],[2400,0,"suave"]],giroY:[[0,0],[400,0],[1080,-.16,"suave"],[1600,-.16],[2400,0,"suave"]],incl:[[0,0],[400,0],[1080,.1,"suave"],[1600,.1],[2400,0,"suave"]],y:[[0,0],[400,0],[680,.04,"suave"],[1080,.14,"suave"],[1600,.14],[2150,.03,"suave"],[2400,0,"suave"]],aperto:[[0,1],[400,1],[680,1.15,"suave"],[1080,.95,"suave"],[1600,.95],[2e3,1.05,"suave"],[2400,1,"suave"]],pontaZ:[[0,0],[680,-.1,"suave"],[900,-.18,"suave"],[1220,.3,"entra"],[1400,.2,"suave"],[1600,.22,"suave"],[2e3,.28,"suave"],[2300,-.05,"suave"],[2400,0,"suave"]],pontaX:[[0,0],[1080,0],[1300,.1,"suave"],[1600,.06,"suave"],[2400,0,"suave"]],olharY:[[0,0],[1080,0],[1200,.9,"suave"],[1600,.9],[1900,0,"suave"],[2400,0]],olharX:[[0,0],[1080,0],[1200,.3,"suave"],[1600,.3],[1900,0,"suave"],[2400,0]],abreE:[[0,1],[400,1],[560,.08,"suave"],[1700,.08],[1960,1,"suave"],[2400,1]],abreD:[[0,1],[400,1],[560,.08,"suave"],[1150,.08],[1260,1.05,"sai"],[1600,1.05],[1700,.08,"suave"],[1780,.08],[1960,1,"suave"],[2400,1]]}},coube:{nome:"coube",dur:2800,ciclo:!0,rosto:[[0,"desconfiado",0],[1500,"choque",100],[1830,"orgulhoso",220],[2350,"desconfiado",260]],trilhas:{x:[[0,-.2],[500,-.2],[880,-.32,"suave"],[1080,-.1,"entra"],[1500,.3,"suave"],[1620,.34,"sai"],[2150,.3,"suave"],[2640,-.2,"suave"],[2800,-.2]],incl:[[0,-.1],[500,-.14,"suave"],[880,.16,"suave"],[1100,-.1,"suave"],[1500,-.06,"suave"],[1640,.06,"volta"],[2050,.1,"suave"],[2300,.1],[2400,.05,"suave"],[2650,-.1,"suave"],[2800,-.1]],giroY:[[0,-.2],[500,-.2],[880,-.22,"suave"],[1100,-.12,"suave"],[1500,-.1,"suave"],[1640,.1,"sai"],[2e3,.04,"suave"],[2300,.04],[2650,-.2,"suave"],[2800,-.2]],y:[[0,0],[880,-.02,"suave"],[1100,0,"suave"],[1500,0],[1620,.12,"sai"],[1800,0,"entra"],[2550,.05,"suave"],[2800,0,"suave"]],aperto:[[0,1],[500,1],[880,.84,"suave"],[1100,1.27,"suave"],[1500,1.3,"suave"],[1610,.74,"sai"],[1760,1.08,"volta"],[1900,1,"suave"],[2800,1]],torce:[[0,0],[1080,0],[1220,.14,"suave"],[1360,-.14,"suave"],[1500,.1,"suave"],[1640,0,"sai"],[2800,0]],pontaX:[[0,.1],[880,.2,"suave"],[1160,-.4,"suave"],[1500,-.38,"suave"],[1680,.2,"sai"],[1860,-.08,"suave"],[2050,-.14,"suave"],[2300,-.12],[2650,.1,"suave"],[2800,.1]],pontaZ:[[0,.06],[1160,-.1,"suave"],[1500,-.1],[1680,.2,"sai"],[1900,0,"suave"],[2800,.06,"suave"]],olharX:[[0,.8],[500,.9,"suave"],[880,.8],[1500,.6],[1640,0,"corta"],[1950,-.9,"suave"],[2300,-.9],[2700,.8,"suave"],[2800,.8]],abre:[[0,1],[500,1],[880,.55,"suave"],[1e3,.08,"suave"],[1500,.08],[1590,1.12,"sai"],[1850,1,"suave"],[2800,1]]}}};var va={"nilo-inusitado":{nome:"nilo-inusitado",dur:2800,ciclo:!0,rosto:[[0,"desconfiado",0],[820,"concentrado",90],[1360,"choque",100],[2180,"desconfiado",260]],trilhas:{giroX:[[0,.05],[480,.05],[800,.16,"suave"],[910,0,"sai"],[2450,0],[2740,.05,"suave"],[2800,.05]],aperto:[[0,1],[1350,1],[1450,.84,"entra"],[1530,.87,"suave"],[2100,.87],[2430,1.01,"suave"],[2560,1,"suave"],[2800,1]],olharX:[[0,-.9],[300,-.9],[450,.9,"suave"],[820,.9],[890,-.9,"sai"],[980,-.9],[1310,.9,"suave"],[1370,.9],[1440,0,"sai"],[2420,0],[2680,-.9,"suave"],[2800,-.9]],olharY:[[0,-.6],[1370,-.6],[1440,0,"sai"],[2420,0],[2680,-.6,"suave"],[2800,-.6]],abre:[[0,1],[480,1],[800,.62,"suave"],[900,1,"sai"],[1360,1],[1450,1.16,"sai"],[2100,1.16],[2210,.06,"suave"],[2290,.06],[2430,1,"suave"],[2800,1]]}},"nilo-meta":{nome:"nilo-meta",dur:2700,ciclo:!0,rosto:[[0,"orgulhoso",0],[350,"concentrado",220],[760,"orgulhoso",260],[1050,"solene",200],[1870,"flagrado",70],[2100,"tranquilo",220],[2420,"orgulhoso",200]],trilhas:{aperto:[[0,1],[350,1],[630,.9,"suave"],[1060,1.17,"suave"],[1250,1.19,"suave"],[2020,1.19],[2340,.975,"entra"],[2480,1,"suave"],[2700,1]],giroX:[[0,0],[350,0],[630,.08,"suave"],[1060,-.06,"suave"],[1250,-.12,"suave"],[1850,-.12],[1920,.01,"sai"],[2300,0,"suave"],[2700,0]],olharY:[[0,0],[350,0],[600,-.8,"suave"],[860,0,"suave"],[2700,0]],olharX:[[0,0],[1850,0],[1930,-.6,"sai"],[2030,-.6],[2100,.3,"suave"],[2300,0,"suave"],[2700,0]],abre:[[0,1],[640,1],[820,.06,"suave"],[1850,.06],[1920,1.15,"sai"],[2300,1,"suave"],[2700,1]]}},"nilo-primeiro":{nome:"nilo-primeiro",dur:2400,ciclo:!0,rosto:[[0,"orgulhoso",0],[310,"concentrado",200],[1420,"orgulhoso",220]],trilhas:{y:[[0,0],[540,0],[850,.36,"sai"],[1050,.36],[1165,0,"entra"],[2400,0]],aperto:[[0,1],[300,1],[540,.9,"suave"],[680,1.05,"sai"],[850,1,"suave"],[1050,1],[1150,1.05,"suave"],[1200,.74,"sai"],[1290,.76,"suave"],[1390,.75,"suave"],[1590,1.03,"suave"],[1720,1,"suave"],[2400,1]],giroX:[[0,.03],[1390,.03],[1600,0,"suave"],[1840,.15,"suave"],[2100,.15],[2340,.03,"suave"],[2400,.03]],olharY:[[0,-.7],[1700,-.7],[1840,-1,"suave"],[2100,-1],[2300,-.7,"suave"],[2400,-.7]],olharX:[[0,0],[1720,0],[1830,-.9,"suave"],[1920,-.9],[2060,.9,"suave"],[2140,.9],[2320,0,"suave"],[2400,0]],abre:[[0,1],[850,1],[980,.6,"suave"],[1070,.6],[1160,.06,"suave"],[1390,.06],[1570,1,"suave"],[2400,1]]}},"nilo-coube":{nome:"nilo-coube",dur:2600,ciclo:!0,rosto:[[0,"desconfiado",0],[1120,"tranquilo",200],[1430,"orgulhoso",180],[2180,"desconfiado",260]],trilhas:{giroY:[[0,0],[300,0],[620,-.34,"suave"],[780,-.34],[1080,.34,"suave"],[1130,.34],[1390,0,"suave"],[2600,0]],giroX:[[0,.04],[1130,.04],[1390,0,"suave"],[1530,-.09,"suave"],[1710,.46,"entra"],[1790,.42,"suave"],[2120,0,"suave"],[2560,.04,"suave"],[2600,.04]],aperto:[[0,1],[1530,1],[1710,.92,"entra"],[1790,.93],[2120,1,"suave"],[2600,1]],olharX:[[0,-.8],[300,-.8],[600,-1.1,"suave"],[660,-1.1],[740,1.1,"sai"],[1130,1.1],[1360,0,"suave"],[2180,0],[2460,-.8,"suave"],[2600,-.8]],abre:[[0,1],[1400,1],[1520,.06,"suave"],[1800,.06],[1980,1,"suave"],[2600,1]]}},"tino-inusitado":{nome:"tino-inusitado",dur:3e3,ciclo:!0,rosto:[[0,"desconfiado",0],[360,"percebe",170],[580,"susto",160],[800,"aperta",90],[960,"choque",80],[1700,"susto",220],[2005,"aperta",90],[2220,"lamento",200],[2640,"desconfiado",240]],trilhas:{incl:[[0,.07],[350,.07],[540,0,"suave"],[2640,0],[2920,.07,"suave"],[3e3,.07]],loboL:[[0,0],[350,0],[520,-.2,"sai"],[800,-.2],[940,-.27,"suave"],[1080,.08,"sai"],[1200,.03,"suave"],[1700,.03],[2e3,-.04,"suave"],[2120,.06,"sai"],[2300,.03,"suave"],[2450,.02,"suave"],[2700,.03,"suave"],[2850,0,"suave"],[3e3,0]],loboC:[[0,0],[550,0],[740,-.22,"sai"],[940,-.27,"suave"],[1100,-.12,"sai"],[1700,-.12],[2e3,-.04,"suave"],[2130,-.12,"sai"],[2350,-.1,"suave"],[2640,.05,"suave"],[2820,0,"suave"],[3e3,0]],loboB:[[0,0],[550,0],[740,-.18,"sai"],[940,-.22,"suave"],[1100,-.08,"sai"],[2130,-.08],[2640,0,"suave"],[3e3,0]],y:[[0,0],[550,0],[740,-.1,"sai"],[940,-.08,"suave"],[1080,-.08,"entra"],[2130,-.08],[2640,0,"suave"],[3e3,0]],aperto:[[0,1],[800,1],[940,1.05,"suave"],[1090,.72,"entra"],[1190,.82,"suave"],[1290,.8,"suave"],[1700,.8],[1990,.94,"suave"],[2110,.72,"entra"],[2200,.78,"suave"],[2560,1.03,"suave"],[2720,1,"suave"],[3e3,1]],olharX:[[0,.7],[350,.7],[520,0,"suave"],[1100,0],[1300,-.35,"suave"],[1650,-.35],[1760,0,"suave"],[2640,0],[2900,.7,"suave"],[3e3,.7]],olharY:[[0,0],[1100,0],[1300,.5,"suave"],[1650,.5],[1760,0,"suave"],[3e3,0]],abreE:[[0,1],[960,1],[1050,1.12,"sai"],[1700,1.05],[2160,.06,"suave"],[2240,.06],[2360,1,"suave"],[3e3,1]],abreD:[[0,1],[960,1],[1050,1.12,"sai"],[1700,1.05],[2160,.06,"suave"],[2470,.06],[2600,1,"suave"],[3e3,1]]}},"tino-meta":{nome:"tino-meta",dur:2800,ciclo:!0,rosto:[[0,"orgulhoso",0],[300,"contente",170],[540,"orgulhoso",130],[1210,"contente",200],[1720,"desconfiado",170],[2110,"orgulhoso",180]],trilhas:{loboC:[[0,0],[300,0],[530,-.13,"suave"],[720,.3,"volta"],[980,0,"suave"],[1500,0],[1730,-.15,"suave"],[2100,-.15],[2260,.05,"volta"],[2460,.05],[2720,0,"suave"],[2800,0]],loboB:[[0,0],[300,0],[530,-.1,"suave"],[720,.16,"volta"],[980,0,"suave"],[1500,0],[1730,-.12,"suave"],[2100,-.12],[2260,.03,"volta"],[2460,.03],[2720,0,"suave"],[2800,0]],y:[[0,0],[300,0],[530,-.05,"suave"],[720,.1,"volta"],[980,0,"suave"],[1500,0],[1730,-.07,"suave"],[2100,-.07],[2260,.01,"volta"],[2720,0,"suave"],[2800,0]],loboL:[[0,0],[300,0],[530,-.13,"suave"],[720,-.1,"suave"],[980,-.08,"suave"],[1170,.27,"volta"],[1480,0,"suave"],[1730,-.16,"suave"],[2100,-.16],[2260,.05,"volta"],[2460,.05],[2720,0,"suave"],[2800,0]],olharX:[[0,0],[1720,0],[1820,.9,"suave"],[2080,.9],[2180,0,"suave"],[2800,0]],olharY:[[0,0],[1720,0],[1820,.4,"suave"],[2080,.4],[2180,0,"suave"],[2800,0]],abreE:[[0,1],[1500,1],[1640,.45,"suave"],[1760,1,"suave"],[2800,1]]}},"tino-primeiro":{nome:"tino-primeiro",dur:2600,ciclo:!0,rosto:[[0,"meio",0],[310,"orgulhoso",200],[850,"umolho",90],[1e3,"percebe",130],[1210,"lamento",200],[2190,"meio",300]],trilhas:{incl:[[0,.09],[300,.09],[560,0,"suave"],[2200,0],[2540,.09,"suave"],[2600,.09]],loboC:[[0,0],[300,0],[560,.17,"volta"],[1480,.15],[1820,-.18,"suave"],[2140,-.14,"suave"],[2520,0,"suave"],[2600,0]],loboB:[[0,0],[300,0],[560,.1,"volta"],[1480,.1],[1820,-.06,"suave"],[2520,0,"suave"],[2600,0]],loboL:[[0,0],[300,0],[560,.17,"volta"],[1200,.16],[1380,-.26,"sai"],[1850,-.24],[2130,-.1,"suave"],[2520,0,"suave"],[2600,0]],y:[[0,0],[300,0],[560,.18,"volta"],[1200,.17],[1480,.1,"suave"],[1820,-.06,"suave"],[2520,0,"suave"],[2600,0]],giroX:[[0,0],[1480,0],[1820,.32,"suave"],[2150,.32],[2520,0,"suave"],[2600,0]],aperto:[[0,1],[1480,1],[1820,.97,"suave"],[2120,.87,"suave"],[2480,1.01,"suave"],[2600,1,"suave"]],olharY:[[0,0],[1210,0],[1350,-.8,"suave"],[2200,-.8],[2480,0,"suave"],[2600,0]],abre:[[0,1],[1480,1],[1780,.6,"suave"],[1920,.06,"suave"],[2200,.06],[2400,1,"suave"],[2600,1]]}},"tino-coube":{nome:"tino-coube",dur:2900,ciclo:!0,rosto:[[0,"desconfiado",0],[660,"aperta",160],[900,"desconfiado",160],[1450,"susto",110],[1760,"orgulhoso",110],[2320,"contente",180],[2600,"desconfiado",240]],trilhas:{x:[[0,-.2],[900,-.2],[1110,.02,"suave"],[1230,.02],[1440,.22,"suave"],[2300,.22],[2640,-.2,"suave"],[2900,-.2]],giroY:[[0,0],[350,0],[640,.36,"suave"],[1740,.36],[1860,0,"sai"],[2300,0],[2480,-.12,"suave"],[2680,0,"suave"],[2900,0]],loboL:[[0,0],[350,0],[640,-.32,"suave"],[1450,-.35],[1750,-.35],[1850,.16,"sai"],[1960,.06,"suave"],[2080,.11,"suave"],[2260,0,"suave"],[2900,0]],loboC:[[0,0],[640,0],[880,.2,"suave"],[1750,.2],[1860,-.05,"sai"],[2e3,.02,"suave"],[2200,0,"suave"],[2900,0]],loboB:[[0,0],[640,0],[880,.08,"suave"],[1750,.08],[1860,0,"sai"],[2900,0]],y:[[0,0],[640,0],[880,.08,"suave"],[1750,.08],[1860,0,"sai"],[2900,0]],aperto:[[0,1],[640,1],[880,1.06,"suave"],[1750,1.06],[1860,.96,"sai"],[2020,1,"suave"],[2200,.94,"suave"],[2450,1,"suave"],[2900,1]],olharX:[[0,.8],[1450,.8],[1540,-1.1,"sai"],[1740,-1.1],[1840,0,"suave"],[2600,0],[2820,.8,"suave"],[2900,.8]],abreE:[[0,1],[900,1],[980,.06,"suave"],[1440,.06],[1520,1.05,"sai"],[2e3,1],[2900,1]]}}};var v9=.72,O5=3.4,l4=xn.clamp,us=i=>({...i,ciclo:!1}),ds=(i,e,t,n)=>({nome:i,dur:e,rosto:t,trilhas:n}),ur=(i,e)=>ds("olhada",2300,[[0,e,220],[1700,"tranquilo",300]],{olharX:[[200,i,"sai"],[1100,i],[1350,-i*.6,"suave"],[1750,0]],giroY:[[260,0],[620,i*.28,"suave"],[1100,i*.28],[1500,-i*.16,"suave"],[2100,0]]}),c4=ds("pulo",1200,[],{aperto:[[200,.82],[320,1.14,"sai"],[560,1.02],[660,.84,"entra"],[860,1.05,"sai"],[1100,1]],y:[[200,0],[430,.3,"sai"],[650,0,"entra"]]}),M9=ds("comum",640,[],{giroX:[[120,-.05],[250,.24,"sai"],[400,0],[640,0]],aperto:[[120,1.02],[250,.94],[420,1]]}),B5=i=>({...ds("digitando",700,[[60,i,180]],{incl:[[200,0],[520,.16,"sai"]],giroX:[[200,0],[520,.18,"sai"]]}),segura:!0}),z5=i=>ds("registrando",2600,[[0,i,160],[2100,"tranquilo",260]],{giroY:[[250,0],[560,-.18,"suave"],[1300,-.18],[1700,.12,"suave"],[2400,0]],incl:[[250,0],[560,.06],[2100,.06],[2500,0]]}),k5=ds("serio",1400,[[0,"tranquilo",240]],{}),y9=(i,e,t)=>{let n=s=>us(va[`${i}-${s}`]);return{atos:{inusitado:n("inusitado"),meta:n("meta"),saudacao:n("primeiro"),entrada:n("coube"),duvida:n("inusitado"),erro:ur(-.8,t),cutucada:c4,comum:M9,digitando:B5(e),registrando:z5(e),serio:k5,coube:n("coube"),primeiro:n("primeiro"),pulo:c4}}},G5={dita:{atos:{...x9,coube:us(xa.coube),primeiro:us(xa.primeiro),surpresa:us(xa.inusitado)},manias:_9},nilo:{...y9("nilo","concentrado","desconfiado"),manias:[ur(.7,"tranquilo"),ur(-.7,"concentrado"),M9,us(va["nilo-primeiro"])]},tino:{...y9("tino","percebe","desconfiado"),manias:[ur(.8,"desconfiado"),ur(-.8,"meio"),c4,us(va["tino-coube"])]}},C8={helena:"nilo",caio:"dita",julius:"tino"};function H5(i,e,t){let n=new kn,s=(l,h,f,u,p,g,S)=>{let d=new ft(new Zt(f,u),new en({color:new qe(l).multiplyScalar(h),side:kt}));d.position.set(p,g,S),d.lookAt(0,0,0),n.add(d)};n.add(new ft(new Ti(20,24,12),new en({color:726290,side:Tt}))),s(16777215,9,6,4,-5,7,5),s(15326719,3,2.4,7,7,2,2),s(16777215,7,7,1.6,0,5,-7);let r=new ui(i);e.environment=r.fromScene(n,.03).texture,e.environmentIntensity=.38,r.dispose();let a=new Wn(16774890,2.15);a.position.set(-2.4,4.6,6),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-2.2,right:2.2,top:2.6,bottom:-2.4,near:1,far:14}),a.shadow.radius=14,a.shadow.blurSamples=16,a.shadow.bias=-6e-4,a.shadow.normalBias=.02;let o=new Wn(15854335,4.5);o.position.set(3.4,3.2,-4.2);let c=new Wn(16777215,4.2);c.position.set(-4,2.5,-3.5),e.add(a,o,c,new Zs(15985919,t,1.15))}function P8({reduzido:i}){let e=i4(li),t={},n=new Lt(16,1,.1,80),s={x:0,y:0,ate:0},r=0;function a(o){if(t[o])return t[o];let c=new kn,l=o4(o).criarPersonagem({reduzido:i}),h=G5[o];H5(e.r,c,hr[o].chao??8476340),c.add(l.raiz);let u=((m,v,E,M)=>{let T=document.createElement("canvas");T.width=T.height=128;let w=T.getContext("2d"),_=w.createRadialGradient(64,64,0,64,64,64);_.addColorStop(0,`rgba(${E},1)`),_.addColorStop(.45,`rgba(${E},.45)`),_.addColorStop(1,`rgba(${E},0)`),w.fillStyle=_,w.fillRect(0,0,128,128);let b=new ft(new Zt(m,v),new en({map:new bi(T),transparent:!0,depthWrite:!1,toneMapped:!1}));return b.position.set(0,-.985,M),b.renderOrder=-1,c.add(b),b})(1.75,.26,"3,7,6",-1.1),p=3+Math.random()*3,g=-1,S=-1,d=t[o]={q:o,p:l,cena:c,foco:null,atuar(m,v){let E=typeof m=="string"?h.atos[m]:m;if(E){if(p=r+E.dur/1e3+4,i){l.trocar({inusitado:"choque",surpresa:"choque",meta:"orgulhoso",duvida:"desconfiado"}[m]??"tranquilo",1);return}l.atuar(E,{aoFim:E.depois?()=>l.atuar(h.atos[E.depois],{derrete:.01}):v})}},comum(){d.atuar("comum")},relaxar(){["digitando","registrando","aguarda","serio"].includes(l.atuando)&&(l.atuar(null,{derrete:.45}),l.trocar("tranquilo",450))},digitar(){["digitando","inusitado","meta"].includes(l.atuando)||d.atuar("digitando"),clearTimeout(d.t),d.t=setTimeout(d.relaxar,1300)},cutucar(){l.apertar({x:.1,y:-.2,z:.6}),d.atuar(["dorme","pesa"].includes(l.atuando)?"acorda":"cutucada")},avancar(m,v){if(S===r)return;if(S=r,!i&&!l.atuando&&r>p){let M;do M=Math.floor(Math.random()*h.manias.length);while(M===g);g=M,l.atuar(h.manias[M]),p=r+h.manias[M].dur/1e3+4+Math.random()*5}let E=1-Math.exp(-m*10);l.olhar.x+=((v?.x??0)-l.olhar.x)*E,l.olhar.y+=((v?.y??0)-l.olhar.y)*E;for(let M=m;M>1e-4;M-=1/60)l.passo(Math.min(M,1/60));u.position.x=l.solo.x*.9,u.material.opacity=l4(1-l.solo.y*.55,0,1)}};return d}return addEventListener("pointermove",o=>{o.pointerType==="mouse"&&Object.assign(s,{x:o.clientX,y:o.clientY,ate:r+2.5})},{passive:!0}),{ator:a,atores:t,aquecer:o=>s4(e.r,a(o).cena,n),passar(o){r+=o},get calmo(){return Object.values(t).every(o=>!o.p.atuando)},posto(o,c,{camada:l=3,toque:h=!0}={}){let f=r4(o,l),u=0,p=0,g=null,S=!1,d={x:0,y:0,h:0};h&&(g=document.createElement("button"),g.type="button",g.className="alca",g.style.zIndex=l+1,g.setAttribute("aria-label","Brincar com o personagem"),g.addEventListener("click",()=>a(m.quem).cutucar()),o.append(g));let m={quem:c,pos:d,lona:f,alca:g,get ator(){return a(m.quem)},por(v,E,M){if(v=Math.round(v*2)/2,E=Math.round(E*2)/2,S&&v===d.x&&E===d.y&&M===d.h)return;S=!0,Object.assign(d,{x:v,y:E,h:M});let T=Math.round(M*O5),w=Math.min(devicePixelRatio||1,ga()?2:3);if((T!==u||w!==p)&&(u=T,p=w,f.width=f.height=Math.round(T*w),f.style.width=f.style.height=T+"px"),f.style.transform=`translate(${v-u/2}px,${E-u*v9}px)`,g){let _=Math.max(44,M);g.style.width=g.style.height=_+"px",g.style.transform=`translate(${v-_/2}px,${E-M/2-_/2}px)`}},avancar(v){let E=null,M=a(m.quem);if(r<s.ate){let T=o.getBoundingClientRect();E={x:l4((s.x-T.left-d.x)/320,-1,1),y:l4((T.top+d.y-d.h*.5-s.y)/260,-1,1)}}else M.foco&&(E=M.foco);M.avancar(v,E)},desenhar(){if(!u)return;let v=a(m.quem),E=2*u/d.h,M=E/(2*Math.tan(n.fov*Math.PI/360)),T=-1+(v9-.5)*E;n.position.set(0,T+M*.03,M),n.lookAt(0,T,0),n.updateMatrixWorld(),v.p.antesDeDesenhar(n),e.pintar(v.cena,n,f,f.width,f.height)}};return m}}}var ya={0:[670,[[[333,-14],[268,-14,214,8],[161,31,123,74],[85,117,65,181],[45,245,45,327],[45,443,83,520],[121,596,188,634],[254,673,338,673],[424,673,489,634],[554,595,590,519],[626,443,626,331],[626,246,604,181],[583,116,544,73],[504,30,450,8],[397,-14,333,-14]],[[337,112],[359,112,382,122],[404,133,423,157],[442,181,453,222],[464,262,464,323],[464,396,448,446],[432,496,403,522],[374,548,335,548],[307,548,277,529],[247,510,227,463],[207,416,207,330],[207,270,218,228],[228,187,246,162],[265,136,288,124],[312,112,337,112]]]],1:[360,[[[128,0],[128,434],[30,434],[30,575],[79,575,109,592],[139,610,148,660],[291,660],[291,0]]]],2:[613,[[[41,0],[41,160],[304,325],[320,335,337,348],[354,361,368,378],[383,395,392,416],[401,436,401,461],[401,487,390,505],[378,523,356,532],[335,542,304,542],[269,542,248,531],[226,520,214,500],[203,481,199,456],[195,431,195,404],[40,437],[38,512,70,566],[102,619,162,648],[223,677,307,677],[381,677,438,654],[496,631,528,586],[561,540,561,472],[561,422,544,382],[527,341,500,310],[473,279,440,256],[408,232,378,215],[231,133],[231,124],[569,130],[569,0]]]],3:[611,[[[294,-14],[227,-14,178,-1],[128,12,95,36],[62,61,44,97],[25,133,20,178],[165,224],[167,197,176,176],[186,154,203,139],[220,124,244,116],[268,109,298,109],[333,109,360,120],[386,130,400,152],[415,173,415,205],[415,245,386,272],[358,298,299,308],[240,318,149,308],[149,397],[368,526],[368,535],[55,532],[55,661],[531,661],[531,514],[325,385],[325,375],[420,382,474,358],[529,334,552,291],[576,248,576,199],[576,133,546,86],[515,38,452,12],[390,-14,294,-14]]]],4:[638,[[[23,125],[23,276],[73,337,110,389],[146,441,172,487],[198,533,216,576],[233,619,246,661],[525,661],[525,0],[365,0],[365,557],[355,557],[333,499,306,448],[279,396,248,350],[216,305,181,262],[181,251],[619,251],[619,125]]]],5:[615,[[[304,-14],[227,-14,168,8],[109,30,76,70],[43,111,44,169],[197,198],[202,155,233,134],[264,113,304,113],[353,113,380,141],[406,169,406,224],[406,251,400,272],[394,294,382,309],[370,324,352,332],[333,339,308,339],[294,339,281,336],[268,332,256,325],[244,318,234,306],[223,294,212,277],[54,277],[80,660],[544,660],[544,527],[213,527],[199,354],[210,354],[231,402,276,428],[321,453,376,453],[441,453,484,426],[528,398,550,348],[572,297,572,227],[572,144,538,90],[505,37,444,12],[384,-14,304,-14]]]],6:[662,[[[355,-16],[201,-16,123,72],[45,160,45,325],[45,442,82,520],[120,599,188,638],[257,677,351,677],[400,677,442,666],[483,655,516,632],[548,610,570,574],[591,539,600,492],[449,453],[444,489,426,508],[407,528,384,536],[361,543,340,543],[305,543,279,526],[253,509,236,479],[220,449,212,410],[204,371,204,327],[204,308,206,282],[208,257,212,233],[222,233],[221,285,239,320],[257,354,286,374],[316,395,350,404],[384,412,415,412],[470,412,516,390],[563,367,592,322],[620,277,620,211],[620,171,607,131],[594,91,564,58],[533,24,482,4],[431,-16,355,-16]],[[349,112],[373,112,392,118],[412,125,427,138],[442,150,450,168],[458,185,458,207],[458,235,444,256],[431,278,408,290],[385,302,355,302],[325,302,300,289],[274,276,258,253],[243,230,243,199],[243,175,252,158],[261,142,276,132],[292,121,311,116],[330,112,349,112]]]],7:[517,[[[114,0],[114,65,128,133],[143,201,172,270],[202,338,248,403],[295,468,358,526],[358,535],[20,530],[20,661],[501,661],[501,530],[460,491,422,433],[385,375,356,305],[327,235,310,158],[293,80,293,0]]]],8:[661,[[[330,-16],[243,-16,178,4],[114,24,78,66],[43,107,43,169],[43,216,62,250],[81,283,116,304],[150,324,195,329],[195,338],[330,364],[467,338],[467,329],[512,324,546,304],[580,284,598,250],[617,216,617,169],[617,107,582,66],[546,24,482,4],[417,-16,330,-16]],[[331,116],[352,116,374,120],[395,125,413,134],[431,144,442,160],[454,175,454,198],[454,225,438,242],[422,258,394,265],[366,272,330,272],[294,272,266,265],[239,258,224,242],[209,226,209,199],[209,177,220,161],[230,145,248,135],[266,125,288,120],[310,116,331,116]],[[330,389],[357,389,379,396],[401,403,414,420],[427,436,427,464],[427,487,418,502],[409,518,394,528],[380,537,363,541],[346,545,330,545],[307,545,285,538],[263,530,248,512],[234,495,234,465],[234,437,246,420],[259,403,281,396],[303,389,330,389]],[[330,293],[195,327],[195,340],[151,348,122,367],[94,386,80,416],[67,447,67,486],[67,551,100,594],[134,636,193,656],[252,677,330,677],[410,677,469,656],[528,634,560,592],[593,550,593,486],[593,429,564,391],[535,353,467,340],[467,328]]]],9:[658,[[[303,-16],[251,-16,207,-5],[163,6,130,28],[98,50,76,84],[55,117,48,161],[198,200],[205,175,216,159],[228,143,243,134],[258,125,274,122],[290,118,306,118],[344,118,372,134],[401,151,418,180],[436,209,444,248],[453,288,453,333],[453,346,452,362],[451,377,450,394],[448,412,445,428],[435,428],[435,376,417,342],[399,307,370,286],[341,266,308,258],[274,249,244,249],[192,249,146,272],[100,295,72,340],[43,385,43,451],[43,490,56,530],[69,570,98,604],[128,637,178,657],[227,677,300,677],[402,677,472,636],[541,594,577,516],[613,437,613,327],[613,211,575,134],[537,58,468,21],[398,-16,303,-16]],[[302,359],[331,359,356,372],[380,385,395,408],[410,431,410,462],[410,494,394,513],[378,532,355,540],[332,549,308,549],[286,549,267,542],[248,536,234,524],[221,511,213,494],[205,476,205,454],[205,426,218,404],[231,383,252,371],[274,359,302,359]]]],R:[688,[[[69,0],[69,660],[350,660],[405,660,450,652],[495,643,530,626],[564,610,588,586],[612,563,624,532],[636,502,636,465],[636,430,625,402],[614,374,592,353],[569,332,535,319],[501,306,456,300],[456,285],[513,279,544,260],[576,240,593,208],[610,176,623,131],[661,0],[482,0],[453,121],[444,161,428,183],[413,205,389,214],[365,222,329,222],[230,222],[230,0]],[[230,341],[339,341],[400,341,434,365],[468,389,468,440],[468,490,437,514],[406,538,343,538],[230,538]]]],$:[647,[[[266,642],[240,784],[388,784],[362,642]],[[240,-127],[266,14],[362,14],[388,-127]],[[325,1],[263,1,212,12],[161,24,124,48],[86,71,64,107],[43,143,39,192],[177,237],[180,196,201,170],[222,143,256,130],[291,117,334,117],[375,117,403,127],[431,137,446,153],[460,169,460,187],[460,208,442,222],[423,236,390,246],[357,256,315,266],[265,277,218,290],[171,304,133,326],[95,347,73,381],[51,415,51,467],[51,525,82,568],[112,612,170,636],[229,661,316,661],[400,661,460,637],[520,613,552,570],[585,528,588,471],[447,432],[447,459,438,480],[429,501,412,516],[395,530,370,537],[346,544,315,544],[277,544,252,536],[226,527,213,512],[200,498,200,481],[200,458,220,443],[240,428,275,418],[310,407,352,398],[394,389,439,376],[484,364,523,342],[562,321,586,286],[611,250,611,194],[611,135,578,92],[546,48,482,24],[419,1,325,1]]]],",":[212,[[[5,-130],[23,-84,30,-44],[38,-3,40,40],[41,84,41,137],[188,137],[188,63,180,12],[171,-39,157,-73],[143,-107,128,-130]]]],".":[252,[[[125,-13],[73,-13,48,9],[22,31,22,77],[22,124,48,146],[73,168,125,168],[178,168,204,146],[230,124,230,77],[230,-13,125,-13]]]],"\u2212":[534,[[[57,251],[57,393],[477,393],[477,251]]]]};var Ma={obsidiana:"#070D0B",floresta:"#11231D",menta:"#3CE79C",marfim:"#F5F7F2",nevoa:"#A7BAB1",verde:"#08734B",apoio:"#44574E"},N8=(i,e,t)=>i+(e-i)*t,V5=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),U8=(i,e,t)=>{let n=V5((i-e)/(t-e));return n*n*(3-2*n)},S9=(i,e={})=>new fn({color:i,roughness:.72,sheen:.25,sheenRoughness:.6,sheenColor:new qe(i).lerp(new qe("#ffffff"),.5),...e}),b9=(i,e,t)=>{let n=new Vn,s=-i/2,r=-e/2;return t=Math.min(t,i/2,e/2),n.moveTo(s+t,r),n.lineTo(s+i-t,r),n.quadraticCurveTo(s+i,r,s+i,r+t),n.lineTo(s+i,r+e-t),n.quadraticCurveTo(s+i,r+e,s+i-t,r+e),n.lineTo(s+t,r+e),n.quadraticCurveTo(s,r+e,s,r+e-t),n.lineTo(s,r+t),n.quadraticCurveTo(s,r,s+t,r),n},Sa=(i,e,t,n)=>{let s=new is(i,{depth:e-2*t,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelOffset:-t,bevelSegments:4,curveSegments:18});s.translate(0,0,-e/2+t);let r=new ft(s,S9(n));return r.castShadow=r.receiveShadow=!0,r};function E9(i,e,t,n){let r=document.createElement("canvas");r.width=i*2.5,r.height=e*2.5;let a=r.getContext("2d");a.scale(2.5,2.5),n&&(a.fillStyle=n,a.fillRect(0,0,i,e));for(let{t:c,x:l,y:h,tam:f,cor:u,peso:p=500,fonte:g="inter",lado:S="left",linha:d,barra:m,alto:v}of t){if(m){a.fillStyle=u,a.fillRect(l,h,m,v);continue}if(d){a.strokeStyle=u,a.lineWidth=1.2,a.setLineDash([5,5]),a.beginPath(),a.moveTo(l,h),a.lineTo(l+d,h),a.stroke();continue}a.font=`${p} ${f}px ${g==="mono"?'"IBM Plex Mono",monospace':"Inter,sans-serif"}`,a.letterSpacing=g==="mono"?`${-f*.06}px`:"0px",a.fillStyle=u,a.textAlign=S,a.textBaseline="alphabetic",a.fillText(c,l,h)}let o=new bi(r);return o.colorSpace=Vt,o.anisotropy=8,o}var T9=(i,e,t,n)=>{let s=new ft(new Zt(i,e),new en({map:E9(i,e,n),transparent:!0,depthWrite:!1,toneMapped:!1}));return s.position.z=t+.8,s};function F8(i,e,t,n,s=[],r=10){let a=new Wt;return a.add(Sa(b9(i,e,r),t,Math.min(4,e/5),n)),s.length&&a.add(T9(i,e,t/2,s)),a.userData={w:i,h:e,d:t},a}function O8(i,e,t,n){let s=e/660,[,r]=ya[i],a=r.map(g=>{let S=new si;return g.forEach((d,m)=>{d=d.map(v=>v*s),m?d.length===2?S.lineTo(...d):d.length===4?S.quadraticCurveTo(...d):S.bezierCurveTo(...d):S.moveTo(...d)}),S}),o=a.map(g=>Fn.area(g.getPoints(6))),c=o.reduce((g,S)=>Math.abs(S)>Math.abs(g)?S:g),l=a.filter((g,S)=>o[S]*c>0).map(g=>{let S=new Vn;return S.curves=g.curves,S}),h=(g,S)=>{let d=!1,m=S.getPoints(8);for(let v=0,E=m.length-1;v<m.length;E=v++)m[v].y>g.y!=m[E].y>g.y&&g.x<(m[E].x-m[v].x)*(g.y-m[v].y)/(m[E].y-m[v].y)+m[v].x&&(d=!d);return d};a.forEach((g,S)=>{o[S]*c<0&&(l.find(d=>h(g.getPoint(.1),d))??l[0]).holes.push(g)});let f=new Wt,u=W5(i,e),p=Sa(l,t,Math.min(3,e*.03),n);return p.position.set(-ya[i][0]*s/2,-e/2,0),f.add(p),f.userData={w:u,h:e,d:t},f}var W5=(i,e)=>(/\d/.test(i)?640:ya[i][0]+30)*e/660;function B8(i,e,t){let n=new Vn,s=-i/2,r=-e/2,a=e*.26,o=e*.07;n.moveTo(s+a,r),n.lineTo(s+i-o,r),n.quadraticCurveTo(s+i,r,s+i,r+o),n.lineTo(s+i,r+e-o),n.quadraticCurveTo(s+i,r+e,s+i-o,r+e),n.lineTo(s+a,r+e),n.quadraticCurveTo(s+a*.8,r+e,s+a*.6,r+e-a*.25),n.lineTo(s+a*.12,r+e-a*.9),n.quadraticCurveTo(s,r+e-a*1.05,s,r+e-a*1.3),n.lineTo(s,r+a*1.3),n.quadraticCurveTo(s,r+a*1.05,s+a*.12,r+a*.9),n.lineTo(s+a*.6,r+a*.25),n.quadraticCurveTo(s+a*.8,r,s+a,r);let c=new si;c.absellipse(s+e*.17,0,e*.055,e*.055,0,Math.PI*2,!0),n.holes.push(c);let l=new Wt,h=Math.max(14,e*.1);return l.add(Sa(n,h,4,Ma.floresta),T9(i,e,h/2,t)),l.userData={w:i,h:e,d:h},l}function z8(i,e){let t=new Wt;t.add(Sa(b9(i,e,e*.32),20,5,Ma.floresta));let n=15,s=[.2,.4,.7,.45,.9,.6,.3,.75,1,.55,.35,.65,.8,.4,.2],r=S9(Ma.menta),a=-i*.27,o=new Vn;o.moveTo(-6,-9),o.lineTo(10,0),o.lineTo(-6,9);let c=new ft(new is(o,{depth:6,bevelEnabled:!1}),r);c.position.set(-i*.38,0,10),t.add(c),t.userData={w:i,h:e,barras:[]};for(let l=0;l<n;l++){let h=new ft(new Os(i*.01,e*.5*s[l],4,10),r);h.position.set(a+l*i*.68/(n-1),0,13),h.castShadow=!0,t.add(h),t.userData.barras.push(h)}return t}function k8(i,e,t){let s=new Zt(i,e,1,90),r=new ft(s,new fn({map:E9(i,e,t,Ma.marfim),side:kt,roughness:.85}));return r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,r.abrir=(a,o=0)=>{let c=s.attributes.position;for(let l=0;l<=90;l++){let h=l/90*e,f=-h,u=Math.sin(h/e*5+o)*5*(h/e);if(h>a){let p=0,g=17,S=h-a,d=Math.ceil(S/6);p=0;for(let m=0;m<d;m++)p+=Math.min(6,S-m*6)/g,g=Math.max(5,g-.22);f=-a-Math.sin(p)*g,u+=17-Math.cos(p)*g}c.setXYZ(l*2,-i/2,f,u),c.setXYZ(l*2+1,i/2,f,u)}c.needsUpdate=!0,s.computeVertexNormals()},r.userData={w:i,h:e},r}function G8(i){i.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose())}),i.removeFromParent()}export{Wt as a,qe as b,ft as c,Qa as d,Vn as e,is as f,Ti as g,io as h,fn as i,ga as j,o8 as k,l8 as l,c8 as m,C8 as n,P8 as o,Ma as p,N8 as q,V5 as r,U8 as s,F8 as t,O8 as u,W5 as v,B8 as w,z8 as x,k8 as y,G8 as z};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
