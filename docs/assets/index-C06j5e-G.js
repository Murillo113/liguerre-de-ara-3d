(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jr="174",Rl=0,ga=1,Pl=2,Hc=1,Gc=2,Fn=3,Qn=0,cn=1,on=2,Jn=0,Bi=1,_a=2,xa=3,va=4,Ll=5,ui=100,Dl=101,Il=102,Ul=103,Nl=104,Fl=200,Ol=201,Bl=202,zl=203,or=204,rr=205,Hl=206,Gl=207,kl=208,Vl=209,Wl=210,Xl=211,ql=212,Yl=213,$l=214,ar=0,cr=1,lr=2,ki=3,ur=4,hr=5,dr=6,fr=7,kc=0,Zl=1,Jl=2,Kn=0,Kl=1,jl=2,Ql=3,Vc=4,tu=5,eu=6,nu=7,Wc=300,Vi=301,Wi=302,pr=303,mr=304,_o=306,ds=1e3,di=1001,gr=1002,mn=1003,iu=1004,Ts=1005,Tn=1006,So=1007,fi=1008,zn=1009,Xc=1010,qc=1011,fs=1012,Kr=1013,pi=1014,An=1015,ys=1016,jr=1017,Qr=1018,Xi=1020,Yc=35902,$c=1021,Zc=1022,wn=1023,Jc=1024,Kc=1025,zi=1026,qi=1027,ta=1028,ea=1029,jc=1030,na=1031,ia=1033,oo=33776,ro=33777,ao=33778,co=33779,_r=35840,xr=35841,vr=35842,Mr=35843,Sr=36196,yr=37492,wr=37496,Er=37808,br=37809,Tr=37810,Ar=37811,Cr=37812,Rr=37813,Pr=37814,Lr=37815,Dr=37816,Ir=37817,Ur=37818,Nr=37819,Fr=37820,Or=37821,lo=36492,Br=36494,zr=36495,Qc=36283,Hr=36284,Gr=36285,kr=36286,su=3200,ou=3201,tl=0,ru=1,Zn="",Le="srgb",Yi="srgb-linear",fo="linear",Ce="srgb",Mi=7680,Ma=519,au=512,cu=513,lu=514,el=515,uu=516,hu=517,du=518,fu=519,Sa=35044,ya="300 es",On=2e3,po=2001;class Zi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uo=Math.PI/180,Vr=180/Math.PI;function Ji(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function pu(i,t){return(i%t+t)%t}function yo(i,t,e){return(1-e)*i+e*t}function ts(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ln(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Ut{constructor(t=0,e=0){Ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ue{constructor(t,e,n,s,o,r,a,c,l){ue.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=o,u[5]=c,u[6]=n,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=s[0],p=s[3],m=s[6],y=s[1],M=s[4],_=s[7],b=s[2],w=s[5],E=s[8];return o[0]=r*x+a*y+c*b,o[3]=r*p+a*M+c*w,o[6]=r*m+a*_+c*E,o[1]=l*x+u*y+h*b,o[4]=l*p+u*M+h*w,o[7]=l*m+u*_+h*E,o[2]=d*x+f*y+g*b,o[5]=d*p+f*M+g*w,o[8]=d*m+f*_+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*r*u-e*a*l-n*o*u+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*r-a*l,d=a*c-u*o,f=l*o-r*c,g=e*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=h*x,t[1]=(s*l-u*n)*x,t[2]=(a*n-s*r)*x,t[3]=d*x,t[4]=(u*e-s*c)*x,t[5]=(s*o-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(wo.makeScale(t,e)),this}rotate(t){return this.premultiply(wo.makeRotation(-t)),this}translate(t,e){return this.premultiply(wo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const wo=new ue;function nl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ps(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mu(){const i=ps("canvas");return i.style.display="block",i}const wa={};function ai(i){i in wa||(wa[i]=!0,console.warn(i))}function gu(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function _u(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function xu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ea=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ba=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vu(){const i={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Ce&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ce&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zn?fo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yi]:{primaries:t,whitePoint:n,transfer:fo,toXYZ:Ea,fromXYZ:ba,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:Ea,fromXYZ:ba,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),i}const ye=vu();function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Si;class Mu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Si===void 0&&(Si=ps("canvas")),Si.width=t.width,Si.height=t.height;const n=Si.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Si}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ps("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Bn(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Su=0;class sa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Eo(s[r].image)):o.push(Eo(s[r]))}else o=Eo(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Eo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yu=0;class en extends Zi{constructor(t=en.DEFAULT_IMAGE,e=en.DEFAULT_MAPPING,n=di,s=di,o=Tn,r=fi,a=wn,c=zn,l=en.DEFAULT_ANISOTROPY,u=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Ji(),this.name="",this.source=new sa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ds:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case gr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ds:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case gr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Wc;en.DEFAULT_ANISOTROPY=1;class Re{constructor(t=0,e=0,n=0,s=1){Re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,_=(f+1)/2,b=(m+1)/2,w=(u+d)/4,E=(h+x)/4,R=(g+p)/4;return M>_&&M>b?M<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(M),s=w/n,o=E/n):_>b?_<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(_),n=w/s,o=R/s):b<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(b),n=E/o,s=R/o),this.set(n,s,o,e),this}let y=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wu extends Zi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new en(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new sa(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mi extends wu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class il extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Eu extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ws{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const d=o[r+0],f=o[r+1],g=o[r+2],x=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(h!==x||c!==d||l!==f||u!==g){let p=1-a;const m=c*d+l*f+u*g+h*x,y=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const b=Math.sqrt(M),w=Math.atan2(b,m*y);p=Math.sin(p*w)/b,a=Math.sin(a*w)/b}const _=a*y;if(c=c*p+d*_,l=l*p+f*_,u=u*p+g*_,h=h*p+x*_,p===1-a){const b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=o[r],d=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+u*h+c*f-l*d,t[e+1]=c*g+u*d+l*h-a*f,t[e+2]=l*g+u*f+a*d-c*h,t[e+3]=u*g-a*h-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(o/2),d=c(n/2),f=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+r*a+s*l-o*c,this._y=s*u+r*c+o*a-n*l,this._z=o*u+r*l+n*c-s*a,this._w=r*u-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=r*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=o*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(t=0,e=0,n=0){G.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ta.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ta.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),u=2*(a*e-o*s),h=2*(o*n-r*e);return this.x=e+c*l+r*h-a*u,this.y=n+c*u+a*l-o*h,this.z=s+c*h+o*u-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bo.copy(this).projectOnVector(t),this.sub(bo)}reflect(t){return this.sub(bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const bo=new G,Ta=new ws;class ti{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,vn):vn.fromBufferAttribute(o,r),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),As.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),As.copy(n.boundingBox)),As.applyMatrix4(t.matrixWorld),this.union(As)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(es),Cs.subVectors(this.max,es),yi.subVectors(t.a,es),wi.subVectors(t.b,es),Ei.subVectors(t.c,es),Vn.subVectors(wi,yi),Wn.subVectors(Ei,wi),ei.subVectors(yi,Ei);let e=[0,-Vn.z,Vn.y,0,-Wn.z,Wn.y,0,-ei.z,ei.y,Vn.z,0,-Vn.x,Wn.z,0,-Wn.x,ei.z,0,-ei.x,-Vn.y,Vn.x,0,-Wn.y,Wn.x,0,-ei.y,ei.x,0];return!To(e,yi,wi,Ei,Cs)||(e=[1,0,0,0,1,0,0,0,1],!To(e,yi,wi,Ei,Cs))?!1:(Rs.crossVectors(Vn,Wn),e=[Rs.x,Rs.y,Rs.z],To(e,yi,wi,Ei,Cs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ln=[new G,new G,new G,new G,new G,new G,new G,new G],vn=new G,As=new ti,yi=new G,wi=new G,Ei=new G,Vn=new G,Wn=new G,ei=new G,es=new G,Cs=new G,Rs=new G,ni=new G;function To(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){ni.fromArray(i,o);const a=s.x*Math.abs(ni.x)+s.y*Math.abs(ni.y)+s.z*Math.abs(ni.z),c=t.dot(ni),l=e.dot(ni),u=n.dot(ni);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const bu=new ti,ns=new G,Ao=new G;class Ki{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):bu.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ns.subVectors(t,this.center);const e=ns.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ns,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ao.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ns.copy(t.center).add(Ao)),this.expandByPoint(ns.copy(t.center).sub(Ao))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Dn=new G,Co=new G,Ps=new G,Xn=new G,Ro=new G,Ls=new G,Po=new G;class oa{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Co.copy(t).add(e).multiplyScalar(.5),Ps.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(Co);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Ps),a=Xn.dot(this.direction),c=-Xn.dot(Ps),l=Xn.lengthSq(),u=Math.abs(1-r*r);let h,d,f,g;if(u>0)if(h=r*c-a,d=r*a-c,g=o*u,h>=0)if(d>=-g)if(d<=g){const x=1/u;h*=x,d*=x,f=h*(h+r*d+2*a)+d*(r*h+d+2*c)+l}else d=o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*c)+l;else d=-o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-r*o+a)),d=h>0?-o:Math.min(Math.max(-o,-c),o),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-o,-c),o),f=d*(d+2*c)+l):(h=Math.max(0,-(r*o+a)),d=h>0?o:Math.min(Math.max(-o,-c),o),f=-h*h+d*(d+2*c)+l);else d=r>0?-o:o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Co).addScaledVector(Ps,d),f}intersectSphere(t,e){Dn.subVectors(t.center,this.origin);const n=Dn.dot(this.direction),s=Dn.dot(Dn)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(o=(t.min.y-d.y)*u,r=(t.max.y-d.y)*u):(o=(t.max.y-d.y)*u,r=(t.min.y-d.y)*u),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,s,o){Ro.subVectors(e,t),Ls.subVectors(n,t),Po.crossVectors(Ro,Ls);let r=this.direction.dot(Po),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Xn.subVectors(this.origin,t);const c=a*this.direction.dot(Ls.crossVectors(Xn,Ls));if(c<0)return null;const l=a*this.direction.dot(Ro.cross(Xn));if(l<0||c+l>r)return null;const u=-a*Xn.dot(Po);return u<0?null:this.at(u/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ae{constructor(t,e,n,s,o,r,a,c,l,u,h,d,f,g,x,p){Ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,u,h,d,f,g,x,p)}set(t,e,n,s,o,r,a,c,l,u,h,d,f,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ae().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/bi.setFromMatrixColumn(t,0).length(),o=1/bi.setFromMatrixColumn(t,1).length(),r=1/bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const d=r*u,f=r*h,g=a*u,x=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*u,f=c*h,g=l*u,x=l*h;e[0]=d+x*a,e[4]=g*a-f,e[8]=r*l,e[1]=r*h,e[5]=r*u,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=r*c}else if(t.order==="ZXY"){const d=c*u,f=c*h,g=l*u,x=l*h;e[0]=d-x*a,e[4]=-r*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*u,e[9]=x-d*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const d=r*u,f=r*h,g=a*u,x=a*h;e[0]=c*u,e[4]=g*l-f,e[8]=d*l+x,e[1]=c*h,e[5]=x*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,f=r*l,g=a*c,x=a*l;e[0]=c*u,e[4]=x-d*h,e[8]=g*h+f,e[1]=h,e[5]=r*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*h+g,e[10]=d-x*h}else if(t.order==="XZY"){const d=r*c,f=r*l,g=a*c,x=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+x,e[5]=r*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tu,t,Au)}lookAt(t,e,n){const s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),qn.crossVectors(n,dn),qn.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),qn.crossVectors(n,dn)),qn.normalize(),Ds.crossVectors(dn,qn),s[0]=qn.x,s[4]=Ds.x,s[8]=dn.x,s[1]=qn.y,s[5]=Ds.y,s[9]=dn.y,s[2]=qn.z,s[6]=Ds.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],y=n[3],M=n[7],_=n[11],b=n[15],w=s[0],E=s[4],R=s[8],S=s[12],v=s[1],T=s[5],D=s[9],U=s[13],z=s[2],H=s[6],L=s[10],O=s[14],B=s[3],Y=s[7],V=s[11],Z=s[15];return o[0]=r*w+a*v+c*z+l*B,o[4]=r*E+a*T+c*H+l*Y,o[8]=r*R+a*D+c*L+l*V,o[12]=r*S+a*U+c*O+l*Z,o[1]=u*w+h*v+d*z+f*B,o[5]=u*E+h*T+d*H+f*Y,o[9]=u*R+h*D+d*L+f*V,o[13]=u*S+h*U+d*O+f*Z,o[2]=g*w+x*v+p*z+m*B,o[6]=g*E+x*T+p*H+m*Y,o[10]=g*R+x*D+p*L+m*V,o[14]=g*S+x*U+p*O+m*Z,o[3]=y*w+M*v+_*z+b*B,o[7]=y*E+M*T+_*H+b*Y,o[11]=y*R+M*D+_*L+b*V,o[15]=y*S+M*U+_*O+b*Z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+o*c*h-s*l*h-o*a*d+n*l*d+s*a*f-n*c*f)+x*(+e*c*f-e*l*d+o*r*d-s*r*f+s*l*u-o*c*u)+p*(+e*l*h-e*a*f-o*r*h+n*r*f+o*a*u-n*l*u)+m*(-s*a*u-e*c*h+e*a*d+s*r*h-n*r*d+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],y=h*p*l-x*d*l+x*c*f-a*p*f-h*c*m+a*d*m,M=g*d*l-u*p*l-g*c*f+r*p*f+u*c*m-r*d*m,_=u*x*l-g*h*l+g*a*f-r*x*f-u*a*m+r*h*m,b=g*h*c-u*x*c-g*a*d+r*x*d+u*a*p-r*h*p,w=e*y+n*M+s*_+o*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return t[0]=y*E,t[1]=(x*d*o-h*p*o-x*s*f+n*p*f+h*s*m-n*d*m)*E,t[2]=(a*p*o-x*c*o+x*s*l-n*p*l-a*s*m+n*c*m)*E,t[3]=(h*c*o-a*d*o-h*s*l+n*d*l+a*s*f-n*c*f)*E,t[4]=M*E,t[5]=(u*p*o-g*d*o+g*s*f-e*p*f-u*s*m+e*d*m)*E,t[6]=(g*c*o-r*p*o-g*s*l+e*p*l+r*s*m-e*c*m)*E,t[7]=(r*d*o-u*c*o+u*s*l-e*d*l-r*s*f+e*c*f)*E,t[8]=_*E,t[9]=(g*h*o-u*x*o-g*n*f+e*x*f+u*n*m-e*h*m)*E,t[10]=(r*x*o-g*a*o+g*n*l-e*x*l-r*n*m+e*a*m)*E,t[11]=(u*a*o-r*h*o-u*n*l+e*h*l+r*n*f-e*a*f)*E,t[12]=b*E,t[13]=(u*x*s-g*h*s+g*n*d-e*x*d-u*n*p+e*h*p)*E,t[14]=(g*a*s-r*x*s-g*n*c+e*x*c+r*n*p-e*a*p)*E,t[15]=(r*h*s-u*a*s+u*n*c-e*h*c-r*n*d+e*a*d)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,u=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*r,0,l*c-s*a,u*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,u=r+r,h=a+a,d=o*l,f=o*u,g=o*h,x=r*u,p=r*h,m=a*h,y=c*l,M=c*u,_=c*h,b=n.x,w=n.y,E=n.z;return s[0]=(1-(x+m))*b,s[1]=(f+_)*b,s[2]=(g-M)*b,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(d+m))*w,s[6]=(p+y)*w,s[7]=0,s[8]=(g+M)*E,s[9]=(p-y)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=bi.set(s[0],s[1],s[2]).length();const r=bi.set(s[4],s[5],s[6]).length(),a=bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Mn.copy(this);const l=1/o,u=1/r,h=1/a;return Mn.elements[0]*=l,Mn.elements[1]*=l,Mn.elements[2]*=l,Mn.elements[4]*=u,Mn.elements[5]*=u,Mn.elements[6]*=u,Mn.elements[8]*=h,Mn.elements[9]*=h,Mn.elements[10]*=h,e.setFromRotationMatrix(Mn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=On){const c=this.elements,l=2*o/(e-t),u=2*o/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(a===On)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===po)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=On){const c=this.elements,l=1/(e-t),u=1/(n-s),h=1/(r-o),d=(e+t)*l,f=(n+s)*u;let g,x;if(a===On)g=(r+o)*h,x=-2*h;else if(a===po)g=o*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const bi=new G,Mn=new Ae,Tu=new G(0,0,0),Au=new G(1,1,1),qn=new G,Ds=new G,dn=new G,Aa=new Ae,Ca=new ws;class Rn{constructor(t=0,e=0,n=0,s=Rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ge(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Aa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Aa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ca.setFromEuler(this),this.setFromQuaternion(Ca,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rn.DEFAULT_ORDER="XYZ";class ra{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Cu=0;const Ra=new G,Ti=new ws,In=new Ae,Is=new G,is=new G,Ru=new G,Pu=new ws,Pa=new G(1,0,0),La=new G(0,1,0),Da=new G(0,0,1),Ia={type:"added"},Lu={type:"removed"},Ai={type:"childadded",child:null},Lo={type:"childremoved",child:null};class Ye extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ye.DEFAULT_UP.clone();const t=new G,e=new Rn,n=new ws,s=new G(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new ue}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=Ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.premultiply(Ti),this}rotateX(t){return this.rotateOnAxis(Pa,t)}rotateY(t){return this.rotateOnAxis(La,t)}rotateZ(t){return this.rotateOnAxis(Da,t)}translateOnAxis(t,e){return Ra.copy(t).applyQuaternion(this.quaternion),this.position.add(Ra.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pa,t)}translateY(t){return this.translateOnAxis(La,t)}translateZ(t){return this.translateOnAxis(Da,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Is.copy(t):Is.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(is,Is,this.up):In.lookAt(Is,is,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Ti.setFromRotationMatrix(In),this.quaternion.premultiply(Ti.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ia),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lu),Lo.child=t,this.dispatchEvent(Lo),Lo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ia),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,t,Ru),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,Pu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];o(t.shapes,h)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),u=r(t.images),h=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ye.DEFAULT_UP=new G(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new G,Un=new G,Do=new G,Nn=new G,Ci=new G,Ri=new G,Ua=new G,Io=new G,Uo=new G,No=new G,Fo=new Re,Oo=new Re,Bo=new Re;class xn{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Sn.subVectors(t,e),s.cross(Sn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Sn.subVectors(s,e),Un.subVectors(n,e),Do.subVectors(t,e);const r=Sn.dot(Sn),a=Sn.dot(Un),c=Sn.dot(Do),l=Un.dot(Un),u=Un.dot(Do),h=r*l-a*a;if(h===0)return o.set(0,0,0),null;const d=1/h,f=(l*c-a*u)*d,g=(r*u-a*c)*d;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,Nn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Nn.x),c.addScaledVector(r,Nn.y),c.addScaledVector(a,Nn.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Fo.setScalar(0),Oo.setScalar(0),Bo.setScalar(0),Fo.fromBufferAttribute(t,e),Oo.fromBufferAttribute(t,n),Bo.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Fo,o.x),r.addScaledVector(Oo,o.y),r.addScaledVector(Bo,o.z),r}static isFrontFacing(t,e,n,s){return Sn.subVectors(n,e),Un.subVectors(t,e),Sn.cross(Un).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),Sn.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return xn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;Ci.subVectors(s,n),Ri.subVectors(o,n),Io.subVectors(t,n);const c=Ci.dot(Io),l=Ri.dot(Io);if(c<=0&&l<=0)return e.copy(n);Uo.subVectors(t,s);const u=Ci.dot(Uo),h=Ri.dot(Uo);if(u>=0&&h<=u)return e.copy(s);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return r=c/(c-u),e.copy(n).addScaledVector(Ci,r);No.subVectors(t,o);const f=Ci.dot(No),g=Ri.dot(No);if(g>=0&&f<=g)return e.copy(o);const x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ri,a);const p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return Ua.subVectors(o,s),a=(h-u)/(h-u+(f-g)),e.copy(s).addScaledVector(Ua,a);const m=1/(p+x+d);return r=x*m,a=d*m,e.copy(n).addScaledVector(Ci,r).addScaledVector(Ri,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const sl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},Us={h:0,s:0,l:0};function zo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class fe{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=pu(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=zo(r,o,t+1/3),this.g=zo(r,o,t),this.b=zo(r,o,t-1/3)}return ye.toWorkingColorSpace(this,s),this}setStyle(t,e=Le){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){const n=sl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return ye.fromWorkingColorSpace(sn.copy(this),t),Math.round(ge(sn.r*255,0,255))*65536+Math.round(ge(sn.g*255,0,255))*256+Math.round(ge(sn.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.fromWorkingColorSpace(sn.copy(this),e);const n=sn.r,s=sn.g,o=sn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const u=(a+r)/2;if(a===r)c=0,l=0;else{const h=r-a;switch(l=u<=.5?h/(r+a):h/(2-r-a),r){case n:c=(s-o)/h+(s<o?6:0);break;case s:c=(o-n)/h+2;break;case o:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ye.workingColorSpace){return ye.fromWorkingColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Le){ye.fromWorkingColorSpace(sn.copy(this),t);const e=sn.r,n=sn.g,s=sn.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(Us);const n=yo(Yn.h,Us.h,e),s=yo(Yn.s,Us.s,e),o=yo(Yn.l,Us.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new fe;fe.NAMES=sl;let Du=0;class ji extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Bi,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=or,this.blendDst=rr,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ma,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==or&&(n.blendSrc=this.blendSrc),this.blendDst!==rr&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ma&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ol extends ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const qe=new G,Ns=new Ut;let Iu=0;class Te{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Iu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sa,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ns.fromBufferAttribute(this,e),Ns.applyMatrix3(t),this.setXY(e,Ns.x,Ns.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ts(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ln(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ts(e,this.array)),e}setX(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ts(e,this.array)),e}setY(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ts(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ts(e,this.array)),e}setW(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),n=ln(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),n=ln(n,this.array),s=ln(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),n=ln(n,this.array),s=ln(s,this.array),o=ln(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sa&&(t.usage=this.usage),t}}class rl extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class al extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class De extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Uu=0;const _n=new Ae,Ho=new Ye,Pi=new G,fn=new ti,ss=new ti,je=new G;class Ne extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nl(t)?al:rl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ue().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return Ho.lookAt(t),Ho.updateMatrix(),this.applyMatrix4(Ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pi).negate(),this.translate(Pi.x,Pi.y,Pi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new De(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];fn.setFromBufferAttribute(o),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];ss.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(fn.min,ss.min),fn.expandByPoint(je),je.addVectors(fn.max,ss.max),fn.expandByPoint(je)):(fn.expandByPoint(ss.min),fn.expandByPoint(ss.max))}fn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)je.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(je));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)je.fromBufferAttribute(a,l),c&&(Pi.fromBufferAttribute(t,l),je.add(Pi)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new G,c[R]=new G;const l=new G,u=new G,h=new G,d=new Ut,f=new Ut,g=new Ut,x=new G,p=new G;function m(R,S,v){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,v),d.fromBufferAttribute(o,R),f.fromBufferAttribute(o,S),g.fromBufferAttribute(o,v),u.sub(l),h.sub(l),f.sub(d),g.sub(d);const T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(T),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(T),a[R].add(x),a[S].add(x),a[v].add(x),c[R].add(p),c[S].add(p),c[v].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,S=y.length;R<S;++R){const v=y[R],T=v.start,D=v.count;for(let U=T,z=T+D;U<z;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const M=new G,_=new G,b=new G,w=new G;function E(R){b.fromBufferAttribute(s,R),w.copy(b);const S=a[R];M.copy(S),M.sub(b.multiplyScalar(b.dot(S))).normalize(),_.crossVectors(w,S);const T=_.dot(c[R])<0?-1:1;r.setXYZW(R,M.x,M.y,M.z,T)}for(let R=0,S=y.length;R<S;++R){const v=y[R],T=v.start,D=v.count;for(let U=T,z=T+D;U<z;U+=3)E(t.getX(U+0)),E(t.getX(U+1)),E(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new G,o=new G,r=new G,a=new G,c=new G,l=new G,u=new G,h=new G;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let m=0;m<u;m++)d[g++]=l[f++]}return new Te(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ne,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const o=t.morphAttributes;for(const l in o){const u=[],h=o[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,u=r.length;l<u;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Na=new Ae,ii=new oa,Fs=new Ki,Fa=new G,Os=new G,Bs=new G,zs=new G,Go=new G,Hs=new G,Oa=new G,Gs=new G;class nt extends Ye{constructor(t=new Ne,e=new ol){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Hs.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const u=a[c],h=o[c];u!==0&&(Go.fromBufferAttribute(h,t),r?Hs.addScaledVector(Go,u):Hs.addScaledVector(Go.sub(e),u))}e.add(Hs)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fs.copy(n.boundingSphere),Fs.applyMatrix4(o),ii.copy(t.ray).recast(t.near),!(Fs.containsPoint(ii.origin)===!1&&(ii.intersectSphere(Fs,Fa)===null||ii.origin.distanceToSquared(Fa)>(t.far-t.near)**2))&&(Na.copy(o).invert(),ii.copy(t.ray).applyMatrix4(Na),!(n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ii)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,h=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=r[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,b=M;_<b;_+=3){const w=a.getX(_),E=a.getX(_+1),R=a.getX(_+2);s=ks(this,m,t,n,l,u,h,w,E,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const y=a.getX(p),M=a.getX(p+1),_=a.getX(p+2);s=ks(this,r,t,n,l,u,h,y,M,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=r[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,b=M;_<b;_+=3){const w=_,E=_+1,R=_+2;s=ks(this,m,t,n,l,u,h,w,E,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const y=p,M=p+1,_=p+2;s=ks(this,r,t,n,l,u,h,y,M,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Nu(i,t,e,n,s,o,r,a){let c;if(t.side===cn?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===Qn,a),c===null)return null;Gs.copy(a),Gs.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Gs);return l<e.near||l>e.far?null:{distance:l,point:Gs.clone(),object:i}}function ks(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Os),i.getVertexPosition(c,Bs),i.getVertexPosition(l,zs);const u=Nu(i,t,e,n,Os,Bs,zs,Oa);if(u){const h=new G;xn.getBarycoord(Oa,Os,Bs,zs,h),s&&(u.uv=xn.getInterpolatedAttribute(s,a,c,l,h,new Ut)),o&&(u.uv1=xn.getInterpolatedAttribute(o,a,c,l,h,new Ut)),r&&(u.normal=xn.getInterpolatedAttribute(r,a,c,l,h,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new G,materialIndex:0};xn.getNormal(Os,Bs,zs,d.normal),u.face=d,u.barycoord=h}return u}class pe extends Ne{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(h,2));function g(x,p,m,y,M,_,b,w,E,R,S){const v=_/E,T=b/R,D=_/2,U=b/2,z=w/2,H=E+1,L=R+1;let O=0,B=0;const Y=new G;for(let V=0;V<L;V++){const Z=V*T-U;for(let et=0;et<H;et++){const xt=et*v-D;Y[x]=xt*y,Y[p]=Z*M,Y[m]=z,l.push(Y.x,Y.y,Y.z),Y[x]=0,Y[p]=0,Y[m]=w>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(et/E),h.push(1-V/R),O+=1}}for(let V=0;V<R;V++)for(let Z=0;Z<E;Z++){const et=d+Z+H*V,xt=d+Z+H*(V+1),X=d+(Z+1)+H*(V+1),ot=d+(Z+1)+H*V;c.push(et,xt,ot),c.push(xt,X,ot),B+=6}a.addGroup(f,B,S),f+=B,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function $i(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function an(i){const t={};for(let e=0;e<i.length;e++){const n=$i(i[e]);for(const s in n)t[s]=n[s]}return t}function Fu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}const Ou={clone:$i,merge:an};var Bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hn extends ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bu,this.fragmentShader=zu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$i(t.uniforms),this.uniformsGroups=Fu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ll extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=On}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $n=new G,Ba=new Ut,za=new Ut;class pn extends ll{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($n.x,$n.y).multiplyScalar(-t/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-t/$n.z)}getViewSize(t,e){return this.getViewBounds(t,Ba,za),e.subVectors(za,Ba)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(uo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Li=-90,Di=1;class Hu extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new pn(Li,Di,t,e);s.layers=this.layers,this.add(s);const o=new pn(Li,Di,t,e);o.layers=this.layers,this.add(o);const r=new pn(Li,Di,t,e);r.layers=this.layers,this.add(r);const a=new pn(Li,Di,t,e);a.layers=this.layers,this.add(a);const c=new pn(Li,Di,t,e);c.layers=this.layers,this.add(c);const l=new pn(Li,Di,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===po)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ul extends en{constructor(t,e,n,s,o,r,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Vi,super(t,e,n,s,o,r,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Gu extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ul(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pe(5,5,5),o=new Hn({name:"CubemapFromEquirect",uniforms:$i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Jn});o.uniforms.tEquirect.value=e;const r=new nt(s,o),a=e.minFilter;return e.minFilter===fi&&(e.minFilter=Tn),new Hu(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}class Me extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ku={type:"move"};class ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ku)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class aa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new fe(t),this.density=e}clone(){return new aa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Vu extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Wu extends en{constructor(t=null,e=1,n=1,s,o,r,a,c,l=mn,u=mn,h,d){super(null,r,a,c,l,u,s,o,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ha extends Te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ii=new Ae,Ga=new Ae,Vs=[],ka=new ti,Xu=new Ae,os=new nt,rs=new Ki;class Ws extends nt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ha(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ii),ka.copy(t.boundingBox).applyMatrix4(Ii),this.boundingBox.union(ka)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ii),rs.copy(t.boundingSphere).applyMatrix4(Ii),this.boundingSphere.union(rs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(os.geometry=this.geometry,os.material=this.material,os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rs.copy(this.boundingSphere),rs.applyMatrix4(n),t.ray.intersectsSphere(rs)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Ii),Ga.multiplyMatrices(n,Ii),os.matrixWorld=Ga,os.raycast(t,Vs);for(let r=0,a=Vs.length;r<a;r++){const c=Vs[r];c.instanceId=o,c.object=this,e.push(c)}Vs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wu(new Float32Array(s*this.count),s,this.count,ta,An));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Vo=new G,qu=new G,Yu=new ue;class ci{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Vo.subVectors(n,e).cross(qu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Vo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Yu.getNormalMatrix(t),s=this.coplanarPoint(Vo).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const si=new Ki,Xs=new G;class ca{constructor(t=new ci,e=new ci,n=new ci,s=new ci,o=new ci,r=new ci){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],d=s[7],f=s[8],g=s[9],x=s[10],p=s[11],m=s[12],y=s[13],M=s[14],_=s[15];if(n[0].setComponents(c-o,d-l,p-f,_-m).normalize(),n[1].setComponents(c+o,d+l,p+f,_+m).normalize(),n[2].setComponents(c+r,d+u,p+g,_+y).normalize(),n[3].setComponents(c-r,d-u,p-g,_-y).normalize(),n[4].setComponents(c-a,d-h,p-x,_-M).normalize(),e===On)n[5].setComponents(c+a,d+h,p+x,_+M).normalize();else if(e===po)n[5].setComponents(a,h,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(t){return si.center.set(0,0,0),si.radius=.7071067811865476,si.applyMatrix4(t.matrixWorld),this.intersectsSphere(si)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Xs.x=s.normal.x>0?t.max.x:t.min.x,Xs.y=s.normal.y>0?t.max.y:t.min.y,Xs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class hl extends ji{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const mo=new G,go=new G,Va=new Ae,as=new oa,qs=new Ki,Wo=new G,Wa=new G;class $u extends Ye{constructor(t=new Ne,e=new hl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)mo.fromBufferAttribute(e,s-1),go.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=mo.distanceTo(go);t.setAttribute("lineDistance",new De(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qs.copy(n.boundingSphere),qs.applyMatrix4(s),qs.radius+=o,t.ray.intersectsSphere(qs)===!1)return;Va.copy(s).invert(),as.copy(t.ray).applyMatrix4(Va);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let x=f,p=g-1;x<p;x+=l){const m=u.getX(x),y=u.getX(x+1),M=Ys(this,t,as,c,m,y,x);M&&e.push(M)}if(this.isLineLoop){const x=u.getX(g-1),p=u.getX(f),m=Ys(this,t,as,c,x,p,g-1);m&&e.push(m)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let x=f,p=g-1;x<p;x+=l){const m=Ys(this,t,as,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=Ys(this,t,as,c,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Ys(i,t,e,n,s,o,r){const a=i.geometry.attributes.position;if(mo.fromBufferAttribute(a,s),go.fromBufferAttribute(a,o),e.distanceSqToSegment(mo,go,Wo,Wa)>n)return;Wo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Wo);if(!(l<t.near||l>t.far))return{distance:l,point:Wa.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const Xa=new G,qa=new G;class Zu extends $u{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,o=e.count;s<o;s+=2)Xa.fromBufferAttribute(e,s),qa.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xa.distanceTo(qa);t.setAttribute("lineDistance",new De(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class me extends en{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class dl extends en{constructor(t,e,n,s,o,r,a,c,l,u=zi){if(u!==zi&&u!==qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===zi&&(n=pi),n===void 0&&u===qi&&(n=Xi),super(null,s,o,r,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:mn,this.minFilter=c!==void 0?c:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Pn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const u=n[s],d=n[s+1]-u,f=(r-u)/d;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new Ut:new G);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new G,s=[],o=[],r=[],a=new G,c=new Ae;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new G)}o[0]=new G,r[0]=new G;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ge(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,g))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(ge(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class la extends Pn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ut){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ju extends la{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ua(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,u,h){let d=(r-o)/l-(a-o)/(l+u)+(a-r)/u,f=(a-r)/u-(c-r)/(u+h)+(c-a)/h;d*=u,f*=u,s(r,a,d,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const $s=new G,Xo=new ua,qo=new ua,Yo=new ua;class Ku extends Pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%o]:($s.subVectors(s[0],s[1]).add(s[0]),l=$s);const h=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?u=s[(a+2)%o]:($s.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=$s),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Xo.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,x,p),qo.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,x,p),Yo.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(Xo.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),qo.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Yo.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Xo.calc(c),qo.calc(c),Yo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ya(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function ju(i,t){const e=1-i;return e*e*t}function Qu(i,t){return 2*(1-i)*i*t}function th(i,t){return i*i*t}function us(i,t,e,n){return ju(i,t)+Qu(i,e)+th(i,n)}function eh(i,t){const e=1-i;return e*e*e*t}function nh(i,t){const e=1-i;return 3*e*e*i*t}function ih(i,t){return 3*(1-i)*i*i*t}function sh(i,t){return i*i*i*t}function hs(i,t,e,n,s){return eh(i,t)+nh(i,e)+ih(i,n)+sh(i,s)}class fl extends Pn{constructor(t=new Ut,e=new Ut,n=new Ut,s=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ut){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(hs(t,s.x,o.x,r.x,a.x),hs(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class oh extends Pn{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(hs(t,s.x,o.x,r.x,a.x),hs(t,s.y,o.y,r.y,a.y),hs(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pl extends Pn{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rh extends Pn{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ml extends Pn{constructor(t=new Ut,e=new Ut,n=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ut){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(us(t,s.x,o.x,r.x),us(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ah extends Pn{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(us(t,s.x,o.x,r.x),us(t,s.y,o.y,r.y),us(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gl extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],u=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(Ya(a,c.x,l.x,u.x,h.x),Ya(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ut().fromArray(s))}return this}}var Wr=Object.freeze({__proto__:null,ArcCurve:Ju,CatmullRomCurve3:Ku,CubicBezierCurve:fl,CubicBezierCurve3:oh,EllipseCurve:la,LineCurve:pl,LineCurve3:rh,QuadraticBezierCurve:ml,QuadraticBezierCurve3:ah,SplineCurve:gl});class ch extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Wr[s.type]().fromJSON(s))}return this}}class Xr extends ch{constructor(t){super(),this.type="Path",this.currentPoint=new Ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new pl(this.currentPoint.clone(),new Ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new ml(this.currentPoint.clone(),new Ut(t,e),new Ut(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new fl(this.currentPoint.clone(),new Ut(t,e),new Ut(n,s),new Ut(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new gl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new la(t,e,n,s,o,r,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ve extends Ne{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const u=[],h=[],d=[],f=[];let g=0;const x=[],p=n/2;let m=0;y(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new De(h,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(f,2));function y(){const _=new G,b=new G;let w=0;const E=(e-t)/n;for(let R=0;R<=o;R++){const S=[],v=R/o,T=v*(e-t)+t;for(let D=0;D<=s;D++){const U=D/s,z=U*c+a,H=Math.sin(z),L=Math.cos(z);b.x=T*H,b.y=-v*n+p,b.z=T*L,h.push(b.x,b.y,b.z),_.set(H,E,L).normalize(),d.push(_.x,_.y,_.z),f.push(U,1-v),S.push(g++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<o;S++){const v=x[S][R],T=x[S+1][R],D=x[S+1][R+1],U=x[S][R+1];(t>0||S!==0)&&(u.push(v,T,U),w+=3),(e>0||S!==o-1)&&(u.push(T,D,U),w+=3)}l.addGroup(m,w,0),m+=w}function M(_){const b=g,w=new Ut,E=new G;let R=0;const S=_===!0?t:e,v=_===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,p*v,0),d.push(0,v,0),f.push(.5,.5),g++;const T=g;for(let D=0;D<=s;D++){const z=D/s*c+a,H=Math.cos(z),L=Math.sin(z);E.x=S*L,E.y=p*v,E.z=S*H,h.push(E.x,E.y,E.z),d.push(0,v,0),w.x=H*.5+.5,w.y=L*.5*v+.5,f.push(w.x,w.y),g++}for(let D=0;D<s;D++){const U=b+D,z=T+D;_===!0?u.push(z,z+1,U):u.push(z+1,z,U),R+=3}l.addGroup(m,R,_===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ve(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tn extends ve{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new tn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ha extends Ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),u(),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(o.slice(),3)),this.setAttribute("uv",new De(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const M=new G,_=new G,b=new G;for(let w=0;w<e.length;w+=3)f(e[w+0],M),f(e[w+1],_),f(e[w+2],b),c(M,_,b,y)}function c(y,M,_,b){const w=b+1,E=[];for(let R=0;R<=w;R++){E[R]=[];const S=y.clone().lerp(_,R/w),v=M.clone().lerp(_,R/w),T=w-R;for(let D=0;D<=T;D++)D===0&&R===w?E[R][D]=S:E[R][D]=S.clone().lerp(v,D/T)}for(let R=0;R<w;R++)for(let S=0;S<2*(w-R)-1;S++){const v=Math.floor(S/2);S%2===0?(d(E[R][v+1]),d(E[R+1][v]),d(E[R][v])):(d(E[R][v+1]),d(E[R+1][v+1]),d(E[R+1][v]))}}function l(y){const M=new G;for(let _=0;_<o.length;_+=3)M.x=o[_+0],M.y=o[_+1],M.z=o[_+2],M.normalize().multiplyScalar(y),o[_+0]=M.x,o[_+1]=M.y,o[_+2]=M.z}function u(){const y=new G;for(let M=0;M<o.length;M+=3){y.x=o[M+0],y.y=o[M+1],y.z=o[M+2];const _=p(y)/2/Math.PI+.5,b=m(y)/Math.PI+.5;r.push(_,1-b)}g(),h()}function h(){for(let y=0;y<r.length;y+=6){const M=r[y+0],_=r[y+2],b=r[y+4],w=Math.max(M,_,b),E=Math.min(M,_,b);w>.9&&E<.1&&(M<.2&&(r[y+0]+=1),_<.2&&(r[y+2]+=1),b<.2&&(r[y+4]+=1))}}function d(y){o.push(y.x,y.y,y.z)}function f(y,M){const _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const y=new G,M=new G,_=new G,b=new G,w=new Ut,E=new Ut,R=new Ut;for(let S=0,v=0;S<o.length;S+=9,v+=6){y.set(o[S+0],o[S+1],o[S+2]),M.set(o[S+3],o[S+4],o[S+5]),_.set(o[S+6],o[S+7],o[S+8]),w.set(r[v+0],r[v+1]),E.set(r[v+2],r[v+3]),R.set(r[v+4],r[v+5]),b.copy(y).add(M).add(_).divideScalar(3);const T=p(b);x(w,v+0,y,T),x(E,v+2,M,T),x(R,v+4,_,T)}}function x(y,M,_,b){b<0&&y.x===1&&(r[M]=y.x-1),_.x===0&&_.z===0&&(r[M]=b/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ha(t.vertices,t.indices,t.radius,t.details)}}class Gi extends ha{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Gi(t.radius,t.detail)}}const Zs=new G,Js=new G,$o=new G,Ks=new xn;class lh extends Ne{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),o=Math.cos(uo*e),r=t.getIndex(),a=t.getAttribute("position"),c=r?r.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),d={},f=[];for(let g=0;g<c;g+=3){r?(l[0]=r.getX(g),l[1]=r.getX(g+1),l[2]=r.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:x,b:p,c:m}=Ks;if(x.fromBufferAttribute(a,l[0]),p.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),Ks.getNormal($o),h[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,h[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,h[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let y=0;y<3;y++){const M=(y+1)%3,_=h[y],b=h[M],w=Ks[u[y]],E=Ks[u[M]],R=`${_}_${b}`,S=`${b}_${_}`;S in d&&d[S]?($o.dot(d[S].normal)<=o&&(f.push(w.x,w.y,w.z),f.push(E.x,E.y,E.z)),d[S]=null):R in d||(d[R]={index0:l[y],index1:l[M],normal:$o.clone()})}}for(const g in d)if(d[g]){const{index0:x,index1:p}=d[g];Zs.fromBufferAttribute(a,x),Js.fromBufferAttribute(a,p),f.push(Zs.x,Zs.y,Zs.z),f.push(Js.x,Js.y,Js.z)}this.setAttribute("position",new De(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Ze extends Xr{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Xr().fromJSON(s))}return this}}class uh{static triangulate(t,e,n=2){const s=e&&e.length,o=s?e[0]*n:t.length;let r=_l(t,0,o,n,!0);const a=[];if(!r||r.next===r.prev)return a;let c,l,u,h,d,f,g;if(s&&(r=mh(t,e,r,n)),t.length>80*n){c=u=t[0],l=h=t[1];for(let x=n;x<o;x+=n)d=t[x],f=t[x+1],d<c&&(c=d),f<l&&(l=f),d>u&&(u=d),f>h&&(h=f);g=Math.max(u-c,h-l),g=g!==0?32767/g:0}return ms(r,a,n,c,l,g,0),a}}function _l(i,t,e,n,s){let o,r;if(s===Th(i,t,e,n)>0)for(o=t;o<e;o+=n)r=$a(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=$a(o,i[o],i[o+1],r);return r&&xo(r,r.next)&&(_s(r),r=r.next),r}function gi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(xo(e,e.next)||Be(e.prev,e,e.next)===0)){if(_s(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ms(i,t,e,n,s,o,r){if(!i)return;!r&&o&&Mh(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?dh(i,n,s,o):hh(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),_s(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=fh(gi(i),t,e),ms(i,t,e,n,s,o,2)):r===2&&ph(i,t,e,n,s,o):ms(gi(i),t,e,n,s,o,1);break}}}function hh(i){const t=i.prev,e=i,n=i.next;if(Be(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,u=s<o?s<r?s:r:o<r?o:r,h=a<c?a<l?a:l:c<l?c:l,d=s>o?s>r?s:r:o>r?o:r,f=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Fi(s,a,o,c,r,l,g.x,g.y)&&Be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function dh(i,t,e,n){const s=i.prev,o=i,r=i.next;if(Be(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,u=s.y,h=o.y,d=r.y,f=a<c?a<l?a:l:c<l?c:l,g=u<h?u<d?u:d:h<d?h:d,x=a>c?a>l?a:l:c>l?c:l,p=u>h?u>d?u:d:h>d?h:d,m=qr(f,g,t,e,n),y=qr(x,p,t,e,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=m&&_&&_.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==r&&Fi(a,u,c,h,l,d,M.x,M.y)&&Be(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==r&&Fi(a,u,c,h,l,d,_.x,_.y)&&Be(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==r&&Fi(a,u,c,h,l,d,M.x,M.y)&&Be(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==r&&Fi(a,u,c,h,l,d,_.x,_.y)&&Be(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function fh(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!xo(s,o)&&xl(s,n,n.next,o)&&gs(s,o)&&gs(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),_s(n),_s(n.next),n=i=o),n=n.next}while(n!==i);return gi(n)}function ph(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&wh(r,a)){let c=vl(r,a);r=gi(r,r.next),c=gi(c,c.next),ms(r,t,e,n,s,o,0),ms(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function mh(i,t,e,n){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=_l(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(yh(l));for(s.sort(gh),o=0;o<s.length;o++)e=_h(s[o],e);return e}function gh(i,t){return i.x-t.x}function _h(i,t){const e=xh(i,t);if(!e)return t;const n=vl(e,i);return gi(n,n.next),gi(e,e.next)}function xh(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=o&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let u=1/0,h;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&Fi(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(h=Math.abs(r-e.y)/(o-e.x),gs(e,i)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&vh(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function vh(i,t){return Be(i.prev,i,t.prev)<0&&Be(t.next,i,i.next)<0}function Mh(i,t,e,n){let s=i;do s.z===0&&(s.z=qr(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Sh(s)}function Sh(i){let t,e,n,s,o,r,a,c,l=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(r>1);return i}function qr(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function yh(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Fi(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function wh(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Eh(i,t)&&(gs(i,t)&&gs(t,i)&&bh(i,t)&&(Be(i.prev,i,t.prev)||Be(i,t.prev,t))||xo(i,t)&&Be(i.prev,i,i.next)>0&&Be(t.prev,t,t.next)>0)}function Be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function xo(i,t){return i.x===t.x&&i.y===t.y}function xl(i,t,e,n){const s=Qs(Be(i,t,e)),o=Qs(Be(i,t,n)),r=Qs(Be(e,n,i)),a=Qs(Be(e,n,t));return!!(s!==o&&r!==a||s===0&&js(i,e,t)||o===0&&js(i,n,t)||r===0&&js(e,i,n)||a===0&&js(e,t,n))}function js(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Qs(i){return i>0?1:i<0?-1:0}function Eh(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&xl(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function gs(i,t){return Be(i.prev,i,i.next)<0?Be(i,t,i.next)>=0&&Be(i,i.prev,t)>=0:Be(i,t,i.prev)<0||Be(i,i.next,t)<0}function bh(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function vl(i,t){const e=new Yr(i.i,i.x,i.y),n=new Yr(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function $a(i,t,e,n){const s=new Yr(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _s(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yr(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Th(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class jn{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return jn.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];Za(t),Ja(n,t);let r=t.length;e.forEach(Za);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,Ja(n,e[c]);const a=uh.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Za(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ja(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class gn extends Ne{constructor(t=new Ze([new Ut(.5,.5),new Ut(-.5,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new De(s,3)),this.setAttribute("uv",new De(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Ah;let M,_=!1,b,w,E,R;m&&(M=m.getSpacedPoints(u),_=!0,d=!1,b=m.computeFrenetFrames(u,!1),w=new G,E=new G,R=new G),d||(p=0,f=0,g=0,x=0);const S=a.extractPoints(l);let v=S.shape;const T=S.holes;if(!jn.isClockWise(v)){v=v.reverse();for(let K=0,Q=T.length;K<Q;K++){const P=T[K];jn.isClockWise(P)&&(T[K]=P.reverse())}}const U=jn.triangulateShape(v,T),z=v;for(let K=0,Q=T.length;K<Q;K++){const P=T[K];v=v.concat(P)}function H(K,Q,P){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(Q,P)}const L=v.length,O=U.length;function B(K,Q,P){let mt,dt,Tt;const vt=K.x-Q.x,Wt=K.y-Q.y,Rt=P.x-K.x,I=P.y-K.y,C=vt*vt+Wt*Wt,J=vt*I-Wt*Rt;if(Math.abs(J)>Number.EPSILON){const st=Math.sqrt(C),ht=Math.sqrt(Rt*Rt+I*I),it=Q.x-Wt/st,Lt=Q.y+vt/st,St=P.x-I/ht,Pt=P.y+Rt/ht,Qt=((St-it)*I-(Pt-Lt)*Rt)/(vt*I-Wt*Rt);mt=it+vt*Qt-K.x,dt=Lt+Wt*Qt-K.y;const gt=mt*mt+dt*dt;if(gt<=2)return new Ut(mt,dt);Tt=Math.sqrt(gt/2)}else{let st=!1;vt>Number.EPSILON?Rt>Number.EPSILON&&(st=!0):vt<-Number.EPSILON?Rt<-Number.EPSILON&&(st=!0):Math.sign(Wt)===Math.sign(I)&&(st=!0),st?(mt=-Wt,dt=vt,Tt=Math.sqrt(C)):(mt=vt,dt=Wt,Tt=Math.sqrt(C/2))}return new Ut(mt/Tt,dt/Tt)}const Y=[];for(let K=0,Q=z.length,P=Q-1,mt=K+1;K<Q;K++,P++,mt++)P===Q&&(P=0),mt===Q&&(mt=0),Y[K]=B(z[K],z[P],z[mt]);const V=[];let Z,et=Y.concat();for(let K=0,Q=T.length;K<Q;K++){const P=T[K];Z=[];for(let mt=0,dt=P.length,Tt=dt-1,vt=mt+1;mt<dt;mt++,Tt++,vt++)Tt===dt&&(Tt=0),vt===dt&&(vt=0),Z[mt]=B(P[mt],P[Tt],P[vt]);V.push(Z),et=et.concat(Z)}for(let K=0;K<p;K++){const Q=K/p,P=f*Math.cos(Q*Math.PI/2),mt=g*Math.sin(Q*Math.PI/2)+x;for(let dt=0,Tt=z.length;dt<Tt;dt++){const vt=H(z[dt],Y[dt],mt);rt(vt.x,vt.y,-P)}for(let dt=0,Tt=T.length;dt<Tt;dt++){const vt=T[dt];Z=V[dt];for(let Wt=0,Rt=vt.length;Wt<Rt;Wt++){const I=H(vt[Wt],Z[Wt],mt);rt(I.x,I.y,-P)}}}const xt=g+x;for(let K=0;K<L;K++){const Q=d?H(v[K],et[K],xt):v[K];_?(E.copy(b.normals[0]).multiplyScalar(Q.x),w.copy(b.binormals[0]).multiplyScalar(Q.y),R.copy(M[0]).add(E).add(w),rt(R.x,R.y,R.z)):rt(Q.x,Q.y,0)}for(let K=1;K<=u;K++)for(let Q=0;Q<L;Q++){const P=d?H(v[Q],et[Q],xt):v[Q];_?(E.copy(b.normals[K]).multiplyScalar(P.x),w.copy(b.binormals[K]).multiplyScalar(P.y),R.copy(M[K]).add(E).add(w),rt(R.x,R.y,R.z)):rt(P.x,P.y,h/u*K)}for(let K=p-1;K>=0;K--){const Q=K/p,P=f*Math.cos(Q*Math.PI/2),mt=g*Math.sin(Q*Math.PI/2)+x;for(let dt=0,Tt=z.length;dt<Tt;dt++){const vt=H(z[dt],Y[dt],mt);rt(vt.x,vt.y,h+P)}for(let dt=0,Tt=T.length;dt<Tt;dt++){const vt=T[dt];Z=V[dt];for(let Wt=0,Rt=vt.length;Wt<Rt;Wt++){const I=H(vt[Wt],Z[Wt],mt);_?rt(I.x,I.y+M[u-1].y,M[u-1].x+P):rt(I.x,I.y,h+P)}}}X(),ot();function X(){const K=s.length/3;if(d){let Q=0,P=L*Q;for(let mt=0;mt<O;mt++){const dt=U[mt];Et(dt[2]+P,dt[1]+P,dt[0]+P)}Q=u+p*2,P=L*Q;for(let mt=0;mt<O;mt++){const dt=U[mt];Et(dt[0]+P,dt[1]+P,dt[2]+P)}}else{for(let Q=0;Q<O;Q++){const P=U[Q];Et(P[2],P[1],P[0])}for(let Q=0;Q<O;Q++){const P=U[Q];Et(P[0]+L*u,P[1]+L*u,P[2]+L*u)}}n.addGroup(K,s.length/3-K,0)}function ot(){const K=s.length/3;let Q=0;at(z,Q),Q+=z.length;for(let P=0,mt=T.length;P<mt;P++){const dt=T[P];at(dt,Q),Q+=dt.length}n.addGroup(K,s.length/3-K,1)}function at(K,Q){let P=K.length;for(;--P>=0;){const mt=P;let dt=P-1;dt<0&&(dt=K.length-1);for(let Tt=0,vt=u+p*2;Tt<vt;Tt++){const Wt=L*Tt,Rt=L*(Tt+1),I=Q+mt+Wt,C=Q+dt+Wt,J=Q+dt+Rt,st=Q+mt+Rt;Ft(I,C,J,st)}}}function rt(K,Q,P){c.push(K),c.push(Q),c.push(P)}function Et(K,Q,P){yt(K),yt(Q),yt(P);const mt=s.length/3,dt=y.generateTopUV(n,s,mt-3,mt-2,mt-1);qt(dt[0]),qt(dt[1]),qt(dt[2])}function Ft(K,Q,P,mt){yt(K),yt(Q),yt(mt),yt(Q),yt(P),yt(mt);const dt=s.length/3,Tt=y.generateSideWallUV(n,s,dt-6,dt-3,dt-2,dt-1);qt(Tt[0]),qt(Tt[1]),qt(Tt[3]),qt(Tt[1]),qt(Tt[2]),qt(Tt[3])}function yt(K){s.push(c[K*3+0]),s.push(c[K*3+1]),s.push(c[K*3+2])}function qt(K){o.push(K.x),o.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ch(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Wr[s.type]().fromJSON(s)),new gn(n,t.options)}}const Ah={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new Ut(o,r),new Ut(a,c),new Ut(l,u)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[o*3],p=t[o*3+1],m=t[o*3+2];return Math.abs(a-u)<Math.abs(r-l)?[new Ut(r,1-c),new Ut(l,1-h),new Ut(d,1-g),new Ut(x,1-m)]:[new Ut(a,1-c),new Ut(u,1-h),new Ut(f,1-g),new Ut(p,1-m)]}};function Ch(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class En extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,d=e/c,f=[],g=[],x=[],p=[];for(let m=0;m<u;m++){const y=m*d-r;for(let M=0;M<l;M++){const _=M*h-o;g.push(_,-y,0),x.push(0,0,1),p.push(M/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){const M=y+l*m,_=y+l*(m+1),b=y+1+l*(m+1),w=y+1+l*m;f.push(M,_,w),f.push(_,b,w)}this.setIndex(f),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(x,3)),this.setAttribute("uv",new De(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.width,t.height,t.widthSegments,t.heightSegments)}}class Gn extends Ne{constructor(t=new Ze([new Ut(0,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(o,3)),this.setAttribute("uv",new De(r,2));function l(u){const h=s.length/3,d=u.extractPoints(e);let f=d.shape;const g=d.holes;jn.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const y=g[p];jn.isClockWise(y)===!0&&(g[p]=y.reverse())}const x=jn.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const y=g[p];f=f.concat(y)}for(let p=0,m=f.length;p<m;p++){const y=f[p];s.push(y.x,y.y,0),o.push(0,0,1),r.push(y.x,y.y)}for(let p=0,m=x.length;p<m;p++){const y=x[p],M=y[0]+h,_=y[1]+h,b=y[2]+h;n.push(M,_,b),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Rh(e,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}return new Gn(n,t.curveSegments)}}function Rh(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class xi extends Ne{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const u=[],h=new G,d=new G,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const y=[],M=m/n;let _=0;m===0&&r===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){const w=b/e;h.x=-t*Math.cos(s+w*o)*Math.sin(r+M*a),h.y=t*Math.cos(r+M*a),h.z=t*Math.sin(s+w*o)*Math.sin(r+M*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),p.push(w+_,1-M),y.push(l++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const M=u[m][y+1],_=u[m][y],b=u[m+1][y],w=u[m+1][y+1];(m!==0||r>0)&&f.push(M,_,w),(m!==n-1||c<Math.PI)&&f.push(_,b,w)}this.setIndex(f),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(x,3)),this.setAttribute("uv",new De(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class xs extends Ne{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],u=new G,h=new G,d=new G;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const x=g/s*o,p=f/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(x),h.y=(t+e*Math.cos(p))*Math.sin(x),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const x=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,y=(s+1)*f+g;r.push(x,p,y),r.push(p,m,y)}this.setIndex(r),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Bt extends ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tl,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ph extends ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Lh extends ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ka={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Dh{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,o===!1&&s.onStart!==void 0&&s.onStart(u,r,a),o=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}}const Ih=new Dh;class da{constructor(t){this.manager=t!==void 0?t:Ih,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}da.DEFAULT_MATERIAL_NAME="__DEFAULT";class Uh extends da{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Ka.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=ps("img");function c(){u(),Ka.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(h){u(),s&&s(h),o.manager.itemError(t),o.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class Nh extends da{constructor(t){super(t)}load(t,e,n,s){const o=new en,r=new Uh(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class fa extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Fh extends fa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Zo=new Ae,ja=new G,Qa=new G;class Ml{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ca,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ja.setFromMatrixPosition(t.matrixWorld),e.position.copy(ja),Qa.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qa),e.updateMatrixWorld(),Zo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const tc=new Ae,cs=new G,Jo=new G;class Oh extends Ml{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ut(4,2),this._viewportCount=6,this._viewports=[new Re(2,1,1,1),new Re(0,1,1,1),new Re(3,1,1,1),new Re(1,1,1,1),new Re(3,0,1,1),new Re(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),cs.setFromMatrixPosition(t.matrixWorld),n.position.copy(cs),Jo.copy(n.position),Jo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Jo),n.updateMatrixWorld(),s.makeTranslation(-cs.x,-cs.y,-cs.z),tc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tc)}}class Es extends fa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Oh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Sl extends ll{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Bh extends Ml{constructor(){super(new Sl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zh extends fa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Bh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Hh extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const ec=new Ae;class Gh{constructor(t,e,n=0,s=1/0){this.ray=new oa(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ra,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ec.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ec),this}intersectObject(t,e=!0,n=[]){return $r(t,this,n,e),n.sort(nc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)$r(t[s],this,n,e);return n.sort(nc),n}}function nc(i,t){return i.distance-t.distance}function $r(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)$r(o[r],t,e,!0)}}function ic(i,t,e,n){const s=kh(n);switch(e){case $c:return i*t;case Jc:return i*t;case Kc:return i*t*2;case ta:return i*t/s.components*s.byteLength;case ea:return i*t/s.components*s.byteLength;case jc:return i*t*2/s.components*s.byteLength;case na:return i*t*2/s.components*s.byteLength;case Zc:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case ia:return i*t*4/s.components*s.byteLength;case oo:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ao:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xr:case Mr:return Math.max(i,16)*Math.max(t,8)/4;case _r:case vr:return Math.max(i,8)*Math.max(t,8)/2;case Sr:case yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case br:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Tr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ar:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Cr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Rr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Lr:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Dr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ir:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ur:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Or:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case lo:case Br:case zr:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Qc:case Hr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Gr:case kr:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kh(i){switch(i){case zn:case Xc:return{byteLength:1,components:1};case fs:case qc:case ys:return{byteLength:2,components:1};case jr:case Qr:return{byteLength:2,components:4};case pi:case Kr:case An:return{byteLength:4,components:1};case Yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jr);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yl(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Vh(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const x=h[f];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var Wh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xh=`#ifdef USE_ALPHAHASH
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
#endif`,qh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$h=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jh=`#ifdef USE_AOMAP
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
#endif`,Kh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jh=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Qh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,td=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,id=`#ifdef USE_IRIDESCENCE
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
#endif`,sd=`#ifdef USE_BUMPMAP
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
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,fd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,pd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,md=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_d=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Md="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,wd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ed=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Td=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ad=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ld=`#ifdef USE_GRADIENTMAP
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
}`,Dd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Id=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nd=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Fd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,Od=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,kd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vd=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$d=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qd=`#if defined( USE_POINTS_UV )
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
#endif`,tf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ef=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,of=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rf=`#ifdef USE_MORPHTARGETS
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
#endif`,af=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,lf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ff=`#ifdef USE_NORMALMAP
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
#endif`,pf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Mf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ef=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Af=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Cf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Rf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Pf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lf=`#ifdef USE_SKINNING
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
#endif`,Df=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,If=`#ifdef USE_SKINNING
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
#endif`,Uf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ff=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Of=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bf=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zf=`#ifdef USE_TRANSMISSION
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
#endif`,Hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xf=`uniform sampler2D t2D;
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
}`,qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jf=`#include <common>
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
}`,Kf=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,jf=`#define DISTANCE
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
}`,Qf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ep=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,np=`uniform float scale;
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
}`,ip=`uniform vec3 diffuse;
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
}`,sp=`#include <common>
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
}`,op=`uniform vec3 diffuse;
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
}`,rp=`#define LAMBERT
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
}`,ap=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,cp=`#define MATCAP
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
}`,lp=`#define MATCAP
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
}`,up=`#define NORMAL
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
}`,hp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dp=`#define PHONG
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
}`,fp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,pp=`#define STANDARD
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
}`,mp=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,gp=`#define TOON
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
}`,_p=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xp=`uniform float size;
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
}`,vp=`uniform vec3 diffuse;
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
}`,Mp=`#include <common>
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
}`,Sp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,yp=`uniform float rotation;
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
}`,wp=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Wh,alphahash_pars_fragment:Xh,alphamap_fragment:qh,alphamap_pars_fragment:Yh,alphatest_fragment:$h,alphatest_pars_fragment:Zh,aomap_fragment:Jh,aomap_pars_fragment:Kh,batching_pars_vertex:jh,batching_vertex:Qh,begin_vertex:td,beginnormal_vertex:ed,bsdfs:nd,iridescence_fragment:id,bumpmap_pars_fragment:sd,clipping_planes_fragment:od,clipping_planes_pars_fragment:rd,clipping_planes_pars_vertex:ad,clipping_planes_vertex:cd,color_fragment:ld,color_pars_fragment:ud,color_pars_vertex:hd,color_vertex:dd,common:fd,cube_uv_reflection_fragment:pd,defaultnormal_vertex:md,displacementmap_pars_vertex:gd,displacementmap_vertex:_d,emissivemap_fragment:xd,emissivemap_pars_fragment:vd,colorspace_fragment:Md,colorspace_pars_fragment:Sd,envmap_fragment:yd,envmap_common_pars_fragment:wd,envmap_pars_fragment:Ed,envmap_pars_vertex:bd,envmap_physical_pars_fragment:Fd,envmap_vertex:Td,fog_vertex:Ad,fog_pars_vertex:Cd,fog_fragment:Rd,fog_pars_fragment:Pd,gradientmap_pars_fragment:Ld,lightmap_pars_fragment:Dd,lights_lambert_fragment:Id,lights_lambert_pars_fragment:Ud,lights_pars_begin:Nd,lights_toon_fragment:Od,lights_toon_pars_fragment:Bd,lights_phong_fragment:zd,lights_phong_pars_fragment:Hd,lights_physical_fragment:Gd,lights_physical_pars_fragment:kd,lights_fragment_begin:Vd,lights_fragment_maps:Wd,lights_fragment_end:Xd,logdepthbuf_fragment:qd,logdepthbuf_pars_fragment:Yd,logdepthbuf_pars_vertex:$d,logdepthbuf_vertex:Zd,map_fragment:Jd,map_pars_fragment:Kd,map_particle_fragment:jd,map_particle_pars_fragment:Qd,metalnessmap_fragment:tf,metalnessmap_pars_fragment:ef,morphinstance_vertex:nf,morphcolor_vertex:sf,morphnormal_vertex:of,morphtarget_pars_vertex:rf,morphtarget_vertex:af,normal_fragment_begin:cf,normal_fragment_maps:lf,normal_pars_fragment:uf,normal_pars_vertex:hf,normal_vertex:df,normalmap_pars_fragment:ff,clearcoat_normal_fragment_begin:pf,clearcoat_normal_fragment_maps:mf,clearcoat_pars_fragment:gf,iridescence_pars_fragment:_f,opaque_fragment:xf,packing:vf,premultiplied_alpha_fragment:Mf,project_vertex:Sf,dithering_fragment:yf,dithering_pars_fragment:wf,roughnessmap_fragment:Ef,roughnessmap_pars_fragment:bf,shadowmap_pars_fragment:Tf,shadowmap_pars_vertex:Af,shadowmap_vertex:Cf,shadowmask_pars_fragment:Rf,skinbase_vertex:Pf,skinning_pars_vertex:Lf,skinning_vertex:Df,skinnormal_vertex:If,specularmap_fragment:Uf,specularmap_pars_fragment:Nf,tonemapping_fragment:Ff,tonemapping_pars_fragment:Of,transmission_fragment:Bf,transmission_pars_fragment:zf,uv_pars_fragment:Hf,uv_pars_vertex:Gf,uv_vertex:kf,worldpos_vertex:Vf,background_vert:Wf,background_frag:Xf,backgroundCube_vert:qf,backgroundCube_frag:Yf,cube_vert:$f,cube_frag:Zf,depth_vert:Jf,depth_frag:Kf,distanceRGBA_vert:jf,distanceRGBA_frag:Qf,equirect_vert:tp,equirect_frag:ep,linedashed_vert:np,linedashed_frag:ip,meshbasic_vert:sp,meshbasic_frag:op,meshlambert_vert:rp,meshlambert_frag:ap,meshmatcap_vert:cp,meshmatcap_frag:lp,meshnormal_vert:up,meshnormal_frag:hp,meshphong_vert:dp,meshphong_frag:fp,meshphysical_vert:pp,meshphysical_frag:mp,meshtoon_vert:gp,meshtoon_frag:_p,points_vert:xp,points_frag:vp,shadow_vert:Mp,shadow_frag:Sp,sprite_vert:yp,sprite_frag:wp},Ot={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},bn={basic:{uniforms:an([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:an([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new fe(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:an([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:an([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:an([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new fe(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:an([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:an([Ot.points,Ot.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:an([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:an([Ot.common,Ot.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:an([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:an([Ot.sprite,Ot.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:an([Ot.common,Ot.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:an([Ot.lights,Ot.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};bn.physical={uniforms:an([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const to={r:0,b:0,g:0},oi=new Rn,Ep=new Ae;function bp(i,t,e,n,s,o,r){const a=new fe(0);let c=o===!0?0:1,l,u,h=null,d=0,f=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function x(M){let _=!1;const b=g(M);b===null?m(a,c):b&&b.isColor&&(m(b,1),_=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,_){const b=g(_);b&&(b.isCubeTexture||b.mapping===_o)?(u===void 0&&(u=new nt(new pe(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:$i(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),oi.copy(_.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ep.makeRotationFromEuler(oi)),u.material.toneMapped=ye.getTransfer(b.colorSpace)!==Ce,(h!==b||d!==b.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,d=b.version,f=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new nt(new En(2,2),new Hn({name:"BackgroundMaterial",uniforms:$i(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ye.getTransfer(b.colorSpace)!==Ce,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,_){M.getRGB(to,cl(i)),n.buffers.color.setClear(to.r,to.g,to.b,_,r)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:x,addToRenderList:p,dispose:y}}function Tp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let o=s,r=!1;function a(v,T,D,U,z){let H=!1;const L=h(U,D,T);o!==L&&(o=L,l(o.object)),H=f(v,U,D,z),H&&g(v,U,D,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,_(v,T,D,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function h(v,T,D){const U=D.wireframe===!0;let z=n[v.id];z===void 0&&(z={},n[v.id]=z);let H=z[T.id];H===void 0&&(H={},z[T.id]=H);let L=H[U];return L===void 0&&(L=d(c()),H[U]=L),L}function d(v){const T=[],D=[],U=[];for(let z=0;z<e;z++)T[z]=0,D[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:D,attributeDivisors:U,object:v,attributes:{},index:null}}function f(v,T,D,U){const z=o.attributes,H=T.attributes;let L=0;const O=D.getAttributes();for(const B in O)if(O[B].location>=0){const V=z[B];let Z=H[B];if(Z===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(Z=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(Z=v.instanceColor)),V===void 0||V.attribute!==Z||Z&&V.data!==Z.data)return!0;L++}return o.attributesNum!==L||o.index!==U}function g(v,T,D,U){const z={},H=T.attributes;let L=0;const O=D.getAttributes();for(const B in O)if(O[B].location>=0){let V=H[B];V===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(V=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(V=v.instanceColor));const Z={};Z.attribute=V,V&&V.data&&(Z.data=V.data),z[B]=Z,L++}o.attributes=z,o.attributesNum=L,o.index=U}function x(){const v=o.newAttributes;for(let T=0,D=v.length;T<D;T++)v[T]=0}function p(v){m(v,0)}function m(v,T){const D=o.newAttributes,U=o.enabledAttributes,z=o.attributeDivisors;D[v]=1,U[v]===0&&(i.enableVertexAttribArray(v),U[v]=1),z[v]!==T&&(i.vertexAttribDivisor(v,T),z[v]=T)}function y(){const v=o.newAttributes,T=o.enabledAttributes;for(let D=0,U=T.length;D<U;D++)T[D]!==v[D]&&(i.disableVertexAttribArray(D),T[D]=0)}function M(v,T,D,U,z,H,L){L===!0?i.vertexAttribIPointer(v,T,D,z,H):i.vertexAttribPointer(v,T,D,U,z,H)}function _(v,T,D,U){x();const z=U.attributes,H=D.getAttributes(),L=T.defaultAttributeValues;for(const O in H){const B=H[O];if(B.location>=0){let Y=z[O];if(Y===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(Y=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(Y=v.instanceColor)),Y!==void 0){const V=Y.normalized,Z=Y.itemSize,et=t.get(Y);if(et===void 0)continue;const xt=et.buffer,X=et.type,ot=et.bytesPerElement,at=X===i.INT||X===i.UNSIGNED_INT||Y.gpuType===Kr;if(Y.isInterleavedBufferAttribute){const rt=Y.data,Et=rt.stride,Ft=Y.offset;if(rt.isInstancedInterleavedBuffer){for(let yt=0;yt<B.locationSize;yt++)m(B.location+yt,rt.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let yt=0;yt<B.locationSize;yt++)p(B.location+yt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let yt=0;yt<B.locationSize;yt++)M(B.location+yt,Z/B.locationSize,X,V,Et*ot,(Ft+Z/B.locationSize*yt)*ot,at)}else{if(Y.isInstancedBufferAttribute){for(let rt=0;rt<B.locationSize;rt++)m(B.location+rt,Y.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let rt=0;rt<B.locationSize;rt++)p(B.location+rt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let rt=0;rt<B.locationSize;rt++)M(B.location+rt,Z/B.locationSize,X,V,Z*ot,Z/B.locationSize*rt*ot,at)}}else if(L!==void 0){const V=L[O];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(B.location,V);break;case 3:i.vertexAttrib3fv(B.location,V);break;case 4:i.vertexAttrib4fv(B.location,V);break;default:i.vertexAttrib1fv(B.location,V)}}}}y()}function b(){R();for(const v in n){const T=n[v];for(const D in T){const U=T[D];for(const z in U)u(U[z].object),delete U[z];delete T[D]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;const T=n[v.id];for(const D in T){const U=T[D];for(const z in U)u(U[z].object),delete U[z];delete T[D]}delete n[v.id]}function E(v){for(const T in n){const D=n[T];if(D[v.id]===void 0)continue;const U=D[v.id];for(const z in U)u(U[z].object),delete U[z];delete D[v.id]}}function R(){S(),r=!0,o!==s&&(o=s,l(o.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function Ap(i,t,e){let n;function s(l){n=l}function o(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function r(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function c(l,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Cp(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(E){return!(E!==wn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const R=E===ys&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==zn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==An&&!R)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:b,maxSamples:w}}function Rp(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new ci,a=new ue,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||o&&!p)o?u(null):l();else{const y=o?0:n,M=y*4;let _=m.clippingState||null;c.value=_,_=u(g,d,M,f);for(let b=0;b!==M;++b)_[b]=e[b];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){const x=h!==null?h.length:0;let p=null;if(x!==0){if(p=c.value,g!==!0||p===null){const m=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,_=f;M!==x;++M,_+=4)r.copy(h[M]).applyMatrix4(y,a),r.normal.toArray(p,_),p[_+3]=r.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Pp(i){let t=new WeakMap;function e(r,a){return a===pr?r.mapping=Vi:a===mr&&(r.mapping=Wi),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===pr||a===mr)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Gu(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Oi=4,sc=[.125,.215,.35,.446,.526,.582],hi=20,Ko=new Sl,oc=new fe;let jo=null,Qo=0,tr=0,er=!1;const li=(1+Math.sqrt(5))/2,Ui=1/li,rc=[new G(-li,Ui,0),new G(li,Ui,0),new G(-Ui,0,li),new G(Ui,0,li),new G(0,li,-Ui),new G(0,li,Ui),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Lp=new G;class ac{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:a=Lp}=o;jo=this._renderer.getRenderTarget(),Qo=this._renderer.getActiveCubeFace(),tr=this._renderer.getActiveMipmapLevel(),er=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jo,Qo,tr),this._renderer.xr.enabled=er,t.scissorTest=!1,eo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vi||t.mapping===Wi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jo=this._renderer.getRenderTarget(),Qo=this._renderer.getActiveCubeFace(),tr=this._renderer.getActiveMipmapLevel(),er=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:ys,format:wn,colorSpace:Yi,depthBuffer:!1},s=cc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cc(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dp(o)),this._blurMaterial=Ip(o,t,e)}return s}_compileMaterial(t){const e=new nt(this._lodPlanes[0],t);this._renderer.compile(e,Ko)}_sceneToCubeUV(t,e,n,s,o){const c=new pn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(oc),h.toneMapping=Kn,h.autoClear=!1;const g=new ol({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),x=new nt(new pe,g);let p=!1;const m=t.background;m?m.isColor&&(g.color.copy(m),t.background=null,p=!0):(g.color.copy(oc),p=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+u[y],o.y,o.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+u[y],o.z)):(c.up.set(0,l[y],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+u[y]));const _=this._cubeSize;eo(s,M*_,y>2?_:0,_,_),h.setRenderTarget(s),p&&h.render(x,c),h.render(t,c)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Vi||t.mapping===Wi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lc());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new nt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;eo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Ko)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=rc[(s-o-1)%rc.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new nt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*hi-1),x=o/g,p=isFinite(o)?1+Math.floor(u*x):hi;p>hi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${hi}`);const m=[];let y=0;for(let E=0;E<hi;++E){const R=E/x,S=Math.exp(-R*R/2);m.push(S),E===0?y+=S:E<p&&(y+=2*S)}for(let E=0;E<m.length;E++)m[E]=m[E]/y;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const _=this._sizeLods[s],b=3*_*(s>M-Oi?s-M+Oi:0),w=4*(this._cubeSize-_);eo(e,b,w,3*_,2*_),c.setRenderTarget(e),c.render(h,Ko)}}function Dp(i){const t=[],e=[],n=[];let s=i;const o=i-Oi+1+sc.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-Oi?c=sc[r-i+Oi-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,p=2,m=1,y=new Float32Array(x*g*f),M=new Float32Array(p*g*f),_=new Float32Array(m*g*f);for(let w=0;w<f;w++){const E=w%3*2/3-1,R=w>2?0:-1,S=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];y.set(S,x*g*w),M.set(d,p*g*w);const v=[w,w,w,w,w,w];_.set(v,m*g*w)}const b=new Ne;b.setAttribute("position",new Te(y,x)),b.setAttribute("uv",new Te(M,p)),b.setAttribute("faceIndex",new Te(_,m)),t.push(b),s>Oi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function cc(i,t,e){const n=new mi(i,t,e);return n.texture.mapping=_o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function eo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ip(i,t,e){const n=new Float32Array(hi),s=new G(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function lc(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pa(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function uc(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function pa(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Up(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===pr||c===mr,u=c===Vi||c===Wi;if(l||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ac(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new ac(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Np(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ai("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Fp(i,t,e,n){const s={},o=new WeakMap;function r(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete s[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function c(h){const d=h.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(h){const d=[],f=h.index,g=h.attributes.position;let x=0;if(f!==null){const y=f.array;x=f.version;for(let M=0,_=y.length;M<_;M+=3){const b=y[M+0],w=y[M+1],E=y[M+2];d.push(b,w,w,E,E,b)}}else if(g!==void 0){const y=g.array;x=g.version;for(let M=0,_=y.length/3-1;M<_;M+=3){const b=M+0,w=M+1,E=M+2;d.push(b,w,w,E,E,b)}}else return;const p=new(nl(d)?al:rl)(d,1);p.version=x;const m=o.get(h);m&&t.remove(m),o.set(h,p)}function u(h){const d=o.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return o.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Op(i,t,e){let n;function s(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function c(d,f){i.drawElements(n,f,o,d*r),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,o,d*r,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function h(d,f,g,x){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/r,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,x,0,g);let m=0;for(let y=0;y<g;y++)m+=f[y]*x[y];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Bp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function zp(i,t,e){const n=new WeakMap,s=new Re;function o(r,a,c){const l=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let v=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var f=v;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),p===!0&&(_=3);let b=a.attributes.position.count*_,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const E=new Float32Array(b*w*4*h),R=new il(E,b,w,h);R.type=An,R.needsUpdate=!0;const S=_*4;for(let T=0;T<h;T++){const D=m[T],U=y[T],z=M[T],H=b*w*4*T;for(let L=0;L<D.count;L++){const O=L*S;g===!0&&(s.fromBufferAttribute(D,L),E[H+O+0]=s.x,E[H+O+1]=s.y,E[H+O+2]=s.z,E[H+O+3]=0),x===!0&&(s.fromBufferAttribute(U,L),E[H+O+4]=s.x,E[H+O+5]=s.y,E[H+O+6]=s.z,E[H+O+7]=0),p===!0&&(s.fromBufferAttribute(z,L),E[H+O+8]=s.x,E[H+O+9]=s.y,E[H+O+10]=s.z,E[H+O+11]=z.itemSize===4?s.w:1)}}d={count:h,texture:R,size:new Ut(b,w)},n.set(a,d),a.addEventListener("dispose",v)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function Hp(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}const wl=new en,hc=new dl(1,1),El=new il,bl=new Eu,Tl=new ul,dc=[],fc=[],pc=new Float32Array(16),mc=new Float32Array(9),gc=new Float32Array(4);function Qi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=dc[s];if(o===void 0&&(o=new Float32Array(s),dc[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function vo(i,t){let e=fc[t];e===void 0&&(e=new Int32Array(t),fc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Gp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function kp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function Vp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function Wp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function Xp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;gc.set(n),i.uniformMatrix2fv(this.addr,!1,gc),Ke(e,n)}}function qp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;mc.set(n),i.uniformMatrix3fv(this.addr,!1,mc),Ke(e,n)}}function Yp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;pc.set(n),i.uniformMatrix4fv(this.addr,!1,pc),Ke(e,n)}}function $p(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function Jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function Kp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function jp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Qp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function t0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function e0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function n0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(hc.compareFunction=el,o=hc):o=wl,e.setTexture2D(t||o,s)}function i0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bl,s)}function s0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Tl,s)}function o0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||El,s)}function r0(i){switch(i){case 5126:return Gp;case 35664:return kp;case 35665:return Vp;case 35666:return Wp;case 35674:return Xp;case 35675:return qp;case 35676:return Yp;case 5124:case 35670:return $p;case 35667:case 35671:return Zp;case 35668:case 35672:return Jp;case 35669:case 35673:return Kp;case 5125:return jp;case 36294:return Qp;case 36295:return t0;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return i0;case 35680:case 36300:case 36308:case 36293:return s0;case 36289:case 36303:case 36311:case 36292:return o0}}function a0(i,t){i.uniform1fv(this.addr,t)}function c0(i,t){const e=Qi(t,this.size,2);i.uniform2fv(this.addr,e)}function l0(i,t){const e=Qi(t,this.size,3);i.uniform3fv(this.addr,e)}function u0(i,t){const e=Qi(t,this.size,4);i.uniform4fv(this.addr,e)}function h0(i,t){const e=Qi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function d0(i,t){const e=Qi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function f0(i,t){const e=Qi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function p0(i,t){i.uniform1iv(this.addr,t)}function m0(i,t){i.uniform2iv(this.addr,t)}function g0(i,t){i.uniform3iv(this.addr,t)}function _0(i,t){i.uniform4iv(this.addr,t)}function x0(i,t){i.uniform1uiv(this.addr,t)}function v0(i,t){i.uniform2uiv(this.addr,t)}function M0(i,t){i.uniform3uiv(this.addr,t)}function S0(i,t){i.uniform4uiv(this.addr,t)}function y0(i,t,e){const n=this.cache,s=t.length,o=vo(e,s);Je(n,o)||(i.uniform1iv(this.addr,o),Ke(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||wl,o[r])}function w0(i,t,e){const n=this.cache,s=t.length,o=vo(e,s);Je(n,o)||(i.uniform1iv(this.addr,o),Ke(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||bl,o[r])}function E0(i,t,e){const n=this.cache,s=t.length,o=vo(e,s);Je(n,o)||(i.uniform1iv(this.addr,o),Ke(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Tl,o[r])}function b0(i,t,e){const n=this.cache,s=t.length,o=vo(e,s);Je(n,o)||(i.uniform1iv(this.addr,o),Ke(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||El,o[r])}function T0(i){switch(i){case 5126:return a0;case 35664:return c0;case 35665:return l0;case 35666:return u0;case 35674:return h0;case 35675:return d0;case 35676:return f0;case 5124:case 35670:return p0;case 35667:case 35671:return m0;case 35668:case 35672:return g0;case 35669:case 35673:return _0;case 5125:return x0;case 36294:return v0;case 36295:return M0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return w0;case 35680:case 36300:case 36308:case 36293:return E0;case 36289:case 36303:case 36311:case 36292:return b0}}class A0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=r0(e.type)}}class C0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=T0(e.type)}}class R0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const nr=/(\w+)(\])?(\[|\.)?/g;function _c(i,t){i.seq.push(t),i.map[t.id]=t}function P0(i,t,e){const n=i.name,s=n.length;for(nr.lastIndex=0;;){const o=nr.exec(n),r=nr.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){_c(e,l===void 0?new A0(a,i,t):new C0(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new R0(a),_c(e,h)),e=h}}}class ho{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);P0(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function xc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const L0=37297;let D0=0;function I0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const vc=new ue;function U0(i){ye._getMatrix(vc,ye.workingColorSpace,i);const t=`mat3( ${vc.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case fo:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Mc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+I0(i.getShaderSource(t),r)}else return s}function N0(i,t){const e=U0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function F0(i,t){let e;switch(t){case Kl:e="Linear";break;case jl:e="Reinhard";break;case Ql:e="Cineon";break;case Vc:e="ACESFilmic";break;case eu:e="AgX";break;case nu:e="Neutral";break;case tu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const no=new G;function O0(){ye.getLuminanceCoefficients(no);const i=no.x.toFixed(4),t=no.y.toFixed(4),e=no.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ls).join(`
`)}function z0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function H0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function ls(i){return i!==""}function Sc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const G0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zr(i){return i.replace(G0,V0)}const k0=new Map;function V0(i,t){let e=de[t];if(e===void 0){const n=k0.get(t);if(n!==void 0)e=de[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Zr(e)}const W0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wc(i){return i.replace(W0,X0)}function X0(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Ec(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function q0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function Y0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vi:case Wi:t="ENVMAP_TYPE_CUBE";break;case _o:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Wi:t="ENVMAP_MODE_REFRACTION";break}return t}function Z0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case kc:t="ENVMAP_BLENDING_MULTIPLY";break;case Zl:t="ENVMAP_BLENDING_MIX";break;case Jl:t="ENVMAP_BLENDING_ADD";break}return t}function J0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function K0(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=q0(e),l=Y0(e),u=$0(e),h=Z0(e),d=J0(e),f=B0(e),g=z0(o),x=s.createProgram();let p,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ls).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ls).join(`
`),m.length>0&&(m+=`
`)):(p=[Ec(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ls).join(`
`),m=[Ec(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?de.tonemapping_pars_fragment:"",e.toneMapping!==Kn?F0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,N0("linearToOutputTexel",e.outputColorSpace),O0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ls).join(`
`)),r=Zr(r),r=Sc(r,e),r=yc(r,e),a=Zr(a),a=Sc(a,e),a=yc(a,e),r=wc(r),a=wc(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===ya?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ya?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=y+p+r,_=y+m+a,b=xc(s,s.VERTEX_SHADER,M),w=xc(s,s.FRAGMENT_SHADER,_);s.attachShader(x,b),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(T){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(b).trim(),z=s.getShaderInfoLog(w).trim();let H=!0,L=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,w);else{const O=Mc(s,b,"vertex"),B=Mc(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+O+`
`+B)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||z==="")&&(L=!1);L&&(T.diagnostics={runnable:H,programLog:D,vertexShader:{log:U,prefix:p},fragmentShader:{log:z,prefix:m}})}s.deleteShader(b),s.deleteShader(w),R=new ho(s,x),S=H0(s,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,L0)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=w,this}let j0=0;class Q0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new tm(t),e.set(t,n)),n}}class tm{constructor(t){this.id=j0++,this.code=t,this.usedTimes=0}}function em(i,t,e,n,s,o,r){const a=new ra,c=new Q0,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,v,T,D,U){const z=D.fog,H=U.geometry,L=S.isMeshStandardMaterial?D.environment:null,O=(S.isMeshStandardMaterial?e:t).get(S.envMap||L),B=O&&O.mapping===_o?O.image.height:null,Y=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const V=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Z=V!==void 0?V.length:0;let et=0;H.morphAttributes.position!==void 0&&(et=1),H.morphAttributes.normal!==void 0&&(et=2),H.morphAttributes.color!==void 0&&(et=3);let xt,X,ot,at;if(Y){const jt=bn[Y];xt=jt.vertexShader,X=jt.fragmentShader}else xt=S.vertexShader,X=S.fragmentShader,c.update(S),ot=c.getVertexShaderID(S),at=c.getFragmentShaderID(S);const rt=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),Ft=U.isInstancedMesh===!0,yt=U.isBatchedMesh===!0,qt=!!S.map,K=!!S.matcap,Q=!!O,P=!!S.aoMap,mt=!!S.lightMap,dt=!!S.bumpMap,Tt=!!S.normalMap,vt=!!S.displacementMap,Wt=!!S.emissiveMap,Rt=!!S.metalnessMap,I=!!S.roughnessMap,C=S.anisotropy>0,J=S.clearcoat>0,st=S.dispersion>0,ht=S.iridescence>0,it=S.sheen>0,Lt=S.transmission>0,St=C&&!!S.anisotropyMap,Pt=J&&!!S.clearcoatMap,Qt=J&&!!S.clearcoatNormalMap,gt=J&&!!S.clearcoatRoughnessMap,Nt=ht&&!!S.iridescenceMap,Yt=ht&&!!S.iridescenceThicknessMap,Zt=it&&!!S.sheenColorMap,At=it&&!!S.sheenRoughnessMap,Jt=!!S.specularMap,kt=!!S.specularColorMap,se=!!S.specularIntensityMap,W=Lt&&!!S.transmissionMap,bt=Lt&&!!S.thicknessMap,tt=!!S.gradientMap,lt=!!S.alphaMap,ct=S.alphaTest>0,wt=!!S.alphaHash,Gt=!!S.extensions;let oe=Kn;S.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(oe=i.toneMapping);const le={shaderID:Y,shaderType:S.type,shaderName:S.name,vertexShader:xt,fragmentShader:X,defines:S.defines,customVertexShaderID:ot,customFragmentShaderID:at,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:yt,batchingColor:yt&&U._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&U.instanceColor!==null,instancingMorph:Ft&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Yi,alphaToCoverage:!!S.alphaToCoverage,map:qt,matcap:K,envMap:Q,envMapMode:Q&&O.mapping,envMapCubeUVHeight:B,aoMap:P,lightMap:mt,bumpMap:dt,normalMap:Tt,displacementMap:d&&vt,emissiveMap:Wt,normalMapObjectSpace:Tt&&S.normalMapType===ru,normalMapTangentSpace:Tt&&S.normalMapType===tl,metalnessMap:Rt,roughnessMap:I,anisotropy:C,anisotropyMap:St,clearcoat:J,clearcoatMap:Pt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:gt,dispersion:st,iridescence:ht,iridescenceMap:Nt,iridescenceThicknessMap:Yt,sheen:it,sheenColorMap:Zt,sheenRoughnessMap:At,specularMap:Jt,specularColorMap:kt,specularIntensityMap:se,transmission:Lt,transmissionMap:W,thicknessMap:bt,gradientMap:tt,opaque:S.transparent===!1&&S.blending===Bi&&S.alphaToCoverage===!1,alphaMap:lt,alphaTest:ct,alphaHash:wt,combine:S.combine,mapUv:qt&&x(S.map.channel),aoMapUv:P&&x(S.aoMap.channel),lightMapUv:mt&&x(S.lightMap.channel),bumpMapUv:dt&&x(S.bumpMap.channel),normalMapUv:Tt&&x(S.normalMap.channel),displacementMapUv:vt&&x(S.displacementMap.channel),emissiveMapUv:Wt&&x(S.emissiveMap.channel),metalnessMapUv:Rt&&x(S.metalnessMap.channel),roughnessMapUv:I&&x(S.roughnessMap.channel),anisotropyMapUv:St&&x(S.anisotropyMap.channel),clearcoatMapUv:Pt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:At&&x(S.sheenRoughnessMap.channel),specularMapUv:Jt&&x(S.specularMap.channel),specularColorMapUv:kt&&x(S.specularColorMap.channel),specularIntensityMapUv:se&&x(S.specularIntensityMap.channel),transmissionMapUv:W&&x(S.transmissionMap.channel),thicknessMapUv:bt&&x(S.thicknessMap.channel),alphaMapUv:lt&&x(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Tt||C),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!H.attributes.uv&&(qt||lt),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Et,skinning:U.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:et,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:qt&&S.map.isVideoTexture===!0&&ye.getTransfer(S.map.colorSpace)===Ce,decodeVideoTextureEmissive:Wt&&S.emissiveMap.isVideoTexture===!0&&ye.getTransfer(S.emissiveMap.colorSpace)===Ce,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===on,flipSided:S.side===cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Gt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&S.extensions.multiDraw===!0||yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function m(S){const v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(const T in S.defines)v.push(T),v.push(S.defines[T]);return S.isRawShaderMaterial===!1&&(y(v,S),M(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function y(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function M(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const v=g[S.type];let T;if(v){const D=bn[v];T=Ou.clone(D.uniforms)}else T=S.uniforms;return T}function b(S,v){let T;for(let D=0,U=u.length;D<U;D++){const z=u[D];if(z.cacheKey===v){T=z,++T.usedTimes;break}}return T===void 0&&(T=new K0(i,v,S,o),u.push(T)),T}function w(S){if(--S.usedTimes===0){const v=u.indexOf(S);u[v]=u[u.length-1],u.pop(),S.destroy()}}function E(S){c.remove(S)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:b,releaseProgram:w,releaseShaderCache:E,programs:u,dispose:R}}function nm(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function im(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function bc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tc(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(h,d,f,g,x,p){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},i[t]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=p),t++,m}function a(h,d,f,g,x,p){const m=r(h,d,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(h,d,f,g,x,p){const m=r(h,d,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,d){e.length>1&&e.sort(h||im),n.length>1&&n.sort(d||bc),s.length>1&&s.sort(d||bc)}function u(){for(let h=t,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:u,sort:l}}function sm(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Tc,i.set(n,[r])):s>=o.length?(r=new Tc,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function om(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new fe};break;case"SpotLight":e={position:new G,direction:new G,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function rm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let am=0;function cm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function lm(i){const t=new om,e=rm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);const s=new G,o=new Ae,r=new Ae;function a(l){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,y=0,M=0,_=0,b=0,w=0,E=0;l.sort(cm);for(let S=0,v=l.length;S<v;S++){const T=l[S],D=T.color,U=T.intensity,z=T.distance,H=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=D.r*U,h+=D.g*U,d+=D.b*U;else if(T.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(T.sh.coefficients[L],U);E++}else if(T.isDirectionalLight){const L=t.get(T);if(L.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const O=T.shadow,B=e.get(T);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=T.shadow.matrix,y++}n.directional[f]=L,f++}else if(T.isSpotLight){const L=t.get(T);L.position.setFromMatrixPosition(T.matrixWorld),L.color.copy(D).multiplyScalar(U),L.distance=z,L.coneCos=Math.cos(T.angle),L.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),L.decay=T.decay,n.spot[x]=L;const O=T.shadow;if(T.map&&(n.spotLightMap[b]=T.map,b++,O.updateMatrices(T),T.castShadow&&w++),n.spotLightMatrix[x]=O.matrix,T.castShadow){const B=e.get(T);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=H,_++}x++}else if(T.isRectAreaLight){const L=t.get(T);L.color.copy(D).multiplyScalar(U),L.halfWidth.set(T.width*.5,0,0),L.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=L,p++}else if(T.isPointLight){const L=t.get(T);if(L.color.copy(T.color).multiplyScalar(T.intensity),L.distance=T.distance,L.decay=T.decay,T.castShadow){const O=T.shadow,B=e.get(T);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,B.shadowCameraNear=O.camera.near,B.shadowCameraFar=O.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=T.shadow.matrix,M++}n.point[g]=L,g++}else if(T.isHemisphereLight){const L=t.get(T);L.skyColor.copy(T.color).multiplyScalar(U),L.groundColor.copy(T.groundColor).multiplyScalar(U),n.hemi[m]=L,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==y||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==b||R.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=y,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=b,R.numLightProbes=E,n.version=am++)}function c(l,u){let h=0,d=0,f=0,g=0,x=0;const p=u.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){const M=l[m];if(M.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),h++}else if(M.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),f++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),r.identity(),o.copy(M.matrixWorld),o.premultiply(p),r.extractRotation(o),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function Ac(i){const t=new lm(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function o(u){e.push(u)}function r(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function um(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Ac(i),t.set(s,[a])):o>=r.length?(a=new Ac(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const hm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function fm(i,t,e){let n=new ca;const s=new Ut,o=new Ut,r=new Re,a=new Ph({depthPacking:ou}),c=new Lh,l={},u=e.maxTextureSize,h={[Qn]:cn,[cn]:Qn,[on]:on},d=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:hm,fragmentShader:dm}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ne;g.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new nt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hc;let m=this.type;this.render=function(w,E,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const S=i.getRenderTarget(),v=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Jn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const U=m!==Fn&&this.type===Fn,z=m===Fn&&this.type!==Fn;for(let H=0,L=w.length;H<L;H++){const O=w[H],B=O.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const Y=B.getFrameExtents();if(s.multiply(Y),o.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/Y.x),s.x=o.x*Y.x,B.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/Y.y),s.y=o.y*Y.y,B.mapSize.y=o.y)),B.map===null||U===!0||z===!0){const Z=this.type!==Fn?{minFilter:mn,magFilter:mn}:{};B.map!==null&&B.map.dispose(),B.map=new mi(s.x,s.y,Z),B.map.texture.name=O.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const V=B.getViewportCount();for(let Z=0;Z<V;Z++){const et=B.getViewport(Z);r.set(o.x*et.x,o.y*et.y,o.x*et.z,o.y*et.w),D.viewport(r),B.updateMatrices(O,Z),n=B.getFrustum(),_(E,R,B.camera,O,this.type)}B.isPointLightShadow!==!0&&this.type===Fn&&y(B,R),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(S,v,T)};function y(w,E){const R=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new mi(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,R,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,R,f,x,null)}function M(w,E,R,S){let v=null;const T=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)v=T;else if(v=R.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const D=v.uuid,U=E.uuid;let z=l[D];z===void 0&&(z={},l[D]=z);let H=z[U];H===void 0&&(H=v.clone(),z[U]=H,E.addEventListener("dispose",b)),v=H}if(v.visible=E.visible,v.wireframe=E.wireframe,S===Fn?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:h[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const D=i.properties.get(v);D.light=R}return v}function _(w,E,R,S,v){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===Fn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const U=t.update(w),z=w.material;if(Array.isArray(z)){const H=U.groups;for(let L=0,O=H.length;L<O;L++){const B=H[L],Y=z[B.materialIndex];if(Y&&Y.visible){const V=M(w,Y,S,v);w.onBeforeShadow(i,w,E,R,U,V,B),i.renderBufferDirect(R,null,U,V,w,B),w.onAfterShadow(i,w,E,R,U,V,B)}}}else if(z.visible){const H=M(w,z,S,v);w.onBeforeShadow(i,w,E,R,U,H,null),i.renderBufferDirect(R,null,U,H,w,null),w.onAfterShadow(i,w,E,R,U,H,null)}}const D=w.children;for(let U=0,z=D.length;U<z;U++)_(D[U],E,R,S,v)}function b(w){w.target.removeEventListener("dispose",b);for(const R in l){const S=l[R],v=w.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}const pm={[ar]:cr,[lr]:dr,[ur]:fr,[ki]:hr,[cr]:ar,[dr]:lr,[fr]:ur,[hr]:ki};function mm(i,t){function e(){let W=!1;const bt=new Re;let tt=null;const lt=new Re(0,0,0,0);return{setMask:function(ct){tt!==ct&&!W&&(i.colorMask(ct,ct,ct,ct),tt=ct)},setLocked:function(ct){W=ct},setClear:function(ct,wt,Gt,oe,le){le===!0&&(ct*=oe,wt*=oe,Gt*=oe),bt.set(ct,wt,Gt,oe),lt.equals(bt)===!1&&(i.clearColor(ct,wt,Gt,oe),lt.copy(bt))},reset:function(){W=!1,tt=null,lt.set(-1,0,0,0)}}}function n(){let W=!1,bt=!1,tt=null,lt=null,ct=null;return{setReversed:function(wt){if(bt!==wt){const Gt=t.get("EXT_clip_control");bt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);const oe=ct;ct=null,this.setClear(oe)}bt=wt},getReversed:function(){return bt},setTest:function(wt){wt?rt(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(wt){tt!==wt&&!W&&(i.depthMask(wt),tt=wt)},setFunc:function(wt){if(bt&&(wt=pm[wt]),lt!==wt){switch(wt){case ar:i.depthFunc(i.NEVER);break;case cr:i.depthFunc(i.ALWAYS);break;case lr:i.depthFunc(i.LESS);break;case ki:i.depthFunc(i.LEQUAL);break;case ur:i.depthFunc(i.EQUAL);break;case hr:i.depthFunc(i.GEQUAL);break;case dr:i.depthFunc(i.GREATER);break;case fr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=wt}},setLocked:function(wt){W=wt},setClear:function(wt){ct!==wt&&(bt&&(wt=1-wt),i.clearDepth(wt),ct=wt)},reset:function(){W=!1,tt=null,lt=null,ct=null,bt=!1}}}function s(){let W=!1,bt=null,tt=null,lt=null,ct=null,wt=null,Gt=null,oe=null,le=null;return{setTest:function(jt){W||(jt?rt(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(jt){bt!==jt&&!W&&(i.stencilMask(jt),bt=jt)},setFunc:function(jt,he,Ee){(tt!==jt||lt!==he||ct!==Ee)&&(i.stencilFunc(jt,he,Ee),tt=jt,lt=he,ct=Ee)},setOp:function(jt,he,Ee){(wt!==jt||Gt!==he||oe!==Ee)&&(i.stencilOp(jt,he,Ee),wt=jt,Gt=he,oe=Ee)},setLocked:function(jt){W=jt},setClear:function(jt){le!==jt&&(i.clearStencil(jt),le=jt)},reset:function(){W=!1,bt=null,tt=null,lt=null,ct=null,wt=null,Gt=null,oe=null,le=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,y=null,M=null,_=null,b=null,w=null,E=new fe(0,0,0),R=0,S=!1,v=null,T=null,D=null,U=null,z=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,O=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(B)[1]),L=O>=1):B.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),L=O>=2);let Y=null,V={};const Z=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),xt=new Re().fromArray(Z),X=new Re().fromArray(et);function ot(W,bt,tt,lt){const ct=new Uint8Array(4),wt=i.createTexture();i.bindTexture(W,wt),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<tt;Gt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(bt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return wt}const at={};at[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),r.setFunc(ki),dt(!1),Tt(ga),rt(i.CULL_FACE),P(Jn);function rt(W){u[W]!==!0&&(i.enable(W),u[W]=!0)}function Et(W){u[W]!==!1&&(i.disable(W),u[W]=!1)}function Ft(W,bt){return h[W]!==bt?(i.bindFramebuffer(W,bt),h[W]=bt,W===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=bt),W===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function yt(W,bt){let tt=f,lt=!1;if(W){tt=d.get(bt),tt===void 0&&(tt=[],d.set(bt,tt));const ct=W.textures;if(tt.length!==ct.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Gt=ct.length;wt<Gt;wt++)tt[wt]=i.COLOR_ATTACHMENT0+wt;tt.length=ct.length,lt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,lt=!0);lt&&i.drawBuffers(tt)}function qt(W){return g!==W?(i.useProgram(W),g=W,!0):!1}const K={[ui]:i.FUNC_ADD,[Dl]:i.FUNC_SUBTRACT,[Il]:i.FUNC_REVERSE_SUBTRACT};K[Ul]=i.MIN,K[Nl]=i.MAX;const Q={[Fl]:i.ZERO,[Ol]:i.ONE,[Bl]:i.SRC_COLOR,[or]:i.SRC_ALPHA,[Wl]:i.SRC_ALPHA_SATURATE,[kl]:i.DST_COLOR,[Hl]:i.DST_ALPHA,[zl]:i.ONE_MINUS_SRC_COLOR,[rr]:i.ONE_MINUS_SRC_ALPHA,[Vl]:i.ONE_MINUS_DST_COLOR,[Gl]:i.ONE_MINUS_DST_ALPHA,[Xl]:i.CONSTANT_COLOR,[ql]:i.ONE_MINUS_CONSTANT_COLOR,[Yl]:i.CONSTANT_ALPHA,[$l]:i.ONE_MINUS_CONSTANT_ALPHA};function P(W,bt,tt,lt,ct,wt,Gt,oe,le,jt){if(W===Jn){x===!0&&(Et(i.BLEND),x=!1);return}if(x===!1&&(rt(i.BLEND),x=!0),W!==Ll){if(W!==p||jt!==S){if((m!==ui||_!==ui)&&(i.blendEquation(i.FUNC_ADD),m=ui,_=ui),jt)switch(W){case Bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _a:i.blendFunc(i.ONE,i.ONE);break;case xa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case va:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _a:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case xa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case va:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}y=null,M=null,b=null,w=null,E.set(0,0,0),R=0,p=W,S=jt}return}ct=ct||bt,wt=wt||tt,Gt=Gt||lt,(bt!==m||ct!==_)&&(i.blendEquationSeparate(K[bt],K[ct]),m=bt,_=ct),(tt!==y||lt!==M||wt!==b||Gt!==w)&&(i.blendFuncSeparate(Q[tt],Q[lt],Q[wt],Q[Gt]),y=tt,M=lt,b=wt,w=Gt),(oe.equals(E)===!1||le!==R)&&(i.blendColor(oe.r,oe.g,oe.b,le),E.copy(oe),R=le),p=W,S=!1}function mt(W,bt){W.side===on?Et(i.CULL_FACE):rt(i.CULL_FACE);let tt=W.side===cn;bt&&(tt=!tt),dt(tt),W.blending===Bi&&W.transparent===!1?P(Jn):P(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),r.setFunc(W.depthFunc),r.setTest(W.depthTest),r.setMask(W.depthWrite),o.setMask(W.colorWrite);const lt=W.stencilWrite;a.setTest(lt),lt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Wt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(W){v!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),v=W)}function Tt(W){W!==Rl?(rt(i.CULL_FACE),W!==T&&(W===ga?i.cullFace(i.BACK):W===Pl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),T=W}function vt(W){W!==D&&(L&&i.lineWidth(W),D=W)}function Wt(W,bt,tt){W?(rt(i.POLYGON_OFFSET_FILL),(U!==bt||z!==tt)&&(i.polygonOffset(bt,tt),U=bt,z=tt)):Et(i.POLYGON_OFFSET_FILL)}function Rt(W){W?rt(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function I(W){W===void 0&&(W=i.TEXTURE0+H-1),Y!==W&&(i.activeTexture(W),Y=W)}function C(W,bt,tt){tt===void 0&&(Y===null?tt=i.TEXTURE0+H-1:tt=Y);let lt=V[tt];lt===void 0&&(lt={type:void 0,texture:void 0},V[tt]=lt),(lt.type!==W||lt.texture!==bt)&&(Y!==tt&&(i.activeTexture(tt),Y=tt),i.bindTexture(W,bt||at[W]),lt.type=W,lt.texture=bt)}function J(){const W=V[Y];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function st(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ht(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function it(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Lt(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function St(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Qt(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function gt(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Nt(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Yt(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Zt(W){xt.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),xt.copy(W))}function At(W){X.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),X.copy(W))}function Jt(W,bt){let tt=l.get(bt);tt===void 0&&(tt=new WeakMap,l.set(bt,tt));let lt=tt.get(W);lt===void 0&&(lt=i.getUniformBlockIndex(bt,W.name),tt.set(W,lt))}function kt(W,bt){const lt=l.get(bt).get(W);c.get(bt)!==lt&&(i.uniformBlockBinding(bt,lt,W.__bindingPointIndex),c.set(bt,lt))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Y=null,V={},h={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,y=null,M=null,_=null,b=null,w=null,E=new fe(0,0,0),R=0,S=!1,v=null,T=null,D=null,U=null,z=null,xt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:rt,disable:Et,bindFramebuffer:Ft,drawBuffers:yt,useProgram:qt,setBlending:P,setMaterial:mt,setFlipSided:dt,setCullFace:Tt,setLineWidth:vt,setPolygonOffset:Wt,setScissorTest:Rt,activeTexture:I,bindTexture:C,unbindTexture:J,compressedTexImage2D:st,compressedTexImage3D:ht,texImage2D:Nt,texImage3D:Yt,updateUBOMapping:Jt,uniformBlockBinding:kt,texStorage2D:Qt,texStorage3D:gt,texSubImage2D:it,texSubImage3D:Lt,compressedTexSubImage2D:St,compressedTexSubImage3D:Pt,scissor:Zt,viewport:At,reset:se}}function gm(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ut,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,C){return f?new OffscreenCanvas(I,C):ps("canvas")}function x(I,C,J){let st=1;const ht=Rt(I);if((ht.width>J||ht.height>J)&&(st=J/Math.max(ht.width,ht.height)),st<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const it=Math.floor(st*ht.width),Lt=Math.floor(st*ht.height);h===void 0&&(h=g(it,Lt));const St=C?g(it,Lt):h;return St.width=it,St.height=Lt,St.getContext("2d").drawImage(I,0,0,it,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+it+"x"+Lt+")."),St}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),I;return I}function p(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,C,J,st,ht=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let it=C;if(C===i.RED&&(J===i.FLOAT&&(it=i.R32F),J===i.HALF_FLOAT&&(it=i.R16F),J===i.UNSIGNED_BYTE&&(it=i.R8)),C===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(it=i.R8UI),J===i.UNSIGNED_SHORT&&(it=i.R16UI),J===i.UNSIGNED_INT&&(it=i.R32UI),J===i.BYTE&&(it=i.R8I),J===i.SHORT&&(it=i.R16I),J===i.INT&&(it=i.R32I)),C===i.RG&&(J===i.FLOAT&&(it=i.RG32F),J===i.HALF_FLOAT&&(it=i.RG16F),J===i.UNSIGNED_BYTE&&(it=i.RG8)),C===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(it=i.RG8UI),J===i.UNSIGNED_SHORT&&(it=i.RG16UI),J===i.UNSIGNED_INT&&(it=i.RG32UI),J===i.BYTE&&(it=i.RG8I),J===i.SHORT&&(it=i.RG16I),J===i.INT&&(it=i.RG32I)),C===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(it=i.RGB8UI),J===i.UNSIGNED_SHORT&&(it=i.RGB16UI),J===i.UNSIGNED_INT&&(it=i.RGB32UI),J===i.BYTE&&(it=i.RGB8I),J===i.SHORT&&(it=i.RGB16I),J===i.INT&&(it=i.RGB32I)),C===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),J===i.UNSIGNED_INT&&(it=i.RGBA32UI),J===i.BYTE&&(it=i.RGBA8I),J===i.SHORT&&(it=i.RGBA16I),J===i.INT&&(it=i.RGBA32I)),C===i.RGB&&J===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),C===i.RGBA){const Lt=ht?fo:ye.getTransfer(st);J===i.FLOAT&&(it=i.RGBA32F),J===i.HALF_FLOAT&&(it=i.RGBA16F),J===i.UNSIGNED_BYTE&&(it=Lt===Ce?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(I,C){let J;return I?C===null||C===pi||C===Xi?J=i.DEPTH24_STENCIL8:C===An?J=i.DEPTH32F_STENCIL8:C===fs&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===pi||C===Xi?J=i.DEPTH_COMPONENT24:C===An?J=i.DEPTH_COMPONENT32F:C===fs&&(J=i.DEPTH_COMPONENT16),J}function b(I,C){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==mn&&I.minFilter!==Tn?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function w(I){const C=I.target;C.removeEventListener("dispose",w),R(C),C.isVideoTexture&&u.delete(C)}function E(I){const C=I.target;C.removeEventListener("dispose",E),v(C)}function R(I){const C=n.get(I);if(C.__webglInit===void 0)return;const J=I.source,st=d.get(J);if(st){const ht=st[C.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&S(I),Object.keys(st).length===0&&d.delete(J)}n.remove(I)}function S(I){const C=n.get(I);i.deleteTexture(C.__webglTexture);const J=I.source,st=d.get(J);delete st[C.__cacheKey],r.memory.textures--}function v(I){const C=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(C.__webglFramebuffer[st]))for(let ht=0;ht<C.__webglFramebuffer[st].length;ht++)i.deleteFramebuffer(C.__webglFramebuffer[st][ht]);else i.deleteFramebuffer(C.__webglFramebuffer[st]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[st])}else{if(Array.isArray(C.__webglFramebuffer))for(let st=0;st<C.__webglFramebuffer.length;st++)i.deleteFramebuffer(C.__webglFramebuffer[st]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let st=0;st<C.__webglColorRenderbuffer.length;st++)C.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[st]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const J=I.textures;for(let st=0,ht=J.length;st<ht;st++){const it=n.get(J[st]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),r.memory.textures--),n.remove(J[st])}n.remove(I)}let T=0;function D(){T=0}function U(){const I=T;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),T+=1,I}function z(I){const C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function H(I,C){const J=n.get(I);if(I.isVideoTexture&&vt(I),I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){const st=I.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(J,I,C);return}}e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+C)}function L(I,C){const J=n.get(I);if(I.version>0&&J.__version!==I.version){X(J,I,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+C)}function O(I,C){const J=n.get(I);if(I.version>0&&J.__version!==I.version){X(J,I,C);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+C)}function B(I,C){const J=n.get(I);if(I.version>0&&J.__version!==I.version){ot(J,I,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+C)}const Y={[ds]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[gr]:i.MIRRORED_REPEAT},V={[mn]:i.NEAREST,[iu]:i.NEAREST_MIPMAP_NEAREST,[Ts]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[So]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},Z={[au]:i.NEVER,[fu]:i.ALWAYS,[cu]:i.LESS,[el]:i.LEQUAL,[lu]:i.EQUAL,[du]:i.GEQUAL,[uu]:i.GREATER,[hu]:i.NOTEQUAL};function et(I,C){if(C.type===An&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Tn||C.magFilter===So||C.magFilter===Ts||C.magFilter===fi||C.minFilter===Tn||C.minFilter===So||C.minFilter===Ts||C.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Y[C.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Y[C.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Y[C.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,V[C.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,V[C.minFilter]),C.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Z[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===mn||C.minFilter!==Ts&&C.minFilter!==fi||C.type===An&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function xt(I,C){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",w));const st=C.source;let ht=d.get(st);ht===void 0&&(ht={},d.set(st,ht));const it=z(C);if(it!==I.__cacheKey){ht[it]===void 0&&(ht[it]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,J=!0),ht[it].usedTimes++;const Lt=ht[I.__cacheKey];Lt!==void 0&&(ht[I.__cacheKey].usedTimes--,Lt.usedTimes===0&&S(C)),I.__cacheKey=it,I.__webglTexture=ht[it].texture}return J}function X(I,C,J){let st=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(st=i.TEXTURE_3D);const ht=xt(I,C),it=C.source;e.bindTexture(st,I.__webglTexture,i.TEXTURE0+J);const Lt=n.get(it);if(it.version!==Lt.__version||ht===!0){e.activeTexture(i.TEXTURE0+J);const St=ye.getPrimaries(ye.workingColorSpace),Pt=C.colorSpace===Zn?null:ye.getPrimaries(C.colorSpace),Qt=C.colorSpace===Zn||St===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let gt=x(C.image,!1,s.maxTextureSize);gt=Wt(C,gt);const Nt=o.convert(C.format,C.colorSpace),Yt=o.convert(C.type);let Zt=M(C.internalFormat,Nt,Yt,C.colorSpace,C.isVideoTexture);et(st,C);let At;const Jt=C.mipmaps,kt=C.isVideoTexture!==!0,se=Lt.__version===void 0||ht===!0,W=it.dataReady,bt=b(C,gt);if(C.isDepthTexture)Zt=_(C.format===qi,C.type),se&&(kt?e.texStorage2D(i.TEXTURE_2D,1,Zt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,Zt,gt.width,gt.height,0,Nt,Yt,null));else if(C.isDataTexture)if(Jt.length>0){kt&&se&&e.texStorage2D(i.TEXTURE_2D,bt,Zt,Jt[0].width,Jt[0].height);for(let tt=0,lt=Jt.length;tt<lt;tt++)At=Jt[tt],kt?W&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,At.width,At.height,Nt,Yt,At.data):e.texImage2D(i.TEXTURE_2D,tt,Zt,At.width,At.height,0,Nt,Yt,At.data);C.generateMipmaps=!1}else kt?(se&&e.texStorage2D(i.TEXTURE_2D,bt,Zt,gt.width,gt.height),W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt.width,gt.height,Nt,Yt,gt.data)):e.texImage2D(i.TEXTURE_2D,0,Zt,gt.width,gt.height,0,Nt,Yt,gt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){kt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Zt,Jt[0].width,Jt[0].height,gt.depth);for(let tt=0,lt=Jt.length;tt<lt;tt++)if(At=Jt[tt],C.format!==wn)if(Nt!==null)if(kt){if(W)if(C.layerUpdates.size>0){const ct=ic(At.width,At.height,C.format,C.type);for(const wt of C.layerUpdates){const Gt=At.data.subarray(wt*ct/At.data.BYTES_PER_ELEMENT,(wt+1)*ct/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,wt,At.width,At.height,1,Nt,Gt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,At.width,At.height,gt.depth,Nt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,Zt,At.width,At.height,gt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?W&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,At.width,At.height,gt.depth,Nt,Yt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,Zt,At.width,At.height,gt.depth,0,Nt,Yt,At.data)}else{kt&&se&&e.texStorage2D(i.TEXTURE_2D,bt,Zt,Jt[0].width,Jt[0].height);for(let tt=0,lt=Jt.length;tt<lt;tt++)At=Jt[tt],C.format!==wn?Nt!==null?kt?W&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,At.width,At.height,Nt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,Zt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?W&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,At.width,At.height,Nt,Yt,At.data):e.texImage2D(i.TEXTURE_2D,tt,Zt,At.width,At.height,0,Nt,Yt,At.data)}else if(C.isDataArrayTexture)if(kt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Zt,gt.width,gt.height,gt.depth),W)if(C.layerUpdates.size>0){const tt=ic(gt.width,gt.height,C.format,C.type);for(const lt of C.layerUpdates){const ct=gt.data.subarray(lt*tt/gt.data.BYTES_PER_ELEMENT,(lt+1)*tt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,gt.width,gt.height,1,Nt,Yt,ct)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Nt,Yt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Zt,gt.width,gt.height,gt.depth,0,Nt,Yt,gt.data);else if(C.isData3DTexture)kt?(se&&e.texStorage3D(i.TEXTURE_3D,bt,Zt,gt.width,gt.height,gt.depth),W&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Nt,Yt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,Zt,gt.width,gt.height,gt.depth,0,Nt,Yt,gt.data);else if(C.isFramebufferTexture){if(se)if(kt)e.texStorage2D(i.TEXTURE_2D,bt,Zt,gt.width,gt.height);else{let tt=gt.width,lt=gt.height;for(let ct=0;ct<bt;ct++)e.texImage2D(i.TEXTURE_2D,ct,Zt,tt,lt,0,Nt,Yt,null),tt>>=1,lt>>=1}}else if(Jt.length>0){if(kt&&se){const tt=Rt(Jt[0]);e.texStorage2D(i.TEXTURE_2D,bt,Zt,tt.width,tt.height)}for(let tt=0,lt=Jt.length;tt<lt;tt++)At=Jt[tt],kt?W&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Nt,Yt,At):e.texImage2D(i.TEXTURE_2D,tt,Zt,Nt,Yt,At);C.generateMipmaps=!1}else if(kt){if(se){const tt=Rt(gt);e.texStorage2D(i.TEXTURE_2D,bt,Zt,tt.width,tt.height)}W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,Yt,gt)}else e.texImage2D(i.TEXTURE_2D,0,Zt,Nt,Yt,gt);p(C)&&m(st),Lt.__version=it.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function ot(I,C,J){if(C.image.length!==6)return;const st=xt(I,C),ht=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+J);const it=n.get(ht);if(ht.version!==it.__version||st===!0){e.activeTexture(i.TEXTURE0+J);const Lt=ye.getPrimaries(ye.workingColorSpace),St=C.colorSpace===Zn?null:ye.getPrimaries(C.colorSpace),Pt=C.colorSpace===Zn||Lt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const Qt=C.isCompressedTexture||C.image[0].isCompressedTexture,gt=C.image[0]&&C.image[0].isDataTexture,Nt=[];for(let lt=0;lt<6;lt++)!Qt&&!gt?Nt[lt]=x(C.image[lt],!0,s.maxCubemapSize):Nt[lt]=gt?C.image[lt].image:C.image[lt],Nt[lt]=Wt(C,Nt[lt]);const Yt=Nt[0],Zt=o.convert(C.format,C.colorSpace),At=o.convert(C.type),Jt=M(C.internalFormat,Zt,At,C.colorSpace),kt=C.isVideoTexture!==!0,se=it.__version===void 0||st===!0,W=ht.dataReady;let bt=b(C,Yt);et(i.TEXTURE_CUBE_MAP,C);let tt;if(Qt){kt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Jt,Yt.width,Yt.height);for(let lt=0;lt<6;lt++){tt=Nt[lt].mipmaps;for(let ct=0;ct<tt.length;ct++){const wt=tt[ct];C.format!==wn?Zt!==null?kt?W&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ct,0,0,wt.width,wt.height,Zt,wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ct,Jt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ct,0,0,wt.width,wt.height,Zt,At,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ct,Jt,wt.width,wt.height,0,Zt,At,wt.data)}}}else{if(tt=C.mipmaps,kt&&se){tt.length>0&&bt++;const lt=Rt(Nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Jt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(gt){kt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Nt[lt].width,Nt[lt].height,Zt,At,Nt[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Jt,Nt[lt].width,Nt[lt].height,0,Zt,At,Nt[lt].data);for(let ct=0;ct<tt.length;ct++){const Gt=tt[ct].image[lt].image;kt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ct+1,0,0,Gt.width,Gt.height,Zt,At,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ct+1,Jt,Gt.width,Gt.height,0,Zt,At,Gt.data)}}else{kt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Zt,At,Nt[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Jt,Zt,At,Nt[lt]);for(let ct=0;ct<tt.length;ct++){const wt=tt[ct];kt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ct+1,0,0,Zt,At,wt.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ct+1,Jt,Zt,At,wt.image[lt])}}}p(C)&&m(i.TEXTURE_CUBE_MAP),it.__version=ht.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function at(I,C,J,st,ht,it){const Lt=o.convert(J.format,J.colorSpace),St=o.convert(J.type),Pt=M(J.internalFormat,Lt,St,J.colorSpace),Qt=n.get(C),gt=n.get(J);if(gt.__renderTarget=C,!Qt.__hasExternalTextures){const Nt=Math.max(1,C.width>>it),Yt=Math.max(1,C.height>>it);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,it,Pt,Nt,Yt,C.depth,0,Lt,St,null):e.texImage2D(ht,it,Pt,Nt,Yt,0,Lt,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Tt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,ht,gt.__webglTexture,0,dt(C)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,ht,gt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(I,C,J){if(i.bindRenderbuffer(i.RENDERBUFFER,I),C.depthBuffer){const st=C.depthTexture,ht=st&&st.isDepthTexture?st.type:null,it=_(C.stencilBuffer,ht),Lt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=dt(C);Tt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,it,C.width,C.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,it,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,it,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,I)}else{const st=C.textures;for(let ht=0;ht<st.length;ht++){const it=st[ht],Lt=o.convert(it.format,it.colorSpace),St=o.convert(it.type),Pt=M(it.internalFormat,Lt,St,it.colorSpace),Qt=dt(C);J&&Tt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,Pt,C.width,C.height):Tt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,Pt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=n.get(C.depthTexture);st.__renderTarget=C,(!st.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),H(C.depthTexture,0);const ht=st.__webglTexture,it=dt(C);if(C.depthTexture.format===zi)Tt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0);else if(C.depthTexture.format===qi)Tt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function Ft(I){const C=n.get(I),J=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){const st=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),st){const ht=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,st.removeEventListener("dispose",ht)};st.addEventListener("dispose",ht),C.__depthDisposeCallback=ht}C.__boundDepthTexture=st}if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");Et(C.__webglFramebuffer,I)}else if(J){C.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[st]),C.__webglDepthbuffer[st]===void 0)C.__webglDepthbuffer[st]=i.createRenderbuffer(),rt(C.__webglDepthbuffer[st],I,!1);else{const ht=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=C.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),rt(C.__webglDepthbuffer,I,!1);else{const st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(I,C,J){const st=n.get(I);C!==void 0&&at(st.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Ft(I)}function qt(I){const C=I.texture,J=n.get(I),st=n.get(C);I.addEventListener("dispose",E);const ht=I.textures,it=I.isWebGLCubeRenderTarget===!0,Lt=ht.length>1;if(Lt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=C.version,r.memory.textures++),it){J.__webglFramebuffer=[];for(let St=0;St<6;St++)if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer[St]=[];for(let Pt=0;Pt<C.mipmaps.length;Pt++)J.__webglFramebuffer[St][Pt]=i.createFramebuffer()}else J.__webglFramebuffer[St]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer=[];for(let St=0;St<C.mipmaps.length;St++)J.__webglFramebuffer[St]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let St=0,Pt=ht.length;St<Pt;St++){const Qt=n.get(ht[St]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),r.memory.textures++)}if(I.samples>0&&Tt(I)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let St=0;St<ht.length;St++){const Pt=ht[St];J.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[St]);const Qt=o.convert(Pt.format,Pt.colorSpace),gt=o.convert(Pt.type),Nt=M(Pt.internalFormat,Qt,gt,Pt.colorSpace,I.isXRRenderTarget===!0),Yt=dt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,Nt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,J.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(J.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),et(i.TEXTURE_CUBE_MAP,C);for(let St=0;St<6;St++)if(C.mipmaps&&C.mipmaps.length>0)for(let Pt=0;Pt<C.mipmaps.length;Pt++)at(J.__webglFramebuffer[St][Pt],I,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pt);else at(J.__webglFramebuffer[St],I,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);p(C)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let St=0,Pt=ht.length;St<Pt;St++){const Qt=ht[St],gt=n.get(Qt);e.bindTexture(i.TEXTURE_2D,gt.__webglTexture),et(i.TEXTURE_2D,Qt),at(J.__webglFramebuffer,I,Qt,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),p(Qt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(St=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,st.__webglTexture),et(St,C),C.mipmaps&&C.mipmaps.length>0)for(let Pt=0;Pt<C.mipmaps.length;Pt++)at(J.__webglFramebuffer[Pt],I,C,i.COLOR_ATTACHMENT0,St,Pt);else at(J.__webglFramebuffer,I,C,i.COLOR_ATTACHMENT0,St,0);p(C)&&m(St),e.unbindTexture()}I.depthBuffer&&Ft(I)}function K(I){const C=I.textures;for(let J=0,st=C.length;J<st;J++){const ht=C[J];if(p(ht)){const it=y(I),Lt=n.get(ht).__webglTexture;e.bindTexture(it,Lt),m(it),e.unbindTexture()}}}const Q=[],P=[];function mt(I){if(I.samples>0){if(Tt(I)===!1){const C=I.textures,J=I.width,st=I.height;let ht=i.COLOR_BUFFER_BIT;const it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(I),St=C.length>1;if(St)for(let Pt=0;Pt<C.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Pt=0;Pt<C.length;Pt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Pt]);const Qt=n.get(C[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,J,st,0,0,J,st,ht,i.NEAREST),c===!0&&(Q.length=0,P.length=0,Q.push(i.COLOR_ATTACHMENT0+Pt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Q.push(it),P.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let Pt=0;Pt<C.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Pt]);const Qt=n.get(C[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const C=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function dt(I){return Math.min(s.maxSamples,I.samples)}function Tt(I){const C=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function vt(I){const C=r.render.frame;u.get(I)!==C&&(u.set(I,C),I.update())}function Wt(I,C){const J=I.colorSpace,st=I.format,ht=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==Yi&&J!==Zn&&(ye.getTransfer(J)===Ce?(st!==wn||ht!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),C}function Rt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=H,this.setTexture2DArray=L,this.setTexture3D=O,this.setTextureCube=B,this.rebindTextures=yt,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=at,this.useMultisampledRTT=Tt}function _m(i,t){function e(n,s=Zn){let o;const r=ye.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===jr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return i.BYTE;if(n===qc)return i.SHORT;if(n===fs)return i.UNSIGNED_SHORT;if(n===Kr)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===ys)return i.HALF_FLOAT;if(n===$c)return i.ALPHA;if(n===Zc)return i.RGB;if(n===wn)return i.RGBA;if(n===Jc)return i.LUMINANCE;if(n===Kc)return i.LUMINANCE_ALPHA;if(n===zi)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===ta)return i.RED;if(n===ea)return i.RED_INTEGER;if(n===jc)return i.RG;if(n===na)return i.RG_INTEGER;if(n===ia)return i.RGBA_INTEGER;if(n===oo||n===ro||n===ao||n===co)if(r===Ce)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===oo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ro)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ao)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===oo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ro)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ao)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_r||n===xr||n===vr||n===Mr)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===_r)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sr||n===yr||n===wr)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Sr||n===yr)return r===Ce?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===wr)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Er||n===br||n===Tr||n===Ar||n===Cr||n===Rr||n===Pr||n===Lr||n===Dr||n===Ir||n===Ur||n===Nr||n===Fr||n===Or)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Er)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===br)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tr)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ar)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cr)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rr)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pr)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lr)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dr)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ir)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ur)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nr)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fr)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Or)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lo||n===Br||n===zr)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===lo)return r===Ce?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Br)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zr)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qc||n===Hr||n===Gr||n===kr)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===lo)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Hr)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kr)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const xm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vm=`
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

}`;class Mm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new en,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Hn({vertexShader:xm,fragmentShader:vm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new nt(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sm extends Zi{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const x=new Mm,p=e.getContextAttributes();let m=null,y=null;const M=[],_=[],b=new Ut;let w=null;const E=new pn;E.viewport=new Re;const R=new pn;R.viewport=new Re;const S=[E,R],v=new Hh;let T=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ot=M[X];return ot===void 0&&(ot=new ko,M[X]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(X){let ot=M[X];return ot===void 0&&(ot=new ko,M[X]=ot),ot.getGripSpace()},this.getHand=function(X){let ot=M[X];return ot===void 0&&(ot=new ko,M[X]=ot),ot.getHandSpace()};function U(X){const ot=_.indexOf(X.inputSource);if(ot===-1)return;const at=M[ot];at!==void 0&&(at.update(X.inputSource,X.frame,l||r),at.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",H);for(let X=0;X<M.length;X++){const ot=_[X];ot!==null&&(_[X]=null,M[X].disconnect(ot))}T=null,D=null,x.reset(),t.setRenderTarget(m),f=null,d=null,h=null,s=null,y=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",z),s.addEventListener("inputsourceschange",H),p.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,rt=null,Et=null;p.depth&&(Et=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=p.stencil?qi:zi,rt=p.stencil?Xi:pi);const Ft={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:o};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new mi(d.textureWidth,d.textureHeight,{format:wn,type:zn,depthTexture:new dl(d.textureWidth,d.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const at={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new mi(f.framebufferWidth,f.framebufferHeight,{format:wn,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(X){for(let ot=0;ot<X.removed.length;ot++){const at=X.removed[ot],rt=_.indexOf(at);rt>=0&&(_[rt]=null,M[rt].disconnect(at))}for(let ot=0;ot<X.added.length;ot++){const at=X.added[ot];let rt=_.indexOf(at);if(rt===-1){for(let Ft=0;Ft<M.length;Ft++)if(Ft>=_.length){_.push(at),rt=Ft;break}else if(_[Ft]===null){_[Ft]=at,rt=Ft;break}if(rt===-1)break}const Et=M[rt];Et&&Et.connect(at)}}const L=new G,O=new G;function B(X,ot,at){L.setFromMatrixPosition(ot.matrixWorld),O.setFromMatrixPosition(at.matrixWorld);const rt=L.distanceTo(O),Et=ot.projectionMatrix.elements,Ft=at.projectionMatrix.elements,yt=Et[14]/(Et[10]-1),qt=Et[14]/(Et[10]+1),K=(Et[9]+1)/Et[5],Q=(Et[9]-1)/Et[5],P=(Et[8]-1)/Et[0],mt=(Ft[8]+1)/Ft[0],dt=yt*P,Tt=yt*mt,vt=rt/(-P+mt),Wt=vt*-P;if(ot.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Wt),X.translateZ(vt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Et[10]===-1)X.projectionMatrix.copy(ot.projectionMatrix),X.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const Rt=yt+vt,I=qt+vt,C=dt-Wt,J=Tt+(rt-Wt),st=K*qt/I*Rt,ht=Q*qt/I*Rt;X.projectionMatrix.makePerspective(C,J,st,ht,Rt,I),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Y(X,ot){ot===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ot.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ot=X.near,at=X.far;x.texture!==null&&(x.depthNear>0&&(ot=x.depthNear),x.depthFar>0&&(at=x.depthFar)),v.near=R.near=E.near=ot,v.far=R.far=E.far=at,(T!==v.near||D!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),T=v.near,D=v.far),E.layers.mask=X.layers.mask|2,R.layers.mask=X.layers.mask|4,v.layers.mask=E.layers.mask|R.layers.mask;const rt=X.parent,Et=v.cameras;Y(v,rt);for(let Ft=0;Ft<Et.length;Ft++)Y(Et[Ft],rt);Et.length===2?B(v,E,R):v.projectionMatrix.copy(E.projectionMatrix),V(X,v,rt)};function V(X,ot,at){at===null?X.matrix.copy(ot.matrixWorld):(X.matrix.copy(at.matrixWorld),X.matrix.invert(),X.matrix.multiply(ot.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ot.projectionMatrix),X.projectionMatrixInverse.copy(ot.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Vr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let Z=null;function et(X,ot){if(u=ot.getViewerPose(l||r),g=ot,u!==null){const at=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let rt=!1;at.length!==v.cameras.length&&(v.cameras.length=0,rt=!0);for(let yt=0;yt<at.length;yt++){const qt=at[yt];let K=null;if(f!==null)K=f.getViewport(qt);else{const P=h.getViewSubImage(d,qt);K=P.viewport,yt===0&&(t.setRenderTargetTextures(y,P.colorTexture,d.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(y))}let Q=S[yt];Q===void 0&&(Q=new pn,Q.layers.enable(yt),Q.viewport=new Re,S[yt]=Q),Q.matrix.fromArray(qt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(qt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(K.x,K.y,K.width,K.height),yt===0&&(v.matrix.copy(Q.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),rt===!0&&v.cameras.push(Q)}const Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){const yt=h.getDepthInformation(at[0]);yt&&yt.isValid&&yt.texture&&x.init(t,yt,s.renderState)}}for(let at=0;at<M.length;at++){const rt=_[at],Et=M[at];rt!==null&&Et!==void 0&&Et.update(rt,ot,l||r)}Z&&Z(X,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}const xt=new yl;xt.setAnimationLoop(et),this.setAnimationLoop=function(X){Z=X},this.dispose=function(){}}}const ri=new Rn,ym=new Ae;function wm(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,cl(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,M,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),h(p,m)):m.isMeshPhongMaterial?(o(p,m),u(p,m)):m.isMeshStandardMaterial?(o(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),x(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,M):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===cn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===cn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=t.get(m),M=y.envMap,_=y.envMapRotation;M&&(p.envMap.value=M,ri.copy(_),ri.x*=-1,ri.y*=-1,ri.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),p.envMapRotation.value.setFromMatrix4(ym.makeRotationFromEuler(ri)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Em(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){const _=M.program;n.uniformBlockBinding(y,_)}function l(y,M){let _=s[y.id];_===void 0&&(g(y),_=u(y),s[y.id]=_,y.addEventListener("dispose",p));const b=M.program;n.updateUBOMapping(y,b);const w=t.render.frame;o[y.id]!==w&&(d(y),o[y.id]=w)}function u(y){const M=h();y.__bindingPointIndex=M;const _=i.createBuffer(),b=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function h(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const M=s[y.id],_=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,E=_.length;w<E;w++){const R=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,v=R.length;S<v;S++){const T=R[S];if(f(T,w,S,b)===!0){const D=T.__offset,U=Array.isArray(T.value)?T.value:[T.value];let z=0;for(let H=0;H<U.length;H++){const L=U[H],O=x(L);typeof L=="number"||typeof L=="boolean"?(T.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,D+z,T.__data)):L.isMatrix3?(T.__data[0]=L.elements[0],T.__data[1]=L.elements[1],T.__data[2]=L.elements[2],T.__data[3]=0,T.__data[4]=L.elements[3],T.__data[5]=L.elements[4],T.__data[6]=L.elements[5],T.__data[7]=0,T.__data[8]=L.elements[6],T.__data[9]=L.elements[7],T.__data[10]=L.elements[8],T.__data[11]=0):(L.toArray(T.__data,z),z+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,M,_,b){const w=y.value,E=M+"_"+_;if(b[E]===void 0)return typeof w=="number"||typeof w=="boolean"?b[E]=w:b[E]=w.clone(),!0;{const R=b[E];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return b[E]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(y){const M=y.uniforms;let _=0;const b=16;for(let E=0,R=M.length;E<R;E++){const S=Array.isArray(M[E])?M[E]:[M[E]];for(let v=0,T=S.length;v<T;v++){const D=S[v],U=Array.isArray(D.value)?D.value:[D.value];for(let z=0,H=U.length;z<H;z++){const L=U[z],O=x(L),B=_%b,Y=B%O.boundary,V=B+Y;_+=Y,V!==0&&b-V<O.storage&&(_+=b-V),D.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=O.storage}}}const w=_%b;return w>0&&(_+=b-w),y.__size=_,y.__cache={},this}function x(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function p(y){const M=y.target;M.removeEventListener("dispose",p);const _=r.indexOf(M.__bindingPointIndex);r.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function m(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class bm{constructor(t={}){const{canvas:e=mu(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Le,this.toneMapping=Kn,this.toneMappingExposure=1;const _=this;let b=!1,w=0,E=0,R=null,S=-1,v=null;const T=new Re,D=new Re;let U=null;const z=new fe(0);let H=0,L=e.width,O=e.height,B=1,Y=null,V=null;const Z=new Re(0,0,L,O),et=new Re(0,0,L,O);let xt=!1;const X=new ca;let ot=!1,at=!1;this.transmissionResolutionScale=1;const rt=new Ae,Et=new Ae,Ft=new G,yt=new Re,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let K=!1;function Q(){return R===null?B:1}let P=n;function mt(A,k){return e.getContext(A,k)}try{const A={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Jr}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",wt,!1),P===null){const k="webgl2";if(P=mt(k,A),P===null)throw mt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let dt,Tt,vt,Wt,Rt,I,C,J,st,ht,it,Lt,St,Pt,Qt,gt,Nt,Yt,Zt,At,Jt,kt,se,W;function bt(){dt=new Np(P),dt.init(),kt=new _m(P,dt),Tt=new Cp(P,dt,t,kt),vt=new mm(P,dt),Tt.reverseDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),Wt=new Bp(P),Rt=new nm,I=new gm(P,dt,vt,Rt,Tt,kt,Wt),C=new Pp(_),J=new Up(_),st=new Vh(P),se=new Tp(P,st),ht=new Fp(P,st,Wt,se),it=new Hp(P,ht,st,Wt),Zt=new zp(P,Tt,I),gt=new Rp(Rt),Lt=new em(_,C,J,dt,Tt,se,gt),St=new wm(_,Rt),Pt=new sm,Qt=new um(dt),Yt=new bp(_,C,J,vt,it,f,c),Nt=new fm(_,it,Tt),W=new Em(P,Wt,Tt,vt),At=new Ap(P,dt,Wt),Jt=new Op(P,dt,Wt),Wt.programs=Lt.programs,_.capabilities=Tt,_.extensions=dt,_.properties=Rt,_.renderLists=Pt,_.shadowMap=Nt,_.state=vt,_.info=Wt}bt();const tt=new Sm(_,P);this.xr=tt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const A=dt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=dt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(A){A!==void 0&&(B=A,this.setSize(L,O,!1))},this.getSize=function(A){return A.set(L,O)},this.setSize=function(A,k,q=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=A,O=k,e.width=Math.floor(A*B),e.height=Math.floor(k*B),q===!0&&(e.style.width=A+"px",e.style.height=k+"px"),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(L*B,O*B).floor()},this.setDrawingBufferSize=function(A,k,q){L=A,O=k,B=q,e.width=Math.floor(A*q),e.height=Math.floor(k*q),this.setViewport(0,0,A,k)},this.getCurrentViewport=function(A){return A.copy(T)},this.getViewport=function(A){return A.copy(Z)},this.setViewport=function(A,k,q,$){A.isVector4?Z.set(A.x,A.y,A.z,A.w):Z.set(A,k,q,$),vt.viewport(T.copy(Z).multiplyScalar(B).round())},this.getScissor=function(A){return A.copy(et)},this.setScissor=function(A,k,q,$){A.isVector4?et.set(A.x,A.y,A.z,A.w):et.set(A,k,q,$),vt.scissor(D.copy(et).multiplyScalar(B).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(A){vt.setScissorTest(xt=A)},this.setOpaqueSort=function(A){Y=A},this.setTransparentSort=function(A){V=A},this.getClearColor=function(A){return A.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor(...arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,q=!0){let $=0;if(A){let N=!1;if(R!==null){const j=R.texture.format;N=j===ia||j===na||j===ea}if(N){const j=R.texture.type,ut=j===zn||j===pi||j===fs||j===Xi||j===jr||j===Qr,ft=Yt.getClearColor(),pt=Yt.getClearAlpha(),Dt=ft.r,Ct=ft.g,_t=ft.b;ut?(g[0]=Dt,g[1]=Ct,g[2]=_t,g[3]=pt,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Dt,x[1]=Ct,x[2]=_t,x[3]=pt,P.clearBufferiv(P.COLOR,0,x))}else $|=P.COLOR_BUFFER_BIT}k&&($|=P.DEPTH_BUFFER_BIT),q&&($|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Yt.dispose(),Pt.dispose(),Qt.dispose(),Rt.dispose(),C.dispose(),J.dispose(),it.dispose(),se.dispose(),W.dispose(),Lt.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",ze),tt.removeEventListener("sessionend",be),Pe.stop()};function lt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const A=Wt.autoReset,k=Nt.enabled,q=Nt.autoUpdate,$=Nt.needsUpdate,N=Nt.type;bt(),Wt.autoReset=A,Nt.enabled=k,Nt.autoUpdate=q,Nt.needsUpdate=$,Nt.type=N}function wt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Gt(A){const k=A.target;k.removeEventListener("dispose",Gt),oe(k)}function oe(A){le(A),Rt.remove(A)}function le(A){const k=Rt.get(A).programs;k!==void 0&&(k.forEach(function(q){Lt.releaseProgram(q)}),A.isShaderMaterial&&Lt.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,q,$,N,j){k===null&&(k=qt);const ut=N.isMesh&&N.matrixWorld.determinant()<0,ft=Mt(A,k,q,$,N);vt.setMaterial($,ut);let pt=q.index,Dt=1;if($.wireframe===!0){if(pt=ht.getWireframeAttribute(q),pt===void 0)return;Dt=2}const Ct=q.drawRange,_t=q.attributes.position;let It=Ct.start*Dt,$t=(Ct.start+Ct.count)*Dt;j!==null&&(It=Math.max(It,j.start*Dt),$t=Math.min($t,(j.start+j.count)*Dt)),pt!==null?(It=Math.max(It,0),$t=Math.min($t,pt.count)):_t!=null&&(It=Math.max(It,0),$t=Math.min($t,_t.count));const te=$t-It;if(te<0||te===1/0)return;se.setup(N,$,ft,q,pt);let ne,Kt=At;if(pt!==null&&(ne=st.get(pt),Kt=Jt,Kt.setIndex(ne)),N.isMesh)$.wireframe===!0?(vt.setLineWidth($.wireframeLinewidth*Q()),Kt.setMode(P.LINES)):Kt.setMode(P.TRIANGLES);else if(N.isLine){let zt=$.linewidth;zt===void 0&&(zt=1),vt.setLineWidth(zt*Q()),N.isLineSegments?Kt.setMode(P.LINES):N.isLineLoop?Kt.setMode(P.LINE_LOOP):Kt.setMode(P.LINE_STRIP)}else N.isPoints?Kt.setMode(P.POINTS):N.isSprite&&Kt.setMode(P.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ai("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Kt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))Kt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const zt=N._multiDrawStarts,Se=N._multiDrawCounts,re=N._multiDrawCount,Ie=pt?st.get(pt).bytesPerElement:1,hn=Rt.get($).currentProgram.getUniforms();for(let ke=0;ke<re;ke++)hn.setValue(P,"_gl_DrawID",ke),Kt.render(zt[ke]/Ie,Se[ke])}else if(N.isInstancedMesh)Kt.renderInstances(It,te,N.count);else if(q.isInstancedBufferGeometry){const zt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Se=Math.min(q.instanceCount,zt);Kt.renderInstances(It,te,Se)}else Kt.render(It,te)};function jt(A,k,q){A.transparent===!0&&A.side===on&&A.forceSinglePass===!1?(A.side=cn,A.needsUpdate=!0,Ht(A,k,q),A.side=Qn,A.needsUpdate=!0,Ht(A,k,q),A.side=on):Ht(A,k,q)}this.compile=function(A,k,q=null){q===null&&(q=A),m=Qt.get(q),m.init(k),M.push(m),q.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),A!==q&&A.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();const $=new Set;return A.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const j=N.material;if(j)if(Array.isArray(j))for(let ut=0;ut<j.length;ut++){const ft=j[ut];jt(ft,q,N),$.add(ft)}else jt(j,q,N),$.add(j)}),m=M.pop(),$},this.compileAsync=function(A,k,q=null){const $=this.compile(A,k,q);return new Promise(N=>{function j(){if($.forEach(function(ut){Rt.get(ut).currentProgram.isReady()&&$.delete(ut)}),$.size===0){N(A);return}setTimeout(j,10)}dt.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let he=null;function Ee(A){he&&he(A)}function ze(){Pe.stop()}function be(){Pe.start()}const Pe=new yl;Pe.setAnimationLoop(Ee),typeof self<"u"&&Pe.setContext(self),this.setAnimationLoop=function(A){he=A,tt.setAnimationLoop(A),A===null?Pe.stop():Pe.start()},tt.addEventListener("sessionstart",ze),tt.addEventListener("sessionend",be),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(k),k=tt.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,k,R),m=Qt.get(A,M.length),m.init(k),M.push(m),Et.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),X.setFromProjectionMatrix(Et),at=this.localClippingEnabled,ot=gt.init(this.clippingPlanes,at),p=Pt.get(A,y.length),p.init(),y.push(p),tt.enabled===!0&&tt.isPresenting===!0){const j=_.xr.getDepthSensingMesh();j!==null&&He(j,k,-1/0,_.sortObjects)}He(A,k,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(Y,V),K=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,K&&Yt.addToRenderList(p,A),this.info.render.frame++,ot===!0&&gt.beginShadows();const q=m.state.shadowsArray;Nt.render(q,A,k),ot===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=p.opaque,N=p.transmissive;if(m.setupLights(),k.isArrayCamera){const j=k.cameras;if(N.length>0)for(let ut=0,ft=j.length;ut<ft;ut++){const pt=j[ut];Xe($,N,A,pt)}K&&Yt.render(A);for(let ut=0,ft=j.length;ut<ft;ut++){const pt=j[ut];We(p,A,pt,pt.viewport)}}else N.length>0&&Xe($,N,A,k),K&&Yt.render(A),We(p,A,k);R!==null&&E===0&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(_,A,k),se.resetDefaultState(),S=-1,v=null,M.pop(),M.length>0?(m=M[M.length-1],ot===!0&&gt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function He(A,k,q,$){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||X.intersectsSprite(A)){$&&yt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Et);const ut=it.update(A),ft=A.material;ft.visible&&p.push(A,ut,ft,q,yt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||X.intersectsObject(A))){const ut=it.update(A),ft=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),yt.copy(A.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),yt.copy(ut.boundingSphere.center)),yt.applyMatrix4(A.matrixWorld).applyMatrix4(Et)),Array.isArray(ft)){const pt=ut.groups;for(let Dt=0,Ct=pt.length;Dt<Ct;Dt++){const _t=pt[Dt],It=ft[_t.materialIndex];It&&It.visible&&p.push(A,ut,It,q,yt.z,_t)}}else ft.visible&&p.push(A,ut,ft,q,yt.z,null)}}const j=A.children;for(let ut=0,ft=j.length;ut<ft;ut++)He(j[ut],k,q,$)}function We(A,k,q,$){const N=A.opaque,j=A.transmissive,ut=A.transparent;m.setupLightsView(q),ot===!0&&gt.setGlobalState(_.clippingPlanes,q),$&&vt.viewport(T.copy($)),N.length>0&&Ge(N,k,q),j.length>0&&Ge(j,k,q),ut.length>0&&Ge(ut,k,q),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Xe(A,k,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new mi(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?ys:zn,minFilter:fi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));const j=m.state.transmissionRenderTarget[$.id],ut=$.viewport||T;j.setSize(ut.z*_.transmissionResolutionScale,ut.w*_.transmissionResolutionScale);const ft=_.getRenderTarget();_.setRenderTarget(j),_.getClearColor(z),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),K&&Yt.render(q);const pt=_.toneMapping;_.toneMapping=Kn;const Dt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),ot===!0&&gt.setGlobalState(_.clippingPlanes,$),Ge(A,q,$),I.updateMultisampleRenderTarget(j),I.updateRenderTargetMipmap(j),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let _t=0,It=k.length;_t<It;_t++){const $t=k[_t],te=$t.object,ne=$t.geometry,Kt=$t.material,zt=$t.group;if(Kt.side===on&&te.layers.test($.layers)){const Se=Kt.side;Kt.side=cn,Kt.needsUpdate=!0,Fe(te,q,$,ne,Kt,zt),Kt.side=Se,Kt.needsUpdate=!0,Ct=!0}}Ct===!0&&(I.updateMultisampleRenderTarget(j),I.updateRenderTargetMipmap(j))}_.setRenderTarget(ft),_.setClearColor(z,H),Dt!==void 0&&($.viewport=Dt),_.toneMapping=pt}function Ge(A,k,q){const $=k.isScene===!0?k.overrideMaterial:null;for(let N=0,j=A.length;N<j;N++){const ut=A[N],ft=ut.object,pt=ut.geometry,Dt=$===null?ut.material:$,Ct=ut.group;ft.layers.test(q.layers)&&Fe(ft,k,q,pt,Dt,Ct)}}function Fe(A,k,q,$,N,j){A.onBeforeRender(_,k,q,$,N,j),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),N.onBeforeRender(_,k,q,$,A,j),N.transparent===!0&&N.side===on&&N.forceSinglePass===!1?(N.side=cn,N.needsUpdate=!0,_.renderBufferDirect(q,k,$,N,A,j),N.side=Qn,N.needsUpdate=!0,_.renderBufferDirect(q,k,$,N,A,j),N.side=on):_.renderBufferDirect(q,k,$,N,A,j),A.onAfterRender(_,k,q,$,N,j)}function Ht(A,k,q){k.isScene!==!0&&(k=qt);const $=Rt.get(A),N=m.state.lights,j=m.state.shadowsArray,ut=N.state.version,ft=Lt.getParameters(A,N.state,j,k,q),pt=Lt.getProgramCacheKey(ft);let Dt=$.programs;$.environment=A.isMeshStandardMaterial?k.environment:null,$.fog=k.fog,$.envMap=(A.isMeshStandardMaterial?J:C).get(A.envMap||$.environment),$.envMapRotation=$.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Dt===void 0&&(A.addEventListener("dispose",Gt),Dt=new Map,$.programs=Dt);let Ct=Dt.get(pt);if(Ct!==void 0){if($.currentProgram===Ct&&$.lightsStateVersion===ut)return xe(A,ft),Ct}else ft.uniforms=Lt.getUniforms(A),A.onBeforeCompile(ft,_),Ct=Lt.acquireProgram(ft,pt),Dt.set(pt,Ct),$.uniforms=ft.uniforms;const _t=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(_t.clippingPlanes=gt.uniform),xe(A,ft),$.needsLights=Vt(A),$.lightsStateVersion=ut,$.needsLights&&(_t.ambientLightColor.value=N.state.ambient,_t.lightProbe.value=N.state.probe,_t.directionalLights.value=N.state.directional,_t.directionalLightShadows.value=N.state.directionalShadow,_t.spotLights.value=N.state.spot,_t.spotLightShadows.value=N.state.spotShadow,_t.rectAreaLights.value=N.state.rectArea,_t.ltc_1.value=N.state.rectAreaLTC1,_t.ltc_2.value=N.state.rectAreaLTC2,_t.pointLights.value=N.state.point,_t.pointLightShadows.value=N.state.pointShadow,_t.hemisphereLights.value=N.state.hemi,_t.directionalShadowMap.value=N.state.directionalShadowMap,_t.directionalShadowMatrix.value=N.state.directionalShadowMatrix,_t.spotShadowMap.value=N.state.spotShadowMap,_t.spotLightMatrix.value=N.state.spotLightMatrix,_t.spotLightMap.value=N.state.spotLightMap,_t.pointShadowMap.value=N.state.pointShadowMap,_t.pointShadowMatrix.value=N.state.pointShadowMatrix),$.currentProgram=Ct,$.uniformsList=null,Ct}function ie(A){if(A.uniformsList===null){const k=A.currentProgram.getUniforms();A.uniformsList=ho.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function xe(A,k){const q=Rt.get(A);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function Mt(A,k,q,$,N){k.isScene!==!0&&(k=qt),I.resetTextureUnits();const j=k.fog,ut=$.isMeshStandardMaterial?k.environment:null,ft=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Yi,pt=($.isMeshStandardMaterial?J:C).get($.envMap||ut),Dt=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ct=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),_t=!!q.morphAttributes.position,It=!!q.morphAttributes.normal,$t=!!q.morphAttributes.color;let te=Kn;$.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(te=_.toneMapping);const ne=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Kt=ne!==void 0?ne.length:0,zt=Rt.get($),Se=m.state.lights;if(ot===!0&&(at===!0||A!==v)){const Ve=A===v&&$.id===S;gt.setState($,A,Ve)}let re=!1;$.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Se.state.version||zt.outputColorSpace!==ft||N.isBatchedMesh&&zt.batching===!1||!N.isBatchedMesh&&zt.batching===!0||N.isBatchedMesh&&zt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&zt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&zt.instancing===!1||!N.isInstancedMesh&&zt.instancing===!0||N.isSkinnedMesh&&zt.skinning===!1||!N.isSkinnedMesh&&zt.skinning===!0||N.isInstancedMesh&&zt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&zt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&zt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&zt.instancingMorph===!1&&N.morphTexture!==null||zt.envMap!==pt||$.fog===!0&&zt.fog!==j||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==gt.numPlanes||zt.numIntersection!==gt.numIntersection)||zt.vertexAlphas!==Dt||zt.vertexTangents!==Ct||zt.morphTargets!==_t||zt.morphNormals!==It||zt.morphColors!==$t||zt.toneMapping!==te||zt.morphTargetsCount!==Kt)&&(re=!0):(re=!0,zt.__version=$.version);let Ie=zt.currentProgram;re===!0&&(Ie=Ht($,k,N));let hn=!1,ke=!1,rn=!1;const we=Ie.getUniforms(),Ue=zt.uniforms;if(vt.useProgram(Ie.program)&&(hn=!0,ke=!0,rn=!0),$.id!==S&&(S=$.id,ke=!0),hn||v!==A){vt.buffers.depth.getReversed()?(rt.copy(A.projectionMatrix),_u(rt),xu(rt),we.setValue(P,"projectionMatrix",rt)):we.setValue(P,"projectionMatrix",A.projectionMatrix),we.setValue(P,"viewMatrix",A.matrixWorldInverse);const $e=we.map.cameraPosition;$e!==void 0&&$e.setValue(P,Ft.setFromMatrixPosition(A.matrixWorld)),Tt.logarithmicDepthBuffer&&we.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&we.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),v!==A&&(v=A,ke=!0,rn=!0)}if(N.isSkinnedMesh){we.setOptional(P,N,"bindMatrix"),we.setOptional(P,N,"bindMatrixInverse");const Ve=N.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),we.setValue(P,"boneTexture",Ve.boneTexture,I))}N.isBatchedMesh&&(we.setOptional(P,N,"batchingTexture"),we.setValue(P,"batchingTexture",N._matricesTexture,I),we.setOptional(P,N,"batchingIdTexture"),we.setValue(P,"batchingIdTexture",N._indirectTexture,I),we.setOptional(P,N,"batchingColorTexture"),N._colorsTexture!==null&&we.setValue(P,"batchingColorTexture",N._colorsTexture,I));const Qe=q.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&Zt.update(N,q,Ie),(ke||zt.receiveShadow!==N.receiveShadow)&&(zt.receiveShadow=N.receiveShadow,we.setValue(P,"receiveShadow",N.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Ue.envMap.value=pt,Ue.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&k.environment!==null&&(Ue.envMapIntensity.value=k.environmentIntensity),ke&&(we.setValue(P,"toneMappingExposure",_.toneMappingExposure),zt.needsLights&&Xt(Ue,rn),j&&$.fog===!0&&St.refreshFogUniforms(Ue,j),St.refreshMaterialUniforms(Ue,$,B,O,m.state.transmissionRenderTarget[A.id]),ho.upload(P,ie(zt),Ue,I)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ho.upload(P,ie(zt),Ue,I),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&we.setValue(P,"center",N.center),we.setValue(P,"modelViewMatrix",N.modelViewMatrix),we.setValue(P,"normalMatrix",N.normalMatrix),we.setValue(P,"modelMatrix",N.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Ve=$.uniformsGroups;for(let $e=0,bs=Ve.length;$e<bs;$e++){const kn=Ve[$e];W.update(kn,Ie),W.bind(kn,Ie)}}return Ie}function Xt(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Vt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,k,q){Rt.get(A.texture).__webglTexture=k,Rt.get(A.depthTexture).__webglTexture=q;const $=Rt.get(A);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=q===void 0,$.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,k){const q=Rt.get(A);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0};const ee=P.createFramebuffer();this.setRenderTarget=function(A,k=0,q=0){R=A,w=k,E=q;let $=!0,N=null,j=!1,ut=!1;if(A){const pt=Rt.get(A);if(pt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(P.FRAMEBUFFER,null),$=!1;else if(pt.__webglFramebuffer===void 0)I.setupRenderTarget(A);else if(pt.__hasExternalTextures)I.rebindTextures(A,Rt.get(A.texture).__webglTexture,Rt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const _t=A.depthTexture;if(pt.__boundDepthTexture!==_t){if(_t!==null&&Rt.has(_t)&&(A.width!==_t.image.width||A.height!==_t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(A)}}const Dt=A.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(ut=!0);const Ct=Rt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ct[k])?N=Ct[k][q]:N=Ct[k],j=!0):A.samples>0&&I.useMultisampledRTT(A)===!1?N=Rt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ct)?N=Ct[q]:N=Ct,T.copy(A.viewport),D.copy(A.scissor),U=A.scissorTest}else T.copy(Z).multiplyScalar(B).floor(),D.copy(et).multiplyScalar(B).floor(),U=xt;if(q!==0&&(N=ee),vt.bindFramebuffer(P.FRAMEBUFFER,N)&&$&&vt.drawBuffers(A,N),vt.viewport(T),vt.scissor(D),vt.setScissorTest(U),j){const pt=Rt.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+k,pt.__webglTexture,q)}else if(ut){const pt=Rt.get(A.texture),Dt=k;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,pt.__webglTexture,q,Dt)}else if(A!==null&&q!==0){const pt=Rt.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pt.__webglTexture,q)}S=-1},this.readRenderTargetPixels=function(A,k,q,$,N,j,ut){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=Rt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ut!==void 0&&(ft=ft[ut]),ft){vt.bindFramebuffer(P.FRAMEBUFFER,ft);try{const pt=A.texture,Dt=pt.format,Ct=pt.type;if(!Tt.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-$&&q>=0&&q<=A.height-N&&P.readPixels(k,q,$,N,kt.convert(Dt),kt.convert(Ct),j)}finally{const pt=R!==null?Rt.get(R).__webglFramebuffer:null;vt.bindFramebuffer(P.FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(A,k,q,$,N,j,ut){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=Rt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ut!==void 0&&(ft=ft[ut]),ft){const pt=A.texture,Dt=pt.format,Ct=pt.type;if(!Tt.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=A.width-$&&q>=0&&q<=A.height-N){vt.bindFramebuffer(P.FRAMEBUFFER,ft);const _t=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,_t),P.bufferData(P.PIXEL_PACK_BUFFER,j.byteLength,P.STREAM_READ),P.readPixels(k,q,$,N,kt.convert(Dt),kt.convert(Ct),0);const It=R!==null?Rt.get(R).__webglFramebuffer:null;vt.bindFramebuffer(P.FRAMEBUFFER,It);const $t=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await gu(P,$t,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,_t),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,j),P.deleteBuffer(_t),P.deleteSync($t),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,k=null,q=0){A.isTexture!==!0&&(ai("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,A=arguments[1]);const $=Math.pow(2,-q),N=Math.floor(A.image.width*$),j=Math.floor(A.image.height*$),ut=k!==null?k.x:0,ft=k!==null?k.y:0;I.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,ut,ft,N,j),vt.unbindTexture()};const ae=P.createFramebuffer(),ce=P.createFramebuffer();this.copyTextureToTexture=function(A,k,q=null,$=null,N=0,j=null){A.isTexture!==!0&&(ai("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,A=arguments[1],k=arguments[2],j=arguments[3]||0,q=null),j===null&&(N!==0?(ai("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),j=N,N=0):j=0);let ut,ft,pt,Dt,Ct,_t,It,$t,te;const ne=A.isCompressedTexture?A.mipmaps[j]:A.image;if(q!==null)ut=q.max.x-q.min.x,ft=q.max.y-q.min.y,pt=q.isBox3?q.max.z-q.min.z:1,Dt=q.min.x,Ct=q.min.y,_t=q.isBox3?q.min.z:0;else{const Qe=Math.pow(2,-N);ut=Math.floor(ne.width*Qe),ft=Math.floor(ne.height*Qe),A.isDataArrayTexture?pt=ne.depth:A.isData3DTexture?pt=Math.floor(ne.depth*Qe):pt=1,Dt=0,Ct=0,_t=0}$!==null?(It=$.x,$t=$.y,te=$.z):(It=0,$t=0,te=0);const Kt=kt.convert(k.format),zt=kt.convert(k.type);let Se;k.isData3DTexture?(I.setTexture3D(k,0),Se=P.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(I.setTexture2DArray(k,0),Se=P.TEXTURE_2D_ARRAY):(I.setTexture2D(k,0),Se=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,k.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,k.unpackAlignment);const re=P.getParameter(P.UNPACK_ROW_LENGTH),Ie=P.getParameter(P.UNPACK_IMAGE_HEIGHT),hn=P.getParameter(P.UNPACK_SKIP_PIXELS),ke=P.getParameter(P.UNPACK_SKIP_ROWS),rn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ne.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ne.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Dt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ct),P.pixelStorei(P.UNPACK_SKIP_IMAGES,_t);const we=A.isDataArrayTexture||A.isData3DTexture,Ue=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){const Qe=Rt.get(A),Ve=Rt.get(k),$e=Rt.get(Qe.__renderTarget),bs=Rt.get(Ve.__renderTarget);vt.bindFramebuffer(P.READ_FRAMEBUFFER,$e.__webglFramebuffer),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,bs.__webglFramebuffer);for(let kn=0;kn<pt;kn++)we&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.get(A).__webglTexture,N,_t+kn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.get(k).__webglTexture,j,te+kn)),P.blitFramebuffer(Dt,Ct,ut,ft,It,$t,ut,ft,P.DEPTH_BUFFER_BIT,P.NEAREST);vt.bindFramebuffer(P.READ_FRAMEBUFFER,null),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(N!==0||A.isRenderTargetTexture||Rt.has(A)){const Qe=Rt.get(A),Ve=Rt.get(k);vt.bindFramebuffer(P.READ_FRAMEBUFFER,ae),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,ce);for(let $e=0;$e<pt;$e++)we?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Qe.__webglTexture,N,_t+$e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Qe.__webglTexture,N),Ue?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ve.__webglTexture,j,te+$e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ve.__webglTexture,j),N!==0?P.blitFramebuffer(Dt,Ct,ut,ft,It,$t,ut,ft,P.COLOR_BUFFER_BIT,P.NEAREST):Ue?P.copyTexSubImage3D(Se,j,It,$t,te+$e,Dt,Ct,ut,ft):P.copyTexSubImage2D(Se,j,It,$t,Dt,Ct,ut,ft);vt.bindFramebuffer(P.READ_FRAMEBUFFER,null),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Ue?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(Se,j,It,$t,te,ut,ft,pt,Kt,zt,ne.data):k.isCompressedArrayTexture?P.compressedTexSubImage3D(Se,j,It,$t,te,ut,ft,pt,Kt,ne.data):P.texSubImage3D(Se,j,It,$t,te,ut,ft,pt,Kt,zt,ne):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,j,It,$t,ut,ft,Kt,zt,ne.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,j,It,$t,ne.width,ne.height,Kt,ne.data):P.texSubImage2D(P.TEXTURE_2D,j,It,$t,ut,ft,Kt,zt,ne);P.pixelStorei(P.UNPACK_ROW_LENGTH,re),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ie),P.pixelStorei(P.UNPACK_SKIP_PIXELS,hn),P.pixelStorei(P.UNPACK_SKIP_ROWS,ke),P.pixelStorei(P.UNPACK_SKIP_IMAGES,rn),j===0&&k.generateMipmaps&&P.generateMipmap(Se),vt.unbindTexture()},this.copyTextureToTexture3D=function(A,k,q=null,$=null,N=0){return A.isTexture!==!0&&(ai("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,$=arguments[1]||null,A=arguments[2],k=arguments[3],N=arguments[4]||0),ai('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,k,q,$,N)},this.initRenderTarget=function(A){Rt.get(A).__webglFramebuffer===void 0&&I.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?I.setTextureCube(A,0):A.isData3DTexture?I.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?I.setTexture2DArray(A,0):I.setTexture2D(A,0),vt.unbindTexture()},this.resetState=function(){w=0,E=0,R=null,vt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}}function vi(i){let t=i>>>0;return function(){t+=1831565813;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}function _e(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function Oe(i,t=!0){return i.wrapS=ds,i.wrapT=ds,i.anisotropy=8,t&&(i.colorSpace=Le),i.needsUpdate=!0,i}function Cc(i,t,e={}){const s=vi(i),o=_e(512,512),r=_e(512,512),a=o.getContext("2d"),c=r.getContext("2d");a.fillStyle=t.mortar,a.fillRect(0,0,512,512),c.fillStyle="#383838",c.fillRect(0,0,512,512);const l=e.rows||14,u=512/l,h=e.gap||3.5;for(let d=0;d<l;d++){const f=d*u,g=u-h;let x=-s()*48;for(;x<560;){const p=e.ashlar?58+s()*54:38+s()*64,m=p-h,y=e.ashlar?(s()-.5)*1.6:(s()-.5)*4.5,M=e.ashlar?(s()-.5)*1.5:(s()-.5)*5,_=t.stones[Math.floor(s()*t.stones.length)],b=.86+s()*.28,w=Math.min(255,Math.max(0,Math.round(_[0]*b))),E=Math.min(255,Math.max(0,Math.round(_[1]*b))),R=Math.min(255,Math.max(0,Math.round(_[2]*b))),S=v=>{const T=x+v,D=f+y+h*.5,U=Math.max(8,g+M),z=e.ashlar?2.5:5.5;a.beginPath(),a.roundRect(T,D,m,U,z),a.fillStyle=`rgb(${w},${E},${R})`,a.fill();const H=a.createLinearGradient(T,D,T,D+U);H.addColorStop(0,"rgba(255,248,236,0.12)"),H.addColorStop(.75,"rgba(0,0,0,0)"),H.addColorStop(1,"rgba(0,0,0,0.22)"),a.fillStyle=H,a.fill();for(let O=0;O<5;O++){const B=T+s()*m,Y=D+s()*U,V=1+s()*3;a.fillStyle=s()>.5?"rgba(255,250,240,0.06)":"rgba(30,28,22,0.09)",a.fillRect(B,Y,V,V)}const L=Math.round(145+s()*90);c.beginPath(),c.roundRect(T,D,m,U,z),c.fillStyle=`rgb(${L},${L},${L})`,c.fill()};S(0),x<0&&S(512),x+m>512&&S(-512),x+=p}}for(let d=0;d<3600;d++){const f=s()*512,g=s()*512,x=.04+s()*.07;a.fillStyle=s()>.5?`rgba(255,248,230,${x})`:`rgba(25,22,18,${x})`,a.fillRect(f,g,1.5,1.5)}return{map:Oe(new me(o),!0),bumpMap:Oe(new me(r),!1)}}function Rc(i,t="slate"){const n=vi(i),s=_e(512,512),o=_e(512,512),r=s.getContext("2d"),a=o.getContext("2d");if(t==="slate"){r.fillStyle="#2d3135",r.fillRect(0,0,512,512),a.fillStyle="#303030",a.fillRect(0,0,512,512);const c=18,l=512/c;for(let u=0;u<c;u++){const h=u*l;let d=-30+u%2*18;for(;d<542;){const f=34+n()*26,g=l-2,x=66+Math.floor(n()*34),p=Math.floor(n()*10),m=Math.floor(n()*12),y=x+p,M=x+3+Math.floor(p*.5),_=x+m;r.fillStyle=`rgb(${y},${M},${_})`,r.fillRect(d,h,f-2,g),n()>.86&&(r.fillStyle=`rgba(116, 128, 72, ${.18+n()*.22})`,r.fillRect(d+n()*6,h+n()*6,f*.45,g*.45)),r.fillStyle="rgba(10, 12, 14, 0.45)",r.fillRect(d,h+g-3,f-2,3);const b=Math.round(130+n()*90);a.fillStyle=`rgb(${b},${b},${b})`,a.fillRect(d,h,f-2,g-2),d+=f}}}else{r.fillStyle="#5a3a29",r.fillRect(0,0,512,512),a.fillStyle="#404040",a.fillRect(0,0,512,512);const c=16,l=10,u=512/c,h=512/l;for(let d=0;d<l;d++)for(let f=0;f<c;f++){const g=f*u,x=d*h,p=n(),m=Math.round(145+p*38),y=Math.round(86+p*26),M=Math.round(56+p*18),_=r.createLinearGradient(g,x,g+u,x);_.addColorStop(0,`rgb(${m-32},${y-20},${M-14})`),_.addColorStop(.45,`rgb(${m+12},${y+8},${M+5})`),_.addColorStop(1,`rgb(${m-40},${y-26},${M-18})`),r.fillStyle=_,r.fillRect(g,x,u,h-2),r.fillStyle="rgba(20,10,5,0.4)",r.fillRect(g,x+h-4,u,4);const b=a.createLinearGradient(g,x,g+u,x);b.addColorStop(0,"#3a3a3a"),b.addColorStop(.5,"#eaeaea"),b.addColorStop(1,"#3a3a3a"),a.fillStyle=b,a.fillRect(g,x,u,h-2)}}return{map:Oe(new me(s),!0),bumpMap:Oe(new me(o),!1)}}function Tm(){const t=vi(99123),e=_e(256,256),n=e.getContext("2d");n.fillStyle="#808080",n.fillRect(0,0,256,256);for(let o=0;o<6e3;o++){const r=Math.round(90+t()*80);n.fillStyle=`rgb(${r},${r},${r})`;const a=1+t()*3;n.fillRect(t()*256,t()*256,a,a)}const s=Oe(new me(e),!1);return s.repeat.set(90,90),s}function Am(){const t=[{mortar:"#8f8574",stones:[[176,162,141],[163,148,127],[184,173,152],[149,136,118]],opts:{rows:14,ashlar:!0,gap:3}},{mortar:"#77746d",stones:[[145,142,134],[130,127,120],[158,154,145],[120,118,112]],opts:{rows:15,ashlar:!1,gap:3.5}},{mortar:"#b2a896",stones:[[192,181,163],[176,165,148],[162,153,138],[200,190,174]],opts:{rows:13,ashlar:!1,gap:4.5}},{mortar:"#696054",stones:[[126,114,99],[112,102,89],[140,126,109],[104,94,82]],opts:{rows:16,ashlar:!1,gap:3.5}}].map((r,a)=>{const{map:c,bumpMap:l}=Cc(1e3+a*137,r,r.opts);return{map:c,bumpMap:l,createMaterial(u=1,h=1){const d=c.clone(),f=l.clone();return d.repeat.set(u,h),f.repeat.set(u,h),d.needsUpdate=!0,f.needsUpdate=!0,new Bt({map:d,bumpMap:f,bumpScale:.08,roughness:.92,metalness:.02})}}}),e=Rc(3001,"slate"),n=Rc(3009,"tile"),s=[e,n],o=Cc(777,{mortar:"#887f70",stones:[[168,157,139],[154,144,127],[179,169,151],[146,137,121]]},{rows:18,ashlar:!0,gap:2.5});return{stones:t,roofs:s,churchStone:o,groundDetailBump:Tm(),darkTimber:new Bt({color:4928805,roughness:.88,metalness:.02}),oakDoor:new Bt({color:3876376,roughness:.85,metalness:.05}),lintelStone:new Bt({color:10787465,roughness:.9,metalness:.02}),darkGlass:new Bt({color:1778730,roughness:.25,metalness:.35}),iron:new Bt({color:2500650,roughness:.55,metalness:.72}),shutterColors:[new Bt({color:3492666,roughness:.82}),new Bt({color:6044712,roughness:.82}),new Bt({color:3819862,roughness:.82})],belfryDark:new Bt({color:1381394,roughness:.95}),highlightLineMat:new hl({color:15052138,transparent:!0,opacity:.9}),...Cm(),...Pm(),...Lm(),...Dm()}}function Cm(){const i=vi(220194),t=512,e=_e(t,t),n=_e(t,t),s=e.getContext("2d"),o=n.getContext("2d");s.fillStyle="#904847",s.fillRect(0,0,t,t),o.fillStyle="#808080",o.fillRect(0,0,t,t);for(let v=0;v<65;v++){const T=i()*t,D=i()*t,U=36+i()*68,z=s.createRadialGradient(T,D,4,T,D,U),H=i()>.45;z.addColorStop(0,H?"rgba(164, 86, 80, 0.16)":"rgba(104, 48, 48, 0.18)"),z.addColorStop(1,"rgba(144, 72, 71, 0)"),s.fillStyle=z,s.fillRect(T-U,D-U,U*2,U*2)}for(let v=0;v<18e3;v++){const T=i()*t,D=i()*t,U=1.2+i()*3.1,z=i();z>.62?(s.fillStyle=`rgba(176, 98, 92, ${.22+i()*.25})`,o.fillStyle=`rgb(${200+Math.floor(i()*55)},${200+Math.floor(i()*55)},${200+Math.floor(i()*55)})`):z<.34?(s.fillStyle=`rgba(92, 42, 42, ${.25+i()*.28})`,o.fillStyle=`rgb(${40+Math.floor(i()*55)},${40+Math.floor(i()*55)},${40+Math.floor(i()*55)})`):(s.fillStyle=`rgba(146, 74, 72, ${.18+i()*.2})`,o.fillStyle=`rgb(${120+Math.floor(i()*45)},${120+Math.floor(i()*45)},${120+Math.floor(i()*45)})`),s.fillRect(T,D,U,U),o.fillRect(T,D,U,U)}const r=Oe(new me(e),!0),a=Oe(new me(n),!1),c=_e(512,64),l=c.getContext("2d");l.fillStyle="#eee9dd",l.fillRect(0,0,512,64),l.fillStyle="#b9b09e",l.fillRect(0,0,512,5),l.fillRect(0,59,512,5);for(let v=16;v<512;v+=32)l.fillStyle="#6f645d",l.beginPath(),l.arc(v,32,6.5,0,Math.PI*2),l.fill(),l.fillStyle="#dfd8ca",l.beginPath(),l.arc(v,32,2.8,0,Math.PI*2),l.fill(),l.fillStyle="#7e736b",l.beginPath(),l.moveTo(v+16,22),l.lineTo(v+21,32),l.lineTo(v+16,42),l.lineTo(v+11,32),l.closePath(),l.fill();const u=Oe(new me(c),!0);u.repeat.set(9,1);const h=_e(256,64),d=h.getContext("2d");d.clearRect(0,0,256,64),d.fillStyle="#efeae0",d.fillRect(0,0,256,36),d.fillStyle="#cfc7b7",d.fillRect(0,32,256,5),d.fillStyle="#efeae0";for(let v=0;v<256;v+=16)d.fillRect(v+2,36,9,19);const f=Oe(new me(h),!0);f.repeat.set(16,1);const g=_e(512,384),x=_e(512,384),p=g.getContext("2d"),m=x.getContext("2d");p.fillStyle="#6f472c",p.fillRect(0,0,512,384),m.fillStyle="#707070",m.fillRect(0,0,512,384);const y=32,M=512/y;for(let v=0;v<y;v++){const T=v*M,D=.88+i()*.24,U=Math.min(255,Math.round(126*D)),z=Math.min(255,Math.round(82*D)),H=Math.min(255,Math.round(52*D));p.fillStyle=`rgb(${U},${z},${H})`,p.fillRect(T+1,0,M-2.5,384),p.fillStyle="rgba(28, 16, 8, 0.55)",p.fillRect(T+M-2,0,2,384),m.fillStyle="#c8c8c8",m.fillRect(T+1,0,M-2.5,384),m.fillStyle="#242424",m.fillRect(T+M-2,0,2,384)}p.fillStyle="#26170d",p.fillRect(253,0,6,384);const _=p.createLinearGradient(0,310,0,384);_.addColorStop(0,"rgba(0,0,0,0)"),_.addColorStop(1,"rgba(20,14,10,0.38)"),p.fillStyle=_,p.fillRect(0,310,512,74),p.fillStyle="#737679";for(const v of[76,300])p.fillRect(0,v,130,12),p.fillRect(382,v,130,12),p.fillStyle="#404244",p.fillRect(0,v+10,130,3),p.fillRect(382,v+10,130,3),p.fillStyle="#737679";const b=new me(g);b.colorSpace=Le,b.anisotropy=8;const w=new me(x),E=_e(256,160),R=E.getContext("2d");R.clearRect(0,0,256,160),R.fillStyle="#9b9a94",R.beginPath(),R.moveTo(18,160),R.lineTo(14,108),R.quadraticCurveTo(40,74,82,82),R.quadraticCurveTo(118,52,162,66),R.quadraticCurveTo(212,58,224,106),R.quadraticCurveTo(240,132,236,160),R.closePath(),R.fill();for(let v=0;v<900;v++){const T=20+i()*210,D=65+i()*94;R.fillStyle=i()>.5?"rgba(215,212,202,0.12)":"rgba(65,64,60,0.16)",R.fillRect(T,D,2.5,2.5)}const S=new me(E);return S.colorSpace=Le,{c01Stucco:{map:r,bumpMap:a},c01FriezeMat:new Bt({map:u,roughness:.88,metalness:0}),c01DentilMat:new Bt({map:f,transparent:!0,alphaTest:.25,roughness:.85,metalness:0}),c01CreamPlaster:new Bt({color:15525852,roughness:.85,metalness:.01}),c01WarmWood:new Bt({color:8080170,roughness:.72,metalness:.04}),c01BlueTrim:new Bt({color:2506598,roughness:.8,metalness:.05}),c01GarageGateMat:new Bt({map:b,bumpMap:w,bumpScale:.06,roughness:.78,metalness:.06}),c01WeatheredPatchMat:new Bt({map:S,transparent:!0,depthWrite:!1,roughness:.96,metalness:0}),c01PlaqueMat:Rm()}}function Rm(){const i=_e(128,84),t=i.getContext("2d");t.fillStyle="#f2ead8",t.fillRect(0,0,128,84),t.strokeStyle="#3d5875",t.lineWidth=6,t.strokeRect(5,5,118,74),t.fillStyle="#2d455e",t.font="bold 28px Georgia, serif",t.textAlign="center",t.fillText("Nº 22",64,52);const e=new me(i);return e.colorSpace=Le,new Bt({map:e,roughness:.55,metalness:.05})}function Pm(){const i=vi(2101894),t=512,e=_e(t,t),n=_e(t,t),s=e.getContext("2d"),o=n.getContext("2d");s.fillStyle="#aba69a",s.fillRect(0,0,t,t),o.fillStyle="#3c3c3c",o.fillRect(0,0,t,t);const r=[[140,144,148],[154,152,144],[168,159,142],[176,158,128],[130,134,138],[162,160,152]];let a=0;for(;a<t;){const H=18+Math.floor(i()*19),L=2.6+i()*1.4;let O=-i()*44;for(;O<t+44;){const B=22+i()*54,Y=(i()-.5)*4.5,V=(i()-.5)*2.5,Z=r[Math.floor(i()*r.length)],et=.88+i()*.22,xt=Math.min(255,Math.max(0,Math.round(Z[0]*et))),X=Math.min(255,Math.max(0,Math.round(Z[1]*et))),ot=Math.min(255,Math.max(0,Math.round(Z[2]*et))),at=Math.round(148+i()*92),rt=Et=>{const Ft=O+Et+L*.5,yt=a+V+L*.5,qt=Math.max(10,B-L),K=Math.max(10,H-L+Y),Q=2.5+i()*3.5;s.beginPath(),s.roundRect(Ft,yt,qt,K,Q),s.fillStyle=`rgb(${xt},${X},${ot})`,s.fill();const P=s.createLinearGradient(Ft,yt,Ft,yt+K);P.addColorStop(0,"rgba(255,252,242,0.14)"),P.addColorStop(.68,"rgba(0,0,0,0)"),P.addColorStop(1,"rgba(22,22,20,0.24)"),s.fillStyle=P,s.fill(),o.beginPath(),o.roundRect(Ft,yt,qt,K,Q),o.fillStyle=`rgb(${at},${at},${at})`,o.fill()};rt(0),O<0&&rt(t),O+B>t&&rt(-t),O+=B}a+=H}for(let H=0;H<4200;H++){const L=i()*t,O=i()*t,B=.04+i()*.07;s.fillStyle=i()>.5?`rgba(255,250,238,${B})`:`rgba(26,26,24,${B})`,s.fillRect(L,O,1.6,1.6)}const c=Oe(new me(e),!0),l=Oe(new me(n),!1),u=_e(512,512),h=_e(512,512),d=u.getContext("2d"),f=h.getContext("2d");d.fillStyle="#363f47",d.fillRect(0,0,512,512),f.fillStyle="#404040",f.fillRect(0,0,512,512);const g=20,x=14,p=512/g,m=512/x;for(let H=0;H<x;H++)for(let L=0;L<g;L++){const O=L*p,B=H*m,Y=.88+i()*.24,V=Math.round(62*Y),Z=Math.round(72*Y),et=Math.round(80*Y),xt=d.createLinearGradient(O,B,O+p,B);xt.addColorStop(0,`rgb(${V-14},${Z-15},${et-16})`),xt.addColorStop(.5,`rgb(${V+12},${Z+14},${et+16})`),xt.addColorStop(1,`rgb(${V-16},${Z-17},${et-18})`),d.fillStyle=xt,d.fillRect(O,B,p,m-1.5),d.fillStyle="rgba(12,16,20,0.48)",d.fillRect(O,B+m-3,p,3);const X=f.createLinearGradient(O,B,O+p,B);X.addColorStop(0,"#363636"),X.addColorStop(.5,"#e8e8e8"),X.addColorStop(1,"#363636"),f.fillStyle=X,f.fillRect(O,B,p,m-2)}const y=Oe(new me(u),!0),M=Oe(new me(h),!1),_=_e(256,256),b=_e(256,256),w=_.getContext("2d"),E=b.getContext("2d");w.fillStyle="#703d24",w.fillRect(0,0,256,256),E.fillStyle="#404040",E.fillRect(0,0,256,256);const R=28,S=256/R;for(let H=0;H<R;H++){const L=H*S,O=.9+i()*.2;w.fillStyle=`rgb(${Math.round(145*O)},${Math.round(82*O)},${Math.round(52*O)})`,w.fillRect(0,L+1,256,S-2.2),w.fillStyle="rgba(32,14,8,0.55)",w.fillRect(0,L+S-1.8,256,1.8),E.fillStyle="#d4d4d4",E.fillRect(0,L+1,256,S-2.2)}const v=new me(_);v.colorSpace=Le;const T=new me(b),D=_e(256,128),U=D.getContext("2d");U.fillStyle="#788e71",U.fillRect(0,0,256,128);for(let H=0;H<20;H++){const L=H*6.4,O=.92+i()*.16;U.fillStyle=`rgb(${Math.round(142*O)},${Math.round(166*O)},${Math.round(134*O)})`,U.fillRect(0,L+.8,256,4.4),U.fillStyle="rgba(42,56,38,0.45)",U.fillRect(0,L+5.2,256,1.2)}U.fillStyle="#5c6b56",U.fillRect(52,0,5,128),U.fillRect(199,0,5,128);const z=new me(D);return z.colorSpace=Le,{c14Stone:{map:c,bumpMap:l},c14DarkRoof:{map:y,bumpMap:M},c14CutStone:new Bt({color:11249046,roughness:.87,metalness:.02}),c14WarmSlats:new Bt({map:v,bumpMap:T,bumpScale:.05,roughness:.78,metalness:.02}),c14SageBlind:new Bt({map:z,roughness:.84,metalness:0}),c14SteelFlue:new Bt({color:14476266,metalness:.85,roughness:.22})}}function Lm(){const i=vi(1101894),t=512,e=_e(t,t),n=_e(t,t),s=e.getContext("2d"),o=n.getContext("2d");s.fillStyle="#dec18d",s.fillRect(0,0,t,t),o.fillStyle="#808080",o.fillRect(0,0,t,t);for(let L=0;L<60;L++){const O=i()*t,B=i()*t,Y=42+i()*78,V=s.createRadialGradient(O,B,4,O,B,Y),Z=i()>.45;V.addColorStop(0,Z?"rgba(232, 208, 162, 0.14)":"rgba(196, 162, 110, 0.14)"),V.addColorStop(1,"rgba(222, 193, 141, 0)"),s.fillStyle=V,s.fillRect(O-Y,B-Y,Y*2,Y*2)}for(let L=0;L<6e3;L++){const O=i()*t,B=i()*t,Y=1+i()*1.8,V=.04+i()*.07;s.fillStyle=i()>.5?`rgba(244, 228, 192, ${V})`:`rgba(176, 144, 96, ${V})`,s.fillRect(O,B,Y,Y);const Z=i()>.5?138+Math.floor(i()*24):108+Math.floor(i()*20);o.fillStyle=`rgb(${Z},${Z},${Z})`,o.fillRect(O,B,Y,Y)}const r=Oe(new me(e),!0),a=Oe(new me(n),!1),c=512,l=_e(c,c),u=_e(c,c),h=l.getContext("2d"),d=u.getContext("2d");h.fillStyle="#9f8f74",h.fillRect(0,0,c,c),d.fillStyle="#3c3c3c",d.fillRect(0,0,c,c);const f=[[176,151,112],[194,168,125],[160,138,104],[184,158,116],[145,126,97],[202,179,138]];let g=0;for(;g<c;){const L=17+Math.floor(i()*19),O=2.4+i()*1.4;let B=-i()*44;for(;B<c+44;){const Y=20+i()*52,V=(i()-.5)*4.2,Z=(i()-.5)*2.4,et=f[Math.floor(i()*f.length)],xt=.88+i()*.22,X=Math.min(255,Math.max(0,Math.round(et[0]*xt))),ot=Math.min(255,Math.max(0,Math.round(et[1]*xt))),at=Math.min(255,Math.max(0,Math.round(et[2]*xt))),rt=Math.round(145+i()*95),Et=Ft=>{const yt=B+Ft+O*.5,qt=g+Z+O*.5,K=Math.max(10,Y-O),Q=Math.max(10,L-O+V),P=2.2+i()*3.2;h.beginPath(),h.roundRect(yt,qt,K,Q,P),h.fillStyle=`rgb(${X},${ot},${at})`,h.fill();const mt=h.createLinearGradient(yt,qt,yt,qt+Q);mt.addColorStop(0,"rgba(255,248,228,0.16)"),mt.addColorStop(.68,"rgba(0,0,0,0)"),mt.addColorStop(1,"rgba(38,28,16,0.24)"),h.fillStyle=mt,h.fill(),d.beginPath(),d.roundRect(yt,qt,K,Q,P),d.fillStyle=`rgb(${rt},${rt},${rt})`,d.fill()};Et(0),B<0&&Et(c),B+Y>c&&Et(-c),B+=Y}g+=L}for(let L=0;L<4200;L++){const O=i()*c,B=i()*c,Y=.04+i()*.07;h.fillStyle=i()>.5?`rgba(255,248,228,${Y})`:`rgba(42,32,18,${Y})`,h.fillRect(O,B,1.6,1.6)}const x=Oe(new me(l),!0),p=Oe(new me(u),!1),m=_e(512,64),y=m.getContext("2d");y.fillStyle="#f1eee6",y.fillRect(0,0,512,64),y.fillStyle="#cbc5b8",y.fillRect(0,0,512,5),y.fillRect(0,59,512,5);for(let L=0;L<512;L+=32)y.fillStyle="#d5cfc2",y.beginPath(),y.moveTo(L+16,14),y.lineTo(L+28,32),y.lineTo(L+16,50),y.lineTo(L+4,32),y.closePath(),y.fill(),y.fillStyle="#f1eee6",y.beginPath(),y.arc(L+16,32,5,0,Math.PI*2),y.fill();const M=Oe(new me(m),!0);M.repeat.set(10,1);const _=_e(256,64),b=_.getContext("2d");b.clearRect(0,0,256,64),b.fillStyle="#f1eee6",b.fillRect(0,0,256,30),b.fillStyle="#cbc5b8",b.fillRect(0,26,256,4);for(let L=0;L<256;L+=14)b.fillStyle="#f1eee6",b.fillRect(L+2,30,8,24),b.fillStyle="#b9b2a4",b.fillRect(L+2,52,8,4);const w=Oe(new me(_),!0);w.repeat.set(20,1);const E=_e(512,384),R=E.getContext("2d"),S=R.createLinearGradient(0,0,0,384);S.addColorStop(0,"#475662"),S.addColorStop(.28,"#627380"),S.addColorStop(.65,"#8495a1"),S.addColorStop(1,"#7a8b96"),R.fillStyle=S,R.fillRect(0,0,512,384);const v=R.createLinearGradient(0,0,88,0);v.addColorStop(0,"#8c9da9"),v.addColorStop(1,"rgba(71, 86, 98, 0)"),R.fillStyle=v,R.fillRect(0,0,88,384);const T=R.createLinearGradient(512,0,424,0);T.addColorStop(0,"#8c9da9"),T.addColorStop(1,"rgba(71, 86, 98, 0)"),R.fillStyle=T,R.fillRect(424,0,88,384),R.fillStyle="rgba(22, 30, 36, 0.35)",R.fillRect(72,118,368,266);for(const L of[104,294]){R.fillStyle="#2a1d15",R.fillRect(L,128,114,256),R.fillStyle="#172028",R.fillRect(L+12,146,41,148),R.fillRect(L+61,146,41,148);const O=R.createLinearGradient(L+12,146,L+53,294);O.addColorStop(0,"rgba(160,185,205,0.16)"),O.addColorStop(.5,"rgba(255,255,255,0.03)"),O.addColorStop(1,"rgba(10,16,22,0)"),R.fillStyle=O,R.fillRect(L+12,146,41,148),R.fillRect(L+61,146,41,148),R.fillStyle="#2a1d15",R.fillRect(L+12,222,90,6),R.fillStyle="#221710",R.fillRect(L+14,308,86,62)}R.fillStyle="#53626d",R.fillRect(218,118,76,266);const D=new me(E);D.colorSpace=Le,D.anisotropy=8;const U=_e(128,64),z=U.getContext("2d");z.fillStyle="#e2d7c2",z.fillRect(0,0,128,64),z.strokeStyle="#9c9282",z.lineWidth=4,z.strokeRect(3,3,122,58),z.fillStyle="#2c241d",z.font="bold 38px Georgia, serif",z.textAlign="center",z.textBaseline="middle",z.fillText("11A",64,34);const H=new me(U);return H.colorSpace=Le,{c12OchrePlaster:{map:r,bumpMap:a},c12WarmStone:{map:x,bumpMap:p},c12WhiteTrim:new Bt({color:15855334,roughness:.84,metalness:.01}),c12QuoinRed:new Bt({color:11025192,roughness:.86,metalness:.01}),c12RevealBlueGrey:new Bt({color:9281194,roughness:.88,metalness:.01}),c12ImpostaMat:new Bt({map:M,roughness:.84,metalness:.01}),c12DentilMat:new Bt({map:w,transparent:!0,alphaTest:.25,roughness:.84,metalness:0}),c12LoggiaVaultMat:new Bt({map:D,roughness:.78,metalness:.04}),c12Plaque11A:new Bt({map:H,roughness:.65,metalness:.02}),c12GutterMetal:new Bt({color:11975614,roughness:.42,metalness:.55}),c12DarkTimber:new Bt({color:4927519,roughness:.82,metalness:.03}),c12DoorStone:new Bt({color:11314326,roughness:.88,metalness:.02})}}function Dm(){const i=vi(401894),t=512,e=_e(t,t),n=_e(t,t),s=e.getContext("2d"),o=n.getContext("2d");s.fillStyle="#f1ede1",s.fillRect(0,0,t,t),o.fillStyle="#808080",o.fillRect(0,0,t,t);for(let z=0;z<55;z++){const H=i()*t,L=i()*t,O=44+i()*82,B=s.createRadialGradient(H,L,4,H,L,O),Y=i()>.45;B.addColorStop(0,Y?"rgba(255, 252, 244, 0.16)":"rgba(220, 213, 198, 0.16)"),B.addColorStop(1,"rgba(241, 237, 225, 0)"),s.fillStyle=B,s.fillRect(H-O,L-O,O*2,O*2)}for(let z=0;z<4500;z++){const H=i()*t,L=i()*t,O=1+i()*1.6,B=.03+i()*.05;s.fillStyle=i()>.5?`rgba(255,253,248,${B})`:`rgba(196,188,172,${B})`,s.fillRect(H,L,O,O);const Y=i()>.5?136+Math.floor(i()*18):112+Math.floor(i()*16);o.fillStyle=`rgb(${Y},${Y},${Y})`,o.fillRect(H,L,O,O)}const r=Oe(new me(e),!0),a=Oe(new me(n),!1),c=_e(t,t),l=_e(t,t),u=c.getContext("2d"),h=l.getContext("2d");u.fillStyle="#b77c69",u.fillRect(0,0,t,t),h.fillStyle="#808080",h.fillRect(0,0,t,t);for(let z=0;z<70;z++){const H=i()*t,L=i()*t,O=32+i()*64,B=u.createRadialGradient(H,L,4,H,L,O),Y=i()>.45;B.addColorStop(0,Y?"rgba(202, 146, 126, 0.2)":"rgba(150, 96, 80, 0.2)"),B.addColorStop(1,"rgba(183, 124, 105, 0)"),u.fillStyle=B,u.fillRect(H-O,L-O,O*2,O*2)}for(let z=0;z<14e3;z++){const H=i()*t,L=i()*t,O=1.2+i()*2.8,B=i();B>.62?(u.fillStyle=`rgba(216, 166, 146, ${.18+i()*.22})`,h.fillStyle=`rgb(${195+Math.floor(i()*50)},${195+Math.floor(i()*50)},${195+Math.floor(i()*50)})`):B<.35?(u.fillStyle=`rgba(128, 78, 66, ${.2+i()*.22})`,h.fillStyle=`rgb(${48+Math.floor(i()*48)},${48+Math.floor(i()*48)},${48+Math.floor(i()*48)})`):(u.fillStyle=`rgba(176, 118, 100, ${.16+i()*.16})`,h.fillStyle=`rgb(${120+Math.floor(i()*35)},${120+Math.floor(i()*35)},${120+Math.floor(i()*35)})`),u.fillRect(H,L,O,O),h.fillRect(H,L,O,O)}const d=Oe(new me(c),!0),f=Oe(new me(l),!1),g=_e(256,256),x=g.getContext("2d");x.fillStyle="#8b684d",x.fillRect(0,0,256,256);const p=26,m=256/p;for(let z=0;z<p;z++){const H=z*m,L=.92+i()*.16;x.fillStyle=`rgb(${Math.round(150*L)},${Math.round(115*L)},${Math.round(88*L)})`,x.fillRect(0,H+1,256,m-2.2),x.fillStyle="rgba(42, 26, 16, 0.45)",x.fillRect(0,H+m-1.6,256,1.6)}const y=new me(g);y.colorSpace=Le;const M=_e(256,384),_=M.getContext("2d");_.fillStyle="#cfc8bc",_.fillRect(0,0,256,384);const b=8,w=256/b;for(let z=0;z<b;z++){const H=.95+i()*.1;_.fillStyle=`rgb(${Math.round(207*H)},${Math.round(200*H)},${Math.round(188*H)})`,_.fillRect(z*w+1,0,w-2,384),_.fillStyle="rgba(85, 78, 68, 0.35)",_.fillRect(z*w+w-2,0,2,384)}_.fillStyle="rgba(55, 48, 40, 0.55)",_.fillRect(126,0,4,384),_.fillStyle="#33302d",_.fillRect(108,188,10,32),_.fillRect(138,188,10,32);const E=new me(M);E.colorSpace=Le;const R=_e(256,128),S=R.getContext("2d");S.fillStyle="#efe6d4",S.fillRect(0,0,256,128),S.strokeStyle="#8a5f42",S.lineWidth=10,S.strokeRect(5,5,246,118),S.strokeStyle="#b98f6d",S.lineWidth=3,S.strokeRect(14,14,228,100),S.fillStyle="#5b3a24",S.font="italic bold 36px Georgia, serif",S.textAlign="center",S.textBaseline="middle",S.fillText("Casa",128,46),S.font="italic bold 42px Georgia, serif",S.fillText("Tomás",128,86);const v=new me(R);v.colorSpace=Le;const T=_e(96,64),D=T.getContext("2d");D.fillStyle="#2d2a26",D.fillRect(0,0,96,64),D.strokeStyle="#dfd8ca",D.lineWidth=4,D.strokeRect(4,4,88,56),D.fillStyle="#f5f0e6",D.font="bold 40px Georgia, serif",D.textAlign="center",D.textBaseline="middle",D.fillText("4",48,34);const U=new me(T);return U.colorSpace=Le,{c15IvoryStucco:{map:r,bumpMap:a},c15SalmonPlinth:{map:d,bumpMap:f},c15EaveSoffit:new Bt({color:11893592,roughness:.86,metalness:.01}),c15CorbelWood:new Bt({color:6964784,roughness:.84,metalness:.02}),c15ColumnWhite:new Bt({color:16052712,roughness:.68,metalness:.02}),c15PorchConcrete:new Bt({color:11512220,roughness:.92,metalness:.02}),c15LightWood:new Bt({color:10187855,roughness:.78,metalness:.02}),c15RolledBlind:new Bt({map:y,roughness:.82,metalness:.02}),c15PaleDoor:new Bt({map:E,roughness:.76,metalness:.02}),c15NamePlaque:new Bt({map:v,roughness:.52,metalness:.04}),c15NumberPlaque:new Bt({map:U,roughness:.6,metalness:.08}),c15Foliage:new Bt({color:4548918,roughness:.88,metalness:0}),c15PotClay:new Bt({color:11556924,roughness:.85,metalness:.01})}}function Im(i,t,e){const s=Math.max(256,Math.min(1024,Math.round(e/Math.max(t,1)*1024))),o=_e(1024,s),r=o.getContext("2d");r.fillStyle="#5c554c",r.fillRect(0,0,1024,s);const a=i.naturalWidth/Math.max(i.naturalHeight,1),c=1024/s;let l=0,u=0,h=i.naturalWidth,d=i.naturalHeight;a>c?(h=i.naturalHeight*c,l=(i.naturalWidth-h)*.5):(d=i.naturalWidth/c,u=(i.naturalHeight-d)*.5),r.drawImage(i,l,u,h,d,0,0,1024,s);const f=r.createLinearGradient(0,s*.82,0,s);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(1,"rgba(0,0,0,0.22)"),r.fillStyle=f,r.fillRect(0,s*.82,1024,s*.18);const g=new me(o);return g.colorSpace=Le,g.anisotropy=8,g.needsUpdate=!0,new Bt({map:g,roughness:.88,metalness:.02})}function _i(i,t,e){const n=i.map.clone(),s=i.bumpMap.clone();return n.repeat.set(t,e),s.repeat.set(t,e),n.needsUpdate=!0,s.needsUpdate=!0,new Bt({map:n,bumpMap:s,bumpScale:.09,roughness:.86,metalness:.04})}function Um(i){const t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return new Uint16Array(e.buffer)}function Pc(i){const t=Um(i.data),e=new Float32Array(t.length),{minY:n,scale:s,cols:o,rows:r,originY:a}=i;for(let d=0;d<t.length;d++)e[d]=n+t[d]*s-a;const{minX:c,maxX:l,minZ:u,maxZ:h}=i.bboxLocal;return{cols:o,rows:r,minX:c,maxX:l,minZ:u,maxZ:h,width:l-c,depth:h-u,minY:i.minY,maxY:i.maxY,originY:a,heights:e,sample(d,f){const g=(d-c)/(l-c)*(o-1),x=(f-u)/(h-u)*(r-1),p=Math.max(0,Math.min(o-1.0001,g)),m=Math.max(0,Math.min(r-1.0001,x)),y=Math.floor(p),M=Math.floor(m),_=Math.min(o-1,y+1),b=Math.min(r-1,M+1),w=p-y,E=m-M,R=e[M*o+y],S=e[M*o+_],v=e[b*o+y],T=e[b*o+_],D=R+(S-R)*w,U=v+(T-v)*w;return D+(U-D)*E}}}function Lc(i,t){return new Promise((e,n)=>{i.load(t,s=>{s.colorSpace=Le,s.anisotropy=8,e(s)},void 0,n)})}function Dc(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}async function Nm(i,t){const[e,n]=await Promise.all([fetch("./data/elev_inner.json").then(w=>w.json()),fetch("./data/elev_outer.json").then(w=>w.json())]),s=Pc(e),o=Pc(n),r=new Nh,[a,c]=await Promise.all([Lc(r,"./data/ortho_inner.jpg"),Lc(r,"./data/ortho_outer.jpg")]),l=s.width*.5,u=s.depth*.5,h=Math.min(l,u)-35,d=Math.min(l,u);function f(w,E){const R=Math.max(Math.abs(w),Math.abs(E));if(R<=h)return s.sample(w,E);if(R>=d)return o.sample(w,E);const S=Dc(h,d,R),v=s.sample(w,E),T=o.sample(w,E);return v+(T-v)*S}const g=new En(s.width,s.depth,s.cols-1,s.rows-1);g.rotateX(-Math.PI/2);const x=g.attributes.position;for(let w=0;w<x.count;w++){const E=x.getX(w),R=x.getZ(w);x.setY(w,f(E,R))}g.computeVertexNormals();const p=new Bt({map:a,bumpMap:t.groundDetailBump,bumpScale:.08,roughness:.96,metalness:0}),m=new nt(g,p);m.receiveShadow=!0,m.name="terrain_inner",i.add(m);const y=new En(o.width,o.depth,o.cols-1,o.rows-1);y.rotateX(-Math.PI/2);const M=y.attributes.position;for(let w=0;w<M.count;w++){const E=M.getX(w),R=M.getZ(w);let S=o.sample(E,R);const v=Math.max(Math.abs(E),Math.abs(R));if(v<d+20){const T=(1-Dc(h-20,d+20,v))*4;S-=T}M.setY(w,S)}y.computeVertexNormals();const _=new Bt({map:c,roughness:.98,metalness:0}),b=new nt(y,_);return b.receiveShadow=!1,b.name="terrain_outer",i.add(b),{originY:e.originY,innerBounds:e.bboxLocal,outerBounds:n.bboxLocal,getElevation:f,innerMesh:m,outerMesh:b}}function F(i,t,e,n,s,o,r,a,c=!1,l=!0){const u=new nt(new pe(t,e,n),s);return u.position.set(o,r,a),u.castShadow=c,u.receiveShadow=l,i.add(u),u}function Cn(i,t,e,n,s=3.5,o=!1){const[r,a]=i,[c,l]=t,u=Math.hypot(c-r,l-a),h=n-e,d=new Ne,f=new Float32Array([r,e,a,r,n,a,c,n,l,r,e,a,c,n,l,c,e,l]),g=o?1:u/s,x=o?1:h/s,p=o?new Float32Array([1,0,1,1,0,1,1,0,0,1,0,0]):new Float32Array([0,0,0,x,g,x,0,0,g,x,g,0]);return d.setAttribute("position",new Te(f,3)),d.setAttribute("uv",new Te(p,2)),d.computeVertexNormals(),d}function vs(i,t,e){let n="Norte";return Math.abs(i)>Math.abs(t)?n=i>0?"Este":"Oeste":n=t<0?"Norte":"Sur",`Cara ${n} · ${e.toFixed(1).replace(".",",")} m`}function Ms(i,t,e){const n=e.exterior;i.push({buildingId:t,exterior:n,holes:e.holes||[],minX:Math.min(...n.map(s=>s[0])),maxX:Math.max(...n.map(s=>s[0])),minZ:Math.min(...n.map(s=>s[1])),maxZ:Math.max(...n.map(s=>s[1]))})}function yn(i,t,e,n,s){const o=Math.hypot(t[0]-i[0],t[1]-i[1]),r=Math.atan2(e,n);return{fYaw:r,flen:o,placeOnFacade:(l,u,h=0)=>{const d=t[0]+(i[0]-t[0])*l+e*h,f=t[1]+(i[1]-t[1])*l+n*h,g=new Me;return g.position.set(d,u,f),g.rotation.y=r,g},groundAtS:l=>{const u=t[0]+(i[0]-t[0])*l,h=t[1]+(i[1]-t[1])*l;return s(u,h)}}}function Ss(i,t,e,n,s,o,r,a,c=!1){const u=t.lenU*.5+.48,h=t.lenV*.5+.48,d=Math.min(3.5,Math.max(1.5,t.lenV*.5*n)),f=(rt,Et,Ft)=>[t.cx+rt*t.ux+Et*t.vx,Ft,t.cz+rt*t.uz+Et*t.vz],g=f(-u,0,e+d),x=f(+u,0,e+d),p=f(-u,-h,e-.14),m=f(+u,-h,e-.14),y=f(-u,+h,e-.14),M=f(+u,+h,e-.14),_=Math.hypot(h,d+.14),b=u*2/3.2,w=_/2.5,E=new Ne,R=new Float32Array([...p,...m,...x,...p,...x,...g,...M,...y,...g,...M,...g,...x]),S=new Float32Array([0,0,b,0,b,w,0,0,b,w,0,w,0,0,b,0,b,w,0,0,b,w,0,w]);E.setAttribute("position",new Te(R,3)),E.setAttribute("uv",new Te(S,2)),E.computeVertexNormals();const v=s.clone();v.side=on;const T=new nt(E,v);T.castShadow=!0,T.receiveShadow=!0,i.add(T);const D=new ve(.12,.12,u*2+.1,6);D.rotateZ(Math.PI/2);const U=new nt(D,r.darkTimber);U.position.set(t.cx,e+d+.05,t.cz),U.rotation.y=Math.atan2(-t.uz,t.ux),i.add(U);const z=t.lenU*.5-.03,H=t.lenV*.5,L=f(-z,-H,e),O=f(-z,+H,e),B=f(-z,0,e+d),Y=f(+z,+H,e),V=f(+z,-H,e),Z=f(+z,0,e+d),et=new Ne,xt=new Float32Array([...O,...L,...B,...V,...Y,...Z]),X=new Float32Array([0,0,H*2/3.5,0,H/3.5,d/3.5,0,0,H*2/3.5,0,H/3.5,d/3.5]);et.setAttribute("position",new Te(xt,3)),et.setAttribute("uv",new Te(X,2)),et.computeVertexNormals();const ot=o.clone();ot.side=on;const at=new nt(et,ot);if(at.castShadow=!0,at.receiveShadow=!0,i.add(at),c){const rt=f(0,a*(h-.02),e-.16),Et=new nt(new ve(.06,.06,u*2,8),r.iron);Et.rotation.z=Math.PI/2,Et.position.set(rt[0],rt[1],rt[2]),Et.rotation.y=Math.atan2(-t.uz,t.ux),i.add(Et);const Ft=f(t.lenU*.34,a*.85,e+d*.72),yt=new Me;yt.position.set(Ft[0],Ft[1],Ft[2]);const qt=new nt(new ve(.38,.44,2,10),r.c01CreamPlaster);qt.position.y=.85,qt.castShadow=!0,yt.add(qt);const K=new nt(new tn(.56,.65,10),v);K.position.y=2.05,K.castShadow=!0,yt.add(K);const Q=new nt(new xi(.09,7,7),r.lintelStone);Q.position.y=2.4,yt.add(Q),i.add(yt)}}function Mo(i,t,e,n,s=3.2){const o=new Ze;t.forEach(([u,h],d)=>{d===0?o.moveTo(u,-h):o.lineTo(u,-h)}),o.closePath();const r=new gn(o,{depth:.32,bevelEnabled:!0,bevelThickness:.12,bevelSize:.24,bevelSegments:2});r.rotateX(-Math.PI/2);const a=r.attributes.position,c=r.attributes.uv;for(let u=0;u<a.count;u++)c.setXY(u,a.getX(u)/s,a.getZ(u)/s);c.needsUpdate=!0;const l=new nt(r,n);l.position.y=e-.04,l.castShadow=!0,l.receiveShadow=!0,i.add(l)}function Fm(i,t){F(i,1.24,.16,.1,t.c01CreamPlaster,0,1.76*.5-.16*.5,.05,!0),F(i,1.24,.16,.12,t.c01CreamPlaster,0,-1.76*.5+.16*.5,.06,!0),F(i,.16,1.76-.16*2,.1,t.c01CreamPlaster,-1.24*.5+.16*.5,0,.05,!0),F(i,.16,1.76-.16*2,.1,t.c01CreamPlaster,1.24*.5-.16*.5,0,.05,!0),F(i,.2,.18,.13,t.c01CreamPlaster,0,1.76*.5-.04,.065);const o=1.24-.16*2,r=1.76-.16*2;F(i,o,r,.04,t.c01WarmWood,0,0,.025);const a=(o-.14)*.5,c=r-.24;F(i,a,c,.03,t.darkGlass,-a*.5-.025,-.02,.042),F(i,a,c,.03,t.darkGlass,a*.5+.025,-.02,.042),F(i,o-.04,.06,.05,t.c01WarmWood,0,.26,.05),F(i,.055,r-.06,.05,t.c01WarmWood,0,0,.05),F(i,o,.14,.06,t.c01WarmWood,0,r*.5-.07,.045);const l=-r*.5+.44;F(i,o+.08,.04,.04,t.iron,0,l,.11),F(i,o+.08,.03,.03,t.iron,0,-r*.5+.04,.11);for(let u=-2;u<=2;u++)F(i,.024,.42,.024,t.iron,u*.18,-r*.5+.24,.11)}function Om(i,t){F(i,1.24,.16,.1,t.c01CreamPlaster,0,1.88*.5-.16*.5,.05,!0),F(i,1.24,.16,.12,t.c01CreamPlaster,0,-1.88*.5+.16*.5,.06,!0),F(i,.16,1.88-.16*2,.1,t.c01CreamPlaster,-1.24*.5+.16*.5,0,.05,!0),F(i,.16,1.88-.16*2,.1,t.c01CreamPlaster,1.24*.5-.16*.5,0,.05,!0),F(i,.2,.18,.13,t.c01CreamPlaster,0,1.88*.5-.04,.065);const o=1.24-.16*2,r=1.88-.16*2;F(i,o,r*.52,.035,t.c01CreamPlaster,0,-r*.24,.025);const a=r*.44,c=r*.28;F(i,o,a,.045,t.c01WarmWood,0,c,.03),F(i,o-.16,a-.18,.035,t.darkGlass,0,c,.046),F(i,o+.04,.08,.09,t.c01WarmWood,0,c-a*.5,.055)}function Bm(i,t){F(i,1.98,.18,.1,t.c01CreamPlaster,0,2.18*.5-.18*.5,.05,!0),F(i,.18,2.18-.18,.1,t.c01CreamPlaster,-1.98*.5+.18*.5,-.18*.5,.05,!0),F(i,.18,2.18-.18,.1,t.c01CreamPlaster,1.98*.5-.18*.5,-.18*.5,.05,!0);const r=1.98-.18*2,a=2.18-.18,c=.08;F(i,r,a,.04,t.c01CreamPlaster,0,-.18*.5,.02),F(i,c,a,.42,t.c01CreamPlaster,-r*.5+c*.5,-.18*.5,.42*.5,!0),F(i,c,a,.42,t.c01CreamPlaster,r*.5-c*.5,-.18*.5,.42*.5,!0),F(i,r,c,.42,t.c01CreamPlaster,0,2.18*.5-.18-c*.5,.42*.5,!0);const l=1.12,u=a-.12;F(i,l,u,.05,t.c01WarmWood,0,-.18*.5-.04,.05);const h=(l-.16)*.5,d=u*.56;F(i,h,d,.04,t.darkGlass,-h*.5-.025,.16,.068),F(i,h,d,.04,t.darkGlass,h*.5+.025,.16,.068),F(i,l-.04,.06,.06,t.c01WarmWood,0,.16,.072),F(i,.055,u,.06,t.c01WarmWood,0,-.18*.5-.04,.072);const f=1.98+.16,g=.68;F(i,f,.14,g,t.lintelStone,0,-2.18*.5-.05,g*.5,!0);const x=.94,p=-2.18*.5+.02,m=g-.07;F(i,f-.06,.045,.045,t.iron,0,p+x,m),F(i,f-.06,.04,.04,t.iron,0,p+.12,m),F(i,f-.06,.04,.04,t.iron,0,p+x-.14,m);const y=11;for(let M=0;M<y;M++){const _=M/(y-1),b=(_-.5)*(f-.16),w=Math.sin(_*Math.PI)*.06,E=new nt(new pe(.026,x,.026),t.iron);E.position.set(b,p+x*.5,m+w),i.add(E)}for(const M of[-1.03,f*.5-.04])F(i,.04,.045,g-.06,t.iron,M,p+x,g*.5),F(i,.035,.035,g-.06,t.iron,M,p+.12,g*.5),F(i,.026,x,.026,t.iron,M,p+x*.5,g*.5)}function zm(i,t,e,n,s,o,r){const[a,c]=t,[l,u]=e,h=l-a,d=u-c,f=Math.hypot(h,d);if(f<3.6||o<1)return;const g=d/f,x=-h/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/3.8)));for(let y=1;y<Math.min(o,3);y++){const M=n+y*2.95+.7;if(!(M+1>s))for(let _=0;_<m;_++){const b=(_+1)/(m+1),w=new Me;w.position.set(a+h*b+g*.03,M,c+d*b+x*.03),w.rotation.y=p,F(w,1.05,1.38,.08,r.c01CreamPlaster,0,0,.03),F(w,.78,1.08,.05,r.c01WarmWood,0,0,.06),F(w,.62,.9,.04,r.darkGlass,0,0,.075),i.add(w)}}}function Hm(i,t,e,n,s,o){const r=new Map;let a=null,c=null,l=-1/0;const u=t.parts.find(ct=>ct.id.endsWith("_part2"))||t.parts[0],h=t.parts.find(ct=>ct.id.endsWith("_part4"));let d=-1,f=-1;for(let ct=0;ct<u.exterior.length;ct++){const wt=u.exterior[ct],Gt=u.exterior[(ct+1)%u.exterior.length],oe=Gt[0]-wt[0],le=Gt[1]-wt[1],jt=Math.hypot(oe,le);-oe/(jt||1)<-.7&&jt>f&&(f=jt,d=ct)}const g=u.exterior[d],x=u.exterior[(d+1)%u.exterior.length],p=x[0]-g[0],m=x[1]-g[1],y=Math.hypot(p,m),M=m/y,_=-p/y,b=e(x[0],x[1]),w=e(g[0],g[1]),E=Math.max(b,w)+9.45,R=new Bt({map:n.c01Stucco.map,bumpMap:n.c01Stucco.bumpMap,bumpScale:.14,roughness:.94,metalness:.01}),S=_i(n.roofs[1],1,1);for(const ct of t.parts){const wt=ct.exterior;if(!wt||wt.length<3)continue;const Gt=wt.map(([Ee,ze])=>e(Ee,ze)),oe=Math.min(...Gt),le=Math.max(...Gt),jt=oe-3.6;let he;ct===u||ct===h?he=E:ct.floors<=2?he=Math.min(E-.6,le+.35+ct.floors*2.8):he=Math.min(E-.15,le+.35+ct.floors*2.85),he>l&&(l=he),Ms(o,t.id,ct);for(let Ee=0;Ee<wt.length;Ee++){const ze=wt[Ee],be=wt[(Ee+1)%wt.length],Pe=Math.hypot(be[0]-ze[0],be[1]-ze[1]);if(Pe<.05)continue;const He=ct===u&&Ee===d,We=`${ct.id}_e${Ee}`,Xe=(be[1]-ze[1])/Pe,Ge=-(be[0]-ze[0])/Pe,Fe=(ze[0]+be[0])*.5,Ht=(ze[1]+be[1])*.5,ie=e(Fe,Ht),xe=Cn(ze,be,jt,he,3.2,!1),Mt=new nt(xe,R);Mt.castShadow=!0,Mt.receiveShadow=!0,Mt.userData={buildingId:t.id,wallKey:We,isMainFacade:He},i.add(Mt),s.push(Mt);const Xt=Cn(ze,be,ie-.15,he,3.2,!0),Vt=new nt(Xt,new Bt({visible:!1}));Vt.position.set(Xe*.04,0,Ge*.04),Vt.visible=!1,Vt.userData={buildingId:t.id,wallKey:We,isPhotoOverlay:!0},i.add(Vt);const ee=new Me;if(ee.userData={buildingId:t.id,wallKey:We,isFacadeDetail:!0,isMainDetail:He},!He&&Pe>=3.6&&!(ct===u&&Ee===1||ct===h&&Ee===2)){const A=(e(ze[0],ze[1])+e(be[0],be[1]))*.5;zm(ee,ze,be,A,he,Math.min(ct.floors,3),n)}i.add(ee);const ae={wallKey:We,label:He?`Fachada principal (Norte) · ${Pe.toFixed(1).replace(".",",")} m`:vs(Xe,Ge,Pe),mesh:Mt,overlayMesh:Vt,decGroup:ee,width:Pe,height:he-(ie-.15),midX:Fe,midZ:Ht,midGroundY:ie,nx:Xe,nz:Ge,hasPhoto:!1,photoDataUrl:null};r.set(We,ae),He&&(a=ae)}}const v=a.decGroup,{placeOnFacade:T,groundAtS:D}=yn(g,x,M,_,e),U=(E+Math.min(b,w)-1.2)*.5,z=E-(Math.min(b,w)-1.2),H=T(.013,U,.04);F(H,.44,z,.1,n.c01CreamPlaster,0,0,0,!0),v.add(H);const L=T(.987,U,.04);F(L,.44,z,.1,n.c01CreamPlaster,0,0,0,!0),v.add(L);const O=T(.026,U,.11),B=new nt(new ve(.042,.042,z,8),n.lintelStone);O.add(B),v.add(O);const Y=T(.5,E-.24,.05);F(Y,y+.06,.48,.12,n.c01CreamPlaster,0,0,0),v.add(Y);const V=T(.5,E-.56,.055),Z=new nt(new En(y-.1,.26),n.c01DentilMat);V.add(Z),v.add(V);const et=T(.5,E-3.3,.055);F(et,y-.2,.22,.06,n.c01FriezeMat,0,0,0),v.add(et);const xt=D(.11),X=T(.11,xt+.72,.045),ot=new nt(new En(2.35,1.45),n.c01WeatheredPatchMat);X.add(ot),v.add(X);const at=E-4.72,rt=E-1.92,Et=[{s:.095,kind:"std"},{s:.245,kind:"balcony"},{s:.42,kind:"std"},{s:.525,kind:"half"},{s:.7,kind:"std"},{s:.855,kind:"balcony"}];for(const ct of Et)for(const wt of[at,rt]){const Gt=T(ct.s,wt,.02);ct.kind==="std"?Fm(Gt,n):ct.kind==="half"?Om(Gt,n):Bm(Gt,n),v.add(Gt)}const Ft=T(.34,E-4.45,.04);F(Ft,.05,.28,.05,n.iron,0,-.05,.04),F(Ft,.045,.045,.42,n.iron,0,.04,.23);const yt=new nt(new tn(.16,.14,4),n.iron);yt.rotation.y=Math.PI/4,yt.position.set(0,-.02,.42),Ft.add(yt);const qt=new Bt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),K=new nt(new pe(.16,.22,.16),qt);K.position.set(0,-.18,.42),Ft.add(K);const Q=new Es(16758880,0,18,1.7);Q.position.set(0,-.22,.55),Ft.add(Q),v.add(Ft),c={glassMat:qt,light:Q};const P=D(.23),mt=T(.23,P+1.48,.03);F(mt,.36,.44,.06,n.belfryDark,0,0,.01),v.add(mt);const dt=D(.32),Tt=T(.32,dt+1.24,.06);F(Tt,.24,.34,.14,n.iron,0,0,.06,!0),v.add(Tt);const vt=D(.425),Wt=1.38,Rt=2.22,I=T(.425,vt,.03);F(I,Wt+.46,Rt+.14,.2,n.lintelStone,0,(Rt+.14)*.5-.14,.04,!0);const C=(Wt+.46)*.5,J=new Ze;J.moveTo(-C,0),J.quadraticCurveTo(0,.42,C,0),J.closePath();const st=new nt(new gn(J,{depth:.2,bevelEnabled:!1}),n.lintelStone);st.position.set(0,Rt-.02,-.06),st.castShadow=!0,I.add(st),F(I,.18,.24,.23,n.lintelStone,0,Rt+.14,.045),F(I,Wt+.08,Rt-.04,.08,n.c01BlueTrim,0,(Rt-.04)*.5-.1,.13),F(I,Wt-.12,Rt-.12,.08,n.oakDoor,0,(Rt-.12)*.5-.1,.16),F(I,Wt+.55,.22,.48,n.lintelStone,0,.04,.22,!0),v.add(I);const ht=D(.505),it=T(.505,ht+2.28,.05);F(it,.44,.3,.04,n.c01PlaqueMat,0,0,.01),v.add(it);const Lt=D(.555),St=T(.555,Lt,.26);F(St,2.05,.54,.42,n.lintelStone,0,.2,0,!0),F(St,2.18,.11,.52,n.c01CreamPlaster,0,.5,.04,!0),v.add(St);const Pt=D(.725),Qt=3.25,gt=2.38,Nt=T(.725,Pt,.04);F(Nt,Qt+.18,gt+.12,.14,n.lintelStone,0,gt*.5-.12,.01),F(Nt,Qt,gt,.08,n.c01GarageGateMat,0,gt*.5-.14,.06,!0),v.add(Nt);const Yt=(g[0]-x[0])/y,Zt=(g[1]-x[1])/y,At=-M,Jt=-_,kt=[...u.exterior,...h?h.exterior:[]];let se=1/0,W=-1/0,bt=1/0,tt=-1/0;for(const[ct,wt]of kt){const Gt=ct*Yt+wt*Zt,oe=ct*At+wt*Jt;Gt<se&&(se=Gt),Gt>W&&(W=Gt),oe<bt&&(bt=oe),oe>tt&&(tt=oe)}const lt={cx:(se+W)*.5*Yt+(bt+tt)*.5*At,cz:(se+W)*.5*Zt+(bt+tt)*.5*Jt,ux:Yt,uz:Zt,vx:At,vz:Jt,lenU:W-se,lenV:tt-bt};Ss(i,lt,E,.42,S,R,n,-1,!0);for(const ct of t.parts){if(ct===u||ct===h)continue;const wt=ct.exterior.map(([le,jt])=>e(le,jt)),Gt=Math.max(...wt),oe=ct.floors<=2?Math.min(E-.6,Gt+.35+ct.floors*2.8):Math.min(E-.15,Gt+.35+ct.floors*2.85);Mo(i,ct.exterior,oe,S,3.2)}return{walls:r,mainFacade:a,buildingMaxY:l,lanternRef:c,customStyleLabel:"Arquitectura real modelada en 3D (revoco teja y balcones)"}}function Gm(i,t,e,n,s,o,r){const[a,c]=t,[l,u]=e,h=l-a,d=u-c,f=Math.hypot(h,d);if(f<3.6||o<1)return;const g=d/f,x=-h/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/4.2)));for(let y=1;y<Math.min(o,3);y++){const M=n+y*2.95+.6;if(!(M+.95>s))for(let _=0;_<m;_++){const b=(_+1)/(m+1),w=new Me;w.position.set(a+h*b+g*.03,M,c+d*b+x*.03),w.rotation.y=p,F(w,1,1.38,.08,r.c12DoorStone,0,0,.03),F(w,.74,1.12,.05,r.c12DarkTimber,0,0,.06),F(w,.58,.92,.04,r.darkGlass,0,0,.078),i.add(w)}}}function ir(i,t,e,n,s){const a=t*.5,c=e*.5,l=t-.14*2,u=e-.14*2;F(i,.14,e-.14,.09,s.c12WhiteTrim,-a+.14*.5,-.14*.5,.055,!0),F(i,.14,e-.14,.09,s.c12WhiteTrim,a-.14*.5,-.14*.5,.055,!0),F(i,t+.04,.14,.11,s.c12WhiteTrim,0,-c+.14*.5,.065,!0);const h=new Ze;h.moveTo(-a,0),h.quadraticCurveTo(0,.11,a,0),h.lineTo(a,.14+.02),h.quadraticCurveTo(0,.11+.14+.02,-a,.14+.02),h.closePath();const d=new nt(new gn(h,{depth:.09,bevelEnabled:!1,curveSegments:14}),s.c12WhiteTrim);d.position.set(0,c-.14,.01),d.castShadow=!0,i.add(d);const f=new Ze;f.moveTo(-l*.5,-u*.5),f.lineTo(l*.5,-u*.5),f.lineTo(l*.5,u*.5),f.quadraticCurveTo(0,u*.5+.11,-l*.5,u*.5),f.closePath();const g=new nt(new Gn(f,12),s.c12RevealBlueGrey);g.position.set(0,0,.032),i.add(g),F(i,.11,u,.065,s.c12RevealBlueGrey,-l*.5+.055,0,.058),F(i,.11,u,.065,s.c12RevealBlueGrey,l*.5-.055,0,.058),F(i,l,.09,.065,s.c12RevealBlueGrey,0,-u*.5+.045,.058);const x=l-.18,p=u-.14;F(i,x,p,.035,s.c12DarkTimber,0,-.02,.048);const m=(x-.11)*.5,y=p-.14;if(F(i,m,y,.028,s.darkGlass,-m*.5-.018,-.02,.06),F(i,m,y,.028,s.darkGlass,m*.5+.018,-.02,.06),F(i,.04,p-.04,.042,s.c12DarkTimber,0,-.02,.068),F(i,x-.04,.04,.04,s.c12DarkTimber,0,p*.22,.068),n){const M=Math.min(.56,p*.34),_=-u*.5+.04,b=.115;F(i,l-.02,.032,.032,s.iron,0,_+M,b),F(i,l-.02,.026,.026,s.iron,0,_+.04,b);const w=Math.max(5,Math.round(l*6.5));for(let E=0;E<w;E++){const S=(E/(w-1)-.5)*(l-.14);F(i,.02,M,.02,s.iron,S,_+M*.5,b)}}}function km(i,t,e,n){const r=t*.5,a=e*.5,c=t-.14*2,l=e-.14;F(i,.14,e-.14,.095,n.c12WhiteTrim,-r+.14*.5,-.14*.5,.055,!0),F(i,.14,e-.14,.095,n.c12WhiteTrim,r-.14*.5,-.14*.5,.055,!0);const u=new Ze;u.moveTo(-r,0),u.quadraticCurveTo(0,.14,r,0),u.lineTo(r,.14+.03),u.quadraticCurveTo(0,.14+.14+.03,-r,.14+.03),u.closePath();const h=new nt(new gn(u,{depth:.095,bevelEnabled:!1,curveSegments:16}),n.c12WhiteTrim);h.position.set(0,a-.14,.01),h.castShadow=!0,i.add(h);const d=new Ze;d.moveTo(-c*.5,-a),d.lineTo(c*.5,-a),d.lineTo(c*.5,a-.14),d.quadraticCurveTo(0,a-.14+.14,-c*.5,a-.14),d.closePath();const f=new nt(new Gn(d,14),n.c12RevealBlueGrey);f.position.set(0,0,.032),i.add(f),F(i,.14,l,.075,n.c12RevealBlueGrey,-c*.5+.07,-.14*.5,.06),F(i,.14,l,.075,n.c12RevealBlueGrey,c*.5-.07,-.14*.5,.06);const g=c-.24,x=l-.12;F(i,g,x,.04,n.c12DarkTimber,0,-.14*.5-.04,.048);const p=(g-.12)*.5;F(i,p,x*.62,.03,n.darkGlass,-p*.5-.018,.14,.062),F(i,p,x*.62,.03,n.darkGlass,p*.5+.018,.14,.062),F(i,.04,x,.045,n.c12DarkTimber,0,-.14*.5-.04,.07);const m=t+.14,y=.36;F(i,m,.11,y,n.c12DoorStone,0,-a-.04,y*.5+.02,!0);const M=1,_=-a+.02,b=y-.03;F(i,m-.04,.038,.038,n.iron,0,_+M,b),F(i,m-.04,.03,.03,n.iron,0,_+.09,b);const w=11;for(let E=0;E<w;E++){const R=(E/(w-1)-.5)*(m-.14);F(i,.022,M,.022,n.iron,R,_+M*.5,b)}for(const E of[-.77,m*.5-.03])F(i,.032,.038,y-.05,n.iron,E,_+M,y*.5+.01),F(i,.028,.028,y-.05,n.iron,E,_+.09,y*.5+.01)}function Vm(i,t){const l=.41999999999999993,u=1.14-.16,h=new Ze;h.moveTo(-1.52,-1.14),h.lineTo(-1.52,l+.04),h.bezierCurveTo(-1.52,1.14+.06,-1.52*.45,1.14+.14,0,1.14+.14),h.bezierCurveTo(1.52*.45,1.14+.14,1.52,1.14+.06,1.52,l+.04),h.lineTo(1.52,-1.14),h.lineTo(1.36,-1.14),h.lineTo(1.36,l),h.bezierCurveTo(1.36,u-.02,1.36*.44,u+.12,0,u+.12),h.bezierCurveTo(-1.36*.44,u+.12,-1.36,u-.02,-1.36,l),h.lineTo(-1.36,-1.14),h.closePath();const d=new nt(new gn(h,{depth:.1,bevelEnabled:!1,curveSegments:22}),t.c12WhiteTrim);d.position.set(0,0,.02),d.castShadow=!0,d.receiveShadow=!0,i.add(d);const f=new Ze;f.moveTo(-1.36,-1.14),f.lineTo(1.36,-1.14),f.lineTo(1.36,l),f.bezierCurveTo(1.36,u-.02,1.36*.44,u+.12,0,u+.12),f.bezierCurveTo(-1.36*.44,u+.12,-1.36,u-.02,-1.36,l),f.closePath();const g=new Gn(f,22),x=g.attributes.position,p=g.attributes.uv,m=u+.12- -1.14;for(let T=0;T<x.count;T++){const D=(x.getX(T)+1.36)/2.72,U=(x.getY(T)+1.14)/m;p.setXY(T,D,U)}p.needsUpdate=!0;const y=new nt(g,t.c12LoggiaVaultMat);y.position.set(0,0,.036),i.add(y),F(i,.09,l+1.14,.12,t.c12RevealBlueGrey,-1.36+.045,(-1.14+l)*.5,.068),F(i,.09,l+1.14,.12,t.c12RevealBlueGrey,1.36-.045,(-1.14+l)*.5,.068);const M=3.14,_=.62;F(i,M,.14,_,t.c12DoorStone,0,-1.14-.05,_*.5+.02,!0),F(i,M+.06,.06,_+.04,t.c12DoorStone,0,-1.14-.02,_*.5+.02,!0);const b=7;for(let T=0;T<b;T++){const U=-1.36+T/(b-1)*2.72;F(i,.16,.16,.46,t.c12DoorStone,U,-1.14-.18,.25,!0),F(i,.14,.16,.28,t.c12DoorStone,U,-1.14-.3,.16,!0)}const w=.96,E=-1.14+.02,R=_-.05;F(i,M-.06,.042,.042,t.iron,0,E+w,R),F(i,M-.06,.032,.032,t.iron,0,E+w-.15,R),F(i,M-.06,.032,.032,t.iron,0,E+.12,R);const S=17;for(let T=0;T<S;T++){const D=T/(S-1),U=(D-.5)*(M-.16),z=Math.sin(D*Math.PI)*.065;if(F(i,.024,w,.024,t.iron,U,E+w*.5,R+z),T%2===1&&T<S-1){const H=new nt(new xs(.068,.012,6,12),t.iron);H.position.set(U,E+w-.075,R+z),i.add(H)}}const v=new nt(new xs(.22,.016,6,16),t.iron);v.position.set(0,E+w*.52,R+.075),i.add(v);for(const T of[-1.53,M*.5-.04])F(i,.038,.042,_-.06,t.iron,T,E+w,_*.5+.01),F(i,.032,.032,_-.06,t.iron,T,E+.12,_*.5+.01),F(i,.024,w,.024,t.iron,T,E+w*.5,_*.5+.01)}function Ic(i,t,e,n,s,o,r,a,c){const l=-t.lenV*.5+.92,u=-.35,h=u-l,d=(l+u)*.5,f=1.56,g=n+.05,x=n+1.88,p=n+Math.min(s-.55,2.78),m=x-g,y=new Me;y.position.set(t.cx+e*t.ux+d*t.vx,0,t.cz+e*t.uz+d*t.vz),y.rotation.y=c;const M=h*.5;F(y,f,m,h,o,0,g+m*.5,0,!0,!0);const _=1.24,b=1.06,w=n+1.28;F(y,_+.16,b+.16,.1,a.c12DarkTimber,0,w,M+.04,!0),F(y,_,b,.06,a.darkGlass,0,w,M+.08),F(y,.05,b,.075,a.c12DarkTimber,0,w,M+.095),F(y,_+.22,.1,.14,a.c12DarkTimber,0,w-b*.5-.05,M+.08);const E=f*.5+.04,R=new Gn((()=>{const at=new Ze;return at.moveTo(-E,x-.04),at.lineTo(E,x-.04),at.lineTo(0,p),at.closePath(),at})()),S=a.c12DarkTimber.clone();S.side=on;const v=new nt(R,S);v.position.z=M+.05,v.castShadow=!0,y.add(v);const T=v.clone();T.position.z=-h*.5,y.add(T);const D=.62,U=1.18,z=x-.12,H=M+D,L=-h*.5-.18,O=new Ne,B=new Float32Array([-U,z,L,-U,z,H,0,p+.08,H,-U,z,L,0,p+.08,H,0,p+.08,L,U,z,H,U,z,L,0,p+.08,L,U,z,H,0,p+.08,L,0,p+.08,H]),Y=new Float32Array([0,0,1.2,0,1.2,.7,0,0,1.2,.7,0,.7,0,0,1.2,0,1.2,.7,0,0,1.2,.7,0,.7]);O.setAttribute("position",new Te(B,3)),O.setAttribute("uv",new Te(Y,2)),O.computeVertexNormals();const V=r.clone();V.side=on;const Z=new nt(O,V);Z.castShadow=!0,Z.receiveShadow=!0,y.add(Z);const et=H-L,xt=new nt(new ve(.075,.075,et+.14,6),a.c12DarkTimber);xt.rotation.x=Math.PI/2,xt.position.set(0,p+.12,(H+L)*.5),y.add(xt);const X=Math.hypot(U,p+.08-z),ot=Math.atan2(p+.08-z,U);for(const at of[-1,1]){const rt=new nt(new pe(X+.08,.14,.08),a.c12DarkTimber);rt.position.set(at*U*.5,(z+p+.08)*.5-.04,H+.01),rt.rotation.z=-at*ot,rt.castShadow=!0,y.add(rt);const Et=new nt(new pe(.14,.16,.58),a.c12DarkTimber);Et.position.set(at*(f*.5+.12),x-.18,M+.28),Et.castShadow=!0,y.add(Et);const Ft=new nt(new pe(.11,.42,.11),a.c12DarkTimber);Ft.position.set(at*(f*.5+.08),x-.42,M+.18),Ft.rotation.x=-.58,y.add(Ft)}i.add(y)}function Uc(i,t,e,n,s,o,r){const a=new Me;a.position.set(t,s,o),F(a,.05,.26,.05,r.iron,0,-.04,.03),F(a,.04,.04,n,r.iron,e*.06,.06,n*.5);const c=new nt(new pe(.03,.24,.03),r.iron);c.position.set(e*.04,-.03,n*.36),c.rotation.x=.72,a.add(c);const l=e*.06,u=n-.04,h=new nt(new tn(.17,.14,4),r.iron);h.rotation.y=Math.PI/4,h.position.set(l,0,u),a.add(h);const d=new Bt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),f=new nt(new pe(.16,.21,.16),d);f.position.set(l,-.15,u),a.add(f);const g=new Es(16758880,0,18,1.7);return g.position.set(l,-.19,u+.14),a.add(g),i.add(a),{glassMat:d,light:g}}function Wm(i,t,e,n,s,o){const r=new Map;let a=null;const c=[];let l=-1/0;const u=t.parts.find(N=>N.id.endsWith("_part1")),h=t.parts.find(N=>N.id.endsWith("_part2")),d=t.parts.find(N=>N.id.endsWith("_part3")),f=t.parts.find(N=>N.id.endsWith("_part4"))||t.parts[0],g=t.parts.find(N=>N.id.endsWith("_part5")),x=t.parts.find(N=>N.id.endsWith("_part6")),p=new Set([f,g,x].filter(Boolean));let m=-1,y=-1;for(let N=0;N<f.exterior.length;N++){const j=f.exterior[N],ut=f.exterior[(N+1)%f.exterior.length],ft=ut[0]-j[0],pt=ut[1]-j[1],Dt=Math.hypot(ft,pt);-ft/(Dt||1)>.7&&Dt>y&&(y=Dt,m=N)}const M=f.exterior[m],_=f.exterior[(m+1)%f.exterior.length],b=_[0]-M[0],w=_[1]-M[1],E=Math.hypot(b,w),R=w/E,S=-b/E,v=e(_[0],_[1]),T=e(M[0],M[1]),D=Math.max(v,T)+9.55,z=Math.min(...[...p].flatMap(N=>N.exterior.map(([j,ut])=>e(j,ut))))-3.6,L=(h?Math.max(...h.exterior.map(([N,j])=>e(N,j))):8.73)+5.75,B=(d?Math.max(...d.exterior.map(([N,j])=>e(N,j))):8.89)+1.55,V=(u?Math.max(...u.exterior.map(([N,j])=>e(N,j))):7.99)+4.9,Z=new Bt({map:n.c12OchrePlaster.map,bumpMap:n.c12OchrePlaster.bumpMap,bumpScale:.055,roughness:.9,metalness:.01}),et=new Bt({map:n.c12WarmStone.map,bumpMap:n.c12WarmStone.bumpMap,bumpScale:.14,roughness:.92,metalness:.02}),xt=_i(n.roofs[1],1,1);for(const N of t.parts){const j=N.exterior;if(!j||j.length<3)continue;const ut=j.map(([_t,It])=>e(_t,It)),ft=Math.min(...ut),pt=p.has(N),Dt=pt?z:ft-3.6;let Ct;pt?Ct=D:N===h?Ct=L:N===d?Ct=B:N===u?Ct=V:Ct=ft+4.5,Ct>l&&(l=Ct),Ms(o,t.id,N);for(let _t=0;_t<j.length;_t++){const It=j[_t],$t=j[(_t+1)%j.length],te=Math.hypot($t[0]-It[0],$t[1]-It[1]);if(te<.05)continue;const ne=N===f&&_t===m,Kt=`${N.id}_e${_t}`,zt=($t[1]-It[1])/te,Se=-($t[0]-It[0])/te,re=(It[0]+$t[0])*.5,Ie=(It[1]+$t[1])*.5,hn=e(re,Ie),ke=ne?3.2:3.6,rn=ne?Z:et,we=Cn(It,$t,Dt,Ct,ke,!1),Ue=new nt(we,rn);Ue.castShadow=!0,Ue.receiveShadow=!0,Ue.userData={buildingId:t.id,wallKey:Kt,isMainFacade:ne},i.add(Ue),s.push(Ue);const Qe=Cn(It,$t,hn-.15,Ct,ke,!0),Ve=new nt(Qe,new Bt({visible:!1}));Ve.position.set(zt*.04,0,Se*.04),Ve.visible=!1,Ve.userData={buildingId:t.id,wallKey:Kt,isPhotoOverlay:!0},i.add(Ve);const $e=new Me;if($e.userData={buildingId:t.id,wallKey:Kt,isFacadeDetail:!0,isMainDetail:ne},!ne&&!(N===f&&_t===3||N===g&&(_t===0||_t===2)||N===x&&_t===0||N===d&&(_t===1||_t===2||_t===3)||N===h&&(_t===4||_t===5)||N===u&&(_t===1||_t===2||_t===3))&&!(N===f&&_t===0||N===g&&_t===3||N===x&&_t===3)&&!(N===h&&_t===1)&&!(N===d&&_t===0)&&!(N===f&&_t===2)&&te>=3.8&&N!==d){const Cl=(e(It[0],It[1])+e($t[0],$t[1]))*.5;Gm($e,It,$t,Cl,Ct,Math.min(N.floors,3),n)}i.add($e);const ma={wallKey:Kt,label:ne?`Fachada principal (Sur) · ${te.toFixed(1).replace(".",",")} m`:vs(zt,Se,te),mesh:Ue,overlayMesh:Ve,decGroup:$e,width:te,height:Ct-(hn-.15),midX:re,midZ:Ie,midGroundY:hn,nx:zt,nz:Se,hasPhoto:!1,photoDataUrl:null};r.set(Kt,ma),ne&&(a=ma)}}const X=a.decGroup,{fYaw:ot,placeOnFacade:at,groundAtS:rt}=yn(M,_,R,S,e),Et=Math.min(v,T)-.55,Ft=D-.36,yt=24,qt=(Ft-Et)/yt;for(let N=0;N<yt;N++){const j=N%2===0?n.c12QuoinRed:n.c12WhiteTrim,ut=Et+(N+.5)*qt,ft=qt*.99,pt=at(0,ut,0);F(pt,.62,ft,.09,j,.31,0,.04,!0),F(pt,.09,ft,.3,j,-.02,0,-.1,!0),X.add(pt);const Dt=at(1,ut,0);F(Dt,.62,ft,.09,j,-.31,0,.04,!0),F(Dt,.09,ft,.3,j,.02,0,-.1,!0),X.add(Dt)}const K=D-6.32,Q=D-3.22,P=at(.5,K,.035);F(P,E-1.2,.22,.06,n.c12ImpostaMat,0,0,0),X.add(P);const mt=at(.5,Q,.035);F(mt,E-1.2,.22,.06,n.c12ImpostaMat,0,0,0),X.add(mt);const dt=at(.5,D-.14,.24);F(dt,E+.88,.16,.56,n.c12WhiteTrim,0,0,0),X.add(dt);const Tt=at(.5,D-.42,.06),vt=new nt(new En(E-.1,.3),n.c12DentilMat);Tt.add(vt),X.add(Tt);const Wt=at(.5,D-.18,.48),Rt=new nt(new ve(.055,.055,E+.96,8),n.c12GutterMetal);Rt.rotation.z=Math.PI/2,Wt.add(Rt),X.add(Wt);const I=rt(.946),C=D-.36,J=C-(I-.1),st=at(.946,(C+I-.1)*.5,.11);st.add(new nt(new ve(.045,.045,J,8),n.c12GutterMetal)),X.add(st);const ht=at(.946,D-.27,.29),it=new nt(new ve(.042,.042,.42,8),n.c12GutterMetal);it.rotation.x=1.12,ht.add(it),X.add(ht);const Lt=rt(.015),St=C-(Lt-.1),Pt=at(.015,(C+Lt-.1)*.5,.1);Pt.add(new nt(new ve(.036,.036,St,8),n.c12GutterMetal)),X.add(Pt);const Qt=D-4.76,gt=D-1.78,Nt=[{s:.13,gw:1.04,gh:1.46,uw:1.04,uh:1.96},{s:.265,gw:1.04,gh:1.46,uw:1.04,uh:1.96},{s:.685,gw:1.12,gh:1.48,uw:1.12,uh:1.96},{s:.84,gw:1.44,gh:1.52,uw:1.46,uh:2.02}];for(const N of Nt){const j=at(N.s,rt(N.s)+1.48,.02);ir(j,N.gw,N.gh,!1,n),X.add(j);const ut=at(N.s,Qt,.02);ir(ut,N.uw,N.uh,!0,n),X.add(ut);const ft=at(N.s,gt,.02);ir(ft,N.uw,N.uh,!0,n),X.add(ft)}const Yt=.475,Zt=rt(Yt),At=at(Yt,Zt,.02),Jt=1.22,kt=2.34;F(At,.2,kt+.14,.14,n.c12DoorStone,-Jt*.5-.1,(kt+.14)*.5-.12,.06,!0),F(At,.2,kt+.14,.14,n.c12DoorStone,Jt*.5+.1,(kt+.14)*.5-.12,.06,!0),F(At,Jt+.4,.22,.15,n.c12DoorStone,0,kt+.02,.065,!0),F(At,Jt,kt,.05,n.belfryDark,0,kt*.5-.1,.032),F(At,Jt-.1,kt-.08,.05,n.c12DarkTimber,0,kt*.5-.1,.045),F(At,Jt*.5-.12,kt*.42,.03,n.belfryDark,-Jt*.24,kt*.65,.062),F(At,Jt*.5-.12,kt*.42,.03,n.belfryDark,Jt*.24,kt*.65,.062),F(At,Jt+.46,.18,.34,n.c12DoorStone,0,.02,.14,!0),F(At,.36,.18,.04,n.c12Plaque11A,0,kt+.28,.055),X.add(At);const se=at(Yt,K+1.38,.02);km(se,1.46,2.46,n),X.add(se);const W=at(Yt,Q+1.32,.02);Vm(W,n),X.add(W);const bt=(M[0]-_[0])/E,tt=(M[1]-_[1])/E,lt=-R,ct=-S,wt=[...p].flatMap(N=>N.exterior);let Gt=1/0,oe=-1/0,le=1/0,jt=-1/0;for(const[N,j]of wt){const ut=N*bt+j*tt,ft=N*lt+j*ct;ut<Gt&&(Gt=ut),ut>oe&&(oe=ut),ft<le&&(le=ft),ft>jt&&(jt=ft)}const he={cx:(Gt+oe)*.5*bt+(le+jt)*.5*lt,cz:(Gt+oe)*.5*tt+(le+jt)*.5*ct,ux:bt,uz:tt,vx:lt,vz:ct,lenU:oe-Gt,lenV:jt-le},Ee=Math.min(3.5,Math.max(1.5,he.lenV*.5*.64));Ss(i,he,D,.64,xt,et,n,-1,!1),Ic(i,he,(.24-.5)*he.lenU,D,Ee,et,xt,n,ot),Ic(i,he,(.77-.5)*he.lenU,D,Ee,et,xt,n,ot);const be=(g&&r.get(`${g.id}_e3`)||a).decGroup,Pe=[33.54,-37.32],He=[31.21,-27.17],We=Math.hypot(He[0]-Pe[0],He[1]-Pe[1]),Xe=(He[1]-Pe[1])/We,Ge=-(He[0]-Pe[0])/We,Fe=yn(Pe,He,Xe,Ge,e),Ht=Fe.groundAtS(.42),ie=D+2.45,xe=Fe.placeOnFacade(.42,(ie+Ht-.1)*.5,.1);xe.add(new nt(new ve(.045,.045,ie-(Ht-.1),8),n.c12GutterMetal)),be.add(xe);const Mt=.62,Xt=Fe.groundAtS(Mt),Vt=Fe.placeOnFacade(Mt,Xt,.03);F(Vt,1.32,.2,.16,n.c12DoorStone,0,2.18,.05,!0),F(Vt,1.04,2.12,.08,n.belfryDark,0,1.02,.03),F(Vt,.96,2.04,.05,n.c12DarkTimber,0,1,.045),be.add(Vt);const ee=Fe.groundAtS(.77),ae=Fe.placeOnFacade(.77,ee+1.35,.03);F(ae,.4,.9,.08,n.c12DoorStone,0,0,.02),F(ae,.26,.78,.08,n.belfryDark,0,0,.035),be.add(ae);const ce=Fe.placeOnFacade(Mt,Qt,.03);F(ce,1.12,.16,.14,n.c12DoorStone,0,.9,.05,!0),F(ce,1.12,.14,.18,n.c12DoorStone,0,-.88,.06,!0),F(ce,.88,1.66,.07,n.belfryDark,0,0,.025),F(ce,.78,1.56,.04,n.darkGlass,0,0,.04),F(ce,.92,.03,.03,n.iron,0,-.45,.1),be.add(ce);const A=Fe.placeOnFacade(Mt,gt-.1,.03);F(A,1.32,.18,.15,n.c12DoorStone,0,1.08,.05,!0),F(A,1.1,2.04,.07,n.belfryDark,0,0,.025),F(A,1,1.94,.04,n.c12DarkTimber,0,0,.042),F(A,1.32,.11,.4,n.c12DoorStone,0,-1.04,.2,!0),F(A,1.26,.036,.036,n.iron,0,-.06,.36),F(A,1.26,.03,.03,n.iron,0,-.92,.36);for(let N=0;N<9;N++){const j=(N/8-.5)*1.18;F(A,.022,.94,.022,n.iron,j,-.52,.36)}for(const N of[-.61,.61])F(A,.03,.036,.36,n.iron,N,-.06,.18);be.add(A);const k=Fe.placeOnFacade(.56,D+1.25,.03);F(k,.78,.14,.12,n.c12DoorStone,0,.55,.04),F(k,.6,.98,.07,n.belfryDark,0,0,.03),be.add(k);const q=Fe.placeOnFacade(.96,Fe.groundAtS(.96)+3.45,.04);c.push(Uc(q,0,1,.58,0,0,n)),be.add(q);const $=r.get(`${f.id}_e2`);if($){const N=f.exterior[2],j=f.exterior[3],ut=Math.hypot(j[0]-N[0],j[1]-N[1]),ft=yn(N,j,(j[1]-N[1])/ut,-(j[0]-N[0])/ut,e),pt=ft.placeOnFacade(.75,ft.groundAtS(.75)+3.85,.04);c.push(Uc(pt,0,-1,.56,0,0,n)),$.decGroup.add(pt)}if(h){const N=h.exterior[5],j=h.exterior[0],ut=Math.hypot(j[0]-N[0],j[1]-N[1]),ft=(j[0]-N[0])/ut,pt=(j[1]-N[1])/ut,Dt=-pt,Ct=ft;let _t=1/0,It=-1/0,$t=1/0,te=-1/0;for(const[zt,Se]of h.exterior){const re=zt*ft+Se*pt,Ie=zt*Dt+Se*Ct;re<_t&&(_t=re),re>It&&(It=re),Ie<$t&&($t=Ie),Ie>te&&(te=Ie)}const ne={cx:(_t+It)*.5*ft+($t+te)*.5*Dt,cz:(_t+It)*.5*pt+($t+te)*.5*Ct,ux:ft,uz:pt,vx:Dt,vz:Ct,lenU:It-_t,lenV:te-$t};Ss(i,ne,L,.62,xt,et,n,-1,!1);const Kt=r.get(`${h.id}_e1`);if(Kt){const zt=h.exterior[1],Se=h.exterior[2],re=Math.hypot(Se[0]-zt[0],Se[1]-zt[1]),Ie=yn(zt,Se,(Se[1]-zt[1])/re,-(Se[0]-zt[0])/re,e);for(const rn of[.28,.72]){const we=Ie.groundAtS(rn),Ue=Ie.placeOnFacade(rn,we+3.05,.03);F(Ue,1.06,.16,.12,n.c12DoorStone,0,1,.04),F(Ue,.94,1.85,.07,n.belfryDark,0,0,.03),F(Ue,.88,1.78,.05,n.c12DarkTimber,0,0,.045),Kt.decGroup.add(Ue);const Qe=Ie.placeOnFacade(rn,we+.9,.03);F(Qe,.94,1.45,.07,n.belfryDark,0,0,.03),Kt.decGroup.add(Qe)}const hn=Ie.placeOnFacade(.5,L+.85,.03);F(hn,.28,.72,.07,n.belfryDark,0,0,.03),Kt.decGroup.add(hn);const ke=Ie.placeOnFacade(.5,Ie.groundAtS(.5)+.65,.35);F(ke,re*.82,.04,.04,n.iron,0,.5,0),F(ke,re*.82,.035,.035,n.iron,0,-.35,0);for(let rn=0;rn<19;rn++){const we=(rn/18-.5)*(re*.8);F(ke,.022,.88,.022,n.iron,we,.08,0)}Kt.decGroup.add(ke)}}if(d){const N=new Ze;d.exterior.forEach(([pt,Dt],Ct)=>{Ct===0?N.moveTo(pt,-Dt):N.lineTo(pt,-Dt)}),N.closePath();const j=new Gn(N);j.rotateX(-Math.PI/2);const ut=new nt(j,n.c12DoorStone);ut.position.y=B+.02,ut.receiveShadow=!0,i.add(ut);const ft=r.get(`${d.id}_e0`);if(ft){const pt=d.exterior[0],Dt=d.exterior[1],Ct=Math.hypot(Dt[0]-pt[0],Dt[1]-pt[1]),It=yn(pt,Dt,(Dt[1]-pt[1])/Ct,-(Dt[0]-pt[0])/Ct,e).placeOnFacade(.5,B+.56,.08);F(It,Ct-.14,.04,.04,n.iron,0,.52,0),F(It,Ct-.14,.035,.035,n.iron,0,-.46,0);const $t=15;for(let te=0;te<$t;te++){const ne=(te/($t-1)-.5)*(Ct-.24);F(It,.024,1.06,.024,n.iron,ne,.02,0)}ft.decGroup.add(It)}}return u&&Mo(i,u.exterior,V,xt,3.2),{walls:r,mainFacade:a,buildingMaxY:Math.max(l,D+3.4),lanternRefs:c,customFocus:{x:30.8,z:-18.5,lookX:24,lookZ:-30.5,pitch:.26},customStyleLabel:"Arquitectura real modelada en 3D (fachada ocre, esquinales rojo/blanco, galería y buhardillas)"}}function Xm(i,t,e,n,s,o,r){const[a,c]=t,[l,u]=e,h=l-a,d=u-c,f=Math.hypot(h,d);if(f<3.6||o<1)return;const g=d/f,x=-h/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/3.8)));for(let y=1;y<Math.min(o,3);y++){const M=n+y*2.95+.65;if(!(M+.95>s))for(let _=0;_<m;_++){const b=(_+1)/(m+1),w=new Me;w.position.set(a+h*b+g*.03,M,c+d*b+x*.03),w.rotation.y=p,F(w,1.02,1.32,.08,r.c14CutStone,0,0,.03),F(w,.78,1.06,.06,r.c14WarmSlats,0,0,.06),i.add(w)}}}function qm(i,t,e,n,s,o){const r=new Me;r.position.set(t,e,n);const a=new nt(new ve(.48,.72,3.2,14),s);a.position.y=1.1,a.castShadow=!0,a.receiveShadow=!0,r.add(a);const c=new nt(new ve(.42,.44,.44,12),o);c.position.y=2.86,r.add(c);const l=new nt(new ve(.56,.5,.14,14),s);l.position.y=2.64,r.add(l);for(let p=0;p<6;p++){const m=p/6*Math.PI*2,y=Math.cos(m)*.47,M=Math.sin(m)*.47;for(const _ of[-.42,.42]){const b=new nt(new pe(.08,.48,.08),s);b.position.set(y,2.86,M),b.rotation.y=-m,b.rotation.x=_,r.add(b)}}const u=new nt(new ve(.78,.84,.18,14),s);u.position.y=3.16,u.castShadow=!0,r.add(u);const h=new nt(new ve(.42,.78,.22,14),s);h.position.y=3.34,h.castShadow=!0,r.add(h);const d=new nt(new ve(.14,.18,.24,10),s);d.position.y=3.55,r.add(d);const f=new nt(new ve(.075,.12,.26,10),s);f.position.y=3.78,r.add(f);const g=new nt(new tn(.13,.36,10),s);g.position.y=4.06,r.add(g);const x=new nt(new xi(.08,8,8),s);x.position.y=4.24,r.add(x),i.add(r)}function Ym(i,t,e,n,s,o){const r=new Map;let a=null,c=null,l=-1/0;const u=t.parts.find(Ht=>Ht.id.endsWith("_part1"))||t.parts[0],h=t.parts.find(Ht=>Ht.id.endsWith("_part2")),d=t.parts.find(Ht=>Ht.id.endsWith("_part3")),f=new Set([u,h,d].filter(Boolean));let g=-1,x=-1;for(let Ht=0;Ht<u.exterior.length;Ht++){const ie=u.exterior[Ht],xe=u.exterior[(Ht+1)%u.exterior.length],Mt=xe[0]-ie[0],Xt=xe[1]-ie[1],Vt=Math.hypot(Mt,Xt);Xt/(Vt||1)<-.7&&Vt>x&&(x=Vt,g=Ht)}const p=u.exterior[g],m=u.exterior[(g+1)%u.exterior.length],y=m[0]-p[0],M=m[1]-p[1],_=Math.hypot(y,M),b=M/_,w=-y/_,E=e(m[0],m[1]),R=e(p[0],p[1]),S=Math.max(E,R)+9.15,v=new Bt({map:n.c14Stone.map,bumpMap:n.c14Stone.bumpMap,bumpScale:.14,roughness:.92,metalness:.02}),T=_i(n.c14DarkRoof,1,1);for(const Ht of t.parts){const ie=Ht.exterior;if(!ie||ie.length<3)continue;const xe=ie.map(([ae,ce])=>e(ae,ce)),Mt=Math.min(...xe),Xt=Math.max(...xe),Vt=Mt-3.6;let ee;f.has(Ht)?ee=S:ee=Math.min(S-.55,Xt+.35+Math.max(1,Ht.floors)*2.65),ee>l&&(l=ee),Ms(o,t.id,Ht);for(let ae=0;ae<ie.length;ae++){const ce=ie[ae],A=ie[(ae+1)%ie.length],k=Math.hypot(A[0]-ce[0],A[1]-ce[1]);if(k<.05)continue;const q=Ht===u&&ae===g,$=`${Ht.id}_e${ae}`,N=(A[1]-ce[1])/k,j=-(A[0]-ce[0])/k,ut=(ce[0]+A[0])*.5,ft=(ce[1]+A[1])*.5,pt=e(ut,ft),Dt=Cn(ce,A,Vt,ee,3.6,!1),Ct=new nt(Dt,v);Ct.castShadow=!0,Ct.receiveShadow=!0,Ct.userData={buildingId:t.id,wallKey:$,isMainFacade:q},i.add(Ct),s.push(Ct);const _t=Cn(ce,A,pt-.15,ee,3.6,!0),It=new nt(_t,new Bt({visible:!1}));It.position.set(N*.04,0,j*.04),It.visible=!1,It.userData={buildingId:t.id,wallKey:$,isPhotoOverlay:!0},i.add(It);const $t=new Me;if($t.userData={buildingId:t.id,wallKey:$,isFacadeDetail:!0,isMainDetail:q},!q&&k>=3.6&&!(Ht===u&&ae===4||Ht===h&&(ae===1||ae===3)||Ht===d&&ae===2)){const Kt=(e(ce[0],ce[1])+e(A[0],A[1]))*.5;Xm($t,ce,A,Kt,ee,Math.min(Ht.floors,3),n)}i.add($t);const te={wallKey:$,label:q?`Fachada principal (Oeste) · ${k.toFixed(1).replace(".",",")} m`:vs(N,j,k),mesh:Ct,overlayMesh:It,decGroup:$t,width:k,height:ee-(pt-.15),midX:ut,midZ:ft,midGroundY:pt,nx:N,nz:j,hasPhoto:!1,photoDataUrl:null};r.set($,te),q&&(a=te)}}const D=a.decGroup,{placeOnFacade:U,groundAtS:z}=yn(p,m,b,w,e),H=E-.3,L=S-.35,O=13,B=(L-H)/O;for(let Ht=0;Ht<O;Ht++){const ie=Ht%2===0?.44:.28,xe=H+(Ht+.5)*B,Mt=U(.018,xe,.035);F(Mt,ie,B*.86,.08,n.c14CutStone,0,0,0,!0),D.add(Mt)}const Y=L-H,V=U(.015,(H+L)*.5,.12),Z=new nt(new ve(.044,.044,Y,8),n.iron);V.add(Z),D.add(V);const et=U(.03,S-3.55,.05);F(et,.05,.24,.05,n.iron,0,-.04,.04),F(et,.04,.04,.56,n.iron,-.08,.06,.28);const xt=new nt(new tn(.18,.14,4),n.iron);xt.rotation.y=Math.PI/4,xt.position.set(-.08,0,.52),et.add(xt);const X=new Bt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),ot=new nt(new pe(.16,.2,.16),X);ot.position.set(-.08,-.14,.52),et.add(ot);const at=new Es(16758880,0,18,1.7);at.position.set(-.08,-.18,.65),et.add(at),D.add(et),c={glassMat:X,light:at};for(let Ht=0;Ht<18;Ht++){const ie=.04+Ht/17*.92,xe=U(ie,S-.28,.18);F(xe,.17,.18,.44,n.c14CutStone,0,.06,.02,!0),F(xe,.16,.14,.28,n.c14CutStone,0,-.08,-.05,!0),D.add(xe)}const rt=S-4.7,Et=S-1.85,Ft=z(.19),yt=U(.19,Ft+1.15,.03);F(yt,.22,.62,.08,n.c14CutStone,0,0,.01),F(yt,.12,.5,.09,n.belfryDark,0,0,.02),D.add(yt);const qt=U(.14,rt,.02);F(qt,1.06,.22,.16,n.c14CutStone,0,.88,.05,!0),F(qt,1.04,.12,.2,n.c14CutStone,0,-.84,.07,!0),F(qt,.88,1.58,.06,n.c14WarmSlats,0,0,.03),D.add(qt);const K=z(.4),Q=U(.4,K,.03);F(Q,1.52,2.24,.08,n.belfryDark,0,1.02,.02),F(Q,.32,1.52,.26,n.c14CutStone,-.9,.72,.08,!0),F(Q,.32,1.52,.26,n.c14CutStone,.9,.72,.08,!0),F(Q,.42,.15,.32,n.c14CutStone,-.9,1.5,.09,!0),F(Q,.42,.15,.32,n.c14CutStone,.9,1.5,.09,!0);const P=new Ze;P.absarc(0,0,1.06,0,Math.PI,!1),P.lineTo(-.74,0),P.absarc(0,0,.74,Math.PI,0,!0),P.closePath();const mt=new gn(P,{depth:.26,bevelEnabled:!1,curveSegments:20}),dt=new nt(mt,n.c14CutStone);dt.position.set(0,1.52,-.05),dt.castShadow=!0,dt.receiveShadow=!0,Q.add(dt),F(Q,2.26,.18,.3,n.c14CutStone,0,2.66,.1,!0);for(const Ht of[-.9,.9]){F(Q,.32,.16,.28,n.c14CutStone,Ht,2.82,.09,!0);const ie=new nt(new tn(.18,.62,4),n.c14CutStone);ie.rotation.y=Math.PI/4,ie.position.set(Ht,3.2,.09),ie.castShadow=!0,Q.add(ie);const xe=new nt(new xi(.055,7,7),n.c14CutStone);xe.position.set(Ht,3.53,.09),Q.add(xe)}F(Q,.34,.34,.14,n.c14CutStone,0,2.98,.08,!0),D.add(Q);const Tt=U(.4,rt,.02);F(Tt,1.4,.22,.16,n.c14CutStone,0,.92,.05,!0),F(Tt,1.4,.14,.22,n.c14CutStone,0,-.88,.07,!0),F(Tt,1.22,1.66,.05,n.c01WarmWood,0,0,.025),F(Tt,.48,.96,.04,n.darkGlass,-.28,-.26,.042),F(Tt,.48,.96,.04,n.darkGlass,.28,-.26,.042),F(Tt,.06,1.04,.06,n.c01WarmWood,0,-.26,.05),F(Tt,1.2,.56,.065,n.c14SageBlind,0,.5,.06),F(Tt,1.22,.032,.032,n.iron,0,-.58,.11),D.add(Tt);const vt=U(.4,Et,.02),Wt=1.26,Rt=1.2,I=.24;F(vt,Wt,I,.14,n.c14CutStone,0,Rt*.5-I*.5,.05,!0),F(vt,Wt,I,.16,n.c14CutStone,0,-Rt*.5+I*.5,.06,!0),F(vt,I,Rt-I*2,.14,n.c14CutStone,-Wt*.5+I*.5,0,.05,!0),F(vt,I,Rt-I*2,.14,n.c14CutStone,Wt*.5-I*.5,0,.05,!0),F(vt,.78,.72,.04,n.darkGlass,0,0,.03),F(vt,.05,.72,.055,n.c01WarmWood,0,0,.048),F(vt,.78,.05,.055,n.c01WarmWood,0,0,.048),F(vt,.58,.16,.09,n.c14CutStone,0,-.92,.04),D.add(vt);const C=4,J=.5,st=.98,ht=(st-J)/C*_;for(let Ht=0;Ht<C;Ht++){const ie=J+(Ht+.5)/C*(st-J),xe=z(ie),Mt=U(ie,xe,.25);F(Mt,ht+.06,.62,.46,v,0,.16,0,!0),F(Mt,ht+.08,.1,.52,n.c14CutStone,0,.5,.02,!0),D.add(Mt)}const it=U(.77,rt,.02);F(it,1.14,.22,.16,n.c14CutStone,0,.88,.05,!0),F(it,1.12,.12,.2,n.c14CutStone,0,-.84,.07,!0),F(it,.96,1.58,.06,n.c14WarmSlats,0,0,.03),F(it,.98,.032,.032,n.iron,0,-.58,.11),D.add(it);const Lt=U(.77,Et-.05,.02),St=1.52,Pt=2.18;F(Lt,.16,Pt-.25,.14,n.c14CutStone,-St*.5-.04,-.1,.05,!0),F(Lt,.16,Pt-.25,.14,n.c14CutStone,St*.5+.04,-.1,.05,!0);const Qt=new Ze;Qt.moveTo(-.88,0),Qt.quadraticCurveTo(0,.34,St*.5+.12,0),Qt.lineTo(St*.5+.12,.22),Qt.quadraticCurveTo(0,.56,-.88,.22),Qt.closePath();const gt=new nt(new gn(Qt,{depth:.16,bevelEnabled:!1}),n.c14CutStone);gt.position.set(0,Pt*.5-.24,-.02),gt.castShadow=!0,Lt.add(gt),F(Lt,St-.08,Pt-.12,.06,n.c14WarmSlats,0,-.06,.03),F(Lt,St+.24,.12,.24,n.c14CutStone,0,-Pt*.5,.09,!0);const Nt=1.02,Yt=-Pt*.5+.06;F(Lt,St+.04,.04,.04,n.iron,0,Yt+Nt,.12),F(Lt,St+.04,.035,.035,n.iron,0,Yt+.08,.12);for(let Ht=0;Ht<11;Ht++){const ie=(Ht/10-.5)*(St-.08);F(Lt,.024,Nt,.024,n.iron,ie,Yt+Nt*.5,.12)}D.add(Lt);const Zt=(p[0]-m[0])/_,At=(p[1]-m[1])/_,Jt=-b,kt=-w,se=[...f].flatMap(Ht=>Ht.exterior);let W=1/0,bt=-1/0,tt=1/0,lt=-1/0;for(const[Ht,ie]of se){const xe=Ht*Zt+ie*At,Mt=Ht*Jt+ie*kt;xe<W&&(W=xe),xe>bt&&(bt=xe),Mt<tt&&(tt=Mt),Mt>lt&&(lt=Mt)}const ct={cx:(W+bt)*.5*Zt+(tt+lt)*.5*Jt,cz:(W+bt)*.5*At+(tt+lt)*.5*kt,ux:Zt,uz:At,vx:Jt,vz:kt,lenU:bt-W,lenV:lt-tt};Ss(i,ct,S,.44,T,v,n,-1,!1);const wt=ct.lenV*.5+.48,Gt=ct.lenU*.5+.48,oe=Math.min(3.5,Math.max(1.5,ct.lenV*.5*.44)),le=(Ht,ie,xe)=>[ct.cx+Ht*Zt+ie*Jt,xe,ct.cz+Ht*At+ie*kt],jt=le(0,-wt+.02,S-.14),he=new nt(new ve(.06,.06,Gt*2,8),n.iron);he.rotation.z=Math.PI/2,he.rotation.y=Math.atan2(-At,Zt),he.position.set(jt[0],jt[1],jt[2]),i.add(he);const Ee=-ct.lenU*.29,ze=-ct.lenV*.24,be=le(Ee,ze,S+oe*.46);qm(i,be[0],be[1],be[2],n.c14CutStone,n.belfryDark);const Pe=ct.lenU*.17,He=-ct.lenV*.22,We=le(Pe,He,S+oe*.5),Xe=new Me;Xe.position.set(We[0],We[1],We[2]);const Ge=new nt(new ve(.1,.1,2.85,10),n.c14SteelFlue);Ge.position.y=1.1,Ge.castShadow=!0,Xe.add(Ge);const Fe=new nt(new tn(.22,.16,10),n.c14SteelFlue);Fe.position.y=2.66,Xe.add(Fe),i.add(Xe);for(const Ht of t.parts){if(f.has(Ht))continue;const ie=Ht.exterior.map(([Xt,Vt])=>e(Xt,Vt)),xe=Math.max(...ie),Mt=Math.min(S-.55,xe+.35+Math.max(1,Ht.floors)*2.65);Mo(i,Ht.exterior,Mt,T,3.4)}return{walls:r,mainFacade:a,buildingMaxY:l,lanternRef:c,customStyleLabel:"Arquitectura real modelada en 3D (portada de piedra y espantabrujas)"}}function $m(i,t,e,n,s,o,r){const[a,c]=t,[l,u]=e,h=l-a,d=u-c,f=Math.hypot(h,d);if(f<3.6||o<1)return;const g=d/f,x=-h/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/4.2)));for(let y=1;y<Math.min(o,2);y++){const M=n+y*2.85+.55;if(!(M+.9>s))for(let _=0;_<m;_++){const b=(_+1)/(m+1),w=new Me;w.position.set(a+h*b+g*.03,M,c+d*b+x*.03),w.rotation.y=p,F(w,1,1.32,.08,r.lintelStone,0,0,.03),F(w,.76,1.06,.05,r.darkTimber,0,0,.055),F(w,.6,.88,.04,r.darkGlass,0,0,.072),i.add(w)}}}function Zm(i,t,e,n,s,o){const[r,a]=t,[c,l]=e,u=c-r,h=l-a,d=Math.hypot(u,h);if(d<4.5)return;const f=h/d,g=-u/d,x=Math.atan2(f,g),p=d>11?3:2;for(const m of[n+2.1,n+4.85])if(!(m+1.1>s))for(let y=0;y<p;y++){const M=(y+1)/(p+1),_=new Me;_.position.set(r+u*M+f*.03,m,a+h*M+g*.03),_.rotation.y=x,F(_,.94,1.5,.06,o.c15LightWood,0,0,.03),F(_,.76,1.32,.05,o.darkGlass,0,0,.048),F(_,.04,1.32,.06,o.c15LightWood,0,0,.06),F(_,1.08,.12,.22,o.c15SalmonPlinthMat,0,-.8,.08,!0),i.add(_)}}function io(i,t,e,n,s,o){const r=new Me;r.position.set(t,e,n);const a=new nt(new ve(.19*s,.13*s,.28*s,8),o.c15PotClay);a.position.y=.14*s,a.castShadow=!0,r.add(a);const c=[[0,.42,0,.26],[-.14,.36,.1,.19],[.15,.38,-.06,.2],[.02,.54,.06,.17]];for(const[l,u,h,d]of c){const f=new nt(new Gi(d*s,0),o.c15Foliage);f.position.set(l*s,u*s,h*s),f.castShadow=!0,r.add(f)}i.add(r)}function Nc(i,t,e,n){const s=new Me;F(s,.05,.28,.05,n.iron,0,-.04,.03),F(s,.04,.04,e,n.iron,t*.08,.06,e*.5);const o=new nt(new pe(.03,.26,.03),n.iron);o.position.set(t*.05,-.03,e*.38),o.rotation.x=.72,s.add(o);const r=t*.08,a=e-.04,c=new nt(new tn(.18,.15,4),n.iron);c.rotation.y=Math.PI/4,c.position.set(r,0,a),s.add(c);const l=new Bt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),u=new nt(new pe(.17,.23,.17),l);u.position.set(r,-.16,a),s.add(u);const h=new Es(16758880,0,18,1.7);return h.position.set(r,-.2,a+.16),s.add(h),i.add(s),{glassMat:l,light:h}}function Jm(i,t,e,n,s,o){const a=t.lenU*.5+.68,c=t.lenV*.5+.68,l=Math.max(.8,a-c),u=(H,L,O)=>[t.cx+H*t.ux+L*t.vx,O,t.cz+H*t.uz+L*t.vz],h=u(-l,0,e+n),d=u(+l,0,e+n),f=u(-a,-c,e-.16),g=u(+a,-c,e-.16),x=u(-a,+c,e-.16),p=u(+a,+c,e-.16),m=Math.hypot(c,n+.16),y=a*2/3.2,M=l*2/3.2,_=c*2/3.2,b=m/2.6,w=(y-M)*.5,E=new Ne,R=new Float32Array([...f,...g,...d,...f,...d,...h,...p,...x,...h,...p,...h,...d,...x,...f,...h,...g,...p,...d]),S=new Float32Array([0,0,y,0,w+M,b,0,0,w+M,b,w,b,0,0,y,0,w+M,b,0,0,w+M,b,w,b,0,0,_,0,_*.5,b,0,0,_,0,_*.5,b]);E.setAttribute("position",new Te(R,3)),E.setAttribute("uv",new Te(S,2)),E.computeVertexNormals();const v=s.clone();v.side=on;const T=new nt(E,v);T.castShadow=!0,T.receiveShadow=!0,i.add(T);const D=(H,L,O)=>{const B=new G(...H),Y=new G(...L),V=new G().subVectors(Y,B),Z=V.length(),et=new nt(new ve(O,O,Z+.08,6),o.iron);et.position.copy(B).add(Y).multiplyScalar(.5),et.quaternion.setFromUnitVectors(new G(0,1,0),V.normalize()),i.add(et)};D(h,d,.11),D(h,f,.075),D(h,x,.075),D(d,g,.075),D(d,p,.075),D(f,g,.065),D(x,p,.065),D(f,x,.065),D(g,p,.065);const U=new Me;U.position.set(t.cx,0,t.cz),U.rotation.y=Math.atan2(-t.uz,t.ux),F(U,t.lenU+1.24,.14,t.lenV+1.24,o.c15EaveSoffit,0,e-.1,0,!1,!0);const z=(H,L,O,B)=>{for(let Y=0;Y<H;Y++){const Z=((Y+.5)/H-.5)*(L-.5),et=new Me;O==="u"?(et.position.set(Z,e-.24,B*(t.lenV*.5+.26)),F(et,.13,.15,.62,o.c15CorbelWood,0,.04,B*.04,!0),F(et,.12,.14,.38,o.c15CorbelWood,0,-.09,-B*.08,!0)):(et.position.set(B*(t.lenU*.5+.26),e-.24,Z),F(et,.62,.15,.13,o.c15CorbelWood,B*.04,.04,0,!0),F(et,.38,.14,.12,o.c15CorbelWood,-B*.08,-.09,0,!0)),U.add(et)}};z(15,t.lenU,"u",-1),z(15,t.lenU,"u",1),z(10,t.lenV,"v",-1),z(10,t.lenV,"v",1);for(const H of[-l+.25,l-.25]){const L=new Me;L.position.set(H,e+n-.25,0),F(L,.72,1.75,.62,o.darkTimber,0,.65,0,!0),F(L,.78,.28,.68,o.belfryDark,0,1.38,0);const O=new nt(new tn(.62,.36,4),o.iron);O.rotation.y=Math.PI/4,O.scale.set(1.15,1,.95),O.position.y=1.66,O.castShadow=!0,L.add(O),U.add(L)}i.add(U)}function Ni(i,t,e,n,s,o=!0){F(i,t,e,.04,s.c15LightWood,0,0,.025);const r=t-.14,a=e-.14;if(F(i,r,a,.032,s.darkGlass,0,0,.042),F(i,.04,a,.04,s.c15LightWood,0,0,.056),F(i,r,.035,.04,s.c15LightWood,0,-.05,.056),n>0){const c=a*n;F(i,r+.02,c,.045,s.c15RolledBlind,0,a*.5-c*.5,.062)}o&&F(i,t+.12,.1,.16,s.c15SalmonPlinthMat,0,-e*.5-.04,.06,!0)}function Km(i,t,e,n,s,o){const r=new Map;let a=null;const c=[];let l=-1/0;const u=t.parts.find(Mt=>Mt.id.endsWith("_part1"))||t.parts[0];t.parts.find(Mt=>Mt.id.endsWith("_part2"));const h=t.parts.find(Mt=>Mt.id.endsWith("_part3")),d=t.parts.find(Mt=>Mt.id.endsWith("_part4")),f=t.parts.find(Mt=>Mt.id.endsWith("_part5")),g=t.parts.find(Mt=>Mt.id.endsWith("_part6")),x=new Bt({map:n.c15SalmonPlinth.map,bumpMap:n.c15SalmonPlinth.bumpMap,bumpScale:.1,roughness:.9,metalness:.01}),p={...n,c15SalmonPlinthMat:x},m=new Bt({map:n.c15IvoryStucco.map,bumpMap:n.c15IvoryStucco.bumpMap,bumpScale:.04,roughness:.88,metalness:.01}),y=_i(n.c14DarkRoof,1,1),M=n.stones[1],_=new Bt({map:M.map,bumpMap:M.bumpMap,bumpScale:.09,roughness:.92,metalness:.02}),b=_i(n.roofs[0],1,1);let w=-1,E=-1,R=-1,S=-1;for(let Mt=0;Mt<u.exterior.length;Mt++){const Xt=u.exterior[Mt],Vt=u.exterior[(Mt+1)%u.exterior.length],ee=Vt[0]-Xt[0],ae=Vt[1]-Xt[1],ce=Math.hypot(ee,ae),A=ae/(ce||1),k=-ee/(ce||1);A>.7&&ce>E&&(E=ce,w=Mt),k<-.7&&ce>S&&(S=ce,R=Mt)}const v=u.exterior[w],T=u.exterior[(w+1)%u.exterior.length],D=(T[1]-v[1])/E,U=-(T[0]-v[0])/E,z=u.exterior[R],H=u.exterior[(R+1)%u.exterior.length],L=(H[1]-z[1])/S,O=-(H[0]-z[0])/S,B=e(T[0],T[1]),Y=e(v[0],v[1]),V=Math.max(B,Y)+.36,Z=V+6.35,et=V+3.16,X=Math.min(...u.exterior.map(([Mt,Xt])=>e(Mt,Xt)))-3.6;{const Mt=u.exterior;l=Math.max(l,Z),Ms(o,t.id,{exterior:Mt,holes:[]});for(let Xt=0;Xt<Mt.length;Xt++){const Vt=Mt[Xt],ee=Mt[(Xt+1)%Mt.length],ae=Math.hypot(ee[0]-Vt[0],ee[1]-Vt[1]);if(ae<.05)continue;const ce=Xt===w,A=Xt===R,k=`${u.id}_e${Xt}`,q=(ee[1]-Vt[1])/ae,$=-(ee[0]-Vt[0])/ae,N=(Vt[0]+ee[0])*.5,j=(Vt[1]+ee[1])*.5,ut=e(N,j),ft=Cn(Vt,ee,X,Z,3.6,!1),pt=new nt(ft,m);pt.castShadow=!0,pt.receiveShadow=!0,pt.userData={buildingId:t.id,wallKey:k,isMainFacade:ce},i.add(pt),s.push(pt);const Dt=Cn(Vt,ee,ut-.15,Z,3.6,!0),Ct=new nt(Dt,new Bt({visible:!1}));Ct.position.set(q*.04,0,$*.04),Ct.visible=!1,Ct.userData={buildingId:t.id,wallKey:k,isPhotoOverlay:!0},i.add(Ct);const _t=new Me;if(_t.userData={buildingId:t.id,wallKey:k,isFacadeDetail:!0,isMainDetail:ce},!ce&&!A&&ae>=4.5){const $t=yn(Vt,ee,q,$,e),te=15.22,ne=Math.min(e(Vt[0],Vt[1]),e(ee[0],ee[1]))-.5,Kt=$t.placeOnFacade(.5,(te+ne)*.5,.055);F(Kt,ae+.08,te-ne,.09,x,0,0,0),_t.add(Kt);const zt=(e(Vt[0],Vt[1])+e(ee[0],ee[1]))*.5;Zm(_t,Vt,ee,zt,Z,p)}i.add(_t);const It={wallKey:k,label:ce?`Fachada principal (Este) · ${ae.toFixed(1).replace(".",",")} m`:A?`Cara Norte · ${ae.toFixed(1).replace(".",",")} m`:vs(q,$,ae),mesh:pt,overlayMesh:Ct,decGroup:_t,width:ae,height:Z-(ut-.15),midX:N,midZ:j,midGroundY:ut,nx:q,nz:$,hasPhoto:!1,photoDataUrl:null};r.set(k,It),ce&&(a=It)}}const ot=(H[0]-z[0])/S,at=(H[1]-z[1])/S,rt=-L,Et=-O;let Ft=1/0,yt=-1/0,qt=1/0,K=-1/0;for(const[Mt,Xt]of u.exterior){const Vt=Mt*ot+Xt*at,ee=Mt*rt+Xt*Et;Vt<Ft&&(Ft=Vt),Vt>yt&&(yt=Vt),ee<qt&&(qt=ee),ee>K&&(K=ee)}const Q={cx:(Ft+yt)*.5*ot+(qt+K)*.5*rt,cz:(Ft+yt)*.5*at+(qt+K)*.5*Et,ux:ot,uz:at,vx:rt,vz:Et,lenU:yt-Ft,lenV:K-qt};Jm(i,Q,Z,3.25,y,p);const P=a.decGroup,mt=yn(v,T,D,U,e),dt=E*.96,Tt=1.9,vt=2.4,Wt=mt.placeOnFacade(.48,V-vt*.5,Tt*.5);F(Wt,dt,vt,Tt,n.c15PorchConcrete,0,0,0,!0,!0),F(Wt,dt+.08,.1,Tt+.08,n.lintelStone,0,vt*.5-.04,0,!0,!0),P.add(Wt);const Rt=mt.placeOnFacade(.23,V,Tt);for(let Mt=0;Mt<3;Mt++){const Xt=-(Mt+1)*.17+.08,Vt=.22+Mt*.32;F(Rt,2.05,.24,.36,n.c15PorchConcrete,0,Xt,Vt,!0,!0)}P.add(Rt);const I=mt.placeOnFacade(.925,V-.25,Tt*.65);F(I,.98,.72,.98,_,0,0,0,!0,!0),io(I,0,.3,0,1.35,p),P.add(I);for(const[Mt,Xt,Vt]of[[.13,Tt-.25,1],[.33,Tt-.25,1.08],[.83,Tt-.3,1.15]]){const ee=mt.placeOnFacade(Mt,V,Xt);io(ee,0,0,0,Vt,p),P.add(ee)}const C=mt.placeOnFacade(.59,V,.42);F(C,1.32,.06,.42,n.c15LightWood,0,.46,0,!0),F(C,1.32,.42,.05,n.c15LightWood,0,.74,-.18,!0);for(const Mt of[-.56,.56])F(C,.06,.48,.4,n.iron,Mt,.24,0,!0),F(C,.05,.38,.05,n.iron,Mt,.62,-.17);P.add(C);const J=et-.22-V,st=.94,ht=J-st-.22;for(const Mt of[.06,.4]){const Xt=mt.placeOnFacade(Mt,V,1.56);F(Xt,.44,st,.44,x,0,st*.5,0,!0,!0),F(Xt,.5,.08,.5,x,0,st-.04,0,!0),F(Xt,.38,.08,.38,n.c15ColumnWhite,0,st+.04,0,!0);const Vt=new nt(new ve(.145,.165,ht,16),n.c15ColumnWhite);Vt.position.y=st+.08+ht*.5,Vt.castShadow=!0,Vt.receiveShadow=!0,Xt.add(Vt),F(Xt,.36,.08,.36,n.c15ColumnWhite,0,st+.08+ht+.04,0,!0),F(Xt,.42,.09,.42,n.c15ColumnWhite,0,st+.08+ht+.11,0,!0),P.add(Xt)}const it=E*.94,Lt=1.72,St=mt.placeOnFacade(.48,et-.12,Lt*.5);F(St,it,.24,Lt,x,0,0,0,!0,!0),F(St,it-.08,.05,Lt-.08,n.c15ColumnWhite,0,-.13,0);const Pt=.98,Qt=.12+Pt,gt=.2,Nt=Lt*.5-.06;F(St,it-.04,.042,.042,n.iron,0,Qt,Nt),F(St,it-.04,.032,.032,n.iron,0,gt,Nt),F(St,it-.04,.025,.025,n.iron,0,Qt-.14,Nt);const Yt=42;for(let Mt=0;Mt<Yt;Mt++){const Xt=(Mt/(Yt-1)-.5)*(it-.12);F(St,.022,Pt,.022,n.iron,Xt,.12+Pt*.5,Nt)}for(const Mt of[-(it*.5-.04),it*.5-.04]){F(St,.04,.042,Lt-.08,n.iron,Mt,Qt,0),F(St,.032,.032,Lt-.08,n.iron,Mt,gt,0);for(let Xt=0;Xt<7;Xt++){const Vt=(Xt/6-.5)*(Lt-.14);F(St,.022,Pt,.022,n.iron,Mt,.12+Pt*.5,Vt)}}P.add(St);const Zt=mt.placeOnFacade(.18,V+1.58,.02);Ni(Zt,.94,1.66,0,p,!0),io(Zt,-.22,-.82,.16,.52,p),P.add(Zt);const At=1.22,Jt=1.82,kt=mt.placeOnFacade(.46,V,.02),se=new Ze;se.moveTo(-At*.5,0),se.lineTo(-At*.5,Jt),se.absarc(0,Jt,At*.5,Math.PI,0,!0),se.lineTo(At*.5,0),se.closePath();const W=new nt(new gn(se,{depth:.06,bevelEnabled:!1,curveSegments:16}),n.c15PaleDoor);W.position.z=.01,kt.add(W);const bt=new Ze;bt.moveTo(-At*.44,Jt+.04),bt.absarc(0,Jt+.04,At*.44,Math.PI,0,!0),bt.closePath();const tt=new nt(new Gn(bt,14),n.darkGlass);tt.position.z=.075,kt.add(tt),F(kt,At+.3,.09,.24,n.lintelStone,0,.04,.1,!0),P.add(kt);const lt=mt.placeOnFacade(.56,V+1.48,.04);F(lt,.24,.32,.12,n.iron,0,0,.05,!0),F(lt,.28,.18,.03,n.c15NumberPlaque,0,.42,.01),P.add(lt);const ct=mt.placeOnFacade(.72,V+1.58,.02);Ni(ct,1.04,1.72,0,p,!0),io(ct,.2,-.84,.16,.54,p),P.add(ct);const wt=mt.placeOnFacade(.91,V+2.22,.04);F(wt,.68,.34,.04,n.c15NamePlaque,0,0,.015),P.add(wt);const Gt=[{s:.19,w:1.06,h:2.16,blind:.58},{s:.45,w:1.1,h:2.16,blind:.45},{s:.75,w:1.28,h:2.22,blind:.72}];for(const Mt of Gt){const Xt=mt.placeOnFacade(Mt.s,et+Mt.h*.5,.02);Ni(Xt,Mt.w,Mt.h,Mt.blind,p,!1),P.add(Xt)}const le=r.get(`${u.id}_e4`).decGroup,jt=yn(z,H,L,O,e),he=14.08,Ee=15.22,ze=Math.min(e(z[0],z[1]),e(H[0],H[1]))-.6,be=jt.placeOnFacade(.5,(he+ze)*.5,.065);F(be,S+.12,he-ze,.13,_,0,0,0,!1,!0),le.add(be);const Pe=jt.placeOnFacade(.5,(Ee+he)*.5,.035);F(Pe,S+.08,Ee-he,.07,x,0,0,0,!1,!0),F(Pe,S+.1,.06,.095,x,0,(Ee-he)*.5+.02,.01),le.add(Pe);for(const Mt of[.25,.75]){const Xt=jt.placeOnFacade(Mt,16.35,.02);Ni(Xt,.84,1.66,0,p,!1),le.add(Xt);const Vt=jt.placeOnFacade(Mt,18.72,.02);Ni(Vt,1.04,2.02,.35,p,!1),F(Vt,1.26,.15,.36,x,0,-1.06,.18,!0);const ee=.96,ae=-.98,ce=.32;F(Vt,1.2,.038,.038,n.iron,0,ae+ee,ce),F(Vt,1.2,.03,.03,n.iron,0,ae+.08,ce);for(let A=0;A<9;A++){const k=(A/8-.5)*1.1;if(F(Vt,.022,ee,.022,n.iron,k,ae+ee*.5,ce),A%2===1&&A<8){const q=new nt(new xs(.065,.011,6,10),n.iron);q.position.set(k,ae+ee*.5,ce),Vt.add(q)}}for(const A of[-.58,.58])F(Vt,.03,.036,.32,n.iron,A,ae+ee,.16),F(Vt,.028,.028,.32,n.iron,A,ae+.08,.16);le.add(Vt)}const He=jt.placeOnFacade(.5,17.55,.02),We=.66,Xe=.88,Ge=new Ze;Ge.moveTo(-We*.5,-Xe*.5),Ge.lineTo(-We*.5,Xe*.5),Ge.absarc(0,Xe*.5,We*.5,Math.PI,0,!0),Ge.lineTo(We*.5,-Xe*.5),Ge.closePath();const Fe=new nt(new gn(Ge,{depth:.06,bevelEnabled:!1,curveSegments:14}),n.darkGlass);Fe.position.z=.02,He.add(Fe),F(He,.86,.24,.3,x,0,-Xe*.5-.14,.14,!0),F(He,.92,.06,.34,x,0,-Xe*.5-.04,.15,!0),le.add(He);const Ht=jt.placeOnFacade(.5,19.65,.02);Ni(Ht,.66,.86,.25,p,!1),F(Ht,.84,.22,.28,x,0,-.54,.13,!0),F(Ht,.9,.06,.32,x,0,-.44,.14,!0),le.add(Ht);const ie=jt.placeOnFacade(.025,Z-2.3,.04);c.push(Nc(ie,-1,.62,p)),le.add(ie);const xe=jt.placeOnFacade(.97,Z-2.5,.04);c.push(Nc(xe,1,.58,p)),le.add(xe);for(const Mt of[h,d,f,g].filter(Boolean)){const Xt=Mt.exterior;if(!Xt||Xt.length<3)continue;const Vt=Xt.map(([k,q])=>e(k,q)),ee=Math.min(...Vt),ae=Math.max(...Vt),ce=ee-3.6,A=ae+.4+Math.max(1,Mt.floors)*2.8;A>l&&(l=A),Ms(o,t.id,Mt);for(let k=0;k<Xt.length;k++){const q=Xt[k],$=Xt[(k+1)%Xt.length],N=Math.hypot($[0]-q[0],$[1]-q[1]);if(N<.05)continue;const j=`${Mt.id}_e${k}`,ut=($[1]-q[1])/N,ft=-($[0]-q[0])/N,pt=(q[0]+$[0])*.5,Dt=(q[1]+$[1])*.5,Ct=e(pt,Dt),_t=Cn(q,$,ce,A,3.5,!1),It=new nt(_t,_);It.castShadow=!0,It.receiveShadow=!0,It.userData={buildingId:t.id,wallKey:j,isMainFacade:!1},i.add(It),s.push(It);const $t=Cn(q,$,Ct-.15,A,3.5,!0),te=new nt($t,new Bt({visible:!1}));te.position.set(ut*.035,0,ft*.035),te.visible=!1,te.userData={buildingId:t.id,wallKey:j,isPhotoOverlay:!0},i.add(te);const ne=new Me;if(ne.userData={buildingId:t.id,wallKey:j,isFacadeDetail:!0,isMainDetail:!1},Mt===d&&N>=3.8){const Kt=(e(q[0],q[1])+e($[0],$[1]))*.5;$m(ne,q,$,Kt,A,Mt.floors,p)}if(Mt===g&&k===2){const Kt=yn(q,$,ut,ft,e),zt=Kt.groundAtS(.5),Se=Kt.placeOnFacade(.5,zt,.03);F(Se,2.55,.24,.16,n.darkTimber,0,2.85,.05,!0),F(Se,2.25,2.85,.09,n.belfryDark,0,1.35,.03),ne.add(Se)}i.add(ne),r.set(j,{wallKey:j,label:vs(ut,ft,N),mesh:It,overlayMesh:te,decGroup:ne,width:N,height:A-(Ct-.15),midX:pt,midZ:Dt,midGroundY:Ct,nx:ut,nz:ft,hasPhoto:!1,photoDataUrl:null})}if(Mt===d||Mt===g){const k=Mt===d?[Xt[3],Xt[4]]:[Xt[1],Xt[2]],q=k[1][0]-k[0][0],$=k[1][1]-k[0][1],N=Math.hypot(q,$)||1,j=q/N,ut=$/N,ft=-ut,pt=j;let Dt=1/0,Ct=-1/0,_t=1/0,It=-1/0;for(const[te,ne]of Xt){const Kt=te*j+ne*ut,zt=te*ft+ne*pt;Kt<Dt&&(Dt=Kt),Kt>Ct&&(Ct=Kt),zt<_t&&(_t=zt),zt>It&&(It=zt)}const $t={cx:(Dt+Ct)*.5*j+(_t+It)*.5*ft,cz:(Dt+Ct)*.5*ut+(_t+It)*.5*pt,ux:j,uz:ut,vx:ft,vz:pt,lenU:Ct-Dt,lenV:It-_t};Ss(i,$t,A,.44,b,_,n,-1,!1)}else Mo(i,Xt,A,b,3.2)}return{walls:r,mainFacade:a,buildingMaxY:Math.max(l,Z+3.4),lanternRefs:c,customFocus:{x:-36.5,z:11.5,lookX:-50.5,lookZ:22,pitch:.14},customStyleLabel:"Arquitectura real modelada en 3D (Casa Tomás: porche con columnas, balcón corrido y cubierta a 4 aguas)"}}const Al={"C-01":Hm,"C-12":Wm,"C-14":Ym,"C-15":Km};function jm(i){return!!(i&&Al[i.id])}function Qm(i,t,e,n,s,o){return Al[t.id](i,t,e,n,s,o)}function tg(i){let t=0;for(let e=0;e<i.length;e++){const[n,s]=i[e],[o,r]=i[(e+1)%i.length];t+=n*r-o*s}return Math.abs(t)*.5}function Fc(i,t,e){let n=!1;for(let s=0,o=e.length-1;s<e.length;o=s++){const[r,a]=e[s],[c,l]=e[o];a>t!=l>t&&i<(c-r)*(t-a)/(l-a||1e-12)+r&&(n=!n)}return n}function Oc(i,t,e,n,s,o){const r=s-e,a=o-n,c=r*r+a*a;if(c<1e-9)return Math.hypot(i-e,t-n);const l=Math.max(0,Math.min(1,((i-e)*r+(t-n)*a)/c));return Math.hypot(i-(e+l*r),t-(n+l*a))}function eg(i){let t=-1,e=1,n=0;for(let g=0;g<i.length;g++){const[x,p]=i[g],[m,y]=i[(g+1)%i.length],M=m-x,_=y-p,b=Math.hypot(M,_);b>t&&(t=b,e=M/b,n=_/b)}const s=-n,o=e;let r=1/0,a=-1/0,c=1/0,l=-1/0;for(const[g,x]of i){const p=g*e+x*n,m=g*s+x*o;p<r&&(r=p),p>a&&(a=p),m<c&&(c=m),m>l&&(l=m)}const u=a-r,h=l-c,d=(r+a)*.5*e+(c+l)*.5*s,f=(r+a)*.5*n+(c+l)*.5*o;return h>u?{cx:d,cz:f,ux:s,uz:o,vx:-e,vz:-n,lenU:h,lenV:u,area:u*h}:{cx:d,cz:f,ux:e,uz:n,vx:s,vz:o,lenU:u,lenV:h,area:u*h}}function sr(i,t,e,n,s=3.5,o=!1){const[r,a]=i,[c,l]=t,u=Math.hypot(c-r,l-a),h=n-e,d=new Ne,f=new Float32Array([r,e,a,r,n,a,c,n,l,r,e,a,c,n,l,c,e,l]),g=o?1:u/s,x=o?1:h/s,p=o?new Float32Array([1,0,1,1,0,1,1,0,0,1,0,0]):new Float32Array([0,0,0,x,g,x,0,0,g,x,g,0]);return d.setAttribute("position",new Te(f,3)),d.setAttribute("uv",new Te(p,2)),d.computeVertexNormals(),d}function Bc(i,t,e){let n="Norte";return Math.abs(i)>Math.abs(t)?n=i>0?"Este":"Oeste":n=t<0?"Norte":"Sur",`Cara ${n} · ${e.toFixed(1).replace(".",",")} m`}function ng(i,t,e,n,s,o,r,a){const l=t.lenU*.5+.42,u=t.lenV*.5+.42,h=Math.min(3.4,Math.max(1.25,t.lenV*.5*n)),d=(ot,at,rt)=>[t.cx+ot*t.ux+at*t.vx,rt,t.cz+ot*t.uz+at*t.vz],f=d(-l,0,e+h),g=d(+l,0,e+h),x=d(-l,-u,e-.16),p=d(+l,-u,e-.16),m=d(-l,+u,e-.16),y=d(+l,+u,e-.16),M=Math.hypot(u,h+.16),_=l*2/3.2,b=M/2.6,w=new Ne,E=new Float32Array([...x,...p,...g,...x,...g,...f,...y,...m,...f,...y,...f,...g]),R=new Float32Array([0,0,_,0,_,b,0,0,_,b,0,b,0,0,_,0,_,b,0,0,_,b,0,b]);w.setAttribute("position",new Te(E,3)),w.setAttribute("uv",new Te(R,2)),w.computeVertexNormals();const S=new nt(w,s);S.material.side=on,S.castShadow=!0,S.receiveShadow=!0,i.add(S);const v=new ve(.11,.11,l*2+.12,6);v.rotateZ(Math.PI/2);const T=new nt(v,r.darkTimber);T.position.set(t.cx,e+h+.04,t.cz),T.rotation.y=Math.atan2(-t.uz,t.ux),i.add(T);const D=t.lenU*.5-.02,U=t.lenV*.5,z=d(-D,-U,e),H=d(-D,+U,e),L=d(-D,0,e+h),O=d(+D,+U,e),B=d(+D,-U,e),Y=d(+D,0,e+h),V=new Ne,Z=new Float32Array([...H,...z,...L,...B,...O,...Y]),et=new Float32Array([0,0,U*2/3.5,0,U/3.5,h/3.5,0,0,U*2/3.5,0,U/3.5,h/3.5]);V.setAttribute("position",new Te(Z,3)),V.setAttribute("uv",new Te(et,2)),V.computeVertexNormals();const xt=o.clone();xt.side=on;const X=new nt(V,xt);if(X.castShadow=!0,X.receiveShadow=!0,i.add(X),a){const ot=d(t.lenU*.22,t.lenV*.16,e+h*.65),at=new Me;at.position.set(ot[0],ot[1],ot[2]);const rt=new nt(new ve(.42,.48,2.25,10),r.lintelStone);rt.position.y=.9,rt.castShadow=!0,at.add(rt);const Et=new nt(new tn(.62,.72,10),s);Et.position.y=2.3,Et.castShadow=!0,at.add(Et);const Ft=new nt(new xi(.11,7,7),r.lintelStone);Ft.position.y=2.7,at.add(Ft),i.add(at)}}function ig(i,t,e,n,s,o){const r=new Ze;t.forEach(([f,g],x)=>{x===0?r.moveTo(f,-g):r.lineTo(f,-g)}),r.closePath();for(const f of e){const g=new Xr;f.forEach(([x,p],m)=>{m===0?g.moveTo(x,-p):g.lineTo(x,-p)}),g.closePath(),r.holes.push(g)}const a=new gn(r,{depth:.36,bevelEnabled:!0,bevelThickness:.14,bevelSize:.28,bevelSegments:2});a.rotateX(-Math.PI/2);const c=a.attributes.position,l=a.attributes.uv;for(let f=0;f<c.count;f++)l.setXY(f,c.getX(f)/3.4,c.getZ(f)/3.4);l.needsUpdate=!0;const u=new nt(a,s);u.position.y=n-.04,u.castShadow=!0,u.receiveShadow=!0,i.add(u);const h=new gn(r,{depth:.16,bevelEnabled:!0,bevelThickness:.02,bevelSize:.18,bevelSegments:1});h.rotateX(-Math.PI/2);const d=new nt(h,o.darkTimber);d.position.y=n-.14,i.add(d)}function sg(i,t,e,n,s,o,r,a,c,l){const[u,h]=t,[d,f]=e,g=d-u,x=f-h,p=Math.hypot(g,x);if(p<3.4)return;const m=x/p,y=-g/p,M=Math.atan2(m,y),_=(E,R,S=.05)=>{const v=u+g*E+m*S,T=h+x*E+y*S,D=new Me;return D.position.set(v,R,T),D.rotation.y=M,D};if(r){const E=_(.5,n,.04),R=l?1.85:1.15,S=l?2.75:2.15,v=R+.44,T=new nt(new pe(v,S+.18,.24),a.lintelStone);T.position.set(0,(S+.18)*.5-.15,.04),E.add(T);const D=new nt(new ve(v*.5,v*.5,.24,14,1,!1,0,Math.PI),a.lintelStone);D.rotation.z=Math.PI/2,D.rotation.x=Math.PI/2,D.position.set(0,S-.02,.04),E.add(D);const U=new nt(new pe(R,S-.05,.08),a.oakDoor);U.position.set(0,(S-.05)*.5-.15,.15),E.add(U);const z=new nt(new ve(R*.5,R*.5,.08,12,1,!1,0,Math.PI),a.oakDoor);z.rotation.z=Math.PI/2,z.rotation.x=Math.PI/2,z.position.set(0,S-.16,.15),E.add(z),i.add(E)}if(l||o<1)return;const b=Math.max(1,Math.min(4,Math.floor((p-1.4)/3.4))),w=Math.min(o,4);for(let E=1;E<w;E++){const R=n+E*2.85+.55;if(!(R+.85>s))for(let S=0;S<b;S++){const v=(S+1)/(b+1),T=_(v,R,.04),D=.82,U=1.18,z=new nt(new pe(D+.24,.12,.24),a.lintelStone);z.position.set(0,-U*.5-.04,.08),T.add(z);const H=new nt(new pe(D+.28,.16,.2),a.lintelStone);H.position.set(0,U*.5+.06,.05),T.add(H);const L=new nt(new pe(D,U,.06),a.darkGlass);L.position.set(0,0,.03),T.add(L);const O=new nt(new pe(.05,U,.09),a.darkTimber);O.position.set(0,0,.05),T.add(O);const B=new nt(new pe(D,.05,.09),a.darkTimber);B.position.set(0,.12,.05),T.add(B);const Y=.32,V=new nt(new pe(Y,U-.04,.05),c);V.position.set(-D*.5-Y*.5-.02,0,.07),T.add(V);const Z=new nt(new pe(Y,U-.04,.05),c);if(Z.position.set(D*.5+Y*.5+.02,0,.07),T.add(Z),r&&E===1&&S===Math.floor(b/2)){const et=new nt(new pe(1.7,.1,.65),a.lintelStone);et.position.set(0,-U*.5-.08,.32),T.add(et);const xt=new nt(new pe(1.7,.05,.05),a.iron);xt.position.set(0,-U*.5+.78,.6),T.add(xt);for(let at=-3;at<=3;at++){const rt=new nt(new pe(.035,.86,.035),a.iron);rt.position.set(at*.25,-U*.5+.35,.6),T.add(rt)}const X=new nt(new pe(.04,.05,.6),a.iron);X.position.set(-.83,-U*.5+.78,.32),T.add(X);const ot=X.clone();ot.position.x=.83,T.add(ot)}i.add(T)}}}function og(i,t,e,n){const r=t.cx-t.ux*(t.lenU*.42),a=t.cz-t.uz*(t.lenU*.42),c=new Me;c.position.set(r,e-2,a),c.rotation.y=Math.atan2(-t.uz,t.ux);const l=n.churchStone.map.clone(),u=n.churchStone.bumpMap.clone();l.repeat.set(1.3,4),u.repeat.set(1.3,4),l.needsUpdate=!0,u.needsUpdate=!0;const h=new Bt({map:l,bumpMap:u,bumpScale:.09,roughness:.9}),d=new nt(new pe(4.3,13.8+2,4.3),h);d.position.y=(13.8+2)*.5,d.castShadow=!0,d.receiveShadow=!0,c.add(d);const f=new nt(new pe(4.3+.32,.28,4.3+.32),n.lintelStone);f.position.y=13.8-1.15,c.add(f);const g=13.8+.25;for(let M=0;M<4;M++){const _=new Me;_.rotation.y=M*Math.PI/2;for(const b of[-.82,.82]){const w=new nt(new pe(.92,1.55,.14),n.belfryDark);w.position.set(b,g,4.3*.5+.02),_.add(w);const E=new nt(new ve(.46,.46,.14,10,1,!1,0,Math.PI),n.belfryDark);E.rotation.z=Math.PI/2,E.rotation.x=Math.PI/2,E.position.set(b,g+.77,4.3*.5+.02),_.add(E)}c.add(_)}const x=_i(n.roofs[0],2,2),p=new nt(new tn(4.3*.79,4.4,4),x);p.rotation.y=Math.PI/4,p.position.y=13.8+2+2.2-.12,p.castShadow=!0,c.add(p);const m=new nt(new pe(.11,1.65,.11),n.iron);m.position.y=13.8+2+4.4+.45,c.add(m);const y=new nt(new pe(.95,.11,.11),n.iron);y.position.y=13.8+2+4.4+.8,c.add(y),i.add(c)}function rg(i,t,e,n){const s=new Me;s.name="village_buildings",i.add(s);const o=new Map,r=[],a=[],c=[];for(const l of t.buildings){const u=new Me;u.name=`building_${l.id}`,u.userData={buildingId:l.id};let h=null,d=new Map,f=-1/0,g=null,x=null;if(jm(l)){const b=Qm(u,l,e,n,r,a);d=b.walls,h=b.mainFacade,f=b.buildingMaxY,g=b.customStyleLabel,x=b.customFocus||null,b.lanternRef&&c.push(b.lanternRef),b.lanternRefs&&c.push(...b.lanternRefs)}else{const b=l.isChurch?n.churchStone:n.stones[l.stoneVariant%n.stones.length],w=n.roofs[l.roofVariant%n.roofs.length],E=n.shutterColors[l.stoneVariant%n.shutterColors.length],R=[...l.parts].sort((S,v)=>{if(l.isChurch)return v.area-S.area;const T=S.floors*100+S.area;return v.floors*100+v.area-T})[0];for(const S of l.parts){const v=S.exterior;if(!v||v.length<3)continue;const T=v.map(([V,Z])=>e(V,Z)),D=Math.min(...T),U=Math.max(...T),z=T.reduce((V,Z)=>V+Z,0)/T.length,H=D-3.6;let L,O=!0;if(l.isChurch)L=z+6.8;else if(S.floors===0)L=U+1.35,O=!1;else if(l.condition==="declined")L=z+Math.max(2.1,S.floors*2.05),O=!1;else{const V=l.use==="2_agriculture"||l.use==="3_industrial"?2.65:2.95;L=U+.4+S.floors*V}L>f&&(f=L),a.push({buildingId:l.id,exterior:v,holes:S.holes||[],minX:Math.min(...v.map(V=>V[0])),maxX:Math.max(...v.map(V=>V[0])),minZ:Math.min(...v.map(V=>V[1])),maxZ:Math.max(...v.map(V=>V[1]))});let B=-1;if(S===R&&S.floors>=1&&l.condition!=="declined"){if(l.entrance){let V=1/0;for(let Z=0;Z<v.length;Z++){const et=v[Z],xt=v[(Z+1)%v.length];if(Math.hypot(xt[0]-et[0],xt[1]-et[1])<2.2)continue;const ot=Oc(l.entrance[0],l.entrance[1],et[0],et[1],xt[0],xt[1]);ot<V&&(V=ot,B=Z)}}if(B===-1){let V=-1;for(let Z=0;Z<v.length;Z++){const et=v[Z],xt=v[(Z+1)%v.length],X=Math.hypot(xt[0]-et[0],xt[1]-et[1]);X>V&&(V=X,B=Z)}}}const Y=new Bt({map:b.map,bumpMap:b.bumpMap,bumpScale:.08,roughness:.92,metalness:.02});for(let V=0;V<v.length;V++){const Z=v[V],et=v[(V+1)%v.length],xt=Math.hypot(et[0]-Z[0],et[1]-Z[1]);if(xt<.05)continue;const X=V===B,ot=`${S.id}_e${V}`,at=(et[1]-Z[1])/xt,rt=-(et[0]-Z[0])/xt,Et=(Z[0]+et[0])*.5,Ft=(Z[1]+et[1])*.5,yt=e(Et,Ft),qt=sr(Z,et,H,L,3.5,!1),K=new nt(qt,Y);K.castShadow=!0,K.receiveShadow=!0,K.userData={buildingId:l.id,wallKey:ot,isMainFacade:X},u.add(K),r.push(K);const Q=sr(Z,et,yt-.15,L,3.5,!0),P=new nt(Q,new Bt({visible:!1}));P.position.set(at*.035,0,rt*.035),P.visible=!1,P.userData={buildingId:l.id,wallKey:ot,isPhotoOverlay:!0},u.add(P);const mt=new Me;if(mt.userData={buildingId:l.id,wallKey:ot,isFacadeDetail:!0,isMainDetail:X},S.floors>=1&&l.condition!=="declined"&&xt>=3.4){const Tt=(e(Z[0],Z[1])+e(et[0],et[1]))*.5;sg(mt,Z,et,Tt,L,S.floors,X,n,E,l.isChurch)}u.add(mt);const dt={wallKey:ot,label:X?`Fachada principal · ${Bc(at,rt,xt)}`:Bc(at,rt,xt),mesh:K,overlayMesh:P,decGroup:mt,width:xt,height:L-(yt-.15),midX:Et,midZ:Ft,midGroundY:yt,nx:at,nz:rt,hasPhoto:!1,photoDataUrl:null};d.set(ot,dt),X&&(h=dt)}for(const V of S.holes||[])for(let Z=0;Z<V.length;Z++){const et=V[Z],xt=V[(Z+1)%V.length];if(Math.hypot(xt[0]-et[0],xt[1]-et[1])<.05)continue;const X=sr(et,xt,H,L,3.5,!1),ot=new nt(X,Y);ot.castShadow=!0,ot.receiveShadow=!0,ot.userData={buildingId:l.id},u.add(ot),r.push(ot)}if(O){const V=eg(v),Z=tg(v),et=V.area>0?Z/V.area:0,xt=_i(w,1,1);if((!S.holes||S.holes.length===0)&&et>.72){const X=l.isChurch?.62:.44,ot=!l.isChurch&&S===R&&l.use==="1_residential";ng(u,V,L,X,xt,Y,n,ot)}else ig(u,v,S.holes||[],L,xt,n);l.isChurch&&S===R&&og(u,V,z,n)}else{const V=new Ze;v.forEach(([xt,X],ot)=>{ot===0?V.moveTo(xt,-X):V.lineTo(xt,-X)}),V.closePath();const Z=new Gn(V);Z.rotateX(-Math.PI/2);const et=new nt(Z,n.lintelStone);et.position.y=L+.02,et.receiveShadow=!0,u.add(et)}}}const p=new ti().setFromObject(u),m=new G,y=new G;p.getSize(m),p.getCenter(y);const M=new lh(new pe(m.x+.65,m.y+.65,m.z+.65)),_=new Zu(M,n.highlightLineMat);_.position.copy(y),_.visible=!1,i.add(_),s.add(u),o.set(l.id,{data:l,group:u,highlightMesh:_,walls:d,mainFacade:h,customStyleLabel:g,customFocus:x,centerX:y.x,centerZ:y.z,topY:f})}return{buildingsGroup:s,buildingsMap:o,clickableMeshes:r,collisionPolys:a,setLanternGlow(l){for(const u of c)u.glassMat.emissiveIntensity=.18+l*2.4,u.light.intensity=l*12},isBlocked(l,u,h=.65){for(const d of a)if(!(l<d.minX-h||l>d.maxX+h||u<d.minZ-h||u>d.maxZ+h)){if(Fc(l,u,d.exterior)){let f=!1;for(const g of d.holes)if(Fc(l,u,g)){f=!0;break}if(!f)return!0}for(let f=0;f<d.exterior.length;f++){const g=d.exterior[f],x=d.exterior[(f+1)%d.exterior.length];if(Oc(l,u,g[0],g[1],x[0],x[1])<h)return!0}}return!1}}}function zc(i){let t=0;for(const r of i){const a=r.index?r.toNonIndexed():r;t+=a.attributes.position.count}const e=new Float32Array(t*3),n=new Float32Array(t*3);let s=0;for(const r of i){const a=r.index?r.toNonIndexed():r;a.attributes.normal||a.computeVertexNormals();const c=a.attributes.position.array,l=a.attributes.normal.array;e.set(c,s),n.set(l,s),s+=c.length}const o=new Ne;return o.setAttribute("position",new Te(e,3)),o.setAttribute("normal",new Te(n,3)),o}function ag(i,t,e,n){const s=new Me;s.name="vegetation_and_props",i.add(s);const o=t.trees||[],r=o.filter(p=>p.t===0),a=o.filter(p=>p.t!==0);if(r.length>0){const p=new ve(.16,.34,4.2,6);p.translate(0,2.1,0);const m=new Bt({color:6045228,roughness:.95}),y=new tn(2.3,3.6,7);y.translate(0,4.2,0);const M=new tn(1.85,3.3,7);M.translate(0,6.2,0);const _=new tn(1.25,2.8,7);_.translate(0,8,0);const b=zc([y,M,_]),w=new Bt({color:3099442,roughness:.9,flatShading:!0}),E=new Ws(p,m,r.length),R=new Ws(b,w,r.length);E.castShadow=!1,R.castShadow=!0,R.receiveShadow=!0;const S=new Ye,v=new fe;r.forEach((T,D)=>{const U=e(T.x,T.z)-.35;S.position.set(T.x,U,T.z),S.rotation.set(0,T.r||0,0),S.scale.set(T.s*.95,T.s*1.12,T.s*.95),S.updateMatrix(),E.setMatrixAt(D,S.matrix),R.setMatrixAt(D,S.matrix);const z=.85+D*37%100/300;v.setRGB(.18*z,.3*z,.19*z),R.setColorAt(D,v)}),E.instanceMatrix.needsUpdate=!0,R.instanceMatrix.needsUpdate=!0,R.instanceColor&&(R.instanceColor.needsUpdate=!0),s.add(E),s.add(R)}if(a.length>0){const p=new ve(.18,.32,3,6);p.translate(0,1.5,0);const m=new Bt({color:5193262,roughness:.96}),y=new Gi(2.2,0);y.translate(0,4.2,0);const M=new Gi(1.55,0);M.translate(1.1,3.8,.4);const _=new Gi(1.45,0);_.translate(-1,3.7,-.5);const b=zc([y,M,_]),w=new Bt({color:16777215,roughness:.92,flatShading:!0}),E=new Ws(p,m,a.length),R=new Ws(b,w,a.length);R.castShadow=!0,R.receiveShadow=!0;const S=new Ye,v=new fe;a.forEach((T,D)=>{const U=e(T.x,T.z)-.35;S.position.set(T.x,U,T.z),S.rotation.set(0,T.r||0,0),S.scale.set(T.s*.92,T.s*.88,T.s*.92),S.updateMatrix(),E.setMatrixAt(D,S.matrix),R.setMatrixAt(D,S.matrix);const z=D*53%100/100;v.setRGB(.27+z*.14,.38+z*.1,.18+z*.04),R.setColorAt(D,v)}),E.instanceMatrix.needsUpdate=!0,R.instanceMatrix.needsUpdate=!0,R.instanceColor&&(R.instanceColor.needsUpdate=!0),s.add(E),s.add(R)}const c=new Bt({color:2369064,roughness:.55,metalness:.7}),l=new Bt({color:16770224,emissive:16757575,emissiveIntensity:.15,roughness:.3}),u=[],h=[[-25,22],[-12,12],[2,2],[12,-14],[20,-34],[18,-56],[8,-76],[-16,40]],d=[];for(const[p,m]of h){let y=p,M=m;if(n(y,M,1.3)){let v=!1;for(let T=2;T<=12&&!v;T+=2)for(let D=0;D<8;D++){const U=D/8*Math.PI*2,z=p+Math.cos(U)*T,H=m+Math.sin(U)*T;if(!n(z,H,1.3)){y=z,M=H,v=!0;break}}if(!v)continue}const _=e(y,M),b=new Me;b.position.set(y,_,M);const w=new nt(new ve(.055,.085,3.6,8),c);w.position.y=1.8,w.castShadow=!0,b.add(w);const E=new nt(new pe(.55,.06,.06),c);E.position.set(.25,3.55,0),b.add(E);const R=new nt(new tn(.24,.18,4),c);R.rotation.y=Math.PI/4,R.position.set(.48,3.5,0),b.add(R);const S=new nt(new pe(.22,.28,.22),l);if(S.position.set(.48,3.28,0),b.add(S),d.length<4){const v=new Es(16758880,0,22,1.6);v.position.set(.48,3.25,0),b.add(v),u.push(v)}s.add(b),d.push([y,M])}const f=t.spawn,g=[[3,-4.5],[-3.2,-4],[3.8,3],[-3.8,3]];let x=null;for(const[p,m]of g){const y=f.x+p,M=f.z+m;if(!n(y,M,1.2)){x=[y,M];break}}if(x){const[p,m]=x,y=e(p,m),M=new Me;M.position.set(p,y,m),M.rotation.y=f.yaw+Math.PI*.12;const _=new Bt({color:4928804,roughness:.9}),b=new nt(new ve(.06,.075,2,8),_);b.position.y=1,b.castShadow=!0,M.add(b);const w=document.createElement("canvas");w.width=512,w.height=192;const E=w.getContext("2d");E.fillStyle="#3d2c1e",E.fillRect(0,0,w.width,w.height),E.strokeStyle="#c8a97a",E.lineWidth=8,E.strokeRect(12,12,w.width-24,w.height-24),E.fillStyle="#f5ebd6",E.font="bold 46px Georgia, serif",E.textAlign="center",E.fillText("LIGÜERRE DE ARA",256,88),E.fillStyle="#d9b578",E.font="600 26px system-ui, sans-serif",E.fillText("FISCAL · SOBRARBE · 723 m",256,138);const R=new me(w);R.colorSpace=Le;const S=new Bt({map:R,roughness:.78}),v=new nt(new pe(1.55,.58,.08),_);v.position.y=1.75,v.castShadow=!0,M.add(v);const T=new nt(new En(1.5,.54),S);T.position.set(0,1.75,.045),M.add(T);const D=new nt(new En(1.5,.54),S);D.position.set(0,1.75,-.045),D.rotation.y=Math.PI,M.add(D),s.add(M)}return{setLanternGlow(p){l.emissiveIntensity=.15+p*2.2;for(const m of u)m.intensity=p*14}}}const so=1.68;function cg(i,t,e,n,s,o){const r={mode:"walk",pos:new G(s.x,e(s.x,s.z)+so,s.z),yaw:s.yaw||0,pitch:s.pitch||-.02,bobPhase:0,pointerLocked:!1,dragging:!1,dragMoved:0,lastX:0,lastY:0,keys:new Set,transition:null};i.rotation.order="YXZ",i.position.copy(r.pos),i.rotation.y=r.yaw,i.rotation.x=r.pitch;function a(_){return Math.max(-1.42,Math.min(1.42,_))}function c(_){if(r.mode!==_)if(r.mode=_,r.transition=null,_==="drone"){const b=new G(r.pos.x-45,Math.max(e(r.pos.x,r.pos.z)+58,75),r.pos.z+65),w=0,E=-10,R=w-b.x,S=E-b.z,v=Math.atan2(-R,-S),T=Math.hypot(R,S),D=e(w,E)-b.y,U=a(Math.atan2(D,T));r.transition={fromPos:r.pos.clone(),toPos:b,fromYaw:r.yaw,toYaw:v,fromPitch:r.pitch,toPitch:U,t:0,dur:.9}}else{let b=Math.max(-440,Math.min(440,r.pos.x)),w=Math.max(-440,Math.min(440,r.pos.z));n(b,w,.9)&&(b=s.x,w=s.z);const E=e(b,w)+so;r.transition={fromPos:r.pos.clone(),toPos:new G(b,E,w),fromYaw:r.yaw,toYaw:r.yaw,fromPitch:r.pitch,toPitch:-.02,t:0,dur:.75}}}function l(_,b,w=null,E=null,R=!1){R&&(r.mode="walk");let S=Math.max(-460,Math.min(460,_)),v=Math.max(-460,Math.min(460,b));if(r.mode==="walk"&&n(S,v,.85))for(let D=2;D<=24;D+=2){let U=!1;for(let z=0;z<12;z++){const H=z/12*Math.PI*2,L=S+Math.cos(H)*D,O=v+Math.sin(H)*D;if(!n(L,O,.85)){S=L,v=O,U=!0;break}}if(U)break}const T=r.mode==="walk"?e(S,v)+so:Math.max(e(S,v)+28,r.pos.y);r.transition={fromPos:r.pos.clone(),toPos:new G(S,T,v),fromYaw:r.yaw,toYaw:w!==null?w:r.yaw,fromPitch:r.pitch,toPitch:E!==null?E:r.pitch,t:0,dur:.6}}function u(_,b){let w=(b-_+Math.PI)%(Math.PI*2)-Math.PI;return w<-Math.PI&&(w+=Math.PI*2),w}function h(){if(t.requestPointerLock)try{t.requestPointerLock()}catch{}}const d=_=>{_.target&&(_.target.tagName==="INPUT"||_.target.tagName==="TEXTAREA")||(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(_.code)&&_.preventDefault(),r.keys.add(_.code))},f=_=>r.keys.delete(_.code);window.addEventListener("keydown",d),window.addEventListener("keyup",f),window.addEventListener("blur",()=>r.keys.clear());const g=()=>{r.pointerLocked=document.pointerLockElement===t,document.body.classList.toggle("pointer-locked",r.pointerLocked);const _=document.getElementById("crosshair");_&&_.classList.toggle("hidden",!r.pointerLocked)};document.addEventListener("pointerlockchange",g);const x=_=>{_.button!==0&&_.pointerType==="mouse"||(r.dragging=!0,r.dragMoved=0,r.lastX=_.clientX,r.lastY=_.clientY)},p=_=>{if(r.pointerLocked){r.yaw-=_.movementX*.0024,r.pitch=a(r.pitch-_.movementY*.0024),r.transition=null;return}if(!r.dragging)return;const b=_.clientX-r.lastX,w=_.clientY-r.lastY;r.lastX=_.clientX,r.lastY=_.clientY,r.dragMoved+=Math.hypot(b,w),r.dragMoved>3&&(r.yaw-=b*.0042,r.pitch=a(r.pitch-w*.0042),r.transition=null)},m=_=>{const b=r.dragging&&r.dragMoved<6;r.dragging=!1,b&&o&&o(_.clientX,_.clientY)};t.addEventListener("pointerdown",x),window.addEventListener("pointermove",p),window.addEventListener("pointerup",m),t.addEventListener("dblclick",()=>h());const y=_=>{if(r.mode!=="drone")return;_.preventDefault();const b=new G(-Math.sin(r.yaw),0,-Math.cos(r.yaw)),w=-Math.sign(_.deltaY)*10;r.pos.addScaledVector(b,w*.6),r.pos.y=Math.max(e(r.pos.x,r.pos.z)+4,Math.min(900,r.pos.y+Math.sign(_.deltaY)*4))};t.addEventListener("wheel",y,{passive:!1});function M(_){if(r.transition){r.transition.t+=_;const D=Math.min(1,r.transition.t/r.transition.dur),U=1-Math.pow(1-D,3);r.pos.lerpVectors(r.transition.fromPos,r.transition.toPos,U),r.yaw=r.transition.fromYaw+u(r.transition.fromYaw,r.transition.toYaw)*U,r.pitch=r.transition.fromPitch+(r.transition.toPitch-r.transition.fromPitch)*U,D>=1&&(r.transition=null)}const b=(r.keys.has("KeyW")||r.keys.has("ArrowUp")?1:0)-(r.keys.has("KeyS")||r.keys.has("ArrowDown")?1:0),w=(r.keys.has("KeyD")||r.keys.has("ArrowRight")?1:0)-(r.keys.has("KeyA")||r.keys.has("ArrowLeft")?1:0),E=r.keys.has("ShiftLeft")||r.keys.has("ShiftRight"),R=-Math.sin(r.yaw),S=-Math.cos(r.yaw),v=Math.cos(r.yaw),T=-Math.sin(r.yaw);if(b!==0||w!==0){r.transition=null;const D=Math.hypot(b,w)||1,U=r.mode==="walk"?E?12.5:5.6:E?95:38,z=(R*b+v*w)/D*U*_,H=(S*b+T*w)/D*U*_;if(r.mode==="walk"){const L=Math.max(-465,Math.min(465,r.pos.x+z)),O=Math.max(-465,Math.min(465,r.pos.z+H));n(L,O,.7)?n(L,r.pos.z,.7)?n(r.pos.x,O,.7)||(r.pos.z=O):r.pos.x=L:(r.pos.x=L,r.pos.z=O),r.bobPhase+=_*(E?12:7.5)}else r.pos.x=Math.max(-3200,Math.min(3200,r.pos.x+z)),r.pos.z=Math.max(-3200,Math.min(3200,r.pos.z+H))}if(r.mode==="walk"){const D=e(r.pos.x,r.pos.z),U=b!==0||w!==0?Math.sin(r.bobPhase)*.045:0;r.pos.y=D+so+U}else{const D=(r.keys.has("Space")||r.keys.has("KeyE")?1:0)-(r.keys.has("KeyQ")||r.keys.has("KeyC")?1:0);D!==0&&(r.transition=null,r.pos.y+=D*(E?75:32)*_);const U=e(r.pos.x,r.pos.z)+4;r.pos.y<U&&(r.pos.y=U),r.pos.y>1200&&(r.pos.y=1200)}i.position.copy(r.pos),i.rotation.y=r.yaw,i.rotation.x=r.pitch}return{state:r,update:M,setMode:c,teleport:l,requestPointerLock:h,setVirtualKey(_,b){b?r.keys.add(_):r.keys.delete(_)},getHeadingDegrees(){let _=-r.yaw*180/Math.PI;return _=(_%360+360)%360,Math.round(_)}}}function lg(i,t,e){const n=i.getContext("2d"),s=t.minimapBbox,o=new Image;let r=!1;o.onload=()=>{r=!0},o.src="./data/ortho_minimap.jpg";function a(u,h){const d=(u-s.minX)/(s.maxX-s.minX),f=(h-s.minZ)/(s.maxZ-s.minZ);return[d*i.width,f*i.height]}function c(u,h){const d=i.getBoundingClientRect(),f=u/d.width,g=h/d.height;return[s.minX+f*(s.maxX-s.minX),s.minZ+g*(s.maxZ-s.minZ)]}i.addEventListener("click",u=>{const h=i.getBoundingClientRect(),[d,f]=c(u.clientX-h.left,u.clientY-h.top);e(d,f)});function l(u,h,d,f){const g=i.width,x=i.height;n.clearRect(0,0,g,x),r?(n.drawImage(o,0,0,g,x),n.fillStyle="rgba(12, 16, 18, 0.22)",n.fillRect(0,0,g,x)):(n.fillStyle="#252c28",n.fillRect(0,0,g,x));for(const E of t.buildings){const R=E.id===f;for(const S of E.parts)!S.exterior||S.exterior.length<3||(n.beginPath(),S.exterior.forEach(([v,T],D)=>{const[U,z]=a(v,T);D===0?n.moveTo(U,z):n.lineTo(U,z)}),n.closePath(),R?(n.fillStyle="rgba(217, 155, 82, 0.78)",n.strokeStyle="#ffffff",n.lineWidth=1.5):E.isChurch?(n.fillStyle="rgba(229, 173, 106, 0.65)",n.strokeStyle="rgba(255, 245, 224, 0.9)",n.lineWidth=1):(n.fillStyle="rgba(235, 226, 210, 0.42)",n.strokeStyle="rgba(20, 22, 24, 0.6)",n.lineWidth=.7),n.fill(),n.stroke())}const[p,m]=a(u,h),y=Math.max(8,Math.min(g-8,p)),M=Math.max(8,Math.min(x-8,m)),_=-Math.sin(d),b=-Math.cos(d),w=Math.atan2(b,_);n.save(),n.translate(y,M),n.rotate(w),n.beginPath(),n.moveTo(0,0),n.arc(0,0,22,-.45,.45),n.closePath(),n.fillStyle="rgba(217, 155, 82, 0.38)",n.fill(),n.restore(),n.beginPath(),n.arc(y,M,4.6,0,Math.PI*2),n.fillStyle="#d99b52",n.fill(),n.lineWidth=1.8,n.strokeStyle="#ffffff",n.stroke()}return{render:l}}const ug=["N","NE","E","SE","S","SO","O","NO"];function hg(i){const t=document.getElementById("loading-overlay"),e=document.getElementById("loading-status"),n=document.getElementById("loading-bar-fill"),s=document.getElementById("hud-header"),o=document.getElementById("hud-minimap-wrap"),r=document.getElementById("hud-toolbar"),a=document.getElementById("controls-hint"),c=document.getElementById("touch-controls"),l=document.getElementById("hud-alt"),u=document.getElementById("hud-compass"),h=document.getElementById("hud-deg"),d=document.getElementById("hud-zone"),f=document.getElementById("minimap-toggle-btn"),g=document.getElementById("poi-list"),x=document.getElementById("mode-walk-btn"),p=document.getElementById("mode-drone-btn"),m=[...document.querySelectorAll(".time-btn")],y=document.getElementById("inspect-toggle-btn"),M=document.getElementById("immersive-btn"),_=document.getElementById("house-inspector"),b=document.getElementById("insp-close-btn"),w=document.getElementById("insp-id"),E=document.getElementById("insp-id-inline"),R=document.getElementById("insp-label"),S=document.getElementById("insp-ref"),v=document.getElementById("insp-use"),T=document.getElementById("insp-floors"),D=document.getElementById("insp-year"),U=document.getElementById("insp-wall"),z=document.getElementById("insp-style"),H=document.getElementById("insp-photo-input"),L=document.getElementById("insp-reset-photo-btn"),O=document.getElementById("insp-focus-btn"),B=document.getElementById("insp-photo-preview-wrap"),Y=document.getElementById("insp-photo-preview"),V=document.getElementById("toast");let Z=null,et=null,xt=null;function X(K,Q=2800){V.textContent=K,V.classList.remove("hidden"),clearTimeout(Z),Z=setTimeout(()=>V.classList.add("hidden"),Q)}function ot(K,Q){n.style.width=`${K}%`,Q&&(e.textContent=Q)}function at(K){g.innerHTML="";for(const Q of K){const P=document.createElement("button");P.type="button",P.className="poi-btn",P.textContent=Q.name,P.addEventListener("click",()=>i.onTeleportPoi(Q)),g.appendChild(P)}s.classList.remove("hidden"),o.classList.remove("hidden"),r.classList.remove("hidden"),a.classList.remove("hidden"),("ontouchstart"in window||window.innerWidth<=720)&&c.classList.remove("hidden"),t.classList.add("fade-out"),setTimeout(()=>t.classList.add("hidden"),500)}function rt(K,Q,P,mt){l.textContent=`${Math.round(K)} m`;const dt=Math.round(Q/45)%8;u.textContent=ug[dt],h.textContent=`${Q}°`,d.textContent=P==="drone"?"Vista aérea":mt}function Et(K){x.classList.toggle("active",K==="walk"),p.classList.toggle("active",K==="drone")}function Ft(K){y.setAttribute("aria-pressed",K?"true":"false")}function yt(K,Q=null){const P=Q||K.mainFacade;et=K.data.id,xt=P?P.wallKey:null;const mt=K.data;w.textContent=mt.id,E.textContent=mt.id,R.textContent=mt.label,S.textContent=mt.ref,v.textContent=mt.useLabel,T.textContent=mt.maxFloors===0?"Patio / muro":`${mt.maxFloors} ${mt.maxFloors===1?"planta":"plantas"}`,D.textContent=mt.year?`${mt.year}`:"—",U.textContent=P?P.label:"Sin pared editable";const dt=!!(P&&P.hasPhoto);z.textContent=dt?"Foto de prueba aplicada en esta pared":K.customStyleLabel?K.customStyleLabel:mt.condition==="declined"?"Ruina de piedra tradicional":"Piedra tradicional pirenaica",L.disabled=!dt,P&&P.photoDataUrl?(Y.src=P.photoDataUrl,B.classList.remove("hidden")):B.classList.add("hidden"),_.classList.remove("hidden"),window.innerWidth<=900&&(o.classList.add("collapsed"),f.textContent="+")}function qt(){et=null,xt=null,_.classList.add("hidden")}f.addEventListener("click",()=>{const K=o.classList.toggle("collapsed");f.textContent=K?"+":"−"}),x.addEventListener("click",()=>{Et("walk"),i.onModeChange("walk")}),p.addEventListener("click",()=>{Et("drone"),i.onModeChange("drone")});for(const K of m)K.addEventListener("click",()=>{m.forEach(Q=>Q.classList.remove("active")),K.classList.add("active"),i.onTimeChange(K.dataset.time)});y.addEventListener("click",()=>{i.onToggleInspect()}),M.addEventListener("click",()=>{i.onRequestImmersive(),X("Modo inmersivo: mueve el ratón libremente (ESC para salir)")}),b.addEventListener("click",()=>{qt(),i.onCloseInspector()}),H.addEventListener("change",K=>{const Q=K.target.files&&K.target.files[0];!Q||!et||(i.onApplyPhoto(et,xt,Q),H.value="")}),L.addEventListener("click",()=>{et&&i.onResetPhoto(et,xt)}),O.addEventListener("click",()=>{et&&i.onFocusBuilding(et)});for(const K of c.querySelectorAll(".touch-btn")){const Q=K.dataset.key;K.addEventListener("pointerdown",mt=>{mt.preventDefault(),i.onVirtualKey(Q,!0)});const P=()=>i.onVirtualKey(Q,!1);K.addEventListener("pointerup",P),K.addEventListener("pointercancel",P),K.addEventListener("pointerleave",P)}return{setProgress:ot,finishLoading:at,updateTelemetry:rt,setModeActive:Et,setInspectMode:Ft,openInspector:yt,closeInspector:qt,showToast:X}}const un={dawn:{zenith:3886456,horizon:15247484,fog:14461321,fogDensity:18e-5,sunColor:16757629,sunIntensity:1.55,sunPos:[2200,480,-1400],hemiSky:14264470,hemiGround:4932152,hemiIntensity:.68,exposure:1,lantern:.8},morning:{zenith:3962547,horizon:14149618,fog:13360616,fogDensity:13e-5,sunColor:16774108,sunIntensity:2.35,sunPos:[1800,1450,950],hemiSky:13361909,hemiGround:6052680,hemiIntensity:.85,exposure:1.05,lantern:0},noon:{zenith:3108016,horizon:13492720,fog:13229032,fogDensity:11e-5,sunColor:16777215,sunIntensity:2.6,sunPos:[350,2600,900],hemiSky:14479615,hemiGround:6447698,hemiIntensity:.92,exposure:1,lantern:0},dusk:{zenith:2503772,horizon:14649439,fog:10909803,fogDensity:17e-5,sunColor:16751196,sunIntensity:1.9,sunPos:[-2100,480,650],hemiSky:11963792,hemiGround:4537139,hemiIntensity:.82,exposure:1.12,lantern:1}};function dg(){const i=new Hn({side:cn,depthWrite:!1,uniforms:{topColor:{value:new fe(un.morning.zenith)},bottomColor:{value:new fe(un.morning.horizon)},sunDir:{value:new G(.6,.5,.3).normalize()},sunColor:{value:new fe(16773590)}},vertexShader:`
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 topColor;
      uniform vec3 bottomColor;
      uniform vec3 sunDir;
      uniform vec3 sunColor;
      varying vec3 vWorldPos;
      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = clamp(dir.y * 1.15, 0.0, 1.0);
        vec3 col = mix(bottomColor, topColor, pow(h, 0.62));
        float sunAmt = max(dot(dir, normalize(sunDir)), 0.0);
        col += sunColor * pow(sunAmt, 14.0) * 0.28;
        col += sunColor * pow(sunAmt, 380.0) * 0.9;
        gl_FragColor = vec4(col, 1.0);
      }
    `}),t=new nt(new xi(9500,32,18),i);return t.name="sky_dome",{mesh:t,mat:i}}async function fg(){const i=document.getElementById("scene-canvas");let t=null,e=null,n=null,s=null,o=!1;const r=hg({onModeChange:L=>{t&&t.setMode(L)},onTimeChange:L=>p(L),onTeleportPoi:L=>{t&&(r.setModeActive("walk"),t.teleport(L.x,L.z,L.yaw,L.pitch,!0),r.showToast(`Ubicación: ${L.name}`))},onToggleInspect:()=>{if(o=!o,r.setInspectMode(o),e)for(const[L,O]of e.buildingsMap.entries())O.highlightMesh.visible=o||L===s;r.showToast(o?"Modo casas activo: haz clic en cualquier edificio para ver su código o probar una foto":"Resaltado de casas desactivado")},onRequestImmersive:()=>{t&&t.requestPointerLock()},onCloseInspector:()=>{if(s=null,e)for(const L of e.buildingsMap.values())L.highlightMesh.visible=o},onApplyPhoto:(L,O,B)=>R(L,O,B),onResetPhoto:(L,O)=>S(L,O),onFocusBuilding:L=>v(L),onVirtualKey:(L,O)=>{t&&t.setVirtualKey(L,O)}}),a=new bm({canvas:i,antialias:!0,powerPreference:"high-performance"});a.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),a.setSize(window.innerWidth,window.innerHeight),a.shadowMap.enabled=!0,a.shadowMap.type=Gc,a.toneMapping=Vc,a.toneMappingExposure=un.morning.exposure;const c=new Vu;c.background=new fe(un.morning.horizon);const l=new aa(un.morning.fog,un.morning.fogDensity);c.fog=l;const u=new pn(62,window.innerWidth/window.innerHeight,.3,16e3),h=dg();c.add(h.mesh);const d=new Fh(un.morning.hemiSky,un.morning.hemiGround,un.morning.hemiIntensity);c.add(d);const f=new zh(un.morning.sunColor,un.morning.sunIntensity);f.position.set(...un.morning.sunPos),f.castShadow=!0,f.shadow.mapSize.width=2048,f.shadow.mapSize.height=2048,f.shadow.camera.near=200,f.shadow.camera.far=6e3;const g=240;f.shadow.camera.left=-g,f.shadow.camera.right=g,f.shadow.camera.top=g,f.shadow.camera.bottom=-g,f.shadow.bias=-45e-5,c.add(f);let x=null;function p(L){const O=un[L]||un.morning;h.mat.uniforms.topColor.value.setHex(O.zenith),h.mat.uniforms.bottomColor.value.setHex(O.horizon),h.mat.uniforms.sunDir.value.set(...O.sunPos).normalize(),h.mat.uniforms.sunColor.value.setHex(O.sunColor),c.background.setHex(O.horizon),l.color.setHex(O.fog),l.density=O.fogDensity,f.color.setHex(O.sunColor),f.intensity=O.sunIntensity,f.position.set(...O.sunPos),d.color.setHex(O.hemiSky),d.groundColor.setHex(O.hemiGround),d.intensity=O.hemiIntensity,a.toneMappingExposure=O.exposure,x&&x.setLanternGlow(O.lantern),e&&e.setLanternGlow&&e.setLanternGlow(O.lantern)}r.setProgress(18,"Generando texturas de piedra y losa pirenaica…");const m=Am();r.setProgress(38,"Descargando relieve IGN (Peña Canciás y Valle del Ara)…");const y=await Nm(c,m);r.setProgress(68,"Cargando huellas reales del Catastro…");const M=await fetch("./data/village.json").then(L=>L.json());r.setProgress(82,"Levantando casas tradicionales e Iglesia de la Asunción…"),e=rg(c,M,y.getElevation,m),r.setProgress(92,"Plantando pinares y quejigales reales…"),x=ag(c,M,y.getElevation,e.isBlocked),p("morning");const _=new Gh,b=new Ut;function w(L,O=null){const B=e.buildingsMap.get(L);if(!B)return;s=L;for(const[V,Z]of e.buildingsMap.entries())Z.highlightMesh.visible=o||V===L;const Y=O&&B.walls&&B.walls.get(O)||B.mainFacade;r.openInspector(B,Y)}function E(L,O){const B=i.getBoundingClientRect();b.x=(L-B.left)/B.width*2-1,b.y=-((O-B.top)/B.height)*2+1,_.setFromCamera(b,u);const Y=_.intersectObjects(e.clickableMeshes,!1);if(Y.length>0){const V=Y[0];if(V.distance<280){const Z=V.object.userData&&V.object.userData.buildingId,et=V.object.userData&&V.object.userData.wallKey;Z&&w(Z,et||null)}}}function R(L,O,B){const Y=e.buildingsMap.get(L),V=Y&&O&&Y.walls&&Y.walls.get(O)||Y&&Y.mainFacade;if(!Y||!V){r.showToast("Esta pared no admite foto de vista previa");return}const Z=new FileReader;Z.onload=()=>{const et=Z.result,xt=new Image;xt.onload=()=>{const X=Im(xt,V.width,V.height);V.overlayMesh.material=X,V.overlayMesh.visible=!0,V.decGroup&&(V.decGroup.visible=!1),V.hasPhoto=!0,V.photoDataUrl=et,r.openInspector(Y,V),r.showToast(`Foto aplicada en ${Y.data.id} (${V.label})`)},xt.src=et},Z.readAsDataURL(B)}function S(L,O){const B=e.buildingsMap.get(L),Y=B&&O&&B.walls&&B.walls.get(O)||B&&B.mainFacade;!B||!Y||(Y.overlayMesh.visible=!1,Y.decGroup&&(Y.decGroup.visible=!0),Y.hasPhoto=!1,Y.photoDataUrl=null,r.openInspector(B,Y),r.showToast(`Restaurado acabado original en ${B.data.id}`))}function v(L){const O=e.buildingsMap.get(L);if(!(!O||!t)){if(r.setModeActive("walk"),O.customFocus){const B=O.customFocus,Y=Math.atan2(-(B.lookX-B.x),-(B.lookZ-B.z));t.teleport(B.x,B.z,Y,B.pitch??.16,!0);return}if(O.mainFacade){const B=O.mainFacade,Y=Math.max(10,Math.min(20,B.width*1.12)),V=B.midX+B.nx*Y,Z=B.midZ+B.nz*Y,et=Math.atan2(-(B.midX-V),-(B.midZ-Z));t.teleport(V,Z,et,.08,!0)}else t.teleport(O.centerX+12,O.centerZ+12,null,.04,!0)}}t=cg(u,i,y.getElevation,e.isBlocked,M.spawn,E);const T=document.getElementById("minimap-canvas");n=lg(T,M,(L,O)=>{t.teleport(L,O,null,null,!1),r.showToast("Desplazado al punto seleccionado en el mapa")}),window.addEventListener("resize",()=>{u.aspect=window.innerWidth/window.innerHeight,u.updateProjectionMatrix(),a.setSize(window.innerWidth,window.innerHeight)}),r.setProgress(100,"¡Listo para pasear!"),r.finishLoading(M.pois);function D(L,O){let B="Ligüerre de Ara",Y=1/0;for(const V of M.pois){const Z=Math.hypot(L-V.x,O-V.z);Z<Y&&(Y=Z,B=V.name)}return Y>180?"Entorno del valle":B}window.__LIGUERRE__={villageMeta:M.meta,buildingsCount:M.buildings.length,treesCount:M.trees.length,selectBuilding(L,O=null){w(L,O)},focusBuilding(L){w(L,null),v(L)},selectFirstResidential(){const L=M.buildings.find(O=>O.use==="1_residential")||M.buildings[0];return L&&w(L.id),L?L.id:null},getState(){return{mode:t.state.mode,x:Math.round(t.state.pos.x*10)/10,y:Math.round((t.state.pos.y+y.originY)*10)/10,z:Math.round(t.state.pos.z*10)/10,selectedBuildingId:s}}};let U=performance.now(),z=0;function H(L){requestAnimationFrame(H);const O=Math.min(.05,(L-U)*.001);if(U=L,t.update(O),h.mesh.position.copy(u.position),z+=O,z>.08){z=0;const B=t.state.pos.x,Y=t.state.pos.z,V=t.state.pos.y+y.originY;r.updateTelemetry(V,t.getHeadingDegrees(),t.state.mode,D(B,Y)),n.render(B,Y,t.state.yaw,s)}a.render(c,u)}requestAnimationFrame(H)}fg().catch(i=>{console.error("Error inicializando Ligüerre de Ara 3D:",i);const t=document.getElementById("loading-status");t&&(t.textContent=`Error al cargar la escena: ${i.message}`)});
