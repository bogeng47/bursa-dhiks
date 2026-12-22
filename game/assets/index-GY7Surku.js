(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=e(a);fetch(a.href,s)}})();const Vl="187",Oa={ROTATE:0,DOLLY:1,PAN:2},Na={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},of=0,Gc=1,lf=2,vr=1,sd=2,hs=3,ra=0,ln=1,Yn=2,Fa=0,_s=1,Ko=2,Vc=3,Wc=4,cf=5,La=100,uf=101,df=102,hf=103,ff=104,pf=200,mf=201,gf=202,_f=203,rd=204,od=205,xf=206,vf=207,Mf=208,Sf=209,bf=210,yf=211,Ef=212,Tf=213,Af=214,Yo=0,qo=1,Zo=2,Ms=3,jo=4,$o=5,Jo=6,Qo=7,Wl=0,wf=1,Rf=2,Mi=0,ld=1,cd=2,ud=3,Xl=4,dd=5,hd=6,fd=7,pd=300,Ga=301,Ss=302,uo=303,ho=304,Pr=1e3,gi=1001,tl=1002,Ce=1003,Pf=1004,Vs=1005,pn=1006,fo=1007,Fi=1008,_n=1009,md=1010,gd=1011,bs=1012,Kl=1013,Jn=1014,Fn=1015,Qn=1016,Yl=1017,ql=1018,Va=1020,_d=35902,xd=35899,vd=1021,Md=1022,jn=1023,Vi=1026,Bi=1027,Zl=1028,jl=1029,oa=1030,$l=1031,Jl=1033,Mr=33776,Sr=33777,br=33778,yr=33779,el=35840,nl=35841,il=35842,al=35843,sl=36196,rl=37492,ol=37496,ll=37488,cl=37489,Cr=37490,ul=37491,dl=37808,hl=37809,fl=37810,pl=37811,ml=37812,gl=37813,_l=37814,xl=37815,vl=37816,Ml=37817,Sl=37818,bl=37819,yl=37820,El=37821,Tl=36492,Al=36494,wl=36495,Rl=36283,Pl=36284,Lr=36285,Cl=36286,Cf=3200,Ll=0,Lf=1,ki="",sn="srgb",Dr="srgb-linear",Ir="linear",oe="srgb",po=7680,Df=519,If=512,Nf=513,Uf=514,Sd=515,kf=516,Of=517,bd=518,yd=519,Ed=35044,Ff=35048,Xc="300 es",Bn=2e3,ys=2001;function Bf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Nr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zf(){const n=Nr("canvas");return n.style.display="block",n}const Kc={};function Ur(...n){const t="THREE."+n.shift();console.log(t,...n)}function Td(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ut(...n){n=Td(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ee(...n){n=Td(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Er(...n){const t=n.join(" ");t in Kc||(Kc[t]=!0,Ut(...n))}function Hf(n,t,e){return new Promise(function(i,a){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const Gf={[Yo]:Yo,[Zo]:Jo,[jo]:jo,[Ms]:$o,[qo]:qo,[Jo]:Zo,[Qo]:Qo,[$o]:Ms};class Ki{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const a=i[t];if(a!==void 0){const s=a.indexOf(e);s!==-1&&a.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,t);t.target=null}}}const Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tr=Math.PI/180,Dl=180/Math.PI;function ca(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]).toLowerCase()}function qt(n,t,e){return Math.max(t,Math.min(e,n))}function Vf(n,t){return(n%t+t)%t}function mo(n,t,e){return(1-e)*n+e*t}function Wf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Kr(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ad(n,t){if(t.constructor===Float32Array)return n;const e=Kr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function wd(n,t){if(t.constructor===Float32Array)return n;const e=Kr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}const Xf={DEG2RAD:Tr},wc=class wc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6],this.y=a[1]*e+a[4]*i+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),a=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*a+t.x,this.y=s*a+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wc.prototype.isVector2=!0;let Ct=wc;class yi{constructor(t=0,e=0,i=0,a=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=a}static slerpFlat(t,e,i,a,s,r,o){let l=i[a+0],c=i[a+1],h=i[a+2],d=i[a+3],u=s[r+0],p=s[r+1],_=s[r+2],M=s[r+3];if(d!==M||l!==u||c!==p||h!==_){let m=l*u+c*p+h*_+d*M;m<0&&(u=-u,p=-p,_=-_,M=-M,m=-m);let f=1-o;if(m<.9995){const S=Math.acos(m),A=Math.sin(S);f=Math.sin(f*S)/A,o=Math.sin(o*S)/A,l=l*f+u*o,c=c*f+p*o,h=h*f+_*o,d=d*f+M*o}else{l=l*f+u*o,c=c*f+p*o,h=h*f+_*o,d=d*f+M*o;const S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,a,s,r){const o=i[a],l=i[a+1],c=i[a+2],h=i[a+3],d=s[r],u=s[r+1],p=s[r+2],_=s[r+3];return t[e]=o*_+h*d+l*p-c*u,t[e+1]=l*_+h*u+c*d-o*p,t[e+2]=c*_+h*p+o*u-l*d,t[e+3]=h*_-o*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,a){return this._x=t,this._y=e,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,a=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(a/2),d=o(s/2),u=l(i/2),p=l(a/2),_=l(s/2);switch(r){case"XYZ":this._x=u*h*d+c*p*_,this._y=c*p*d-u*h*_,this._z=c*h*_+u*p*d,this._w=c*h*d-u*p*_;break;case"YXZ":this._x=u*h*d+c*p*_,this._y=c*p*d-u*h*_,this._z=c*h*_-u*p*d,this._w=c*h*d+u*p*_;break;case"ZXY":this._x=u*h*d-c*p*_,this._y=c*p*d+u*h*_,this._z=c*h*_+u*p*d,this._w=c*h*d-u*p*_;break;case"ZYX":this._x=u*h*d-c*p*_,this._y=c*p*d+u*h*_,this._z=c*h*_-u*p*d,this._w=c*h*d+u*p*_;break;case"YZX":this._x=u*h*d+c*p*_,this._y=c*p*d+u*h*_,this._z=c*h*_-u*p*d,this._w=c*h*d-u*p*_;break;case"XZY":this._x=u*h*d-c*p*_,this._y=c*p*d-u*h*_,this._z=c*h*_+u*p*d,this._w=c*h*d+u*p*_;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,a=Math.sin(i);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],a=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(r-a)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(a+r)/p,this._z=(s+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(a+r)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(r-a)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const a=Math.min(1,e/i);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,a=t._y,s=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+r*o+a*c-s*l,this._y=a*h+r*l+s*o-i*c,this._z=s*h+r*c+i*l-a*o,this._w=r*h-i*o-a*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,a=t._y,s=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,a=-a,s=-s,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+a*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+a*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(t),a*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Rc=class Rc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*a,this.y=s[1]*e+s[4]*i+s[7]*a,this.z=s[2]*e+s[5]*i+s[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,a=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,a=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*a-o*i),h=2*(o*e-s*a),d=2*(s*i-r*e);return this.x=e+l*c+r*d-o*h,this.y=i+l*h+o*c-s*d,this.z=a+l*d+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*a,this.y=s[1]*e+s[5]*i+s[9]*a,this.z=s[2]*e+s[6]*i+s[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,a=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=a*l-s*o,this.y=s*r-i*l,this.z=i*o-a*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return go.copy(this).projectOnVector(t),this.sub(go)}reflect(t){return this.sub(go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,a=this.z-t.z;return e*e+i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const a=Math.sin(e)*t;return this.x=a*Math.sin(i),this.y=Math.cos(e)*t,this.z=a*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=a,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rc.prototype.isVector3=!0;let F=Rc;const go=new F,Yc=new yi,Pc=class Pc{constructor(t,e,i,a,s,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,a,s,r,o,l,c)}set(t,e,i,a,s,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=a,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,a=e.elements,s=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],_=i[8],M=a[0],m=a[3],f=a[6],S=a[1],A=a[4],y=a[7],w=a[2],T=a[5],g=a[8];return s[0]=r*M+o*S+l*w,s[3]=r*m+o*A+l*T,s[6]=r*f+o*y+l*g,s[1]=c*M+h*S+d*w,s[4]=c*m+h*A+d*T,s[7]=c*f+h*y+d*g,s[2]=u*M+p*S+_*w,s[5]=u*m+p*A+_*T,s[8]=u*f+p*y+_*g,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-i*s*h+i*o*l+a*s*c-a*r*l}invert(){const t=this.elements,e=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*r-o*c,u=o*l-h*s,p=c*s-r*l,_=e*d+i*u+a*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return t[0]=d*M,t[1]=(a*c-h*i)*M,t[2]=(o*i-a*r)*M,t[3]=u*M,t[4]=(h*e-a*l)*M,t[5]=(a*s-o*e)*M,t[6]=p*M,t[7]=(i*l-c*e)*M,t[8]=(r*e-i*s)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,a,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-a*c,a*l,-a*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return Er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_o.makeScale(t,e)),this}rotate(t){return Er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_o.makeRotation(-t)),this}translate(t,e){return Er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_o.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let a=0;a<9;a++)if(e[a]!==i[a])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Pc.prototype.isMatrix3=!0;let Ft=Pc;const _o=new Ft,qc=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zc=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kf(){const n={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===oe&&(a.r=Si(a.r),a.g=Si(a.g),a.b=Si(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===oe&&(a.r=Ba(a.r),a.g=Ba(a.g),a.b=Ba(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ki?Ir:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Dr]:{primaries:t,whitePoint:i,transfer:Ir,toXYZ:qc,fromXYZ:Zc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:i,transfer:oe,toXYZ:qc,fromXYZ:Zc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),n}const Jt=Kf();function Si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ba(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let fa;class Yf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{fa===void 0&&(fa=Nr("canvas")),fa.width=t.width,fa.height=t.height;const a=fa.getContext("2d");t instanceof ImageData?a.putImageData(t,0,0):a.drawImage(t,0,0,t.width,t.height),i=fa}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Nr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const a=i.getImageData(0,0,t.width,t.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=Si(s[r]/255)*255;return i.putImageData(a,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Si(e[i]/255)*255):e[i]=Si(e[i]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let qf=0;class Ql{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=ca(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(xo(a[r].image)):s.push(xo(a[r]))}else s=xo(a);i.url=s}return e||(t.images[this.uuid]=i),i}}function xo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}let Zf=0;const vo=new F;class $e extends Ki{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,i=gi,a=gi,s=pn,r=Fi,o=jn,l=_n,c=$e.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=ca(),this.name="",this.source=new Ql(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vo).x}get height(){return this.source.getSize(vo).y}get depth(){return this.source.getSize(vo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const a=this[e];if(a===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pr:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pr:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=pd;$e.DEFAULT_ANISOTROPY=1;const Cc=class Cc{constructor(t=0,e=0,i=0,a=1){this.x=t,this.y=e,this.z=i,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,a){return this.x=t,this.y=e,this.z=i,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,a=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*a+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,a,s;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],_=l[9],M=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const A=(c+1)/2,y=(p+1)/2,w=(f+1)/2,T=(h+u)/4,g=(d+M)/4,b=(_+m)/4;return A>y&&A>w?A<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(A),a=T/i,s=g/i):y>w?y<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(y),i=T/a,s=b/a):w<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(w),i=g/s,a=b/s),this.set(i,a,s,e),this}let S=Math.sqrt((m-_)*(m-_)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(d-M)/S,this.z=(u-h)/S,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cc.prototype.isVector4=!0;let xe=Cc;class jf extends Ki{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];const a=i.count;for(let s=0;s<a;s++)this.textures[s]=new $e({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=t,this.textures[a].image.height=e,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const a=Object.assign({},t.textures[e].image);this.textures[e].source=new Ql(a)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $n extends jf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Rd extends $e{constructor(t=null,e=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:a},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class $f extends $e{constructor(t=null,e=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:a},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Xr=class Xr{constructor(t,e,i,a,s,r,o,l,c,h,d,u,p,_,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,a,s,r,o,l,c,h,d,u,p,_,M,m)}set(t,e,i,a,s,r,o,l,c,h,d,u,p,_,M,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=a,f[1]=s,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=_,f[11]=M,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xr().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,a=1/pa.setFromMatrixColumn(t,0).length(),s=1/pa.setFromMatrixColumn(t,1).length(),r=1/pa.setFromMatrixColumn(t,2).length();return e[0]=i[0]*a,e[1]=i[1]*a,e[2]=i[2]*a,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,a=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=r*h,p=r*d,_=o*h,M=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+_*c,e[5]=u-M*c,e[9]=-o*l,e[2]=M-u*c,e[6]=_+p*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*h,p=l*d,_=c*h,M=c*d;e[0]=u+M*o,e[4]=_*o-p,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-o,e[2]=p*o-_,e[6]=M+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*h,p=l*d,_=c*h,M=c*d;e[0]=u-M*o,e[4]=-r*d,e[8]=_+p*o,e[1]=p+_*o,e[5]=r*h,e[9]=M-u*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*h,p=r*d,_=o*h,M=o*d;e[0]=l*h,e[4]=_*c-p,e[8]=u*c+M,e[1]=l*d,e[5]=M*c+u,e[9]=p*c-_,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,p=r*c,_=o*l,M=o*c;e[0]=l*h,e[4]=M-u*d,e[8]=_*d+p,e[1]=d,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+_,e[10]=u-M*d}else if(t.order==="XZY"){const u=r*l,p=r*c,_=o*l,M=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+M,e[5]=r*h,e[9]=p*d-_,e[2]=_*d-p,e[6]=o*h,e[10]=M*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jf,t,Qf)}lookAt(t,e,i){const a=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ri.crossVectors(i,mn),Ri.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ri.crossVectors(i,mn)),Ri.normalize(),Ws.crossVectors(mn,Ri),a[0]=Ri.x,a[4]=Ws.x,a[8]=mn.x,a[1]=Ri.y,a[5]=Ws.y,a[9]=mn.y,a[2]=Ri.z,a[6]=Ws.z,a[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,a=e.elements,s=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],_=i[2],M=i[6],m=i[10],f=i[14],S=i[3],A=i[7],y=i[11],w=i[15],T=a[0],g=a[4],b=a[8],k=a[12],L=a[1],O=a[5],z=a[9],K=a[13],C=a[2],W=a[6],P=a[10],D=a[14],N=a[3],B=a[7],$=a[11],et=a[15];return s[0]=r*T+o*L+l*C+c*N,s[4]=r*g+o*O+l*W+c*B,s[8]=r*b+o*z+l*P+c*$,s[12]=r*k+o*K+l*D+c*et,s[1]=h*T+d*L+u*C+p*N,s[5]=h*g+d*O+u*W+p*B,s[9]=h*b+d*z+u*P+p*$,s[13]=h*k+d*K+u*D+p*et,s[2]=_*T+M*L+m*C+f*N,s[6]=_*g+M*O+m*W+f*B,s[10]=_*b+M*z+m*P+f*$,s[14]=_*k+M*K+m*D+f*et,s[3]=S*T+A*L+y*C+w*N,s[7]=S*g+A*O+y*W+w*B,s[11]=S*b+A*z+y*P+w*$,s[15]=S*k+A*K+y*D+w*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],a=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],_=t[3],M=t[7],m=t[11],f=t[15],S=l*p-c*u,A=o*p-c*d,y=o*u-l*d,w=r*p-c*h,T=r*u-l*h,g=r*d-o*h;return e*(M*S-m*A+f*y)-i*(_*S-m*w+f*T)+a*(_*A-M*w+f*g)-s*(_*y-M*T+m*g)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],a=t[8],s=t[1],r=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-o*c)-i*(s*h-o*l)+a*(s*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=e,a[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],_=t[12],M=t[13],m=t[14],f=t[15],S=e*o-i*r,A=e*l-a*r,y=e*c-s*r,w=i*l-a*o,T=i*c-s*o,g=a*c-s*l,b=h*M-d*_,k=h*m-u*_,L=h*f-p*_,O=d*m-u*M,z=d*f-p*M,K=u*f-p*m,C=S*K-A*z+y*O+w*L-T*k+g*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/C;return t[0]=(o*K-l*z+c*O)*W,t[1]=(a*z-i*K-s*O)*W,t[2]=(M*g-m*T+f*w)*W,t[3]=(u*T-d*g-p*w)*W,t[4]=(l*L-r*K-c*k)*W,t[5]=(e*K-a*L+s*k)*W,t[6]=(m*y-_*g-f*A)*W,t[7]=(h*g-u*y+p*A)*W,t[8]=(r*z-o*L+c*b)*W,t[9]=(i*L-e*z-s*b)*W,t[10]=(_*T-M*y+f*S)*W,t[11]=(d*y-h*T-p*S)*W,t[12]=(o*k-r*O-l*b)*W,t[13]=(e*O-i*k+a*b)*W,t[14]=(M*A-_*w-m*S)*W,t[15]=(h*w-d*A+u*S)*W,this}scale(t){const e=this.elements,i=t.x,a=t.y,s=t.z;return e[0]*=i,e[4]*=a,e[8]*=s,e[1]*=i,e[5]*=a,e[9]*=s,e[2]*=i,e[6]*=a,e[10]*=s,e[3]*=i,e[7]*=a,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,a))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),a=Math.sin(e),s=1-i,r=t.x,o=t.y,l=t.z,c=s*r,h=s*o;return this.set(c*r+i,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+i,h*l-a*r,0,c*l-a*o,h*l+a*r,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,a,s,r){return this.set(1,i,s,0,t,1,r,0,e,a,1,0,0,0,0,1),this}compose(t,e,i){const a=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,c=s+s,h=r+r,d=o+o,u=s*c,p=s*h,_=s*d,M=r*h,m=r*d,f=o*d,S=l*c,A=l*h,y=l*d,w=i.x,T=i.y,g=i.z;return a[0]=(1-(M+f))*w,a[1]=(p+y)*w,a[2]=(_-A)*w,a[3]=0,a[4]=(p-y)*T,a[5]=(1-(u+f))*T,a[6]=(m+S)*T,a[7]=0,a[8]=(_+A)*g,a[9]=(m-S)*g,a[10]=(1-(u+M))*g,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,e,i){const a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let r=pa.set(a[0],a[1],a[2]).length();const o=pa.set(a[4],a[5],a[6]).length(),l=pa.set(a[8],a[9],a[10]).length();s<0&&(r=-r),In.copy(this);const c=1/r,h=1/o,d=1/l;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=d,In.elements[9]*=d,In.elements[10]*=d,e.setFromRotationMatrix(In),i.x=r,i.y=o,i.z=l,this}makePerspective(t,e,i,a,s,r,o=Bn,l=!1){const c=this.elements,h=2*s/(e-t),d=2*s/(i-a),u=(e+t)/(e-t),p=(i+a)/(i-a);let _,M;if(l)_=s/(r-s),M=r*s/(r-s);else if(o===Bn)_=-(r+s)/(r-s),M=-2*r*s/(r-s);else if(o===ys)_=-r/(r-s),M=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,a,s,r,o=Bn,l=!1){const c=this.elements,h=2/(e-t),d=2/(i-a),u=-(e+t)/(e-t),p=-(i+a)/(i-a);let _,M;if(l)_=1/(r-s),M=r/(r-s);else if(o===Bn)_=-2/(r-s),M=-(r+s)/(r-s);else if(o===ys)_=-1/(r-s),M=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let a=0;a<16;a++)if(e[a]!==i[a])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Xr.prototype.isMatrix4=!0;let ae=Xr;const pa=new F,In=new ae,Jf=new F(0,0,0),Qf=new F(1,1,1),Ri=new F,Ws=new F,mn=new F,jc=new ae,$c=new yi;class Ei{constructor(t=0,e=0,i=0,a=Ei.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,a=this._order){return this._x=t,this._y=e,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const a=t.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],h=a[9],d=a[2],u=a[6],p=a[10];switch(e){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-qt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return jc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $c.setFromEuler(this),this.setFromQuaternion($c,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ei.DEFAULT_ORDER="XYZ";class tc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let tp=0;const Jc=new F,ma=new yi,si=new ae,Xs=new F,ts=new F,ep=new F,np=new yi,Qc=new F(1,0,0),tu=new F(0,1,0),eu=new F(0,0,1),nu={type:"added"},ip={type:"removed"},ga={type:"childadded",child:null},Mo={type:"childremoved",child:null};class Oe extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new F,e=new Ei,i=new yi,a=new F(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ae},normalMatrix:{value:new Ft}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ma.setFromAxisAngle(t,e),this.quaternion.multiply(ma),this}rotateOnWorldAxis(t,e){return ma.setFromAxisAngle(t,e),this.quaternion.premultiply(ma),this}rotateX(t){return this.rotateOnAxis(Qc,t)}rotateY(t){return this.rotateOnAxis(tu,t)}rotateZ(t){return this.rotateOnAxis(eu,t)}translateOnAxis(t,e){return Jc.copy(t).applyQuaternion(this.quaternion),this.position.add(Jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qc,t)}translateY(t){return this.translateOnAxis(tu,t)}translateZ(t){return this.translateOnAxis(eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Xs.copy(t):Xs.set(t,e,i);const a=this.parent;this.updateWorldMatrix(!0,!1),ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(ts,Xs,this.up):si.lookAt(Xs,ts,this.up),this.quaternion.setFromRotationMatrix(si),a&&(si.extractRotation(a.matrixWorld),ma.setFromRotationMatrix(si),this.quaternion.premultiply(ma.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nu),ga.child=t,this.dispatchEvent(ga),ga.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ip),Mo.child=t,this.dispatchEvent(Mo),Mo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nu),ga.child=t,this.dispatchEvent(ga),ga.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,a=this.children.length;i<a;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,t,ep),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,np,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,a=e.length;i<a;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,a=e.length;i<a;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,a=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*a,s[13]+=i-s[1]*e-s[5]*i-s[9]*a,s[14]+=a-s[2]*e-s[6]*i-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,a=e.length;i<a;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));a.material=o}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(s(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),p=r(t.animations),_=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=a,i;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const a=t.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Oe.DEFAULT_UP=new F(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Yt extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ap={type:"move"};class So{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let a=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const M of t.hand.values()){const m=e.getJointPose(M,i),f=this._getHandJoint(c,M);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,_=.005;c.inputState.pinching&&u>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(a=e.getPose(t.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ap)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Yt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Ks={h:0,s:0,l:0};function bo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Bt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,a=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Jt.colorSpaceToWorking(this,a),this}setHSL(t,e,i,a=Jt.workingColorSpace){if(t=Vf(t,1),e=qt(e,0,1),i=qt(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=bo(r,s,t+1/3),this.g=bo(r,s,t),this.b=bo(r,s,t-1/3)}return Jt.colorSpaceToWorking(this,a),this}setStyle(t,e=sn){function i(s){s!==void 0&&parseFloat(s)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){const i=Pd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Ba(t.r),this.g=Ba(t.g),this.b=Ba(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return Jt.workingToColorSpace(Ke.copy(this),t),Math.round(qt(Ke.r*255,0,255))*65536+Math.round(qt(Ke.g*255,0,255))*256+Math.round(qt(Ke.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(Ke.copy(this),e);const i=Ke.r,a=Ke.g,s=Ke.b,r=Math.max(i,a,s),o=Math.min(i,a,s);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case i:l=(a-s)/d+(a<s?6:0);break;case a:l=(s-i)/d+2;break;case s:l=(i-a)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=sn){Jt.workingToColorSpace(Ke.copy(this),t);const e=Ke.r,i=Ke.g,a=Ke.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(t,e,i){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(Ks);const i=mo(Pi.h,Ks.h,e),a=mo(Pi.s,Ks.s,e),s=mo(Pi.l,Ks.l,e);return this.setHSL(i,a,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,a=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*a,this.g=s[1]*e+s[4]*i+s[7]*a,this.b=s[2]*e+s[5]*i+s[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ke=new Bt;Bt.NAMES=Pd;class Yr{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=i}clone(){return new Yr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class sp extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Nn=new F,ri=new F,yo=new F,oi=new F,_a=new F,xa=new F,iu=new F,Eo=new F,To=new F,Ao=new F,wo=new xe,Ro=new xe,Po=new xe;class Pn{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,a){a.subVectors(i,e),Nn.subVectors(t,e),a.cross(Nn);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,e,i,a,s){Nn.subVectors(a,e),ri.subVectors(i,e),yo.subVectors(t,e);const r=Nn.dot(Nn),o=Nn.dot(ri),l=Nn.dot(yo),c=ri.dot(ri),h=ri.dot(yo),d=r*c-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,p=(c*l-o*h)*u,_=(r*h-o*l)*u;return s.set(1-p-_,_,p)}static containsPoint(t,e,i,a){return this.getBarycoord(t,e,i,a,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,i,a,s,r,o,l){return this.getBarycoord(t,e,i,a,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,oi.x),l.addScaledVector(r,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(t,e,i,a,s,r){return wo.setScalar(0),Ro.setScalar(0),Po.setScalar(0),wo.fromBufferAttribute(t,e),Ro.fromBufferAttribute(t,i),Po.fromBufferAttribute(t,a),r.setScalar(0),r.addScaledVector(wo,s.x),r.addScaledVector(Ro,s.y),r.addScaledVector(Po,s.z),r}static isFrontFacing(t,e,i,a){return Nn.subVectors(i,e),ri.subVectors(t,e),Nn.cross(ri).dot(a)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,a){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,e,i,a){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Nn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,a,s){return Pn.getInterpolation(t,this.a,this.b,this.c,e,i,a,s)}containsPoint(t){return Pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,a=this.b,s=this.c;let r,o;_a.subVectors(a,i),xa.subVectors(s,i),Eo.subVectors(t,i);const l=_a.dot(Eo),c=xa.dot(Eo);if(l<=0&&c<=0)return e.copy(i);To.subVectors(t,a);const h=_a.dot(To),d=xa.dot(To);if(h>=0&&d<=h)return e.copy(a);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(i).addScaledVector(_a,r);Ao.subVectors(t,s);const p=_a.dot(Ao),_=xa.dot(Ao);if(_>=0&&p<=_)return e.copy(s);const M=p*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(i).addScaledVector(xa,o);const m=h*_-p*d;if(m<=0&&d-h>=0&&p-_>=0)return iu.subVectors(s,a),o=(d-h)/(d-h+(p-_)),e.copy(a).addScaledVector(iu,o);const f=1/(m+M+u);return r=M*f,o=u*f,e.copy(i).addScaledVector(_a,r).addScaledVector(xa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ua{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Un):Un.fromBufferAttribute(s,r),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ys.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ys.copy(i.boundingBox)),Ys.applyMatrix4(t.matrixWorld),this.union(Ys)}const a=t.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(es),qs.subVectors(this.max,es),va.subVectors(t.a,es),Ma.subVectors(t.b,es),Sa.subVectors(t.c,es),Ci.subVectors(Ma,va),Li.subVectors(Sa,Ma),$i.subVectors(va,Sa);let e=[0,-Ci.z,Ci.y,0,-Li.z,Li.y,0,-$i.z,$i.y,Ci.z,0,-Ci.x,Li.z,0,-Li.x,$i.z,0,-$i.x,-Ci.y,Ci.x,0,-Li.y,Li.x,0,-$i.y,$i.x,0];return!Co(e,va,Ma,Sa,qs)||(e=[1,0,0,0,1,0,0,0,1],!Co(e,va,Ma,Sa,qs))?!1:(Zs.crossVectors(Ci,Li),e=[Zs.x,Zs.y,Zs.z],Co(e,va,Ma,Sa,qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const li=[new F,new F,new F,new F,new F,new F,new F,new F],Un=new F,Ys=new ua,va=new F,Ma=new F,Sa=new F,Ci=new F,Li=new F,$i=new F,es=new F,qs=new F,Zs=new F,Ji=new F;function Co(n,t,e,i,a){for(let s=0,r=n.length-3;s<=r;s+=3){Ji.fromArray(n,s);const o=a.x*Math.abs(Ji.x)+a.y*Math.abs(Ji.y)+a.z*Math.abs(Ji.z),l=t.dot(Ji),c=e.dot(Ji),h=i.dot(Ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Te=new F,js=new Ct;let rp=0;class bi extends Ki{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ed,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=t!==void 0?Kr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[t+a]=e.array[i+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)js.fromBufferAttribute(this,e),js.applyMatrix3(t),this.setXY(e,js.x,js.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=a,this}setXYZW(t,e,i,a,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=a,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ad(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):wd(t,this.array)}}class Cd extends bi{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Ld extends bi{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Fe extends bi{constructor(t,e,i){super(new Float32Array(t),e,i)}}const op=new ua,ns=new F,Lo=new F;class Us{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):op.setFromPoints(t).getCenter(i);let a=0;for(let s=0,r=t.length;s<r;s++)a=Math.max(a,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ns.subVectors(t,this.center);const e=ns.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),a=(i-this.radius)*.5;this.center.addScaledVector(ns,a/i),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ns.copy(t.center).add(Lo)),this.expandByPoint(ns.copy(t.center).sub(Lo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let lp=0;const Tn=new ae,Do=new Oe,ba=new F,gn=new ua,is=new ua,ke=new F;class Gn extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bf(t)?Ld:Cd)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ft().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,i){return Tn.makeTranslation(t,e,i),this.applyMatrix4(Tn),this}scale(t,e,i){return Tn.makeScale(t,e,i),this.applyMatrix4(Tn),this}lookAt(t){return Do.lookAt(t),Do.updateMatrix(),this.applyMatrix4(Do.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ba).negate(),this.translate(ba.x,ba.y,ba.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let a=0,s=t.length;a<s;a++){const r=t[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Fe(i,3))}else{const i=Math.min(t.length,e.count);for(let a=0;a<i;a++){const s=t[a];e.setXYZ(a,s.x,s.y,s.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ua);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,a=e.length;i<a;i++){const s=e[i];gn.setFromBufferAttribute(s),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const i=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const o=e[s];is.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(gn.min,is.min),gn.expandByPoint(ke),ke.addVectors(gn.max,is.max),gn.expandByPoint(ke)):(gn.expandByPoint(is.min),gn.expandByPoint(is.max))}gn.getCenter(i);let a=0;for(let s=0,r=t.count;s<r;s++)ke.fromBufferAttribute(t,s),a=Math.max(a,i.distanceToSquared(ke));if(e)for(let s=0,r=e.length;s<r;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ke.fromBufferAttribute(o,c),l&&(ba.fromBufferAttribute(t,c),ke.add(ba)),a=Math.max(a,i.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,a=e.normal,s=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new bi(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(i.count);for(let k=0;k<i.count;k++)o[k]=new F,l[k]=new F;const h=new F,d=new F,u=new F,p=new Ct,_=new Ct,M=new Ct,m=new F,f=new F;function S(k,L,O){c[k]=c[L]=c[O]=1,h.fromBufferAttribute(i,k),d.fromBufferAttribute(i,L),u.fromBufferAttribute(i,O),p.fromBufferAttribute(s,k),_.fromBufferAttribute(s,L),M.fromBufferAttribute(s,O),d.sub(h),u.sub(h),_.sub(p),M.sub(p);const z=1/(_.x*M.y-M.x*_.y);isFinite(z)&&(m.copy(d).multiplyScalar(M.y).addScaledVector(u,-_.y).multiplyScalar(z),f.copy(u).multiplyScalar(_.x).addScaledVector(d,-M.x).multiplyScalar(z),o[k].add(m),o[L].add(m),o[O].add(m),l[k].add(f),l[L].add(f),l[O].add(f))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let k=0,L=A.length;k<L;++k){const O=A[k],z=O.start,K=O.count;for(let C=z,W=z+K;C<W;C+=3)S(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const y=new F,w=new F,T=new F,g=new F;function b(k){T.fromBufferAttribute(a,k),g.copy(T);const L=o[k];y.copy(L),y.sub(T.multiplyScalar(T.dot(L))).normalize(),w.crossVectors(g,L);const z=w.dot(l[k])<0?-1:1;r.setXYZW(k,y.x,y.y,y.z,z)}for(let k=0,L=i.count;k<L;++k)c[k]&&b(k);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new bi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const a=new F,s=new F,r=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let u=0,p=t.count;u<p;u+=3){const _=t.getX(u+0),M=t.getX(u+1),m=t.getX(u+2);a.fromBufferAttribute(e,_),s.fromBufferAttribute(e,M),r.fromBufferAttribute(e,m),h.subVectors(r,s),d.subVectors(a,s),h.cross(d),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)a.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,s),d.subVectors(a,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let p=0,_=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*h;for(let f=0;f<h;f++)u[_++]=c[p++]}return new bi(u,h,d)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Gn,i=this.index.array,a=this.attributes;for(const o in a){const l=a[o],c=t(l,i);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],p=t(u,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const a={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(a[l]=h,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const a=t.attributes;for(const c in a){const h=a[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ed,this.updateRanges=[],this.version=0,this.uuid=ca()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let a=0,s=this.stride;a<s;a++)this.array[t+a]=e.array[i+a];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=au(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),a=new this.constructor(i,this.stride);return a.setUsage(this.usage),a}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=au(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function au(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ca()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const tn=new F;class kr{constructor(t,e,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=a,this._normalizationScale=t!==void 0?Kr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),a=this._normalize(a)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=a,this}setXYZW(t,e,i,a,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=a,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Ur("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[a+s])}return new bi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new kr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ur("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ad(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):wd(t,this.data.array)}}const Io=new F,up=new F,dp=new Ft;class hi{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,a){return this.normal.set(t,e,i),this.constant=a,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const a=Io.subVectors(i,e).cross(up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const a=t.delta(Io),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(a,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||dp.getNormalMatrix(t),a=this.coplanarPoint(Io).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let hp=0;class Za extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=ca(),this.name="",this.type="Material",this.blending=_s,this.side=ra,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rd,this.blendDst=od,this.blendEquation=La,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}const a=this[e];if(a===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(e){const s=a(t.textures),r=a(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new hi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ct().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const a=e.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ec extends Za{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ya;const as=new F,Ea=new F,Ta=new F,Aa=new Ct,ss=new Ct,Dd=new ae,$s=new F,rs=new F,Js=new F,su=new Ct,No=new Ct,ru=new Ct;class Id extends Oe{constructor(t=new ec){if(super(),this.isSprite=!0,this.type="Sprite",ya===void 0){ya=new Gn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new cp(e,5);ya.setIndex([0,1,2,0,2,3]),ya.setAttribute("position",new kr(i,3,0,!1)),ya.setAttribute("uv",new kr(i,2,3,!1))}this.geometry=ya,this.material=t,this.center=new Ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ea.setFromMatrixScale(this.matrixWorld),Dd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ta.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ea.multiplyScalar(-Ta.z);const i=this.material.rotation;let a,s;i!==0&&(s=Math.cos(i),a=Math.sin(i));const r=this.center;Qs($s.set(-.5,-.5,0),Ta,r,Ea,a,s),Qs(rs.set(.5,-.5,0),Ta,r,Ea,a,s),Qs(Js.set(.5,.5,0),Ta,r,Ea,a,s),su.set(0,0),No.set(1,0),ru.set(1,1);let o=t.ray.intersectTriangle($s,rs,Js,!1,as);if(o===null&&(Qs(rs.set(-.5,.5,0),Ta,r,Ea,a,s),No.set(0,1),o=t.ray.intersectTriangle($s,Js,rs,!1,as),o===null))return;const l=t.ray.origin.distanceTo(as);l<t.near||l>t.far||e.push({distance:l,point:as.clone(),uv:Pn.getInterpolation(as,$s,rs,Js,su,No,ru,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function Qs(n,t,e,i,a,s){Aa.subVectors(n,e).addScalar(.5).multiply(i),a!==void 0?(ss.x=s*Aa.x-a*Aa.y,ss.y=a*Aa.x+s*Aa.y):ss.copy(Aa),n.copy(t),n.x+=ss.x,n.y+=ss.y,n.applyMatrix4(Dd)}const ci=new F,Uo=new F,tr=new F,er=new F;class nc{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,a){Uo.copy(t).add(e).multiplyScalar(.5),tr.copy(e).sub(t).normalize(),er.copy(this.origin).sub(Uo);const s=t.distanceTo(e)*.5,r=-this.direction.dot(tr),o=er.dot(this.direction),l=-er.dot(tr),c=er.lengthSq(),h=Math.abs(1-r*r);let d,u,p,_;if(h>0)if(d=r*l-o,u=r*o-l,_=s*h,d>=0)if(u>=-_)if(u<=_){const M=1/h;d*=M,u*=M,p=d*(d+r*u+2*o)+u*(r*d+u+2*l)+c}else u=s,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-r*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(r*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=r>0?-s:s,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(Uo).addScaledVector(tr,u),p}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);const i=ci.dot(this.direction),a=ci.dot(ci)-i*i,s=t.radius*t.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,a,s,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,a=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,a=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,i,a,s){const r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-r.x,u=t.y-r.y,p=t.z-r.z,_=e.x-r.x,M=e.y-r.y,m=e.z-r.z,f=i.x-r.x,S=i.y-r.y,A=i.z-r.z,y=Math.abs(l),w=Math.abs(c),T=Math.abs(h);let g,b,k,L,O,z,K,C,W,P,D,N;if(y>=w&&y>=T?(k=l,z=d,W=_,N=f,l>=0?(g=c,b=h,L=u,O=p,K=M,C=m,P=S,D=A):(g=h,b=c,L=p,O=u,K=m,C=M,P=A,D=S)):w>=T?(k=c,z=u,W=M,N=S,c>=0?(g=h,b=l,L=p,O=d,K=m,C=_,P=A,D=f):(g=l,b=h,L=d,O=p,K=_,C=m,P=f,D=A)):(k=h,z=p,W=m,N=A,h>=0?(g=l,b=c,L=d,O=u,K=_,C=M,P=f,D=S):(g=c,b=l,L=u,O=d,K=M,C=_,P=S,D=f)),k===0)return null;const B=g/k,$=b/k,et=1/k,St=L-B*z,kt=O-$*z,j=K-B*W,Y=C-$*W,at=P-B*N,Tt=D-$*N,rt=at*Y-Tt*j,Nt=St*Tt-kt*at,ve=j*kt-Y*St;if(a){if(rt<0||Nt<0||ve<0)return null}else if((rt<0||Nt<0||ve<0)&&(rt>0||Nt>0||ve>0))return null;const Pt=rt+Nt+ve;if(Pt===0)return null;const se=et*(rt*z+Nt*W+ve*N);return(Pt>0?se<0:se>0)?null:this.at(se/Pt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ti extends Za{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ou=new ae,Qi=new nc,nr=new Us,lu=new F,ir=new F,ar=new F,sr=new F,ko=new F,rr=new F,cu=new F,or=new F;class Mt extends Oe{constructor(t=new Gn,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const a=e[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(a,t);const o=this.morphTargetInfluences;if(s&&o){rr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(ko.fromBufferAttribute(d,t),r?rr.addScaledVector(ko,h):rr.addScaledVector(ko.sub(e),h))}e.add(rr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),nr.copy(i.boundingSphere),nr.applyMatrix4(s),Qi.copy(t.ray).recast(t.near),!(nr.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(nr,lu)===null||Qi.origin.distanceToSquared(lu)>(t.far-t.near)**2))&&(ou.copy(s).invert(),Qi.copy(t.ray).applyMatrix4(ou),!(i.boundingBox!==null&&Qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Qi)))}_computeIntersections(t,e,i){let a;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let _=0,M=u.length;_<M;_++){const m=u[_],f=r[m.materialIndex],S=Math.max(m.start,p.start),A=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=S,w=A;y<w;y+=3){const T=o.getX(y),g=o.getX(y+1),b=o.getX(y+2);a=lr(this,f,t,i,c,h,d,T,g,b),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=m.materialIndex,e.push(a))}}else{const _=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let m=_,f=M;m<f;m+=3){const S=o.getX(m),A=o.getX(m+1),y=o.getX(m+2);a=lr(this,r,t,i,c,h,d,S,A,y),a&&(a.faceIndex=Math.floor(m/3),e.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,M=u.length;_<M;_++){const m=u[_],f=r[m.materialIndex],S=Math.max(m.start,p.start),A=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=S,w=A;y<w;y+=3){const T=y,g=y+1,b=y+2;a=lr(this,f,t,i,c,h,d,T,g,b),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=m.materialIndex,e.push(a))}}else{const _=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let m=_,f=M;m<f;m+=3){const S=m,A=m+1,y=m+2;a=lr(this,r,t,i,c,h,d,S,A,y),a&&(a.faceIndex=Math.floor(m/3),e.push(a))}}}}function fp(n,t,e,i,a,s,r,o){let l;if(t.side===ln?l=i.intersectTriangle(r,s,a,!0,o):l=i.intersectTriangle(a,s,r,t.side===ra,o),l===null)return null;or.copy(o),or.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(or);return c<e.near||c>e.far?null:{distance:c,point:or.clone(),object:n}}function lr(n,t,e,i,a,s,r,o,l,c){n.getVertexPosition(o,ir),n.getVertexPosition(l,ar),n.getVertexPosition(c,sr);const h=fp(n,t,e,i,ir,ar,sr,cu);if(h){const d=new F;Pn.getBarycoord(cu,ir,ar,sr,d),a&&(h.uv=Pn.getInterpolatedAttribute(a,o,l,c,d,new Ct)),s&&(h.uv1=Pn.getInterpolatedAttribute(s,o,l,c,d,new Ct)),r&&(h.normal=Pn.getInterpolatedAttribute(r,o,l,c,d,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new F,materialIndex:0};Pn.getNormal(ir,ar,sr,u.normal),h.face=u,h.barycoord=d}return h}class Nd extends $e{constructor(t=null,e=1,i=1,a,s,r,o,l,c=Ce,h=Ce,d,u){super(null,r,o,l,c,h,a,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class uu extends bi{constructor(t,e,i,a=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const wa=new ae,du=new ae,cr=[],hu=new ua,pp=new ae,os=new Mt,ls=new Us;class Ud extends Mt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new uu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<i;a++)this.setMatrixAt(a,pp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ua),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,wa),hu.copy(t.boundingBox).applyMatrix4(wa),this.boundingBox.union(hu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,wa),ls.copy(t.boundingSphere).applyMatrix4(wa),this.boundingSphere.union(ls)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,a=this.morphTexture.source.data.data,s=i.length+1,r=t*s+1;for(let o=0;o<i.length;o++)i[o]=a[r+o]}raycast(t,e){const i=this.matrixWorld,a=this.count;if(os.geometry=this.geometry,os.material=this.material,os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ls.copy(this.boundingSphere),ls.applyMatrix4(i),t.ray.intersectsSphere(ls)!==!1))for(let s=0;s<a;s++){this.getMatrixAt(s,wa),du.multiplyMatrices(i,wa),os.matrixWorld=du,os.raycast(t,cr);for(let r=0,o=cr.length;r<o;r++){const l=cr[r];l.instanceId=s,l.object=this,e.push(l)}cr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new uu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,a=i.length+1;this.morphTexture===null&&(this.morphTexture=new Nd(new Float32Array(a*this.count),a,this.count,Zl,Fn));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=a*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ta=new Us,mp=new Ct(.5,.5),ur=new F;class Es{constructor(t=new hi,e=new hi,i=new hi,a=new hi,s=new hi,r=new hi){this.planes=[t,e,i,a,s,r]}set(t,e,i,a,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bn,i=!1){const a=this.planes,s=t.elements,r=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],p=s[7],_=s[8],M=s[9],m=s[10],f=s[11],S=s[12],A=s[13],y=s[14],w=s[15];if(a[0].setComponents(c-r,p-h,f-_,w-S).normalize(),a[1].setComponents(c+r,p+h,f+_,w+S).normalize(),a[2].setComponents(c+o,p+d,f+M,w+A).normalize(),a[3].setComponents(c-o,p-d,f-M,w-A).normalize(),i)a[4].setComponents(l,u,m,y).normalize(),a[5].setComponents(c-l,p-u,f-m,w-y).normalize();else if(a[4].setComponents(c-l,p-u,f-m,w-y).normalize(),e===Bn)a[5].setComponents(c+l,p+u,f+m,w+y).normalize();else if(e===ys)a[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ta.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ta.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ta)}intersectsSprite(t){ta.center.set(0,0,0);const e=mp.distanceTo(t.center);return ta.radius=.7071067811865476+e,ta.applyMatrix4(t.matrixWorld),this.intersectsSphere(ta)}intersectsSphere(t){const e=this.planes,i=t.center,a=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const a=e[i];if(ur.x=a.normal.x>0?t.max.x:t.min.x,ur.y=a.normal.y>0?t.max.y:t.min.y,ur.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(ur)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const fu=new ae;class ic{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let a=0;a<e.length;a++){const s=e[a];fu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[a]===void 0&&(i[a]=new Es),i[a].setFromProjectionMatrix(fu,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let a=0;a<t._count;a++)e[a]===void 0&&(e[a]=new Es),e[a].copy(i[a]);return this._count=t._count,this}clone(){return new ic().copy(this)}}class kd extends $e{constructor(t=[],e=Ga,i,a,s,r,o,l,c,h){super(t,e,i,a,s,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qr extends $e{constructor(t,e,i,a,s,r,o,l,c){super(t,e,i,a,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wa extends $e{constructor(t,e,i=Jn,a,s,r,o=Ce,l=Ce,c,h=Vi,d=1){if(h!==Vi&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,a,s,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ql(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Od extends Wa{constructor(t,e=Jn,i=Ga,a,s,r=Ce,o=Ce,l,c=Vi){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,a,s,r,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Fd extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Dt extends Gn{constructor(t=1,e=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,p=0;_("z","y","x",-1,-1,i,e,t,r,s,0),_("z","y","x",1,-1,i,e,-t,r,s,1),_("x","z","y",1,1,t,i,e,a,r,2),_("x","z","y",1,-1,t,i,-e,a,r,3),_("x","y","z",1,-1,t,e,i,a,s,4),_("x","y","z",-1,-1,t,e,-i,a,s,5),this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(d,2));function _(M,m,f,S,A,y,w,T,g,b,k){const L=y/g,O=w/b,z=y/2,K=w/2,C=T/2,W=g+1,P=b+1;let D=0,N=0;const B=new F;for(let $=0;$<P;$++){const et=$*O-K;for(let St=0;St<W;St++){const kt=St*L-z;B[M]=kt*S,B[m]=et*A,B[f]=C,c.push(B.x,B.y,B.z),B[M]=0,B[m]=0,B[f]=T>0?1:-1,h.push(B.x,B.y,B.z),d.push(St/g),d.push(1-$/b),D+=1}}for(let $=0;$<b;$++)for(let et=0;et<g;et++){const St=u+et+W*$,kt=u+et+W*($+1),j=u+(et+1)+W*($+1),Y=u+(et+1)+W*$;l.push(St,kt,Y),l.push(kt,j,Y),N+=6}o.addGroup(p,N,k),p+=N,u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Oi extends Gn{constructor(t=1,e=1,i=1,a=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;a=Math.floor(a),s=Math.floor(s);const h=[],d=[],u=[],p=[];let _=0;const M=[],m=i/2;let f=0;S(),r===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Fe(d,3)),this.setAttribute("normal",new Fe(u,3)),this.setAttribute("uv",new Fe(p,2));function S(){const y=new F,w=new F;let T=0;const g=(e-t)/i;for(let b=0;b<=s;b++){const k=[],L=b/s,O=L*(e-t)+t;for(let z=0;z<=a;z++){const K=z/a,C=K*l+o,W=Math.sin(C),P=Math.cos(C);w.x=O*W,w.y=-L*i+m,w.z=O*P,d.push(w.x,w.y,w.z),y.set(W,g,P).normalize(),u.push(y.x,y.y,y.z),p.push(K,1-L),k.push(_++)}M.push(k)}for(let b=0;b<a;b++)for(let k=0;k<s;k++){const L=M[k][b],O=M[k+1][b],z=M[k+1][b+1],K=M[k][b+1];(t>0||k!==0)&&(h.push(L,O,K),T+=3),(e>0||k!==s-1)&&(h.push(O,z,K),T+=3)}c.addGroup(f,T,0),f+=T}function A(y){const w=_,T=new Ct,g=new F;let b=0;const k=y===!0?t:e,L=y===!0?1:-1;for(let z=1;z<=a;z++)d.push(0,m*L,0),u.push(0,L,0),p.push(.5,.5),_++;const O=_;for(let z=0;z<=a;z++){const C=z/a*l+o,W=Math.cos(C),P=Math.sin(C);g.x=k*P,g.y=m*L,g.z=k*W,d.push(g.x,g.y,g.z),u.push(0,L,0),T.x=W*.5+.5,T.y=P*.5*L+.5,p.push(T.x,T.y),_++}for(let z=0;z<a;z++){const K=w+z,C=O+z;y===!0?h.push(C,C+1,K):h.push(C+1,C,K),b+=3}c.addGroup(f,b,y===!0?1:2),f+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Or extends Oi{constructor(t=1,e=1,i=32,a=1,s=!1,r=0,o=Math.PI*2){super(0,t,e,i,a,s,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:a,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(t){return new Or(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cn extends Gn{constructor(t=1,e=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:a};const s=t/2,r=e/2,o=Math.floor(i),l=Math.floor(a),c=o+1,h=l+1,d=t/o,u=e/l,p=[],_=[],M=[],m=[];for(let f=0;f<h;f++){const S=f*u-r;for(let A=0;A<c;A++){const y=A*d-s;_.push(y,-S,0),M.push(0,0,1),m.push(A/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<o;S++){const A=S+c*f,y=S+c*(f+1),w=S+1+c*(f+1),T=S+1+c*f;p.push(A,y,T),p.push(y,w,T)}this.setIndex(p),this.setAttribute("position",new Fe(_,3)),this.setAttribute("normal",new Fe(M,3)),this.setAttribute("uv",new Fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cn(t.width,t.height,t.widthSegments,t.heightSegments)}}class ac extends Gn{constructor(t=.5,e=1,i=32,a=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:a,thetaStart:s,thetaLength:r},i=Math.max(3,i),a=Math.max(1,a);const o=[],l=[],c=[],h=[];let d=t;const u=(e-t)/a,p=new F,_=new Ct;for(let M=0;M<=a;M++){for(let m=0;m<=i;m++){const f=s+m/i*r;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,h.push(_.x,_.y)}d+=u}for(let M=0;M<a;M++){const m=M*(i+1);for(let f=0;f<i;f++){const S=f+m,A=S,y=S+i+1,w=S+i+2,T=S+1;o.push(A,y,T),o.push(y,w,T)}}this.setIndex(o),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ac(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class sc extends Gn{constructor(t=1,e=32,i=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const h=[],d=new F,u=new F,p=[],_=[],M=[],m=[];for(let f=0;f<=i;f++){const S=[],A=f/i,y=r+A*o,w=t*Math.cos(y),T=Math.sqrt(t*t-w*w);let g=0;f===0&&r===0?g=.5/e:f===i&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){const k=b/e,L=a+k*s;d.x=-T*Math.cos(L),d.y=w,d.z=T*Math.sin(L),_.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),m.push(k+g,1-A),S.push(c++)}h.push(S)}for(let f=0;f<i;f++)for(let S=0;S<e;S++){const A=h[f][S+1],y=h[f][S],w=h[f+1][S],T=h[f+1][S+1];(f!==0||r>0)&&p.push(A,y,T),(f!==i-1||l<Math.PI)&&p.push(y,w,T)}this.setIndex(p),this.setAttribute("position",new Fe(_,3)),this.setAttribute("normal",new Fe(M,3)),this.setAttribute("uv",new Fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function Xa(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const a=n[e][i];if(pu(a))a.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=a.clone();else if(Array.isArray(a))if(pu(a[0])){const s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();t[e][i]=s}else t[e][i]=a.slice();else t[e][i]=a}}return t}function en(n){const t={};for(let e=0;e<n.length;e++){const i=Xa(n[e]);for(const a in i)t[a]=i[a]}return t}function pu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function gp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bd(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const _p={clone:Xa,merge:en};var xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wi extends Za{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xp,this.fragmentShader=vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xa(t.uniforms),this.uniformsGroups=gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?e.uniforms[a]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[a]={type:"m4",value:r.toArray()}:e.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const a=t.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=e[a.value]||null;break;case"c":this.uniforms[i].value=new Bt().setHex(a.value);break;case"v2":this.uniforms[i].value=new Ct().fromArray(a.value);break;case"v3":this.uniforms[i].value=new F().fromArray(a.value);break;case"v4":this.uniforms[i].value=new xe().fromArray(a.value);break;case"m3":this.uniforms[i].value=new Ft().fromArray(a.value);break;case"m4":this.uniforms[i].value=new ae().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Mp extends Wi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Vt extends Za{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=Wl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Sp extends Za{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class bp extends Za{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class rc extends Oe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class yp extends rc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Oo=new ae,mu=new F,gu=new F;class Ep{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(mu),gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,a){Oo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Oo,t.coordinateSystem,t.reversedDepth);const s=this._frameExtents,r=a?a.z/s.x:1,o=a?a.w/s.y:1,l=a?a.x/s.x:0,c=a?a.y/s.y:0;t.coordinateSystem===ys||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Oo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const dr=new F,hr=new yi,Wn=new F;class zd extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(dr,hr,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dr,hr,Wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(dr,hr,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dr,hr,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Di=new F,_u=new Ct,xu=new Ct;class kn extends zd{constructor(t=50,e=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Dl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dl*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,_u,xu),e.subVectors(xu,_u)}setViewOffset(t,e,i,a,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Tr*.5*this.fov)/this.zoom,i=2*e,a=this.aspect*i,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,e-=r.offsetY*i/c,a*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Hd extends zd{constructor(t=-1,e=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=i-t,r=i+t,o=a+e,l=a-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Tp extends Ep{constructor(){super(new Hd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ap extends rc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Tp}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class wp extends rc{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const Ra=-90,Pa=1;class Il extends Oe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new kn(Ra,Pa,t,e);a.layers=this.layers,this.add(a);const s=new kn(Ra,Pa,t,e);s.layers=this.layers,this.add(s);const r=new kn(Ra,Pa,t,e);r.layers=this.layers,this.add(r);const o=new kn(Ra,Pa,t,e);o.layers=this.layers,this.add(o);const l=new kn(Ra,Pa,t,e);l.layers=this.layers,this.add(l);const c=new kn(Ra,Pa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,a,s,r,o,l]=e;for(const c of e)this.remove(c);if(t===Bn)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ys)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,a),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,a),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,a),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,a),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,a),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=M,t.setRenderTarget(i,5,a),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Rp extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const vu=new ae;class Pp{constructor(t,e,i=0,a=1/0){this.ray=new nc(t,e),this.near=i,this.far=a,this.camera=null,this.layers=new tc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vu),this}intersectObject(t,e=!0,i=[]){return Nl(t,this,i,e),i.sort(Mu),i}intersectObjects(t,e=!0,i=[]){for(let a=0,s=t.length;a<s;a++)Nl(t[a],this,i,e);return i.sort(Mu),i}}function Mu(n,t){return n.distance-t.distance}function Nl(n,t,e,i){let a=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(a=!1),a===!0&&i===!0){const s=n.children;for(let r=0,o=s.length;r<o;r++)Nl(s[r],t,e,!0)}}class Cp{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ut("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}class Su{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Lp extends Ki{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function bu(n,t,e,i){const a=Dp(i);switch(e){case vd:return n*t;case Zl:return n*t/a.components*a.byteLength;case jl:return n*t/a.components*a.byteLength;case oa:return n*t*2/a.components*a.byteLength;case $l:return n*t*2/a.components*a.byteLength;case Md:return n*t*3/a.components*a.byteLength;case jn:return n*t*4/a.components*a.byteLength;case Jl:return n*t*4/a.components*a.byteLength;case Mr:case Sr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case br:case yr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nl:case al:return Math.max(n,16)*Math.max(t,8)/4;case el:case il:return Math.max(n,8)*Math.max(t,8)/2;case sl:case rl:case ll:case cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ol:case Cr:case ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case fl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ml:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case _l:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case vl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case bl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case yl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Tl:case Al:case wl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Rl:case Pl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Lr:case Cl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dp(n){switch(n){case _n:case md:return{byteLength:1,components:1};case bs:case gd:case Qn:return{byteLength:2,components:1};case Yl:case ql:return{byteLength:2,components:4};case Jn:case Kl:case Fn:return{byteLength:4,components:1};case _d:case xd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vl}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vl);function Gd(){let n=null,t=!1,e=null,i=null;function a(s,r){i=n.requestAnimationFrame(a),e(s,r)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(a),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Ip(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<d.length;p++){const _=d[u],M=d[p];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++u,d[u]=M)}d.length=u+1;for(let p=0,_=d.length;p<_;p++){const M=d[p];n.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:a,remove:s,update:r}}var Np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Up=`#ifdef USE_ALPHAHASH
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
#endif`,kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zp=`#ifdef USE_AOMAP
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
#endif`,Hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gp=`#ifdef USE_BATCHING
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
#endif`,Vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yp=`#ifdef USE_IRIDESCENCE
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
#endif`,qp=`#ifdef USE_BUMPMAP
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,im=`#define PI 3.141592653589793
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
} // validated`,am=`vec3 transformedNormal = objectNormal;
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
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mm=`#ifdef USE_GRADIENTMAP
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
}`,Sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Em=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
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
#endif`,Lm=`uniform sampler2D dfgLUT;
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
}`,Dm=`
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Um=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vm=`#if defined( USE_POINTS_UV )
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
#endif`,Wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ym=`#if defined( USE_MORPHCOLORS )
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
#endif`,qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`#ifdef USE_MORPHTARGETS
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
#endif`,jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,n0=`#ifdef USE_NORMALMAP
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
#endif`,i0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x0=`float getShadowMask() {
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
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,S0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const I0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N0=`uniform sampler2D t2D;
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`uniform float backgroundBlurriness;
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`#include <common>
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
}`,z0=`#if DEPTH_PACKING == 3200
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
}`,H0=`#define DISTANCE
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
}`,G0=`#define DISTANCE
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`uniform float scale;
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
}`,K0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,q0=`uniform vec3 diffuse;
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
}`,Z0=`#define LAMBERT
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
}`,j0=`#define LAMBERT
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
}`,$0=`#define MATCAP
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
}`,J0=`#define MATCAP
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
}`,Q0=`#define NORMAL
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
}`,tg=`#define NORMAL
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
}`,eg=`#define PHONG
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
}`,ng=`#define PHONG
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
}`,ig=`#define STANDARD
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
}`,ag=`#define STANDARD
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
}`,sg=`#define TOON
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
}`,rg=`#define TOON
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
}`,og=`uniform float size;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,ug=`uniform vec3 color;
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
}`,dg=`uniform float rotation;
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
}`,hg=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Np,alphahash_pars_fragment:Up,alphamap_fragment:kp,alphamap_pars_fragment:Op,alphatest_fragment:Fp,alphatest_pars_fragment:Bp,aomap_fragment:zp,aomap_pars_fragment:Hp,batching_pars_vertex:Gp,batching_vertex:Vp,begin_vertex:Wp,beginnormal_vertex:Xp,bsdfs:Kp,iridescence_fragment:Yp,bumpmap_pars_fragment:qp,clipping_planes_fragment:Zp,clipping_planes_pars_fragment:jp,clipping_planes_pars_vertex:$p,clipping_planes_vertex:Jp,color_fragment:Qp,color_pars_fragment:tm,color_pars_vertex:em,color_vertex:nm,common:im,defaultnormal_vertex:am,displacementmap_pars_vertex:sm,displacementmap_vertex:rm,emissivemap_fragment:om,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:um,envmap_fragment:dm,envmap_common_pars_fragment:hm,envmap_pars_fragment:fm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:Tm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:_m,fog_fragment:xm,fog_pars_fragment:vm,gradientmap_pars_fragment:Mm,lightmap_pars_fragment:Sm,lights_lambert_fragment:bm,lights_lambert_pars_fragment:ym,lights_pars_begin:Em,lights_toon_fragment:Am,lights_toon_pars_fragment:wm,lights_phong_fragment:Rm,lights_phong_pars_fragment:Pm,lights_physical_fragment:Cm,lights_physical_pars_fragment:Lm,lights_fragment_begin:Dm,lights_fragment_maps:Im,lights_fragment_end:Nm,lightprobes_pars_fragment:Um,logdepthbuf_fragment:km,logdepthbuf_pars_fragment:Om,logdepthbuf_pars_vertex:Fm,logdepthbuf_vertex:Bm,map_fragment:zm,map_pars_fragment:Hm,map_particle_fragment:Gm,map_particle_pars_fragment:Vm,metalnessmap_fragment:Wm,metalnessmap_pars_fragment:Xm,morphinstance_vertex:Km,morphcolor_vertex:Ym,morphnormal_vertex:qm,morphtarget_pars_vertex:Zm,morphtarget_vertex:jm,normal_fragment_begin:$m,normal_fragment_maps:Jm,normal_pars_fragment:Qm,normal_pars_vertex:t0,normal_vertex:e0,normalmap_pars_fragment:n0,clearcoat_normal_fragment_begin:i0,clearcoat_normal_fragment_maps:a0,clearcoat_pars_fragment:s0,iridescence_pars_fragment:r0,opaque_fragment:o0,packing:l0,premultiplied_alpha_fragment:c0,project_vertex:u0,dithering_fragment:d0,dithering_pars_fragment:h0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:p0,shadowmap_pars_fragment:m0,shadowmap_pars_vertex:g0,shadowmap_vertex:_0,shadowmask_pars_fragment:x0,skinbase_vertex:v0,skinning_pars_vertex:M0,skinning_vertex:S0,skinnormal_vertex:b0,specularmap_fragment:y0,specularmap_pars_fragment:E0,tonemapping_fragment:T0,tonemapping_pars_fragment:A0,transmission_fragment:w0,transmission_pars_fragment:R0,uv_pars_fragment:P0,uv_pars_vertex:C0,uv_vertex:L0,worldpos_vertex:D0,background_vert:I0,background_frag:N0,backgroundCube_vert:U0,backgroundCube_frag:k0,cube_vert:O0,cube_frag:F0,depth_vert:B0,depth_frag:z0,distance_vert:H0,distance_frag:G0,equirect_vert:V0,equirect_frag:W0,linedashed_vert:X0,linedashed_frag:K0,meshbasic_vert:Y0,meshbasic_frag:q0,meshlambert_vert:Z0,meshlambert_frag:j0,meshmatcap_vert:$0,meshmatcap_frag:J0,meshnormal_vert:Q0,meshnormal_frag:tg,meshphong_vert:eg,meshphong_frag:ng,meshphysical_vert:ig,meshphysical_frag:ag,meshtoon_vert:sg,meshtoon_frag:rg,points_vert:og,points_frag:lg,shadow_vert:cg,shadow_frag:ug,sprite_vert:dg,sprite_frag:hg},xt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Kn={basic:{uniforms:en([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:en([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:en([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:en([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:en([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:en([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:en([xt.points,xt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:en([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:en([xt.common,xt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:en([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:en([xt.sprite,xt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:en([xt.common,xt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:en([xt.lights,xt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Kn.physical={uniforms:en([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const fr={r:0,b:0,g:0},fg=new ae,Vd=new Ft;Vd.set(-1,0,0,0,1,0,0,0,1);function pg(n,t,e,i,a,s){const r=new Bt(0);let o=a===!0?0:1,l,c,h=null,d=0,u=null;function p(S){let A=S.isScene===!0?S.background:null;if(A&&A.isTexture){const y=S.backgroundBlurriness>0;A=t.get(A,y)}return A}function _(S){let A=!1;const y=p(S);y===null?m(r,o):y&&y.isColor&&(m(y,1),A=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(n.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(S,A){const y=p(A);y&&y.isCubeTexture?(c===void 0&&(c=new Mt(new Dt(1,1,1),new Wi({name:"BackgroundCubeMaterial",uniforms:Xa(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(A.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vd),c.material.toneMapped=Jt.getTransfer(y.colorSpace)!==oe,(h!==y||d!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Mt(new cn(2,2),new Wi({name:"BackgroundMaterial",uniforms:Xa(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:ra,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(y.colorSpace)!==oe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,A){S.getRGB(fr,Bd(n)),e.buffers.color.setClear(fr.r,fr.g,fr.b,A,s)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(S,A=1){r.set(S),o=A,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(r,o)},render:_,addToRenderList:M,dispose:f}}function mg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=u(null);let s=a,r=!1;function o(O,z,K,C,W){let P=!1;const D=d(O,C,K,z);s!==D&&(s=D,c(s.object)),P=p(O,C,K,W),P&&_(O,C,K,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(P||r)&&(r=!1,y(O,z,K,C),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function h(O){return n.deleteVertexArray(O)}function d(O,z,K,C){const W=C.wireframe===!0;let P=i[z.id];P===void 0&&(P={},i[z.id]=P);const D=O.isInstancedMesh===!0?O.id:0;let N=P[D];N===void 0&&(N={},P[D]=N);let B=N[K.id];B===void 0&&(B={},N[K.id]=B);let $=B[W];return $===void 0&&($=u(l()),B[W]=$),$}function u(O){const z=[],K=[],C=[];for(let W=0;W<e;W++)z[W]=0,K[W]=0,C[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:K,attributeDivisors:C,object:O,attributes:{},index:null}}function p(O,z,K,C){const W=s.attributes,P=z.attributes;let D=0;const N=K.getAttributes();for(const B in N)if(N[B].location>=0){const et=W[B];let St=P[B];if(St===void 0&&(B==="instanceMatrix"&&O.instanceMatrix&&(St=O.instanceMatrix),B==="instanceColor"&&O.instanceColor&&(St=O.instanceColor)),et===void 0||et.attribute!==St||St&&et.data!==St.data)return!0;D++}return s.attributesNum!==D||s.index!==C}function _(O,z,K,C){const W={},P=z.attributes;let D=0;const N=K.getAttributes();for(const B in N)if(N[B].location>=0){let et=P[B];et===void 0&&(B==="instanceMatrix"&&O.instanceMatrix&&(et=O.instanceMatrix),B==="instanceColor"&&O.instanceColor&&(et=O.instanceColor));const St={};St.attribute=et,et&&et.data&&(St.data=et.data),W[B]=St,D++}s.attributes=W,s.attributesNum=D,s.index=C}function M(){const O=s.newAttributes;for(let z=0,K=O.length;z<K;z++)O[z]=0}function m(O){f(O,0)}function f(O,z){const K=s.newAttributes,C=s.enabledAttributes,W=s.attributeDivisors;K[O]=1,C[O]===0&&(n.enableVertexAttribArray(O),C[O]=1),W[O]!==z&&(n.vertexAttribDivisor(O,z),W[O]=z)}function S(){const O=s.newAttributes,z=s.enabledAttributes;for(let K=0,C=z.length;K<C;K++)z[K]!==O[K]&&(n.disableVertexAttribArray(K),z[K]=0)}function A(O,z,K,C,W,P,D){D===!0?n.vertexAttribIPointer(O,z,K,W,P):n.vertexAttribPointer(O,z,K,C,W,P)}function y(O,z,K,C){M();const W=C.attributes,P=K.getAttributes(),D=z.defaultAttributeValues;for(const N in P){const B=P[N];if(B.location>=0){let $=W[N];if($===void 0&&(N==="instanceMatrix"&&O.instanceMatrix&&($=O.instanceMatrix),N==="instanceColor"&&O.instanceColor&&($=O.instanceColor)),$!==void 0){const et=$.normalized,St=$.itemSize,kt=t.get($);if(kt===void 0)continue;const j=kt.buffer,Y=kt.type,at=kt.bytesPerElement,Tt=Y===n.INT||Y===n.UNSIGNED_INT||$.gpuType===Kl;if($.isInterleavedBufferAttribute){const rt=$.data,Nt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,ve=$.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let Pt=0;Pt<B.locationSize;Pt++)f(B.location+Pt,rt.meshPerAttribute);O.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Pt=0;Pt<B.locationSize;Pt++)m(B.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Pt=0;Pt<B.locationSize;Pt++)A(B.location+Pt,St/B.locationSize,Y,et,Nt*at,(ve+St/B.locationSize*Pt)*at,Tt)}else{if($.isInstancedBufferAttribute){for(let rt=0;rt<B.locationSize;rt++)f(B.location+rt,$.meshPerAttribute);O.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let rt=0;rt<B.locationSize;rt++)m(B.location+rt);n.bindBuffer(n.ARRAY_BUFFER,j);for(let rt=0;rt<B.locationSize;rt++)A(B.location+rt,St/B.locationSize,Y,et,St*at,St/B.locationSize*rt*at,Tt)}}else if(D!==void 0){const et=D[N];if(et!==void 0)switch(et.length){case 2:n.vertexAttrib2fv(B.location,et);break;case 3:n.vertexAttrib3fv(B.location,et);break;case 4:n.vertexAttrib4fv(B.location,et);break;default:n.vertexAttrib1fv(B.location,et)}}}}S()}function w(){k();for(const O in i){const z=i[O];for(const K in z){const C=z[K];for(const W in C){const P=C[W];for(const D in P)h(P[D].object),delete P[D];delete C[W]}}delete i[O]}}function T(O){if(i[O.id]===void 0)return;const z=i[O.id];for(const K in z){const C=z[K];for(const W in C){const P=C[W];for(const D in P)h(P[D].object),delete P[D];delete C[W]}}delete i[O.id]}function g(O){for(const z in i){const K=i[z];for(const C in K){const W=K[C];if(W[O.id]===void 0)continue;const P=W[O.id];for(const D in P)h(P[D].object),delete P[D];delete W[O.id]}}}function b(O){for(const z in i){const K=i[z],C=O.isInstancedMesh===!0?O.id:0,W=K[C];if(W!==void 0){for(const P in W){const D=W[P];for(const N in D)h(D[N].object),delete D[N];delete W[P]}delete K[C],Object.keys(K).length===0&&delete i[z]}}}function k(){L(),r=!0,s!==a&&(s=a,c(s.object))}function L(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:k,resetDefaultState:L,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:m,disableUnusedAttributes:S}}function gg(n,t,e){let i;function a(l){i=l}function s(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function r(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,i,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function _g(n,t,e,i){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){const g=t.get("EXT_texture_filter_anisotropic");a=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(g){return!(g!==jn&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const b=g===Qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==_n&&g!==Fn&&!b&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:y,maxSamples:w,samples:T}}function xg(n){const t=this;let e=null,i=0,a=!1,s=!1;const r=new hi,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||i!==0||a;return a=u,i=d.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){const _=d.clippingPlanes,M=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!a||_===null||_.length===0||s&&!m)s?h(null):c();else{const S=s?0:i,A=S*4;let y=f.clippingState||null;l.value=y,y=h(_,u,A,p);for(let w=0;w!==A;++w)y[w]=e[w];f.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,p,_){const M=d!==null?d.length:0;let m=null;if(M!==0){if(m=l.value,_!==!0||m===null){const f=p+M*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<f)&&(m=new Float32Array(f));for(let A=0,y=p;A!==M;++A,y+=4)r.copy(d[A]).applyMatrix4(S,o),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}class oc extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},a=[i,i,i,i,i,i];this.texture=new kd(a),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Dt(5,5,5),s=new Wi({name:"CubemapFromEquirect",uniforms:Xa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Fa});s.uniforms.tEquirect.value=e;const r=new Mt(a,s),o=e.minFilter;return e.minFilter===Fi&&(e.minFilter=pn),new Il(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,a=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,a);t.setRenderTarget(s)}}const yu=256,vg=3,Mg=20,Wd=256,Xd=16,Sg=3,bg=new F,yg=new Bt;class Fr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Il(1,10,null),this._boxMesh=new Mt(new Dt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,a=100,s={}){const{size:r=256,position:o=bg}=s,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,_=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(yg));const m=new Il(i,a,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=_,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yu,Wf(t))}_fromTexture(t,e){t.mapping===Ga||t.mapping===Ss?this._setSize(t.image.length===0?yu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Eu(t,!1,!1),i=Math.log2(t)-vg;for(let a=0;a<=i;a++)e.texture.mipmaps.push({width:t>>a,height:t>>a});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Eu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const a=this._boxMesh,s=this._cubeCamera;a.material=i,s.renderTarget=t,s.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,a),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ga||t.mapping===Ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Eg(),this._integrationMaterial=Tg());const e=this._cubeSize,i=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Xd);for(let r=0;r<=i;r++){const o=Fr.lodToRoughness(r,i);if(r>i-Sg)s.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Wd*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ag());const i=this._blurMaterial,a=i.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._renderCube(t,0,i),a.envMap.value=t.texture,this._renderCube(s,0,i)}}function Eu(n,t,e){return new oc(n,{minFilter:Fi,generateMipmaps:t,type:Qn,colorSpace:Dr,depthBuffer:e})}function ks(n,t,e){return new Wi({name:n,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:ln,blending:Fa,depthTest:!1,depthWrite:!1})}function Eg(){return ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wd}u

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
	`)}function Tg(){return ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xd}},`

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
	`)}function Ag(){return ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mg}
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
	`)}function Tu(){return ks("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Au(){return ks("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function wg(n){let t=new WeakMap,e=new WeakMap,i=null;function a(u,p=!1){return u==null?null:p?r(u):s(u)}function s(u){if(u&&u.isTexture){const p=u.mapping;if(p===uo||p===ho)if(t.has(u)){const _=t.get(u).texture;return o(_,u.mapping)}else{const _=u.image;if(_&&_.height>0){const M=new oc(_.height);return M.fromEquirectangularTexture(n,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const p=u.mapping,_=p===uo||p===ho,M=p===Ga||p===Ss;if(_||M){let m=e.get(u);const f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return i===null&&(i=new Fr(n)),m=_?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{const S=u.image;return _&&S&&S.height>0||M&&S&&l(S)?(i===null&&(i=new Fr(n)),m=_?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===uo?u.mapping=Ga:p===ho&&(u.mapping=Ss),u}function l(u){let p=0;const _=6;for(let M=0;M<_;M++)u[M]!==void 0&&p++;return p===_}function c(u){const p=u.target;p.removeEventListener("dispose",c);const _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function h(u){const p=u.target;p.removeEventListener("dispose",h);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:d}}function Rg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const a=n.getExtension(i);return t[i]=a,a}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const a=e(i);return a===null&&Er("WebGLRenderer: "+i+" extension not supported."),a}}}function Pg(n,t,e,i){const a={},s=new WeakMap,r=new FinalizationRegistry(_=>delete a[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(const m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete a[_.id],r.unregister(_);const M=s.get(_);M&&(t.remove(M),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,M){return a[M.id]!==void 0||(M.addEventListener("dispose",o),a[M.id]=new WeakRef(M),r.register(M,M.id,M),e.memory.geometries++),M}function h(_){const M=_.attributes;for(const m in M)t.update(M[m],n.ARRAY_BUFFER)}function d(_){const M=_.index,m=_.attributes.position;let f=0;if(m===void 0)return;const S=M!==null?M.array.length:m.array.length/3-1,A=m.count>=65535?Ld:Cd,y=new A(Math.ceil(S/3)*6,1),w=y.array;if(M!==null){const g=M.array;f=M.version;for(let b=0,k=0;b<S;b+=3){const L=g[b+0],O=g[b+1],z=g[b+2];w[k++]=L,w[k++]=O,w[k++]=O,w[k++]=z,w[k++]=z,w[k++]=L}}else{f=m.version;for(let g=0,b=0;g<S;g+=3){const k=g+0,L=g+1,O=g+2;w[b++]=k,w[b++]=L,w[b++]=L,w[b++]=O,w[b++]=O,w[b++]=k}}y.version=f;const T=s.get(_);T&&t.remove(T),s.set(_,y)}function u(_){const M=s.get(_);if(M){const m=_.index;m!==null&&M.version<m.version&&d(_)}else d(_);return s.get(_)}function p(){for(const _ in a){const M=a[_].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Cg(n,t,e){let i;function a(d){i=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function l(d,u){n.drawElements(i,u,s,d*r),e.update(u,i,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,s,d*r,p),e.update(u,i,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,p);let M=0;for(let m=0;m<p;m++)M+=u[m];e.update(M,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Lg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:ee("WebGLInfo: Unknown draw mode:",r);break}}function a(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:a,update:i}}function Dg(n,t,e){const i=new WeakMap,a=new xe;function s(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let k=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",k)};u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let A=0;p===!0&&(A=1),_===!0&&(A=2),M===!0&&(A=3);let y=o.attributes.position.count*A,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const T=new Float32Array(y*w*4*d),g=new Rd(T,y,w,d);g.type=Fn,g.needsUpdate=!0;const b=A*4;for(let L=0;L<d;L++){const O=m[L],z=f[L],K=S[L],C=y*w*4*L;for(let W=0;W<O.count;W++){const P=W*b;p===!0&&(a.fromBufferAttribute(O,W),T[C+P+0]=a.x,T[C+P+1]=a.y,T[C+P+2]=a.z,T[C+P+3]=0),_===!0&&(a.fromBufferAttribute(z,W),T[C+P+4]=a.x,T[C+P+5]=a.y,T[C+P+6]=a.z,T[C+P+7]=0),M===!0&&(a.fromBufferAttribute(K,W),T[C+P+8]=a.x,T[C+P+9]=a.y,T[C+P+10]=a.z,T[C+P+11]=K.itemSize===4?a.w:1)}}u={count:d,texture:g,size:new Ct(y,w)},i.set(o,u),o.addEventListener("dispose",k)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];const _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function Ig(n,t,e,i,a){let s=new WeakMap;function r(c){const h=a.render.frame,d=c.geometry,u=t.get(c,d);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return u}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const Ng={[ld]:"LINEAR_TONE_MAPPING",[cd]:"REINHARD_TONE_MAPPING",[ud]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[hd]:"AGX_TONE_MAPPING",[fd]:"NEUTRAL_TONE_MAPPING",[dd]:"CUSTOM_TONE_MAPPING"};function Ug(n,t,e,i,a,s){const r=new $n(t,e,{type:n,depthBuffer:a,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Gn;h.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Fe([0,2,0,0,2,0],2));const d=new Mp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Mt(h,d),p=new Hd(-1,1,1,-1,0,1);let _=null,M=null,m=!1,f,S=null,A=[],y=!1;this.setSize=function(w,T){r.setSize(w,T),o!==null&&o.setSize(w,T),l!==null&&l.setSize(w,T);for(let g=0;g<A.length;g++){const b=A[g];b.setSize&&b.setSize(w,T)}},this.setEffects=function(w){A=w,y=A.length>0&&A[0].isRenderPass===!0;const T=r.width,g=r.height;A.length>0&&o===null&&(o=new $n(T,g,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new $n(T,g,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));const b=a===!0&&A.some(k=>k.needsDepthTexture===!0);b!==(r.depthTexture!==null)&&(b===!0&&c===null&&(c=new Wa(T,g),s===!0&&(c.format=Bi,c.type=Va)),r.dispose(),r.depthTexture=b?c:null,r.resolveDepthBuffer=b,r.storeMultisampledDepthBuffer=b);for(let k=0;k<A.length;k++){const L=A[k];L.setSize&&L.setSize(T,g),b&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(w,T){if(m||w.toneMapping===Mi&&A.length===0)return!1;if(S=T,T!==null){const g=T.width,b=T.height;(r.width!==g||r.height!==b)&&this.setSize(g,b)}return y===!1&&w.setRenderTarget(r),f=w.toneMapping,w.toneMapping=Mi,!0},this.hasRenderPass=function(){return y},this.end=function(w,T){w.toneMapping=f,m=!0;let g=r,b=o;for(let k=0;k<A.length;k++){const L=A[k];L.enabled!==!1&&(L.render(w,b,g,T),L.needsSwap!==!1&&(g=b,b=b===o?l:o))}if(_!==w.outputColorSpace||M!==w.toneMapping){_=w.outputColorSpace,M=w.toneMapping,d.defines={},Jt.getTransfer(_)===oe&&(d.defines.SRGB_TRANSFER="");const k=Ng[M];k&&(d.defines[k]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,w.setRenderTarget(S),w.render(u,p),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const Kd=new $e,Yd=new Wa(1,1),qd=new Od(1),Zd=new Rd,jd=new $f,$d=new kd,wu=[],Ru=[],Pu=new Float32Array(16),Cu=new Float32Array(9),Lu=new Float32Array(4);function ja(n,t,e){const i=n[0];if(i<=0||i>0)return n;const a=t*e;let s=wu[a];if(s===void 0&&(s=new Float32Array(a),wu[a]=s),t!==0){i.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,n[r].toArray(s,o)}return s}function Le(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function De(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Zr(n,t){let e=Ru[t];e===void 0&&(e=new Int32Array(t),Ru[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function kg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Og(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2fv(this.addr,t),De(e,t)}}function Fg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;n.uniform3fv(this.addr,t),De(e,t)}}function Bg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4fv(this.addr,t),De(e,t)}}function zg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Lu.set(i),n.uniformMatrix2fv(this.addr,!1,Lu),De(e,i)}}function Hg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Cu.set(i),n.uniformMatrix3fv(this.addr,!1,Cu),De(e,i)}}function Gg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Pu.set(i),n.uniformMatrix4fv(this.addr,!1,Pu),De(e,i)}}function Vg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Wg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2iv(this.addr,t),De(e,t)}}function Xg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3iv(this.addr,t),De(e,t)}}function Kg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4iv(this.addr,t),De(e,t)}}function Yg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function qg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2uiv(this.addr,t),De(e,t)}}function Zg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3uiv(this.addr,t),De(e,t)}}function jg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4uiv(this.addr,t),De(e,t)}}function jr(n){return n.version===0&&(n.compareFunction=yd,n.needsUpdate=!0),n}function $g(n,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_2D_SHADOW?s=jr(Yd):s=Kd,e.setTexture2D(t||s,a)}function Jg(n,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),e.setTexture3D(t||jd,a)}function Qg(n,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=jr(qd):s=$d,e.setTextureCube(t||s,a)}function t_(n,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),e.setTexture2DArray(t||Zd,a)}function e_(n){switch(n){case 5126:return kg;case 35664:return Og;case 35665:return Fg;case 35666:return Bg;case 35674:return zg;case 35675:return Hg;case 35676:return Gg;case 5124:case 35670:return Vg;case 35667:case 35671:return Wg;case 35668:case 35672:return Xg;case 35669:case 35673:return Kg;case 5125:return Yg;case 36294:return qg;case 36295:return Zg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return t_}}function n_(n,t){n.uniform1fv(this.addr,t)}function i_(n,t){const e=ja(t,this.size,2);n.uniform2fv(this.addr,e)}function a_(n,t){const e=ja(t,this.size,3);n.uniform3fv(this.addr,e)}function s_(n,t){const e=ja(t,this.size,4);n.uniform4fv(this.addr,e)}function r_(n,t){const e=ja(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function o_(n,t){const e=ja(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function l_(n,t){const e=ja(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function c_(n,t){n.uniform1iv(this.addr,t)}function u_(n,t){n.uniform2iv(this.addr,t)}function d_(n,t){n.uniform3iv(this.addr,t)}function h_(n,t){n.uniform4iv(this.addr,t)}function f_(n,t){n.uniform1uiv(this.addr,t)}function p_(n,t){n.uniform2uiv(this.addr,t)}function m_(n,t){n.uniform3uiv(this.addr,t)}function g_(n,t){n.uniform4uiv(this.addr,t)}function __(n,t,e){const i=this.cache,a=t.length,s=Zr(e,a);Le(i,s)||(n.uniform1iv(this.addr,s),De(i,s));let r;this.type===n.SAMPLER_2D_SHADOW?r=jr(Yd):r=Kd;for(let o=0;o!==a;++o)e.setTexture2D(t[o]||r,s[o])}function x_(n,t,e){const i=this.cache,a=t.length,s=Zr(e,a);Le(i,s)||(n.uniform1iv(this.addr,s),De(i,s));for(let r=0;r!==a;++r)e.setTexture3D(t[r]||jd,s[r])}function v_(n,t,e){const i=this.cache,a=t.length,s=Zr(e,a);Le(i,s)||(n.uniform1iv(this.addr,s),De(i,s));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=jr(qd):r=$d;for(let o=0;o!==a;++o)e.setTextureCube(t[o]||r,s[o])}function M_(n,t,e){const i=this.cache,a=t.length,s=Zr(e,a);Le(i,s)||(n.uniform1iv(this.addr,s),De(i,s));for(let r=0;r!==a;++r)e.setTexture2DArray(t[r]||Zd,s[r])}function S_(n){switch(n){case 5126:return n_;case 35664:return i_;case 35665:return a_;case 35666:return s_;case 35674:return r_;case 35675:return o_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return u_;case 35668:case 35672:return d_;case 35669:case 35673:return h_;case 5125:return f_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return M_}}class b_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=e_(e.type)}}class y_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S_(e.type)}}class E_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(t,e[o.id],i)}}}const Fo=/(\w+)(\])?(\[|\.)?/g;function Du(n,t){n.seq.push(t),n.map[t.id]=t}function T_(n,t,e){const i=n.name,a=i.length;for(Fo.lastIndex=0;;){const s=Fo.exec(i),r=Fo.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){Du(e,c===void 0?new b_(o,n,t):new y_(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new E_(o),Du(e,d)),e=d}}}class Ar{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);T_(o,l,this)}const a=[],s=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(t,e,i,a){const s=this.map[e];s!==void 0&&s.setValue(t,i,a)}setOptional(t,e,i){const a=e[i];a!==void 0&&this.setValue(t,i,a)}static upload(t,e,i,a){for(let s=0,r=e.length;s!==r;++s){const o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,a)}}static seqWithValue(t,e){const i=[];for(let a=0,s=t.length;a!==s;++a){const r=t[a];r.id in e&&i.push(r)}return i}}function Iu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const A_=37297;let w_=0;function R_(n,t){const e=n.split(`
`),i=[],a=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=a;r<s;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const Nu=new Ft;function P_(n){Jt._getMatrix(Nu,Jt.workingColorSpace,n);const t=`mat3( ${Nu.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(n)){case Ir:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Uu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+R_(n.getShaderSource(t),o)}else return s}function C_(n,t){const e=P_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const L_={[ld]:"Linear",[cd]:"Reinhard",[ud]:"Cineon",[Xl]:"ACESFilmic",[hd]:"AgX",[fd]:"Neutral",[dd]:"Custom"};function D_(n,t){const e=L_[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const pr=new F;function I_(){Jt.getLuminanceCoefficients(pr);const n=pr.x.toFixed(4),t=pr.y.toFixed(4),e=pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)}function U_(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function k_(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=n.getActiveAttrib(t,a),r=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:n.getAttribLocation(t,r),locationSize:o}}return e}function fs(n){return n!==""}function ku(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ou(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const O_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(n){return n.replace(O_,F_)}function F_(n,t){const e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ul(e)}const B_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fu(n){return n.replace(B_,z_)}function z_(n,t,e,i){let a="";for(let s=parseInt(t);s<parseInt(e);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Bu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}const H_={[vr]:"SHADOWMAP_TYPE_PCF",[hs]:"SHADOWMAP_TYPE_VSM"};function G_(n){return H_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const V_={[Ss]:"ENVMAP_MODE_REFRACTION"};function W_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":V_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const X_={[Wl]:"ENVMAP_BLENDING_MULTIPLY",[wf]:"ENVMAP_BLENDING_MIX",[Rf]:"ENVMAP_BLENDING_ADD"};function K_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":X_[n.combine]||"ENVMAP_BLENDING_NONE"}function Y_(n,t,e,i){const a=n.getContext(),s=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=G_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=W_(e),d=K_(e),u=N_(e),p=U_(s),_=a.createProgram();let M,m,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(fs).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(fs).join(`
`),m.length>0&&(m+=`
`)):(M=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),m=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Mi?D_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,C_("linearToOutputTexel",e.outputColorSpace),I_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fs).join(`
`)),r=Ul(r),r=ku(r,e),r=Ou(r,e),o=Ul(o),o=ku(o,e),o=Ou(o,e),r=Fu(r),o=Fu(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===Xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=f+M+r,A=f+m+o,y=Iu(a,a.VERTEX_SHADER,S),w=Iu(a,a.FRAGMENT_SHADER,A);a.attachShader(_,y),a.attachShader(_,w),e.index0AttributeName!==void 0?a.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&a.bindAttribLocation(_,0,"position"),a.linkProgram(_);function T(L){if(n.debug.checkShaderErrors){const O=a.getProgramInfoLog(_)||"",z=a.getShaderInfoLog(y)||"",K=a.getShaderInfoLog(w)||"",C=O.trim(),W=z.trim(),P=K.trim();let D=!0,N=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,_,y,w);else{const B=Uu(a,y,"vertex"),$=Uu(a,w,"fragment");ee("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+C+`
`+B+`
`+$)}else C!==""?Ut("WebGLProgram: Program Info Log:",C):(W===""||P==="")&&(N=!1);N&&(L.diagnostics={runnable:D,programLog:C,vertexShader:{log:W,prefix:M},fragmentShader:{log:P,prefix:m}})}a.deleteShader(y),a.deleteShader(w),g=new Ar(a,_),b=k_(a,_)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=a.getProgramParameter(_,A_)),k},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=w_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=w,this}let q_=0;class Z_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const a=this._getShaderCacheForMaterial(t);return a.has(e)===!1&&(a.add(e),e.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new j_(t),e.set(t,i)),i}}class j_{constructor(t){this.id=q_++,this.code=t,this.usedTimes=0}}function $_(n){return n===oa||n===Cr||n===Lr}function J_(n,t,e,i,a,s){const r=new tc,o=new Z_,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,b,k,L,O,z){const K=L.fog,C=O.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?L.environment:null,P=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,D=t.get(g.envMap||W,P),N=u[g.type];let B=i.precision;g.precision!==null&&(B=i.getMaxPrecision(g.precision),B!==g.precision&&Ut("WebGLProgram.getParameters:",g.precision,"not supported, using",B,"instead."));const $=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,et=$!==void 0?$.length:0;let St=0;C.morphAttributes.position!==void 0&&(St=1),C.morphAttributes.normal!==void 0&&(St=2),C.morphAttributes.color!==void 0&&(St=3);let kt,j,Y,at;if(N){const _t=Kn[N];kt=_t.vertexShader,j=_t.fragmentShader}else{kt=g.vertexShader,j=g.fragmentShader;const _t=o.getVertexShaderStage(g),re=o.getFragmentShaderStage(g);o.update(g,_t,re),Y=_t.id,at=re.id}const Tt=n.getRenderTarget(),rt=n.state.buffers.depth.getReversed(),Nt=O.isInstancedMesh===!0,ve=O.isBatchedMesh===!0,Pt=!!g.map,se=!!g.matcap,le=!!D,Zt=le&&D.isPMREMTexture===!0,ze=!!g.aoMap,we=!!g.lightMap,un=!!g.bumpMap&&g.wireframe===!1,me=!!g.normalMap,Vn=!!g.displacementMap,Ie=!!g.emissiveMap,Sn=!!g.metalnessMap,bn=!!g.roughnessMap,yn=g.anisotropy>0,U=g.clearcoat>0,En=g.diffuseRoughness>0,fe=g.dispersion>0,pe=g.retroreflectivity>0,pt=g.iridescence>0,Re=g.sheen>0,It=g.transmission>0,Ot=yn&&!!g.anisotropyMap,E=U&&!!g.clearcoatMap,x=U&&!!g.clearcoatNormalMap,G=U&&!!g.clearcoatRoughnessMap,nt=En&&!!g.diffuseRoughnessMap,tt=pt&&!!g.iridescenceMap,ot=pt&&!!g.iridescenceThicknessMap,ht=Re&&!!g.sheenColorMap,Z=Re&&!!g.sheenRoughnessMap,J=!!g.specularMap,ct=!!g.specularColorMap,R=!!g.specularIntensityMap,Q=It&&!!g.transmissionMap,q=It&&!!g.thicknessMap,ut=!!g.gradientMap,st=!!g.alphaMap,lt=g.alphaTest>0,Rt=!!g.alphaHash,Wt=!!g.extensions;let it=Mi;g.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(it=n.toneMapping);const Lt=Zt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Gt={shaderID:N,shaderType:g.type,shaderName:g.name,vertexShader:kt,fragmentShader:j,defines:g.defines,customVertexShaderID:Y,customFragmentShaderID:at,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:B,batching:ve,batchingColor:ve&&O._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&O.instanceColor!==null,instancingMorph:Nt&&O.morphTexture!==null,outputColorSpace:Tt===null?n.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Pt,matcap:se,envMap:le,envMapMode:le&&D.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?Lt.length-1:null,envMapSize:Zt?Lt[0].width:null,aoMap:ze,lightMap:we,bumpMap:un,normalMap:me,displacementMap:Vn,emissiveMap:Ie,normalMapObjectSpace:me&&g.normalMapType===Lf,normalMapTangentSpace:me&&g.normalMapType===Ll,packedNormalMap:me&&g.normalMapType===Ll&&$_(g.normalMap.format),metalnessMap:Sn,roughnessMap:bn,anisotropy:yn,anisotropyMap:Ot,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:x,clearcoatRoughnessMap:G,diffuseRoughness:En,diffuseRoughnessMap:nt,dispersion:fe,retroreflection:pe,iridescence:pt,iridescenceMap:tt,iridescenceThicknessMap:ot,sheen:Re,sheenColorMap:ht,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ct,specularIntensityMap:R,transmission:It,transmissionMap:Q,thicknessMap:q,gradientMap:ut,opaque:g.transparent===!1&&g.blending===_s&&g.alphaToCoverage===!1,alphaMap:st,alphaTest:lt,alphaHash:Rt,combine:g.combine,mapUv:Pt&&p(g.map.channel),aoMapUv:ze&&p(g.aoMap.channel),lightMapUv:we&&p(g.lightMap.channel),bumpMapUv:un&&p(g.bumpMap.channel),normalMapUv:me&&p(g.normalMap.channel),displacementMapUv:Vn&&p(g.displacementMap.channel),emissiveMapUv:Ie&&p(g.emissiveMap.channel),metalnessMapUv:Sn&&p(g.metalnessMap.channel),roughnessMapUv:bn&&p(g.roughnessMap.channel),anisotropyMapUv:Ot&&p(g.anisotropyMap.channel),clearcoatMapUv:E&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(g.sheenRoughnessMap.channel),specularMapUv:J&&p(g.specularMap.channel),specularColorMapUv:ct&&p(g.specularColorMap.channel),specularIntensityMapUv:R&&p(g.specularIntensityMap.channel),transmissionMapUv:Q&&p(g.transmissionMap.channel),thicknessMapUv:q&&p(g.thicknessMap.channel),alphaMapUv:st&&p(g.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(me||yn),vertexNormals:!!C.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!C.attributes.uv&&(Pt||st),fog:!!K,useFog:g.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||C.attributes.normal===void 0&&me===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:rt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:St,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:z.filter(_t=>_t.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:Pt&&g.map.isVideoTexture===!0&&Jt.getTransfer(g.map.colorSpace)===oe,decodeVideoTextureEmissive:Ie&&g.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(g.emissiveMap.colorSpace)===oe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Yn,flipSided:g.side===ln,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Wt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&g.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function M(g){const b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(const k in g.defines)b.push(k),b.push(g.defines[k]);return g.isRawShaderMaterial===!1&&(m(b,g),f(b,g),b.push(n.outputColorSpace)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbes),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function f(g,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.diffuseRoughness&&r.enable(25),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function S(g){const b=u[g.type];let k;if(b){const L=Kn[b];k=_p.clone(L.uniforms)}else k=g.uniforms;return k}function A(g,b){let k=h.get(b);return k!==void 0?++k.usedTimes:(k=new Y_(n,b,g,a),c.push(k),h.set(b,k)),k}function y(g){if(--g.usedTimes===0){const b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:S,acquireProgram:A,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:T}}function Q_(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function a(r,o,l){n.get(r)[o]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:a,dispose:s}}function tx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function zu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Hu(){const n=[];let t=0;const e=[],i=[],a=[];function s(){t=0,e.length=0,i.length=0,a.length=0}function r(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,_,M,m,f){let S=n[t];return S===void 0?(S={id:u.id,object:u,geometry:p,material:_,materialVariant:r(u),groupOrder:M,renderOrder:u.renderOrder,z:m,group:f},n[t]=S):(S.id=u.id,S.object=u,S.geometry=p,S.material=_,S.materialVariant=r(u),S.groupOrder=M,S.renderOrder=u.renderOrder,S.z=m,S.group=f),t++,S}function l(u,p,_,M,m,f,S){S.reversedDepth===!0&&(m=-m);const A=o(u,p,_,M,m,f);_.transmission>0?i.push(A):_.transparent===!0?a.push(A):e.push(A)}function c(u,p,_,M,m,f){const S=o(u,p,_,M,m,f);_.transmission>0?i.unshift(S):_.transparent===!0?a.unshift(S):e.unshift(S)}function h(u,p){e.length>1&&e.sort(u||tx),i.length>1&&i.sort(p||zu),a.length>1&&a.sort(p||zu)}function d(){for(let u=t,p=n.length;u<p;u++){const _=n[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:a,init:s,push:l,unshift:c,finish:d,sort:h}}function ex(){let n=new WeakMap;function t(i,a){const s=n.get(i);let r;return s===void 0?(r=new Hu,n.set(i,[r])):a>=s.length?(r=new Hu,s.push(r)):r=s[a],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function nx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Bt};break;case"SpotLight":e={position:new F,direction:new F,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function ix(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let ax=0;function sx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function rx(n){const t=new nx,e=ix(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const a=new F,s=new ae,r=new ae;function o(c){let h=0,d=0,u=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let p=0,_=0,M=0,m=0,f=0,S=0,A=0,y=0,w=0,T=0,g=0,b=0,k=0,L=0;c.sort(sx);for(let z=0,K=c.length;z<K;z++){const C=c[z],W=C.color,P=C.intensity,D=C.distance;let N=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===oa?N=C.shadow.map.texture:N=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=W.r*P,d+=W.g*P,u+=W.b*P;else if(C.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(C.sh.coefficients[B],P);L++}else if(C.isSunLight){const B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const $=C.shadow,et=e.get(C);et.shadowIntensity=$.intensity,et.shadowBias=$.bias,et.shadowNormalBias=$.normalBias,et.shadowRadius=$.radius,et.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[_]=et,i.sunShadowMap[_]=N;const St=$.getViewportCount();for(let kt=0;kt<St;kt++)i.sunShadowMatrix[M+kt]=$.getMatrix(kt),i.sunShadowCascade[M+kt]=$._cascadeData[kt];M+=St,_++}i.sun[p]=B,p++}else if(C.isDirectionalLight){const B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const $=C.shadow,et=e.get(C);et.shadowIntensity=$.intensity,et.shadowBias=$.bias,et.shadowNormalBias=$.normalBias,et.shadowRadius=$.radius,et.shadowMapSize=$.mapSize,i.directionalShadow[m]=et,i.directionalShadowMap[m]=N,i.directionalShadowMatrix[m]=C.shadow.matrix,w++}i.directional[m]=B,m++}else if(C.isSpotLight){const B=t.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(W).multiplyScalar(P),B.distance=D,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,i.spot[S]=B;const $=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,$.updateMatrices(C),C.castShadow&&k++),i.spotLightMatrix[S]=$.matrix,C.castShadow){const et=e.get(C);et.shadowIntensity=$.intensity,et.shadowBias=$.bias,et.shadowNormalBias=$.normalBias,et.shadowRadius=$.radius,et.shadowMapSize=$.mapSize,i.spotShadow[S]=et,i.spotShadowMap[S]=N,g++}S++}else if(C.isRectAreaLight){const B=t.get(C);B.color.copy(W).multiplyScalar(P),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),i.rectArea[A]=B,A++}else if(C.isPointLight){const B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){const $=C.shadow,et=e.get(C);et.shadowIntensity=$.intensity,et.shadowBias=$.bias,et.shadowNormalBias=$.normalBias,et.shadowRadius=$.radius,et.shadowMapSize=$.mapSize,et.shadowCameraNear=$.camera.near,et.shadowCameraFar=$.camera.far,i.pointShadow[f]=et,i.pointShadowMap[f]=N,i.pointShadowMatrix[f]=C.shadow.matrix,T++}i.point[f]=B,f++}else if(C.isHemisphereLight){const B=t.get(C);B.skyColor.copy(C.color).multiplyScalar(P),B.groundColor.copy(C.groundColor).multiplyScalar(P),i.hemi[y]=B,y++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const O=i.hash;(O.sunLength!==p||O.directionalLength!==m||O.pointLength!==f||O.spotLength!==S||O.rectAreaLength!==A||O.hemiLength!==y||O.numSunShadows!==_||O.numDirectionalShadows!==w||O.numPointShadows!==T||O.numSpotShadows!==g||O.numSpotMaps!==b||O.numLightProbes!==L)&&(i.sun.length=p,i.directional.length=m,i.spot.length=S,i.rectArea.length=A,i.point.length=f,i.hemi.length=y,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+b-k,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=L,O.sunLength=p,O.directionalLength=m,O.pointLength=f,O.spotLength=S,O.rectAreaLength=A,O.hemiLength=y,O.numSunShadows=_,O.numDirectionalShadows=w,O.numPointShadows=T,O.numSpotShadows=g,O.numSpotMaps=b,O.numLightProbes=L,i.version=ax++)}function l(c,h){let d=0,u=0,p=0,_=0,M=0,m=0;const f=h.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){const y=c[S];if(y.isSunLight){const w=i.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(f),d++}else if(y.isDirectionalLight){const w=i.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(f),u++}else if(y.isSpotLight){const w=i.spot[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(f),_++}else if(y.isRectAreaLight){const w=i.rectArea[M];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),r.identity(),s.copy(y.matrixWorld),s.premultiply(f),r.extractRotation(s),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),M++}else if(y.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){const w=i.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:i}}function Gu(n){const t=new rx(n),e=[],i=[],a=[];function s(d){h.camera=d,e.length=0,i.length=0,a.length=0}function r(d){d.isLightProbeGrid?a.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),a.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function ox(n){let t=new WeakMap;function e(a,s=0){const r=t.get(a);let o;return r===void 0?(o=new Gu(n),t.set(a,[o])):s>=r.length?(o=new Gu(n),r.push(o)):o=r[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cx=`uniform sampler2D shadow_pass;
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
}`,ux=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],dx=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Vu=new ae,cs=new F,Bo=new F;function hx(n,t,e){let i=new Es;const a=new Ct,s=new Ct,r=new xe,o=new Sp,l=new bp,c={},h=e.maxTextureSize,d={[ra]:ln,[ln]:ra,[Yn]:Yn},u=new Wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:lx,fragmentShader:cx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const _=new Gn;_.setAttribute("position",new bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Mt(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vr;let f=this.type;this.render=function(T,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===sd&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vr);const k=n.getRenderTarget(),L=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Fa),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const K=f!==this.type;K&&g.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(W=>W.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,W=T.length;C<W;C++){const P=T[C],D=P.shadow;if(D===void 0){Ut("WebGLShadowMap:",P,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;a.copy(D.mapSize);const N=D.getFrameExtents();a.multiply(N),s.copy(D.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(s.x=Math.floor(h/N.x),a.x=s.x*N.x,D.mapSize.x=s.x),a.y>h&&(s.y=Math.floor(h/N.y),a.y=s.y*N.y,D.mapSize.y=s.y));const B=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=B,D.map===null||K===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===hs){if(P.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new $n(a.x,a.y,{format:oa,type:Qn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),D.map.texture.name=P.name+".shadowMap",D.map.depthTexture=new Wa(a.x,a.y,Fn),D.map.depthTexture.name=P.name+".shadowMapDepth",D.map.depthTexture.format=Vi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Ce,D.map.depthTexture.magFilter=Ce}else P.isPointLight?(D.map=new oc(a.x),D.map.depthTexture=new Od(a.x,Jn)):(D.map=new $n(a.x,a.y),D.map.depthTexture=new Wa(a.x,a.y,Jn)),D.map.depthTexture.name=P.name+".shadowMap",D.map.depthTexture.format=Vi,this.type===vr?(D.map.depthTexture.compareFunction=B?bd:Sd,D.map.depthTexture.minFilter=pn,D.map.depthTexture.magFilter=pn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Ce,D.map.depthTexture.magFilter=Ce);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==a.x||D.map.height!==a.y)&&D.map.setSize(a.x,a.y);const $=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();P.isPointLight!==!0&&D.updateMatrices(P,b);const et=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:b.layers;for(let St=0;St<$;St++){const kt=D.getCamera(St);if(P.isPointLight){const j=D.camera,Y=D.matrix,at=P.distance||j.far;at!==j.far&&(j.far=at,j.updateProjectionMatrix()),cs.setFromMatrixPosition(P.matrixWorld),j.position.copy(cs),Bo.copy(j.position),Bo.add(ux[St]),j.up.copy(dx[St]),j.lookAt(Bo),j.updateMatrixWorld(),Y.makeTranslation(-cs.x,-cs.y,-cs.z),Vu.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Vu,j.coordinateSystem,j.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,St),n.clear();else{St===0&&(n.setRenderTarget(D.map),n.clear());const j=D.getViewport(St);r.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),z.viewport(r)}i=D.getFrustum(St),y(g,b,kt,P,et,this.type)}D.isPointLightShadow!==!0&&this.type===hs&&S(D,b),D.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(k,L,O)};function S(T,g){const b=t.update(M);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new $n(a.x,a.y,{format:oa,type:Qn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(g,null,b,u,M,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(g,null,b,p,M,null)}function A(T,g,b,k){let L=null;const O=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)L=O;else if(L=b.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const z=L.uuid,K=g.uuid;let C=c[z];C===void 0&&(C={},c[z]=C);let W=C[K];W===void 0&&(W=L.clone(),C[K]=W,g.addEventListener("dispose",w)),L=W}if(L.visible=g.visible,L.wireframe=g.wireframe,k===hs?L.side=g.shadowSide!==null?g.shadowSide:g.side:L.side=g.shadowSide!==null?g.shadowSide:d[g.side],L.alphaMap=g.alphaMap,L.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,L.map=g.map,L.clipShadows=g.clipShadows,L.clippingPlanes=g.clippingPlanes,L.clipIntersection=g.clipIntersection,L.displacementMap=g.displacementMap,L.displacementScale=g.displacementScale,L.displacementBias=g.displacementBias,L.wireframeLinewidth=g.wireframeLinewidth,L.linewidth=g.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const z=n.properties.get(L);z.light=b}return L}function y(T,g,b,k,L,O){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&O===hs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);const C=t.update(T),W=T.material;if(Array.isArray(W)){const P=C.groups;for(let D=0,N=P.length;D<N;D++){const B=P[D],$=W[B.materialIndex];if($&&$.visible){const et=A(T,$,k,O);T.onBeforeShadow(n,T,g,b,C,et,B),n.renderBufferDirect(b,null,C,et,T,B),T.onAfterShadow(n,T,g,b,C,et,B)}}}else if(W.visible){const P=A(T,W,k,O);T.onBeforeShadow(n,T,g,b,C,P,null),n.renderBufferDirect(b,null,C,P,T,null),T.onAfterShadow(n,T,g,b,C,P,null)}}const K=T.children;for(let C=0,W=K.length;C<W;C++)y(K[C],g,b,k,L,O)}function w(T){T.target.removeEventListener("dispose",w);for(const b in c){const k=c[b],L=T.target.uuid;L in k&&(k[L].dispose(),delete k[L])}}}function fx(n,t){function e(){let R=!1;const Q=new xe;let q=null;const ut=new xe(0,0,0,0);return{setMask:function(st){q!==st&&!R&&(n.colorMask(st,st,st,st),q=st)},setLocked:function(st){R=st},setClear:function(st,lt,Rt,Wt,it){it===!0&&(st*=Wt,lt*=Wt,Rt*=Wt),Q.set(st,lt,Rt,Wt),ut.equals(Q)===!1&&(n.clearColor(st,lt,Rt,Wt),ut.copy(Q))},reset:function(){R=!1,q=null,ut.set(-1,0,0,0)}}}function i(){let R=!1,Q=!1,q=null,ut=null,st=null;return{setReversed:function(lt){if(Q!==lt){const Rt=t.get("EXT_clip_control");lt?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),Q=lt;const Wt=st;st=null,this.setClear(Wt)}},getReversed:function(){return Q},setTest:function(lt){lt?rt(n.DEPTH_TEST):Nt(n.DEPTH_TEST)},setMask:function(lt){q!==lt&&!R&&(n.depthMask(lt),q=lt)},setFunc:function(lt){if(Q&&(lt=Gf[lt]),ut!==lt){switch(lt){case Yo:n.depthFunc(n.NEVER);break;case qo:n.depthFunc(n.ALWAYS);break;case Zo:n.depthFunc(n.LESS);break;case Ms:n.depthFunc(n.LEQUAL);break;case jo:n.depthFunc(n.EQUAL);break;case $o:n.depthFunc(n.GEQUAL);break;case Jo:n.depthFunc(n.GREATER);break;case Qo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=lt}},setLocked:function(lt){R=lt},setClear:function(lt){st!==lt&&(st=lt,Q&&(lt=1-lt),n.clearDepth(lt))},reset:function(){R=!1,q=null,ut=null,st=null,Q=!1}}}function a(){let R=!1,Q=null,q=null,ut=null,st=null,lt=null,Rt=null,Wt=null,it=null;return{setTest:function(Lt){R||(Lt?rt(n.STENCIL_TEST):Nt(n.STENCIL_TEST))},setMask:function(Lt){Q!==Lt&&!R&&(n.stencilMask(Lt),Q=Lt)},setFunc:function(Lt,Gt,_t){(q!==Lt||ut!==Gt||st!==_t)&&(n.stencilFunc(Lt,Gt,_t),q=Lt,ut=Gt,st=_t)},setOp:function(Lt,Gt,_t){(lt!==Lt||Rt!==Gt||Wt!==_t)&&(n.stencilOp(Lt,Gt,_t),lt=Lt,Rt=Gt,Wt=_t)},setLocked:function(Lt){R=Lt},setClear:function(Lt){it!==Lt&&(n.clearStencil(Lt),it=Lt)},reset:function(){R=!1,Q=null,q=null,ut=null,st=null,lt=null,Rt=null,Wt=null,it=null}}}const s=new e,r=new i,o=new a;let l={};const c=new WeakMap;let h={},d={},u={},p=new WeakMap,_=[],M=null,m=!1,f=null,S=null,A=null,y=null,w=null,T=null,g=null,b=new Bt(0,0,0),k=0,L=!1,O=null,z=null,K=null,C=null,W=null;const P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,N=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(B)[1]),D=N>=1):B.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),D=N>=2);let $=null,et={};const St=n.getParameter(n.SCISSOR_BOX),kt=n.getParameter(n.VIEWPORT),j=new xe().fromArray(St),Y=new xe().fromArray(kt);function at(R,Q,q,ut){const st=new Uint8Array(4),lt=n.createTexture();n.bindTexture(R,lt),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Rt=0;Rt<q;Rt++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,st):n.texImage2D(Q+Rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,st);return lt}const Tt={};Tt[n.TEXTURE_2D]=at(n.TEXTURE_2D,n.TEXTURE_2D,1),Tt[n.TEXTURE_CUBE_MAP]=at(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[n.TEXTURE_2D_ARRAY]=at(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Tt[n.TEXTURE_3D]=at(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),rt(n.DEPTH_TEST),r.setFunc(Ms),un(!1),me(Gc),rt(n.CULL_FACE),ze(Fa);function rt(R){h[R]!==!0&&(n.enable(R),h[R]=!0)}function Nt(R){h[R]!==!1&&(n.disable(R),h[R]=!1)}function ve(R,Q){return u[R]!==Q?(n.bindFramebuffer(R,Q),u[R]=Q,R===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Q),R===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Q),!0):!1}function Pt(R,Q){let q=_,ut=!1;if(R){q=p.get(Q),q===void 0&&(q=[],p.set(Q,q));const st=R.textures;if(q.length!==st.length||q[0]!==n.COLOR_ATTACHMENT0){for(let lt=0,Rt=st.length;lt<Rt;lt++)q[lt]=n.COLOR_ATTACHMENT0+lt;q.length=st.length,ut=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,ut=!0);ut&&n.drawBuffers(q)}function se(R){return M!==R?(n.useProgram(R),M=R,!0):!1}const le={[La]:n.FUNC_ADD,[uf]:n.FUNC_SUBTRACT,[df]:n.FUNC_REVERSE_SUBTRACT};le[hf]=n.MIN,le[ff]=n.MAX;const Zt={[pf]:n.ZERO,[mf]:n.ONE,[gf]:n.SRC_COLOR,[rd]:n.SRC_ALPHA,[bf]:n.SRC_ALPHA_SATURATE,[Mf]:n.DST_COLOR,[xf]:n.DST_ALPHA,[_f]:n.ONE_MINUS_SRC_COLOR,[od]:n.ONE_MINUS_SRC_ALPHA,[Sf]:n.ONE_MINUS_DST_COLOR,[vf]:n.ONE_MINUS_DST_ALPHA,[yf]:n.CONSTANT_COLOR,[Ef]:n.ONE_MINUS_CONSTANT_COLOR,[Tf]:n.CONSTANT_ALPHA,[Af]:n.ONE_MINUS_CONSTANT_ALPHA};function ze(R,Q,q,ut,st,lt,Rt,Wt,it,Lt){if(R===Fa){m===!0&&(Nt(n.BLEND),m=!1);return}if(m===!1&&(rt(n.BLEND),m=!0),R!==cf){if(R!==f||Lt!==L){if((S!==La||w!==La)&&(n.blendEquation(n.FUNC_ADD),S=La,w=La),Lt)switch(R){case _s:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ko:n.blendFunc(n.ONE,n.ONE);break;case Vc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ee("WebGLState: Invalid blending: ",R);break}else switch(R){case _s:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ko:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Vc:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",R);break}A=null,y=null,T=null,g=null,b.set(0,0,0),k=0,f=R,L=Lt}return}st=st||Q,lt=lt||q,Rt=Rt||ut,(Q!==S||st!==w)&&(n.blendEquationSeparate(le[Q],le[st]),S=Q,w=st),(q!==A||ut!==y||lt!==T||Rt!==g)&&(n.blendFuncSeparate(Zt[q],Zt[ut],Zt[lt],Zt[Rt]),A=q,y=ut,T=lt,g=Rt),(Wt.equals(b)===!1||it!==k)&&(n.blendColor(Wt.r,Wt.g,Wt.b,it),b.copy(Wt),k=it),f=R,L=!1}function we(R,Q){R.side===Yn?Nt(n.CULL_FACE):rt(n.CULL_FACE);let q=R.side===ln;Q&&(q=!q),un(q),R.blending===_s&&R.transparent===!1?ze(Fa):ze(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),r.setFunc(R.depthFunc),r.setTest(R.depthTest),r.setMask(R.depthWrite),s.setMask(R.colorWrite);const ut=R.stencilWrite;o.setTest(ut),ut&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Ie(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):Nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function un(R){O!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),O=R)}function me(R){R!==of?(rt(n.CULL_FACE),R!==z&&(R===Gc?n.cullFace(n.BACK):R===lf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Nt(n.CULL_FACE),z=R}function Vn(R){R!==K&&(D&&n.lineWidth(R),K=R)}function Ie(R,Q,q){R?(rt(n.POLYGON_OFFSET_FILL),(C!==Q||W!==q)&&(C=Q,W=q,r.getReversed()&&(Q=-Q,q=-q),n.polygonOffset(Q,q))):Nt(n.POLYGON_OFFSET_FILL)}function Sn(R){R?rt(n.SCISSOR_TEST):Nt(n.SCISSOR_TEST)}function bn(R){R===void 0&&(R=n.TEXTURE0+P-1),$!==R&&(n.activeTexture(R),$=R)}function yn(R,Q,q){q===void 0&&($===null?q=n.TEXTURE0+P-1:q=$);let ut=et[q];ut===void 0&&(ut={type:void 0,texture:void 0},et[q]=ut),(ut.type!==R||ut.texture!==Q)&&($!==q&&(n.activeTexture(q),$=q),n.bindTexture(R,Q||Tt[R]),ut.type=R,ut.texture=Q)}function U(){const R=et[$];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function En(){try{n.compressedTexImage2D(...arguments)}catch(R){ee("WebGLState:",R)}}function fe(){try{n.compressedTexImage3D(...arguments)}catch(R){ee("WebGLState:",R)}}function pe(){try{n.texSubImage2D(...arguments)}catch(R){ee("WebGLState:",R)}}function pt(){try{n.texSubImage3D(...arguments)}catch(R){ee("WebGLState:",R)}}function Re(){try{n.compressedTexSubImage2D(...arguments)}catch(R){ee("WebGLState:",R)}}function It(){try{n.compressedTexSubImage3D(...arguments)}catch(R){ee("WebGLState:",R)}}function Ot(){try{n.texStorage2D(...arguments)}catch(R){ee("WebGLState:",R)}}function E(){try{n.texStorage3D(...arguments)}catch(R){ee("WebGLState:",R)}}function x(){try{n.texImage2D(...arguments)}catch(R){ee("WebGLState:",R)}}function G(){try{n.texImage3D(...arguments)}catch(R){ee("WebGLState:",R)}}function nt(R){return d[R]!==void 0?d[R]:n.getParameter(R)}function tt(R,Q){d[R]!==Q&&(n.pixelStorei(R,Q),d[R]=Q)}function ot(R){j.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),j.copy(R))}function ht(R){Y.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),Y.copy(R))}function Z(R,Q){let q=c.get(Q);q===void 0&&(q=new WeakMap,c.set(Q,q));let ut=q.get(R);ut===void 0&&(ut=n.getUniformBlockIndex(Q,R.name),n.uniformBlockBinding(Q,ut,ut),q.set(R,ut))}function J(R,Q,q){const st=c.get(Q).get(R);l[st]!==q&&(n.bindBufferBase(n.UNIFORM_BUFFER,st,q),l[st]=q)}function ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,et={},u={},l={},p=new WeakMap,_=[],M=null,m=!1,f=null,S=null,A=null,y=null,w=null,T=null,g=null,b=new Bt(0,0,0),k=0,L=!1,O=null,z=null,K=null,C=null,W=null,j.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:rt,disable:Nt,bindFramebuffer:ve,drawBuffers:Pt,useProgram:se,setBlending:ze,setMaterial:we,setFlipSided:un,setCullFace:me,setLineWidth:Vn,setPolygonOffset:Ie,setScissorTest:Sn,activeTexture:bn,bindTexture:yn,unbindTexture:U,compressedTexImage2D:En,compressedTexImage3D:fe,texImage2D:x,texImage3D:G,pixelStorei:tt,getParameter:nt,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:Ot,texStorage3D:E,texSubImage2D:pe,texSubImage3D:pt,compressedTexSubImage2D:Re,compressedTexSubImage3D:It,scissor:ot,viewport:ht,reset:ct}}function px(n,t,e,i,a,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap,d=new Set;let u;const p=new WeakMap,_=new Set,M=new FinalizationRegistry(E=>_.delete(E));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,x){return m?new OffscreenCanvas(E,x):Nr("canvas")}function S(E,x,G){let nt=1;const tt=Ot(E);if((tt.width>G||tt.height>G)&&(nt=G/Math.max(tt.width,tt.height)),nt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const ot=Math.floor(nt*tt.width),ht=Math.floor(nt*tt.height);u===void 0&&(u=f(ot,ht));const Z=x?f(ot,ht):u;return Z.width=ot,Z.height=ht,Z.getContext("2d").drawImage(E,0,0,ot,ht),Ut("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ot+"x"+ht+")."),Z}else return"data"in E&&Ut("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),E;return E}function A(E){return E.generateMipmaps}function y(E){n.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(E,x,G,nt,tt,ot=!1){if(E!==null){if(n[E]!==void 0)return n[E];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ht;nt&&(ht=t.get("EXT_texture_norm16"),ht||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=x;if(x===n.RED&&(G===n.FLOAT&&(Z=n.R32F),G===n.HALF_FLOAT&&(Z=n.R16F),G===n.UNSIGNED_BYTE&&(Z=n.R8),G===n.UNSIGNED_SHORT&&ht&&(Z=ht.R16_EXT),G===n.SHORT&&ht&&(Z=ht.R16_SNORM_EXT)),x===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.R8UI),G===n.UNSIGNED_SHORT&&(Z=n.R16UI),G===n.UNSIGNED_INT&&(Z=n.R32UI),G===n.BYTE&&(Z=n.R8I),G===n.SHORT&&(Z=n.R16I),G===n.INT&&(Z=n.R32I)),x===n.RG&&(G===n.FLOAT&&(Z=n.RG32F),G===n.HALF_FLOAT&&(Z=n.RG16F),G===n.UNSIGNED_BYTE&&(Z=n.RG8),G===n.UNSIGNED_SHORT&&ht&&(Z=ht.RG16_EXT),G===n.SHORT&&ht&&(Z=ht.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RG8UI),G===n.UNSIGNED_SHORT&&(Z=n.RG16UI),G===n.UNSIGNED_INT&&(Z=n.RG32UI),G===n.BYTE&&(Z=n.RG8I),G===n.SHORT&&(Z=n.RG16I),G===n.INT&&(Z=n.RG32I)),x===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),G===n.UNSIGNED_INT&&(Z=n.RGB32UI),G===n.BYTE&&(Z=n.RGB8I),G===n.SHORT&&(Z=n.RGB16I),G===n.INT&&(Z=n.RGB32I)),x===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),G===n.UNSIGNED_INT&&(Z=n.RGBA32UI),G===n.BYTE&&(Z=n.RGBA8I),G===n.SHORT&&(Z=n.RGBA16I),G===n.INT&&(Z=n.RGBA32I)),x===n.RGB&&(G===n.UNSIGNED_SHORT&&ht&&(Z=ht.RGB16_EXT),G===n.SHORT&&ht&&(Z=ht.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),x===n.RGBA){const J=ot?Ir:Jt.getTransfer(tt);G===n.FLOAT&&(Z=n.RGBA32F),G===n.HALF_FLOAT&&(Z=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Z=J===oe?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&ht&&(Z=ht.RGBA16_EXT),G===n.SHORT&&ht&&(Z=ht.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function g(E,x){let G;return E?x===null||x===Jn||x===Va?G=n.DEPTH24_STENCIL8:x===Fn?G=n.DEPTH32F_STENCIL8:x===bs&&(G=n.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Jn||x===Va?G=n.DEPTH_COMPONENT24:x===Fn?G=n.DEPTH_COMPONENT32F:x===bs&&(G=n.DEPTH_COMPONENT16),G}function b(E,x){return A(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ce&&E.minFilter!==pn?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function k(E){const x=new WeakRef(E);i.get(E).__ref=x,_.add(x),M.register(E,x,x)}function L(E){const x=i.get(E).__ref;x!==void 0&&(_.delete(x),M.unregister(x))}function O(E){K(E.target)}function z(E){C(E.target)}function K(E){E.removeEventListener("dispose",O),L(E),P(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function C(E){E.removeEventListener("dispose",z),L(E),N(E)}function W(){for(const E of _){const x=E.deref();x!==void 0&&(x.isRenderTarget===!0?C(x):K(x))}_.clear(),d.clear()}function P(E){const x=i.get(E);if(x.__webglInit===void 0)return;const G=E.source,nt=p.get(G);if(nt){const tt=nt[x.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&D(E),Object.keys(nt).length===0&&p.delete(G)}i.remove(E)}function D(E){const x=i.get(E);n.deleteTexture(x.__webglTexture);const G=E.source,nt=p.get(G);delete nt[x.__cacheKey],r.memory.textures--}function N(E){const x=i.get(E);x.__depthDisposeCallback&&x.__depthDisposeCallback();const G=E.depthTexture;if(G&&G.renderTarget===E&&K(G),E.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(x.__webglFramebuffer[tt]))for(let ot=0;ot<x.__webglFramebuffer[tt].length;ot++)n.deleteFramebuffer(x.__webglFramebuffer[tt][ot]);else n.deleteFramebuffer(x.__webglFramebuffer[tt]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[tt])}else{if(Array.isArray(x.__webglFramebuffer))for(let tt=0;tt<x.__webglFramebuffer.length;tt++)n.deleteFramebuffer(x.__webglFramebuffer[tt]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let tt=0;tt<x.__webglColorRenderbuffer.length;tt++)x.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[tt]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const nt=E.textures;for(let tt=0,ot=nt.length;tt<ot;tt++){const ht=i.get(nt[tt]);ht.__webglTexture&&(n.deleteTexture(ht.__webglTexture),r.memory.textures--),i.remove(nt[tt])}i.remove(E)}let B=0;function $(){B=0}function et(){return B}function St(E){B=E}function kt(){const E=B;return E>=a.maxTextures&&Ut("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+a.maxTextures),B+=1,E}function j(E){const x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.mipmapsAutoUpdate),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function Y(E,x){const G=i.get(E);if(E.isVideoTexture&&Re(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&G.__version!==E.version){const nt=E.image;if(nt===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{we(G,E,x);return}}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+x)}function at(E,x){const G=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){we(G,E,x);return}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+x)}function Tt(E,x){const G=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){we(G,E,x);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+x)}function rt(E,x){const G=i.get(E);if(E.version>0&&G.__version!==E.version){un(G,E,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+x)}const Nt={[Pr]:n.REPEAT,[gi]:n.CLAMP_TO_EDGE,[tl]:n.MIRRORED_REPEAT},ve={[Ce]:n.NEAREST,[Pf]:n.NEAREST_MIPMAP_NEAREST,[Vs]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[fo]:n.LINEAR_MIPMAP_NEAREST,[Fi]:n.LINEAR_MIPMAP_LINEAR},Pt={[If]:n.NEVER,[yd]:n.ALWAYS,[Nf]:n.LESS,[Sd]:n.LEQUAL,[Uf]:n.EQUAL,[bd]:n.GEQUAL,[kf]:n.GREATER,[Of]:n.NOTEQUAL};function se(E,x){if(x.type===Fn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===pn||x.magFilter===fo||x.magFilter===Vs||x.magFilter===Fi||x.minFilter===pn||x.minFilter===fo||x.minFilter===Vs||x.minFilter===Fi)&&Ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,Nt[x.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Nt[x.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Nt[x.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,ve[x.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,ve[x.minFilter]),x.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Pt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ce||x.minFilter!==Vs&&x.minFilter!==Fi||x.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,a.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function le(E,x){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",O),k(x));const nt=x.source;let tt=p.get(nt);tt===void 0&&(tt={},p.set(nt,tt));const ot=j(x);if(ot!==E.__cacheKey){tt[ot]===void 0&&(tt[ot]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,G=!0),tt[ot].usedTimes++;const ht=tt[E.__cacheKey];ht!==void 0&&(tt[E.__cacheKey].usedTimes--,ht.usedTimes===0&&D(x)),E.__cacheKey=ot,E.__webglTexture=tt[ot].texture}return G}function Zt(E,x,G){return Math.floor(Math.floor(E/G)/x)}function ze(E,x,G,nt){const ot=E.updateRanges;if(ot.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,G,nt,x.data);else{ot.sort((R,Q)=>R.start-Q.start);let ht=0;for(let R=1;R<ot.length;R++){const Q=ot[ht],q=ot[R],ut=Q.start+Q.count,st=Zt(q.start,x.width,4),lt=Zt(Q.start,x.width,4);q.start<=ut+1&&st===lt&&Zt(q.start+q.count-1,x.width,4)===st?Q.count=Math.max(Q.count,q.start+q.count-Q.start):(++ht,ot[ht]=q)}ot.length=ht+1;const Z=e.getParameter(n.UNPACK_ROW_LENGTH),J=e.getParameter(n.UNPACK_SKIP_PIXELS),ct=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let R=0,Q=ot.length;R<Q;R++){const q=ot[R],ut=Math.floor(q.start/4),st=Math.ceil(q.count/4),lt=ut%x.width,Rt=Math.floor(ut/x.width),Wt=st,it=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(n.TEXTURE_2D,0,lt,Rt,Wt,it,G,nt,x.data)}E.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Z),e.pixelStorei(n.UNPACK_SKIP_PIXELS,J),e.pixelStorei(n.UNPACK_SKIP_ROWS,ct)}}function we(E,x,G){let nt=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(nt=n.TEXTURE_3D);const tt=le(E,x),ot=x.source;e.bindTexture(nt,E.__webglTexture,n.TEXTURE0+G);const ht=i.get(ot);if(ot.version!==ht.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const it=Jt.getPrimaries(Jt.workingColorSpace),Lt=x.colorSpace===ki?null:Jt.getPrimaries(x.colorSpace),Gt=x.colorSpace===ki||it===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let J=S(x.image,!1,a.maxTextureSize);J=It(x,J);const ct=s.convert(x.format,x.colorSpace),R=s.convert(x.type);let Q=T(x.internalFormat,ct,R,x.normalized,x.colorSpace,x.isVideoTexture);se(nt,x);let q;const ut=x.mipmaps,st=x.isVideoTexture!==!0,lt=ht.__version===void 0||tt===!0,Rt=ot.dataReady,Wt=b(x,J);if(x.isDepthTexture)Q=g(x.format===Bi,x.type),lt&&(st?e.texStorage2D(n.TEXTURE_2D,1,Q,J.width,J.height):e.texImage2D(n.TEXTURE_2D,0,Q,J.width,J.height,0,ct,R,null));else if(x.isDataTexture)if(ut.length>0){st&&lt&&e.texStorage2D(n.TEXTURE_2D,Wt,Q,ut[0].width,ut[0].height);for(let it=0,Lt=ut.length;it<Lt;it++)q=ut[it],st?Rt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,q.width,q.height,ct,R,q.data):e.texImage2D(n.TEXTURE_2D,it,Q,q.width,q.height,0,ct,R,q.data);x.generateMipmaps=!1}else st?(lt&&e.texStorage2D(n.TEXTURE_2D,Wt,Q,J.width,J.height),Rt&&ze(x,J,ct,R)):e.texImage2D(n.TEXTURE_2D,0,Q,J.width,J.height,0,ct,R,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){st&&lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,Q,ut[0].width,ut[0].height,J.depth);for(let it=0,Lt=ut.length;it<Lt;it++)if(q=ut[it],x.format!==jn)if(ct!==null)if(st){if(Rt)if(x.layerUpdates.size>0){const Gt=bu(q.width,q.height,x.format,x.type);for(const _t of x.layerUpdates){const re=q.data.subarray(_t*Gt/q.data.BYTES_PER_ELEMENT,(_t+1)*Gt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,_t,q.width,q.height,1,ct,re)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,J.depth,ct,q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,Q,q.width,q.height,J.depth,0,q.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?Rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,J.depth,ct,R,q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,Q,q.width,q.height,J.depth,0,ct,R,q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{st&&lt&&e.texStorage2D(n.TEXTURE_2D,Wt,Q,ut[0].width,ut[0].height);for(let it=0,Lt=ut.length;it<Lt;it++)q=ut[it],x.format!==jn?ct!==null?st?Rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,q.width,q.height,ct,q.data):e.compressedTexImage2D(n.TEXTURE_2D,it,Q,q.width,q.height,0,q.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?Rt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,q.width,q.height,ct,R,q.data):e.texImage2D(n.TEXTURE_2D,it,Q,q.width,q.height,0,ct,R,q.data)}else if(x.isDataArrayTexture)if(st){if(lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,Q,J.width,J.height,J.depth),Rt)if(x.layerUpdates.size>0){const it=bu(J.width,J.height,x.format,x.type);for(const Lt of x.layerUpdates){const Gt=J.data.subarray(Lt*it/J.data.BYTES_PER_ELEMENT,(Lt+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Lt,J.width,J.height,1,ct,R,Gt)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ct,R,J.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,J.width,J.height,J.depth,0,ct,R,J.data);else if(x.isData3DTexture)st?(lt&&e.texStorage3D(n.TEXTURE_3D,Wt,Q,J.width,J.height,J.depth),Rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ct,R,J.data)):e.texImage3D(n.TEXTURE_3D,0,Q,J.width,J.height,J.depth,0,ct,R,J.data);else if(x.isFramebufferTexture){if(lt)if(st)e.texStorage2D(n.TEXTURE_2D,Wt,Q,J.width,J.height);else{let it=J.width,Lt=J.height;for(let Gt=0;Gt<Wt;Gt++)e.texImage2D(n.TEXTURE_2D,Gt,Q,it,Lt,0,ct,R,null),it>>=1,Lt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in n){const it=n.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),J.parentNode!==it){it.appendChild(J),d.add(x),it.onpaint=Lt=>{const Gt=Lt.changedElements;for(const _t of d)Gt.includes(_t.image)&&(_t.needsUpdate=!0)},it.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{const Gt=n.RGBA,_t=n.RGBA,re=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Gt,_t,re,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ut.length>0){if(st&&lt){const it=Ot(ut[0]);e.texStorage2D(n.TEXTURE_2D,Wt,Q,it.width,it.height)}for(let it=0,Lt=ut.length;it<Lt;it++)q=ut[it],st?Rt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,ct,R,q):e.texImage2D(n.TEXTURE_2D,it,Q,ct,R,q);x.generateMipmaps=!1}else if(st){if(lt){const it=Ot(J);e.texStorage2D(n.TEXTURE_2D,Wt,Q,it.width,it.height)}Rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct,R,J)}else e.texImage2D(n.TEXTURE_2D,0,Q,ct,R,J);A(x)&&x.mipmapsAutoUpdate===!0&&y(nt),ht.__version=ot.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function un(E,x,G){if(x.image.length!==6)return;const nt=le(E,x),tt=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+G);const ot=i.get(tt);if(tt.version!==ot.__version||nt===!0){e.activeTexture(n.TEXTURE0+G);const ht=Jt.getPrimaries(Jt.workingColorSpace),Z=x.colorSpace===ki?null:Jt.getPrimaries(x.colorSpace),J=x.colorSpace===ki||ht===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const ct=x.isCompressedTexture||x.image[0].isCompressedTexture,R=x.image[0]&&x.image[0].isDataTexture,Q=[];for(let _t=0;_t<6;_t++)!ct&&!R?Q[_t]=S(x.image[_t],!0,a.maxCubemapSize):Q[_t]=R?x.image[_t].image:x.image[_t],Q[_t]=It(x,Q[_t]);const q=Q[0],ut=s.convert(x.format,x.colorSpace),st=s.convert(x.type);let lt=T(x.internalFormat,ut,st,x.normalized,x.colorSpace);const Rt=x.isVideoTexture!==!0,Wt=ot.__version===void 0||nt===!0,it=tt.dataReady;let Lt=b(x,q);se(n.TEXTURE_CUBE_MAP,x);let Gt;if(x.isDepthTexture){if(lt=g(x.format===Bi,x.type),Wt)if(Rt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,lt,q.width,q.height);else for(let _t=0;_t<6;_t++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,lt,q.width,q.height,0,ut,st,null)}else if(ct){Rt&&Wt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,lt,q.width,q.height);for(let _t=0;_t<6;_t++){Gt=Q[_t].mipmaps;for(let re=0;re<Gt.length;re++){const Ne=Gt[re];x.format!==jn?ut!==null?Rt?it&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,re,0,0,Ne.width,Ne.height,ut,Ne.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,re,lt,Ne.width,Ne.height,0,Ne.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,re,0,0,Ne.width,Ne.height,ut,st,Ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,re,lt,Ne.width,Ne.height,0,ut,st,Ne.data)}}}else{if(Gt=x.mipmaps,Rt&&Wt){Gt.length>0&&Lt++;const _t=Ot(Q[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,lt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(R){Rt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Q[_t].width,Q[_t].height,ut,st,Q[_t].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,lt,Q[_t].width,Q[_t].height,0,ut,st,Q[_t].data);for(let re=0;re<Gt.length;re++){const Ai=Gt[re].image[_t].image;Rt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,re+1,0,0,Ai.width,Ai.height,ut,st,Ai.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,re+1,lt,Ai.width,Ai.height,0,ut,st,Ai.data)}}else{Rt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ut,st,Q[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,lt,ut,st,Q[_t]);for(let re=0;re<Gt.length;re++){const Ne=Gt[re];Rt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,re+1,0,0,ut,st,Ne.image[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,re+1,lt,ut,st,Ne.image[_t])}}}A(x)&&x.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ot.__version=tt.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function me(E,x,G,nt,tt,ot){const ht=s.convert(G.format,G.colorSpace),Z=s.convert(G.type),J=T(G.internalFormat,ht,Z,G.normalized,G.colorSpace),ct=i.get(x),R=i.get(G);if(R.__renderTarget=x,!ct.__hasExternalTextures){const Q=Math.max(1,x.width>>ot),q=Math.max(1,x.height>>ot);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,ot,J,Q,q,x.depth,0,ht,Z,null):e.texImage2D(tt,ot,J,Q,q,0,ht,Z,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),pt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,tt,R.__webglTexture,0,pe(x)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,tt,R.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Vn(E,x,G){if(n.bindRenderbuffer(n.RENDERBUFFER,E),x.depthBuffer){const nt=x.depthTexture,tt=nt&&nt.isDepthTexture?nt.type:null,ot=g(x.stencilBuffer,tt),ht=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pt(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe(x),ot,x.width,x.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe(x),ot,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,ot,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,E)}else{const nt=x.textures;for(let tt=0;tt<nt.length;tt++){const ot=nt[tt],ht=s.convert(ot.format,ot.colorSpace),Z=s.convert(ot.type),J=T(ot.internalFormat,ht,Z,ot.normalized,ot.colorSpace);pt(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe(x),J,x.width,x.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe(x),J,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,J,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(E,x,G){const nt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const tt=i.get(x.depthTexture);tt.__renderTarget=x;const ot=nt?x.depthTexture.image[0]:x.depthTexture.image;(!tt.__webglTexture||ot.width!==x.width||ot.height!==x.height)&&(ot.width=x.width,ot.height=x.height,x.depthTexture.needsUpdate=!0),nt?rt(x.depthTexture,0):Y(x.depthTexture,0);const ht=tt.__webglTexture,Z=pe(x),J=nt?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ct=x.depthTexture.format===Bi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===Vi)pt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,J,ht,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ct,J,ht,0);else if(x.depthTexture.format===Bi)pt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,J,ht,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ct,J,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Sn(E){const x=i.get(E),G=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){const nt=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),nt){const tt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,nt.removeEventListener("dispose",tt)};nt.addEventListener("dispose",tt),x.__depthDisposeCallback=tt}x.__boundDepthTexture=nt}if(E.depthTexture&&!x.__autoAllocateDepthBuffer)if(G)for(let nt=0;nt<6;nt++)Ie(x.__webglFramebuffer[nt],E,nt);else E.texture.mipmaps.length>0?Ie(x.__webglFramebuffer[0],E,0):Ie(x.__webglFramebuffer,E,0);else if(G){x.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[nt]),x.__webglDepthbuffer[nt]===void 0)x.__webglDepthbuffer[nt]=n.createRenderbuffer(),Vn(x.__webglDepthbuffer[nt],E,!1);else{const tt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=x.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ot)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Vn(x.__webglDepthbuffer,E,!1);else{const tt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function bn(E,x,G){const nt=i.get(E);x!==void 0&&me(nt.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Sn(E)}function yn(E){const x=E.texture,G=i.get(E),nt=i.get(x);E.addEventListener("dispose",z),k(E);const tt=E.textures,ot=E.isWebGLCubeRenderTarget===!0,ht=tt.length>1;if(ht||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=x.version,r.memory.textures++),ot){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let J=0;J<x.mipmaps.length;J++)G.__webglFramebuffer[Z][J]=n.createFramebuffer()}else G.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(x.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)G.__webglFramebuffer[Z]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ht)for(let Z=0,J=tt.length;Z<J;Z++){const ct=i.get(tt[Z]);ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture(),r.memory.textures++)}if(E.samples>0&&pt(E)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<tt.length;Z++){const J=tt[Z];G.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);const ct=s.convert(J.format,J.colorSpace),R=s.convert(J.type),Q=T(J.internalFormat,ct,R,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),q=pe(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,Q,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Vn(G.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),se(n.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)me(G.__webglFramebuffer[Z][J],E,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else me(G.__webglFramebuffer[Z],E,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);A(x)?y(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let Z=0,J=tt.length;Z<J;Z++){const ct=tt[Z],R=i.get(ct);let Q=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Q=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,R.__webglTexture),se(Q,ct),me(G.__webglFramebuffer,E,ct,n.COLOR_ATTACHMENT0+Z,Q,0),A(ct)&&y(Q)}e.unbindTexture()}else{let Z=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Z,nt.__webglTexture),se(Z,x),x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)me(G.__webglFramebuffer[J],E,x,n.COLOR_ATTACHMENT0,Z,J);else me(G.__webglFramebuffer,E,x,n.COLOR_ATTACHMENT0,Z,0);A(x)?y(Z):x.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Sn(E)}function U(E){const x=E.textures;for(let G=0,nt=x.length;G<nt;G++){const tt=x[G];if(A(tt)&&tt.mipmapsAutoUpdate===!0){const ot=w(E),ht=i.get(tt).__webglTexture;e.bindTexture(ot,ht),y(ot),e.unbindTexture()}}}const En=[];function fe(E){if(E.samples>0){if(pt(E)===!1){const x=E.textures,G=E.width,nt=E.height;let tt=n.COLOR_BUFFER_BIT;const ot=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=i.get(E),Z=x.length>1;if(Z)for(let ct=0;ct<x.length;ct++)e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let ct=0;ct<x.length;ct++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ht.__webglColorRenderbuffer[ct]);const R=i.get(x[ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0)}n.blitFramebuffer(0,0,G,nt,0,0,G,nt,tt,n.NEAREST),l===!0&&(En.length=0,En.push(n.COLOR_ATTACHMENT0+ct),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&En.push(ot),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,En))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let ct=0;ct<x.length;ct++){e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,ht.__webglColorRenderbuffer[ct]);const R=i.get(x[ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,R,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){const x=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function pe(E){return Math.min(a.maxSamples,E.samples)}function pt(E){const x=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Re(E){const x=r.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function It(E,x){const G=E.colorSpace,nt=E.format,tt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==Dr&&G!==ki&&(Jt.getTransfer(G)===oe?(nt!==jn||tt!==_n)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",G)),x}function Ot(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=$,this.getTextureUnits=et,this.setTextureUnits=St,this.setTexture2D=Y,this.setTexture2DArray=at,this.setTexture3D=Tt,this.setTextureCube=rt,this.rebindTextures=bn,this.setupRenderTarget=yn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Sn,this.setupFrameBufferTexture=me,this.useMultisampledRTT=pt,this.dispose=W}function mx(n,t){function e(i,a=ki){let s;const r=Jt.getTransfer(a);if(i===_n)return n.UNSIGNED_BYTE;if(i===Yl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_d)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===md)return n.BYTE;if(i===gd)return n.SHORT;if(i===bs)return n.UNSIGNED_SHORT;if(i===Kl)return n.INT;if(i===Jn)return n.UNSIGNED_INT;if(i===Fn)return n.FLOAT;if(i===Qn)return n.HALF_FLOAT;if(i===vd)return n.ALPHA;if(i===Md)return n.RGB;if(i===jn)return n.RGBA;if(i===Vi)return n.DEPTH_COMPONENT;if(i===Bi)return n.DEPTH_STENCIL;if(i===Zl)return n.RED;if(i===jl)return n.RED_INTEGER;if(i===oa)return n.RG;if(i===$l)return n.RG_INTEGER;if(i===Jl)return n.RGBA_INTEGER;if(i===Mr||i===Sr||i===br||i===yr)if(r===oe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Mr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===br)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Mr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===br)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===el||i===nl||i===il||i===al)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===el)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===il)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===al)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sl||i===rl||i===ol||i===ll||i===cl||i===Cr||i===ul)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===sl||i===rl)return r===oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ol)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ll)return s.COMPRESSED_R11_EAC;if(i===cl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Cr)return s.COMPRESSED_RG11_EAC;if(i===ul)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dl||i===hl||i===fl||i===pl||i===ml||i===gl||i===_l||i===xl||i===vl||i===Ml||i===Sl||i===bl||i===yl||i===El)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===dl)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hl)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fl)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pl)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ml)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gl)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_l)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xl)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vl)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ml)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sl)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bl)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yl)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===El)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tl||i===Al||i===wl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Tl)return r===oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Al)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rl||i===Pl||i===Lr||i===Cl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Rl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Pl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Va?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_x=`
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

}`;class xx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Fd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Wi({vertexShader:gx,fragmentShader:_x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Mt(new cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vx extends Ki{constructor(t,e){super();const i=this;let a=null,s=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,_=null;const M=typeof XRWebGLBinding<"u",m=new xx,f={},S=e.getContextAttributes();let A=null,y=null;const w=[],T=[],g=new Ct;let b=null,k=null;const L=new kn;L.viewport=new xe;const O=new kn;O.viewport=new xe;const z=[L,O],K=new Rp;let C=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Y=w[j];return Y===void 0&&(Y=new So,w[j]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(j){let Y=w[j];return Y===void 0&&(Y=new So,w[j]=Y),Y.getGripSpace()},this.getHand=function(j){let Y=w[j];return Y===void 0&&(Y=new So,w[j]=Y),Y.getHandSpace()};function P(j){const Y=T.indexOf(j.inputSource);if(Y===-1)return;const at=w[Y];at!==void 0&&(at.update(j.inputSource,j.frame,c||r),at.dispatchEvent({type:j.type,data:j.inputSource}))}function D(){a.removeEventListener("select",P),a.removeEventListener("selectstart",P),a.removeEventListener("selectend",P),a.removeEventListener("squeeze",P),a.removeEventListener("squeezestart",P),a.removeEventListener("squeezeend",P),a.removeEventListener("end",D),a.removeEventListener("inputsourceschange",N);for(let j=0;j<w.length;j++){const Y=T[j];Y!==null&&(T[j]=null,w[j].disconnect(Y))}C=null,W=null,m.reset();for(const j in f)delete f[j];if(t.setRenderTarget(A),p=null,u=null,d=null,a=null,y=null,kt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),k!==null){const j=k.camera;j.fov=k.fov,j.zoom=k.zoom,j.updateProjectionMatrix(),k=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(a,e)),d},this.getFrame=function(){return _},this.getSession=function(){return a},this.setSession=async function(j){if(a=j,a!==null){if(A=t.getRenderTarget(),a.addEventListener("select",P),a.addEventListener("selectstart",P),a.addEventListener("selectend",P),a.addEventListener("squeeze",P),a.addEventListener("squeezestart",P),a.addEventListener("squeezeend",P),a.addEventListener("end",D),a.addEventListener("inputsourceschange",N),S.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,Tt=null,rt=null;S.depth&&(rt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=S.stencil?Bi:Vi,Tt=S.stencil?Va:Jn);const Nt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Nt),a.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new $n(u.textureWidth,u.textureHeight,{format:jn,type:_n,depthTexture:new Wa(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const at={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(a,e,at),a.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new $n(p.framebufferWidth,p.framebufferHeight,{format:jn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),kt.setContext(a),kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(j){for(let Y=0;Y<j.removed.length;Y++){const at=j.removed[Y],Tt=T.indexOf(at);Tt>=0&&(T[Tt]=null,w[Tt].disconnect(at))}for(let Y=0;Y<j.added.length;Y++){const at=j.added[Y];let Tt=T.indexOf(at);if(Tt===-1){for(let Nt=0;Nt<w.length;Nt++)if(Nt>=T.length){T.push(at),Tt=Nt;break}else if(T[Nt]===null){T[Nt]=at,Tt=Nt;break}if(Tt===-1)break}const rt=w[Tt];rt&&rt.connect(at)}}function B(j,Y){Y===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Y.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(a===null)return;let Y=j.near,at=j.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(at=m.depthFar)),K.near=O.near=L.near=Y,K.far=O.far=L.far=at,(C!==K.near||W!==K.far)&&(a.updateRenderState({depthNear:K.near,depthFar:K.far}),C=K.near,W=K.far),K.layers.mask=j.layers.mask|6,L.layers.mask=K.layers.mask&-5,O.layers.mask=K.layers.mask&-3;const Tt=j.parent,rt=K.cameras;B(K,Tt);for(let Nt=0;Nt<rt.length;Nt++)B(rt[Nt],Tt);K.projectionMatrix.copy(L.projectionMatrix),K.projectionMatrixInverse.copy(L.projectionMatrixInverse),k===null&&j.isPerspectiveCamera&&(k={camera:j,fov:j.fov,zoom:j.zoom}),$(j,K,Tt)};function $(j,Y,at){at===null?j.matrix.copy(Y.matrixWorld):(j.matrix.copy(at.matrixWorld),j.matrix.invert(),j.matrix.multiply(Y.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Y.projectionMatrix),j.projectionMatrixInverse.copy(Y.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Dl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(K)},this.getCameraTexture=function(j){return f[j]};let et=null;function St(j,Y){if(h=Y.getViewerPose(c||r),_=Y,h!==null){const at=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Tt=!1;at.length!==K.cameras.length&&(K.cameras.length=0,Tt=!0);for(let Pt=0;Pt<at.length;Pt++){const se=at[Pt];let le=null;if(p!==null)le=p.getViewport(se);else{const ze=d.getViewSubImage(u,se);le=ze.viewport,Pt===0&&(t.setRenderTargetTextures(y,ze.colorTexture,ze.depthStencilTexture),t.setRenderTarget(y))}let Zt=z[Pt];Zt===void 0&&(Zt=new kn,Zt.layers.enable(Pt),Zt.viewport=new xe,z[Pt]=Zt),Zt.matrix.fromArray(se.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(se.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(le.x,le.y,le.width,le.height),Pt===0&&(K.matrix.copy(Zt.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),Tt===!0&&K.cameras.push(Zt)}const rt=a.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&M){d=i.getBinding();const Pt=d.getDepthInformation(at[0]);Pt&&Pt.isValid&&Pt.texture&&m.init(Pt,a.renderState)}if(rt&&rt.includes("camera-access")&&M){t.state.unbindTexture(),d=i.getBinding();for(let Pt=0;Pt<at.length;Pt++){const se=at[Pt].camera;if(se){let le=f[se];le||(le=new Fd,f[se]=le);const Zt=d.getCameraImage(se);le.sourceTexture=Zt}}}}for(let at=0;at<w.length;at++){const Tt=T[at],rt=w[at];Tt!==null&&rt!==void 0&&rt.update(Tt,Y,c||r)}et&&et(j,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),_=null}const kt=new Gd;kt.setAnimationLoop(St),this.setAnimationLoop=function(j){et=j},this.dispose=function(){}}}const Mx=new ae,Jd=new Ft;Jd.set(-1,0,0,0,1,0,0,0,1);function Sx(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Bd(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function a(m,f,S,A,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(m,f):f.isMeshLambertMaterial?(s(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(s(m,f),_(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),M(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,S,A):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ln&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ln&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const S=t.get(f),A=S.envMap,y=S.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(y)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Jd),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,S,A){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*S,m.scale.value=A*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,S){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ln&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function M(m,f){const S=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function bx(n,t,e,i){let a={},s={};function r(S,A){const y=A.program;i.uniformBlockBinding(S,y,a[S.id])}function o(S,A){let y=a[S.id];y===void 0&&(_(S),y=l(S),a[S.id]=y,S.addEventListener("dispose",m));const w=A.program;i.updateUBOMapping(S,w);const T=t.render.frame;s[S.id]!==T&&(c(S),s[S.id]=T)}function l(S){const A=n.createBuffer(),y=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(S){const A=a[S.id],y=S.uniforms,w=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let T=0,g=y.length;T<g;T++){const b=y[T];if(Array.isArray(b))for(let k=0,L=b.length;k<L;k++)h(b[k],T,k,w);else h(b,T,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,A,y,w){if(u(S,A,y,w)===!0){const T=S.__offset,g=S.value;if(Array.isArray(g)){let b=0;for(let k=0;k<g.length;k++){const L=g[k],O=M(L,!0);d(L,S.__data,b),b+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,S.__data)}}function d(S,A,y){typeof S=="number"||typeof S=="boolean"?A[y]=S:S.isMatrix3?(A[y]=S.elements[0],A[y+1]=S.elements[1],A[y+2]=S.elements[2],A[y+3]=0,A[y+4]=S.elements[3],A[y+5]=S.elements[4],A[y+6]=S.elements[5],A[y+7]=0,A[y+8]=S.elements[6],A[y+9]=S.elements[7],A[y+10]=S.elements[8],A[y+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-y),y):S.toArray(A,y)}function u(S,A,y,w){const T=S.value,g=A+"_"+y;if(Array.isArray(T)){w[g]===void 0&&(w[g]=[]);const b=w[g];let k=!1;for(let L=0;L<T.length;L++)p(T[L],b,L)===!0&&(k=!0);return k}return p(T,w,g)}function p(S,A,y){if(A[y]===void 0)return typeof S=="number"||typeof S=="boolean"?A[y]=S:ArrayBuffer.isView(S)?A[y]=S.slice():A[y]=S.clone(),!0;{const w=A[y];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return A[y]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function _(S){const A=S.uniforms;let y=0;const w=16;for(let g=0,b=A.length;g<b;g++){const k=Array.isArray(A[g])?A[g]:[A[g]];for(let L=0,O=k.length;L<O;L++){const z=k[L],K=Array.isArray(z.value)?z.value:[z.value],C=Array.isArray(A[g])||Array.isArray(z.value);let W=y;for(let D=0,N=K.length;D<N;D++){const B=K[D],$=M(B,C),et=y%w,St=et%$.boundary,kt=et+St;y+=St,kt!==0&&w-kt<$.storage&&(y+=w-kt),D===0&&(W=y),y+=$.storage}const P=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new P((y-W)/Float32Array.BYTES_PER_ELEMENT),z.__offset=W}}const T=y%w;return T>0&&(y+=w-T),S.__size=y,S.__cache={},this}function M(S,A){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=16,y.storage=48):S.isMatrix4?(y.boundary=16,y.storage=64):S.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(y.boundary=16,y.storage=S.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(S){const A=S.target;A.removeEventListener("dispose",m),n.deleteBuffer(a[A.id]),delete a[A.id],delete s[A.id]}function f(){for(const S in a)n.deleteBuffer(a[S]);a={},s={}}return{bind:r,update:o,dispose:f}}const yx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Xn=null;function Ex(){return Xn===null&&(Xn=new Nd(yx,16,16,oa,Qn),Xn.name="DFG_LUT",Xn.minFilter=pn,Xn.magFilter=pn,Xn.wrapS=gi,Xn.wrapT=gi,Xn.generateMipmaps=!1,Xn.needsUpdate=!0),Xn}class Tx{constructor(t={}){const{canvas:e=zf(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=_n}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=r;const M=p,m=new Set([Jl,$l,jl]),f=new Set([_n,Jn,bs,Va,Yl,ql]),S=new Uint32Array(4),A=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let w=null,T=null;const g=[],b=[];let k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let O=!1,z=null,K=null,C=null,W=null;this._outputColorSpace=sn;let P=0,D=0,N=null,B=-1,$=null;const et=new xe,St=new xe;let kt=null;const j=new Bt(0);let Y=0,at=e.width,Tt=e.height,rt=1,Nt=null,ve=null;const Pt=new xe(0,0,at,Tt),se=new xe(0,0,at,Tt);let le=!1;const Zt=new Es,ze=new ic;let we=!1,un=!1;const me=new ae,Vn=new F,Ie=new xe,Sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bn=!1;function yn(){return N===null?rt:1}let U=i;function En(v,I){return e.getContext(v,I)}let fe,pe,pt,Re,It,Ot,E,x,G,nt,tt,ot,ht,Z,J,ct,R,Q,q,ut,st,lt,Rt;try{const v={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Vl}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),U===null){const I="webgl2";if(U=En(I,v),U===null)throw En(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(v){throw e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),ee("WebGLRenderer: "+v.message),v}function Wt(){fe=new Rg(U),fe.init(),st=new mx(U,fe),pe=new _g(U,fe,t,st),pt=new fx(U,fe),pe.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),K=U.createFramebuffer(),C=U.createFramebuffer(),W=U.createFramebuffer(),Re=new Lg(U),It=new Q_,Ot=new px(U,fe,pt,It,pe,st,Re),E=new wg(L),x=new Ip(U),lt=new mg(U,x),G=new Pg(U,x,Re,lt),nt=new Ig(U,G,x,lt,Re),Q=new Dg(U,pe,Ot),J=new xg(It),tt=new J_(L,E,fe,pe,lt,J),ot=new Sx(L,It),ht=new ex,Z=new ox(fe),R=new pg(L,E,pt,nt,_,l),ct=new hx(L,nt,pe),Rt=new bx(U,Re,pe,pt),q=new gg(U,fe,Re),ut=new Cg(U,fe,Re),Re.programs=tt.programs,L.capabilities=pe,L.extensions=fe,L.properties=It,L.renderLists=ht,L.shadowMap=ct,L.state=pt,L.info=Re}M!==_n&&(k=new Ug(M,e.width,e.height,o,a,s));const it=new vx(L,U);this.xr=it,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const v=fe.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=fe.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(v){v!==void 0&&(rt=v,this.setSize(at,Tt,!1))},this.getSize=function(v){return v.set(at,Tt)},this.setSize=function(v,I,X=!0){if(it.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}at=v,Tt=I,e.width=Math.floor(v*rt),e.height=Math.floor(I*rt),X===!0&&(e.style.width=v+"px",e.style.height=I+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(at*rt,Tt*rt).floor()},this.setDrawingBufferSize=function(v,I,X){at=v,Tt=I,rt=X,e.width=Math.floor(v*X),e.height=Math.floor(I*X),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(M===_n){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(et)},this.getViewport=function(v){return v.copy(Pt)},this.setViewport=function(v,I,X,H){v.isVector4?Pt.set(v.x,v.y,v.z,v.w):Pt.set(v,I,X,H),pt.viewport(et.copy(Pt).multiplyScalar(yn()).round())},this.getScissor=function(v){return v.copy(se)},this.setScissor=function(v,I,X,H){v.isVector4?se.set(v.x,v.y,v.z,v.w):se.set(v,I,X,H),pt.scissor(St.copy(se).multiplyScalar(yn()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(v){pt.setScissorTest(le=v)},this.setOpaqueSort=function(v){Nt=v},this.setTransparentSort=function(v){ve=v},this.getClearColor=function(v){return v.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,X=!0){let H=0;if(v){let V=!1;if(N!==null){const ft=N.texture.format;V=m.has(ft)}if(V){const ft=N.texture.type,bt=f.has(ft),dt=R.getClearColor(),vt=R.getClearAlpha(),At=dt.r,zt=dt.g,jt=dt.b;bt?(S[0]=At,S[1]=zt,S[2]=jt,S[3]=vt,U.clearBufferuiv(U.COLOR,0,S)):(A[0]=At,A[1]=zt,A[2]=jt,A[3]=vt,U.clearBufferiv(U.COLOR,0,A))}else H|=U.COLOR_BUFFER_BIT}I&&(H|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),z=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),R.dispose(),ht.dispose(),Z.dispose(),Ot.dispose(),It.dispose(),E.dispose(),nt.dispose(),G.dispose(),lt.dispose(),Rt.dispose(),tt.dispose(),it.dispose(),it.removeEventListener("sessionstart",Dc),it.removeEventListener("sessionend",Ic),qi.stop()};function Lt(v){v.preventDefault(),Ur("WebGLRenderer: Context Lost."),O=!0}function Gt(){Ur("WebGLRenderer: Context Restored."),O=!1;const v=Re.autoReset,I=ct.enabled,X=ct.autoUpdate,H=ct.needsUpdate,V=ct.type;Wt(),Re.autoReset=v,ct.enabled=I,ct.autoUpdate=X,ct.needsUpdate=H,ct.type=V}function _t(v){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function re(v){const I=v.target;I.removeEventListener("dispose",re),Ne(I)}function Ne(v){Ai(v),It.remove(v)}function Ai(v){const I=It.get(v).programs;I!==void 0&&(I.forEach(function(X){tt.releaseProgram(X)}),v.isShaderMaterial&&tt.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,X,H,V,ft){I===null&&(I=Sn);const bt=V.isMesh&&V.matrixWorld.determinantAffine()<0,dt=af(v,I,X,H,V);pt.setMaterial(H,bt);let vt=X.index,At=1;if(H.wireframe===!0){if(vt=G.getWireframeAttribute(X),vt===void 0)return;At=2}const zt=X.drawRange,jt=X.attributes.position;let yt=zt.start*At,$t=(zt.start+zt.count)*At;ft!==null&&(yt=Math.max(yt,ft.start*At),$t=Math.min($t,(ft.start+ft.count)*At)),vt!==null?(yt=Math.max(yt,0),$t=Math.min($t,vt.count)):jt!=null&&(yt=Math.max(yt,0),$t=Math.min($t,jt.count));const Ee=$t-yt;if(Ee<0||Ee===1/0)return;lt.setup(V,H,dt,X,vt);let ue,ce=q;if(vt!==null&&(ue=x.get(vt),ce=ut,ce.setIndex(ue)),V.isMesh)H.wireframe===!0?(pt.setLineWidth(H.wireframeLinewidth*yn()),ce.setMode(U.LINES)):ce.setMode(U.TRIANGLES);else if(V.isLine){let Ve=H.linewidth;Ve===void 0&&(Ve=1),pt.setLineWidth(Ve*yn()),V.isLineSegments?ce.setMode(U.LINES):V.isLineLoop?ce.setMode(U.LINE_LOOP):ce.setMode(U.LINE_STRIP)}else V.isPoints?ce.setMode(U.POINTS):V.isSprite&&ce.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))ce.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ve=V._multiDrawStarts,Et=V._multiDrawCounts,Qe=V._multiDrawCount,ne=vt?x.get(vt).bytesPerElement:1,Zi=It.get(H).currentProgram.getUniforms();for(let We=0;We<Qe;We++)Zi.setValue(U,"_gl_DrawID",We),ce.render(Ve[We]/ne,Et[We])}else if(V.isInstancedMesh)ce.renderInstances(yt,Ee,V.count);else if(X.isInstancedBufferGeometry){const Ve=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Et=Math.min(X.instanceCount,Ve);ce.renderInstances(yt,Ee,Et)}else ce.render(yt,Ee)};function Lc(v,I,X,H){z!==null&&v.isNodeMaterial&&z.setObject(H,v),we===!0&&J.setState(v,X,!1),v.transparent===!0&&v.side===Yn&&v.forceSinglePass===!1?(v.side=ln,v.needsUpdate=!0,Qa(v,I,H),v.side=ra,v.needsUpdate=!0,Qa(v,I,H),v.side=Yn):Qa(v,I,H)}this.compile=function(v,I,X=null){X===null&&(X=v),z!==null&&z.renderStart(v,I,X),T=Z.get(X),T.init(I),b.push(T),X.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),v!==X&&v.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),z!==null&&z.updateLights(T.state.lightsArray),un=this.localClippingEnabled,we=J.init(this.clippingPlanes,un),we===!0&&J.setGlobalState(this.clippingPlanes,I),z!==null&&ct.render(T.state.shadowsArray,X,I);const H=new Set;return v.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ft=V.material;if(ft)if(Array.isArray(ft))for(let bt=0;bt<ft.length;bt++){const dt=ft[bt];Lc(dt,X,I,V),H.add(dt)}else Lc(ft,X,I,V),H.add(ft)}),T=b.pop(),z!==null&&z.renderEnd(),H},this.compileAsync=function(v,I,X=null){const H=this.compile(v,I,X);return new Promise(V=>{function ft(){if(H.forEach(function(bt){const vt=It.get(bt).currentProgram;(vt===void 0||vt.isReady())&&H.delete(bt)}),H.size===0){V(v);return}setTimeout(ft,10)}fe.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let lo=null;function ef(v){lo&&lo(v)}function Dc(){qi.stop()}function Ic(){qi.start()}const qi=new Gd;qi.setAnimationLoop(ef),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(v){lo=v,it.setAnimationLoop(v),v===null?qi.stop():qi.start()},it.addEventListener("sessionstart",Dc),it.addEventListener("sessionend",Ic),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;z!==null&&z.renderStart(v,I);const X=it.enabled===!0&&it.isPresenting===!0,H=k!==null&&(N===null||X)&&k.begin(L,N);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(I),I=it.getCamera()),v.isScene===!0&&v.onBeforeRender(L,v,I,N),T=Z.get(v,b.length),T.init(I),T.state.textureUnits=Ot.getTextureUnits(),b.push(T),me.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?ze.setFromArrayCamera(I):Zt.setFromProjectionMatrix(me,Bn,I.reversedDepth),un=this.localClippingEnabled,we=J.init(this.clippingPlanes,un),w=ht.get(v,g.length),w.init(),g.push(w),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){const bt=L.xr.getDepthSensingMesh();bt!==null&&co(bt,I,-1/0,L.sortObjects)}co(v,I,0,L.sortObjects),w.finish(),z!==null&&z.updateLights(T.state.lightsArray),L.sortObjects===!0&&w.sort(Nt,ve),bn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,bn&&R.addToRenderList(w,v),this.info.autoReset===!0&&this.info.reset(),we===!0&&J.beginShadows();const V=T.state.shadowsArray;if(ct.render(V,v,I),we===!0&&J.endShadows(),(H&&k.hasRenderPass())===!1){const bt=w.opaque,dt=w.transmissive;if(T.setupLights(),I.isArrayCamera){const vt=I.cameras;if(dt.length>0)for(let At=0,zt=vt.length;At<zt;At++){const jt=vt[At];Uc(bt,dt,v,jt)}bn&&R.render(v);for(let At=0,zt=vt.length;At<zt;At++){const jt=vt[At];Nc(w,v,jt,jt.viewport)}}else dt.length>0&&Uc(bt,dt,v,I),bn&&R.render(v),Nc(w,v,I)}N!==null&&D===0&&(Ot.updateMultisampleRenderTarget(N),Ot.updateRenderTargetMipmap(N)),H&&k.end(L),v.isScene===!0&&v.onAfterRender(L,v,I),lt.resetDefaultState(),B=-1,$=null,b.pop(),b.length>0?(T=b[b.length-1],Ot.setTextureUnits(T.state.textureUnits),we===!0&&J.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,z!==null&&z.renderEnd()};function co(v,I,X,H){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)X=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)T.pushLight(v),v.castShadow&&T.pushShadow(v);else if(v.isSprite){const bt=I.isArrayCamera?ze:Zt;if(!v.frustumCulled||v.intersectsFrustum(bt)){H&&Ie.setFromMatrixPosition(v.matrixWorld).applyMatrix4(me);const dt=nt.update(v),vt=v.material;vt.visible&&w.push(v,dt,vt,X,Ie.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){const bt=I.isArrayCamera?ze:Zt;if(!v.frustumCulled||v.intersectsFrustum(bt)){const dt=nt.update(v),vt=v.material;if(H&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ie.copy(v.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ie.copy(dt.boundingSphere.center)),Ie.applyMatrix4(v.matrixWorld).applyMatrix4(me)),Array.isArray(vt)){const At=dt.groups;for(let zt=0,jt=At.length;zt<jt;zt++){const yt=At[zt],$t=vt[yt.materialIndex];$t&&$t.visible&&w.push(v,dt,$t,X,Ie.z,yt,I)}}else vt.visible&&w.push(v,dt,vt,X,Ie.z,null,I)}}}const ft=v.children;for(let bt=0,dt=ft.length;bt<dt;bt++)co(ft[bt],I,X,H)}function Nc(v,I,X,H){const{opaque:V,transmissive:ft,transparent:bt}=v;T.setupLightsView(X),we===!0&&J.setGlobalState(L.clippingPlanes,X),H&&pt.viewport(et.copy(H)),V.length>0&&Hs(V,I,X),ft.length>0&&Hs(ft,I,X),bt.length>0&&Hs(bt,I,X),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Uc(v,I,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){const yt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new $n(1,1,{generateMipmaps:!0,type:yt?Qn:_n,minFilter:Fi,samples:Math.max(4,pe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}const ft=T.state.transmissionRenderTarget[H.id],bt=H.viewport||et;ft.setSize(bt.z*L.transmissionResolutionScale,bt.w*L.transmissionResolutionScale);const dt=L.getRenderTarget(),vt=L.getActiveCubeFace(),At=L.getActiveMipmapLevel();L.setRenderTarget(ft),L.getClearColor(j),Y=L.getClearAlpha(),Y<1&&L.setClearColor(16777215,.5),L.clear(),bn&&R.render(X);const zt=L.toneMapping;L.toneMapping=Mi;const jt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),we===!0&&J.setGlobalState(L.clippingPlanes,H),Hs(v,X,H),Ot.updateMultisampleRenderTarget(ft),Ot.updateRenderTargetMipmap(ft),fe.has("WEBGL_multisampled_render_to_texture")===!1){let yt=!1;for(let $t=0,Ee=I.length;$t<Ee;$t++){const ue=I[$t],{object:ce,geometry:Ve,material:Et,group:Qe}=ue;if(Et.side===Yn&&ce.layers.test(H.layers)){const ne=Et.side;Et.side=ln,Et.needsUpdate=!0,kc(ce,X,H,Ve,Et,Qe),Et.side=ne,Et.needsUpdate=!0,yt=!0}}yt===!0&&(Ot.updateMultisampleRenderTarget(ft),Ot.updateRenderTargetMipmap(ft))}L.setRenderTarget(dt,vt,At),L.setClearColor(j,Y),jt!==void 0&&(H.viewport=jt),L.toneMapping=zt}function Hs(v,I,X){const H=I.isScene===!0?I.overrideMaterial:null;for(let V=0,ft=v.length;V<ft;V++){const bt=v[V],{object:dt,geometry:vt,group:At}=bt;let zt=bt.material;zt.allowOverride===!0&&H!==null&&(zt=H),dt.layers.test(X.layers)&&kc(dt,I,X,vt,zt,At)}}function kc(v,I,X,H,V,ft){z!==null&&V.isNodeMaterial&&z.setObject(v,V),v.onBeforeRender(L,I,X,H,V,ft),v.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),V.onBeforeRender(L,I,X,H,v,ft),V.transparent===!0&&V.side===Yn&&V.forceSinglePass===!1?(V.side=ln,V.needsUpdate=!0,L.renderBufferDirect(X,I,H,V,v,ft),V.side=ra,V.needsUpdate=!0,L.renderBufferDirect(X,I,H,V,v,ft),V.side=Yn):L.renderBufferDirect(X,I,H,V,v,ft),v.onAfterRender(L,I,X,H,V,ft)}function Oc(v){let I=0;for(const X of v)X.texture!==null&&I++;return I}function Qa(v,I,X){I.isScene!==!0&&(I=Sn);const H=It.get(v),V=T.state.lights,ft=T.state.shadowsArray,bt=V.state.version,dt=tt.getParameters(v,V.state,ft,I,X,T.state.lightProbeGridArray),vt=tt.getProgramCacheKey(dt);let At=H.programs;H.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,H.fog=I.fog;const zt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;H.envMap=E.get(v.envMap||H.environment,zt),H.envMapRotation=H.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,At===void 0&&(v.addEventListener("dispose",re),At=new Map,H.programs=At,H.programVariants=new Map);let jt=At.get(vt);if(jt!==void 0){if(H.currentProgram===jt&&H.lightsStateVersion===bt)return Bc(v,dt),jt}else dt.uniforms=tt.getUniforms(v),z!==null&&v.isNodeMaterial&&z.build(v,X,dt),v.onBeforeCompile(dt,L),jt=tt.acquireProgram(dt,vt),At.set(vt,jt),H.uniforms=dt.uniforms;const yt=H.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(yt.clippingPlanes=J.uniform),Bc(v,dt),H.needsLights=rf(v),H.lightsStateVersion=bt,H.needsLights&&(yt.ambientLightColor.value=V.state.ambient,yt.lightProbe.value=V.state.probe,yt.sunLights.value=V.state.sun,yt.sunLightShadows.value=V.state.sunShadow,yt.directionalLights.value=V.state.directional,yt.directionalLightShadows.value=V.state.directionalShadow,yt.spotLights.value=V.state.spot,yt.spotLightShadows.value=V.state.spotShadow,yt.rectAreaLights.value=V.state.rectArea,yt.ltc_1.value=V.state.rectAreaLTC1,yt.ltc_2.value=V.state.rectAreaLTC2,yt.pointLights.value=V.state.point,yt.pointLightShadows.value=V.state.pointShadow,yt.hemisphereLights.value=V.state.hemi,yt.sunShadowMatrix.value=V.state.sunShadowMatrix,yt.sunShadowCascade.value=V.state.sunShadowCascade,yt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,yt.spotLightMatrix.value=V.state.spotLightMatrix,yt.spotLightMap.value=V.state.spotLightMap,yt.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Oc(T.state.lightProbeGridArray),H.currentProgram=jt,H.uniformsList=null,jt}function nf(v,I,X,H,V){const ft=It.get(v),bt=ft.currentProgram.id+","+H+","+V;let dt=ft.programVariants.get(bt);return dt===void 0?(dt=Qa(v,I,X),ft.programVariants.set(bt,dt)):(ft.currentProgram=dt,ft.uniformsList=null,ft.outputColorSpace=H,ft.toneMapping=V),dt}function Fc(v){if(v.uniformsList===null){const I=v.currentProgram.getUniforms();v.uniformsList=Ar.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function Bc(v,I){const X=It.get(v);X.outputColorSpace=I.outputColorSpace,X.batching=I.batching,X.batchingColor=I.batchingColor,X.instancing=I.instancing,X.instancingColor=I.instancingColor,X.instancingMorph=I.instancingMorph,X.skinning=I.skinning,X.morphTargets=I.morphTargets,X.morphNormals=I.morphNormals,X.morphColors=I.morphColors,X.morphTargetsCount=I.morphTargetsCount,X.numClippingPlanes=I.numClippingPlanes,X.numIntersection=I.numClipIntersection,X.vertexAlphas=I.vertexAlphas,X.vertexTangents=I.vertexTangents,X.toneMapping=I.toneMapping}function af(v,I,X,H,V){I.isScene!==!0&&(I=Sn),Ot.resetTextureUnits();const ft=I.fog,bt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?I.environment:null,dt=N===null?L.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Jt.workingColorSpace,vt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,At=E.get(H.envMap||bt,vt),zt=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,jt=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),yt=!!X.morphAttributes.position,$t=!!X.morphAttributes.normal,Ee=!!X.morphAttributes.color;let ue=Mi;H.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(ue=L.toneMapping);const ce=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ve=ce!==void 0?ce.length:0,Et=It.get(H),Qe=T.state.lights;if(we===!0&&(un===!0||v!==$)){const ge=v===$&&H.id===B;J.setState(H,v,ge)}let ne=!1,Zi=!1;H.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==Qe.state.version||V.isBatchedMesh&&Et.batching===!1||!V.isBatchedMesh&&Et.batching===!0||V.isBatchedMesh&&Et.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Et.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Et.instancing===!1||!V.isInstancedMesh&&Et.instancing===!0||V.isSkinnedMesh&&Et.skinning===!1||!V.isSkinnedMesh&&Et.skinning===!0||V.isInstancedMesh&&Et.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Et.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Et.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Et.instancingMorph===!1&&V.morphTexture!==null||Et.envMap!==At||H.fog===!0&&Et.fog!==ft||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==J.numPlanes||Et.numIntersection!==J.numIntersection)||Et.vertexAlphas!==zt||Et.vertexTangents!==jt||Et.morphTargets!==yt||Et.morphNormals!==$t||Et.morphColors!==Ee||Et.morphTargetsCount!==Ve||Et.numLightProbeGrids!==Oc(T.state.lightProbeGridArray)?ne=!0:(Et.outputColorSpace!==dt||Et.toneMapping!==ue)&&(Zi=!0):(ne=!0,Et.__version=H.version);let We=Et.currentProgram;(ne===!0||Zi===!0)&&(We=Zi===!0?nf(H,I,V,dt,ue):Qa(H,I,V),z&&H.isNodeMaterial&&z.onUpdateProgram(H,We,Et));let Gs=!1,wi=!1,ji=!1;const te=We.getUniforms(),He=Et.uniforms;if(pt.useProgram(We.program)&&(Gs=!0,wi=!0,ji=!0),H.id!==B&&(B=H.id,wi=!0),Gs||$!==v){pt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),te.setValue(U,"projectionMatrix",v.projectionMatrix),te.setValue(U,"viewMatrix",v.matrixWorldInverse);const Ue=te.map.cameraPosition;Ue!==void 0&&Ue.setValue(U,Vn.setFromMatrixPosition(v.matrixWorld)),pe.logarithmicDepthBuffer&&te.setValue(U,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&te.setValue(U,"isOrthographic",v.isOrthographicCamera===!0),$!==v&&($=v,wi=!0,ji=!0)}if(Et.needsLights&&(Qe.state.sunShadowMap.length>0&&te.setValue(U,"sunShadowMap",Qe.state.sunShadowMap,Ot),Qe.state.directionalShadowMap.length>0&&te.setValue(U,"directionalShadowMap",Qe.state.directionalShadowMap,Ot),Qe.state.spotShadowMap.length>0&&te.setValue(U,"spotShadowMap",Qe.state.spotShadowMap,Ot),Qe.state.pointShadowMap.length>0&&te.setValue(U,"pointShadowMap",Qe.state.pointShadowMap,Ot)),V.isSkinnedMesh){te.setOptional(U,V,"bindMatrix"),te.setOptional(U,V,"bindMatrixInverse");const ge=V.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),te.setValue(U,"boneTexture",ge.boneTexture,Ot))}V.isBatchedMesh&&(te.setOptional(U,V,"batchingTexture"),te.setValue(U,"batchingTexture",V._matricesTexture,Ot),te.setOptional(U,V,"batchingIdTexture"),te.setValue(U,"batchingIdTexture",V._indirectTexture,Ot),te.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&te.setValue(U,"batchingColorTexture",V._colorsTexture,Ot));const Dn=X.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&Q.update(V,X,We),(wi||Et.receiveShadow!==V.receiveShadow)&&(Et.receiveShadow=V.receiveShadow,te.setValue(U,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&I.environment!==null&&(He.envMapIntensity.value=I.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=Ex()),wi){if(te.setValue(U,"toneMappingExposure",L.toneMappingExposure),Et.needsLights&&sf(He,ji),ft&&H.fog===!0&&ot.refreshFogUniforms(He,ft),ot.refreshMaterialUniforms(He,H,rt,Tt,T.state.transmissionRenderTarget[v.id]),Et.needsLights&&Et.numLightProbeGrids>0){const ge=y;let Ue=0;for(const ai of T.state.lightProbeGridArray)ai.texture!==null&&(ge.textures[Ue]=ai.texture,ge.min[Ue]=ai.boundingBox.min,ge.max[Ue]=ai.boundingBox.max,ge.resolution[Ue]=ai.resolution,Ue++);for(const ai in ge)ge[ai].length=Ue;He.probesSH.value=ge.textures,He.probesMin.value=ge.min,He.probesMax.value=ge.max,He.probesResolution.value=ge.resolution}Ar.upload(U,Fc(Et),He,Ot)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ar.upload(U,Fc(Et),He,Ot),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&te.setValue(U,"center",V.center),te.setValue(U,"modelViewMatrix",V.modelViewMatrix),te.setValue(U,"normalMatrix",V.normalMatrix),te.setValue(U,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){const ge=H.uniformsGroups;for(let Ue=0,ai=ge.length;Ue<ai;Ue++){const Hc=ge[Ue];Rt.update(Hc,We),Rt.bind(Hc,We)}}return We}function sf(v,I){v.ambientLightColor.needsUpdate=I,v.lightProbe.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function rf(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(v,I,X){const H=It.get(v);H.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),It.get(v.texture).__webglTexture=I,It.get(v.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){const X=It.get(v);X.__webglFramebuffer=I,X.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,X=0){N=v,P=I,D=X;let H=null,V=!1,ft=!1;if(v){const dt=It.get(v);if(dt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(U.FRAMEBUFFER,dt.__webglFramebuffer),et.copy(v.viewport),St.copy(v.scissor),kt=v.scissorTest,pt.viewport(et),pt.scissor(St),pt.setScissorTest(kt),B=-1;return}else if(dt.__webglFramebuffer===void 0)Ot.setupRenderTarget(v);else if(dt.__hasExternalTextures)Ot.rebindTextures(v,It.get(v.texture).__webglTexture,It.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const zt=v.depthTexture;if(dt.__boundDepthTexture!==zt){if(zt!==null&&It.has(zt)&&(v.width!==zt.image.width||v.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(v)}}const vt=v.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(ft=!0);const At=It.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(At[I])?H=At[I][X]:H=At[I],V=!0):v.samples>0&&Ot.useMultisampledRTT(v)===!1?H=It.get(v).__webglMultisampledFramebuffer:Array.isArray(At)?H=At[X]:H=At,et.copy(v.viewport),St.copy(v.scissor),kt=v.scissorTest}else et.copy(Pt).multiplyScalar(rt).floor(),St.copy(se).multiplyScalar(rt).floor(),kt=le;if(X!==0&&(H=K),pt.bindFramebuffer(U.FRAMEBUFFER,H)&&pt.drawBuffers(v,H),pt.viewport(et),pt.scissor(St),pt.setScissorTest(kt),V){const dt=It.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+I,dt.__webglTexture,X)}else if(ft){const dt=I;for(let vt=0;vt<v.textures.length;vt++){const At=It.get(v.textures[vt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+vt,At.__webglTexture,X,dt)}}else if(v!==null&&X!==0){const dt=It.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,dt.__webglTexture,X)}B=-1};function zc(v){const I=It.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=pe.textureFormatReadable(v.format),I.__typeReadable=pe.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,X,H,V,ft,bt,dt=0){if(!(v&&v.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=It.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&bt!==void 0&&(vt=vt[bt],Array.isArray(vt)&&(vt=vt[0])),vt){pt.bindFramebuffer(U.FRAMEBUFFER,vt);try{const At=v.textures[dt],zt=At.format,jt=At.type;v.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+dt);const yt=zc(At);if(yt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-H&&X>=0&&X<=v.height-V&&U.readPixels(I,X,H,V,st.convert(zt),st.convert(jt),ft)}finally{const At=N!==null?It.get(N).__webglFramebuffer:null;pt.bindFramebuffer(U.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(v,I,X,H,V,ft,bt,dt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=It.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&bt!==void 0&&(vt=vt[bt],Array.isArray(vt)&&(vt=vt[0])),vt)if(I>=0&&I<=v.width-H&&X>=0&&X<=v.height-V){pt.bindFramebuffer(U.FRAMEBUFFER,vt);const At=v.textures[dt],zt=At.format,jt=At.type;v.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+dt);const yt=zc(At);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $t=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,$t),U.bufferData(U.PIXEL_PACK_BUFFER,ft.byteLength,U.STREAM_READ),U.readPixels(I,X,H,V,st.convert(zt),st.convert(jt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const Ee=N!==null?It.get(N).__webglFramebuffer:null;pt.bindFramebuffer(U.FRAMEBUFFER,Ee);const ue=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Hf(U,ue,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,$t),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ft),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer($t),U.deleteSync(ue),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,X=0){const H=Math.pow(2,-X),V=Math.floor(v.image.width*H),ft=Math.floor(v.image.height*H),bt=I!==null?I.x:0,dt=I!==null?I.y:0;Ot.setTexture2D(v,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,bt,dt,V,ft),pt.unbindTexture()},this.copyTextureToTexture=function(v,I,X=null,H=null,V=0,ft=0){let bt,dt,vt,At,zt,jt,yt,$t,Ee;const ue=v.isCompressedTexture?v.mipmaps[ft]:v.image;if(X!==null)bt=X.max.x-X.min.x,dt=X.max.y-X.min.y,vt=X.isBox3?X.max.z-X.min.z:1,At=X.min.x,zt=X.min.y,jt=X.isBox3?X.min.z:0;else{const te=Math.pow(2,-V);bt=Math.floor(ue.width*te),dt=Math.floor(ue.height*te),v.isDataArrayTexture?vt=ue.depth:v.isData3DTexture?vt=Math.floor(ue.depth*te):vt=1,At=0,zt=0,jt=0}H!==null?(yt=H.x,$t=H.y,Ee=H.z):(yt=0,$t=0,Ee=0);const ce=st.convert(I.format),Ve=st.convert(I.type);let Et;I.isData3DTexture?(Ot.setTexture3D(I,0),Et=U.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ot.setTexture2DArray(I,0),Et=U.TEXTURE_2D_ARRAY):(Ot.setTexture2D(I,0),Et=U.TEXTURE_2D),pt.activeTexture(U.TEXTURE0),pt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,I.flipY),pt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),pt.pixelStorei(U.UNPACK_ALIGNMENT,I.unpackAlignment);const Qe=pt.getParameter(U.UNPACK_ROW_LENGTH),ne=pt.getParameter(U.UNPACK_IMAGE_HEIGHT),Zi=pt.getParameter(U.UNPACK_SKIP_PIXELS),We=pt.getParameter(U.UNPACK_SKIP_ROWS),Gs=pt.getParameter(U.UNPACK_SKIP_IMAGES);pt.pixelStorei(U.UNPACK_ROW_LENGTH,ue.width),pt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ue.height),pt.pixelStorei(U.UNPACK_SKIP_PIXELS,At),pt.pixelStorei(U.UNPACK_SKIP_ROWS,zt),pt.pixelStorei(U.UNPACK_SKIP_IMAGES,jt);const wi=v.isDataArrayTexture||v.isData3DTexture,ji=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){const te=It.get(v),He=It.get(I),Dn=It.get(te.__renderTarget),ge=It.get(He.__renderTarget);pt.bindFramebuffer(U.READ_FRAMEBUFFER,Dn.__webglFramebuffer),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ue=0;Ue<vt;Ue++)wi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.get(v).__webglTexture,V,jt+Ue),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.get(I).__webglTexture,ft,Ee+Ue)),U.blitFramebuffer(At,zt,At+bt,zt+dt,yt,$t,yt+bt,$t+dt,U.DEPTH_BUFFER_BIT,U.NEAREST);pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||v.isRenderTargetTexture||It.has(v)){const te=It.get(v),He=It.get(I);pt.bindFramebuffer(U.READ_FRAMEBUFFER,C),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,W);for(let Dn=0;Dn<vt;Dn++)wi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,te.__webglTexture,V,jt+Dn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,te.__webglTexture,V),ji?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.__webglTexture,ft,Ee+Dn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,He.__webglTexture,ft),V!==0?U.blitFramebuffer(At,zt,At+bt,zt+dt,yt,$t,yt+bt,$t+dt,U.COLOR_BUFFER_BIT,U.NEAREST):ji?U.copyTexSubImage3D(Et,ft,yt,$t,Ee+Dn,At,zt,bt,dt):U.copyTexSubImage2D(Et,ft,yt,$t,At,zt,bt,dt);pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ji?v.isDataTexture||v.isData3DTexture?U.texSubImage3D(Et,ft,yt,$t,Ee,bt,dt,vt,ce,Ve,ue.data):I.isCompressedArrayTexture?U.compressedTexSubImage3D(Et,ft,yt,$t,Ee,bt,dt,vt,ce,ue.data):U.texSubImage3D(Et,ft,yt,$t,Ee,bt,dt,vt,ce,Ve,ue):v.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ft,yt,$t,bt,dt,ce,Ve,ue.data):v.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ft,yt,$t,ue.width,ue.height,ce,ue.data):U.texSubImage2D(U.TEXTURE_2D,ft,yt,$t,bt,dt,ce,Ve,ue);pt.pixelStorei(U.UNPACK_ROW_LENGTH,Qe),pt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ne),pt.pixelStorei(U.UNPACK_SKIP_PIXELS,Zi),pt.pixelStorei(U.UNPACK_SKIP_ROWS,We),pt.pixelStorei(U.UNPACK_SKIP_IMAGES,Gs),ft===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&U.generateMipmap(Et),pt.unbindTexture()},this.initRenderTarget=function(v){It.get(v).__webglFramebuffer===void 0&&Ot.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ot.setTextureCube(v,0):v.isData3DTexture?Ot.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ot.setTexture2DArray(v,0):Ot.setTexture2D(v,0),pt.unbindTexture()},this.resetState=function(){P=0,D=0,N=null,pt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}const Wu={type:"change"},lc={type:"start"},Qd={type:"end"},mr=new nc,Xu=new hi,Ax=Math.cos(70*Xf.DEG2RAD),Pe=new F,dn=2*Math.PI,ie={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},zo=1e-6;class wx extends Lp{constructor(t,e=null){super(t,e),this.state=ie.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Oa.ROTATE,MIDDLE:Oa.DOLLY,RIGHT:Oa.PAN},this.touches={ONE:Na.ROTATE,TWO:Na.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new yi,this._lastTargetPosition=new F,this._quat=new yi().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Su,this._sphericalDelta=new Su,this._scale=1,this._panOffset=new F,this._rotateStart=new Ct,this._rotateEnd=new Ct,this._rotateDelta=new Ct,this._panStart=new Ct,this._panEnd=new Ct,this._panDelta=new Ct,this._dollyStart=new Ct,this._dollyEnd=new Ct,this._dollyDelta=new Ct,this._dollyDirection=new F,this._mouse=new Ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Px.bind(this),this._onPointerDown=Rx.bind(this),this._onPointerUp=Cx.bind(this),this._onContextMenu=Ox.bind(this),this._onMouseWheel=Ix.bind(this),this._onKeyDown=Nx.bind(this),this._onTouchStart=Ux.bind(this),this._onTouchMove=kx.bind(this),this._onMouseDown=Lx.bind(this),this._onMouseMove=Dx.bind(this),this._interceptControlDown=Fx.bind(this),this._interceptControlUp=Bx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ie.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wu),this.update(),this.state=ie.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;Pe.copy(e).sub(this.target),Pe.applyQuaternion(this._quat),this._spherical.setFromVector3(Pe),this.autoRotate&&this.state===ie.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(i)&&isFinite(a)&&(i<-Math.PI?i+=dn:i>Math.PI&&(i-=dn),a<-Math.PI?a+=dn:a>Math.PI&&(a-=dn),i<=a?this._spherical.theta=Math.max(i,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+a)/2?Math.max(i,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Pe.setFromSpherical(this._spherical),Pe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Pe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=Pe.length();r=this._clampDistance(o*this._scale);const l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=Pe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(mr.origin.copy(this.object.position),mr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(mr.direction))<Ax?this.object.lookAt(this.target):(Xu.setFromNormalAndCoplanarPoint(this.object.up,this.target),mr.intersectPlane(Xu,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>zo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>zo||this._lastTargetPosition.distanceToSquared(this.target)>zo?(this.dispatchEvent(Wu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?dn/60*this.autoRotateSpeed*t:dn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Pe.setFromMatrixColumn(e,0),Pe.multiplyScalar(-t),this._panOffset.add(Pe)}_panUp(t,e){this.screenSpacePanning===!0?Pe.setFromMatrixColumn(e,1):(Pe.setFromMatrixColumn(e,0),Pe.crossVectors(this.object.up,Pe)),Pe.multiplyScalar(t),this._panOffset.add(Pe)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;Pe.copy(a).sub(this.target);let s=Pe.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/i.clientHeight,this.object.matrix),this._panUp(2*e*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),a=t-i.left,s=e-i.top,r=i.width,o=i.height;this._mouse.x=a/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._rotateStart.set(i,a)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._panStart.set(i,a)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,a=t.pageY-e.y,s=Math.sqrt(i*i+a*a);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),a=.5*(t.pageX+i.x),s=.5*(t.pageY+i.y);this._rotateEnd.set(a,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._panEnd.set(i,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,a=t.pageY-e.y,s=Math.sqrt(i*i+a*a);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Rx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Px(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Cx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qd),this.state=ie.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Lx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Oa.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ie.DOLLY;break;case Oa.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ie.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ie.ROTATE}break;case Oa.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ie.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ie.PAN}break;default:this.state=ie.NONE}this.state!==ie.NONE&&this.dispatchEvent(lc)}function Dx(n){switch(this.state){case ie.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ie.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ie.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Ix(n){this.enabled===!1||this.enableZoom===!1||this.state!==ie.NONE||(n.preventDefault(),this.dispatchEvent(lc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Qd))}function Nx(n){this.enabled!==!1&&this._handleKeyDown(n)}function Ux(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Na.ROTATE:if(this.enableRotate===!1){this.state=ie.NONE;break}this._handleTouchStartRotate(n),this.state=ie.TOUCH_ROTATE;break;case Na.PAN:if(this.enablePan===!1){this.state=ie.NONE;break}this._handleTouchStartPan(n),this.state=ie.TOUCH_PAN;break;default:this.state=ie.NONE}break;case 2:switch(this.touches.TWO){case Na.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ie.TOUCH_DOLLY_PAN;break;case Na.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ie.TOUCH_DOLLY_ROTATE;break;default:this.state=ie.NONE}break;default:this.state=ie.NONE}this.state!==ie.NONE&&this.dispatchEvent(lc)}function kx(n){switch(this._trackPointer(n),this.state){case ie.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ie.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ie.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ie.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ie.NONE}}function Ox(n){this.enabled!==!1&&n.preventDefault()}function Fx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Bx(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function zx(){try{const n=location.hostname||"";if(/crazygames\.com$/i.test(n))return"crazygames";if(/poki\.com$/i.test(n))return"poki";if(/itch\.io$/i.test(n)||/\.itch\.zone$/i.test(n))return"itch"}catch{}return"web"}const Hx={nama:zx(),get isPortal(){return this.nama!=="web"},loadingSelesai(){},gameplayMulai(){}};function Gx(n){const{kepalaAksi:t,barisPanel:e,infoAksi:i,escHtml:a,fmt:s,aksiPanel:r,aksiIsi:o,panggilAksi:l,toast:c,lepasPointerLock:h}=n,d=()=>window.__pemainGame||{},u=P=>"Rp"+s(P||0),p=P=>P?new Date(P).toLocaleString("id-ID",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",timeZone:"Asia/Jakarta"}):"-";function _(P,D){const N=document.createElement("input");return N.type="number",N.min="0",N.placeholder=P,N.value=D||"",N.style.cssText="width:100%;box-sizing:border-box;margin-top:8px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);color:var(--txt);border-radius:10px;padding:9px 11px;font-family:inherit;font-size:13px",o.appendChild(N),N}function M(P,D){const N=document.createElement("button");return N.className="abtn",N.innerHTML=P,N.onclick=()=>D(N),o.appendChild(N),N}function m(){return d().token?!1:(e("🔐 Login dulu: chat .web di WA, tap link Game dari DM — abis itu tombol di sini langsung jalan."),!0)}function f(){const P=d().eventKota;if(t("🎉 Event Kota — Alun-Alun","Proyek kota bareng warga + festival/krisis pasar dari berita bot. Reward dari APBN, ada batasnya, bukan duit dari udara."),!P){e("Data event lagi nyambung ke bot… login .web dulu / tunggu bentar."),r.style.display="block";return}const D=P.proyek;if(D){if(e("🏗️ PROYEK: "+D.nama+" ["+D.id+"]",!0),e("💰 Dana terkumpul "+u(D.terkumpulDana)+" / "+u(D.targetDana)+" ("+D.persenDana+`%)
🧱 Bahan: `+D.bahan.map(N=>N.nama+" "+N.terkumpul+"/"+N.target).join(" • ")+`
👥 `+D.kontributor+" kontributor • reward pool est. "+u(D.rewardPoolEst)+` dari APBN (maks Rp10jt, dibagi pro-rata)
⏰ Deadline `+p(D.deadline)+` WIB — gagal target = setoran balik penuh
Kontribusi lu: ±`+u(D.sayaNilai)+" (cap nilai dihitung "+u(D.capNilai)+"/pemain, min "+u(D.minReward)+" buat ikut reward)").style.whiteSpace="pre-line",!m()){const N=_("Nominal setor dana (min 10.000)",1e5);M("🏗️ <b>Setor Dana Proyek</b>",B=>l({aksi:"event_setor_dana",nominal:Math.floor(Number(N.value)||0)},B));for(const B of D.bahan)B.terkumpul>=B.target||M("🧱 <b>Setor "+a(B.nama)+" ×10</b><br><span style='color:var(--mut);font-size:11.5px'>Dari tas barang lu • terkumpul "+B.terkumpul+"/"+B.target+"</span>",$=>l({aksi:"event_setor_bahan",barang:B.id,qty:10},$))}}else e("🏗️ Lagi ga ada proyek kota aktif — proyek baru dibuka besok. Cek lagi nanti!");if(P.festival&&(e("🎉 FESTIVAL BURSA lagi jalan!",!0),e("📰 "+P.festival.teks+`
Kumpul di Alun-Alun — klaim jajan Rp10–25rb dari APBN (1x/pemain, budget total Rp1jt/event).`).style.whiteSpace="pre-line",m()||M(P.festival.sudahKlaim?"🎉 <b>Jajan festival udah diklaim</b>":"🎉 <b>Klaim Jajan Festival</b>",N=>{P.festival.sudahKlaim||l({aksi:"event_klaim_festival"},N)})),P.krisis&&(e("🆘 KRISIS PASAR!",!0),e("📰 "+P.krisis.teks+`
Bantuan Rp15–30rb dari APBN buat warga saldo < Rp5jt (1x/pemain, budget total Rp1jt/event).`).style.whiteSpace="pre-line",m()||M(P.krisis.sudahKlaim?"🆘 <b>Bantuan krisis udah diklaim</b>":"🆘 <b>Klaim Bantuan Krisis</b>",N=>{P.krisis.sudahKlaim||l({aksi:"event_klaim_krisis"},N)})),P.berita&&P.berita.length){e("📰 Kabar pasar terakhir:",!0);for(const N of P.berita)e("• "+N.teks)}if(P.riwayat&&P.riwayat.length){e("🏁 Proyek sebelumnya:",!0);for(const N of P.riwayat)e((N.sukses?"✅ ":"↩️ ")+N.nama+" — "+N.kontributor+" kontributor"+(N.sukses?", reward "+u(N.reward):", setoran dikembalikan"))}r.style.display="block"}function S(){const P=d().perusahaanSaya;if(t("🏢 Panel CEO Perusahaan","Dana, karyawan, produksi — aksi dasar sama persis kayak WA (.perusahaan / .pabrik)."),!P){e("Lu belum punya perusahaan. Bikin lewat WA: .perusahaan buat NAMA / KODE (tier Basic ke atas, 1 orang 1 perusahaan) — habis itu panel ini langsung keisi."),r.style.display="block";return}e("🏢 "+P.nama+" ("+P.kode+")"+(P.listing?" • saham "+u(P.hargaSaham):" • belum listing"),!0),e("💼 Dana perusahaan: "+u(P.dana)+`
📊 Arus tercatat: masuk `+u(P.masukTotal)+" • keluar "+u(P.keluarTotal)+" (laba/rugi "+u(P.masukTotal-P.keluarTotal)+`)
🏭 Pabrik `+P.pabrik+" • 🏪 cabang "+P.cabang+(P.toko?" • toko "+P.toko:"")+" • kinerja untung "+P.kinerja.untung+" / rugi "+P.kinerja.rugi).style.whiteSpace="pre-line",e("👥 Karyawan ("+P.karyawan.length+"):",!0),P.karyawan.length||e("Belum ada karyawan — warga bisa lamar lewat panel Lowongan.");for(const D of P.karyawan)e("• "+D.nama+" — "+D.jabatan+" • Lv"+D.level);if(P.produksi&&P.produksi.length){e("🏭 Lini produksi:",!0);for(const D of P.produksi)e(D.ikon+" "+D.nama+" ×"+D.jumlah+(D.cdSisaMenit>0?" — siap lagi "+D.cdSisaMenit+" menit":" — SIAP produksi"))}if(!m()){const D=_("Nominal setor / prive",1e6);M("💼 <b>Setor ke Dana Perusahaan</b>",N=>l({aksi:"ceo_setor",nominal:Math.floor(Number(D.value)||0)},N)),M("🧾 <b>Ambil Prive</b> (maks "+u(P.priveMaks)+", pending ±2 jam)",N=>l({aksi:"ceo_prive",nominal:Math.floor(Number(D.value)||0)},N)),M("📦 <b>Rilis Produk</b> — "+u(2e6)+(P.produkCdMenit>0?" (cooldown "+P.produkCdMenit+" mnt)":""),N=>l({aksi:"ceo_rilis_produk"},N));for(const[N,B,$]of[["siaran","📻 Komersil Siaran",1e6],["viral","📱 Komersil Viral",5e6],["billboard","🏙️ Komersil Billboard",15e6]])M("<b>"+B+"</b> — "+u($)+(P.komersilCdMenit>0?" (cooldown "+P.komersilCdMenit+" mnt)":""),et=>l({aksi:"ceo_komersil",paket:N},et));for(const N of P.produksi||[])M("🏭 <b>Produksi "+a(N.nama)+"</b>"+(N.cdSisaMenit>0?" (siap "+N.cdSisaMenit+" mnt lagi)":" — gas!"),B=>l({aksi:"ceo_produksi",jenis:N.jenis},B))}r.style.display="block"}function A(){const P=d().bankSaya;if(t("🏦 Bank Negara — Deposito & Obligasi","Aturan sama persis WA (.deposito / .obligasi). Bunga deposito dari pendapatan bank (bisa diskala), obligasi dijamin APBN."),!P){e("Data bank lagi nyambung ke bot… login .web dulu / tunggu bentar."),r.style.display="block";return}if(e("Tier lu: "+P.tier+" • bunga deposito "+P.persen+"%/minggu • slot deposito "+P.deposito.length+"/"+(P.maksDepo===null?"bebas":P.maksDepo)+`
🏦 Dana Bank Negara: `+u(P.danaBank),!0).style.whiteSpace="pre-line",e("💰 Deposito lu:",!0),P.deposito.length||e("Belum punya deposito. Min Rp1jt, maks Rp10jt/deposito, kunci 7 hari."),P.deposito.forEach((D,N)=>e(N+1+". "+u(D.nominal)+" — bunga "+D.persen+"%, tempo "+p(D.tempo)+(D.siap?" ✅ bisa dicairkan":""))),e("📜 Obligasi negara lu (beredar "+u(P.obligasiBeredar)+" / plafon "+u(P.obligasiPlafon)+"):",!0),P.obligasi.length||e("Belum punya obligasi. Min Rp10jt, tenor 7 hari bunga 2% / 30 hari bunga 10%, pajak final bunga 10%."),P.obligasi.forEach((D,N)=>e(N+1+". "+u(D.nominal)+" — tenor "+D.tenor+" hari, bunga "+D.bunga+"%, cair "+p(D.tglCair))),!m()){const D=_("Nominal deposito (1jt–10jt)",1e6);M("🏦 <b>Buka Deposito</b>",B=>l({aksi:"deposito_buat",nominal:Math.floor(Number(D.value)||0)},B)),M("💸 <b>Cairkan Deposito Jatuh Tempo</b>",B=>l({aksi:"deposito_cair"},B));const N=_("Nominal obligasi (min 10jt)",1e7);M("📜 <b>Beli Obligasi 7 Hari</b> (bunga 2%)",B=>l({aksi:"obligasi_beli",nominal:Math.floor(Number(N.value)||0),tenor:7},B)),M("📜 <b>Beli Obligasi 30 Hari</b> (bunga 10%)",B=>l({aksi:"obligasi_beli",nominal:Math.floor(Number(N.value)||0),tenor:30},B))}r.style.display="block"}function y(){const P=d().lowongan||[];t("💼 Lowongan Kerja","Lamar dari sini = sama kayak .lowongan apply di WA. Perusahaan pemain nunggu ACC CEO via DM, perusahaan bot langsung diterima."),P.length||e("Data lowongan lagi nyambung ke bot… login .web dulu / tunggu bentar."),m();for(const D of P){e("🏢 "+D.nama+" ("+D.kode+")"+(D.bot?" — perusahaan bot, auto-terima":""),!0);for(const N of D.jabatan){const B=N.isi>=N.slot;M("👔 <b>"+a(N.nama)+"</b> — gaji "+u(N.min)+"–"+u(N.max)+"/shift<br><span style='color:var(--mut);font-size:11.5px'>Slot "+N.isi+"/"+N.slot+" • syarat Lv"+N.syarat+(B?" • PENUH":" • tap buat lamar")+"</span>",$=>{B?i("Slot "+N.nama+" di "+D.kode+" udah penuh.",!1):l({aksi:"lamar",kode:D.kode,jabatan:N.key},$)})}}r.style.display="block"}function w(){const P=d().pasarBarang||[],D=d().barangSaya||[];t("🏪 Pasar Barang Antar Pemain","Listing escrow: barang ditahan bot sampe laku/dibatalin. Laku = duit full ke penjual tanpa potongan (sama kayak .jual WA). Kedaluwarsa 7 hari, barang balik."),m(),e("🛒 Listing warga ("+P.length+"):",!0),P.length||e("Belum ada yang jual barang. Pasang listing pertama dari tas barang lu di bawah!");for(const N of P){const B="📦 <b>"+a(N.nama)+" ×"+N.jumlah+"</b> — "+u(N.harga)+"<br><span style='color:var(--mut);font-size:11.5px'>["+a(N.id)+"] penjual: "+a(N.penjual)+"</span>";N.saya?M(B+"<br><b>Listing lu — tap buat batalin (barang balik)</b>",$=>l({aksi:"pasar_batal",listingId:N.id},$)):M(B+"<br><b>Tap buat beli</b>",$=>l({aksi:"pasar_beli",listingId:N.id},$))}e("🎒 Jual dari tas barang lu:",!0),D.length||e("Tas barang lu kosong. Belanja di toko / panen / produksi dulu.");for(const N of D.slice(0,20)){const B=Math.max(100,Math.floor((N.grosir||1e3)*Math.min(N.jumlah,10)*1.2));M("🏷️ <b>Jual "+a(N.nama)+"</b> (punya ×"+N.jumlah+")<br><span style='color:var(--mut);font-size:11.5px'>Tap = pasang listing ×"+Math.min(N.jumlah,10)+" seharga "+u(B)+" (grosir +20%)</span>",$=>l({aksi:"pasar_jual",barang:N.id,qty:Math.min(N.jumlah,10),harga:B},$))}r.style.display="block"}const T=document.getElementById("chatBox"),g=document.getElementById("chatIsi"),b=document.getElementById("chatInput");let k=0,L=!1;function O(P){if(g){for(const D of P){if(D.id<=k)continue;k=Math.max(k,D.id);const N=document.createElement("div");N.style.cssText="margin-top:4px;font-size:12.5px;line-height:1.45;word-break:break-word";const B=document.createElement("b");B.textContent=D.nama+(D.ruang?" 🏠"+D.ruang:"")+": ",B.style.color="var(--amber)",N.appendChild(B),N.appendChild(document.createTextNode(D.teks)),g.appendChild(N)}for(;g.children.length>50;)g.removeChild(g.firstChild);g.scrollTop=g.scrollHeight}}async function z(){const P=d();if(!(!P.base||!P.token||document.hidden))try{const D=await fetch(P.base+"/api/chat?sejak="+k,{headers:{"X-Pinggy-No-Screen":"1",Authorization:"Bearer "+P.token}});if(!D.ok)return;const N=await D.json().catch(()=>({}));Array.isArray(N.pesan)&&N.pesan.length&&(O(N.pesan),L||c("💬 "+N.pesan[N.pesan.length-1].nama+": "+N.pesan[N.pesan.length-1].teks))}catch{}}async function K(){const P=d(),D=(b.value||"").trim();if(D){if(!P.base||!P.token){c("🔐 Login .web dulu buat chat.");return}b.value="";try{const N=await fetch(P.base+"/api/chat",{method:"POST",headers:{"X-Pinggy-No-Screen":"1",Authorization:"Bearer "+P.token,"Content-Type":"application/json"},body:JSON.stringify({teks:D,ruang:n.ruangSekarang?n.ruangSekarang():null})}),B=await N.json().catch(()=>({}));if(!N.ok||!B.ok){c("⚠️ "+(B.pesan||"Chat gagal terkirim."));return}B.pesan&&O([B.pesan])}catch{c("⚠️ Jembatan ke bot offline.")}}}function C(){L=!L,T&&(T.style.display=L?"block":"none"),L&&(h(),z(),b&&b.focus())}b&&b.addEventListener("keydown",P=>{P.stopPropagation(),P.key==="Enter"&&K(),P.key==="Escape"&&C()});const W=document.getElementById("chatKirim");return W&&(W.onclick=K),setInterval(z,2e3),z(),{bukaPanelEvent:f,bukaPanelCeo:S,bukaPanelBank:A,bukaPanelLowongan:y,bukaPanelPasarBarang:w,toggleChat:C}}window.__platformGame=Hx;const vn=n=>Math.floor(n).toLocaleString("id-ID"),Ku=document.getElementById("err");function th(n){Ku.style.display="block",Ku.textContent=n}if(typeof KOTA>"u")throw th("Data kota gagal dimuat (kota-data.js). Coba refresh."),new Error("no data");const _i=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);if(!await window.__cekAksesGame())throw new Error("akses ditolak");const zn={TANAH:{nama:"Tanah Kavling",w:11,d:11,h:.4,warna:4881497,atap:null},KONTRAKAN:{nama:"Kontrakan",w:7,d:6,h:8.5,warna:13201226,atap:9059114},KOS:{nama:"Kos-kosan",w:6.5,d:5.5,h:3.2,warna:12101768,atap:null},RUKO:{nama:"Ruko",w:7.5,d:6,h:6.8,warna:4886722,atap:null},RUMAH:{nama:"Rumah",w:8.5,d:7,h:4.6,warna:14726506,atap:10242607},APARTEMEN:{nama:"Apartemen",w:9.5,d:9.5,h:27,warna:9280437,atap:null},KOSPREM:{nama:"Kos Eksklusif",w:8,d:7,h:14,warna:7324639,atap:null},RUKOPREM:{nama:"Ruko Premium",w:8.5,d:7,h:11,warna:8019920,atap:null},APARTPREM:{nama:"Apartemen Premium",w:10.5,d:10.5,h:39,warna:11046751,atap:null},KANTOR:{nama:"Kantor Perusahaan",w:11,d:11,h:47,warna:3820131,atap:null},BALAI:{nama:"Balai Kota",w:13,d:10,h:9,warna:15261900,atap:9059114},BANK:{nama:"Bank Negara",w:12,d:10,h:13,warna:10466504,atap:null},BURSA:{nama:"Gedung Bursa",w:12,d:10,h:17,warna:3033658,atap:null},PABRIK:{nama:"Pabrik",w:11,d:9,h:4.6,warna:9080726,atap:null}},Yu=[16757844,7324639,10479728,16748451,12819455,16769126,8185796,16752488];let de;try{de=new Tx({antialias:!0,powerPreference:"high-performance"})}catch(n){throw th("Browser ini ga dukung WebGL — kota 3D-nya ga bisa jalan di sini."),n}de.setPixelRatio(Math.min(devicePixelRatio,1.75));de.toneMapping=Xl;de.toneMappingExposure=1.12;de.setSize(innerWidth,innerHeight);de.shadowMap.enabled=!0;de.shadowMap.type=sd;document.getElementById("scene").appendChild(de.domElement);const Qt=new sp;Qt.background=new Bt(1252398);Qt.fog=new Yr(1252398,190,420);let qn=(()=>{try{const n=localStorage.getItem("kotaDhiksKualitas");if(n==="tinggi")return!0;if(n==="rendah")return!1}catch{}return!(matchMedia("(pointer: coarse)").matches&&Math.min(innerWidth,innerHeight)<820)})();const Da={warnaZenit:{value:new Bt(396573)},warnaHorizon:{value:new Bt(1780292)}},eh=new Mt(new sc(480,24,14),new Wi({uniforms:Da,side:ln,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 warnaZenit; uniform vec3 warnaHorizon; varying vec3 vPos;void main(){ float h = clamp(normalize(vPos).y, 0.0, 1.0); float f = pow(1.0 - h, 1.6); gl_FragColor = vec4(mix(warnaZenit, warnaHorizon, f), 1.0); }"}));eh.renderOrder=-10;Qt.add(eh);const nh=[],Vx=(()=>{const n=document.createElement("canvas");n.width=n.height=64;const t=n.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,32);return e.addColorStop(0,"rgba(255,214,150,0.85)"),e.addColorStop(.4,"rgba(255,190,110,0.32)"),e.addColorStop(1,"rgba(255,180,90,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new qr(n)})(),ih=new ec({map:Vx,transparent:!0,opacity:0,depthWrite:!1,blending:Ko,fog:!1});function ah(n,t,e,i,a){const s=new Id(ih);return s.position.set(t,e,i),s.scale.set(a,a,1),n.add(s),nh.push(s),s}const Me=new kn(50,innerWidth/innerHeight,.1,1e3);Me.position.set(58,52,78);const Be=new wx(Me,de.domElement);Be.enableDamping=!0;Be.dampingFactor=.06;Be.maxPolarAngle=Math.PI*.46;Be.minDistance=18;Be.maxDistance=260;Be.target.set(0,4,6);Be.autoRotate=!matchMedia("(prefers-reduced-motion: reduce)").matches;Be.autoRotateSpeed=.55;addEventListener("pointerdown",()=>{Be.autoRotate=!1},{once:!0});const ps=new yp(9413580,2760984,.85);Qt.add(ps);const Ge=new Ap(16767400,1.5);Ge.position.set(-70,95,45);Ge.castShadow=!0;Ge.shadow.mapSize.set(2048,2048);Ge.shadow.camera.left=-120;Ge.shadow.camera.right=120;Ge.shadow.camera.top=120;Ge.shadow.camera.bottom=-120;Ge.shadow.camera.near=10;Ge.shadow.camera.far=320;Ge.shadow.bias=-4e-4;Ge.shadow.normalBias=.6;Qt.add(Ge);const sh=new wp(3359070,.7);Qt.add(sh);const gr=[[0,857380,10336488,.35,.55,1,396573,1780292],[4.8,857380,10336488,.35,.55,1,396573,1780292],[6,4610442,16757626,.85,.75,.45,4020886,16757626],[7.5,7972607,16773848,1.6,1.1,.06,5214199,13625087],[15.5,7972607,16773848,1.6,1.1,.06,5214199,13625087],[17.3,13082731,16763274,1.25,.95,.3,7309240,16763274],[18.6,2898526,16751196,.55,.7,.9,1845837,16747085],[19.6,857380,10336488,.35,.55,1,396573,1780292],[24,857380,10336488,.35,.55,1,396573,1780292]],Ii=new Bt,Ni=new Bt,_r=(()=>{const n=String(location.search||"").match(/[?&]jam=(\d{1,2}(?:\.\d+)?)/);if(!n)return null;const t=parseFloat(n[1]);return t>=0&&t<24?t:null})();function cc(){const n=new Date(Date.now()+252e5),t=_r!==null?_r:n.getUTCHours()+n.getUTCMinutes()/60;let e=0;for(;e<gr.length-2&&t>=gr[e+1][0];)e++;const i=gr[e],a=gr[e+1],s=Math.min(1,Math.max(0,(t-i[0])/(a[0]-i[0])));Ii.setHex(i[1]),Ni.setHex(a[1]),Qt.background.copy(Ii).lerp(Ni,s),Ii.setHex(i[6]),Ni.setHex(a[6]),Da.warnaZenit.value.copy(Ii).lerp(Ni,s),Ii.setHex(i[7]),Ni.setHex(a[7]),Da.warnaHorizon.value.copy(Ii).lerp(Ni,s),Qt.fog&&Qt.fog.color.copy(Da.warnaHorizon.value),ps.color.copy(Da.warnaZenit.value).lerp(new Bt(16777215),.45),ps.groundColor.copy(Da.warnaHorizon.value).multiplyScalar(.35),Ii.setHex(i[2]),Ni.setHex(a[2]),Ge.color.copy(Ii).lerp(Ni,s),Ge.intensity=i[3]+(a[3]-i[3])*s,ps.intensity=i[4]+(a[4]-i[4])*s,sh.intensity=ps.intensity*.75;const r=i[5]+(a[5]-i[5])*s;for(const c of uc)c.emissiveIntensity=.85*r;ih.opacity=qn?.55*r:0;for(const c of nh)c.visible=qn&&r>.08;if(t>=5.5&&t<=18.5){const c=(t-6)/12*Math.PI;Ge.position.set(-Math.cos(c)*110,Math.max(18,Math.sin(c)*110+14),45)}else{const c=(t+24-18.5)%24/11*Math.PI;Ge.position.set(-Math.cos(c)*90,Math.max(35,Math.sin(c)*90+30),-40)}const o=t<4.5?"Tengah Malam":t<10?"Pagi":t<15?"Siang":t<18?"Sore":t<19.5?"Senja":"Malam",l=document.getElementById("stJam");l&&(l.textContent="🕐 "+String(n.getUTCHours()).padStart(2,"0")+":"+String(n.getUTCMinutes()).padStart(2,"0")+" WIB · "+o+(_r!==null?" — preview jam "+_r:" — langit kota ngikutin waktu nyata"))}const uc=[],za={};function rh(n,t){return"#"+new Bt(n).multiplyScalar(t).getHexString()}function Br(n,t,e,i,a={}){const s="f"+n+":"+t+"x"+e+":"+i+":"+(a.pintu?1:0);if(za[s])return za[s];const r=16,o=document.createElement("canvas");o.width=t*r,o.height=e*r;const l=o.getContext("2d");let c=i*7919+13;const h=()=>(c=c*16807%2147483647,c/2147483647);for(let u=0;u<e;u++)for(let p=0;p<t;p++)if(l.fillStyle=rh(n,.92+h()*.16),l.fillRect(p*r,u*r,r,r),l.fillStyle="rgba(0,0,0,.18)",l.fillRect(p*r,u*r+r-2,r,2),l.fillRect(p*r+r-2,u*r,2,r),!(u===e-1)&&p%2===1&&h()<.85){const M=h();l.fillStyle="#3a2c1c",l.fillRect(p*r+2,u*r+2,r-4,r-4),l.fillStyle=M<.45?"#ffd9a0":M<.6?"#bcd6ff":"#1c2733",l.fillRect(p*r+4,u*r+4,r-8,r-8),l.fillStyle="rgba(58,44,28,.9)",l.fillRect(p*r+r/2-1,u*r+4,2,r-8)}if(a.pintu){const u=Math.floor(t/2)*r;l.fillStyle="#6e4a26",l.fillRect(u+1,(e-1)*r,r-2,r),l.fillStyle="#54371c",l.fillRect(u+r/2-1,(e-1)*r,2,r),l.fillStyle="#ffd9a0",l.fillRect(u+r-5,(e-1)*r+r/2,3,3)}const d=new qr(o);return d.colorSpace=sn,d.magFilter=Ce,za[s]=d,d}function Wx(n,t,e,i){const a="t"+n+":"+t+":"+e+":"+(i||"");if(za[a])return za[a];const s=8,r=16,o=document.createElement("canvas");o.width=s*r,o.height=s*r;const l=o.getContext("2d");let c=e*104729+7;const h=()=>(c=c*16807%2147483647,c/2147483647);for(let u=0;u<s;u++)for(let p=0;p<s;p++)l.fillStyle=rh(h()<.5?n:t,.9+h()*.2),l.fillRect(p*r,u*r,r,r),i&&(l.fillStyle=i,l.fillRect(p*r,u*r+r-2,r,2),l.fillRect(p*r+r-2,u*r,2,r));const d=new qr(o);return d.colorSpace=sn,d.magFilter=Ce,d.wrapS=d.wrapT=Pr,za[a]=d,d}function ni(n,t,e,i,a){const s=Wx(n,t,e,a).clone();return s.needsUpdate=!0,s.repeat.set(i,i),new Vt({map:s})}const oh=[],qu=new F;function ye(n,{size:t=44,color:e="#ffffff",bold:i=!0,h:a=1.5,maxW:s=12,jarakMaks:r=220}={}){const o=document.createElement("canvas"),l=o.getContext("2d");l.font=`${i?"700":"400"} ${t}px 'Segoe UI', sans-serif`;const c=Math.ceil(l.measureText(n).width)+30;o.width=c,o.height=t+30;const h=o.getContext("2d");h.font=`${i?"700":"400"} ${t}px 'Segoe UI', sans-serif`,h.textAlign="center",h.textBaseline="middle",h.shadowColor="rgba(0,0,0,.85)",h.shadowBlur=10,h.fillStyle=e,h.fillText(n,c/2,o.height/2);const d=new qr(o);d.colorSpace=sn;const u=new Id(new ec({map:d,transparent:!0,depthWrite:!1}));let p=a,_=p*c/o.height;return _>s&&(p*=s/_,_=s),u.scale.set(_,p,1),u.userData.labelDasar={x:_,y:p},u.userData.labelJarakMaks=r,oh.push(u),u}function Xx(){for(const n of oh){if(!n.parent)continue;n.getWorldPosition(qu);const t=Me.position.distanceTo(qu);if(t>(n.userData.labelJarakMaks||220)){n.visible=!1,n.userData.labelSembunyiJarak=!0;continue}n.userData.labelSembunyiJarak&&(n.visible=!0,n.userData.labelSembunyiJarak=!1);const e=Math.min(1.35,Math.max(.45,t/26));n.scale.set(n.userData.labelDasar.x*e,n.userData.labelDasar.y*e,1)}}const lh=ni(9276819,8026752,5,6,"rgba(0,0,0,.25)"),Kx=ni(6136636,5017393,9,6);new Vt({color:5915184});const zr=new Vt({color:4095276}),ch=new Vt({color:5018688}),he=new Vt({color:7227942});function Yx(){const n=new Yt,t=(e,i,a,s,r)=>{const o=new Mt(new Dt(e,e,e),i);return o.position.set(a,s,r),o.castShadow=!0,n.add(o),o};return t(.55,he,0,.55,0),t(.55,he,0,1.1,0),t(.55,he,0,1.65,0),t(2.5,zr,0,2.9,0),t(1.9,ch,0,4.15,0),t(1.15,zr,0,5.15,0),n}function dc(n,t){const e=zn[n],i=new Yt,a=new Mt(new Dt(13,.5,13),n==="RUMAH"||n==="TANAH"?Kx:lh);if(a.position.y=.25,a.receiveShadow=!0,i.add(a),n==="TANAH"){for(let y=-2;y<=2;y++){for(const w of[-5.6,5.6]){const T=new Mt(new Dt(.32,1.15,.32),he);T.position.set(y*2.8,1.05,w),i.add(T)}for(const w of[-5.6,5.6]){const T=new Mt(new Dt(.32,1.15,.32),he);T.position.set(w,1.05,y*2.8),i.add(T)}}const f=new Mt(new Dt(2.8,1.5,.18),new Vt({color:14208960}));f.position.set(0,1.6,-3.4),i.add(f);const S=new Mt(new Dt(.28,1.7,.28),he);S.position.set(0,.85,-3.4),i.add(S);const A=ye("DIJUAL",{size:40,color:"#7a4a21",h:.85,maxW:2.4});return A.position.set(0,1.65,-3.25),i.add(A),i}const s=Math.max(3,Math.round(e.w/1.55)),r=Math.max(2,Math.round(e.h/1.55)),o=Br(e.warna,s,r,t),l=Br(e.warna,s,r,t,{pintu:!0}),c=f=>{const S=new Vt({map:f,emissive:16763274,emissiveMap:f,emissiveIntensity:.35});return uc.push(S),S},h=c(o),d=c(l),u=new Vt({color:new Bt(e.atap||e.warna).multiplyScalar(.6)}),p=new Mt(new Dt(e.w,e.h,e.d),[h,h,u,u,d,h]);p.position.y=.5+e.h/2,p.castShadow=!0,p.receiveShadow=!0,i.add(p);const _=e.atap||new Bt(e.warna).multiplyScalar(.55).getHex(),M=new Vt({color:_}),m=e.atap?3:1;for(let f=0;f<m;f++){const S=f*1.7,A=new Mt(new Dt(e.w+.9-S,.85,e.d+.9-S),M);A.position.y=.5+e.h+.42+f*.85,A.castShadow=!0,i.add(A)}for(const f of[-1,1])for(const S of[-1,1]){const A=new Mt(new Dt(.55,e.h,.55),he);A.position.set(f*(e.w/2-.1),.5+e.h/2,S*(e.d/2-.1)),i.add(A)}if(n==="RUKO"||n==="RUKOPREM"){const f=new Mt(new Dt(e.w*.92,.4,2.4),new Vt({color:n==="RUKOPREM"?13938487:14178122}));f.position.set(0,2.9,e.d/2+1.1),f.castShadow=!0,i.add(f);for(const S of[-1,1]){const A=new Mt(new Dt(.35,2.9,.35),he);A.position.set(S*e.w*.42,1.45,e.d/2+2.1),i.add(A)}}if(n==="KOS"){const f=new Mt(new Dt(1.7,1.7,1.7),new Vt({color:14249004}));f.position.set(e.w/4,.5+e.h+1.7,0),f.castShadow=!0,i.add(f)}if(n==="KANTOR"){for(let S=0;S<4;S++){const A=new Mt(new Dt(.4,1.5,.4),he);A.position.y=.5+e.h+1.6+S*1.5,i.add(A)}const f=new Mt(new Dt(.7,.7,.7),new ti({color:16736086}));f.position.y=.5+e.h+7.9,i.add(f)}if(n==="RUMAH"||n==="KONTRAKAN"){const f=Yx();f.position.set(e.w/2+1.9,.5,e.d/2-.8),i.add(f)}return i}const qx={makanan:14252847,berat:10504794,teknologi:3116974};function Zx(n){const t=new Yt,e=new Mt(new Dt(13,.5,13),lh);e.position.y=.25,e.receiveShadow=!0,t.add(e);const i=qx[n]||7829367,a=Br(9080726,7,3,n.length*31),s=new Vt({map:a,emissive:16763274,emissiveMap:a,emissiveIntensity:.3});uc.push(s);const r=new Vt({color:5001559}),o=new Mt(new Dt(11,4.6,9),[s,s,r,r,s,s]);o.position.y=.5+2.3,o.castShadow=!0,o.receiveShadow=!0,t.add(o);const l=new Mt(new Dt(11.3,1.1,9.3),new Vt({color:i}));l.position.y=.5+3.9,t.add(l);for(let p=0;p<4;p++){const _=new Mt(new Dt(1.5-p*.12,1.5,1.5-p*.12),new Vt({color:p===3?i:5922662}));_.position.set(-3.6,.5+4.6+.75+p*1.5,-2),_.castShadow=!0,t.add(_)}for(let p=0;p<3;p++){const _=new Mt(new Dt(.9+p*.45,.9+p*.45,.9+p*.45),new Vt({color:14212578,transparent:!0,opacity:.75-p*.18}));_.position.set(-3.6+p*.55,.5+4.6+6.6+p*1.15,-2),t.add(_)}const c=new Vt({color:12172998}),h=new Mt(new Dt(3,6.4,3),c);h.position.set(3.9,.5+3.2,-2.4),h.castShadow=!0,t.add(h);const d=new Mt(new Dt(2.2,1,2.2),new Vt({color:i}));d.position.set(3.9,.5+6.9,-2.4),t.add(d);const u=new Mt(new Dt(4.4,3,.3),new Vt({color:3817286}));return u.position.set(.6,.5+1.5,4.6),t.add(u),t}const hc=[];let Zn=0;const jx=new Dt(1,1,1),Ht={beton:new Vt({color:12172480}),bata:new Vt({color:11100220}),sengOranye:new Vt({color:15234604}),sengPutih:new Vt({color:15262420}),besi:new Vt({color:7041664}),crane:new Vt({color:15906565}),papan:new Vt({color:16117984}),pasir:new Vt({color:14268536}),semen:new Vt({color:13620440}),drum:new Vt({color:3108275}),barBg:new ti({color:2237998}),barIsi:new ti({color:8315560})};function wt(n,t,e,i,a,s,r,o,l){const c=new Mt(jx,t);return c.scale.set(e,i,a),c.position.set(s,r,o),l&&(c.castShadow=!0,c.receiveShadow=!0),n.add(c),c}function uh(n){const t=new Yt,e=h=>new Vt({color:h}),i=e(15251594),a=e(15234604),s=e(n||3820131),r=e(15909424),o=e(2237998);wt(t,a,.62,.72,.34,0,1.28,0,!0),wt(t,e(16118504),.64,.12,.36,0,1.32,0),wt(t,i,.44,.44,.42,0,1.88,0,!0),wt(t,r,.56,.2,.54,0,2.16,0),wt(t,r,.66,.07,.64,0,2.05,0),wt(t,o,.09,.09,.04,-.11,1.92,.22),wt(t,o,.09,.09,.04,.11,1.92,.22);const l=h=>{const d=new Yt;return d.position.set(h*.4,1.56,0),wt(d,a,.18,.62,.2,0,-.28,0),wt(d,i,.16,.18,.18,0,-.66,0),t.add(d),d},c=h=>{const d=new Yt;return d.position.set(h*.17,.94,0),wt(d,s,.22,.8,.24,0,-.4,0),wt(d,o,.24,.14,.38,0,-.87,.06),t.add(d),d};return{grup:t,lenganL:l(-1),lenganR:l(1),kakiL:c(-1),kakiR:c(1)}}function $r(n){return!n||!n.butuhJam?0:Math.max(0,Math.min(99,((n.progres||0)+(Date.now()-n.mulai)/36e5)/n.butuhJam*100))}function dh(n,t,e){const i=n==="PABRIK"?{w:11,d:9,h:4.6}:zn[n],a=new Yt,s=t.persenTetap!=null?t.persenTetap:$r(t),r=new Mt(new Dt(13,.5,13),ni(9069122,7819823,31,5,"rgba(0,0,0,.2)"));r.position.y=.25,r.receiveShadow=!0,a.add(r),wt(a,Ht.beton,i.w+1.2,.7,i.d+1.2,0,.85,0,!0);const o=Math.max(2,Math.round(i.h/3.1)),l=i.h/o,c=Br(11100220,Math.max(3,Math.round(i.w/1.55)),2,777),h=new Vt({map:c}),d=[];for(let Y=0;Y<o;Y++){const at=new Yt,Tt=1.2+Y*l;wt(at,Ht.beton,i.w+.4,.35,i.d+.4,0,Tt,0,!0);for(const rt of[-1,1])for(const Nt of[-1,1])wt(at,Ht.beton,.5,l,.5,rt*(i.w/2-.25),Tt+l/2,Nt*(i.d/2-.25),!0);if(Y<o-1){const rt=new Mt(new Dt(i.w-.4,l-.3,i.d-.4),h);rt.position.y=Tt+l/2,rt.castShadow=!0,rt.receiveShadow=!0,at.add(rt)}a.add(at),d.push(at)}const u=new Yt;for(let Y=0;Y<8;Y++)wt(u,Ht.besi,.09,1.7,.09,-i.w/2+.6+Y*(i.w-1.2)/7,.85,(Y%2?1:-1)*(i.d/2-.5));a.add(u);const p=Math.min(i.h+2,3+s/100*i.h+4),_=new Yt,M=(Y,at)=>wt(_,Ht.besi,.16,p,.16,Y,p/2,at);for(let Y=0;Y<=4;Y++){const at=-i.w/2-.4+Y*(i.w+.8)/4;M(at,i.d/2+1.3),M(at,i.d/2+2.3)}for(let Y=0;Y<=3;Y++){const at=-i.d/2+Y*i.d/3;M(i.w/2+1.3,at),M(i.w/2+2.3,at)}for(let Y=1;Y<=Math.floor(p/2.6);Y++){const at=Y*2.6;wt(_,Ht.besi,i.w+1.2,.13,.13,0,at,i.d/2+1.3),wt(_,Ht.besi,i.w+1.2,.13,.13,0,at,i.d/2+2.3),wt(_,he,i.w+.8,.14,1.1,0,at+.12,i.d/2+1.8),wt(_,Ht.besi,.13,.13,i.d+.6,i.w/2+1.3,at,0),wt(_,he,1.1,.14,i.d+.4,i.w/2+1.8,at+.12,0)}a.add(_);const m=new Yt,f=Math.min(36,i.h*.85+9);m.position.set(i.w/2+3.4,0,-i.d/2+.5),wt(m,Ht.beton,2.4,.8,2.4,0,.4,0,!0);for(const Y of[-.55,.55])for(const at of[-.55,.55])wt(m,Ht.crane,.2,f,.2,Y,f/2,at,!0);for(let Y=2.2;Y<f;Y+=2.6)wt(m,Ht.crane,1.3,.16,.16,0,Y,-.55),wt(m,Ht.crane,1.3,.16,.16,0,Y,.55),wt(m,Ht.crane,.16,.16,1.3,-.55,Y,0),wt(m,Ht.crane,.16,.16,1.3,.55,Y,0);const S=new Yt;S.position.y=f,m.add(S),wt(S,Ht.crane,1.5,1.1,1.5,0,.55,0,!0);const A=i.w+6;wt(S,Ht.crane,A,.32,.32,-A/2+.6,1.35,0,!0),wt(S,Ht.crane,A,.18,.18,-A/2+.6,.75,0),wt(S,Ht.crane,4.6,.32,.32,2.9,1.35,0),wt(S,Ht.beton,1.1,1.7,1.3,4.9,.6,0),wt(S,Ht.crane,.24,3.4,.24,0,2.6,0);const y=new Yt;S.add(y);const w=wt(y,Ht.besi,.07,1,.07,0,-.5,0),T=new Yt;y.add(T),wt(T,he,1.7,.16,1.3,0,0,0),wt(T,Ht.bata,1.5,.85,1.1,0,.52,0,!0),a.add(m);const g=new Yt;let b=0;const k=(Y,at,Tt)=>{const rt=wt(g,b++%2?Ht.sengPutih:Ht.sengOranye,3.05,2.1,.12,Y,1.05,at,!0);rt.rotation.y=Tt};for(let Y=-2;Y<=2;Y++)Y!==0&&k(Y*3.1,7.7,0),k(Y*3.1,-7.7,0),k(-7.7,Y*3.1,Math.PI/2),k(7.7,Y*3.1,Math.PI/2);a.add(g);const L=new Yt;L.position.set(-4.4,0,7.55),a.add(L),wt(L,he,.22,3.4,.22,-1.5,1.7,0),wt(L,he,.22,3.4,.22,1.5,1.7,0),wt(L,Ht.papan,3.9,1.9,.16,0,3.1,0,!0);const O=ye("🏗️ PROYEK",{size:42,color:"#b3540a",h:.95,maxW:3.5});O.position.set(0,3.45,.35),L.add(O);const z=ye(Math.floor(s)+"%",{size:44,color:"#333333",h:.85,maxW:2.2});z.position.set(0,2.45,.35),L.add(z);const K=new Yt;K.position.set(3.6,2.9,7.55),a.add(K),wt(K,Ht.barBg,5.6,.55,.18,0,0,0);const C=new Dt(1,1,1);C.translate(.5,0,0);const W=new Mt(C,Ht.barIsi);W.scale.set(5.3*s/100,.38,.22),W.position.set(-2.65,0,.02),K.add(W);const P=new Yt;a.add(P);for(let Y=0;Y<3;Y++)wt(P,Ht.bata,1.9-Y*.25,.55,1.3,-5.6,.78+Y*.56,4.6,!0);for(let Y=0;Y<4;Y++)wt(P,Ht.semen,1.15,.42,.75,-5.7+Y%2*1.25,.72+Math.floor(Y/2)*.44,1.8,!0);for(let Y=0;Y<3;Y++)wt(P,Ht.pasir,2.5-Y*.7,.55,2.5-Y*.7,5.9,.78+Y*.5,4.9,!0);for(const Y of[0,1.05])wt(P,Ht.drum,.85,1.25,.85,6.1+Y,1.13,1.6,!0);if(e){const Y=ye(e,{color:"#ffb454",size:38,h:1.35,maxW:11});Y.position.set(0,Math.min(i.h,8+s/100*i.h)+5.5,2),a.add(Y)}const D=[],N=(Y,at,Tt,rt,Nt,ve)=>{const Pt=uh(ve);return Pt.grup.position.set(at,Tt,rt),Pt.grup.rotation.y=Nt,a.add(Pt.grup),D.push({...Pt,peran:Y,x0:at,y0:Tt,z0:rt,fase:Math.random()*6.28}),Pt},B=N("angkat",-4.6,.5,5.9,Math.PI/2,3820131);wt(B.grup,Ht.bata,.85,.5,.55,0,1.15,.42,!0);const $=Math.max(2.8,Math.min(p-1.2,1.2+s/100*i.h));N("palu",i.w/4,$,i.d/2+1.8,Math.PI,5915184);const et=N("gerobak",4.8,.5,6.1,-Math.PI/2,3036721),St=new Yt;St.position.set(0,0,.95),et.grup.add(St),wt(St,Ht.besi,1.05,.5,1.35,0,.62,0,!0),wt(St,Ht.pasir,.9,.35,1.15,0,.95,0),wt(St,he,.12,.12,.9,-.42,.72,-.95),wt(St,he,.12,.12,.9,.42,.72,-.95);const kt=wt(St,Ht.barBg,.55,.55,.16,0,.3,.72);kt.rotation.z=Math.PI/4,N("mandor",-2.6,.5,6.9,Math.PI+.5,2568778);const j={data:t,lantaiList:d,totalLantai:o,tinggiLantai:l,rebar:u,craneAtas:S,beban:y,kabel:w,pallet:T,panjangJib:A,barIsi:W,kuliList:D,persenTampil:-1,fase:Math.random()*6.28};return hc.push(j),hh(j,s),a}function hh(n,t){const e=Math.max(1,Math.ceil(t/100*n.totalLantai));n.lantaiList.forEach((i,a)=>{i.visible=a<e}),n.rebar.position.y=1.2+e*n.tinggiLantai,n.barIsi.scale.x=Math.max(.02,5.3*t/100),n.persenTampil=t}function $x(n){Zn+=n;for(const t of hc){const e=t.data.persenTetap!=null?t.data.persenTetap:$r(t.data);Math.abs(e-t.persenTampil)>.4&&hh(t,e),t.craneAtas.rotation.y=Math.sin(Zn*.14+t.fase)*.75;const i=-t.panjangJib*(.45+.3*Math.sin(Zn*.21+t.fase*2));t.beban.position.set(i+.6,.75,0);const a=4.5+2.6*(.5+.5*Math.sin(Zn*.33+t.fase));t.kabel.scale.y=a,t.kabel.position.y=-a/2,t.pallet.position.y=-a-.1,t.pallet.rotation.y=Math.sin(Zn*.5+t.fase)*.14;for(const s of t.kuliList)Zu(s)}for(const t of fc)Zu(t)}const fc=[];function Zu(n){const t=Zn*2.4+n.fase;if(n.peran==="angkat"||n.peran==="gerobak"){const e=Math.sin(Zn*.32+n.fase);n.grup.position.x=n.x0+e*2.6,n.grup.rotation.y=(Math.cos(Zn*.32+n.fase)>=0?1:-1)*Math.PI/2,n.kakiL.rotation.x=Math.sin(t*1.7)*.62,n.kakiR.rotation.x=-Math.sin(t*1.7)*.62,n.lenganL.rotation.x=n.peran==="angkat"?-1.15:-.85,n.lenganR.rotation.x=n.peran==="angkat"?-1.15:-.85,n.grup.position.y=(n.y0||.5)+Math.abs(Math.sin(t*1.7))*.07}else n.peran==="palu"?(n.lenganR.rotation.x=-1.9+Math.sin(t*2.6)*.85,n.lenganL.rotation.x=-.5+Math.sin(t*2.6+1)*.2,n.grup.rotation.x=.1+Math.sin(t*2.6)*.05):(n.lenganR.rotation.x=-1.35+Math.sin(Zn*.9+n.fase)*.3,n.lenganL.rotation.x=.15,n.grup.rotation.y=Math.PI+.5+Math.sin(Zn*.45+n.fase)*.35)}const Jr=new Mt(new cn(560,760),ni(6136636,5017393,3,190));Jr.rotation.x=-Math.PI/2;Jr.position.z=-80;Jr.receiveShadow=!0;Qt.add(Jr);const fh=ni(3947584,3355448,7,90,"rgba(0,0,0,.3)"),Jx=new ti({color:15917985}),pc=[];function Qr(n,t){const e=new Mt(new cn(560,t),fh);e.rotation.x=-Math.PI/2,e.position.set(0,.02,n),e.receiveShadow=!0,Qt.add(e);for(let i=-276;i<=276;i+=8)pc.push([i,n,4,.5])}Qr(10,7);function ph(n,t,e,i){const a=new Mt(new cn(t,i),fh);a.rotation.x=-Math.PI/2,a.position.set(n,.02,e),a.receiveShadow=!0,Qt.add(a);for(let s=e-i/2+2;s<=e+i/2-2;s+=8)pc.push([n,s,.5,4])}Qr(56,6);ph(-52,6,-2,176);ph(52,6,-2,176);const wr=[];function Ln(n,t){wr.push([n,t]),ah(Qt,n,5.05,t,4.6)}for(let n=-96;n<=96;n+=24)Ln(n,5.8),Ln(n,14.2);const Qx=ni(12104872,11052184,21,60,"rgba(0,0,0,.18)");function ii(n,t,e,i){const a=new Mt(new cn(e,i),Qx);a.rotation.x=-Math.PI/2,a.position.set(n,.035,t),a.receiveShadow=!0,Qt.add(a)}ii(0,4.6,280,1.8);ii(0,15.4,280,1.8);ii(0,52.2,280,1.6);ii(0,59.8,280,1.6);ii(0,62.2,280,1.6);ii(0,69.8,280,1.6);ii(-55.8,-2,1.6,176);ii(-48.2,-2,1.6,176);ii(48.2,-2,1.6,176);ii(55.8,-2,1.6,176);const mh=new ti({color:16118504});for(let n=-2;n<=2;n++){const t=new Mt(new cn(1.1,6.2),mh);t.rotation.x=-Math.PI/2,t.position.set(n*2.1,.05,10),Qt.add(t)}for(let n=-2;n<=2;n++){const t=new Mt(new cn(1.1,5.2),mh);t.rotation.x=-Math.PI/2,t.position.set(52+n*2.1,.05,56),Qt.add(t)}function mc(n,t,e){const i=new Yt,a=new Mt(new Dt(.22,3.2,.22),he);a.position.y=1.6,i.add(a);const s=new Mt(new Dt(4.6,1.05,.16),new Vt({color:1988145}));s.position.y=3.1,i.add(s);const r=ye(n,{size:40,color:"#ffffff",h:.8,maxW:4.2});r.position.set(0,3.1,.35),i.add(r),i.position.set(t,0,e),Qt.add(i)}mc("Jl. Utama",7,15.4);mc("Jl. Niaga",7,59.8);mc("Jl. Industri",7,69.8);for(let n=-96;n<=96;n+=32)Ln(n,52.4);for(let n=-76;n<=44;n+=24)Ln(-48.4,n),Ln(48.4,n);const xi=17,Os=[],Hn={},be=new Yt;Qt.add(be);const tv=ni(7315014,6130234,11,5),ev=ni(9069122,7819823,13,5,"rgba(0,0,0,.2)");function Ha(n,t,e){const i=new Mt(new cn(xi-2.5,xi-2.5),e?tv:ev);if(i.rotation.x=-Math.PI/2,i.position.set(n,.015,t),i.receiveShadow=!0,be.add(i),!e){const a=ye("kavling kosong",{color:"#5d6b80",size:26,bold:!1,h:.65,maxW:4});a.position.set(n,2.4,t),be.add(a)}}const to=[],Fs=[];function Ka(n,t,e,i){n.position.set(t,0,e),i.x=t,i.z=e;const a=i.kode==="PABRIK"?{w:11,d:9}:zn[i.kode];return a&&i.kode!=="TANAH"&&Fs.push({minX:t-a.w/2,maxX:t+a.w/2,minZ:e-a.d/2,maxZ:e+a.d/2,info:i}),n.traverse(s=>{s.isMesh&&(s.userData.info=i,Os.push(s))}),a&&i.kode!=="TANAH"&&ah(n,0,Math.min(a.h||6,14)*.55+.5,(a.d||6)/2+.7,Math.max(5,(a.w||7)*.9)),be.add(n),to.push(i),n}let eo=0,nv=11,kl=-13;KOTA.owners.forEach((n,t)=>{const e=Yu[t%Yu.length],i=[];for(const[_,M]of Object.entries(n.items))if(_!=="TANAH")for(let m=0;m<M;m++)i.push(_);const a=n.items.TANAH||0,s=Math.min(a,8),r=(KOTA.proyek||[]).filter(_=>_.pemilik===n.jid),o=i.length+s+r.length,l=Math.max(4,Math.min(6,Math.ceil(Math.sqrt(Math.max(1,o))*1.4))),c=Math.max(1,Math.ceil(o/l)),h=kl;let d=0;const u={};i.forEach((_,M)=>{const m=u[_]=(u[_]||0)+1,f=M%l,S=Math.floor(M/l),A=(f-(l-1)/2)*xi,y=h-S*18;d+=A,Ha(A,y,!0),Ka(dc(_,nv++),A,y,{judul:zn[_].nama,pemilik:n.nama,kode:_,jid:n.jid,bid:"M:"+n.jid+":"+_+":"+(m-1),nilai:KOTA.harga[_]||0,penghuni:KOTA.penghuni[_]??0,contoh:!1}),eo++});const p=i.length+s;for(let _=i.length;_<p;_++){const M=_%l,m=Math.floor(_/l);Ha((M-(l-1)/2)*xi,h-m*18,!1)}if(r.forEach((_,M)=>{const m=p+M,f=m%l,S=Math.floor(m/l),A=(f-(l-1)/2)*xi,y=h-S*18;Ha(A,y,!0),Ka(dh(_.kode,_,`🏗️ ${zn[_.kode].nama} — ${n.nama}`),A,y,{judul:"🏗️ Proyek "+zn[_.kode].nama,pemilik:n.nama,kode:_.kode,jid:n.jid,bid:"PR:"+_.id,nilai:KOTA.harga[_.kode]||0,penghuni:0,contoh:!1,proyek:!0,proyekData:_}),Hn["proyek-"+_.id]={x:A,z:y,tinggi:36,jarak:40}}),i.length||s||r.length){d/=Math.max(1,i.length);const _=ye(`${n.nama} — ${i.length} bangunan${a>0?` • ${a} tanah kosong`:""}${r.length?` • 🏗️ ${r.length} proyek`:""}`,{color:"#"+e.toString(16).padStart(6,"0"),h:1.5,maxW:16});_.position.set(d,13.5,h+2),be.add(_);const M=new Mt(new ac(1,1.35,40),new ti({color:e,transparent:!0,opacity:0,side:Yn}));M.rotation.x=-Math.PI/2,M.position.set(d,.06,h-4),M.scale.setScalar(l*xi*.52),be.add(M),Hn[n.jid]={x:d,z:h-4,ring:M}}kl-=c*18+8});const gc=kl-12;Qr(gc,6);for(let n=-96;n<=96;n+=32)Ln(n,gc+3.6);const ms=34,no=typeof KOTA<"u"&&KOTA.toko||[],ju=Math.max(6,no.length);for(let n=0;n<ju;n++){const t=(n-(ju-1)/2)*xi,e=no[n];if(Ha(t,ms,!!e),!e)continue;Ka(dc("RUKO",700+n*13),t,ms,{judul:"🏬 "+e.nama,pemilik:e.perusahaan+" ("+e.kode+")",kode:"RUKO",jid:e.owner,bid:"T:"+e.kode,nilai:KOTA.harga.RUKO||0,penghuni:0,contoh:!1,toko:!0,tokoKode:e.kode,tokoJenis:e.jenis||null}),eo++;const i=ye(e.nama,{color:"#7ee2a8",size:38,h:1.3,maxW:9});i.position.set(t,10.5,ms+1),be.add(i),Hn["toko-"+e.kode]={x:t,z:ms}}if(no.length){const n=ye("KAWASAN NIAGA",{color:"#7ee2a8",size:40,h:1.9,maxW:16});n.position.set(0,15,ms+7),be.add(n)}const ea=76;Qr(66,6);for(let n=-96;n<=96;n+=32)Ln(n,62.4);const Ya=typeof KOTA<"u"&&KOTA.pabrik||[],xs={makanan:"Makanan",berat:"Berat",teknologi:"Teknologi"},iv={makanan:"#ffb454",berat:"#ff8fa3",teknologi:"#4dd0e1"},gh=KOTA.proyekPabrik||[],Ho=Math.max(6,Ya.length+gh.length);for(let n=0;n<Ho;n++){const t=(n-(Ho-1)/2)*xi-(Ho>8?xi:0),e=Ya[n],i=e?null:gh[n-Ya.length];if(Ha(t,ea,!!(e||i)),i){Ka(dh("PABRIK",{mulai:i.mulai,butuhJam:72,progres:0},`🏗️ Pabrik ${i.kode} — ${i.perusahaan}`),t,ea,{judul:"🏗️ Proyek Pabrik "+(xs[i.jenis]||i.jenis),pemilik:i.perusahaan+" ("+i.kode+")",kode:"PABRIK",jid:i.owner,bid:"PP:"+i.kode,nilai:5e7,penghuni:0,contoh:!1,proyek:!0,proyekData:{mulai:i.mulai,butuhJam:72,progres:0}}),Hn["proyekpabrik-"+i.kode]={x:t,z:ea,tinggi:26,jarak:36};continue}if(!e)continue;Ka(Zx(e.jenis),t,ea,{judul:"🏭 Pabrik "+(xs[e.jenis]||e.jenis),pemilik:e.perusahaan+" ("+e.kode+")",kode:"PABRIK",jid:e.owner,bid:"P:"+e.kode+":"+n,nilai:5e7,penghuni:0,contoh:!1,pabrik:!0}),eo++;const a=ye(e.kode+" • "+(xs[e.jenis]||e.jenis),{color:iv[e.jenis]||"#ffa94d",size:38,h:1.3,maxW:9});a.position.set(t,11.5,ea+1),be.add(a),Hn["pabrik-"+e.kode+"-"+n]={x:t,z:ea}}if(Ya.length){const n=ye("KAWASAN INDUSTRI",{color:"#ffa94d",size:40,h:1.9,maxW:16});n.position.set(0,16,ea+7),be.add(n)}const ia=[],_h=[];let pi=null;{const n=new ti({color:16777215,transparent:!0,opacity:.88});let t=4242;const e=()=>(t=t*16807%2147483647,t/2147483647),i=[];for(let a=0;a<16;a++){const s={x:e()*340-170,y:62+e()*22,z:e()*300-180,kotak:[]},r=3+Math.floor(e()*3);for(let o=0;o<r;o++){const l={dx:o*5.5-r*2.5,dy:e()*.8,dz:e()*3-1.5,sx:7+e()*9,sz:5+e()*5};s.kotak.push(l),i.push([s,l])}_h.push(s)}pi=new Ud(new Dt(1,1.6,1),n,i.length),pi.instanceMatrix.setUsage(Ff),pi.frustumCulled=!1,pi.userData.kotakAwan=i,Qt.add(pi)}const xh=ye("KAWASAN MEMBER",{color:"#ffb454",size:40,h:1.9,maxW:16});xh.position.set(0,17,-8);be.add(xh);for(let n=0;n<7;n++)ia.push([-100+n*33+n%3*5,22+n%2*3,1.3]);const io=new Mt(new cn(56,34),ni(6795844,5741622,17,16));io.rotation.x=-Math.PI/2;io.position.set(-84,.03,34);io.receiveShadow=!0;be.add(io);const vh=ye("TAMAN KOTA",{color:"#8fce9f",size:36,h:1.5,maxW:12});vh.position.set(-84,9,34);be.add(vh);for(let n=0;n<6;n++)ia.push([-104+n%3*20,26+Math.floor(n/3)*16,1.6]);Ln(-62,22);Ln(-62,46);Ln(-106,22);Ln(-106,46);for(const[n,t]of[[-72,28],[-96,28],[-72,42],[-96,42]]){const e=new Yt,i=new Mt(new Dt(3.2,.22,.9),he);i.position.y=.75,e.add(i);const a=new Mt(new Dt(3.2,.9,.18),he);a.position.set(0,1.25,-.42),e.add(a);for(const s of[-1.35,1.35]){const r=new Mt(new Dt(.24,.75,.8),he);r.position.set(s,.38,0),e.add(r)}e.position.set(n,0,t),be.add(e)}const ao=new Mt(new cn(46,30),ni(13288110,12103318,23,12,"rgba(0,0,0,.15)"));ao.rotation.x=-Math.PI/2;ao.position.set(92,.03,10);ao.receiveShadow=!0;be.add(ao);const Mh=ye("ALUN-ALUN KOTA",{color:"#ffd9a0",size:38,h:1.5,maxW:12});Mh.position.set(92,8,22);be.add(Mh);for(const[n,t]of[[76,0],[108,0],[76,20],[108,20]])ia.push([n,t,1.35]),Ln(n+3,t+2);{const n=new Mt(new Dt(.3,13,.3),new Vt({color:14212578}));n.position.set(92,6.5,10),be.add(n);const t=new Mt(new Dt(3.6,1.1,.08),new Vt({color:13644844}));t.position.set(93.9,12.2,10),be.add(t);const e=new Mt(new Dt(3.6,1.1,.08),new Vt({color:16118504}));e.position.set(93.9,11.1,10),be.add(e)}const Sh=[["BALAI",92,-16,"🏛️ Balai Kota","Pemerintah Kota Dhiks"],["BANK",92,34,"🏦 Bank Negara","Bank sentral + Bank Antonesia"],["BURSA",92,76,"📈 Gedung Bursa","Bursa Dhiks"]];{const n=new Yt,t=new Vt({color:5915184});for(const r of[-2.6,2.6]){const o=new Mt(new Dt(.35,4.6,.35),t);o.position.set(r,2.3,0),o.castShadow=!0,n.add(o)}const e=new Mt(new Dt(6.4,3.4,.25),new Vt({color:2062925}));e.position.y=4.6,e.castShadow=!0,n.add(e);const i=ye("💬 GRUP WHATSAPP",{color:"#ffffff",size:42,h:1.05,maxW:5.8});i.position.set(0,5.3,.4),n.add(i);const a=ye("Roleplay Bot — klik papan ini",{color:"#d8f3e3",size:34,h:.8,maxW:5.8});a.position.set(0,4.1,.4),n.add(a),n.position.set(80,0,16),n.rotation.y=Math.PI/5,be.add(n);const s={judul:"💬 Papan Grup WhatsApp",pemilik:"Grup Roleplay Bot",kode:"PAPAN",jid:null,nilai:0,penghuni:0,contoh:!1,papan:!0,x:80,z:16};n.traverse(r=>{r.isMesh&&(r.userData.info=s,Os.push(r))}),Fs.push({minX:77,maxX:83,minZ:15,maxZ:17,info:s}),to.push(s)}for(const[n,t,e,i,a]of Sh){Ha(t,e,!0),Ka(dc(n,900+t+e),t,e,{judul:i,pemilik:a,kode:n,jid:null,bid:"L:"+n,nilai:0,penghuni:0,contoh:!1,landmark:!0});const s=ye(i,{color:"#ffd9a0",size:40,h:1.5,maxW:11});s.position.set(t,zn[n].h+4.5,e+1),be.add(s),Hn["landmark-"+n]={x:t,z:e}}if(KOTA.proyekKota){const n=KOTA.proyekKota,t=new Yt;t.position.set(92,0,10),be.add(t);for(const r of[-3.4,3.4])for(const o of[-3.4,3.4])wt(t,Ht.besi,.18,9,.18,r,4.5,o);for(const r of[2.6,5.2,7.8])wt(t,Ht.besi,7.2,.15,.15,0,r,-3.4),wt(t,Ht.besi,7.2,.15,.15,0,r,3.4),wt(t,he,7.2,.15,1.1,0,r+.14,3.4),wt(t,he,1.1,.15,7.2,3.4,r+.14,0);for(let r=0;r<3;r++)wt(t,Ht.bata,1.9-r*.25,.55,1.3,-6.4,.28+r*.56,5.4,!0);for(let r=0;r<3;r++)wt(t,Ht.pasir,2.4-r*.65,.55,2.4-r*.65,6.6,.28+r*.5,5.6,!0);for(let r=-1;r<=1;r++)wt(t,r%2?Ht.sengPutih:Ht.sengOranye,3.05,2.1,.12,r*3.1,1.05,8.6,!0);const e=ye(`🏗️ ${n.nama} • ${n.persen}%`,{color:"#ffb454",size:38,h:1.35,maxW:12});e.position.set(0,11.5,2),t.add(e);const i=(r,o,l,c,h)=>{const d=uh(3820131);return d.grup.position.set(o,l,c),d.grup.rotation.y=h,t.add(d.grup),fc.push({...d,peran:r,x0:o,y0:l,z0:c,fase:Math.random()*6.28}),d},a=i("angkat",-4.8,0,6.8,Math.PI/2);wt(a.grup,Ht.bata,.85,.5,.55,0,1.15,.42,!0),i("palu",1.8,5.45,3.4,Math.PI),i("mandor",-2.2,0,7.6,Math.PI+.5);const s={judul:"🏗️ "+n.nama,pemilik:"Proyek Kota Dhiks",kode:"PROYEKKOTA",jid:null,nilai:0,penghuni:0,contoh:!1,proyek:!0,proyekKota:n,x:92,z:10};t.traverse(r=>{r.isMesh&&(r.userData.info=s,Os.push(r))}),Fs.push({minX:88.4,maxX:95.6,minZ:6.4,maxZ:13.6,info:s}),to.push(s),Hn.proyekkota={x:92,z:10,tinggi:24,jarak:34}}document.getElementById("stOwner").textContent=KOTA.owners.length;document.getElementById("stBangunan").textContent=eo;document.getElementById("stNilai").textContent="Rp"+vn(KOTA.owners.reduce((n,t)=>n+t.totalNilai,0)).replace(/(\.\d{3})(\.\d{3})$/,"$1 jt+").replace(/^Rp(\d{1,3})\.(\d{3})\.(\d{3})$/,(n,t,e)=>"Rp"+t+","+e[0]+" M");document.getElementById("stUpdate").textContent=((KOTA.proyek||[]).length+(KOTA.proyekPabrik||[]).length?`🏗️ ${(KOTA.proyek||[]).length+(KOTA.proyekPabrik||[]).length} proyek konstruksi lagi jalan • `:"")+"Data per "+new Date(KOTA.updated).toLocaleString("id-ID",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})+" — kota nambah rame tiap member beli properti di bot.";const da=document.getElementById("mlist");for(const n of KOTA.owners){const t=document.createElement("button");t.className="mbtn";const e=Object.entries(n.items).map(([i,a])=>`${zn[i].nama} ×${a}`).join(" • ");t.innerHTML="🏠 <b></b><small></small>",t.querySelector("b").textContent=n.nama,t.querySelector("small").textContent=e+" — total Rp"+vn(n.totalNilai),t.onclick=()=>Ti(n.jid),da.appendChild(t)}for(const n of no){const t=document.createElement("button");t.className="mbtn",t.innerHTML="🏬 <b></b><small></small>",t.querySelector("b").textContent=n.nama,t.querySelector("small").textContent=n.perusahaan+" ("+n.kode+") — toko member, klik buat terbang ke sana",t.onclick=()=>Ti("toko-"+n.kode),da.appendChild(t)}for(let n=0;n<Ya.length;n++){const t=Ya[n],e=document.createElement("button");e.className="mbtn",e.innerHTML="🏭 <b></b><small></small>",e.querySelector("b").textContent="Pabrik "+t.kode,e.querySelector("small").textContent=t.perusahaan+" — pabrik "+(xs[t.jenis]||t.jenis)+", klik buat terbang ke sana",e.onclick=()=>Ti("pabrik-"+t.kode+"-"+n),da.appendChild(e)}for(const[n,,,t,e]of Sh){const i=document.createElement("button");i.className="mbtn",i.innerHTML="<b></b><small></small>",i.querySelector("b").textContent=t,i.querySelector("small").textContent=e+" — bangunan publik, klik buat terbang ke sana",i.onclick=()=>Ti("landmark-"+n),da.appendChild(i)}for(const n of KOTA.proyek||[]){const t=document.createElement("button");t.className="mbtn",t.innerHTML="🏗️ <b></b><small></small>",t.querySelector("b").textContent="Proyek "+zn[n.kode].nama,t.querySelector("small").textContent=n.nama+" — lagi dibangun "+Math.floor($r(n))+"%, kuli kerja di sana, klik buat terbang",t.onclick=()=>Ti("proyek-"+n.id),da.appendChild(t)}for(const n of KOTA.proyekPabrik||[]){const t=document.createElement("button");t.className="mbtn",t.innerHTML="🏗️ <b></b><small></small>",t.querySelector("b").textContent="Proyek Pabrik "+n.kode,t.querySelector("small").textContent=n.perusahaan+" — pabrik "+(xs[n.jenis]||n.jenis)+" lagi dibangun, klik buat terbang",t.onclick=()=>Ti("proyekpabrik-"+n.kode),da.appendChild(t)}if(KOTA.proyekKota){const n=document.createElement("button");n.className="mbtn",n.innerHTML="🏗️ <b></b><small></small>",n.querySelector("b").textContent=KOTA.proyekKota.nama,n.querySelector("small").textContent="Proyek kota di Alun-Alun — dana "+KOTA.proyekKota.persen+"%, klik buat terbang",n.onclick=()=>Ti("proyekkota"),da.appendChild(n)}let hn=null;function Ti(n){const t=Hn[n];if(t){hn={t:0,fromT:Be.target.clone(),toT:new F(t.x,3,t.z),fromC:Me.position.clone(),toC:new F(t.x+(t.jarak?t.jarak*.72:26),t.tinggi||24,t.z+(t.jarak||34))},Be.autoRotate=!1;for(const e of Object.values(Hn))e.ring&&(e.ring.material.opacity=0);t.ring&&(t.ring.material.opacity=.85)}}const ha=document.getElementById("info");document.getElementById("infoX").onclick=()=>{ha.style.display="none"};const Ua=new Pp,fi=new Ct;let aa=null;de.domElement.addEventListener("pointerdown",n=>{aa=[n.clientX,n.clientY]});de.domElement.addEventListener("pointerup",n=>{if(!aa||Math.hypot(n.clientX-aa[0],n.clientY-aa[1])>6)return;if(Kt==="dalam"){fi.x=n.clientX/innerWidth*2-1,fi.y=-(n.clientY/innerHeight)*2+1,Ua.setFromCamera(fi,Me);const e=Ua.intersectObjects(Sc,!1)[0];e&&e.object.userData.aksi==="masak"?bc():e&&e.object.userData.aksi==="tidur"?Ih():e&&e.object.userData.aksi==="toko"?Nh(Hr):e&&e.object.userData.aksi==="kerja"&&Tc();return}if(Kt!=="kota"||Se)return;fi.x=n.clientX/innerWidth*2-1,fi.y=-(n.clientY/innerHeight)*2+1,Ua.setFromCamera(fi,Me);const t=Ua.intersectObjects(Os,!1)[0];if(!t||!t.object.userData.info){ha.style.display="none";return}_c(t.object.userData.info)});function bh(n){if(n.proyekKota)return`Proyek kota lagi jalan 🏗️ — dana terkumpul ${n.proyekKota.persen}%, setor lewat panel Event di Balai Kota / .eventkota di WA`;if(n.proyek){const t=n.proyekData||{},e=Math.floor($r(t)),i=Math.max(0,(t.butuhJam||0)-(t.progres||0)-(Date.now()-t.mulai)/36e5);return`Lagi dibangun 🏗️ — progres ${e}%, sisa ±${i.toFixed(1)} jam, kuli kerja di lokasi (percepat: .kerja parttime kuli)`}return n.toko?"Toko asli member ✅ — klik 2x buat masuk & belanja":n.pabrik?"Pabrik asli perusahaan member ✅ — klik 2x masuk, kerja dari tombol 💼":n.landmark?"Bangunan publik kota — klik 2x buat masuk":"Properti asli member ✅"}function _c(n){Bs(),document.getElementById("infoTitle").innerHTML="";const t=document.getElementById("infoTitle");t.textContent=n.judul+" ";const e=document.createElement("span");e.className="a",e.textContent="("+n.kode+")",t.appendChild(e),document.getElementById("infoTable").innerHTML=`<tr><td>Pemilik</td><td>${_i(n.pemilik)}</td></tr><tr><td>Nilai pasar</td><td>Rp${vn(n.nilai)}</td></tr><tr><td>Penghuni NPC</td><td>${n.penghuni} orang</td></tr><tr><td>Status</td><td>${bh(n)}</td></tr>`;const i=document.getElementById("infoAksi");i.innerHTML="";const a=(s,r)=>{const o=document.createElement("button");o.textContent=s,o.style.cssText="margin-top:8px;width:100%;background:rgba(255,180,84,.16);border:1px solid var(--amber);color:var(--txt);border-radius:10px;padding:8px;cursor:pointer;font-size:13px;font-family:inherit",o.onclick=r,i.appendChild(o)};n.kode==="BALAI"&&(a("🏛️ Panel Pemerintahan & Pajak",Oh),a("🎉 Event Kota (proyek/festival/krisis)",()=>Ze.bukaPanelEvent()),a("💼 Lowongan Kerja",()=>Ze.bukaPanelLowongan())),n.kode==="BANK"&&a("🏦 Deposito & Obligasi",()=>Ze.bukaPanelBank()),n.kode==="BURSA"&&(a("📈 Panel Saham (live)",kh),a("🏠 Pasar Properti Pemain",Fh),a("🏪 Pasar Barang Antar Pemain",()=>Ze.bukaPanelPasarBarang())),(n.kode==="KANTOR"||n.kode==="PABRIK")&&a("🏢 Panel CEO Perusahaan",()=>Ze.bukaPanelCeo()),n.papan&&a("💬 Lihat Grup WhatsApp",hv),ha.style.display="block",na=n,document.getElementById("btnMasuk").style.display=!n.proyek&&wh.includes(n.kode)?"block":"none"}cc();setInterval(cc,6e4);const yh=()=>window.SNAPSHOT&&SNAPSHOT.bridgeUrl?String(SNAPSHOT.bridgeUrl).replace(/\/+$/,""):null,av=document.getElementById("pasarIsi"),Eh={},$u={};function xc(n,t){const e=document.createElement("div");e.className="prow";const i=document.createElement("span");i.textContent=t;const a=document.createElement("b");a.textContent="–",e.appendChild(i),e.appendChild(a),av.appendChild(e),Eh[n]=a}for(const n of["TANAH","KONTRAKAN","KOS","RUKO","RUMAH","APARTEMEN","KOSPREM","RUKOPREM","APARTPREM","KANTOR"])xc("P:"+n,zn[n].nama);for(const[n,t]of[["SEPEDA","Sepeda (pasar)"],["MOTOR","Motor (pasar)"],["MOBIL","Mobil (pasar)"]])xc("K:"+n,t);xc("BENSIN","Bensin /liter");let Ju=!1,Ol={},Th={},$a=!1;function Go(n,t){const e=Eh[n];if(!e||t==null)return;const i=$u[n];e.textContent="Rp"+vn(t),e.style.color=i==null||t===i?"":t>i?"#7ee2a8":"#ff9d8a",$u[n]=t}function Ah(n){if(n){if(n.properti){Object.assign(KOTA.harga,n.properti);for(const t of to)KOTA.harga[t.kode]!=null&&(t.nilai=KOTA.harga[t.kode]);for(const[t,e]of Object.entries(n.properti))Go("P:"+t,e)}if(n.kendaraan)for(const[t,e]of Object.entries(n.kendaraan))Go("K:"+t,e);n.bensin&&Go("BENSIN",n.bensin),n.saham&&(Ol=n.saham),n.sahamInfo&&(Th=n.sahamInfo),$a&&Je.style.display==="block"&&Uh();try{document.getElementById("stNilai").textContent="Rp"+vn(KOTA.owners.reduce((t,e)=>t+Object.entries(e.items||{}).reduce((i,[a,s])=>i+(KOTA.harga[a]||0)*s,0),0)).replace(/(\.\d{3})(\.\d{3})$/,"$1 jt+").replace(/^Rp(\d{1,3})\.(\d{3})\.(\d{3})$/,(t,e,i)=>"Rp"+e+","+i[0]+" M")}catch{}if(na&&ha.style.display==="block"&&(document.getElementById("infoTable").innerHTML=`<tr><td>Pemilik</td><td>${_i(na.pemilik)}</td></tr><tr><td>Nilai pasar</td><td>Rp${vn(na.nilai)}</td></tr><tr><td>Penghuni NPC</td><td>${na.penghuni} orang</td></tr><tr><td>Status</td><td>${bh(na)}</td></tr>`),!Ju){Ju=!0;const t=document.getElementById("pasarLive");t.textContent="🔴 LIVE",t.style.color="#7ee2a8"}document.getElementById("stUpdate").textContent="🔴 LIVE — harga pasar kota gerak per detik • "+new Date(n.ts||Date.now()).toLocaleTimeString("id-ID")}}async function Qu(){const n=yh();if(!n)return!1;try{const t=await fetch(n+"/api/market-stream",{headers:{"X-Pinggy-No-Screen":"1"}});if(!t.ok||!t.body)return!1;const e=t.body.getReader(),i=new TextDecoder;let a="";for(;;){const{done:s,value:r}=await e.read();if(s)break;a+=i.decode(r,{stream:!0});const o=a.split(`

`);a=o.pop();for(const l of o){const c=l.split(`
`).find(h=>h.indexOf("data: ")===0);if(c)try{Ah(JSON.parse(c.slice(6)))}catch{}}}}catch{}return!1}async function sv(){const n=yh();if(n)try{const t=await fetch(n+"/api/market",{headers:{"X-Pinggy-No-Screen":"1"}});t.ok&&Ah(await t.json())}catch{}}(async()=>{let n=await Qu();for(;!n;)await sv(),await new Promise(t=>setTimeout(t,2e3)),n=await Qu()})();const wh=["KONTRAKAN","KOS","KOSPREM","APARTEMEN","APARTPREM","RUMAH","RUKO","RUKOPREM","KANTOR","PABRIK","BALAI","BANK","BURSA"];let Kt="kota",Ye=null,td=null,Hr=null,na=null,qa=null,vi=null,Rn=null;const _e=new F(0,0,385),la=[];function ui(n,t=.9){const e=new Vt({color:n});return la.push(e),e}function di(n){return la.push(n),n}function gt(n,t,e,i,a,s,r){const o=new Mt(di(new Dt(n,t,e)),ui(i));return o.position.set(a,s,r),o.castShadow=!0,o.receiveShadow=!0,o}function Rh(n,t){const e=ye(n,t);return la.push(e.material,e.material.map),e}function Ph(n){const t=new Yt;if(n==="kasur")t.add(gt(2.2,.45,3.4,8029856,0,.35,0)),t.add(gt(2.2,.18,3.2,15262420,0,.66,0)),t.add(gt(1.7,.22,.8,16777215,0,.82,-1.2));else if(n==="meja")t.add(gt(2.2,.12,1.1,9069122,0,.95,0)),t.add(gt(.12,.9,.12,7229235,-1,.45,-.45)),t.add(gt(.12,.9,.12,7229235,1,.45,-.45)),t.add(gt(.12,.9,.12,7229235,-1,.45,.45)),t.add(gt(.12,.9,.12,7229235,1,.45,.45));else if(n==="kursi")t.add(gt(.85,.1,.85,9069122,0,.62,0)),t.add(gt(.85,1,.1,9069122,0,1.1,-.38)),t.add(gt(.09,.6,.09,7229235,-.35,.3,-.35)),t.add(gt(.09,.6,.09,7229235,.35,.3,-.35)),t.add(gt(.09,.6,.09,7229235,-.35,.3,.35)),t.add(gt(.09,.6,.09,7229235,.35,.3,.35));else if(n==="lemari")t.add(gt(1.8,2.6,.7,7229235,0,1.3,0)),t.add(gt(.06,1.8,.05,14208960,0,1.3,.37));else if(n==="sofa")t.add(gt(3,.7,1.2,11556410,0,.5,0)),t.add(gt(3,1,.3,11556410,0,1.1,-.5)),t.add(gt(.35,.5,1.2,10242607,-1.5,.85,0)),t.add(gt(.35,.5,1.2,10242607,1.5,.85,0));else if(n==="tv"){t.add(gt(1.6,.7,.45,5915184,0,.35,0));const e=gt(2.4,1.35,.08,1053983,0,1.6,0);e.material=ui(1713977,.35),la.push(e.material),t.add(e)}else if(n==="kompor"){t.add(gt(2.4,.95,1.1,10134702,0,.48,0));const e=new Mt(di(new Oi(.32,.32,.05,14)),ui(1316895));e.position.set(-.55,.99,0),t.add(e);const i=e.clone();i.position.x=.55,t.add(i);const a=new Mt(di(new Oi(.3,.26,.3,12)),ui(13159634,.4));a.position.set(-.55,1.16,0),t.add(a)}else if(n==="kulkas")t.add(gt(1.1,2.2,1,12174543,0,1.1,0)),t.add(gt(.9,.05,.03,8161172,0,1.5,.51));else if(n==="mejaMakan")t.add(gt(2.6,.12,1.5,9069122,0,.95,0)),t.add(gt(.12,.9,.12,7229235,-1.15,.45,-.6)),t.add(gt(.12,.9,.12,7229235,1.15,.45,-.6)),t.add(gt(.12,.9,.12,7229235,-1.15,.45,.6)),t.add(gt(.12,.9,.12,7229235,1.15,.45,.6)),t.add(gt(.7,.25,.7,15262420,0,1.13,0));else if(n==="bak"){t.add(gt(1.8,.75,1.1,14674158,0,.38,0));const e=new Mt(di(new cn(1.55,.85)),new ti({color:7321561}));la.push(e.material),e.rotation.x=-Math.PI/2,e.position.set(0,.72,0),t.add(e)}else if(n==="kloset")t.add(gt(.62,.5,.85,15659765,0,.25,0)),t.add(gt(.62,.85,.22,15002351,0,.95,-.32));else if(n==="rak"){t.add(gt(2,2.4,.6,8018488,0,1.2,0));const e=[14178122,4886722,10479728,16757844,12819455,7324639];for(let i=0;i<3;i++)for(let a=0;a<3;a++)t.add(gt(.5,.5,.4,e[(i*3+a)%e.length],-.62+a*.62,.55+i*.75,.05))}else if(n==="kasir")t.add(gt(2,1,.8,5925501,0,.5,0)),t.add(gt(.7,.5,.06,1053983,0,1.35,-.1));else if(n==="tanaman"){const e=new Mt(di(new Oi(.32,.24,.5,8)),ui(10506797));e.position.y=.25,t.add(e);const i=new Mt(di(new Or(.55,1.2,7)),ui(3107642));i.position.y=1.05,t.add(i)}else if(n==="lampu"){t.add(gt(.5,.1,.5,3355453,0,.05,0)),t.add(gt(.09,1.5,.09,5592415,0,.8,0));const e=new Mt(di(new Or(.42,.55,8)),ui(16767392));e.position.y=1.75,t.add(e)}else if(n==="karpet")t.add(gt(2.6,.06,1.8,11556410,0,.03,0)),t.add(gt(2.2,.07,1.4,14196826,0,.035,0));else if(n==="mejaLayanan")t.add(gt(3.4,1.05,.9,5915184,0,.53,0)),t.add(gt(3.6,.12,1.05,14208960,0,1.12,0)),t.add(gt(.8,.5,.06,1053983,-.9,1.5,-.2)),t.add(gt(.8,.5,.06,1053983,.9,1.5,-.2));else if(n==="kursiTunggu"){for(let e=0;e<3;e++)t.add(gt(.85,.1,.85,4876938,-1+e,.62,0)),t.add(gt(.85,.9,.1,4876938,-1+e,1.05,-.38));t.add(gt(3.1,.12,.12,3355453,0,.3,0))}else if(n==="papanInfo")t.add(gt(2.6,1.7,.12,3033658,0,1.7,0)),t.add(gt(2.3,.28,.05,16118504,0,2.15,.08)),t.add(gt(2.3,.2,.05,16767392,0,1.7,.08)),t.add(gt(2.3,.2,.05,10479728,0,1.32,.08)),t.add(gt(.14,.9,.14,3355453,-1.1,.45,0)),t.add(gt(.14,.9,.14,3355453,1.1,.45,0));else if(n==="brankas"){t.add(gt(1.9,2.5,1.1,3817286,0,1.25,0)),t.add(gt(1.5,2.1,.08,5660006,0,1.25,.57));const e=new Mt(di(new Oi(.34,.34,.1,14)),ui(13938487,.4));e.rotation.x=Math.PI/2,e.position.set(0,1.35,.66),t.add(e)}else if(n==="layarBursa"){t.add(gt(3.6,2,.14,859926,0,1.9,0));const e=[8315560,14701909,8315560,16767392,8315560,14701909];for(let i=0;i<6;i++)t.add(gt(.42,.35+i%3*.4,.05,e[i],-1.45+i*.58,1.35+i%3*.2,.1));t.add(gt(.16,.95,.16,3355453,-1.5,.48,0)),t.add(gt(.16,.95,.16,3355453,1.5,.48,0))}else if(n==="mesin"){t.add(gt(2.6,1.7,1.5,6975608,0,.85,0)),t.add(gt(2.6,.35,1.5,14252847,0,1.85,0));const e=new Mt(di(new Oi(.55,.3,.8,10)),ui(9080984));e.position.set(-.7,2.4,0),t.add(e),t.add(gt(.7,.7,.7,13148250,1.9,.35,.3)),t.add(gt(.7,.7,.7,12095560,1.9,1.05,.3))}else n==="mejaKerja"&&(t.add(gt(2.4,.12,1.1,4868693,0,.95,0)),t.add(gt(.12,.9,.12,3355453,-1.05,.45,0)),t.add(gt(.12,.9,.12,3355453,1.05,.45,0)),t.add(gt(.85,.55,.05,1053983,0,1.35,-.25)));return t}const Ch={RUMAH:[["Ruang Tamu",6.5,6.5,14208960,[["sofa",-1.4,.6],["meja",.6,.4],["tv",2.2,-2.6],["tanaman",2.6,2.4]]],["Kamar Tidur",6,6.5,13621478,[["kasur",-1.4,0],["lemari",2.2,-2.6],["meja",1.9,2.3]]],["Dapur",5.5,6.5,15786696,[["kompor",-1.5,-2.7],["kulkas",2,-2.7],["mejaMakan",0,.9]]],["Kamar Mandi",4,6.5,13954284,[["bak",-.9,-2.2],["kloset",1.1,-2.6]]]],KONTRAKAN:[["Ruang Utama",6,6,15129032,[["kasur",-1.5,0],["meja",1.7,1.9],["lemari",2.2,-2.4]]],["Dapur",4.2,6,15786696,[["kompor",-.6,-2.5],["kulkas",1.4,-2.5]]],["Kamar Mandi",3.4,6,13954284,[["bak",-.5,-2],["kloset",.9,-2.4]]]],KOS:[["Kamar Kos",6.5,6,15261900,[["kasur",-1.7,0],["mejaKerja",1.9,1.8],["lemari",2.4,-2.4],["kursi",1.1,.6]]],["Kamar Mandi",3.4,6,13954284,[["bak",-.5,-2],["kloset",.9,-2.4]]]],KOSPREM:[["Kamar Premium",7.5,6.5,14477557,[["kasur",-2,0],["sofa",1.9,1.6],["mejaKerja",2.4,-1.8],["lemari",-3,-2.6],["tv",.2,-2.9]]],["Dapur Mini",4.2,6.5,15786696,[["kompor",-.8,-2.7],["kulkas",1.4,-2.7]]],["Kamar Mandi",3.6,6.5,13954284,[["bak",-.6,-2.2],["kloset",1,-2.6]]]],APARTEMEN:[["Ruang Tamu",6.5,6.5,14208960,[["sofa",-1.4,.6],["meja",.6,.4],["tv",2.2,-2.6]]],["Kamar Tidur",6,6.5,13621478,[["kasur",-1.4,0],["lemari",2.2,-2.6]]],["Dapur",5.5,6.5,15786696,[["kompor",-1.5,-2.7],["kulkas",2,-2.7],["mejaMakan",0,.9]]],["Kamar Mandi",4,6.5,13954284,[["bak",-.9,-2.2],["kloset",1.1,-2.6]]]],APARTPREM:[["Ruang Tamu",7,7,14931384,[["sofa",-1.6,.6],["meja",.6,.4],["tv",2.5,-3],["tanaman",2.8,2.6]]],["Kamar Tidur",6.5,7,13621478,[["kasur",-1.5,0],["lemari",2.4,-3],["meja",2,2.5]]],["Ruang Kerja",5.5,7,14275304,[["mejaKerja",0,-2.2],["kursi",0,-.8],["lemari",-2,-3]]],["Dapur",6,7,15786696,[["kompor",-1.8,-3],["kulkas",2.3,-3],["mejaMakan",0,1]]],["Kamar Mandi",4.2,7,13954284,[["bak",-1,-2.4],["kloset",1.2,-2.8]]]],RUKO:[["Ruang Toko",9,6.5,16116434,[["rak",-3,0],["rak",0,0],["rak",3,0],["kasir",3.2,-2.6]]],["Gudang",5.5,6.5,14209732,[["rak",-1.4,0],["rak",1.2,0]]]],RUKOPREM:[["Ruang Toko",9.5,7,16116434,[["rak",-3.2,0],["rak",0,0],["rak",3.2,0],["kasir",3.4,-2.8],["tanaman",-4,2.6]]],["Ruang Kantor",5.5,7,14275304,[["mejaKerja",0,-2.4],["sofa",0,1.8],["lemari",-2.2,-3]]],["Gudang",5,7,14209732,[["rak",-1.2,0],["rak",1.2,0]]]],KANTOR:[["Ruang Kerja",9,7,14275304,[["mejaKerja",-3,-2.2],["mejaKerja",0,-2.2],["mejaKerja",3,-2.2],["kursi",-3,-.9],["kursi",0,-.9],["kursi",3,-.9],["papanInfo",0,2.6]]],["Ruang Rapat",6.5,7,14931384,[["mejaMakan",0,0],["kursiTunggu",0,2.6],["layarBursa",0,-3]]],["Lobi",5.5,7,14208960,[["mejaLayanan",0,-2.4],["sofa",0,1.8],["tanaman",-2.2,2.6]]]],PABRIK:[["Lini Produksi",10,7,14209732,[["mesin",-3.2,-1.6],["mesin",.4,-1.6],["mesin",-1.4,1.8],["papanInfo",3.6,2.4]]],["Gudang Bahan",6,7,13617336,[["rak",-1.6,-1.4],["rak",1.2,-1.4],["rak",-.2,1.6]]],["Kantor Pabrik",5.5,7,14275304,[["mejaKerja",0,-2.4],["kursi",0,-1.1],["lemari",-2.2,-3]]]],BALAI:[["Lobi Pelayanan",9,7,15261900,[["mejaLayanan",-2.2,-2.6],["mejaLayanan",2.2,-2.6],["kursiTunggu",-2.4,1.6],["kursiTunggu",2.4,1.6],["papanInfo",0,2.8]]],["Ruang Walikota",6.5,7,14931384,[["mejaKerja",0,-2.4],["kursi",0,-1.1],["sofa",0,1.9],["lemari",-2.6,-3],["tanaman",2.6,2.6]]],["Aula",8,7,14208960,[["kursiTunggu",-2.2,.4],["kursiTunggu",2.2,.4],["kursiTunggu",-2.2,2.2],["kursiTunggu",2.2,2.2],["layarBursa",0,-3]]]],BANK:[["Lobi Bank",9,7,14477557,[["mejaLayanan",-2.2,-2.6],["mejaLayanan",2.2,-2.6],["kursiTunggu",0,1.8],["papanInfo",-3.4,2.6],["tanaman",3.6,2.6]]],["Ruang Brankas",6,7,13159634,[["brankas",-1.6,-2.4],["brankas",1.2,-2.4],["rak",0,1.8]]],["Ruang Kredit",6,7,14275304,[["mejaKerja",-1.6,-2.2],["mejaKerja",1.8,-2.2],["kursi",-1.6,-.9],["kursi",1.8,-.9],["sofa",0,2]]]],BURSA:[["Lantai Bursa",10,7,14215388,[["layarBursa",-2.6,-3],["layarBursa",2.6,-3],["mejaKerja",-2.6,.2],["mejaKerja",2.6,.2],["kursiTunggu",0,2.6]]],["Ruang Trader",7,7,14275304,[["mejaKerja",-2,-2.2],["mejaKerja",1.6,-2.2],["layarBursa",0,2.6],["sofa",-2.4,.8]]]]};function Fl(n,t){hn={t:0,fromT:Be.target.clone(),toT:n,fromC:Me.position.clone(),toC:t},Be.autoRotate=!1}const gs=document.getElementById("roombar"),Ts=document.getElementById("chipMasak"),vc=document.getElementById("members"),so=document.getElementById("hint");function rv(n){gs.innerHTML="";for(const t of n){const e=document.createElement("button");e.className="rbtn"+(t.kelas?" "+t.kelas:""),e.textContent=t.teks,e.onclick=i=>{gs.querySelectorAll(".rbtn").forEach(a=>a.classList.remove("aktif")),t.kelas||i.currentTarget.classList.add("aktif"),t.aksi()},gs.appendChild(e)}gs.style.display="flex"}function Lh(){for(const n of[Ye,td])n&&Qt.remove(n);Ye=td=null,Sc.length=0,Ja();for(const n of la)n&&n.dispose&&n.dispose();la.length=0}function Mc(){const n=Hr;Lh(),Kt="kota",Hr=null,qa=null,Rn=null,typeof mt<"u"&&mt&&(n&&n.x!==void 0?mt.position.set(n.x,0,n.z+((zn[n.kode]||{}).d||7)/2+3):vi&&mt.position.set(vi.x,0,vi.z),mt.rotation.y=0,Gi=0,Xi=!0),gs.style.display="none",Ts.style.display="none",vc.style.display=Se?"none":"",so.style.display="",Se?(hn=null,Hi()):Fl(new F(0,4,6),new F(58,52,78))}async function As(n,t){if(!n||!n.bid){mi("🚪 Bangunan ini belum punya data pintu.");return}ha.style.display="none",Mn("🚪 Pintu — "+n.judul,"Pilih pintu: tulisan Pintu 1 sampai terakhir + penghuninya. Pintu sendiri langsung masuk, pintu orang lain harus izin dulu."),qe("⏳ Ngambil daftar pintu dari bot…"),Je.style.display="block";const e=t?{ok:!0,data:t}:await ws({aksi:"pintu_daftar",bid:n.bid},null,{diam:!0}),i=e&&e.data;if(Mn("🚪 Pintu — "+(i&&i.judul||n.judul),i&&i.publik?"Bangunan publik — bebas masuk.":"Pintu sendiri langsung masuk. Pintu orang lain: minta izin dulu, penghuninya mutusin lewat DM bot (izin 30 menit)."),!i||!i.ok||!Array.isArray(i.pintu))qe("⚠️ "+(e&&e.pesan||i&&i.pesan||"Daftar pintu gagal diambil — bot/jembatan lagi offline, coba lagi."));else for(const s of i.pintu){const r={publik:"✅ bebas masuk",sendiri:"✅ pintu lu — tap buat masuk",izin:"✅ izin berlaku — tap buat masuk",minta:"🔒 tap buat minta izin",pending:"⏳ izin lagi nunggu jawaban",kosong:"🚫 kosong"}[s.status]||s.status,o=document.createElement("button");o.className="abtn",o.innerHTML="<b>Pintu "+s.no+"</b> — "+_i(s.nama)+" <span style='color:var(--mut);font-size:11.5px'>("+_i(s.peran)+")</span><br><span style='color:var(--mut);font-size:11.5px'>"+r+"</span>",o.onclick=async()=>{if(["publik","sendiri","izin"].includes(s.status))ov(n,s.no,o);else if(s.status==="minta"){const l=await ws({aksi:"pintu_minta",bid:n.bid,pintuNo:s.no},o);As(n,l&&l.data&&l.data.ok?l.data:null)}else zi(s.status==="pending"?"⏳ Izin Pintu "+s.no+" lagi nunggu jawaban "+s.nama+" — refresh daftar pintu bentar lagi.":"🚫 Pintu "+s.no+" kosong, belum ada penghuninya.",!1)},je.appendChild(o)}const a=document.createElement("button");a.className="abtn",a.textContent="🔄 Refresh daftar pintu",a.onclick=()=>As(n),je.appendChild(a),Je.style.display="block"}async function ov(n,t,e){const i=await ws({aksi:"pintu_masuk",bid:n.bid,pintuNo:t},e,{diam:!0});i&&i.ok&&i.data&&i.data.ruang?(Ja(),uv(n,t,i.data.ruang,i.data.daftar)):(zi("⚠️ "+(i&&i.pesan||"Pintu belum bisa dibuka."),!1),i&&i.data&&i.data.pintu&&As(n,i.data))}function lv(n){As(n)}function cv(n){const t=new Yt,e=Ch[n],i=e.reduce((h,d)=>h+d[1],0),a=gt(i+8,.22,13,2305085,0,.05,.5);t.add(a);let s=-i/2;const r=[];for(const[h,d,u,p,_]of e){const M=s+d/2,m=gt(d-.15,.14,u-.15,p,M,.2,0);t.add(m);const f=gt(d-.15,2.7,.18,15262420,M,1.55,-u/2);t.add(f);const S=gt(d-.15,1.05,.18,14275266,M,.72,u/2);t.add(S);for(const[y,w,T]of _){const g=Ph(y);g.position.set(M+w,.27,T);const b=y==="kompor"?"masak":y==="kasur"?"tidur":y==="rak"||y==="kasir"?"toko":y==="mesin"||y==="mejaKerja"?"kerja":null;b&&g.traverse(k=>{k.userData.aksi=b,k.isMesh&&Sc.push(k)}),t.add(g)}const A=Rh(h,{size:38,color:"#ffd9a0",h:.85,maxW:4.5});A.position.set(M,3.6,-u/2+.3),t.add(A),r.push({nama:h,cx:M,d:u}),s+=d}const o=gt(.18,2.7,e[0][2],15262420,-i/2,1.55,0);t.add(o);const l=gt(.18,2.7,e[0][2],15262420,i/2,1.55,0);t.add(l);let c=-i/2;for(let h=0;h<e.length-1;h++){c+=e[h][1];const d=gt(.14,2.7,e[h][2]-2.2,14603974,c,1.55,-1.1);t.add(d)}t.userData.pusat=r,t.userData.totalW=i,t.userData.partisiX=[];{let h=-i/2;for(let d=0;d<e.length-1;d++)h+=e[d][1],t.userData.partisiX.push(h)}return t.userData.dalamD=Math.max(...e.map(h=>h[2])),t}function uv(n,t,e,i){Lh(),Kt="dalam",Hr=n,Ye=cv(n.kode);try{const c=window.__pemainGame||{};if(i&&(i.pintu||[]).some(h=>h.status==="sendiri")){const h={kasur:-7.5,meja:-4.5,kursi:-2.2,lampu:.2,tanaman:2.4,karpet:5.2};for(const[d,u]of Object.entries(h))if((c.dekor||{})[d]){const p=Ph(d);p.position.set(u,.27,4.6),Ye.add(p)}}}catch{}Ye.position.copy(_e),Qt.add(Ye),typeof mt<"u"&&mt&&((!vi||!qa)&&(vi={x:mt.position.x,z:mt.position.z}),qa=e||(n.bid||n.kode)+"#"+(t||1),Rn={minX:_e.x-Ye.userData.totalW/2+.7,maxX:_e.x+Ye.userData.totalW/2-.7,minZ:_e.z-Ye.userData.dalamD/2+.7,maxZ:_e.z+Ye.userData.dalamD/2-.4,partisiX:Ye.userData.partisiX.map(c=>_e.x+c)},mt.position.set(_e.x,.27,_e.z+Ye.userData.dalamD/2-1.1),mt.rotation.y=Math.PI,Gi=0,Xi=!0,typeof on<"u"&&(on=0,xn=.42,Ae=Math.min(Ae||9,10)));const a=Rh(n.judul+(t?" — Pintu "+t:"")+" • "+n.pemilik,{size:42,color:"#ffb454",h:1.1,maxW:12});a.position.set(0,6.4,-3),Ye.add(a),vc.style.display="none",so.style.display="none";const s=Ye.userData.pusat,r=Ye.userData.totalW,o=()=>{Ts.style.display="none",Se&&typeof mt<"u"&&mt?(mt.position.set(_e.x,.27,_e.z+Ye.userData.dalamD/2-1.1),mt.rotation.y=Math.PI,typeof Hi=="function"&&Hi()):Fl(new F(_e.x,.8,_e.z),new F(_e.x,r*.52+6,_e.z+r*.62+7))},l=[{teks:"🏠 Semua",aksi:o}];s.some(c=>c.nama.includes("Dapur"))&&l.push({teks:"🍳 Masak",aksi:bc}),Ch[n.kode].some(c=>c[4].some(h=>h[0]==="kasur"))&&l.push({teks:"🛏️ Tidur",aksi:Ih}),(n.kode==="RUKO"||n.kode==="RUKOPREM")&&l.push({teks:"🛒 Belanja",aksi:()=>Nh(n)}),["KANTOR","PABRIK","BALAI","BANK","BURSA"].includes(n.kode)&&l.push({teks:"💼 Kerja",aksi:Tc}),n.kode==="BALAI"&&(l.push({teks:"🏛️ Pemerintahan",aksi:Oh}),l.push({teks:"🎉 Event Kota",aksi:()=>Ze.bukaPanelEvent()}),l.push({teks:"💼 Lowongan",aksi:()=>Ze.bukaPanelLowongan()})),n.kode==="BANK"&&l.push({teks:"🏦 Deposito & Obligasi",aksi:()=>Ze.bukaPanelBank()}),n.kode==="BURSA"&&(l.push({teks:"📈 Saham",aksi:kh}),l.push({teks:"🏠 Pasar Properti",aksi:Fh}),l.push({teks:"🏪 Pasar Barang",aksi:()=>Ze.bukaPanelPasarBarang()})),(n.kode==="KANTOR"||n.kode==="PABRIK")&&l.push({teks:"🏢 Panel CEO",aksi:()=>Ze.bukaPanelCeo()});for(const c of s)l.push({teks:c.nama,aksi:()=>{Ts.style.display=c.nama==="Dapur"?"block":"none",Se&&typeof mt<"u"&&mt?(mt.position.set(_e.x+c.cx,.27,_e.z+1.6),mt.rotation.y=Math.PI,typeof Hi=="function"&&Hi()):Fl(new F(_e.x+c.cx,.8,_e.z),new F(_e.x+c.cx,7.6,_e.z+10.5))}});l.push({teks:"🚪 Ganti Pintu",kelas:"keluar",aksi:()=>lv(n)}),l.push({teks:"⬅ Keluar",kelas:"keluar",aksi:Mc}),rv(l),o()}function Dh(n){!n||n.proyek||!wh.includes(n.kode)||(Bs(),ha.style.display="none",As(n))}de.domElement.addEventListener("dblclick",n=>{if(Kt!=="kota"||Se)return;fi.x=n.clientX/innerWidth*2-1,fi.y=-(n.clientY/innerHeight)*2+1,Ua.setFromCamera(fi,Me);const t=Ua.intersectObjects(Os,!1)[0];t&&t.object.userData.info&&Dh(t.object.userData.info)});document.getElementById("btnMasuk").onclick=()=>Dh(na);const dv=[["nasi-goreng","Nasi Goreng Spesial",60,"Beras ×1, Telur ×2, Minyak ×1, Kecap ×1, Bumbu ×1"],["mie-goreng","Mie Goreng Telur",45,"Mie ×2, Telur ×1, Kecap ×1"],["sop-ayam","Sop Ayam",70,"Ayam ×1, Sayur ×1, Bumbu ×1"],["nasi-ayam","Nasi Ayam Goreng",80,"Beras ×1, Ayam ×1, Minyak ×1"],["telur-dadar","Nasi Telur Dadar",50,"Beras ×1, Telur ×2, Minyak ×1"]];let Sc=[];const Je=document.getElementById("aksiPanel"),Vo=document.getElementById("aksiJudul"),je=document.getElementById("aksiIsi");function Ja(){Je.style.display="none",$a=!1}function Mn(n,t){Bs(),Vo.innerHTML="";const e=document.createElement("div"),i=document.createElement("b");i.textContent=n,e.appendChild(i);const a=document.createElement("span");a.textContent="✕",a.style.cssText="float:right;cursor:pointer;color:var(--mut)",a.onclick=Ja,e.appendChild(a);const s=document.createElement("div");s.style.cssText="color:var(--mut);font-size:12px;margin-top:2px",s.textContent=t,Vo.appendChild(e),Vo.appendChild(s),je.innerHTML=""}function zi(n,t){const e=document.createElement("div");e.style.cssText="margin:8px 0;padding:9px 10px;border-radius:10px;font-size:13px;line-height:1.45;background:var(--panel);border:1px solid "+(t===!1?"#e05555":"var(--line)")+";color:var(--txt)",e.textContent=n,je.prepend(e)}async function ws(n,t,e){const i=window.__pemainGame;if(!i||!i.token||!i.base)return zi("🔐 Lu belum login web. Chat bot di WA pake perintah .web — tap link Game dari DM, abis itu tombol di sini langsung jalan.",!1),null;const a=t?t.innerHTML:"";t&&(t.disabled=!0,t.innerHTML="⏳ Proses...");let s=null;try{const r=await fetch(i.base+"/api/aksi",{method:"POST",headers:{"X-Pinggy-No-Screen":"1",Authorization:"Bearer "+i.token,"Content-Type":"application/json"},body:JSON.stringify(n)}),o=await r.json().catch(()=>({}));if(!r.ok||!o.ok)s={ok:!1,pesan:o.pesan||"Aksi gagal dikirim."};else for(let l=0;l<25&&!s;l++){await new Promise(d=>setTimeout(d,700));const h=await(await fetch(i.base+"/api/aksi/"+o.aksiId,{headers:{"X-Pinggy-No-Screen":"1",Authorization:"Bearer "+i.token}})).json().catch(()=>({}));h.status&&h.status!=="pending"&&(s={ok:h.status==="done",pesan:h.pesan,energi:h.energi,energiMaks:h.energiMaks,saldo:h.saldo,kebutuhan:h.kebutuhan,data:h.data||null})}}catch{}return s?(e&&e.diam||zi((s.ok?"✅ ":"⚠️ ")+String(s.pesan||"—").replace(/\*/g,""),s.ok),s.energi!==void 0&&s.energi!==null&&zi("⚡ Energi: "+s.energi+"/"+(s.energiMaks||"?")+" • 💰 Uang: Rp"+Math.floor(s.saldo||0).toLocaleString("id-ID"),!0),typeof Ns=="function"&&Ns({energi:s.energi,energiMaks:s.energiMaks,saldo:s.saldo,kebutuhan:s.kebutuhan})):e&&e.diam||zi("⚠️ Bot belum balas — coba lagi sebentar.",!1),t&&(t.disabled=!1,t.innerHTML=a),s}function Rs(n,t){const e=document.createElement("button");e.className="abtn",e.innerHTML=n,e.onclick=()=>ws(t,e),je.appendChild(e)}function bc(){Mn("🍳 Masak di Dapur","Tap resepnya — langsung dimasak dari web. Bahan dari tas barang lu (belanja di toko), masak di rumah bebas pajak.");for(const[n,t,e,i]of dv)Rs("👨‍🍳 <b>"+t+"</b> ⚡+"+e+"<br><span style='color:var(--mut);font-size:11.5px'>"+i+"</span>",{aksi:"masak",resep:n});Je.style.display="block"}function Ih(){Mn("🛏️ Tidur & Istirahat","Pulihin energi di tempat tinggal lu — langsung dari web, ga usah ke WA."),Rs("😴 <b>Tidur</b> — energi FULL<br><span style='color:var(--mut);font-size:11.5px'>Cooldown 6 jam. Syarat: lagi tinggal/sewa tempat tinggal.</span>",{aksi:"tidur"}),Rs("🛋️ <b>Istirahat</b> — +35 energi<br><span style='color:var(--mut);font-size:11.5px'>Rehat bentar, cooldown 1 jam.</span>",{aksi:"istirahat"}),Je.style.display="block"}Ts.style.cursor="pointer";Ts.onclick=bc;function Nh(n){const t=(typeof KOTA<"u"&&KOTA.toko||[]).filter(r=>r.rak&&r.rak.length),e=n&&n.jid?t.filter(r=>r.owner===n.jid):[],i=t.filter(r=>!e.includes(r)),a=r=>"Rp"+Math.floor(r||0).toLocaleString("id-ID"),s=(r,o)=>{const l=document.createElement("div");if(l.style.cssText="margin-top:10px;color:var(--mut);font-size:12px",l.textContent=o,je.appendChild(l),!r.rak.length){const c=document.createElement("div");c.style.cssText="margin-top:4px;font-size:12.5px",c.textContent="Rak masih kosong.",je.appendChild(c)}for(const c of r.rak)Rs("🛒 <b>"+c.nama+"</b> — "+a(c.harga)+"<br><span style='color:var(--mut);font-size:11.5px'>Stok "+c.stok+" • di "+r.nama+" ("+r.kode+")</span>",{aksi:"toko",kode:r.kode,barang:c.id,qty:1})};if(Mn("🛒 Toko & Kedai/Warung","Tap barangnya — langsung kebeli dari web, barang masuk ke tas barang lu."),e.length)for(const r of e)s(r,"🏬 "+r.nama+" — toko punya pemilik bangunan ini:");else{const r=document.createElement("div");r.style.cssText="margin-top:6px;font-size:12.5px",r.textContent="Pemilik bangunan ini belum buka toko.",je.appendChild(r)}if(i.length)for(const r of i)s(r,"🏬 "+r.nama+" ("+r.perusahaan+"):");if(!t.length){const r=document.createElement("div");r.style.cssText="margin-top:6px;font-size:12.5px",r.textContent="Belum ada toko yang buka. CEO bisa buka lewat WA: .perusahaan toko buka <nama>",je.appendChild(r)}Je.style.display="block"}function qe(n,t){const e=document.createElement("div");return e.style.cssText="margin-top:6px;font-size:13px;line-height:1.55"+(t?";font-weight:700":""),e.textContent=n,je.appendChild(e),e}function Uh(){je.innerHTML="";const n=Object.keys(Ol||{});if(!n.length){qe("Data saham lagi nyambung ke bot… tunggu bentar.");return}for(const t of n){const e=Th[t]||{},i=Ol[t],a=e.prev,s=a?(i-a)/a*100:null,r=s===null?"":s>.005?" ▲ +"+s.toFixed(2)+"%":s<-.005?" ▼ "+s.toFixed(2)+"%":" • 0%",o=qe("📈 "+t+" — "+(e.nama||t)+`
Rp`+vn(i)+r+(e.owner?" • CEO/owner: "+e.owner:"")+(e.dividen?" • dividen "+e.dividen+"%":"")+(e.berita?`
📰 `+e.berita:""));o.style.whiteSpace="pre-line",o.style.borderTop="1px dashed rgba(255,255,255,.12)",o.style.paddingTop="6px",s!==null&&Math.abs(s)>.005&&(o.style.color=s>0?"#7ee2a8":"#ff9d8a")}qe("Trading saham/futures tetap di halaman Trading — panel ini cuma papan harga live dari bot.")}function kh(){$a=!0,Mn("📈 Papan Saham — Gedung Bursa","Harga live per detik dari bot (read-only). Beli/jual di halaman Trading."),Uh(),Je.style.display="block"}function Oh(){$a=!1;const t=(window.__pemainGame||{}).pemerintahan;if(Mn("🏛️ Balai Kota — Pemerintahan & Pajak","Data asli dari bot (read-only). Kebijakan pajak diatur Walikota lewat WA."),!t){qe("Data pemerintahan lagi nyambung ke bot… login .web dulu / tunggu bentar."),Je.style.display="block";return}qe(t.walikota?"👑 Walikota: "+t.walikota:"👑 Kursi Walikota: KOSONG — belum ada yang dilantik. Warga bisa maju lewat .walikota di WA.",!0);for(const e of t.pejabat||[])qe((e.ikon||"🏛️")+" "+e.jabatan+": "+e.nama);qe("🧾 Pengali pajak: ×"+(t.pajak?t.pajak.mult:1)+(t.pajak&&t.pajak.libur?" • 🎉 LIBUR PAJAK lagi jalan (pajak 0)":" • libur pajak: tidak")),t.kas&&(qe("🏦 Kas negara: Rp"+vn(t.kas.kas)+`
💰 Kekayaan warga: Rp`+vn(t.kas.kaya)+`
⚖️ Rasio kas : kekayaan = `+t.kas.rasio+" (target sehat 1:4, lantai keras 1:6) — status: "+t.kas.level).style.whiteSpace="pre-line"),Je.style.display="block"}function Fh(){$a=!1;const n=window.__pemainGame||{},t=n.listing||[],e=new Set(n.listingSaya||[]);Mn("🏠 Pasar Properti Antar Pemain","Listing asli dari bot. Beli di sini = sama persis .properti beli <ID> di WA: duit full ke penjual tanpa potongan, bangunan butuh tanah kosong."),n.token||qe("🔐 Login dulu: chat .web di WA, tap link Game dari DM — abis itu tombol beli langsung jalan."),t.length||qe("Belum ada properti yang dijual pemain. Pasang listing lewat WA: .properti jual <KODE> <harga> — nanti muncul di sini.");for(const i of t){const a=i.hargaPasar?Math.round((i.harga-i.hargaPasar)/i.hargaPasar*100):null,s="🏠 <b>"+_i(i.kode)+"</b> ["+_i(i.id)+"] — Rp"+vn(i.harga)+"<br><span style='color:var(--mut);font-size:11.5px'>Penjual: "+_i(i.penjual)+" • harga pasar Rp"+vn(i.hargaPasar)+(a!==null?" ("+(a>0?"+":"")+a+"%)":"")+"</span>";if(e.has(i.id)){const r=qe("");r.innerHTML=s+"<br><span style='color:var(--mut);font-size:11.5px'>Listing punya lu sendiri — batalin lewat WA: .properti batal "+_i(i.id)+"</span>"}else Rs(s+"<br><b>Tap buat beli</b>",{aksi:"beli_listing",listingId:i.id})}Je.style.display="block"}function hv(){$a=!1,Mn("💬 Grup WhatsApp — Roleplay Bot","Grup utama warga Kota Dhiks: ngobrol, info bot, dan main bareng."),qe("👥 Grup: Roleplay Bot (WhatsApp)",!0),qe("Link invite grup belum dipasang di papan ini. Minta link join-nya ke admin grup / Dhika di WhatsApp — nanti papan ini diupdate pake link aslinya."),Je.style.display="block"}const Ze=Gx({kepalaAksi:Mn,barisPanel:qe,infoAksi:zi,escHtml:_i,fmt:vn,aksiPanel:Je,aksiIsi:je,panggilAksi:ws,toast:mi,lepasPointerLock:Bs,ruangSekarang:()=>Kt==="dalam"?qa:null});let Se=!0;const An=document.getElementById("prompt"),ei=document.getElementById("joy"),Bh=document.getElementById("joyKnob"),zh=new F(0,0,10),fv={JAWA:3055195,KMY:8019920,MJR:15889927,BGN:13644844,ZC:3832789},xr=[47305,15231656,15900679,3055195,8019920,3832789];function Bl(n){let t=0;for(const e of String(n||""))t=t*31+e.charCodeAt(0)>>>0;return t}function yc(n){return n?n.jabatan==="walikota"?12092939:n.jabatan&&n.jabatan!=="warga"?2568778:n.perusahaan?fv[n.perusahaan]||xr[Bl(n.perusahaan)%xr.length]:n.profesi?xr[Bl(n.profesi)%xr.length]:47305:47305}function Hh(n,t,e,i){const a=e(15909424),s=e(2237998),r=e(11545124),o=e(2568778);if(!t){n.add(i(.5,.14,.48,e(14693419),0,2.14,0)),n.add(i(.5,.07,.3,e(14693419),0,2.08,.36));return}if(t.jabatan==="walikota"){n.add(i(.52,.16,.5,a,0,2.18,0));for(const c of[-.18,0,.18])n.add(i(.11,.22,.11,a,c,2.36,0));n.add(i(.7,1.15,.09,r,0,1.05,-.24)),n.add(i(.14,.5,.05,a,0,1.32,.19));return}if(t.jabatan&&t.jabatan!=="warga"){n.add(i(.52,.2,.5,o,0,2.18,0)),n.add(i(.54,.07,.52,a,0,2.06,0)),n.add(i(.12,.44,.05,r,0,1.34,.19));return}const l=e(yc(t));n.add(i(.5,.14,.48,l,0,2.14,0)),n.add(i(.5,.07,.3,l,0,2.08,.36)),t.ceo&&n.add(i(.12,.44,.05,s,0,1.34,.19))}function Ec(n,t,e){const i=t?(t.titel||"Warga")+" • Lv"+(t.level||1):"",a=new Yt,s=ye(n||"Pemain",{size:40,color:e,h:.68,maxW:3.6,jarakMaks:55});if(s.position.y=i?.34:0,a.add(s),i){const r=ye(i,{size:32,color:"#ffd9a0",h:.5,maxW:3,jarakMaks:55});r.position.y=-.24,a.add(r)}return a}function Gh(n){const t=new Yt,e=d=>new Vt({color:d}),i=e(15251594),a=e(yc(n)),s=e(2834390),r=e(2237998),o=(d,u,p,_,M,m,f)=>{const S=new Mt(new Dt(d,u,p),_);return S.position.set(M,m,f),S.castShadow=!0,S},l=new Yt;t.add(l),l.add(o(.62,.72,.34,a,0,1.28,0)),l.add(o(.44,.44,.42,i,0,1.88,0)),Hh(l,n,e,o),l.add(o(.09,.09,.04,r,-.11,1.92,.22)),l.add(o(.09,.09,.04,r,.11,1.92,.22));const c=d=>{const u=new Yt;return u.position.set(d*.4,1.56,0),u.add(o(.18,.62,.2,a,0,-.28,0)),u.add(o(.16,.18,.18,i,0,-.66,0)),l.add(u),u},h=d=>{const u=new Yt;return u.position.set(d*.17,.94,0),u.add(o(.22,.8,.24,s,0,-.4,0)),u.add(o(.24,.14,.38,r,0,-.87,.06)),l.add(u),u};return{grup:t,badan:l,lenganL:c(-1),lenganR:c(1),kakiL:h(-1),kakiR:h(1)}}let an=Gh((window.__pemainGame||{}).identitas||null);const mt=an.grup;mt.position.copy(zh);mt.rotation.y=Math.PI;Qt.add(mt);let sa=Ec(window.__pemainGame&&window.__pemainGame.nama||"Pemain",(window.__pemainGame||{}).identitas||null,"#ffffff");sa.position.y=2.62;mt.add(sa);let ed="";function pv(n){if(!n)return;const t=JSON.stringify(n);if(t===ed)return;ed=t;const e=mt.position.clone(),i=mt.rotation.y;Qt.remove(mt),an=Gh(n),mt.children.length=0;for(const a of[...an.grup.children])mt.add(a);an.grup=mt,mt.position.copy(e),mt.rotation.y=i,sa=Ec(window.__pemainGame&&window.__pemainGame.nama||"Pemain",n,"#ffffff"),sa.position.y=2.62,mt.add(sa),Qt.add(mt)}const wn=new Set;addEventListener("keydown",n=>{if(n.target&&(n.target.tagName==="INPUT"||n.target.tagName==="TEXTAREA"))return;const t=n.key.toLowerCase();["arrowup","arrowdown","arrowleft","arrowright"," "].includes(t)&&n.preventDefault(),wn.add(t),t==="e"&&!n.repeat&&Se&&Kt==="dalam"&&Wr?(Ds(),Mc()):t==="e"&&!n.repeat&&Se&&Kt==="kota"&&Cn&&(Ds(),_c(Cn)),t===" "&&Se&&(Kt==="kota"||Kt==="dalam")&&Yh();const e={1:"btnMakan",2:"btnMandi",3:"btnHiburan",4:"btnSapa",5:"btnDekor",6:"btnTidur",7:"btnIstirahat",8:"btnKerja"};!n.repeat&&Se&&(Kt==="kota"||Kt==="dalam")&&e[t]&&document.getElementById(e[t]).click(),t==="escape"&&(ha.style.display="none")});addEventListener("keyup",n=>wn.delete(n.key.toLowerCase()));addEventListener("blur",()=>wn.clear());let Gr={x:0,y:0},Ps=null;function Vh(n){const t=ei.getBoundingClientRect();let e=n.clientX-(t.left+t.width/2),i=n.clientY-(t.top+t.height/2);const a=t.width/2-8,s=Math.hypot(e,i);s>a&&(e=e/s*a,i=i/s*a),Bh.style.transform=`translate(${e}px, ${i}px)`,Gr={x:e/a,y:-i/a}}ei.addEventListener("pointerdown",n=>{Ps=n.pointerId,ei.setPointerCapture(Ps),Vh(n),n.preventDefault()});ei.addEventListener("pointermove",n=>{n.pointerId===Ps&&Vh(n)});const Wh=n=>{n.pointerId===Ps&&(Ps=null,Gr={x:0,y:0},Bh.style.transform="")};ei.addEventListener("pointerup",Wh);ei.addEventListener("pointercancel",Wh);const nn=matchMedia("(pointer: coarse)").matches;let Vr=!1;function Bs(){document.pointerLockElement&&document.exitPointerLock()}function mv(){if(!(nn||!Se||Kt!=="kota"&&Kt!=="dalam"||document.pointerLockElement))try{const n=de.domElement.requestPointerLock();n&&n.catch&&n.catch(()=>{})}catch{}}document.addEventListener("pointerlockchange",()=>{Vr=document.pointerLockElement===de.domElement,Se&&!nn&&(so.textContent=Vr?"⌨️ WASD: jalan • Shift: lari • Space: lompat • mouse: putar kamera • scroll: zoom (sampai first-person) • E: lihat • 1-8: aksi • Esc: cursor balik":"🖱️ klik layar: kunci cursor & main • WASD: jalan • E: lihat bangunan • 1-8: aksi")});de.domElement.addEventListener("click",n=>{aa&&Math.hypot(n.clientX-aa[0],n.clientY-aa[1])>6||mv()});addEventListener("mousemove",n=>{!Vr||!Se||Kt!=="kota"&&Kt!=="dalam"||(on-=n.movementX*.0028,xn=Math.min(1.25,Math.max(Ae<1.4?-.9:.08,xn+n.movementY*.0022)))});let on=0,xn=.42,fn=15,Ae=15;const zl=1.4;function ro(n){Ae=Math.min(30,Math.max(0,n))}let On=null;de.domElement.addEventListener("pointerdown",n=>{Se&&(Kt==="kota"||Kt==="dalam")&&!Vr&&(On={id:n.pointerId,x:n.clientX,y:n.clientY})});addEventListener("pointermove",n=>{!On||n.pointerId!==On.id||(on-=(n.clientX-On.x)*.005,xn=Math.min(1.25,Math.max(Ae<1.4?-.9:.08,xn+(n.clientY-On.y)*.004)),On.x=n.clientX,On.y=n.clientY)});addEventListener("pointerup",n=>{On&&n.pointerId===On.id&&(On=null)});de.domElement.addEventListener("wheel",n=>{if(!Se||Kt!=="kota"&&Kt!=="dalam")return;const t=Ae>6?2.2:Ae>2.5?1.1:.55;ro(Ae+Math.sign(n.deltaY)*t)},{passive:!0});const ka=new Map;let vs=0;de.domElement.addEventListener("pointerdown",n=>{ka.set(n.pointerId,[n.clientX,n.clientY]),vs=0});de.domElement.addEventListener("pointermove",n=>{if(ka.has(n.pointerId)&&(ka.set(n.pointerId,[n.clientX,n.clientY]),ka.size===2&&Se&&(Kt==="kota"||Kt==="dalam"))){const[t,e]=[...ka.values()],i=Math.hypot(t[0]-e[0],t[1]-e[1]);vs>0&&i>0&&ro(Ae*vs/i),vs=i,On=null}});const Xh=n=>{ka.delete(n.pointerId),vs=0};de.domElement.addEventListener("pointerup",Xh);de.domElement.addEventListener("pointercancel",Xh);const Cs=document.getElementById("btnZoomIn"),Ls=document.getElementById("btnZoomOut");Cs.addEventListener("pointerdown",n=>{n.preventDefault(),ro(Ae>6?Ae-3:Ae>2.5?Ae-1.5:0)});Ls.addEventListener("pointerdown",n=>{n.preventDefault(),ro(Ae<1.4?5:Ae+3)});Qt.add(Me);const rn=new Yt;{const n=i=>new Vt({color:i,emissive:i,emissiveIntensity:.18}),t=new Mt(new Dt(.16,.16,.52),n(47305));t.position.set(0,-.05,.18);const e=new Mt(new Dt(.17,.19,.24),n(15251594));e.position.set(0,0,-.18),rn.add(t,e),rn.position.set(.52,-.5,-1.05),rn.rotation.set(.35,-.25,.1),rn.visible=!1,Me.add(rn)}let Ui=0;function Ds(){Ui=1e-4}function gv(){const n=.42-xn;return{x:-Math.sin(on)*Math.cos(n),y:Math.sin(n),z:-Math.cos(on)*Math.cos(n)}}function Kh(){const n=1.88+mt.position.y;if(fn<zl){const e=gv();Me.position.set(mt.position.x+e.x*.12,n,mt.position.z+e.z*.12),Me.lookAt(Me.position.x+e.x,n+e.y,Me.position.z+e.z)}else Me.position.set(mt.position.x+Math.sin(on)*Math.cos(xn)*fn,2+mt.position.y+Math.sin(xn)*fn,mt.position.z+Math.cos(on)*Math.cos(xn)*fn),Me.lookAt(mt.position.x,2+mt.position.y,mt.position.z);const t=Se&&(Kt==="kota"||Kt==="dalam")&&fn<zl;an.badan.visible=fn>=2.1,sa.visible=fn>=2.1,rn.visible=t}function Hi(){fn=Ae,Kh()}const us=.55;function nd(n,t){if(Kt==="dalam"&&Rn){if(n<Rn.minX||n>Rn.maxX||t<Rn.minZ||t>Rn.maxZ)return!0;for(const e of Rn.partisiX)if(Math.abs(n-e)<us&&t<_e.z+1.2)return!0;return!1}for(const e of Fs)if(n>e.minX-us&&n<e.maxX+us&&t>e.minZ-us&&t<e.maxZ+us)return!0;return!1}let Wr=!1,Ca=0,Cn=null,Gi=0,Xi=!0;function Yh(){Xi&&(Gi=8.6,Xi=!1)}const Is=document.getElementById("btnLompat");Is.addEventListener("pointerdown",n=>{n.preventDefault(),Yh()});function _v(n){const t={x:-Math.sin(on),z:-Math.cos(on)},e={x:Math.cos(on),z:-Math.sin(on)};let i=Gr.x,a=Gr.y;(wn.has("w")||wn.has("arrowup"))&&(a+=1),(wn.has("s")||wn.has("arrowdown"))&&(a-=1),(wn.has("d")||wn.has("arrowright"))&&(i+=1),(wn.has("a")||wn.has("arrowleft"))&&(i-=1);const s=Math.hypot(i,a),r=wn.has("shift"),o=r?15:9;if(s>.12){const d=i/Math.max(1,s),u=a/Math.max(1,s),p=(t.x*u+e.x*d)*o*n,_=(t.z*u+e.z*d)*o*n,M=mt.position.x,m=mt.position.z;nd(M+p,m)||(mt.position.x+=p),nd(mt.position.x,m+_)||(mt.position.z+=_),Kt==="kota"&&(mt.position.x=Math.min(135,Math.max(-135,mt.position.x)),mt.position.z=Math.min(108,Math.max(gc-24,mt.position.z)));let S=Math.atan2(p,_)-mt.rotation.y;for(;S>Math.PI;)S-=Math.PI*2;for(;S<-Math.PI;)S+=Math.PI*2;mt.rotation.y+=S*Math.min(1,n*12),Ca+=n*(r?13:9.5)}else Ca+=n*2;const l=s>.12?Math.sin(Ca)*.65:0,c=Math.min(1,n*14);if(an.kakiL.rotation.x+=(l-an.kakiL.rotation.x)*c,an.kakiR.rotation.x+=(-l-an.kakiR.rotation.x)*c,an.lenganL.rotation.x+=(-l*.8-an.lenganL.rotation.x)*c,an.lenganR.rotation.x+=(l*.8-an.lenganR.rotation.x)*c,an.badan.position.y=s>.12?Math.abs(Math.sin(Ca))*.09:0,!Xi){Gi-=24*n,mt.position.y+=Gi*n;const d=Kt==="dalam"?.27:0;mt.position.y<=d&&(mt.position.y=d,Gi=0,Xi=!0)}if(fn+=(Ae-fn)*Math.min(1,n*9),Math.abs(Ae-fn)<.02&&(fn=Ae),fn>2.5&&xn<.08&&(xn+=(.08-xn)*Math.min(1,n*6)),fn<zl&&(mt.rotation.y=Math.atan2(-Math.sin(on),-Math.cos(on))),Kh(),rn.visible){const d=s>.12;rn.position.x=.52+(d?Math.sin(Ca)*.035:0),rn.position.y=-.5+(d?Math.abs(Math.cos(Ca))*.045:Math.sin(performance.now()/900)*.012),Ui>0&&(Ui=Math.min(1,Ui+n*3.2),rn.rotation.x=.35-Math.sin(Ui*Math.PI)*.95,rn.position.z=-1.05-Math.sin(Ui*Math.PI)*.22,Ui>=1&&(Ui=0,rn.rotation.x=.35,rn.position.z=-1.05))}if(Wr=Kt==="dalam"&&Rn&&mt.position.z>Rn.maxZ-1.6&&Math.abs(mt.position.x-_e.x)<3.2,Kt==="dalam"){if(Wr){An.innerHTML="";const d=document.createElement("b");d.textContent=nn?"👆 Keluar":"E — Keluar",An.appendChild(d),An.appendChild(document.createTextNode(" lewat pintu ke kota")),An.style.display="block"}else An.style.display="none";Hl.style.display="flex",ei.style.display=nn?"block":"none",Is.style.display=nn?"block":"none",Cs.style.display=nn?"block":"none",Ls.style.display=nn?"block":"none";return}Cn=null;let h=8.5;for(const d of Fs){const u=Math.max(d.minX-mt.position.x,0,mt.position.x-d.maxX),p=Math.max(d.minZ-mt.position.z,0,mt.position.z-d.maxZ),_=Math.hypot(u,p);_<h&&(h=_,Cn=d.info)}if(Cn){An.innerHTML="";const d=document.createElement("b");d.textContent=nn?"👆 Lihat":"E — Lihat",An.appendChild(d),An.appendChild(document.createTextNode(" "+Cn.judul+" • "+Cn.pemilik)),An.style.display="block"}else An.style.display="none";Hl.style.display="flex",ei.style.display=nn?"block":"none",Is.style.display=nn?"block":"none",Cs.style.display=nn?"block":"none",Ls.style.display=nn?"block":"none"}An.onclick=()=>{Kt==="dalam"&&Wr?(Ds(),Mc()):Cn&&(Ds(),_c(Cn))};const ds=document.getElementById("hudPemain"),Hl=document.getElementById("aksiBar"),Wo=document.getElementById("toast");let id=null;function mi(n){Wo.textContent=String(n||"").replace(/\*/g,""),Wo.style.display="block",clearTimeout(id),id=setTimeout(()=>{Wo.style.display="none"},6e3)}function Ns(n){if(!n)return;const t=window.__pemainGame||{};n.saldo!==void 0&&n.saldo!==null&&(t.saldo=n.saldo),n.energi!==void 0&&n.energi!==null&&(t.energi=n.energi),n.energiMaks&&(t.energiMaks=n.energiMaks),n.rumah!==void 0&&(t.rumah=n.rumah),n.kebutuhan&&(t.kebutuhan=n.kebutuhan),n.dekor&&(t.dekor=n.dekor),n.members&&(t.members=n.members),n.kerja&&(t.kerja=n.kerja),n.identitas&&(t.identitas=n.identitas,pv(n.identitas)),n.pemerintahan!==void 0&&(t.pemerintahan=n.pemerintahan),n.perusahaanSaya!==void 0&&(t.perusahaanSaya=n.perusahaanSaya),n.bankSaya!==void 0&&(t.bankSaya=n.bankSaya),n.barangSaya!==void 0&&(t.barangSaya=n.barangSaya),n.lowongan!==void 0&&(t.lowongan=n.lowongan),n.pasarBarang!==void 0&&(t.pasarBarang=n.pasarBarang),n.eventKota!==void 0&&(t.eventKota=n.eventKota),n.listing!==void 0&&(t.listing=n.listing),n.listingSaya!==void 0&&(t.listingSaya=n.listingSaya),ds.innerHTML="";const e=document.createElement("b");e.textContent=t.nama||"Pemain",ds.appendChild(e);const i=t.kerja||{},a=t.identitas||{},s=a.titel?"  "+a.titel:i.tempat?"  💼 "+i.tempat+(i.jabatan?" • "+i.jabatan:""):i.profesi?"  💼 "+(i.emoji||"")+" "+i.profesi:"";ds.appendChild(document.createTextNode("  💰 Rp"+vn(t.saldo||0)+(t.rumah?"  🏠 "+t.rumah:"")+s+(i.level?"  ⭐ Lv"+i.level:"")));const r=document.getElementById("btnKerja");r&&(r.innerHTML=i.cdSisaMenit>0?"💼 Kerja ⏳"+i.cdSisaMenit+"m":"💼 Kerja <small>8</small>");const o=t.kebutuhan||{},l=t.energiMaks?Math.round((t.energi||0)/t.energiMaks*100):null,c=document.createElement("div");c.className="bars";for(const[h,d,u]of[["⚡","Energi",l],["🍗","Lapar",o.lapar],["😄","Senang",o.senang],["🧼","Bersih",o.bersih],["💬","Sosial",o.sosial]]){if(u==null)continue;const p=document.createElement("span");p.className="bar",p.appendChild(document.createTextNode(h+" "+d+" "));const _=document.createElement("span");_.className="track";const M=document.createElement("span");M.className="fill"+(u<30?" rendah":""),M.style.width=Math.max(0,Math.min(100,u))+"%",_.appendChild(M),p.appendChild(_),p.appendChild(document.createTextNode(" "+u)),c.appendChild(p)}ds.appendChild(c),ds.style.display="block"}async function qh(){const n=window.__pemainGame;if(!(!n||!n.base||!n.token))try{const t=await fetch(n.base+"/api/me",{headers:{"X-Pinggy-No-Screen":"1",Authorization:"Bearer "+n.token}});t.ok?Ns(await t.json()):window.__refreshBridgeUrl&&window.__refreshBridgeUrl()}catch{window.__refreshBridgeUrl&&window.__refreshBridgeUrl()}}Ns(window.__pemainGame);setInterval(qh,1e4);const ad=[14693419,3055195,15900679,8019920,15231656,3832789],Ia=new Map;function xv(n,t,e){const i=new Yt,a=d=>new Vt({color:d}),s=a(e?yc(e):ad[Bl(t)%ad.length]),r=a(15251594),o=a(3817290),l=a(2237998),c=(d,u,p,_,M,m,f)=>{const S=new Mt(new Dt(d,u,p),_);return S.position.set(M,m,f),S.castShadow=!0,S};i.add(c(.62,.72,.34,s,0,1.28,0)),i.add(c(.44,.44,.42,r,0,1.88,0)),i.add(c(.09,.09,.04,l,-.11,1.92,.22)),i.add(c(.09,.09,.04,l,.11,1.92,.22)),Hh(i,e,a,c);for(const d of[-1,1])i.add(c(.18,.62,.2,s,d*.4,1.28,0)),i.add(c(.22,.8,.24,o,d*.17,.54,0)),i.add(c(.24,.14,.38,l,d*.17,.07,.06));const h=Ec(n||"Pemain",e,"#a8e6ff");return h.position.y=2.62,i.add(h),i}async function Zh(){const n=window.__pemainGame;if(!(!n||!n.base||!n.token||document.hidden))try{const t=await fetch(n.base+"/api/presence",{method:"POST",headers:{"X-Pinggy-No-Screen":"1",Authorization:"Bearer "+n.token,"Content-Type":"application/json"},body:JSON.stringify({x:mt.position.x,y:mt.position.y,z:mt.position.z,rot:mt.rotation.y,mode:Kt,ruang:Kt==="dalam"?qa:null,kx:vi?vi.x:mt.position.x,kz:vi?vi.z:mt.position.z})});if(!t.ok){window.__refreshBridgeUrl&&window.__refreshBridgeUrl();return}const e=await t.json().catch(()=>({})),i=Array.isArray(e.online)?e.online:[],a=new Set;for(const r of i){a.add(r.id);let o=Ia.get(r.id);const l=JSON.stringify(r.identitas||null);o&&o.kunciIdn!==l&&(Qt.remove(o.grup),Ia.delete(r.id),o=null),o||(o={grup:xv(r.nama,r.id,r.identitas||null),tx:r.x,tz:r.z,trot:r.rot||0,kunciIdn:l},o.grup.position.set(r.x,0,r.z),Qt.add(o.grup),Ia.set(r.id,o)),o.tx=r.x,o.ty=r.y||0,o.tz=r.z,o.trot=r.rot||0,o.modeLain=r.mode||"kota",o.ruangLain=r.ruang||null,o.kx=r.kx,o.kz=r.kz}for(const[r,o]of Ia)a.has(r)||(Qt.remove(o.grup),Ia.delete(r));const s=document.getElementById("chipOnline");s&&(s.style.display=Kt==="kota"?"block":"none",document.getElementById("onlineN").textContent=i.length+1)}catch{window.__refreshBridgeUrl&&window.__refreshBridgeUrl()}}Zh();setInterval(Zh,2e3);let Xo=!1;async function Yi(n,t){const e=window.__pemainGame;if(!(!e||Xo)){Ds(),Xo=!0,mi({tidur:"😴 Tidur…",istirahat:"🛋️ Istirahat…",makan:"🍗 Makan…",mandi:"🧼 Mandi…",hiburan:"😄 Hiburan…",sapa:"👋 Nyapa…",beli_dekor:"🛋️ Beli dekor…",kerja:"💼 Kerja…"}[n]||"⏳ Proses…");try{const i=await fetch(e.base+"/api/aksi",{method:"POST",headers:{"X-Pinggy-No-Screen":"1",Authorization:"Bearer "+e.token,"Content-Type":"application/json"},body:JSON.stringify(Object.assign({aksi:n},t||{}))}),a=await i.json().catch(()=>({}));if(!i.ok||!a.ok){mi("⚠️ "+(a.pesan||"Aksi gagal dikirim. Coba lagi."));return}for(let s=0;s<20;s++){await new Promise(l=>setTimeout(l,700));const o=await(await fetch(e.base+"/api/aksi/"+a.aksiId,{headers:{"X-Pinggy-No-Screen":"1",Authorization:"Bearer "+e.token}})).json().catch(()=>({}));if(o.status&&o.status!=="pending"){mi(o.pesan||(o.status==="done"?"✅ Beres!":"⚠️ Gagal.")),Ns({energi:o.energi,energiMaks:o.energiMaks,kebutuhan:o.kebutuhan,saldo:o.saldo,dekor:o.dekor,kerja:o.kerja}),qh();return}}mi("⏳ Bot belum balas — cek energi lu bentar lagi.")}catch{mi("⚠️ Jembatan ke bot offline. Coba lagi sebentar.")}finally{Xo=!1}}}function Tc(){const n=window.__pemainGame||{},t=n.kerja||{};Mn("💼 Kerja","Shift kerja utama — sama persis kayak .kerja gas di WA. Gaji acak mentah, kena pajak penghasilan, XP +1, cooldown 30 menit.");const e=document.createElement("div");e.style.cssText="margin-top:8px;font-size:13px;line-height:1.6",e.textContent=t.tempat?"🏢 Karyawan "+t.tempat+(t.jabatan?" — "+t.jabatan:"")+" • ⭐ Level "+(t.level||1)+" (XP "+(t.xp||0)+")":t.profesi?(t.emoji||"💼")+" Profesi: "+t.profesi+" • ⭐ Level "+(t.level||1)+" (XP "+(t.xp||0)+")":"Belum punya profesi / tempat kerja. Pilih profesi lewat .kerja umum di WA, atau lamar perusahaan di .lowongan — habis itu tombol ini langsung jalan.",je.appendChild(e);const i=document.createElement("button");i.className="abtn",t.cdSisaMenit>0?(i.innerHTML="⏳ <b>Cooldown "+t.cdSisaMenit+" menit lagi</b><br><span style='color:var(--mut);font-size:11.5px'>Sambil nunggu bisa .kerja parttime di WA (cooldown 2 menit, gaji 70%).</span>",i.onclick=()=>mi("⏳ Kerja utama cooldown "+t.cdSisaMenit+" menit lagi.")):!t.tempat&&!t.profesi?(i.innerHTML="💼 <b>Belum bisa kerja</b><br><span style='color:var(--mut);font-size:11.5px'>Ambil profesi / lamar kerja dulu di WA (.kerja umum / .lowongan).</span>",i.onclick=()=>mi("💼 Ambil profesi dulu di WA: .kerja umum")):(i.innerHTML="💼 <b>Gas Kerja</b> — ⚡-"+(t.energiBiaya||20)+" energi (+transport)<br><span style='color:var(--mut);font-size:11.5px'>Energi sekarang "+(n.energi??"?")+"/"+(n.energiMaks??"?")+" • kebutuhan jelek motong hasil maks 30% • cooldown 30 menit</span>",i.onclick=()=>{Ja(),Yi("kerja")}),je.appendChild(i),Je.style.display="block"}document.getElementById("btnKerja").onclick=Tc;document.getElementById("btnEvent").onclick=()=>Ze.bukaPanelEvent();document.getElementById("btnCeo").onclick=()=>Ze.bukaPanelCeo();document.getElementById("btnBank").onclick=()=>Ze.bukaPanelBank();document.getElementById("btnLowongan").onclick=()=>Ze.bukaPanelLowongan();document.getElementById("btnPasarBarang").onclick=()=>Ze.bukaPanelPasarBarang();document.getElementById("btnChat").onclick=()=>Ze.toggleChat();document.getElementById("btnTidur").onclick=()=>Yi("tidur");document.getElementById("btnIstirahat").onclick=()=>Yi("istirahat");document.getElementById("btnMakan").onclick=()=>Yi("makan",Cn&&Cn.tokoKode?{kode:Cn.tokoKode}:{});document.getElementById("btnMandi").onclick=()=>Yi("mandi");document.getElementById("btnHiburan").onclick=()=>Yi("hiburan");document.getElementById("btnSapa").onclick=()=>{const n=window.__pemainGame||{},t=(n.members||[]).filter(e=>e.jid!==n.jid).slice(0,20);Mn("👋 Sapa Member","Pilih member yang mau disapa — bar Sosial kalian berdua naik. Cooldown 6 jam per orang."),t.length||zi("Daftar member belum kebaca — tunggu bentar, terus coba lagi.",!1);for(const e of t){const i=document.createElement("button");i.className="abtn",i.textContent="👋 "+e.nama,i.onclick=()=>{Ja(),Yi("sapa",{target:e.jid})},je.appendChild(i)}Je.style.display="block"};const vv=[["kasur","🛏️ Kasur Empuk","bahan Kayu+Cat dari toko bangunan + jasa Rp50.000"],["meja","🪑 Meja Kayu","bahan Kayu dari toko bangunan + jasa Rp30.000"],["kursi","💺 Kursi Santai","bahan Kayu dari toko bangunan + jasa Rp15.000"],["lampu","🛋️ Lampu Berdiri","bahan Besi+Cat dari toko bangunan + jasa Rp20.000"],["tanaman","🪴 Tanaman Hias","bahan Cat dari toko bangunan + jasa Rp10.000"],["karpet","🧶 Karpet Warna","bahan Cat dari toko bangunan + jasa Rp25.000"]];document.getElementById("btnDekor").onclick=()=>{const n=window.__pemainGame||{};Mn("🛋️ Dekor Rumah","Dekor berbayar: bahannya dibeli otomatis di toko bangunan member termurah yang stoknya ada, plus jasa pasang ke kas. Tampil di interior rumah lu.");for(const[t,e,i]of vv){const a=(n.dekor||{})[t],s=document.createElement("button");s.className="abtn",s.innerHTML="<b>"+e+"</b>"+(a?" ✅ terpasang":"")+"<br><span style='color:var(--mut);font-size:11.5px'>"+i+"</span>",s.onclick=()=>{a||(Ja(),Yi("beli_dekor",{item:t}))},je.appendChild(s)}Je.style.display="block"};const jh=document.getElementById("btnJalan"),$h=document.getElementById("btnLihat"),oo=document.getElementById("head"),Jh=document.getElementById("headToggle");function Qh(){const n=oo.classList.contains("lipat");Jh.textContent=n?"buka ▾":"lipat ▴"}Jh.onclick=()=>{oo.classList.toggle("lipat"),Qh()};innerWidth<=720&&oo.classList.add("lipat");Qh();function zs(n){Se=n,oo.style.display=n?"none":"",vc.style.display=n?"none":"",n||Bs(),jh.classList.toggle("aktif",n),$h.classList.toggle("aktif",!n),n||(rn.visible=!1,an.badan.visible=!0,sa.visible=!0,Cs.style.display="none",Ls.style.display="none"),Be.enabled=!n,Be.autoRotate=!1,hn=null,An.style.display="none",Hl.style.display="none",ei.style.display=n&&nn?"block":"none",Is.style.display=n&&nn?"block":"none",so.textContent=n?nn?"🕹️ joystick: jalan • drag layar: putar kamera • tombol Lihat: detail bangunan":"🖱️ klik layar: kunci cursor & main • WASD: jalan • Shift: lari • Space: lompat • mouse: putar kamera • scroll: zoom (sampai first-person) • E: lihat • 1-8: aksi • Esc: cursor balik":"🖱️ drag: putar • scroll: zoom • klik: detail • klik 2x: masuk rumah",n?Hi():(Be.target.set(mt.position.x,3,mt.position.z),Me.position.set(mt.position.x+26,24,mt.position.z+34))}jh.onclick=()=>zs(!0);$h.onclick=()=>zs(!1);function tf(){de.shadowMap.enabled=qn,Ge.castShadow=qn,Qt.fog=qn?Qt.fog||new Yr(1252398,190,420):null,de.setPixelRatio(Math.min(devicePixelRatio,qn?1.75:1.25)),Qt.traverse(t=>{t.material&&(t.material.needsUpdate=!0)});const n=document.getElementById("btnKualitas");n&&(n.textContent="✨ Kualitas: "+(qn?"Tinggi":"Rendah")),cc()}document.getElementById("btnKualitas").onclick=()=>{qn=!qn;try{localStorage.setItem("kotaDhiksKualitas",qn?"tinggi":"rendah")}catch{}tf()};function Mv(){const n=new ae,t=new yi,e=new Ei,i=new F,a=new F,s=(r,o,l,c)=>{if(!l.length)return;const h=new Ud(r,o,l.length);l.forEach((d,u)=>{e.set(d.rx||0,0,0),t.setFromEuler(e),i.set(d.x,d.y,d.z),a.set(d.sx||1,d.sy||1,d.sz||1),n.compose(i,t,a),h.setMatrixAt(u,n)}),c&&(h.castShadow=!0,h.receiveShadow=!0),h.instanceMatrix.needsUpdate=!0,Qt.add(h)};s(new cn(1,1),Jx,pc.map(([r,o,l,c])=>({x:r,y:.04,z:o,rx:-Math.PI/2,sx:l,sy:c}))),s(new Dt(.34,4.6,.34),he,wr.map(([r,o])=>({x:r,y:2.3,z:o}))),s(new Dt(.85,.85,.85),new ti({color:16767392}),wr.map(([r,o])=>({x:r,y:5.05,z:o}))),s(new Dt(1.25,.3,1.25),he,wr.map(([r,o])=>({x:r,y:5.62,z:o}))),s(new Dt(.55,1.65,.55),he,ia.map(([r,o,l])=>({x:r,y:1.1*l,z:o,sx:l,sy:l,sz:l})),!0),s(new Dt(2.5,2.5,2.5),zr,ia.map(([r,o,l])=>({x:r,y:2.9*l,z:o,sx:l,sy:l,sz:l})),!0),s(new Dt(1.9,1.9,1.9),ch,ia.map(([r,o,l])=>({x:r,y:4.15*l,z:o,sx:l,sy:l,sz:l})),!0),s(new Dt(1.15,1.15,1.15),zr,ia.map(([r,o,l])=>({x:r,y:5.15*l,z:o,sx:l,sy:l,sz:l})),!0)}Mv();tf();document.getElementById("btnReset").onclick=()=>{if(Kt==="dalam"&&Rn){mt.position.set(_e.x,.27,Rn.maxZ-1.1),mt.rotation.y=Math.PI,Gi=0,Xi=!0,Se&&Hi();return}mt.position.copy(zh),Gi=0,Xi=!0,mt.rotation.y=Math.PI,on=0,xn=.42,Ae=15,Se&&Hi()};zs(!0);window.__kotaDebug={terbangKe:Ti,setModeJalan:zs,PROYEK_ANIM:hc,KULI_KOTA:fc,renderer:de,scene:Qt,camera:Me,fokusMap:Hn};{const n=String(location.search||"").match(/[?&]fokus=([\w-]+)/);n&&Hn[n[1]]&&setTimeout(()=>{zs(!1),Ti(n[1])},700)}const Sv=new Cp,bv=new ae;let Gl=null,Rr=!0;function Ac(){if(!Rr)return;Gl=requestAnimationFrame(Ac);const n=Math.min(Sv.getDelta(),.05);if(hn){hn.t+=n/1.15;const t=hn.t>=1?1:1-Math.pow(1-hn.t,3);Be.target.lerpVectors(hn.fromT,hn.toT,t),Me.position.lerpVectors(hn.fromC,hn.toC,t),hn.t>=1&&(hn=null)}for(const t of _h)t.x+=n*1.6,t.x>200&&(t.x=-200);if(pi){const t=bv;pi.userData.kotakAwan.forEach(([e,i],a)=>{t.makeScale(i.sx,1,i.sz),t.setPosition(e.x+i.dx,e.y+i.dy,e.z+i.dz),pi.setMatrixAt(a,t)}),pi.instanceMatrix.needsUpdate=!0}$x(n),Se&&(Kt==="kota"||Kt==="dalam")?_v(n):Be.update(),mt.visible=!0;for(const t of Ia.values()){const e=Kt==="dalam"&&t.modeLain==="dalam"&&t.ruangLain&&t.ruangLain===qa,i=Kt==="kota"&&t.modeLain==="dalam";t.grup.visible=e||i||Kt==="kota"&&t.modeLain!=="dalam";const a=i&&t.kx!==void 0?t.kx:t.tx,s=i&&t.kz!==void 0?t.kz:t.tz,r=Math.min(1,n*3);t.grup.position.x+=(a-t.grup.position.x)*r,t.grup.position.y+=(((e?t.ty:0)||0)-t.grup.position.y)*Math.min(1,n*10),t.grup.position.z+=(s-t.grup.position.z)*r,t.grup.traverse(l=>{l.material&&(l.material.transparent=i,l.material.opacity=i?.35:1)});let o=t.trot-t.grup.rotation.y;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;t.grup.rotation.y+=o*r}document.getElementById("gamebar").style.display="flex",Se||(ei.style.display="none",Is.style.display="none",Cs.style.display="none",Ls.style.display="none",rn.visible=!1),Xx(),de.render(Qt,Me)}Ac();document.addEventListener("visibilitychange",()=>{document.hidden?(Rr=!1,Gl&&cancelAnimationFrame(Gl)):Rr||(Rr=!0,Ac())});addEventListener("resize",()=>{Me.aspect=innerWidth/innerHeight,Me.updateProjectionMatrix(),de.setSize(innerWidth,innerHeight)});
