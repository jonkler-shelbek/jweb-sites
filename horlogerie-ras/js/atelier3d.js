/*! Contient three.js 0.188.0, licence MIT, (c) 2010-2026 three.js authors, voir js/LICENCES.txt */
var Atelier3D=(()=>{var Il=Object.defineProperty;var ef=Object.getOwnPropertyDescriptor;var nf=Object.getOwnPropertyNames;var sf=Object.prototype.hasOwnProperty;var rf=(i,t)=>{for(var e in t)Il(i,e,{get:t[e],enumerable:!0})},af=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of nf(t))!sf.call(i,s)&&s!==e&&Il(i,s,{get:()=>t[s],enumerable:!(n=ef(t,s))||n.enumerable});return i};var of=i=>af(Il({},"__esModule",{value:!0}),i);var ma=Uint8Array.fromBase64||(()=>{for(var i=new Uint8Array(128),t=0;t<64;t++)i[t<26?t+65:t<52?t+71:t<62?t-4:t*4-205]=t;return e=>{for(var n=e.length,s=new Uint8Array((n-(e[n-1]=="=")-(e[n-2]=="="))*3/4|0),r=0,a=0;r<n;){var o=i[e.charCodeAt(r++)],l=i[e.charCodeAt(r++)],c=i[e.charCodeAt(r++)],h=i[e.charCodeAt(r++)];s[a++]=o<<2|l>>4,s[a++]=l<<4|c>>2,s[a++]=c<<6|h}return s}})();var Gx={};rf(Gx,{bague:()=>Qd,montre:()=>$d});var nu=0,fc=1,iu=2;var os=1,su=2,Ks=3,Hi=0,Ke=1,An=2,ls=0,Qs=1,pc=2,mc=3,gc=4,Io=5;var cs=100,ru=101,au=102,ou=103,lu=104,Po=200,js=201,cu=202,hu=203,_c=204,xc=205,uu=206,du=207,fu=208,pu=209,mu=210,gu=211,_u=212,xu=213,vu=214,Za=0,Ja=1,$a=2,Bs=3,Ka=4,Qa=5,ja=6,to=7,vc=0,yu=1,Mu=2,$n=0,yc=1,Mc=2,Sc=3,hs=4,bc=5,Tc=6,wc=7;var Ac=300,vi=301,Wi=302,Kr=303,Qr=304,Li=1e3,Hn=1001,eo=1002,Ie=1003,Lo=1004;var Ec=1005;var Ze=1006,Su=1007;var yi=1008;var cn=1009,Cc=1010,Rc=1011,tr=1012,Do=1013,On=1014,hn=1015,un=1016,No=1017,Uo=1018,us=1020,Ic=35902,Pc=35899,Lc=1021,Dc=1022,Mn=1023,Xn=1026,Kn=1027,Fo=1028,Oo=1029,Xi=1030,Bo=1031;var zo=1033,jr=33776,ta=33777,ea=33778,na=33779,Go=35840,ko=35841,Vo=35842,Ho=35843,Wo=36196,Xo=37492,qo=37496,Yo=37488,Zo=37489,ia=37490,Jo=37491,$o=37808,Ko=37809,Qo=37810,jo=37811,tl=37812,el=37813,nl=37814,il=37815,sl=37816,rl=37817,al=37818,ol=37819,ll=37820,cl=37821,hl=36492,ul=36494,dl=36495,fl=36283,pl=36284,sa=36285,ml=36286;var wr=2300,no=2301,qa=2302,nc=2303,ic=2400,sc=2401,rc=2402;var bu=3200;var gl=0,Tu=1,Mi="",Ge="srgb",es="srgb-linear",Ar="linear",ge="srgb";var Ya=7680;var wu=519,Au=512,Eu=513,Cu=514,Nc=515,Ru=516,Iu=517,Uc=518,Fc=519,Pu=35044;var Oc="300 es",wn=2e3,zs=2001;function lf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var cf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(cf.Float16Array=Float16Array);function hf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lu(){let i=Er("canvas");return i.style.display="block",i}var vh={},Gs=null;function Bc(...i){let t="THREE."+i.shift();Gs?Gs("log",t,...i):console.log(t,...i)}function Du(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=Du(i);let t="THREE."+i.shift();if(Gs)Gs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xt(...i){i=Du(i);let t="THREE."+i.shift();if(Gs)Gs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Wn(...i){let t=i.join(" ");t in vh||(vh[t]=!0,Vt(...i))}function Nu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Uu={[Za]:Za,[$a]:ja,[Ka]:Ka,[Bs]:Qa,[Ja]:Ja,[ja]:$a,[to]:to,[Qa]:Bs},qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yh=1234567,Mr=Math.PI/180,ks=180/Math.PI;function ds(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function zc(i,t){return(i%t+t)%t}function uf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function df(i,t,e){return i!==t?(e-i)/(t-i):0}function Sr(i,t,e){return(1-e)*i+e*t}function ff(i,t,e,n){return Sr(i,t,1-Math.exp(-e*n))}function pf(i,t=1){return t-Math.abs(zc(i,t*2)-t)}function mf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function gf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function _f(i,t){return i+Math.floor(Math.random()*(t-i+1))}function xf(i,t){return i+Math.random()*(t-i)}function vf(i){return i*(.5-Math.random())}function yf(i){i!==void 0&&(yh=i);let t=yh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Mf(i){return i*Mr}function Sf(i){return i*ks}function bf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Tf(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ra(i){return Math.pow(2,Math.floor(Math.log2(i)))}function wf(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*f,o*h,o*c);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ou(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Qn={DEG2RAD:Mr,RAD2DEG:ks,generateUUID:ds,clamp:se,euclideanModulo:zc,mapLinear:uf,inverseLerp:df,lerp:Sr,damp:ff,pingpong:pf,smoothstep:mf,smootherstep:gf,randInt:_f,randFloat:xf,randFloatSpread:vf,seededRandom:yf,degToRad:Mf,radToDeg:Sf,isPowerOfTwo:bf,ceilPowerOfTwo:Tf,floorPowerOfTwo:ra,setQuaternionFromProperEuler:wf,normalize:Ou,denormalize:Fu},qc=class qc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qc.prototype.isVector2=!0;var it=qc,Yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],_=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==f||h!==_){let m=l*d+c*f+h*_+u*v;m<0&&(d=-d,f=-f,_=-_,v=-v,m=-m);let g=1-o;if(m<.9995){let x=Math.acos(m),A=Math.sin(x);g=Math.sin(g*x)/A,o=Math.sin(o*x)/A,l=l*g+d*o,c=c*g+f*o,h=h*g+_*o,u=u*g+v*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+_*o,u=u*g+v*o;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],_=r[a+3];return t[e]=o*_+h*u+l*f-c*d,t[e+1]=l*_+h*d+c*u-o*f,t[e+2]=c*_+h*f+o*d-l*u,t[e+3]=h*_-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"YXZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"ZXY":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"ZYX":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"YZX":this._x=d*h*u+c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u-d*f*_;break;case"XZY":this._x=d*h*u-c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u+d*f*_;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Yc=class Yc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pl.copy(this).projectOnVector(t),this.sub(Pl)}reflect(t){return this.sub(Pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yc.prototype.isVector3=!0;var F=Yc,Pl=new F,Mh=new Yn,Zc=class Zc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],_=n[8],v=s[0],m=s[3],g=s[6],x=s[1],A=s[4],y=s[7],w=s[2],M=s[5],p=s[8];return r[0]=a*v+o*x+l*w,r[3]=a*m+o*A+l*M,r[6]=a*g+o*y+l*p,r[1]=c*v+h*x+u*w,r[4]=c*m+h*A+u*M,r[7]=c*g+h*y+u*p,r[2]=d*v+f*x+_*w,r[5]=d*m+f*A+_*M,r[8]=d*g+f*y+_*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,_=e*u+n*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ll.makeScale(t,e)),this}rotate(t){return Wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ll.makeRotation(-t)),this}translate(t,e){return Wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ll.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Zc.prototype.isMatrix3=!0;var Jt=Zc,Ll=new Jt,Sh=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bh=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Af(){let i={enabled:!0,workingColorSpace:es,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?Ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[es]:{primaries:t,whitePoint:n,transfer:Ar,toXYZ:Sh,fromXYZ:bh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:Sh,fromXYZ:bh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),i}var le=Af();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bs,io=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bs===void 0&&(bs=Er("canvas")),bs.width=t.width,bs.height=t.height;let s=bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Er("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ef=0,Vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Dl(s[a].image)):r.push(Dl(s[a]))}else r=Dl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var Cf=0,Nl=new F,rn=class i extends qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=Ze,a=yi,o=Mn,l=cn,c=i.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=ds(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nl).x}get height(){return this.source.getSize(Nl).y}get depth(){return this.source.getSize(Nl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Li:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Li:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Ac;rn.DEFAULT_ANISOTROPY=1;var Jc=class Jc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=se(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],_=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,y=(f+1)/2,w=(g+1)/2,M=(h+d)/4,p=(u+v)/4,T=(_+m)/4;return A>y&&A>w?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=M/n,r=p/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=T/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=p/r,s=T/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-_)*(m-_)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-_)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jc.prototype.isVector4=!0;var Se=Jc,so=class extends qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends so{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Cr=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ro=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ro=class Ro{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,_,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,_,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,_,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=_,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ro().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),a=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,_=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+_*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=_+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,_=c*h,v=c*u;e[0]=d+v*o,e[4]=_*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,_=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,_=o*h,v=o*u;e[0]=l*h,e[4]=_*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,_=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=_*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+_,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,f=a*c,_=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-_,e[2]=_*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rf,t,If)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ci.crossVectors(n,pn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ci.crossVectors(n,pn)),Ci.normalize(),ga.crossVectors(pn,Ci),s[0]=Ci.x,s[4]=ga.x,s[8]=pn.x,s[1]=Ci.y,s[5]=ga.y,s[9]=pn.y,s[2]=Ci.z,s[6]=ga.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],_=n[2],v=n[6],m=n[10],g=n[14],x=n[3],A=n[7],y=n[11],w=n[15],M=s[0],p=s[4],T=s[8],R=s[12],C=s[1],L=s[5],U=s[9],P=s[13],O=s[2],G=s[6],Y=s[10],B=s[14],J=s[3],W=s[7],Q=s[11],lt=s[15];return r[0]=a*M+o*C+l*O+c*J,r[4]=a*p+o*L+l*G+c*W,r[8]=a*T+o*U+l*Y+c*Q,r[12]=a*R+o*P+l*B+c*lt,r[1]=h*M+u*C+d*O+f*J,r[5]=h*p+u*L+d*G+f*W,r[9]=h*T+u*U+d*Y+f*Q,r[13]=h*R+u*P+d*B+f*lt,r[2]=_*M+v*C+m*O+g*J,r[6]=_*p+v*L+m*G+g*W,r[10]=_*T+v*U+m*Y+g*Q,r[14]=_*R+v*P+m*B+g*lt,r[3]=x*M+A*C+y*O+w*J,r[7]=x*p+A*L+y*G+w*W,r[11]=x*T+A*U+y*Y+w*Q,r[15]=x*R+A*P+y*B+w*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],_=t[3],v=t[7],m=t[11],g=t[15],x=l*f-c*d,A=o*f-c*u,y=o*d-l*u,w=a*f-c*h,M=a*d-l*h,p=a*u-o*h;return e*(v*x-m*A+g*y)-n*(_*x-m*w+g*M)+s*(_*A-v*w+g*p)-r*(_*y-v*M+m*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],_=t[12],v=t[13],m=t[14],g=t[15],x=e*o-n*a,A=e*l-s*a,y=e*c-r*a,w=n*l-s*o,M=n*c-r*o,p=s*c-r*l,T=h*v-u*_,R=h*m-d*_,C=h*g-f*_,L=u*m-d*v,U=u*g-f*v,P=d*g-f*m,O=x*P-A*U+y*L+w*C-M*R+p*T;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/O;return t[0]=(o*P-l*U+c*L)*G,t[1]=(s*U-n*P-r*L)*G,t[2]=(v*p-m*M+g*w)*G,t[3]=(d*M-u*p-f*w)*G,t[4]=(l*C-a*P-c*R)*G,t[5]=(e*P-s*C+r*R)*G,t[6]=(m*y-_*p-g*A)*G,t[7]=(h*p-d*y+f*A)*G,t[8]=(a*U-o*C+c*T)*G,t[9]=(n*C-e*U-r*T)*G,t[10]=(_*M-v*y+g*x)*G,t[11]=(u*y-h*M-f*x)*G,t[12]=(o*R-a*L-l*T)*G,t[13]=(e*L-n*R+s*T)*G,t[14]=(v*A-_*w-m*x)*G,t[15]=(h*w-u*A+d*x)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,_=r*u,v=a*h,m=a*u,g=o*u,x=l*c,A=l*h,y=l*u,w=n.x,M=n.y,p=n.z;return s[0]=(1-(v+g))*w,s[1]=(f+y)*w,s[2]=(_-A)*w,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(d+g))*M,s[6]=(m+x)*M,s[7]=0,s[8]=(_+A)*p,s[9]=(m-x)*p,s[10]=(1-(d+v))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ts.set(s[0],s[1],s[2]).length(),o=Ts.set(s[4],s[5],s[6]).length(),l=Ts.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);let c=1/a,h=1/o,u=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,e.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=wn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),_,v;if(l)_=r/(a-r),v=a*r/(a-r);else if(o===wn)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===zs)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=wn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),_,v;if(l)_=1/(a-r),v=a/(a-r);else if(o===wn)_=-2/(a-r),v=-(a+r)/(a-r);else if(o===zs)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ro.prototype.isMatrix4=!0;var ve=Ro,Ts=new F,Ln=new ve,Rf=new F(0,0,0),If=new F(1,1,1),Ci=new F,ga=new F,pn=new F,Th=new ve,wh=new Yn,di=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Th,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wh.setFromEuler(this),this.setFromQuaternion(wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pf=0,Ah=new F,ws=new Yn,ri=new ve,_a=new F,pr=new F,Lf=new F,Df=new Yn,Eh=new F(1,0,0),Ch=new F(0,1,0),Rh=new F(0,0,1),Ih={type:"added"},Nf={type:"removed"},As={type:"childadded",child:null},Ul={type:"childremoved",child:null},Fl=!0,Ol=!0,nn=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new di,n=new Yn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new Jt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=Fl,this.matrixWorldAutoUpdate=Ol,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(Eh,t)}rotateY(t){return this.rotateOnAxis(Ch,t)}rotateZ(t){return this.rotateOnAxis(Rh,t)}translateOnAxis(t,e){return Ah.copy(t).applyQuaternion(this.quaternion),this.position.add(Ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eh,t)}translateY(t){return this.translateOnAxis(Ch,t)}translateZ(t){return this.translateOnAxis(Rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_a.copy(t):_a.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(pr,_a,this.up):ri.lookAt(_a,pr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(ri),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ih),As.child=t,this.dispatchEvent(As),As.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nf),Ul.child=t,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ih),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,t,Lf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,Df,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ol}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ol=t}};nn.DEFAULT_UP=new F(0,1,0);var Je=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uf={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Uf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Ji={h:0,s:0,l:0};function Bl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=zc(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Bl(a,r,t+1/3),this.g=Bl(a,r,t),this.b=Bl(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=Bu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return le.workingToColorSpace(en.copy(this),t),Math.round(se(en.r*255,0,255))*65536+Math.round(se(en.g*255,0,255))*256+Math.round(se(en.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(en.copy(this),e);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Ge){le.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,s=en.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(Ji),Dn.s===0&&(Dn.h=Ji.h),Ji.s===0&&(Ji.h=Dn.h);let n=Sr(Dn.h,Ji.h,e),s=Sr(Dn.s,Ji.s,e),r=Sr(Dn.l,Ji.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new ee;ee.NAMES=Bu;var fi=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Nn=new F,ai=new F,zl=new F,oi=new F,Es=new F,Cs=new F,Ph=new F,Gl=new F,kl=new F,Vl=new F,Hl=new Se,Wl=new Se,Xl=new Se,Ir=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Nn.subVectors(t,e),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Nn.subVectors(s,e),ai.subVectors(n,e),zl.subVectors(t,e);let a=Nn.dot(Nn),o=Nn.dot(ai),l=Nn.dot(zl),c=ai.dot(ai),h=ai.dot(zl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Hl.setScalar(0),Wl.setScalar(0),Xl.setScalar(0),Hl.fromBufferAttribute(t,e),Wl.fromBufferAttribute(t,n),Xl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Hl,r.x),a.addScaledVector(Wl,r.y),a.addScaledVector(Xl,r.z),a}static isFrontFacing(t,e,n,s){return Nn.subVectors(n,e),ai.subVectors(t,e),Nn.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Nn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Es.subVectors(s,n),Cs.subVectors(r,n),Gl.subVectors(t,n);let l=Es.dot(Gl),c=Cs.dot(Gl);if(l<=0&&c<=0)return e.copy(n);kl.subVectors(t,s);let h=Es.dot(kl),u=Cs.dot(kl);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Es,a);Vl.subVectors(t,r);let f=Es.dot(Vl),_=Cs.dot(Vl);if(_>=0&&f<=_)return e.copy(r);let v=f*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Cs,o);let m=h*_-f*u;if(m<=0&&u-h>=0&&f-_>=0)return Ph.subVectors(r,s),o=(u-h)/(u-h+(f-_)),e.copy(s).addScaledVector(Ph,o);let g=1/(m+v+d);return a=v*g,o=d*g,e.copy(n).addScaledVector(Es,a).addScaledVector(Cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(t.matrixWorld),this.union(xa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(mr),va.subVectors(this.max,mr),Rs.subVectors(t.a,mr),Is.subVectors(t.b,mr),Ps.subVectors(t.c,mr),!ql(Ff,Rs,Is,Ps,va)))return!1;Ri.subVectors(Is,Rs),Ii.subVectors(Ps,Is),$i.subVectors(Rs,Ps);let e=[0,-Ri.z,Ri.y,0,-Ii.z,Ii.y,0,-$i.z,$i.y,Ri.z,0,-Ri.x,Ii.z,0,-Ii.x,$i.z,0,-$i.x,-Ri.y,Ri.x,0,-Ii.y,Ii.x,0,-$i.y,$i.x,0];return ql(e,Rs,Is,Ps,va)?(ya.crossVectors(Ri,Ii),e=[ya.x,ya.y,ya.z],ql(e,Rs,Is,Ps,va)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new F,new F,new F,new F,new F,new F,new F,new F],Un=new F,xa=new Zn,Rs=new F,Is=new F,Ps=new F,Ri=new F,Ii=new F,$i=new F,mr=new F,va=new F,ya=new F,Ki=new F,Ff=[1,0,0,0,1,0,0,0,1];function ql(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ki.fromArray(i,r);let o=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Oe=new F,Ma=new it,Of=0,$e=class extends qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Of++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pu,this.updateRanges=[],this.gpuType=hn,this.version=0,this._normalizationScale=t!==void 0?Gc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ma.fromBufferAttribute(this,e),Ma.applyMatrix3(t),this.setXY(e,Ma.x,Ma.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ou(t,this.array)}};var Ws=class extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xs=class extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qt=class extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bf=new Zn,gr=new F,Yl=new F,pi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gr.subVectors(t,this.center);let e=gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gr.copy(t.center).add(Yl)),this.expandByPoint(gr.copy(t.center).sub(Yl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zf=0,Tn=new ve,Zl=new nn,Ls=new F,mn=new Zn,_r=new Zn,kn=new F,Sa=new F,ba=new F,ye=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lf(t)?Xs:Ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return Zl.lookAt(t),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Sa.addVectors(this.boundingBox.min,mn.min),ba.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Sa),this.boundingBox.expandByPoint(ba)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];_r.setFromBufferAttribute(o),this.morphTargetsRelative?(Sa.addVectors(mn.min,_r.min),ba.addVectors(mn.max,_r.max),mn.expandByPoint(Sa),mn.expandByPoint(ba)):(mn.expandByPoint(_r.min),mn.expandByPoint(_r.max))}mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)kn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(kn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)kn.fromBufferAttribute(o,c),l&&(Ls.fromBufferAttribute(t,c),kn.add(Ls)),s=Math.max(s,n.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new $e(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new F,l[R]=new F;let h=new F,u=new F,d=new F,f=new it,_=new it,v=new it,m=new F,g=new F;function x(R,C,L){c[R]=c[C]=c[L]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,R),_.fromBufferAttribute(r,C),v.fromBufferAttribute(r,L),u.sub(h),d.sub(h),_.sub(f),v.sub(f);let U=1/(_.x*v.y-v.x*_.y);isFinite(U)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-_.y).multiplyScalar(U),g.copy(d).multiplyScalar(_.x).addScaledVector(u,-v.x).multiplyScalar(U),o[R].add(m),o[C].add(m),o[L].add(m),l[R].add(g),l[C].add(g),l[L].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let R=0,C=A.length;R<C;++R){let L=A[R],U=L.start,P=L.count;for(let O=U,G=Math.min(t.count,U+P);O<G;O+=3)x(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let y=new F,w=new F,M=new F,p=new F;function T(R){M.fromBufferAttribute(s,R),p.copy(M);let C=o[R];y.copy(C),y.sub(M.multiplyScalar(M.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(p.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(p,y).normalize()),w.crossVectors(p,C);let U=w.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,U)}for(let R=0,C=n.count;R<C;++R)c[R]&&T(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let _=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)kn.fromBufferAttribute(t,e),kn.normalize(),t.setXYZ(e,kn.x,kn.y,kn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,_=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)d[_++]=c[f++]}return new $e(d,h,u)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Jl=new F,Gf=new F,kf=new Jt,Fn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Jl.subVectors(n,e).cross(Gf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Jl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||kf.getNormalMatrix(t),s=this.coplanarPoint(Jl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Vf=0,mi=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=Qs,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=xc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ya,this.stencilZFail=Ya,this.stencilZPass=Ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ci=new F,$l=new F,Ta=new F,wa=new F,Pr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$l.copy(t).add(e).multiplyScalar(.5),Ta.copy(e).sub(t).normalize(),wa.copy(this.origin).sub($l);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ta),o=wa.dot(this.direction),l=-wa.dot(Ta),c=wa.lengthSq(),h=Math.abs(1-a*a),u,d,f,_;if(h>0)if(u=a*l-o,d=a*o-l,_=r*h,u>=0)if(d>=-_)if(d<=_){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($l).addScaledVector(Ta,d),f}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,_=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,x=n.y-a.y,A=n.z-a.z,y=Math.abs(l),w=Math.abs(c),M=Math.abs(h),p,T,R,C,L,U,P,O,G,Y,B,J;if(y>=w&&y>=M?(R=l,U=u,G=_,J=g,l>=0?(p=c,T=h,C=d,L=f,P=v,O=m,Y=x,B=A):(p=h,T=c,C=f,L=d,P=m,O=v,Y=A,B=x)):w>=M?(R=c,U=d,G=v,J=x,c>=0?(p=h,T=l,C=f,L=u,P=m,O=_,Y=A,B=g):(p=l,T=h,C=u,L=f,P=_,O=m,Y=g,B=A)):(R=h,U=f,G=m,J=A,h>=0?(p=l,T=c,C=u,L=d,P=_,O=v,Y=g,B=x):(p=c,T=l,C=d,L=u,P=v,O=_,Y=x,B=g)),R===0)return null;let W=p/R,Q=T/R,lt=1/R,vt=C-W*U,Ot=L-Q*U,Z=P-W*G,ut=O-Q*G,Ct=Y-W*J,Ft=B-Q*J,yt=Ct*ut-Ft*Z,Dt=vt*Ft-Ot*Ct,de=Z*Ot-ut*vt;if(s){if(yt<0||Dt<0||de<0)return null}else if((yt<0||Dt<0||de<0)&&(yt>0||Dt>0||de>0))return null;let Ut=yt+Dt+de;if(Ut===0)return null;let te=lt*(yt*U+Dt*G+de*J);return(Ut>0?te<0:te>0)?null:this.at(te/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gi=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lh=new ve,Qi=new Pr,Aa=new pi,Dh=new F,Ea=new F,Ca=new F,Ra=new F,Nh=new F,Uh=new F,Fh=new F,Ia=new it,Pa=new it,La=new it,Kl=new Se,Da=new Se,Oh=new F,Na=new F,Le=class extends nn{constructor(t=new ye,e=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Da.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Kl.fromBufferAttribute(a[c],e),o?Da.addScaledVector(Kl,u):Da.addScaledVector(Kl.sub(n),u))}n.add(Da)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(r),Qi.copy(t.ray).recast(t.near),!(Aa.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(Aa,Dh)===null||Qi.origin.distanceToSquared(Dh)>(t.far-t.near)**2))&&(Lh.copy(r).invert(),Qi.copy(t.ray).applyMatrix4(Lh),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=d.length;_<v;_++){let m=d[_],g=a[m.materialIndex],x=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,w=A;y<w;y+=3){let M=o.getX(y),p=o.getX(y+1),T=o.getX(y+2);s=Ua(this,g,t,n,c,h,u,M,p,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=_,g=v;m<g;m+=3){let x=o.getX(m),A=o.getX(m+1),y=o.getX(m+2);s=Ua(this,a,t,n,c,h,u,x,A,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=d.length;_<v;_++){let m=d[_],g=a[m.materialIndex],x=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,w=A;y<w;y+=3){let M=y,p=y+1,T=y+2;s=Ua(this,g,t,n,c,h,u,M,p,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=_,g=v;m<g;m+=3){let x=m,A=m+1,y=m+2;s=Ua(this,a,t,n,c,h,u,x,A,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Hf(i,t,e,n,s,r,a,o){let l;if(t.side===Ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Hi,o),l===null)return null;Na.copy(o),Na.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Na);return c<e.near||c>e.far?null:{distance:c,point:Na.clone(),object:i}}function Ua(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ea),i.getVertexAttribute("position",l,Ca),i.getVertexAttribute("position",c,Ra);let h=Hf(i,t,e,n,Ea,Ca,Ra,Oh);if(h){let u=new F;Ir.getBarycoord(Oh,Ea,Ca,Ra,u),s&&(i.getVertexAttribute("uv",o,Ia),i.getVertexAttribute("uv",l,Pa),i.getVertexAttribute("uv",c,La),h.uv=new it().addScaledVector(Ia,u.x).addScaledVector(Pa,u.y).addScaledVector(La,u.z)),r&&(i.getVertexAttribute("uv1",o,Ia),i.getVertexAttribute("uv1",l,Pa),i.getVertexAttribute("uv1",c,La),h.uv1=new it().addScaledVector(Ia,u.x).addScaledVector(Pa,u.y).addScaledVector(La,u.z)),a&&(i.getVertexAttribute("normal",o,Nh),i.getVertexAttribute("normal",l,Uh),i.getVertexAttribute("normal",c,Fh),h.normal=new F().addScaledVector(Nh,u.x).addScaledVector(Uh,u.y).addScaledVector(Fh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Ir.getNormal(Ea,Ca,Ra,d.normal),h.face=d,h.barycoord=u}return h}var Di=class extends rn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ie,h=Ie,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qs=class extends $e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ds=new ve,Bh=new ve,Fa=[],zh=new Zn,Wf=new ve,xr=new Le,vr=new pi,Lr=class extends Le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),zh.copy(t.boundingBox).applyMatrix4(Ds),this.boundingBox.union(zh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),vr.copy(t.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(n),t.ray.intersectsSphere(vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),Bh.multiplyMatrices(n,Ds),xr.matrixWorld=Bh,xr.raycast(t,Fa);for(let a=0,o=Fa.length;a<o;a++){let l=Fa[a];l.instanceId=r,l.object=this,e.push(l)}Fa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Di(new Float32Array(s*this.count),s,this.count,Fo,hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ji=new pi,Xf=new it(.5,.5),Oa=new F,Ni=class{constructor(t=new Fn,e=new Fn,n=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],_=r[8],v=r[9],m=r[10],g=r[11],x=r[12],A=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,g-_,w-x).normalize(),s[1].setComponents(c+a,f+h,g+_,w+x).normalize(),s[2].setComponents(c+o,f+u,g+v,w+A).normalize(),s[3].setComponents(c-o,f-u,g-v,w-A).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,g-m,w-y).normalize();else if(s[4].setComponents(c-l,f-d,g-m,w-y).normalize(),e===wn)s[5].setComponents(c+l,f+d,g+m,w+y).normalize();else if(e===zs)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){ji.center.set(0,0,0);let e=Xf.distanceTo(t.center);return ji.radius=.7071067811865476+e,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Oa.x=s.normal.x>0?t.max.x:t.min.x,Oa.y=s.normal.y>0?t.max.y:t.min.y,Oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gh=new ve,ao=class i{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ni),n[s].setFromProjectionMatrix(Gh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ni),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ys=class extends mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},kh=new ve,ac=new Pr,Ba=new pi,za=new F,Dr=class extends nn{constructor(t=new ye,e=new Ys){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(s),Ba.radius+=r,t.ray.intersectsSphere(Ba)===!1)return;kh.copy(s).invert(),ac.copy(t.ray).applyMatrix4(kh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let _=d,v=f;_<v;_++){let m=c.getX(_);za.fromBufferAttribute(u,m),Vh(za,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let _=d,v=f;_<v;_++)za.fromBufferAttribute(u,_),Vh(za,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vh(i,t,e,n,s,r,a){let o=ac.distanceSqToPoint(i);if(o<e){let l=new F;ac.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Nr=class extends rn{constructor(t=[],e=vi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ui=class extends rn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends rn{constructor(t,e,n=On,s,r,a,o=Ie,l=Ie,c,h=Xn,u=1){if(h!==Xn&&h!==Kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ur=class extends _i{constructor(t,e=On,n=vi,s,r,a=Ie,o=Ie,l,c=Xn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fr=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_n=class i extends ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function _(v,m,g,x,A,y,w,M,p,T,R){let C=y/p,L=w/T,U=y/2,P=w/2,O=M/2,G=p+1,Y=T+1,B=0,J=0,W=new F;for(let Q=0;Q<Y;Q++){let lt=Q*L-P;for(let vt=0;vt<G;vt++){let Ot=vt*C-U;W[v]=Ot*x,W[m]=lt*A,W[g]=O,c.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[g]=M>0?1:-1,h.push(W.x,W.y,W.z),u.push(vt/p),u.push(1-Q/T),B+=1}}for(let Q=0;Q<T;Q++)for(let lt=0;lt<p;lt++){let vt=d+lt+G*Q,Ot=d+lt+G*(Q+1),Z=d+(lt+1)+G*(Q+1),ut=d+(lt+1)+G*Q;l.push(vt,Ot,ut),l.push(Ot,Z,ut),J+=6}o.addGroup(f,J,R),f+=J,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Or=class i extends ye{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,_=n*2+r,v=s+1,m=new F,g=new F;for(let x=0;x<=_;x++){let A=0,y=0,w=0,M=0;if(x<=n){let R=x/n,C=R*Math.PI/2;y=-h-t*Math.cos(C),w=t*Math.sin(C),M=-t*Math.cos(C),A=R*u}else if(x<=n+r){let R=(x-n)/r;y=-h+R*e,w=t,M=0,A=u+R*d}else{let R=(x-n-r)/n,C=R*Math.PI/2;y=h+t*Math.sin(C),w=t*Math.cos(C),M=t*Math.sin(C),A=u+d+R*u}let p=Math.max(0,Math.min(1,A/f)),T=0;x===0?T=-.5/s:x===_&&(T=.5/s);for(let R=0;R<=s;R++){let C=R/s,L=C*Math.PI*2,U=Math.sin(L),P=Math.cos(L);g.x=-w*P,g.y=y,g.z=w*U,o.push(g.x,g.y,g.z),m.set(-w*P,M,w*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+T,p)}if(x>0){let R=(x-1)*v;for(let C=0;C<s;C++){let L=R+C,U=R+C+1,P=x*v+C,O=x*v+C+1;a.push(L,U,P),a.push(U,O,P)}}}this.setIndex(a),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ns=class i extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new it;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(o,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Fi=class i extends ye{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],_=0,v=[],m=n/2,g=0;x(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(f,2));function x(){let y=new F,w=new F,M=0,p=(e-t)/n;for(let T=0;T<=r;T++){let R=[],C=T/r,L=C*(e-t)+t;for(let U=0;U<=s;U++){let P=U/s,O=P*l+o,G=Math.sin(O),Y=Math.cos(O);w.x=L*G,w.y=-C*n+m,w.z=L*Y,u.push(w.x,w.y,w.z),y.set(G,p,Y).normalize(),d.push(y.x,y.y,y.z),f.push(P,1-C),R.push(_++)}v.push(R)}for(let T=0;T<s;T++)for(let R=0;R<r;R++){let C=v[R][T],L=v[R+1][T],U=v[R+1][T+1],P=v[R][T+1];(t>0||R!==0)&&(h.push(C,L,P),M+=3),(e>0||R!==r-1)&&(h.push(L,U,P),M+=3)}c.addGroup(g,M,0),g+=M}function A(y){let w=_,M=new it,p=new F,T=0,R=y===!0?t:e,C=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),_++;let L=_;for(let U=0;U<=s;U++){let O=U/s*l+o,G=Math.cos(O),Y=Math.sin(O);p.x=R*Y,p.y=m*C,p.z=R*G,u.push(p.x,p.y,p.z),d.push(0,C,0),M.x=G*.5+.5,M.y=Y*.5*C+.5,f.push(M.x,M.y),_++}for(let U=0;U<s;U++){let P=w+U,O=L+U;y===!0?h.push(O,O+1,P):h.push(O+1,O,P),T+=3}c.addGroup(g,T,y===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new it:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new ve;for(let f=0;f<=t;f++){let _=f/t;s[f]=this.getTangentAt(_,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(se(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(se(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Zs=class extends xn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new it){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},oo=class extends Zs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function kc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Hh=new F,Wh=new F,Ql=new kc,jl=new kc,tc=new kc,Oi=class extends xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Wh.subVectors(s[0],s[1]).add(s[0]),c=Wh);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Hh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),_<1e-4&&(_=v),m<1e-4&&(m=v),Ql.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,_,v,m),jl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,_,v,m),tc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,_,v,m)}else this.curveType==="catmullrom"&&(Ql.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),jl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),tc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ql.calc(l),jl.calc(l),tc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function qf(i,t){let e=1-i;return e*e*t}function Yf(i,t){return 2*(1-i)*i*t}function Zf(i,t){return i*i*t}function br(i,t,e,n){return qf(i,t)+Yf(i,e)+Zf(i,n)}function Jf(i,t){let e=1-i;return e*e*e*t}function $f(i,t){let e=1-i;return 3*e*e*i*t}function Kf(i,t){return 3*(1-i)*i*i*t}function Qf(i,t){return i*i*i*t}function Tr(i,t,e,n,s){return Jf(i,t)+$f(i,e)+Kf(i,n)+Qf(i,s)}var Bi=class extends xn{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Tr(t,s.x,r.x,a.x,o.x),Tr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lo=class extends xn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Tr(t,s.x,r.x,a.x,o.x),Tr(t,s.y,r.y,a.y,o.y),Tr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Br=class extends xn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends xn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends xn{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(br(t,s.x,r.x,a.x),br(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gr=class extends xn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(br(t,s.x,r.x,a.x),br(t,s.y,r.y,a.y),br(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kr=class extends xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Xh(o,l.x,c.x,h.x,u.x),Xh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this}},ho=Object.freeze({__proto__:null,ArcCurve:oo,CatmullRomCurve3:Oi,CubicBezierCurve:Bi,CubicBezierCurve3:lo,EllipseCurve:Zs,LineCurve:Br,LineCurve3:co,QuadraticBezierCurve:zr,QuadraticBezierCurve3:Gr,SplineCurve:kr}),uo=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ho[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ho[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},vn=class extends uo{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Br(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new zr(this.currentPoint.clone(),new it(t,e),new it(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Bi(this.currentPoint.clone(),new it(t,e),new it(n,s),new it(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new kr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Zs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ln=class extends vn{constructor(t){super(t),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new vn().fromJSON(s))}return this}};function jf(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=zu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=sp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=i[d],_=i[d+1];f<o&&(o=f),_<l&&(l=_),f>h&&(h=f),_>u&&(u=_)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Vr(r,a,e,o,l,c,0),a}function zu(i,t,e,n,s){let r;if(s===mp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=qh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=qh(a/n|0,i[a],i[a+1],r);return r&&Js(r,r.next)&&(Wr(r),r=r.next),r}function is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Js(e,e.next)||Re(e.prev,e,e.next)===0)){if(Wr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&cp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ep(i,n,s,r):tp(i)){t.push(l.i,i.i,c.i),Wr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=np(is(i),t),Vr(i,t,e,n,s,r,2)):a===2&&ip(i,t,e,n,s,r):Vr(is(i),t,e,n,s,r,1);break}}}function tp(i){let t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=d&&_.y>=u&&_.y<=f&&yr(s,o,r,l,a,c,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function ep(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Re(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),_=Math.min(h,u,d),v=Math.max(o,l,c),m=Math.max(h,u,d),g=oc(f,_,t,e,n),x=oc(v,m,t,e,n),A=i.prevZ,y=i.nextZ;for(;A&&A.z>=g&&y&&y.z<=x;){if(A.x>=f&&A.x<=v&&A.y>=_&&A.y<=m&&A!==s&&A!==a&&yr(o,h,l,u,c,d,A.x,A.y)&&Re(A.prev,A,A.next)>=0||(A=A.prevZ,y.x>=f&&y.x<=v&&y.y>=_&&y.y<=m&&y!==s&&y!==a&&yr(o,h,l,u,c,d,y.x,y.y)&&Re(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;A&&A.z>=g;){if(A.x>=f&&A.x<=v&&A.y>=_&&A.y<=m&&A!==s&&A!==a&&yr(o,h,l,u,c,d,A.x,A.y)&&Re(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=_&&y.y<=m&&y!==s&&y!==a&&yr(o,h,l,u,c,d,y.x,y.y)&&Re(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function np(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Js(n,s)&&ku(n,e,e.next,s)&&Hr(n,s)&&Hr(s,n)&&(t.push(n.i,e.i,s.i),Wr(e),Wr(e.next),e=i=s),e=e.next}while(e!==i);return is(e)}function ip(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&dp(a,o)){let l=Vu(a,o);a=is(a,a.next),l=is(l,l.next),Vr(a,t,e,n,s,r,0),Vr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function sp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=zu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(up(c))}s.sort(rp);for(let r=0;r<s.length;r++)e=ap(s[r],e);return e}function rp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ap(i,t){let e=op(i,t);if(!e)return t;let n=Vu(e,i);return is(n,n.next),is(e,e.next)}function op(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Js(i,e))return e;do{if(Js(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Gu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Hr(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&lp(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function lp(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function cp(i,t,e,n){let s=i;do s.z===0&&(s.z=oc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hp(s)}function hp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function oc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function up(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Gu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function yr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Gu(i,t,e,n,s,r,a,o)}function dp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!fp(i,t)&&(Hr(i,t)&&Hr(t,i)&&pp(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||Js(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Js(i,t){return i.x===t.x&&i.y===t.y}function ku(i,t,e,n){let s=ka(Re(i,t,e)),r=ka(Re(i,t,n)),a=ka(Re(e,n,i)),o=ka(Re(e,n,t));return!!(s!==r&&a!==o||s===0&&Ga(i,e,t)||r===0&&Ga(i,n,t)||a===0&&Ga(e,i,n)||o===0&&Ga(e,t,n))}function Ga(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ka(i){return i>0?1:i<0?-1:0}function fp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ku(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Hr(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function pp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Vu(i,t){let e=lc(i.i,i.x,i.y),n=lc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function qh(i,t,e,n){let s=lc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var cc=class{static triangulate(t,e,n=2){return jf(t,e,n)}},ts=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Yh(t),Zh(n,t);let a=t.length;e.forEach(Yh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Zh(n,e[l]);let o=cc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Yh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Zh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ss=class i extends ye{constructor(t=new ln([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new qt(s,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:gp,A,y=!1,w,M,p,T;if(g){A=g.getSpacedPoints(h),y=!0,d=!1;let z=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,z),M=new F,p=new F,T=new F}d||(m=0,f=0,_=0,v=0);let R=o.extractPoints(c),C=R.shape,L=R.holes;!ts.isClockWise(C)&&(C=C.reverse());for(let z=0,pt=L.length;z<pt;z++){let ct=L[z];ts.isClockWise(ct)&&(L[z]=ct.reverse())}function P(z){let ct=10000000000000001e-36,Et=z[0];for(let _t=1;_t<=z.length;_t++){let Zt=_t%z.length,Nt=z[Zt],Qt=Nt.x-Et.x,re=Nt.y-Et.y,jt=Qt*Qt+re*re,D=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(Et.x),Math.abs(Et.y)),Pe=ct*D*D;if(jt<=Pe){z.splice(Zt,1),_t--;continue}Et=Nt}}P(C),L.forEach(P);let O=L.length,G=C;for(let z=0;z<O;z++){let pt=L[z];C=C.concat(pt)}function Y(z,pt,ct){return pt||Xt("ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(pt,ct)}let B=C.length;function J(z,pt,ct){let Et,_t,Zt,Nt=z.x-pt.x,Qt=z.y-pt.y,re=ct.x-z.x,jt=ct.y-z.y,D=Nt*Nt+Qt*Qt,Pe=Nt*jt-Qt*re;if(Math.abs(Pe)>Number.EPSILON){let $t=Math.sqrt(D),_e=Math.sqrt(re*re+jt*jt),at=pt.x-Qt/$t,Ee=pt.y+Nt/$t,Bt=ct.x-jt/_e,zt=ct.y+re/_e,E=((Bt-at)*jt-(zt-Ee)*re)/(Nt*jt-Qt*re);Et=at+Nt*E-z.x,_t=Ee+Qt*E-z.y;let S=Et*Et+_t*_t;if(S<=2)return new it(Et,_t);Zt=Math.sqrt(S/2)}else{let $t=!1;Nt>Number.EPSILON?re>Number.EPSILON&&($t=!0):Nt<-Number.EPSILON?re<-Number.EPSILON&&($t=!0):Math.sign(Qt)===Math.sign(jt)&&($t=!0),$t?(Et=-Qt,_t=Nt,Zt=Math.sqrt(D)):(Et=Nt,_t=Qt,Zt=Math.sqrt(D/2))}return new it(Et/Zt,_t/Zt)}let W=[];for(let z=0,pt=G.length,ct=pt-1,Et=z+1;z<pt;z++,ct++,Et++)ct===pt&&(ct=0),Et===pt&&(Et=0),W[z]=J(G[z],G[ct],G[Et]);let Q=[],lt,vt=W.concat();for(let z=0,pt=O;z<pt;z++){let ct=L[z];lt=[];for(let Et=0,_t=ct.length,Zt=_t-1,Nt=Et+1;Et<_t;Et++,Zt++,Nt++)Zt===_t&&(Zt=0),Nt===_t&&(Nt=0),lt[Et]=J(ct[Et],ct[Zt],ct[Nt]);Q.push(lt),vt=vt.concat(lt)}let Ot;if(m===0)Ot=ts.triangulateShape(G,L);else{let z=[],pt=[];for(let ct=0;ct<m;ct++){let Et=ct/m,_t=f*Math.cos(Et*Math.PI/2),Zt=_*Math.sin(Et*Math.PI/2)+v;for(let Nt=0,Qt=G.length;Nt<Qt;Nt++){let re=Y(G[Nt],W[Nt],Zt);Dt(re.x,re.y,-_t),Et===0&&z.push(re)}for(let Nt=0,Qt=O;Nt<Qt;Nt++){let re=L[Nt];lt=Q[Nt];let jt=[];for(let D=0,Pe=re.length;D<Pe;D++){let $t=Y(re[D],lt[D],Zt);Dt($t.x,$t.y,-_t),Et===0&&jt.push($t)}Et===0&&pt.push(jt)}}Ot=ts.triangulateShape(z,pt)}let Z=Ot.length,ut=_+v;for(let z=0;z<B;z++){let pt=d?Y(C[z],vt[z],ut):C[z];y?(p.copy(w.normals[0]).multiplyScalar(pt.x),M.copy(w.binormals[0]).multiplyScalar(pt.y),T.copy(A[0]).add(p).add(M),Dt(T.x,T.y,T.z)):Dt(pt.x,pt.y,0)}for(let z=1;z<=h;z++)for(let pt=0;pt<B;pt++){let ct=d?Y(C[pt],vt[pt],ut):C[pt];y?(p.copy(w.normals[z]).multiplyScalar(ct.x),M.copy(w.binormals[z]).multiplyScalar(ct.y),T.copy(A[z]).add(p).add(M),Dt(T.x,T.y,T.z)):Dt(ct.x,ct.y,u/h*z)}for(let z=m-1;z>=0;z--){let pt=z/m,ct=f*Math.cos(pt*Math.PI/2),Et=_*Math.sin(pt*Math.PI/2)+v;for(let _t=0,Zt=G.length;_t<Zt;_t++){let Nt=Y(G[_t],W[_t],Et);Dt(Nt.x,Nt.y,u+ct)}for(let _t=0,Zt=L.length;_t<Zt;_t++){let Nt=L[_t];lt=Q[_t];for(let Qt=0,re=Nt.length;Qt<re;Qt++){let jt=Y(Nt[Qt],lt[Qt],Et);y?Dt(jt.x,jt.y+A[h-1].y,A[h-1].x+ct):Dt(jt.x,jt.y,u+ct)}}}Ct(),Ft();function Ct(){let z=s.length/3;if(d){let pt=0,ct=B*pt;for(let Et=0;Et<Z;Et++){let _t=Ot[Et];de(_t[2]+ct,_t[1]+ct,_t[0]+ct)}pt=h+m*2,ct=B*pt;for(let Et=0;Et<Z;Et++){let _t=Ot[Et];de(_t[0]+ct,_t[1]+ct,_t[2]+ct)}}else{for(let pt=0;pt<Z;pt++){let ct=Ot[pt];de(ct[2],ct[1],ct[0])}for(let pt=0;pt<Z;pt++){let ct=Ot[pt];de(ct[0]+B*h,ct[1]+B*h,ct[2]+B*h)}}n.addGroup(z,s.length/3-z,0)}function Ft(){let z=s.length/3,pt=0;yt(G,pt),pt+=G.length;for(let ct=0,Et=L.length;ct<Et;ct++){let _t=L[ct];yt(_t,pt),pt+=_t.length}n.addGroup(z,s.length/3-z,1)}function yt(z,pt){let ct=z.length;for(;--ct>=0;){let Et=ct,_t=ct-1;_t<0&&(_t=z.length-1);for(let Zt=0,Nt=h+m*2;Zt<Nt;Zt++){let Qt=B*Zt,re=B*(Zt+1),jt=pt+Et+Qt,D=pt+_t+Qt,Pe=pt+_t+re,$t=pt+Et+re;Ut(jt,D,Pe,$t)}}}function Dt(z,pt,ct){l.push(z),l.push(pt),l.push(ct)}function de(z,pt,ct){te(z),te(pt),te(ct);let Et=s.length/3,_t=x.generateTopUV(n,s,Et-3,Et-2,Et-1);Yt(_t[0]),Yt(_t[1]),Yt(_t[2])}function Ut(z,pt,ct,Et){te(z),te(pt),te(Et),te(pt),te(ct),te(Et);let _t=s.length/3,Zt=x.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);Yt(Zt[0]),Yt(Zt[1]),Yt(Zt[3]),Yt(Zt[1]),Yt(Zt[2]),Yt(Zt[3])}function te(z){s.push(l[z*3+0]),s.push(l[z*3+1]),s.push(l[z*3+2])}function Yt(z){r.push(z.x),r.push(z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return _p(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ho[s.type]().fromJSON(s)),new i(n,t.options)}},gp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new it(r,a),new it(o,l),new it(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],_=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new it(a,1-l),new it(c,1-u),new it(d,1-_),new it(v,1-g)]:[new it(o,1-l),new it(h,1-u),new it(f,1-_),new it(m,1-g)]}};function _p(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Xr=class i extends ye{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=se(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new F,d=new it,f=new F,_=new F,v=new F,m=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-m,f.z=g*0,_.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(_)}for(let x=0;x<=e;x++){let A=n+x*h*s,y=Math.sin(A),w=Math.cos(A);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*y,u.y=t[M].y,u.z=t[M].x*w,a.push(u.x,u.y,u.z),d.x=x/e,d.y=M/(t.length-1),o.push(d.x,d.y);let p=l[3*M+0]*y,T=l[3*M+1],R=l[3*M+0]*w;c.push(p,T,R)}}for(let x=0;x<e;x++)for(let A=0;A<t.length-1;A++){let y=A+x*t.length,w=y,M=y+t.length,p=y+t.length+1,T=y+1;r.push(w,M,T),r.push(p,T,M)}this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("uv",new qt(o,2)),this.setAttribute("normal",new qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var xi=class i extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],_=[],v=[],m=[];for(let g=0;g<h;g++){let x=g*d-a;for(let A=0;A<c;A++){let y=A*u-r;_.push(y,-x,0),v.push(0,0,1),m.push(A/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let A=x+c*g,y=x+c*(g+1),w=x+1+c*(g+1),M=x+1+c*g;f.push(A,y,M),f.push(y,w,M)}this.setIndex(f),this.setAttribute("position",new qt(_,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var zi=class i extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,d=new F,f=[],_=[],v=[],m=[];for(let g=0;g<=n;g++){let x=[],A=g/n,y=a+A*o,w=t*Math.cos(y),M=Math.sqrt(t*t-w*w),p=0;g===0&&a===0?p=.5/e:g===n&&l===Math.PI&&(p=-.5/e);for(let T=0;T<=e;T++){let R=T/e,C=s+R*r;u.x=-M*Math.cos(C),u.y=w,u.z=M*Math.sin(C),_.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(R+p,1-A),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){let A=h[g][x+1],y=h[g][x],w=h[g+1][x],M=h[g+1][x+1];(g!==0||a>0)&&f.push(A,y,M),(g!==n-1||l<Math.PI)&&f.push(y,w,M)}this.setIndex(f),this.setAttribute("position",new qt(_,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qr=class i extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new F,f=new F,_=new F;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let g=0;g<=s;g++){let x=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),_.subVectors(f,d).normalize(),h.push(_.x,_.y,_.z),u.push(g/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,x=(s+1)*(v-1)+m-1,A=(s+1)*(v-1)+m,y=(s+1)*v+m;l.push(g,x,y),l.push(x,A,y)}this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var rs=class i extends ye{constructor(t=new Gr(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new it,h=new F,u=[],d=[],f=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(f,2));function v(){for(let A=0;A<e;A++)m(A);m(r===!1?e:0),x(),g()}function m(A){h=t.getPointAt(A/e,h);let y=a.normals[A],w=a.binormals[A];for(let M=0;M<=s;M++){let p=M/s*Math.PI*2,T=Math.sin(p),R=-Math.cos(p);l.x=R*y.x+T*w.x,l.y=R*y.y+T*w.y,l.z=R*y.z+T*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let A=1;A<=e;A++)for(let y=1;y<=s;y++){let w=(s+1)*(A-1)+(y-1),M=(s+1)*A+(y-1),p=(s+1)*A+y,T=(s+1)*(A-1)+y;_.push(w,M,T),_.push(M,p,T)}}function x(){for(let A=0;A<=e;A++)for(let y=0;y<=s;y++)c.x=A/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ho[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Jh(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Jh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=fs(i[e]);for(let s in n)t[s]=n[s]}return t}function Jh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Hu={clone:fs,merge:sn},vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vp,this.fragmentShader=yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=xp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new it().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Se().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fo=class extends Jn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ue=class extends mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var po=class extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mo=class extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ns(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Va(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Gi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},go=class extends Gi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ic,endingEnd:ic}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case sc:r=t,o=2*e-n;break;case rc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sc:a=t,l=2*n-e;break;case rc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-e)/(s-e),v=_*_,m=v*_,g=-d*m+2*d*v-d*_,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*_+1,A=(-1-f)*m+(1.5+f)*v+.5*_,y=f*m-f*v;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+x*a[c+w]+A*a[l+w]+y*a[u+w];return r}},_o=class extends Gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},xo=class extends Gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vo=class extends Gi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let _=(n-e)/(s-e),v=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*_;return r}let d=o*2,f=t-1;for(let _=0;_!==o;++_){let v=a[c+_],m=a[l+_],g=f*d+_*2,x=u[g],A=u[g+1],y=t*d+_*2,w=h[y],M=h[y+1],p=Sp(n,e,x,w,s);r[_]=Wu(p,v,A,M,m)}return r}};function Wu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Mp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Sp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Wu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Mp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ns(e,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ns(t.times,Array),values:Ns(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Va(t.settings)&&(n.settings={inTangents:Ns(t.settings.inTangents,Array),outTangents:Ns(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wr:e=this.InterpolantFactoryMethodDiscrete;break;case no:e=this.InterpolantFactoryMethodLinear;break;case qa:e=this.InterpolantFactoryMethodSmooth;break;case nc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return qa;case this.InterpolantFactoryMethodBezier:return nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Va(this.settings)&&($h(this.settings.inTangents,t),$h(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Va(this.settings)&&(Kh(this.settings.inTangents,t),Kh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Xt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&hf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let _=0;_!==n;++_){let v=e[u+_];if(v!==e[d+_]||v!==e[f+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Va(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $h(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Kh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=no;var ki=class extends yn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=wr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};yo.prototype.ValueTypeName="color";var Mo=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Mo.prototype.ValueTypeName="number";var So=class extends Gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Yr=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new So(this.times,this.values,this.getValueSize(),t)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends yn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=wr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};bo.prototype.ValueTypeName="vector";var To=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],_=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xu=new To,wo=class{constructor(t){this.manager=t!==void 0?t:Xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ao=class extends nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var ec=new ve,Qh=new F,jh=new F,Eo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qh),jh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ec.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ec,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===zs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ha=new F,Wa=new Yn,Vn=new F,Zr=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ha,Wa,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Wa,Vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ha,Wa,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Wa,Vn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Pi=new F,tu=new it,eu=new it,ke=class extends Zr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,tu,eu),e.subVectors(eu,tu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Jr=class extends Zr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hc=class extends Eo{constructor(){super(new Jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends Ao{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new hc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Us=-90,Fs=1,$s=class extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ke(Us,Fs,t,e);s.layers=this.layers,this.add(s);let r=new ke(Us,Fs,t,e);r.layers=this.layers,this.add(r);let a=new ke(Us,Fs,t,e);a.layers=this.layers,this.add(a);let o=new ke(Us,Fs,t,e);o.layers=this.layers,this.add(o);let l=new ke(Us,Fs,t,e);l.layers=this.layers,this.add(l);let c=new ke(Us,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Co=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Hc="\\[\\]\\.:\\/",bp=new RegExp("["+Hc+"]","g"),Wc="[^"+Hc+"]",Tp="[^"+Hc.replace("\\.","")+"]",wp=/((?:WC+[\/:])*)/.source.replace("WC",Wc),Ap=/(WCOD+)?/.source.replace("WCOD",Tp),Ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc),Cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc),Rp=new RegExp("^"+wp+Ap+Ep+Cp+"$"),Ip=["material","materials","bones","map"],Xa=["__proto__","constructor","prototype"],uc=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bp,"")}static parseTrackName(t){let e=Rp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ip.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Xa.includes(n)||Xa.includes(e.objectIndex)||Xa.includes(s)||Xa.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=uc;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hx=new Float32Array(1);var $c=class $c{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};$c.prototype.isMatrix2=!0;var dc=$c;var hi=Pp();function Pp(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Lp(i){Math.abs(i)>65504&&Vt("DataUtils.toHalfFloat(): Value out of range."),i=se(i,-65504,65504),hi.floatView[0]=i;let t=hi.uint32View[0],e=t>>23&511;return hi.baseTable[e]+((t&8388607)>>hi.shiftTable[e])}function Dp(i){let t=i>>10;return hi.uint32View[0]=hi.mantissaTable[hi.offsetTable[t]+(i&1023)]+hi.exponentTable[t],hi.floatView[0]}var $r=class{static toHalfFloat(t){return Lp(t)}static fromHalfFloat(t){return Dp(t)}};function Xc(i,t,e,n){let s=Np(n);switch(e){case Lc:return i*t;case Fo:return i*t/s.components*s.byteLength;case Oo:return i*t/s.components*s.byteLength;case Xi:return i*t*2/s.components*s.byteLength;case Bo:return i*t*2/s.components*s.byteLength;case Dc:return i*t*3/s.components*s.byteLength;case Mn:return i*t*4/s.components*s.byteLength;case zo:return i*t*4/s.components*s.byteLength;case jr:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:case Ho:return Math.max(i,16)*Math.max(t,8)/4;case Go:case Vo:return Math.max(i,8)*Math.max(t,8)/2;case Wo:case Xo:case Yo:case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:case ia:case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case hl:case ul:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fl:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case sa:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Np(i){switch(i){case cn:case Cc:return{byteLength:1,components:1};case tr:case Rc:case un:return{byteLength:2,components:1};case No:case Uo:return{byteLength:2,components:4};case On:case Do:case hn:return{byteLength:4,components:1};case Ic:case Pc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function fd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function kp(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let _=1;_<d.length;_++){let v=d[f],m=d[_];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,d[f]=m)}d.length=f+1;for(let _=0,v=d.length;_<v;_++){let m=d[_];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hp=`#ifdef USE_ALPHAHASH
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
#endif`,Wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yp=`#ifdef USE_ALPHATEST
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
#endif`,Jp=`#ifdef USE_AOMAP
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
#endif`,Kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,em=`#ifdef USE_IRIDESCENCE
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
#endif`,nm=`#ifdef USE_BUMPMAP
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,um=`#define PI 3.141592653589793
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
} // validated`,dm=`vec3 transformedNormal = objectNormal;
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
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_m="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Em=`#ifdef USE_FOG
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
}`,Rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lm=`uniform bool receiveShadow;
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
#endif`,Nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
}`,Gm=`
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
#endif`,km=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jm=`#ifdef USE_MAP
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
#endif`,Km=`#if defined( USE_POINTS_UV )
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
#endif`,jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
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
#endif`,ng=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`#ifdef USE_MORPHTARGETS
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
#endif`,sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hg=`#ifdef USE_NORMALMAP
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
#endif`,ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ag=`float getShadowMask() {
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
}`,Eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vg=`uniform sampler2D t2D;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform float backgroundBlurriness;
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`#include <common>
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
}`,Zg=`#if DEPTH_PACKING == 3200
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
}`,Jg=`#define DISTANCE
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
}`,$g=`#define DISTANCE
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`uniform float scale;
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#define LAMBERT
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
}`,s0=`#define LAMBERT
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
}`,r0=`#define MATCAP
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
}`,a0=`#define MATCAP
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
}`,o0=`#define NORMAL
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
}`,l0=`#define NORMAL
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
}`,c0=`#define PHONG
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
}`,h0=`#define PHONG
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
}`,u0=`#define STANDARD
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
}`,d0=`#define STANDARD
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
}`,f0=`#define TOON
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
}`,p0=`#define TOON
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
}`,m0=`uniform float size;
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
}`,g0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,x0=`uniform vec3 color;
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
}`,v0=`uniform float rotation;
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
}`,y0=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Vp,alphahash_pars_fragment:Hp,alphamap_fragment:Wp,alphamap_pars_fragment:Xp,alphatest_fragment:qp,alphatest_pars_fragment:Yp,aomap_fragment:Zp,aomap_pars_fragment:Jp,batching_pars_vertex:$p,batching_vertex:Kp,begin_vertex:Qp,beginnormal_vertex:jp,bsdfs:tm,iridescence_fragment:em,bumpmap_pars_fragment:nm,clipping_planes_fragment:im,clipping_planes_pars_fragment:sm,clipping_planes_pars_vertex:rm,clipping_planes_vertex:am,color_fragment:om,color_pars_fragment:lm,color_pars_vertex:cm,color_vertex:hm,common:um,defaultnormal_vertex:dm,displacementmap_pars_vertex:fm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:gm,colorspace_fragment:_m,colorspace_pars_fragment:xm,envmap_fragment:vm,envmap_common_pars_fragment:ym,envmap_pars_fragment:Mm,envmap_pars_vertex:Sm,envmap_physical_pars_fragment:Dm,envmap_vertex:bm,fog_vertex:Tm,fog_pars_vertex:wm,fog_fragment:Am,fog_pars_fragment:Em,gradientmap_pars_fragment:Cm,lightmap_pars_fragment:Rm,lights_lambert_fragment:Im,lights_lambert_pars_fragment:Pm,lights_pars_begin:Lm,lights_toon_fragment:Nm,lights_toon_pars_fragment:Um,lights_phong_fragment:Fm,lights_phong_pars_fragment:Om,lights_physical_fragment:Bm,lights_physical_pars_fragment:zm,lights_fragment_begin:Gm,lights_fragment_maps:km,lights_fragment_end:Vm,lightprobes_pars_fragment:Hm,logdepthbuf_fragment:Wm,logdepthbuf_pars_fragment:Xm,logdepthbuf_pars_vertex:qm,logdepthbuf_vertex:Ym,map_fragment:Zm,map_pars_fragment:Jm,map_particle_fragment:$m,map_particle_pars_fragment:Km,metalnessmap_fragment:Qm,metalnessmap_pars_fragment:jm,morphinstance_vertex:tg,morphcolor_vertex:eg,morphnormal_vertex:ng,morphtarget_pars_vertex:ig,morphtarget_vertex:sg,normal_fragment_begin:rg,normal_fragment_maps:ag,normal_pars_fragment:og,normal_pars_vertex:lg,normal_vertex:cg,normalmap_pars_fragment:hg,clearcoat_normal_fragment_begin:ug,clearcoat_normal_fragment_maps:dg,clearcoat_pars_fragment:fg,iridescence_pars_fragment:pg,opaque_fragment:mg,packing:gg,premultiplied_alpha_fragment:_g,project_vertex:xg,dithering_fragment:vg,dithering_pars_fragment:yg,roughnessmap_fragment:Mg,roughnessmap_pars_fragment:Sg,shadowmap_pars_fragment:bg,shadowmap_pars_vertex:Tg,shadowmap_vertex:wg,shadowmask_pars_fragment:Ag,skinbase_vertex:Eg,skinning_pars_vertex:Cg,skinning_vertex:Rg,skinnormal_vertex:Ig,specularmap_fragment:Pg,specularmap_pars_fragment:Lg,tonemapping_fragment:Dg,tonemapping_pars_fragment:Ng,transmission_fragment:Ug,transmission_pars_fragment:Fg,uv_pars_fragment:Og,uv_pars_vertex:Bg,uv_vertex:zg,worldpos_vertex:Gg,background_vert:kg,background_frag:Vg,backgroundCube_vert:Hg,backgroundCube_frag:Wg,cube_vert:Xg,cube_frag:qg,depth_vert:Yg,depth_frag:Zg,distance_vert:Jg,distance_frag:$g,equirect_vert:Kg,equirect_frag:Qg,linedashed_vert:jg,linedashed_frag:t0,meshbasic_vert:e0,meshbasic_frag:n0,meshlambert_vert:i0,meshlambert_frag:s0,meshmatcap_vert:r0,meshmatcap_frag:a0,meshnormal_vert:o0,meshnormal_frag:l0,meshphong_vert:c0,meshphong_frag:h0,meshphysical_vert:u0,meshphysical_frag:d0,meshtoon_vert:f0,meshtoon_frag:p0,points_vert:m0,points_frag:g0,shadow_vert:_0,shadow_frag:x0,sprite_vert:v0,sprite_frag:y0},ps=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Nr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:ls});r.uniforms.tEquirect.value=e;let a=new Le(s,r),o=e.minFilter;return e.minFilter===yi&&(e.minFilter=Ze),new $s(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},vl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new $s(1,10,null),this._boxMesh=new Le(new _n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===vi||t.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function yl(i,t,e){return new ps(i,{minFilter:yi,generateMipmaps:t,type:un,colorSpace:es,depthBuffer:e})}function sr(i,t,e){return new Jn({name:i,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:Ke,blending:ls,depthTest:!1,depthWrite:!1})}function qu(i){return sr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yu(i){return sr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var M0=256,Zu=256,S0=512,jc=class{constructor(t){this._cubeMapGenerator=new vl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ra(6/r),16),M0),o=Math.min(2*a,Zu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=yl(a,!1,!1),n.texture.minFilter=Ze);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=b0());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===vi||t.mapping===Wi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ra(s),Zu),S0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function b0(){return sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},ti={basic:{uniforms:sn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:sn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:sn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:sn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:sn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new ee(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:sn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:sn([Tt.points,Tt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:sn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:sn([Tt.common,Tt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:sn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:sn([Tt.sprite,Tt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:sn([Tt.common,Tt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:sn([Tt.lights,Tt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};ti.physical={uniforms:sn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var _l={r:0,b:0,g:0},T0=new ve,pd=new Jt;pd.set(-1,0,0,0,1,0,0,0,1);function w0(i,t,e,n,s,r){let a=new ee(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,_=null;function v(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let p=M.mapping;(p===vi||p===Wi||p===Kr||p===Qr)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(w):M=t.get(M)}return M}function m(w){let M=w.background,p=f.get(w);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(w,p));let T=w.backgroundBlurriness;if(p.texture!==M||p.version!==M.pmremVersion||p.blurriness!==T){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;_===null&&(_=new jc(i)),p.renderTarget=_.fromTexture(M,T,p.renderTarget),p.texture!==M&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),M.addEventListener("dispose",p.onTextureDispose),p.texture=M),p.version=M.pmremVersion,p.blurriness=T}return p.renderTarget.texture}function g(w){let M=!1,p=v(w);p===null?A(a,o):p&&p.isColor&&(A(p,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(w,M){let p=v(M);p&&p.isCubeTexture?(c===void 0&&(c=new Le(new _n(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:fs(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(T0.makeRotationFromEuler(M.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pd),c.material.toneMapped=le.getTransfer(p.colorSpace)!==ge,(h!==p||u!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Le(new xi(2,2),new Jn({name:"BackgroundMaterial",uniforms:fs(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=le.getTransfer(p.colorSpace)!==ge,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function A(w,M){w.getRGB(_l,Vc(i)),e.buffers.color.setClear(_l.r,_l.g,_l.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,A(a,o)},render:g,addToRenderList:x,dispose:y}}function A0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(L,U,P,O,G){let Y=!1,B=u(L,O,P,U);r!==B&&(r=B,c(r.object)),Y=f(L,O,P,G),Y&&_(L,O,P,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,y(L,U,P,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,U,P,O){let G=O.wireframe===!0,Y=n[U.id];Y===void 0&&(Y={},n[U.id]=Y);let B=L.isInstancedMesh===!0?L.id:0,J=Y[B];J===void 0&&(J={},Y[B]=J);let W=J[P.id];W===void 0&&(W={},J[P.id]=W);let Q=W[G];return Q===void 0&&(Q=d(l()),W[G]=Q),Q}function d(L){let U=[],P=[],O=[];for(let G=0;G<e;G++)U[G]=0,P[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:O,object:L,attributes:{},index:null}}function f(L,U,P,O){let G=r.attributes,Y=U.attributes,B=0,J=P.getAttributes();for(let W in J)if(J[W].location>=0){let lt=G[W],vt=Y[W];if(vt===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(vt=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(vt=L.instanceColor)),lt===void 0||lt.attribute!==vt||vt&&lt.data!==vt.data)return!0;B++}return r.attributesNum!==B||r.index!==O}function _(L,U,P,O){let G={},Y=U.attributes,B=0,J=P.getAttributes();for(let W in J)if(J[W].location>=0){let lt=Y[W];lt===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(lt=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(lt=L.instanceColor));let vt={};vt.attribute=lt,lt&&lt.data&&(vt.data=lt.data),G[W]=vt,B++}r.attributes=G,r.attributesNum=B,r.index=O}function v(){let L=r.newAttributes;for(let U=0,P=L.length;U<P;U++)L[U]=0}function m(L){g(L,0)}function g(L,U){let P=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;P[L]=1,O[L]===0&&(i.enableVertexAttribArray(L),O[L]=1),G[L]!==U&&(i.vertexAttribDivisor(L,U),G[L]=U)}function x(){let L=r.newAttributes,U=r.enabledAttributes;for(let P=0,O=U.length;P<O;P++)U[P]!==L[P]&&(i.disableVertexAttribArray(P),U[P]=0)}function A(L,U,P,O,G,Y,B){B===!0?i.vertexAttribIPointer(L,U,P,G,Y):i.vertexAttribPointer(L,U,P,O,G,Y)}function y(L,U,P,O){v();let G=O.attributes,Y=P.getAttributes(),B=U.defaultAttributeValues;for(let J in Y){let W=Y[J];if(W.location>=0){let Q=G[J];if(Q===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let lt=Q.normalized,vt=Q.itemSize,Ot=t.get(Q);if(Ot===void 0)continue;let Z=Ot.buffer,ut=Ot.type,Ct=Ot.bytesPerElement,Ft=ut===i.INT||ut===i.UNSIGNED_INT||Q.gpuType===Do;if(Q.isInterleavedBufferAttribute){let yt=Q.data,Dt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,de=Q.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Ut=0;Ut<W.locationSize;Ut++)g(W.location+Ut,yt.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Ut=0;Ut<W.locationSize;Ut++)m(W.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ut=0;Ut<W.locationSize;Ut++)A(W.location+Ut,vt/W.locationSize,ut,lt,Dt*Ct,(de+vt/W.locationSize*Ut)*Ct,Ft)}else{if(Q.isInstancedBufferAttribute){for(let yt=0;yt<W.locationSize;yt++)g(W.location+yt,Q.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let yt=0;yt<W.locationSize;yt++)m(W.location+yt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let yt=0;yt<W.locationSize;yt++)A(W.location+yt,vt/W.locationSize,ut,lt,vt*Ct,vt/W.locationSize*yt*Ct,Ft)}}else if(B!==void 0){let lt=B[J];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(W.location,lt);break;case 3:i.vertexAttrib3fv(W.location,lt);break;case 4:i.vertexAttrib4fv(W.location,lt);break;default:i.vertexAttrib1fv(W.location,lt)}}}}x()}function w(){R();for(let L in n){let U=n[L];for(let P in U){let O=U[P];for(let G in O){let Y=O[G];for(let B in Y)h(Y[B].object),delete Y[B];delete O[G]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let U=n[L.id];for(let P in U){let O=U[P];for(let G in O){let Y=O[G];for(let B in Y)h(Y[B].object),delete Y[B];delete O[G]}}delete n[L.id]}function p(L){for(let U in n){let P=n[U];for(let O in P){let G=P[O];if(G[L.id]===void 0)continue;let Y=G[L.id];for(let B in Y)h(Y[B].object),delete Y[B];delete G[L.id]}}}function T(L){for(let U in n){let P=n[U],O=L.isInstancedMesh===!0?L.id:0,G=P[O];if(G!==void 0){for(let Y in G){let B=G[Y];for(let J in B)h(B[J].object),delete B[J];delete G[Y]}delete P[O],Object.keys(P).length===0&&delete n[U]}}}function R(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function E0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function C0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Mn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let T=p===un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==cn&&p!==hn&&!T&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:A,maxFragmentUniforms:y,maxSamples:w,samples:M}}function R0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Fn,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let _=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,A=x*4,y=g.clippingState||null;l.value=y,y=h(_,d,A,f);for(let w=0;w!==A;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,_){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,_!==!0||m===null){let g=f+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,y=f;A!==v;++A,y+=4)a.copy(u[A]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Ju=256,I0=3,P0=20,md=256,gd=16,L0=3,D0=new F,N0=new ee,nr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=D0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(N0));let m=new $s(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=_,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ju,ra(t))}_fromTexture(t,e){t.mapping===vi||t.mapping===Wi?this._setSize(t.image.length===0?Ju:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=yl(t,!1,!1),n=Math.log2(t)-I0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=U0(),this._integrationMaterial=F0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/gd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-L0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(md*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=O0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function U0(){return sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${md}u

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
	`)}function F0(){return sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gd}},`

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
	`)}function O0(){return sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${P0}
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
	`)}function B0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Kr||f===Qr)if(t.has(d)){let _=t.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let v=new ps(_.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,_=f===Kr||f===Qr,v=f===vi||f===Wi;if(_||v){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new nr(i)),m=_?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let x=d.image;return _&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new nr(i)),m=_?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Kr?d.mapping=vi:f===Qr&&(d.mapping=Wi),d}function l(d){let f=0,_=6;for(let v=0;v<_;v++)d[v]!==void 0&&f++;return f===_}function c(d){let f=d.target;f.removeEventListener("dispose",c);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function z0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wn("WebGLRenderer: "+n+" extension not supported."),s}}}function G0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let v=r.get(_);v&&(t.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(_){let v=_.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function u(_){let v=_.index,m=_.attributes.position,g=0;if(m===void 0)return;let x=v!==null?v.count:m.count-1,A=m.count>=65535?Xs:Ws,y=new A(Math.ceil(x/3)*6,1),w=y.array;if(v!==null){let p=v.array;g=v.version;for(let T=0,R=0;T<x;T+=3){let C=p[T+0],L=p[T+1],U=p[T+2];w[R++]=C,w[R++]=L,w[R++]=L,w[R++]=U,w[R++]=U,w[R++]=C}}else{g=m.version;for(let p=0,T=0;p<x;p+=3){let R=p+0,C=p+1,L=p+2;w[T++]=R,w[T++]=C,w[T++]=C,w[T++]=L,w[T++]=L,w[T++]=R}}y.version=g;let M=r.get(_);M&&t.remove(M),r.set(_,y)}function d(_){let v=r.get(_);if(v){let m=_.index;m!==null&&v.version<m.version&&u(_)}else u(_);return r.get(_)}function f(){for(let _ in s){let v=s[_].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function k0(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function V0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function H0(i,t,e){let n=new WeakMap,s=new Se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let R=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],A=0;f===!0&&(A=1),_===!0&&(A=2),v===!0&&(A=3);let y=o.attributes.position.count*A,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*w*4*u),p=new Cr(M,y,w,u);p.type=hn,p.needsUpdate=!0;let T=A*4;for(let C=0;C<u;C++){let L=m[C],U=g[C],P=x[C],O=y*w*4*C;for(let G=0;G<L.count;G++){let Y=G*T;f===!0&&(s.fromBufferAttribute(L,G),M[O+Y+0]=s.x,M[O+Y+1]=s.y,M[O+Y+2]=s.z,M[O+Y+3]=0),_===!0&&(s.fromBufferAttribute(U,G),M[O+Y+4]=s.x,M[O+Y+5]=s.y,M[O+Y+6]=s.z,M[O+Y+7]=0),v===!0&&(s.fromBufferAttribute(P,G),M[O+Y+8]=s.x,M[O+Y+9]=s.y,M[O+Y+10]=s.z,M[O+Y+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new it(y,w)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function W0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var X0={[yc]:"LINEAR_TONE_MAPPING",[Mc]:"REINHARD_TONE_MAPPING",[Sc]:"CINEON_TONE_MAPPING",[hs]:"ACES_FILMIC_TONE_MAPPING",[Tc]:"AGX_TONE_MAPPING",[wc]:"NEUTRAL_TONE_MAPPING",[bc]:"CUSTOM_TONE_MAPPING"};function q0(i,t,e,n,s,r){let a=new gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ye;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));let u=new fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Le(h,u),f=new Jr(-1,1,1,-1,0,1),_=null,v=null,m=!1,g,x=null,A=[],y=!1,w=performance.now();this.setSize=function(M,p){a.setSize(M,p),o!==null&&o.setSize(M,p),l!==null&&l.setSize(M,p);for(let T=0;T<A.length;T++){let R=A[T];R.setSize&&R.setSize(M,p)}},this.setEffects=function(M){A=M,y=A.length>0&&A[0].isRenderPass===!0;let p=a.width,T=a.height;A.length>0&&o===null&&(o=new gn(p,T,{type:un,depthBuffer:!1,stencilBuffer:!1}),l=new gn(p,T,{type:un,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&A.some(C=>C.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new _i(p,T),r===!0&&(c.format=Kn,c.type=us)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let C=0;C<A.length;C++){let L=A[C];L.setSize&&L.setSize(p,T),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,p){if(m||M.toneMapping===$n&&A.length===0)return!1;if(x=p,p!==null){let T=p.width,R=p.height;(a.width!==T||a.height!==R)&&this.setSize(T,R)}return y===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=$n,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,m=!0;let p=performance.now(),T=(p-w)/1e3;w=p;let R=a,C=o;for(let L=0;L<A.length;L++){let U=A[L];U.enabled!==!1&&(U.render(M,C,R,T),U.needsSwap!==!1&&(R=C,C=C===o?l:o))}if(_!==M.outputColorSpace||v!==M.toneMapping){_=M.outputColorSpace,v=M.toneMapping,u.defines={},le.getTransfer(_)===ge&&(u.defines.SRGB_TRANSFER="");let L=X0[v];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(x),M.render(d,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var _d=new rn,xd=new _i(1,1),vd=new Ur(1),yd=new Cr,Md=new ro,Sd=new Nr,$u=[],Ku=[],Qu=new Float32Array(16),ju=new Float32Array(9),td=new Float32Array(4);function rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=$u[s];if(r===void 0&&(r=new Float32Array(s),$u[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ml(i,t){let e=Ku[t];e===void 0&&(e=new Int32Array(t),Ku[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Y0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function K0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;td.set(n),i.uniformMatrix2fv(this.addr,!1,td),He(e,n)}}function Q0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;ju.set(n),i.uniformMatrix3fv(this.addr,!1,ju),He(e,n)}}function j0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Qu.set(n),i.uniformMatrix4fv(this.addr,!1,Qu),He(e,n)}}function t_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function s_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function Sl(i){return i.version===0&&(i.compareFunction=Fc,i.needsUpdate=!0),i}function l_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Sl(xd):r=_d,e.setTexture2D(t||r,s)}function c_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Md,s)}function h_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Sl(vd):r=Sd,e.setTextureCube(t||r,s)}function u_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yd,s)}function d_(i){switch(i){case 5126:return Y0;case 35664:return Z0;case 35665:return J0;case 35666:return $0;case 35674:return K0;case 35675:return Q0;case 35676:return j0;case 5124:case 35670:return t_;case 35667:case 35671:return e_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return s_;case 36294:return r_;case 36295:return a_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return u_}}function f_(i,t){i.uniform1fv(this.addr,t)}function p_(i,t){let e=rr(t,this.size,2);i.uniform2fv(this.addr,e)}function m_(i,t){let e=rr(t,this.size,3);i.uniform3fv(this.addr,e)}function g_(i,t){let e=rr(t,this.size,4);i.uniform4fv(this.addr,e)}function __(i,t){let e=rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function x_(i,t){let e=rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function v_(i,t){let e=rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function y_(i,t){i.uniform1iv(this.addr,t)}function M_(i,t){i.uniform2iv(this.addr,t)}function S_(i,t){i.uniform3iv(this.addr,t)}function b_(i,t){i.uniform4iv(this.addr,t)}function T_(i,t){i.uniform1uiv(this.addr,t)}function w_(i,t){i.uniform2uiv(this.addr,t)}function A_(i,t){i.uniform3uiv(this.addr,t)}function E_(i,t){i.uniform4uiv(this.addr,t)}function C_(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Sl(xd):a=_d;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function R_(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Md,r[a])}function I_(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Sl(vd):a=Sd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function P_(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||yd,r[a])}function L_(i){switch(i){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return __;case 35675:return x_;case 35676:return v_;case 5124:case 35670:return y_;case 35667:case 35671:return M_;case 35668:case 35672:return S_;case 35669:case 35673:return b_;case 5125:return T_;case 36294:return w_;case 36295:return A_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return I_;case 36289:case 36303:case 36311:case 36292:return P_}}var th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=d_(e.type)}},eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L_(e.type)}},nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function ed(i,t){i.seq.push(t),i.map[t.id]=t}function D_(i,t,e){let n=i.name,s=n.length;for(Kc.lastIndex=0;;){let r=Kc.exec(n),a=Kc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ed(e,c===void 0?new th(o,i,t):new eh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new nh(o),ed(e,u)),e=u}}}var er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);D_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function nd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var N_=37297,U_=0;function F_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var id=new Jt;function O_(i){le._getMatrix(id,le.workingColorSpace,i);let t=`mat3( ${id.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Ar:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function sd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+F_(i.getShaderSource(t),o)}else return r}function B_(i,t){let e=O_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var z_={[yc]:"Linear",[Mc]:"Reinhard",[Sc]:"Cineon",[hs]:"ACESFilmic",[Tc]:"AgX",[wc]:"Neutral",[bc]:"Custom"};function G_(i,t){let e=z_[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xl=new F;function k_(){le.getLuminanceCoefficients(xl);let i=xl.x.toFixed(4),t=xl.y.toFixed(4),e=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function H_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function W_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function oa(i){return i!==""}function rd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ad(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var X_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(i){return i.replace(X_,q_)}function q_(i,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ih(e)}var Y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function od(i){return i.replace(Y_,Z_)}function Z_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ld(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var J_={[os]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function $_(i){return J_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var K_={[Wi]:"ENVMAP_MODE_REFRACTION"};function Q_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":K_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var j_={[vc]:"ENVMAP_BLENDING_MULTIPLY",[yu]:"ENVMAP_BLENDING_MIX",[Mu]:"ENVMAP_BLENDING_ADD"};function tx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":j_[i.combine]||"ENVMAP_BLENDING_NONE"}function ex(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=$_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Q_(e),u=tx(e),d=V_(e),f=H_(r),_=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(oa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(oa).join(`
`),m.length>0&&(m+=`
`)):(v=[ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),m=[ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?ne.tonemapping_pars_fragment:"",e.toneMapping!==$n?G_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,B_("linearToOutputTexel",e.outputColorSpace),k_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oa).join(`
`)),a=ih(a),a=rd(a,e),a=ad(a,e),o=ih(o),o=rd(o,e),o=ad(o,e),a=od(a),o=od(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+v+a,A=g+m+o,y=nd(s,s.VERTEX_SHADER,x),w=nd(s,s.FRAGMENT_SHADER,A);s.attachShader(_,y),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function M(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(w)||"",O=L.trim(),G=U.trim(),Y=P.trim(),B=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,y,w);else{let W=sd(s,y,"vertex"),Q=sd(s,w,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+W+`
`+Q)}else O!==""?Vt("WebGLProgram: Program Info Log:",O):(G===""||Y==="")&&(J=!1);J&&(C.diagnostics={runnable:B,programLog:O,vertexShader:{log:G,prefix:v},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(y),s.deleteShader(w),p=new er(s,_),T=W_(s,_)}let p;this.getUniforms=function(){return p===void 0&&M(this),p};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(_,N_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=w,this}var nx=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new rh(t),e.set(t,n)),n}},rh=class{constructor(t){this.id=nx++,this.code=t,this.usedTimes=0}};function ix(i){return i===Xi||i===ia||i===sa}function sx(i,t,e,n,s,r){let a=new Rr,o=new sh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function _(p,T,R,C,L,U){let P=C.fog,O=L.geometry,G=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,Y=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,B=t.get(p.envMap||G,Y),J=d[p.type],W=n.precision;p.precision!==null&&(W=n.getMaxPrecision(p.precision),W!==p.precision&&Vt("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));let Q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,lt=Q!==void 0?Q.length:0,vt=0;O.morphAttributes.position!==void 0&&(vt=1),O.morphAttributes.normal!==void 0&&(vt=2),O.morphAttributes.color!==void 0&&(vt=3);let Ot,Z,ut,Ct;if(J){let St=ti[J];Ot=St.vertexShader,Z=St.fragmentShader}else{Ot=p.vertexShader,Z=p.fragmentShader;let St=o.getVertexShaderStage(p),Ht=o.getFragmentShaderStage(p);o.update(p,St,Ht),ut=St.id,Ct=Ht.id}let Ft=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Dt=L.isInstancedMesh===!0,de=L.isBatchedMesh===!0,Ut=!!p.map,te=!!p.matcap,Yt=!!B,z=Yt&&B.isPMREMTexture===!0,pt=!!p.aoMap,ct=!!p.lightMap,Et=!!p.bumpMap&&p.wireframe===!1,_t=!!p.normalMap,Zt=!!p.displacementMap,Nt=!!p.emissiveMap,Qt=!!p.metalnessMap,re=!!p.roughnessMap,jt=p.anisotropy>0,D=p.clearcoat>0,Pe=p.diffuseRoughness>0,$t=p.dispersion>0,_e=p.retroreflectivity>0,at=p.iridescence>0,Ee=p.sheen>0,Bt=p.transmission>0,zt=jt&&!!p.anisotropyMap,E=D&&!!p.clearcoatMap,S=D&&!!p.clearcoatNormalMap,k=D&&!!p.clearcoatRoughnessMap,et=Pe&&!!p.diffuseRoughnessMap,tt=at&&!!p.iridescenceMap,ht=at&&!!p.iridescenceThicknessMap,gt=Ee&&!!p.sheenColorMap,K=Ee&&!!p.sheenRoughnessMap,j=!!p.specularMap,dt=!!p.specularColorMap,At=!!p.specularIntensityMap,I=Bt&&!!p.transmissionMap,$=Bt&&!!p.thicknessMap,nt=!!p.gradientMap,ot=!!p.alphaMap,xt=p.alphaTest>0,Mt=!!p.alphaHash,kt=!!p.extensions,st=$n;p.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(st=i.toneMapping);let Kt=z?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Lt={shaderID:J,shaderType:p.type,shaderName:p.name,vertexShader:Ot,fragmentShader:Z,defines:p.defines,customVertexShaderID:ut,customFragmentShaderID:Ct,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:de,batchingColor:de&&L._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&L.instanceColor!==null,instancingMorph:Dt&&L.morphTexture!==null,outputColorSpace:Ft===null?i.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ut,matcap:te,envMap:Yt,envMapMode:Yt&&B.mapping,envMapPMREM:z,envMapMaxLod:z?Kt.length-1:null,envMapSize:z?Kt[0].width:null,aoMap:pt,lightMap:ct,bumpMap:Et,normalMap:_t,displacementMap:Zt,emissiveMap:Nt,normalMapObjectSpace:_t&&p.normalMapType===Tu,normalMapTangentSpace:_t&&p.normalMapType===gl,packedNormalMap:_t&&p.normalMapType===gl&&ix(p.normalMap.format),metalnessMap:Qt,roughnessMap:re,anisotropy:jt,anisotropyMap:zt,clearcoat:D,clearcoatMap:E,clearcoatNormalMap:S,clearcoatRoughnessMap:k,diffuseRoughness:Pe,diffuseRoughnessMap:et,dispersion:$t,retroreflection:_e,iridescence:at,iridescenceMap:tt,iridescenceThicknessMap:ht,sheen:Ee,sheenColorMap:gt,sheenRoughnessMap:K,specularMap:j,specularColorMap:dt,specularIntensityMap:At,transmission:Bt,transmissionMap:I,thicknessMap:$,gradientMap:nt,opaque:p.transparent===!1&&p.blending===Qs&&p.alphaToCoverage===!1,alphaMap:ot,alphaTest:xt,alphaHash:Mt,combine:p.combine,mapUv:Ut&&f(p.map.channel),aoMapUv:pt&&f(p.aoMap.channel),lightMapUv:ct&&f(p.lightMap.channel),bumpMapUv:Et&&f(p.bumpMap.channel),normalMapUv:_t&&f(p.normalMap.channel),displacementMapUv:Zt&&f(p.displacementMap.channel),emissiveMapUv:Nt&&f(p.emissiveMap.channel),metalnessMapUv:Qt&&f(p.metalnessMap.channel),roughnessMapUv:re&&f(p.roughnessMap.channel),anisotropyMapUv:zt&&f(p.anisotropyMap.channel),clearcoatMapUv:E&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(p.sheenRoughnessMap.channel),specularMapUv:j&&f(p.specularMap.channel),specularColorMapUv:dt&&f(p.specularColorMap.channel),specularIntensityMapUv:At&&f(p.specularIntensityMap.channel),transmissionMapUv:I&&f(p.transmissionMap.channel),thicknessMapUv:$&&f(p.thicknessMap.channel),alphaMapUv:ot&&f(p.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(_t||jt),vertexNormals:!!O.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Ut||ot),fog:!!P,useFog:p.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||O.attributes.normal===void 0&&_t===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:vt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Ut&&p.map.isVideoTexture===!0&&le.getTransfer(p.map.colorSpace)===ge,decodeVideoTextureEmissive:Nt&&p.emissiveMap.isVideoTexture===!0&&le.getTransfer(p.emissiveMap.colorSpace)===ge,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===An,flipSided:p.side===Ke,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:kt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&p.extensions.multiDraw===!0||de)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function v(p){let T=[];if(p.shaderID?T.push(p.shaderID):(T.push(p.customVertexShaderID),T.push(p.customFragmentShaderID)),p.defines!==void 0)for(let R in p.defines)T.push(R),T.push(p.defines[R]);return p.isRawShaderMaterial===!1&&(m(T,p),g(T,p)),T.push(p.customProgramCacheKey),T.join()}function m(p,T){p.push(T.precision),p.push(T.outputColorSpace),p.push(T.envMapMode),p.push(T.envMapPMREM),p.push(T.envMapMaxLod),p.push(T.envMapSize),p.push(T.mapUv),p.push(T.alphaMapUv),p.push(T.lightMapUv),p.push(T.aoMapUv),p.push(T.bumpMapUv),p.push(T.normalMapUv),p.push(T.displacementMapUv),p.push(T.emissiveMapUv),p.push(T.metalnessMapUv),p.push(T.roughnessMapUv),p.push(T.anisotropyMapUv),p.push(T.clearcoatMapUv),p.push(T.clearcoatNormalMapUv),p.push(T.clearcoatRoughnessMapUv),p.push(T.diffuseRoughnessMapUv),p.push(T.iridescenceMapUv),p.push(T.iridescenceThicknessMapUv),p.push(T.sheenColorMapUv),p.push(T.sheenRoughnessMapUv),p.push(T.specularMapUv),p.push(T.specularColorMapUv),p.push(T.specularIntensityMapUv),p.push(T.transmissionMapUv),p.push(T.thicknessMapUv),p.push(T.combine),p.push(T.fogExp2),p.push(T.sizeAttenuation),p.push(T.morphTargetsCount),p.push(T.numSunLights),p.push(T.numDirLights),p.push(T.numPointLights),p.push(T.numSpotLights),p.push(T.numSpotLightMaps),p.push(T.numHemiLights),p.push(T.numRectAreaLights),p.push(T.numSunLightShadows),p.push(T.numDirLightShadows),p.push(T.numPointLightShadows),p.push(T.numSpotLightShadows),p.push(T.numSpotLightShadowsWithMaps),p.push(T.numLightProbeGrids),p.push(T.shadowMapType),p.push(T.toneMapping),p.push(T.numClippingPlanes),p.push(T.numClipIntersection),p.push(T.depthPacking)}function g(p,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function x(p){let T=d[p.type],R;if(T){let C=ti[T];R=Hu.clone(C.uniforms)}else R=p.uniforms;return R}function A(p,T){let R=h.get(T);return R!==void 0?++R.usedTimes:(R=new ex(i,T,p,s),c.push(R),h.set(T,R)),R}function y(p){if(--p.usedTimes===0){let T=c.indexOf(p);c[T]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function w(p){o.remove(p)}function M(){o.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:x,acquireProgram:A,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:M}}function rx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ax(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function cd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function hd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,_,v,m,g){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:f,material:_,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},i[t]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=_,x.materialVariant=a(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=m,x.group=g),t++,x}function l(d,f,_,v,m,g,x){x.reversedDepth===!0&&(m=-m);let A=o(d,f,_,v,m,g);_.transmission>0?n.push(A):_.transparent===!0?s.push(A):e.push(A)}function c(d,f,_,v,m,g){let x=o(d,f,_,v,m,g);_.transmission>0?n.unshift(x):_.transparent===!0?s.unshift(x):e.unshift(x)}function h(d,f){e.length>1&&e.sort(d||ax),n.length>1&&n.sort(f||cd),s.length>1&&s.sort(f||cd)}function u(){for(let d=t,f=i.length;d<f;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function ox(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new hd,i.set(n,[a])):s>=r.length?(a=new hd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function lx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new ee};break;case"SpotLight":e={position:new F,direction:new F,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function cx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var hx=0;function ux(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function dx(i){let t=new lx,e=cx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new ve,a=new ve;function o(c){let h=0,u=0,d=0,f=0,_=0,v=0,m=0,g=0,x=0,A=0,y=0,w=0,M=0,p=0,T=0,R=0;c.sort(ux);for(let L=0,U=c.length;L<U;L++){let P=c[L],O=P.color,G=P.intensity,Y=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Xi?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*G,u+=O.g*G,d+=O.b*G;else if(P.isSunLight){let J=t.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,Q=e.get(P);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[_]=Q,n.sunShadowMap[_]=B;let lt=W.getViewportCount();for(let vt=0;vt<lt;vt++)n.sunShadowMatrix[v+vt]=W.getMatrix(vt),n.sunShadowCascade[v+vt]=W._cascadeData[vt];v+=lt,_++}n.sun[f]=J,f++}else if(P.isDirectionalLight){let J=t.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,Q=e.get(P);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=P.shadow.matrix,w++}n.directional[m]=J,m++}else if(P.isSpotLight){let J=t.get(P);J.position.setFromMatrixPosition(P.matrixWorld),J.color.copy(O).multiplyScalar(G),J.distance=Y,J.coneCos=Math.cos(P.angle),J.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),J.decay=P.decay,n.spot[x]=J;let W=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,W.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[x]=W.matrix,P.castShadow){let Q=e.get(P);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[x]=Q,n.spotShadowMap[x]=B,p++}x++}else if(P.isRectAreaLight){let J=t.get(P);J.color.copy(O).multiplyScalar(G),J.halfWidth.set(P.width*.5,0,0),J.halfHeight.set(0,P.height*.5,0),n.rectArea[A]=J,A++}else if(P.isPointLight){let J=t.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),J.distance=P.distance,J.decay=P.decay,P.castShadow){let W=P.shadow,Q=e.get(P);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=J,g++}else if(P.isHemisphereLight){let J=t.get(P);J.skyColor.copy(P.color).multiplyScalar(G),J.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[y]=J,y++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==A||C.hemiLength!==y||C.numSunShadows!==_||C.numDirectionalShadows!==w||C.numPointShadows!==M||C.numSpotShadows!==p||C.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=A,n.point.length=g,n.hemi.length=y,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+T-R,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=R,C.sunLength=f,C.directionalLength=m,C.pointLength=g,C.spotLength=x,C.rectAreaLength=A,C.hemiLength=y,C.numSunShadows=_,C.numDirectionalShadows=w,C.numPointShadows=M,C.numSpotShadows=p,C.numSpotMaps=T,n.version=hx++)}function l(c,h){let u=0,d=0,f=0,_=0,v=0,m=0,g=h.matrixWorldInverse;for(let x=0,A=c.length;x<A;x++){let y=c[x];if(y.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(y.isSpotLight){let w=n.spot[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),_++}else if(y.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function ud(i){let t=new dx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function fx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ud(i),t.set(s,[o])):r>=a.length?(o=new ud(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mx=`uniform sampler2D shadow_pass;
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
}`,gx=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],_x=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],dd=new ve,aa=new F,Qc=new F;function xx(i,t,e){let n=new Ni,s=new it,r=new it,a=new Se,o=new po,l=new mo,c={},h=e.maxTextureSize,u={[Hi]:Ke,[Ke]:Hi,[An]:An},d=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:px,fragmentShader:mx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new ye;_.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Le(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=os;let g=this.type;this.render=function(M,p,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===su&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=os);let R=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ls),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let P=g!==this.type;P&&p.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=M.length;O<G;O++){let Y=M[O],B=Y.shadow;if(B===void 0){Vt("WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let J=B.getFrameExtents();s.multiply(J),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,B.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ks){if(Y.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new gn(s.x,s.y,{format:Xi,type:un,minFilter:Ze,magFilter:Ze,generateMipmaps:!1}),B.map.texture.name=Y.name+".shadowMap",B.map.depthTexture=new _i(s.x,s.y,hn),B.map.depthTexture.name=Y.name+".shadowMapDepth",B.map.depthTexture.format=Xn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ie,B.map.depthTexture.magFilter=Ie}else Y.isPointLight?(B.map=new ps(s.x),B.map.depthTexture=new Ur(s.x,On)):(B.map=new gn(s.x,s.y),B.map.depthTexture=new _i(s.x,s.y,On)),B.map.depthTexture.name=Y.name+".shadowMap",B.map.depthTexture.format=Xn,this.type===os?(B.map.depthTexture.compareFunction=W?Uc:Nc,B.map.depthTexture.minFilter=Ze,B.map.depthTexture.magFilter=Ze):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ie,B.map.depthTexture.magFilter=Ie);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();Y.isPointLight!==!0&&B.updateMatrices(Y,T);let lt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:T.layers;for(let vt=0;vt<Q;vt++){let Ot=B.getCamera(vt);if(Y.isPointLight){let Z=B.camera,ut=B.matrix,Ct=Y.distance||Z.far;Ct!==Z.far&&(Z.far=Ct,Z.updateProjectionMatrix()),aa.setFromMatrixPosition(Y.matrixWorld),Z.position.copy(aa),Qc.copy(Z.position),Qc.add(gx[vt]),Z.up.copy(_x[vt]),Z.lookAt(Qc),Z.updateMatrixWorld(),ut.makeTranslation(-aa.x,-aa.y,-aa.z),dd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(dd,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,vt),i.clear();else{vt===0&&(i.setRenderTarget(B.map),i.clear());let Z=B.getViewport(vt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(a)}n=B.getFrustum(vt),y(p,T,Ot,Y,lt,this.type)}B.isPointLightShadow!==!0&&this.type===Ks&&x(B,T),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,C,L)};function x(M,p){let T=t.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new gn(s.x,s.y,{format:Xi,type:un}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(p,null,T,d,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(p,null,T,f,v,null)}function A(M,p,T,R){let C=null,L=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)C=L;else if(C=T.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let U=C.uuid,P=p.uuid,O=c[U];O===void 0&&(O={},c[U]=O);let G=O[P];G===void 0&&(G=C.clone(),O[P]=G,p.addEventListener("dispose",w)),C=G}if(C.visible=p.visible,C.wireframe=p.wireframe,R===Ks?C.side=p.shadowSide!==null?p.shadowSide:p.side:C.side=p.shadowSide!==null?p.shadowSide:u[p.side],C.alphaMap=p.alphaMap,C.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,C.map=p.map,C.clipShadows=p.clipShadows,C.clippingPlanes=p.clippingPlanes,C.clipIntersection=p.clipIntersection,C.displacementMap=p.displacementMap,C.displacementScale=p.displacementScale,C.displacementBias=p.displacementBias,C.wireframeLinewidth=p.wireframeLinewidth,C.linewidth=p.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=i.properties.get(C);U.light=T}return C}function y(M,p,T,R,C,L){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Ks)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let O=t.update(M),G=M.material;if(Array.isArray(G)){let Y=O.groups;for(let B=0,J=Y.length;B<J;B++){let W=Y[B],Q=G[W.materialIndex];if(Q&&Q.visible){let lt=A(M,Q,R,L);M.onBeforeShadow(i,M,p,T,O,lt,W),i.renderBufferDirect(T,null,O,lt,M,W),M.onAfterShadow(i,M,p,T,O,lt,W)}}}else if(G.visible){let Y=A(M,G,R,L);M.onBeforeShadow(i,M,p,T,O,Y,null),i.renderBufferDirect(T,null,O,Y,M,null),M.onAfterShadow(i,M,p,T,O,Y,null)}}let P=M.children;for(let O=0,G=P.length;O<G;O++)y(P[O],p,T,R,C,L)}function w(M){M.target.removeEventListener("dispose",w);for(let T in c){let R=c[T],C=M.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function vx(i,t){function e(){let I=!1,$=new Se,nt=null,ot=new Se(0,0,0,0);return{setMask:function(xt){nt!==xt&&!I&&(i.colorMask(xt,xt,xt,xt),nt=xt)},setLocked:function(xt){I=xt},setClear:function(xt,Mt,kt,st,Kt){Kt===!0&&(xt*=st,Mt*=st,kt*=st),$.set(xt,Mt,kt,st),ot.equals($)===!1&&(i.clearColor(xt,Mt,kt,st),ot.copy($))},reset:function(){I=!1,nt=null,ot.set(-1,0,0,0)}}}function n(){let I=!1,$=!1,nt=null,ot=null,xt=null;return{setReversed:function(Mt){if($!==Mt){let kt=t.get("EXT_clip_control");Mt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),$=Mt;let st=xt;xt=null,this.setClear(st)}},getReversed:function(){return $},setTest:function(Mt){Mt?yt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(Mt){nt!==Mt&&!I&&(i.depthMask(Mt),nt=Mt)},setFunc:function(Mt){if($&&(Mt=Uu[Mt]),ot!==Mt){switch(Mt){case Za:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case Ka:i.depthFunc(i.EQUAL);break;case Qa:i.depthFunc(i.GEQUAL);break;case ja:i.depthFunc(i.GREATER);break;case to:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=Mt}},setLocked:function(Mt){I=Mt},setClear:function(Mt){xt!==Mt&&(xt=Mt,$&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){I=!1,nt=null,ot=null,xt=null,$=!1}}}function s(){let I=!1,$=null,nt=null,ot=null,xt=null,Mt=null,kt=null,st=null,Kt=null;return{setTest:function(Lt){I||(Lt?yt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(Lt){$!==Lt&&!I&&(i.stencilMask(Lt),$=Lt)},setFunc:function(Lt,St,Ht){(nt!==Lt||ot!==St||xt!==Ht)&&(i.stencilFunc(Lt,St,Ht),nt=Lt,ot=St,xt=Ht)},setOp:function(Lt,St,Ht){(Mt!==Lt||kt!==St||st!==Ht)&&(i.stencilOp(Lt,St,Ht),Mt=Lt,kt=St,st=Ht)},setLocked:function(Lt){I=Lt},setClear:function(Lt){Kt!==Lt&&(i.clearStencil(Lt),Kt=Lt)},reset:function(){I=!1,$=null,nt=null,ot=null,xt=null,Mt=null,kt=null,st=null,Kt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,_=[],v=null,m=!1,g=null,x=null,A=null,y=null,w=null,M=null,p=null,T=new ee(0,0,0),R=0,C=!1,L=null,U=null,P=null,O=null,G=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,J=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=J>=2);let Q=null,lt={},vt=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),Z=new Se().fromArray(vt),ut=new Se().fromArray(Ot);function Ct(I,$,nt,ot){let xt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(I,Mt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<nt;kt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D($+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return Mt}let Ft={};Ft[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(i.DEPTH_TEST),a.setFunc(Bs),_t(!1),Zt(fc),yt(i.CULL_FACE),ct(ls);function yt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Dt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function de(I,$){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===$&&d[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),d[i.DRAW_FRAMEBUFFER]=$,d[i.READ_FRAMEBUFFER]=$,!0):d[I]===$?!1:(i.bindFramebuffer(I,$),d[I]=$,!0)}function Ut(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function te(I,$){let nt=_,ot=!1;if(I){nt=f.get($),nt===void 0&&(nt=[],f.set($,nt));let xt=I.textures;if(nt.length!==xt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,kt=xt.length;Mt<kt;Mt++)nt[Mt]=i.COLOR_ATTACHMENT0+Mt;nt.length=xt.length,ot=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,ot=!0);ot&&i.drawBuffers(nt)}function Yt(I){return v!==I?(i.useProgram(I),v=I,!0):!1}let z={[cs]:i.FUNC_ADD,[ru]:i.FUNC_SUBTRACT,[au]:i.FUNC_REVERSE_SUBTRACT};z[ou]=i.MIN,z[lu]=i.MAX;let pt={[Po]:i.ZERO,[js]:i.ONE,[cu]:i.SRC_COLOR,[_c]:i.SRC_ALPHA,[mu]:i.SRC_ALPHA_SATURATE,[fu]:i.DST_COLOR,[uu]:i.DST_ALPHA,[hu]:i.ONE_MINUS_SRC_COLOR,[xc]:i.ONE_MINUS_SRC_ALPHA,[pu]:i.ONE_MINUS_DST_COLOR,[du]:i.ONE_MINUS_DST_ALPHA,[gu]:i.CONSTANT_COLOR,[_u]:i.ONE_MINUS_CONSTANT_COLOR,[xu]:i.CONSTANT_ALPHA,[vu]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(I,$,nt,ot,xt,Mt,kt,st,Kt,Lt){if(I===ls){m===!0&&(Dt(i.BLEND),m=!1);return}if(m===!1&&(yt(i.BLEND),m=!0),I!==Io){if(I!==g||Lt!==C){if((x!==cs||w!==cs)&&(i.blendEquation(i.FUNC_ADD),x=cs,w=cs),Lt)switch(I){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pc:i.blendFunc(i.ONE,i.ONE);break;case mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xt("WebGLState: Invalid blending: ",I);break}else switch(I){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mc:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",I);break}A=null,y=null,M=null,p=null,T.set(0,0,0),R=0,g=I,C=Lt}return}xt=xt||$,Mt=Mt||nt,kt=kt||ot,($!==x||xt!==w)&&(i.blendEquationSeparate(z[$],z[xt]),x=$,w=xt),(nt!==A||ot!==y||Mt!==M||kt!==p)&&(i.blendFuncSeparate(pt[nt],pt[ot],pt[Mt],pt[kt]),A=nt,y=ot,M=Mt,p=kt),(st.equals(T)===!1||Kt!==R)&&(i.blendColor(st.r,st.g,st.b,Kt),T.copy(st),R=Kt),g=I,C=!1}function Et(I,$){I.side===An?Dt(i.CULL_FACE):yt(i.CULL_FACE);let nt=I.side===Ke;$&&(nt=!nt),_t(nt),I.blending===Qs&&I.transparent===!1?ct(ls):ct(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ot=I.stencilWrite;o.setTest(ot),ot&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Qt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(I){L!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),L=I)}function Zt(I){I!==nu?(yt(i.CULL_FACE),I!==U&&(I===fc?i.cullFace(i.BACK):I===iu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),U=I}function Nt(I){I!==P&&(B&&i.lineWidth(I),P=I)}function Qt(I,$,nt){I?(yt(i.POLYGON_OFFSET_FILL),(O!==$||G!==nt)&&(O=$,G=nt,a.getReversed()&&($=-$,nt=-nt),i.polygonOffset($,nt))):Dt(i.POLYGON_OFFSET_FILL)}function re(I){I?yt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function jt(I){I===void 0&&(I=i.TEXTURE0+Y-1),Q!==I&&(i.activeTexture(I),Q=I)}function D(I,$,nt){nt===void 0&&(Q===null?nt=i.TEXTURE0+Y-1:nt=Q);let ot=lt[nt];ot===void 0&&(ot={type:void 0,texture:void 0},lt[nt]=ot),(ot.type!==I||ot.texture!==$)&&(Q!==nt&&(i.activeTexture(nt),Q=nt),i.bindTexture(I,$||Ft[I]),ot.type=I,ot.texture=$)}function Pe(){let I=lt[Q];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function $t(){try{i.compressedTexImage2D(...arguments)}catch(I){Xt("WebGLState:",I)}}function _e(){try{i.compressedTexImage3D(...arguments)}catch(I){Xt("WebGLState:",I)}}function at(){try{i.texSubImage2D(...arguments)}catch(I){Xt("WebGLState:",I)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(I){Xt("WebGLState:",I)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Xt("WebGLState:",I)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Xt("WebGLState:",I)}}function E(){try{i.texStorage2D(...arguments)}catch(I){Xt("WebGLState:",I)}}function S(){try{i.texStorage3D(...arguments)}catch(I){Xt("WebGLState:",I)}}function k(){try{i.texImage2D(...arguments)}catch(I){Xt("WebGLState:",I)}}function et(){try{i.texImage3D(...arguments)}catch(I){Xt("WebGLState:",I)}}function tt(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function ht(I,$){u[I]!==$&&(i.pixelStorei(I,$),u[I]=$)}function gt(I){Z.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function K(I){ut.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ut.copy(I))}function j(I,$){let nt=c.get($);nt===void 0&&(nt=new WeakMap,c.set($,nt));let ot=nt.get(I);ot===void 0&&(ot=i.getUniformBlockIndex($,I.name),i.uniformBlockBinding($,ot,ot),nt.set(I,ot))}function dt(I,$,nt){let xt=c.get($).get(I);l[xt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,nt),l[xt]=nt)}function At(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,lt={},d={},l={},f=new WeakMap,_=[],v=null,m=!1,g=null,x=null,A=null,y=null,w=null,M=null,p=null,T=new ee(0,0,0),R=0,C=!1,L=null,U=null,P=null,O=null,G=null,Z.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:Dt,bindFramebuffer:de,getBoundFramebuffer:Ut,drawBuffers:te,useProgram:Yt,setBlending:ct,setMaterial:Et,setFlipSided:_t,setCullFace:Zt,setLineWidth:Nt,setPolygonOffset:Qt,setScissorTest:re,activeTexture:jt,bindTexture:D,unbindTexture:Pe,compressedTexImage2D:$t,compressedTexImage3D:_e,texImage2D:k,texImage3D:et,pixelStorei:ht,getParameter:tt,updateUBOMapping:j,uniformBlockBinding:dt,texStorage2D:E,texStorage3D:S,texSubImage2D:at,texSubImage3D:Ee,compressedTexSubImage2D:Bt,compressedTexSubImage3D:zt,scissor:gt,viewport:K,reset:At}}function yx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,u=new Set,d,f=new WeakMap,_=new Set,v=new FinalizationRegistry(E=>_.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,S){return m?new OffscreenCanvas(E,S):Er("canvas")}function x(E,S,k){let et=1,tt=zt(E);if((tt.width>k||tt.height>k)&&(et=k/Math.max(tt.width,tt.height)),et<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ht=Math.floor(et*tt.width),gt=Math.floor(et*tt.height);d===void 0&&(d=g(ht,gt));let K=S?g(ht,gt):d;return K.width=ht,K.height=gt,K.getContext("2d").drawImage(E,0,0,ht,gt),Vt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ht+"x"+gt+")."),K}else return"data"in E&&Vt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),E;return E}function A(E){return E.type===hn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function y(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,S,k,et,tt,ht=!1){if(E!==null){if(i[E]!==void 0)return i[E];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let gt;et&&(gt=t.get("EXT_texture_norm16"),gt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=S;if(S===i.RED&&(k===i.FLOAT&&(K=i.R32F),k===i.HALF_FLOAT&&(K=i.R16F),k===i.UNSIGNED_BYTE&&(K=i.R8),k===i.UNSIGNED_SHORT&&gt&&(K=gt.R16_EXT),k===i.SHORT&&gt&&(K=gt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.R8UI),k===i.UNSIGNED_SHORT&&(K=i.R16UI),k===i.UNSIGNED_INT&&(K=i.R32UI),k===i.BYTE&&(K=i.R8I),k===i.SHORT&&(K=i.R16I),k===i.INT&&(K=i.R32I)),S===i.RG&&(k===i.FLOAT&&(K=i.RG32F),k===i.HALF_FLOAT&&(K=i.RG16F),k===i.UNSIGNED_BYTE&&(K=i.RG8),k===i.UNSIGNED_SHORT&&gt&&(K=gt.RG16_EXT),k===i.SHORT&&gt&&(K=gt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RG8UI),k===i.UNSIGNED_SHORT&&(K=i.RG16UI),k===i.UNSIGNED_INT&&(K=i.RG32UI),k===i.BYTE&&(K=i.RG8I),k===i.SHORT&&(K=i.RG16I),k===i.INT&&(K=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGB8UI),k===i.UNSIGNED_SHORT&&(K=i.RGB16UI),k===i.UNSIGNED_INT&&(K=i.RGB32UI),k===i.BYTE&&(K=i.RGB8I),k===i.SHORT&&(K=i.RGB16I),k===i.INT&&(K=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),k===i.UNSIGNED_INT&&(K=i.RGBA32UI),k===i.BYTE&&(K=i.RGBA8I),k===i.SHORT&&(K=i.RGBA16I),k===i.INT&&(K=i.RGBA32I)),S===i.RGB&&(k===i.UNSIGNED_SHORT&&gt&&(K=gt.RGB16_EXT),k===i.SHORT&&gt&&(K=gt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),S===i.RGBA){let j=ht?Ar:le.getTransfer(tt);k===i.FLOAT&&(K=i.RGBA32F),k===i.HALF_FLOAT&&(K=i.RGBA16F),k===i.UNSIGNED_BYTE&&(K=j===ge?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&gt&&(K=gt.RGBA16_EXT),k===i.SHORT&&gt&&(K=gt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function p(E,S){let k;return E?S===null||S===On||S===us?k=i.DEPTH24_STENCIL8:S===hn?k=i.DEPTH32F_STENCIL8:S===tr&&(k=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===On||S===us?k=i.DEPTH_COMPONENT24:S===hn?k=i.DEPTH_COMPONENT32F:S===tr&&(k=i.DEPTH_COMPONENT16),k}function T(E,S){return A(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ie&&E.minFilter!==Ze?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function R(E){let S=new WeakRef(E);n.get(E).__ref=S,_.add(S),v.register(E,S,S)}function C(E){let S=n.get(E).__ref;S!==void 0&&(_.delete(S),v.unregister(S))}function L(E){P(E.target)}function U(E){O(E.target)}function P(E){E.removeEventListener("dispose",L),C(E),Y(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function O(E){E.removeEventListener("dispose",U),C(E),J(E)}function G(){for(let E of _){let S=E.deref();S!==void 0&&(S.isRenderTarget===!0?O(S):P(S))}_.clear(),u.clear()}function Y(E){let S=n.get(E);if(S.__webglInit===void 0)return;let k=E.source,et=f.get(k);if(et){let tt=et[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&B(E),Object.keys(et).length===0&&f.delete(k)}n.remove(E)}function B(E){let S=n.get(E);i.deleteTexture(S.__webglTexture);let k=E.source,et=f.get(k);delete et[S.__cacheKey],a.memory.textures--}function J(E){let S=n.get(E);S.__depthDisposeCallback&&S.__depthDisposeCallback();let k=E.depthTexture;if(k&&k.renderTarget===E&&P(k),E.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(S.__webglFramebuffer[tt]))for(let ht=0;ht<S.__webglFramebuffer[tt].length;ht++)i.deleteFramebuffer(S.__webglFramebuffer[tt][ht]);else i.deleteFramebuffer(S.__webglFramebuffer[tt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[tt])}else{if(Array.isArray(S.__webglFramebuffer))for(let tt=0;tt<S.__webglFramebuffer.length;tt++)i.deleteFramebuffer(S.__webglFramebuffer[tt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let tt=0;tt<S.__webglColorRenderbuffer.length;tt++)S.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[tt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let et=E.textures;for(let tt=0,ht=et.length;tt<ht;tt++){let gt=n.get(et[tt]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),a.memory.textures--),n.remove(et[tt])}n.remove(E)}let W=0;function Q(){W=0}function lt(){return W}function vt(E){W=E}function Ot(){let E=W;return E>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,E}function Z(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.mipmapsAutoUpdate),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function ut(E,S){let k=n.get(E);if(E.isVideoTexture&&Ee(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let et=E.image;if(et===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(k,E,S);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function Ct(E,S){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){ct(k,E,S);return}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function Ft(E,S){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){ct(k,E,S);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function yt(E,S){let k=n.get(E);if(E.version>0&&k.__version!==E.version){Et(k,E,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}let Dt={[Li]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[eo]:i.MIRRORED_REPEAT},de={[Ie]:i.NEAREST,[Lo]:i.NEAREST_MIPMAP_NEAREST,[Ec]:i.NEAREST_MIPMAP_LINEAR,[Ze]:i.LINEAR,[Su]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},Ut={[Au]:i.NEVER,[Fc]:i.ALWAYS,[Eu]:i.LESS,[Nc]:i.LEQUAL,[Cu]:i.EQUAL,[Uc]:i.GEQUAL,[Ru]:i.GREATER,[Iu]:i.NOTEQUAL};function te(E,S){let k=S.magFilter,et=S.minFilter;if(S.type===hn&&S.format!==Xn&&S.format!==Kn&&t.has("OES_texture_float_linear")===!1&&((k!==Ie||et!==Ie&&et!==Lo)&&Wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Ie,et=et!==Ie&&et!==Ze&&S.mipmaps.length>0?Lo:Ie),i.texParameteri(E,i.TEXTURE_WRAP_S,Dt[S.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Dt[S.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Dt[S.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,de[k]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,de[et]),S.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ut[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ie||S.minFilter!==Ec&&S.minFilter!==yi||S.type===hn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Yt(E,S){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",L),R(S));let et=S.source,tt=f.get(et);tt===void 0&&(tt={},f.set(et,tt));let ht=Z(S);if(ht!==E.__cacheKey){tt[ht]===void 0&&(tt[ht]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),tt[ht].usedTimes++;let gt=tt[E.__cacheKey];gt!==void 0&&(tt[E.__cacheKey].usedTimes--,gt.usedTimes===0&&B(S)),E.__cacheKey=ht,E.__webglTexture=tt[ht].texture}return k}function z(E,S,k){return Math.floor(Math.floor(E/k)/S)}function pt(E,S,k,et){let ht=E.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,k,et,S.data);else{ht.sort((At,I)=>At.start-I.start);let gt=0;for(let At=1;At<ht.length;At++){let I=ht[gt],$=ht[At],nt=I.start+I.count,ot=z($.start,S.width,4),xt=z(I.start,S.width,4);$.start<=nt+1&&ot===xt&&z($.start+$.count-1,S.width,4)===ot?I.count=Math.max(I.count,$.start+$.count-I.start):(++gt,ht[gt]=$)}ht.length=gt+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let At=0,I=ht.length;At<I;At++){let $=ht[At],nt=Math.floor($.start/4),ot=Math.ceil($.count/4),xt=nt%S.width,Mt=Math.floor(nt/S.width),kt=ot,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(i.TEXTURE_2D,0,xt,Mt,kt,st,k,et,S.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function ct(E,S,k){let et=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(et=i.TEXTURE_3D);let tt=Yt(E,S),ht=S.source;e.bindTexture(et,E.__webglTexture,i.TEXTURE0+k);let gt=n.get(ht);if(ht.version!==gt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let st=le.getPrimaries(le.workingColorSpace),Kt=S.colorSpace===Mi?null:le.getPrimaries(S.colorSpace),Lt=S.colorSpace===Mi||st===Kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let j=x(S.image,!1,s.maxTextureSize);j=Bt(S,j);let dt=r.convert(S.format,S.colorSpace),At=r.convert(S.type),I=M(S.internalFormat,dt,At,S.normalized,S.colorSpace,S.isVideoTexture);te(et,S);let $,nt=S.mipmaps,ot=S.isVideoTexture!==!0,xt=gt.__version===void 0||tt===!0,Mt=ht.dataReady,kt=T(S,j);if(S.isDepthTexture)I=p(S.format===Kn,S.type),xt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,I,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,I,j.width,j.height,0,dt,At,null));else if(S.isDataTexture)if(nt.length>0){ot&&xt&&e.texStorage2D(i.TEXTURE_2D,kt,I,nt[0].width,nt[0].height);for(let st=0,Kt=nt.length;st<Kt;st++)$=nt[st],ot?Mt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,$.width,$.height,dt,At,$.data):e.texImage2D(i.TEXTURE_2D,st,I,$.width,$.height,0,dt,At,$.data);S.generateMipmaps=!1}else ot?(xt&&e.texStorage2D(i.TEXTURE_2D,kt,I,j.width,j.height),Mt&&pt(S,j,dt,At)):e.texImage2D(i.TEXTURE_2D,0,I,j.width,j.height,0,dt,At,j.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ot&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,I,nt[0].width,nt[0].height,j.depth);for(let st=0,Kt=nt.length;st<Kt;st++)if($=nt[st],S.format!==Mn)if(dt!==null)if(ot){if(Mt)if(S.layerUpdates.size>0){let Lt=Xc($.width,$.height,S.format,S.type);for(let St of S.layerUpdates){let Ht=$.data.subarray(St*Lt/$.data.BYTES_PER_ELEMENT,(St+1)*Lt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,St,$.width,$.height,1,dt,Ht)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,j.depth,dt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,I,$.width,$.height,j.depth,0,$.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,j.depth,dt,At,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,I,$.width,$.height,j.depth,0,dt,At,$.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ot&&xt&&e.texStorage2D(i.TEXTURE_2D,kt,I,nt[0].width,nt[0].height);for(let st=0,Kt=nt.length;st<Kt;st++)$=nt[st],S.format!==Mn?dt!==null?ot?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,$.width,$.height,dt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,st,I,$.width,$.height,0,$.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Mt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,$.width,$.height,dt,At,$.data):e.texImage2D(i.TEXTURE_2D,st,I,$.width,$.height,0,dt,At,$.data)}else if(S.isDataArrayTexture)if(ot){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,I,j.width,j.height,j.depth),Mt)if(S.layerUpdates.size>0){let st=Xc(j.width,j.height,S.format,S.type);for(let Kt of S.layerUpdates){let Lt=j.data.subarray(Kt*st/j.data.BYTES_PER_ELEMENT,(Kt+1)*st/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Kt,j.width,j.height,1,dt,At,Lt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,dt,At,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,I,j.width,j.height,j.depth,0,dt,At,j.data);else if(S.isData3DTexture)ot?(xt&&e.texStorage3D(i.TEXTURE_3D,kt,I,j.width,j.height,j.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,dt,At,j.data)):e.texImage3D(i.TEXTURE_3D,0,I,j.width,j.height,j.depth,0,dt,At,j.data);else if(S.isFramebufferTexture){if(xt)if(ot)e.texStorage2D(i.TEXTURE_2D,kt,I,j.width,j.height);else{let st=j.width,Kt=j.height;for(let Lt=0;Lt<kt;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,I,st,Kt,0,dt,At,null),st>>=1,Kt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==st){st.appendChild(j),u.add(S),st.onpaint=Ht=>{let fe=Ht.changedElements;for(let on of u)fe.includes(on.image)&&(on.needsUpdate=!0)},st.requestPaint();return}let Kt;try{Kt=st.getElementImageDefaultSize(j)}catch(Ht){if(Ht.name!=="InvalidStateError")throw Ht;st.requestPaint();return}let Lt=Math.ceil(Kt.width),St=Math.ceil(Kt.height);if(Lt===0||St===0)return;(xt||E.__width!==Lt||E.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Lt,St,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Lt,E.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Lt,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(ot&&xt){let st=zt(nt[0]);e.texStorage2D(i.TEXTURE_2D,kt,I,st.width,st.height)}for(let st=0,Kt=nt.length;st<Kt;st++)$=nt[st],ot?Mt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,dt,At,$):e.texImage2D(i.TEXTURE_2D,st,I,dt,At,$);S.generateMipmaps=!1}else if(ot){if(xt){let st=zt(j);e.texStorage2D(i.TEXTURE_2D,kt,I,st.width,st.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,At,j)}else e.texImage2D(i.TEXTURE_2D,0,I,dt,At,j);A(S)&&S.mipmapsAutoUpdate===!0&&y(et),gt.__version=ht.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function Et(E,S,k){if(S.image.length!==6)return;let et=Yt(E,S),tt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+k);let ht=n.get(tt);if(tt.version!==ht.__version||et===!0){e.activeTexture(i.TEXTURE0+k);let gt=le.getPrimaries(le.workingColorSpace),K=S.colorSpace===Mi?null:le.getPrimaries(S.colorSpace),j=S.colorSpace===Mi||gt===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let dt=S.isCompressedTexture||S.image[0].isCompressedTexture,At=S.image[0]&&S.image[0].isDataTexture,I=[];for(let St=0;St<6;St++)!dt&&!At?I[St]=x(S.image[St],!0,s.maxCubemapSize):I[St]=At?S.image[St].image:S.image[St],I[St]=Bt(S,I[St]);let $=I[0],nt=r.convert(S.format,S.colorSpace),ot=r.convert(S.type),xt=M(S.internalFormat,nt,ot,S.normalized,S.colorSpace),Mt=S.isVideoTexture!==!0,kt=ht.__version===void 0||et===!0,st=tt.dataReady,Kt=T(S,$);te(i.TEXTURE_CUBE_MAP,S);let Lt;if(S.isDepthTexture){if(xt=p(S.format===Kn,S.type),kt)if(Mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,$.width,$.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,$.width,$.height,0,nt,ot,null)}else if(dt){Mt&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,xt,$.width,$.height);for(let St=0;St<6;St++){Lt=I[St].mipmaps;for(let Ht=0;Ht<Lt.length;Ht++){let fe=Lt[Ht];S.format!==Mn?nt!==null?Mt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht,0,0,fe.width,fe.height,nt,fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht,xt,fe.width,fe.height,0,fe.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht,0,0,fe.width,fe.height,nt,ot,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht,xt,fe.width,fe.height,0,nt,ot,fe.data)}}}else{if(Lt=S.mipmaps,Mt&&kt){Lt.length>0&&Kt++;let St=zt(I[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,xt,St.width,St.height)}for(let St=0;St<6;St++)if(At){Mt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,I[St].width,I[St].height,nt,ot,I[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,I[St].width,I[St].height,0,nt,ot,I[St].data);for(let Ht=0;Ht<Lt.length;Ht++){let on=Lt[Ht].image[St].image;Mt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht+1,0,0,on.width,on.height,nt,ot,on.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht+1,xt,on.width,on.height,0,nt,ot,on.data)}}else{Mt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,nt,ot,I[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,nt,ot,I[St]);for(let Ht=0;Ht<Lt.length;Ht++){let fe=Lt[Ht];Mt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht+1,0,0,nt,ot,fe.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht+1,xt,nt,ot,fe.image[St])}}}A(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ht.__version=tt.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function _t(E,S,k,et,tt,ht){let gt=r.convert(k.format,k.colorSpace),K=r.convert(k.type),j=M(k.internalFormat,gt,K,k.normalized,k.colorSpace),dt=n.get(S),At=n.get(k);if(At.__renderTarget=S,!dt.__hasExternalTextures){let I=Math.max(1,S.width>>ht),$=Math.max(1,S.height>>ht);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,ht,j,I,$,S.depth,0,gt,K,null):e.texImage2D(tt,ht,j,I,$,0,gt,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),at(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,tt,At.__webglTexture,0,_e(S)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,tt,At.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(E,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,E),S.depthBuffer){let et=S.depthTexture,tt=et&&et.isDepthTexture?et.type:null,ht=p(S.stencilBuffer,tt),gt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(S),ht,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(S),ht,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ht,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,E)}else{let et=S.textures;for(let tt=0;tt<et.length;tt++){let ht=et[tt],gt=r.convert(ht.format,ht.colorSpace),K=r.convert(ht.type),j=M(ht.internalFormat,gt,K,ht.normalized,ht.colorSpace);at(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(S),j,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(S),j,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,j,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(E,S,k){let et=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(S.depthTexture);tt.__renderTarget=S;let ht=et?S.depthTexture.image[0]:S.depthTexture.image;(!tt.__webglTexture||ht.width!==S.width||ht.height!==S.height)&&(ht.width=S.width,ht.height=S.height,S.depthTexture.needsUpdate=!0),et?yt(S.depthTexture,0):ut(S.depthTexture,0);let gt=tt.__webglTexture,K=_e(S),j=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,dt=S.depthTexture.format===Kn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Xn)at(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,j,gt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,dt,j,gt,0);else if(S.depthTexture.format===Kn)at(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,j,gt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,dt,j,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(E){let S=n.get(E),k=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let et=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),et){let tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,et.removeEventListener("dispose",tt)};et.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=et}if(E.depthTexture&&!S.__autoAllocateDepthBuffer)if(k)for(let et=0;et<6;et++)Nt(S.__webglFramebuffer[et],E,et);else E.texture.mipmaps.length>0?Nt(S.__webglFramebuffer[0],E,0):Nt(S.__webglFramebuffer,E,0);else if(k){S.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[et]),S.__webglDepthbuffer[et]===void 0)S.__webglDepthbuffer[et]=i.createRenderbuffer(),Zt(S.__webglDepthbuffer[et],E,!1);else{let tt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=S.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ht)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Zt(S.__webglDepthbuffer,E,!1);else{let tt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(E,S,k){let et=n.get(E);S!==void 0&&_t(et.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Qt(E)}function jt(E){let S=E.texture,k=n.get(E),et=n.get(S);E.addEventListener("dispose",U),R(E);let tt=E.textures,ht=E.isWebGLCubeRenderTarget===!0,gt=tt.length>1;if(gt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=S.version,a.memory.textures++),ht){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(S.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let j=0;j<S.mipmaps.length;j++)k.__webglFramebuffer[K][j]=i.createFramebuffer()}else k.__webglFramebuffer[K]=i.createFramebuffer()}else{if(S.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<S.mipmaps.length;K++)k.__webglFramebuffer[K]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(gt)for(let K=0,j=tt.length;K<j;K++){let dt=n.get(tt[K]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&at(E)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<tt.length;K++){let j=tt[K];k.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let dt=r.convert(j.format,j.colorSpace),At=r.convert(j.type),I=M(j.internalFormat,dt,At,j.normalized,j.colorSpace,E.isXRRenderTarget===!0),$=_e(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,I,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,k.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Zt(k.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),te(i.TEXTURE_CUBE_MAP,S);for(let K=0;K<6;K++)if(S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)_t(k.__webglFramebuffer[K][j],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else _t(k.__webglFramebuffer[K],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);A(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let K=0,j=tt.length;K<j;K++){let dt=tt[K],At=n.get(dt),I=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(I=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(I,At.__webglTexture),te(I,dt),_t(k.__webglFramebuffer,E,dt,i.COLOR_ATTACHMENT0+K,I,0),A(dt)&&y(I)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(K=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,et.__webglTexture),te(K,S),S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)_t(k.__webglFramebuffer[j],E,S,i.COLOR_ATTACHMENT0,K,j);else _t(k.__webglFramebuffer,E,S,i.COLOR_ATTACHMENT0,K,0);A(S)?y(K):S.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Qt(E)}function D(E){let S=E.textures;for(let k=0,et=S.length;k<et;k++){let tt=S[k];if(A(tt)&&tt.mipmapsAutoUpdate===!0){let ht=w(E),gt=n.get(tt).__webglTexture;e.bindTexture(ht,gt),y(ht),e.unbindTexture()}}}let Pe=[];function $t(E){if(E.samples>0){if(at(E)===!1){let S=E.textures,k=E.width,et=E.height,tt=i.COLOR_BUFFER_BIT,ht=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(E),K=S.length>1;if(K)for(let dt=0;dt<S.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let dt=0;dt<S.length;dt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let At=n.get(S[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,At,0)}i.blitFramebuffer(0,0,k,et,0,0,k,et,tt,i.NEAREST),l===!0&&(Pe.length=0,Pe.push(i.COLOR_ATTACHMENT0+dt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Pe.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let dt=0;dt<S.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let At=n.get(S[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,At,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let S=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function _e(E){return Math.min(s.maxSamples,E.samples)}function at(E){let S=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ee(E){let S=a.render.frame;h.get(E)!==S&&(h.set(E,S),E.update())}function Bt(E,S){let k=E.colorSpace,et=E.format,tt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==es&&k!==Mi&&(le.getTransfer(k)===ge?(et!==Mn||tt!==cn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",k)),S}function zt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=Q,this.getTextureUnits=lt,this.setTextureUnits=vt,this.setTexture2D=ut,this.setTexture2DArray=Ct,this.setTexture3D=Ft,this.setTextureCube=yt,this.rebindTextures=re,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=at,this.dispose=G}function Mx(i,t){function e(n,s=Mi){let r,a=le.getTransfer(s);if(n===cn)return i.UNSIGNED_BYTE;if(n===No)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cc)return i.BYTE;if(n===Rc)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===Do)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===Lc)return i.ALPHA;if(n===Dc)return i.RGB;if(n===Mn)return i.RGBA;if(n===Xn)return i.DEPTH_COMPONENT;if(n===Kn)return i.DEPTH_STENCIL;if(n===Fo)return i.RED;if(n===Oo)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===Bo)return i.RG_INTEGER;if(n===zo)return i.RGBA_INTEGER;if(n===jr||n===ta||n===ea||n===na)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Go||n===ko||n===Vo||n===Ho)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===ia||n===Jo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wo||n===Xo)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yo)return r.COMPRESSED_R11_EAC;if(n===Zo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ia)return r.COMPRESSED_RG11_EAC;if(n===Jo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$o||n===Ko||n===Qo||n===jo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$o)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ko)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===el)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hl||n===ul||n===dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===hl)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fl||n===pl||n===sa||n===ml)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bx=`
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

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Jn({vertexShader:Sx,fragmentShader:bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends qn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,_=null,v=typeof XRWebGLBinding<"u",m=new ah,g={},x=e.getContextAttributes(),A=null,y=null,w=[],M=[],p=new it,T=null,R=null,C=new ke;C.viewport=new Se;let L=new ke;L.viewport=new Se;let U=[C,L],P=new Co,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ut=w[Z];return ut===void 0&&(ut=new Hs,w[Z]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(Z){let ut=w[Z];return ut===void 0&&(ut=new Hs,w[Z]=ut),ut.getGripSpace()},this.getHand=function(Z){let ut=w[Z];return ut===void 0&&(ut=new Hs,w[Z]=ut),ut.getHandSpace()};function Y(Z){let ut=M.indexOf(Z.inputSource);if(ut===-1)return;let Ct=w[ut];Ct!==void 0&&(Ct.update(Z.inputSource,Z.frame,c||a),Ct.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",J);for(let Z=0;Z<w.length;Z++){let ut=M[Z];ut!==null&&(M[Z]=null,w[Z].disconnect(ut))}O=null,G=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(A),f=null,d=null,u=null,s=null,y=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(p.width,p.height,!1),R!==null){let Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",B),s.addEventListener("inputsourceschange",J),x.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Ft=null,yt=null;x.depth&&(yt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=x.stencil?Kn:Xn,Ft=x.stencil?us:On);let Dt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new gn(d.textureWidth,d.textureHeight,{format:Mn,type:cn,depthTexture:new _i(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ct={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new gn(f.framebufferWidth,f.framebufferHeight,{format:Mn,type:cn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(Z){for(let ut=0;ut<Z.removed.length;ut++){let Ct=Z.removed[ut],Ft=M.indexOf(Ct);Ft>=0&&(M[Ft]=null,w[Ft].disconnect(Ct))}for(let ut=0;ut<Z.added.length;ut++){let Ct=Z.added[ut],Ft=M.indexOf(Ct);if(Ft===-1){for(let Dt=0;Dt<w.length;Dt++)if(Dt>=M.length){M.push(Ct),Ft=Dt;break}else if(M[Dt]===null){M[Dt]=Ct,Ft=Dt;break}if(Ft===-1)break}let yt=w[Ft];yt&&yt.connect(Ct)}}function W(Z,ut){ut===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ut.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ut=Z.near,Ct=Z.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(Ct=m.depthFar)),P.near=L.near=C.near=ut,P.far=L.far=C.far=Ct,(O!==P.near||G!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,G=P.far),P.layers.mask=Z.layers.mask|6,C.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let Ft=Z.parent,yt=P.cameras;W(P,Ft);for(let Dt=0;Dt<yt.length;Dt++)W(yt[Dt],Ft);P.projectionMatrix.copy(C.projectionMatrix),P.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,P,Ft)};function Q(Z,ut,Ct){Ct===null?Z.matrix.copy(ut.matrixWorld):(Z.matrix.copy(Ct.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ut.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ut.projectionMatrix),Z.projectionMatrixInverse.copy(ut.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ks*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Z){return g[Z]};let lt=null;function vt(Z,ut){if(h=ut.getViewerPose(c||a),_=ut,h!==null){let Ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ft=!1;Ct.length!==P.cameras.length&&(P.cameras.length=0,Ft=!0);for(let Ut=0;Ut<Ct.length;Ut++){let te=Ct[Ut],Yt=null;if(f!==null)Yt=f.getViewport(te);else{let pt=u.getViewSubImage(d,te);Yt=pt.viewport,Ut===0&&(t.setRenderTargetTextures(y,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(y))}let z=U[Ut];z===void 0&&(z=new ke,z.layers.enable(Ut),z.viewport=new Se,U[Ut]=z),z.matrix.fromArray(te.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(te.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Ut===0&&(P.matrix.copy(z.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ft===!0&&P.cameras.push(z)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Ut=u.getDepthInformation(Ct[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,s.renderState)}if(yt&&yt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Ut=0;Ut<Ct.length;Ut++){let te=Ct[Ut].camera;if(te){let Yt=g[te];Yt||(Yt=new Fr,g[te]=Yt);let z=u.getCameraImage(te);Yt.sourceTexture=z}}}}for(let Ct=0;Ct<w.length;Ct++){let Ft=M[Ct],yt=w[Ct];Ft!==null&&yt!==void 0&&yt.update(Ft,ut,c||a)}lt&&lt(Z,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),_=null}let Ot=new fd;Ot.setAnimationLoop(vt),this.setAnimationLoop=function(Z){lt=Z},this.dispose=function(){}}},Tx=new ve,bd=new Jt;bd.set(-1,0,0,0,1,0,0,0,1);function wx(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Vc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,A,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),_(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,x,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ke&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ke&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=t.get(g),A=x.envMap,y=x.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Tx.makeRotationFromEuler(y)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(bd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=A*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ke&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ax(i,t,e,n){let s={},r={};function a(x,A){let y=A.program;n.uniformBlockBinding(x,y,s[x.id])}function o(x,A){let y=s[x.id];y===void 0&&(_(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",m));let w=A.program;n.updateUBOMapping(x,w);let M=t.render.frame;r[x.id]!==M&&(c(x),r[x.id]=M)}function l(x){let A=i.createBuffer(),y=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(x){let A=s[x.id],y=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let M=0,p=y.length;M<p;M++){let T=y[M];if(Array.isArray(T))for(let R=0,C=T.length;R<C;R++)h(T[R],M,R,w);else h(T,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,A,y,w){if(d(x,A,y,w)===!0){let M=x.__offset,p=x.value;if(Array.isArray(p)){let T=0;for(let R=0;R<p.length;R++){let C=p[R],L=v(C,!0);u(C,x.__data,T),T+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,x.__data)}}function u(x,A,y){typeof x=="number"||typeof x=="boolean"?A[y]=x:x.isMatrix3?(A[y]=x.elements[0],A[y+1]=x.elements[1],A[y+2]=x.elements[2],A[y+3]=0,A[y+4]=x.elements[3],A[y+5]=x.elements[4],A[y+6]=x.elements[5],A[y+7]=0,A[y+8]=x.elements[6],A[y+9]=x.elements[7],A[y+10]=x.elements[8],A[y+11]=0):ArrayBuffer.isView(x)?A.set(x.subarray(0,A.length-y),y):x.toArray(A,y)}function d(x,A,y,w){let M=x.value,p=A+"_"+y;if(Array.isArray(M)){w[p]===void 0&&(w[p]=[]);let T=w[p],R=!1;for(let C=0;C<M.length;C++)f(M[C],T,C)===!0&&(R=!0);return R}return f(M,w,p)}function f(x,A,y){if(A[y]===void 0)return typeof x=="number"||typeof x=="boolean"?A[y]=x:ArrayBuffer.isView(x)?A[y]=x.slice():A[y]=x.clone(),!0;{let w=A[y];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return A[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function _(x){let A=x.uniforms,y=0,w=16;for(let p=0,T=A.length;p<T;p++){let R=Array.isArray(A[p])?A[p]:[A[p]];for(let C=0,L=R.length;C<L;C++){let U=R[C],P=Array.isArray(U.value)?U.value:[U.value],O=Array.isArray(A[p])||Array.isArray(U.value),G=y;for(let B=0,J=P.length;B<J;B++){let W=P[B],Q=v(W,O),lt=y%w,vt=lt%Q.boundary,Ot=lt+vt;y+=vt,Ot!==0&&w-Ot<Q.storage&&(y+=w-Ot),B===0&&(G=y),y+=Q.storage}let Y=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Y((y-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}let M=y%w;return M>0&&(y+=w-M),x.__size=y,x.__cache={},this}function v(x,A){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",x),A===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){let A=x.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}var Ex=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function Cx(){return jn===null&&(jn=new Di(Ex,16,16,Xi,un),jn.name="DFG_LUT",jn.minFilter=Ze,jn.magFilter=Ze,jn.wrapS=Hn,jn.wrapT=Hn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var ir=class{constructor(t={}){let{canvas:e=Lu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=cn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let v=f,m=new Set([zo,Bo,Oo]),g=new Set([cn,On,tr,us,No,Uo]),x=new Uint32Array(4),A=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,p=[],T=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,U=null,P=null,O=null,G=null;this._outputColorSpace=Ge;let Y=0,B=0,J=null,W=-1,Q=null,lt=new Se,vt=new Se,Ot=null,Z=new ee(0),ut=0,Ct=e.width,Ft=e.height,yt=1,Dt=null,de=null,Ut=new Se(0,0,Ct,Ft),te=new Se(0,0,Ct,Ft),Yt=!1,z=new Ni,pt=new ao,ct=!1,Et=!1,_t=new ve,Zt=new F,Nt=new Se,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function jt(){return J===null?yt:1}let D=n;function Pe(b,N){return e.getContext(b,N)}let $t,_e,at,Ee,Bt,zt,E,S,k,et,tt,ht,gt,K,j,dt,At,I,$,nt,ot,xt,Mt;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",St,!1),D===null){let N="webgl2";if(D=Pe(N,b),D===null)throw Pe(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(b){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Xt("WebGLRenderer: "+b.message),b}function kt(){$t=new z0(D),$t.init(),ot=new Mx(D,$t),_e=new C0(D,$t,t,ot),at=new vx(D,$t),_e.reversedDepthBuffer&&d&&at.buffers.depth.setReversed(!0),P=D.createFramebuffer(),O=D.createFramebuffer(),G=D.createFramebuffer(),Ee=new V0(D),Bt=new rx,zt=new yx(D,$t,at,Bt,_e,ot,Ee),E=new B0(C),S=new kp(D),xt=new A0(D,S),k=new G0(D,S,Ee,xt),et=new W0(D,k,S,xt,Ee),I=new H0(D,_e,zt),j=new R0(Bt),tt=new sx(C,E,$t,_e,xt,j),ht=new wx(C,Bt),gt=new ox,K=new fx($t),At=new w0(C,E,at,et,_,l),dt=new xx(C,et,_e),Mt=new Ax(D,Ee,_e,at),$=new E0(D,$t,Ee),nt=new k0(D,$t,Ee),Ee.programs=tt.programs,C.capabilities=_e,C.extensions=$t,C.properties=Bt,C.renderLists=gt,C.shadowMap=dt,C.state=at,C.info=Ee}v!==cn&&(R=new q0(v,e.width,e.height,o,s,r));let st=new oh(C,D);this.xr=st,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let b=$t.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=$t.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(b){b===void 0||b===yt||(yt=b,this.setSize(Ct,Ft,!1))},this.getSize=function(b){return b.set(Ct,Ft)},this.setSize=function(b,N,q=!0){if(st.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=b,Ft=N,e.width=Math.floor(b*yt),e.height=Math.floor(N*yt),q===!0&&(e.style.width=b+"px",e.style.height=N+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(Ct*yt,Ft*yt).floor()},this.setDrawingBufferSize=function(b,N,q){Ct=b,Ft=N,yt=q,e.width=Math.floor(b*q),e.height=Math.floor(N*q),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(v===cn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(lt)},this.getViewport=function(b){return b.copy(Ut)},this.setViewport=function(b,N,q,V){b.isVector4?Ut.set(b.x,b.y,b.z,b.w):Ut.set(b,N,q,V),at.viewport(lt.copy(Ut).multiplyScalar(jt()).round())},this.getScissor=function(b){return b.copy(te)},this.setScissor=function(b,N,q,V){b.isVector4?te.set(b.x,b.y,b.z,b.w):te.set(b,N,q,V),at.scissor(vt.copy(te).multiplyScalar(jt()).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(b){at.setScissorTest(Yt=b)},this.setOpaqueSort=function(b){Dt=b},this.setTransparentSort=function(b){de=b},this.getClearColor=function(b){return b.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,q=!0){let V=0;if(b){let H=!1;if(J!==null){let ft=J.texture.format;H=m.has(ft)}if(H){let ft=J.texture.type,It=g.has(ft),mt=At.getClearColor(),bt=At.getClearAlpha(),wt=mt.r,Wt=mt.g,ae=mt.b;It?(x[0]=wt,x[1]=Wt,x[2]=ae,x[3]=bt,D.clearBufferuiv(D.COLOR,0,x)):(A[0]=wt,A[1]=Wt,A[2]=ae,A[3]=bt,D.clearBufferiv(D.COLOR,0,A))}else V|=D.COLOR_BUFFER_BIT}N&&(V|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),U=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),R!==null&&R.dispose(),At.dispose(),gt.dispose(),K.dispose(),zt.dispose(),Bt.dispose(),E.dispose(),et.dispose(),k.dispose(),xt.dispose(),Mt.dispose(),tt.dispose(),st.dispose(),st.removeEventListener("sessionstart",ha),st.removeEventListener("sessionend",ua),zn.stop()};function Kt(b){b.preventDefault(),Bc("WebGLRenderer: Context Lost."),L=!0}function Lt(){Bc("WebGLRenderer: Context Restored."),L=!1;let b=Ee.autoReset,N=dt.enabled,q=dt.autoUpdate,V=dt.needsUpdate,H=dt.type;kt(),Ee.autoReset=b,dt.enabled=N,dt.autoUpdate=q,dt.needsUpdate=V,dt.type=H}function St(b){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ht(b){let N=b.target;N.removeEventListener("dispose",Ht),fe(N)}function fe(b){on(b),Bt.remove(b)}function on(b){let N=Bt.get(b).programs;N!==void 0&&(N.forEach(function(q){tt.releaseProgram(q)}),(b.isShaderMaterial||b.isNodeMaterial)&&tt.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,q,V,H,ft){N===null&&(N=Qt);let It=H.isMesh&&H.matrixWorld.determinantAffine()<0,mt=Rn(b,N,q,V,H);at.setMaterial(V,It);let bt=q.index,wt=1;if(V.wireframe===!0){if(bt=k.getWireframeAttribute(q),bt===void 0)return;wt=2}let Wt=q.drawRange,ae=q.attributes.position,Pt=Wt.start*wt,ie=(Wt.start+Wt.count)*wt;ft!==null&&(Pt=Math.max(Pt,ft.start*wt),ie=Math.min(ie,(ft.start+ft.count)*wt)),bt!==null?(Pt=Math.max(Pt,0),ie=Math.min(ie,bt.count)):ae!=null&&(Pt=Math.max(Pt,0),ie=Math.min(ie,ae.count));let be=ie-Pt;if(be<0||be===1/0)return;xt.setup(H,V,mt,q,bt);let he,pe=$;if(bt!==null&&(he=S.get(bt),pe=nt,pe.setIndex(he)),H.isMesh)V.wireframe===!0?(at.setLineWidth(V.wireframeLinewidth*jt()),pe.setMode(D.LINES)):pe.setMode(D.TRIANGLES);else if(H.isLine){let Fe=V.linewidth;Fe===void 0&&(Fe=1),at.setLineWidth(Fe*jt()),H.isLineSegments?pe.setMode(D.LINES):H.isLineLoop?pe.setMode(D.LINE_LOOP):pe.setMode(D.LINE_STRIP)}else H.isPoints?pe.setMode(D.POINTS):H.isSprite&&pe.setMode(D.TRIANGLES);if(H.isBatchedMesh)if($t.get("WEBGL_multi_draw"))pe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Fe=H._multiDrawStarts,Rt=H._multiDrawCounts,De=H._multiDrawCount,ce=bt?S.get(bt).bytesPerElement:1,Sn=Bt.get(V).currentProgram.getUniforms();for(let ze=0;ze<De;ze++)Sn.setValue(D,"_gl_DrawID",ze),pe.render(Fe[ze]/ce,Rt[ze])}else if(H.isInstancedMesh)pe.renderInstances(Pt,be,H.count);else if(q.isInstancedBufferGeometry){let Fe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Rt=Math.min(q.instanceCount,Fe);pe.renderInstances(Pt,be,Rt)}else pe.render(Pt,be)};function cr(b,N,q,V){U!==null&&b.isNodeMaterial&&U.setObject(V,b),ct===!0&&j.setState(b,q,!1),b.transparent===!0&&b.side===An&&b.forceSinglePass===!1?(b.side=Ke,b.needsUpdate=!0,ni(b,N,V),b.side=Hi,b.needsUpdate=!0,ni(b,N,V),b.side=An):ni(b,N,V)}this.compile=function(b,N,q=null){q===null&&(q=b),U!==null&&U.renderStart(b,N,q),M=K.get(q),M.init(N),T.push(M),q.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),b!==q&&b.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),Et=this.localClippingEnabled,ct=j.init(this.clippingPlanes,Et),ct===!0&&j.setGlobalState(this.clippingPlanes,N),U!==null&&dt.render(M.state.shadowsArray,q,N);let V=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ft=H.material;if(ft)if(Array.isArray(ft))for(let It=0;It<ft.length;It++){let mt=ft[It];cr(mt,q,N,H),V.add(mt)}else cr(ft,q,N,H),V.add(ft)}),M=T.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(b,N,q=null){let V=this.compile(b,N,q);return new Promise(H=>{function ft(){if(V.forEach(function(It){let bt=Bt.get(It).currentProgram;(bt===void 0||bt.isReady())&&V.delete(It)}),V.size===0){H(b);return}setTimeout(ft,10)}$t.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let qi=null;function Cl(b){qi&&qi(b)}function ha(){zn.stop()}function ua(){zn.start()}let zn=new fd;zn.setAnimationLoop(Cl),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(b){qi=b,st.setAnimationLoop(b),b===null?zn.stop():zn.start()},st.addEventListener("sessionstart",ha),st.addEventListener("sessionend",ua),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(b,N);let q=st.enabled===!0&&st.isPresenting===!0,V=R!==null&&(J===null||q)&&R.begin(C,J);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,N,J),M=K.get(b,T.length),M.init(N),M.state.textureUnits=zt.getTextureUnits(),T.push(M),_t.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?pt.setFromArrayCamera(N):z.setFromProjectionMatrix(_t,wn,N.reversedDepth),Et=this.localClippingEnabled,ct=j.init(this.clippingPlanes,Et),w=gt.get(b,p.length),w.init(),p.push(w),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let It=C.xr.getDepthSensingMesh();It!==null&&dn(It,N,-1/0,C.sortObjects)}dn(b,N,0,C.sortObjects),w.finish(),U!==null&&U.updateLights(M.state.lightsArray),C.sortObjects===!0&&w.sort(Dt,de),re=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,re&&At.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),ct===!0&&j.beginShadows();let H=M.state.shadowsArray;if(dt.render(H,b,N),ct===!0&&j.endShadows(),(V&&R.hasRenderPass())===!1){let It=w.opaque,mt=w.transmissive;if(M.setupLights(),N.isArrayCamera){let bt=N.cameras;if(mt.length>0)for(let wt=0,Wt=bt.length;wt<Wt;wt++){let ae=bt[wt];Yi(It,mt,b,ae)}re&&At.render(b);for(let wt=0,Wt=bt.length;wt<Wt;wt++){let ae=bt[wt];da(w,b,ae,ae.viewport)}}else mt.length>0&&Yi(It,mt,b,N),re&&At.render(b),da(w,b,N)}J!==null&&B===0&&(zt.updateMultisampleRenderTarget(J),zt.updateRenderTargetMipmap(J)),V&&R.end(C),b.isScene===!0&&b.onAfterRender(C,b,N),xt.resetDefaultState(),W=-1,Q=null,T.pop(),T.length>0?(M=T[T.length-1],zt.setTextureUnits(M.state.textureUnits),ct===!0&&j.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,p.pop(),p.length>0?w=p[p.length-1]:w=null,U!==null&&U.renderEnd()};function dn(b,N,q,V){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)M.pushLight(b),b.castShadow&&M.pushShadow(b);else if(b.isSprite){let It=N.isArrayCamera?pt:z;if(!b.frustumCulled||b.intersectsFrustum(It)){V&&Nt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(_t);let mt=et.update(b),bt=b.material;bt.visible&&w.push(b,mt,bt,q,Nt.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){let It=N.isArrayCamera?pt:z;if(!b.frustumCulled||b.intersectsFrustum(It)){let mt=et.update(b),bt=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Nt.copy(b.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Nt.copy(mt.boundingSphere.center)),Nt.applyMatrix4(b.matrixWorld).applyMatrix4(_t)),Array.isArray(bt)){let wt=mt.groups;for(let Wt=0,ae=wt.length;Wt<ae;Wt++){let Pt=wt[Wt],ie=bt[Pt.materialIndex];ie&&ie.visible&&w.push(b,mt,ie,q,Nt.z,Pt,N)}}else bt.visible&&w.push(b,mt,bt,q,Nt.z,null,N)}}}let ft=b.children;for(let It=0,mt=ft.length;It<mt;It++)dn(ft[It],N,q,V)}function da(b,N,q,V){let{opaque:H,transmissive:ft,transparent:It}=b;M.setupLightsView(q),ct===!0&&j.setGlobalState(C.clippingPlanes,q),V&&at.viewport(lt.copy(V)),H.length>0&&Ai(H,N,q),ft.length>0&&Ai(ft,N,q),It.length>0&&Ai(It,N,q),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Yi(b,N,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let Pt=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new gn(1,1,{generateMipmaps:!0,type:Pt?un:cn,minFilter:yi,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let ft=M.state.transmissionRenderTarget[V.id],It=V.viewport||lt;ft.setSize(It.z*C.transmissionResolutionScale,It.w*C.transmissionResolutionScale);let mt=C.getRenderTarget(),bt=C.getActiveCubeFace(),wt=C.getActiveMipmapLevel();C.setRenderTarget(ft),C.getClearColor(Z),ut=C.getClearAlpha(),ut<1&&C.setClearColor(16777215,.5),C.clear(),re&&At.render(q);let Wt=C.toneMapping;C.toneMapping=$n;let ae=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),ct===!0&&j.setGlobalState(C.clippingPlanes,V),Ai(b,q,V),zt.updateMultisampleRenderTarget(ft),zt.updateRenderTargetMipmap(ft),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let ie=0,be=N.length;ie<be;ie++){let he=N[ie],{object:pe,geometry:Fe,material:Rt,group:De}=he;if(Rt.side===An&&pe.layers.test(V.layers)){let ce=Rt.side;Rt.side=Ke,Rt.needsUpdate=!0,Zi(pe,q,V,Fe,Rt,De),Rt.side=ce,Rt.needsUpdate=!0,Pt=!0}}Pt===!0&&(zt.updateMultisampleRenderTarget(ft),zt.updateRenderTargetMipmap(ft))}C.setRenderTarget(mt,bt,wt),C.setClearColor(Z,ut),ae!==void 0&&(V.viewport=ae),C.toneMapping=Wt}function Ai(b,N,q){let V=N.isScene===!0?N.overrideMaterial:null;for(let H=0,ft=b.length;H<ft;H++){let It=b[H],{object:mt,geometry:bt,group:wt}=It,Wt=It.material;Wt.allowOverride===!0&&V!==null&&(Wt=V),mt.layers.test(q.layers)&&Zi(mt,N,q,bt,Wt,wt)}}function Zi(b,N,q,V,H,ft){U!==null&&H.isNodeMaterial&&U.setObject(b,H),b.onBeforeRender(C,N,q,V,H,ft),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(C,N,q,V,b,ft),H.transparent===!0&&H.side===An&&H.forceSinglePass===!1?(H.side=Ke,H.needsUpdate=!0,C.renderBufferDirect(q,N,V,H,b,ft),H.side=Hi,H.needsUpdate=!0,C.renderBufferDirect(q,N,V,H,b,ft),H.side=An):C.renderBufferDirect(q,N,V,H,b,ft),b.onAfterRender(C,N,q,V,H,ft)}function hr(b){let N=0;for(let q of b)q.texture!==null&&N++;return N}function ni(b,N,q){N.isScene!==!0&&(N=Qt);let V=Bt.get(b),H=M.state.lights,ft=M.state.shadowsArray,It=H.state.version,mt=tt.getParameters(b,H.state,ft,N,q,M.state.lightProbeGridArray),bt=tt.getProgramCacheKey(mt),wt=V.programs;V.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let Wt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;V.envMap=E.get(b.envMap||V.environment,Wt),V.envMapRotation=V.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,wt===void 0&&(b.addEventListener("dispose",Ht),wt=new Map,V.programs=wt,V.programVariants=new Map);let ae=wt.get(bt);if(ae!==void 0){if(V.currentProgram===ae&&V.lightsStateVersion===It)return Cn(b,mt),ae}else mt.uniforms=tt.getUniforms(b),U!==null&&b.isNodeMaterial&&U.build(b,q,mt),b.onBeforeCompile(mt,C),ae=tt.acquireProgram(mt,bt),wt.set(bt,ae),V.uniforms=mt.uniforms;let Pt=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Pt.clippingPlanes=j.uniform),Cn(b,mt),V.needsLights=Ei(b),V.lightsStateVersion=It,V.needsLights&&(Pt.ambientLightColor.value=H.state.ambient,Pt.sunLights.value=H.state.sun,Pt.sunLightShadows.value=H.state.sunShadow,Pt.directionalLights.value=H.state.directional,Pt.directionalLightShadows.value=H.state.directionalShadow,Pt.spotLights.value=H.state.spot,Pt.spotLightShadows.value=H.state.spotShadow,Pt.rectAreaLights.value=H.state.rectArea,Pt.ltc_1.value=H.state.rectAreaLTC1,Pt.ltc_2.value=H.state.rectAreaLTC2,Pt.pointLights.value=H.state.point,Pt.pointLightShadows.value=H.state.pointShadow,Pt.hemisphereLights.value=H.state.hemi,Pt.sunShadowMatrix.value=H.state.sunShadowMatrix,Pt.sunShadowCascade.value=H.state.sunShadowCascade,Pt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Pt.spotLightMatrix.value=H.state.spotLightMatrix,Pt.spotLightMap.value=H.state.spotLightMap,Pt.pointShadowMatrix.value=H.state.pointShadowMatrix),V.numLightProbeGrids=hr(M.state.lightProbeGridArray),V.currentProgram=ae,V.uniformsList=null,ae}function xs(b,N,q,V,H){let ft=Bt.get(b),It=ft.currentProgram.id+","+V+","+H,mt=ft.programVariants.get(It);return mt===void 0?(mt=ni(b,N,q),ft.programVariants.set(It,mt)):(ft.currentProgram=mt,ft.uniformsList=null,ft.outputColorSpace=V,ft.toneMapping=H),mt}function vs(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=er.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Cn(b,N){let q=Bt.get(b);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function Rn(b,N,q,V,H){N.isScene!==!0&&(N=Qt),zt.resetTextureUnits();let ft=N.fog,It=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,mt=J===null?C.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:le.workingColorSpace,bt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,wt=E.get(V.envMap||It,bt),Wt=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ae=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Pt=!!q.morphAttributes.position,ie=!!q.morphAttributes.normal,be=!!q.morphAttributes.color,he=$n;V.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(he=C.toneMapping);let pe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Fe=pe!==void 0?pe.length:0,Rt=Bt.get(V),De=M.state.lights;if(ct===!0&&(Et===!0||b!==Q)){let Me=b===Q&&V.id===W;j.setState(V,b,Me)}let ce=!1,Sn=!1;V.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==De.state.version||H.isBatchedMesh&&Rt.batching===!1||!H.isBatchedMesh&&Rt.batching===!0||H.isBatchedMesh&&Rt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Rt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Rt.instancing===!1||!H.isInstancedMesh&&Rt.instancing===!0||H.isSkinnedMesh&&Rt.skinning===!1||!H.isSkinnedMesh&&Rt.skinning===!0||H.isInstancedMesh&&Rt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Rt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Rt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Rt.instancingMorph===!1&&H.morphTexture!==null||Rt.envMap!==wt||V.fog===!0&&Rt.fog!==ft||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==j.numPlanes||Rt.numIntersection!==j.numIntersection)||Rt.vertexAlphas!==Wt||Rt.vertexTangents!==ae||Rt.morphTargets!==Pt||Rt.morphNormals!==ie||Rt.morphColors!==be||Rt.morphTargetsCount!==Fe||Rt.numLightProbeGrids!==hr(M.state.lightProbeGridArray)?ce=!0:(Rt.outputColorSpace!==mt||Rt.toneMapping!==he)&&(Sn=!0):(ce=!0,Rt.__version=V.version);let ze=Rt.currentProgram;(ce===!0||Sn===!0)&&(ze=Sn===!0?xs(V,N,H,mt,he):ni(V,N,H),U&&V.isNodeMaterial&&U.onUpdateProgram(V,ze,Rt));let ii=!1,bn=!1,In=!1,oe=ze.getUniforms(),Ne=Rt.uniforms;if(at.useProgram(ze.program)&&(ii=!0,bn=!0,In=!0),V.id!==W&&(W=V.id,bn=!0),ii||Q!==b){at.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),oe.setValue(D,"projectionMatrix",b.projectionMatrix),oe.setValue(D,"viewMatrix",b.matrixWorldInverse);let we=oe.map.cameraPosition;we!==void 0&&we.setValue(D,Zt.setFromMatrixPosition(b.matrixWorld)),_e.logarithmicDepthBuffer&&oe.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&oe.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),Q!==b&&(Q=b,bn=!0,In=!0)}if(Rt.needsLights&&(De.state.sunShadowMap.length>0&&oe.setValue(D,"sunShadowMap",De.state.sunShadowMap,zt),De.state.directionalShadowMap.length>0&&oe.setValue(D,"directionalShadowMap",De.state.directionalShadowMap,zt),De.state.spotShadowMap.length>0&&oe.setValue(D,"spotShadowMap",De.state.spotShadowMap,zt),De.state.pointShadowMap.length>0&&oe.setValue(D,"pointShadowMap",De.state.pointShadowMap,zt)),H.isSkinnedMesh){oe.setOptional(D,H,"bindMatrix"),oe.setOptional(D,H,"bindMatrixInverse");let Me=H.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),oe.setValue(D,"boneTexture",Me.boneTexture,zt))}H.isBatchedMesh&&(oe.setOptional(D,H,"batchingTexture"),oe.setValue(D,"batchingTexture",H._matricesTexture,zt),oe.setOptional(D,H,"batchingIdTexture"),oe.setValue(D,"batchingIdTexture",H._indirectTexture,zt),oe.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&oe.setValue(D,"batchingColorTexture",H._colorsTexture,zt));let je=q.morphAttributes;if((je.position!==void 0||je.normal!==void 0||je.color!==void 0)&&I.update(H,q,ze),(bn||Rt.receiveShadow!==H.receiveShadow)&&(Rt.receiveShadow=H.receiveShadow,oe.setValue(D,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(Ne.envMapIntensity.value=N.environmentIntensity),Ne.dfgLUT!==void 0&&(Ne.dfgLUT.value=Cx()),bn){if(oe.setValue(D,"toneMappingExposure",C.toneMappingExposure),Rt.needsLights&&Be(Ne,In),ft&&V.fog===!0&&ht.refreshFogUniforms(Ne,ft),ht.refreshMaterialUniforms(Ne,V,yt,Ft,M.state.transmissionRenderTarget[b.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Me=y,we=0;for(let X of M.state.lightProbeGridArray)X.texture!==null&&(Me.textures[we]=X.texture,Me.min[we]=X.boundingBox.min,Me.max[we]=X.boundingBox.max,Me.resolution[we]=X.resolution,Me.intensity[we]=X.intensity,we++);for(let X in Me)Me[X].length=we;Ne.probesSH.value=Me.textures,Ne.probesMin.value=Me.min,Ne.probesMax.value=Me.max,Ne.probesResolution.value=Me.resolution,Ne.probesIntensity.value=Me.intensity}er.upload(D,vs(Rt),Ne,zt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(er.upload(D,vs(Rt),Ne,zt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&oe.setValue(D,"center",H.center),oe.setValue(D,"modelViewMatrix",H.modelViewMatrix),oe.setValue(D,"normalMatrix",H.normalMatrix),oe.setValue(D,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){let Me=V.uniformsGroups;for(let we=0,X=Me.length;we<X;we++){let rt=Me[we];Mt.update(rt,ze),Mt.bind(rt,ze)}}return ze}function Be(b,N){b.ambientLightColor.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Ei(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(b,N,q){let V=Bt.get(b);V.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Bt.get(b.texture).__webglTexture=N,Bt.get(b.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){let q=Bt.get(b);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,q=0){J=b,Y=N,B=q;let V=null,H=!1,ft=!1;if(b){let mt=Bt.get(b);if(mt.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(D.FRAMEBUFFER,mt.__webglFramebuffer),lt.copy(b.viewport),vt.copy(b.scissor),Ot=b.scissorTest,at.viewport(lt),at.scissor(vt),at.setScissorTest(Ot),W=-1;return}else if(mt.__webglFramebuffer===void 0)zt.setupRenderTarget(b);else if(mt.__hasExternalTextures)zt.rebindTextures(b,Bt.get(b.texture).__webglTexture,Bt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Wt=b.depthTexture;if(mt.__boundDepthTexture!==Wt){if(Wt!==null&&Bt.has(Wt)&&(b.width!==Wt.image.width||b.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(b)}}let bt=b.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(ft=!0);let wt=Bt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(wt[N])?V=wt[N][q]:V=wt[N],H=!0):b.samples>0&&zt.useMultisampledRTT(b)===!1?V=Bt.get(b).__webglMultisampledFramebuffer:Array.isArray(wt)?V=wt[q]:V=wt,lt.copy(b.viewport),vt.copy(b.scissor),Ot=b.scissorTest}else lt.copy(Ut).multiplyScalar(yt).round(),vt.copy(te).multiplyScalar(yt).round(),Ot=Yt;if(q!==0&&(V=P),at.bindFramebuffer(D.FRAMEBUFFER,V)&&at.drawBuffers(b,V),at.viewport(lt),at.scissor(vt),at.setScissorTest(Ot),H){let mt=Bt.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,mt.__webglTexture,q)}else if(ft){let mt=N;for(let bt=0;bt<b.textures.length;bt++){let wt=Bt.get(b.textures[bt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+bt,wt.__webglTexture,q,mt)}}else if(b!==null&&q!==0){let mt=Bt.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,mt.__webglTexture,q)}W=-1};function Rl(b){let N=Bt.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=_e.textureFormatReadable(b.format),N.__typeReadable=_e.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,q,V,H,ft,It,mt=0){if(!(b&&b.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&It!==void 0&&(bt=bt[It]),Array.isArray(bt)&&(bt=bt[0]),bt){let wt=at.getBoundFramebuffer(D.READ_FRAMEBUFFER);at.bindFramebuffer(D.READ_FRAMEBUFFER,bt);try{let Wt=b.textures[mt],ae=Wt.format,Pt=Wt.type;b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+mt);let ie=Rl(Wt);if(ie.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-V&&q>=0&&q<=b.height-H&&D.readPixels(N,q,V,H,ot.convert(ae),ot.convert(Pt),ft)}finally{at.bindFramebuffer(D.READ_FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(b,N,q,V,H,ft,It,mt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&It!==void 0&&(bt=bt[It]),Array.isArray(bt)&&(bt=bt[0]),bt)if(N>=0&&N<=b.width-V&&q>=0&&q<=b.height-H){let wt=at.getBoundFramebuffer(D.READ_FRAMEBUFFER);at.bindFramebuffer(D.READ_FRAMEBUFFER,bt);let Wt=b.textures[mt],ae=Wt.format,Pt=Wt.type;b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+mt);let ie=Rl(Wt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,be),D.bufferData(D.PIXEL_PACK_BUFFER,ft.byteLength,D.STREAM_READ),D.readPixels(N,q,V,H,ot.convert(ae),ot.convert(Pt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(D.READ_FRAMEBUFFER,wt);let he=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Nu(D,he,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,be),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ft),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(be),D.deleteSync(he),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,q=0){let V=Math.pow(2,-q),H=Math.floor(b.image.width*V),ft=Math.floor(b.image.height*V),It=N!==null?N.x:0,mt=N!==null?N.y:0;zt.setTexture2D(b,0),at.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,It,mt,H,ft),at.unbindTexture()},this.copyTextureToTexture=function(b,N,q=null,V=null,H=0,ft=0){let It,mt,bt,wt,Wt,ae,Pt,ie,be,he=b.isCompressedTexture?b.mipmaps[ft]:b.image;if(q!==null)It=q.max.x-q.min.x,mt=q.max.y-q.min.y,bt=q.isBox3?q.max.z-q.min.z:1,wt=q.min.x,Wt=q.min.y,ae=q.isBox3?q.min.z:0;else{let oe=Math.pow(2,-H);It=Math.floor(b.width*oe),mt=Math.floor(b.height*oe),b.isDataArrayTexture?bt=he.depth:b.isData3DTexture?bt=Math.floor(he.depth*oe):bt=1,wt=0,Wt=0,ae=0}V!==null?(Pt=V.x,ie=V.y,be=V.z):(Pt=0,ie=0,be=0);let pe=ot.convert(N.format),Fe=ot.convert(N.type),Rt;N.isData3DTexture?(zt.setTexture3D(N,0),Rt=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(zt.setTexture2DArray(N,0),Rt=D.TEXTURE_2D_ARRAY):(zt.setTexture2D(N,0),Rt=D.TEXTURE_2D),at.activeTexture(D.TEXTURE0),at.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),at.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),at.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let De=at.getParameter(D.UNPACK_ROW_LENGTH),ce=at.getParameter(D.UNPACK_IMAGE_HEIGHT),Sn=at.getParameter(D.UNPACK_SKIP_PIXELS),ze=at.getParameter(D.UNPACK_SKIP_ROWS),ii=at.getParameter(D.UNPACK_SKIP_IMAGES);at.pixelStorei(D.UNPACK_ROW_LENGTH,he.width),at.pixelStorei(D.UNPACK_IMAGE_HEIGHT,he.height),at.pixelStorei(D.UNPACK_SKIP_PIXELS,wt),at.pixelStorei(D.UNPACK_SKIP_ROWS,Wt),at.pixelStorei(D.UNPACK_SKIP_IMAGES,ae);let bn=b.isDataArrayTexture||b.isData3DTexture,In=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let oe=Bt.get(b),Ne=Bt.get(N),je=Bt.get(oe.__renderTarget),Me=Bt.get(Ne.__renderTarget);at.bindFramebuffer(D.READ_FRAMEBUFFER,je.__webglFramebuffer),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let we=0;we<bt;we++)bn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Bt.get(b).__webglTexture,H,ae+we),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Bt.get(N).__webglTexture,ft,be+we)),D.blitFramebuffer(wt,Wt,wt+It,Wt+mt,Pt,ie,Pt+It,ie+mt,D.DEPTH_BUFFER_BIT,D.NEAREST);at.bindFramebuffer(D.READ_FRAMEBUFFER,null),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||Bt.has(b)){let oe=Bt.get(b),Ne=Bt.get(N);at.bindFramebuffer(D.READ_FRAMEBUFFER,O),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,G);for(let je=0;je<bt;je++)bn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,oe.__webglTexture,H,ae+je):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,oe.__webglTexture,H),In?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ne.__webglTexture,ft,be+je):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ne.__webglTexture,ft),H!==0?D.blitFramebuffer(wt,Wt,wt+It,Wt+mt,Pt,ie,Pt+It,ie+mt,D.COLOR_BUFFER_BIT,D.NEAREST):In?D.copyTexSubImage3D(Rt,ft,Pt,ie,be+je,wt,Wt,It,mt):D.copyTexSubImage2D(Rt,ft,Pt,ie,wt,Wt,It,mt);at.bindFramebuffer(D.READ_FRAMEBUFFER,null),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else In?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(Rt,ft,Pt,ie,be,It,mt,bt,pe,Fe,he.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(Rt,ft,Pt,ie,be,he.width,he.height,bt,pe,he.data):D.texSubImage3D(Rt,ft,Pt,ie,be,It,mt,bt,pe,Fe,he):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ft,Pt,ie,It,mt,pe,Fe,he.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ft,Pt,ie,he.width,he.height,pe,he.data):D.texSubImage2D(D.TEXTURE_2D,ft,Pt,ie,It,mt,pe,Fe,he);at.pixelStorei(D.UNPACK_ROW_LENGTH,De),at.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ce),at.pixelStorei(D.UNPACK_SKIP_PIXELS,Sn),at.pixelStorei(D.UNPACK_SKIP_ROWS,ze),at.pixelStorei(D.UNPACK_SKIP_IMAGES,ii),ft===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&D.generateMipmap(Rt),at.unbindTexture()},this.initRenderTarget=function(b){Bt.get(b).__webglFramebuffer===void 0&&zt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?zt.setTextureCube(b,0):b.isData3DTexture?zt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?zt.setTexture2DArray(b,0):zt.setTexture2D(b,0),at.unbindTexture()},this.resetState=function(){Y=0,B=0,J=null,at.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var Td=ma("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");var wd=ma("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");var lh=(i,t=i)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e},En=()=>new Promise(i=>{let t=new MessageChannel;t.port1.onmessage=()=>{t.port1.close(),i()},t.port2.postMessage(0)}),Bn=i=>new Promise(t=>{let e=i.getContext(),n=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);e.flush();let s=()=>{e.isContextLost()||e.getSyncParameter(n,e.SYNC_STATUS)===e.SIGNALED?(e.deleteSync(n),t()):setTimeout(s,4)};setTimeout(s,4)}),Ad=0,Ti=async(i,t)=>{for(let e=0;e<i;e++)performance.now()-Ad>12&&(await En(),Ad=performance.now()),t(e)};function or(i,t,e=2,n=!0,s=i){let r=new Float32Array(i*s),a=ms(i,s,n);return a.pret=Ti(s,o=>{for(let l=0;l<i;l++)r[o*i+l]=t(l/i,o/s)}).then(()=>Ti(s,wl(r,i,s,e,a))).then(()=>{a.needsUpdate=!0}),a}function ms(i,t=i,e=!1){let n=new Di(new Uint8Array(i*t*4),i,t);return e&&(n.wrapS=n.wrapT=Li),n.magFilter=Ze,n.minFilter=yi,n.generateMipmaps=!0,n.anisotropy=16,n}var wl=(i,t,e,n,s)=>{let r=s.image.data;return a=>{let o=a*t,l=(a+e-1)%e*t,c=(a+1)%e*t;for(let h=0;h<t;h++){let u=(i[o+(h+t-1)%t]-i[o+(h+1)%t])*n,d=(i[l+h]-i[c+h])*n,f=127.5/Math.sqrt(u*u+d*d+1),_=(o+h)*4;r[_]=u*f+127.5,r[_+1]=d*f+127.5,r[_+2]=f+127.5,r[_+3]=255}}},bi=i=>i-Math.floor(i),ei=(i,t)=>bi(Math.sin(i*127.1+t*311.7)*43758.5453),Tl=Float32Array.from({length:16384},(i,t)=>ei(t,11)),ar=(i,t,e)=>{let n=Math.floor(i),s=Math.floor(t),r=i-n,a=t-s,o=r*r*(3-2*r),l=a*a*(3-2*a),c=n%e,h=(n+1)%e,u=s%e*127,d=(s+1)%e*127;return(Tl[c+u&16383]*(1-o)+Tl[h+u&16383]*o)*(1-l)+(Tl[c+d&16383]*(1-o)+Tl[h+d&16383]*o)*l},Ed=()=>or(1024,i=>{let t=bi(i*4);return(t<.94?(t/.94)**1.6:(1-t)/.06)*1.25+.0022*ei(Math.floor(i*1024),7)},36,!0,4),Cd=()=>{let t=ms(512,64,!0),e=t.image.data;for(let n=0;n<64;n++)for(let s=0;s<512;s++){let r=bi(s/512*4),a=255*(.7+.3*Math.sin(Math.PI*r**1.5))*(.93+.07*ei(s,1))*(.95+.05*ei((s>>1)+3*n,5)),o=(n*512+s)*4;e[o]=e[o+1]=e[o+2]=a,e[o+3]=255}return t.colorSpace=Ge,t.needsUpdate=!0,t},Rd=()=>{let t=ms(256,256,!0),e=t.image.data;for(let n=0;n<256;n++)for(let s=0;s<256;s++){let r=s/256,a=n/256,o=.52*ar(r*5,a*5,5)+.3*ar(r*13,a*13,13)+.18*ar(r*31,a*31,31),l=(n*256+s)*4;e[l]=e[l+1]=e[l+2]=255*o,e[l+3]=255}return t.needsUpdate=!0,t},Id=()=>{let i=lh(768,384),t=i.getContext("2d");t.textAlign="center",t.fillStyle="#fff",t.font='210px "Pinyon Script", cursive',t.fillText("Ras",384,220),t.font='58px "Marcellus", serif',"letterSpacing"in t&&(t.letterSpacing="14px"),t.fillText("VERSAILLES",391,330);let e=new Ui(i);return e.anisotropy=16,e},Pd=()=>or(4,(i,t)=>.5*ei(Math.floor(t*256),3)+.5*ar(1,t*60,60),1.1,!0,256),Ld=()=>or(512,(i,t)=>{let e=0;for(let n=Math.max(-1,Math.floor(t*5-.72));n<Math.min(6,t*5+.72);n++)for(let s=Math.max(-1,Math.floor(i*5-1.22));s<Math.min(6,i*5+.72);s++){let r=Math.hypot(i*5-s-(n%2?.5:0),t*5-n);r<.72&&(e=.4+.5*Math.sin(r*34)*.22+r*.5)}return e},9),Dd=()=>or(256,(i,t)=>.5+.5*Math.sin((i*6+.32*Math.sin(t*Math.PI*8))*Math.PI*2)*Math.cos(t*Math.PI*16),5);async function Px(){let i=new Uint8Array(await new Response(new Blob([Td]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),t=i.length/4,e=new Uint8Array(i.length);for(let n=0,s=0;n<i.length;n++)s=s+i[n]&255,e[n%t*4+(n/t|0)]=s;return e}async function Al(i,t=0,e=16777215){let n=await Px(),s=n.length/4,r=new Uint16Array(s*4),a=$r.toHalfFloat;for(let p=0;p<s;p++){let T=2**(n[p*4+3]-128)/255,R=T*Math.max(n[p*4],n[p*4+1],n[p*4+2]),C=T*Math.min(1,R)**.9*.8,L=(n[p*4]+n[p*4+1]+n[p*4+2])/3;for(let U=0;U<3;U++)r[p*4+U]=a((n[p*4+U]*.4+L*.6)*C);r[p*4+3]=a(1)}let o=new Di(r,128,64,Mn,un);o.magFilter=o.minFilter=Ze,o.wrapS=Li,o.flipY=!0,o.needsUpdate=!0;let l=new fi,c=new nr(i),h=new Le(new zi(60,48,32),new gi({map:o,color:e,side:Ke}));h.rotation.y=t,l.add(h);let u=(p,T,R,C,L,U,P)=>{let O=new xi(p,T,12,12),G=O.attributes.position,Y=new Float32Array(G.count*3).fill(0),B=new ee(P);for(let W=0;W<G.count;W++){let Q=Math.abs(G.getX(W)/p*2),lt=Math.abs(G.getY(W)/T*2),vt=U*(1-.8*Q**3)*(1-.8*lt**3);B.toArray(Y,W*3);for(let Ot of[0,1,2])Y[W*3+Ot]*=vt}O.setAttribute("color",new $e(Y,3));let J=new Le(O,new gi({vertexColors:!0,side:An}));return J.position.set(R,C,L),J.lookAt(0,0,0),l.add(J),J},d=u(9,54,-40,10,14,11,16777215);u(4,44,42,4,4,8,16771531),u(44,12,4,44,16,7,16777215),u(2.4,40,-20,-8,46,5,16777215),u(30,5,10,-42,18,2.4,16768174),u(5,9,26,22,34,7,16774370),u(5,9,33,21,27,7,16774370);for(let[p,T]of[[-24,20],[20,-16],[-8,-34]])u(10,26,p,T,40,.02,16777215);let f=new ps(16,{type:un,colorSpace:es}),_=new ke(90,1,.1,100),v=new _n,m=p=>{i.setRenderTarget(f);let T=i.compileAsync(p,_);return i.setRenderTarget(null),T.then(()=>Bn(i))};await m(l);for(let p of[h,d])i.setRenderTarget(f),i.render(p,_),i.setRenderTarget(null),await Bn(i);let g=[],x=c._cubeMapGenerator,A=x.render,y=new Set;x.render=(p,T,R)=>g.push([p,T,R,Object.entries(R.uniforms).map(([C,L])=>[C,L.value])]);let w=c.fromScene(l,.006,.1,100,{size:512}).texture;return await Bn(i),{carte:w,pret:(async()=>{for(let[p,T,R,C]of g){y.has(R)||(y.add(R),await m(new Le(v,R)));for(let[L,U]of C)R.uniforms[L].value=U;A.call(x,p,T,R),await Bn(i)}c.dispose(),o.dispose(),f.dispose(),v.dispose(),l.traverse(p=>{p.geometry?.dispose(),p.material?.dispose()})})()}}function Nd(i=640,t=1600){let e=new Uint8Array(i*t*4),n=new Float32Array(i*t),s=ms(i,t),r=ms(i,t);r.colorSpace=Ge,s.wrapS=r.wrapS=Li,r.image.data=e;let a=createImageBitmap(new Blob([wd],{type:"image/webp"})).then(async o=>{let l=lh(i,t).getContext("2d",{willReadFrequently:!0});l.drawImage(o,0,0,i,t);let c=l.getImageData(0,0,i,t).data;await Ti(t,h=>{for(let u=0;u<i;u++){let d=h*i+u,f=c[((t-1-h)*i+u)*4]/255,_=u/i,v=h/t,m=Math.min(1,f*1.35)**1.5,g=.8+.4*ar(_*5,v*12,64)+.12*ar(_*40,v*100,128);n[d]=f;let x=d*4,A=(.16+.84*m)*g;e[x]=96*A,e[x+1]=47*A*(.86+.14*m),e[x+2]=25*A*(.8+.2*m),e[x+3]=255}}),await Ti(t,wl(n,i,t,i/130,s)),r.needsUpdate=s.needsUpdate=!0});return{map:r,relief:s,pret:a}}var Lx=i=>bi((i.getTime()-Date.UTC(2e3,0,6,18,14))/864e5/29.530588853),Si={y:.5,R:.37,b:.155,d:.2};function Ud(i,t){let e=lh(i),n=e.getContext("2d"),s=i/2,r=Math.PI*2,a="#ffdf9c";n.translate(s,s);let o=(x,A,y,w=0,M=0)=>{let p=n.createRadialGradient(w,M,x,w,M,A);return y.forEach(([T,R])=>p.addColorStop(T,R)),p},l=(x,A=0,y=0)=>{n.beginPath(),n.arc(A,y,x,0,r)},c=[[0,"#40609a"],[.45,"#274279"],[.8,"#152650"],[1,"#0a132c"]];n.fillStyle=o(0,s,c),n.fillRect(-s,-s,i,i);let h=(x,A,y)=>{for(let w=0;w<A;w++)n.save(),n.rotate(w/A*r),n.translate(0,-x),y(w),n.restore()};n.fillStyle=n.strokeStyle=a,n.lineWidth=s*.005;for(let x of[.935,.61,.625])l(s*x),n.stroke();h(s*.958,60,x=>x%5?n.fillRect(-s*.0024,-s*.015,s*.0048,s*.03):n.fillRect(-s*.0055,-s*.024,s*.011,s*.046)),n.textAlign="center",n.textBaseline="alphabetic",n.font=`${s*.25}px "Pinyon Script", cursive`,n.fillText("Ras",0,-s*.3),n.lineWidth=s*.004,n.strokeText("Ras",0,-s*.3),n.font=`${s*.05}px "Marcellus", serif`,"letterSpacing"in n&&(n.letterSpacing=s*.016+"px"),n.fillText("VERSAILLES",s*.008,-s*.215),"letterSpacing"in n&&(n.letterSpacing="0px");let u=(x,A,y)=>{n.fillStyle="#fffaf0",n.fillRect(s*x-s*A/2,-s*.052,s*A,s*.104),n.fillStyle="#0a1124",n.font=`${s*.074}px "Marcellus", serif`,n.textBaseline="middle",n.fillText(y,s*x,s*.006)};u(.745,.15,t.getDate()),u(-.735,.215,["DIM","LUN","MAR","MER","JEU","VEN","SAM"][t.getDay()]);let{y:d,R:f,b:_,d:v}=Si;n.save(),n.translate(0,s*d),n.beginPath(),n.arc(0,0,s*f,Math.PI,0),n.closePath(),n.clip(),n.fillStyle=o(0,s*f,[[0,"#24407c"],[1,"#060c22"]]),n.fillRect(-s,-s,i,i),n.fillStyle=a;for(let x=0;x<46;x++){let A=-Math.PI*bi(x*.618),y=s*f*Math.sqrt(bi(x*.377+.1)),w=s*(x%9?.0022:.0052)*(1+bi(x*.71));n.beginPath();for(let M=0;M<8;M++){let p=M/8*r,T=M%2?w*.4:w*1.6;n.lineTo(Math.cos(A)*y+Math.cos(p)*T,Math.sin(A)*y+Math.sin(p)*T)}n.fill()}let m=Lx(t);for(let x of[m,m-1,m+1]){let A=Math.PI*(1-x),y=Math.cos(A)*s*v,w=-Math.sin(A)*s*v;if(!(x<-.5||x>1.5)){n.fillStyle=o(0,s*.14,[[0,"#fff3cf"],[.7,"#ffdc93"],[1,"#e2ad55"]],y-s*.03,w-s*.03),l(s*.132,y,w),n.fill(),n.save(),l(s*.132,y,w),n.clip();for(let M=0;M<26;M++){let p=ei(M,1)*r,T=Math.sqrt(ei(M,2))*.13,R=(M<9?.03+.03*ei(M,3):.003+.009*ei(M,3))*s,C=y+Math.cos(p)*T*s,L=w+Math.sin(p)*T*s;n.fillStyle=o(0,R,M<9?[[0,"rgba(130,88,40,.42)"],[1,"rgba(150,104,48,0)"]]:[[0,"rgba(140,96,44,.24)"],[.7,"rgba(140,96,44,.16)"],[.85,"rgba(255,246,218,.32)"],[1,"rgba(255,246,218,0)"]],C,L),l(R,C,L),n.fill()}n.restore()}}n.fillStyle=o(s*f*.72,s*f,[[0,"rgba(0,2,14,0)"],[1,"rgba(0,2,14,.72)"]]),n.fillRect(-s,-s,i,i),n.shadowColor="rgba(0,2,14,.85)",n.shadowBlur=s*.045,n.fillStyle=o(0,s,c,0,-s*d);for(let x of[-1,1])l(s*_,x*s*v),n.fill();n.shadowColor="transparent",n.restore();let g=new Ui(e);return g.colorSpace=Ge,g.anisotropy=16,g}var Fd=()=>{let i=Array.from({length:720},(t,e)=>ei(e,5));return or(512,(t,e)=>{let n=t*2-1,s=e*2-1,r=Math.hypot(n,s);return .5+.2*i[Math.floor(bi(Math.atan2(s,n)/Math.PI/2+r*.45+2)*719)]},2.4,!1)},Od=(i=1024)=>{let t=Array.from({length:2048},(e,n)=>bi(Math.sin(n*91.7)*4375.5));return or(i,(e,n)=>{let s=e*2-1,r=1-n*2,a=Math.sqrt(s*s+r*r),o=Math.sqrt(s*s+(r-Si.y)**2);if(a>1||r<Si.y&&o<Si.R&&Math.hypot(Math.abs(s)-Si.d,r-Si.y)>Si.b||Math.abs(r)<.06&&Math.abs(Math.abs(s)-.74)<.12)return .5;let l=Math.atan2(r,s);return a<.61?.5+.3*Math.sin(l*84+2.4*Math.sin(a*88))*Math.min(1,a*5)*Math.min(1,Math.max(0,Math.hypot(s/.36,(r+.33)/.2)-.85)*2.2):.5+.16*t[Math.floor((l/Math.PI/2+.5)*2047)]},2.2,!1)};var Dx=new Float64Array(1),nS=new Int32Array(Dx.buffer);function Bd(i,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let w=0;w<r;w++)a[3*w+0]=s.getX(w),a[3*w+1]=s.getY(w),a[3*w+2]=s.getZ(w)}let o=Math.cos(t),l=(1+1e-10)/e,c=r/3,h=new Float64Array(c*3);for(let w=0;w<c;w++){let M=9*w,p=a[M+0],T=a[M+1],R=a[M+2],C=a[M+3],L=a[M+4],U=a[M+5],P=a[M+6],O=a[M+7],G=a[M+8],Y=P-C,B=O-L,J=G-U,W=p-C,Q=T-L,lt=R-U,vt=B*lt-J*Q,Ot=J*W-Y*lt,Z=Y*Q-B*W,ut=1/(Math.sqrt(vt*vt+Ot*Ot+Z*Z)||1);h[3*w+0]=vt*ut,h[3*w+1]=Ot*ut,h[3*w+2]=Z*ut}let u=new Int32Array(r),d=new Float64Array(r*3),f=1;for(;f<r*2;)f<<=1;let _=f-1,v=new Int32Array(f),m=0;for(let w=0;w<r;w++){let M=3*w,p=Math.trunc(a[M+0]*l),T=Math.trunc(a[M+1]*l),R=Math.trunc(a[M+2]*l),C=(Math.imul(p,73856093)^Math.imul(T,19349663)^Math.imul(R,83492791))&_;for(;;){let L=v[C];if(L===0){let P=3*m;d[P+0]=p,d[P+1]=T,d[P+2]=R,v[C]=m+1,u[w]=m++;break}let U=3*(L-1);if(d[U+0]===p&&d[U+1]===T&&d[U+2]===R){u[w]=L-1;break}C=C+1&_}}let g=new Int32Array(m+1);for(let w=0;w<r;w++)g[u[w]+1]++;for(let w=0;w<m;w++)g[w+1]+=g[w];let x=new Int32Array(r),A=g.slice(0,m);for(let w=0;w<c;w++){let M=3*w;x[A[u[M+0]]++]=w,x[A[u[M+1]]++]=w,x[A[u[M+2]]++]=w}let y=new Float32Array(r*3);for(let w=0;w<c;w++){let M=3*w,p=h[M+0],T=h[M+1],R=h[M+2];for(let C=0;C<3;C++){let L=M+C,U=u[L],P=0,O=0,G=0;for(let B=g[U],J=g[U+1];B<J;B++){let W=3*x[B],Q=h[W+0],lt=h[W+1],vt=h[W+2];p*Q+T*lt+R*vt>o&&(P+=Q,O+=lt,G+=vt)}let Y=1/(Math.sqrt(P*P+O*O+G*G)||1);y[3*L+0]=P*Y,y[3*L+1]=O*Y,y[3*L+2]=G*Y}}return n.setAttribute("normal",new $e(y,3,!1)),n}var Qe=Math.PI*2,{lerp:Nx,smoothstep:zd}=Qn,gs=(i,t,e=.1,n=12)=>{let s=new ss(i,{depth:t-2*e,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:1,curveSegments:n});return s.translate(0,0,-(t-2*e)/2),s};function _s({R:i,n:t,e=.7,creux:n=.75,bras:s=5,jante:r=1.3,moyeu:a=1.5,larg:o=.55}){let l=new ln,c=i-n;for(let u=0;u<t;u++)for(let[d,f]of[[0,c],[.3,c],[.42,i],[.62,i],[.74,c]]){let _=(u+d)/t*Qe;l[u||d?"lineTo":"moveTo"](Math.cos(_)*f,Math.sin(_)*f)}let h=c-r;if(s&&h>a+.8)for(let u=0;u<s;u++){let d=new vn,f=u/s*Qe,_=f+Qe/s,v=o/h,m=Math.min(o/a,Qe/s/2-.05);d.absarc(0,0,h,f+v,_-v,!1),d.absarc(0,0,a,_-m,f+m,!0),l.holes.push(d)}return gs(l,e,.09,10)}function kd(i,t){let e=new ln,n=15;for(let s=0;s<n;s++)for(let[r,a]of[[0,i*.72],[.35,i*.74],[.62,i],[.8,i*.985],[.62,i*.8]]){let o=(s+r)/n*Qe;e[s||r?"lineTo":"moveTo"](Math.cos(o)*a,Math.sin(o)*a)}for(let s=0;s<4;s++){let r=new vn,a=s/4*Qe;r.absarc(0,0,i*.55,a+.25,a+Qe/4-.25,!1),r.absarc(0,0,.8,a+Qe/4-.5,a+.5,!0),e.holes.push(r)}return gs(e,t,.06,8)}function Vd(i){let t=new ln;return t.moveTo(-.45,-4.2),t.lineTo(-.55,-3.5),t.lineTo(-.3,-3.4),t.lineTo(-.45,-.8),t.quadraticCurveTo(-2.6,-.3,-3.1,1.5),t.lineTo(-2.3,1.7),t.quadraticCurveTo(-1.7,.8,0,.8),t.quadraticCurveTo(1.7,.8,2.3,1.7),t.lineTo(3.1,1.5),t.quadraticCurveTo(2.6,-.3,.45,-.8),t.lineTo(.3,-3.4),t.lineTo(.55,-3.5),t.lineTo(.45,-4.2),t.lineTo(.15,-3.7),t.lineTo(-.15,-3.7),gs(t,i,.05,6)}function hh(i,t,e,n=1.5){let s=[];for(let[c,h,u]of i)for(let d=0;d<72;d++){let f=d/72*Qe;s.push([c+Math.cos(f)*u,h+Math.sin(f)*u])}s.sort((c,h)=>c[0]-h[0]||c[1]-h[1]);let r=(c,h,u)=>(h[0]-c[0])*(u[1]-c[1])-(h[1]-c[1])*(u[0]-c[0]),a=c=>{let h=[];for(let u of c){for(;h.length>1&&r(h.at(-2),h.at(-1),u)<=0;)h.pop();h.push(u)}return h.pop(),h},o=[...a(s),...a([...s].reverse())];o=o.flatMap((c,h)=>{let u=o[(h+1)%o.length],d=Math.max(1,Math.ceil(Math.hypot(u[0]-c[0],u[1]-c[1])/.8));return Array.from({length:d},(f,_)=>[c[0]+(u[0]-c[0])*_/d,c[1]+(u[1]-c[1])*_/d])});let l=new ln(o.map(([c,h])=>{let u=Math.hypot(c,h),d=u>t?t/u:1;return new it(c*d,h*d)}));for(let[c,h,u]of e){let d=new vn;d.absarc(c,h,u,0,Qe,!0),l.holes.push(d)}return gs(l,n,.3,20)}var lr=(i,t,e=[],n=.12)=>{let s=new ln;s.absarc(0,0,i,0,Qe,!1);for(let[r,a,o]of e){let l=new vn;l.absarc(r,a,o,0,Qe,!0),s.holes.push(l)}return gs(s,t,n,72)};function Hd(i,t,e){let n=new ln;for(let s=0;s<e*8;s++){let r=s/(e*8)*Qe,a=i-.34*Math.abs(Math.cos(r*e/2))**3;n[s?"lineTo":"moveTo"](Math.cos(r)*a,Math.sin(r)*a)}return gs(n,t,.16).rotateX(-Math.PI/2)}function an(i,t=128,e=.09){let n=i[0][0]===i.at(-1)[0]&&i[0][1]===i.at(-1)[1],s=n?i.slice(0,-1):i,r=s.length,a=[],o=[],l=(g,x)=>{let A=x[0]-g[0],y=x[1]-g[1],w=Math.hypot(A,y)||1;return[A/w,y/w,w]},c=g=>[g[1],-g[0]];for(let g=0;g<r;g++){let x=s[g],A=g||n?l(s[(g+r-1)%r],x):null,y=g<r-1||n?l(x,s[(g+1)%r]):null;if(!A||!y)o.push([x,c(A||y)]);else if(A[0]*y[0]+A[1]*y[1]>.86){let w=c(A),M=c(y),p=Math.hypot(w[0]+M[0],w[1]+M[1]);o.push([x,[(w[0]+M[0])/p,(w[1]+M[1])/p]])}else{let w=Math.min(e,A[2]*.4),M=Math.min(e,y[2]*.4);o.push([[x[0]-A[0]*w,x[1]-A[1]*w],c(A)],[[x[0]+y[0]*M,x[1]+y[1]*M],c(y)])}}n&&o.push(o[0]);let h=[],u=[],d=[],f=[],_=o.length,v=0;o.forEach(([g,x],A)=>{A&&(v+=Math.hypot(g[0]-o[A-1][0][0],g[1]-o[A-1][0][1])),a[A]=v;for(let y=0;y<=t;y++){let w=y/t*Qe,M=Math.cos(w),p=Math.sin(w);h.push(g[0]*M,g[0]*p,g[1]),u.push(x[0]*M,x[0]*p,x[1]),d.push(y/t,v/9)}});for(let g=0;g<_-1;g++)for(let x=0;x<t;x++){let A=g*(t+1)+x,y=A+t+1;f.push(A,A+1,y,A+1,y+1,y)}let m=new ye;return m.setAttribute("position",new qt(h,3)),m.setAttribute("normal",new qt(u,3)),m.setAttribute("uv",new qt(d,2)),m.setIndex(f),m}var wi=(i,t,e=24,n=i)=>new Fi(i,n,t,e).rotateX(Math.PI/2);function Wd(i,t,e,n){let s=[];for(let r=0;r<=e*26;r++){let a=r/(e*26),o=a*e*Qe,l=i+(t-i)*a;s.push(new F(Math.cos(o)*l,Math.sin(o)*l,0))}return new rs(new Oi(s),e*46,n,4)}function El(i,t){let e=[],n=(r,a,o,l)=>e.push(...r,...a,...o,...r,...o,...l);for(let r=0;r<i.length-1;r++){let[a,o]=i[r],[l,c]=i[r+1];n([0,o,t],[a,o,0],[l,c,0],[0,c,t]),n([0,c,t],[-l,c,0],[-a,o,0],[0,o,t]),n([-a,o,0],[-l,c,0],[l,c,0],[a,o,0])}let s=new ye;return s.setAttribute("position",new qt(e,3)),s.computeVertexNormals(),s}function Xd(i,t,e,n,s,r){let a=[],o=(c,h,u)=>{let d=c/(2*s)*Qe,f=c%2?r:0;return[Math.cos(d)*h,Math.sin(d)*h,u-f]};for(let c=0;c<2*s;c++){let h=o(c,i,t),u=o(c,e,n),d=o(c+1,e,n),f=o(c+1,i,t);a.push(...h,...u,...d,...h,...d,...f)}let l=new ye;return l.setAttribute("position",new qt(a,3)),l.computeVertexNormals(),l}function qd(i){let t=new Bi(new it(20.5,2.9),new it(26.4,3),new it(30.4,1.2),new it(31.3,-5.9)),e=new Bi(new it(20.5,-4.6),new it(25.4,-4.5),new it(28,-5.2),new it(30.5,-6.7)),n=30,s=[];for(let o=0;o<=n;o++){let l=o/n,c=t.getPoint(l),h=e.getPoint(l),u=10.25+.12*l,d=14.7-1.75*l**.8,f=.95-.35*l,_=1-.1*l,v=(g,x)=>[i*g,h.x+(c.x-h.x)*x,h.y+(c.y-h.y)*x],m=Math.hypot(c.x-h.x,c.y-h.y);s.push([v(u,0),v(d-.15,0),v(d,.15/m),v(d,1-f*_/m),v(d-f,1-.1/m),...[.86,.68,.5,.32,.16].map(g=>v(Nx(u+.2,d-f,g),1+(.8*(1-(2*g-1)**2)*Math.min(1,m/5)-.1)/m)),v(u+.2,1-.1/m),v(u,1-.3/m),v(u,0)])}let r=o=>{let l=[],c=(h,u,d,f)=>{i>0&&([u,f]=[f,u]),l.push(...h,...u,...d,...h,...d,...f)};for(let h of o)for(let u=0;u<n;u++)c(s[u][h],s[u][h+1],s[u+1][h+1],s[u+1][h]);return l},a=[];for(let o=1;o<11;o++)a.push(...s[n][0],...s[n][i<0?o:o+1],...s[n][i<0?o+1:o]);return[r([0,1,2,11]),[...r([3,4,5,6,7,8,9,10]),...a]].map(o=>{let l=new ye;l.setAttribute("position",new qt(o,3)),l=Bd(l,.5);let c=l.attributes.position,h=[];for(let u=0;u<c.count;u++)h.push(c.getY(u)/40,c.getZ(u)/9);return l.setAttribute("uv",new qt(h,2)),l})}var ch=27,Gd=5;function uh(i,t,e=1){let n=Math.max(0,i-Gd)/ch,s=9.95-Math.min(i,60)*.036,r=Math.abs(t),a=(Math.sqrt(25.2**2-(t*s)**2)-25.2)*(1-zd(i,0,9)),o=25.2+a+Math.min(i,Gd)+ch*Math.sin(n),l=-1.9-ch*(1-Math.cos(n)),c=(1.5+(1.75-Math.min(i,45)*.025)*(1-zd(r,.5,.9))-.16*Math.exp(-(((r-.87)/.035)**2)))*Math.sqrt(Math.max(.05,1-Math.max(0,(r-.93)/.07)**2*.8)),h=e>0?c:-.7;return[t*s,o+Math.sin(n)*h,l+Math.cos(n)*h,n]}function Yd(i=47,t=72,e=56){let n=[],s=[],r=[],a=[],o=2*e+2;for(let c=0;c<=t;c++){let h=c/t*i;for(let u=0;u<o;u++){let d=u<=e,f=d?-1+2*u/e:1-2*(u-e-1)/e,_=Math.abs(f),v=uh(h,f,d?1:-1);n.push(v[0],v[1],v[2]),s.push((f+1)/2,h/50);let m=(.22+.78*Math.min(1,h/5)**.8)*(1-.4*_**14)*(1-.3*Math.exp(-(((_-.87)/.04)**2)))*(d?1:.5);r.push(m,m,m)}}for(let c=0;c<t;c++)for(let h=0;h<o;h++){let u=c*o+h,d=c*o+(h+1)%o;a.push(u,d,u+o,d,d+o,u+o)}let l=new ye;return l.setAttribute("position",new qt(n,3)),l.setAttribute("uv",new qt(s,2)),l.setAttribute("color",new qt(r,3)),l.setIndex(a),l.computeVertexNormals(),l}function Zd(i,t,e){let n=new ln,s=i*.72;n.moveTo(-e,-i*.16),n.lineTo(-e*.7,s-t),n.absarc(0,s,t,-Math.PI/2-.25,Math.PI/2+.3,!0),n.lineTo(0,i),n.lineTo(e*.35,s+t*.94),n.absarc(0,s,t,Math.PI/2-.3,-Math.PI/2+.25,!0),n.lineTo(e,-i*.16);let r=new vn;return r.absarc(0,s+t*.12,t*.6,0,Qe,!0),n.holes.push(r),gs(n,.32,.06,20)}ne.aomap_fragment+=`
#ifdef DOUX
  { vec3 od = reflectedLight.indirectSpecular; float om = max( od.r, max( od.g, od.b ) ); reflectedLight.indirectSpecular = od / ( 1.0 + 1.3 * om ) + 0.36 * exp( -4.0 * om ) * material.specularColorBlended; }
#endif
#if defined( STANDARD ) && defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
  if ( receiveShadow ) { float om = getShadow( directionalShadowMap[ 0 ], directionalLightShadows[ 0 ].shadowMapSize, 1.0, directionalLightShadows[ 0 ].shadowBias, directionalLightShadows[ 0 ].shadowRadius, vDirectionalShadowCoord[ 0 ] ); om = mix( 1.0, mix( 0.3, 1.0, om ), smoothstep( 0.05, 0.4, dot( nonPerturbedNormal, directionalLights[ 0 ].direction ) ) ); reflectedLight.indirectSpecular *= om; reflectedLight.indirectDiffuse *= om; }
#endif
`;var We=Math.PI*2,{clamp:Fx,lerp:la,smoothstep:ca}=Qn,Te={centre:[0,0],barillet:[-6.5,6.93],moyenne:[-5.08,-6.31],seconde:[0,-9.5],echap:[5.2,-11],ancre:[8.1,-8],balancier:[11,-4.6],renvoi:[.5,13.5]},Jd=.895,Ox=263,Bx={large:[[0,-.42,.16,.13,.66,.22,-.035],[.1,-.24,.1,.08,.66,.22,-.035],[.18,Math.PI-.42,.1,.03,.68,.24,-.035],[.27,Math.PI-.5,.12,.03,.68,.24,-.035],[.37,Math.PI-.84,.26,.06,.47,.02,.05],[.46,Math.PI-.9,.26,.06,.47,.02,.05],[.6,Math.PI-.98,.22,.02,.47,.02,.05],[.69,Math.PI-.2,.1,.05,1.26,.49,-.05],[.79,Math.PI+.1,-.05,-.05,1.32,.505,-.06],[.845,Math.PI+.35,.06,0,.72,.23,-.035],[.895,We-.34,.12,.1,.66,.22,-.035],[1,We-.4,.15,.12,.68,.22,-.035]],haut:[[0,-.34,.12,.1,.7,0,.1],[.1,-.24,.08,.06,.7,0,.1],[.18,Math.PI-.4,.1,0,.76,.03,.1],[.27,Math.PI-.5,.12,0,.76,.03,.1],[.38,Math.PI-.95,.12,-Math.PI/2+.14,.44,.02,.1],[.46,Math.PI-1,.12,-Math.PI/2+.12,.44,.02,.105],[.6,Math.PI-1.15,.1,-Math.PI/2-.06,.43,.02,.14],[.7,Math.PI-.2,.1,.05,1.2,.2,.15],[.79,Math.PI+.1,-.05,-.05,1.28,.23,.15],[.845,Math.PI+.35,.06,0,.74,.03,.1],[.895,We-.3,.1,.06,.7,0,.1],[1,We-.33,.11,.1,.7,0,.1]]};async function $d(i,{leger:t=!1,dpr:e=2,fige:n=!1,jour:s=new Date}={}){let r=new ir({canvas:i,alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:n});r.toneMapping=hs,r.toneMappingExposure=1.12,r.shadowMap.enabled=!0,r.shadowMap.type=os,r.shadowMap.autoUpdate=!1;let a=new fi,o=new ke(26,1,10,900);o.position.z=260,r.debug.checkShaderErrors=!1;let l=await Al(r,2.2);a.environment=l.carte,a.environmentIntensity=1.08;let c=new as(16772818,2.3);c.position.set(-62,84,78),c.castShadow=!0,c.shadow.mapSize.setScalar(t?1024:2048),Object.assign(c.shadow.camera,{left:-75,right:75,top:75,bottom:-75,near:10,far:260}),c.shadow.bias=-6e-4,c.shadow.normalBias=.16,c.shadow.radius=3.5,a.add(c);let h=Rd(),u={value:0},d=X=>{X.uniforms.tache={value:h},X.uniforms.propre=u,X.vertexShader=`varying vec3 vPlace;
`+X.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlace = position;`),X.fragmentShader=`varying vec3 vPlace;
uniform sampler2D tache;
uniform float propre;
`+X.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float crasse = texture2D( tache, vPlace.xy * 0.062 + vPlace.z * 0.05 ).r, voile = smoothstep( 0.22, 0.72, crasse ); diffuseColor.rgb *= mix( mix( vec3( 0.55, 0.46, 0.35 ), vec3( 1.12, 1.06, 0.98 ), voile ), vec3( 1.0 ), propre );`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor *= mix( mix( 1.5, 0.75, voile ), 0.88 + 0.24 * crasse, propre );`)},f=[],_=(X,rt,Gt,ue,xe={})=>{let Ce=new Ue({metalness:1,color:X,roughness:Gt,...xe});return Ce.userData={a:new ee(X),b:new ee(rt),r:Gt,rv:ue},Ce.onBeforeCompile=d,f.push(Ce),Ce},v=Ed(),m=Ld(),g=Dd(),x=Pd(),A=Cd();for(let X of[v,A])X.repeat.set(.12,.12);m.repeat.setScalar(.12),g.repeat.set(12,1.25);let y=_(15779449,9926470,.2,.5),w=new Ue({color:16301940,metalness:1,roughness:.075}),M=_(14343652,9406844,.23,.5,{map:A,normalMap:v,normalScale:new it(.2,.2)}),p=_(15252852,9861708,.34,.6,{normalMap:m,normalScale:new it(.17,.17)}),T=_(14673392,7827551,.16,.5),R=_(989770,2107455,.24,.5),C=new Ue({color:16301940,metalness:1,roughness:.2,normalMap:g,normalScale:new it(.42,.42)}),L=new Ue({color:16566401,metalness:1,roughness:.1,flatShading:!0}),U=new Ue({color:16566401,metalness:1,roughness:.24,emissive:4862480,flatShading:!0}),P=new Ue({color:16566401,metalness:1,roughness:.17,emissive:3811084,flatShading:!0}),O=new Ue({color:6161944,metalness:0,roughness:.2}),G=Nd(),Y=new Ue({map:G.map,normalMap:G.relief,normalScale:new it(1,1),metalness:0,roughness:.42,vertexColors:!0}),B=new Ue({color:16105596,metalness:1,roughness:.22,normalMap:x,normalScale:new it(.16,.16)}),J=_(13225686,9275256,.07,.4),W=Fd(),Q=_(14673392,7827551,.2,.5,{normalMap:W,normalScale:new it(.5,.5)}),lt=_(2773200,2304837,.16,.45,{emissive:397372}),vt=new Ue({color:15907183,metalness:1,roughness:.24,normalMap:x,normalScale:new it(.15,.15)}),Ot=new Ue({color:10119746,roughness:.7}),Z=Ud(t?1024:2048,s),ut=new Ue({map:Z,emissiveMap:Z,emissive:16777215,emissiveIntensity:.12,metalness:.82,roughness:.36,normalMap:Od(t?512:1024),normalScale:new it(.55,.55)}),Ct=new Ue({color:0,roughness:.02,metalness:0,transparent:!0,blending:Io,blendSrc:js,blendDst:js,blendSrcAlpha:Po,blendDstAlpha:js,depthWrite:!1,envMapIntensity:1.7}),Ft=new gi({color:658712});for(let X of[M,Q])X.defines.DOUX="";let yt={value:0};ut.onBeforeCompile=X=>{X.uniforms.eventail=yt,X.fragmentShader=`uniform float eventail;
`+X.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      vec2 cq = vMapUv * 2.0 - 1.0; float cr = length( cq ), ca = atan( cq.y, cq.x ) - eventail, cf = pow( abs( cos( ca ) ), 9.0 ) + 0.35 * pow( abs( cos( ca - 1.25 ) ), 22.0 );
      diffuseColor.rgb *= mix( 1.0, 0.55 + 2.2 * cf, smoothstep( 0.6, 0.64, cr ) * ( 1.0 - smoothstep( 0.925, 0.94, cr ) ) * ( 1.0 - smoothstep( 0.45, 0.8, diffuseColor.r ) ) + 0.35 * step( cr, 0.6 ) * smoothstep( 0.05, 0.5, cr ) * ( 1.0 - smoothstep( 0.45, 0.8, diffuseColor.r ) ) );`)};let Dt=new Je,de=new Je;Dt.add(de),a.add(Dt);let Ut,te=[],Yt=(X,rt=0)=>{let Gt=new Je;return de.add(Gt),te.push({g:Gt,dz:X,k:rt}),Gt},z=(X,rt,Gt,[ue,xe]=[0,0],Ce=0,Xe=!0)=>{let qe=new Le(rt,Gt);return qe.position.set(ue,xe,Ce),qe.castShadow=qe.receiveShadow=Xe,X.add(qe),qe},pt=an([[0,-.25],[.5,-.25],[.62,-.14],[.62,.25]],32),ct=new _n(1.24,.2,.1),Et=new zi(.9,28,8,0,We,0,.927).rotateX(-Math.PI/2).translate(0,0,.45),_t=wi(.17,.3,12),Zt=new qr(.92,.2,8,24),Nt=[],Qt=(X,rt,Gt,ue=0)=>{let xe=z(X,pt,lt,rt,Gt),Ce=Nt.length;return z(xe,ct,Ft,[0,0],-.25,!1),xe.rotation.z=ue,X!==Ut&&Nt.push({v:xe,z:Gt,a:ue,r:Ce%7*.006}),xe},re=(X,rt,Gt)=>{z(X,Et,O,rt,Gt,!1),z(X,_t,T,rt,Gt-.42,!1),z(X,Zt,y,rt,Gt-.08,!1)};await En();let jt=Yt(46,.1),D=Yt(58,.05),Pe=Yt(68,0);z(jt,an([[22.3,3.2],[22.3,-5.4],[23.4,-5.6],[24.5,-4.7],[25,-4.3]],160),w),z(jt,an([[25,-4.3],[25.35,-3.8],[25.45,-1],[25.35,1.9],[25,2.4]],160),vt),z(jt,an([[25,2.4],[24.5,3.1],[24.2,3.4],[22.3,3.2]],160),w),z(D,an([[24.3,3.35],[25.05,3.45],[25.3,3.9],[25.15,4.5],[24.75,4.8]],160),w),z(D,Xd(22.35,6.7,24.75,4.85,120,.42),L).receiveShadow=!1,z(D,an([[22.35,6.65],[22.3,7],[21.9,7.15],[21.55,6.95],[21.4,6.5]],160),w),z(D,an([[21.4,6.5],[20.3,3.5]],160),B),z(Pe,an([[21.4,6.5],[21.35,7.3],[21,7.62],[19.5,7.75],[15,7.95],[8,8.12],[0,8.2]]),Ct,[0,0],0,!1);for(let X of[1,-1]){let[rt,Gt]=qd(X);for(let ue of[0,Math.PI])z(jt,rt,vt).rotation.z=ue,z(jt,Gt,w).rotation.z=ue}let $t=new Je;$t.position.set(25,0,-1),$t.rotation.z=-Math.PI/2,jt.add($t),z($t,new Fi(2.1,2.6,2,32),w,[0,1]);let _e=z($t,Hd(3.5,3.9,30),L,[0,3.7]);z($t,new zi(3.1,32,12,0,We,0,Math.PI/2).scale(1,.32,1),w,[0,5.6]);let at=new Je;at.position.z=-5.4,jt.add(at),z(at,an([[4.6,-2.95],[9,-2.8],[15,-2.45],[19,-1.95]],160),C),z(at,an([[0,-3.1],[4.2,-3.1],[4.6,-2.95]],96),w),z(at,an([[19,-1.95],[19.3,-2.3],[23,-1.6],[24.3,-.4],[24.2,.2],[22,.1],[0,-1.6]],160),w);for(let X=0;X<6;X++){let rt=X/6*We,Gt=z(at,new _n(1.6,3,.9),Ft,[Math.cos(rt)*21.6,Math.sin(rt)*21.6],-1.9,!1);Gt.rotation.z=rt}z(jt,lr(22.6,1.2,[[0,0,19.3]]),p,[0,0],2.2),await En();let Ee=Yd(),Bt=new Or(.17,1.15,3,6),zt=new nn,E=[0,Math.PI].map(X=>{let rt=new Je;rt.rotation.z=X,jt.add(rt),z(rt,Ee,Y);let Gt=21,ue=new Lr(Bt,Ot,Gt*2);for(let xe=0;xe<Gt;xe++)for(let Ce of[0,1]){let[Xe,qe,Ye,Pn]=uh(2.4+xe*2.15,Ce?.87:-.87);zt.position.set(Xe,qe,Ye),zt.rotation.set(-Pn,0,0),zt.updateMatrix(),ue.setMatrixAt(xe*2+Ce,zt.matrix)}return ue.frustumCulled=!1,rt.add(ue),rt});await En();let S=Yt(34,.15),k=Yt(23,.2),et=20.6,tt=z(k,new ns(et,128),ut,[0,0],3.35);tt.castShadow=!1,z(k,lr(et,.5,[],.1),p,[0,0],3.05);let ht=(X,rt,Gt,ue)=>{let xe=z(k,El([[0,-rt/2],[Gt,-rt/2],[Gt*1.12,rt/2],[0,rt/2]],.38),P,[Math.sin(ue)*X,Math.cos(ue)*X],3.36);xe.rotation.z=-ue};for(let X=0;X<12;X++){let rt=X/12*We;if(X===0)for(let Gt of[-.052,.052])ht(16.1,5,.5,Gt);else X%3?ht(16.1,5,.62,rt):X===6&&ht(17.2,2.8,.62,rt)}let gt=(X,rt,Gt)=>{let ue=new ln,xe=new vn,Ce=.22;for(let[Xe,qe]of[[ue,Ce],[xe,0]]){let Ye=X/2+qe,Pn=rt/2+qe;Xe.moveTo(-Ye,-Pn),Xe.lineTo(Ye,-Pn),Xe.lineTo(Ye,Pn),Xe.lineTo(-Ye,Pn),Xe.closePath()}ue.holes.push(xe),z(k,new ss(ue,{depth:.3,bevelEnabled:!0,bevelThickness:.12,bevelSize:.06,bevelSegments:1}),B,[Gt,0],3.36)};gt(.15*et,.104*et,.745*et),gt(.215*et,.104*et,-.735*et);{let{y:X,R:rt,b:Gt,d:ue}=Si,xe=[],Ce=(Xe,qe,Ye,Pn)=>{for(let ys=0;ys<=40;ys++){let ur=Ye+(Pn-Ye)*ys/40;xe.push(new F((Xe+Math.cos(ur)*qe)*et,Math.sin(ur)*qe*et,0))}};Ce(0,rt,0,Math.PI),Ce(-ue,Gt,Math.PI,0),Ce(ue,Gt,Math.PI,0),z(k,new rs(new Oi(xe,!0,"catmullrom",.1),360,.2,6,!0),w,[0,-X*et],3.42)}let K=(X,rt)=>El([[0,-X*.22],[rt,X*.1],[rt*.16,X*.97],[0,X]],.5),j=z(S,K(11.6,1.35),U,[0,0],4.15),dt=z(S,K(18.2,1.12),U,[0,0],4.75),At=z(S,El([[0,-5.4],[.5,-5],[.14,-1.6],[.09,19.2],[0,19.3]],.16),U,[0,0],5.4);dt.receiveShadow=At.receiveShadow=!1,z(S,an([[1.5,3.9],[1.5,4.5],[1.2,4.7],[1.2,5.3],[.92,5.45],[.92,5.75],[.84,5.98],[.64,6.16],[.34,6.27],[0,6.3]],48),w),await En();let I=X=>Te[X];Ut=Yt(9,.3),z(Ut,lr(19.6,1.3,[[...Te.centre,.7],[...Te.seconde,.5],[...Te.echap,.5]]),p,[0,0],1.95),z(Ut,lr(19.6,.7,[[...Te.centre,.7],[...Te.barillet,8.75],[...Te.moyenne,4.2],[...Te.balancier,6.9],[...Te.seconde,.5],[...Te.echap,.5],[12.6,10.4,2.6],[-15.6,-5,2.1],[-6,-15.2,2.2]],.1),p,[0,0],.95);for(let[X,rt]of[["moyenne",1.25],["seconde",.55],["echap",.55],["balancier",1.25]])re(Ut,Te[X],rt);z(jt,an([[19.75,2],[19.75,-.7],[20.4,-1],[22.3,-1]],160),B);for(let X=0;X<6;X++){let rt=X/6*We+.4;Qt(Ut,[Math.cos(rt)*18,Math.sin(rt)*18],.5,X)}let $=Yt(-5,.4),nt=z($,_s({R:8.3,n:84,e:.8,bras:0}),y,I("barillet"),.1);z(nt,lr(7,1.9),y,[0,0],-.9),z(nt,wi(1.5,4.4),T,[0,0],-.8);for(let X=0;X<3;X++)z(nt,wi(.6,.3),Ft,[Math.cos(X*2.1)*4.6,Math.sin(X*2.1)*4.6],-1.86,!1);let ot=(X,rt,Gt,ue,xe,Ce,Xe)=>{let qe=Yt(xe,Ce),Ye=z(qe,_s({R:rt,n:Gt,e:.5,bras:5,jante:.9,moyeu:1.2,larg:.42}),y,I(X),ue);return z(Ye,_s({R:Xe,n:10,e:1.7,creux:.32,bras:0}),T,[0,0],.7),z(Ye,wi(.36,5),T),Ye},xt=ot("centre",7.2,75,-.2,-13,.45,1.5),Mt=ot("moyenne",5.2,60,-1.2,-17,.5,1.1),kt=ot("seconde",4.8,64,-.7,-17,.5,1),st=Yt(-24,.55),Kt=z(st,kd(3.2,.5),T,I("echap"),-1.7);z(Kt,_s({R:.95,n:8,e:1.6,creux:.3,bras:0}),T,[0,0],.6),z(Kt,wi(.28,4.4),T);let Lt=z(st,Vd(.45).scale(.82,.82,1),T,I("ancre"),-1.7),St=Math.atan2(Te.echap[1]-Te.ancre[1],Te.echap[0]-Te.ancre[0])-Math.PI/2;for(let X of[-1,1])z(Lt,new _n(.5,1.1,.5),O,[X*2.2,1.5],0,!1).rotation.z=X*-.25;z(Lt,wi(.4,3.4),T),await En();let Ht=Yt(-37,.7),fe=-3.2,on=[],cr=X=>{let rt=Q.clone();return rt.normalMap=W.clone(),rt.normalMap.repeat.setScalar(.5/X),rt.normalMap.offset.setScalar(.5),rt.userData=Q.userData,f.push(rt),on.push(rt.normalMap),rt},qi=(X,rt)=>z(Ht,hh(X,18.9,rt),[M,J],[0,0],fe);qi([[-6.5,8,7.2],[-14,6.8,4.5],[2,14.2,4.4],[9.5,12,5],[13.6,8.6,2.9]],[[-6.5,6.93,1.6],[.5,13.5,1]]),qi([[0,0,1.7],[-5.08,-6.31,3],[-14.5,-5.5,4],[0,-9.5,2.3],[-7,-14.5,3.6],[-15.5,-8,3]],[[...Te.centre,.75],[...Te.moyenne,.75],[...Te.seconde,.75]]),qi([[5.2,-11,2],[3.6,-16,2.6]],[[...Te.echap,.75]]);for(let X of["centre","moyenne","seconde","echap"])re(Ht,Te[X],fe-.72);for(let[X,rt,Gt]of[[-16.4,7.2,.4],[-6,15.7,1],[9,15,2],[14.6,8.4,1.4],[-16.9,-5,.2],[-8.2,-15.6,.9],[3.4,-16.8,1.8]])Qt(Ht,[X,rt],fe-.85,Gt);let Cl=z(Ht,new xi(8.4,4.2).rotateY(Math.PI),new Ue({color:13209404,metalness:1,roughness:.3,alphaMap:Id(),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2}),[-11.4,-9.1],fe-.765);Cl.castShadow=!1;let ha=z(Ht,_s({R:5.6,n:40,e:.7,creux:.6,bras:0}),[cr(5.6),J],I("barillet"),fe-1.15),ua=z(Ht,_s({R:4,n:28,e:.7,creux:.6,bras:0}),[cr(4),J],I("renvoi"),fe-1.15);Qt(Ht,Te.barillet,fe-1.65,.7),Qt(Ht,Te.renvoi,fe-1.65,1.2);let zn=Yt(-50,.85),dn=new Je;dn.position.set(...Te.balancier,-3.4),zn.add(dn),z(dn,an([[5.85,.4],[5.85,-.4],[6.7,-.4],[6.7,.4],[5.85,.4]],128),y),z(dn,new _n(12,.8,.5),y),z(dn,wi(1,.8),y),z(dn,wi(.3,5.2),T);for(let X=0;X<16;X++){let rt=X/16*We+.2,Gt=z(dn,new Fi(.33,.33,.7,16),y,[Math.cos(rt)*6.95,Math.sin(rt)*6.95]);Gt.rotation.z=rt-Math.PI/2}let da=z(zn,Wd(.9,4.9,11,.065),R,I("balancier"),-4.5),Yi=Yt(-62,1);z(Yi,hh([[11,-4.6,3],[15.4,3.6,3.2]],18.9,[[...Te.balancier,.8]],1.3),[M,J],[0,0],-5.9),re(Yi,Te.balancier,-6.55),Qt(Yi,[15.2,3.8],-6.65,.5),z(Yi,Zd(4.4,.3,.22),T,Te.balancier,-6.8).rotation.z=2.6;let Ai=420,Zi=new Float32Array(Ai*3),hr=[];for(let X=0;X<Ai;X++){let rt=Math.random()*We,Gt=4+Math.random()*18;hr.push([Math.cos(rt)*Gt,Math.sin(rt)*Gt,-48+Math.random()*104,.4+Math.random()])}let ni=new ye;ni.setAttribute("position",new $e(Zi,3));let xs=new Ys({color:15258528,size:.55,transparent:!0,opacity:0,depthWrite:!1}),vs=new Dr(ni,xs);vs.frustumCulled=!1,de.add(vs);let Cn=1,Rn=1,Be=0,Ei=0,Rl=0,b=0,N=0,q=!1,V=[0,0],H=[0,0],ft=0,It=-1,mt=0,bt=[],wt=(X,rt,Gt=Be)=>ca(Gt,X,rt);function Wt(){let X=Bx[Cn/Rn>1?"large":"haut"],rt=0;for(;rt<X.length-2&&Be>X[rt+1][0];)rt++;let Gt=X[rt],ue=X[rt+1],xe=ca(Be,Gt[0],ue[0]);return Gt.map((Ce,Xe)=>la(Ce,ue[Xe],xe))}function ae(X){if(Math.abs(Ei-Be)>.002?ce=.1:ce-=X,De=!n&&ce<=0,Sn+=X,De&&Sn<.03)return;X=Sn,Sn=0;let rt=De?he:Rt;rt!==Fe&&(Fe=rt,Ne()),n?Be=Ei:(Be+=(Ei-Be)*(1-Math.exp(-X*9)),Math.abs(Ei-Be)<1e-5&&(Be=Ei));let[,Gt,ue,xe,Ce,Xe,qe]=Wt(),Ye=2*o.position.z*Math.tan(o.fov*Math.PI/360),Pn=Ye*Cn/Rn;for(let me of[0,1])H[me]+=(V[me]-H[me])*(1-Math.exp(-X*5));if(Dt.rotation.set(ue+H[1]*.13,0,xe),de.rotation.y=Gt+H[0]*.2,Cn>Rn)Dt.scale.setScalar(Ce*Math.min(Ye,Pn*.62)/51),Dt.position.set(Xe*Pn,qe*Ye,0);else{let me=wt(.28,.36)-wt(.6,.68),fn=la(484,567,me),Ss=la(Pt[0],Pt[1],me)-4,Gn=Math.min(Cn/390,(Ss-60)/((fn-60)*la(.8,1,me))),si=Ye/Rn;Dt.scale.setScalar(Ce*398*Gn*si/51),Dt.position.set(Xe*390*Gn*si,(Rn/2-Ss+(fn-(.5-qe)*844)*Gn)*si,0)}q||(mt+=X),a.environmentRotation.x=Cn/Rn>1?0:1.05*Qn.smoothstep(Be,.44,.54)*(1-Qn.smoothstep(Be,.62,.7)),a.environmentRotation.y=H[0]*.35+Math.sin(Be*Math.PI)*1.1+Math.sin(mt*.32)*.28,yt.value=2.1+(de.rotation.y-.1)*1.6+H[1]*.5+Math.sin(mt*.32)*.35;let ys=wt(.215,.275)-wt(.795,.83),ur=wt(.14,.215)-wt(.825,.86);at.rotation.z=ur*7,at.position.set(0,ys*95,-5.4-ur*16),at.visible=ys<.99;let dh=wt(.25,.4,Be)*(1-wt(.59,.7,Be));for(let me of te)me.g.position.z=me.dz*ca(dh*1.4-(1-me.k)*.4*(1-dh),0,1);for(let{v:me,z:fn,a:Ss,r:Gn}of Nt){let si=wt(.225+Gn,.285+Gn)*(1-wt(.66+Gn,.72+Gn));me.position.z=fn-10*si,me.rotation.z=Ss+19*si}let fh=wt(.075,.15)-wt(.86,.93);E.forEach((me,fn)=>{me.position.y=(fn?-1:1)*fh*110,me.visible=fh<.98});let fa=u.value=wt(.45,.585);for(let me of f){let fn=me.userData;me.color.copy(fn.b).lerp(fn.a,fa),me.roughness=la(fn.rv,fn.r,fa)}if(xs.opacity=Math.sin(Math.PI*wt(.43,.6))*.85,xs.opacity>.01){for(let me=0;me<Ai;me++){let[fn,Ss,Gn,si]=hr[me],xh=1+fa*si*2.2;Zi[me*3]=fn*xh,Zi[me*3+1]=Ss*xh+fa*si*14,Zi[me*3+2]=Gn}ni.attributes.position.needsUpdate=!0}vs.visible=xs.opacity>.01,b=q?0:wt(.655,.72),q||(N+=X*b);let pa=N*5,Ms=Math.floor(pa),ph=ca(pa-Ms,0,.35),dr=(Ms+ph)/5;b>.5&&Ms!==It&&(It=Ms,bt.forEach(me=>me(Ms)));let jd=(Ms%2?1:-1)*(1-2*ph)*-.12;dn.rotation.z=Math.sin(pa*Math.PI+.5)*2.1*Math.max(b,0),da.scale.setScalar(1+Math.sin(pa*Math.PI+.5)*.07*b),Lt.rotation.z=St+(b?jd:0),Kt.rotation.z=dr/6*We,kt.rotation.z=-dr/60*We,Mt.rotation.z=dr/450*We,xt.rotation.z=-dr/3600*We,nt.rotation.z=dr/24e3*We,ft=wt(.86,.95)*9,_e.rotation.y=ft,ua.rotation.z=ft*.7,ha.rotation.z=-ft*.5,(!q||!be)&&(be=ie());let fr=be,tf=fr.getHours()*60+fr.getMinutes()+fr.getSeconds()/60,mh=Be<.5?1:wt(.84,Jd),gh=tf-Ox*(1-mh);dt.rotation.z=-gh/60*We,j.rotation.z=-gh/720*We;let _h=(fr.getSeconds()+fr.getMilliseconds()/1e3)*5;At.rotation.z=-((Math.floor(_h)+ca(_h%1,0,.35))/5-240*(1-mh))/60*We,(!De||At.rotation.z!==ze)&&(r.shadowMap.needsUpdate=!0,ze=At.rotation.z),r.render(a,o)}let Pt=[484,567],ie=()=>new Date,be=null,he=Math.min(Math.max(devicePixelRatio,1.25),e),pe=Math.min(he,Math.max(1,he*.67)),Fe=he,Rt=he,De=!1,ce=0,Sn=0,ze=null,ii=0,bn=0,In=0,oe=0,Ne=()=>{r.setPixelRatio(Fe),r.setSize(Cn,Rn,!1)},je=new F,Me={barillet:[nt,0,6,-1],rouage:[xt,0,6.5,0],balancier:[dn,0,7,0],rubis:[Ht,-5.08,-6.31,fe-1],cadran:[k,0,20,3],platine:[Ut,0,19,1]};await l.pret,await Promise.all([r.compileAsync(a,o).then(()=>Bn(r)),G.pret,...[v,m,g,x,W,ut.normalMap].map(X=>X.pret)]),on.forEach(X=>{X.needsUpdate=!0});for(let X of[v,A,h,m,g,x,G.map,G.relief,W,Z,ut.normalMap])r.initTexture(X),await Bn(r);let we=[];de.traverse(X=>{X.geometry&&(we.push(X),X.visible=!1)}),r.setSize(64,64,!1),await Ti(we.length,X=>we[X].geometry.computeBoundingSphere());for(let X=0,rt;X<we.length;X+=rt)rt=X<12?1:10,we.slice(X,X+rt).forEach(Gt=>{Gt.visible=!0}),r.shadowMap.needsUpdate=X>0,r.render(a,o),await Bn(r);return{aller(X){Ei=Fx(X,0,1)},get p(){return Be},get marche(){return b},get reglee(){return Be>=Jd},image:ae,rythme(X){if(De||X>200||ii===2||(bn+=X,++In<24))return;let rt=bn/In;bn=In=0,ii===1?(rt>oe*.88&&(Rt=he),ii=2):rt>24&&pe<he&&(oe=rt,Rt=pe,ii=1)},taille(X,rt){Cn=X,Rn=rt,Ne(),o.aspect=X/rt,o.updateProjectionMatrix()},texte(X,rt){Pt=[X,rt]},regard(X,rt){V=[X,rt]},pause(X){q=X},surTic(X){bt.push(X)},horloge(X){ie=X},repere(X){let[rt,Gt,ue,xe]=Me[X];return je.set(Gt,ue,xe),rt.localToWorld(je).project(o),[(je.x*.5+.5)*Cn,(-je.y*.5+.5)*Rn]},libre(){r.dispose()}}}var Kd=Math.PI*2;function zx(i=200,t=32){let e=[],n=[];for(let r=0;r<=i;r++){let a=r/i*Kd,o=Math.max(0,Math.cos(a)),l=2.3+3.5*o**3,c=10.7+2.3*o**5,h=9;for(let u=0;u<=t;u++){let d=u/t*Kd,f=Math.cos(d),_=Math.sin(d),v=(h+c)/2+(c-h)/2*Math.sign(f)*Math.abs(f)**(f>0?.8:.45);e.push(v*Math.sin(a),v*Math.cos(a),l*Math.sign(_)*Math.abs(_)**.75)}}for(let r=0;r<i;r++)for(let a=0;a<t;a++){let o=r*(t+1)+a,l=o+t+1;n.push(o,o+1,l,l,o+1,l+1)}let s=new ye;return s.setAttribute("position",new qt(e,3)),s.setIndex(n),s.computeVertexNormals(),s}async function Qd(i,{dpr:t=2,fige:e=!1}={}){let n=new ir({canvas:i,alpha:!0,antialias:!0,preserveDrawingBuffer:e});n.toneMapping=hs,n.toneMappingExposure=1.1,n.debug.checkShaderErrors=!1,await En();let s=new fi,r=new ke(24,1,10,300);r.position.z=78;let a=await Al(n,2.2,16773340);s.environment=a.carte,s.environmentRotation.x=.3;let o=new as(16773340,1.6);o.position.set(-30,50,40),s.add(o);let l=new Ue({color:16172670,metalness:1,roughness:.09}),c=new Ue({color:16777215,metalness:1,roughness:.27,normalScale:new it(1.25,1.25)}),h=new Je;s.add(h);let u=.87;await En(),h.add(new Le(zx(),l)),await En();let d=new Le(new Xr([[5.4,11],[6.9,12.7],[7.45,13.7],[7.35,14.15],[7,14.38],[6.75,14.4]].map(([U,P])=>new it(U,P)),160),l);d.scale.z=u,h.add(d);let f=new Le(new ns(6.76,128),c);f.rotation.x=-Math.PI/2,f.position.y=14.4,f.scale.y=u,h.add(f);let _=768,v=document.createElement("canvas");v.width=v.height=_;let m=v.getContext("2d",{willReadFrequently:!0}),g=new Float32Array(_*_),x=ms(_),A=new Ui(v),y=wl(g,_,_,2.6,x);A.colorSpace=Ge,A.anisotropy=8,c.map=A,c.normalMap=x,m.fillStyle="#f0c47a",m.fillRect(0,0,_,_),g.fill(1),new Uint32Array(x.image.data.buffer).fill(4294934656),x.needsUpdate=!0,await En(),await a.pret,await n.compileAsync(s,r),await Bn(n),n.setSize(64,64,!1),n.render(s,r),await Bn(n);let w=0,M=-.35,p=1.02,T=M,R=p,C=1,L=1;return{async graver(U){let P=++w;m.filter="blur(1.1px)",m.drawImage(U,0,0,_,_),m.filter="none";let O=m.getImageData(0,0,_,_),G=O.data;await Ti(_,Y=>{if(P===w)for(let B=Y*_;B<(Y+1)*_;B++){let J=G[B*4]/255,W=B/_|0;g[(_-1-W)*_+B%_]=J;let Q=.34+.66*J;G[B*4]=240*Q,G[B*4+1]=196*Q*(.86+.14*J),G[B*4+2]=122*Q*(.7+.3*J)}}),await Ti(_,Y=>{P===w&&y(Y)}),P===w&&(m.putImageData(O,0,0),A.needsUpdate=x.needsUpdate=!0)},tourner(U,P){T+=U*.009,R=Qn.clamp(R+P*.007,.15,1.5)},place(U,P){T=U,R=P},taille(U,P){C=U,L=P,n.setPixelRatio(Math.min(Math.max(devicePixelRatio,1.25),t)),n.setSize(U,P,!1),r.aspect=U/P,r.position.z=U>P?78:78*Math.min(1.5,P/U),r.updateProjectionMatrix()},image(U){let P=e?1:1-Math.exp(-U*9);return M+=(T-M)*P,p+=(R-p)*P,h.rotation.x=p,h.rotation.y=M,h.position.y=-5.2*Math.cos(p),n.render(s,r),Math.abs(T-M)+Math.abs(R-p)>6e-4}}}return of(Gx);})();
