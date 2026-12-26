(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,ee=1029,k=1030,te=1031,ne=1033,re=33776,A=33777,ie=33778,j=33779,ae=35840,oe=35841,se=35842,ce=35843,le=36196,ue=37492,de=37496,M=37488,fe=37489,pe=37490,me=37491,he=37808,ge=37809,_e=37810,ve=37811,ye=37812,be=37813,xe=37814,Se=37815,Ce=37816,we=37817,Te=37818,Ee=37819,De=37820,Oe=37821,ke=36492,Ae=36494,je=36495,Me=36283,Ne=36284,Pe=36285,Fe=36286,Ie=2200,N=2201,Le=2202,Re=2300,ze=2301,P=2302,Be=2303,F=2400,I=2401,Ve=2402,He=2500,Ue=2501,We=3200,Ge=`srgb`,Ke=`srgb-linear`,qe=`linear`,Je=`srgb`,Ye=7680,Xe=35044,Ze=2e3;function Qe(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function $e(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function et(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function tt(){let e=et(`canvas`);return e.style.display=`block`,e}var nt={};function rt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function it(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=it(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=it(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function at(...e){let t=e.join(` `);t in nt||(nt[t]=!0,L(...e))}function ot(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var st={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ct=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},lt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ut=1234567,dt=Math.PI/180,ft=180/Math.PI;function pt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(lt[e&255]+lt[e>>8&255]+lt[e>>16&255]+lt[e>>24&255]+`-`+lt[t&255]+lt[t>>8&255]+`-`+lt[t>>16&15|64]+lt[t>>24&255]+`-`+lt[n&63|128]+lt[n>>8&255]+`-`+lt[n>>16&255]+lt[n>>24&255]+lt[r&255]+lt[r>>8&255]+lt[r>>16&255]+lt[r>>24&255]).toLowerCase()}function z(e,t,n){return Math.max(t,Math.min(n,e))}function mt(e,t){return(e%t+t)%t}function ht(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function gt(e,t,n){return e===t?0:(n-e)/(t-e)}function _t(e,t,n){return(1-n)*e+n*t}function vt(e,t,n,r){return _t(e,t,1-Math.exp(-n*r))}function yt(e,t=1){return t-Math.abs(mt(e,t*2)-t)}function bt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function xt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function St(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Ct(e,t){return e+Math.random()*(t-e)}function wt(e){return e*(.5-Math.random())}function Tt(e){e!==void 0&&(ut=e);let t=ut+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Et(e){return e*dt}function Dt(e){return e*ft}function Ot(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function kt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function At(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function jt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Mt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nt(e,t){if(t.constructor===Float32Array)return e;let n=Mt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Pt(e,t){if(t.constructor===Float32Array)return e;let n=Mt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var B={DEG2RAD:dt,RAD2DEG:ft,generateUUID:pt,clamp:z,euclideanModulo:mt,mapLinear:ht,inverseLerp:gt,lerp:_t,damp:vt,pingpong:yt,smoothstep:bt,smootherstep:xt,randInt:St,randFloat:Ct,randFloatSpread:wt,seededRandom:Tt,degToRad:Et,radToDeg:Dt,isPowerOfTwo:Ot,ceilPowerOfTwo:kt,floorPowerOfTwo:At,setQuaternionFromProperEuler:jt,normalize:Pt,denormalize:Nt},V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return It.copy(this).projectOnVector(e),this.sub(It)}reflect(e){return this.sub(It.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},It=new H,Lt=new Ft,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return at(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Rt.makeScale(e,t)),this}rotate(e){return at(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Rt.makeRotation(-e)),this}translate(e,t){return at(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Rt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rt=new U,zt=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bt=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vt(){let e={enabled:!0,workingColorSpace:Ke,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ut(e.r),e.g=Ut(e.g),e.b=Ut(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Wt(e.r),e.g=Wt(e.g),e.b=Wt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?qe:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ke]:{primaries:t,whitePoint:r,transfer:qe,toXYZ:zt,fromXYZ:Bt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:r,transfer:Je,toXYZ:zt,fromXYZ:Bt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),e}var Ht=Vt();function Ut(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Wt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Gt,Kt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gt===void 0&&(Gt=et(`canvas`)),Gt.width=e.width,Gt.height=e.height;let t=Gt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Gt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=et(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ut(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ut(t[e]/255)*255):t[e]=Ut(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},qt=0,Jt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qt++}),this.uuid=pt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Yt(r[t].image)):e.push(Yt(r[t]))}else e=Yt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Yt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Kt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var Xt=0,Zt=new H,Qt=class e extends ct{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xt++}),this.uuid=pt(),this.name=``,this.source=new Jt(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zt).x}get height(){return this.source.getSize(Zt).y}get depth(){return this.source.getSize(Zt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null,Qt.DEFAULT_MAPPING=300,Qt.DEFAULT_ANISOTROPY=1;var $t=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this.w=z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this.w=z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},en=class extends ct{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Qt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Jt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},tn=class extends en{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nn=class extends Qt{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},rn=class extends Qt{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},W=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/an.setFromMatrixColumn(e,0).length(),i=1/an.setFromMatrixColumn(e,1).length(),a=1/an.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sn,e,cn)}lookAt(e,t,n){let r=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ln.crossVectors(n,dn),ln.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ln.crossVectors(n,dn)),ln.normalize(),un.crossVectors(dn,ln),r[0]=ln.x,r[4]=un.x,r[8]=dn.x,r[1]=ln.y,r[5]=un.y,r[9]=dn.y,r[2]=ln.z,r[6]=un.z,r[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],re=r[3],A=r[7],ie=r[11],j=r[15];return i[0]=a*x+o*T+s*ee+c*re,i[4]=a*S+o*E+s*k+c*A,i[8]=a*C+o*D+s*te+c*ie,i[12]=a*w+o*O+s*ne+c*j,i[1]=l*x+u*T+d*ee+f*re,i[5]=l*S+u*E+d*k+f*A,i[9]=l*C+u*D+d*te+f*ie,i[13]=l*w+u*O+d*ne+f*j,i[2]=p*x+m*T+h*ee+g*re,i[6]=p*S+m*E+h*k+g*A,i[10]=p*C+m*D+h*te+g*ie,i[14]=p*w+m*O+h*ne+g*j,i[3]=_*x+v*T+y*ee+b*re,i[7]=_*S+v*E+y*k+b*A,i[11]=_*C+v*D+y*te+b*ie,i[15]=_*w+v*O+y*ne+b*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=an.set(r[0],r[1],r[2]).length(),o=an.set(r[4],r[5],r[6]).length(),s=an.set(r[8],r[9],r[10]).length();i<0&&(a=-a),on.copy(this);let c=1/a,l=1/o,u=1/s;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=l,on.elements[5]*=l,on.elements[6]*=l,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,t.setFromRotationMatrix(on),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ze,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ze,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},an=new H,on=new W,sn=new H(0,0,0),cn=new H(1,1,1),ln=new H,un=new H,dn=new H,fn=new W,pn=new Ft,mn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-z(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(z(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pn.setFromEuler(this),this.setFromQuaternion(pn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER=`XYZ`;var hn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},gn=0,_n=new H,vn=new Ft,yn=new W,bn=new H,xn=new H,Sn=new H,Cn=new Ft,wn=new H(1,0,0),Tn=new H(0,1,0),En=new H(0,0,1),Dn={type:`added`},On={type:`removed`},kn={type:`childadded`,child:null},An={type:`childremoved`,child:null},jn=class e extends ct{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gn++}),this.uuid=pt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new mn,r=new Ft,i=new H(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new W},normalMatrix:{value:new U}}),this.matrix=new W,this.matrixWorld=new W,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vn.setFromAxisAngle(e,t),this.quaternion.multiply(vn),this}rotateOnWorldAxis(e,t){return vn.setFromAxisAngle(e,t),this.quaternion.premultiply(vn),this}rotateX(e){return this.rotateOnAxis(wn,e)}rotateY(e){return this.rotateOnAxis(Tn,e)}rotateZ(e){return this.rotateOnAxis(En,e)}translateOnAxis(e,t){return _n.copy(e).applyQuaternion(this.quaternion),this.position.add(_n.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wn,e)}translateY(e){return this.translateOnAxis(Tn,e)}translateZ(e){return this.translateOnAxis(En,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bn.copy(e):bn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(xn,bn,this.up):yn.lookAt(bn,xn,this.up),this.quaternion.setFromRotationMatrix(yn),r&&(yn.extractRotation(r.matrixWorld),vn.setFromRotationMatrix(yn),this.quaternion.premultiply(vn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(R(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dn),kn.child=e,this.dispatchEvent(kn),kn.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(On),An.child=e,this.dispatchEvent(An),An.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dn),kn.child=e,this.dispatchEvent(kn),kn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xn,e,Sn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xn,Cn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};jn.DEFAULT_UP=new H(0,1,0),jn.DEFAULT_MATRIX_AUTO_UPDATE=!0,jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=class extends jn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Nn={type:`move`},Pn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},In={h:0,s:0,l:0},Ln={h:0,s:0,l:0};function Rn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ge){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ht.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ht.workingColorSpace){if(e=mt(e,1),t=z(t,0,1),n=z(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Rn(i,r,e+1/3),this.g=Rn(i,r,e),this.b=Rn(i,r,e-1/3)}return Ht.colorSpaceToWorking(this,r),this}setStyle(e,t=Ge){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ge){let n=Fn[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ut(e.r),this.g=Ut(e.g),this.b=Ut(e.b),this}copyLinearToSRGB(e){return this.r=Wt(e.r),this.g=Wt(e.g),this.b=Wt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ge){return Ht.workingToColorSpace(zn.copy(this),e),Math.round(z(zn.r*255,0,255))*65536+Math.round(z(zn.g*255,0,255))*256+Math.round(z(zn.b*255,0,255))}getHexString(e=Ge){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ht.workingColorSpace){Ht.workingToColorSpace(zn.copy(this),t);let n=zn.r,r=zn.g,i=zn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Ht.workingColorSpace){return Ht.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=Ge){Ht.workingToColorSpace(zn.copy(this),e);let t=zn.r,n=zn.g,r=zn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(In),this.setHSL(In.h+e,In.s+t,In.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(In),e.getHSL(Ln);let n=_t(In.h,Ln.h,t),r=_t(In.s,Ln.s,t),i=_t(In.l,Ln.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new G;G.NAMES=Fn;var Bn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new G(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Vn=class extends jn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new H,Un=new H,Wn=new H,Gn=new H,Kn=new H,qn=new H,Jn=new H,Yn=new H,Xn=new H,Zn=new H,Qn=new $t,$n=new $t,er=new $t,tr=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Hn.subVectors(e,t),r.cross(Hn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Hn.subVectors(r,t),Un.subVectors(n,t),Wn.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(Un),s=Hn.dot(Wn),c=Un.dot(Un),l=Un.dot(Wn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Gn)!==null&&Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Gn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Gn.x),s.addScaledVector(a,Gn.y),s.addScaledVector(o,Gn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Qn.setScalar(0),$n.setScalar(0),er.setScalar(0),Qn.fromBufferAttribute(e,t),$n.fromBufferAttribute(e,n),er.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Qn,i.x),a.addScaledVector($n,i.y),a.addScaledVector(er,i.z),a}static isFrontFacing(e,t,n,r){return Hn.subVectors(n,t),Un.subVectors(e,t),Hn.cross(Un).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),Hn.cross(Un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Kn.subVectors(r,n),qn.subVectors(i,n),Yn.subVectors(e,n);let s=Kn.dot(Yn),c=qn.dot(Yn);if(s<=0&&c<=0)return t.copy(n);Xn.subVectors(e,r);let l=Kn.dot(Xn),u=qn.dot(Xn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Kn,a);Zn.subVectors(e,i);let f=Kn.dot(Zn),p=qn.dot(Zn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(qn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Jn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Jn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Kn,a).addScaledVector(qn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nr=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ir.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ir.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ir.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ir):ir.fromBufferAttribute(r,t),ir.applyMatrix4(e.matrixWorld),this.expandByPoint(ir);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ar.copy(e.boundingBox)),ar.applyMatrix4(e.matrixWorld),this.union(ar)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ir),ir.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fr),pr.subVectors(this.max,fr),or.subVectors(e.a,fr),sr.subVectors(e.b,fr),cr.subVectors(e.c,fr),lr.subVectors(sr,or),ur.subVectors(cr,sr),dr.subVectors(or,cr);let t=[0,-lr.z,lr.y,0,-ur.z,ur.y,0,-dr.z,dr.y,lr.z,0,-lr.x,ur.z,0,-ur.x,dr.z,0,-dr.x,-lr.y,lr.x,0,-ur.y,ur.x,0,-dr.y,dr.x,0];return!gr(t,or,sr,cr,pr)||(t=[1,0,0,0,1,0,0,0,1],!gr(t,or,sr,cr,pr))?!1:(mr.crossVectors(lr,ur),t=[mr.x,mr.y,mr.z],gr(t,or,sr,cr,pr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ir).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ir).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rr=[new H,new H,new H,new H,new H,new H,new H,new H],ir=new H,ar=new nr,or=new H,sr=new H,cr=new H,lr=new H,ur=new H,dr=new H,fr=new H,pr=new H,mr=new H,hr=new H;function gr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){hr.fromArray(e,a);let o=i.x*Math.abs(hr.x)+i.y*Math.abs(hr.y)+i.z*Math.abs(hr.z),s=t.dot(hr),c=n.dot(hr),l=r.dot(hr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var _r=vr();function vr(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}function yr(e){Math.abs(e)>65504&&L(`DataUtils.toHalfFloat(): Value out of range.`),e=z(e,-65504,65504),_r.floatView[0]=e;let t=_r.uint32View[0],n=t>>23&511;return _r.baseTable[n]+((t&8388607)>>_r.shiftTable[n])}function br(e){let t=e>>10;return _r.uint32View[0]=_r.mantissaTable[_r.offsetTable[t]+(e&1023)]+_r.exponentTable[t],_r.floatView[0]}var xr=class{static toHalfFloat(e){return yr(e)}static fromHalfFloat(e){return br(e)}},Sr=new H,Cr=new V,wr=0,Tr=class extends ct{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Xe,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:Mt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cr.fromBufferAttribute(this,t),Cr.applyMatrix3(e),this.setXY(t,Cr.x,Cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix3(e),this.setXYZ(t,Sr.x,Sr.y,Sr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix4(e),this.setXYZ(t,Sr.x,Sr.y,Sr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.applyNormalMatrix(e),this.setXYZ(t,Sr.x,Sr.y,Sr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.transformDirection(e),this.setXYZ(t,Sr.x,Sr.y,Sr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Nt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Pt(e,this.array):Math.round(e*t)}},Er=class extends Tr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Dr=class extends Tr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Or=class extends Tr{constructor(e,t,n){super(new Float32Array(e),t,n)}},kr=new nr,Ar=new H,jr=new H,Mr=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?kr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ar.subVectors(e,this.center);let t=Ar.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ar,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ar.copy(e.center).add(jr)),this.expandByPoint(Ar.copy(e.center).sub(jr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Nr=0,Pr=new W,Fr=new jn,Ir=new H,Lr=new nr,Rr=new nr,zr=new H,Br=class e extends ct{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nr++}),this.uuid=pt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Qe(e)?Dr:Er)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pr.makeRotationFromQuaternion(e),this.applyMatrix4(Pr),this}rotateX(e){return Pr.makeRotationX(e),this.applyMatrix4(Pr),this}rotateY(e){return Pr.makeRotationY(e),this.applyMatrix4(Pr),this}rotateZ(e){return Pr.makeRotationZ(e),this.applyMatrix4(Pr),this}translate(e,t,n){return Pr.makeTranslation(e,t,n),this.applyMatrix4(Pr),this}scale(e,t,n){return Pr.makeScale(e,t,n),this.applyMatrix4(Pr),this}lookAt(e){return Fr.lookAt(e),Fr.updateMatrix(),this.applyMatrix4(Fr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Or(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Lr.setFromBufferAttribute(n),this.morphTargetsRelative?(zr.addVectors(this.boundingBox.min,Lr.min),this.boundingBox.expandByPoint(zr),zr.addVectors(this.boundingBox.max,Lr.max),this.boundingBox.expandByPoint(zr)):(this.boundingBox.expandByPoint(Lr.min),this.boundingBox.expandByPoint(Lr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(Lr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Rr.setFromBufferAttribute(n),this.morphTargetsRelative?(zr.addVectors(Lr.min,Rr.min),Lr.expandByPoint(zr),zr.addVectors(Lr.max,Rr.max),Lr.expandByPoint(zr)):(Lr.expandByPoint(Rr.min),Lr.expandByPoint(Rr.max))}Lr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)zr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(zr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)zr.fromBufferAttribute(a,t),o&&(Ir.fromBufferAttribute(e,t),zr.add(Ir)),r=Math.max(r,n.distanceToSquared(zr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Tr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Tr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zr.fromBufferAttribute(e,t),zr.normalize(),e.setXYZ(t,zr.x,zr.y,zr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Tr(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Vr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Xe,this.updateRanges=[],this.version=0,this.uuid=pt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Hr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=pt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Ur=new H,Wr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Mt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ur.fromBufferAttribute(this,t),Ur.applyMatrix4(e),this.setXYZ(t,Ur.x,Ur.y,Ur.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ur.fromBufferAttribute(this,t),Ur.applyNormalMatrix(e),this.setXYZ(t,Ur.x,Ur.y,Ur.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ur.fromBufferAttribute(this,t),Ur.transformDirection(e),this.setXYZ(t,Ur.x,Ur.y,Ur.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){rt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Tr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){rt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Nt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Pt(e,this.data.array):Math.round(e*t)}},Gr=new H,Kr=new H,qr=new U,Jr=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Gr.subVectors(n,t).cross(Kr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Gr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qr.getNormalMatrix(e),r=this.coplanarPoint(Gr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Yr=0,Xr=class extends ct{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yr++}),this.uuid=pt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ye,this.stencilZFail=Ye,this.stencilZPass=Ye,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Jr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Zr=class extends Xr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qr,$r=new H,ei=new H,ti=new H,ni=new V,ri=new V,ii=new W,ai=new H,oi=new H,si=new H,ci=new V,li=new V,ui=new V,di=class extends jn{constructor(e=new Zr){if(super(),this.isSprite=!0,this.type=`Sprite`,Qr===void 0){Qr=new Br;let e=new Vr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Qr.setIndex([0,1,2,0,2,3]),Qr.setAttribute(`position`,new Wr(e,3,0,!1)),Qr.setAttribute(`uv`,new Wr(e,2,3,!1))}this.geometry=Qr,this.material=e,this.center=new V(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&R(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ei.setFromMatrixScale(this.matrixWorld),ii.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ti.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ei.multiplyScalar(-ti.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;fi(ai.set(-.5,-.5,0),ti,a,ei,r,i),fi(oi.set(.5,-.5,0),ti,a,ei,r,i),fi(si.set(.5,.5,0),ti,a,ei,r,i),ci.set(0,0),li.set(1,0),ui.set(1,1);let o=e.ray.intersectTriangle(ai,oi,si,!1,$r);if(o===null&&(fi(oi.set(-.5,.5,0),ti,a,ei,r,i),li.set(0,1),o=e.ray.intersectTriangle(ai,si,oi,!1,$r),o===null))return;let s=e.ray.origin.distanceTo($r);s<e.near||s>e.far||t.push({distance:s,point:$r.clone(),uv:tr.getInterpolation($r,ai,oi,si,ci,li,ui,new V),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function fi(e,t,n,r,i,a){ni.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ri.copy(ni):(ri.x=a*ni.x-i*ni.y,ri.y=i*ni.x+a*ni.y),e.copy(t),e.x+=ri.x,e.y+=ri.y,e.applyMatrix4(ii)}var pi=new H,mi=new H,hi=new H,gi=new H,_i=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){mi.copy(e).add(t).multiplyScalar(.5),hi.copy(t).sub(e).normalize(),gi.copy(this.origin).sub(mi);let i=e.distanceTo(t)*.5,a=-this.direction.dot(hi),o=gi.dot(this.direction),s=-gi.dot(hi),c=gi.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(mi).addScaledVector(hi,d),f}intersectSphere(e,t){if(e.radius<0)return null;pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),r=pi.dot(pi)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,re;if(y>=b&&y>=x?(w=s,D=u,k=p,re=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,re=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,re=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let A=S/w,ie=C/w,j=1/w,ae=T-A*D,oe=E-ie*D,se=O-A*k,ce=ee-ie*k,le=te-A*re,ue=ne-ie*re,de=le*ce-ue*se,M=ae*ue-oe*le,fe=se*oe-ce*ae;if(r){if(de<0||M<0||fe<0)return null}else if((de<0||M<0||fe<0)&&(de>0||M>0||fe>0))return null;let pe=de+M+fe;if(pe===0)return null;let me=j*(de*D+M*k+fe*re);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vi=class extends Xr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yi=new W,bi=new _i,xi=new Mr,Si=new H,Ci=new H,wi=new H,Ti=new H,Ei=new H,Di=new H,Oi=new H,ki=new H,Ai=class extends jn{constructor(e=new Br,t=new vi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Di.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Ei.fromBufferAttribute(s,e),a?Di.addScaledVector(Ei,r):Di.addScaledVector(Ei.sub(t),r))}t.add(Di)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xi.copy(n.boundingSphere),xi.applyMatrix4(i),bi.copy(e.ray).recast(e.near),xi.containsPoint(bi.origin)===!1&&(bi.intersectSphere(xi,Si)===null||bi.origin.distanceToSquared(Si)>(e.far-e.near)**2)||(yi.copy(i).invert(),bi.copy(e.ray).applyMatrix4(yi),(n.boundingBox===null||bi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Mi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Mi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Mi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Mi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ji(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ki.copy(s),ki.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ki);return l<n.near||l>n.far?null:{distance:l,point:ki.clone(),object:e}}function Mi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Ci),e.getVertexPosition(c,wi),e.getVertexPosition(l,Ti);let u=ji(e,t,n,r,Ci,wi,Ti,Oi);if(u){let e=new H;tr.getBarycoord(Oi,Ci,wi,Ti,e),i&&(u.uv=tr.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=tr.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=tr.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};tr.getNormal(Ci,wi,Ti,t.normal),u.face=t,u.barycoord=e}return u}var Ni=new $t,Pi=new $t,Fi=new $t,Ii=new $t,Li=new W,Ri=new H,zi=new Mr,Bi=new W,Vi=new _i,Hi=class extends Ai{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new W,this.bindMatrixInverse=new W,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new nr),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ri),this.boundingBox.expandByPoint(Ri)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ri),this.boundingSphere.expandByPoint(Ri)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zi.copy(this.boundingSphere),zi.applyMatrix4(r),e.ray.intersectsSphere(zi)!==!1&&(Bi.copy(r).invert(),Vi.copy(e.ray).applyMatrix4(Bi),(this.boundingBox===null||Vi.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Vi)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new $t,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Pi.fromBufferAttribute(r.attributes.skinIndex,e),Fi.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Ni.copy(t),t.set(0,0,0,0)):(Ni.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ni.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Fi.getComponent(e);if(r!==0){let i=Pi.getComponent(e);Li.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Ii.copy(Ni).applyMatrix4(Li),r)}}return t.isVector4&&(t.w=Ni.w),t.applyMatrix4(this.bindMatrixInverse)}},Ui=class extends jn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Wi=class extends Qt{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gi=new W,Ki=new W,qi=class e{constructor(e=[],t=[]){this.uuid=pt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new W)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new W;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Ki;Gi.multiplyMatrices(i,t[r]),Gi.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Wi(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new Ui),this.bones.push(i),this.boneInverses.push(new W().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Ji=class extends Tr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Yi=new W,Xi=new W,Zi=[],Qi=new nr,$i=new W,ea=new Ai,ta=new Mr,na=class extends Ai{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,$i)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new nr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yi),Qi.copy(e.boundingBox).applyMatrix4(Yi),this.boundingBox.union(Qi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yi),ta.copy(e.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ta.copy(this.boundingSphere),ta.applyMatrix4(n),e.ray.intersectsSphere(ta)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Yi),Xi.multiplyMatrices(n,Yi),ea.matrixWorld=Xi,ea.raycast(e,Zi);for(let e=0,n=Zi.length;e<n;e++){let n=Zi[e];n.instanceId=i,n.object=this,t.push(n)}Zi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wi(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ra=new Mr,ia=new V(.5,.5),aa=new H,oa=class{constructor(e=new Jr,t=new Jr,n=new Jr,r=new Jr,i=new Jr,a=new Jr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ze,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ra.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ra.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ra)}intersectsSprite(e){return ra.center.set(0,0,0),ra.radius=.7071067811865476+ia.distanceTo(e.center),ra.applyMatrix4(e.matrixWorld),this.intersectsSphere(ra)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(aa.x=r.normal.x>0?e.max.x:e.min.x,aa.y=r.normal.y>0?e.max.y:e.min.y,aa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(aa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sa=new W,ca=class e{constructor(){this.coordinateSystem=Ze,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];sa.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new oa),n[e].setFromProjectionMatrix(sa,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new oa),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},la=class extends Xr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ua=new H,da=new H,fa=new W,pa=new _i,ma=new Mr,ha=new H,ga=new H,_a=class extends jn{constructor(e=new Br,t=new la){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ua.fromBufferAttribute(t,e-1),da.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ua.distanceTo(da);e.setAttribute(`lineDistance`,new Or(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(r),ma.radius+=i,e.ray.intersectsSphere(ma)===!1)return;fa.copy(r).invert(),pa.copy(e.ray).applyMatrix4(fa);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=va(this,e,pa,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=va(this,e,pa,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=va(this,e,pa,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=va(this,e,pa,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function va(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ua.fromBufferAttribute(s,i),da.fromBufferAttribute(s,a),n.distanceSqToSegment(ua,da,ha,ga)>r)return;ha.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ha);if(!(c<t.near||c>t.far))return{distance:c,point:ga.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ya=new H,ba=new H,xa=class extends _a{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ya.fromBufferAttribute(t,e),ba.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ya.distanceTo(ba);e.setAttribute(`lineDistance`,new Or(n,1))}else L(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Sa=class extends _a{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},Ca=class extends Xr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wa=new W,Ta=new _i,Ea=new Mr,Da=new H,Oa=class extends jn{constructor(e=new Br,t=new Ca){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),Ea.radius+=i,e.ray.intersectsSphere(Ea)===!1)return;wa.copy(r).invert(),Ta.copy(e.ray).applyMatrix4(wa);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Da.fromBufferAttribute(l,n),ka(Da,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Da.fromBufferAttribute(l,a),ka(Da,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ka(e,t,n,r,i,a,o){let s=Ta.distanceSqToPoint(e);if(s<n){let n=new H;Ta.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Aa=class extends Qt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ja=class extends Qt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ma=class extends Qt{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Na=class extends Ma{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Pa=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Fa=class e extends Br{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Or(c,3)),this.setAttribute(`normal`,new Or(l,3)),this.setAttribute(`uv`,new Or(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ia=class e extends Br{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Or(u,3)),this.setAttribute(`normal`,new Or(d,3)),this.setAttribute(`uv`,new Or(f,2));function _(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},La=class e extends Br{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Or(i,3)),this.setAttribute(`normal`,new Or(i.slice(),3)),this.setAttribute(`uv`,new Or(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Ra=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new W;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(z(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(z(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function za(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ba=new H,Va=new H,Ha=new za,Ua=new za,Wa=new za,Ga=class extends Ra{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Va.subVectors(r[0],r[1]).add(r[0]),c=Va);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Ba.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Ba),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ha.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Ua.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Wa.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ha.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Ua.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Wa.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ha.calc(s),Ua.calc(s),Wa.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},Ka=class e extends La{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},qa=class e extends Br{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Or(p,3)),this.setAttribute(`normal`,new Or(m,3)),this.setAttribute(`uv`,new Or(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ja=class e extends Br{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Or(p,3)),this.setAttribute(`normal`,new Or(m,3)),this.setAttribute(`uv`,new Or(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ya(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Za(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Za(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Xa(e){let t={};for(let n=0;n<e.length;n++){let r=Ya(e[n]);for(let e in r)t[e]=r[e]}return t}function Za(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Qa(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function $a(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ht.workingColorSpace}var eo={clone:Ya,merge:Xa},to=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,no=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ro=class extends Xr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=to,this.fragmentShader=no,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ya(e.uniforms),this.uniformsGroups=Qa(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new $t().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new W().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},io=class extends ro{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ao=class extends Xr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oo=class extends ao{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new V(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return z(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new G(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new G(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new G(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return at(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){at(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},so=class extends Xr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=We,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},co=class extends Xr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function uo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function fo(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function po(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function mo(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var ho=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},go=class extends ho{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:F,endingEnd:F}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case I:i=e,o=2*t-n;break;case Ve:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case I:a=e,s=2*n-t;break;case Ve:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_o=class extends ho{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},vo=class extends ho{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yo=class extends ho{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=So(n,t,g,y,r);i[p]=bo(x,o,_,b,m)}return i}};function bo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function xo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function So(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=bo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=xo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Co=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=lo(t,this.TimeBufferType),this.values=lo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lo(e.times,Array),values:lo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),uo(e.settings)&&(n.settings={inTangents:lo(e.settings.inTangents,Array),outTangents:lo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Re:t=this.InterpolantFactoryMethodDiscrete;break;case ze:t=this.InterpolantFactoryMethodLinear;break;case P:t=this.InterpolantFactoryMethodSmooth;break;case Be:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Re;case this.InterpolantFactoryMethodLinear:return ze;case this.InterpolantFactoryMethodSmooth:return P;case this.InterpolantFactoryMethodBezier:return Be}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;uo(this.settings)&&(wo(this.settings.inTangents,e),wo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;uo(this.settings)&&(To(this.settings.inTangents,e),To(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&$e(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===P,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,uo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function wo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function To(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Co.prototype.ValueTypeName=``,Co.prototype.TimeBufferType=Float32Array,Co.prototype.ValueBufferType=Float32Array,Co.prototype.DefaultInterpolation=ze;var Eo=class extends Co{constructor(e,t,n){super(e,t,n)}};Eo.prototype.ValueTypeName=`bool`,Eo.prototype.ValueBufferType=Array,Eo.prototype.DefaultInterpolation=Re,Eo.prototype.InterpolantFactoryMethodLinear=void 0,Eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Co{constructor(e,t,n,r){super(e,t,n,r)}};Do.prototype.ValueTypeName=`color`;var Oo=class extends Co{constructor(e,t,n,r){super(e,t,n,r)}};Oo.prototype.ValueTypeName=`number`;var ko=class extends ho{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ft.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ao=class extends Co{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}};Ao.prototype.ValueTypeName=`quaternion`,Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends Co{constructor(e,t,n){super(e,t,n)}};jo.prototype.ValueTypeName=`string`,jo.prototype.ValueBufferType=Array,jo.prototype.DefaultInterpolation=Re,jo.prototype.InterpolantFactoryMethodLinear=void 0,jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends Co{constructor(e,t,n,r){super(e,t,n,r)}};Mo.prototype.ValueTypeName=`vector`;var No=class{constructor(e=``,t=-1,n=[],r=He){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=pt(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(Fo(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(Co.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=fo(o);o=po(o,1,c),s=po(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new Oo(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Po(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return Oo;case`vector`:case`vector2`:case`vector3`:case`vector4`:return Mo;case`color`:return Do;case`quaternion`:return Ao;case`bool`:case`boolean`:return Eo;case`string`:return jo}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function Fo(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=Po(e.type);if(e.times===void 0){let t=[],n=[];mo(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),uo(e.settings)&&(n.settings={inTangents:lo(e.settings.inTangents,Float32Array),outTangents:lo(e.settings.outTangents,Float32Array)}),n}var Io={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Lo(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Lo(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Lo(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Ro=class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},zo=new Ro,Bo=class{constructor(e){this.manager=e===void 0?zo:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Bo.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Vo={},Ho=class extends Error{constructor(e,t){super(e),this.response=t}},Uo=class extends Bo{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Io.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(Vo[e]!==void 0){Vo[e].push({onLoad:t,onProgress:n,onError:r});return}Vo[e]=[],Vo[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&L(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Vo[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new Ho(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Io.add(`file:${e}`,t);let n=Vo[e];delete Vo[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Vo[e];if(n===void 0)throw this.manager.itemError(e),t;delete Vo[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Wo=new WeakMap,Go=class extends Bo{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Io.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Wo.get(a);e===void 0&&(e=[],Wo.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=et(`img`);function s(){l(),t&&t(this);let n=Wo.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Wo.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Io.remove(`image:${e}`);let n=Wo.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Wo.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Io.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Ko=class extends Bo{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new Wi,o=new Uo(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?R(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new Wi;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image===void 0?t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data):e.image=t.image,e.wrapS=t.wrapS===void 0?n:t.wrapS,e.wrapT=t.wrapT===void 0?n:t.wrapT,e.magFilter=t.magFilter===void 0?s:t.magFilter,e.minFilter=t.minFilter===void 0?s:t.minFilter,e.anisotropy=t.anisotropy===void 0?1:t.anisotropy,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=l),t.mipmapCount===1&&(e.minFilter=s),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},qo=class extends Bo{constructor(e){super(e)}load(e,t,n,r){let i=new Qt,a=new Go(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Jo=class extends jn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Yo=class extends Jo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xo=new W,Zo=new H,Qo=new H,$o=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new W,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oa,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zo),Qo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Xo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xo,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Xo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},es=new H,ts=new Ft,ns=new H,rs=class extends jn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new W,this.projectionMatrix=new W,this.projectionMatrixInverse=new W,this.coordinateSystem=Ze,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(es,ts,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(es,ts,ns.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(es,ts,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(es,ts,ns.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},is=new H,as=new V,os=new V,ss=class extends rs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ft*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ft*2*Math.atan(Math.tan(dt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,as,os),t.subVectors(os,as)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cs=class extends $o{constructor(){super(new ss(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ft*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ls=class extends Jo{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.target=new jn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new cs}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},us=class extends $o{constructor(){super(new ss(90,1,.5,500)),this.isPointLightShadow=!0}},ds=class extends Jo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new us}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},fs=class extends rs{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ps=class extends $o{constructor(){super(new fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ms=class extends Jo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.target=new jn,this.shadow=new ps}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},hs=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},gs=new WeakMap,_s=class extends Bo{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&L(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&L(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Io.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{gs.has(a)===!0?(r&&r(gs.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return Io.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),gs.set(s,t),Io.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});Io.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},vs=-90,ys=1,bs=class extends jn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ss(vs,ys,e,t);r.layers=this.layers,this.add(r);let i=new ss(vs,ys,e,t);i.layers=this.layers,this.add(i);let a=new ss(vs,ys,e,t);a.layers=this.layers,this.add(a);let o=new ss(vs,ys,e,t);o.layers=this.layers,this.add(o);let s=new ss(vs,ys,e,t);s.layers=this.layers,this.add(s);let c=new ss(vs,ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xs=class extends ss{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ss=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Cs.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Cs(){this._document.hidden===!1&&this.reset()}var ws=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){Ft.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;Ft.multiplyQuaternionsFlat(e,a,e,t,e,n),Ft.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},Ts=`\\[\\]\\.:\\/`,Es=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ds=`[^\\[\\]\\.:\\/]`,Os=`[^`+Ts.replace(`\\.`,``)+`]`,ks=`((?:WC+[\\/:])*)`.replace(`WC`,Ds),As=`(WCOD+)?`.replace(`WCOD`,Os),js=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ds),Ms=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ds),Ns=RegExp(`^`+ks+As+js+Ms+`$`),Ps=[`material`,`materials`,`bones`,`map`],Fs=class{constructor(e,t,n){let r=n||Is.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Is=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Es,``)}static parseTrackName(e){let t=Ns.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ps.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Is.Composite=Fs,Is.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Is.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Is.prototype.GetterByBindingType=[Is.prototype._getValue_direct,Is.prototype._getValue_array,Is.prototype._getValue_arrayElement,Is.prototype._getValue_toArray],Is.prototype.SetterByBindingTypeAndVersioning=[[Is.prototype._setValue_direct,Is.prototype._setValue_direct_setNeedsUpdate,Is.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Is.prototype._setValue_array,Is.prototype._setValue_array_setNeedsUpdate,Is.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Is.prototype._setValue_arrayElement,Is.prototype._setValue_arrayElement_setNeedsUpdate,Is.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Is.prototype._setValue_fromArray,Is.prototype._setValue_fromArray_setNeedsUpdate,Is.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ls=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:F,endingEnd:F};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=N,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case Ue:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case He:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===Le;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=I,r.endingEnd=I):(r.endingStart=e?this.zeroSlopeAtStart?I:F:Ve,r.endingEnd=t?this.zeroSlopeAtEnd?I:F:Ve)}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},Rs=new Float32Array(1),zs=class extends ct{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c[s];l===void 0&&(l={},c[s]=l);for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l[c];if(u!==void 0)++u.referenceCount,a[e]=u;else{if(u=a[e],u!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new ws(Is.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip[n];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,i[t]=a;else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a[i],s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],s.length===0&&delete a[i],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r[t];a===void 0&&(a={},r[t]=a),a[n]=e,e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a[r],s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),delete o[i],Object.keys(o).length===0&&delete a[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new _o(new Float32Array(2),new Float32Array(2),1,Rs),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?No.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip[o],c=null;if(n===void 0&&(n=a===null?He:a.blendMode),s!==void 0){let e=s.actionByRoot[i];if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new Ls(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?No.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip[a];return o===void 0?null:o.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r[n];if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e in n){let r=n[e].actionByRoot[t];r!==void 0&&(this._deactivateAction(r),this._removeInactiveAction(r))}let r=this._bindingsByRootAndName[t];if(r!==void 0)for(let e in r){let t=r[e];t.restoreOriginalState(),this._removeInactiveBinding(t)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Bs(e,t,n,r){let i=Vs(r);switch(n){case C:return e*t;case O:case ee:return e*t/i.components*i.byteLength;case k:case te:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case ne:return e*t*4/i.components*i.byteLength;case re:case A:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oe:case ce:return Math.max(e,16)*Math.max(t,8)/4;case ae:case se:return Math.max(e,8)*Math.max(t,8)/2;case le:case ue:case M:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case de:case pe:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case De:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Oe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ke:case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Me:case Ne:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Pe:case Fe:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Vs(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Hs(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Us(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},q={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},Ws={basic:{uniforms:Xa([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:Xa([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:Xa([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:Xa([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:Xa([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new G(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:Xa([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:Xa([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:Xa([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:Xa([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:Xa([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:Xa([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:Xa([q.common,q.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:Xa([q.lights,q.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};Ws.physical={uniforms:Xa([Ws.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var Gs={r:0,b:0,g:0},Ks=new W,qs=new U;qs.set(-1,0,0,0,1,0,0,0,1);function Js(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ai(new Fa(1,1,1),new ro({name:`BackgroundCubeMaterial`,uniforms:Ya(Ws.backgroundCube.uniforms),vertexShader:Ws.backgroundCube.vertexShader,fragmentShader:Ws.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ks.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(qs),l.material.toneMapped=Ht.getTransfer(i.colorSpace)!==Je,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ai(new qa(2,2),new ro({name:`BackgroundMaterial`,uniforms:Ya(Ws.background.uniforms),vertexShader:Ws.background.vertexShader,fragmentShader:Ws.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Ht.getTransfer(i.colorSpace)!==Je,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Gs,$a(e)),n.buffers.color.setClear(Gs.r,Gs.g,Gs.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Ys(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Xs(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Zs(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(L(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Qs(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Jr,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var $s=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Aa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Fa(5,5,5),i=new ro({name:`CubemapFromEquirect`,uniforms:Ya(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ai(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new bs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ec=256,tc=3,nc=20,rc=256,ic=16,ac=3,oc=new H,sc=new G,cc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new bs(1,10,null),this._boxMesh=new Ai(new Fa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=oc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(sc));let h=new bs(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ec,At(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ec:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=lc(e,!1,!1),n=Math.log2(e)-tc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=hc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dc(),this._integrationMaterial=fc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ic);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ac)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(rc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function lc(e,t,n){return new $s(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:Ke,depthBuffer:n})}function uc(e,t,n){return new ro({name:e,uniforms:t,vertexShader:K.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function dc(){return uc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rc}u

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
	`)}function fc(){return uc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ic}},`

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
	`)}function pc(){return uc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nc}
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
	`)}function mc(){return uc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function hc(){return uc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function gc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new $s(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new cc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new cc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function _c(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&at(`WebGLRenderer: `+e+` extension not supported.`),t}}}function vc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Dr:Er)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function yc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function bc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function xc(e,t,n){let r=new WeakMap,i=new $t;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new nn(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new V(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Sc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Cc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function wc(e,t,n,r,i,a){let o=new tn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Br;u.setAttribute(`position`,new Or([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Or([0,2,0,0,2,0],2));let d=new io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ai(u,d),p=new fs(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new tn(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new tn(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ma(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Ht.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Cc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Tc=new Qt,Ec=new Ma(1,1),Dc=new Na(1),Oc=new nn,kc=new rn,Ac=new Aa,jc=[],Mc=[],Nc=new Float32Array(16),Pc=new Float32Array(9),Fc=new Float32Array(4);function Ic(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=jc[i];if(a===void 0&&(a=new Float32Array(i),jc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Lc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Rc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function zc(e,t){let n=Mc[t];n===void 0&&(n=new Int32Array(t),Mc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Bc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Vc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Lc(n,t))return;e.uniform2fv(this.addr,t),Rc(n,t)}}function Hc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Lc(n,t))return;e.uniform3fv(this.addr,t),Rc(n,t)}}function Uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Lc(n,t))return;e.uniform4fv(this.addr,t),Rc(n,t)}}function Wc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Lc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Rc(n,t)}else{if(Lc(n,r))return;Fc.set(r),e.uniformMatrix2fv(this.addr,!1,Fc),Rc(n,r)}}function Gc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Lc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Rc(n,t)}else{if(Lc(n,r))return;Pc.set(r),e.uniformMatrix3fv(this.addr,!1,Pc),Rc(n,r)}}function Kc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Lc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Rc(n,t)}else{if(Lc(n,r))return;Nc.set(r),e.uniformMatrix4fv(this.addr,!1,Nc),Rc(n,r)}}function qc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Lc(n,t))return;e.uniform2iv(this.addr,t),Rc(n,t)}}function Yc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Lc(n,t))return;e.uniform3iv(this.addr,t),Rc(n,t)}}function Xc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Lc(n,t))return;e.uniform4iv(this.addr,t),Rc(n,t)}}function Zc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Lc(n,t))return;e.uniform2uiv(this.addr,t),Rc(n,t)}}function $c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Lc(n,t))return;e.uniform3uiv(this.addr,t),Rc(n,t)}}function el(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Lc(n,t))return;e.uniform4uiv(this.addr,t),Rc(n,t)}}function tl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function nl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?tl(Ec):Tc,n.setTexture2D(t||a,i)}function rl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||kc,i)}function il(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?tl(Dc):Ac,n.setTextureCube(t||a,i)}function al(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Oc,i)}function ol(e){switch(e){case 5126:return Bc;case 35664:return Vc;case 35665:return Hc;case 35666:return Uc;case 35674:return Wc;case 35675:return Gc;case 35676:return Kc;case 5124:case 35670:return qc;case 35667:case 35671:return Jc;case 35668:case 35672:return Yc;case 35669:case 35673:return Xc;case 5125:return Zc;case 36294:return Qc;case 36295:return $c;case 36296:return el;case 35678:case 36198:case 36298:case 36306:case 35682:return nl;case 35679:case 36299:case 36307:return rl;case 35680:case 36300:case 36308:case 36293:return il;case 36289:case 36303:case 36311:case 36292:return al}}function sl(e,t){e.uniform1fv(this.addr,t)}function cl(e,t){let n=Ic(t,this.size,2);e.uniform2fv(this.addr,n)}function ll(e,t){let n=Ic(t,this.size,3);e.uniform3fv(this.addr,n)}function ul(e,t){let n=Ic(t,this.size,4);e.uniform4fv(this.addr,n)}function dl(e,t){let n=Ic(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function fl(e,t){let n=Ic(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function pl(e,t){let n=Ic(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ml(e,t){e.uniform1iv(this.addr,t)}function hl(e,t){e.uniform2iv(this.addr,t)}function gl(e,t){e.uniform3iv(this.addr,t)}function _l(e,t){e.uniform4iv(this.addr,t)}function vl(e,t){e.uniform1uiv(this.addr,t)}function yl(e,t){e.uniform2uiv(this.addr,t)}function bl(e,t){e.uniform3uiv(this.addr,t)}function xl(e,t){e.uniform4uiv(this.addr,t)}function Sl(e,t,n){let r=this.cache,i=t.length,a=zc(n,i);Lc(r,a)||(e.uniform1iv(this.addr,a),Rc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?tl(Ec):Tc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Cl(e,t,n){let r=this.cache,i=t.length,a=zc(n,i);Lc(r,a)||(e.uniform1iv(this.addr,a),Rc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||kc,a[e])}function wl(e,t,n){let r=this.cache,i=t.length,a=zc(n,i);Lc(r,a)||(e.uniform1iv(this.addr,a),Rc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?tl(Dc):Ac;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Tl(e,t,n){let r=this.cache,i=t.length,a=zc(n,i);Lc(r,a)||(e.uniform1iv(this.addr,a),Rc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Oc,a[e])}function El(e){switch(e){case 5126:return sl;case 35664:return cl;case 35665:return ll;case 35666:return ul;case 35674:return dl;case 35675:return fl;case 35676:return pl;case 5124:case 35670:return ml;case 35667:case 35671:return hl;case 35668:case 35672:return gl;case 35669:case 35673:return _l;case 5125:return vl;case 36294:return yl;case 36295:return bl;case 36296:return xl;case 35678:case 36198:case 36298:case 36306:case 35682:return Sl;case 35679:case 36299:case 36307:return Cl;case 35680:case 36300:case 36308:case 36293:return wl;case 36289:case 36303:case 36311:case 36292:return Tl}}var Dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ol(t.type)}},Ol=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=El(t.type)}},kl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Al=/(\w+)(\])?(\[|\.)?/g;function jl(e,t){e.seq.push(t),e.map[t.id]=t}function Ml(e,t,n){let r=e.name,i=r.length;for(Al.lastIndex=0;;){let a=Al.exec(r),o=Al.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){jl(n,l===void 0?new Dl(s,e,t):new Ol(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new kl(s),jl(n,e)),n=e}}}var Nl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ml(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Pl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Fl=37297,Il=0;function Ll(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Rl=new U;function zl(e){Ht._getMatrix(Rl,Ht.workingColorSpace,e);let t=`mat3( ${Rl.elements.map(e=>e.toFixed(4))} )`;switch(Ht.getTransfer(e)){case qe:return[t,`LinearTransferOETF`];case Je:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Bl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Ll(e.getShaderSource(t),r)}return i}function Vl(e,t){let n=zl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Hl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Ul(e,t){let n=Hl[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Wl=new H;function Gl(){return Ht.getLuminanceCoefficients(Wl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Wl.x.toFixed(4)}, ${Wl.y.toFixed(4)}, ${Wl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Kl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Yl).join(`
`)}function ql(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Jl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Yl(e){return e!==``}function Xl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ql=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(e){return e.replace(Ql,eu)}function eu(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return $l(n)}var tu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nu(e){return e.replace(tu,ru)}function ru(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function iu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var au={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ou(e){return au[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var su={302:`ENVMAP_MODE_REFRACTION`};function cu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:su[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var lu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function uu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:lu[e.combine]||`ENVMAP_BLENDING_NONE`}function du(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ou(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=cu(n),d=uu(n),f=Kl(n),p=ql(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Yl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Yl).join(`
`),g.length>0&&(g+=`
`)):(h=[iu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Yl).join(`
`),g=[iu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:Ul(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,Vl(`linearToOutputTexel`,n.outputColorSpace),Gl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Yl).join(`
`)),o=$l(o),o=Xl(o,n),o=Zl(o,n),s=$l(s),s=Xl(s,n),s=Zl(s,n),o=nu(o),s=nu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Pl(i,i.VERTEX_SHADER,v),x=Pl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Bl(i,b,`vertex`),n=Bl(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Nl(i,m),w=Jl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Fl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Il++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var fu=0,pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mu(e),t.set(e,n)),n}},mu=class{constructor(e){this.id=fu++,this.code=e,this.usedTimes=0}};function hu(e){return e===1030||e===37490||e===36285}function gu(e,t,n,r,i,a){let o=new hn,s=new pu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,ee;if(x){let e=Ws[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,ee=t.id}let k=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=m.isInstancedMesh===!0,re=m.isBatchedMesh===!0,A=!!i.map,ie=!!i.matcap,j=!!b,ae=j&&b.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,M=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,De=ve&&!!i.iridescenceThicknessMap,Oe=ye&&!!i.sheenColorMap,ke=ye&&!!i.sheenRoughnessMap,Ae=!!i.specularMap,je=!!i.specularColorMap,Me=!!i.specularIntensityMap,Ne=be&&!!i.transmissionMap,Pe=be&&!!i.thicknessMap,Fe=!!i.gradientMap,Ie=!!i.alphaMap,N=i.alphaTest>0,Le=!!i.alphaHash,Re=!!i.extensions,ze=0;i.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(ze=e.toneMapping);let P=ae?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Be={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:ee,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:re,batchingColor:re&&m._colorsTexture!==null,instancing:ne,instancingColor:ne&&m.instanceColor!==null,instancingMorph:ne&&m.morphTexture!==null,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ht.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:A,matcap:ie,envMap:j,envMapMode:j&&b.mapping,envMapPMREM:ae,envMapMaxLod:ae?P.length-1:null,envMapSize:ae?P[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&hu(i.normalMap.format),metalnessMap:M,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:De,sheen:ye,sheenColorMap:Oe,sheenRoughnessMap:ke,specularMap:Ae,specularColorMap:je,specularIntensityMap:Me,transmission:be,transmissionMap:Ne,thicknessMap:Pe,gradientMap:Fe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ie,alphaTest:N,alphaHash:Le,combine:i.combine,mapUv:A&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:M&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:De&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ke&&p(i.sheenRoughnessMap.channel),specularMapUv:Ae&&p(i.specularMap.channel),specularColorMapUv:je&&p(i.specularColorMap.channel),specularIntensityMapUv:Me&&p(i.specularIntensityMap.channel),transmissionMapUv:Ne&&p(i.transmissionMap.channel),thicknessMapUv:Pe&&p(i.thicknessMap.channel),alphaMapUv:Ie&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(le||pe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(A||Ie),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ze,decodeVideoTexture:A&&i.map.isVideoTexture===!0&&Ht.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Re&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Re&&i.extensions.multiDraw===!0||re)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ws[t];n=eo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new du(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function _u(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function vu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function yu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function bu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||vu),r.length>1&&r.sort(t||yu),i.length>1&&i.sort(t||yu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function xu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new bu,e.set(t,[i])):n>=r.length?(i=new bu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Su(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new G};break;case`SpotLight`:n={position:new H,direction:new H,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function Cu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var wu=0;function Tu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Eu(e){let t=new Su,n=Cu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new W,o=new W;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Tu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=wu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Du(e){let t=new Eu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Ou(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Du(e),t.set(n,[a])):r>=i.length?(a=new Du(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ku=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Au=`uniform sampler2D shadow_pass;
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
}`,ju=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Mu=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Nu=new W,Pu=new H,Fu=new H;function Iu(e,t,n){let r=new oa,a=new V,o=new V,c=new $t,l=new so,u=new co,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new ro({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:ku,fragmentShader:Au}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new Br;y.setAttribute(`position`,new Tr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ai(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new tn(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Ma(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new $s(a.x),p.map.depthTexture=new Na(a.x,h)):(p.map=new tn(a.x,a.y),p.map.depthTexture=new Ma(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Pu.setFromMatrixPosition(d.matrixWorld),e.position.copy(Pu),Fu.copy(e.position),Fu.add(ju[t]),e.up.copy(Mu[t]),e.lookAt(Fu),e.updateMatrixWorld(),n.makeTranslation(-Pu.x,-Pu.y,-Pu.z),Nu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Nu,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new tn(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Lu(e,t){function n(){let t=!1,n=new $t,r=null,i=new $t(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?M(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=st[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?M(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,ee=null,k=null,te=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,A=0,ie=e.getParameter(e.VERSION);ie.indexOf(`WebGL`)===-1?ie.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),re=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(ie)[1]),re=A>=1);let j=null,ae={},oe=e.getParameter(e.SCISSOR_BOX),se=e.getParameter(e.VIEWPORT),ce=new $t().fromArray(oe),le=new $t().fromArray(se);function ue(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let de={};de[e.TEXTURE_2D]=ue(e.TEXTURE_2D,e.TEXTURE_2D,1),de[e.TEXTURE_CUBE_MAP]=ue(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[e.TEXTURE_2D_ARRAY]=ue(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),de[e.TEXTURE_3D]=ue(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),M(e.DEPTH_TEST),o.setFunc(3),be(!1),xe(1),M(e.CULL_FACE),ve(0);function M(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function fe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function pe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function me(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function he(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ge={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ge[103]=e.MIN,ge[104]=e.MAX;let _e={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ve(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(fe(e.BLEND),g=!1);else if(g===!1&&(M(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ge[n],ge[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(_e[r],_e[i],_e[o],_e[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ye(t,n){t.side===2?fe(e.CULL_FACE):M(e.CULL_FACE);let r=t.side===1;n&&(r=!r),be(r),t.blending===1&&t.transparent===!1?ve(0):ve(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?M(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function be(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function xe(t){t===0?fe(e.CULL_FACE):(M(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function Se(t){t!==ee&&(re&&e.lineWidth(t),ee=t)}function Ce(t,n,r){t?(M(e.POLYGON_OFFSET_FILL),(k!==n||te!==r)&&(k=n,te=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):fe(e.POLYGON_OFFSET_FILL)}function we(t){t?M(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)}function Te(t){t===void 0&&(t=e.TEXTURE0+ne-1),j!==t&&(e.activeTexture(t),j=t)}function Ee(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+ne-1:j);let i=ae[r];i===void 0&&(i={type:void 0,texture:void 0},ae[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||de[t]),i.type=t,i.texture=n)}function De(){let t=ae[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Oe(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function ke(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ae(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function je(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ne(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Pe(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Fe(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ie(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function N(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Le(t){return d[t]===void 0?e.getParameter(t):d[t]}function Re(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function ze(t){ce.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ce.copy(t))}function P(t){le.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),le.copy(t))}function Be(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function F(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function I(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},j=null,ae={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,ee=null,k=null,te=null,ce.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:M,disable:fe,bindFramebuffer:pe,drawBuffers:me,useProgram:he,setBlending:ve,setMaterial:ye,setFlipSided:be,setCullFace:xe,setLineWidth:Se,setPolygonOffset:Ce,setScissorTest:we,activeTexture:Te,bindTexture:Ee,unbindTexture:De,compressedTexImage2D:Oe,compressedTexImage3D:ke,texImage2D:Ie,texImage3D:N,pixelStorei:Re,getParameter:Le,updateUBOMapping:Be,uniformBlockBinding:F,texStorage2D:Pe,texStorage3D:Fe,texSubImage2D:Ae,texSubImage3D:je,compressedTexSubImage2D:Me,compressedTexSubImage3D:Ne,scissor:ze,viewport:P,reset:I}}function Ru(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new V,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):et(`canvas`)}function O(e,t,n){let r=1,i=Ne(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function ee(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function te(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ne(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&(s=u.get(`EXT_texture_norm16`),s||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?qe:Ht.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function re(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return ee(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ie(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function j(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ae(e){se(e.target)}function oe(e){ce(e.target)}function se(e){e.removeEventListener(`dispose`,ae),j(e),le(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ce(e){e.removeEventListener(`dispose`,oe),j(e),de(e)}function le(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ue(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ue(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function de(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&se(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let M=0;function fe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function pe(t,n){let r=f.get(t);if(t.isVideoTexture&&je(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Se(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function me(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?Ce(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let he={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},ge={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},_e={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ve(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,he[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,he[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,he[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,ge[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,ge[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,_e[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function ye(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ae),ie(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=fe(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ue(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function be(e,t,n){return Math.floor(Math.floor(e/n)/t)}function xe(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=be(r.start,n.width,4),c=be(t.start,n.width,4);r.start<=i+1&&s===c&&be(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function Se(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=ye(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=Ht.getPrimaries(Ht.workingColorSpace),r=n.colorSpace===``?null:Ht.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=O(n.image,!1,p.maxTextureSize);t=Me(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=ne(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);ve(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=A(n,t);if(n.isDepthTexture)u=re(n.format===D,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&xe(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=Bs(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=Bs(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Ne(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=Ne(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);ee(n)&&n.mipmapsAutoUpdate===!0&&k(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Ce(t,n,r){if(n.image.length!==6)return;let i=ye(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=Ht.getPrimaries(Ht.workingColorSpace),s=n.colorSpace===``?null:Ht.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=Me(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=ne(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=A(n,h);ve(e.TEXTURE_CUBE_MAP,n);let C;if(n.isDepthTexture){if(v=re(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=Ne(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}ee(n)&&n.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function we(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=ne(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),Ae(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,ke(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function Te(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=re(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ae(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ke(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ke(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=ne(a.internalFormat,o,s,a.normalized,a.colorSpace);Ae(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ke(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ke(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ee(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?me(n.depthTexture,0):pe(n.depthTexture,0);let s=a.__webglTexture,c=ke(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Ae(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)Ae(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function De(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Ee(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ee(n.__webglFramebuffer[0],t,0):Ee(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),Te(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),Te(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let Oe=[];function ke(e){return Math.min(p.maxSamples,e.samples)}function Ae(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function je(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ht.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ne(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=M;return e>=p.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=pe,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?Se(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?Se(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=me,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&we(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&De(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,oe),ie(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Ae(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=ne(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=ke(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),Te(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),ve(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)we(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else we(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);ee(n)?k(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),ve(s,i),we(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),ee(i)&&k(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),ve(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)we(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else we(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);ee(n)?k(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&De(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(ee(r)&&r.mipmapsAutoUpdate===!0){let t=te(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),k(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ae(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Oe.length=0,Oe.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Oe.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Oe))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Ae,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ce(t):se(t))}C.clear(),b.clear()}}function zu(e,t){function n(n,r=``){let i,a=Ht.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Bu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vu=`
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

}`,Hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ro({vertexShader:Bu,fragmentShader:Vu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ai(new qa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uu=class extends ct{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new Hu,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new V,ee=null,k=null,te=new ss;te.viewport=new $t;let ne=new ss;ne.viewport=new $t;let re=[te,ne],A=new xs,ie=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Pn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Pn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Pn,C[e]=t),t.getHandSpace()};function ae(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function oe(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,oe),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ie=null,j=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,M.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,oe),r.addEventListener(`inputsourceschange`,se),y.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new tn(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new Ma(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new tn(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),M.setContext(r),M.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=ne.near=te.near=t,A.far=ne.far=te.far=n,(ie!==A.near||j!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),ie=A.near,j=A.far),A.layers.mask=e.layers.mask|6,te.layers.mask=A.layers.mask&-5,ne.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ce(A,i);for(let e=0;e<a.length;e++)ce(a[e],i);A.projectionMatrix.copy(te.projectionMatrix),A.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),le(e,A,i)};function le(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ft*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let ue=null;function de(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=re[n];o===void 0&&(o=new ss,o.layers.enable(n),o.viewport=new $t,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Pa,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ue&&ue(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let M=new Hs;M.setAnimationLoop(de),this.setAnimationLoop=function(e){ue=e},this.dispose=function(){}}},Wu=new W,Gu=new U;Gu.set(-1,0,0,0,1,0,0,0,1);function Ku(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,$a(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Wu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Gu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function qu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Ju=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yu=null;function Xu(){return Yu===null&&(Yu=new Wi(Ju,16,16,k,_),Yu.name=`DFG_LUT`,Yu.minFilter=s,Yu.magFilter=s,Yu.wrapS=n,Yu.wrapT=n,Yu.generateMipmaps=!1,Yu.needsUpdate=!0),Yu}var Zu=class{constructor(e={}){let{canvas:t=tt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([ne,te,ee]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,k=null,re=[],A=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=Ge;let ue=0,de=0,M=null,fe=-1,pe=null,me=new $t,he=new $t,ge=null,_e=new G(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new $t(0,0,ye,be),Te=new $t(0,0,ye,be),Ee=!1,De=new oa,Oe=new ca,ke=!1,Ae=!1,je=new W,Me=new H,Ne=new $t,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function Ie(){return M===null?xe:1}let N=n;function Le(e,n){return t.getContext(e,n)}let Re,ze,P,Be,F,I,Ve,He,Ue,We,Ke,qe,Je,Ye,Xe,Qe,$e,et,nt,it,at,st,ct;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,dt,!1),t.addEventListener(`webglcontextrestored`,ft,!1),t.addEventListener(`webglcontextcreationerror`,pt,!1),N===null){let t=`webgl2`;if(N=Le(t,e),N===null)throw Le(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}lt()}catch(e){throw t.removeEventListener(`webglcontextlost`,dt,!1),t.removeEventListener(`webglcontextrestored`,ft,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),R(`WebGLRenderer: `+e.message),e}function lt(){Re=new _c(N),Re.init(),at=new zu(N,Re),ze=new Zs(N,Re,e,at),P=new Lu(N,Re),ze.reversedDepthBuffer&&m&&P.buffers.depth.setReversed(!0),se=N.createFramebuffer(),ce=N.createFramebuffer(),le=N.createFramebuffer(),Be=new bc(N),F=new _u,I=new Ru(N,Re,P,F,ze,at,Be),Ve=new gc(j),He=new Us(N),st=new Ys(N,He),Ue=new vc(N,He,Be,st),We=new Sc(N,Ue,He,st,Be),et=new xc(N,ze,I),Xe=new Qs(F),Ke=new gu(j,Ve,Re,ze,st,Xe),qe=new Ku(j,F),Je=new xu,Ye=new Ou(Re),$e=new Js(j,Ve,P,We,x,s),Qe=new Iu(j,We,ze),ct=new qu(N,Be,ze,P),nt=new Xs(N,Re,Be),it=new yc(N,Re,Be),Be.programs=Ke.programs,j.capabilities=ze,j.extensions=Re,j.properties=F,j.renderLists=Je,j.shadowMap=Qe,j.state=P,j.info=Be}S!==1009&&(ie=new wc(S,t.width,t.height,o,r,i));let ut=new Uu(j,N);this.xr=ut,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=Re.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Re.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){ut.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),P.viewport(me.copy(we).multiplyScalar(Ie()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),P.scissor(he.copy(Te).multiplyScalar(Ie()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){P.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=C.has(t)}if(e){let e=M.texture.type,t=w.has(e),n=$e.getClearColor(),r=$e.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,N.clearBufferuiv(N.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,N.clearBufferiv(N.COLOR,0,E))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dt,!1),t.removeEventListener(`webglcontextrestored`,ft,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),$e.dispose(),Je.dispose(),Ye.dispose(),I.dispose(),F.dispose(),Ve.dispose(),We.dispose(),Ue.dispose(),st.dispose(),ct.dispose(),Ke.dispose(),ut.dispose(),ut.removeEventListener(`sessionstart`,yt),ut.removeEventListener(`sessionend`,bt),xt.stop()};function dt(e){e.preventDefault(),rt(`WebGLRenderer: Context Lost.`),ae=!0}function ft(){rt(`WebGLRenderer: Context Restored.`),ae=!1;let e=Be.autoReset,t=Qe.enabled,n=Qe.autoUpdate,r=Qe.needsUpdate,i=Qe.type;lt(),Be.autoReset=e,Qe.enabled=t,Qe.autoUpdate=n,Qe.needsUpdate=r,Qe.type=i}function pt(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function z(e){let t=e.target;t.removeEventListener(`dispose`,z),mt(t)}function mt(e){ht(e),F.remove(e)}function ht(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){Ke.releaseProgram(e)}),e.isShaderMaterial&&Ke.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Pe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Mt(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ue.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;st.setup(i,r,s,n,c);let h,g=nt;if(c!==null&&(h=He.get(c),g=it,g.setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*Ie()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*Ie()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(Re.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?He.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gt(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),ke===!0&&Xe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ot(e,t,r),e.side=0,e.needsUpdate=!0,Ot(e,t,r),e.side=2):Ot(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),k=Ye.get(n),k.init(t),A.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),oe!==null&&oe.updateLights(k.state.lightsArray),Ae=this.localClippingEnabled,ke=Xe.init(this.clippingPlanes,Ae),ke===!0&&Xe.setGlobalState(this.clippingPlanes,t),oe!==null&&Qe.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gt(o,n,t,e),r.add(o)}else gt(i,n,t,e),r.add(i)}}),k=A.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Re.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _t=null;function vt(e){_t&&_t(e)}function yt(){xt.stop()}function bt(){xt.start()}let xt=new Hs;xt.setAnimationLoop(vt),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){_t=e,ut.setAnimationLoop(e),e===null?xt.stop():xt.start()},ut.addEventListener(`sessionstart`,yt),ut.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=ut.enabled===!0&&ut.isPresenting===!0,r=ie!==null&&(M===null||n)&&ie.begin(j,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(t),t=ut.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,M),k=Ye.get(e,A.length),k.init(t),k.state.textureUnits=I.getTextureUnits(),A.push(k),je.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Oe.setFromArrayCamera(t):De.setFromProjectionMatrix(je,Ze,t.reversedDepth),Ae=this.localClippingEnabled,ke=Xe.init(this.clippingPlanes,Ae),O=Je.get(e,re.length),O.init(),re.push(O),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,j.sortObjects)}St(e,t,0,j.sortObjects),O.finish(),oe!==null&&oe.updateLights(k.state.lightsArray),j.sortObjects===!0&&O.sort(Se,Ce),Fe=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Fe&&$e.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),ke===!0&&Xe.beginShadows();let i=k.state.shadowsArray;if(Qe.render(i,e,t),ke===!0&&Xe.endShadows(),(r&&ie.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wt(n,r,e,i[t]);Fe&&$e.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(O,e,n,n.viewport)}}else r.length>0&&wt(n,r,e,t),Fe&&$e.render(e),Ct(O,e,t)}M!==null&&de===0&&(I.updateMultisampleRenderTarget(M),I.updateRenderTargetMipmap(M)),r&&ie.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),st.resetDefaultState(),fe=-1,pe=null,A.pop(),A.length>0?(k=A[A.length-1],I.setTextureUnits(k.state.textureUnits),ke===!0&&Xe.setGlobalState(j.clippingPlanes,k.state.camera)):k=null,re.pop(),O=re.length>0?re[re.length-1]:null,oe!==null&&oe.renderEnd()};function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Oe:De;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ne.setFromMatrixPosition(e.matrixWorld).applyMatrix4(je);let i=We.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Ne.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Oe:De;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=We.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ne.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ne.copy(e.boundingSphere.center)),Ne.applyMatrix4(e.matrixWorld).applyMatrix4(je)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Ne.z,s,t)}}else a.visible&&O.push(e,i,a,n,Ne.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),ke===!0&&Xe.setGlobalState(j.clippingPlanes,n),r&&P.viewport(me.copy(r)),i.length>0&&Tt(i,t,n),a.length>0&&Tt(a,t,n),o.length>0&&Tt(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function wt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Re.has(`EXT_color_buffer_half_float`)||Re.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new tn(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,ze.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ht.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),d=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(_e),ve=j.getClearAlpha(),ve<1&&j.setClearColor(0xffffff,.5),j.clear(),Fe&&$e.render(n);let f=j.toneMapping;j.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),ke===!0&&Xe.setGlobalState(j.clippingPlanes,r),Tt(e,n,r),I.updateMultisampleRenderTarget(a),I.updateRenderTargetMipmap(a),Re.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Et(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(I.updateMultisampleRenderTarget(a),I.updateRenderTargetMipmap(a))}j.setRenderTarget(s,c,d),j.setClearColor(_e,ve),p!==void 0&&(r.viewport=p),j.toneMapping=f}function Tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Et(o,t,n,s,l,c)}}function Et(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function Dt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ot(e,t,n){t.isScene!==!0&&(t=Pe);let r=F.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Ke.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Ke.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ve.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,z),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return jt(e,s),d}else s.uniforms=Ke.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,j),d=Ke.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Xe.uniform),jt(e,s),r.needsLights=Pt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Dt(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function kt(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ot(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function At(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Nl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function jt(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Mt(e,t,n,r,i){t.isScene!==!0&&(t=Pe),I.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?j.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Ht.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ve.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=F.get(r),y=k.state.lights;if(ke===!0&&(Ae===!0||e!==pe)){let t=e===pe&&r.id===fe;Xe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Xe.numPlanes||v.numIntersection!==Xe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Dt(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?kt(r,t,i,s,h):Ot(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(P.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==fe&&(fe=r.id,w=!0),C||pe!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(N,`projectionMatrix`,e.projectionMatrix),E.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(N,Me.setFromMatrixPosition(e.matrixWorld)),ze.logarithmicDepthBuffer&&E.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(N,`sunShadowMap`,y.state.sunShadowMap,I),y.state.directionalShadowMap.length>0&&E.setValue(N,`directionalShadowMap`,y.state.directionalShadowMap,I),y.state.spotShadowMap.length>0&&E.setValue(N,`spotShadowMap`,y.state.spotShadowMap,I),y.state.pointShadowMap.length>0&&E.setValue(N,`pointShadowMap`,y.state.pointShadowMap,I)),i.isSkinnedMesh){E.setOptional(N,i,`bindMatrix`),E.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(N,`boneTexture`,e.boneTexture,I))}i.isBatchedMesh&&(E.setOptional(N,i,`batchingTexture`),E.setValue(N,`batchingTexture`,i._matricesTexture,I),E.setOptional(N,i,`batchingIdTexture`),E.setValue(N,`batchingIdTexture`,i._indirectTexture,I),E.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(N,`batchingColorTexture`,i._colorsTexture,I));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&et.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Xu()),w){if(E.setValue(N,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&Nt(O,T),a&&r.fog===!0&&qe.refreshFogUniforms(O,a),qe.refreshMaterialUniforms(O,r,xe,be,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Nl.upload(N,At(v),O,I)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Nl.upload(N,At(v),O,I),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(N,`center`,i.center),E.setValue(N,`modelViewMatrix`,i.modelViewMatrix),E.setValue(N,`normalMatrix`,i.normalMatrix),E.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ct.update(n,S),ct.bind(n,S)}}return S}function Nt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Pt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,P.viewport(me),P.scissor(he),P.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)I.setupRenderTarget(e);else if(o.__hasExternalTextures)I.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);I.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&I.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).floor(),he.copy(Te).multiplyScalar(xe).floor(),ge=Ee;if(n!==0&&(r=se),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(me),P.scissor(he),P.setScissorTest(ge),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}fe=-1};function B(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ze.textureFormatReadable(e.format),t.__typeReadable=ze.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){P.bindFramebuffer(N.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=B(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,at.convert(c),at.convert(l),a)}finally{let e=M===null?null:F.get(M).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){P.bindFramebuffer(N.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let d=B(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,f),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,at.convert(l),at.convert(u),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let p=M===null?null:F.get(M).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,p);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await ot(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,f),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(f),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;I.setTexture2D(e,0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=at.convert(t.format),_=at.convert(t.type),v;t.isData3DTexture?(I.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(I.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(I.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,ce),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&I.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?I.setTextureCube(e,0):e.isData3DTexture?I.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?I.setTexture2DArray(e,0):I.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){ue=0,de=0,M=null,P.reset(),st.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ze}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ht._getUnpackColorSpace()}};function Qu(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function $u(e){let t=new Map,n=new Map,r=e.clone();return ed(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function ed(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)ed(e.children[r],t.children[r],n)}var td=class extends Bo{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new cd(e)}),this.register(function(e){return new ld(e)}),this.register(function(e){return new ud(e)}),this.register(function(e){return new yd(e)}),this.register(function(e){return new bd(e)}),this.register(function(e){return new xd(e)}),this.register(function(e){return new fd(e)}),this.register(function(e){return new pd(e)}),this.register(function(e){return new md(e)}),this.register(function(e){return new hd(e)}),this.register(function(e){return new sd(e)}),this.register(function(e){return new gd(e)}),this.register(function(e){return new dd(e)}),this.register(function(e){return new vd(e)}),this.register(function(e){return new _d(e)}),this.register(function(e){return new ad(e)}),this.register(function(e){return new Sd(e,id.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Sd(e,id.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Cd(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=hs.extractUrlBase(e);a=hs.resolveURL(t,this.path)}else a=hs.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Uo(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===wd){try{a[id.KHR_BINARY_GLTF]=new Dd(e)}catch(e){r&&r(e);return}i=JSON.parse(a[id.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new $d(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case id.KHR_MATERIALS_UNLIT:a[t]=new od;break;case id.KHR_DRACO_MESH_COMPRESSION:a[t]=new Od(i,this.dracoLoader);break;case id.KHR_TEXTURE_TRANSFORM:a[t]=new kd;break;case id.KHR_MESH_QUANTIZATION:a[t]=new Ad;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function nd(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function rd(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var id={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},ad=class{constructor(e){this.parser=e,this.name=id.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new G(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],Ke);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new ms(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new ds(s),o.distance=c;break;case`spot`:o=new ls(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),Gd(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},od=class{constructor(){this.name=id.KHR_MATERIALS_UNLIT}getMaterialType(){return vi}extendParams(e,t,n){let r=[];e.color=new G(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],Ke),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Ge))}return Promise.all(r)}},sd=class{constructor(e){this.parser=e,this.name=id.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=rd(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},cd=class{constructor(e){this.parser=e,this.name=id.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return rd(this.parser,e,this.name)===null?null:oo}extendMaterialParams(e,t){let n=rd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new V(e,e)}return Promise.all(r)}},ld=class{constructor(e){this.parser=e,this.name=id.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return rd(this.parser,e,this.name)===null?null:oo}extendMaterialParams(e,t){let n=rd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},ud=class{constructor(e){this.parser=e,this.name=id.KHR_MATERIALS_DISPERSION}getMaterialType(e){return rd(this.parser,e,this.name)===null?null:oo}extendMaterialParams(e,t){let n=rd(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},dd=class{constructor(e){this.parser=e,this.name=id.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return rd(this.parser,e,this.name)===null?null:oo}extendMaterialParams(e,t){let n=rd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},fd=class{constructor(e){this.parser=e,this.name=id.KHR_MATERIALS_SHEEN}getMaterialType(e){return rd(this.parser,e,this.name)===null?null:oo}extendMaterialParams(e,t){let n=rd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new G(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],Ke)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,Ge)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},pd=class{constructor(e){this.parser=e,this.name=id.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return rd(this.parser,e,this.name)===null?null:oo}extendMaterialParams(e,t){let n=rd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},md=class{constructor(e){this.parser=e,this.name=id.KHR_MATERIALS_VOLUME}getMaterialType(e){return rd(this.parser,e,this.name)===null?null:oo}extendMaterialParams(e,t){let n=rd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new G().setRGB(i[0],i[1],i[2],Ke),Promise.all(r)}},hd=class{constructor(e){this.parser=e,this.name=id.KHR_MATERIALS_IOR}getMaterialType(e){return rd(this.parser,e,this.name)===null?null:oo}extendMaterialParams(e,t){let n=rd(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},gd=class{constructor(e){this.parser=e,this.name=id.KHR_MATERIALS_SPECULAR}getMaterialType(e){return rd(this.parser,e,this.name)===null?null:oo}extendMaterialParams(e,t){let n=rd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new G().setRGB(i[0],i[1],i[2],Ke),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,Ge)),Promise.all(r)}},_d=class{constructor(e){this.parser=e,this.name=id.EXT_MATERIALS_BUMP}getMaterialType(e){return rd(this.parser,e,this.name)===null?null:oo}extendMaterialParams(e,t){let n=rd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},vd=class{constructor(e){this.parser=e,this.name=id.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return rd(this.parser,e,this.name)===null?null:oo}extendMaterialParams(e,t){let n=rd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},yd=class{constructor(e){this.parser=e,this.name=id.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},bd=class{constructor(e){this.parser=e,this.name=id.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},xd=class{constructor(e){this.parser=e,this.name=id.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Sd=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Cd=class{constructor(e){this.name=id.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==Pd.TRIANGLES&&e.mode!==Pd.TRIANGLE_STRIP&&e.mode!==Pd.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new W,n=new H,a=new Ft,s=new H(1,1,1),c=new na(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Ji(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new Br,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Ji(t.array,t.itemSize,t.normalized))}jn.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},wd=`glTF`,Td=12,Ed={JSON:0x4e4f534a,BIN:5130562},Dd=class{constructor(e){this.name=id.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Td),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wd)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Td,i=new DataView(e,Td),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Ed.JSON){let r=new Uint8Array(e,Td+a,t);this.content=n.decode(r)}else if(r===Ed.BIN){let n=Td+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Od=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=id.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=zd[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=zd[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Fd[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,Ke,n)})})}},kd=class{constructor(){this.name=id.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Ad=class{constructor(){this.name=id.KHR_MESH_QUANTIZATION}},jd=class extends ho{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Md=new Ft,Nd=class extends jd{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Md.fromArray(i).normalize().toArray(i),i}},Pd={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Fd={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Id={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},Ld={33071:n,33648:r,10497:t},Rd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zd={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Bd={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},Vd={CUBICSPLINE:void 0,LINEAR:ze,STEP:Re},Hd={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Ud(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new ao({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function Wd(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Gd(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Kd(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function qd(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Jd(e){let t,n=e.extensions&&e.extensions[id.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+Yd(n.attributes):e.indices+`:`+Yd(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+Yd(e.targets[n]);return t}function Yd(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Xd(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function Zd(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var Qd=new W,$d=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new nd,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new qo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new _s(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Uo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return Wd(i,a,r),Gd(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[id.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(hs.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=Rd[r.type],t=Fd[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Tr(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=Rd[r.type],o=Fd[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Vr(f,u/s),t.cache.add(n,c)),p=new Wr(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Tr(f,a,d);if(r.sparse!==void 0){let t=Rd.SCALAR,n=Fd[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Tr(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Id[n.magFilter]||1006,t.minFilter=Id[n.minFilter]||1008,t.wrapS=Ld[n.wrapS]||1e3,t.wrapT=Ld[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new Qt(e);t.needsUpdate=!0,n(t)}),t.load(hs.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),Gd(e,a),e.userData.mimeType=a.mimeType||Zd(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[id.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[id.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[id.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Ca,Xr.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new la,Xr.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return ao}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[id.KHR_MATERIALS_UNLIT]){let e=r[id.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new G(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],Ke),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,Ge)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||Hd.OPAQUE;if(l===Hd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===Hd.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==vi&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new V(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==vi&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==vi){let e=i.emissiveFactor;o.emissive=new G().setRGB(e[0],e[1],e[2],Ke)}return i.emissiveTexture!==void 0&&a!==vi&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Ge)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),Gd(n,i),t.associations.set(n,{materials:e}),i.extensions&&Wd(r,n,i),n})}createUniqueName(e){let t=Is.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[id.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return tf(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=Jd(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[id.KHR_DRACO_MESH_COMPRESSION]?i(o):tf(new Br,o,t),o.mode===Pd.TRIANGLE_STRIP?e=e.then(e=>Qu(e,1)):o.mode===Pd.TRIANGLE_FAN&&(e=e.then(e=>Qu(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Ud(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===Pd.TRIANGLES||u.mode===Pd.TRIANGLE_STRIP||u.mode===Pd.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new Hi(l,f):new Ai(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===Pd.LINES)d=new xa(l,f);else if(u.mode===Pd.LINE_STRIP)d=new _a(l,f);else if(u.mode===Pd.LINE_LOOP)d=new Sa(l,f);else if(u.mode===Pd.POINTS)d=new Oa(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&qd(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),Gd(d,i),u.extensions&&Wd(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&Wd(r,c[0],i),c[0];let l=new Mn;i.extensions&&Wd(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new ss(B.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new fs(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Gd(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new W;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new qi(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new No(i,void 0,l);return Gd(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,Qd)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new H().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new Ui:t.length>1?new Mn:t.length===1?t[0]:new jn,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),Gd(o,i),i.extensions&&Wd(n,o,i),i.matrix!==void 0){let e=new W;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new Mn;n.name&&(i.name=r.createUniqueName(n.name)),Gd(i,n),n.extensions&&Wd(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add($u(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Xr||e instanceof Qt)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}Bd[i.path]===Bd.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(Bd[i.path]){case Bd.weights:l=Oo;break;case Bd.rotation:l=Ao;break;case Bd.translation:case Bd.scale:l=Mo;break;default:l=n.itemSize===1?Oo:Mo}let u=r.interpolation===void 0?ze:Vd[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+Bd[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Xd(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Ao?Nd:jd)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ef(e,t,n){let r=t.attributes,i=new nr;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new H(t[0],t[1],t[2]),new H(a[0],a[1],a[2])),e.normalized){let t=Xd(Fd[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new H,t=new H;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Xd(Fd[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Mr;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function tf(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=zd[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Ht.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ht.workingColorSpace}" not supported.`),Gd(e,t),ef(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:Kd(e,t.targets,n)})}var nf={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},rf=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},af=new fs(-1,1,1,-1,0,1),of=new class extends Br{constructor(){super(),this.setAttribute(`position`,new Or([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Or([0,2,0,0,2,0],2))}},sf=class{constructor(e){this._mesh=new Ai(of,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,af)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},cf=class extends rf{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ro?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=eo.clone(e.uniforms),this.material=new ro({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new sf(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},lf=class extends rf{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},uf=class extends rf{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},df=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new V);this._width=n.width,this._height=n.height,t=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new cf(nf),this.copyPass.material.blending=0,this.timer=new Ss}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}lf!==void 0&&(r instanceof lf?n=!0:r instanceof uf&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new V);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},ff=class extends rf{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new G}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},pf={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new G(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},mf=class e extends rf{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new V(256,256):new V(e.x,e.y),this.clearColor=new G(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(i,a,{type:_,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new tn(i,a,{type:_,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new tn(i,a,{type:_,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=pf;this.highPassUniforms=eo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ro({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=eo.clone(nf.uniforms),this.blendMaterial=new ro({uniforms:this.copyUniforms,vertexShader:nf.vertexShader,fragmentShader:nf.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new G,this._oldClearAlpha=1,this._basic=new vi,this._fsQuad=new sf(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new ro({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new V(.5,.5)},direction:{value:new V(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new ro({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};mf.BlurDirectionX=new V(1,0),mf.BlurDirectionY=new V(0,1);var hf={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},gf=class extends rf{constructor(){super(),this.isOutputPass=!0,this.uniforms=eo.clone(hf.uniforms),this.material=new io({name:hf.name,uniforms:this.uniforms,vertexShader:hf.vertexShader,fragmentShader:hf.fragmentShader}),this._fsQuad=new sf(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ht.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},_f=1.25,vf=.55,yf=24,bf=18,xf=1.5,Sf=3,Cf=4,wf={uniforms:{tDiffuse:{value:null},time:{value:0},hurt:{value:0},awaken:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float time, hurt, awaken;
    varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec2 c = vUv - 0.5;
      float d = length(c);
      vec2 off = c * (0.0022 + hurt * 0.012);
      vec3 col = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      col *= mix(0.5, 1.0, smoothstep(0.85, 0.22, d));
      col *= 1.0 - hurt * smoothstep(0.1, 0.65, d) * 0.9;
      col = mix(col, vec3(dot(col, vec3(0.3, 0.59, 0.11))) * vec3(0.7, 0.8, 1.1), hurt * 0.6);
      col += awaken * vec3(1.0, 0.78, 0.5) * 0.35 * (1.0 - d);
      col += (hash(vUv * 1000.0 + fract(time * 7.13) * 91.0) - 0.5) * 0.03;
      gl_FragColor = vec4(col, 1.0);
    }`},Tf={uniforms:{tDiffuse:{value:null},ceiling:{value:48}},vertexShader:wf.vertexShader,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float ceiling;
    varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      bvec3 bad = bvec3(isnan(c.r) || isinf(c.r), isnan(c.g) || isinf(c.g), isnan(c.b) || isinf(c.b));
      vec3 safe = mix(c.rgb, vec3(ceiling), vec3(bad));
      gl_FragColor = vec4(clamp(safe, 0.0, ceiling), 1.0);
    }`};function Ef(e){let t=new Zu({canvas:e,antialias:!1,powerPreference:`high-performance`});return t.setPixelRatio(Math.min(window.devicePixelRatio,_f)),t.setSize(window.innerWidth,window.innerHeight),t.toneMapping=6,t.toneMappingExposure=1.05,t.shadowMap.enabled=!0,t.shadowMap.type=1,t.shadowMap.autoUpdate=!1,t.transmissionResolutionScale=.5,t}function Df(e,t,n){let r=e.getDrawingBufferSize(new V),i=new df(e,new tn(r.x,r.y,{type:_,samples:Cf}));i.addPass(new ff(t,n)),i.addPass(new cf(Tf));let a=new mf(new V(r.x,r.y),.5,.4,1.5);i.addPass(a),i.addPass(new gf);let o=new cf(wf);i.addPass(o);let s=Math.min(window.devicePixelRatio,_f),c=1,l=!0,u=0,d=-3,f=0;function p(){let t=s*c;e.setPixelRatio(t),e.setSize(window.innerWidth,window.innerHeight),i.setPixelRatio(t),i.setSize(window.innerWidth,window.innerHeight)}function m(e){if(!l||(u+=1,d+=e,d<=0&&(u=0),d<xf))return;let t=d/u*1e3;if(u=0,d=0,t>yf&&c<=vf&&(v.quality=0),t<bf&&v.quality===0){v.quality=1;return}f=t<bf?f+1:0;let n=t>yf?Math.max(vf,c-.1):f>=Sf?Math.min(1,c+.05):c;f>=Sf&&(f=0),n!==c&&(c=n,p())}function h(e){l=e===`auto`,c=l?1:e,v.quality=1,u=0,d=-3,f=0,p()}function g(e){let t=e?Cf:0;[i.renderTarget1,i.renderTarget2].forEach(e=>{e.samples!==t&&(e.samples=t,e.dispose())})}let v={composer:i,bloom:a,grade:o,resize:p,adapt:m,setResolution:h,setAntialias:g,quality:1};return v}var Of={normal:1024,high:2048},kf=.5;function Af(e,t){let n=t!==`off`;if(e.castShadow=n,!n)return;let r=Of[t];e.shadow.mapSize.x!==r&&(e.shadow.mapSize.set(r,r),e.shadow.map?.dispose(),e.shadow.map=null)}function jf(e,t){let{atmosphere:n,parts:r}=e;n.mist.forEach(e=>{e.visible=t}),n.ambient.visible=t;let i=r.gem.material;i.userData.fullTransmission===void 0&&(i.userData.fullTransmission=i.transmission);let a=!t;i.transmission=t?i.userData.fullTransmission:0,i.opacity=t?1:kf,i.transparent!==a&&(i.transparent=a,i.needsUpdate=!0)}function Mf(e,t,n){t.setResolution(e.resolution),t.setAntialias(e.antialias===`on`),t.bloom.enabled=e.bloom===`on`,n&&(Af(n.parts.spot,e.shadows),jf(n,e.effects===`high`),n.zone?.setShadows(e.shadows),n.zone?.setEffects(e.effects===`high`))}function Nf(e,t){return e.reflection===`on`&&t.quality>0}var Pf=`sanctuary-of-light.graphics`,Ff={resolution:[`auto`,.6,.8,1],shadows:[`off`,`normal`,`high`],reflection:[`off`,`on`],bloom:[`off`,`on`],antialias:[`off`,`on`],effects:[`low`,`high`],fps:[`off`,`on`]},If={low:{resolution:.6,shadows:`off`,reflection:`off`,bloom:`on`,antialias:`off`,effects:`low`},medium:{resolution:`auto`,shadows:`normal`,reflection:`on`,bloom:`on`,antialias:`on`,effects:`high`},high:{resolution:1,shadows:`high`,reflection:`on`,bloom:`on`,antialias:`on`,effects:`high`}},Lf=Object.freeze({...If.medium,fps:`off`});function Rf(e){let t=e&&typeof e==`object`?e:{};return Object.fromEntries(Object.entries(Lf).map(([e,n])=>[e,Ff[e].includes(t[e])?t[e]:n]))}function zf(){try{return Rf(JSON.parse(window.localStorage.getItem(Pf)))}catch{return{...Lf}}}function Bf(e){try{window.localStorage.setItem(Pf,JSON.stringify(e))}catch{}}function Vf(e){let t=Object.entries(If).find(([,t])=>Object.entries(t).every(([t,n])=>e[t]===n));return t?t[0]:`custom`}function Hf(e,t){return If[t]?{...e,...If[t]}:e}function Uf(e,t,n){return Ff[t]?.includes(n)?{...e,[t]:n}:e}var Wf=[{key:`preset`,label:`품질`,choices:[[`low`,`낮음`],[`medium`,`보통`],[`high`,`높음`],[`custom`,`사용자 지정`]]},{key:`resolution`,label:`해상도`,choices:[[`auto`,`자동`],[.6,`60%`],[.8,`80%`],[1,`100%`]]},{key:`shadows`,label:`그림자`,choices:[[`off`,`끔`],[`normal`,`보통`],[`high`,`높음`]]},{key:`reflection`,label:`바닥 반사`,choices:[[`off`,`끔`],[`on`,`켬`]]},{key:`bloom`,label:`빛 번짐`,choices:[[`off`,`끔`],[`on`,`켬`]]},{key:`antialias`,label:`안티에일리어싱`,choices:[[`off`,`끔`],[`on`,`켬`]]},{key:`effects`,label:`안개·보석 굴절`,choices:[[`low`,`끔`],[`high`,`켬`]]},{key:`fps`,label:`프레임 표시`,choices:[[`off`,`끔`],[`on`,`켬`]],gap:!0}];function Gf({key:e,label:t,choices:n,gap:r}){let i=document.createElement(`div`);i.className=r?`row gap`:`row`,i.setAttribute(`role`,`radiogroup`),i.setAttribute(`aria-labelledby`,`gfx-${e}-label`);let a=document.createElement(`span`);a.className=`row-label`,a.id=`gfx-${e}-label`,a.textContent=t;let o=document.createElement(`div`);return o.className=`seg`,n.forEach(([,t],r)=>{let i=document.createElement(`label`),a=document.createElement(`input`);a.type=`radio`,a.name=`gfx-${e}`,a.value=String(r),e===`preset`&&r===n.length-1&&(a.disabled=!0);let s=document.createElement(`span`);s.textContent=t,i.append(a,s),o.append(i)}),i.append(a,o),i}var Kf=class{constructor(e,t){this.settings=e,this.onChange=t,this.onClose=null,this.el=document.getElementById(`settings`),this.form=document.getElementById(`settingsForm`),this.form.replaceChildren(...Wf.map(Gf)),this.form.addEventListener(`change`,e=>this.handleChange(e.target)),this.form.addEventListener(`submit`,e=>e.preventDefault()),document.getElementById(`settingsClose`).addEventListener(`click`,()=>this.close()),window.addEventListener(`keydown`,e=>{e.code===`Escape`&&this.isOpen&&(e.preventDefault(),this.close())}),this.refresh()}get isOpen(){return!this.el.classList.contains(`hidden`)}handleChange(e){let t=Wf.find(t=>e.name===`gfx-${t.key}`),n=t?.choices[Number(e.value)];if(!n)return;let[r]=n;this.settings=t.key===`preset`?Hf(this.settings,r):Uf(this.settings,t.key,r),Bf(this.settings),this.refresh(),this.onChange(this.settings)}refresh(){let e={...this.settings,preset:Vf(this.settings)};Wf.forEach(({key:t,choices:n})=>{let r=n.findIndex(([n])=>n===e[t]);this.form.querySelectorAll(`input[name="gfx-${t}"]`).forEach(e=>{e.checked=Number(e.value)===r})})}open(e=null){this.onClose=e,this.el.classList.remove(`hidden`),this.form.querySelector(`input:checked:not(:disabled)`)?.focus()}close(){if(!this.isOpen)return;this.el.classList.add(`hidden`);let e=this.onClose;this.onClose=null,e?.()}};function qf(e=128){let t=document.createElement(`canvas`);t.width=t.height=e;let n=t.getContext(`2d`),r=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);return r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(.18,`rgba(255,255,255,0.75)`),r.addColorStop(.45,`rgba(255,255,255,0.18)`),r.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=r,n.fillRect(0,0,e,e),new ja(t)}function Jf(e=256,t=3){let n=t,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff,i=document.createElement(`canvas`);i.width=i.height=e;let a=i.getContext(`2d`);for(let t=0;t<18;t+=1){let t=e*(.12+r()*.22),n=e/2+(r()-.5)*e*.4,i=e/2+(r()-.5)*e*.4,o=a.createRadialGradient(n,i,0,n,i,t);o.addColorStop(0,`rgba(255,255,255,0.22)`),o.addColorStop(1,`rgba(255,255,255,0)`),a.fillStyle=o,a.fillRect(0,0,e,e)}return new ja(i)}var Yf=`
  attribute float alpha;
  attribute float size;
  attribute vec3 tint;
  uniform float pixelRatio;
  varying float vAlpha;
  varying vec3 vTint;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * pixelRatio * (260.0 / max(0.1, -mv.z));
    gl_Position = projectionMatrix * mv;
    vAlpha = alpha;
    vTint = tint;
  }`,Xf=`
  uniform sampler2D map;
  varying float vAlpha;
  varying vec3 vTint;
  void main() {
    float a = texture2D(map, gl_PointCoord).a * vAlpha;
    if (a < 0.002) discard;
    gl_FragColor = vec4(vTint * a, 1.0);
  }`;function Zf(e,t){let n=new Br;n.setAttribute(`position`,new Tr(new Float32Array(e*3),3)),n.setAttribute(`alpha`,new Tr(new Float32Array(e),1)),n.setAttribute(`size`,new Tr(new Float32Array(e),1)),n.setAttribute(`tint`,new Tr(new Float32Array(e*3),3));let r=new Oa(n,new ro({uniforms:{map:{value:t},pixelRatio:{value:Math.min(window.devicePixelRatio,1.25)}},vertexShader:Yf,fragmentShader:Xf,blending:2,transparent:!0,depthWrite:!1}));return r.frustumCulled=!1,r}var Qf=class{constructor(e,t,n=700){this.max=n,this.points=Zf(n,t),this.life=new Float32Array(n),this.span=new Float32Array(n).fill(1),this.vel=new Float32Array(n*3),this.gravity=new Float32Array(n),this.cursor=0,e.add(this.points)}emit(e,t,{color:n=[1,.7,.35],speed:r=2,life:i=1.2,size:a=.12,gravity:o=.4,spread:s=null}={}){let c=this.points.geometry.attributes;for(let l=0;l<t;l+=1){let t=this.cursor;this.cursor=(this.cursor+1)%this.max;let l=new H().randomDirection();s&&l.multiplyScalar(.6).add(s).normalize(),l.multiplyScalar(r*(.3+Math.random()*.7)),this.gravity[t]=o,c.position.setXYZ(t,e.x,e.y,e.z),this.vel.set([l.x,l.y,l.z],t*3),c.tint.setXYZ(t,n[0],n[1],n[2]),c.size.setX(t,a*(.5+Math.random())),this.life[t]=this.span[t]=i*(.6+Math.random()*.4)}}clear(){this.life.fill(0)}update(e){let t=this.points.geometry.attributes,n=Math.exp(-e*2.2);for(let r=0;r<this.max;r+=1){if(this.life[r]<=0){t.alpha.setX(r,0);continue}this.life[r]-=e;let i=r*3;this.vel[i]*=n,this.vel[i+1]=this.vel[i+1]*n+e*this.gravity[r],this.vel[i+2]*=n,t.position.setXYZ(r,t.position.getX(r)+this.vel[i]*e,t.position.getY(r)+this.vel[i+1]*e,t.position.getZ(r)+this.vel[i+2]*e),t.alpha.setX(r,Math.max(0,this.life[r]/this.span[r])**1.5)}t.position.needsUpdate=t.alpha.needsUpdate=t.tint.needsUpdate=t.size.needsUpdate=!0}},$f=class extends Ko{constructor(e){super(e),this.type=_}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=xr.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=xr.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=xr.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=xr.toHalfFloat(1)},c=new Uint8Array(e);c.pos=0;let l=r(c),u=l.width,d=l.height,f=i(c.subarray(c.pos),u,d),p,m,h;switch(this.type){case g:h=f.length/4;let e=new Float32Array(h*4);for(let t=0;t<h;t++)a(f,t*4,e,t*4);p=e,m=g;break;case _:h=f.length/4;let t=new Uint16Array(h*4);for(let e=0;e<h;e++)o(f,e*4,t,e*4);p=t,m=_;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:u,height:d,data:p,header:l.string,gamma:l.gamma,exposure:l.exposure,type:m,colorSpace:Ke,minFilter:s,magFilter:s,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},ep=new H(0,2.45,0),tp=new H(-1.2,15,-2.5),np=new G(1,.766,.336),rp=new G(660002),ip={floorColor:[`floor_color.jpg`,!0],floorMetal:[`floor_metal.jpg`,!1],floorRough:[`floor_rough.jpg`,!1],floorAo:[`floor_ao.png`,!1],pedestalColor:[`pedestal_color.jpg`,!0],columnColor:[`column_color.jpg`,!0],columnNormal:[`column_normal.png`,!1]};function ap(e,t,n){return e.flipY=!1,e.colorSpace=t?Ge:``,e.anisotropy=n,e}function op(e,t,n){n.mapping=303;let r=new cc(e);t.environment=r.fromEquirectangular(n).texture,n.dispose(),r.dispose(),t.environmentIntensity=.6,t.background=rp.clone().multiplyScalar(.35),t.fog=new Bn(rp,.042)}function sp(e){return{floor:new ao({map:e.floorColor,metalnessMap:e.floorMetal,roughnessMap:e.floorRough,aoMap:e.floorAo,metalness:1,roughness:1,envMapIntensity:.3}),pedestal:new oo({map:e.pedestalColor,roughness:.24,clearcoat:.6,clearcoatRoughness:.12,sheen:.4,sheenColor:new G(1,.92,.85),envMapIntensity:.8}),column:new ao({map:e.columnColor,normalMap:e.columnNormal,normalScale:new V(.9,.9),roughness:.62,envMapIntensity:.5}),gold:new oo({color:np,metalness:1,roughness:.2,anisotropy:.8,envMapIntensity:1.6}),gem:new oo({color:0xffffff,metalness:0,roughness:0,transmission:1,thickness:1.3,ior:2.25,dispersion:6,specularIntensity:1,envMapIntensity:2.4,attenuationColor:new G(1,.9,.8),attenuationDistance:4}),core:new vi({color:0xffffff})}}function cp(e,t){let n=e.getObjectByName(t);if(!n)throw Error(`장면에 ${t} 이(가) 없습니다`);return n}function lp(e,t){let n=sp(t);e.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)});let r=cp(e,`Floor`);r.material=n.floor,r.castShadow=!1,cp(e,`Pedestal`).material=n.pedestal,cp(e,`Trims`).material=n.gold;let i=e.children.filter(e=>e.name.startsWith(`Column`));i.forEach(e=>{e.material=n.column});let a=[0,1,2].map(t=>cp(e,`GyroRing${t}`));a.forEach(e=>{e.material=n.gold});let o=cp(e,`Gem`);o.material=n.gem,o.castShadow=!1;let s=cp(e,`Core`);s.material=n.core,s.castShadow=!1;let c=cp(e,`ShardProto`);return c.removeFromParent(),{floor:r,gem:o,core:s,rings:a,shardGeometry:c.geometry,columns:i.map(e=>({x:e.position.x,z:e.position.z}))}}function up(e){let t=new ls(0xffe6c4,420,0,.19,.6,2);t.position.copy(tp),t.target.position.set(0,1.4,0),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.bias=-2e-4,t.shadow.normalBias=.025,t.shadow.camera.near=6,t.shadow.camera.far=24;let n=new ms(6983935,.9);n.position.set(-6,6,-9);let r=new Yo(3097968,263172,.45),i=new ms(0xd8c8b0,.7);return i.position.set(5,8,14),e.add(t,t.target,n,r,i),{spot:t}}async function dp({renderer:e,scene:t,root:n=t,onProgress:r}){let i=new Ro;i.onProgress=(e,t,n)=>r(t/n);let a=`./assets/`,o=new qo(i),s=Object.entries(ip),[c,l,...u]=await Promise.all([new td(i).loadAsync(`${a}sanctuary.glb`),new $f(i).loadAsync(`${a}env.hdr`),...s.map(([,[e]])=>o.loadAsync(a+e))]),d=e.capabilities.getMaxAnisotropy(),f=Object.fromEntries(s.map(([e,[,t]],n)=>[e,ap(u[n],t,d)]));op(e,t,l);let p=lp(c.scene,f);return n.add(c.scene),{...p,...up(n)}}var fp=class e extends Ai{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new G(8355711):new G(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new Jr,d=new H,f=new H,p=new H,m=new W,h=new H(0,0,-1),g=new $t,v=new H,y=new H,b=new $t,x=new W,S=new tn(a,o,{samples:l,type:_}),C=new ro({name:c.name===void 0?`unspecified`:c.name,uniforms:eo.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});C.uniforms.tDiffuse.value=S.texture,C.uniforms.color.value=i,C.uniforms.textureMatrix.value=x,this.material=C,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),v.subVectors(f,p),v.dot(d)>0&&this.forceUpdate===!1)return;v.reflect(d).negate(),v.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),y.subVectors(f,h),y.reflect(d).negate(),y.add(f),i.position.copy(v),i.up.set(0,1,0),i.up.applyMatrix4(m),i.up.reflect(d),i.lookAt(y),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(i.projectionMatrix),x.multiply(i.matrixWorldInverse),x.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(b.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],b.z=-n.far,b.w=1):(b.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],b.z=-1,b.w=(1+a.elements[10])/a.elements[14]),g.multiplyScalar(2/g.dot(b)),a.elements[2]=g.x,a.elements[6]=g.y,i.isOrthographicCamera?(a.elements[10]=g.z-s,a.elements[14]=g.w-1):(a.elements[10]=g.z+1-s,a.elements[14]=g.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(S),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let _=n.viewport;_!==void 0&&e.state.viewport(_),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};fp.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var pp=.4,mp=8;function hp(e,t){let n=new fp(new qa(t,t),{textureWidth:Math.round(window.innerWidth*pp),textureHeight:Math.round(window.innerHeight*pp),multisample:0,clipBias:.003}),r=n.material.uniforms.textureMatrix.value;n.material.dispose(),n.material=new vi({colorWrite:!1,depthWrite:!1}),n.rotation.x=-Math.PI/2,n.updateMatrixWorld();let i=n.onBeforeRender,a=n.getRenderTarget();a.texture.generateMipmaps=!0,a.texture.minFilter=l;let o={tReflect:{value:a.texture},textureMatrix:{value:r},reflectorInverse:{value:n.matrixWorld.clone().invert()},reflectStrength:{value:1.25}};return e.material.onBeforeCompile=e=>{Object.assign(e.uniforms,o),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        uniform mat4 textureMatrix;
        uniform mat4 reflectorInverse;
        varying vec4 vReflect;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vReflect = textureMatrix * reflectorInverse * modelMatrix * vec4(transformed, 1.0);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform sampler2D tReflect;
        uniform float reflectStrength;
        varying vec4 vReflect;`).replace(`#include <opaque_fragment>`,`
        vec2 rUv = vReflect.xy / vReflect.w;
        vec3 rCol = textureLod(tReflect, rUv, roughnessFactor * ${mp.toFixed(1)}).rgb;
        float ndv = saturate(dot(normal, normalize(vViewPosition)));
        float fres = mix(0.05, 1.0, pow(1.0 - ndv, 5.0));
        vec3 tint = mix(vec3(fres), diffuseColor.rgb, metalnessFactor);
        outgoingLight += rCol * tint * reflectStrength * (1.0 - roughnessFactor);
        #include <opaque_fragment>`)},e.material.needsUpdate=!0,{render(t,r,a){e.visible=!1,i.call(n,t,r,a),e.visible=!0},setEnabled(e){o.reflectStrength.value=e?1.25:0},setSize(e,t){a.setSize(Math.round(e*pp),Math.round(t*pp))}}}var gp=new G(1,.52,.16),_p=120,vp=new Ft().setFromEuler(new mn(.38,0,.2)),yp=[new H(1,0,0),new H(0,0,1),new H(1,0,1).normalize()],bp=[.35,-.27,.21],xp=new Ft,Sp=e=>e*e*(3-2*e),Cp=e=>Math.min(1,Math.max(0,e));function wp(){return[new oo({color:0xe8e8f0,metalness:1,roughness:.1,iridescence:1,iridescenceIOR:1.45,iridescenceThicknessMinimum:260,iridescenceThicknessMaximum:780,envMapIntensity:1.8}),new oo({color:0xffffff,roughness:0,transmission:1,thickness:.2,ior:2,dispersion:8,envMapIntensity:2})]}function Tp(e){let t=1.75+1.9*e()**1.4;return{r:t,angle:e()*Math.PI*2,height:(e()-.5)*.25,speed:.55*(1.75/t)**1.5,axis:new H(e()-.5,e()-.5,e()-.5).normalize(),spin:(e()-.5)*3,base:new Ft().setFromEuler(new mn(e()*6,e()*6,e()*6)),scale:.04+.16*e()**3,stretch:1+e()*.8}}var Ep=class{constructor(e,t){this.pivot=new Mn,this.pivot.position.copy(ep),e.add(this.pivot),this.pivot.attach(t.gem),this.pivot.attach(t.core),this.core=t.core,this.rings=t.rings,this.ringBase=this.rings.map(e=>e.quaternion.clone()),this.ringAngle=[0,0,0],this.light=new ds(gp,2.5,0,2),this.light.position.copy(ep),e.add(this.light),this.createShards(e,t.shardGeometry),this.reset()}createShards(e,t){let n=11,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff,i=Array.from({length:_p},()=>Tp(r)),[a,o]=wp();this.shardSets=[{mesh:new na(t,a,120),params:i.slice(0)},{mesh:new na(t,o,0),params:i.slice(0,0)}].filter(e=>e.params.length>0),this.shardSets.forEach(({mesh:t})=>{t.castShadow=!0,t.frustumCulled=!1,e.add(t)}),this.tmp={q:new Ft,spin:new Ft,p:new H,s:new H,m:new W}}reset(){this.charge=0,this.shownCharge=0,this.pulse=0,this.finaleTime=-1,this.time=0}setCharge(e){this.charge=e}flash(e=1){this.pulse=Math.min(2,this.pulse+e)}awaken(){this.finaleTime=0}get awakening(){return this.finaleTime<0?0:Cp(this.finaleTime/3)}update(e){this.time+=e,this.shownCharge+=(this.charge-this.shownCharge)*(1-Math.exp(-e*2)),this.pulse*=Math.exp(-e*2.5),this.finaleTime>=0&&(this.finaleTime+=e);let t=this.shownCharge,n=this.awakening;this.pivot.rotation.y+=e*(.25+t*.6+n*2),this.pivot.position.y=ep.y+Math.sin(this.time*.9)*.06+n*.35;let r=2.2+t*6+this.pulse*6+n*8;this.core.material.color.copy(gp).multiplyScalar(r),this.core.scale.setScalar(1+this.pulse*.25+n*.6),this.light.intensity=2.5+t*8+this.pulse*10+n*14,this.light.position.y=this.pivot.position.y,this.updateRings(e,t,n),this.updateShards(e,t,n)}updateRings(e,t,n){let r=Sp(Cp((this.finaleTime-.8)/2.2));this.rings.forEach((i,a)=>{this.ringAngle[a]+=e*bp[a]*(1+t*3+n*6);let o=this.tmp.q.copy(this.ringBase[a]).multiply(this.tmp.spin.setFromAxisAngle(yp[a],this.ringAngle[a]));i.quaternion.copy(o).slerp(xp,r),i.position.set(0,this.pivot.position.y+(a-1)*.22*r,0)})}updateShards(e,t,n){let{p:r,s:i,m:a,spin:o}=this.tmp,s=1+Sp(n)*.9,c=1+t*1.8+n*4;this.shardSets.forEach(({mesh:t,params:n})=>{n.forEach((n,l)=>{n.angle+=e*n.speed*c,r.set(Math.cos(n.angle)*n.r*s,n.height,Math.sin(n.angle)*n.r*s).applyQuaternion(vp),r.y+=this.pivot.position.y,o.setFromAxisAngle(n.axis,this.time*n.spin).multiply(n.base),i.set(n.scale,n.scale*n.stretch,n.scale),t.setMatrixAt(l,a.compose(r,o,i))}),t.instanceMatrix.needsUpdate=!0})}},Dp=new H(0,1.4,0),Op=260,kp=520,Ap=34,jp=`
  float hash3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float noise3(vec3 x) {
    vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);
  }`;function Mp(){let e=Dp.clone().sub(tp).normalize(),t=tp.clone().addScaledVector(e,-tp.y/e.y);return{dir:e,bottom:t,length:t.distanceTo(tp)}}function Np(){let{dir:e,bottom:t,length:n}=Mp(),r=new Ai(new Ia(.3,2.9,n,64,12,!0),new ro({uniforms:{time:{value:0},intensity:{value:.06},color:{value:new G(1,.86,.66)}},vertexShader:`
      varying vec3 vWorld; varying vec3 vNormal; varying float vY;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vWorld = w.xyz; vNormal = normalize(mat3(modelMatrix) * normal); vY = uv.y;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      uniform float time, intensity; uniform vec3 color;
      varying vec3 vWorld; varying vec3 vNormal; varying float vY;
      ${jp}
      void main() {
        vec3 v = normalize(cameraPosition - vWorld);
        float edge = pow(abs(dot(normalize(vNormal), v)), 2.4);
        float along = smoothstep(0.0, 0.18, vY) * (1.0 - smoothstep(0.75, 1.0, vY));
        float n = noise3(vWorld * vec3(1.6, 0.35, 1.6) + vec3(0.0, -time * 0.3, time * 0.05));
        float a = edge * along * (0.35 + 0.65 * n) * intensity;
        gl_FragColor = vec4(color * a, 1.0);
      }`,blending:2,transparent:!0,depthWrite:!1,side:2}));return r.position.copy(t).addScaledVector(e,-n/2),r.quaternion.setFromUnitVectors(new H(0,1,0),e.clone().negate()),r}function Pp(){let e=new ro({uniforms:{color:{value:new G(.2,.38,1)},strength:{value:.65}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
      uniform vec3 color; uniform float strength; varying vec2 vUv;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float arch = p.y < 0.3 ? 1.0 - smoothstep(0.62, 0.7, abs(p.x)) : 1.0 - smoothstep(0.62, 0.7, length(vec2(p.x, p.y - 0.3)));
        arch *= smoothstep(-1.0, -0.85, p.y);
        float bars = smoothstep(0.012, 0.02, abs(p.x)) * smoothstep(0.012, 0.02, abs(p.y + 0.1));
        float fade = (1.0 - smoothstep(0.55, 1.0, abs(p.x))) * (1.0 - smoothstep(0.6, 1.0, abs(p.y)));
        float glow = exp(-dot(p, p) * 2.0) * 0.2 * fade;
        float core = arch * mix(0.15, 1.0, bars) * (0.75 + 0.25 * (1.0 - vUv.y));
        gl_FragColor = vec4(color * strength * (core + glow), 1.0);
      }`,blending:2,transparent:!0,depthWrite:!1}),t=new Ai(new qa(18,18),e);return t.position.set(0,7.5,-24),t}function Fp(e){let{dir:t,bottom:n,length:r}=Mp(),i=e.geometry.attributes,a=new H(1,0,0),o=new H().crossVectors(t,a).normalize(),s=[];for(let e=0;e<Op;e+=1){let c=.05+Math.random()*.75,l=(.3+2.6*(1-c))*Math.sqrt(Math.random())*.8,u=Math.random()*Math.PI*2,d=n.clone().addScaledVector(t,-c*r).addScaledVector(a,Math.cos(u)*l).addScaledVector(o,Math.sin(u)*l);s.push({base:d,phase:Math.random()*10}),i.size.setX(e,.03+Math.random()*.05),i.tint.setXYZ(e,1,.85,.6)}return s}function Ip(e){let t=e.geometry.attributes,n=[];for(let e=0;e<kp;e+=1)n.push({base:new H((Math.random()-.5)*32,.2+Math.random()*8,(Math.random()-.5)*32),phase:Math.random()*10}),t.size.setX(e,.02+Math.random()*.035),t.tint.setXYZ(e,.55,.7,1);return n}function Lp(e,t){return Array.from({length:Ap},()=>{let n=new di(new Zr({map:t,color:new G(.22,.3,.48),transparent:!0,depthWrite:!1,opacity:.012+Math.random()*.012,rotation:Math.random()*6})),r=3+Math.random()*13,i=Math.random()*Math.PI*2;return n.position.set(Math.cos(i)*r,.3+Math.random()*1.2,Math.sin(i)*r),n.scale.setScalar(6+Math.random()*6),n.userData.drift=(Math.random()-.5)*.08,e.add(n),n})}var Rp=class{constructor(e,t){this.shaft=Np(),this.window=Pp(),this.shaftDust=Zf(Op,t.glow),this.ambient=Zf(kp,t.glow),this.shaftSeeds=Fp(this.shaftDust),this.ambientSeeds=Ip(this.ambient),this.mist=Lp(e,t.puff),e.add(this.shaft,this.window,this.shaftDust,this.ambient),this.time=0}drift(e,t,n,r){let i=e.geometry.attributes;t.forEach((e,t)=>{let a=this.time*.25+e.phase;i.position.setXYZ(t,e.base.x+Math.sin(a*1.3)*n,e.base.y+Math.sin(a*.7)*n*1.5,e.base.z+Math.cos(a)*n),i.alpha.setX(t,.35+.65*Math.max(0,Math.sin(this.time*r+e.phase*7)))}),i.position.needsUpdate=i.alpha.needsUpdate=!0}update(e,t,n){this.time+=e,this.shaft.material.uniforms.time.value=this.time,this.shaft.material.uniforms.intensity.value=.06+t*.1+n*.35,this.drift(this.shaftDust,this.shaftSeeds,.25,1.7),this.drift(this.ambient,this.ambientSeeds,.4,.9),this.mist.forEach(t=>{t.material.rotation+=t.userData.drift*e})}},J={hips:0,hipsRot:3,torsoRot:6,headRot:9,handR:12,dirR:15,faceR:18,handL:21,dirL:24,faceL:27,footR:30,footL:33,poleR:36,poleL:39},zp=[J.dirR,J.faceR,J.dirL,J.faceL,J.poleR,J.poleL],Bp=[J.footR,J.footL];function Vp(e,t=null){let n=t?Float32Array.from(t):new Float32Array(42);return Object.entries(e).forEach(([e,t])=>{if(!(e in J))throw Error(`알 수 없는 자세 항목: ${e}`);n.set(t,J[e])}),n}var Hp=[`hips`,`hipsRot`,`torsoRot`,`headRot`,`handR`,`dirR`,`faceR`,`handL`,`dirL`,`faceL`,`poleR`,`poleL`];function Y(e){return Object.fromEntries(Hp.map(t=>[t,Array.from(e.subarray(J[t],J[t]+3))]))}function Up(e,t){let n=Math.hypot(e[t],e[t+1],e[t+2])||1;e[t]/=n,e[t+1]/=n,e[t+2]/=n}function Wp(e){return zp.forEach(t=>Up(e,t)),e}function Gp(e,t,n,r){for(let i=0;i<42;i+=1)e[i]=t[i]+(n[i]-t[i])*r;return e}function Kp(e,t){return Bp.forEach(n=>e.set(t.subarray(n,n+3),n)),e}var qp={linear:e=>e,in:e=>e*e*e,out:e=>1-(1-e)**3,inout:e=>e*e*(3-2*e)};function Jp(e,t,n,r,i,a){let o=n-e,s=i-n;if(o<=0||s<=0)return 0;let c=(r-t)/o,l=(a-r)/s;return c*l<=0?0:3*(o+s)/((2*s+o)/c+(s+2*o)/l)}var Yp=[[J.hips,J.hipsRot+3,.04],[J.torsoRot,J.torsoRot+3,.015],[J.headRot,J.headRot+3,-.05]];function Xp(e,t,n,r,i,a){let o=a*a,s=o*a;return(2*s-3*o+1)*e+(s-2*o+a)*i*t+(-2*s+3*o)*n+(s-o)*i*r}var X=class{constructor({name:e,duration:t,keys:n,events:r=[],motion:i=[],base:a,loop:o=!1,hold:s=!1}){this.name=e,this.hold=s,this.duration=t,this.loop=o,this.events=r,this.hasFeet=n.some(e=>`footR`in e||`footL`in e);let c=a;this.keys=n.map(({t:e,ease:t=null,...n})=>(c=Vp(n,c),{t:e,ease:t?qp[t]:null,pose:c,tangent:new Float32Array(42)})),this.keys.forEach((e,t)=>{let n=this.keys[t-1],r=this.keys[t+1];if(n&&r&&e.ease!==qp.out&&e.ease!==qp.inout&&r.ease!==qp.in&&r.ease!==qp.inout)for(let t=0;t<42;t+=1)e.tangent[t]=Jp(n.t,n.pose[t],e.t,e.pose[t],r.t,r.pose[t])}),this.motion=i,this.motionTangents=i.map((e,t)=>t>0&&t<i.length-1?Jp(i[t-1][0],i[t-1][1],e[0],e[1],i[t+1][0],i[t+1][1]):0)}sample(e,t){return this.sampleRange(e,t,0,42),Yp.forEach(([n,r,i])=>this.sampleRange(e+i,t,n,r)),Wp(t)}sampleRange(e,t,n,r){let{keys:i}=this,a=Math.min(Math.max(e,i[0].t),i[i.length-1].t),o=0;for(;o<i.length-2&&a>i[o+1].t;)o+=1;let s=i[o],c=i[o+1]??s,l=c.t-s.t,u=l>0?(a-s.t)/l:0,d=c.ease?c.ease(u):u;for(let e=n;e<r;e+=1)t[e]=Xp(s.pose[e],s.tangent[e],c.pose[e],c.tangent[e],l,d)}travel(e){let t=this.motion;if(!t.length)return 0;if(e<=t[0][0])return t[0][1];for(let n=1;n<t.length;n+=1)if(e<=t[n][0]){let[r,i]=t[n-1],[a,o]=t[n],s=a-r;return Xp(i,this.motionTangents[n-1],o,this.motionTangents[n],s,(e-r)/s)}return t[t.length-1][1]}},Zp=new H(0,.98,0),Qp=new H(0,.1,0),$p=new H(0,.45,0),em={R:new H(-.2,.37,0),L:new H(.2,.37,0)},tm={R:new H(-.1,-.06,0),L:new H(.1,-.06,0)},nm=new H(0,.4,-.15),rm=.28,im=.3,am=.43,om=.43,sm=38,cm=.55,lm=6,um=()=>new H,dm={a:um(),b:um(),c:um(),d:um(),e:um(),p:um(),x:um(),y:um(),z:um(),q:new Ft,q2:new Ft,m:new W,euler:new mn(0,0,0,`YXZ`)};function fm(e,t,n){let{x:r,y:i,z:a,m:o}=dm;return i.copy(t).normalize(),a.copy(n).addScaledVector(i,-n.dot(i)),a.lengthSq()<1e-8&&a.set(0,0,1).addScaledVector(i,-i.z),a.normalize(),r.crossVectors(i,a),e.setFromRotationMatrix(o.makeBasis(r,i,a))}function pm(e,t,n){return e.setFromEuler(dm.euler.set(t[n],t[n+1],t[n+2],`YXZ`))}function mm(e,t,n,r,i,a,o){let s=dm.a.subVectors(t,e),c=Math.min(Math.max(s.length(),Math.abs(n-r)+.001),n+r-1e-4);s.normalize();let l=dm.b.copy(i).addScaledVector(s,-i.dot(s));l.lengthSq()<1e-8&&l.set(0,0,-1),l.normalize();let u=(n*n+c*c-r*r)/(2*n*c),d=Math.sqrt(Math.max(0,1-u*u));return a.copy(e).addScaledVector(s,n*u).addScaledVector(l,n*d),o.copy(e).addScaledVector(s,c),l}function hm(e,t,n){let r=new Mn;return r.name=e,n&&(n.position.set(0,0,0),n.quaternion.identity(),r.add(n)),t.add(r),r}var gm=class{constructor(e,t,n){this.lengths=n,this.angle=t.map(()=>.1),this.speed=t.map(()=>0),this.roll=t.map(()=>0),this.rollSpeed=t.map(()=>0);let r=hm(`capeAnchor`,e);r.position.copy(nm),this.nodes=t.map((e,t)=>{let i=hm(`cape${t}`,r,e);return t>0&&i.position.set(0,-n[t-1],0),r=i,i})}update(e,t,n){let r=Math.min(1.2,Math.max(0,n.z)*.22),i=B.clamp(-n.x*.12,-.5,.5);this.nodes.forEach((n,a)=>{let o=sm*((a===0?.14:.05)+r*(a===0?.8:.35)-this.angle[a])-lm*this.speed[a]+t.z*.25*(1+a*.4);this.speed[a]+=o*e,this.angle[a]=Math.min(1.3,Math.max(-.05,this.angle[a]+this.speed[a]*e));let s=sm*(i-this.roll[a])-lm*this.rollSpeed[a]-t.x*.18;this.rollSpeed[a]+=s*e,this.roll[a]+=this.rollSpeed[a]*e,n.rotation.set(this.angle[a],0,this.roll[a]*.5)})}},_m=class{constructor(e,{prefix:t,scale:n=1,capeLengths:r,blade:i}){let a=n=>{let r=e.getObjectByName(t+n);if(!r)throw Error(`캐릭터 부위 ${t}${n} 이(가) 없습니다`);return r.clone()};this.root=new Mn,this.root.scale.setScalar(n),this.scale=n,this.spinPivot=hm(`spinPivot`,this.root),this.spinPivot.position.y=cm,this.body=hm(`body`,this.spinPivot),this.body.position.y=-.55,this.pelvis=hm(`pelvis`,this.body,a(`pelvis`)),this.torso=hm(`torso`,this.pelvis,a(`torso`)),this.torso.position.copy(Qp),this.head=hm(`head`,this.torso,a(`head`)),this.head.position.copy($p),this.limbs={},[`R`,`L`].forEach(e=>{let t=hm(`upperArm_${e}`,this.torso,a(`upperArm_${e}`));t.position.copy(em[e]);let n=hm(`foreArm_${e}`,t,a(`foreArm_${e}`));n.position.set(0,-.28,0);let r=hm(`hand_${e}`,this.body,a(`hand_${e}`)),i=hm(`thigh_${e}`,this.pelvis,a(`thigh_${e}`));i.position.copy(tm[e]);let o=hm(`shin_${e}`,i,a(`shin_${e}`));o.position.set(0,-.43,0);let s=hm(`foot_${e}`,this.body,a(`foot_${e}`));this.limbs[e]={upper:t,fore:n,hand:r,thigh:i,shin:o,foot:s}}),this.sword=a(`sword`),this.limbs.R.hand.add(this.sword),e.getObjectByName(`${t}shield`)&&(this.shield=a(`shield`),this.limbs.L.hand.add(this.shield));let o=r.map((e,t)=>a(`cape${t}`));this.cape=new gm(this.torso,o,r),this.bladeBase=new H(0,i[0],0),this.bladeTip=new H(0,i[1],0),this.state={pelvisQ:new Ft,torsoQ:new Ft,shoulder:um(),hip:um(),elbow:um(),hand:um()},this.root.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)})}applyPose(e){let t=this.state;pm(t.pelvisQ,e,J.hipsRot),this.pelvis.position.set(Zp.x+e[J.hips],Zp.y+e[J.hips+1],Zp.z+e[J.hips+2]),this.pelvis.quaternion.copy(t.pelvisQ),pm(this.torso.quaternion,e,J.torsoRot),t.torsoQ.multiplyQuaternions(t.pelvisQ,this.torso.quaternion),pm(this.head.quaternion,e,J.headRot);let n=dm.c.copy(Qp).applyQuaternion(t.pelvisQ).add(this.pelvis.position);this.solveArm(`R`,e,J.handR,J.dirR,J.faceR,J.poleR,n),this.solveArm(`L`,e,J.handL,J.dirL,J.faceL,J.poleL,n),this.solveLeg(`R`,e,J.footR),this.solveLeg(`L`,e,J.footL)}solveArm(e,t,n,r,i,a,o){let s=this.state,c=this.limbs[e];s.shoulder.copy(em[e]).applyQuaternion(s.torsoQ).add(o);let l=dm.d.fromArray(t,n),u=dm.p.fromArray(t,a),d=mm(s.shoulder,l,rm,im,u,s.elbow,s.hand),f=dm.e.copy(d).negate(),p=fm(dm.q,dm.a.subVectors(s.shoulder,s.elbow),f);c.upper.quaternion.copy(s.torsoQ).invert().multiply(p);let m=fm(dm.q2,dm.a.subVectors(s.elbow,s.hand),f);c.fore.quaternion.copy(p).invert().multiply(m),c.hand.position.copy(s.hand),fm(c.hand.quaternion,dm.a.fromArray(t,r),dm.b.fromArray(t,i))}solveLeg(e,t,n){let r=this.state,i=this.limbs[e];r.hip.copy(tm[e]).applyQuaternion(r.pelvisQ).add(this.pelvis.position);let a=dm.d.fromArray(t,n),o=dm.p.set(e===`R`?-.12:.12,0,1).applyQuaternion(r.pelvisQ),s=mm(r.hip,a,am,om,o,r.elbow,r.hand),c=dm.e.copy(s),l=fm(dm.q,dm.a.subVectors(r.hip,r.elbow),c);i.thigh.quaternion.copy(r.pelvisQ).invert().multiply(l);let u=fm(dm.q2,dm.a.subVectors(r.elbow,r.hand),c);i.shin.quaternion.copy(l).invert().multiply(u),i.foot.position.copy(r.hand),i.foot.rotation.set(0,t[J.hipsRot+1]*.5+(e===`R`?-.12:.12),0)}setSpin(e){this.spinPivot.rotation.x=e}blade(e,t){this.sword.updateWorldMatrix(!0,!1),e.copy(this.bladeBase).applyMatrix4(this.sword.matrixWorld),t.copy(this.bladeTip).applyMatrix4(this.sword.matrixWorld)}},vm=class{constructor({stride:e=.55,lift:t=.11,width:n=.13,armSwing:r=.07,breath:i={period:3.2,size:1}}={}){this.phase=0,this.stride=e,this.lift=t,this.width=n,this.armSwing=r,this.breath=i,this.weight=0,this.lastStep=0,this.time=Math.random()*10}applyUpper(e,t,n,r){let i=Math.cos(this.phase),a=this.armSwing*n*Math.min(1,.45+r*.12);e[J.handR+2]=t[J.handR+2]-i*a,e[J.handR+1]=t[J.handR+1]+Math.abs(i)*a*.15,e[J.handL+2]=t[J.handL+2]+i*a*.5,e[J.hipsRot+1]=t[J.hipsRot+1]+i*.09*n,e[J.torsoRot+1]=t[J.torsoRot+1]-i*.15*n;let o=1-n*.6,s=Math.sin(this.time/this.breath.period*Math.PI*2)*this.breath.size*o;e[J.torsoRot]+=s*.014,e[J.headRot]=t[J.headRot]-s*.01,e[J.handR+1]+=s*.006,e[J.handL+1]=t[J.handL+1]+s*.006}apply(e,t,n,r,i,a){this.time+=n;let o=Math.hypot(r,i);this.weight+=(+(o>.15)-this.weight)*(1-Math.exp(-n*10));let s=this.stride+Math.min(o,7)*.09;this.phase+=Math.PI*o/s*n;let c=Math.floor(this.phase/Math.PI);c!==this.lastStep&&this.weight>.5&&a?.(c%2==0?`R`:`L`),this.lastStep=c,e.set(t);let l=this.weight,u=o>.001?r/o:0,d=o>.001?i/o:1;[[J.footR,0,-1],[J.footL,Math.PI,1]].forEach(([n,r,i])=>{let a=this.phase+r,c=Math.cos(a)*s*.5*l,f=Math.max(0,-Math.sin(a))**1.5*this.lift*l*Math.min(1,o/1.5);e[n]=t[n]*(1-l)+i*this.width*l+u*c,e[n+1]=t[n+1]+f,e[n+2]=t[n+2]*(1-l)+d*c});let f=Math.sin(this.phase)**2*.03*l*Math.min(1,o/2);return e[J.hips+1]=t[J.hips+1]-.025*l-f,e[J.hipsRot+2]=t[J.hipsRot+2]+Math.sin(this.phase)*.04*l,e[J.torsoRot]=t[J.torsoRot]+Math.min(o,7)*.025*l*d,this.applyUpper(e,t,l,o),e}},ym=1.75,bm=new G(1,.6,.24);function xm(){let e=e=>new ao({color:e,roughness:.9,side:2});return{K_Steel:new ao({color:7567490,metalness:1,roughness:.36,envMapIntensity:1.3}),K_Brass:new ao({color:0xb08240,metalness:1,roughness:.3,envMapIntensity:1.4}),K_Dark:new ao({color:328966,roughness:.7}),K_Leather:new ao({color:2889485,roughness:.8}),K_Blade:new ao({color:0xdfe2e8,metalness:1,roughness:.14,envMapIntensity:1.8}),K_Cloth:e(5901323),G_Armor:new ao({color:0xe9e1cf,metalness:.7,roughness:.3,envMapIntensity:1.4,emissive:bm,emissiveIntensity:0}),G_Gold:new ao({color:0xffc35a,metalness:1,roughness:.22,envMapIntensity:1.7}),G_Glow:new vi({color:bm.clone().multiplyScalar(4)}),G_Leather:new ao({color:1183764,roughness:.7}),G_Blade:new ao({color:0xf4efe2,metalness:1,roughness:.12,envMapIntensity:2,emissive:bm,emissiveIntensity:0}),G_Cloth:e(1055808)}}function Sm(e,t){e.traverse(e=>{if(!e.isMesh)return;let n=t[e.material.name];if(!n)throw Error(`캐릭터 재질 ${e.material.name} 을(를) 모릅니다`);e.material=n})}function Cm(e){let t=xm();return Sm(e.scene,t),{knight:new _m(e.scene,{prefix:`K_`,scale:1,capeLengths:[.2,.2,.18],blade:[.12,1]}),guardian:new _m(e.scene,{prefix:`G_`,scale:ym,capeLengths:[.3,.3,.3],blade:[.18,1.45]}),guardianMaterials:{armor:t.G_Armor,glow:t.G_Glow,blade:t.G_Blade,glowColor:bm}}}var wm=15.5,Tm=.78,Em=1.15,Dm=[[1.55,.54],[1.9,.28]],Om=class{constructor(e){this.columns=e}groundHeight(e,t){let n=Math.hypot(e,t),r=Dm.find(([e])=>n<e);return r?r[1]:0}resolve(e,t){this.columns.forEach(n=>km(e,n.x,n.z,Tm+t)),km(e,0,0,Em+t*.6);let n=Math.hypot(e.x,e.z),r=wm-t;return n>r&&(e.x*=r/n,e.z*=r/n),e}clearance(e,t,n,r,i=.35){let a=n-e,o=r-t,s=a*a+o*o,c=1;return s<1e-6||this.columns.forEach(n=>{let r=e-n.x,l=t-n.z,u=(Tm+i)**2,d=r*a+l*o,f=r*r+l*l-u,p=d*d-s*f;if(p<0||f<0)return;let m=(-d-Math.sqrt(p))/s;m>0&&m<c&&(c=m)}),c}};function km(e,t,n,r){let i=e.x-t,a=e.z-n,o=Math.hypot(i,a);o>=r||o<1e-6||(e.x=t+i/o*r,e.z=n+a/o*r)}var Am=.4,jm={Space:`roll`,KeyF:`heavy`,KeyR:`heal`,KeyQ:`lock`,Tab:`lock`,KeyE:`interact`,KeyC:`parry`},Mm={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},Nm=class{constructor(e){this.keys=new Set,this.buffered=new Map,this.time=0,this.lookX=0,this.lookY=0,this.blockHeld=!1,this.enabled=!1,this.dragging=!1,this.bind(e)}bind(e){window.addEventListener(`keydown`,e=>{if(this.keys.add(e.code),!this.enabled||((e.code===`Tab`||e.code===`Space`)&&e.preventDefault(),e.repeat))return;let t=jm[e.code];t&&this.press(t)}),window.addEventListener(`keyup`,e=>this.keys.delete(e.code)),window.addEventListener(`blur`,()=>{this.keys.clear(),this.blockHeld=!1}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`mousedown`,e=>{this.enabled&&(e.button===0&&this.press(`light`),e.button===1&&(e.preventDefault(),this.press(`lock`)),e.button===2&&(this.blockHeld=!0),this.dragging=!document.pointerLockElement)}),window.addEventListener(`mouseup`,e=>{e.button===2&&(this.blockHeld=!1),this.dragging=!1}),window.addEventListener(`mousemove`,e=>{this.enabled&&(document.pointerLockElement||this.dragging)&&(this.lookX+=e.movementX,this.lookY+=e.movementY)})}press(e){this.buffered.set(e,this.time)}take(e){let t=this.buffered.get(e);return t!==void 0&&(this.buffered.delete(e),this.time-t<=Am)}pending(e){let t=this.buffered.get(e);return t!==void 0&&this.time-t<=Am}move(){let e=0,t=0;this.keys.forEach(n=>{let r=Mm[n];r&&(e+=r[0],t+=r[1])});let n=Math.hypot(e,t);return n>1?[e/n,t/n]:[e,t]}get running(){return this.keys.has(`ShiftLeft`)||this.keys.has(`ShiftRight`)}get heavyHeld(){return this.keys.has(`KeyF`)}consumeLook(){let e=[this.lookX,this.lookY];return this.lookX=0,this.lookY=0,e}update(e){this.time+=e}reset(){this.buffered.clear(),this.lookX=this.lookY=0}},Pm=.35,Fm=-100,Im=2.5,Lm=4.4,Rm=4.9,zm=1.6,Bm=.0022,Vm=-.45,Hm=1.05,Um=14,Wm=7,Gm=28,Km=3,qm=[31,23,17];function Jm(e,t){return Math.sin(e*qm[0]+t)*.5+Math.sin(e*qm[1]+t*2.3)*.3+Math.sin(e*qm[2]+t*4.1)*.2}var Ym=class{constructor(e,t){this.camera=e,this.arena=t,this.yaw=Math.PI,this.pitch=.22,this.focus=new H,this.shake=0,this.distance=Lm,this.range=1,this.time=0,this.tmp=new H}snap(e,t){this.yaw=t,this.pitch=.22,this.distance=Lm,this.shake=0,this.focus.set(e.x,e.y+zm,e.z)}addShake(e){this.shake=Math.min(1.2,this.shake+e)}get forward(){return{x:-Math.sin(this.yaw),z:-Math.cos(this.yaw)}}update(e,t,n,r){this.time+=e;let i=1-Math.exp(-e*Um);if(this.focus.x+=(t.x-this.focus.x)*i,this.focus.z+=(t.z-this.focus.z)*i,this.focus.y+=(t.y+zm-this.focus.y)*(1-Math.exp(-e*6)),r){let n=r.x-this.focus.x,i=r.z-this.focus.z,a=Math.atan2(-n,-i)-this.yaw;a=Math.atan2(Math.sin(a),Math.cos(a)),this.yaw+=a*(1-Math.exp(-e*Wm));let o=Math.hypot(n,i),s=B.clamp(.16+Math.atan2(2-(r.y-t.y),o+Rm*this.range)*.6,-.15,.5);this.pitch+=(s-this.pitch)*(1-Math.exp(-e*4))}else this.yaw-=n[0]*Bm,this.pitch=B.clamp(this.pitch+n[1]*Bm,Vm,Hm);let a=(r?Rm:Lm)*this.range,o=Math.cos(this.pitch),s=Math.sin(this.yaw)*o,c=Math.cos(this.yaw)*o,l=this.focus.x+s*a,u=this.focus.z+c*a,d=this.arena.clearance(this.focus.x,this.focus.z,l,u,void 0,this.focus.y),f=Math.max(.9,a*d);this.distance+=(f-this.distance)*(1-Math.exp(-e*(f<this.distance?Gm:Km)));let p=this.camera,m=this.focus.x+s*this.distance,h=this.focus.z+c*this.distance,g=this.arena.ceiling?.(m,h)??1/0,_=this.arena.groundHeight?.(m,h)??0,v=_>Fm?_+.35:this.focus.y-Im;p.position.set(m,Math.max(v,Math.min(g-Pm,this.focus.y+Math.sin(this.pitch)*this.distance)),h);let y=this.tmp.copy(this.focus);if(r&&y.lerp(r,.28),p.lookAt(y),this.shake>.001){let t=this.shake*this.shake*.12,n=this.time;p.position.x+=Jm(n,0)*t*.5,p.position.y+=Jm(n,1.7)*t*.5,p.rotation.z+=Jm(n,3.1)*t*.2,this.shake*=Math.exp(-e*7)}}},Xm=e=>e*e*(3-2*e),Zm=.06,Qm=12,$m=class{constructor(){this.out=new Float32Array(42),this.from=new Float32Array(42),this.clipPose=new Float32Array(42),this.target=new Float32Array(42),this.prev=new Float32Array(42),this.carry=new Float32Array(42),this.live=new Float32Array(42),this.lastDt=0,this.clip=null,this.time=0,this.speed=1,this.fadeT=1,this.fadeDur=1,this.fired=[]}get playing(){return this.clip!==null}beginFade(e){this.from.set(this.out);let t=this.lastDt;for(let e=0;e<42;e+=1){let n=t>0?(this.out[e]-this.prev[e])/t:0;this.carry[e]=Math.max(-12,Math.min(Qm,n))}this.fadeT=0,this.fadeDur=e}play(e,{fade:t=.12,speed:n=1,start:r=0}={}){this.beginFade(t),this.clip=e,this.ended=!1,this.time=r,this.speed=n}stop(e=.2){this.clip&&=(this.beginFade(e),null)}update(e,t){this.fired.length=0;let{clip:n}=this;if(n){let r=this.time;this.time+=e*this.speed,n.events.forEach(([e,t])=>{e>r&&e<=this.time&&this.fired.push(t)}),n.sample(this.time,this.clipPose),n.hasFeet||Kp(this.clipPose,t),this.target.set(this.clipPose),n.hold&&this.time>=n.duration?(this.time=n.duration,this.ended||this.fired.push(`end`),this.ended=!0):!n.loop&&this.time>=n.duration?(this.fired.push(`end`),this.stop(.24)):n.loop&&this.time>=n.duration&&(this.time%=n.duration)}else this.target.set(t);if(this.prev.set(this.out),this.lastDt=e,this.fadeT+=e,this.fadeT<this.fadeDur){let e=Zm*(1-Math.exp(-this.fadeT/Zm));for(let t=0;t<42;t+=1)this.live[t]=this.from[t]+this.carry[t]*e;Gp(this.out,this.live,this.target,Xm(this.fadeT/this.fadeDur)),Wp(this.out)}else this.out.set(this.target);return this.fired}},eh=30,th=16,nh={perAccel:.016,max:.3,rate:10},rh={perAccel:.013,freq:8,damp:.3},ih={freq:11,damp:.3,lag:1.6},ah={freq:10,damp:.4},oh={freq:9,damp:.42,max:.22},sh={torso:3.4,head:5.5,hips:.9},ch=2.2,lh={twist:.4,lunge:.3,rate:12},uh={yaw:1,pitch:.45,rate:7,turnLead:.14,maxLead:.45},dh=10,fh=1/30,ph=[J.hipsRot,J.hipsRot+1,J.hipsRot+2,J.torsoRot,J.torsoRot+1,J.torsoRot+2],mh=[J.hips,J.hips+2],hh=class{constructor(){this.x=0,this.v=0}step(e,t,n,r){this.v+=(-(n*n)*(this.x-t)-2*r*n*this.v)*e,this.x+=this.v*e}reset(){this.x=0,this.v=0}},gh=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),_h=(e,t)=>Math.max(-t,Math.min(t,e)),vh=e=>Math.atan2(Math.sin(e),Math.cos(e)),yh=new WeakMap;function bh(e){return e?(yh.has(e)||yh.set(e,e.events.some(([,e])=>e===`hitOn`||e===`release`)),yh.get(e)):!1}var xh=class{constructor({heft:e=1,eye:t=1.6}={}){this.heft=e,this.eye=t,this.out=new Float32Array(42),this.torsoPitch=new hh,this.torsoRoll=new hh,this.headPitch=new hh,this.headYaw=new hh,this.headRoll=new hh,this.hipsX=new hh,this.hipsZ=new hh,this.crouch=new hh,this.reset()}reset(){[this.torsoPitch,this.torsoRoll,this.headPitch,this.headYaw,this.headRoll,this.hipsX,this.hipsZ,this.crouch].forEach(e=>e.reset()),this.ax=0,this.az=0,this.leanPitch=0,this.leanRoll=0,this.attackW=0,this.lookYaw=0,this.lookPitch=0,this.weight=1,this.facing=null,this.yawRate=0}hitFrom(e,t,n=1){let r=Math.hypot(e,t),i=this.facing??0,a=r>1e-4?(e*Math.sin(i)+t*Math.cos(i))/r:1,o=r>1e-4?(e*Math.cos(i)-t*Math.sin(i))/r:0,s=n/this.heft;this.torsoPitch.v-=a*sh.torso*s,this.torsoRoll.v+=o*sh.torso*s,this.headPitch.v-=a*sh.head*s,this.headRoll.v+=o*sh.head*s,this.headYaw.v-=o*sh.head*.5*s,this.hipsZ.v-=a*sh.hips*s,this.hipsX.v-=o*sh.hips*s}thump(e=1){this.crouch.v-=ch*Math.min(e,2)/Math.sqrt(this.heft)}apply(e,t,n,r){if(this.out.set(t),e<=0)return this.write(t,n);let i=e;for(;i>1e-6;){let e=Math.min(i,fh);this.step(e,t,n,r),i-=e}return this.write(t,n)}step(e,t,n,{pos:r,facing:i,accel:a,clip:o=null,look:s=null,calm:c=!1}){this.facing!==null&&(this.yawRate=gh(this.yawRate,vh(i-this.facing)/e,12,e)),this.facing=i;let l=Math.sin(i),u=Math.cos(i),d=Math.hypot(a.x,a.z),f=d>eh?eh/d:1,p=(a.x*l+a.z*u)*f,m=(a.x*u-a.z*l)*f;this.az=gh(this.az,p,th,e),this.ax=gh(this.ax,m,th,e),this.weight=gh(this.weight,+!c,dh,e);let h=nh.perAccel/this.heft;this.leanPitch=gh(this.leanPitch,_h(this.az*h,nh.max),nh.rate,e),this.leanRoll=gh(this.leanRoll,_h(-this.ax*h,nh.max),nh.rate,e);let g=1/Math.sqrt(this.heft),_=rh.perAccel/this.heft;this.torsoPitch.step(e,-this.az*_,rh.freq*g,rh.damp),this.torsoRoll.step(e,this.ax*_,rh.freq*g,rh.damp),this.headPitch.step(e,-this.az*_*ih.lag,ih.freq*g,ih.damp),this.headRoll.step(e,this.ax*_*ih.lag,ih.freq*g,ih.damp),this.headYaw.step(e,0,ih.freq*g,ih.damp),this.hipsX.step(e,0,ah.freq*g,ah.damp),this.hipsZ.step(e,0,ah.freq*g,ah.damp),this.crouch.step(e,0,oh.freq*g,oh.damp),this.attackW=gh(this.attackW,+!!bh(o),lh.rate,e),this.stepLook(e,t,r,i,s)}stepLook(e,t,n,r,i){let a=_h(this.yawRate*uh.turnLead,uh.maxLead),o=0;if(i){let e=i.x-n.x,s=i.z-n.z,c=e*Math.sin(r)+s*Math.cos(r),l=e*Math.cos(r)-s*Math.sin(r),u=t[J.hipsRot+1]+t[J.torsoRot+1];a=_h(vh(Math.atan2(l,c)-u),uh.yaw);let d=i.y-(n.y+this.eye);o=_h(Math.atan2(-d,Math.max(.5,Math.hypot(e,s)))-t[J.torsoRot]*.5,uh.pitch)}this.lookYaw=gh(this.lookYaw,a,uh.rate,e),this.lookPitch=gh(this.lookPitch,o,uh.rate,e)}write(e,t){let n=this.out,r=this.weight,i=this.attackW*r;return i>.001&&(ph.forEach(r=>{n[r]+=(e[r]-t[r])*lh.twist*i}),mh.forEach(r=>{n[r]+=(e[r]-t[r])*lh.lunge*i})),n[J.hipsRot]+=this.leanPitch*r,n[J.hipsRot+2]+=this.leanRoll*r,n[J.torsoRot]+=this.torsoPitch.x*r,n[J.torsoRot+2]+=this.torsoRoll.x*r,n[J.headRot]+=(this.headPitch.x+this.lookPitch)*r,n[J.headRot+1]+=(this.headYaw.x+this.lookYaw*(1-i*.4))*r,n[J.headRot+2]+=this.headRoll.x*r,n[J.hips]+=this.hipsX.x*r,n[J.hips+2]+=this.hipsZ.x*r,n[J.hips+1]+=Math.max(-oh.max,Math.min(.05,this.crouch.x))*r,n}},Sh=Vp({hips:[0,-.05,0],hipsRot:[0,.12,0],torsoRot:[.08,-.1,0],headRot:[-.04,0,0],handR:[-.27,.94,.24],dirR:[.08,.5,1],faceR:[-1,0,.1],handL:[.2,1.06,.27],dirL:[0,1,.12],faceL:[.25,0,1],footR:[-.13,.08,-.1],footL:[.13,.08,.1],poleR:[-.5,-.3,-.8],poleL:[.6,-.4,-.6]}),Ch=Vp({torsoRot:[.22,-.05,0],handR:[-.3,.92,-.05],dirR:[-.05,.25,-1],faceR:[-1,0,0],handL:[.26,1,.18],dirL:[0,1,.3],faceL:[.6,0,.8]},Sh),wh=Sh,Th={footR:[-.13,.08,-.1],footL:[.13,.08,.1]},Eh=new X({name:`light1`,duration:.62,base:wh,keys:[{t:0},{t:.13,handR:[-.46,1.36,.02],dirR:[-.55,.6,-.55],faceR:[0,1,.2],torsoRot:[.04,-.55,0],hipsRot:[0,-.15,0],hips:[0,-.07,-.04],footL:[.13,.13,.16]},{t:.24,ease:`in`,handR:[-.02,1.12,.64],dirR:[.3,-.02,1],faceR:[0,1,0],torsoRot:[.16,.05,0],hipsRot:[0,.05,0],hips:[0,-.11,.07],footL:[.14,.08,.42],footR:[-.13,.08,-.24]},{t:.33,ease:`out`,handR:[.34,.96,.3],dirR:[.92,-.2,.25],faceR:[0,1,0],torsoRot:[.16,.55,0],hipsRot:[0,.25,0]},{t:.45,handR:[.38,.92,.2],dirR:[.94,-.26,.1],torsoRot:[.14,.64,0],hipsRot:[0,.28,0],hips:[0,-.1,.05]},{t:.54,footL:[.13,.12,.26]},{t:.62,hips:[0,-.05,0],...Th}],events:[[.17,`swing`],[.18,`hitOn`],[.33,`hitOff`],[.42,`chain`]],motion:[[.05,0],[.3,.6]]}),Dh=new X({name:`light2`,duration:.62,base:Eh.keys[3].pose,keys:[{t:0},{t:.12,handR:[.38,1.3,.1],dirR:[.65,.55,-.4],faceR:[0,-1,.2],torsoRot:[.06,.6,0],hips:[0,-.07,-.02],footL:[.13,.13,.24],footR:[-.13,.08,-.16]},{t:.23,ease:`in`,handR:[.02,1.15,.64],dirR:[-.25,.04,1],faceR:[0,-1,0],torsoRot:[.16,0,0],hipsRot:[0,0,0],hips:[0,-.11,.07],footL:[.14,.08,.44],footR:[-.13,.08,-.26]},{t:.33,ease:`out`,handR:[-.42,1.08,.25],dirR:[-.92,0,.3],faceR:[0,-1,0],torsoRot:[.12,-.55,0],hipsRot:[0,-.2,0]},{t:.45,handR:[-.46,1.04,.16],dirR:[-.95,-.06,.12],torsoRot:[.1,-.64,0],hipsRot:[0,-.24,0],hips:[0,-.1,.05]},{t:.54,footL:[.13,.12,.26]},{t:.62,...Y(wh),...Th}],events:[[.16,`swing`],[.17,`hitOn`],[.33,`hitOff`],[.42,`chain`]],motion:[[.04,0],[.28,.55]]}),Oh=new X({name:`light3`,duration:.82,base:wh,keys:[{t:0},{t:.2,handR:[-.12,1.78,-.02],dirR:[0,.35,-1],faceR:[-1,0,0],torsoRot:[-.15,-.1,0],hips:[0,-.02,-.04],footL:[.13,.15,.18]},{t:.34,ease:`in`,handR:[-.05,1.15,.66],dirR:[0,-.1,1],faceR:[-1,0,0],torsoRot:[.38,0,0],hips:[0,-.16,.06],footL:[.14,.08,.48],footR:[-.13,.08,-.26]},{t:.42,ease:`out`,handR:[-.06,.78,.5],dirR:[0,-.85,.5],torsoRot:[.45,0,0]},{t:.56,handR:[-.06,.72,.46],dirR:[0,-.9,.42],torsoRot:[.48,0,0],hips:[0,-.19,.08]},{t:.7,footL:[.13,.12,.28]},{t:.82,...Y(wh),...Th}],events:[[.26,`swing`],[.27,`hitOn`],[.42,`hitOff`],[.56,`chain`]],motion:[[.12,0],[.38,.7]]}),kh=new X({name:`heavy`,duration:1.12,base:wh,keys:[{t:0},{t:.36,handR:[-.2,1.84,-.12],dirR:[-.15,.15,-1],faceR:[-1,0,0],torsoRot:[-.22,-.35,0],hips:[0,-.1,-.1],footR:[-.15,.08,-.32],footL:[.14,.08,.25]},{t:.5,ease:`in`,handR:[-.03,1.2,.7],dirR:[0,-.08,1],faceR:[-1,0,0],torsoRot:[.45,.05,0],hips:[0,-.24,.12],footR:[-.15,.08,-.3],footL:[.14,.08,.38]},{t:.6,handR:[-.04,.72,.56],dirR:[0,-.9,.45],torsoRot:[.55,.05,0]},{t:.8,handR:[-.04,.66,.5],dirR:[0,-.94,.36],torsoRot:[.6,.05,0],hips:[0,-.28,.12]},{t:.98,hips:[0,-.14,.04],torsoRot:[.3,0,0],footL:[.14,.13,.22]},{t:1.12,...Y(wh),...Th}],events:[[.34,`charge`],[.42,`swing`],[.43,`hitOn`],[.6,`hitOff`],[.62,`impact`]],motion:[[.3,0],[.55,1]]}),Ah=new X({name:`roll`,duration:.62,base:wh,keys:[{t:0},{t:.04,hips:[0,-.14,.02],torsoRot:[.35,0,0],footL:[.13,.08,.2]},{t:.12,hips:[0,-.32,.05],torsoRot:[.9,0,0],headRot:[.5,0,0],handR:[-.24,.62,.32],dirR:[0,.2,-1],handL:[.22,.7,.32],dirL:[0,1,.2],faceL:[.8,0,.4],footR:[-.12,.3,.22],footL:[.12,.34,.26]},{t:.4},{t:.5,hips:[0,-.28,.04],torsoRot:[.45,0,0],headRot:[.1,0,0],handR:[-.34,.78,.3],dirR:[.1,.4,1],handL:[.32,.86,.26],dirL:[0,1,.2],faceL:[.5,0,.8],footR:[-.16,.08,-.16],footL:[.16,.08,.22]},{t:.62,...Y(wh),...Th}],events:[[.44,`chain`]],motion:[[0,0],[.5,3.4]]}),jh=new X({name:`backstep`,duration:.42,base:wh,keys:[{t:0},{t:.12,hips:[0,-.12,-.05],torsoRot:[-.1,0,0],footR:[-.14,.2,-.05],footL:[.14,.18,0]},{t:.28,hips:[0,-.17,-.02],torsoRot:[.14,0,0],footR:[-.14,.08,-.22],footL:[.14,.08,.06]},{t:.42,...Y(wh),...Th}],events:[[.26,`chain`]],motion:[[0,0],[.3,-1.6]]}),Mh={hips:[0,-.09,0],torsoRot:[.12,.15,0],handL:[.1,1.2,.38],dirL:[0,1,.05],faceL:[.05,0,1],handR:[-.3,1,.04],dirR:[.05,.85,.5],faceR:[-1,0,0]},Nh=Vp(Mh,wh),Ph=new X({name:`blockHit`,duration:.42,base:Nh,keys:[{t:0},{t:.07,handL:[.12,1.24,.24],torsoRot:[-.12,.2,0],hips:[0,-.12,-.06]},{t:.42,...Mh}],motion:[[0,0],[.12,-.35]]}),Fh=new X({name:`guardBreak`,duration:1.2,base:Nh,keys:[{t:0},{t:.12,handL:[.42,1.35,.05],dirL:[.4,.8,-.3],faceL:[.8,.2,.4],handR:[-.45,1.05,-.05],torsoRot:[-.35,.25,0],headRot:[-.35,0,0],hips:[0,-.08,-.1]},{t:.32,footR:[-.15,.08,-.36],hips:[0,-.14,-.12]},{t:.8},{t:1.2,...Y(wh),...Th}],motion:[[0,0],[.2,-.6]]}),Ih=new X({name:`hurt`,duration:.62,base:wh,keys:[{t:0},{t:.08,torsoRot:[-.4,.15,.1],headRot:[-.4,0,0],hips:[0,-.1,-.1],handR:[-.4,1,.05],handL:[.35,1.05,.1],footR:[-.14,.16,-.2]},{t:.22,torsoRot:[-.18,.1,.05],headRot:[-.15,0,0],hips:[0,-.15,-.12],footR:[-.15,.08,-.32]},{t:.36,torsoRot:[.16,.05,0],hips:[0,-.12,-.05]},{t:.62,...Y(wh),...Th}],motion:[[0,0],[.18,-.7]]}),Lh=new X({name:`knockdown`,duration:1.9,base:wh,keys:[{t:0},{t:.14,torsoRot:[-.7,0,.1],headRot:[-.5,0,0],hips:[0,-.35,-.3],handR:[-.5,.9,-.1],handL:[.45,.95,-.05],footR:[-.15,.25,.35],footL:[.15,.12,.3]},{t:.4,torsoRot:[-1.25,0,.1],hips:[0,-.8,-.45],handR:[-.55,.2,-.5],handL:[.55,.2,-.45],dirL:[0,.3,1],footR:[-.16,.08,.5],footL:[.16,.08,.45]},{t:1.05},{t:1.4,torsoRot:[.6,0,0],hips:[0,-.45,-.1],handR:[-.3,.45,.3],dirR:[0,.5,1],handL:[.3,.5,.3],footR:[-.15,.08,.1],footL:[.15,.08,-.2]},{t:1.9,...Y(wh)}],motion:[[0,0],[.4,-2.2]]}),Rh=new X({name:`heal`,duration:1.3,base:wh,keys:[{t:0},{t:.25,hips:[0,-.16,0],torsoRot:[.32,0,0],headRot:[.35,0,0],handL:[.06,1.18,.24],dirL:[0,1,.2],faceL:[0,.2,1],handR:[-.3,.72,.3],dirR:[.1,-1,.35]},{t:.45,hips:[0,-.12,-.02],torsoRot:[-.06,0,0],headRot:[-.42,0,0],handL:[.05,1.4,.22],dirL:[0,.9,-.35]},{t:.7},{t:.95,hips:[0,-.15,0],torsoRot:[.26,0,0],headRot:[.2,0,0],handL:[.12,1.08,.26],dirL:[0,1,.15]},{t:1.3,...Y(wh)}],events:[[.5,`drink`]]}),zh=new X({name:`death`,duration:2.4,base:wh,hold:!0,keys:[{t:0},{t:.3,torsoRot:[-.45,0,.1],headRot:[-.5,0,0],hips:[0,-.15,-.1]},{t:.9,torsoRot:[.55,0,.1],headRot:[.6,0,0],hips:[0,-.42,.05],handR:[-.35,.45,.35],dirR:[.2,-1,.6],handL:[.32,.5,.2],dirL:[0,.4,1],faceL:[.3,1,0],footR:[-.15,.08,.35],footL:[.15,.08,-.35]},{t:2.4,torsoRot:[.95,0,.2],headRot:[.8,0,0],hips:[0,-.5,.05]}]}),Bh=new X({name:`fall`,duration:.6,base:wh,hold:!0,keys:[{t:0},{t:.25,hips:[0,.02,0],torsoRot:[-.08,0,0],headRot:[.2,0,0],handR:[-.5,1.2,.1],dirR:[-.3,.6,.7],handL:[.48,1.25,.15],dirL:[.3,1,.2],faceL:[.6,0,.8],footR:[-.15,.22,.12],footL:[.15,.3,-.08]},{t:.6,hips:[0,0,0],handR:[-.52,1.28,.05],handL:[.5,1.3,.1],footR:[-.15,.26,.15],footL:[.15,.34,-.1]}]}),Vh=new X({name:`land`,duration:.7,base:wh,keys:[{t:0,hips:[0,-.1,0],footR:[-.16,.08,.1],footL:[.16,.08,-.1]},{t:.1,ease:`out`,hips:[0,-.42,.04],torsoRot:[.6,0,0],headRot:[-.3,0,0],handR:[-.36,.5,.42],dirR:[.1,.3,1],handL:[.3,.35,.4],dirL:[0,1,.2],footR:[-.17,.08,.14],footL:[.17,.08,-.14]},{t:.34,hips:[0,-.36,.03],torsoRot:[.5,0,0]},{t:.7,...Y(wh),...Th}]}),Hh={light:[Eh,Dh,Oh],heavy:kh,roll:Ah,backstep:jh,blockHit:Ph,guardBreak:Fh,hurt:Ih,knockdown:Lh,heal:Rh,death:zh,fall:Bh,land:Vh},Uh=Sh,Wh={footR:[-.13,.08,-.1],footL:[.13,.08,.1]},Gh=new X({name:`runAttack`,duration:.86,base:Uh,keys:[{t:0},{t:.12,handR:[-.4,1.45,-.05],dirR:[-.4,.7,-.6],faceR:[0,1,.2],torsoRot:[.1,-.5,0],hips:[0,-.08,0],footL:[.13,.2,.25],footR:[-.13,.08,-.2]},{t:.26,ease:`in`,handR:[.05,1.05,.7],dirR:[.45,-.25,1],faceR:[0,1,0],torsoRot:[.35,.15,0],hips:[0,-.18,.1],footL:[.14,.08,.5],footR:[-.13,.1,-.3]},{t:.36,ease:`out`,handR:[.38,.8,.3],dirR:[.9,-.4,.2],torsoRot:[.4,.6,0],hipsRot:[0,.25,0]},{t:.6,torsoRot:[.3,.55,0],hips:[0,-.15,.06]},{t:.86,...Y(Uh),...Wh}],events:[[.18,`swing`],[.19,`hitOn`],[.36,`hitOff`],[.56,`chain`]],motion:[[0,0],[.3,1.9],[.5,2.2]]}),Kh=new X({name:`rollAttack`,duration:.7,base:Uh,keys:[{t:0,hips:[0,-.22,.03],torsoRot:[.4,0,0],handR:[-.32,.7,.3],dirR:[.2,.2,1]},{t:.1,handR:[.2,.6,.35],dirR:[.6,-.5,.6],faceR:[0,-1,0],torsoRot:[.35,.4,0],hips:[0,-.2,.04]},{t:.22,ease:`in`,handR:[-.2,1.5,.55],dirR:[-.4,.75,.5],faceR:[0,-1,.2],torsoRot:[-.1,-.35,0],hips:[0,-.05,.06],footL:[.14,.08,.38],footR:[-.13,.08,-.22]},{t:.34,ease:`out`,handR:[-.35,1.6,.2],dirR:[-.5,.8,-.2],torsoRot:[-.15,-.5,0]},{t:.5},{t:.7,...Y(Uh),...Wh}],events:[[.13,`swing`],[.14,`hitOn`],[.3,`hitOff`],[.48,`chain`]],motion:[[0,0],[.25,.9]]}),qh=new X({name:`stepAttack`,duration:.72,base:Uh,keys:[{t:0},{t:.1,handR:[-.22,1.1,-.1],dirR:[0,.05,1],faceR:[-1,0,0],torsoRot:[-.05,-.3,0],hips:[0,-.12,-.05],footR:[-.14,.08,-.25]},{t:.2,ease:`in`,handR:[-.08,1.15,.85],dirR:[.05,0,1],torsoRot:[.25,.1,0],hips:[0,-.16,.12],footL:[.14,.08,.5],footR:[-.13,.08,-.3]},{t:.36},{t:.72,...Y(Uh),...Wh}],events:[[.12,`swing`],[.13,`hitOn`],[.28,`hitOff`],[.46,`chain`]],motion:[[.04,0],[.24,1.1]]}),Jh=new X({name:`parry`,duration:.62,base:Uh,keys:[{t:0},{t:.05,handL:[.05,1.15,.4],dirL:[-.3,1,.1],faceL:[-.4,0,1],torsoRot:[.1,-.25,0]},{t:.16,ease:`out`,handL:[.5,1.1,.35],dirL:[.5,.9,0],faceL:[.9,0,.4],torsoRot:[.05,.35,0],hips:[0,-.1,0]},{t:.3},{t:.62,...Y(Uh)}]}),Yh=new X({name:`riposte`,duration:1.6,base:Uh,keys:[{t:0},{t:.18,handR:[-.25,1.25,-.05],dirR:[0,.1,1],faceR:[-1,0,0],torsoRot:[-.05,-.35,0],hips:[0,-.08,-.05],footR:[-.14,.08,-.25]},{t:.36,ease:`in`,handR:[-.05,1.2,.62],dirR:[0,-.05,1],torsoRot:[.25,.1,0],hips:[0,-.2,.12],footL:[.14,.08,.45],footR:[-.14,.08,-.3]},{t:.9,handR:[-.05,1.18,.58],torsoRot:[.3,.12,0]},{t:1.15,ease:`inout`,handR:[-.3,1,.15],dirR:[.1,.3,1],torsoRot:[.05,-.15,0],hips:[0,-.1,-.02]},{t:1.6,...Y(Uh),...Wh}],events:[[.28,`swing`],[.38,`stab`],[1.1,`pull`]],motion:[[0,0],[.36,.35],[1.2,.2]]}),Xh=new X({name:`backstab`,duration:1.6,base:Uh,keys:[{t:0},{t:.2,handR:[-.22,1,-.05],dirR:[0,.4,1],faceR:[-1,0,0],torsoRot:[0,-.3,0],hips:[0,-.12,-.04],footR:[-.14,.08,-.2]},{t:.4,ease:`in`,handR:[-.05,1.05,.55],dirR:[0,.45,1],torsoRot:[.2,.05,0],hips:[0,-.2,.1],footL:[.14,.08,.4]},{t:.95,handR:[-.05,1.35,.55],dirR:[0,.7,.7],torsoRot:[0,.05,0],hips:[0,-.08,.08]},{t:1.2,handR:[-.28,.95,.2],dirR:[.1,.4,1],torsoRot:[.1,-.1,0]},{t:1.6,...Y(Uh),...Wh}],events:[[.3,`swing`],[.42,`stab`],[1.1,`pull`]],motion:[[0,0],[.4,.25],[1.4,.1]]}),Zh=new X({name:`plunge`,duration:.24,base:Uh,hold:!0,keys:[{t:0},{t:.24,handR:[-.05,1.45,.25],dirR:[0,-1,.1],faceR:[-1,0,0],handL:[.25,1.2,.15],torsoRot:[-.1,0,0],footR:[-.15,.25,.1],footL:[.15,.35,-.05]}]}),Qh=new X({name:`plungeLand`,duration:.95,base:Uh,keys:[{t:0,hips:[0,-.1,0],handR:[-.05,1.2,.3],dirR:[0,-1,.1],faceR:[-1,0,0]},{t:.08,ease:`out`,hips:[0,-.45,.05],torsoRot:[.65,0,0],handR:[-.05,.55,.45],dirR:[0,-1,.15],footR:[-.17,.08,.12],footL:[.17,.08,-.15]},{t:.45},{t:.95,...Y(Uh),...Wh}],events:[[.04,`impact`]]}),$h=new X({name:`deflect`,duration:.6,base:Uh,keys:[{t:0},{t:.08,handR:[-.45,1.4,-.05],dirR:[-.3,.8,-.5],torsoRot:[-.25,-.3,0],headRot:[-.2,0,0],hips:[0,-.08,-.08]},{t:.6,...Y(Uh)}],motion:[[0,0],[.15,-.35]]});function eg({name:e,torsoRot:t,hips:n,foot:r,push:i}){let[a,o]=r;return new X({name:e,duration:.6,base:Uh,keys:[{t:0},{t:.08,torsoRot:t,headRot:[t[0],0,0],hips:n,[a]:o},{t:.24,torsoRot:t.map(e=>e*.45),hips:n.map(e=>e*.8)},{t:.6,...Y(Uh),...Wh}],motion:[[0,0],[.2,i]]})}var tg=eg({name:`hurtBack`,torsoRot:[.5,0,0],hips:[0,-.12,.12],foot:[`footL`,[.13,.08,.38]],push:.6}),ng=eg({name:`hurtLeft`,torsoRot:[-.15,-.45,.25],hips:[-.08,-.12,0],foot:[`footR`,[-.24,.08,-.05]],push:-.2}),rg=eg({name:`hurtRight`,torsoRot:[-.15,.45,-.25],hips:[.08,-.12,0],foot:[`footL`,[.24,.08,.05]],push:-.2}),ig={hips:[0,-.46,-.02],torsoRot:[.22,0,0],headRot:[.4,0,0],handR:[-.08,.86,.42],dirR:[0,-1,.1],faceR:[-1,0,0],handL:[.06,.9,.4],dirL:[0,1,.1],faceL:[0,0,1],footR:[-.14,.12,-.38],footL:[.14,.08,.3]},ag=new X({name:`rest`,duration:1,base:Uh,hold:!0,keys:[{t:0},{t:.45,hips:[0,-.3,0],torsoRot:[.3,0,0],footL:[.14,.12,.25]},{t:1,...ig}]}),og=new X({name:`rise`,duration:.9,base:Vp(ig,Uh),keys:[{t:0},{t:.4,hips:[0,-.22,0],torsoRot:[.3,0,0],handR:[-.25,.9,.3],dirR:[0,.3,1],footR:[-.14,.1,-.15]},{t:.9,...Y(Uh),...Wh}]}),sg=new X({name:`pickup`,duration:.85,base:Uh,keys:[{t:0},{t:.3,hips:[0,-.35,-.05],torsoRot:[.75,0,0],headRot:[.2,0,0],handL:[.12,.25,.5],dirL:[0,.2,1],footL:[.13,.08,.25],footR:[-.13,.08,-.15]},{t:.45},{t:.85,...Y(Uh),...Wh}]}),cg={hips:[0,.32,.04],torsoRot:[-.22,0,0],headRot:[-.45,0,0],handR:[-.12,1.42,.2],dirR:[-.3,-.9,.2],faceR:[-1,0,0],handL:[.1,1.48,.22],dirL:[0,1,.3],faceL:[-.3,0,1],footR:[-.12,.42,.06],footL:[.12,.36,-.08]},lg=new X({name:`grabbed`,duration:1.6,base:Uh,hold:!0,keys:[{t:0},{t:.2,...cg},{t:.5,footR:[-.12,.34,-.1],footL:[.12,.44,.1],torsoRot:[-.28,.1,0]},{t:.85,footR:[-.12,.44,.1],footL:[.12,.34,-.1],torsoRot:[-.2,-.1,0]},{t:1.2,footR:[-.12,.36,-.04],footL:[.12,.42,.06],torsoRot:[-.3,.05,.05]},{t:1.6,...cg}]}),ug=Vp({torsoRot:[.12,.05,0],headRot:[.05,0,0],handL:[.16,1.28,.52],dirL:[0,1,.35],faceL:[0,.2,1]},Uh),dg={runAttack:Gh,rollAttack:Kh,stepAttack:qh,parry:Jh,riposte:Yh,backstab:Xh,plunge:Zh,plungeLand:Qh,deflect:$h,hurtBack:tg,hurtLeft:ng,hurtRight:rg,rest:ag,rise:og,pickup:sg,grabbed:lg},fg=new H,pg=new H,mg=new H,hg=new H,gg=new H;function _g(e,t,n,r){fg.subVectors(t,e),pg.subVectors(r,n),mg.subVectors(e,n);let i=fg.dot(fg),a=pg.dot(pg),o=pg.dot(mg),s,c;if(i<1e-9&&a<1e-9)return e.distanceTo(n);if(i<1e-9)s=0,c=B.clamp(o/a,0,1);else{let e=fg.dot(mg);if(a<1e-9)c=0,s=B.clamp(-e/i,0,1);else{let t=fg.dot(pg),n=i*a-t*t;s=n>1e-9?B.clamp((t*o-e*a)/n,0,1):0,c=(t*s+o)/a,c<0?(c=0,s=B.clamp(-e/i,0,1)):c>1&&(c=1,s=B.clamp((t-e)/i,0,1))}}return hg.copy(e).addScaledVector(fg,s),gg.copy(n).addScaledVector(pg,c),hg.distanceTo(gg)}function vg(e){return e.copy(hg)}var yg=class{constructor(e){this.rig=e,this.base=new H,this.tip=new H,this.prevBase=new H,this.prevTip=new H,this.a=new H,this.b=new H,this.dir=new H,this.prevDir=new H,this.active=!1,this.hasHit=!1,this.fresh=!0}start(){this.active=!0,this.hasHit=!1,this.fresh=!0}stop(){this.active=!1}track(){this.prevBase.copy(this.base),this.prevTip.copy(this.tip),this.rig.blade(this.base,this.tip),this.fresh&&=(this.prevBase.copy(this.base),this.prevTip.copy(this.tip),!1)}test(e,t,n,r){if(!this.active||this.hasHit)return!1;let i=this.base.distanceTo(this.tip);this.dir.subVectors(this.tip,this.base).normalize(),this.prevDir.subVectors(this.prevTip,this.prevBase).normalize();for(let a=0;a<=6;a+=1){let o=a/6;if(this.a.lerpVectors(this.prevBase,this.base,o),this.b.lerpVectors(this.prevDir,this.dir,o),this.b.lengthSq()<1e-6&&this.b.copy(this.dir),this.b.normalize().multiplyScalar(i).add(this.a),_g(this.a,this.b,e,t)<n)return vg(r),this.hasHit=!0,!0}return!1}},bg=.36,xg={walk:3.3,lock:2.7,run:5.9,block:1.5,heal:.9},Sg=12,Cg={normal:11,block:22},wg=7,Tg=1.55,Eg={parried:.3,blocked:.5,guardBreak:1.3,hit:1.1,knockdown:1.6},Dg=.4,Og=2.5,kg=.5,Ag=50,jg=.6,Mg=.35,Ng=15,Pg={light:14,heavy:30,roll:20,backstep:12,parry:10,runAttack:18,rollAttack:14,stepAttack:14},Fg={roll:[.03,.42],backstep:[.02,.25],knockdown:[0,1.6],riposte:[0,1.6],backstab:[0,1.6],plungeLand:[0,.5],rest:[0,1/0],rise:[0,.9],grabbed:[0,1/0]},Ig={light:[52,48,66],heavy:120,runAttack:64,rollAttack:50,stepAttack:56,riposte:240,backstab:200,plunge:190},Lg={light:[1,1,2],heavy:4,runAttack:2,rollAttack:1,stepAttack:2},Rg={roll:`rollAttack`,backstep:`stepAttack`},zg=[.04,.24],Bg=.8,Vg=1.4,Hg={damage:.6,poise:2},Ug={riposte:1.05,backstab:.95},Wg=16,Gg=1.5,Kg=45,qg=Math.cos(B.degToRad(75)),Jg=1.35,Yg=26,Xg=24,Zg=.6,Qg=2.2,$g=-30,e_=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),t_=class{constructor(e,t,n,r,i){this.rig=e,this.arena=t,this.input=n,this.view=r,this.fx=i,this.animator=new $m,this.gait=new vm({stride:.6,lift:.12,width:.13}),this.sweep=new yg(e),this.pos=new H,this.vel=new H,this.desired=new H,this.basePose=new Float32Array(Sh.length),this.stanceMix=new Float32Array(Sh.length),this.tmp=new H,this.accel=new H,this.localVel=new H,this.forceTo=new H,this.maxHp=100,this.maxStamina=100,this.maxFlasks=4,this.damageMult=1,this.safePos=new H,this.foes=null,this.body=new xh({eye:Tg}),this.lookAt=new H,this.lockTarget=null,this.reset(new H(0,0,12),Math.PI)}reset(e,t){this.body?.reset(),this.pos.copy(e),this.safePos.copy(e),this.facing=t,this.vel.set(0,0,0),this.hp=this.maxHp,this.shownHp=this.maxHp,this.stamina=this.maxStamina,this.staminaDelay=0,this.flasks=this.maxFlasks,this.airborne=!1,this.vy=0,this.fallFrom=0,this.forced=null,this.action=null,this.combo=0,this.comboOpen=!1,this.invulnerable=0,this.locked=!1,this.blocking=0,this.running=!1,this.healQueued=0,this.dead=!1,this.rig.setSpin(0),this.sweep.stop(),this.animator.stop(0),this.animator.update(0,Sh),this.stanceMix.set(Sh)}get alive(){return!this.dead}setStats({maxHp:e,maxStamina:t,maxFlasks:n,damageMult:r}){this.maxHp=e,this.maxStamina=t,this.maxFlasks=n,this.damageMult=r,this.hp=Math.min(this.hp,e),this.stamina=Math.min(this.stamina,t)}refill(){this.hp=this.maxHp,this.shownHp=this.maxHp,this.stamina=this.maxStamina,this.flasks=this.maxFlasks}forceWalk(e,t,n){this.forceTo.copy(e),this.forced={speed:t,done:n},this.locked=!1}get busy(){return this.action!==null}get forward(){return this.tmp.set(Math.sin(this.facing),0,Math.cos(this.facing))}get untouchable(){if(this.dead||this.invulnerable>0)return!0;let e=this.action&&Fg[this.action.name];return!!(e&&this.animator.time>=e[0]&&this.animator.time<=e[1])}spend(e){this.stamina-=e,this.staminaDelay=jg}start(e,t,n={}){this.action={name:e,clip:t,steer:!0,...n},this.comboOpen=!1,this.lastTravel=t.travel(0),this.animator.play(t,{fade:e===`roll`?.07:.12})}moveInput(){let[e,t]=this.input.move(),n=this.view.forward;return{x:-n.z*e+n.x*t,z:n.x*e+n.z*t,amount:Math.hypot(e,t)}}tryActions(e){let{input:t}=this;if(t.take(`lock`)&&this.toggleLock(e),this.flasks>0&&!this.comboOpen&&t.take(`heal`))return this.start(`heal`,Hh.heal),!0;if(this.stamina<=0)return!1;if(t.take(`parry`))return this.spend(Pg.parry),this.start(`parry`,dg.parry,{steer:!1}),!0;if(t.take(`roll`)){let e=this.moveInput();return e.amount>.1?(this.facing=Math.atan2(e.x,e.z),this.spend(Pg.roll),this.start(`roll`,Hh.roll,{steer:!1}),this.fx.sound.roll()):(this.spend(Pg.backstep),this.start(`backstep`,Hh.backstep,{steer:!1})),!0}if(t.take(`light`)){let e=this.foes?.findCritical(this);if(e)return this.startCritical(e),!0;let t=this.comboOpen?Rg[this.action?.name]:this.running?`runAttack`:null;if(t)return this.combo=0,this.spend(Pg[t]),this.start(t,dg[t],{damage:Ig[t],poise:Lg[t]}),!0;let n=this.comboOpen?(this.combo+1)%3:0;return this.combo=n,this.spend(Pg.light),this.start(`light`,Hh.light[n],{damage:Ig.light[n],poise:Lg.light[n]}),!0}return t.take(`heavy`)?(this.spend(Pg.heavy),this.start(`heavy`,Hh.heavy,{damage:Ig.heavy,poise:Lg.heavy,heavy:!0}),!0):!1}startCritical({enemy:e,kind:t}){let n=e.pos.x-this.pos.x,r=e.pos.z-this.pos.z;this.facing=Math.atan2(n,r);let i=e.type.critReach?.[t]??Ug[t],a=new H(e.pos.x-Math.sin(this.facing)*i,0,e.pos.z-Math.cos(this.facing)*i);this.combo=0,this.start(t,dg[t],{steer:!1,victim:e,align:a,damage:0}),this.foes.seize(e,t,t===`backstab`?this.facing:this.facing+Math.PI)}startPlunge(){this.action={name:`plunge`,clip:dg.plunge,steer:!1},this.comboOpen=!1,this.animator.play(dg.plunge,{fade:.08}),this.fx.sound.swing(!0)}deflect(){this.dead||this.action?.heavy||!this.action?.damage||(this.sweep.stop(),this.fx.trail.setActive(!1),this.start(`deflect`,dg.deflect,{steer:!1}))}playRest(){this.forced=null,this.locked=!1,this.vel.set(0,0,0),this.sweep.stop(),this.start(`rest`,dg.rest,{steer:!1})}standUp(){this.action?.name===`rest`&&this.start(`rise`,dg.rise,{steer:!1})}playPickup(){this.dead||(this.vel.set(0,0,0),this.start(`pickup`,dg.pickup,{steer:!1}))}updateCharge(e){let{action:t}=this;if(!t?.charging||(t.chargeT+=e,t.chargeT>=Bg&&!t.full&&(t.full=!0,this.fx.onChargeFull?.(this)),this.input.heavyHeld&&!this.dead&&t.chargeT<Vg))return;let n=Math.min(1,t.chargeT/Bg);t.charging=!1,t.damage=Ig.heavy*(1+Hg.damage*n),t.poise=Lg.heavy+Hg.poise*n,this.animator.speed=1}toggleLock(e){this.locked=!this.locked&&!!e?.targetable&&e.pos.distanceTo(this.pos)<Yg}update(e,t){this.locked&&!t?.targetable&&(this.locked=!1),this.lockTarget=this.locked?t:null,this.invulnerable-=e,this.dead||this.forced||this.airborne||(!this.action||this.comboOpen&&this.action.name!==`heal`?this.tryActions(t):this.input.take(`lock`)&&this.toggleLock(t)),this.airborne&&!this.dead&&!this.action&&this.input.take(`light`)&&this.startPlunge(),this.updateCharge(e),this.updateMovement(e,t),this.updateStamina(e),this.updatePose(e),this.updateHeal(e)}updateMovement(e,t){let n=t?Math.atan2(t.pos.x-this.pos.x,t.pos.z-this.pos.z):this.facing,r=this.desired.set(0,0,0);if(this.running=!1,this.blocking=0,this.airborne)r.copy(this.vel);else if(this.forced)this.updateForced(e,r);else if(this.action)this.applyRootMotion(e,n);else if(!this.dead){let t=this.moveInput(),i=this.input.blockHeld&&this.stamina>0;this.running=this.input.running&&t.amount>.1&&this.stamina>0&&!i;let a=i?xg.block:this.running?xg.run:this.locked?xg.lock:xg.walk;r.set(t.x,0,t.z).multiplyScalar(a),this.blocking=+!!i;let o=this.facing;this.locked&&!this.running?o=n:t.amount>.1&&(o=Math.atan2(t.x,t.z)),this.facing+=e_(this.facing,o)*(1-Math.exp(-e*Sg)),this.running&&this.spend(Ng*e)}let i=1-Math.exp(-e*(r.lengthSq()>this.vel.lengthSq()?10:14));this.accel.copy(this.vel),this.vel.lerp(r,i),this.accel.sub(this.vel).multiplyScalar(-1/Math.max(e,.001)),this.pos.addScaledVector(this.vel,e),this.arena.resolve(this.pos,bg),this.updateHeight(e)}updateForced(e,t){let n=this.forceTo.x-this.pos.x,r=this.forceTo.z-this.pos.z,i=Math.hypot(n,r);if(i<.12){let{done:e}=this.forced;this.forced=null,e?.()}else t.set(n/i,0,r/i).multiplyScalar(this.forced.speed),this.facing+=e_(this.facing,Math.atan2(n,r))*(1-Math.exp(-e*Sg))}updateHeight(e){let t=this.arena.groundHeight(this.pos.x,this.pos.z);if(this.airborne){if(this.vy-=Xg*e,this.pos.y+=this.vy*e,this.pos.y>t){this.pos.y<$g&&!this.dead&&this.fallToDeath();return}this.pos.y=t,this.airborne=!1,this.vel.multiplyScalar(.2),this.onLand(this.fallFrom-t)}else t<this.pos.y-Zg&&!this.dead?(this.airborne=!0,this.vy=0,this.fallFrom=this.pos.y,this.sweep.stop(),this.fx.trail.setActive(!1),this.action&&this.action.name!==`death`&&(this.action=null),this.animator.play(Hh.fall,{fade:.15})):(this.pos.y+=(t-this.pos.y)*(1-Math.exp(-e*18)),this.dead||this.safePos.copy(this.pos))}onLand(e){this.fx.onLand?.(e),e>Dg&&this.body.thump(e/Og),this.dead||(this.action?.name===`plunge`?(this.start(`plungeLand`,dg.plungeLand,{steer:!1}),this.foes?.plunge(this.pos,Gg,Ig.plunge*this.damageMult)):this.action||(e>Qg?this.start(`land`,Hh.land,{steer:!1}):this.animator.stop(.12)))}fallToDeath(){this.hp=0,this.checkDeath(),this.fx.onFallDeath?.()}applyRootMotion(e,t){let{action:n,animator:r}=this,i=r.time,a=n.clip.travel(i),o=a-this.lastTravel;if(this.lastTravel=a,n.steer&&!this.sweep.active&&i<.3){let n=this.moveInput(),r=this.locked?t:n.amount>.1?Math.atan2(n.x,n.z):this.facing;this.facing+=e_(this.facing,r)*(1-Math.exp(-e*wg))}let s=this.forward;if(this.pos.addScaledVector(s,o*this.rig.scale),n.align&&i<.3){let t=1-Math.exp(-e*Wg);this.pos.x+=(n.align.x-this.pos.x)*t,this.pos.z+=(n.align.z-this.pos.z)*t}if(n.name===`heal`){let t=this.moveInput();this.pos.x+=t.x*xg.heal*e,this.pos.z+=t.z*xg.heal*e}}lookTargetPoint(){let e=this.lockTarget;return e?.pos?this.lookAt.set(e.pos.x,e.pos.y+Tg*(e.rig?.scale??1),e.pos.z):null}updateStamina(e){if(this.staminaDelay-=e,this.staminaDelay>0||this.action?.name===`roll`)return;let t=Ag*(this.blocking?Mg:1);this.stamina=Math.min(this.maxStamina,this.stamina+t*e)}updatePose(e){let t=this.localVel.copy(this.vel).applyAxisAngle(jn.DEFAULT_UP,-this.facing),n=this.forced?ug:this.running?Ch:this.blocking?Nh:Sh,r=this.blocking?Cg.block:Cg.normal;Gp(this.stanceMix,this.stanceMix,n,1-Math.exp(-e*r)),Wp(this.stanceMix),this.gait.apply(this.basePose,this.stanceMix,e,t.x,t.z,()=>{this.action||this.fx.sound.step(!1)}),this.animator.update(e,this.basePose).forEach(e=>this.onEvent(e));let{rig:i}=this;if(i.root.position.copy(this.pos),i.root.rotation.y=this.facing,this.action?.name===`roll`){let e=B.clamp((this.animator.time-.06)/.42,0,1);i.setSpin(Math.PI*2*e*e*(3-2*e))}else i.setSpin(0);i.applyPose(this.body.apply(e,this.animator.out,this.basePose,{pos:this.pos,facing:this.facing,accel:this.accel,clip:this.animator.clip,look:this.lookTargetPoint(),calm:this.dead||this.action?.name===`roll`||!!this.action?.victim}));let a=this.accel.applyAxisAngle(jn.DEFAULT_UP,-this.facing);i.cape.update(e,a,t),i.root.updateMatrixWorld(!0),this.sweep.track()}onEvent(e){let{action:t}=this;if(t){if(e===`swing`&&this.fx.sound.swing(!!t.heavy),e===`hitOn`&&(this.swingId=(this.swingId??0)+1,this.sweep.start(),this.fx.trail.setActive(!0)),e===`hitOff`&&(this.sweep.stop(),this.fx.trail.setActive(!1)),e===`chain`&&(this.comboOpen=!0),e===`charge`&&this.input.heavyHeld&&(t.charging=!0,t.chargeT=0,this.animator.speed=0),e===`stab`&&t.victim){let e=t.name;this.foes?.critical(t.victim,e,Ig[e]*this.damageMult)}e===`impact`&&(this.fx.onHeavyImpact?.(),this.body.thump(kg)),e===`drink`&&(this.healQueued=Kg),e===`end`&&!t.clip.hold&&this.finishAction()}}finishAction(){this.sweep.stop(),this.fx.trail.setActive(!1),this.dead||(this.action=null,this.comboOpen=!1)}updateHeal(e){this.healQueued>0&&(this.flasks>0&&this.action?.name===`heal`&&(--this.flasks,this.fx.onHeal?.(),this.hp=Math.min(this.maxHp,this.hp+this.healQueued)),this.healQueued=0),this.shownHp+=(this.hp-this.shownHp)*(1-Math.exp(-e*6))}receive(e){if(this.untouchable)return`ignored`;if(e.chip)return this.hp-=e.damage,this.checkDeath()??`chip`;let t=e.from.x-this.pos.x,n=e.from.z-this.pos.z,r=Math.hypot(t,n)||1,i=(Math.sin(this.facing)*t+Math.cos(this.facing)*n)/r;if(this.action?.name===`parry`&&e.parryable&&i>.1){let e=this.animator.time;if(e>=zg[0]&&e<=zg[1])return this.comboOpen=!0,this.body.hitFrom(t,n,Eg.parried),`parried`}if((this.blocking||this.action?.name===`blockHit`)&&e.blockable&&i>qg)return this.spend(e.damage*Jg),this.body.hitFrom(t,n,this.stamina>=0?Eg.blocked:Eg.guardBreak),this.stamina>=0?(this.hp-=e.damage*.1,this.start(`blockHit`,Hh.blockHit,{steer:!1}),this.checkDeath()??`blocked`):(this.stamina=0,this.hp-=e.damage*.6,this.start(`guardBreak`,Hh.guardBreak,{steer:!1}),this.checkDeath()??`guardBreak`);this.hp-=e.damage,this.body.hitFrom(t,n,e.knockdown?Eg.knockdown:Eg.hit),this.sweep.stop(),this.fx.trail.setActive(!1),this.animator.speed=1;let a=(Math.cos(this.facing)*t-Math.sin(this.facing)*n)/r;return(e.knockdown||i>.3)&&(this.facing=Math.atan2(t,n)),this.checkDeath()||(e.knockdown?(this.start(`knockdown`,Hh.knockdown,{steer:!1}),`down`):(this.invulnerable=.35,this.start(`hurt`,this.hurtClip(i,a),{steer:!1}),`hurt`))}seize(e){return!this.dead&&(this.sweep.stop(),this.fx.trail.setActive(!1),this.animator.speed=1,this.facing=Math.atan2(e.x-this.pos.x,e.z-this.pos.z),this.start(`grabbed`,dg.grabbed,{steer:!1}),!0)}get grabbed(){return this.action?.name===`grabbed`}drain(e){return this.dead?null:(this.hp-=e,this.checkDeath())}release(){!this.dead&&this.grabbed&&this.start(`knockdown`,Hh.knockdown,{steer:!1})}hurtClip(e,t){return e>.3||this.airborne?Hh.hurt:e<-.4?dg.hurtBack:t>0?dg.hurtLeft:dg.hurtRight}checkDeath(){return this.hp>0?null:(this.hp=0,this.dead=!0,this.locked=!1,this.forced=null,this.start(`death`,Hh.death,{steer:!1}),`dead`)}capsule(e,t){return e.set(this.pos.x,this.pos.y+.25,this.pos.z),t.set(this.pos.x,this.pos.y+1.6,this.pos.z),.34}},n_=Vp({hips:[0,-.07,0],hipsRot:[0,.18,0],torsoRot:[.1,-.15,0],headRot:[-.05,.1,0],handR:[-.12,1,.36],dirR:[.3,.6,.75],faceR:[-.9,.3,.3],footR:[-.17,.08,-.16],footL:[.17,.08,.16],poleR:[-.6,-.3,-.7],poleL:[.7,-.5,-.4]}),r_=n_,i_=Y(r_),a_=.17,o_={footR:[-.17,.08,-.16],footL:[.17,.08,.16]};function s_(e){for(let t=0;t<3;t+=1)e[J.handL+t]=e[J.handR+t]-e[J.dirR+t]*a_,e[J.dirL+t]=e[J.dirR+t],e[J.faceL+t]=e[J.faceR+t];return e}var c_=Vp({hips:[0,-.46,.05],hipsRot:[0,0,0],torsoRot:[.32,0,0],headRot:[.45,0,0],handR:[0,1.02,.5],dirR:[0,-1,.04],faceR:[-1,0,0],footR:[-.17,.08,.38],footL:[.17,.08,-.5]},r_),l_=new X({name:`overhead`,duration:2.05,base:r_,keys:[{t:0},{t:.82,handR:[-.06,1.92,-.14],dirR:[0,.4,-1],faceR:[-1,0,0],torsoRot:[-.28,-.05,0],hipsRot:[0,0,0],hips:[0,-.02,-.06],headRot:[-.15,0,0]},{t:.98,handR:[-.06,1.98,-.2],dirR:[0,.3,-1],footL:[.17,.16,.22],hips:[0,0,-.08]},{t:1.16,ease:`in`,handR:[0,1.08,.66],dirR:[0,-.3,1],torsoRot:[.48,0,0],hips:[0,-.26,.12],headRot:[.1,0,0],footL:[.18,.08,.5],footR:[-.17,.08,-.3]},{t:1.27,ease:`out`,handR:[0,.78,.62],dirR:[0,-.85,.5],torsoRot:[.55,0,0]},{t:1.6,hips:[0,-.3,.12],torsoRot:[.58,0,0],headRot:[.18,0,0]},{t:1.85,hips:[0,-.16,.04],torsoRot:[.3,-.05,0],footL:[.17,.14,.3]},{t:2.05,...i_,...o_}],events:[[.3,`growl`],[1.03,`swing`],[1.04,`hitOn`],[1.27,`impact`],[1.3,`hitOff`]],motion:[[.7,0],[1.18,.95]]}),u_=new X({name:`sweep`,duration:1.85,base:r_,keys:[{t:0},{t:.7,handR:[-.58,1.02,-.08],dirR:[-.7,-.08,-.65],faceR:[0,1,.1],torsoRot:[.12,-.95,0],hipsRot:[0,-.3,0],hips:[0,-.16,-.06],footR:[-.18,.08,-.26],footL:[.17,.14,.18]},{t:.93,ease:`in`,handR:[0,.8,.62],dirR:[.15,-.3,1],faceR:[0,1,.3],torsoRot:[.32,0,0],hipsRot:[0,0,0],hips:[0,-.26,.06],footL:[.2,.08,.46]},{t:1.1,ease:`out`,handR:[.56,.76,.14],dirR:[.9,-.3,-.35],torsoRot:[.25,.95,0],hipsRot:[0,.3,0]},{t:1.45,handR:[.6,.8,.04],torsoRot:[.22,1.02,0],hipsRot:[0,.32,0],hips:[0,-.22,.04]},{t:1.68,footL:[.17,.14,.3]},{t:1.85,...i_,...o_}],events:[[.82,`swing`],[.84,`hitOn`],[1.12,`hitOff`],[1.2,`chain`]],motion:[[.6,0],[1,.8]]}),d_={overhead:l_,sweep:u_,backhand:new X({name:`backhand`,duration:1.55,base:u_.keys[3].pose,keys:[{t:0},{t:.32,handR:[.62,1.05,-.04],dirR:[.7,.02,-.6],faceR:[0,-1,.1],torsoRot:[.12,1,0]},{t:.52,ease:`in`,handR:[0,.82,.62],dirR:[-.15,-.28,1],faceR:[0,-1,.3],torsoRot:[.3,0,0],hipsRot:[0,0,0],hips:[0,-.24,.05],footR:[-.2,.08,.06]},{t:.68,ease:`out`,handR:[-.56,.78,.14],dirR:[-.9,-.3,-.35],torsoRot:[.25,-.95,0],hipsRot:[0,-.3,0]},{t:1.1,handR:[-.6,.8,.04],torsoRot:[.22,-1.02,0],hips:[0,-.22,.03]},{t:1.35,footR:[-.17,.14,-.06]},{t:1.55,...i_,...o_}],events:[[.42,`swing`],[.43,`hitOn`],[.7,`hitOff`],[.8,`chain`]],motion:[[.25,0],[.6,.9]]}),thrust:new X({name:`thrust`,duration:2,base:r_,keys:[{t:0},{t:.72,handR:[-.32,.98,-.28],dirR:[.05,-.12,1],faceR:[-1,0,0],torsoRot:[.05,-.55,0],hipsRot:[0,-.25,0],hips:[0,-.2,-.1],footR:[-.2,.08,-.42],footL:[.18,.08,.3]},{t:.98,ease:`in`,handR:[-.06,.96,.8],dirR:[0,-.22,1],torsoRot:[.32,.18,0],hipsRot:[0,.1,0],hips:[0,-.28,.15],footR:[-.2,.08,-.5],footL:[.18,.08,.55]},{t:1.32},{t:1.62,handR:[-.2,.96,.46],torsoRot:[.2,-.1,0],hips:[0,-.24,.08],footL:[.18,.13,.4]},{t:2,...i_,...o_}],events:[[.25,`growl`],[.8,`swing`],[.82,`hitOn`],[1.2,`hitOff`]],motion:[[.74,0],[1.08,4.1]]}),leap:new X({name:`leap`,duration:2.55,base:r_,keys:[{t:0},{t:.5,hips:[0,-.34,-.05],torsoRot:[.4,0,0],handR:[-.06,1.8,-.06],dirR:[0,.6,-.8],faceR:[-1,0,0],footR:[-.18,.08,-.12],footL:[.18,.08,.12]},{t:.8,hips:[0,-.05,0],torsoRot:[-.25,0,0],handR:[-.06,2,-.2],dirR:[0,.3,-1],footR:[-.16,.3,-.2],footL:[.16,.24,.1]},{t:1.25,handR:[-.06,2,-.25]},{t:1.42,ease:`in`,handR:[0,.8,.66],dirR:[0,-.85,.5],torsoRot:[.6,0,0],hips:[0,-.4,.12],footR:[-.2,.08,-.2],footL:[.2,.08,.25]},{t:2},{t:2.55,...i_,footR:[-.17,.08,-.16],footL:[.17,.08,.16]}],events:[[.55,`jump`],[1.3,`swing`],[1.32,`hitOn`],[1.42,`quake`],[1.5,`hitOff`]],motion:[[.55,0],[1.4,1]]}),invoke:new X({name:`invoke`,duration:2.6,base:r_,keys:[{t:0},{t:.65,handR:[-.04,2.15,.1],dirR:[0,1,.06],faceR:[-1,0,0],torsoRot:[-.3,0,0],headRot:[-.45,0,0],hips:[0,-.05,0]},{t:1.9},{t:2.6,...i_}],events:[[.2,`growl`],[.7,`spears`]]}),roar:new X({name:`roar`,duration:2.7,base:r_,keys:[{t:0},{t:.5,...Y(c_),footR:[-.17,.08,.38],footL:[.17,.08,-.5]},{t:1.05,ease:`in`,hips:[0,-.04,0],torsoRot:[-.42,0,0],headRot:[-.55,0,0],handR:[-.5,1.45,.3],dirR:[-.5,.8,.3],footR:[-.22,.08,-.1],footL:[.22,.08,.1]},{t:2},{t:2.7,...i_,footR:[-.17,.08,-.16],footL:[.17,.08,.16]}],events:[[1,`burst`]]}),rise:new X({name:`rise`,duration:2.4,base:c_,keys:[{t:0},{t:.9,hips:[0,-.3,0],headRot:[0,0,0]},{t:1.6,...i_,handR:[-.05,1.45,.4],dirR:[.1,.95,.2],footR:[-.17,.08,-.16],footL:[.17,.08,.16]},{t:2.4,...i_}],events:[[.3,`growl`],[1.6,`ready`]]}),stagger:new X({name:`stagger`,duration:2.2,base:r_,keys:[{t:0},{t:.18,torsoRot:[-.45,.2,.15],headRot:[-.4,0,0],hips:[0,-.2,-.15],handR:[-.5,.85,.2],dirR:[-.2,-.6,.7]},{t:.6,torsoRot:[.5,0,.1],hips:[0,-.42,0],handR:[-.2,.7,.45],dirR:[0,-1,.2],footR:[-.2,.08,.32],footL:[.18,.08,-.4]},{t:1.7},{t:2.2,...i_,footR:[-.17,.08,-.16],footL:[.17,.08,.16]}],motion:[[0,0],[.25,-.35]]}),death:new X({name:`death`,duration:3.2,base:r_,hold:!0,keys:[{t:0},{t:.4,torsoRot:[-.5,0,0],headRot:[-.6,0,0],hips:[0,-.1,-.1],handR:[-.4,1,.2]},{t:1.4,...Y(c_),footR:[-.17,.08,.38],footL:[.17,.08,-.5]},{t:3.2,torsoRot:[.6,0,0],headRot:[.7,0,0]}],events:[[1.4,`kneel`]]})},f_=2100,p_=`성소의 수호 기사`,m_=.95,h_=8,g_=1.8,__=1.55,v_=3,y_=4.7,b_=[6,12],x_=[14,19],S_=2.5,C_=[1.9,2.5],w_={idle:[2.6,3.4],windup:[1.9,2.5],active:[.25,.35]},T_=[1,1.12],E_=2.6,D_={overhead:{damage:34,knockdown:!0},sweep:{damage:26,knockdown:!1},backhand:{damage:24,knockdown:!1},thrust:{damage:30,knockdown:!0},leap:{damage:38,knockdown:!0},invoke:{damage:0},roar:{damage:0}},O_=(e,t)=>e+Math.random()*(t-e),k_=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),A_=class{constructor(e,t,n,r){this.rig=e,this.arena=t,this.materials=n,this.fx=r,this.animator=new $m,this.gait=new vm({stride:.75,lift:.1,width:.17,armSwing:.03,breath:{period:4.4,size:1.6}}),this.sweep=new yg(e),this.pos=new H,this.vel=new H,this.accel=new H,this.body=new xh({heft:g_,eye:__*e.scale}),this.lookAt=new H,this.foe=null,this.basePose=new Float32Array(n_.length),this.localVel=new H,this.leapFrom=new H,this.leapTo=new H,this.tmp=new H,this.leapDir=new H,this.reset()}reset(){this.body.reset(),this.pos.set(0,0,4.6),this.facing=0,this.vel.set(0,0,0),this.hp=f_,this.phase=1,this.poise=0,this.sincePoiseHit=0,this.state=`dormant`,this.plan=[],this.attack=null,this.wait=1,this.strafe=1,this.cooldown={thrust:2,leap:4,invoke:6},this.flash=0,this.glow=0,this.lift=0,this.deathTime=-1,this.gone=!1,this.rig.root.visible=!0,this.sweep.stop(),this.animator.stop(0),this.animator.update(0,c_)}get targetable(){return!this.gone&&this.state!==`dormant`&&this.state!==`dead`}get awake(){return this.state!==`dormant`}get phaseIndex(){return this.phase-1}capsule(e,t){return e.set(this.pos.x,this.pos.y+this.lift+.45,this.pos.z),t.set(this.pos.x,this.pos.y+this.lift+3,this.pos.z),.95}chest(e){return e.set(this.pos.x,this.pos.y+2.55+this.lift,this.pos.z)}wake(){this.state===`dormant`&&(this.state=`rise`,this.animator.play(d_.rise,{fade:.3}),this.fx.onWake?.())}begin(e,t={}){let n=d_[e];this.attack={name:e,clip:n,...D_[e],...t},this.lastTravel=n.travel(0),this.hitOn=!1,this.state=`attack`,this.animator.play(n,{fade:.18,speed:T_[this.phaseIndex]}),e===`leap`&&this.leapFrom.copy(this.pos)}think(e){let t=this.phase===2,n=this.cooldown;if(t&&n.invoke<=0&&Math.random()<.3)return[`invoke`];if(e<=y_){let e=Math.random();if(e<.36)return[t&&Math.random()<.5?`overhead!`:`overhead`];if(e<.78){let e=[`sweep`];return Math.random()<.65&&e.push(`backhand`),t&&e.length===2&&Math.random()<.55&&e.push(`overhead`),e}return t?[`backhand`,`sweep`]:[`sweep`]}return t&&e>7&&n.leap<=0&&Math.random()<.55?[`leap`]:e>=b_[0]&&e<=b_[1]&&n.thrust<=0&&Math.random()<.5?[`thrust`]:null}startNext(){let e=this.plan.shift();if(!e){this.state=`idle`,this.attack=null,this.wait=this.phase===2?O_(.35,.9):O_(.7,1.4),this.strafe=Math.random()<.5?-1:1;return}let t=e.endsWith(`!`),n=t?e.slice(0,-1):e;n===`thrust`&&(this.cooldown.thrust=6),n===`leap`&&(this.cooldown.leap=11),n===`invoke`&&(this.cooldown.invoke=13),this.begin(n,{delayed:t})}update(e,t){this.foe=t;let n=t.pos.x-this.pos.x,r=t.pos.z-this.pos.z,i=Math.hypot(n,r),a=Math.atan2(n,r);Object.keys(this.cooldown).forEach(t=>{this.cooldown[t]-=e}),this.sincePoiseHit+=e,this.sincePoiseHit>3&&(this.poise=Math.max(0,this.poise-S_*e));let o=this.tmp.set(0,0,0);this.state===`dormant`&&t.alive&&i<h_&&this.wake(),this.state===`idle`&&this.updateIdle(e,i,a,o,t),this.state===`attack`&&this.updateAttack(e,a,t),(this.state===`stagger`||this.state===`roar`||this.state===`dead`||this.state===`rise`)&&this.applyTravel();let s=1-Math.exp(-e*6);this.accel.copy(this.vel),this.vel.lerp(o,s),this.accel.sub(this.vel).multiplyScalar(-1/Math.max(e,.001)),this.pos.addScaledVector(this.vel,e),(this.state!==`attack`||this.attack?.name!==`leap`)&&this.arena.resolve(this.pos,m_);let c=this.arena.groundHeight(this.pos.x,this.pos.z);this.pos.y+=(c-this.pos.y)*(1-Math.exp(-e*10)),this.updatePose(e),this.updateLooks(e)}updateIdle(e,t,n,r,i){let a=this.phaseIndex;if(this.facing+=k_(this.facing,n)*(1-Math.exp(-e*w_.idle[a])),this.wait-=e,!i.alive)return;if(this.wait<=0){let e=this.think(t);if(e){this.plan=e,this.startNext();return}this.wait=O_(.25,.5)}let o=Math.sin(this.facing),s=Math.cos(this.facing);t>y_*.8?r.set(o,0,s).multiplyScalar(C_[a]):t<2.2?r.set(-o,0,-s).multiplyScalar(C_[a]*.5):r.set(s*this.strafe,0,-o*this.strafe).multiplyScalar(C_[a]*.45)}updateAttack(e,t,n){let{attack:r,animator:i}=this,a=this.phaseIndex,o=this.hitOn?w_.active[a]:w_.windup[a];(r.name!==`leap`||i.time<.5)&&(this.facing+=k_(this.facing,t)*(1-Math.exp(-e*o)));let s=r.delayed&&i.time>.8&&i.time<1;i.speed=T_[a]*(s?.28:1),r.name===`leap`?this.updateLeap(n):this.applyTravel()}applyTravel(){let e=this.animator.clip;if(!e)return;let t=e.travel(this.animator.time),n=t-(this.lastTravel??t);this.lastTravel=t,this.pos.x+=Math.sin(this.facing)*n*this.rig.scale,this.pos.z+=Math.cos(this.facing)*n*this.rig.scale}updateLeap(e){let t=this.animator.time;if(t<.55){this.leapFrom.copy(this.pos),this.leapTo.copy(e.pos);let t=this.leapTo.distanceTo(this.leapFrom),n=Math.max(0,Math.min(14,t-2.2));this.leapTo.copy(this.leapFrom).addScaledVector(this.leapDir.subVectors(e.pos,this.leapFrom).setY(0).normalize(),n),this.arena.resolve(this.leapTo,m_),this.lift=0;return}let n=B.clamp((t-.55)/.85,0,1),r=n*n*(3-2*n);this.pos.x=this.leapFrom.x+(this.leapTo.x-this.leapFrom.x)*r,this.pos.z=this.leapFrom.z+(this.leapTo.z-this.leapFrom.z)*r,this.lift=Math.sin(Math.PI*n)*E_}lookTargetPoint(){let e=this.foe;return!e?.alive||!this.targetable?null:this.lookAt.set(e.pos.x,e.pos.y+__,e.pos.z)}updatePose(e){let t=this.localVel.copy(this.vel).applyAxisAngle(jn.DEFAULT_UP,-this.facing).divideScalar(this.rig.scale),n=this.state===`dormant`?c_:n_;this.gait.apply(this.basePose,n,e,t.x,t.z,()=>this.fx.onStep?.(this));let r=this.animator.update(e,this.basePose);s_(this.animator.out),r.forEach(e=>this.onEvent(e));let{rig:i}=this;i.root.position.set(this.pos.x,this.pos.y+this.lift,this.pos.z),i.root.rotation.y=this.facing,i.applyPose(this.body.apply(e,this.animator.out,this.basePose,{pos:this.pos,facing:this.facing,accel:this.accel,clip:this.animator.clip,look:this.lookTargetPoint(),calm:this.state===`dead`||this.state===`dormant`}));let a=this.accel.applyAxisAngle(jn.DEFAULT_UP,-this.facing).divideScalar(this.rig.scale);i.cape.update(e,a,t),i.root.updateMatrixWorld(!0),this.sweep.track()}onEvent(e){let t=this.fx;switch(e){case`growl`:t.sound.growl();break;case`swing`:t.sound.bossSwing();break;case`hitOn`:this.hitOn=!0,this.sweep.start(),t.trail.setActive(!0);break;case`hitOff`:this.sweep.stop(),t.trail.setActive(!1);break;case`impact`:t.onImpact?.(this,!1),this.body.thump(.7);break;case`quake`:this.lift=0,t.onImpact?.(this,!0),this.body.thump(1.4);break;case`jump`:t.sound.boom(.4);break;case`spears`:t.onSpears?.(this);break;case`burst`:t.onBurst?.(this);break;case`ready`:this.startIdle();break;case`kneel`:this.deathTime=0;break;case`chain`:this.plan.length&&this.startNext();break;case`end`:this.onClipEnd()}}startIdle(){this.state=`idle`,this.attack=null,this.wait=.6}onClipEnd(){this.sweep.stop(),this.fx.trail.setActive(!1),this.lift=0,this.state!==`dead`&&(this.state===`attack`?this.startNext():this.startIdle())}receive(e,t){if(this.state===`dead`||this.state===`roar`)return`ignored`;this.state===`dormant`&&this.wake(),this.hp=Math.max(0,this.hp-e),this.flash=1;let n=this.foe?.pos;if(n&&this.body.hitFrom(n.x-this.pos.x,n.z-this.pos.z,t>v_?1.4:1),this.poise+=t,this.sincePoiseHit=0,this.hp<=0)return this.die(),`killed`;if(this.phase===1&&this.hp<=1050)return this.enterPhaseTwo(),`hit`;let r=this.attack?.name===`leap`&&this.lift>.2;return this.poise>=x_[this.phaseIndex]&&!r&&this.state!==`rise`&&(this.poise=0,this.interrupt(`stagger`),this.fx.onStagger?.(this)),`hit`}interrupt(e){this.sweep.stop(),this.fx.trail.setActive(!1),this.plan=[],this.attack=null,this.lift=0,this.state=e;let t=d_[e===`dead`?`death`:e];this.lastTravel=t.travel(0),this.animator.play(t,{fade:.12})}enterPhaseTwo(){this.phase=2,this.poise=0,this.interrupt(`roar`),this.fx.sound.roar(),this.fx.onPhaseTwo?.(this)}die(){this.interrupt(`dead`),this.deathTime=-1,this.fx.onDeath?.(this)}updateLooks(e){let t=this.materials;this.flash*=Math.exp(-e*12);let n=this.phase===2?1:this.awake?.25:.1;this.glow+=(n-this.glow)*(1-Math.exp(-e*2));let r=.85+.15*Math.sin(performance.now()*.004);t.armor.emissiveIntensity=this.flash*.6+this.glow*.06*r,t.blade.emissiveIntensity=this.phase===2?.35*r:0,t.glow.color.copy(t.glowColor).multiplyScalar(2+this.glow*6*r+this.flash*4),this.deathTime>=0&&!this.gone&&(this.deathTime+=e,t.armor.emissiveIntensity=Math.min(3,this.deathTime*1.5),this.deathTime>1.8&&(this.gone=!0,this.rig.root.visible=!1,this.fx.onVanish?.(this)))}},j_=14,M_=class{constructor(e,t,n=1){let r=new Br;this.positions=new Float32Array(84);let i=new Float32Array(28),a=new Float32Array(28);for(let e=0;e<j_;e+=1)i[e*2]=i[e*2+1]=e/13,a[e*2+1]=1;let o=[];for(let e=0;e<13;e+=1){let t=e*2;o.push(t,t+1,t+2,t+1,t+3,t+2)}r.setIndex(o),r.setAttribute(`position`,new Tr(this.positions,3)),r.setAttribute(`age`,new Tr(i,1)),r.setAttribute(`side`,new Tr(a,1)),this.material=new ro({uniforms:{color:{value:new G(t)},strength:{value:0}},vertexShader:`
        attribute float age; attribute float side;
        varying float vAge; varying float vSide;
        void main() { vAge = age; vSide = side; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        uniform vec3 color; uniform float strength;
        varying float vAge; varying float vSide;
        void main() {
          float a = pow(1.0 - vAge, 1.6) * smoothstep(0.0, 0.5, vSide) * strength;
          gl_FragColor = vec4(color * a * (0.6 + vSide), 1.0);
        }`,blending:2,transparent:!0,depthWrite:!1,side:2}),this.mesh=new Ai(r,this.material),this.mesh.frustumCulled=!1,this.width=n,this.on=!1,this.strength=0,this.primed=!1,e.add(this.mesh)}setActive(e){e&&!this.on&&(this.primed=!1),this.on=e}update(e,t,n){let r=this.positions;if(!this.primed){for(let e=0;e<j_;e+=1)r.set([t.x,t.y,t.z],e*6),r.set([n.x,n.y,n.z],e*6+3);this.primed=!0}r.copyWithin(6,0,78),r.set([t.x,t.y,t.z],0),r.set([n.x,n.y,n.z],3),this.mesh.geometry.attributes.position.needsUpdate=!0,this.strength+=(+!!this.on-this.strength)*(1-Math.exp(-e*(this.on?30:9))),this.material.uniforms.strength.value=this.strength*this.width,this.mesh.visible=this.strength>.01}};function N_(e){return new ro({uniforms:{color:{value:new G(e)},alpha:{value:1},edge:{value:.85}},vertexShader:`
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      uniform vec3 color; uniform float alpha, edge;
      varying vec2 vUv;
      void main() {
        float r = length(vUv - 0.5) * 2.0;
        float ring = smoothstep(edge - 0.25, edge, r) * (1.0 - smoothstep(edge, 1.0, r));
        float fill = (1.0 - smoothstep(0.0, edge, r)) * 0.12;
        gl_FragColor = vec4(color * (ring + fill) * alpha, 1.0);
      }`,blending:2,transparent:!0,depthWrite:!1})}function P_(e){let t=new Ai(new qa(2,2),e);return t.rotation.x=-Math.PI/2,t.renderOrder=2,t}var F_=class{constructor(e,t,n){this.scene=e,this.sparks=t,this.sound=n,this.waves=[],this.spears=[],this.bursts=[],this.hitFrom=new H,this.hitByWave=!1,this.light=new ds(0xffb060,0,18,2),e.add(this.light),this.flash=0}wave(e,{speed:t=9,max:n=11,damage:r=20}={}){let i=P_(N_(0xffb070));i.position.set(e.x,.04,e.z),this.scene.add(i),this.waves.push({mesh:i,center:e.clone(),radius:.5,speed:t,max:n,damage:r,done:!1}),this.flashAt(e,6)}spear(e,t,n=24){let r=P_(N_(0xffd9a0));r.position.set(e.x,.05,e.z),r.scale.setScalar(1.35);let i=new Ai(new Ia(.22,.5,14,16,1,!0),new vi({color:new G(1,.8,.5).multiplyScalar(3),transparent:!0,opacity:0,blending:2,depthWrite:!1}));i.position.set(e.x,7,e.z),i.visible=!1,this.scene.add(r,i),this.spears.push({mark:r,pillar:i,pos:e.clone(),t:-t,damage:n,struck:!1}),this.sound.spearWarn()}burst(e,t=6,n=.6){let r=new Ai(new Ja(1,24,16),new vi({color:new G(1,.7,.4).multiplyScalar(2),transparent:!0,opacity:n,blending:2,depthWrite:!1,side:1}));r.position.copy(e),this.scene.add(r),this.bursts.push({mesh:r,t:0,size:t,strength:n}),this.flashAt(e,14)}flashAt(e,t){this.light.position.set(e.x,Math.max(e.y,1.2),e.z),this.flash=Math.max(this.flash,t)}clear(){[...this.waves.map(e=>e.mesh),...this.spears.flatMap(e=>[e.mark,e.pillar]),...this.bursts.map(e=>e.mesh)].forEach(e=>{this.scene.remove(e),e.geometry.dispose(),e.material.dispose()}),this.waves=[],this.spears=[],this.bursts=[],this.flash=0}update(e,t,n){let r=0;return this.hitByWave=!1,this.flash*=Math.exp(-e*5),this.light.intensity=this.flash*8,this.waves=this.waves.filter(i=>{i.radius+=i.speed*e;let a=i.radius/i.max;i.mesh.scale.setScalar(i.radius),i.mesh.material.uniforms.alpha.value=(1-a)*2.2;let o=Math.hypot(t.x-i.center.x,t.z-i.center.z);return!i.done&&n&&Math.abs(o-i.radius)<.55&&t.y<.7&&(i.done=!0,r=Math.max(r,i.damage),this.hitFrom.copy(i.center),this.hitByWave=!0),a<1||(this.dispose(i.mesh),!1)}),this.spears=this.spears.filter(i=>this.updateSpear(i,e,t,n,e=>{e>=r&&(this.hitByWave=!1),r=Math.max(r,e)})),this.bursts=this.bursts.filter(t=>{t.t+=e;let n=Math.min(1,t.t/.9);return t.mesh.scale.setScalar(.5+(1-(1-n)**3)*t.size),t.mesh.material.opacity=t.strength*(1-n),n<1||(this.dispose(t.mesh),!1)}),r}updateSpear(e,t,n,r,i){e.t+=t;let a=.5+.5*Math.sin(e.t*18);if(e.mark.material.uniforms.alpha.value=e.t<0?.7+a*.6:Math.max(0,1-e.t*2),e.mark.material.uniforms.edge.value=e.t<0?.92:.85,e.t>=0&&!e.struck){e.struck=!0,e.pillar.visible=!0,this.sparks.emit(new H(e.pos.x,.2,e.pos.z),40,{color:[1,.75,.4],speed:5,life:.8,size:.14,gravity:-6}),this.sound.spearStrike(),this.flashAt(e.pos,3);let t=Math.hypot(n.x-e.pos.x,n.z-e.pos.z);r&&t<1.4&&(this.hitFrom.copy(e.pos),i(e.damage))}return e.struck&&(e.pillar.material.opacity=Math.max(0,1-e.t*2.5),e.pillar.scale.set(1+e.t*2,1,1+e.t*2)),e.t<.6||(this.dispose(e.mark),this.dispose(e.pillar),!1)}dispose(e){this.scene.remove(e),e.geometry.dispose(),e.material.dispose()}},I_=class{constructor(e,t,n){this.mesh=new Ai(new qa(n,n),new vi({map:t,color:0,transparent:!0,opacity:.7,depthWrite:!1})),this.mesh.rotation.x=-Math.PI/2,this.mesh.renderOrder=1,e.add(this.mesh)}update(e,t,n,r){this.mesh.position.set(e,t+.012,n);let i=Math.max(0,1-r/3);this.mesh.material.opacity=.7*i,this.mesh.scale.setScalar(.7+.3*i)}};function L_(e=64){let t=document.createElement(`canvas`);t.width=t.height=e;let n=t.getContext(`2d`),r=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(.5,`rgba(255,255,255,0.55)`),r.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=r,n.fillRect(0,0,e,e);let i=new ja(t);return i.colorSpace=Ge,i}var R_=196;function z_(e,t){let n=e.createBuffer(1,e.sampleRate*t,e.sampleRate),r=n.getChannelData(0);for(let e=0;e<r.length;e+=1)r[e]=Math.random()*2-1;return n}var B_=class{constructor(){this.ctx=null}start(){if(this.ctx){this.ctx.resume(),this.setIntensity(0);return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t,this.noise=z_(t,2),this.master=t.createGain(),this.master.gain.value=.75;let n=t.createDynamicsCompressor();n.threshold.value=-10,n.ratio.value=8,this.master.connect(n).connect(t.destination),this.hall=this.createHall(),this.startDrone(),this.startPulse()}createHall(){let{ctx:e}=this,t=e.createGain();return[.11,.23,.37].forEach((n,r)=>{let i=e.createDelay(1);i.delayTime.value=n;let a=e.createGain();a.gain.value=.38-r*.06;let o=e.createBiquadFilter();o.type=`lowpass`,o.frequency.value=1800-r*400,t.connect(i),i.connect(o).connect(a).connect(i),o.connect(this.master)}),t.gain.value=.5,t}startDrone(){let{ctx:e}=this;this.drone=e.createGain(),this.drone.gain.value=.045;let t=e.createBiquadFilter();t.type=`lowpass`,t.frequency.value=380,[49,73.4,98.2,116.5].forEach((n,r)=>{let i=e.createOscillator();i.type=r===3?`triangle`:`sine`,i.frequency.value=n,i.detune.value=(r-1.5)*5,i.connect(t),i.start()});let n=e.createOscillator(),r=e.createGain();n.frequency.value=.06,r.gain.value=140,n.connect(r).connect(t.frequency),n.start(),t.connect(this.drone).connect(this.master)}startPulse(){let{ctx:e}=this;this.pulseGain=e.createGain(),this.pulseGain.gain.value=0;let t=e.createOscillator();t.frequency.value=52;let n=e.createGain();n.gain.value=0;let r=e.createOscillator();r.type=`square`,r.frequency.value=1.35;let i=e.createGain();i.gain.value=.5,r.connect(i).connect(n.gain);let a=e.createBiquadFilter();a.type=`lowpass`,a.frequency.value=140,t.connect(n).connect(a).connect(this.pulseGain).connect(this.master),t.start(),r.start()}setIntensity(e){if(!this.ctx)return;let t=this.ctx.currentTime;this.drone.gain.setTargetAtTime([.045,.07,.09][e]??.05,t,.8),this.pulseGain.gain.setTargetAtTime(e>=2?.3:e===1?.1:0,t,.8)}tone(e,{at:t=0,length:n=1.6,volume:r=.14,type:i=`sine`,glide:a=0,wet:o=!0}={}){let{ctx:s}=this,c=s.currentTime+t,l=s.createOscillator(),u=s.createGain();l.type=i,l.frequency.setValueAtTime(e,c),a&&l.frequency.exponentialRampToValueAtTime(Math.max(20,e*a),c+n),u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(r,c+.008),u.gain.exponentialRampToValueAtTime(1e-4,c+n),l.connect(u).connect(this.master),o&&u.connect(this.hall),l.start(c),l.stop(c+n+.05)}burst({at:e=0,length:t=.3,volume:n=.2,type:r=`bandpass`,from:i=800,to:a=800,q:o=1,wet:s=!1}={}){let{ctx:c}=this,l=c.currentTime+e,u=c.createBufferSource();u.buffer=this.noise;let d=c.createBiquadFilter();d.type=r,d.Q.value=o,d.frequency.setValueAtTime(i,l),d.frequency.exponentialRampToValueAtTime(a,l+t);let f=c.createGain();f.gain.setValueAtTime(0,l),f.gain.linearRampToValueAtTime(n,l+Math.min(.03,t*.3)),f.gain.exponentialRampToValueAtTime(1e-4,l+t),u.connect(d).connect(f).connect(this.master),s&&f.connect(this.hall),u.start(l,Math.random()*1.5),u.stop(l+t+.05)}swing(e=!1){this.ctx&&this.burst({length:e?.42:.26,volume:e?.28:.2,from:500,to:e?2200:3200,q:1.4})}bell(e=1){this.ctx&&([[.5,6],[1,4.5],[1.19,3.6],[1.5,3],[2,2.6],[2.66,1.8],[3.01,1.4]].forEach(([t,n],r)=>{this.tone(98*t,{length:n*(.6+.4*e),volume:.16*e/(1+r*.6)})}),this.burst({length:.2,volume:.25*e,type:`lowpass`,from:2500,to:300,wet:!0}))}bossSwing(){this.ctx&&this.burst({length:.55,volume:.36,from:260,to:1400,q:1.1})}clang(e=1,t=1){this.ctx&&([1,2.76,5.4,8.93].forEach((n,r)=>{this.tone(420*t*n,{length:.25+.5/(r+1),volume:.06*e/(r+1)})}),this.burst({length:.12,volume:.3*e,from:4e3,to:1500,q:.8}))}block(){this.ctx&&(this.clang(1.2,1.45),this.burst({length:.2,volume:.25,type:`lowpass`,from:900,to:200}))}hurt(){this.ctx&&(this.burst({length:.25,volume:.35,type:`lowpass`,from:1200,to:150}),this.tone(140,{length:.3,volume:.18,type:`triangle`,glide:.5,wet:!1}))}roll(){this.ctx&&(this.burst({length:.35,volume:.14,from:400,to:180,q:.7}),this.burst({at:.28,length:.18,volume:.12,type:`lowpass`,from:500,to:120}))}step(e=!1){this.ctx&&(e?(this.tone(58,{length:.35,volume:.22,glide:.6,wet:!1}),this.burst({length:.18,volume:.12,type:`lowpass`,from:700,to:120})):this.burst({length:.09,volume:.06,type:`lowpass`,from:1500,to:300}))}growl(){this.ctx&&(this.tone(70,{length:1.1,volume:.14,type:`sawtooth`,glide:.8}),this.burst({length:.9,volume:.08,from:240,to:160,q:4,wet:!0}))}wind(e=3.4,t=.16){if(!this.ctx)return;let{ctx:n}=this,r=n.currentTime,i=n.createBufferSource();i.buffer=this.noise,i.loop=!0;let a=n.createBiquadFilter();a.type=`bandpass`,a.Q.value=.7,a.frequency.setValueAtTime(260,r),a.frequency.linearRampToValueAtTime(720,r+e*.45),a.frequency.linearRampToValueAtTime(300,r+e);let o=n.createGain();o.gain.setValueAtTime(1e-4,r),o.gain.linearRampToValueAtTime(t,r+e*.4),o.gain.exponentialRampToValueAtTime(1e-4,r+e),i.connect(a).connect(o).connect(this.master),i.start(r),i.stop(r+e+.05)}bowDraw(){this.ctx&&(this.tone(180,{length:.6,volume:.04,type:`triangle`,glide:1.4,wet:!1}),this.burst({length:.5,volume:.05,from:1800,to:2600,q:6}))}bowRelease(){this.ctx&&(this.tone(120,{length:.25,volume:.1,type:`triangle`,glide:.6,wet:!1}),this.burst({length:.3,volume:.14,from:2400,to:900,q:2}))}roar(){this.ctx&&([55,82,110.5,164].forEach((e,t)=>{this.tone(e,{length:2.6,volume:.12-t*.02,type:`sawtooth`,glide:.7})}),this.burst({length:2.2,volume:.25,from:300,to:120,q:2,wet:!0}))}boom(e=1){this.ctx&&(this.tone(48,{length:+e,volume:.4*e,glide:.45,wet:!1}),this.burst({length:.9*e,volume:.35*e,type:`lowpass`,from:1800,to:90,wet:!0}))}spearWarn(e=0){this.ctx&&this.tone(880,{at:e,length:.9,volume:.04,glide:2})}spearStrike(){this.ctx&&(this.tone(1560,{length:.6,volume:.07,glide:.4}),this.burst({length:.4,volume:.25,from:6e3,to:700,q:.7,wet:!0}))}heal(){this.ctx&&[0,4,7,12].forEach((e,t)=>this.tone(392*2**(e/12),{at:t*.07,length:1.4,volume:.06}))}death(){this.ctx&&(this.tone(R_/2,{length:3.5,volume:.2,type:`triangle`,glide:.5}),this.tone(R_*.75,{at:.2,length:3.2,volume:.12,glide:.5}))}victory(){this.ctx&&([0,4,7,11,14,19,24].forEach((e,t)=>{this.tone(R_*2**(e/12),{at:t*.12,volume:.1,length:4.5})}),this.setIntensity(0))}setPaused(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}},V_={guardian:{key:`sanctuary-of-light.boss-best`,eyebrow:`LIGHT RESTORED`,title:`성소에 빛이 돌아왔다`},dragon:{key:`sanctuary-of-light.dragon-best`,eyebrow:`THE EMBER FALLS`,title:`잿불의 고룡이 쓰러졌다`}},H_=1600,U_=500,W_=e=>document.getElementById(e);function G_(e){let t=Math.round(e*10);return`${Math.floor(t/600)}:${(t%600/10).toFixed(1).padStart(4,`0`)}`}function K_(e){try{let t=Number(window.localStorage.getItem(e));return Number.isFinite(t)&&t>0?t:null}catch{return null}}function q_(e,t){try{window.localStorage.setItem(e,String(t))}catch{}}var J_=class{constructor(e){this.el=e,this.fill=e.querySelector(`.fill`),this.lag=e.querySelector(`.lag`),this.value=1,this.lagValue=1,this.lastDrop=0}set(e,t){let n=Math.max(0,Math.min(1,e));n<this.value-1e-4&&(this.lastDrop=t),this.value=n,this.lag&&((n>this.lagValue||t-this.lastDrop>U_)&&(this.lagValue+=(n-this.lagValue)*.12),this.lag.style.transform=`scaleX(${this.lagValue})`),this.fill.style.transform=`scaleX(${n})`,this.el.setAttribute(`aria-valuenow`,String(Math.round(n*100)))}reset(){this.value=this.lagValue=1}},Y_=class{constructor(e){document.querySelector(`.poster`).style.backgroundImage=`url("${e}")`,this.hp=new J_(document.querySelector(`.meter.hp`)),this.stamina=new J_(document.querySelector(`.meter.st`)),this.boss=new J_(document.querySelector(`.boss-bar`)),this.damage=0,this.damageAt=0,this.flaskCount=-1}setProgress(e){W_(`bar`).style.width=`${Math.round(e*100)}%`}ready(e,t=null){let n=W_(`start`);if(n.disabled=!1,n.textContent=t?`이어서`:`들어가기`,document.querySelector(`.poster`).classList.add(`live`),n.focus(),n.addEventListener(`click`,e),t){let e=W_(`newJourney`);e.classList.remove(`hidden`),e.addEventListener(`click`,t)}}fail(e){W_(`start`).textContent=`열 수 없음`;let t=W_(`error`);t.textContent=e,t.classList.remove(`hidden`)}setVitals(e,t,n,r,i=4){if(this.hp.set(e,r),this.stamina.set(t,r),n!==this.flaskCount||i!==this.flaskMax){this.flaskCount=n,this.flaskMax=i;let e=W_(`flasks`);e.replaceChildren(...Array.from({length:i},(e,t)=>{let r=document.createElement(`i`);return t>=n&&(r.className=`spent`),r})),e.setAttribute(`aria-label`,`회복약 ${n}개`)}}showBoss(e,t=!1){t&&(this.boss.reset(),this.damage=0,W_(`bossDamage`).textContent=``),document.querySelector(`.boss-name`).textContent=e,W_(`boss`).classList.remove(`hidden`)}hideBoss(){W_(`boss`).classList.add(`hidden`),this.setLock(0,0,!1)}setBoss(e,t){this.boss.set(e,t),this.damage&&t-this.damageAt>H_&&(this.damage=0,W_(`bossDamage`).textContent=``)}addDamage(e,t){this.damage+=Math.round(e),this.damageAt=t,W_(`bossDamage`).textContent=String(this.damage)}setLock(e,t,n){let r=W_(`lock`);r.classList.toggle(`hidden`,!n),n&&(r.style.transform=`translate(${e}px, ${t}px)`)}banner(e,t){let n=W_(`banner`);n.querySelector(`.banner-text`).textContent=e,n.className=t}hideBanner(){W_(`banner`).className=`hidden`}showPlaying(){[`title`,`end`,`pause`,`retry`,`boss`].forEach(e=>W_(e).classList.add(`hidden`)),W_(`hud`).classList.remove(`hidden`),this.hideBanner(),this.boss.reset(),this.hp.reset(),this.damage=0,W_(`bossDamage`).textContent=``}showPause(e,t){W_(`pause`).classList.toggle(`hidden`,!e),e&&t&&(W_(`resume`).onclick=t)}showRetry(e){W_(`retry`).classList.remove(`hidden`),W_(`again`).onclick=e,W_(`again`).focus()}showEnd(e,t,n,r=`guardian`){let{key:i,eyebrow:a,title:o}=V_[r];W_(`endEyebrow`).textContent=a,W_(`endTitle`).textContent=o;let s=K_(i),c=s===null||e<s;c&&q_(i,e),W_(`record`).textContent=G_(e);let l=t>1?` · ${t}번째 도전`:` · 첫 도전`;W_(`best`).textContent=(c?`가장 빠른 기록`:`최고 기록 ${G_(s)}`)+l,[`hud`,`boss`,`lock`,`retry`].forEach(e=>W_(e).classList.add(`hidden`)),this.hideBanner(),W_(`end`).classList.remove(`hidden`),W_(`restart`).onclick=n,Z_(r===`guardian`)}},X_=7;function Z_(e){let t=W_(`end`);if(t.querySelectorAll(`.ash`).forEach(e=>e.remove()),e)for(let e=0;e<X_;e+=1){let n=document.createElement(`span`);n.className=`ash`,n.style.left=`${8+Math.random()*84}%`,n.style.animationDelay=`${1.5+e*1.3+Math.random()*1.2}s`,n.style.animationDuration=`${9+Math.random()*6}s`,n.style.setProperty(`--drift`,`${(Math.random()-.5)*120}px`),n.style.setProperty(`--size`,`${3+Math.random()*4}px`),t.appendChild(n)}}var Q_=1.15,$_=new G(1,.32,.06);function e1(e,t,n,r=new H){return r.set(e,n,-t)}function t1(e){let t=new ao({color:1709331,roughness:.74,metalness:.02,envMapIntensity:.28});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vRest;
varying vec3 vRestN;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vRest = position;
vRestN = normal;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vRest;
varying vec3 vRestN;
uniform float ember;
uniform float flash;
uniform float time;
vec3 hash3(vec3 p) {
  p = vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6)));
  return fract(sin(p) * 43758.5453);
}
vec2 cells(vec3 p) {
  vec3 i = floor(p); vec3 f = fract(p);
  float d1 = 8.0; float d2 = 8.0;
  for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec3 g = vec3(float(x), float(y), float(z));
    vec3 r = g + hash3(i + g) - f;
    float d = dot(r, r);
    if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
  }
  return vec2(sqrt(d1), sqrt(d2));
}
vec3 scalePerturb(vec3 surf, vec3 n, vec2 dHdxy, float fd) {
  vec3 sx = dFdx(surf); vec3 sy = dFdy(surf);
  vec3 r1 = cross(sy, n); vec3 r2 = cross(n, sx);
  float det = dot(sx, r1) * fd;
  vec3 grad = sign(det) * (dHdxy.x * r1 + dHdxy.y * r2);
  return normalize(abs(det) * n - grad);
}`).replace(`#include <color_fragment>`,`#include <color_fragment>
float dBelly = smoothstep(-0.15, -0.7, normalize(vRestN).y);
float dDensity = mix(9.0, 6.0, dBelly);
// 배 비늘은 옆으로 넓고 앞뒤로 짧은 판
vec2 dCell = cells(vRest * dDensity * vec3(mix(1.0, 0.32, dBelly), 1.0, mix(1.0, 1.25, dBelly)));
float dEdge = dCell.y - dCell.x;
float dPlate = smoothstep(0.0, 0.13, dEdge);
// 비늘 하나하나가 가운데는 볼록, 뒤쪽 끝으로 갈수록 어두워져 겹친 듯 보이게
float dDome = 1.0 - dCell.x * 0.9;
// 셰이더 안 색은 선형 값이다 (sRGB 로 등은 거의 검은 숯빛, 배는 어두운 구릿빛)
vec3 dBack = vec3(0.016, 0.011, 0.01);
vec3 dTone = mix(dBack, vec3(0.06, 0.028, 0.014), dBelly);
float dVary = hash3(floor(vRest * dDensity)).x;
diffuseColor.rgb = dTone * mix(0.35, 1.0, dPlate) * mix(0.7, 1.15, dDome) * mix(0.85, 1.15, dVary);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
{
  float far = smoothstep(9.0, 30.0, length(vViewPosition));
  vec2 dH = vec2(dFdx(dPlate * 0.6 + dDome * 0.4), dFdy(dPlate * 0.6 + dDome * 0.4)) * 0.2 * (1.0 - far);
  normal = scalePerturb(-vViewPosition, normal, dH, faceDirection);
}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{
  float crack = 1.0 - smoothstep(0.0, 0.12, dEdge);
  float pulse = 0.75 + 0.25 * sin(time * 5.0 + vRest.z * 2.0);
  totalEmissiveRadiance += vec3(1.0, 0.3, 0.05) * crack * ember * (0.5 + dBelly * 2.0) * pulse;
  vec3 viewDir = normalize(vViewPosition);
  float rim = pow(1.0 - abs(dot(normal, viewDir)), 3.0);
  totalEmissiveRadiance += vec3(0.16, 0.1, 0.08) * rim * 0.18 + vec3(1.0, 0.25, 0.1) * flash * 0.5;
}`)},t}function n1(e){let t=new ao({color:1706503,roughness:.92,side:2,emissive:0,envMapIntensity:.3});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vMemb;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vMemb = position;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float ember;
uniform float flash;
varying vec3 vMemb;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{
  vec3 viewDir = normalize(vViewPosition);
  float edgeOn = pow(1.0 - abs(dot(normal, viewDir)), 2.0);
  // 얇은 막을 지나온 빛: 핏줄 무늬 사이로 붉게 비친다
  float vein = smoothstep(0.0, 0.05, abs(sin(vMemb.x * 9.0 + sin(vMemb.z * 3.0) * 1.3)) * abs(sin(vMemb.z * 7.0 + vMemb.x * 1.7)));
  diffuseColor.rgb *= mix(0.3, 1.0, vein);
  totalEmissiveRadiance += vec3(0.5, 0.1, 0.03) * (edgeOn * 0.02 + ember * 0.12) * mix(0.4, 1.0, vein) + vec3(1.0, 0.25, 0.1) * flash * 0.3;
}`)},t}function r1(){let e={ember:{value:0},flash:{value:0},time:{value:0}};return{uniforms:e,D_Scale:t1(e),D_Membrane:n1(e),D_Horn:new ao({color:2827295,roughness:.42,metalness:.05,envMapIntensity:1.1}),D_Eye:new vi({color:new G(1,.5,.12).multiplyScalar(2.6)}),D_Mouth:new ao({color:3803398,roughness:.55,emissive:$_,emissiveIntensity:.15})}}async function i1(e,t){let n=await new td().loadAsync(e,e=>{e.total&&t?.(e.loaded/e.total)}),r=r1(),i={},a=null;if(n.scene.traverse(e=>{if(e.isBone&&(i[e.name]=e),!e.isMesh)return;let t=r[e.material.name];if(!t)throw Error(`용 재질 ${e.material.name} 을(를) 모릅니다`);e.material=t,e.castShadow=!0,e.frustumCulled=!1,e.isSkinnedMesh&&(a=e)}),!a||!i.head)throw Error(`용 모델에 뼈대가 없습니다`);let o=new Mn;o.name=`Dragon`,n.scene.scale.setScalar(Q_),o.add(n.scene);let s=Object.fromEntries(n.animations.map(e=>[e.name,e]));return{root:o,model:n.scene,mesh:a,bones:i,clips:s,materials:r}}var a1={idle:3.2,walk:1.5,bite:1.7,tail:2.1,breath:3.4,stomp:2.5,roar:3.2,stagger:1.8,death:4.2,fly:1,glide:2.4,hover:1.1,takeoff:1.9,land:2.4,dive:1.6},o1=new Set([`idle`,`walk`,`fly`,`glide`,`hover`]),s1=1.9/1.5*Q_,c1=4.5*Q_,l1=1.1,u1=e=>Math.min(1,Math.max(0,e)),d1=e=>{let t=u1(e);return t*t*t*(t*(t*6-15)+10)},f1=e=>{let t=u1(e);return t*t*(3-2*t)},p1=e=>c1*d1((e-.5)/1.4),m1=e=>c1*(1-u1(e/l1))**1.6;function h1(e){return e<.35?c1+.7*Q_*f1(e/.35):(c1+.7*Q_)*(1-u1((e-.35)/.6)**3)}var g1=e=>u1((e-.3)/.65)**2,_1=new H(0,1,0),v1=[[`neck3`,.15],[`neck4`,.2],[`neck5`,.25],[`head`,.4]],y1=B.degToRad(55),b1=class{constructor(e,t,n){this.mixer=new zs(e),this.bones=n,this.actions={},Object.entries(t).forEach(([e,t])=>{let n=t.clone();this.actions[e]=[this.mixer.clipAction(t),this.mixer.clipAction(n)]}),this.current=null,this.name=``,this.lookYaw=0,this.jawOpen=0,this.snoutLocal=new H(0,1,0),this.jawSign=-1,this.q=new Ft,this.pq=new Ft,this.axis=new H,this.v=new H,this.w=new H}play(e,{fade:t=.3,speed:n=1,at:r=0,loop:i}={}){let a=this.actions[e];if(!a)throw Error(`용 동작 ${e} 이(가) 없습니다`);let o=i??o1.has(e);if(this.name===e&&o&&this.current){this.current.timeScale=n;return}let s=a[0]===this.current?a[1]:a[0];s.reset(),s.setLoop(o?N:Ie,1/0),s.clampWhenFinished=!o,s.timeScale=n,s.time=r,this.current&&t>0?(s.setEffectiveWeight(1).fadeIn(t),this.current.fadeOut(t)):(this.mixer.stopAllAction(),s.setEffectiveWeight(1)),s.play(),this.current=s,this.name=e}get time(){return this.current?this.current.time:0}set speed(e){this.current&&(this.current.timeScale=e)}stop(){this.mixer.stopAllAction(),this.current=null,this.name=``}update(e){this.mixer.update(e)}layer(e,t,n,r,i=0){let a=this.bones.head,o=0;if(n&&r>0){t.updateMatrixWorld(!0),a.getWorldPosition(this.v);let e=a.localToWorld(this.w.copy(this.snoutLocal)).sub(this.v),i=this.axis.subVectors(n,this.v),s=Math.atan2(e.x,e.z),c=Math.atan2(i.x,i.z);o=B.clamp(Math.atan2(Math.sin(c-s),Math.cos(c-s)),-y1,y1)*r}this.lookYaw+=(o-this.lookYaw)*(1-Math.exp(-e*3.5)),this.jawOpen+=(i-this.jawOpen)*(1-Math.exp(-e*10)),Math.abs(this.lookYaw)>.001&&v1.forEach(([e,t])=>this.turnWorld(this.bones[e],_1,this.lookYaw*t)),this.jawOpen>.001&&this.bones.jaw.rotateX(this.jawOpen*this.jawSign)}turnWorld(e,t,n){e.parent.updateWorldMatrix(!0,!1),e.parent.getWorldQuaternion(this.pq).invert();let r=this.axis.copy(t).applyQuaternion(this.pq);e.quaternion.premultiply(this.q.setFromAxisAngle(r,n)),e.updateMatrixWorld(!0)}},x1=3.2,S1=5.5,C1=9,w1=1.9,T1=.85,E1=9.8,D1=new H(0,1,0),O1=e=>{let t=Math.min(1,Math.max(0,e));return t*t*t*(t*(t*6-15)+10)};function k1(e,t){let n=new H(e.x,0,e.z),r=n.length()>1?n.clone().negate().normalize():new H(Math.sin(t),0,Math.cos(t)),i=n.clone().addScaledVector(r,C1),a=i.length();if(a<x1||a>S1){let e=a>.001?i.divideScalar(a):r.clone();i.copy(e).multiplyScalar(B.clamp(a,x1,S1))}let o=n.sub(i).setY(0);return o.lengthSq()<1&&o.copy(r).negate(),{spot:i,f:o.normalize()}}function A1(e,t,n=!1){let{spot:r,f:i}=k1(e,t),a=new H().crossVectors(D1,i).normalize(),o=(e,t,n=0)=>r.clone().addScaledVector(i,e).addScaledVector(a,n).setY(t),s=[],c=(e,t,n,r)=>s.push({p:e,speed:t,anim:n,shot:r});if(n)c(o(-48,26,6),20,`fly`,`final`),c(o(-30,20,3),18,`glide`,`final`);else{c(o(-75,34,-10),24,`fly`,`sky`),c(o(-40,24,-5),22,`fly`,`sky`),c(o(-12,18,-1),21,`glide`,`sky`),c(o(13,15.5,2),20,`glide`,`sky`);let e=new H,t=Math.atan2(s[3].p.x,s[3].p.z),n=Math.atan2(-i.x*22,-i.z*22)-t;for(;n<=0;)n+=Math.PI*2;n<Math.PI&&(n+=Math.PI*2),n=Math.min(n,Math.PI*1.6);for(let r=1;r<=5;r+=1){let i=t+n*r/6,a=21+Math.sin(r/6*Math.PI)*3;c(e.clone().set(Math.sin(i)*a,17-r*.4,Math.cos(i)*a),18-r*.6,r===3?`fly`:`glide`,`circle`)}}c(o(-17,16,0),14,`fly`,`final`),c(o(-7,14,0),8,`fly`,`final`),c(o(-2.6,12.5,0),3.5,`hover`,`final`);let l=new Ga(s.map(e=>e.p),!1,`centripetal`),u=l.getLengths(400),d=u[400];return s.forEach((e,t)=>{e.len=u[Math.round(t/(s.length-1)*400)]}),{curve:l,knots:s,total:d,spot:r,f:i,side:a,short:n}}function j1(e,t){let{knots:n}=e,r=0;for(;r<n.length-2&&n[r+1].len<=t;)r+=1;let i=n[r],a=n[r+1];return{a:i,b:a,k:B.clamp((t-i.len)/Math.max(.001,a.len-i.len),0,1)}}function M1(e,t,n,r,i,a){let o=Math.atan2(r.x,r.z)-e.facing;o=Math.atan2(Math.sin(o),Math.cos(o)),e.facing+=o*(1-Math.exp(-n*6));let s=Math.cos(e.facing),c=-Math.sin(e.facing),l=i.x*s+i.z*c,u=B.clamp(-Math.atan(l/E1),-.85,T1)*(1-a),d=-Math.asin(B.clamp(r.y,-1,1))*.8*(1-a),f=1-Math.exp(-n*3);t.bank+=(u-t.bank)*f,t.pitch+=(d-t.pitch)*f,e.bank=t.bank,e.pitch=t.pitch}function N1(e,t){let{flight:n}=e,{path:r}=n;if(n.step===`descend`){P1(e,n,t);return}let{a:i,b:a,k:o}=j1(r,n.s),s=B.lerp(i.speed,a.speed,O1(o));n.s=Math.min(r.total,n.s+s*t);let c=n.s/r.total,l=r.curve.getPointAt(c),u=r.curve.getTangentAt(c),d=u.clone().multiplyScalar(s),f=n.vel?d.clone().sub(n.vel).divideScalar(Math.max(t,.001)):new H;n.accel=(n.accel??f.clone()).lerp(f,1-Math.exp(-t*4)),n.vel=d,n.shot=i.shot;let p=o>.6?a.anim:i.anim;p!==n.clip&&(n.clip=p,e.anim.play(p,{fade:.6})),n.hover+=(+(p===`hover`)-n.hover)*(1-Math.exp(-t*2.5)),e.pos.set(l.x,0,l.z),e.height=l.y,M1(e,n,t,u,n.accel,n.hover),n.s>=r.total-.001&&(n.step=`descend`,n.time=0,n.from=l.clone(),n.to=r.spot.clone().addScaledVector(r.f,-1.6).setY(c1),n.clip!==`hover`&&e.anim.play(`hover`,{fade:.4}))}function P1(e,t,n){t.time+=n;let r=O1(t.time/w1),i=new H().lerpVectors(t.from,t.to,r);e.pos.set(i.x,0,i.z),e.height=i.y;let a=Math.atan2(t.path.f.x,t.path.f.z),o=a-e.facing;o=Math.atan2(Math.sin(o),Math.cos(o)),e.facing+=o*(1-Math.exp(-n*3));let s=1-Math.exp(-n*4);e.pitch+=(0-e.pitch)*s,e.bank+=(0-e.bank)*s,t.shot=`final`,t.time>=w1&&e.land(t.to,t.path.spot,a)}var F1=class{constructor(e){this.camera=e,this.pos=new H,this.look=new H,this.goalPos=new H,this.goalLook=new H,this.tmp=new H,this.shot=``,this.shake=0,this.time=0}start(e,t){this.path=e,this.player=t.clone(),this.shot=``,this.time=0,this.shake=0}addShake(e){this.shake=Math.min(1.4,this.shake+e)}update(e,t){this.time+=e;let{path:n,player:r}=this,i=t.state===`intro`||t.state===`landing`&&t.stateTime>1.5?`roar`:t.state===`landing`?`final`:t.flight?.shot??`final`,a=i!==this.shot&&(this.shot===``||i===`circle`||i===`roar`||this.shot===`circle`);this.shot=i;let o=this.tmp.copy(t.root.position),s=this.goalPos,c=this.goalLook;if(i===`sky`)s.copy(r).addScaledVector(n.f,2.4).addScaledVector(n.side,.9).setY(1.2),c.copy(o);else if(i===`circle`)s.lerpVectors(r,n.spot,.65).addScaledVector(n.side,2.4).setY(.9),c.copy(o);else if(i===`final`)s.copy(r).addScaledVector(n.f,4.2).addScaledVector(n.side,1.6).setY(1.5),c.copy(n.spot).setY(3.2).lerp(o,.45);else{let e=t.point(t.points.snout,new H);s.copy(n.spot).addScaledVector(n.f,8.2).addScaledVector(n.side,-2.2).setY(.7),c.copy(e).lerp(o,.35)}a&&(this.pos.copy(s),this.look.copy(c));let l=1-Math.exp(-e*(i===`roar`?1.2:2)),u=1-Math.exp(-e*(i===`sky`||i===`circle`?5:3));this.pos.lerp(s,l),this.look.lerp(c,u);let d=this.camera;if(d.position.copy(this.pos),this.shake>.001){let t=this.shake*this.shake*.15,n=this.time;d.position.x+=Math.sin(n*31)*t*.5,d.position.y+=Math.sin(n*23+1.7)*t*.5,this.shake*=Math.exp(-e*5)}d.lookAt(this.look)}},I1=3e3,L1=`잿불의 고룡`,R1=Q_,z1=18,B1=1.5,V1=6,H1={walk:.9,track:1.8,idle:1.4},U1={bite:{clip:`bite`,track:.45,hit:[.52,.74],damage:30},tail:{clip:`tail`,track:.3,hit:[.52,1.32],damage:26,knockdown:!0},breath:{clip:`breath`,track:1.05,fire:[1.15,2.8]},stomp:{clip:`stomp`,track:.85,impact:1.15,damage:34},roar:{clip:`roar`,track:.5,shout:.78}},W1={fly:a1.fly,hover:a1.hover},G1={bite:0,tail:3,breath:7,stomp:5,air:16},K1=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),q1=(e,t)=>e+Math.random()*(t-e);function J1(e,t,n,r){let i=t.localToWorld(e1(...r));return{bone:e[n],local:e[n].worldToLocal(i)}}var Y1=class{constructor(e,t,n){this.root=e.root,this.model=e.model,this.bones=e.bones,this.uniforms=e.materials.uniforms,this.arena=t,this.fx=n,this.anim=new b1(e.model,e.clips,e.bones),this.pos=new H,this.v=new H,this.w=new H,this.target=new H,this.measure(),this.reset()}measure(){let{bones:e,model:t}=this;this.root.position.set(0,0,0),this.root.rotation.set(0,0,0),this.root.updateMatrixWorld(!0);let n=(n,r)=>J1(e,t,n,r);this.points={snout:n(`head`,[0,-3.47,3.2]),jawTip:n(`jaw`,[0,-3.38,3.06]),mouth:n(`head`,[0,-3.3,3.14]),mouthAim:n(`head`,[0,-4.3,2.95]),chest:n(`chest`,[0,-.7,1.75]),body0:n(`chest`,[0,-1,1.7]),body1:n(`hips`,[0,1,1.65]),tailMid:n(`tail5`,[0,3.15,1.22]),tailTip:n(`tail9`,[0,5.05,.38]),frontFeet:n(`root`,[0,-1.55,0])};let r=this.points,i=t=>({bone:e[t],local:new H});this.hurt=[{a:r.body0,b:r.body1,r:.82*R1,mult:1},{a:i(`neck1`),b:i(`head`),r:.42*R1,mult:1},{a:i(`head`),b:r.snout,r:.36*R1,mult:1.25},{a:i(`tail1`),b:r.tailMid,r:.36*R1,mult:.85},{a:r.tailMid,b:r.tailTip,r:.22*R1,mult:.8},...[`_L`,`_R`].flatMap(e=>[{a:i(`thigh${e}`),b:i(`meta${e}`),r:.34*R1,mult:.9},{a:i(`upperarm${e}`),b:i(`hand${e}`),r:.28*R1,mult:.9}])],this.tailBlade=[{a:i(`tail3`),b:r.tailMid},{a:r.tailMid,b:r.tailTip}];let a=e.jaw,o=this.point(r.jawTip,new H).y;a.rotateX(.2),this.root.updateMatrixWorld(!0);let s=this.point(r.jawTip,new H).y;a.rotateX(-.2),this.anim.jawSign=s<o?1:-1,this.anim.snoutLocal.copy(r.snout.local)}reset(){this.hp=I1,this.phase=1,this.state=`away`,this.stateTime=0,this.attack=null,this.air=null,this.flight=null,this.poise=0,this.flash=0,this.ember=0,this.height=0,this.pitch=0,this.bank=0,this.facing=0,this.wait=0,this.lookWeight=0,this.jaw=0,this.deathTime=-1,this.shouted=!1,this.crashed=!1,this.neckDown=!1,this.over=!1,this.landing=null,this.emberBoost=0,this.cooldown={...G1,air:12},this.root.visible=!1,this.anim.stop()}get alive(){return this.state!==`dead`}get grounded(){return this.height<.05}get targetable(){return this.root.visible&&![`away`,`flight`,`landing`,`intro`,`dead`].includes(this.state)}get lift(){return this.height}point(e,t){return e.bone.localToWorld(t.copy(e.local))}chest(e){return this.point(this.points.chest,e)}mouth(e){return this.point(this.points.mouth,e)}breathDir(e){let t=this.point(this.points.mouth,this.v);return this.point(this.points.mouthAim,e).sub(t).normalize()}forward(e){return e.set(Math.sin(this.facing),0,Math.cos(this.facing))}enter(e){this.state=e,this.stateTime=0}fly(e){this.reset(),this.root.visible=!0,this.flight={path:e,s:0,bank:0,pitch:0,hover:0,clip:``,step:`path`,shot:e.knots[0].shot};let t=e.curve.getPointAt(0),n=e.curve.getTangentAt(0);this.pos.set(t.x,0,t.z),this.height=t.y,this.facing=Math.atan2(n.x,n.z),this.enter(`flight`)}land(e,t,n){this.pos.copy(e).setY(0),this.landing={from:e.clone().setY(0),spot:t.clone(),facing:n},this.facing=n,this.anim.play(`land`,{fade:.4}),this.enter(`landing`)}update(e,t){if(this.state===`away`)return;this.stateTime+=e,Object.keys(this.cooldown).forEach(t=>{this.cooldown[t]-=e}),this.lookWeight+=(+!![`idle`,`stalk`].includes(this.state)-this.lookWeight)*(1-Math.exp(-e*3)),this.jaw=0,this.step(e,t);let n=this.anim.time;this.anim.update(e),this.beat(n),this.pose(e,t)}step(e,t){switch(this.state){case`flight`:N1(this,e);break;case`landing`:this.updateLanding(e);break;case`intro`:this.updateIntro(e,t);break;case`idle`:this.updateIdle(e,t);break;case`stalk`:this.updateStalk(e,t);break;case`attack`:this.updateAttack(e,t);break;case`air`:this.updateAir(e,t);break;case`stagger`:this.stateTime>a1.stagger-.25&&this.rest(.4);break;case`dead`:this.updateDeath(e)}}beat(e){let t=W1[this.anim.name];if(!t)return;let n=this.anim.time,r=.02*t,i=e%t,a=n%t;(i<r&&a>=r||a<i&&a>=r)&&this.fx.onFlap?.(this)}pose(e,t){let{root:n}=this;n.position.set(this.pos.x,this.pos.y+this.height,this.pos.z),n.rotation.set(this.pitch,this.facing,this.bank,`YXZ`),n.updateMatrixWorld(!0);let r=t&&this.lookWeight>.01?this.target.set(t.pos.x,t.pos.y+1.2,t.pos.z):null;this.anim.layer(e,n,r,this.lookWeight,this.jaw),n.updateMatrixWorld(!0),this.flash*=Math.exp(-e*9);let i=this.state===`dead`?0:this.phase===2?.22:.03;this.ember+=(Math.max(i,this.emberBoost??0)-this.ember)*(1-Math.exp(-e*5)),this.emberBoost=0,this.uniforms.ember.value=this.ember,this.uniforms.flash.value=this.flash,this.uniforms.time.value+=e}turnToward(e,t,n,r){let i=Math.atan2(t-this.pos.x,n-this.pos.z),a=K1(this.facing,i);return this.facing+=B.clamp(a,-r*e,r*e),a}move(e,t){this.pos.x+=e,this.pos.z+=t,this.arena.resolve(this.pos,B1)}updateLanding(e){let t=this.stateTime,{from:n,spot:r}=this.landing,i=1-(1-Math.min(1,t/l1))**2;this.pos.lerpVectors(n,r,i),this.height=m1(t);let a=1-Math.exp(-e*5);this.pitch+=(0-this.pitch)*a,this.bank+=(0-this.bank)*a,t>=1.1&&!this.landing.touched&&(this.landing.touched=!0,this.height=0,this.fx.onLand?.(this)),t>=a1.land-.2&&(this.anim.play(`roar`,{fade:.35}),this.enter(`intro`))}updateIntro(e,t){let n=this.stateTime;n<.5&&this.turnToward(e,t.pos.x,t.pos.z,.8),n>=U1.roar.shout&&!this.shouted&&(this.shouted=!0,this.fx.onIntroRoar?.(this)),n>=a1.roar-.3&&(this.shouted=!1,this.rest(.8))}rest(e){this.wait=e,this.attack=null,this.anim.play(`idle`,{fade:.4}),this.enter(`idle`)}updateIdle(e,t){let n=this.turnToward(e,t.pos.x,t.pos.z,H1.idle*.5);Math.abs(n)>.9&&this.anim.name!==`walk`&&this.anim.play(`walk`,{fade:.35,speed:.6}),Math.abs(n)<.35&&this.anim.name===`walk`&&this.anim.play(`idle`,{fade:.45}),this.wait-=e,this.wait<=0&&t.alive&&this.decide(t)}decide(e){let t=e.pos.x-this.pos.x,n=e.pos.z-this.pos.z,r=Math.hypot(t,n),i=Math.abs(K1(this.facing,Math.atan2(t,n)));if(this.phase===1&&this.hp<=1500){this.phase=2,this.fx.onPhaseTwo?.(this),this.begin(`roar`);return}let a=this.phase===2;if(this.cooldown.air<=0&&(r>12||Math.random()<(a?.3:.18))){this.takeOff();return}if(i>1.8&&r<6.2&&this.cooldown.tail<=0){this.begin(`tail`);return}let o=[];if(r<6.8&&i<.5&&(o.push([`bite`,4]),this.cooldown.stomp<=0&&o.push([`stomp`,a?3:2])),r<5.5&&this.cooldown.tail<=0&&o.push([`tail`,1.5]),r>4.5&&r<14&&i<.6&&this.cooldown.breath<=0&&o.push([`breath`,a?3.5:2.5]),!o.length){this.anim.play(`walk`,{fade:.35,speed:r>10?1.35:1}),this.enter(`stalk`);return}let s=o.reduce((e,[,t])=>e+t,0),c=Math.random()*s,[l]=o.find(([,e])=>(c-=e)<0)??o[0];this.begin(l)}updateStalk(e,t){let n=t.pos.x-this.pos.x,r=t.pos.z-this.pos.z,i=Math.hypot(n,r),a=this.turnToward(e,t.pos.x,t.pos.z,H1.walk),o=i>10?1.35:1;this.anim.speed=o;let s=s1*o*e*(Math.abs(a)>.8?.35:1);i>4.8&&this.move(Math.sin(this.facing)*s,Math.cos(this.facing)*s),(i<6.2&&Math.abs(a)<.5||this.stateTime>3.2)&&(this.wait=0,this.decide(t))}begin(e){let t=U1[e];this.attack={name:e,def:t,done:{},startFacing:this.facing},G1[e]!==void 0&&(this.cooldown[e]=G1[e]*(this.phase===2?.7:1)),this.anim.play(t.clip,{fade:.25,speed:this.phase===2&&e===`bite`?1.12:1}),this.enter(`attack`)}get clipTime(){return this.stateTime*(this.anim.current?.timeScale||1)}once(e,t){return this.clipTime<t||this.attack.done[e]?!1:(this.attack.done[e]=!0,!0)}updateAttack(e,t){let{attack:n}=this,r=this.stateTime,{def:i}=n;switch(r<i.track&&this.turnToward(e,t.pos.x,t.pos.z,H1.track),n.name){case`bite`:this.biteStep(e,this.clipTime);break;case`tail`:this.tailStep(r);break;case`breath`:this.breathStep(e,r);break;case`stomp`:this.once(`impact`,i.impact)&&this.fx.onStomp?.(this,this.point(this.points.frontFeet,this.w));break;case`roar`:this.once(`shout`,i.shout)&&this.fx.onPhaseRoar?.(this)}if(r>=a1[i.clip]/(this.anim.current?.timeScale||1)-.25){if(n.name===`bite`&&this.phase===2&&!n.combo&&Math.random()<.5){this.begin(`bite`),this.attack.combo=!0;return}this.rest(this.phase===2?q1(.3,.8):q1(.6,1.3))}}get hitActive(){let{attack:e}=this;if(this.state!==`attack`||!e?.def.hit)return!1;let[t,n]=e.def.hit,r=this.clipTime;return r>=t&&r<=n}biteStep(e,t){if(t>.5&&t<.66){let t=1.2*R1/.16*e;this.move(Math.sin(this.facing)*t,Math.cos(this.facing)*t)}this.once(`snap`,.58)&&this.fx.onBite?.(this)}tailStep(e){let t=B.clamp((e-.45)/.9,0,1),n=t*t*t*(t*(t*6-15)+10);this.facing=this.attack.startFacing+n*Math.PI*2,this.once(`whoosh`,.62)&&this.fx.onTailWhoosh?.(this)}breathStep(e,t){let[n,r]=this.attack.def.fire;this.emberBoost=t<n?B.smoothstep(t,.2,1.05)*1.6:t<r?1.2:0,this.once(`inhale`,.15)&&this.fx.onInhale?.(this),t>=n&&t<=r&&this.fx.onBreath?.(this,e)}takeOff(){this.cooldown.air=G1.air*(this.phase===2?.75:1),this.air={step:`takeoff`,shots:this.phase===2?3:1,fired:0},this.anim.play(`takeoff`,{fade:.25}),this.enter(`air`),this.fx.onTakeOff?.(this)}updateAir(e,t){let{air:n}=this,r=this.stateTime;if(n.step===`takeoff`)this.height=p1(r),this.turnToward(e,t.pos.x,t.pos.z,H1.idle),r>.5&&this.pullIn(e),r>=a1.takeoff-.1&&(n.step=`hover`,n.time=0,this.anim.play(`hover`,{fade:.3}));else if(n.step===`hover`){n.time+=e,this.height=c1+Math.sin(n.time*2.2)*.25,this.turnToward(e,t.pos.x,t.pos.z,H1.track);let r=t.pos.x-this.pos.x,i=t.pos.z-this.pos.z,a=Math.hypot(r,i),o=B.clamp(a-9,-2,2)*e;this.move(r/(a||1)*o,i/(a||1)*o),this.pullIn(e);let s=.7+n.fired*.75,c=n.fired<n.shots&&n.time>s-.45;this.jaw=c?.55:0,this.emberBoost=c?1.2:.4,n.fired<n.shots&&n.time>=s&&(n.fired+=1,this.fx.onFireball?.(this,t)),n.time>.9+n.shots*.75&&(n.step=`dive`,n.from=this.pos.clone(),n.to=t.pos.clone().addScaledVector(t.vel,.45),this.arena.resolve(n.to,B1),this.stateTime=0,this.anim.play(`dive`,{fade:.25}),this.fx.onDive?.(this))}else this.height=Math.max(0,h1(r)),r<.4&&this.turnToward(e,n.to.x,n.to.z,H1.track*1.5),this.pos.lerpVectors(n.from,n.to,g1(r)),r>=.95&&!n.hit&&(n.hit=!0,this.height=0,this.fx.onDiveImpact?.(this,this.pos)),r>=a1.dive-.2&&(this.height=0,this.air=null,this.rest(this.phase===2?.5:.9))}pullIn(e){let t=Math.hypot(this.pos.x,this.pos.z);if(t<=V1)return;let n=t-(t-V1)*(1-Math.exp(-e*2));this.pos.x*=n/t,this.pos.z*=n/t}receive(e,t){return this.targetable?(this.hp-=e,this.flash=1,this.hp<=0?(this.hp=0,this.die(),`killed`):(!(this.state===`air`||this.state===`attack`&&this.attack?.name===`roar`)&&this.grounded&&(this.poise+=t,this.poise>=z1&&(this.poise=0,this.attack=null,this.anim.play(`stagger`,{fade:.15}),this.enter(`stagger`),this.fx.onStagger?.(this))),`hit`)):`ignored`}die(){this.attack=null,this.air=null,this.deathTime=0,this.anim.play(`death`,{fade:.25}),this.enter(`dead`),this.fx.onDeath?.(this)}updateDeath(e){this.height=Math.max(0,this.height-e*9),this.deathTime+=e,this.deathTime>=1.72&&!this.crashed&&(this.crashed=!0,this.fx.onCrash?.(this)),this.deathTime>=2.1&&!this.neckDown&&(this.neckDown=!0,this.fx.onNeckFall?.(this)),this.deathTime>=a1.death+1.5&&!this.over&&(this.over=!0,this.fx.onFallen?.(this))}pushOut(e,t){!this.root.visible||this.height>2.5||[this.points.body0,this.points.body1,this.points.chest].forEach((n,r)=>{let i=this.point(n,this.w),a=(r===2?1:.95)*R1+t,o=e.pos.x-i.x,s=e.pos.z-i.z,c=Math.hypot(o,s);c>=a||c<1e-4||(e.pos.x=i.x+o/c*a,e.pos.z=i.z+s/c*a)})}},X1=class{constructor(e){this.sound=e}get on(){return!!this.sound.ctx}roar(e=1,t=0){if(!this.on)return;let n=this.sound,r=2.6*e;[43,44.3,64.5,87,131].forEach((i,a)=>{n.tone(i,{at:t,length:r,volume:(.13-a*.018)*e,type:`sawtooth`,glide:.62})}),n.tone(330,{at:t+.05,length:r*.8,volume:.035*e,type:`square`,glide:.55}),n.burst({at:t,length:r*.9,volume:.32*e,from:520,to:160,q:1.6,wet:!0}),n.burst({at:t+.1,length:r*.7,volume:.16*e,from:1900,to:700,q:2.5,wet:!0})}distantRoar(){if(!this.on)return;let e=this.sound;[38,57].forEach(t=>e.tone(t,{length:3.4,volume:.07,type:`triangle`,glide:.7})),e.burst({length:3.2,volume:.14,type:`lowpass`,from:380,to:90,wet:!0})}flap(e=1){if(!this.on||e<.05)return;let t=this.sound;t.burst({length:.42,volume:.34*e,type:`lowpass`,from:520,to:70}),t.tone(36,{length:.3,volume:.16*e,glide:.7,wet:!1})}inhale(){this.on&&this.sound.burst({length:1,volume:.13,from:180,to:1100,q:.9,wet:!0})}breath(e=1.7){if(!this.on)return;let t=this.sound;t.burst({length:e,volume:.32,from:700,to:1300,q:.45,wet:!0}),t.burst({length:e,volume:.3,type:`lowpass`,from:420,to:160}),t.tone(52,{length:e,volume:.1,type:`sawtooth`,glide:.85})}fireball(){this.on&&this.sound.burst({length:.7,volume:.24,from:260,to:1500,q:.7,wet:!0})}bite(){if(!this.on)return;let e=this.sound;e.burst({length:.12,volume:.36,type:`highpass`,from:2400,to:900}),e.tone(95,{length:.22,volume:.2,type:`triangle`,glide:.5,wet:!1})}whoosh(){this.on&&this.sound.burst({length:.8,volume:.36,from:180,to:900,q:.9})}thud(e=1){this.on&&(this.sound.boom(e),this.sound.burst({length:.5*e,volume:.25*e,type:`lowpass`,from:300,to:50}))}},Z1=520,Q1=140,$1=260,e0=19,t0=.12,n0=21,r0=5.5;function i0(e,t){return e<.18?t.set(1,.92-e,.62-e*2):e<.55?t.set(1,.74-(e-.18)*1.1,.25-(e-.18)*.5):t.set(1-(e-.55)*.8,.33-(e-.55)*.55,.06)}function a0(e){return new ro({uniforms:{map:{value:e},pixelRatio:{value:Math.min(window.devicePixelRatio,1.25)}},vertexShader:`
      attribute float alpha; attribute float size;
      uniform float pixelRatio; varying float vAlpha;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * pixelRatio * (260.0 / max(0.1, -mv.z));
        gl_Position = projectionMatrix * mv; vAlpha = alpha;
      }`,fragmentShader:`
      uniform sampler2D map; varying float vAlpha;
      void main() {
        float a = texture2D(map, gl_PointCoord).a * vAlpha;
        if (a < 0.003) discard;
        gl_FragColor = vec4(vec3(0.05, 0.035, 0.03), a);
      }`,transparent:!0,depthWrite:!1})}var o0=class{constructor(e,t){this.points=e,this.max=t,this.life=new Float32Array(t),this.span=new Float32Array(t).fill(1),this.vel=new Float32Array(t*3),this.base=new Float32Array(t),this.cursor=0}spawn(e,t,n,r,i,a,o,s){let c=this.cursor;this.cursor=(this.cursor+1)%this.max,this.points.geometry.attributes.position.setXYZ(c,e,t,n);let l=c*3;return this.vel[l]=r,this.vel[l+1]=i,this.vel[l+2]=a,this.life[c]=this.span[c]=o,this.base[c]=s,c}clear(){this.life.fill(0),this.points.geometry.attributes.alpha.array.fill(0),this.points.geometry.attributes.alpha.needsUpdate=!0}},s0=class{constructor(e,t,n){this.sound=n,this.flames=new o0(Zf(Z1,t.puff),Z1),this.smoke=new o0(new Oa(new Br,a0(t.puff)),Q1);let r=this.smoke.points.geometry;r.setAttribute(`position`,new Tr(new Float32Array(420),3)),r.setAttribute(`alpha`,new Tr(new Float32Array(Q1),1)),r.setAttribute(`size`,new Tr(new Float32Array(Q1),1)),this.smoke.points.frustumCulled=!1,this.smoke.points.renderOrder=3,this.flames.points.renderOrder=4,e.add(this.smoke.points,this.flames.points),this.light=new ds(0xff6a24,0,22,1.6),e.add(this.light),this.glow=0,this.carry=0,this.balls=[],this.patches=[],this.ballGeo=new Ja(.45,16,12),this.ballMat=new vi({color:new G(1,.55,.2).multiplyScalar(4)}),this.scene=e,this.color=new G,this.tmp=new H,this.side=new H,this.up=new H,this.breathing=!1}breathe(e,t,n){for(this.breathing=!0,this.carry+=e*$1,this.side.crossVectors(n,jn.DEFAULT_UP).normalize(),this.up.crossVectors(this.side,n);this.carry>=1;){--this.carry;let e=.1+Math.random()*.06,r=Math.random()*Math.PI*2,i=Math.sqrt(Math.random())*e,a=e0*(.75+Math.random()*.4),o=this.tmp.copy(n).addScaledVector(this.side,Math.cos(r)*i).addScaledVector(this.up,Math.sin(r)*i).normalize(),s=Math.random()*.4;this.flames.spawn(t.x+o.x*s,t.y+o.y*s,t.z+o.z*s,o.x*a,o.y*a,o.z*a,.55+Math.random()*.35,.5+Math.random()*.5)}this.light.position.copy(t).addScaledVector(n,3.5),this.glow=Math.min(1,this.glow+e*8)}launch(e,t){let n=new Ai(this.ballGeo,this.ballMat);n.position.copy(e);let r=e.distanceTo(t)/n0,i=new H().subVectors(t,e).divideScalar(r);i.y+=3*r,this.scene.add(n),this.balls.push({mesh:n,vel:i}),this.sound.fireball?.()}ignite(e,t=1.5){this.patches.push({pos:e.clone().setY(0),radius:t,life:r0,carry:0})}burst(e,t=90,n=1){for(let r=0;r<t;r+=1){let t=this.tmp.randomDirection();t.y=Math.abs(t.y)*.9+.1;let r=(3+Math.random()*6)*n;this.flames.spawn(e.x,Math.max(e.y,t0),e.z,t.x*r,t.y*r,t.z*r,.5+Math.random()*.5,.7+Math.random()*.8)}for(let n=0;n<t/6;n+=1){let t=this.tmp.randomDirection();this.smoke.spawn(e.x+t.x,Math.max(e.y,.5),e.z+t.z,t.x*1.5,1.4+Math.random(),t.z*1.5,2.2+Math.random(),2.2+Math.random()*1.5)}this.light.position.set(e.x,Math.max(1.5,e.y),e.z),this.glow=1.6}clear(){this.flames.clear(),this.smoke.clear(),this.balls.forEach(e=>this.scene.remove(e.mesh)),this.balls=[],this.patches=[],this.glow=0,this.light.intensity=0}patchAt(e){return this.patches.some(t=>t.life>.4&&Math.hypot(e.x-t.pos.x,e.z-t.pos.z)<t.radius)}update(e,t){this.updateBalls(e,t),this.updatePatches(e),this.updateFlames(e),this.updateSmoke(e),this.breathing||(this.glow*=Math.exp(-e*4)),this.breathing=!1;let n=.75+.25*Math.sin(performance.now()*.031)*Math.sin(performance.now()*.017);this.light.intensity=this.glow*60*n}updateBalls(e,t){this.balls=this.balls.filter(n=>{n.vel.y-=6*e,n.mesh.position.addScaledVector(n.vel,e);let r=n.mesh.position;for(let e=0;e<4;e+=1)this.flames.spawn(r.x,r.y,r.z,(Math.random()-.5)*2,(Math.random()-.5)*2,(Math.random()-.5)*2,.35,.9);return this.light.position.copy(r),this.glow=Math.max(this.glow,.7),r.y>.3||(this.scene.remove(n.mesh),t(r.clone().setY(0)),!1)})}updatePatches(e){this.patches=this.patches.filter(t=>{for(t.life-=e,t.carry+=e*26*Math.min(1,t.life);t.carry>=1;){--t.carry;let e=Math.random()*Math.PI*2,n=Math.sqrt(Math.random())*t.radius;this.flames.spawn(t.pos.x+Math.cos(e)*n,t0,t.pos.z+Math.sin(e)*n,0,1.8+Math.random()*2.2,0,.5+Math.random()*.4,.5+Math.random()*.4)}return t.life>0})}updateFlames(e){let{flames:t}=this,n=t.points.geometry.attributes,r=Math.exp(-e*1.6);for(let i=0;i<Z1;i+=1){if(t.life[i]<=0||(t.life[i]-=e,t.life[i]<=0)){n.alpha.setX(i,0);continue}let a=i*3,o=t.vel;o[a]*=r,o[a+1]=o[a+1]*r+e*2.6,o[a+2]*=r;let s=n.position.getY(i)+o[a+1]*e;s<t0&&(s=t0,o[a]*=1.08,o[a+2]*=1.08,o[a+1]=Math.abs(o[a+1])*.15),n.position.setXYZ(i,n.position.getX(i)+o[a]*e,s,n.position.getZ(i)+o[a+2]*e);let c=1-t.life[i]/t.span[i];i0(c,this.color),n.tint.setXYZ(i,this.color.r*2.2,this.color.g*2.2,this.color.b*2.2),n.alpha.setX(i,Math.min(1,c*10)*(1-c)**1.3*.55),n.size.setX(i,t.base[i]*(.6+c*3.2)),c>.6&&Math.random()<e*1.4&&this.smoke.spawn(n.position.getX(i),s+.3,n.position.getZ(i),o[a]*.3,1.2,o[a+2]*.3,1.8+Math.random(),1.6+Math.random())}n.position.needsUpdate=n.alpha.needsUpdate=n.size.needsUpdate=n.tint.needsUpdate=!0}updateSmoke(e){let{smoke:t}=this,n=t.points.geometry.attributes,r=Math.exp(-e*.9);for(let i=0;i<Q1;i+=1){if(t.life[i]<=0||(t.life[i]-=e,t.life[i]<=0)){n.alpha.setX(i,0);continue}let a=i*3,o=t.vel;o[a]*=r,o[a+2]*=r,n.position.setXYZ(i,n.position.getX(i)+o[a]*e,n.position.getY(i)+o[a+1]*e,n.position.getZ(i)+o[a+2]*e);let s=1-t.life[i]/t.span[i];n.alpha.setX(i,Math.min(1,s*4)*(1-s)*.32),n.size.setX(i,t.base[i]*(1+s*2.5))}n.position.needsUpdate=n.alpha.needsUpdate=n.size.needsUpdate=!0}};function c0(e,t,n,r=11,i=.7,a=.2){let o=new H().subVectors(e,t),s=o.dot(n);return s<0||s>r?!1:o.addScaledVector(n,-s).length()<i+s*a}var l0=[1,.45,.12],u0={speed:7,max:7.5,damage:14},d0=[.55,.47,.4],f0=.2,p0=6,m0=3,h0=2.6,g0=3.6,_0=3.4,v0=7,y0=.75*Q_,b0=.45*Q_,x0=12,S0=[[`body0`,1.1],[`body1`,1.1],[`chest`,1.05],[`neck3`,.6],[`head`,.6],[`tail2`,.65],[`tail4`,.5]],C0={damage:30,knockdown:!1},w0={damage:26,knockdown:!0},T0=class{constructor(e,t,n,r,i,a){this.host=a,this.voice=new X1(a.sound),this.fire=new s0(a.scene,n,this.voice),this.dragon=new Y1(e,t,this.handlers()),a.scene.add(this.dragon.root),this.shadow=new I_(a.scene,r,7.5),this.shadow.mesh.visible=!1,this.cinema=new F1(i),this.cinematic=!1,this.chip=0,this.v={a:new H,b:new H,c:new H,d:new H,e:new H}}get name(){return L1}get hpRatio(){return this.dragon.hp/I1}begin(e,t){this.fire.clear();let n=A1(e.pos,e.facing,t);this.dragon.fly(n),this.cinema.start(n,e.pos),this.cinematic=!0,this.chip=0,this.shadow.mesh.visible=!0,t||this.voice.distantRoar()}hide(){this.dragon.reset(),this.fire.clear(),this.cinematic=!1,this.shadow.mesh.visible=!1}handlers(){let e=this,{host:t}=this,n=(e,n=30)=>Math.max(0,1-e.distanceTo(t.player.pos)/n),r=(n,r)=>{t.shake(n,r),e.cinematic&&e.cinema.addShake(n*.8)};return{onFlap(i){let a=i.root.position;e.voice.flap(n(a,40)*(i.state===`flight`?.8:1)),i.height<7&&(r(.12*(1-i.height/7),a),t.sparks.emit(e.v.a.set(a.x,.15,a.z),14,{color:d0,speed:6,life:1.1,size:.18,gravity:.6}))},onLand(n){e.voice.thud(1.3),r(1.1,n.pos),t.sparks.emit(e.v.a.set(n.pos.x,.2,n.pos.z),120,{color:d0,speed:9,life:1.6,size:.22,gravity:.4}),t.hazards.flashAt(n.pos,.6)},onIntroRoar(n){e.voice.roar(1.2),r(1.2,n.pos),t.hud.showBoss(L1,!0),t.onFightStart()},onPhaseTwo(){t.onPhaseTwo()},onPhaseRoar(n){e.voice.roar(1.25),r(1.3,n.pos),n.mouth(e.v.a),e.fire.burst(e.v.a,60,.7),t.player.pos.distanceTo(n.pos)<v0&&t.applyHit({damage:10,from:n.pos,knockdown:!0,blockable:!1})},onBite(t){e.voice.bite(),r(.25,t.pos)},onTailWhoosh(){e.voice.whoosh()},onInhale(){e.voice.inhale(),e.voice.breath(1.8)},onBreath(t,n){e.breathFrame(t,n)},onStomp(n,i){e.voice.thud(1.2),r(1.2,i);let a=e.v.e.copy(i).setY(.1);t.sparks.emit(a,90,{color:l0,speed:8,life:1,size:.14,gravity:-6,spread:e.v.b.set(0,1,0)}),n.phase===2&&(t.hazards.wave(a,u0),e.fire.ignite(a,2.2)),t.player.pos.distanceTo(a)<_0&&t.applyHit({damage:34,from:a,knockdown:!0,blockable:!1})},onTakeOff(t){e.voice.roar(.6),r(.5,t.pos)},onFireball(t,n){let r=t.mouth(e.v.a).clone(),i=e.v.b.copy(n.pos).addScaledVector(n.vel,.55).setY(0);e.fire.launch(r,i)},onDive(){e.voice.roar(.8)},onDiveImpact(n,i){e.voice.thud(1.6),r(1.5,i);let a=e.v.e.copy(i).setY(.1);t.sparks.emit(a,140,{color:d0,speed:10,life:1.6,size:.22,gravity:.3}),t.hazards.flashAt(a,.8),t.player.pos.distanceTo(a)<g0&&t.applyHit({damage:40,from:a,knockdown:!0,blockable:!1})},onStagger(n){t.sound.clang(1.2,.5),n.chest(e.v.a),t.sparks.emit(e.v.a,50,{color:l0,speed:4,life:1,size:.13,gravity:-4})},onDeath(n){t.player.locked=!1,e.voice.roar(1.1),e.fire.clear(),r(.6,n.pos),t.onDragonDown()},onCrash(n){e.voice.thud(1.4),r(1,n.pos),t.sparks.emit(e.v.a.set(n.pos.x,.2,n.pos.z),120,{color:d0,speed:8,life:1.8,size:.24,gravity:.3})},onNeckFall(n){e.voice.thud(.8),n.point(n.points.snout,e.v.a).setY(.2),t.sparks.emit(e.v.a,60,{color:d0,speed:5,life:1.4,size:.2,gravity:.3})},onFallen(n){n.chest(e.v.a),t.sparks.emit(e.v.a,260,{color:l0,speed:5,life:2.6,size:.15,gravity:.9}),t.onDragonSlain()}}}breathFrame(e,t){let n=e.mouth(this.v.a),r=e.breathDir(this.v.b);if(this.fire.breathe(t,n,r),r.y<-.05){let e=Math.min(x0,n.y/-r.y),i=this.v.c.copy(n).addScaledVector(r,e).setY(0);this.patchTimer=(this.patchTimer??0)-t,this.patchTimer<=0&&e<x0&&(this.patchTimer=.28,this.fire.ignite(i,1.3))}let i=this.host.player.pos;c0(this.v.d.set(i.x,i.y+1,i.z),n,r,x0,.6,.18)&&this.scorch(p0,n)}scorch(e,t){this.chip>0||(this.chip=f0,this.host.applyHit({damage:e,from:t,chip:!0})!==`ignored`&&this.host.sparks.emit(this.v.e.copy(this.host.player.pos).setY(1),10,{color:l0,speed:2,life:.6,size:.1,gravity:2}))}update(e,t){let{dragon:n}=this;this.chip-=e,n.update(e,t),this.fire.update(e,e=>this.explode(e)),this.fire.patchAt(t.pos)&&t.pos.y<.5&&this.scorch(m0,t.pos),this.shadow.update(n.pos.x,0,n.pos.z,Math.max(0,n.height-1)*.4),this.shadow.mesh.visible=n.root.visible,this.cinematic&&[`idle`,`stalk`,`attack`].includes(n.state)&&(this.cinematic=!1)}updateCamera(e){return this.cinematic?(this.cinema.update(e,this.dragon),!0):!1}explode(e){let{host:t}=this;this.voice.thud(.9),this.fire.burst(e,110,1),this.fire.ignite(e,1.9),t.shake(.7,e),t.player.pos.distanceTo(e)<h0&&t.applyHit({damage:26,from:e,knockdown:!0,blockable:!1})}playerStrikes(e,t){let{dragon:n}=this;if(!e.sweep.active||!n.targetable)return;let{a:r,b:i,c:a}=this.v;for(let o of n.hurt)if(n.point(o.a,r),n.point(o.b,i),e.sweep.test(r,i,o.r,a)){t(o.mult,a,n.receive.bind(n));return}}dragonStrikes(e){let{dragon:t}=this;if(!e.alive||!t.hitActive||t.attack.landed)return;let{a:n,b:r,c:i,d:a}=this.v;e.capsule(i,a);let o=.34,s=null;if(t.attack.name===`bite`?(t.point(t.points.snout,n),t.bones.head.getWorldPosition(r),_g(n,r,i,a)<y0+o&&(s=C0)):s=t.tailBlade.some(e=>_g(t.point(e.a,n),t.point(e.b,r),i,a)<b0+o)?w0:null,!s)return;let c=s===w0?t.point(t.points.tailMid,n):t.pos;this.host.applyHit({damage:s.damage*(t.phase===2?1.15:1),from:c,knockdown:s.knockdown,blockable:!0})!==`ignored`&&(t.attack.landed=!0)}keepCameraOut(e){let{dragon:t}=this;if(!t.root.visible)return;let n=e.position,r=this.v.e,i=e=>{let t=n.distanceTo(r);t<e&&t>1e-4&&n.sub(r).multiplyScalar(e/t).add(r)};S0.forEach(([e,n])=>{t.points[e]?t.point(t.points[e],r):t.bones[e].getWorldPosition(r),i(n*Q_)})}separate(e,t){this.dragon.pushOut(e,t)}lockPoint(e){return this.dragon.chest(e)}},E0=4,D0=.18,O0=-1e3;function k0(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i,i+=1){let[o,s]=n[i],[c,l]=n[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}function A0(e,t=0){let n=1/0,r=1/0,i=-1/0,a=-1/0;return e.forEach(([e,t])=>{n=Math.min(n,e),r=Math.min(r,t),i=Math.max(i,e),a=Math.max(a,t)}),[n-t,r-t,i+t,a+t]}function j0(e,t,n,r){if(e.type===`circle`){let i=t-e.c[0],a=n-e.c[1],o=Math.hypot(i,a)||1e-6;return r[0]=o-e.r,r[1]=i/o,r[2]=a/o,r}if(e.type===`seg`){let[i,a]=e.a,o=e.b[0]-i,s=e.b[1]-a,c=o*o+s*s||1e-6,l=Math.max(0,Math.min(1,((t-i)*o+(n-a)*s)/c)),u=t-(i+o*l),d=n-(a+s*l),f=Math.hypot(u,d)||1e-6;return r[0]=f-e.r,r[1]=u/f,r[2]=d/f,r}let i=t-e.c[0],a=n-e.c[1],o=i*e.cos+a*e.sin,s=-i*e.sin+a*e.cos,c=Math.abs(o)-e.hw,l=Math.abs(s)-e.hd,u,d,f;if(c>0||l>0){let e=Math.max(c,0),t=Math.max(l,0);f=Math.hypot(e,t),u=Math.sign(o)*e/(f||1),d=Math.sign(s)*t/(f||1)}else c>l?(f=c,u=Math.sign(o)||1,d=0):(f=l,u=0,d=Math.sign(s)||1);return r[0]=f,r[1]=u*e.cos-d*e.sin,r[2]=u*e.sin+d*e.cos,r}function M0(e){if(e.type===`circle`)return A0([e.c],e.r);if(e.type===`seg`)return A0([e.a,e.b],e.r);let t=Math.hypot(e.hw,e.hd);return A0([e.c],t)}var N0=class{constructor(){this.cells=new Map}add(e,[t,n,r,i]){for(let a=Math.floor(t/E0);a<=Math.floor(r/E0);a+=1)for(let t=Math.floor(n/E0);t<=Math.floor(i/E0);t+=1){let n=`${a},${t}`;this.cells.has(n)||this.cells.set(n,[]),this.cells.get(n).push(e)}}at(e,t){return this.cells.get(`${Math.floor(e/E0)},${Math.floor(t/E0)}`)??[]}},P0=class{constructor(e){this.floors=new N0,this.solids=new N0,this.ceilings=new N0,this.scratch=[0,0,0],e.floors.forEach(e=>{let t={...e,box:A0(e.pts)};if(e.ramp){let[n,r]=e.ramp.from,i=e.ramp.to[0]-n,a=e.ramp.to[1]-r;t.rampAxis=[n,r,i,a,i*i+a*a||1]}this.floors.add(t,t.box)}),e.solids.forEach(e=>{let t={...e,top:e.top??99};e.type===`box`&&(t.cos=Math.cos(e.rot??0),t.sin=Math.sin(e.rot??0)),this.solids.add(t,M0(t))}),(e.ceilings??[]).forEach(e=>this.ceilings.add({...e,box:A0(e.pts)},A0(e.pts)))}floorHeight(e,t,n){if(!e.ramp)return e.h;let[r,i,a,o,s]=e.rampAxis,c=Math.max(0,Math.min(1,((t-r)*a+(n-i)*o)/s));return e.ramp.h0+(e.ramp.h1-e.ramp.h0)*c}groundHeight(e,t){let n=O0;return this.floors.at(e,t).forEach(r=>{let[i,a,o,s]=r.box;e<i||e>o||t<a||t>s||!k0(e,t,r.pts)||(n=Math.max(n,this.floorHeight(r,e,t)))}),n}ceiling(e,t){let n=1/0;return this.ceilings.at(e,t).forEach(r=>{k0(e,t,r.pts)&&(n=Math.min(n,r.h))}),n}resolve(e,t){let n=this.scratch;for(let r=0;r<2;r+=1)this.solids.at(e.x,e.z).forEach(r=>{if(e.y>=r.top-.55||(j0(r,e.x,e.z,n),n[0]>=t))return;let i=t-n[0];e.x+=n[1]*i,e.z+=n[2]*i});return e}blocked(e,t,n,r){let i=this.scratch;return this.solids.at(e,n).some(a=>t<a.top-.55&&j0(a,e,n,i)[0]<r)}clearance(e,t,n,r,i=.3,a=1.6){let o=n-e,s=r-t,c=Math.hypot(o,s);if(c<1e-4)return 1;let l=Math.ceil(c/D0),u=this.scratch;for(let n=1;n<=l;n+=1){let r=n/l,c=e+o*r,d=t+s*r;if(this.solids.at(c,d).some(e=>e.top>a-.4&&j0(e,c,d,u)[0]<i))return Math.max(0,(n-1)/l)}return 1}sightBlocked(e,t,n,r,i){return this.clearance(e,t,n,r,.05,i+.6)<.999}};function F0(e,t,n,r,{a:i,b:a},o){let s=n-e,c=r-t,l=a.x-i.x,u=a.y-i.y,d=s*u-c*l;if(Math.abs(d)<1e-6)return 1;let f=i.x-e,p=i.y-t,m=(f*u-p*l)/d,h=(f*c-p*s)/d;return m<0||m>1||h<0||h>1?1:Math.max(0,m-o/Math.hypot(s,c))}var I0=class{constructor(e){this.current=e,this.cameraWalls=null}groundHeight(e,t){return this.current.groundHeight(e,t)}resolve(e,t){return this.current.resolve(e,t)}clearance(e,t,n,r,i,a){let o=this.current.clearance(e,t,n,r,i,a);return(this.cameraWalls?.()??[]).reduce((a,o)=>o.solid?Math.min(a,F0(e,t,n,r,o,i??.3)):a,o)}ceiling(e,t){return this.current.ceiling?.(e,t)??1/0}blocked(e,t,n,r){return this.current.blocked?.(e,t,n,r)??!1}sightBlocked(e,t,n,r,i){return this.current.sightBlocked?.(e,t,n,r,i)??!1}},L0=(e,t,n)=>{let r=t.lastIndexOf(`?`),i=e[r===-1||r<t.lastIndexOf(`/`)?t:t.slice(0,r)];return i?typeof i==`function`?i():Promise.resolve(i):new Promise((e,r)=>{(typeof queueMicrotask==`function`?queueMicrotask:setTimeout)(r.bind(null,Error(`Unknown variable dynamic import: `+t+(t.split(`/`).length===n?``:`. Note that variables only represent file names one level deep.`))))})},R0={zone1:{zenith:2763827,horizon:9073762,sunGlow:0xffa060,sunDir:[-.75,.32,.3],sunColor:0xffc79a,sunIntensity:2.4,skyLight:9079446,groundLight:2760986,hemiIntensity:1.1,fog:7234136,fogDensity:.021,fireColor:0xff8a3a,firePower:16,ashColor:0xc9c2b8,envIntensity:.25,exposure:1},zone2:{zenith:329483,horizon:1119515,sunGlow:2765892,sunDir:[.25,.9,.35],sunColor:8030376,sunIntensity:.35,skyLight:4871270,groundLight:920586,hemiIntensity:.5,fog:724240,fogDensity:.045,fireColor:0xffaa55,firePower:12,ashColor:9210500,envIntensity:.08,exposure:1.1},zone3:{zenith:5204626,horizon:0xe9d6b8,sunGlow:0xffd9a0,sunDir:[.2,.42,-.88],sunColor:0xfff0d8,sunIntensity:2.8,skyLight:0xb4c4dc,groundLight:5918792,hemiIntensity:1.25,fog:0xd9cdb9,fogDensity:.011,fireColor:0xffb060,firePower:10,ashColor:0xf4efe4,envIntensity:.35,exposure:.95}},z0=`modulepreload`,B0=function(e,t){return new URL(e,t).href},V0={},H0={},U0=function(e){return e.pathname.endsWith(`.css`)},W0=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},G0=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=B0(t,n);let r=s(t),i=U0(r);return W0(V0,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?H0[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:z0,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete H0[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(H0[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},K0=[`wall`,`flag`,`ground`,`wood`,`iron`],q0=6,J0={normal:1024,high:2048},Y0=24,X0=110,Z0=700,Q0=26,$0=new Set([`Z_Ground`,`Z_Flag`,`Z_Water`,`Z_Mist`,`Z_Glow`]),ev={brazier:{size:1,power:1},candle:{size:.45,power:.75}},tv=1.6,nv=null;async function rv(e,n){if(nv)return nv;let r=new qo,i=Math.min(8,e.capabilities.getMaxAnisotropy()),a=async(e,a)=>{let o=await r.loadAsync(`${n}tex/${e}`);return o.flipY=!1,o.wrapS=t,o.wrapT=t,o.colorSpace=a?Ge:``,o.anisotropy=i,o},o=await Promise.all(K0.map(async e=>[e,{color:await a(`${e}_color.jpg`,!0),normal:await a(`${e}_normal.jpg`,!1),orm:await a(`${e}_orm.jpg`,!1)}]));return nv=Object.fromEntries(o)}function iv(e,t={}){return new ao({map:e.color,normalMap:e.normal,normalScale:new V(1,-1),aoMap:e.orm,roughnessMap:e.orm,metalnessMap:e.orm,roughness:1,metalness:0,...t})}function av(e){return{Z_Wall:iv(e.wall,{envMapIntensity:.4}),Z_Flag:iv(e.flag,{envMapIntensity:.35}),Z_Ground:iv(e.ground,{envMapIntensity:.25}),Z_Wood:iv(e.wood,{envMapIntensity:.3}),Z_Iron:iv(e.iron,{metalness:1,envMapIntensity:.7}),Z_Scorch:iv(e.wall,{color:2827554,envMapIntensity:.2}),Z_Dark:new ao({color:460293,roughness:1}),Z_Cloth:new ao({color:3806482,roughness:.95,side:2}),Z_Bone:new ao({color:0xb8ab90,roughness:.75,envMapIntensity:.3}),Z_Wax:new ao({color:0xe6d6b4,roughness:.6,emissive:3810320}),Z_Scale:new ao({color:526346,roughness:.22,metalness:.7,envMapIntensity:1.2,side:2}),Z_Water:new ao({color:1321006,roughness:.05,metalness:.2,envMapIntensity:2.5,transparent:!0,opacity:.72,depthWrite:!1}),Z_Mist:new ao({color:0xeee6da,roughness:1,envMapIntensity:0}),Z_Glow:new ao({color:0,emissive:0xffd49a,emissiveIntensity:2.6,side:2}),Z_Gold:new ao({color:0xc9a050,roughness:.32,metalness:1,envMapIntensity:1.1})}}function ov(e,t){e.traverse(e=>{if(!e.isMesh)return;let n=Object.keys(t).find(t=>e.material.name.startsWith(t));if(!n)throw Error(`구역 재질 ${e.material.name} 을(를) 모릅니다`);e.material=t[n],e.castShadow=!$0.has(n),e.receiveShadow=!0})}function sv(e){let t=new ro({side:1,depthWrite:!1,fog:!1,uniforms:{zenith:{value:new G(e.zenith)},horizon:{value:new G(e.horizon)},glow:{value:new G(e.sunGlow)},sunDir:{value:new H(...e.sunDir).normalize()}},vertexShader:`varying vec3 vDir;
      void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 zenith; uniform vec3 horizon; uniform vec3 glow; uniform vec3 sunDir; varying vec3 vDir;
      void main() {
        float up = clamp(vDir.y, 0.0, 1.0);
        vec3 col = mix(horizon, zenith, pow(up, 0.55));
        float sun = max(dot(normalize(vDir), sunDir), 0.0);
        col += glow * (pow(sun, 6.0) * 0.5 + pow(sun, 60.0) * 1.2) * (1.0 - up * 0.6);
        gl_FragColor = vec4(col, 1.0);
      }`}),n=new Ai(new Ja(X0,32,16),t);return n.frustumCulled=!1,n.renderOrder=-1,n}var cv=class{constructor(e,t){let n=new Float32Array(Z0*3);this.seed=new Float32Array(Z0);for(let e=0;e<Z0;e+=1)n[e*3]=(Math.random()-.5)*Q0*2,n[e*3+1]=Math.random()*14,n[e*3+2]=(Math.random()-.5)*Q0*2,this.seed[e]=Math.random()*10;let r=new Br;r.setAttribute(`position`,new Tr(n,3)),this.points=new Oa(r,new Ca({map:e,color:t,size:.07,transparent:!0,opacity:.65,depthWrite:!1,sizeAttenuation:!0})),this.points.frustumCulled=!1,this.time=0,this.drift=0}update(e,t){this.time+=e;let n=this.points.geometry.attributes.position.array;for(let r=0;r<Z0;r+=1){let i=r*3,a=this.seed[r];n[i]+=Math.sin(this.time*.7+a)*.25*e+.18*e+this.drift*(.7+a%1*.6)*e,n[i+1]-=(.35+a%1*.3)*e,n[i+2]+=Math.cos(this.time*.5+a*1.3)*.2*e;let o=n[i]-t.x,s=n[i+2]-t.z;o>Q0?n[i]-=52:o<-26&&(n[i]+=52),s>Q0?n[i+2]-=52:s<-26&&(n[i+2]+=52),n[i+1]<t.y-3&&(n[i+1]+=16)}this.points.geometry.attributes.position.needsUpdate=!0}};function lv(e,{at:t,kind:n=`brazier`,set:r=null},i){let a=ev[n]??ev.brazier,o=new Mn;o.position.set(t[0],t[1],t[2]),o.scale.setScalar(a.size);let s=new di(new Zr({map:e,color:new G(i).multiplyScalar(3),blending:2,depthWrite:!1,transparent:!0}));s.scale.set(.7,.9,1);let c=new di(s.material.clone());return c.material.color=new G(i).multiplyScalar(.8),c.scale.set(2.2,2.2,1),o.add(c,s),{group:o,core:s,halo:c,at:new H(...t),seed:Math.random()*10,power:a.power,set:r,lit:1,want:1}}var uv=class{constructor(e,t,n,r,i){let a=R0[e];this.name=e,this.look=a,this.level=new P0(n),this.markers=n.markers,this.group=new Mn,this.group.name=e,ov(t.scene,av(r)),this.group.add(t.scene),this.fog=new Bn(a.fog,a.fogDensity),this.background=new G(a.horizon),this.sky=sv(a),this.group.add(this.sky),this.sunDir=new H(...a.sunDir).normalize(),this.sun=new ms(a.sunColor,a.sunIntensity),this.sun.castShadow=!0;let o=this.sun.shadow.camera;Object.assign(o,{left:-24,right:Y0,top:Y0,bottom:-24,near:1,far:120}),this.sun.shadow.mapSize.set(J0.normal,J0.normal),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,this.hemi=new Yo(a.skyLight,a.groundLight,a.hemiIntensity),this.group.add(this.sun,this.sun.target,this.hemi),this.fires=(n.markers.lights??[]).map(e=>lv(i.glow,e,a.fireColor)),this.fires.forEach(e=>this.group.add(e.group)),this.pool=Array.from({length:q0},()=>{let e=new ds(a.fireColor,0,13,2);return this.group.add(e),e}),this.extraLights=[],this.ash=new cv(i.puff,a.ashColor),this.group.add(this.ash.points),this.time=0,this.snap=new H}setShadows(e){let t=e!==`off`;if(this.sun.castShadow=t,!t)return;let n=J0[e];this.sun.shadow.mapSize.x!==n&&(this.sun.shadow.mapSize.set(n,n),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null)}setWind(e){this.ash.drift=e}setEffects(e){this.ash.points.visible=e}update(e,t,n){this.time+=e,this.sky.position.copy(n);let r=48/this.sun.shadow.mapSize.x;this.snap.set(Math.round(t.x/r)*r,Math.round(t.y/r)*r,Math.round(t.z/r)*r),this.sun.target.position.copy(this.snap),this.sun.position.copy(this.snap).addScaledVector(this.sunDir,60),this.ash.update(e,t),this.fires.forEach(t=>{let n=.85+Math.sin(this.time*11+t.seed)*.08+Math.sin(this.time*23+t.seed*2)*.07;t.lit=B.clamp(t.lit+Math.sign(t.want-t.lit)*e*tv,0,1);let r=t.lit*t.lit;t.group.visible=r>.01,t.core.scale.set(.6*n*(.4+.6*r),.85*n*r,1),t.halo.material.opacity=.55*n*r,t.flick=n*r}),this.assignLights(t)}setFires(e,t,n=!1){this.fires.forEach(r=>{r.set===e&&(r.want=+!!t,n&&(r.lit=r.want))})}assignLights(e){let t=[...this.fires.filter(e=>e.flick>.01).map(e=>({at:e.at,color:this.look.fireColor,power:this.look.firePower*e.power*e.flick})),...this.extraLights];t.forEach(t=>{t.d=t.at.distanceToSquared(e)}),t.sort((e,t)=>e.d-t.d),this.pool.forEach((e,n)=>{let r=t[n];if(!r){e.intensity=0;return}e.position.copy(r.at),e.color.set(r.color);let i=B.clamp(1-(Math.sqrt(r.d)-18)/10,0,1);e.intensity=r.power*i})}};async function dv(e,{renderer:t,textures:n,onProgress:r=()=>{}}){let i=`./assets/`,[a,o,s]=await Promise.all([rv(t,i),new td().loadAsync(`${i}${e}.glb`,e=>{e.total&&r(e.loaded/e.total)}),L0(Object.assign({"../zones/zone1.json":()=>G0(()=>import(`./zone1-CHpNoIa9.js`),[],import.meta.url),"../zones/zone2.json":()=>G0(()=>import(`./zone2-CACQ-3y5.js`),[],import.meta.url),"../zones/zone3.json":()=>G0(()=>import(`./zone3-D3V1qn86.js`),[],import.meta.url)}),`../zones/${e}.json`,3).then(e=>e.default)]);return new uv(e,o,s,a,n)}var fv=`sanctuary-of-light.journey`,pv=1,mv={vit:{name:`체력`,per:10,base:100},end:{name:`기력`,per:8,base:100},str:{name:`힘`,per:.06,base:1}},hv=20,gv=150,_v=1.15,vv=.08;function yv(){return{version:pv,zone:`zone1`,altar:null,stats:{vit:1,end:1,str:1},shards:0,weapon:0,stones:0,flaskBonus:0,taken:[],bosses:[],altars:[],drop:null}}function bv(e){return e&&e.version===pv&&typeof e.zone==`string`&&e.stats&&[`vit`,`end`,`str`].every(t=>Number.isInteger(e.stats[t])&&e.stats[t]>=1&&e.stats[t]<=hv)&&Number.isFinite(e.shards)&&e.shards>=0&&Array.isArray(e.taken)&&Array.isArray(e.bosses)&&Array.isArray(e.altars)}var xv=class{constructor(e=globalThis.localStorage){this.storage=e,this.state=this.load()}load(){try{let e=this.storage?.getItem(fv),t=e?JSON.parse(e):null;if(bv(t))return{...yv(),...t}}catch{}return yv()}save(){try{this.storage?.setItem(fv,JSON.stringify(this.state))}catch{}}get hasJourney(){return this.state.altars.length>0||this.state.shards>0||this.state.taken.length>0}reset(){this.state=yv(),this.save()}update(e){return this.state={...this.state,...e},this.save(),this.state}get level(){let{vit:e,end:t,str:n}=this.state.stats;return e+t+n-2}get levelCost(){return Math.round(gv*_v**(this.level-1))}canRaise(e){return this.state.stats[e]<hv&&this.state.shards>=this.levelCost}raise(e){if(!this.canRaise(e))return!1;let t=this.levelCost;return this.update({shards:this.state.shards-t,stats:{...this.state.stats,[e]:this.state.stats[e]+1}}),!0}canForge(){return this.state.weapon<5&&this.state.stones>0}forge(){return this.canForge()?(this.update({weapon:this.state.weapon+1,stones:this.state.stones-1}),!0):!1}get maxHp(){return mv.vit.base+mv.vit.per*(this.state.stats.vit-1)}get maxStamina(){return mv.end.base+mv.end.per*(this.state.stats.end-1)}get damageMult(){return(mv.str.base+mv.str.per*(this.state.stats.str-1))*(1+vv*this.state.weapon)}get maxFlasks(){return 4+this.state.flaskBonus}addShards(e){return this.update({shards:this.state.shards+Math.max(0,Math.round(e))})}isTaken(e){return this.state.taken.includes(e)}take(e){return this.isTaken(e)?this.state:this.update({taken:[...this.state.taken,e]})}isBossDown(e){return this.state.bosses.includes(e)}bossDown(e){return this.isBossDown(e)?this.state:this.update({bosses:[...this.state.bosses,e]})}rest(e,t){let n=this.state.altars.includes(t)?this.state.altars:[...this.state.altars,t];return this.update({zone:e,altar:t,altars:n})}dropAt(e,t){let n=this.state.shards;return this.update({shards:0,drop:n>0?{zone:e,at:[t.x,t.y,t.z],amount:n}:null})}recoverDrop(){let{drop:e}=this.state;return e?(this.update({shards:this.state.shards+e.amount,drop:null}),e.amount):0}},Sv=4.2,Cv=1.6,wv=`varying vec2 vUv; varying vec3 vWorld;
void main() {
  vUv = uv;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Tv=`uniform float time; uniform float fade; uniform vec3 tint; varying vec2 vUv; varying vec3 vWorld;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) { float v = 0.0; float a = 0.5; for (int i = 0; i < 4; i++) { v += noise(p) * a; p *= 2.1; a *= 0.5; } return v; }
void main() {
  vec2 p = vUv * vec2(3.0, 3.0);
  float a = fbm(p + vec2(time * 0.25, -time * 0.4));
  float b = fbm(p * 1.7 + vec2(-time * 0.3, time * 0.2) + a);
  float edge = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x) * smoothstep(1.0, 0.7, vUv.y);
  float near = smoothstep(0.5, 2.6, distance(cameraPosition, vWorld));
  float alpha = (0.16 + b * b * 0.6) * edge * fade * near;
  gl_FragColor = vec4(tint * (0.8 + b * 0.5), alpha);
}`,Ev=class{constructor(e,t){this.def=e,this.id=e.id,this.kind=e.kind,this.a=new V(e.a[0],e.a[1]),this.b=new V(e.b[0],e.b[1]);let n=this.a.distanceTo(this.b);this.uniforms={time:{value:0},fade:{value:1},tint:{value:new G(1,.97,.92)}};let r=new ro({uniforms:this.uniforms,vertexShader:wv,fragmentShader:Tv,transparent:!0,depthWrite:!1,side:2});this.mesh=new Ai(new qa(n,Sv),r),this.mesh.position.set((this.a.x+this.b.x)/2,(e.y??0)+Sv/2,(this.a.y+this.b.y)/2),this.mesh.rotation.y=-Math.atan2(this.b.y-this.a.y,this.b.x-this.a.x),this.mesh.renderOrder=2,t.add(this.mesh),this.state=`closed`,this.visible=!0,this.normal=new V(-(this.b.y-this.a.y),this.b.x-this.a.x).normalize(),this.dir=new V(e.face===void 0?0:Math.sin(e.face),e.face===void 0?1:Math.cos(e.face))}setState(e){this.state=e,this.mesh.visible=e!==`open`&&this.visible}setVisible(e){this.visible=e,this.mesh.visible=e&&this.state!==`open`}get solid(){return this.visible&&this.state!==`open`}measure(e,t){let n=this.b.x-this.a.x,r=this.b.y-this.a.y,i=n*n+r*r,a=B.clamp(((e-this.a.x)*n+(t-this.a.y)*r)/i,0,1),o=this.a.x+n*a,s=this.a.y+r*a,c=(e-o)*this.dir.x+(t-s)*this.dir.y;return{dist:Math.hypot(e-o,t-s),side:c,t:a}}block(e,t){let{dist:n,side:r,t:i}=this.measure(e.x,e.z),a=r>=0?1:-1;if((!this.solid||this.keptSide===void 0||n>Cv)&&(this.keptSide=a),!this.solid)return;let o=a!==this.keptSide&&i>.02&&i<.98;if(!o&&n>=t){this.keptSide=a;return}let s=o?this.keptSide:a,c=o?Math.abs(r)+t:t-n;e.x+=this.dir.x*c*s,e.z+=this.dir.y*c*s,this.keptSide=s}update(e){this.uniforms.time.value+=e}},Dv=[4.5,7.5],Ov=1.1,kv=2.4,Av=.6,jv=2,Mv=3.5,Nv=.36,Pv=([e,t])=>e+Math.random()*(t-e),Fv=class{constructor(e){this.rect=e.rect,this.floor=e.floor??-1/0,this.reset()}reset(){this.phase=`calm`,this.timer=Pv(Dv),this.dir=1,this.strength=0}get push(){return this.dir*this.strength}get ashDrift(){let e=this.phase===`warn`?(1-this.timer/Ov)*.4:0;return this.dir*(this.strength/jv+e)*Mv}update(e,t){this.timer-=e,this.phase===`gust`&&(this.strength=Math.min(jv,this.strength+jv/.4*e)),this.phase===`fade`&&(this.strength=Math.max(0,this.strength-jv/Av*e)),this.timer>0||(this.phase===`calm`?(this.phase=`warn`,this.timer=Ov,this.dir=Math.random()<.5?-1:1,t?.onWindRise?.(this.dir,4.1)):this.phase===`warn`?(this.phase=`gust`,this.timer=kv):this.phase===`gust`?(this.phase=`fade`,this.timer=Av):this.reset())}inside(e){let[t,n,r,i]=this.rect;return e.x>=t&&e.x<=r&&e.z>=n&&e.z<=i&&e.y>this.floor}apply(e,t,n){this.strength<=0||!t.alive||t.airborne||t.forced||!this.inside(t.pos)||(t.pos.x+=this.push*e,n.resolve(t.pos,Nv))}},Iv=2.3,Lv=1.6,Rv=1.7,zv=1.5,Bv=2.6,Vv={flaskShard:`회복약 조각`,upgradeStone:`강화석`,shards:`빛 조각 꾸러미`},Hv=0xffc36a,Uv=9067050,Wv=0x9fe8c8;function Gv(e,t,n){let r=new di(new Zr({map:e,color:new G(t).multiplyScalar(2.2),blending:2,depthWrite:!1,transparent:!0}));return r.scale.setScalar(n),r}var Kv=class{constructor(e){this.host=e,this.zone=null,this.prompt=null,this.altars=[],this.items=[],this.gates=[],this.drop=null,this.wind=null,this.time=0}get progress(){return this.host.progress}enter(e){this.leave(),this.zone=e;let{textures:t}=this.host,n=e.markers;this.altars=(n.altars??[]).map(e=>this.makeAltar(e,t)),this.items=(n.items??[]).filter(e=>!this.progress.isTaken(e.id)).map(n=>{let r=Gv(t.glow,0xfff0c0,.55);return r.position.set(n.at[0],this.groundAt(n.at)+.55,n.at[1]),e.group.add(r),{def:n,sprite:r}}),this.gates=(n.fogGates??[]).map(t=>new Ev(t,e.group)),this.wind=n.wind?.[0]?new Fv(n.wind[0]):null,this.gates.forEach(e=>{let t=e.kind===`boss`||e.kind===`exit`?this.isZoneBossDown():!1;e.kind===`boss`&&e.setState(t?`open`:`closed`),e.kind===`exit`&&e.setVisible(t)}),this.refreshDrop(),this.refreshLights()}leave(){if(!this.zone)return;let{group:e}=this.zone;this.altars.forEach(t=>e.remove(t.shard,t.halo)),this.items.forEach(t=>e.remove(t.sprite)),this.gates.forEach(t=>e.remove(t.mesh)),this.drop&&e.remove(this.drop.sprite),this.zone.extraLights=[],this.zone.setWind?.(0),this.zone=null,this.wind=null,this.drop=null}isZoneBossDown(){return!this.zone.markers.boss?.[0]||this.progress.isBossDown(`${this.zone.name}_boss`)}makeAltar(e,t){let n=this.progress.state.altars.includes(e.id),r=new Ai(new Ka(.16,0),new vi({color:new G(n?Hv:Uv).multiplyScalar(n?3:1.2)}));r.scale.set(1,1.8,1);let i=this.groundAt(e.at);r.position.set(e.at[0],i+1.95,e.at[1]);let a=Gv(t.glow,n?Hv:Uv,n?1.6:.7);return a.position.copy(r.position),this.zone.group.add(r,a),{def:e,shard:r,halo:a,lit:n,at:new H(e.at[0],i+1.9,e.at[1])}}groundAt([e,t]){let n=this.zone.level.groundHeight(e,t);return n>-100?n:0}lightAltar(e){e.lit=!0,e.shard.material.color.set(Hv).multiplyScalar(3),e.halo.material.color.set(Hv).multiplyScalar(2.2),e.halo.scale.setScalar(1.6),this.refreshLights()}refreshLights(){this.zone.extraLights=this.altars.map(e=>({at:e.at,color:e.lit?Hv:Uv,power:e.lit?9:2.5}))}refreshDrop(){this.drop&&this.zone.group.remove(this.drop.sprite),this.drop=null;let e=this.progress.state.drop;if(!e||e.zone!==this.zone.name)return;let t=Gv(this.host.textures.glow,Wv,.8);t.position.set(e.at[0],e.at[1]+.5,e.at[2]),this.zone.group.add(t),this.drop={sprite:t,at:new H(e.at[0],e.at[1],e.at[2])}}spawnPoint(){let e=this.progress.state.altar,t=this.altars.find(t=>t.def.id===e);if(t){let e=t.def.face;return{at:new H(t.def.at[0]+Math.sin(e)*1.7,0,t.def.at[1]+Math.cos(e)*1.7),face:e}}let n=this.zone.markers.spawn[0];return{at:new H(n.at[0],0,n.at[1]),face:n.face}}findAction(e,t){let n=e.pos,r=(e,t,r)=>Math.hypot(n.x-e,n.z-t)<r;if(this.drop&&r(this.drop.at.x,this.drop.at.z,Lv))return{kind:`drop`,label:`빛 조각을 되찾는다`};let i=this.items.find(e=>r(e.def.at[0],e.def.at[1],Lv));if(i)return{kind:`item`,item:i,label:`줍는다`};let a=t?null:this.altars.find(e=>r(e.def.at[0],e.def.at[1],Iv));if(a)return{kind:`altar`,altar:a,label:a.lit?`쉰다`:`제단을 밝힌다`};let o=this.gates.find(e=>e.state===`closed`&&e.visible&&e.measure(n.x,n.z).dist<Rv&&e.measure(n.x,n.z).side<0);return o?{kind:`gate`,gate:o,label:`안개 속으로`}:null}update(e,t,n){this.time+=e,this.wind&&(this.wind.update(e,this.host.fx),this.wind.apply(e,t,this.zone.level),this.zone.setWind?.(this.wind.ashDrift)),this.gates.forEach(n=>{n.update(e),n.block(t.pos,.36)}),this.altars.forEach((t,n)=>{t.shard.rotation.y+=e*.8,t.shard.position.y=t.at.y+.05+Math.sin(this.time*1.6+n)*.05}),this.items.forEach((e,t)=>{e.sprite.position.y=this.groundAt(e.def.at)+.55+Math.sin(this.time*2.2+t)*.08,e.sprite.material.opacity=.75+Math.sin(this.time*3+t)*.25}),this.drop&&(this.drop.sprite.material.opacity=.7+Math.sin(this.time*2.6)*.3);let r=t.alive&&!t.busy&&!t.forced&&!t.airborne;this.prompt=r?this.findAction(t,!!this.host.combatLocked?.()):null,this.prompt&&n.take(`interact`)?this.act(this.prompt,t):this.prompt||n.take(`interact`)}act(e,t){let{host:n}=this;if(e.kind===`drop`){let e=this.progress.recoverDrop();n.toast(`빛 조각 ${e}을 되찾았다`),n.sound.heal(),this.refreshDrop(),t.playPickup?.()}else if(e.kind===`item`)this.pickUp(e.item,t);else if(e.kind===`altar`){let{altar:t}=e,r=!t.lit;r&&this.lightAltar(t),this.progress.rest(this.zone.name,t.def.id),n.onRest(t,r)}else e.kind===`gate`&&this.walkThrough(e.gate,t)}pickUp(e,t){let{def:n}=e,r=this.progress;r.take(n.id),n.kind===`flaskShard`&&r.update({flaskBonus:r.state.flaskBonus+1}),n.kind===`upgradeStone`&&r.update({stones:r.state.stones+1}),n.kind===`shards`&&r.addShards(n.amount??100),this.zone.group.remove(e.sprite),this.items=this.items.filter(t=>t!==e),this.host.toast(`${Vv[n.kind]??n.kind}을(를) 얻었다`),this.host.sound.heal(),t.playPickup?.(),this.host.onPickup?.(n)}walkThrough(e,t){let{a:n,b:r,dir:i}=e,{t:a}=e.measure(t.pos.x,t.pos.z),o=B.clamp(a,.25,.75),s=n.x+(r.x-n.x)*o+i.x*Bv,c=n.y+(r.y-n.y)*o+i.y*Bv;e.setState(`open`),t.forceWalk(new H(s,0,c),zv,()=>{e.kind===`boss`?(e.setState(`sealed`),this.host.onBossGate?.(e)):e.kind===`exit`&&this.host.onExit(e.def.to)}),this.host.sound.roll?.()}onBossDefeated(){this.gates.forEach(e=>{e.kind===`boss`&&e.setState(`open`),e.kind===`exit`&&(e.setVisible(!0),e.setState(`closed`))})}resetBossGate(){this.isZoneBossDown()||this.gates.forEach(e=>{e.kind===`boss`&&e.setState(`closed`)})}},qv=2600,Jv=e=>document.getElementById(e),Yv=class{constructor(){this.shown=-1,this.promptText=null,this.toastTimer=0}setShards(e){e!==this.shown&&(this.shown=e,Jv(`shards`).textContent=String(e))}setPrompt(e){if(e===this.promptText)return;this.promptText=e;let t=Jv(`prompt`);t.classList.toggle(`hidden`,!e),e&&(t.querySelector(`span`).textContent=e)}toast(e){let t=Jv(`toast`);t.textContent=e,t.classList.remove(`hidden`),t.style.animation=`none`,t.offsetWidth,t.style.animation=``,clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>t.classList.add(`hidden`),qv)}show(e){Jv(`journey`).classList.toggle(`hidden`,!e),e||this.setPrompt(null)}};function Xv(e,t){return e===`vit`?`최대 체력 ${t.maxHp}`:e===`end`?`최대 기력 ${t.maxStamina}`:`피해 ×${t.damageMult.toFixed(2)}`}var Zv=class{constructor(){this.el=Jv(`rest`),this.onChange=null,this.onLeave=null,Jv(`restLeave`).addEventListener(`click`,()=>this.onLeave?.()),window.addEventListener(`keydown`,e=>{this.isOpen&&(e.code===`Escape`||e.code===`KeyE`)&&(e.preventDefault(),e.stopImmediatePropagation(),this.onLeave?.())})}get isOpen(){return!this.el.classList.contains(`hidden`)}open(e,t,{onRaise:n,onForge:r,onLeave:i}){this.progress=t,this.onRaise=n,this.onForge=r,this.onLeave=i,Jv(`restAltar`).textContent=e,this.render(),this.el.classList.remove(`hidden`),Jv(`restLeave`).focus()}close(){this.el.classList.add(`hidden`)}render(){let e=this.progress,t=e.state;Jv(`restShards`).textContent=String(t.shards),Jv(`restLevel`).textContent=String(e.level),Jv(`restCost`).textContent=String(e.levelCost),Jv(`restStats`).replaceChildren(...Object.entries(mv).map(([n,r])=>{let i=document.createElement(`li`),a=document.createElement(`span`);a.className=`stat-name`,a.textContent=r.name;let o=document.createElement(`b`);o.textContent=String(t.stats[n]);let s=document.createElement(`small`);s.textContent=Xv(n,e);let c=document.createElement(`button`);return c.type=`button`,c.className=`raise`,c.textContent=`+`,c.setAttribute(`aria-label`,`${r.name} 올리기`),c.disabled=!e.canRaise(n),c.addEventListener(`click`,()=>{this.onRaise?.(n)&&this.render()}),i.append(a,o,s,c),i})),Jv(`forgeLevel`).textContent=t.weapon>=5?`+${t.weapon} (끝)`:`+${t.weapon}`,Jv(`forgeStones`).textContent=String(t.stones);let n=Jv(`forge`);n.disabled=!e.canForge(),n.onclick=()=>{this.onForge?.()&&this.render()}}},Qv=[`zone1`,`zone2`,`zone3`],$v={zone1:`zone2`,zone2:`zone3`,zone3:`sanctum`},ey=`빛이 깃들었다`,ty={first:1500,again:650},ny=class{constructor(e){this.ctx=e,this.progress=new xv,this.hud=new Yv,this.menu=new Zv,this.run=new Kv(this.runHost()),this.tmp=new H}get world(){return this.ctx.world}runHost(){let e=this;return{get progress(){return e.progress},get textures(){return e.ctx.textures},get sound(){return e.ctx.sound},toast:t=>e.hud.toast(t),onRest:(t,n)=>e.rest(t,n),onExit:t=>e.exitZone(t),onBossGate:t=>e.world.enemies?.startBoss(t),onPickup:()=>e.applyStats(),combatLocked:()=>!!e.world.enemies?.hunting,fx:{onWindRise:(t,n)=>e.ctx.sound?.wind(n)}}}applyStats(){let e=this.progress;this.world.player.setStats({maxHp:e.maxHp,maxStamina:e.maxStamina,maxFlasks:e.maxFlasks,damageMult:e.damageMult})}begin(){let e=this.progress.state.zone,t=Qv.includes(e)?e:Qv[0];if(this.world.zones[t])return this.arrive(t),Promise.resolve();let{game:n}=this.ctx,r=n.mode;return n.mode=`loading`,this.ctx.loadZone(t).then(()=>{n.mode=r,this.arrive(t)})}arrive(e){let t=this.ctx.showZone(e);this.ctx.setPlace(`zone`),this.run.enter(t),this.world.enemies?.enter(t),this.respawn()}respawn(){let{world:e,ctx:t}=this,{player:n,view:r}=e;Object.assign(t.game,{hurt:0,hitstop:0,retryShown:!1,endShown:!1,fighting:!1,resting:!1}),t.input.reset(),this.applyStats();let i=this.run.spawnPoint();i.at.y=e.terrain.groundHeight(i.at.x,i.at.z),n.reset(i.at,i.face),this.run.refreshDrop(),this.run.resetBossGate(),e.enemies?.reset(),e.hazards.clear(),e.sparks.clear(),e.playerTrail.setActive(!1),e.knight.root.visible=!0,r.range=1,r.snap(n.pos,i.face+Math.PI),t.hud.showPlaying(),t.hud.hideBoss(),this.hud.show(!0),t.sound.setIntensity(0)}onBossKilled(){this.progress.bossDown(`${this.world.zone.name}_boss`),this.run.onBossDefeated()}onDeath(){let{player:e,zone:t}=this.world;this.progress.dropAt(t.name,e.safePos??e.pos),this.hud.setShards(0)}rest(e,t){let{world:n,ctx:r}=this,{input:i}=r;r.game.resting=!0,i.enabled=!1,i.reset(),i.keys.clear(),i.blockHeld=!1,n.player.playRest?.(),this.applyStats(),n.player.refill(),n.enemies?.respawn(),this.run.refreshDrop(),t&&r.hud.banner(ey,`victory`),r.sound.heal(),setTimeout(()=>{r.game.resting&&(document.pointerLockElement&&document.exitPointerLock(),this.menu.open(e.def.name,this.progress,{onRaise:e=>this.raise(e),onForge:()=>this.forge(),onLeave:()=>this.leaveRest()}))},t?ty.first:ty.again)}raise(e){return this.progress.raise(e)?(this.applyStats(),this.world.player.refill(),this.ctx.sound.heal(),!0):!1}forge(){return this.progress.forge()?(this.applyStats(),this.ctx.sound.clang(1,1.2),!0):!1}leaveRest(){let{ctx:e}=this;this.menu.close(),e.hud.hideBanner(),e.game.resting=!1,this.world.player.standUp?.(),e.input.reset(),e.game.mode===`playing`&&(e.input.enabled=!0,e.requestLook())}exitZone(e){let t=e===`next`?$v[this.world.zone.name]:e;this.ctx.fadeThen(async()=>{if(t===`sanctum`){this.hud.show(!1),this.world.enemies?.leave(),this.ctx.enterSanctum();return}let{game:e}=this.ctx,n=e.mode;e.mode=`loading`,await this.ctx.loadZone(t),e.mode=n,this.progress.update({zone:t,altar:null}),this.arrive(t)})}update(e){let{world:t,ctx:n}=this;this.run.update(e,t.player,n.input),this.hud.setShards(this.progress.state.shards),this.hud.setPrompt(this.run.prompt?.label??null)}},ry={pilgrim:{prefix:`P_`,scale:.98,capeLengths:[.22,.24],blade:[.1,.76]},shieldMonk:{prefix:`M_`,scale:1.08,capeLengths:[.26,.26],blade:[.42,.72]},lampKeeper:{prefix:`L_`,scale:.95,capeLengths:[.24,.26],blade:[.3,1.05]},bellKeeper:{prefix:`B_`,scale:2.3,capeLengths:[.3,.3],blade:[0,.15]},skeleton:{prefix:`S_`,scale:1,capeLengths:[.2,.22],blade:[1,1.6]},crawler:{prefix:`C_`,scale:1,capeLengths:[.26,.3],blade:[0,.2]},warden:{prefix:`W_`,scale:1.22,capeLengths:[.3,.3],blade:[.9,1.6]},priest:{prefix:`K_`,scale:.95,capeLengths:[.26,.28],blade:[.2,1.2]},reaper:{prefix:`R_`,scale:1.55,capeLengths:[.4,.42],blade:[.6,2]},sanctumKnight:{prefix:`N_`,scale:1.08,capeLengths:[.2,.2,.18],blade:[.12,1]},archer:{prefix:`A_`,scale:.98,capeLengths:[.3,.3],blade:[.07,.38]},gargoyle:{prefix:`Y_`,scale:1,capeLengths:[.3,.3,.28],blade:[-.2,.05]}};function iy(e){let t=new Set;e.traverse(e=>{if(!e.isMesh||t.has(e.material))return;let n=e.material;t.add(n),/Cloth|Robe/.test(n.name)&&(n.side=2),n.envMapIntensity=n.metalness>.5?1.1:.5})}async function ay(e,t=()=>{}){let n=Array(e.length).fill(0),r=await Promise.all(e.map((r,i)=>new td().loadAsync(r,r=>{r.total&&(n[i]=r.loaded/r.total,t(n.reduce((e,t)=>e+t,0)/e.length))}).then(e=>e.scene))),i=new Mn;return r.forEach(e=>i.add(...e.children)),iy(i),{make(e){let t=ry[e];if(!t)throw Error(`모르는 적 종류: ${e}`);return new _m(i,t)},piece(e){let t=i.getObjectByName(e);if(!t)throw Error(`적 모델에 ${e} 이(가) 없습니다`);let n=t.clone();return n.position.set(0,0,0),n.quaternion.identity(),n.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),n}}}var oy=Math.cos(B.degToRad(70)),sy=[.45,.9],cy=[1.6,3.2],ly=3.5,uy=1.6,dy=2.5,fy=1.45,py=3.2,my=46,hy=1.55,gy={blocked:.45,hit:1,heavy:1.4,guardBreak:1.3},_y=.7,vy=new Set([`notice`,`chase`,`engage`,`attack`,`recover`]),yy=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),by=([e,t])=>e+Math.random()*(t-e),xy=class{constructor(e,t,n,r){this.def=e,this.type=t,this.kind=e.kind,this.rig=n,this.index=r,this.animator=new $m,this.gait=new vm(t.gait),this.sweep=new yg(n),this.home=new H(e.at[0],0,e.at[1]),this.pos=new H,this.vel=new H,this.desired=new H,this.basePose=new Float32Array(t.stance.length),this.localVel=new H,this.accel=new H,this.tmp=new H,this.lastPos=new H,this.body=new xh({heft:t.heft??Math.max(1,n.scale**1.5),eye:hy*n.scale}),this.lookAt=new H}reset(e){this.pos.copy(this.home),this.pos.y=e.groundHeight(this.pos.x,this.pos.z),this.facing=this.def.face,this.vel.set(0,0,0),this.hp=this.type.hp,this.state=`idle`,this.idle=this.def.idle??`stand`,this.attack=null,this.timer=0,this.cooldown=by([.4,1.2]),this.rangedCooldown=by([.8,1.8]),this.strafeDir=Math.random()<.5?-1:1,this.strafeTimer=by(cy),this.lostTimer=0,this.sinking=0,this.ripostable=0,this.dyingFromVictim=!1,this.hasToken=!1,this.swingHit=-1,this.rig.root.visible=!0,this.rig.root.position.copy(this.pos),this.sweep.stop(),this.animator.stop(0),this.idle===`pray`&&this.animator.play(this.type.clips.pray,{fade:0}),this.animator.update(0,this.type.stance),this.rig.applyPose(this.animator.out),this.body.reset()}get calmBody(){return!this.alive||this.state===`victim`}jolt(e,t){this.body.hitFrom(e.x-this.pos.x,e.z-this.pos.z,t)}lookTarget(e){return!e?.alive||!this.hunting?null:this.lookAt.set(e.pos.x,e.pos.y+hy,e.pos.z)}get alive(){return this.state!==`dead`}get targetable(){return this.alive&&this.rig.root.visible&&this.state!==`victim`}get hunting(){return vy.has(this.state)}get forward(){return this.tmp.set(Math.sin(this.facing),0,Math.cos(this.facing))}get guarding(){return!!this.type.guard&&(this.state===`engage`||this.state===`chase`||this.state===`recover`||this.state===`notice`||this.state===`attack`&&this.attack?.clip===`block`)}chest(e){return e.set(this.pos.x,this.pos.y+this.type.height*.72*this.rig.scale,this.pos.z)}capsule(e,t){return e.set(this.pos.x,this.pos.y+.25,this.pos.z),t.set(this.pos.x,this.pos.y+this.type.height*this.rig.scale,this.pos.z),this.type.radius}play(e,t=.12){this.animator.play(this.type.clips[e],{fade:t}),this.clipName=e,this.lastTravel=this.type.clips[e].travel(0)}perceives(e,t){if(!e.alive)return!1;let n=e.pos.x-this.pos.x,r=e.pos.z-this.pos.z,i=Math.hypot(n,r);if(i>this.type.sight||Math.abs(e.pos.y-this.pos.y)>5)return!1;if((e.running||e.action&&e.action.name!==`heal`&&e.action.name!==`hurt`)&&i<this.type.hear||i<.9)return!0;let a=this.forward;return(a.x*n+a.z*r)/(i||1)<(this.idle===`stand`||this.idle===`wander`?this.type.fov:.55)?!1:!t.sightBlocked(this.pos.x,this.pos.z,e.pos.x,e.pos.z,Math.max(this.pos.y,e.pos.y)+1.4)}alert(e=!1){this.alive&&!this.hunting&&(e?(this.state=`chase`,this.animator.stop(.2)):(this.state=`notice`,this.play(`notice`,.2)))}update(e,t){let{player:n,terrain:r}=t,i=Math.hypot(n.pos.x-this.pos.x,n.pos.z-this.pos.z),a=i>my&&(this.state===`idle`||this.state===`dead`);this.rig.root.visible=!a&&this.sinking<uy,a||(this.lastPos.copy(this.pos),this.cooldown-=e,this.rangedCooldown-=e,this.ripostable=Math.max(0,this.ripostable-e),this.desired.set(0,0,0),this.think(e,t,i),this.move(e,r),this.pose(e,t),this.state===`dead`&&this.updateDeath(e))}think(e,t,n){let{player:r,terrain:i,director:a}=t,o=Math.atan2(r.pos.x-this.pos.x,r.pos.z-this.pos.z),s=this.pos.distanceTo(this.home);switch(this.hunting&&(s>this.type.leash||!r.alive)?(this.lostTimer+=e,(this.lostTimer>dy||s>this.type.leash+6)&&this.goHome(a)):this.lostTimer=0,this.state){case`idle`:this.idle===`wander`&&this.wander(e),this.perceives(r,i)&&(this.alert(),a.alertNear(this,7));break;case`notice`:this.turnTo(o,e,this.type.turn);break;case`chase`:this.chase(e,r,n,o,a);break;case`engage`:this.engage(e,t,n,o);break;case`attack`:this.sweep.active===!1&&this.animator.time<this.hitOnTime&&this.turnTo(o,e,py);break;case`recover`:this.timer-=e,this.turnTo(o,e,this.type.turn*.6),this.timer<=0&&(this.state=`engage`);break;case`return`:this.walkTo(this.home,this.type.walk,e),this.pos.distanceTo(this.home)<.4&&(this.state=`idle`,this.hp=this.type.hp,this.idle=this.def.idle===`pray`?`stand`:this.def.idle??`stand`)}}wander(e){if(this.timer-=e,!this.wanderTo||this.timer<=0||this.pos.distanceTo(this.wanderTo)<.3){let e=Math.random()*Math.PI*2,t=1+Math.random()*2.5;this.wanderTo=(this.wanderTo??new H).set(this.home.x+Math.cos(e)*t,0,this.home.z+Math.sin(e)*t),this.timer=3+Math.random()*4}this.timer>1.5&&this.walkTo(this.wanderTo,this.type.walk*.6,e)}chase(e,t,n,r,i){if(n<=this.type.engage){this.state=`engage`;return}if(this.tryRanged(t,n,i))return;if(this.type.ranged&&n<=this.type.ranged.range[1]){this.turnTo(r,e,this.type.turn);return}let a=n>7?this.type.run:this.type.walk*1.4;this.walkTo(t.pos,a,e),this.turnTo(r,e,this.type.turn)}engage(e,t,n,r){let{player:i,director:a}=t;if(n>this.type.engage+1.2){this.state=`chase`;return}if(this.turnTo(r,e,this.type.turn),this.tryRanged(i,n,a))return;let o=this.cooldown<=0&&i.alive?this.pickAttack(n):null;if(o&&a.requestToken(this)){this.startAttack(o);return}this.strafeTimer-=e,this.strafeTimer<=0&&(this.strafeDir*=-1,this.strafeTimer=by(cy));let s=this.forward,c=n<this.type.keep?-.7:n>this.type.engage-.4?.6:0,l=this.cooldown<=0&&!o;this.desired.set(-s.z*this.strafeDir,0,s.x*this.strafeDir).multiplyScalar(this.type.walk*.55).addScaledVector(s,(l?.9:c)*this.type.walk)}pickAttack(e){let t=this.type.attacks.filter(t=>e>=t.range[0]&&e<=t.range[1]);if(!t.length)return null;let n=Math.random()*t.reduce((e,t)=>e+t.weight,0);return t.find(e=>(n-=e.weight)<=0)??t[0]}tryRanged(e,t,n){let r=this.type.ranged;return!r||this.rangedCooldown>0||t<r.range[0]||t>r.range[1]||!e.alive||n.terrain.sightBlocked(this.pos.x,this.pos.z,e.pos.x,e.pos.z,Math.max(this.pos.y,e.pos.y)+1.4)?!1:(this.rangedCooldown=r.cooldown*(.8+Math.random()*.5),this.startAttack({clip:r.clip,ranged:!0,damage:r.damage}),!0)}startAttack(e){this.state=`attack`,this.attack=e,this.play(e.clip,.15);let t=this.type.clips[e.clip].events.find(([,e])=>e===`hitOn`||e===`release`);this.hitOnTime=t?t[0]:0}endAttack(e){e.releaseToken(this),this.sweep.stop(),this.attack=null,this.cooldown=by(this.type.cooldown),this.state=`recover`,this.timer=by(sy)}goHome(e){e.releaseToken(this),this.sweep.stop(),this.attack=null,this.state=`return`,this.lostTimer=0,this.animator.stop(.25)}turnTo(e,t,n){this.facing+=yy(this.facing,e)*(1-Math.exp(-t*n))}walkTo(e,t,n){let r=e.x-this.pos.x,i=e.z-this.pos.z,a=Math.hypot(r,i);a<.05||(this.desired.set(r/a,0,i/a).multiplyScalar(t),this.turnTo(Math.atan2(r,i),n,this.type.turn))}move(e,t){let n=this.animator.playing?this.type.clips[this.clipName]:null;if(n&&this.state!==`idle`){let e=n.travel(this.animator.time),t=e-this.lastTravel;this.lastTravel=e,this.pos.addScaledVector(this.forward,t*this.rig.scale),this.desired.set(0,0,0)}let r=1-Math.exp(-e*8);this.accel.copy(this.vel),this.vel.lerp(this.desired,r),this.accel.sub(this.vel).multiplyScalar(-1/Math.max(e,.001)),this.pos.addScaledVector(this.vel,e),t.resolve(this.pos,this.type.radius);let i=t.groundHeight(this.pos.x,this.pos.z);i<this.pos.y-.55||i>this.pos.y+.55?(this.pos.x=this.lastPos.x,this.pos.z=this.lastPos.z,this.vel.set(0,0,0)):this.pos.y+=(i-this.pos.y)*(1-Math.exp(-e*14))}pose(e,t){let n=this.localVel.copy(this.vel).applyAxisAngle(jn.DEFAULT_UP,-this.facing);this.gait.apply(this.basePose,this.type.stance,e,n.x,n.z,()=>t.fx.onEnemyStep?.(this)),this.animator.update(e,this.basePose).forEach(e=>this.onEvent(e,t));let{rig:r}=this;r.root.position.copy(this.pos),this.sinking>0&&(r.root.position.y-=Math.min(1,this.sinking/uy)*.9),r.root.rotation.y=this.facing,r.applyPose(this.body.apply(e,this.animator.out,this.basePose,{pos:this.pos,facing:this.facing,accel:this.accel,clip:this.animator.clip,look:this.lookTarget(t.player),calm:this.calmBody})),r.cape.update(e,this.accel.applyAxisAngle(jn.DEFAULT_UP,-this.facing),n),r.root.updateMatrixWorld(!0),this.sweep.track()}onEvent(e,t){let{director:n,fx:r}=t;e===`swing`&&r.onEnemySwing?.(this),e===`hitOn`&&this.sweep.start(),e===`hitOff`&&this.sweep.stop(),e===`impact`&&(r.onEnemyImpact?.(this),this.body.thump(_y)),e===`release`&&n.throwFirebomb(this),e===`end`&&(this.state===`attack`?this.endAttack(n):this.state===`notice`?this.state=`chase`:this.state===`hurt`||this.state===`stagger`?this.state=`engage`:this.state===`victim`&&this.hp>0&&(this.state=`stagger`,this.play(`stagger`,.3)))}frontal(e){let t=e.x-this.pos.x,n=e.z-this.pos.z,r=Math.hypot(t,n)||1;return(Math.sin(this.facing)*t+Math.cos(this.facing)*n)/r>oy}receive(e,t){return!this.alive||this.state===`victim`?`ignored`:this.guarding&&this.frontal(e.from)?(this.jolt(e.from,e.heavy?gy.guardBreak:gy.blocked),e.heavy?(this.hp-=e.damage*.25,this.hp<=0?this.die(t):(this.stagger(t),`guardBreak`)):(this.play(`block`,.05),this.state=`attack`,this.attack={clip:`block`},this.hitOnTime=0,`blocked`)):(this.jolt(e.from,e.heavy?gy.heavy:gy.hit),this.hp-=e.damage,this.hp<=0?this.die(t):(this.hunting||t.alertNear(this,9),this.state!==`attack`||this.attack?.clip===`block`||e.poise>=this.type.poise?this.flinch(t):this.hunting||(this.state=`chase`),`hit`))}flinch(e){e.releaseToken(this),this.sweep.stop(),this.attack=null,this.state=`hurt`,this.play(`hurt`,.06),this.cooldown=Math.max(this.cooldown,.5)}stagger(e){e.releaseToken(this),this.sweep.stop(),this.attack=null,this.state=`stagger`,this.play(`stagger`,.06),this.ripostable=fy}becomeVictim(e,t){t.releaseToken(this),this.sweep.stop(),this.attack=null,this.state=`victim`,this.ripostable=0,this.play(e===`backstab`?`backstabbed`:`stabbed`,.08)}takeCritical(e,t){return this.hp-=e,this.hp<=0?(this.hp=0,t.onKilled(this),this.dyingFromVictim=!0,`killed`):`hit`}die(e){return this.hp=0,e.releaseToken(this),this.sweep.stop(),this.attack=null,this.state=`dead`,this.deathTime=0,this.play(`death`,.08),e.onKilled(this),`killed`}updateDeath(e){this.deathTime+=e,this.deathTime>ly&&(this.sinking+=e)}settle(){this.state===`victim`&&this.dyingFromVictim&&this.animator.ended&&(this.state=`dead`,this.deathTime=0)}},Sy={footR:[-.13,.08,-.1],footL:[.13,.08,.1]},Cy={poleR:[-.5,-.3,-.8],poleL:[.6,-.4,-.6]};function wy(e){return new X({name:`hurt`,duration:.55,base:e,keys:[{t:0},{t:.07,torsoRot:[-.25,.2,.1],headRot:[-.35,0,0],hips:[0,-.1,-.08],footR:[-.14,.16,-.2]},{t:.22,torsoRot:[-.05,.1,.05],hips:[0,-.13,-.1],footR:[-.15,.08,-.3]},{t:.55,...Y(e),...Sy}],motion:[[0,0],[.16,-.45]]})}function Ty(e){return new X({name:`stagger`,duration:1.8,base:e,keys:[{t:0},{t:.12,torsoRot:[-.5,.25,.1],headRot:[-.5,0,0],hips:[0,-.06,-.12],handR:[-.55,1.45,-.2],dirR:[-.4,.9,-.3],faceR:[0,1,0],handL:[.5,1.35,-.1],dirL:[.3,1,-.3],faceL:[1,0,0],footR:[-.15,.14,-.25]},{t:.4,torsoRot:[-.3,.2,.08],hips:[0,-.16,-.16],footR:[-.16,.08,-.38],footL:[.15,.08,.05]},{t:1.2,torsoRot:[.25,.1,.05],headRot:[.2,0,0],hips:[0,-.2,-.05],handR:[-.35,.8,.2],dirR:[0,-.6,.8],handL:[.3,.85,.2],dirL:[0,-1,.2]},{t:1.8,...Y(e),...Sy}],motion:[[0,0],[.4,-.9]]})}function Ey(e){return new X({name:`death`,duration:2,base:e,hold:!0,keys:[{t:0},{t:.2,torsoRot:[-.35,.1,.1],headRot:[-.45,0,0],hips:[0,-.12,-.08]},{t:.7,torsoRot:[.4,.05,.15],headRot:[.4,0,0],hips:[0,-.48,.02],handR:[-.35,.35,.3],dirR:[.3,-.8,.5],handL:[.32,.4,.3],dirL:[0,-1,.3],footR:[-.15,.08,-.35],footL:[.15,.08,.25]},{t:1.4,torsoRot:[1.25,0,.2],headRot:[.3,0,.3],hips:[0,-.68,.15],handR:[-.4,.12,.6],dirR:[0,0,1],handL:[.42,.12,.55],dirL:[0,.2,1]},{t:2,torsoRot:[1.45,0,.25],hips:[0,-.74,.2]}],motion:[[0,0],[.3,-.3]]})}function Dy(e,t){return new X({name:`notice`,duration:.8,base:e,keys:[{t:0},{t:.18,headRot:[-.35,0,0],torsoRot:[-.1,.15,0],hips:[0,-.04,-.06],footR:[-.14,.14,-.2],...t},{t:.45,footR:[-.14,.08,-.25]},{t:.8,...Y(e),...Sy}],motion:[[0,0],[.3,-.25]]})}function Oy(e){return new X({name:`stabbed`,duration:2.6,base:e,hold:!0,keys:[{t:0},{t:.3,torsoRot:[.55,0,0],headRot:[.5,0,0],hips:[0,-.02,-.05],handR:[-.3,.9,.3],dirR:[0,-.8,.5],handL:[.15,1,.35],dirL:[0,-1,.3]},{t:.9,torsoRot:[.6,0,.1],hips:[0,-.06,-.1]},{t:1.4,torsoRot:[.3,0,.15],headRot:[.5,0,.2],hips:[0,-.5,-.2],handR:[-.35,.3,.2],handL:[.35,.3,.2],footR:[-.15,.08,-.3],footL:[.15,.08,.25]},{t:2,torsoRot:[-1.2,0,.2],headRot:[-.4,0,0],hips:[0,-.75,-.45],handR:[-.55,.1,-.4],handL:[.55,.12,-.45],footR:[-.16,.08,.4],footL:[.16,.08,.5]},{t:2.6,torsoRot:[-1.4,0,.2],hips:[0,-.8,-.55]}],motion:[[0,0],[.35,-.5],[1.4,-.7],[2,-1.1]]})}function ky(e){return new X({name:`backstabbed`,duration:2.4,base:e,hold:!0,keys:[{t:0},{t:.25,torsoRot:[-.6,0,0],headRot:[-.6,0,0],hips:[0,0,.08],handR:[-.45,1.2,.1],dirR:[-.3,.8,.2],handL:[.45,1.25,.1],dirL:[.3,1,.1]},{t:.85,torsoRot:[-.5,0,.05],hips:[0,-.02,.1]},{t:1.4,torsoRot:[1.2,0,.1],headRot:[.3,0,0],hips:[0,-.62,.2],handR:[-.4,.15,.6],dirR:[0,0,1],handL:[.42,.15,.6],dirL:[0,.2,1],footR:[-.15,.08,-.3],footL:[.15,.08,-.2]},{t:2.4,torsoRot:[1.45,0,.15],hips:[0,-.74,.25]}],motion:[[0,0],[.9,.3],[1.4,.9]]})}function Ay(e,t){return{hurt:wy(e),stagger:Ty(e),death:Ey(e),notice:Dy(e,t),stabbed:Oy(e),backstabbed:ky(e)}}var jy=Vp({hips:[0,-.08,0],hipsRot:[0,.05,0],torsoRot:[.38,-.05,.05],headRot:[-.18,0,.12],handR:[-.28,.82,.3],dirR:[.05,-.15,1],faceR:[-1,0,0],handL:[.22,.86,.26],dirL:[0,-1,.2],faceL:[0,0,1],...Sy,...Cy}),My=new X({name:`pray`,duration:3.2,base:jy,loop:!0,keys:[{t:0,hips:[0,-.5,-.05],torsoRot:[.55,0,0],headRot:[.35,0,0],handR:[-.06,.78,.3],dirR:[.2,-.9,.3],faceR:[-1,0,0],handL:[.05,.92,.32],dirL:[0,1,.2],faceL:[-1,0,.2],footR:[-.14,.08,-.32],footL:[.14,.08,.22]},{t:1.6,hips:[0,-.52,-.03],torsoRot:[.7,0,0],headRot:[.45,0,0]},{t:3.2,hips:[0,-.5,-.05],torsoRot:[.55,0,0],headRot:[.35,0,0]}]}),Ny={slash:new X({name:`slash`,duration:1.35,base:jy,keys:[{t:0},{t:.45,handR:[-.42,1.55,-.05],dirR:[-.3,.9,-.3],faceR:[0,1,.2],torsoRot:[.1,-.5,0],hips:[0,-.05,-.05],footL:[.13,.12,.16]},{t:.62,ease:`in`,handR:[0,1.05,.62],dirR:[.4,-.3,1],faceR:[0,1,0],torsoRot:[.45,.1,0],hips:[0,-.14,.08],footL:[.14,.08,.4],footR:[-.13,.08,-.22]},{t:.74,ease:`out`,handR:[.3,.7,.35],dirR:[.7,-.6,.3],torsoRot:[.5,.45,0]},{t:1,handR:[.3,.68,.32],torsoRot:[.5,.4,0]},{t:1.35,...Y(jy),...Sy}],events:[[.5,`swing`],[.56,`hitOn`],[.74,`hitOff`]],motion:[[.4,0],[.7,.5]]}),combo:new X({name:`combo`,duration:1.9,base:jy,keys:[{t:0},{t:.38,handR:[-.42,1.5,-.05],dirR:[-.3,.9,-.3],faceR:[0,1,.2],torsoRot:[.1,-.5,0],footL:[.13,.12,.16]},{t:.53,ease:`in`,handR:[0,1.05,.62],dirR:[.4,-.3,1],faceR:[0,1,0],torsoRot:[.45,.1,0],hips:[0,-.14,.08],footL:[.14,.08,.38]},{t:.64,ease:`out`,handR:[.32,.8,.35],dirR:[.75,-.4,.3],torsoRot:[.45,.45,0]},{t:.88,handR:[.38,1.35,.1],dirR:[.6,.6,-.3],faceR:[0,-1,.2],torsoRot:[.15,.55,0],footR:[-.13,.12,-.05]},{t:1.02,ease:`in`,handR:[-.05,1.05,.62],dirR:[-.4,-.2,1],faceR:[0,-1,0],torsoRot:[.45,-.05,0],hips:[0,-.15,.1],footR:[-.13,.08,.3],footL:[.14,.08,.05]},{t:1.14,ease:`out`,handR:[-.42,.85,.3],dirR:[-.9,-.3,.3],torsoRot:[.5,-.45,0]},{t:1.5,torsoRot:[.5,-.4,0]},{t:1.9,...Y(jy),...Sy}],events:[[.4,`swing`],[.45,`hitOn`],[.64,`hitOff`],[.9,`swing`],[.95,`hitOn`],[1.14,`hitOff`]],motion:[[.35,0],[.6,.45],[.92,.45],[1.1,.9]]}),lunge:new X({name:`lunge`,duration:1.3,base:jy,keys:[{t:0},{t:.5,handR:[-.25,1.05,-.12],dirR:[0,.05,1],faceR:[-1,0,0],torsoRot:[.1,-.25,0],hips:[0,-.12,-.1],footR:[-.14,.08,-.3]},{t:.66,ease:`in`,handR:[-.12,1.12,.75],dirR:[.05,0,1],torsoRot:[.5,.1,0],hips:[0,-.2,.15],footL:[.14,.08,.5],footR:[-.14,.08,-.3]},{t:.95},{t:1.3,...Y(jy),...Sy}],events:[[.55,`swing`],[.6,`hitOn`],[.8,`hitOff`]],motion:[[.5,0],[.72,1.5]]}),pray:My,...Ay(jy,{handR:[-.3,1.05,.3],dirR:[0,.4,1]})},Py=Vp({hips:[0,-.1,0],hipsRot:[0,.15,0],torsoRot:[.12,.15,0],headRot:[-.05,-.1,0],handR:[-.32,1.02,.02],dirR:[.1,.9,.3],faceR:[-1,0,0],handL:[.1,1.15,.36],dirL:[0,1,.05],faceL:[.05,0,1],...Sy,...Cy}),Fy={bash:new X({name:`bash`,duration:1.05,base:Py,keys:[{t:0},{t:.34,handL:[.24,1.15,.12],torsoRot:[.05,.55,0],hips:[0,-.12,-.06],footR:[-.14,.08,-.26]},{t:.46,ease:`in`,handL:[.05,1.2,.64],torsoRot:[.28,-.15,0],hips:[0,-.15,.12],footL:[.14,.08,.45]},{t:.72},{t:1.05,...Y(Py),...Sy}],events:[[.4,`swing`],[.42,`hitOn`],[.56,`hitOff`]],motion:[[.3,0],[.5,.9]]}),smash:new X({name:`smash`,duration:1.55,base:Py,keys:[{t:0},{t:.55,handR:[-.15,1.85,-.1],dirR:[0,.4,-1],faceR:[-1,0,0],torsoRot:[-.15,-.05,0],hips:[0,-.06,-.04],footL:[.13,.13,.16]},{t:.72,ease:`in`,handR:[-.05,.98,.66],dirR:[0,-.5,1],torsoRot:[.45,.05,0],hips:[0,-.2,.1],footL:[.14,.08,.42],footR:[-.13,.08,-.24]},{t:.82,ease:`out`,handR:[-.05,.58,.52],dirR:[0,-.95,.3]},{t:1.15,torsoRot:[.5,.05,0]},{t:1.55,...Y(Py),...Sy}],events:[[.6,`swing`],[.64,`hitOn`],[.82,`hitOff`],[.82,`impact`]],motion:[[.5,0],[.75,.6]]}),sweep:new X({name:`sweep`,duration:1.3,base:Py,keys:[{t:0},{t:.42,handR:[-.55,1.25,-.1],dirR:[-.7,.4,-.6],faceR:[0,1,.2],torsoRot:[.1,-.6,0],footL:[.13,.12,.18]},{t:.56,ease:`in`,handR:[-.05,1.1,.66],dirR:[.2,.1,1],faceR:[0,1,0],torsoRot:[.2,.05,0],hips:[0,-.14,.07],footL:[.14,.08,.38]},{t:.68,ease:`out`,handR:[.4,1,.3],dirR:[.9,.1,.3],torsoRot:[.2,.55,0]},{t:.95,torsoRot:[.18,.5,0]},{t:1.3,...Y(Py),...Sy}],events:[[.45,`swing`],[.49,`hitOn`],[.68,`hitOff`]],motion:[[.4,0],[.62,.55]]}),block:new X({name:`block`,duration:.45,base:Py,keys:[{t:0},{t:.07,handL:[.12,1.2,.22],torsoRot:[-.1,.22,0],hips:[0,-.13,-.06]},{t:.45,...Y(Py)}],motion:[[0,0],[.12,-.25]]}),...Ay(Py,{handR:[-.3,1.2,0],dirR:[.1,1,.1]})},Iy=Vp({hips:[0,-.07,0],hipsRot:[0,.05,0],torsoRot:[.28,0,0],headRot:[-.12,0,0],handR:[-.3,1,.16],dirR:[0,1,.1],faceR:[-1,0,0],handL:[.16,1.05,.22],dirL:[0,1,.2],faceL:[.3,0,1],...Sy,...Cy}),Ly={throw:new X({name:`throw`,duration:1.3,base:Iy,keys:[{t:0},{t:.48,handL:[.34,1.62,-.16],dirL:[0,1,-.3],faceL:[1,0,0],torsoRot:[0,.45,0],hips:[0,-.06,-.05],footR:[-.14,.08,-.24]},{t:.64,ease:`in`,handL:[.1,1.42,.55],dirL:[0,.4,1],faceL:[1,0,0],torsoRot:[.38,-.2,0],hips:[0,-.12,.06],footL:[.14,.08,.34]},{t:.92},{t:1.3,...Y(Iy),...Sy}],events:[[.62,`release`]]}),swipe:new X({name:`swipe`,duration:1.15,base:Iy,keys:[{t:0},{t:.36,handR:[-.5,1.3,0],dirR:[-.6,.7,-.4],faceR:[0,1,.2],torsoRot:[.15,-.5,0]},{t:.5,ease:`in`,handR:[0,1.15,.5],dirR:[.6,.2,1],faceR:[0,1,0],torsoRot:[.35,.1,0],hips:[0,-.12,.06],footL:[.14,.08,.34]},{t:.62,ease:`out`,handR:[.35,1,.3],dirR:[.9,0,.2],torsoRot:[.35,.45,0]},{t:1.15,...Y(Iy),...Sy}],events:[[.38,`swing`],[.42,`hitOn`],[.62,`hitOff`]],motion:[[.3,0],[.55,.4]]}),...Ay(Iy,{handL:[.3,1.3,.2]})},Ry={footR:[-.17,.08,-.08],footL:[.17,.08,.1]},zy={poleR:[-.6,-.3,-.7],poleL:[.7,-.4,-.5]},By=Vp({hips:[0,-.1,0],hipsRot:[0,.1,0],torsoRot:[.3,-.1,0],headRot:[-.2,0,0],handR:[-.38,.86,.16],dirR:[0,-1,.15],faceR:[-1,0,0],handL:[.34,.82,.2],dirL:[0,-1,.2],faceL:[1,0,0],...Ry,...zy}),Vy=By,Hy=new X({name:`notice`,duration:2.4,base:Vy,keys:[{t:0},{t:.6,torsoRot:[-.1,0,0],headRot:[-.45,0,0],hips:[0,-.02,0]},{t:1.1,ease:`out`,handR:[-.3,1.95,.15],dirR:[0,1,.1],torsoRot:[-.25,.1,0],headRot:[-.55,0,0],handL:[.5,1.15,.25],dirL:[.3,.6,.6]},{t:1.7,handR:[-.32,1.9,.2],torsoRot:[-.2,.05,0]},{t:2.4,...Y(Vy),...Ry}],events:[[1.15,`roar`]]}),Uy=new X({name:`swing`,duration:2.05,base:Vy,keys:[{t:0},{t:.7,handR:[-.72,1.1,-.32],dirR:[-.6,.2,-.7],torsoRot:[.15,-.75,0],hipsRot:[0,-.3,0],hips:[0,-.16,-.04],footL:[.18,.08,.3],footR:[-.18,.08,-.22]},{t:.98,ease:`in`,handR:[-.2,.98,.72],dirR:[0,-.3,1],torsoRot:[.32,.05,0],hipsRot:[0,.05,0],hips:[0,-.2,.06]},{t:1.14,ease:`out`,handR:[.55,.98,.38],dirR:[.9,-.3,.3],torsoRot:[.3,.7,0],hipsRot:[0,.3,0]},{t:1.5,handR:[.62,1.1,-.05],dirR:[.9,-.2,-.2],torsoRot:[.32,.75,0]},{t:2.05,...Y(Vy),...Ry}],events:[[.86,`swing`],[.86,`hitOn`],[1.42,`hitOff`]],motion:[[.6,0],[1.15,.45]]}),Wy=new X({name:`slam`,duration:2.3,base:Vy,keys:[{t:0},{t:.85,handR:[-.18,1.98,-.12],dirR:[0,1,-.3],torsoRot:[-.25,-.05,0],headRot:[-.4,0,0],hips:[0,-.06,-.06],handL:[.42,1.2,.1],footR:[-.18,.08,-.28]},{t:1.12,ease:`in`,handR:[-.12,1,.78],dirR:[0,-.6,1],torsoRot:[.6,0,0],headRot:[0,0,0],hips:[0,-.3,.12],footL:[.18,.08,.42]},{t:1.3,handR:[-.12,.66,.74],dirR:[0,-1,.4],torsoRot:[.72,0,0]},{t:1.85,hips:[0,-.28,.1],torsoRot:[.62,0,0]},{t:2.3,...Y(Vy),...Ry}],events:[[.96,`swing`],[.96,`hitOn`],[1.4,`hitOff`]],motion:[[.8,0],[1.2,.4]]}),Gy=new X({name:`charge`,duration:2.1,base:Vy,keys:[{t:0},{t:.55,torsoRot:[.7,.35,0],headRot:[-.5,0,0],hips:[0,-.24,-.08],handL:[.3,1.05,.35],dirL:[0,.4,1],handR:[-.45,.9,-.2],footR:[-.18,.08,-.35]},{t:.8,footL:[.18,.18,.35],footR:[-.18,.08,-.3]},{t:1,footL:[.18,.08,.3],footR:[-.18,.18,.1]},{t:1.2,footR:[-.18,.08,.32],footL:[.18,.18,-.1]},{t:1.45,ease:`out`,torsoRot:[.25,.2,0],hips:[0,-.2,.05],footL:[.18,.08,.3]},{t:2.1,...Y(Vy),...Ry}],events:[[.6,`swing`],[.62,`hitOn`],[1.4,`hitOff`]],motion:[[.5,0],[.75,.5],[1.35,2.9],[1.6,3.1]]}),Ky=new X({name:`stomp`,duration:1.8,base:Vy,keys:[{t:0},{t:.75,footR:[-.2,.62,.2],hips:[.06,-.04,-.02],torsoRot:[.1,-.1,-.15],handL:[.55,1.1,.1],handR:[-.55,1,.05]},{t:.92,ease:`in`,footR:[-.2,.08,.28],hips:[0,-.24,.05],torsoRot:[.45,0,0]},{t:1.3},{t:1.8,...Y(Vy),...Ry}],events:[[.92,`impact`]]}),qy=new X({name:`punch`,duration:1.4,base:Vy,keys:[{t:0},{t:.45,handL:[.42,1.62,.05],dirL:[.2,1,-.2],faceL:[1,0,0],torsoRot:[-.05,.35,0],headRot:[-.3,0,0],hips:[0,-.1,-.04]},{t:.64,ease:`in`,handL:[.12,.5,.72],dirL:[0,-.4,1],faceL:[1,0,0],torsoRot:[.85,-.15,0],headRot:[-.2,0,0],hips:[0,-.34,.12],footL:[.18,.08,.38]},{t:.9,torsoRot:[.8,-.1,0],hips:[0,-.32,.1]},{t:1.4,...Y(Vy),...Ry}],events:[[.5,`swing`],[.56,`hitOn`],[.74,`hitOff`],[.64,`impact`]],motion:[[.4,0],[.66,.35]]}),Jy=new X({name:`whirl`,duration:4.4,base:Vy,keys:[{t:0},{t:.6,handR:[-.25,1.72,.12],dirR:[0,1,.1],torsoRot:[.05,0,0],headRot:[-.3,0,0],hips:[0,-.14,0],handL:[.45,1,.25]},{t:1.4,hips:[0,-.18,.02]},{t:2.2,hips:[0,-.14,0]},{t:3,hips:[0,-.18,.02]},{t:3.7,handR:[-.25,1.65,.15]},{t:4.4,...Y(Vy),...Ry}],events:[[.9,`swing`],[1,`hitOn`],[3.75,`hitOff`]],motion:[[.9,0],[3.7,1.5]]}),Yy=new X({name:`ring`,duration:2.6,base:Vy,keys:[{t:0},{t:.6,handR:[-.2,1.7,.45],dirR:[0,1,.3],torsoRot:[-.15,0,0],headRot:[-.3,0,0],handL:[.5,1.4,0],dirL:[.3,.7,-.4]},{t:.95,ease:`in`,handL:[0,1.55,.7],dirL:[-.3,.5,1]},{t:1.25,handL:[.5,1.45,.05]},{t:1.55,ease:`in`,handL:[0,1.55,.7]},{t:1.9,handL:[.4,1.2,.2]},{t:2.6,...Y(Vy),...Ry}],events:[[.95,`ring`],[1.55,`ring`]]}),Xy=new X({name:`stabbed`,duration:3,base:Vy,keys:[{t:0},{t:.3,torsoRot:[.6,0,0],headRot:[.5,0,0],hips:[0,-.05,-.08],handR:[-.4,.8,.3],handL:[.3,.95,.35],dirL:[0,-1,.3]},{t:1.1,torsoRot:[.7,0,.1],hips:[0,-.46,-.12],handL:[.3,.42,.42],dirL:[0,-1,.2],footR:[-.17,.14,-.42],footL:[.17,.08,.28]},{t:2.1},{t:3,...Y(Vy),...Ry}],motion:[[0,0],[.35,-.3]]}),Zy={...Ay(Vy,{handR:[-.3,1.2,.3],dirR:[0,.4,1]}),notice:Hy,stabbed:Xy,swing:Uy,slam:Wy,charge:Gy,stomp:Ky,punch:qy,whirl:Jy,ring:Yy},Qy={footR:[-.13,.08,-.1],footL:[.13,.08,.1]},$y={poleR:[-.5,-.3,-.8],poleL:[.6,-.4,-.6]};function e2(e,t,n,r=.35){let i=Math.hypot(...t)||1;return{handR:e,dirR:t,faceR:n,handL:e.map((e,n)=>e+t[n]/i*r),dirL:t,faceL:n}}var t2={footR:[-.15,.08,-.2],footL:[.15,.08,.18]},n2=Vp({hips:[0,-.06,0],hipsRot:[0,.3,0],torsoRot:[.12,.25,0],headRot:[-.1,-.2,0],...e2([-.2,.95,.05],[.12,.12,1],[-1,0,0],.38),...t2,...$y}),r2={thrust:new X({name:`thrust`,duration:1.2,base:n2,keys:[{t:0},{t:.4,...e2([-.24,1.02,-.28],[.1,.05,1],[-1,0,0],.38),torsoRot:[0,.5,0],hips:[0,-.04,-.06],footL:[.15,.12,.2]},{t:.56,ease:`in`,...e2([-.12,1.08,.55],[.04,.03,1],[-1,0,0],.38),torsoRot:[.25,-.05,0],hips:[0,-.14,.15],footL:[.15,.08,.5],footR:[-.15,.08,-.3]},{t:.8},{t:1.2,...Y(n2),...t2}],events:[[.44,`swing`],[.5,`hitOn`],[.72,`hitOff`]],motion:[[.4,0],[.62,.6]]}),double:new X({name:`double`,duration:1.55,base:n2,keys:[{t:0},{t:.3,...e2([-.24,1,-.22],[.1,.05,1],[-1,0,0],.38),torsoRot:[0,.45,0]},{t:.42,ease:`in`,...e2([-.14,1.06,.5],[.05,.03,1],[-1,0,0],.38),torsoRot:[.22,0,0],hips:[0,-.12,.1],footL:[.15,.08,.4]},{t:.62,...e2([-.24,1.05,-.18],[.12,.1,1],[-1,0,0],.38),torsoRot:[.05,.4,0]},{t:.82,ease:`in`,...e2([-.1,1.12,.58],[.02,.06,1],[-1,0,0],.38),torsoRot:[.25,-.05,0],hips:[0,-.15,.16],footR:[-.15,.08,.1],footL:[.15,.08,.55]},{t:1.1},{t:1.55,...Y(n2),...t2}],events:[[.32,`swing`],[.36,`hitOn`],[.52,`hitOff`],[.72,`swing`],[.76,`hitOn`],[.94,`hitOff`]],motion:[[.3,0],[.5,.35],[.72,.35],[.9,.75]]}),swipe:new X({name:`swipe`,duration:1.25,base:n2,keys:[{t:0},{t:.4,handR:[-.45,1.15,-.05],dirR:[-.9,.15,-.2],faceR:[0,1,0],handL:[.3,1,.1],dirL:[0,1,.2],torsoRot:[.1,-.6,0],footL:[.15,.12,.2]},{t:.54,ease:`in`,handR:[-.1,1.05,.45],dirR:[.2,.05,1],faceR:[0,1,0],torsoRot:[.25,0,0],hips:[0,-.12,.08],footL:[.15,.08,.4]},{t:.66,ease:`out`,handR:[.25,1,.3],dirR:[.9,0,.3],faceR:[0,1,0],torsoRot:[.25,.55,0]},{t:.9},{t:1.25,...Y(n2),...t2}],events:[[.42,`swing`],[.46,`hitOn`],[.68,`hitOff`]],motion:[[.35,0],[.6,.45]]}),...Ay(n2,{handR:[-.2,1.15,.1],dirR:[.1,.5,1]})},i2={footR:[-.16,.06,-.72],footL:[.17,.06,-.66]},a2=Vp({hips:[0,-.52,-.1],torsoRot:[1.12,0,0],headRot:[-.85,0,0],handR:[-.24,.1,.5],dirR:[0,-.2,1],faceR:[0,1,0],handL:[.24,.1,.55],dirL:[0,-.2,1],faceL:[0,1,0],...i2,poleR:[-.3,-.6,.6],poleL:[.3,-.6,.6]}),o2={hips:[0,-.82,-.2],torsoRot:[1.52,0,.2],headRot:[.1,0,.55],handR:[-.45,.08,.3],dirR:[0,0,1],faceR:[0,1,0],handL:[.42,.08,.45],dirL:[0,0,1],faceL:[0,1,0],footR:[-.16,.06,-.82],footL:[.22,.06,-.76]},s2=new X({name:`lie`,duration:.2,base:a2,hold:!0,keys:[{t:0,...o2},{t:.2,...o2}]}),c2=new X({name:`rise`,duration:1,base:a2,keys:[{t:0,...o2},{t:.35,hips:[0,-.72,-.15],torsoRot:[1.35,0,.1],headRot:[-.6,0,.2],handR:[-.3,.08,.45],handL:[.3,.08,.5]},{t:.6,hips:[0,-.5,-.05],torsoRot:[.95,0,0],headRot:[-1,0,0]},{t:1,...Y(a2)}]}),l2=new X({name:`land`,duration:.7,base:a2,keys:[{t:0,hips:[0,-.66,0],torsoRot:[1.3,0,0],handR:[-.36,.08,.42],handL:[.36,.08,.42],headRot:[-.4,0,0]},{t:.25,hips:[0,-.6,-.05]},{t:.7,...Y(a2)}]}),u2=new X({name:`claw`,duration:1.05,base:a2,keys:[{t:0},{t:.34,handR:[-.3,.75,.3],dirR:[0,1,.3],faceR:[-1,0,0],torsoRot:[.72,.15,0],hips:[0,-.42,-.15],headRot:[-.6,0,0]},{t:.48,ease:`in`,handR:[-.05,.18,.78],dirR:[.3,-.4,1],faceR:[-1,0,0],torsoRot:[1.15,-.1,0],hips:[0,-.5,.05]},{t:.62,ease:`out`,handR:[.15,.1,.55],dirR:[.6,-.5,.5]},{t:1.05,...Y(a2)}],events:[[.36,`swing`],[.4,`hitOn`],[.62,`hitOff`]],motion:[[.34,0],[.55,.45]]}),d2=new X({name:`pounce`,duration:1.35,base:a2,keys:[{t:0},{t:.45,hips:[0,-.62,-.25],torsoRot:[1.25,0,0],headRot:[-.9,0,0],handR:[-.28,.08,.35],handL:[.28,.08,.38]},{t:.62,ease:`in`,hips:[0,-.2,.1],torsoRot:[.7,0,0],headRot:[-.5,0,0],handR:[-.2,.95,.72],dirR:[0,.2,1],handL:[.2,.95,.72],dirL:[0,.2,1],footR:[-.16,.3,-.5],footL:[.17,.25,-.5]},{t:.82,ease:`out`,hips:[0,-.5,0],torsoRot:[1.15,0,0],handR:[-.22,.1,.7],dirR:[0,-.5,1],handL:[.22,.1,.72],dirL:[0,-.5,1],...i2},{t:1.35,...Y(a2)}],events:[[.55,`swing`],[.6,`hitOn`],[.86,`hitOff`]],motion:[[.45,0],[.82,2]]});function f2(e){let t=Y(e),n=(t,n,r,i)=>new X({name:t,duration:n,base:e,hold:n>1.5,keys:r,motion:i});return{hurt:n(`hurt`,.5,[{t:0},{t:.07,torsoRot:[.8,.2,.15],headRot:[-1.1,0,0],hips:[0,-.48,-.16]},{t:.5,...t}],[[0,0],[.15,-.35]]),stagger:new X({name:`stagger`,duration:1.8,base:e,keys:[{t:0},{t:.15,torsoRot:[.6,.3,.6],hips:[0,-.6,-.15],handR:[-.5,.5,.2],handL:[.45,.4,.1]},{t:1.2,torsoRot:[1.3,.1,.3],hips:[0,-.7,-.1],...o2},{t:1.8,...t}],motion:[[0,0],[.4,-.7]]}),death:n(`death`,1.6,[{t:0},{t:.25,torsoRot:[.7,.2,.5],headRot:[-1,0,0]},{t:1,...o2},{t:1.6,...o2}],[[0,0],[.3,-.3]]),notice:n(`notice`,.7,[{t:0},{t:.2,headRot:[-1.2,0,0],torsoRot:[.9,0,0],hips:[0,-.45,-.15]},{t:.7,...t}],[[0,0],[.3,-.2]]),stabbed:n(`stabbed`,2.2,[{t:0},{t:.3,torsoRot:[.6,0,0],headRot:[-1.2,0,0],hips:[0,-.35,-.1]},{t:1.2,...o2},{t:2.2,...o2}],[[0,0],[.35,-.4]]),backstabbed:n(`backstabbed`,2.2,[{t:0},{t:.25,torsoRot:[1.4,0,0],headRot:[.3,0,0],hips:[0,-.7,-.1]},{t:1,...o2},{t:2.2,...o2}],[[0,0],[.6,.2]])}}var p2={lie:s2,rise:c2,land:l2,claw:u2,pounce:d2,...f2(a2)},m2={footR:[-.17,.08,-.16],footL:[.17,.08,.16]},h2=Vp({hips:[0,-.1,0],hipsRot:[0,.2,0],torsoRot:[.2,.15,0],headRot:[-.1,-.1,0],...e2([-.25,.95,.15],[.35,.85,.25],[1,0,-.3]),...m2,...$y}),g2={reap:new X({name:`reap`,duration:1.9,base:h2,keys:[{t:0},{t:.7,...e2([-.5,1.1,-.25],[-.85,.35,-.4],[0,1,0]),torsoRot:[.1,-.7,0],hipsRot:[0,-.3,0],footL:[.17,.12,.2]},{t:.92,ease:`in`,...e2([-.1,1.05,.5],[.2,.12,1],[0,1,0]),torsoRot:[.3,.05,0],hips:[0,-.16,.1],footL:[.18,.08,.45]},{t:1.08,ease:`out`,...e2([.4,1,.3],[.95,.05,.2],[0,1,0]),torsoRot:[.3,.7,0],hipsRot:[0,.4,0]},{t:1.45},{t:1.9,...Y(h2),...m2}],events:[[.75,`swing`],[.82,`hitOn`],[1.1,`hitOff`]],motion:[[.65,0],[1,.7]]}),chop:new X({name:`chop`,duration:1.75,base:h2,keys:[{t:0},{t:.7,...e2([-.2,1.6,-.15],[.05,.6,-.8],[1,0,0]),torsoRot:[-.15,0,0],footL:[.17,.12,.2]},{t:.9,ease:`in`,...e2([-.12,1,.55],[0,-.35,1],[1,0,0]),torsoRot:[.5,0,0],hips:[0,-.2,.12],footL:[.17,.08,.45]},{t:1,ease:`out`,...e2([-.12,.75,.5],[0,-.8,.6],[1,0,0]),torsoRot:[.6,0,0]},{t:1.35},{t:1.75,...Y(h2),...m2}],events:[[.72,`swing`],[.78,`hitOn`],[1,`hitOff`],[1,`impact`]],motion:[[.6,0],[.92,.5]]}),hook:new X({name:`hook`,duration:2.3,base:h2,keys:[{t:0},{t:.55,...e2([.25,1.1,-.1],[.8,.3,-.5],[0,-1,0]),torsoRot:[.1,.6,0],footR:[-.17,.12,-.05]},{t:.75,ease:`in`,...e2([-.05,1.05,.5],[-.2,.1,1],[0,-1,0]),torsoRot:[.3,0,0],hips:[0,-.15,.08]},{t:.88,ease:`out`,...e2([-.45,1,.25],[-.95,.05,.25],[0,-1,0]),torsoRot:[.3,-.6,0]},{t:1.2,...e2([-.5,1.08,-.05],[-.9,.2,-.3],[0,1,0]),torsoRot:[.2,-.7,0]},{t:1.38,ease:`in`,...e2([0,1,.5],[.2,.1,1],[0,1,0]),torsoRot:[.3,.05,0],hips:[0,-.16,.12],footL:[.18,.08,.42]},{t:1.5,ease:`out`,...e2([.4,1,.25],[.95,0,.2],[0,1,0]),torsoRot:[.3,.65,0]},{t:1.85},{t:2.3,...Y(h2),...m2}],events:[[.6,`swing`],[.66,`hitOn`],[.9,`hitOff`],[1.25,`swing`],[1.3,`hitOn`],[1.52,`hitOff`]],motion:[[.5,0],[.8,.45],[1.2,.45],[1.45,.85]]}),...Ay(h2,e2([-.25,1.15,.2],[.3,.9,.2],[1,0,0]))},_2=Vp({hips:[0,-.1,0],hipsRot:[0,.05,0],torsoRot:[.35,0,0],headRot:[-.2,0,0],handR:[-.32,1,.28],dirR:[0,1,.08],faceR:[-1,0,0],handL:[.12,.98,.3],dirL:[0,1,.2],faceL:[-.3,0,1],...Qy,...$y}),v2={cast:new X({name:`cast`,duration:1.6,base:_2,keys:[{t:0},{t:.6,handR:[-.22,1.45,.1],dirR:[0,1,-.2],torsoRot:[0,.15,0],headRot:[-.35,0,0],handL:[.2,1.3,.3],dirL:[0,1,.3]},{t:.85,ease:`in`,handR:[-.15,1.3,.55],dirR:[0,.5,1],torsoRot:[.4,-.05,0],hips:[0,-.12,.06],footL:[.14,.08,.32]},{t:1.15},{t:1.6,...Y(_2),...Qy}],events:[[.86,`release`]]}),heal:new X({name:`heal`,duration:2,base:_2,keys:[{t:0},{t:.7,handR:[-.2,1.75,.15],dirR:[0,1,0],torsoRot:[-.15,0,0],headRot:[-.5,0,0],handL:[.25,1.5,.25],dirL:[.3,1,0],faceL:[0,0,1],hips:[0,-.04,0]},{t:1.3,handR:[-.2,1.8,.15],torsoRot:[-.2,0,0]},{t:2,...Y(_2),...Qy}],events:[[.95,`heal`]]}),bonk:new X({name:`bonk`,duration:1.25,base:_2,keys:[{t:0},{t:.45,handR:[-.35,1.45,-.05],dirR:[-.2,.7,-.6],faceR:[-1,0,0],torsoRot:[.1,-.35,0],footL:[.13,.12,.16]},{t:.6,ease:`in`,handR:[-.1,1.05,.5],dirR:[.1,-.3,1],torsoRot:[.5,.1,0],hips:[0,-.14,.08],footL:[.14,.08,.36]},{t:.9},{t:1.25,...Y(_2),...Qy}],events:[[.48,`swing`],[.52,`hitOn`],[.72,`hitOff`]],motion:[[.4,0],[.62,.35]]}),...Ay(_2,{handR:[-.25,1.3,.2]})},y2={footR:[-.15,.08,-.14],footL:[.15,.08,.14]},b2={poleR:[-.5,-.3,-.8],poleL:[.6,-.4,-.6]},x2=[0,1,0],S2=[1,0,0],C2=Vp({hips:[0,-.04,0],hipsRot:[0,.1,0],torsoRot:[.3,.05,0],headRot:[-.15,0,0],handR:[-.34,1,.18],dirR:[.08,1,.12],faceR:S2,handL:[.22,.92,.3],dirL:[0,-1,.3],faceL:[0,0,1],...y2,...b2}),w2=()=>({...Y(C2),...y2}),T2={sweep:new X({name:`sweep`,duration:1.7,base:C2,keys:[{t:0},{t:.6,...e2([-.55,1.2,-.3],[-.9,.05,-.45],x2,.45),torsoRot:[.15,-.75,0],hipsRot:[0,-.3,0],footL:[.15,.12,.2]},{t:.8,ease:`in`,...e2([-.15,1.05,.5],[.1,-.22,1],x2,.45),torsoRot:[.35,0,0],hips:[0,-.15,.1],footL:[.15,.08,.45]},{t:.95,ease:`out`,...e2([.45,1,.25],[.95,-.2,.25],x2,.45),torsoRot:[.35,.75,0],hipsRot:[0,.4,0]},{t:1.3},{t:1.7,...w2()}],events:[[.62,`swing`],[.68,`hitOn`],[.98,`hitOff`]],motion:[[.55,0],[.9,.8]]}),double:new X({name:`double`,duration:1.6,base:C2,keys:[{t:0},{t:.25,...e2([-.45,1.5,.05],[-.4,.8,-.4],S2),torsoRot:[.05,-.5,0]},{t:.38,ease:`in`,...e2([-.05,1,.55],[.35,-.35,1],S2),torsoRot:[.45,.15,0],hips:[0,-.14,.1]},{t:.48,ease:`out`,...e2([.3,.7,.35],[.7,-.6,.3],S2),torsoRot:[.5,.45,0]},{t:.72,...e2([.3,1.5,.05],[.4,.8,-.4],S2),torsoRot:[.05,.5,0]},{t:.85,ease:`in`,...e2([-.05,1,.55],[-.35,-.35,1],S2),torsoRot:[.45,-.15,0],hips:[0,-.16,.14],footL:[.15,.08,.4]},{t:.95,ease:`out`,...e2([-.35,.7,.35],[-.7,-.6,.3],S2),torsoRot:[.5,-.45,0]},{t:1.2},{t:1.6,...w2()}],events:[[.27,`swing`],[.31,`hitOn`],[.5,`hitOff`],[.74,`swing`],[.78,`hitOn`],[.97,`hitOff`]],motion:[[.25,0],[.45,.4],[.72,.4],[.92,.85]]}),leap:new X({name:`leap`,duration:2,base:C2,keys:[{t:0},{t:.5,...e2([-.2,1.7,-.2],[.05,.55,-.85],S2),torsoRot:[-.1,0,0],hips:[0,-.25,-.1]},{t:.75,hips:[0,.7,.1],...e2([-.15,2,-.1],[0,.9,-.4],S2),footR:[-.15,.6,-.2],footL:[.15,.7,.1]},{t:.95,ease:`in`,hips:[0,.1,.2],...e2([-.1,1.1,.6],[0,-.45,1],S2),torsoRot:[.55,0,0],...y2},{t:1.05,ease:`out`,hips:[0,-.3,.2],...e2([-.1,.6,.6],[0,-.85,.5],S2),torsoRot:[.75,0,0],footL:[.15,.08,.4]},{t:1.5},{t:2,...w2()}],events:[[.8,`swing`],[.88,`hitOn`],[1.05,`impact`],[1.08,`hitOff`]],motion:[[.5,0],[1,2.8]]}),grab:new X({name:`grab`,duration:1.6,base:C2,keys:[{t:0},{t:.45,handL:[.35,1.2,-.1],dirL:[0,1,-.2],faceL:[1,0,0],torsoRot:[.1,.4,0],footR:[-.15,.12,-.05]},{t:.62,ease:`in`,handL:[.05,1,.85],dirL:[0,0,1],faceL:[0,1,0],torsoRot:[.55,-.1,0],hips:[0,-.15,.15],footL:[.15,.08,.5]},{t:.82},{t:1.25,torsoRot:[.45,0,0]},{t:1.6,...w2()}],events:[[.5,`swing`],[.56,`grab`],[.82,`grabEnd`]],motion:[[.45,0],[.65,.7]]}),drain:new X({name:`drain`,duration:2.8,base:C2,keys:[{t:0,handL:[.05,1,.85],dirL:[0,0,1],faceL:[0,1,0],torsoRot:[.55,-.1,0]},{t:.3,handL:[.05,1.45,.62],dirL:[0,.6,1],torsoRot:[.15,0,0],headRot:[-.3,0,0],hips:[0,.02,0]},{t:1.4,handL:[.05,1.5,.64],torsoRot:[.1,0,0],headRot:[-.4,0,0]},{t:2.2,ease:`in`,handL:[.5,1.25,.25],dirL:[1,0,.3],torsoRot:[.25,.65,0]},{t:2.8,...w2()}],events:[[.6,`drain`],[1.2,`drain`],[1.8,`drain`],[2.2,`throw`]]}),snuff:new X({name:`snuff`,duration:2.4,base:C2,keys:[{t:0},{t:.8,...e2([-.1,1.9,.1],[0,1,.1],S2),torsoRot:[-.2,0,0],headRot:[-.5,0,0]},{t:1.1,ease:`in`,...e2([.25,1.2,.4],[.6,.3,.7],x2),torsoRot:[.3,.4,0]},{t:1.8},{t:2.4,...w2()}],events:[[.5,`roar`],[1.1,`snuff`]]}),vanish:new X({name:`vanish`,duration:1.3,base:C2,keys:[{t:0},{t:.5,hips:[0,-.4,-.05],torsoRot:[.7,0,0],headRot:[.3,0,0],...e2([-.2,.7,.3],[0,1,.2],S2)},{t:1.3,hips:[0,-.5,-.05],torsoRot:[.8,0,0],headRot:[.3,0,0]}],events:[[.75,`fade`]]}),...Ay(C2,e2([-.3,1.3,.2],[.1,1,.3],S2))},E2={skeleton:{name:`해골 창병`,hp:130,poise:2,radius:.34,height:1.6,mass:1,walk:1.2,run:2.9,turn:5,sight:14,fov:.35,hear:5,stance:n2,clips:r2,gait:{stride:.44,lift:.08,width:.15,armSwing:.02},engage:3.2,keep:2,leash:22,cooldown:[1.3,2.4],attacks:[{clip:`thrust`,range:[1.2,2.8],damage:16,weight:2,parry:!0},{clip:`double`,range:[1.2,2.6],damage:12,weight:1.2,parry:!0},{clip:`swipe`,range:[.9,2.3],damage:14,weight:1,parry:!0}],shards:60},crawler:{name:`기어오는 시체`,hp:90,poise:1,radius:.38,height:.8,mass:1,walk:.9,run:2.6,turn:6,sight:10,fov:.2,hear:4,stance:a2,clips:p2,gait:{stride:.3,lift:.03,width:.16,armSwing:0},engage:2.8,keep:1.2,leash:18,cooldown:[1,2],attacks:[{clip:`claw`,range:[0,1.6],damage:14,weight:2,parry:!0},{clip:`pounce`,range:[1.6,3.4],damage:18,weight:1,parry:!0}],shards:50},warden:{name:`무덤지기`,hp:480,poise:5,radius:.48,height:1.7,mass:4,walk:1,run:2.2,turn:3,sight:13,fov:.3,hear:4.5,stance:h2,clips:g2,gait:{stride:.5,lift:.07,width:.17,armSwing:.01},engage:3.8,keep:2.2,leash:18,cooldown:[1.8,3],attacks:[{clip:`reap`,range:[1.4,3.4],damage:30,weight:1.5},{clip:`chop`,range:[1.2,3.2],damage:36,weight:1.2,parry:!0},{clip:`hook`,range:[1.4,3.2],damage:24,weight:1}],shards:220},priest:{name:`촛불 사제`,hp:120,poise:1,radius:.34,height:1.55,mass:1,walk:.85,run:1.9,turn:4.5,sight:16,fov:.25,hear:4.5,stance:_2,clips:v2,gait:{stride:.38,lift:.06,width:.14,armSwing:.02},engage:2.4,keep:1.6,leash:10,cooldown:[1.6,2.6],ranged:{clip:`cast`,range:[3,16],cooldown:4.5,damage:20},heal:{clip:`heal`,radius:10,amount:.35,below:.75,cooldown:[7,10]},attacks:[{clip:`bonk`,range:[0,2.2],damage:12,weight:1,parry:!0}],shards:110},reaper:{name:`납골당의 수확자`,boss:!0,hp:1900,poise:16,radius:.6,height:1.7,mass:30,walk:1.6,run:3.6,turn:3,sight:60,fov:-1,hear:60,stance:C2,clips:T2,gait:{stride:.5,lift:.06,width:.15,armSwing:.01},engage:4.8,keep:2.4,leash:1/0,cooldown:[1,1.9],cooldown2:[.7,1.4],critReach:{riposte:1.6},attacks:[{clip:`sweep`,range:[2.6,4.8],damage:28,weight:2},{clip:`double`,range:[0,4.2],damage:20,weight:1.4,parry:!0},{clip:`grab`,range:[0,2.9],damage:0,weight:.9,grab:!0}],leap:{clip:`leap`,range:[5.5,8.2],damage:36,knockdown:!0},phase2:[{clip:`vanish`,range:[2.5,12],damage:0,weight:1.2}],shards:3e3}},D2={footR:[-.13,.08,-.1],footL:[.13,.08,.1]},O2={poleR:[-.5,-.3,-.8],poleL:[.6,-.4,-.6]},k2={footR:[-.14,.08,-.16],footL:[.14,.08,.14]},A2=Vp({hips:[0,-.08,0],hipsRot:[0,.15,0],torsoRot:[.1,0,0],headRot:[-.05,0,0],handR:[-.28,1,.26],dirR:[.12,.55,1],faceR:[-1,0,.1],handL:[.14,1.15,.33],dirL:[0,1,.08],faceL:[.2,0,1],...k2,...O2}),j2={handR:[-.46,1.36,.02],dirR:[-.55,.6,-.55],faceR:[0,1,.2],torsoRot:[.04,-.55,0]},M2={handR:[-.02,1.12,.66],dirR:[.3,-.02,1],faceR:[0,1,0],torsoRot:[.18,.05,0]},N2={handR:[.36,.98,.3],dirR:[.92,-.2,.25],faceR:[0,1,0],torsoRot:[.16,.55,0]},P2={handR:[.02,1.15,.66],dirR:[-.25,.04,1],faceR:[0,-1,0],torsoRot:[.16,0,0]},F2={handR:[-.42,1.08,.25],dirR:[-.92,0,.3],faceR:[0,-1,0],torsoRot:[.12,-.55,0]},I2={combo:new X({name:`combo`,duration:2.3,base:A2,keys:[{t:0},{t:.36,...j2,hips:[0,-.07,-.04],footL:[.14,.13,.18]},{t:.5,ease:`in`,...M2,hips:[0,-.12,.08],footL:[.14,.08,.42],footR:[-.14,.08,-.24]},{t:.6,ease:`out`,...N2},{t:.82,handR:[.38,1.3,.1],dirR:[.65,.55,-.4],faceR:[0,-1,.2],torsoRot:[.06,.6,0]},{t:.96,ease:`in`,...P2,hips:[0,-.12,.1],footR:[-.14,.08,.2],footL:[.14,.08,-.1]},{t:1.06,ease:`out`,...F2},{t:1.42,handR:[-.12,1.8,-.02],dirR:[0,.35,-1],faceR:[-1,0,0],torsoRot:[-.15,-.1,0],hips:[0,-.04,.02],footL:[.14,.15,.22]},{t:1.58,ease:`in`,handR:[-.05,1.15,.68],dirR:[0,-.1,1],faceR:[-1,0,0],torsoRot:[.4,0,0],hips:[0,-.18,.1],footL:[.14,.08,.5],footR:[-.14,.08,-.26]},{t:1.68,ease:`out`,handR:[-.06,.74,.52],dirR:[0,-.85,.5],torsoRot:[.48,0,0]},{t:1.95,torsoRot:[.4,0,0]},{t:2.3,...Y(A2),...k2}],events:[[.4,`swing`],[.44,`hitOn`],[.6,`hitOff`],[.88,`swing`],[.9,`hitOn`],[1.06,`hitOff`],[1.48,`swing`],[1.52,`hitOn`],[1.68,`hitOff`],[1.68,`impact`]],motion:[[.3,0],[.55,.5],[.85,.5],[1,.9],[1.4,.9],[1.62,1.5]]}),thrust:new X({name:`thrust`,duration:1.4,base:A2,keys:[{t:0},{t:.5,handR:[-.3,1.2,-.3],dirR:[.05,.1,1],faceR:[-1,0,0],torsoRot:[0,.45,0],hips:[0,-.16,-.12],footL:[.14,.1,.22],footR:[-.14,.08,-.3]},{t:.66,ease:`in`,handR:[-.1,1.18,.78],dirR:[.02,0,1],torsoRot:[.3,-.15,0],hips:[0,-.2,.2],footL:[.14,.08,.6],footR:[-.14,.08,-.4]},{t:.9},{t:1.4,...Y(A2),...k2}],events:[[.56,`swing`],[.6,`hitOn`],[.82,`hitOff`]],motion:[[.5,0],[.75,2]]}),bash:new X({name:`bash`,duration:1,base:A2,keys:[{t:0},{t:.3,handL:[.26,1.15,.1],torsoRot:[.05,.55,0],hips:[0,-.12,-.06],footR:[-.14,.08,-.28]},{t:.42,ease:`in`,handL:[.05,1.2,.66],torsoRot:[.28,-.15,0],hips:[0,-.15,.12],footL:[.14,.08,.45]},{t:.68},{t:1,...Y(A2),...k2}],events:[[.36,`swing`],[.38,`hitOn`],[.52,`hitOff`]],motion:[[.28,0],[.48,.9]]}),block:new X({name:`block`,duration:.45,base:A2,keys:[{t:0},{t:.07,handL:[.12,1.2,.24],torsoRot:[-.1,.22,0],hips:[0,-.13,-.06]},{t:.45,...Y(A2)}],motion:[[0,0],[.12,-.2]]}),dodge:new X({name:`dodge`,duration:.8,base:A2,keys:[{t:0},{t:.12,hips:[0,-.3,.05],torsoRot:[.45,.1,0],headRot:[-.3,0,0],footR:[-.15,.2,-.05],footL:[.15,.2,.05]},{t:.32,hips:[0,-.1,-.1],torsoRot:[.15,.1,0],footR:[-.15,.3,-.2],footL:[.15,.35,0]},{t:.5,hips:[0,-.28,-.05],torsoRot:[.3,.05,0],footR:[-.15,.08,-.3],footL:[.15,.08,.15]},{t:.8,...Y(A2),...k2}],motion:[[.05,0],[.45,-2.3]]}),...Ay(A2,{handR:[-.3,1.2,.1],dirR:[.1,1,.2]})},L2=Vp({hips:[0,-.05,0],hipsRot:[0,.2,0],torsoRot:[.08,.15,0],headRot:[-.04,-.15,0],handR:[-.24,.92,.12],dirR:[.05,-.2,1],faceR:[-1,0,0],handL:[.24,.98,.2],dirL:[0,1,.15],faceL:[.1,0,1],...D2,...O2}),R2={handL:[.12,1.42,.58],dirL:[0,1,0],faceL:[0,0,1]},z2={shoot:new X({name:`shoot`,duration:1.7,base:L2,keys:[{t:0},{t:.35,...R2,handR:[.08,1.42,.5],dirR:[0,1,0],faceR:[-1,0,0],torsoRot:[0,.35,0],hipsRot:[0,.45,0],footR:[-.14,.08,-.22]},{t:.95,...R2,handR:[-.06,1.5,.06],dirR:[.2,.9,.2],torsoRot:[-.04,.42,0],headRot:[0,-.35,0]},{t:1.05,ease:`out`,handR:[-.16,1.52,-.1],dirR:[-.3,.8,-.3]},{t:1.3},{t:1.7,...Y(L2),...D2}],events:[[.4,`draw`],[1,`release`]]}),stab:new X({name:`stab`,duration:1.25,base:L2,keys:[{t:0},{t:.3,handR:[-.26,1.1,-.1],dirR:[0,.1,1],torsoRot:[0,.4,0],footL:[.13,.12,.16]},{t:.42,ease:`in`,handR:[-.08,1.12,.6],dirR:[0,0,1],torsoRot:[.25,-.1,0],hips:[0,-.1,.1],footL:[.13,.08,.38]},{t:.6,handR:[-.22,1.05,0],dirR:[0,.1,1]},{t:.72,ease:`in`,handR:[-.05,1,.62],dirR:[.1,-.1,1],torsoRot:[.3,-.15,0]},{t:1.25,...Y(L2),...D2}],events:[[.36,`swing`],[.38,`hitOn`],[.5,`hitOff`],[.66,`swing`],[.68,`hitOn`],[.8,`hitOff`]],motion:[[.3,0],[.45,.4],[.62,.4],[.75,.7]]}),...Ay(L2,{handL:[.2,1.3,.3]})},B2={footR:[-.18,.08,-.06],footL:[.18,.08,.08]},V2=Vp({hips:[0,-.3,0],hipsRot:[0,0,0],torsoRot:[.55,0,0],headRot:[-.55,0,0],handR:[-.26,.62,.36],dirR:[-.1,-.5,1],faceR:[-1,0,0],handL:[.26,.62,.36],dirL:[.1,-.5,1],faceL:[1,0,0],...B2,poleR:[-.5,-.3,.8],poleL:[.5,-.3,.8]}),H2=new X({name:`perch`,duration:1,base:V2,hold:!0,keys:[{t:0,hips:[0,-.45,-.05],torsoRot:[.75,0,0],headRot:[-.65,0,0],handR:[-.2,.42,.28],dirR:[0,-1,.3],handL:[.2,.42,.28],dirL:[0,-1,.3],footR:[-.16,.08,.02],footL:[.16,.08,.02]},{t:1,hips:[0,-.45,-.05],torsoRot:[.75,0,0],headRot:[-.65,0,0],handR:[-.2,.42,.28],dirR:[0,-1,.3],handL:[.2,.42,.28],dirL:[0,-1,.3],footR:[-.16,.08,.02],footL:[.16,.08,.02]}]}),U2={perch:H2,takeoff:new X({name:`takeoff`,duration:.7,base:V2,keys:[{t:0,...Y(H2.keys[0].pose)},{t:.3,hips:[0,-.2,0],torsoRot:[-.25,0,0],headRot:[-.4,0,0],handR:[-.5,1,-.1],dirR:[-.6,.6,0],handL:[.5,1,-.1],dirL:[.6,.6,0]},{t:.55,hips:[0,-.5,.05],torsoRot:[.7,0,0],headRot:[-.6,0,0]},{t:.7,hips:[0,-.1,.1],torsoRot:[.9,0,0]}],events:[[.12,`shriek`]]}),dive:new X({name:`dive`,duration:.6,base:V2,hold:!0,keys:[{t:0},{t:.3,hips:[0,-.05,0],torsoRot:[1.1,0,0],headRot:[-.9,0,0],handR:[-.22,.95,.7],dirR:[0,-.3,1],handL:[.22,.95,.7],dirL:[0,-.3,1],footR:[-.15,.45,-.45],footL:[.15,.5,-.4]},{t:.6,hips:[0,-.05,0],torsoRot:[1.1,0,0],headRot:[-.9,0,0],handR:[-.22,.95,.7],dirR:[0,-.3,1],handL:[.22,.95,.7],dirL:[0,-.3,1],footR:[-.15,.45,-.45],footL:[.15,.5,-.4]}]}),land:new X({name:`land`,duration:.75,base:V2,keys:[{t:0,hips:[0,-.5,.05],torsoRot:[.85,0,0],handR:[-.3,.25,.4],dirR:[0,-1,.2],handL:[.3,.25,.4],dirL:[0,-1,.2],footR:[-.2,.08,-.05],footL:[.2,.08,.1]},{t:.3},{t:.75,...Y(V2),...B2}]}),claw:new X({name:`claw`,duration:1.2,base:V2,keys:[{t:0},{t:.3,handR:[-.55,1.1,.05],dirR:[-.5,.7,.3],torsoRot:[.35,-.45,0],hips:[0,-.28,-.05]},{t:.42,ease:`in`,handR:[.15,.6,.6],dirR:[.5,-.6,.6],torsoRot:[.6,.3,0],hips:[0,-.32,.1]},{t:.6,handL:[.55,1.1,.05],dirL:[.5,.7,.3],torsoRot:[.4,.45,0]},{t:.72,ease:`in`,handL:[-.15,.6,.6],dirL:[-.5,-.6,.6],torsoRot:[.6,-.3,0],hips:[0,-.32,.15]},{t:1.2,...Y(V2),...B2}],events:[[.34,`swing`],[.36,`hitOn`],[.48,`hitOff`],[.64,`swing`],[.66,`hitOn`],[.78,`hitOff`]],motion:[[.25,0],[.45,.4],[.6,.4],[.75,.8]]}),hop:new X({name:`hop`,duration:1.35,base:V2,keys:[{t:0},{t:.35,hips:[0,-.5,-.05],torsoRot:[.8,0,0],handR:[-.45,.9,-.1],dirR:[-.5,.6,-.3],handL:[.45,.9,-.1],dirL:[.5,.6,-.3]},{t:.55,hips:[0,.45,.1],torsoRot:[.9,0,0],handR:[-.22,1,.7],dirR:[0,-.2,1],handL:[.22,1,.7],dirL:[0,-.2,1],footR:[-.15,.6,-.3],footL:[.15,.65,-.25]},{t:.75,ease:`in`,hips:[0,-.4,.15],torsoRot:[.95,0,0],handR:[-.2,.3,.7],dirR:[0,-1,.4],handL:[.2,.3,.7],dirL:[0,-1,.4],...B2},{t:1},{t:1.35,...Y(V2),...B2}],events:[[.5,`swing`],[.58,`hitOn`],[.78,`hitOff`],[.75,`impact`]],motion:[[.35,0],[.75,3]]}),...Ay(V2,{handR:[-.45,1,.1],handL:[.45,1,.1]})},W2={sanctumKnight:{name:`성소 기사`,hp:420,poise:4,radius:.4,height:1.75,mass:3,walk:1.3,run:3.2,turn:5,sight:15,fov:.3,hear:5,stance:A2,clips:I2,gait:{stride:.48,lift:.08,width:.15,armSwing:.02},engage:3.4,keep:2,leash:22,cooldown:[1.1,2],guard:!0,dodge:{chance:.4,range:3,cooldown:3.2},attacks:[{clip:`combo`,range:[0,2.6],damage:20,weight:1.6,parry:!1},{clip:`thrust`,range:[2,4],damage:26,weight:1.2,parry:!0},{clip:`bash`,range:[0,1.8],damage:10,weight:1,parry:!1,shield:!0}],shards:240},archer:{name:`빛 궁수`,hp:110,poise:1,radius:.34,height:1.6,mass:1,walk:1,run:2.2,turn:5,sight:30,fov:-.2,hear:6,stance:L2,clips:z2,gait:{stride:.42,lift:.07,width:.14,armSwing:.02},engage:2.4,keep:1.5,leash:5,cooldown:[1.4,2.4],ranged:{clip:`shoot`,range:[3,30],cooldown:2.2,damage:16},attacks:[{clip:`stab`,range:[0,2],damage:11,weight:1,parry:!0}],shards:90},gargoyle:{name:`돌날개 감시자`,hp:150,poise:2,radius:.36,height:1.2,mass:1.5,walk:1.4,run:3.4,turn:6,sight:12,fov:-1,hear:6,stance:V2,clips:U2,gait:{stride:.36,lift:.07,width:.18,armSwing:0},engage:3,keep:1.4,leash:26,cooldown:[1,1.9],dive:{range:10,damage:22},attacks:[{clip:`claw`,range:[0,1.9],damage:13,weight:2,parry:!0},{clip:`hop`,range:[2.2,4.2],damage:18,weight:1.2,parry:!1}],shards:110}},G2={pilgrim:{name:`빈 껍데기 순례자`,hp:110,poise:2,radius:.34,height:1.55,mass:1,walk:1.15,run:2.7,turn:5,sight:13,fov:.35,hear:4.5,stance:jy,clips:Ny,gait:{stride:.42,lift:.08,width:.14,armSwing:.03},engage:3,keep:1.7,leash:24,cooldown:[1.4,2.6],attacks:[{clip:`slash`,range:[0,2.3],damage:16,weight:2,parry:!0},{clip:`combo`,range:[0,2.4],damage:13,weight:1.2,parry:!0},{clip:`lunge`,range:[1.9,3.8],damage:18,weight:1,parry:!0}],shards:40},shieldMonk:{name:`방패 수도병`,hp:260,poise:4,radius:.4,height:1.7,mass:2.5,walk:1,run:2.4,turn:4,sight:12,fov:.3,hear:4,stance:Py,clips:Fy,gait:{stride:.46,lift:.07,width:.15,armSwing:.02},engage:3.2,keep:1.9,leash:20,cooldown:[1.8,3],guard:!0,attacks:[{clip:`bash`,range:[0,1.7],damage:12,weight:1.4,parry:!1,shield:!0},{clip:`smash`,range:[.8,2.5],damage:26,weight:1,parry:!0},{clip:`sweep`,range:[.8,2.5],damage:20,weight:1,parry:!0}],shards:90},lampKeeper:{name:`등불지기`,hp:90,poise:1,radius:.34,height:1.5,mass:1,walk:.9,run:1.8,turn:4.5,sight:18,fov:.2,hear:4,stance:Iy,clips:Ly,gait:{stride:.4,lift:.07,width:.14,armSwing:.02},engage:2.6,keep:1.6,leash:7,cooldown:[1.6,2.6],ranged:{clip:`throw`,range:[3.5,19],cooldown:3.4,damage:18,radius:1.7},attacks:[{clip:`swipe`,range:[0,2.3],damage:14,weight:1,parry:!0}],shards:70},bellKeeper:{name:`종탑의 문지기`,boss:!0,hp:1500,poise:14,radius:.85,height:1.6,mass:30,walk:1.5,run:3.2,turn:2.4,sight:60,fov:-1,hear:60,stance:By,clips:Zy,gait:{stride:.55,lift:.1,width:.17,armSwing:.02},engage:5.2,keep:2.6,leash:1/0,cooldown:[1.1,2],cooldown2:[.6,1.3],critReach:{riposte:1.8},attacks:[{clip:`swing`,range:[2.9,4.1],damage:30,weight:2},{clip:`slam`,range:[3.8,4.8],damage:40,weight:1.3,knockdown:!0},{clip:`stomp`,range:[0,3],damage:22,weight:1.4},{clip:`punch`,range:[0,2.6],damage:18,weight:1.2,parry:!0}],charge:{clip:`charge`,range:[5.5,9],damage:28,knockdown:!0},phase2:[{clip:`whirl`,range:[0,6],damage:26,weight:1.5}],shards:2e3},...E2,...W2},K2=8,q2=26,J2=10,Y2=1/60,X2=.25,Z2=.99,Q2=.95,$2=.2,e4=1.3,t4=.32,n4=.34,r4=7,i4=new H(0,-1,0),a4=new H(0,0,1),o4={d:new H,v:new H,q:new Ft,twist:new Ft},s4=class{constructor(e,t,{scale:n}){this.group=new Mn,this.scale=n,this.bell=e,e.scale.setScalar(n),this.links=Array.from({length:K2},(e,n)=>n===0?t:t.clone()),this.links.forEach(e=>this.group.add(e)),this.group.add(e),this.points=Array.from({length:9},()=>new H),this.prev=Array.from({length:9},()=>new H),this.length=2,this.radius=n4*n,this.center=new H,this.speed=0}place(e,t){this.length=t;let n=t/K2;this.points.forEach((t,r)=>{t.set(e.x,e.y-n*r,e.z),this.prev[r].copy(t)}),this.speed=0,this.render()}update(e,t,n,r,i,a){let o=0,s=e;for(;s>1e-5;){let e=Math.min(Y2,s);s-=e,this.length+=(i-this.length)*(1-Math.exp(-e*4)),o=Math.max(o,this.step(e,t,n,r,a))}let c=K2;return this.speed=this.points[c].distanceTo(this.prev[c])/Math.min(Y2,Math.max(e,1e-4)),this.render(),o}step(e,t,n,r,i){let{points:a,prev:o}=this,s=K2;a[0].copy(t),o[0].copy(t);let c=e*e;for(let e=1;e<=s;e+=1){let t=o4.v.subVectors(a[e],o[e]).multiplyScalar(e===s&&n?Q2:Z2);o[e].copy(a[e]),a[e].add(t),a[e].y-=q2*c,e===s&&n&&a[e].addScaledVector(o4.d.subVectors(n,a[e]),Math.min(.9,r*c))}let l=this.length/K2;for(let e=0;e<J2;e+=1)for(let e=0;e<s;e+=1){let t=a[e],n=a[e+1],r=o4.d.subVectors(n,t),i=r.length()||1e-6,o=e===0?0:1,c=e+1===s?X2:1,u=(i-l)/i/(o+c);t.addScaledVector(r,u*o),n.addScaledVector(r,-u*c)}return this.collideGround(e,i)}collideGround(e,t){let{points:n,prev:r}=this,i=K2,a=0;for(let o=1;o<=i;o+=1){let s=o===i?.6*this.scale:.05*this.scale,c=t(n[o].x,n[o].z)+s;if(!(n[o].y>=c)){if(o===i){let t=(r[o].y-n[o].y)/e;t>r4&&(a=t)}n[o].y=c,r[o].x+=(n[o].x-r[o].x)*.25,r[o].z+=(n[o].z-r[o].z)*.25,r[o].y=c}}return a}render(){let{points:e}=this,t=K2,n=o4.d.subVectors(e[t],e[7]).normalize();this.bell.position.copy(e[t]),this.bell.quaternion.setFromUnitVectors(i4,n),this.center.copy(e[t]).addScaledVector(n,t4*this.scale);for(let n=0;n<t;n+=1){let t=this.links[n],r=o4.v.subVectors(e[n+1],e[n]),i=r.length()||1e-6;t.position.copy(e[n]).addScaledVector(r,.5),o4.q.setFromUnitVectors(a4,r.multiplyScalar(1/i)),o4.twist.setFromAxisAngle(a4,n%2*Math.PI*.5),t.quaternion.multiplyQuaternions(o4.q,o4.twist),t.scale.setScalar(i*e4/$2)}}},c4=1.7,l4=.5,u4=4,d4=3.5,f4=.34,p4=3,m4=.35,h4={spin:Math.PI*2/1.15,start:.55,lower:1,end:3.75,radius:[1.2,3.9],height:[4.8,1.25],again:.7},g4=.62,_4=1.3,v4=.8,y4={rest:{k:0,length:1.9},notice:{k:45,length:1.9},swing:{k:75,length:2.9},slam:{k:85,length:2.6},ring:{k:60,length:1.15},whirl:{k:95,length:3.5,free:!0}},b4={a:new H,b:new H,c:new H};function x4(e,t){let n=B.clamp(e.y,t.pos.y+.25,t.pos.y+1.6);return Math.hypot(e.x-t.pos.x,e.y-n,e.z-t.pos.z)}var S4=class extends xy{constructor(e,t,n,r,i){super(e,t,n,r),this.chain=new s4(i.piece(`B_bell`),i.piece(`B_link`),{scale:c4}),this.anchor=new H,this.shoulder=new H,this.bellTarget=new H,this.awake=!1}get isBoss(){return!0}get objects(){return[this.rig.root,this.chain.group]}get targetable(){return this.awake&&super.targetable}reset(e,t=!1){super.reset(e),this.awake=!1,this.phase=1,this.phaseQueued=!1,this.poiseDamage=0,this.poiseTimer=0,this.strikeLive=!1,this.struck=!1,this.whirlAngle=this.facing,this.impactCooldown=0,this.down=t,this.chain.group.visible=!t,t?(this.state=`dead`,this.rig.root.visible=!1):(this.rig.root.updateMatrixWorld(!0),this.chain.place(this.rig.sword.getWorldPosition(this.anchor),y4.rest.length))}awaken(){!this.awake&&this.alive&&(this.awake=!0,super.alert(!1))}alert(){}update(e,t){this.down||(super.update(e,t),this.chain.group.visible=this.rig.root.visible,this.rig.root.visible&&(this.poiseTimer-=e,this.poiseTimer<=0&&(this.poiseDamage=0),this.impactCooldown-=e,this.updateBell(e,t)))}think(e,t,n){if(!this.awake)return;let{player:r,director:i}=t,a=Math.atan2(r.pos.x-this.pos.x,r.pos.z-this.pos.z),o=this.state===`attack`?this.attack?.clip:null;if(o===`whirl`){this.turnTo(a,e,_4);return}if(o===`charge`&&this.animator.time>g4)return;if(this.phaseQueued&&(this.state===`engage`||this.state===`chase`||this.state===`recover`)){this.phaseQueued=!1,this.phase=2,this.startAttack({clip:`ring`});return}let s=this.type.charge;this.state===`chase`&&this.cooldown<=0&&r.alive&&n>=s.range[0]&&n<=s.range[1]?(i.requestToken(this),this.startAttack(s)):super.think(e,t,n)}pickAttack(e){let t=(this.phase===2?[...this.type.attacks,...this.type.phase2]:this.type.attacks).filter(t=>e>=t.range[0]&&e<=t.range[1]);if(!t.length)return null;let n=Math.random()*t.reduce((e,t)=>e+t.weight,0);return t.find(e=>(n-=e.weight)<=0)??t[0]}startAttack(e){super.startAttack(e),this.strikeLive=!1,this.struck=!1,e.clip===`whirl`&&(this.whirlAngle=this.facing+Math.PI*.5)}endAttack(e){super.endAttack(e);let[t,n]=this.phase===2?this.type.cooldown2:this.type.cooldown;this.cooldown=t+Math.random()*(n-t)}onEvent(e,t){let{fx:n}=t;e===`swing`?n.onBossSwing?.(this):(e===`roar`&&n.onBellRing?.(this,.6),e===`ring`&&n.onBellRing?.(this,1),e===`hitOn`?(this.strikeLive=!0,this.struck=!1):e===`hitOff`?this.strikeLive=!1:(e===`impact`&&this.attack?.clip===`stomp`&&this.stompHit(t),e===`end`&&this.state===`victim`?this.afterCritical():super.onEvent(e,t)))}afterCritical(){this.hp>0?(this.state=`recover`,this.timer=v4):(this.state=`dead`,this.deathTime=0,this.play(`death`,.2))}receive(e,t){return!this.awake||!this.alive||this.state===`victim`?`ignored`:(this.jolt(e.from,e.heavy?gy.heavy:gy.hit),this.hp-=e.damage,this.hp<=0?this.die(t):(this.phase===1&&this.hp<this.type.hp*l4&&(this.phaseQueued=!0),this.poiseDamage+=e.poise,this.poiseTimer=u4,this.poiseDamage>=this.type.poise&&this.state!==`stagger`?(this.poiseDamage=0,this.strikeLive=!1,this.stagger(t),`guardBreak`):`hit`))}die(e){return this.strikeLive=!1,super.die(e)}updateBell(e,t){let n=this.rig.sword.getWorldPosition(this.anchor),r=y4[this.state===`attack`?this.attack?.clip:this.state===`notice`?`notice`:`rest`]??y4.rest,i=null,a=r.k;if(r.free)i=this.whirlTarget(e),this.animator.time>h4.end&&(a*=.3),this.revolution&&t.fx.onBossSwing?.(this),this.revolution=!1;else if(a>0){this.rig.limbs.R.upper.getWorldPosition(this.shoulder);let e=b4.a.subVectors(n,this.shoulder).normalize();i=this.bellTarget.copy(n).addScaledVector(e,r.length)}let o=this.chain.update(e,n,i,a,r.length,(e,n)=>t.terrain.groundHeight(e,n));o>0&&this.impactCooldown<=0&&(this.impactCooldown=m4,t.fx.onBellImpact?.(this.chain.center,Math.min(1,o/16)))}whirlTarget(e){let t=this.animator.time,n=this.whirlAngle;t>h4.start&&(this.whirlAngle+=h4.spin*e),Math.floor(n/(Math.PI*2))!==Math.floor(this.whirlAngle/(Math.PI*2))&&(this.revolution=!0);let r=B.smoothstep(t,h4.start,h4.start+h4.lower),i=B.lerp(h4.radius[0],h4.radius[1],r),a=B.lerp(h4.height[0],h4.height[1],r);return this.bellTarget.set(this.pos.x+Math.sin(this.whirlAngle)*i,this.pos.y+a,this.pos.z+Math.cos(this.whirlAngle)*i)}customStrike(e,t){if(!this.strikeLive||!this.attack||!e.alive)return;let{clip:n}=this.attack;if(n===`whirl`&&this.struck&&this.animator.time>=this.strikeAgainAt&&(this.struck=!1),this.struck)return;let r=this.strikePoint(n,e);if(!r)return;let i=this.attack,a=t.host.hitPlayer({damage:i.damage,from:r,knockdown:!!i.knockdown,blockable:!0,parryable:!!i.parry});a!==`ignored`&&(a===`parried`?(this.stagger(t),t.host.onParry?.(this)):(this.struck=!0,this.strikeAgainAt=this.animator.time+h4.again))}strikePoint(e,t){if(e===`charge`){let e=b4.b.copy(this.pos).addScaledVector(this.forward,this.type.radius*.6);return e.y=this.pos.y+1.2,x4(e,t)<this.type.radius+f4+.3?e:null}if(e===`punch`){let e=this.rig.limbs.L.hand.getWorldPosition(b4.b);return x4(e,t)<.94?e:null}let n=this.chain;return n.speed<d4?null:x4(n.center,t)<n.radius+f4?b4.b.copy(n.center):null}stompHit(e){let{player:t,director:n}=e;if(!t.alive||t.airborne)return;let r=this.rig.limbs.R.foot.getWorldPosition(b4.c);Math.hypot(r.x-t.pos.x,r.z-t.pos.z)>p4||Math.abs(r.y-t.pos.y)>1||n.host.hitPlayer({damage:this.attack.damage,from:r,knockdown:!1,blockable:!0,parryable:!1})}},C4=.5,w4=4,T4=.3,E4=14,D4=40,O4=1.3,k4=3.3,A4=[Math.PI,Math.PI*.8,-Math.PI*.8,Math.PI*.6,-Math.PI*.6,Math.PI*.4,-Math.PI*.4,0],j4=9,M4=.7,N4=.5,P4=.8,F4=`arena`,I4={a:new H,b:new H},L4=class extends xy{constructor(e,t,n,r){super(e,t,n,r),this.awake=!1,this.zone=null}get isBoss(){return!0}get targetable(){return this.awake&&!this.hidden&&super.targetable}bindZone(e){this.zone=e}reset(e,t=!1){super.reset(e),Object.assign(this,{awake:!1,phase:1,phaseQueued:!1,poiseDamage:0,poiseTimer:0,hidden:!1,hideTimer:0,holding:!1,grabLive:!1,vanishCooldown:0,down:t}),this.zone?.setFires(F4,!0,!0),t&&(this.state=`dead`,this.rig.root.visible=!1)}awaken(){!this.awake&&this.alive&&(this.awake=!0,super.alert(!1))}alert(){}update(e,t){this.down||(super.update(e,t),this.poiseTimer-=e,this.poiseTimer<=0&&(this.poiseDamage=0),this.vanishCooldown-=e,this.hidden&&(this.rig.root.visible=!1,this.updateHidden(e,t)),this.holding&&this.holdPlayer(t.player))}think(e,t,n){if(!this.awake||this.hidden)return;let{player:r,director:i}=t,a=this.state===`attack`?this.attack?.clip:null;if(a===`drain`||a===`vanish`||a===`leap`&&this.animator.time>M4)return;if(this.phaseQueued&&(this.state===`engage`||this.state===`chase`||this.state===`recover`)){this.phaseQueued=!1,this.phase=2,this.startAttack({clip:`snuff`});return}let o=this.type.leap;(this.state===`chase`||this.state===`engage`)&&this.cooldown<=0&&r.alive&&n>=o.range[0]&&n<=o.range[1]?(i.requestToken(this),this.startAttack(o)):super.think(e,t,n)}pickAttack(e){let t=this.phase===2&&this.vanishCooldown<=0?this.type.phase2:[],n=[...this.type.attacks,...t].filter(t=>e>=t.range[0]&&e<=t.range[1]);if(!n.length)return null;let r=Math.random()*n.reduce((e,t)=>e+t.weight,0);return n.find(e=>(r-=e.weight)<=0)??n[0]}startAttack(e){super.startAttack(e),this.grabLive=!1,e.clip===`vanish`&&(this.vanishCooldown=j4),e.clip===`grab`&&(this.hitOnTime=N4)}endAttack(e){super.endAttack(e);let[t,n]=this.phase===2?this.type.cooldown2:this.type.cooldown;this.cooldown=t+Math.random()*(n-t)}onEvent(e,t){let{fx:n}=t;switch(e){case`swing`:n.onBossSwing?.(this);return;case`roar`:n.onReaperRoar?.(this);return;case`snuff`:this.zone?.setFires(F4,!1),n.onCandlesOut?.(this);return;case`grab`:this.grabLive=!0;return;case`grabEnd`:this.grabLive=!1;return;case`drain`:this.drainTick(t);return;case`throw`:this.throwPlayer(t);return;case`fade`:this.hidden=!0,this.hideTimer=O4,this.sweep.stop(),n.onReaperVanish?.(this.pos);return}(e!==`end`||this.state!==`attack`||this.attack?.clip!==`vanish`)&&(e===`end`&&this.state===`victim`?this.afterCritical():super.onEvent(e,t))}afterCritical(){this.hp>0?(this.state=`recover`,this.timer=P4):(this.state=`dead`,this.deathTime=0,this.play(`death`,.2))}receive(e,t){return!this.awake||this.hidden||!this.alive||this.state===`victim`?`ignored`:(this.jolt(e.from,e.heavy?gy.heavy:gy.hit),this.hp-=e.damage,this.hp<=0?this.die(t):(this.phase===1&&this.hp<this.type.hp*C4&&(this.phaseQueued=!0),this.poiseDamage+=e.poise,this.poiseTimer=w4,this.poiseDamage>=this.type.poise&&this.state!==`stagger`&&!this.holding?(this.poiseDamage=0,this.stagger(t),`guardBreak`):`hit`))}takeCritical(e,t){let n=super.takeCritical(e,t);return n===`killed`&&this.zone?.setFires(F4,!0),n}die(e){return this.grabLive=!1,this.zone?.setFires(F4,!0),super.die(e)}customStrike(e,t){if(this.grabLive){if(this.state===`attack`){this.tryGrab(e,t);return}this.grabLive=!1}t.sweepStrike(this,e)}tryGrab(e,t){if(!e.alive||e.untouchable||e.airborne)return;let n=this.rig.limbs.L.hand.getWorldPosition(I4.a),r=I4.b.set(e.pos.x,B.clamp(n.y,e.pos.y+.4,e.pos.y+1.5),e.pos.z);n.distanceTo(r)>1.09||e.seize(this.pos)&&(this.grabLive=!1,this.holding=!0,this.attack={clip:`drain`},this.play(`drain`,.08),t.host.fx.onGrab?.(this,e))}holdPlayer(e){if(!e.grabbed){this.holding=!1;return}let t=this.rig.limbs.L.hand.getWorldPosition(I4.a),n=this.forward;e.pos.x=t.x+n.x*T4,e.pos.z=t.z+n.z*T4,e.facing=this.facing+Math.PI,e.vel?.set(0,0,0)}drainTick({player:e,director:t}){this.holding&&e.grabbed&&(this.hp=Math.min(this.type.hp,this.hp+D4),t.host.drainPlayer(E4,this))}throwPlayer({player:e,fx:t}){this.holding&&(this.holding=!1,e.release(),t.onBossSwing?.(this))}updateHidden(e,{player:t,terrain:n,fx:r}){this.hideTimer-=e,this.hideTimer>0||!t.alive||(this.appearNear(t,n),this.hidden=!1,this.rig.root.visible=!0,this.attack=null,r.onReaperAppear?.(this.pos),this.startAttack(this.type.attacks.find(e=>e.clip===`sweep`)))}appearNear(e,t){let n=this.def.arena;for(let r of A4){let i=e.facing+r,a=e.pos.x+Math.sin(i)*k4,o=e.pos.z+Math.cos(i)*k4,s=t.groundHeight(a,o);if(!(!(!n||Math.hypot(a-n.c[0],o-n.c[1])<n.r-this.type.radius)||Math.abs(s-e.pos.y)>.5||t.blocked(a,s+.5,o,this.type.radius))){this.pos.set(a,s,o);break}}this.lastPos.copy(this.pos),this.facing=Math.atan2(e.pos.x-this.pos.x,e.pos.z-this.pos.z)}},R4=3.2,z4=2.4,B4=.15,V4=20,H4=.35,U4=class extends xy{constructor(e,t,n,r){super(e,t,n,r),this.centerY=0,this.fallSpeed=0,this.flip=0}get targetable(){return super.targetable&&!this.clinging}get calmBody(){return super.calmBody||!!this.ambush&&this.state===`idle`||this.state===`falling`}get clinging(){return this.ambush===`ceiling`&&(this.state===`idle`||this.state===`falling`)}reset(e){super.reset(e);let t=this.def.idle;if(this.ambush=t===`lie`||t===`ceiling`?t:null,this.flip=0,this.fallSpeed=0,this.ambush===`lie`&&this.animator.play(this.type.clips.lie,{fade:0}),this.ambush===`ceiling`){let t=e.ceiling?.(this.pos.x,this.pos.z)??1/0;this.centerY=Number.isFinite(t)?t-B4-H4:this.pos.y+H4,this.flip=1}this.animator.update(0,this.type.stance),this.rig.applyPose(this.animator.out),this.placeBody()}alert(e=!1){this.ambush&&this.state===`idle`||super.alert(e)}think(e,t,n){this.state!==`falling`&&(this.state===`idle`&&this.ambush?this.waitAmbush(t,n):super.think(e,t,n))}waitAmbush({player:e,director:t},n){if(e.alive){if(this.ambush===`lie`){if(n>R4||Math.abs(e.pos.y-this.pos.y)>1.5)return;this.ambush=null,this.facing=Math.atan2(e.pos.x-this.pos.x,e.pos.z-this.pos.z),this.state=`notice`,this.play(`rise`,.1),t.alertNear(this,6)}else n>z4||e.pos.y>this.centerY||(this.state=`falling`,this.fallSpeed=0,this.facing=Math.atan2(e.pos.x-this.pos.x,e.pos.z-this.pos.z),this.dropFrom=this.centerY)}}move(e,t){if(this.clinging&&this.state===`idle`)return;if(this.state!==`falling`){super.move(e,t);return}this.fallSpeed+=V4*e,this.centerY-=this.fallSpeed*e;let n=t.groundHeight(this.pos.x,this.pos.z),r=Math.max(.5,this.dropFrom-(n+H4));this.flip=B.clamp((this.centerY-n-H4)/r,0,1),this.centerY>n+H4||(this.pos.y=n,this.flip=0,this.ambush=null,this.landed=!0)}pose(e,t){this.landed&&(this.landed=!1,this.state=`notice`,this.play(`land`,.05),t.fx.onEnemyImpact?.(this),t.director.alertNear(this,6)),super.pose(e,t),this.placeBody()}placeBody(){let{root:e}=this.rig;if(this.flip<=0){e.rotation.z=0;return}let t=Math.PI*this.flip,n=H4*this.rig.scale,r=n*Math.sin(t);e.position.set(this.pos.x+r*Math.cos(this.facing),this.centerY-n*Math.cos(t),this.pos.z-r*Math.sin(this.facing)),e.rotation.z=t,e.updateMatrixWorld(!0),this.sweep.track()}},W4=([e,t])=>e+Math.random()*(t-e),G4=class extends xy{reset(e){super.reset(e),this.healCooldown=W4([1.5,3])}think(e,t,n){this.healCooldown-=e;let r=this.type.heal;this.healCooldown<=0&&(this.state===`engage`||this.state===`chase`||this.state===`recover`)&&t.director.woundedNear(this,r.radius,r.below)?(this.healCooldown=W4(r.cooldown),this.startAttack({clip:r.clip,heal:!0})):super.think(e,t,n)}onEvent(e,t){e===`release`?t.director.orbs.cast(this):e===`heal`?t.director.healNear(this,this.type.heal.radius,this.type.heal.amount):super.onEvent(e,t)}},K4=4.2,q4=1.1,J4=6,Y4=0x9fc8ff,X4=.55,Z4={a:new H,b:new H},Q4=class{constructor(e){this.director=e,this.list=[]}get host(){return this.director.host}cast(e){let{player:t}=this.host,n=e.rig.sword.getWorldPosition(new H);n.y+=.6*e.rig.scale;let r=Z4.a.set(t.pos.x,t.pos.y+1.1,t.pos.z).sub(n).normalize(),i=new di(new Zr({map:this.host.textures.glow,color:new G(Y4).multiplyScalar(2.2),blending:2,depthWrite:!1,transparent:!0}));i.scale.setScalar(X4),i.position.copy(n),this.director.zone.group.add(i),this.list.push({pos:n,dir:r.clone(),sprite:i,damage:e.type.ranged.damage,life:J4,age:0}),this.host.fx.onOrbCast?.(n)}update(e,t){this.list=this.list.filter(n=>{n.life-=e,n.age+=e;let r=Z4.a.set(t.pos.x,t.pos.y+1.1,t.pos.z),i=Z4.b.copy(r).sub(n.pos).normalize(),a=n.dir.angleTo(i);a>1e-4&&n.dir.lerp(i,Math.min(1,q4*e/a)).normalize(),n.pos.addScaledVector(n.dir,K4*e),n.sprite.position.copy(n.pos),n.sprite.scale.setScalar(X4*(.9+Math.sin(n.age*9)*.12));let o=t.alive&&n.pos.distanceTo(r)<.8,s=this.director.terrain.groundHeight(n.pos.x,n.pos.z),c=!(n.pos.y<s+.05||this.director.terrain.blocked(n.pos.x,n.pos.y,n.pos.z,.1))&&n.life>0;return!o&&c||(o?this.host.hitPlayer({damage:n.damage,from:n.pos,knockdown:!1,blockable:!0}):null)===`ignored`&&c?!0:(this.pop(n),!1)})}pop(e){this.director.zone?.group.remove(e.sprite),e.sprite.material.dispose(),this.host.fx.onOrbBurst?.(e.pos)}clear(){this.list.forEach(e=>{this.director.zone?.group.remove(e.sprite),e.sprite.material.dispose()}),this.list=[]}},$4=24,e3=2.6,t3=.12,n3=4,r3=.3,i3=0xffe2a8,a3=.9,o3=1.15,s3=.6,c3=1.45,l3={a:new H,b:new H,c:new H,d:new H},u3={bottom:new H,top:new H};function d3(e,t,n){let r=l3.c.copy(n).sub(t),i=B.clamp(l3.d.copy(e).sub(t).dot(r)/Math.max(r.lengthSq(),1e-6),0,1);return l3.d.copy(t).addScaledVector(r,i).distanceTo(e)}var f3=class{constructor(e){this.director=e,this.list=[],this.geometry=new Ia(.018,.018,a3,5).rotateX(Math.PI/2),this.material=new vi({color:new G(i3).multiplyScalar(3),toneMapped:!1})}get host(){return this.director.host}clearShot(e,t){let n=this.bowPoint(e,l3.a),r=l3.b.set(t.pos.x,t.pos.y+o3,t.pos.z),i=n.distanceTo(r),a=Math.ceil(i/r3),{terrain:o}=this.director;for(let e=2;e<a-1;e+=1){let t=e/a,i=n.x+(r.x-n.x)*t,s=n.y+(r.y-n.y)*t,c=n.z+(r.z-n.z)*t;if(o.blocked(i,s-.55,c,.05))return!1}return!0}bowPoint(e,t){let n=e.forward;return t.set(e.pos.x+n.x*s3,e.pos.y+c3*e.rig.scale,e.pos.z+n.z*s3)}shoot(e){let{player:t}=this.host,n=this.bowPoint(e,new H),r=l3.a.set(t.pos.x,t.pos.y+o3,t.pos.z).sub(n).normalize().clone(),i=new Ai(this.geometry,this.material);i.position.copy(n),i.lookAt(l3.b.copy(n).add(r)),this.director.zone.group.add(i),this.list.push({pos:n,dir:r,mesh:i,damage:e.type.ranged.damage,life:e3}),this.host.fx.onArrowShot?.(n)}update(e,t){let{terrain:n}=this.director,r=t.capsule(u3.bottom,u3.top)+t3,{bottom:i,top:a}=u3;this.list=this.list.filter(o=>{o.life-=e;for(let s=0;s<n3;s+=1){if(o.pos.addScaledVector(o.dir,$4*e/n3),t.alive&&d3(o.pos,i,a)<r&&this.host.hitPlayer({damage:o.damage,from:o.pos,knockdown:!1,blockable:!0})!==`ignored`)return this.drop(o,!1);let s=n.groundHeight(o.pos.x,o.pos.z);if(o.pos.y<s+.02||n.blocked(o.pos.x,o.pos.y-.55,o.pos.z,.06))return this.drop(o,!0)}return o.mesh.position.copy(o.pos),o.life>0||this.drop(o,!1)})}drop(e,t){return this.director.zone?.group.remove(e.mesh),t&&this.host.fx.onArrowStruck?.(e.pos),!1}clear(){this.list.forEach(e=>this.director.zone?.group.remove(e.mesh)),this.list=[]}},p3=class extends xy{tryRanged(e,t,n){let r=this.type.ranged;return!r||this.rangedCooldown>0||t<r.range[0]||t>r.range[1]||!e.alive||!n.arrows.clearShot(this,e)?!1:(this.rangedCooldown=r.cooldown*(.8+Math.random()*.5),this.startAttack({clip:r.clip,ranged:!0,damage:r.damage}),!0)}onEvent(e,t){e===`release`?t.director.arrows.clearShot(this,t.player)&&t.director.arrows.shoot(this):e===`draw`?t.fx.onArrowDraw?.(this):super.onEvent(e,t)}},m3=.22,h3=new Set([`engage`,`recover`,`chase`]),g3=class extends xy{reset(e){super.reset(e),this.dodgeCooldown=1.5,this.seenSwing=null}think(e,t,n){this.dodgeCooldown-=e,this.tryDodge(t.player,n,t.director)||super.think(e,t,n)}tryDodge(e,t,n){let{dodge:r}=this.type,i=e.action;return i?.damage>0&&e.animator.time<m3?this.seenSwing===i||(this.seenSwing=i,!h3.has(this.state)||this.dodgeCooldown>0||t>r.range)||Math.random()>r.chance?!1:(this.dodgeCooldown=r.cooldown,n.releaseToken(this),this.facing=Math.atan2(e.pos.x-this.pos.x,e.pos.z-this.pos.z),this.startAttack({clip:`dodge`,dodge:!0}),!0):(this.seenSwing=null,!1)}get guarding(){return!this.attack?.dodge&&super.guarding}},_3=.62,v3=11,y3=.7,b3=1.4,x3=.75,S3=.25,C3=[-.08,.36,-.14],w3=8,T3={folded:{yaw:-1.3,roll:.35,flap:0},spread:{yaw:-.15,roll:-.2,flap:.7},dive:{yaw:-.75,roll:-.35,flap:.08},ground:{yaw:-.95,roll:.1,flap:.06}},E3={a:new H,b:new H},D3=class extends xy{constructor(e,t,n,r,i){super(e,t,n,r),this.wings=[1,-1].map(e=>{let t=i.piece(`Y_wing`);return t.scale.x=e,t.position.set(C3[0]*e,C3[1],C3[2]),n.torso.add(t),{mesh:t,side:e,yaw:T3.folded.yaw,roll:T3.folded.roll}}),this.flight={from:new H,to:new H,t:0,span:1,home:!1},this.flapTime=0}get perchY(){return this.def.perch??null}get airborne(){return this.mode===`perch`||this.mode===`takeoff`||this.mode===`fly`}get clinging(){return this.airborne}get targetable(){return super.targetable&&!this.airborne}get calmBody(){return super.calmBody||this.mode!==null}reset(e){super.reset(e),this.mode=this.perchY===null?null:`perch`,this.timer=0,this.mode===`perch`&&(this.pos.y=this.perchY,this.animator.play(this.type.clips.perch,{fade:0}),this.animator.update(0,this.type.stance),this.rig.applyPose(this.animator.out),this.rig.root.position.copy(this.pos)),this.wings.forEach(e=>{e.yaw=T3.folded.yaw,e.roll=T3.folded.roll})}alert(e=!1){this.airborne||super.alert(e)}think(e,t,n){let{player:r}=t;this.alive&&(this.mode===`perch`?this.wantsDive(t,n)&&this.takeOff(t):this.mode===`takeoff`?(this.turnTo(Math.atan2(r.pos.x-this.pos.x,r.pos.z-this.pos.z),e,8),this.timer-=e,this.timer<=0&&this.launch(t)):this.mode!==`fly`&&super.think(e,t,n))}wantsDive({player:e,terrain:t},n){return e.alive&&n<=this.type.dive.range&&e.pos.y<this.pos.y-1&&t.ceiling(e.pos.x,e.pos.z)===1/0}takeOff({fx:e}){this.mode=`takeoff`,this.state=`attack`,this.attack=null,this.timer=_3,this.play(`takeoff`,.1),e.onGargoyleShriek?.(this)}launch({player:e,terrain:t}){let n=E3.a.set(e.pos.x+e.vel.x*S3,0,e.pos.z+e.vel.z*S3);t.groundHeight(n.x,n.z)<-100&&n.set(e.pos.x,0,e.pos.z),n.y=t.groundHeight(n.x,n.z),this.fly(n,!1),this.attack={clip:`dive`,damage:this.type.dive.damage,knockdown:!0},this.state=`attack`,this.diveHit=!1}fly(e,t){let n=this.flight;n.from.copy(this.pos),n.to.copy(e),n.t=0,n.home=t,n.span=Math.max(y3,n.from.distanceTo(n.to)/v3),this.mode=`fly`,this.facing=Math.atan2(e.x-this.pos.x,e.z-this.pos.z),this.vel.set(0,0,0),this.play(`dive`,.12)}goHome(e){this.perchY===null?super.goHome(e):(e.releaseToken(this),this.sweep.stop(),this.attack=null,this.state=`return`,this.fly(E3.b.set(this.home.x,this.perchY,this.home.z),!0))}move(e,t){if(this.mode===`perch`||this.mode===`takeoff`)return;if(this.mode!==`fly`){super.move(e,t);return}let n=this.flight;n.t=Math.min(1,n.t+e/n.span);let r=n.t;this.pos.lerpVectors(n.from,n.to,r),this.pos.y+=Math.sin(r*Math.PI)*b3*(n.home?1.5:1),r<1||(n.home?(this.mode=`perch`,this.state=`idle`,this.hp=this.type.hp,this.facing=this.def.face,this.play(`perch`,.3)):(this.mode=null,this.landed=!0))}onEvent(e,t){e===`end`&&this.airborne||super.onEvent(e,t)}customStrike(e,t){if(this.mode!==`fly`||this.flight.home){t.sweepStrike(this,e);return}if(this.diveHit||!this.attack||!e.alive)return;let n=E3.b.set(this.pos.x,this.pos.y+.5,this.pos.z),r=E3.a.set(e.pos.x,B.clamp(n.y,e.pos.y+.3,e.pos.y+1.5),e.pos.z);n.distanceTo(r)>x3||t.host.hitPlayer({damage:this.attack.damage,from:this.pos,knockdown:!0,blockable:!0,parryable:!1})!==`ignored`&&(this.diveHit=!0)}pose(e,t){this.landed&&(this.landed=!1,this.attack=null,this.state=`notice`,this.play(`land`,.05),t.fx.onEnemyImpact?.(this),t.director.alertNear(this,6)),super.pose(e,t),this.poseWings(e)}poseWings(e){let t=T3.ground;this.mode===`perch`||this.state===`dead`?t=T3.folded:this.mode===`takeoff`||this.mode===`fly`&&this.flight.home?t=T3.spread:this.mode===`fly`&&(t=T3.dive),this.flapTime+=e*(t===T3.spread?11:3);let n=1-Math.exp(-e*w3);this.wings.forEach(e=>{e.yaw+=(t.yaw-e.yaw)*n,e.roll+=(t.roll-e.roll)*n;let r=Math.sin(this.flapTime)*t.flap;e.mesh.rotation.set(0,e.yaw*e.side,(e.roll+r)*e.side)})}},O3={bellKeeper:S4,reaper:L4},k3={crawler:U4,priest:G4,archer:p3,sanctumKnight:g3,gargoyle:D3},A3=2,j3=18,M3=18,N3=16,P3=0xff7a2a,F3=.42,I3=.36,L3=new Set([`hurt`,`stagger`,`victim`]),R3={a:new H,b:new H,c:new H,d:new H},z3=class{constructor(e,t){this.models=e,this.host=t,this.enemies=[],this.attackers=new Set,this.bombs=[],this.orbs=new Q4(this),this.arrows=new f3(this),this.zone=null,this.lockOn=null,this.boss=null,this.fighting=!1}get terrain(){return this.host.terrain}enter(e){if(this.zone===e)return;this.leave(),this.zone=e,this.enemies=(e.markers.enemies??[]).map((e,t)=>{let n=G2[e.kind];if(!n)throw Error(`모르는 적 종류: ${e.kind}`);return new(k3[e.kind]??xy)(e,n,this.models.make(e.kind),t,this.models)});let t=e.markers.boss?.[0];if(t){let n=O3[t.kind];if(!n)throw Error(`모르는 보스 종류: ${t.kind}`);this.boss=new n(t,G2[t.kind],this.models.make(t.kind),this.enemies.length,this.models),this.boss.bindZone?.(e),this.enemies.push(this.boss)}this.enemies.forEach(t=>(t.objects??[t.rig.root]).forEach(t=>e.group.add(t))),this.reset()}leave(){this.zone&&=(this.enemies.forEach(e=>(e.objects??[e.rig.root]).forEach(e=>this.zone.group.remove(e))),this.clearBombs(),this.orbs.clear(),this.arrows.clear(),this.enemies=[],this.boss=null,null)}reset(){this.attackers.clear(),this.clearBombs(),this.orbs.clear(),this.arrows.clear(),this.lockOn=null,this.fighting&&this.host.onBossEnd?.(),this.fighting=!1,this.enemies.forEach(e=>e.reset(this.terrain,e===this.boss&&!!this.host.isBossDown?.(this.zone.name)))}respawn(){this.reset()}get hunting(){let e=this.host.player.pos;return this.enemies.some(t=>(t.hunting||L3.has(t.state))&&t.pos.distanceTo(e)<M3)}get bossRatio(){return this.fighting&&this.boss?Math.max(0,this.boss.hp)/this.boss.type.hp:0}startBoss(){let{boss:e}=this;e&&e.alive&&!e.awake&&(e.awaken(),this.fighting=!0,this.host.onBossStart?.(e))}requestToken(e){return this.attackers.has(e)?!0:this.attackers.size>=A3?!1:(this.attackers.add(e),!0)}releaseToken(e){this.attackers.delete(e)}alertNear(e,t){this.enemies.forEach(n=>{n===e||n.state!==`idle`||n.pos.distanceTo(e.pos)>t||this.terrain.sightBlocked(e.pos.x,e.pos.z,n.pos.x,n.pos.z,Math.max(n.pos.y,e.pos.y)+1.4)||n.alert()})}onKilled(e){this.host.onEnemyKilled?.(e),this.lockOn===e&&(this.lockOn=null),e===this.boss&&(this.fighting=!1,this.host.onBossKilled?.(e))}lockTarget(e){if(e.locked&&this.lockOn?.targetable&&this.lockOn.pos.distanceTo(e.pos)<22)return this.lockOn;let t=this.host.view.forward,n=null,r=1/0;return this.enemies.forEach(i=>{if(!i.targetable)return;let a=i.pos.x-e.pos.x,o=i.pos.z-e.pos.z,s=Math.hypot(a,o);if(s>j3)return;let c=(a*t.x+o*t.z)/(s||1);if(c<.25)return;let l=s*(1.6-c);l<r&&(r=l,n=i)}),e.locked||(this.lockOn=n),n}update(e,t){let n={player:t,terrain:this.terrain,director:this,fx:this.host.fx};this.enemies.forEach(t=>{t.update(e,n),t.settle()}),this.separate(t),this.playerStrikes(t),this.enemyStrikes(t),this.updateBombs(e,t),this.orbs.update(e,t),this.arrows.update(e,t)}separate(e){let t=this.enemies.filter(e=>e.alive&&e.rig.root.visible&&e.state!==`victim`&&!e.clinging);t.forEach((n,r)=>{for(let e=r+1;e<t.length;e+=1)this.push(n,t[e],n.type.radius+t[e].type.radius,n.type.mass,t[e].type.mass);e.alive&&!e.airborne&&e.action?.name!==`riposte`&&e.action?.name!==`backstab`&&this.push(e,n,I3+n.type.radius,1,n.type.mass*1.5)}),this.terrain.resolve(e.pos,I3)}push(e,t,n,r,i){let a=e.pos.x-t.pos.x,o=e.pos.z-t.pos.z,s=Math.hypot(a,o);if(s>=n||s<1e-4||Math.abs(e.pos.y-t.pos.y)>1.2)return;let c=(n-s)/s,l=i/(r+i);e.pos.x+=a*c*l,e.pos.z+=o*c*l,t.pos.x-=a*c*(1-l),t.pos.z-=o*c*(1-l)}playerStrikes(e){let{sweep:t,action:n}=e;t.active&&n?.damage&&(this.enemies.forEach(r=>{if(!r.targetable||r.swingHit===e.swingId)return;let i=r.capsule(R3.a,R3.b);if(t.hasHit=!1,!t.test(R3.a,R3.b,i,R3.c))return;r.swingHit=e.swingId;let a=n.damage*e.damageMult,o=r.receive({damage:a,poise:n.poise,heavy:!!n.heavy,from:e.pos},this);this.host.onEnemyHit(r,R3.c,o)}),t.hasHit=!1)}enemyStrikes(e){if(!e.alive)return;let t=e.capsule(R3.a,R3.b);this.enemies.forEach(n=>{n.customStrike?n.customStrike(e,this):this.sweepStrike(n,e,t)})}sweepStrike(e,t,n=t.capsule(R3.a,R3.b)){let{attack:r}=e;if(!t.alive||!e.sweep.active||!r||e.sweep.hasHit)return;t.capsule(R3.a,R3.b);let i=!1;if(r.shield&&e.rig.shield?(e.rig.shield.getWorldPosition(R3.d),i=R3.d.y>R3.a.y-F3&&R3.d.y<R3.b.y+F3&&Math.hypot(R3.d.x-t.pos.x,R3.d.z-t.pos.z)<n+F3,i&&(e.sweep.hasHit=!0)):i=e.sweep.test(R3.a,R3.b,n,R3.c),!i)return;let a=this.host.hitPlayer({damage:r.damage,from:e.pos,knockdown:!!r.knockdown,blockable:!0,parryable:!!r.parry});a===`ignored`&&(e.sweep.hasHit=!1),a===`parried`&&(e.stagger(this),this.host.onParry?.(e))}woundedNear(e,t,n){return this.enemies.some(r=>r.alive&&!r.type.boss&&r.hp<r.type.hp*n&&r.pos.distanceTo(e.pos)<t)}healNear(e,t,n){this.enemies.forEach(r=>{!r.alive||r.type.boss||r.pos.distanceTo(e.pos)>t||(r.hp=Math.min(r.type.hp,r.hp+r.type.hp*n),this.host.fx.onEnemyHeal?.(r))})}findRiposte(e){return this.enemies.find(t=>t.state!==`stagger`||t.ripostable<=0?!1:this.facingPair(e,t,1.9+t.type.radius-I3,!0))??null}findBackstab(e){return this.enemies.find(t=>t.type.boss||!t.alive||t.clinging||t.state===`falling`||t.state===`victim`||t.state===`stagger`||t.state===`attack`&&t.attack?.clip!==`block`?!1:this.facingPair(e,t,1.35,!1))??null}findCritical(e){let t=this.findRiposte(e);if(t)return{enemy:t,kind:`riposte`};let n=this.findBackstab(e);return n?{enemy:n,kind:`backstab`}:null}seize(e,t,n){e.facing=n,e.becomeVictim(t,this)}critical(e,t,n){let r=e.takeCritical(n,this);this.host.onCritical?.(e,t,r)}plunge(e,t,n){this.enemies.forEach(r=>{if(!r.targetable||Math.abs(r.pos.y-e.y)>1.2||Math.hypot(r.pos.x-e.x,r.pos.z-e.z)>t+r.type.radius)return;r.hp-=n;let i=r.hp<=0?r.die(this):`hit`;i===`hit`&&r.stagger(this),this.host.onCritical?.(r,`plunge`,i)})}facingPair(e,t,n,r){let i=t.pos.x-e.pos.x,a=t.pos.z-e.pos.z,o=Math.hypot(i,a);if(o>n||Math.abs(t.pos.y-e.pos.y)>.6)return!1;let s=(Math.sin(e.facing)*i+Math.cos(e.facing)*a)/(o||1),c=(Math.sin(t.facing)*-i+Math.cos(t.facing)*-a)/(o||1);return s>.6&&(r?c>.3:c<-.55)}throwFirebomb(e){let t=this.host.player,n=e.rig.limbs.L.hand.getWorldPosition(new H),r=n.distanceTo(t.pos),i=B.clamp(r/10,.7,1.35),a=R3.a.copy(t.pos).addScaledVector(t.vel,i*.7);a.y=this.terrain.groundHeight(a.x,a.z)+.3;let o=new H((a.x-n.x)/i,(a.y-n.y+.5*N3*i*i)/i,(a.z-n.z)/i),s=new di(new Zr({map:this.host.textures.glow,color:new G(P3).multiplyScalar(2.5),blending:2,depthWrite:!1,transparent:!0}));s.scale.setScalar(.45),s.position.copy(n),this.zone.group.add(s),this.bombs.push({pos:n,vel:o,sprite:s,damage:e.type.ranged.damage,radius:e.type.ranged.radius,life:3}),this.host.sound.swing(!1)}updateBombs(e,t){this.bombs=this.bombs.filter(n=>{n.life-=e,n.vel.y-=N3*e,n.pos.addScaledVector(n.vel,e),n.sprite.position.copy(n.pos),n.sprite.material.rotation+=e*9;let r=this.terrain.groundHeight(n.pos.x,n.pos.z),i=n.pos.distanceTo(R3.a.set(t.pos.x,t.pos.y+1,t.pos.z))<.55,a=this.terrain.blocked(n.pos.x,n.pos.y,n.pos.z,.1);return n.pos.y>r+.05&&!i&&!a&&n.life>0||(this.explode(n,t),!1)})}explode(e,t){this.zone.group.remove(e.sprite),e.sprite.material.dispose(),this.host.onExplosion?.(e.pos),e.pos.distanceTo(R3.a.set(t.pos.x,t.pos.y+.6,t.pos.z))<e.radius&&t.alive&&this.host.hitPlayer({damage:e.damage,from:e.pos,knockdown:!1,blockable:!0})}clearBombs(){this.bombs.forEach(e=>{this.zone?.group.remove(e.sprite),e.sprite.material.dispose()}),this.bombs=[]}},B3=.05,V3=new H(0,0,13.5),H3=3.2,U3=.5,W3=6,G3={speed:7,max:9,damage:14},K3=120,q3=1.45,J3={hitBoss:[1,.72,.36],block:[1,.92,.75],hurt:[1,.28,.12],heal:[1,.8,.45],drain:[.75,.85,1],soul:[.6,.8,1],shadow:[.3,.22,.45],arrow:[1,.88,.6]},Y3=document.getElementById(`view`),X3=Ef(Y3),Z3=new Vn,Q3=new ss(62,window.innerWidth/window.innerHeight,.05,120),$3=Df(X3,Z3,Q3),e6=new Y_(`./assets/poster.jpg`),Z=new B_,t6=new Nm(Y3),n6={glow:qf(),puff:Jf()},r6=new Ss,i6={a:new H,b:new H,c:new H,d:new H},Q={mode:`loading`,clock:0,fightTime:0,fighting:!1,hurt:0,hitstop:0,attempts:0,deathAt:0,wonAt:0,retryShown:!1,endShown:!1,hadLock:!1,stage:`guardian`,guardianTime:0,place:`sanctum`,resting:!1},$=null,a6=zf(),o6={el:document.getElementById(`fps`),frames:0,time:0};function s6(e){a6=e,Mf(a6,$3,$),o6.el.classList.toggle(`hidden`,a6.fps!==`on`)}var c6=new Kf(a6,s6);s6(a6);var l6=document.getElementById(`fade`),u6=520,d6={zone1:`종이 멎었다`,zone2:`촛불이 다시 타오른다`},f6=4e3,p6=new ny({get world(){return $},game:Q,input:t6,hud:e6,sound:Z,textures:n6,requestLook:()=>O6(),setPlace:e=>y6(e),fadeThen:e=>v6(e),enterSanctum:()=>b6(),loadZone:e=>g6(e),showZone:e=>_6(e)});function m6(){let e=p6.progress.state.zone;return Qv.includes(e)?e:Qv[0]}var h6={};function g6(e){return $.zones[e]?Promise.resolve($.zones[e]):(h6[e]??=dv(e,{renderer:X3,textures:n6}).then(t=>(t.group.visible=!1,Z3.add(t.group),$.zones[e]=t,t)).finally(()=>{delete h6[e]}),h6[e])}function _6(e){let t=$.zones[e];if(!t)throw Error(`불러오지 않은 구역: ${e}`);return Object.values($.zones).forEach(e=>{e.group.visible=!1}),$.zone=t,Mf(a6,$3,$),t}function v6(e){l6.classList.add(`on`),t6.enabled=!1,setTimeout(async()=>{try{await e(),await X3.compileAsync(Z3,Q3)}catch(e){console.error(e),e6.fail(`구역을 불러오지 못했습니다. 새로 고쳐 주세요.`);return}r6.reset(),l6.classList.remove(`on`),Q.mode===`playing`&&(t6.enabled=!0)},u6)}function y6(e){Q.place=e;let t=e===`zone`;$.sanctumRoot.visible=!t,$.zone.group.visible=t,$.terrain.current=t?$.zone.level:$.arena;let n=t?$.zone:$.sanctumLook;Z3.fog=n.fog,Z3.background=n.background,Z3.environmentIntensity=t?$.zone.look.envIntensity:$.sanctumLook.envIntensity,$.guardian.root.visible=!t,$.bossShadow.mesh.visible=!t,$.player.foes=t?$.enemies:null,t||p6.hud.show(!1)}function b6(){Q.stage=`guardian`,Q.attempts=1,y6(`sanctum`),x6()}function x6(){let{player:e,boss:t,hazards:n,sparks:r,sanctum:i,view:a,dragon:o}=$;Object.assign(Q,{fightTime:0,fighting:!1,hurt:0,hitstop:0,retryShown:!1,endShown:!1}),t6.reset(),e.reset(V3,Math.PI),t.reset(),n.clear(),r.clear(),i.reset(),i.setCharge(.08),a.snap(e.pos,0),a.range=1,$.knight.root.visible=!0,$.playerTrail.setActive(!1),$.bossTrail.setActive(!1),e6.showPlaying(),Z.setIntensity(0),o.hide(),Q.stage===`dragon`&&(S6(),Q.fightTime=Q.guardianTime,o.begin(e,!0))}function S6(){let{boss:e}=$;e.gone=!0,e.state=`dead`,e.rig.root.visible=!1}function C6(e=!1){let{player:t,dragon:n}=$;Q.stage=`dragon`,Q.guardianTime=Q.fightTime,Q.fighting=!1,t.locked=!1,e6.hideBoss(),Z.setIntensity(0),$.sanctum.flash(.6),n.begin(t,e)}function w6(){return Q.stage===`dragon`?$.dragon.dragon:$.boss}function T6(){c6.close(),Z.start(),Q.mode=`playing`,t6.enabled=!0,p6.begin().catch(e=>{console.error(e),e6.fail(`구역을 불러오지 못했습니다. 새로 고쳐 주세요.`)}),O6()}function E6(){Q.mode=`playing`,t6.enabled=!0,Q.place===`zone`?v6(()=>p6.respawn()):(Q.attempts+=1,x6()),O6()}function D6(){p6.progress.reset(),Q.attempts=0,Q.stage=`guardian`,T6()}function O6(){try{(Y3.requestPointerLock?.())?.catch?.(()=>{})}catch{}}function k6(){Q.mode=`paused`,t6.enabled=!1,Z.setPaused(!0),e6.showPause(!0,j6)}function A6(){e6.showPause(!1),c6.open(()=>{e6.showPause(!0,j6),document.getElementById(`resume`).focus()})}function j6(){e6.showPause(!1),Q.mode=`playing`,t6.enabled=!0,O6(),Z.setPaused(!1),r6.reset()}function M6(){Q.place===`zone`&&p6.onDeath(),Q.mode=`dead`,Q.deathAt=Q.clock,Q.fighting=!1,Z.death(),Z.setIntensity(0),e6.banner(`YOU DAHI`,`death`)}function N6(){Q.retryShown=!0,t6.enabled=!1,document.pointerLockElement&&document.exitPointerLock(),e6.showRetry(E6)}function P6(){Q.endShown=!0,t6.enabled=!1,document.pointerLockElement&&document.exitPointerLock(),e6.showEnd(Q.fightTime,Q.attempts,D6,Q.stage)}function F6(e,t){let n=t?t.distanceTo($.player.pos):0;$.view.addShake(e*Math.max(.2,1-n/16))}function I6(){return{sound:Z,get trail(){return $.playerTrail},onHeavyImpact(){F6(.25)},onFallDeath(){M6()},onChargeFull(e){Z.clang(.4,2),$.sparks.emit(e.rig.sword.getWorldPosition(i6.a),18,{color:J3.block,speed:1.2,life:.5,size:.06,gravity:-2})},onHeal(){Z.heal();let e=$.player.pos;$.sparks.emit(i6.a.set(e.x,e.y+1,e.z),46,{color:J3.heal,speed:1.4,life:1.3,size:.1,gravity:1.6})}}}function L6(){return{sound:Z,get trail(){return $.bossTrail},onWake(){e6.showBoss(p_),Z.setIntensity(1),Q.fighting=!0},onStep(e){Z.step(!0),F6(.06,e.pos)},onImpact(e,t){let n=e.sweep.tip,r=i6.a.set(n.x,.1,n.z);$.sparks.emit(r,t?90:50,{color:J3.hitBoss,speed:t?7:5,life:1,size:.13,gravity:-7,spread:i6.b.set(0,1,0)}),Z.boom(t?1:.55),F6(t?1.1:.6,e.pos),t&&$.hazards.wave(r,G3)},onSpears(){let e=$.player;for(let t=0;t<7;t+=1){let n=.85+t*.32,r=t===0?0:.6,i=t===0?0:.6+Math.random()*2.6,a=Math.random()*Math.PI*2,o=i6.c.set(e.pos.x+e.vel.x*n*r+Math.cos(a)*i,0,e.pos.z+e.vel.z*n*r+Math.sin(a)*i);$.arena.resolve(o,.4),$.hazards.spear(o,n)}},onBurst(e){e.chest(i6.a),$.hazards.burst(i6.a,7.5),Z.boom(1.3),F6(1,e.pos),$.sparks.emit(i6.a,120,{color:J3.hitBoss,speed:9,life:1.4,size:.16,gravity:-2}),$.player.pos.distanceTo(e.pos)<6.5&&U6({damage:12,from:e.pos,knockdown:!0,blockable:!1})},onStagger(e){Z.clang(1.4,.6),e.chest(i6.a),$.sparks.emit(i6.a,40,{color:J3.hitBoss,speed:4,life:.9,size:.12,gravity:-4})},onPhaseTwo(){Z.setIntensity(2),$.sanctum.flash(1.5)},onDeath(){$.player.locked=!1,Q.fighting=!1,Z.boom(.8),F6(.5)},onVanish(e){e.chest(i6.a),$.player.dead?$.hazards.burst(i6.a,6,.3):($.hazards.burst(i6.a,6,.3),Q.fightTime<K3?($.sparks.emit(i6.a,120,{color:J3.hitBoss,speed:4,life:2,size:.13,gravity:.8}),C6()):($.sparks.emit(i6.a,220,{color:J3.hitBoss,speed:6,life:2.4,size:.15,gravity:.8}),$.sanctum.setCharge(1),$.sanctum.awaken(),Z.victory(),e6.banner(`YOU WIIN...`,`victory`),Q.mode=`won`,Q.wonAt=Q.clock,Q.fighting=!1))}}}function R6(e,t){let{player:n,sparks:r}=$,i=n.drain(e),a=i6.d.set(n.pos.x,n.pos.y+1.3,n.pos.z);r.emit(a,24,{color:J3.drain,speed:2.5,life:.8,size:.1,gravity:-3}),t.chest(i6.c),r.emit(i6.c,18,{color:J3.drain,speed:1.5,life:.7,size:.12,gravity:-2}),Z.hurt(),Q.hurt=1,F6(.35),i===`dead`&&M6()}function z6(){let e=(e,t,n)=>$.sparks.emit(e,t,{color:n,speed:2.2,life:1.1,size:.22,gravity:-1.5});return{onOrbCast:t=>{Z.swing(!1),e(t,10,J3.soul)},onOrbBurst:t=>{Z.clang(.5,1.8),e(t,26,J3.soul)},onEnemyHeal:t=>{Z.heal(),e(t.chest(i6.c),30,J3.heal)},onGrab:()=>{Z.clang(.8,.5),F6(.5)},onReaperRoar:e=>{Z.bell(.35),F6(.5,e.pos)},onCandlesOut:t=>{Z.boom(.35),F6(.6,t.pos),e(t.chest(i6.c),60,J3.shadow)},onReaperVanish:t=>{Z.swing(!0),e(i6.c.set(t.x,t.y+1.2,t.z),70,J3.shadow)},onReaperAppear:t=>{Z.bossSwing(),e(i6.c.set(t.x,t.y+1.2,t.z),70,J3.shadow)}}}function B6(){return{onArrowDraw:()=>Z.bowDraw(),onArrowShot:()=>Z.bowRelease(),onArrowStruck:e=>{Z.clang(.35,2.2),$.sparks.emit(e,14,{color:J3.arrow,speed:2.4,life:.5,size:.1,gravity:4})},onGargoyleShriek:e=>{Z.growl(),F6(.25,e.pos)}}}function V6(){return{sound:Z,textures:n6,get terrain(){return $.terrain},get player(){return $.player},get view(){return $.view},hitPlayer:e=>U6(e),drainPlayer:(e,t)=>R6(e,t),fx:{onEnemySwing:()=>Z.swing(!1),onEnemyImpact:e=>{Z.boom(e.isBoss?.6:.3),F6(e.isBoss?.45:.2,e.pos)},onBossSwing:()=>Z.bossSwing(),...z6(),...B6(),onBellRing(e,t){Z.bell(t),F6(.9*t,e.pos)},onBellImpact(e,t){Z.boom(.4+.4*t),Z.clang(.6,.45),F6(.25+.35*t,e),$.sparks.emit(e,40,{color:[.55,.5,.44],speed:3,life:.9,size:.14,gravity:2})}},isBossDown:e=>p6.progress.isBossDown(`${e}_boss`),onBossStart(e){e6.showBoss(e.type.name,!0),Z.setIntensity(1)},onBossEnd(){e6.hideBoss(),Z.setIntensity(0)},onBossKilled(){e6.hideBoss(),Z.setIntensity(0),Z.victory(),p6.onBossKilled(),e6.banner(d6[$.zone.name]??d6.zone1,`victory`),setTimeout(()=>{Q.mode===`playing`&&!Q.resting&&e6.hideBanner()},f6)},onEnemyHit(e,t,n){let{sparks:r,player:i}=$;if(n===`blocked`){Z.clang(1.1,1.4),r.emit(t,22,{color:J3.block,speed:4,life:.5,size:.08,gravity:-7}),i.deflect?.(),Q.hitstop=Math.max(Q.hitstop,.08);return}if(n===`ignored`)return;let a=n===`guardBreak`||n===`killed`||i.action?.heavy;r.emit(t,a?30:16,{color:J3.hitBoss,speed:4,life:.55,size:.08,gravity:-7}),Z.clang(a?1.1:.75,n===`guardBreak`?.7:1),F6(a?.3:.14),Q.hitstop=Math.max(Q.hitstop,a?.08:.045)},onCritical(e,t){let n=e.chest(i6.c);$.sparks.emit(n,48,{color:J3.hurt,speed:4.5,life:.8,size:.1,gravity:-6}),Z.clang(1.3,.6),Z.boom(t===`plunge`?.45:.25),F6(t===`plunge`?.55:.4),Q.hitstop=Math.max(Q.hitstop,.14)},onEnemyKilled(e){p6.progress.addShards(e.type.shards)},onExplosion(e){Z.boom(.45),F6(.25,e),$.sparks.emit(e,60,{color:[1,.5,.15],speed:4.5,life:.8,size:.12,gravity:3})},onParry(){Z.clang(1.5,1.6),Q.hitstop=Math.max(Q.hitstop,.12)}}}function H6(){return{scene:Z3,sound:Z,hud:e6,applyHit:U6,shake:F6,get player(){return $.player},get sparks(){return $.sparks},get hazards(){return $.hazards},onFightStart(){Z.setIntensity(1)},onPhaseTwo(){Z.setIntensity(2),$.sanctum.flash(1.5)},onDragonDown(){Q.fighting=!1,Z.setIntensity(0)},onDragonSlain(){$.player.dead||($.sanctum.setCharge(1),$.sanctum.awaken(),Z.victory(),e6.banner(`YOU WIIN...`,`victory`),Q.mode=`won`,Q.wonAt=Q.clock)}}}function U6(e){let{player:t,sparks:n}=$,r=t.receive(e);if(r===`ignored`)return r;let i=i6.d.set(t.pos.x,t.pos.y+1.2,t.pos.z);return r===`chip`?(Q.hurt=Math.max(Q.hurt,.45),r):r===`parried`?(n.emit(i,40,{color:J3.block,speed:6,life:.6,size:.1,gravity:-6}),F6(.3),r):(r===`blocked`||r===`guardBreak`?(Z.block(),n.emit(i,34,{color:J3.block,speed:5,life:.6,size:.1,gravity:-6}),F6(r===`guardBreak`?.7:.35),Q.hitstop=Math.max(Q.hitstop,.07),r===`guardBreak`&&Z.hurt()):(Z.hurt(),n.emit(i,26,{color:J3.hurt,speed:3.5,life:.7,size:.1,gravity:-5}),Q.hurt=1,F6(r===`down`?1:.7),Q.hitstop=Math.max(Q.hitstop,.1)),r===`dead`&&M6(),r)}function W6(){let{player:e,boss:t}=$,{a:n,b:r,c:i}=i6;if(Q.stage===`dragon`){$.dragon.playerStrikes(e,(e,t,n)=>G6(w6(),e,t,n));return}if(!e.sweep.active||t.gone||t.state===`dead`)return;let a=t.capsule(n,r);e.sweep.test(n,r,a,i)&&G6(t,1,i,t.receive.bind(t))}function G6(e,t,n,r){let{player:i,sparks:a}=$,{action:o}=i,s=o.damage*i.damageMult*t*(e.state===`stagger`?1.3:1);r(s,o.poise)===`ignored`?(Z.clang(.5,1.6),a.emit(n,8,{color:J3.block,speed:3,life:.4,size:.07,gravity:-7})):(e6.addDamage(s,performance.now()),a.emit(n,o.heavy?34:20,{color:J3.hitBoss,speed:4.5,life:.6,size:.09,gravity:-7}),Z.clang(o.heavy?1.2:.85),F6(o.heavy?.35:.18),Q.hitstop=Math.max(Q.hitstop,o.heavy?.09:.05))}function K6(){let{player:e,boss:t}=$,{a:n,b:r,c:i}=i6;if(!t.sweep.active||!e.alive)return;let a=e.capsule(n,r);if(!t.sweep.test(n,r,a,i))return;let{attack:o}=t;o&&U6({damage:o.damage,from:t.pos,knockdown:o.knockdown,blockable:!0})===`ignored`&&(t.sweep.hasHit=!1)}function q6(){let{player:e,boss:t,arena:n}=$;if(Q.stage===`dragon`){$.dragon.separate(e,bg),n.resolve(e.pos,bg);return}if(t.gone)return;let r=e.pos.x-t.pos.x,i=e.pos.z-t.pos.z,a=Math.hypot(r,i),o=bg+m_;if(a>=o||a<1e-4||t.lift>.8)return;let s=(o-a)/a;e.pos.x+=r*s*.85,e.pos.z+=i*s*.85,t.pos.x-=r*s*.15,t.pos.z-=i*s*.15,n.resolve(e.pos,bg)}var J6={pos:new H(0,0,60),vel:new H,alive:!1};function Y6(e){let t=.5+e*.05;Q3.position.set(Math.sin(t)*7.6,1.9+Math.sin(e*.21)*.3,4.4+Math.cos(t)*7.6),Q3.lookAt(0,1.7,4.4)}function X6(e){let{sanctum:t,atmosphere:n,sparks:r,boss:i,player:a}=$;if(Q.place===`zone`)$.zone.update(e,a.pos,Q3.position);else{t.update(e),n.update(e,w6().phase===2?.45:.15,t.awakening),$.bossTrail.update(e,i.sweep.base,i.sweep.tip);let r=$.arena.groundHeight(i.pos.x,i.pos.z);$.bossShadow.update(i.pos.x,r,i.pos.z,i.lift),$.bossShadow.mesh.visible=!i.gone}r.update(e),$.playerTrail.update(e,a.sweep.base,a.sweep.tip);let o=$.terrain.groundHeight(a.pos.x,a.pos.z);$.playerShadow.update(a.pos.x,o,a.pos.z,a.pos.y-o)}function Z6(){return Q.place===`zone`?$.enemies?.lockTarget($.player)??null:w6()}function Q6(){return Q.place===`zone`?$.enemies?.bossRatio??0:Q.stage===`dragon`?$.dragon.hpRatio:$.boss.hp/f_}function $6(){let{player:e}=$,t=Z6(),n=performance.now();if(e6.setVitals(e.shownHp/e.maxHp,e.stamina/e.maxStamina,e.flasks,n,e.maxFlasks),e6.setBoss(Q6(),n),e.locked&&t?.targetable){let e=t.chest(i6.a).project(Q3);e6.setLock((e.x+1)/2*window.innerWidth,(1-e.y)/2*window.innerHeight,e.z<1)}else e6.setLock(0,0,!1)}function eb(){let{dragon:e,player:t,view:n}=$;if(e.cinematic){t6.enabled=!1,t6.keys.clear(),t6.reset(),t6.blockHeld=!1,Q.cinematic=!0;return}if(!Q.cinematic)return;Q.cinematic=!1,Q.fighting=t.alive,Q.mode===`playing`&&(t6.enabled=!0),n.range=q3;let r=e.dragon.pos;n.snap(t.pos,Math.atan2(t.pos.x-r.x,t.pos.z-r.z))}function tb(e,t){let{player:n,view:r,hazards:i}=$,a=Z6();n.update(t,a),$.enemies?.update(t,n),p6.update(e);let o=i.update(t,n.pos,n.alive);o>0&&U6({damage:o,from:i.hitFrom,knockdown:!1,blockable:!0});let s=t6.consumeLook();Q.photo||r.update(e,n.pos,s,n.locked&&a?.targetable?a.chest(i6.c):null),Q.hurt*=Math.exp(-e*1.8),$6()}function nb(e){let{player:t,boss:n,hazards:r,view:i}=$,a=Q.stage===`dragon`;a&&Q.place===`sanctum`&&eb(),t6.update(e);let o=e;if(Q.hitstop>0&&(Q.hitstop-=e,o=e*.06),Q.place===`zone`){tb(e,o);return}let s=w6();t.update(o,s),a?($.dragon.update(o,t),eb()):n.update(o,t),q6(),W6(),a?$.dragon.dragonStrikes(t):K6();let c=r.update(o,t.pos,t.alive);if(c>0){let e=r.hitByWave;U6({damage:c,from:r.hitFrom,knockdown:!e,blockable:e})}let l=t6.consumeLook(),u=a&&$.dragon.updateCamera(e);!Q.photo&&!u&&(i.update(e,t.pos,l,t.locked?s.chest(i6.c):null),a&&$.dragon.keepCameraOut(Q3)),Q.fighting&&(Q.fightTime+=e),Q.hurt*=Math.exp(-e*1.8),$6()}function rb(e){Q.clock+=e,Q.mode===`title`?(Y6(Q.clock),$.boss.update(e,J6)):nb(e),X6(e),Q.mode===`dead`&&!Q.retryShown&&Q.clock-Q.deathAt>H3&&N6(),Q.mode===`won`&&!Q.endShown&&Q.clock-Q.wonAt>W3&&P6()}function ib(e){if(a6.fps!==`on`||(o6.frames+=1,o6.time+=e,o6.time<U3))return;let t=o6.frames/o6.time;o6.el.textContent=`${Math.round(t)} FPS · ${(1e3/t).toFixed(1)} ms`,o6.frames=0,o6.time=0}function ab(e,t=!0){let{sanctum:n}=$,{grade:r,bloom:i,composer:a}=$3;t&&$3.adapt(e);let o=n.finaleTime;r.uniforms.time.value=Q.clock,r.uniforms.hurt.value=Q.hurt*.7,r.uniforms.awaken.value=o<0?0:Math.max(0,Math.sin(Math.min(1,o/1.4)*Math.PI))*.45+n.awakening*.06,i.strength=.55+(w6().phase===2?.1:0)+n.awakening*.2;let s=Q.place===`sanctum`&&Nf(a6,$3);$.reflection.setEnabled(s),s&&$.reflection.render(X3,Z3,Q3),X3.shadowMap.needsUpdate=!0,a.render(e)}function ob(e){r6.update(e);let t=r6.getDelta(),n=Math.min(t,B3);$&&Q.mode!==`loading`&&(Q.mode===`paused`?c6.isOpen&&ab(0,!1):(rb(n),ab(n),ib(t)))}window.addEventListener(`resize`,()=>{Q3.aspect=window.innerWidth/window.innerHeight,Q3.updateProjectionMatrix(),$3.resize(),$?.reflection.setSize(window.innerWidth,window.innerHeight)}),document.addEventListener(`pointerlockchange`,()=>{document.pointerLockElement?Q.hadLock=!0:Q.mode===`playing`&&Q.hadLock&&!Q.resting&&k6()}),window.addEventListener(`keydown`,e=>{e.code===`Escape`&&Q.mode===`playing`&&!document.pointerLockElement&&!Q.resting&&k6()}),document.getElementById(`titleSettings`).addEventListener(`click`,()=>{c6.isOpen?c6.close():c6.open(()=>document.getElementById(`start`).focus())}),document.getElementById(`pauseSettings`).addEventListener(`click`,A6),Y3.addEventListener(`click`,()=>{Q.mode===`playing`&&!document.pointerLockElement&&!Q.resting&&O6()});async function sb(e){return Cm(await new td().loadAsync(`./assets/characters.glb`,t=>{t.total&&e(t.loaded/t.total)}))}async function cb(){try{let e=0,t=0,n=0,r=0,i=()=>e6.setProgress((e*.4+t*.1+n*.2+r*.3)*.9),a=new Mn;a.name=`sanctum`,Z3.add(a);let[o,s,c,l,u]=await Promise.all([dp({renderer:X3,scene:Z3,root:a,onProgress:t=>{e=t,i()}}),sb(e=>{t=e,i()}),i1(`./assets/dragon.glb`,e=>{n=e,i()}),dv(m6(),{renderer:X3,textures:n6,onProgress:e=>{r=e,i()}}),ay([`enemies.glb`,`enemies2.glb`,`enemies3.glb`].map(e=>`./assets/${e}`))]),d={fog:Z3.fog,background:Z3.background,envIntensity:Z3.environmentIntensity};Z3.add(l.group);let f=new Qf(Z3,n6.glow,900),p=new Om(o.columns),m=new I0(p);m.cameraWalls=()=>Q.place===`zone`?p6.run.gates:[];let h=new Ym(Q3,m),g=L_();Z3.add(s.knight.root,s.guardian.root),$={parts:o,sparks:f,arena:p,terrain:m,view:h,zone:l,zones:{[l.name]:l},sanctumRoot:a,sanctumLook:d,knight:s.knight,guardian:s.guardian,reflection:hp(o.floor,44),sanctum:new Ep(a,o),atmosphere:new Rp(a,n6),hazards:new F_(Z3,f,Z),playerTrail:new M_(Z3,0xbfd4ff,.9),bossTrail:new M_(Z3,0xffb060,1.4),playerShadow:new I_(Z3,g,1.3),bossShadow:new I_(Z3,g,3.2)},$.player=new t_(s.knight,m,t6,h,I6()),$.boss=new A_(s.guardian,p,s.guardianMaterials,L6()),$.dragon=new T0(c,p,n6,g,Q3,H6()),$.enemies=new z3(u,V6()),$.enemies.enter(l),s.knight.root.visible=!1,$.sanctum.setCharge(.08),Mf(a6,$3,$),Y6(0),$.boss.update(0,J6),$.dragon.dragon.root.visible=!0,l.group.visible=!0,await X3.compileAsync(Z3,Q3),$.dragon.dragon.root.visible=!1,y6(`sanctum`),e6.setProgress(1),Q.mode=`title`,e6.ready(T6,p6.progress.hasJourney?D6:null)}catch(e){console.error(e),e6.fail(`장면을 불러오지 못했습니다. 새로 고쳐 주세요.`)}}X3.setAnimationLoop(ob),cb();