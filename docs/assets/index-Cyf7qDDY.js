(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const lc="174",J0=0,Ic=1,K0=2,l0=1,d0=2,Oi=3,io=0,ti=1,_n=2,Qi=0,$o=1,Lc=2,Dc=3,Uc=4,j0=5,xo=100,Q0=101,td=102,ed=103,nd=104,id=200,od=201,sd=202,rd=203,_a=204,Ma=205,ad=206,cd=207,ld=208,dd=209,ud=210,hd=211,fd=212,pd=213,md=214,va=0,ya=1,Sa=2,Jo=3,wa=4,ba=5,Ta=6,Ea=7,u0=0,gd=1,xd=2,to=0,_d=1,Md=2,vd=3,h0=4,yd=5,Sd=6,wd=7,f0=300,Ko=301,jo=302,Aa=303,Ca=304,yr=306,Gi=1e3,vo=1001,Ra=1002,di=1003,bd=1004,Ps=1005,Ai=1006,Tr=1007,yo=1008,Hi=1009,p0=1010,m0=1011,Ss=1012,dc=1013,So=1014,Ci=1015,As=1016,uc=1017,hc=1018,Qo=1020,g0=35902,x0=1021,_0=1022,wi=1023,M0=1024,v0=1025,qo=1026,ts=1027,fc=1028,pc=1029,y0=1030,mc=1031,gc=1033,lr=33776,dr=33777,ur=33778,hr=33779,Pa=35840,Ia=35841,La=35842,Da=35843,Ua=36196,Fa=37492,Na=37496,Oa=37808,za=37809,Ba=37810,Ga=37811,Ha=37812,ka=37813,Va=37814,Wa=37815,Xa=37816,Ya=37817,$a=37818,qa=37819,Za=37820,Ja=37821,fr=36492,Ka=36494,ja=36495,S0=36283,Qa=36284,tc=36285,ec=36286,Td=3200,Ed=3201,w0=0,Ad=1,Ki="",rn="srgb",es="srgb-linear",gr="linear",bn="srgb",To=7680,Fc=519,Cd=512,Rd=513,Pd=514,b0=515,Id=516,Ld=517,Dd=518,Ud=519,Nc=35044,Oc="300 es",zi=2e3,xr=2001;class os{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const o=n[t];if(o!==void 0){const s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const o=n.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,t);t.target=null}}}const Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pr=Math.PI/180,nc=180/Math.PI;function ss(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]+"-"+Jn[t&255]+Jn[t>>8&255]+"-"+Jn[t>>16&15|64]+Jn[t>>24&255]+"-"+Jn[e&63|128]+Jn[e>>8&255]+"-"+Jn[e>>16&255]+Jn[e>>24&255]+Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]).toLowerCase()}function pn(i,t,e){return Math.max(t,Math.min(e,i))}function Fd(i,t){return(i%t+t)%t}function Er(i,t,e){return(1-e)*i+e*t}function ds(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function oi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class le{constructor(t=0,e=0){le.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6],this.y=o[1]*e+o[4]*n+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pn(this.x,t.x,e.x),this.y=pn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pn(this.x,t,e),this.y=pn(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),o=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*o+t.x,this.y=s*o+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class sn{constructor(t,e,n,o,s,r,a,l,h){sn.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,l,h)}set(t,e,n,o,s,r,a,l,h){const d=this.elements;return d[0]=t,d[1]=o,d[2]=a,d[3]=e,d[4]=s,d[5]=l,d[6]=n,d[7]=r,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[3],l=n[6],h=n[1],d=n[4],u=n[7],c=n[2],f=n[5],g=n[8],x=o[0],p=o[3],m=o[6],S=o[1],_=o[4],y=o[7],A=o[2],w=o[5],E=o[8];return s[0]=r*x+a*S+l*A,s[3]=r*p+a*_+l*w,s[6]=r*m+a*y+l*E,s[1]=h*x+d*S+u*A,s[4]=h*p+d*_+u*w,s[7]=h*m+d*y+u*E,s[2]=c*x+f*S+g*A,s[5]=c*p+f*_+g*w,s[8]=c*m+f*y+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],h=t[7],d=t[8];return e*r*d-e*a*h-n*s*d+n*a*l+o*s*h-o*r*l}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],h=t[7],d=t[8],u=d*r-a*h,c=a*l-d*s,f=h*s-r*l,g=e*u+n*c+o*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(o*h-d*n)*x,t[2]=(a*n-o*r)*x,t[3]=c*x,t[4]=(d*e-o*l)*x,t[5]=(o*s-a*e)*x,t[6]=f*x,t[7]=(n*l-h*e)*x,t[8]=(r*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,o,s,r,a){const l=Math.cos(s),h=Math.sin(s);return this.set(n*l,n*h,-n*(l*r+h*a)+r+t,-o*h,o*l,-o*(-h*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ar.makeScale(t,e)),this}rotate(t){return this.premultiply(Ar.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ar.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<9;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ar=new sn;function T0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nd(){const i=ws("canvas");return i.style.display="block",i}const zc={};function po(i){i in zc||(zc[i]=!0,console.warn(i))}function Od(i,t,e){return new Promise(function(n,o){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function zd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Bd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Bc=new sn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gc=new sn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gd(){const i={enabled:!0,workingColorSpace:es,spaces:{},convert:function(o,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===bn&&(o.r=Bi(o.r),o.g=Bi(o.g),o.b=Bi(o.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===bn&&(o.r=Zo(o.r),o.g=Zo(o.g),o.b=Zo(o.b))),o},fromWorkingColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},toWorkingColorSpace:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Ki?gr:this.spaces[o].transfer},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,r){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[es]:{primaries:t,whitePoint:n,transfer:gr,toXYZ:Bc,fromXYZ:Gc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:bn,toXYZ:Bc,fromXYZ:Gc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}const xn=Gd();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Eo;class Hd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Eo===void 0&&(Eo=ws("canvas")),Eo.width=t.width,Eo.height=t.height;const n=Eo.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Eo}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ws("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const o=n.getImageData(0,0,t.width,t.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=Bi(s[r]/255)*255;return n.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let kd=0;class xc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(Cr(o[r].image)):s.push(Cr(o[r]))}else s=Cr(o);n.url=s}return e||(t.images[this.uuid]=n),n}}function Cr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vd=0;class Zn extends os{constructor(t=Zn.DEFAULT_IMAGE,e=Zn.DEFAULT_MAPPING,n=vo,o=vo,s=Ai,r=yo,a=wi,l=Hi,h=Zn.DEFAULT_ANISOTROPY,d=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=ss(),this.name="",this.source=new xc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new sn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==f0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gi:t.x=t.x-Math.floor(t.x);break;case vo:t.x=t.x<0?0:1;break;case Ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gi:t.y=t.y-Math.floor(t.y);break;case vo:t.y=t.y<0?0:1;break;case Ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=f0;Zn.DEFAULT_ANISOTROPY=1;class En{constructor(t=0,e=0,n=0,o=1){En.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,o){return this.x=t,this.y=e,this.z=n,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*o+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*o+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*o+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*o+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,o,s;const l=t.elements,h=l[0],d=l[4],u=l[8],c=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(d-c)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+c)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(h+1)/2,y=(f+1)/2,A=(m+1)/2,w=(d+c)/4,E=(u+x)/4,C=(g+p)/4;return _>y&&_>A?_<.01?(n=0,o=.707106781,s=.707106781):(n=Math.sqrt(_),o=w/n,s=E/n):y>A?y<.01?(n=.707106781,o=0,s=.707106781):(o=Math.sqrt(y),n=w/o,s=C/o):A<.01?(n=.707106781,o=.707106781,s=0):(s=Math.sqrt(A),n=E/s,o=C/s),this.set(n,o,s,e),this}let S=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(c-d)*(c-d));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(u-x)/S,this.z=(c-d)/S,this.w=Math.acos((h+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pn(this.x,t.x,e.x),this.y=pn(this.y,t.y,e.y),this.z=pn(this.z,t.z,e.z),this.w=pn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pn(this.x,t,e),this.y=pn(this.y,t,e),this.z=pn(this.z,t,e),this.w=pn(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wd extends os{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new En(0,0,t,e),this.scissorTest=!1,this.viewport=new En(0,0,t,e);const o={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Zn(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const o=Object.assign({},t.textures[e].image);this.textures[e].source=new xc(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wo extends Wd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class E0 extends Zn{constructor(t=null,e=1,n=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=di,this.minFilter=di,this.wrapR=vo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xd extends Zn{constructor(t=null,e=1,n=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=di,this.minFilter=di,this.wrapR=vo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rs{constructor(t=0,e=0,n=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=o}static slerpFlat(t,e,n,o,s,r,a){let l=n[o+0],h=n[o+1],d=n[o+2],u=n[o+3];const c=s[r+0],f=s[r+1],g=s[r+2],x=s[r+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=d,t[e+3]=u;return}if(a===1){t[e+0]=c,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==c||h!==f||d!==g){let p=1-a;const m=l*c+h*f+d*g+u*x,S=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const A=Math.sqrt(_),w=Math.atan2(A,m*S);p=Math.sin(p*w)/A,a=Math.sin(a*w)/A}const y=a*S;if(l=l*p+c*y,h=h*p+f*y,d=d*p+g*y,u=u*p+x*y,p===1-a){const A=1/Math.sqrt(l*l+h*h+d*d+u*u);l*=A,h*=A,d*=A,u*=A}}t[e]=l,t[e+1]=h,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,o,s,r){const a=n[o],l=n[o+1],h=n[o+2],d=n[o+3],u=s[r],c=s[r+1],f=s[r+2],g=s[r+3];return t[e]=a*g+d*u+l*f-h*c,t[e+1]=l*g+d*c+h*u-a*f,t[e+2]=h*g+d*f+a*c-l*u,t[e+3]=d*g-a*u-l*c-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,o){return this._x=t,this._y=e,this._z=n,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,o=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,h=a(n/2),d=a(o/2),u=a(s/2),c=l(n/2),f=l(o/2),g=l(s/2);switch(r){case"XYZ":this._x=c*d*u+h*f*g,this._y=h*f*u-c*d*g,this._z=h*d*g+c*f*u,this._w=h*d*u-c*f*g;break;case"YXZ":this._x=c*d*u+h*f*g,this._y=h*f*u-c*d*g,this._z=h*d*g-c*f*u,this._w=h*d*u+c*f*g;break;case"ZXY":this._x=c*d*u-h*f*g,this._y=h*f*u+c*d*g,this._z=h*d*g+c*f*u,this._w=h*d*u-c*f*g;break;case"ZYX":this._x=c*d*u-h*f*g,this._y=h*f*u+c*d*g,this._z=h*d*g-c*f*u,this._w=h*d*u+c*f*g;break;case"YZX":this._x=c*d*u+h*f*g,this._y=h*f*u+c*d*g,this._z=h*d*g-c*f*u,this._w=h*d*u-c*f*g;break;case"XZY":this._x=c*d*u-h*f*g,this._y=h*f*u-c*d*g,this._z=h*d*g+c*f*u,this._w=h*d*u+c*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,o=Math.sin(n);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],o=e[4],s=e[8],r=e[1],a=e[5],l=e[9],h=e[2],d=e[6],u=e[10],c=n+a+u;if(c>0){const f=.5/Math.sqrt(c+1);this._w=.25/f,this._x=(d-l)*f,this._y=(s-h)*f,this._z=(r-o)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(d-l)/f,this._x=.25*f,this._y=(o+r)/f,this._z=(s+h)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-h)/f,this._x=(o+r)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-o)/f,this._x=(s+h)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const o=Math.min(1,e/n);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,o=t._y,s=t._z,r=t._w,a=e._x,l=e._y,h=e._z,d=e._w;return this._x=n*d+r*a+o*h-s*l,this._y=o*d+r*l+s*a-n*h,this._z=s*d+r*h+n*l-o*a,this._w=r*d-n*a-o*l-s*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,o=this._y,s=this._z,r=this._w;let a=r*t._w+n*t._x+o*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=o,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*o+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const h=Math.sqrt(l),d=Math.atan2(h,a),u=Math.sin((1-e)*d)/h,c=Math.sin(e*d)/h;return this._w=r*u+this._w*c,this._x=n*u+this._x*c,this._y=o*u+this._y*c,this._z=s*u+this._z*c,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),o=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(t=0,e=0,n=0){Z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*o,this.y=s[1]*e+s[4]*n+s[7]*o,this.z=s[2]*e+s[5]*n+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*o+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*o+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*o+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,o=this.z,s=t.x,r=t.y,a=t.z,l=t.w,h=2*(r*o-a*n),d=2*(a*e-s*o),u=2*(s*n-r*e);return this.x=e+l*h+r*u-a*d,this.y=n+l*d+a*h-s*u,this.z=o+l*u+s*d-r*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*o,this.y=s[1]*e+s[5]*n+s[9]*o,this.z=s[2]*e+s[6]*n+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pn(this.x,t.x,e.x),this.y=pn(this.y,t.y,e.y),this.z=pn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pn(this.x,t,e),this.y=pn(this.y,t,e),this.z=pn(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,o=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=o*l-s*a,this.y=s*r-n*l,this.z=n*a-o*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rr.copy(this).projectOnVector(t),this.sub(Rr)}reflect(t){return this.sub(Rr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,o=this.z-t.z;return e*e+n*n+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const o=Math.sin(e)*t;return this.x=o*Math.sin(n),this.y=Math.cos(e)*t,this.z=o*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rr=new Z,Hc=new rs;class oo{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,vi):vi.fromBufferAttribute(s,r),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Is.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Is.copy(n.boundingBox)),Is.applyMatrix4(t.matrixWorld),this.union(Is)}const o=t.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(us),Ls.subVectors(this.max,us),Ao.subVectors(t.a,us),Co.subVectors(t.b,us),Ro.subVectors(t.c,us),Wi.subVectors(Co,Ao),Xi.subVectors(Ro,Co),so.subVectors(Ao,Ro);let e=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-so.z,so.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,so.z,0,-so.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-so.y,so.x,0];return!Pr(e,Ao,Co,Ro,Ls)||(e=[1,0,0,0,1,0,0,0,1],!Pr(e,Ao,Co,Ro,Ls))?!1:(Ds.crossVectors(Wi,Xi),e=[Ds.x,Ds.y,Ds.z],Pr(e,Ao,Co,Ro,Ls))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Li=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],vi=new Z,Is=new oo,Ao=new Z,Co=new Z,Ro=new Z,Wi=new Z,Xi=new Z,so=new Z,us=new Z,Ls=new Z,Ds=new Z,ro=new Z;function Pr(i,t,e,n,o){for(let s=0,r=i.length-3;s<=r;s+=3){ro.fromArray(i,s);const a=o.x*Math.abs(ro.x)+o.y*Math.abs(ro.y)+o.z*Math.abs(ro.z),l=t.dot(ro),h=e.dot(ro),d=n.dot(ro);if(Math.max(-Math.max(l,h,d),Math.min(l,h,d))>a)return!1}return!0}const Yd=new oo,hs=new Z,Ir=new Z;class as{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Yd.setFromPoints(t).getCenter(n);let o=0;for(let s=0,r=t.length;s<r;s++)o=Math.max(o,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hs.subVectors(t,this.center);const e=hs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),o=(n-this.radius)*.5;this.center.addScaledVector(hs,o/n),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ir.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hs.copy(t.center).add(Ir)),this.expandByPoint(hs.copy(t.center).sub(Ir))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Di=new Z,Lr=new Z,Us=new Z,Yi=new Z,Dr=new Z,Fs=new Z,Ur=new Z;class _c{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,n,o){Lr.copy(t).add(e).multiplyScalar(.5),Us.copy(e).sub(t).normalize(),Yi.copy(this.origin).sub(Lr);const s=t.distanceTo(e)*.5,r=-this.direction.dot(Us),a=Yi.dot(this.direction),l=-Yi.dot(Us),h=Yi.lengthSq(),d=Math.abs(1-r*r);let u,c,f,g;if(d>0)if(u=r*l-a,c=r*a-l,g=s*d,u>=0)if(c>=-g)if(c<=g){const x=1/d;u*=x,c*=x,f=u*(u+r*c+2*a)+c*(r*u+c+2*l)+h}else c=s,u=Math.max(0,-(r*c+a)),f=-u*u+c*(c+2*l)+h;else c=-s,u=Math.max(0,-(r*c+a)),f=-u*u+c*(c+2*l)+h;else c<=-g?(u=Math.max(0,-(-r*s+a)),c=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+c*(c+2*l)+h):c<=g?(u=0,c=Math.min(Math.max(-s,-l),s),f=c*(c+2*l)+h):(u=Math.max(0,-(r*s+a)),c=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+c*(c+2*l)+h);else c=r>0?-s:s,u=Math.max(0,-(r*c+a)),f=-u*u+c*(c+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),o&&o.copy(Lr).addScaledVector(Us,c),f}intersectSphere(t,e){Di.subVectors(t.center,this.origin);const n=Di.dot(this.direction),o=Di.dot(Di)-n*n,s=t.radius*t.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,o,s,r,a,l;const h=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,c=this.origin;return h>=0?(n=(t.min.x-c.x)*h,o=(t.max.x-c.x)*h):(n=(t.max.x-c.x)*h,o=(t.min.x-c.x)*h),d>=0?(s=(t.min.y-c.y)*d,r=(t.max.y-c.y)*d):(s=(t.max.y-c.y)*d,r=(t.min.y-c.y)*d),n>r||s>o||((s>n||isNaN(n))&&(n=s),(r<o||isNaN(o))&&(o=r),u>=0?(a=(t.min.z-c.z)*u,l=(t.max.z-c.z)*u):(a=(t.max.z-c.z)*u,l=(t.min.z-c.z)*u),n>l||a>o)||((a>n||n!==n)&&(n=a),(l<o||o!==o)&&(o=l),o<0)?null:this.at(n>=0?n:o,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,o,s){Dr.subVectors(e,t),Fs.subVectors(n,t),Ur.crossVectors(Dr,Fs);let r=this.direction.dot(Ur),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Yi.subVectors(this.origin,t);const l=a*this.direction.dot(Fs.crossVectors(Yi,Fs));if(l<0)return null;const h=a*this.direction.dot(Dr.cross(Yi));if(h<0||l+h>r)return null;const d=-a*Yi.dot(Ur);return d<0?null:this.at(d/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wn{constructor(t,e,n,o,s,r,a,l,h,d,u,c,f,g,x,p){wn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,l,h,d,u,c,f,g,x,p)}set(t,e,n,o,s,r,a,l,h,d,u,c,f,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=o,m[1]=s,m[5]=r,m[9]=a,m[13]=l,m[2]=h,m[6]=d,m[10]=u,m[14]=c,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wn().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,o=1/Po.setFromMatrixColumn(t,0).length(),s=1/Po.setFromMatrixColumn(t,1).length(),r=1/Po.setFromMatrixColumn(t,2).length();return e[0]=n[0]*o,e[1]=n[1]*o,e[2]=n[2]*o,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,o=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(o),h=Math.sin(o),d=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const c=r*d,f=r*u,g=a*d,x=a*u;e[0]=l*d,e[4]=-l*u,e[8]=h,e[1]=f+g*h,e[5]=c-x*h,e[9]=-a*l,e[2]=x-c*h,e[6]=g+f*h,e[10]=r*l}else if(t.order==="YXZ"){const c=l*d,f=l*u,g=h*d,x=h*u;e[0]=c+x*a,e[4]=g*a-f,e[8]=r*h,e[1]=r*u,e[5]=r*d,e[9]=-a,e[2]=f*a-g,e[6]=x+c*a,e[10]=r*l}else if(t.order==="ZXY"){const c=l*d,f=l*u,g=h*d,x=h*u;e[0]=c-x*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*d,e[9]=x-c*a,e[2]=-r*h,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const c=r*d,f=r*u,g=a*d,x=a*u;e[0]=l*d,e[4]=g*h-f,e[8]=c*h+x,e[1]=l*u,e[5]=x*h+c,e[9]=f*h-g,e[2]=-h,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const c=r*l,f=r*h,g=a*l,x=a*h;e[0]=l*d,e[4]=x-c*u,e[8]=g*u+f,e[1]=u,e[5]=r*d,e[9]=-a*d,e[2]=-h*d,e[6]=f*u+g,e[10]=c-x*u}else if(t.order==="XZY"){const c=r*l,f=r*h,g=a*l,x=a*h;e[0]=l*d,e[4]=-u,e[8]=h*d,e[1]=c*u+x,e[5]=r*d,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*d,e[10]=x*u+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($d,t,qd)}lookAt(t,e,n){const o=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),$i.crossVectors(n,ri),$i.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),$i.crossVectors(n,ri)),$i.normalize(),Ns.crossVectors(ri,$i),o[0]=$i.x,o[4]=Ns.x,o[8]=ri.x,o[1]=$i.y,o[5]=Ns.y,o[9]=ri.y,o[2]=$i.z,o[6]=Ns.z,o[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[4],l=n[8],h=n[12],d=n[1],u=n[5],c=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],S=n[3],_=n[7],y=n[11],A=n[15],w=o[0],E=o[4],C=o[8],b=o[12],M=o[1],T=o[5],R=o[9],F=o[13],D=o[2],H=o[6],V=o[10],N=o[14],z=o[3],X=o[7],j=o[11],nt=o[15];return s[0]=r*w+a*M+l*D+h*z,s[4]=r*E+a*T+l*H+h*X,s[8]=r*C+a*R+l*V+h*j,s[12]=r*b+a*F+l*N+h*nt,s[1]=d*w+u*M+c*D+f*z,s[5]=d*E+u*T+c*H+f*X,s[9]=d*C+u*R+c*V+f*j,s[13]=d*b+u*F+c*N+f*nt,s[2]=g*w+x*M+p*D+m*z,s[6]=g*E+x*T+p*H+m*X,s[10]=g*C+x*R+p*V+m*j,s[14]=g*b+x*F+p*N+m*nt,s[3]=S*w+_*M+y*D+A*z,s[7]=S*E+_*T+y*H+A*X,s[11]=S*C+_*R+y*V+A*j,s[15]=S*b+_*F+y*N+A*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],o=t[8],s=t[12],r=t[1],a=t[5],l=t[9],h=t[13],d=t[2],u=t[6],c=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+s*l*u-o*h*u-s*a*c+n*h*c+o*a*f-n*l*f)+x*(+e*l*f-e*h*c+s*r*c-o*r*f+o*h*d-s*l*d)+p*(+e*h*u-e*a*f-s*r*u+n*r*f+s*a*d-n*h*d)+m*(-o*a*d-e*l*u+e*a*c+o*r*u-n*r*c+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],h=t[7],d=t[8],u=t[9],c=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],S=u*p*h-x*c*h+x*l*f-a*p*f-u*l*m+a*c*m,_=g*c*h-d*p*h-g*l*f+r*p*f+d*l*m-r*c*m,y=d*x*h-g*u*h+g*a*f-r*x*f-d*a*m+r*u*m,A=g*u*l-d*x*l-g*a*c+r*x*c+d*a*p-r*u*p,w=e*S+n*_+o*y+s*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return t[0]=S*E,t[1]=(x*c*s-u*p*s-x*o*f+n*p*f+u*o*m-n*c*m)*E,t[2]=(a*p*s-x*l*s+x*o*h-n*p*h-a*o*m+n*l*m)*E,t[3]=(u*l*s-a*c*s-u*o*h+n*c*h+a*o*f-n*l*f)*E,t[4]=_*E,t[5]=(d*p*s-g*c*s+g*o*f-e*p*f-d*o*m+e*c*m)*E,t[6]=(g*l*s-r*p*s-g*o*h+e*p*h+r*o*m-e*l*m)*E,t[7]=(r*c*s-d*l*s+d*o*h-e*c*h-r*o*f+e*l*f)*E,t[8]=y*E,t[9]=(g*u*s-d*x*s-g*n*f+e*x*f+d*n*m-e*u*m)*E,t[10]=(r*x*s-g*a*s+g*n*h-e*x*h-r*n*m+e*a*m)*E,t[11]=(d*a*s-r*u*s-d*n*h+e*u*h+r*n*f-e*a*f)*E,t[12]=A*E,t[13]=(d*x*o-g*u*o+g*n*c-e*x*c-d*n*p+e*u*p)*E,t[14]=(g*a*o-r*x*o-g*n*l+e*x*l+r*n*p-e*a*p)*E,t[15]=(r*u*o-d*a*o+d*n*l-e*u*l-r*n*c+e*a*c)*E,this}scale(t){const e=this.elements,n=t.x,o=t.y,s=t.z;return e[0]*=n,e[4]*=o,e[8]*=s,e[1]*=n,e[5]*=o,e[9]*=s,e[2]*=n,e[6]*=o,e[10]*=s,e[3]*=n,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,o))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),o=Math.sin(e),s=1-n,r=t.x,a=t.y,l=t.z,h=s*r,d=s*a;return this.set(h*r+n,h*a-o*l,h*l+o*a,0,h*a+o*l,d*a+n,d*l-o*r,0,h*l-o*a,d*l+o*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,o,s,r){return this.set(1,n,s,0,t,1,r,0,e,o,1,0,0,0,0,1),this}compose(t,e,n){const o=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,h=s+s,d=r+r,u=a+a,c=s*h,f=s*d,g=s*u,x=r*d,p=r*u,m=a*u,S=l*h,_=l*d,y=l*u,A=n.x,w=n.y,E=n.z;return o[0]=(1-(x+m))*A,o[1]=(f+y)*A,o[2]=(g-_)*A,o[3]=0,o[4]=(f-y)*w,o[5]=(1-(c+m))*w,o[6]=(p+S)*w,o[7]=0,o[8]=(g+_)*E,o[9]=(p-S)*E,o[10]=(1-(c+x))*E,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,n){const o=this.elements;let s=Po.set(o[0],o[1],o[2]).length();const r=Po.set(o[4],o[5],o[6]).length(),a=Po.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],yi.copy(this);const h=1/s,d=1/r,u=1/a;return yi.elements[0]*=h,yi.elements[1]*=h,yi.elements[2]*=h,yi.elements[4]*=d,yi.elements[5]*=d,yi.elements[6]*=d,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,e.setFromRotationMatrix(yi),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,o,s,r,a=zi){const l=this.elements,h=2*s/(e-t),d=2*s/(n-o),u=(e+t)/(e-t),c=(n+o)/(n-o);let f,g;if(a===zi)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===xr)f=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,o,s,r,a=zi){const l=this.elements,h=1/(e-t),d=1/(n-o),u=1/(r-s),c=(e+t)*h,f=(n+o)*d;let g,x;if(a===zi)g=(r+s)*u,x=-2*u;else if(a===xr)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-c,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<16;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Po=new Z,yi=new wn,$d=new Z(0,0,0),qd=new Z(1,1,1),$i=new Z,Ns=new Z,ri=new Z,kc=new wn,Vc=new rs;class Pi{constructor(t=0,e=0,n=0,o=Pi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,o=this._order){return this._x=t,this._y=e,this._z=n,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const o=t.elements,s=o[0],r=o[4],a=o[8],l=o[1],h=o[5],d=o[9],u=o[2],c=o[6],f=o[10];switch(e){case"XYZ":this._y=Math.asin(pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(pn(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(c,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-pn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vc.setFromEuler(this),this.setFromQuaternion(Vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pi.DEFAULT_ORDER="XYZ";class Mc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Zd=0;const Wc=new Z,Io=new rs,Ui=new wn,Os=new Z,fs=new Z,Jd=new Z,Kd=new rs,Xc=new Z(1,0,0),Yc=new Z(0,1,0),$c=new Z(0,0,1),qc={type:"added"},jd={type:"removed"},Lo={type:"childadded",child:null},Fr={type:"childremoved",child:null};class Bn extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bn.DEFAULT_UP.clone();const t=new Z,e=new Pi,n=new rs,o=new Z(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new wn},normalMatrix:{value:new sn}}),this.matrix=new wn,this.matrixWorld=new wn,this.matrixAutoUpdate=Bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Io.setFromAxisAngle(t,e),this.quaternion.multiply(Io),this}rotateOnWorldAxis(t,e){return Io.setFromAxisAngle(t,e),this.quaternion.premultiply(Io),this}rotateX(t){return this.rotateOnAxis(Xc,t)}rotateY(t){return this.rotateOnAxis(Yc,t)}rotateZ(t){return this.rotateOnAxis($c,t)}translateOnAxis(t,e){return Wc.copy(t).applyQuaternion(this.quaternion),this.position.add(Wc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xc,t)}translateY(t){return this.translateOnAxis(Yc,t)}translateZ(t){return this.translateOnAxis($c,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Os.copy(t):Os.set(t,e,n);const o=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(fs,Os,this.up):Ui.lookAt(Os,fs,this.up),this.quaternion.setFromRotationMatrix(Ui),o&&(Ui.extractRotation(o.matrixWorld),Io.setFromRotationMatrix(Ui),this.quaternion.premultiply(Io.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qc),Lo.child=t,this.dispatchEvent(Lo),Lo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jd),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qc),Lo.child=t,this.dispatchEvent(Lo),Lo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,o=this.children.length;n<o;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,t,Jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,Kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let h=0,d=l.length;h<d;h++){const u=l[h];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(s(t.materials,this.material[l]));o.material=a}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];o.animations.push(s(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),h=r(t.textures),d=r(t.images),u=r(t.shapes),c=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),c.length>0&&(n.skeletons=c),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=o,n;function r(a){const l=[];for(const h in a){const d=a[h];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const o=t.children[n];this.add(o.clone())}return this}}Bn.DEFAULT_UP=new Z(0,1,0);Bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Si=new Z,Fi=new Z,Nr=new Z,Ni=new Z,Do=new Z,Uo=new Z,Zc=new Z,Or=new Z,zr=new Z,Br=new Z,Gr=new En,Hr=new En,kr=new En;class xi{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,o){o.subVectors(n,e),Si.subVectors(t,e),o.cross(Si);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,e,n,o,s){Si.subVectors(o,e),Fi.subVectors(n,e),Nr.subVectors(t,e);const r=Si.dot(Si),a=Si.dot(Fi),l=Si.dot(Nr),h=Fi.dot(Fi),d=Fi.dot(Nr),u=r*h-a*a;if(u===0)return s.set(0,0,0),null;const c=1/u,f=(h*l-a*d)*c,g=(r*d-a*l)*c;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,o){return this.getBarycoord(t,e,n,o,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,o,s,r,a,l){return this.getBarycoord(t,e,n,o,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ni.x),l.addScaledVector(r,Ni.y),l.addScaledVector(a,Ni.z),l)}static getInterpolatedAttribute(t,e,n,o,s,r){return Gr.setScalar(0),Hr.setScalar(0),kr.setScalar(0),Gr.fromBufferAttribute(t,e),Hr.fromBufferAttribute(t,n),kr.fromBufferAttribute(t,o),r.setScalar(0),r.addScaledVector(Gr,s.x),r.addScaledVector(Hr,s.y),r.addScaledVector(kr,s.z),r}static isFrontFacing(t,e,n,o){return Si.subVectors(n,e),Fi.subVectors(t,e),Si.cross(Fi).dot(o)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,o){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,n,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),Si.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,o,s){return xi.getInterpolation(t,this.a,this.b,this.c,e,n,o,s)}containsPoint(t){return xi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,o=this.b,s=this.c;let r,a;Do.subVectors(o,n),Uo.subVectors(s,n),Or.subVectors(t,n);const l=Do.dot(Or),h=Uo.dot(Or);if(l<=0&&h<=0)return e.copy(n);zr.subVectors(t,o);const d=Do.dot(zr),u=Uo.dot(zr);if(d>=0&&u<=d)return e.copy(o);const c=l*u-d*h;if(c<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(n).addScaledVector(Do,r);Br.subVectors(t,s);const f=Do.dot(Br),g=Uo.dot(Br);if(g>=0&&f<=g)return e.copy(s);const x=f*h-l*g;if(x<=0&&h>=0&&g<=0)return a=h/(h-g),e.copy(n).addScaledVector(Uo,a);const p=d*g-f*u;if(p<=0&&u-d>=0&&f-g>=0)return Zc.subVectors(s,o),a=(u-d)/(u-d+(f-g)),e.copy(o).addScaledVector(Zc,a);const m=1/(p+x+c);return r=x*m,a=c*m,e.copy(n).addScaledVector(Do,r).addScaledVector(Uo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const A0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},zs={h:0,s:0,l:0};function Vr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class an{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xn.toWorkingColorSpace(this,e),this}setRGB(t,e,n,o=xn.workingColorSpace){return this.r=t,this.g=e,this.b=n,xn.toWorkingColorSpace(this,o),this}setHSL(t,e,n,o=xn.workingColorSpace){if(t=Fd(t,1),e=pn(e,0,1),n=pn(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Vr(r,s,t+1/3),this.g=Vr(r,s,t),this.b=Vr(r,s,t-1/3)}return xn.toWorkingColorSpace(this,o),this}setStyle(t,e=rn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){const n=A0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=Zo(t.r),this.g=Zo(t.g),this.b=Zo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return xn.fromWorkingColorSpace(Kn.copy(this),t),Math.round(pn(Kn.r*255,0,255))*65536+Math.round(pn(Kn.g*255,0,255))*256+Math.round(pn(Kn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xn.workingColorSpace){xn.fromWorkingColorSpace(Kn.copy(this),e);const n=Kn.r,o=Kn.g,s=Kn.b,r=Math.max(n,o,s),a=Math.min(n,o,s);let l,h;const d=(a+r)/2;if(a===r)l=0,h=0;else{const u=r-a;switch(h=d<=.5?u/(r+a):u/(2-r-a),r){case n:l=(o-s)/u+(o<s?6:0);break;case o:l=(s-n)/u+2;break;case s:l=(n-o)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=d,t}getRGB(t,e=xn.workingColorSpace){return xn.fromWorkingColorSpace(Kn.copy(this),e),t.r=Kn.r,t.g=Kn.g,t.b=Kn.b,t}getStyle(t=rn){xn.fromWorkingColorSpace(Kn.copy(this),t);const e=Kn.r,n=Kn.g,o=Kn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(o*255)})`}offsetHSL(t,e,n){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(zs);const n=Er(qi.h,zs.h,e),o=Er(qi.s,zs.s,e),s=Er(qi.l,zs.l,e);return this.setHSL(n,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*o,this.g=s[1]*e+s[4]*n+s[7]*o,this.b=s[2]*e+s[5]*n+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kn=new an;an.NAMES=A0;let Qd=0;class cs extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=$o,this.side=io,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_a,this.blendDst=Ma,this.blendEquation=xo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new an(0,0,0),this.blendAlpha=0,this.depthFunc=Jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=To,this.stencilZFail=To,this.stencilZPass=To,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(n):o&&o.isVector3&&n&&n.isVector3?o.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$o&&(n.blending=this.blending),this.side!==io&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_a&&(n.blendSrc=this.blendSrc),this.blendDst!==Ma&&(n.blendDst=this.blendDst),this.blendEquation!==xo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Jo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==To&&(n.stencilFail=this.stencilFail),this.stencilZFail!==To&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==To&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function o(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(e){const s=o(t.textures),r=o(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const o=e.length;n=new Array(o);for(let s=0;s!==o;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class vc extends cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new an(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=u0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Gn=new Z,Bs=new le;let tu=0;class Be{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nc,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=e.array[n+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bs.fromBufferAttribute(this,e),Bs.applyMatrix3(t),this.setXY(e,Bs.x,Bs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix3(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ds(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oi(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ds(e,this.array)),e}setX(t,e){return this.normalized&&(e=oi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ds(e,this.array)),e}setY(t,e){return this.normalized&&(e=oi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ds(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ds(e,this.array)),e}setW(t,e){return this.normalized&&(e=oi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=oi(e,this.array),n=oi(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,o){return t*=this.itemSize,this.normalized&&(e=oi(e,this.array),n=oi(n,this.array),o=oi(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this}setXYZW(t,e,n,o,s){return t*=this.itemSize,this.normalized&&(e=oi(e,this.array),n=oi(n,this.array),o=oi(o,this.array),s=oi(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nc&&(t.usage=this.usage),t}}class C0 extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class R0 extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class hn extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}}let eu=0;const gi=new wn,Wr=new Bn,Fo=new Z,ai=new oo,ps=new oo,$n=new Z;class cn extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(T0(t)?R0:C0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new sn().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,n){return gi.makeTranslation(t,e,n),this.applyMatrix4(gi),this}scale(t,e,n){return gi.makeScale(t,e,n),this.applyMatrix4(gi),this}lookAt(t){return Wr.lookAt(t),Wr.updateMatrix(),this.applyMatrix4(Wr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fo).negate(),this.translate(Fo.x,Fo.y,Fo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let o=0,s=t.length;o<s;o++){const r=t[o];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new hn(n,3))}else{const n=Math.min(t.length,e.count);for(let o=0;o<n;o++){const s=t[o];e.setXYZ(o,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,o=e.length;n<o;n++){const s=e[n];ai.setFromBufferAttribute(s),this.morphTargetsRelative?($n.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint($n),$n.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint($n)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){const n=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];ps.setFromBufferAttribute(a),this.morphTargetsRelative?($n.addVectors(ai.min,ps.min),ai.expandByPoint($n),$n.addVectors(ai.max,ps.max),ai.expandByPoint($n)):(ai.expandByPoint(ps.min),ai.expandByPoint(ps.max))}ai.getCenter(n);let o=0;for(let s=0,r=t.count;s<r;s++)$n.fromBufferAttribute(t,s),o=Math.max(o,n.distanceToSquared($n));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],l=this.morphTargetsRelative;for(let h=0,d=a.count;h<d;h++)$n.fromBufferAttribute(a,h),l&&(Fo.fromBufferAttribute(t,h),$n.add(Fo)),o=Math.max(o,n.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,o=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new Z,l[C]=new Z;const h=new Z,d=new Z,u=new Z,c=new le,f=new le,g=new le,x=new Z,p=new Z;function m(C,b,M){h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),c.fromBufferAttribute(s,C),f.fromBufferAttribute(s,b),g.fromBufferAttribute(s,M),d.sub(h),u.sub(h),f.sub(c),g.sub(c);const T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(T),p.copy(u).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(T),a[C].add(x),a[b].add(x),a[M].add(x),l[C].add(p),l[b].add(p),l[M].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,b=S.length;C<b;++C){const M=S[C],T=M.start,R=M.count;for(let F=T,D=T+R;F<D;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const _=new Z,y=new Z,A=new Z,w=new Z;function E(C){A.fromBufferAttribute(o,C),w.copy(A);const b=a[C];_.copy(b),_.sub(A.multiplyScalar(A.dot(b))).normalize(),y.crossVectors(w,b);const T=y.dot(l[C])<0?-1:1;r.setXYZW(C,_.x,_.y,_.z,T)}for(let C=0,b=S.length;C<b;++C){const M=S[C],T=M.start,R=M.count;for(let F=T,D=T+R;F<D;F+=3)E(t.getX(F+0)),E(t.getX(F+1)),E(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let c=0,f=n.count;c<f;c++)n.setXYZ(c,0,0,0);const o=new Z,s=new Z,r=new Z,a=new Z,l=new Z,h=new Z,d=new Z,u=new Z;if(t)for(let c=0,f=t.count;c<f;c+=3){const g=t.getX(c+0),x=t.getX(c+1),p=t.getX(c+2);o.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),d.subVectors(r,s),u.subVectors(o,s),d.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,p),a.add(d),l.add(d),h.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let c=0,f=e.count;c<f;c+=3)o.fromBufferAttribute(e,c+0),s.fromBufferAttribute(e,c+1),r.fromBufferAttribute(e,c+2),d.subVectors(r,s),u.subVectors(o,s),d.cross(u),n.setXYZ(c+0,d.x,d.y,d.z),n.setXYZ(c+1,d.x,d.y,d.z),n.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$n.fromBufferAttribute(t,e),$n.normalize(),t.setXYZ(e,$n.x,$n.y,$n.z)}toNonIndexed(){function t(a,l){const h=a.array,d=a.itemSize,u=a.normalized,c=new h.constructor(l.length*d);let f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*d;for(let m=0;m<d;m++)c[g++]=h[f++]}return new Be(c,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new cn,n=this.index.array,o=this.attributes;for(const a in o){const l=o[a],h=t(l,n);e.setAttribute(a,h)}const s=this.morphAttributes;for(const a in s){const l=[],h=s[a];for(let d=0,u=h.length;d<u;d++){const c=h[d],f=t(c,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const h=r[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const o={};let s=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],d=[];for(let u=0,c=h.length;u<c;u++){const f=h[u];d.push(f.toJSON(t.data))}d.length>0&&(o[l]=d,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const o=t.attributes;for(const h in o){const d=o[h];this.setAttribute(h,d.clone(e))}const s=t.morphAttributes;for(const h in s){const d=[],u=s[h];for(let c=0,f=u.length;c<f;c++)d.push(u[c].clone(e));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let h=0,d=r.length;h<d;h++){const u=r[h];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jc=new wn,ao=new _c,Gs=new as,Kc=new Z,Hs=new Z,ks=new Z,Vs=new Z,Xr=new Z,Ws=new Z,jc=new Z,Xs=new Z;class O extends Bn{constructor(t=new cn,e=new vc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,o=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(o,t);const a=this.morphTargetInfluences;if(s&&a){Ws.set(0,0,0);for(let l=0,h=s.length;l<h;l++){const d=a[l],u=s[l];d!==0&&(Xr.fromBufferAttribute(u,t),r?Ws.addScaledVector(Xr,d):Ws.addScaledVector(Xr.sub(e),d))}e.add(Ws)}return e}raycast(t,e){const n=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gs.copy(n.boundingSphere),Gs.applyMatrix4(s),ao.copy(t.ray).recast(t.near),!(Gs.containsPoint(ao.origin)===!1&&(ao.intersectSphere(Gs,Kc)===null||ao.origin.distanceToSquared(Kc)>(t.far-t.near)**2))&&(Jc.copy(s).invert(),ao.copy(t.ray).applyMatrix4(Jc),!(n.boundingBox!==null&&ao.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ao)))}_computeIntersections(t,e,n){let o;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,h=s.attributes.uv,d=s.attributes.uv1,u=s.attributes.normal,c=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=c.length;g<x;g++){const p=c[g],m=r[p.materialIndex],S=Math.max(p.start,f.start),_=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=S,A=_;y<A;y+=3){const w=a.getX(y),E=a.getX(y+1),C=a.getX(y+2);o=Ys(this,m,t,n,h,d,u,w,E,C),o&&(o.faceIndex=Math.floor(y/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const S=a.getX(p),_=a.getX(p+1),y=a.getX(p+2);o=Ys(this,r,t,n,h,d,u,S,_,y),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=c.length;g<x;g++){const p=c[g],m=r[p.materialIndex],S=Math.max(p.start,f.start),_=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=S,A=_;y<A;y+=3){const w=y,E=y+1,C=y+2;o=Ys(this,m,t,n,h,d,u,w,E,C),o&&(o.faceIndex=Math.floor(y/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const S=p,_=p+1,y=p+2;o=Ys(this,r,t,n,h,d,u,S,_,y),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}}}function nu(i,t,e,n,o,s,r,a){let l;if(t.side===ti?l=n.intersectTriangle(r,s,o,!0,a):l=n.intersectTriangle(o,s,r,t.side===io,a),l===null)return null;Xs.copy(a),Xs.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(Xs);return h<e.near||h>e.far?null:{distance:h,point:Xs.clone(),object:i}}function Ys(i,t,e,n,o,s,r,a,l,h){i.getVertexPosition(a,Hs),i.getVertexPosition(l,ks),i.getVertexPosition(h,Vs);const d=nu(i,t,e,n,Hs,ks,Vs,jc);if(d){const u=new Z;xi.getBarycoord(jc,Hs,ks,Vs,u),o&&(d.uv=xi.getInterpolatedAttribute(o,a,l,h,u,new le)),s&&(d.uv1=xi.getInterpolatedAttribute(s,a,l,h,u,new le)),r&&(d.normal=xi.getInterpolatedAttribute(r,a,l,h,u,new Z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const c={a,b:l,c:h,normal:new Z,materialIndex:0};xi.getNormal(Hs,ks,Vs,c.normal),d.face=c,d.barycoord=u}return d}class pe extends cn{constructor(t=1,e=1,n=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const l=[],h=[],d=[],u=[];let c=0,f=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,o,r,2),g("x","z","y",1,-1,t,n,-e,o,r,3),g("x","y","z",1,-1,t,e,n,o,s,4),g("x","y","z",-1,-1,t,e,-n,o,s,5),this.setIndex(l),this.setAttribute("position",new hn(h,3)),this.setAttribute("normal",new hn(d,3)),this.setAttribute("uv",new hn(u,2));function g(x,p,m,S,_,y,A,w,E,C,b){const M=y/E,T=A/C,R=y/2,F=A/2,D=w/2,H=E+1,V=C+1;let N=0,z=0;const X=new Z;for(let j=0;j<V;j++){const nt=j*T-F;for(let ct=0;ct<H;ct++){const J=ct*M-R;X[x]=J*S,X[p]=nt*_,X[m]=D,h.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[m]=w>0?1:-1,d.push(X.x,X.y,X.z),u.push(ct/E),u.push(1-j/C),N+=1}}for(let j=0;j<C;j++)for(let nt=0;nt<E;nt++){const ct=c+nt+H*j,J=c+nt+H*(j+1),k=c+(nt+1)+H*(j+1),st=c+(nt+1)+H*j;l.push(ct,J,st),l.push(J,k,st),z+=6}a.addGroup(f,z,b),f+=z,c+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ns(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const o=i[e][n];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=o.clone():Array.isArray(o)?t[e][n]=o.slice():t[e][n]=o}}return t}function jn(i){const t={};for(let e=0;e<i.length;e++){const n=ns(i[e]);for(const o in n)t[o]=n[o]}return t}function iu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function P0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xn.workingColorSpace}const ou={clone:ns,merge:jn};var su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ru=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ki extends cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=su,this.fragmentShader=ru,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=iu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?e.uniforms[o]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[o]={type:"m4",value:r.toArray()}:e.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const o in this.extensions)this.extensions[o]===!0&&(n[o]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class I0 extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wn,this.projectionMatrix=new wn,this.projectionMatrixInverse=new wn,this.coordinateSystem=zi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zi=new Z,Qc=new le,tl=new le;class ci extends I0{constructor(t=50,e=1,n=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=nc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nc*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,Qc,tl),e.subVectors(tl,Qc)}setViewOffset(t,e,n,o,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(pr*.5*this.fov)/this.zoom,n=2*e,o=this.aspect*n,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,h=r.fullHeight;s+=r.offsetX*o/l,e-=r.offsetY*n/h,o*=r.width/l,n*=r.height/h}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const No=-90,Oo=1;class au extends Bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new ci(No,Oo,t,e);o.layers=this.layers,this.add(o);const s=new ci(No,Oo,t,e);s.layers=this.layers,this.add(s);const r=new ci(No,Oo,t,e);r.layers=this.layers,this.add(r);const a=new ci(No,Oo,t,e);a.layers=this.layers,this.add(a);const l=new ci(No,Oo,t,e);l.layers=this.layers,this.add(l);const h=new ci(No,Oo,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,o,s,r,a,l]=e;for(const h of e)this.remove(h);if(t===zi)n.up.set(0,1,0),n.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,h,d]=this.children,u=t.getRenderTarget(),c=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,o),t.render(e,s),t.setRenderTarget(n,1,o),t.render(e,r),t.setRenderTarget(n,2,o),t.render(e,a),t.setRenderTarget(n,3,o),t.render(e,l),t.setRenderTarget(n,4,o),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,o),t.render(e,d),t.setRenderTarget(u,c,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class L0 extends Zn{constructor(t,e,n,o,s,r,a,l,h,d){t=t!==void 0?t:[],e=e!==void 0?e:Ko,super(t,e,n,o,s,r,a,l,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cu extends wo{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},o=[n,n,n,n,n,n];this.texture=new L0(o,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ai}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new pe(5,5,5),s=new ki({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ti,blending:Qi});s.uniforms.tEquirect.value=e;const r=new O(o,s),a=e.minFilter;return e.minFilter===yo&&(e.minFilter=Ai),new au(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,o){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,o);t.setRenderTarget(s)}}class me extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lu={type:"move"};class Yr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let o=null,s=null,r=null;const a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){r=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),m=this._getHandJoint(h,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],c=d.position.distanceTo(u.position),f=.02,g=.005;h.inputState.pinching&&c>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&c<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(o=e.getPose(t.targetRaySpace,n),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lu)))}return a!==null&&(a.visible=o!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class yc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new an(t),this.density=e}clone(){return new yc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class du extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class uu extends Zn{constructor(t=null,e=1,n=1,o,s,r,a,l,h=di,d=di,u,c){super(null,r,a,l,h,d,o,s,u,c),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class el extends Be{constructor(t,e,n,o=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const zo=new wn,nl=new wn,$s=[],il=new oo,hu=new wn,ms=new O,gs=new as;class Wo extends O{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new el(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<n;o++)this.setMatrixAt(o,hu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oo),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zo),il.copy(t.boundingBox).applyMatrix4(zo),this.boundingBox.union(il)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zo),gs.copy(t.boundingSphere).applyMatrix4(zo),this.boundingSphere.union(gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,o=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=o[r+a]}raycast(t,e){const n=this.matrixWorld,o=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(n),t.ray.intersectsSphere(gs)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,zo),nl.multiplyMatrices(n,zo),ms.matrixWorld=nl,ms.raycast(t,$s);for(let r=0,a=$s.length;r<a;r++){const l=$s[r];l.instanceId=s,l.object=this,e.push(l)}$s.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new el(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,o=n.length+1;this.morphTexture===null&&(this.morphTexture=new uu(new Float32Array(o*this.count),o,this.count,fc,Ci));const s=this.morphTexture.source.data.data;let r=0;for(let h=0;h<n.length;h++)r+=n[h];const a=this.geometry.morphTargetsRelative?1:1-r,l=o*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const $r=new Z,fu=new Z,pu=new sn;class mo{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,o){return this.normal.set(t,e,n),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const o=$r.subVectors(n,e).cross(fu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta($r),o=this.normal.dot(n);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||pu.getNormalMatrix(t),o=this.coplanarPoint($r).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const co=new as,qs=new Z;class Sc{constructor(t=new mo,e=new mo,n=new mo,o=new mo,s=new mo,r=new mo){this.planes=[t,e,n,o,s,r]}set(t,e,n,o,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zi){const n=this.planes,o=t.elements,s=o[0],r=o[1],a=o[2],l=o[3],h=o[4],d=o[5],u=o[6],c=o[7],f=o[8],g=o[9],x=o[10],p=o[11],m=o[12],S=o[13],_=o[14],y=o[15];if(n[0].setComponents(l-s,c-h,p-f,y-m).normalize(),n[1].setComponents(l+s,c+h,p+f,y+m).normalize(),n[2].setComponents(l+r,c+d,p+g,y+S).normalize(),n[3].setComponents(l-r,c-d,p-g,y-S).normalize(),n[4].setComponents(l-a,c-u,p-x,y-_).normalize(),e===zi)n[5].setComponents(l+a,c+u,p+x,y+_).normalize();else if(e===xr)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),co.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),co.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(co)}intersectsSprite(t){return co.center.set(0,0,0),co.radius=.7071067811865476,co.applyMatrix4(t.matrixWorld),this.intersectsSphere(co)}intersectsSphere(t){const e=this.planes,n=t.center,o=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const o=e[n];if(qs.x=o.normal.x>0?t.max.x:t.min.x,qs.y=o.normal.y>0?t.max.y:t.min.y,qs.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(qs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class D0 extends cs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new an(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const _r=new Z,Mr=new Z,ol=new wn,xs=new _c,Zs=new as,qr=new Z,sl=new Z;class mu extends Bn{constructor(t=new cn,e=new D0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let o=1,s=e.count;o<s;o++)_r.fromBufferAttribute(e,o-1),Mr.fromBufferAttribute(e,o),n[o]=n[o-1],n[o]+=_r.distanceTo(Mr);t.setAttribute("lineDistance",new hn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,o=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(o),Zs.radius+=s,t.ray.intersectsSphere(Zs)===!1)return;ol.copy(o).invert(),xs.copy(t.ray).applyMatrix4(ol);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,d=n.index,c=n.attributes.position;if(d!==null){const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let x=f,p=g-1;x<p;x+=h){const m=d.getX(x),S=d.getX(x+1),_=Js(this,t,xs,l,m,S,x);_&&e.push(_)}if(this.isLineLoop){const x=d.getX(g-1),p=d.getX(f),m=Js(this,t,xs,l,x,p,g-1);m&&e.push(m)}}else{const f=Math.max(0,r.start),g=Math.min(c.count,r.start+r.count);for(let x=f,p=g-1;x<p;x+=h){const m=Js(this,t,xs,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=Js(this,t,xs,l,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Js(i,t,e,n,o,s,r){const a=i.geometry.attributes.position;if(_r.fromBufferAttribute(a,o),Mr.fromBufferAttribute(a,s),e.distanceSqToSegment(_r,Mr,qr,sl)>n)return;qr.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(qr);if(!(h<t.near||h>t.far))return{distance:h,point:sl.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const rl=new Z,al=new Z;class gu extends mu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let o=0,s=e.count;o<s;o+=2)rl.fromBufferAttribute(e,o),al.fromBufferAttribute(e,o+1),n[o]=o===0?0:n[o-1],n[o+1]=n[o]+rl.distanceTo(al);t.setAttribute("lineDistance",new hn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class re extends Zn{constructor(t,e,n,o,s,r,a,l,h){super(t,e,n,o,s,r,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class U0 extends Zn{constructor(t,e,n,o,s,r,a,l,h,d=qo){if(d!==qo&&d!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===qo&&(n=So),n===void 0&&d===ts&&(n=Qo),super(null,o,s,r,a,l,d,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:di,this.minFilter=l!==void 0?l:di,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ii{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,o=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(o),e.push(s),o=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let o=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let a=0,l=s-1,h;for(;a<=l;)if(o=Math.floor(a+(l-a)/2),h=n[o]-r,h<0)a=o+1;else if(h>0)l=o-1;else{l=o;break}if(o=l,n[o]===r)return o/(s-1);const d=n[o],c=n[o+1]-d,f=(r-d)/c;return(o+f)/(s-1)}getTangent(t,e){let o=t-1e-4,s=t+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),a=this.getPoint(s),l=e||(r.isVector2?new le:new Z);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new Z,o=[],s=[],r=[],a=new Z,l=new wn;for(let f=0;f<=t;f++){const g=f/t;o[f]=this.getTangentAt(g,new Z)}s[0]=new Z,r[0]=new Z;let h=Number.MAX_VALUE;const d=Math.abs(o[0].x),u=Math.abs(o[0].y),c=Math.abs(o[0].z);d<=h&&(h=d,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),c<=h&&n.set(0,0,1),a.crossVectors(o[0],n).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(o[f-1],o[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(pn(o[f-1].dot(o[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(o[f],s[f])}if(e===!0){let f=Math.acos(pn(s[0].dot(s[t]),-1,1));f/=t,o[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(o[g],f*g)),r[g].crossVectors(o[g],s[g])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class wc extends Ii{constructor(t=0,e=0,n=1,o=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new le){const n=e,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),c=l-this.aX,f=h-this.aY;l=c*d-f*u+this.aX,h=c*u+f*d+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class xu extends wc{constructor(t,e,n,o,s,r){super(t,e,n,n,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function bc(){let i=0,t=0,e=0,n=0;function o(s,r,a,l){i=s,t=a,e=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,h){o(r,a,h*(a-s),h*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,h,d,u){let c=(r-s)/h-(a-s)/(h+d)+(a-r)/d,f=(a-r)/d-(l-r)/(d+u)+(l-a)/u;c*=d,f*=d,o(r,a,c,f)},calc:function(s){const r=s*s,a=r*s;return i+t*s+e*r+n*a}}}const Ks=new Z,Zr=new bc,Jr=new bc,Kr=new bc;class _u extends Ii{constructor(t=[],e=!1,n="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=o}getPoint(t,e=new Z){const n=e,o=this.points,s=o.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let h,d;this.closed||a>0?h=o[(a-1)%s]:(Ks.subVectors(o[0],o[1]).add(o[0]),h=Ks);const u=o[a%s],c=o[(a+1)%s];if(this.closed||a+2<s?d=o[(a+2)%s]:(Ks.subVectors(o[s-1],o[s-2]).add(o[s-1]),d=Ks),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(h.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(c),f),p=Math.pow(c.distanceToSquared(d),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Zr.initNonuniformCatmullRom(h.x,u.x,c.x,d.x,g,x,p),Jr.initNonuniformCatmullRom(h.y,u.y,c.y,d.y,g,x,p),Kr.initNonuniformCatmullRom(h.z,u.z,c.z,d.z,g,x,p)}else this.curveType==="catmullrom"&&(Zr.initCatmullRom(h.x,u.x,c.x,d.x,this.tension),Jr.initCatmullRom(h.y,u.y,c.y,d.y,this.tension),Kr.initCatmullRom(h.z,u.z,c.z,d.z,this.tension));return n.set(Zr.calc(l),Jr.calc(l),Kr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new Z().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function cl(i,t,e,n,o){const s=(n-t)*.5,r=(o-e)*.5,a=i*i,l=i*a;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*a+s*i+e}function Mu(i,t){const e=1-i;return e*e*t}function vu(i,t){return 2*(1-i)*i*t}function yu(i,t){return i*i*t}function vs(i,t,e,n){return Mu(i,t)+vu(i,e)+yu(i,n)}function Su(i,t){const e=1-i;return e*e*e*t}function wu(i,t){const e=1-i;return 3*e*e*i*t}function bu(i,t){return 3*(1-i)*i*i*t}function Tu(i,t){return i*i*i*t}function ys(i,t,e,n,o){return Su(i,t)+wu(i,e)+bu(i,n)+Tu(i,o)}class F0 extends Ii{constructor(t=new le,e=new le,n=new le,o=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new le){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(ys(t,o.x,s.x,r.x,a.x),ys(t,o.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Eu extends Ii{constructor(t=new Z,e=new Z,n=new Z,o=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new Z){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(ys(t,o.x,s.x,r.x,a.x),ys(t,o.y,s.y,r.y,a.y),ys(t,o.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class N0 extends Ii{constructor(t=new le,e=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new le){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new le){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Au extends Ii{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class O0 extends Ii{constructor(t=new le,e=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new le){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(vs(t,o.x,s.x,r.x),vs(t,o.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cu extends Ii{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(vs(t,o.x,s.x,r.x),vs(t,o.y,s.y,r.y),vs(t,o.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class z0 extends Ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new le){const n=e,o=this.points,s=(o.length-1)*t,r=Math.floor(s),a=s-r,l=o[r===0?r:r-1],h=o[r],d=o[r>o.length-2?o.length-1:r+1],u=o[r>o.length-3?o.length-1:r+2];return n.set(cl(a,l.x,h.x,d.x,u.x),cl(a,l.y,h.y,d.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new le().fromArray(o))}return this}}var ic=Object.freeze({__proto__:null,ArcCurve:xu,CatmullRomCurve3:_u,CubicBezierCurve:F0,CubicBezierCurve3:Eu,EllipseCurve:wc,LineCurve:N0,LineCurve3:Au,QuadraticBezierCurve:O0,QuadraticBezierCurve3:Cu,SplineCurve:z0});class Ru extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ic[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=n){const r=o[s]-n,a=this.curves[s],l=a.getLength(),h=l===0?0:1-r/l;return a.getPointAt(h,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,o=this.curves.length;n<o;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let o=0,s=this.curves;o<s.length;o++){const r=s[o],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let h=0;h<l.length;h++){const d=l[h];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const o=this.curves[e];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(new ic[o.type]().fromJSON(o))}return this}}class vr extends Ru{constructor(t){super(),this.type="Path",this.currentPoint=new le,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new N0(this.currentPoint.clone(),new le(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,o){const s=new O0(this.currentPoint.clone(),new le(t,e),new le(n,o));return this.curves.push(s),this.currentPoint.set(n,o),this}bezierCurveTo(t,e,n,o,s,r){const a=new F0(this.currentPoint.clone(),new le(t,e),new le(n,o),new le(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new z0(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,o,s,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,o,s,r),this}absarc(t,e,n,o,s,r){return this.absellipse(t,e,n,n,o,s,r),this}ellipse(t,e,n,o,s,r,a,l){const h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+h,e+d,n,o,s,r,a,l),this}absellipse(t,e,n,o,s,r,a,l){const h=new wc(t,e,n,o,s,r,a,l);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Tc extends cn{constructor(t=[new le(0,-.5),new le(.5,0),new le(0,.5)],e=12,n=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:o},e=Math.floor(e),o=pn(o,0,Math.PI*2);const s=[],r=[],a=[],l=[],h=[],d=1/e,u=new Z,c=new le,f=new Z,g=new Z,x=new Z;let p=0,m=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let S=0;S<=e;S++){const _=n+S*d*o,y=Math.sin(_),A=Math.cos(_);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*y,u.y=t[w].y,u.z=t[w].x*A,r.push(u.x,u.y,u.z),c.x=S/e,c.y=w/(t.length-1),a.push(c.x,c.y);const E=l[3*w+0]*y,C=l[3*w+1],b=l[3*w+0]*A;h.push(E,C,b)}}for(let S=0;S<e;S++)for(let _=0;_<t.length-1;_++){const y=_+S*t.length,A=y,w=y+t.length,E=y+t.length+1,C=y+1;s.push(A,w,C),s.push(E,C,w)}this.setIndex(s),this.setAttribute("position",new hn(r,3)),this.setAttribute("uv",new hn(a,2)),this.setAttribute("normal",new hn(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tc(t.points,t.segments,t.phiStart,t.phiLength)}}class _o extends Tc{constructor(t=1,e=1,n=4,o=8){const s=new vr;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),o),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:o}}static fromJSON(t){return new _o(t.radius,t.length,t.capSegments,t.radialSegments)}}class Ec extends cn{constructor(t=1,e=32,n=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:o},e=Math.max(3,e);const s=[],r=[],a=[],l=[],h=new Z,d=new le;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,c=3;u<=e;u++,c+=3){const f=n+u/e*o;h.x=t*Math.cos(f),h.y=t*Math.sin(f),r.push(h.x,h.y,h.z),a.push(0,0,1),d.x=(r[c]/t+1)/2,d.y=(r[c+1]/t+1)/2,l.push(d.x,d.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new hn(r,3)),this.setAttribute("normal",new hn(a,3)),this.setAttribute("uv",new hn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ec(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ne extends cn{constructor(t=1,e=1,n=1,o=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const h=this;o=Math.floor(o),s=Math.floor(s);const d=[],u=[],c=[],f=[];let g=0;const x=[],p=n/2;let m=0;S(),r===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(d),this.setAttribute("position",new hn(u,3)),this.setAttribute("normal",new hn(c,3)),this.setAttribute("uv",new hn(f,2));function S(){const y=new Z,A=new Z;let w=0;const E=(e-t)/n;for(let C=0;C<=s;C++){const b=[],M=C/s,T=M*(e-t)+t;for(let R=0;R<=o;R++){const F=R/o,D=F*l+a,H=Math.sin(D),V=Math.cos(D);A.x=T*H,A.y=-M*n+p,A.z=T*V,u.push(A.x,A.y,A.z),y.set(H,E,V).normalize(),c.push(y.x,y.y,y.z),f.push(F,1-M),b.push(g++)}x.push(b)}for(let C=0;C<o;C++)for(let b=0;b<s;b++){const M=x[b][C],T=x[b+1][C],R=x[b+1][C+1],F=x[b][C+1];(t>0||b!==0)&&(d.push(M,T,F),w+=3),(e>0||b!==s-1)&&(d.push(T,R,F),w+=3)}h.addGroup(m,w,0),m+=w}function _(y){const A=g,w=new le,E=new Z;let C=0;const b=y===!0?t:e,M=y===!0?1:-1;for(let R=1;R<=o;R++)u.push(0,p*M,0),c.push(0,M,0),f.push(.5,.5),g++;const T=g;for(let R=0;R<=o;R++){const D=R/o*l+a,H=Math.cos(D),V=Math.sin(D);E.x=b*V,E.y=p*M,E.z=b*H,u.push(E.x,E.y,E.z),c.push(0,M,0),w.x=H*.5+.5,w.y=V*.5*M+.5,f.push(w.x,w.y),g++}for(let R=0;R<o;R++){const F=A+R,D=T+R;y===!0?d.push(D,D+1,F):d.push(D+1,D,F),C+=3}h.addGroup(m,C,y===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ne(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Rn extends ne{constructor(t=1,e=1,n=32,o=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,o,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:o,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Rn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Sr extends cn{constructor(t=[],e=[],n=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:o};const s=[],r=[];a(o),h(n),d(),this.setAttribute("position",new hn(s,3)),this.setAttribute("normal",new hn(s.slice(),3)),this.setAttribute("uv",new hn(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const _=new Z,y=new Z,A=new Z;for(let w=0;w<e.length;w+=3)f(e[w+0],_),f(e[w+1],y),f(e[w+2],A),l(_,y,A,S)}function l(S,_,y,A){const w=A+1,E=[];for(let C=0;C<=w;C++){E[C]=[];const b=S.clone().lerp(y,C/w),M=_.clone().lerp(y,C/w),T=w-C;for(let R=0;R<=T;R++)R===0&&C===w?E[C][R]=b:E[C][R]=b.clone().lerp(M,R/T)}for(let C=0;C<w;C++)for(let b=0;b<2*(w-C)-1;b++){const M=Math.floor(b/2);b%2===0?(c(E[C][M+1]),c(E[C+1][M]),c(E[C][M])):(c(E[C][M+1]),c(E[C+1][M+1]),c(E[C+1][M]))}}function h(S){const _=new Z;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(S),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function d(){const S=new Z;for(let _=0;_<s.length;_+=3){S.x=s[_+0],S.y=s[_+1],S.z=s[_+2];const y=p(S)/2/Math.PI+.5,A=m(S)/Math.PI+.5;r.push(y,1-A)}g(),u()}function u(){for(let S=0;S<r.length;S+=6){const _=r[S+0],y=r[S+2],A=r[S+4],w=Math.max(_,y,A),E=Math.min(_,y,A);w>.9&&E<.1&&(_<.2&&(r[S+0]+=1),y<.2&&(r[S+2]+=1),A<.2&&(r[S+4]+=1))}}function c(S){s.push(S.x,S.y,S.z)}function f(S,_){const y=S*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){const S=new Z,_=new Z,y=new Z,A=new Z,w=new le,E=new le,C=new le;for(let b=0,M=0;b<s.length;b+=9,M+=6){S.set(s[b+0],s[b+1],s[b+2]),_.set(s[b+3],s[b+4],s[b+5]),y.set(s[b+6],s[b+7],s[b+8]),w.set(r[M+0],r[M+1]),E.set(r[M+2],r[M+3]),C.set(r[M+4],r[M+5]),A.copy(S).add(_).add(y).divideScalar(3);const T=p(A);x(w,M+0,S,T),x(E,M+2,_,T),x(C,M+4,y,T)}}function x(S,_,y,A){A<0&&S.x===1&&(r[_]=S.x-1),y.x===0&&y.z===0&&(r[_]=A/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sr(t.vertices,t.indices,t.radius,t.details)}}class eo extends Sr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,o=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-o,-n,0,-o,n,0,o,-n,0,o,n,-o,-n,0,-o,n,0,o,-n,0,o,n,0,-n,0,-o,n,0,-o,-n,0,o,n,0,o],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new eo(t.radius,t.detail)}}const js=new Z,Qs=new Z,jr=new Z,tr=new xi;class Pu extends cn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const o=Math.pow(10,4),s=Math.cos(pr*e),r=t.getIndex(),a=t.getAttribute("position"),l=r?r.count:a.count,h=[0,0,0],d=["a","b","c"],u=new Array(3),c={},f=[];for(let g=0;g<l;g+=3){r?(h[0]=r.getX(g),h[1]=r.getX(g+1),h[2]=r.getX(g+2)):(h[0]=g,h[1]=g+1,h[2]=g+2);const{a:x,b:p,c:m}=tr;if(x.fromBufferAttribute(a,h[0]),p.fromBufferAttribute(a,h[1]),m.fromBufferAttribute(a,h[2]),tr.getNormal(jr),u[0]=`${Math.round(x.x*o)},${Math.round(x.y*o)},${Math.round(x.z*o)}`,u[1]=`${Math.round(p.x*o)},${Math.round(p.y*o)},${Math.round(p.z*o)}`,u[2]=`${Math.round(m.x*o)},${Math.round(m.y*o)},${Math.round(m.z*o)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let S=0;S<3;S++){const _=(S+1)%3,y=u[S],A=u[_],w=tr[d[S]],E=tr[d[_]],C=`${y}_${A}`,b=`${A}_${y}`;b in c&&c[b]?(jr.dot(c[b].normal)<=s&&(f.push(w.x,w.y,w.z),f.push(E.x,E.y,E.z)),c[b]=null):C in c||(c[C]={index0:h[S],index1:h[_],normal:jr.clone()})}}for(const g in c)if(c[g]){const{index0:x,index1:p}=c[g];js.fromBufferAttribute(a,x),Qs.fromBufferAttribute(a,p),f.push(js.x,js.y,js.z),f.push(Qs.x,Qs.y,Qs.z)}this.setAttribute("position",new hn(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class yn extends vr{constructor(t){super(t),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,o=this.holes.length;n<o;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const o=this.holes[e];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(new vr().fromJSON(o))}return this}}class Iu{static triangulate(t,e,n=2){const o=e&&e.length,s=o?e[0]*n:t.length;let r=B0(t,0,s,n,!0);const a=[];if(!r||r.next===r.prev)return a;let l,h,d,u,c,f,g;if(o&&(r=Nu(t,e,r,n)),t.length>80*n){l=d=t[0],h=u=t[1];for(let x=n;x<s;x+=n)c=t[x],f=t[x+1],c<l&&(l=c),f<h&&(h=f),c>d&&(d=c),f>u&&(u=f);g=Math.max(d-l,u-h),g=g!==0?32767/g:0}return bs(r,a,n,l,h,g,0),a}}function B0(i,t,e,n,o){let s,r;if(o===$u(i,t,e,n)>0)for(s=t;s<e;s+=n)r=ll(s,i[s],i[s+1],r);else for(s=e-n;s>=t;s-=n)r=ll(s,i[s],i[s+1],r);return r&&wr(r,r.next)&&(Es(r),r=r.next),r}function bo(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(wr(e,e.next)||Nn(e.prev,e,e.next)===0)){if(Es(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function bs(i,t,e,n,o,s,r){if(!i)return;!r&&s&&Hu(i,n,o,s);let a=i,l,h;for(;i.prev!==i.next;){if(l=i.prev,h=i.next,s?Du(i,n,o,s):Lu(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),Es(i),i=h.next,a=h.next;continue}if(i=h,i===a){r?r===1?(i=Uu(bo(i),t,e),bs(i,t,e,n,o,s,2)):r===2&&Fu(i,t,e,n,o,s):bs(bo(i),t,e,n,o,s,1);break}}}function Lu(i){const t=i.prev,e=i,n=i.next;if(Nn(t,e,n)>=0)return!1;const o=t.x,s=e.x,r=n.x,a=t.y,l=e.y,h=n.y,d=o<s?o<r?o:r:s<r?s:r,u=a<l?a<h?a:h:l<h?l:h,c=o>s?o>r?o:r:s>r?s:r,f=a>l?a>h?a:h:l>h?l:h;let g=n.next;for(;g!==t;){if(g.x>=d&&g.x<=c&&g.y>=u&&g.y<=f&&Xo(o,a,s,l,r,h,g.x,g.y)&&Nn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Du(i,t,e,n){const o=i.prev,s=i,r=i.next;if(Nn(o,s,r)>=0)return!1;const a=o.x,l=s.x,h=r.x,d=o.y,u=s.y,c=r.y,f=a<l?a<h?a:h:l<h?l:h,g=d<u?d<c?d:c:u<c?u:c,x=a>l?a>h?a:h:l>h?l:h,p=d>u?d>c?d:c:u>c?u:c,m=oc(f,g,t,e,n),S=oc(x,p,t,e,n);let _=i.prevZ,y=i.nextZ;for(;_&&_.z>=m&&y&&y.z<=S;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==o&&_!==r&&Xo(a,d,l,u,h,c,_.x,_.y)&&Nn(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==o&&y!==r&&Xo(a,d,l,u,h,c,y.x,y.y)&&Nn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==o&&_!==r&&Xo(a,d,l,u,h,c,_.x,_.y)&&Nn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=S;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==o&&y!==r&&Xo(a,d,l,u,h,c,y.x,y.y)&&Nn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Uu(i,t,e){let n=i;do{const o=n.prev,s=n.next.next;!wr(o,s)&&G0(o,n,n.next,s)&&Ts(o,s)&&Ts(s,o)&&(t.push(o.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Es(n),Es(n.next),n=i=s),n=n.next}while(n!==i);return bo(n)}function Fu(i,t,e,n,o,s){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Wu(r,a)){let l=H0(r,a);r=bo(r,r.next),l=bo(l,l.next),bs(r,t,e,n,o,s,0),bs(l,t,e,n,o,s,0);return}a=a.next}r=r.next}while(r!==i)}function Nu(i,t,e,n){const o=[];let s,r,a,l,h;for(s=0,r=t.length;s<r;s++)a=t[s]*n,l=s<r-1?t[s+1]*n:i.length,h=B0(i,a,l,n,!1),h===h.next&&(h.steiner=!0),o.push(Vu(h));for(o.sort(Ou),s=0;s<o.length;s++)e=zu(o[s],e);return e}function Ou(i,t){return i.x-t.x}function zu(i,t){const e=Bu(i,t);if(!e)return t;const n=H0(e,i);return bo(n,n.next),bo(e,e.next)}function Bu(i,t){let e=t,n=-1/0,o;const s=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const c=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(c<=s&&c>n&&(n=c,o=e.x<e.next.x?e:e.next,c===s))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,h=o.y;let d=1/0,u;e=o;do s>=e.x&&e.x>=l&&s!==e.x&&Xo(r<h?s:n,r,l,h,r<h?n:s,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(s-e.x),Ts(e,i)&&(u<d||u===d&&(e.x>o.x||e.x===o.x&&Gu(o,e)))&&(o=e,d=u)),e=e.next;while(e!==a);return o}function Gu(i,t){return Nn(i.prev,i,t.prev)<0&&Nn(t.next,i,i.next)<0}function Hu(i,t,e,n){let o=i;do o.z===0&&(o.z=oc(o.x,o.y,t,e,n)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==i);o.prevZ.nextZ=null,o.prevZ=null,ku(o)}function ku(i){let t,e,n,o,s,r,a,l,h=1;do{for(e=i,i=null,s=null,r=0;e;){for(r++,n=e,a=0,t=0;t<h&&(a++,n=n.nextZ,!!n);t++);for(l=h;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(o=e,e=e.nextZ,a--):(o=n,n=n.nextZ,l--),s?s.nextZ=o:i=o,o.prevZ=s,s=o;e=n}s.nextZ=null,h*=2}while(r>1);return i}function oc(i,t,e,n,o){return i=(i-e)*o|0,t=(t-n)*o|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Vu(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xo(i,t,e,n,o,s,r,a){return(o-r)*(t-a)>=(i-r)*(s-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(o-r)*(n-a)}function Wu(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Xu(i,t)&&(Ts(i,t)&&Ts(t,i)&&Yu(i,t)&&(Nn(i.prev,i,t.prev)||Nn(i,t.prev,t))||wr(i,t)&&Nn(i.prev,i,i.next)>0&&Nn(t.prev,t,t.next)>0)}function Nn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function wr(i,t){return i.x===t.x&&i.y===t.y}function G0(i,t,e,n){const o=nr(Nn(i,t,e)),s=nr(Nn(i,t,n)),r=nr(Nn(e,n,i)),a=nr(Nn(e,n,t));return!!(o!==s&&r!==a||o===0&&er(i,e,t)||s===0&&er(i,n,t)||r===0&&er(e,i,n)||a===0&&er(e,t,n))}function er(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function nr(i){return i>0?1:i<0?-1:0}function Xu(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&G0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ts(i,t){return Nn(i.prev,i,i.next)<0?Nn(i,t,i.next)>=0&&Nn(i,i.prev,t)>=0:Nn(i,t,i.prev)<0||Nn(i,i.next,t)<0}function Yu(i,t){let e=i,n=!1;const o=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&o<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function H0(i,t){const e=new sc(i.i,i.x,i.y),n=new sc(t.i,t.x,t.y),o=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=o,o.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function ll(i,t,e,n){const o=new sc(i,t,e);return n?(o.next=n.next,o.prev=n,n.next.prev=o,n.next=o):(o.prev=o,o.next=o),o}function Es(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function $u(i,t,e,n){let o=0;for(let s=t,r=e-n;s<e;s+=n)o+=(i[r]-i[s])*(i[s+1]+i[r+1]),r=s;return o}class no{static area(t){const e=t.length;let n=0;for(let o=e-1,s=0;s<e;o=s++)n+=t[o].x*t[s].y-t[s].x*t[o].y;return n*.5}static isClockWise(t){return no.area(t)<0}static triangulateShape(t,e){const n=[],o=[],s=[];dl(t),ul(n,t);let r=t.length;e.forEach(dl);for(let l=0;l<e.length;l++)o.push(r),r+=e[l].length,ul(n,e[l]);const a=Iu.triangulate(n,o);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function dl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ul(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class zn extends cn{constructor(t=new yn([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,o=[],s=[];for(let a=0,l=t.length;a<l;a++){const h=t[a];r(h)}this.setAttribute("position",new hn(o,3)),this.setAttribute("uv",new hn(s,2)),this.computeVertexNormals();function r(a){const l=[],h=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let c=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:qu;let _,y=!1,A,w,E,C;m&&(_=m.getSpacedPoints(d),y=!0,c=!1,A=m.computeFrenetFrames(d,!1),w=new Z,E=new Z,C=new Z),c||(p=0,f=0,g=0,x=0);const b=a.extractPoints(h);let M=b.shape;const T=b.holes;if(!no.isClockWise(M)){M=M.reverse();for(let ut=0,W=T.length;ut<W;ut++){const P=T[ut];no.isClockWise(P)&&(T[ut]=P.reverse())}}const F=no.triangulateShape(M,T),D=M;for(let ut=0,W=T.length;ut<W;ut++){const P=T[ut];M=M.concat(P)}function H(ut,W,P){return W||console.error("THREE.ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(W,P)}const V=M.length,N=F.length;function z(ut,W,P){let gt,_t,Ot;const Tt=ut.x-W.x,Gt=ut.y-W.y,Bt=P.x-ut.x,B=P.y-ut.y,L=Tt*Tt+Gt*Gt,it=Tt*B-Gt*Bt;if(Math.abs(it)>Number.EPSILON){const ft=Math.sqrt(L),wt=Math.sqrt(Bt*Bt+B*B),pt=W.x-Gt/ft,Yt=W.y+Tt/ft,Nt=P.x-B/wt,Xt=P.y+Bt/wt,te=((Nt-pt)*B-(Xt-Yt)*Bt)/(Tt*B-Gt*Bt);gt=pt+Tt*te-ut.x,_t=Yt+Gt*te-ut.y;const Mt=gt*gt+_t*_t;if(Mt<=2)return new le(gt,_t);Ot=Math.sqrt(Mt/2)}else{let ft=!1;Tt>Number.EPSILON?Bt>Number.EPSILON&&(ft=!0):Tt<-Number.EPSILON?Bt<-Number.EPSILON&&(ft=!0):Math.sign(Gt)===Math.sign(B)&&(ft=!0),ft?(gt=-Gt,_t=Tt,Ot=Math.sqrt(L)):(gt=Tt,_t=Gt,Ot=Math.sqrt(L/2))}return new le(gt/Ot,_t/Ot)}const X=[];for(let ut=0,W=D.length,P=W-1,gt=ut+1;ut<W;ut++,P++,gt++)P===W&&(P=0),gt===W&&(gt=0),X[ut]=z(D[ut],D[P],D[gt]);const j=[];let nt,ct=X.concat();for(let ut=0,W=T.length;ut<W;ut++){const P=T[ut];nt=[];for(let gt=0,_t=P.length,Ot=_t-1,Tt=gt+1;gt<_t;gt++,Ot++,Tt++)Ot===_t&&(Ot=0),Tt===_t&&(Tt=0),nt[gt]=z(P[gt],P[Ot],P[Tt]);j.push(nt),ct=ct.concat(nt)}for(let ut=0;ut<p;ut++){const W=ut/p,P=f*Math.cos(W*Math.PI/2),gt=g*Math.sin(W*Math.PI/2)+x;for(let _t=0,Ot=D.length;_t<Ot;_t++){const Tt=H(D[_t],X[_t],gt);ht(Tt.x,Tt.y,-P)}for(let _t=0,Ot=T.length;_t<Ot;_t++){const Tt=T[_t];nt=j[_t];for(let Gt=0,Bt=Tt.length;Gt<Bt;Gt++){const B=H(Tt[Gt],nt[Gt],gt);ht(B.x,B.y,-P)}}}const J=g+x;for(let ut=0;ut<V;ut++){const W=c?H(M[ut],ct[ut],J):M[ut];y?(E.copy(A.normals[0]).multiplyScalar(W.x),w.copy(A.binormals[0]).multiplyScalar(W.y),C.copy(_[0]).add(E).add(w),ht(C.x,C.y,C.z)):ht(W.x,W.y,0)}for(let ut=1;ut<=d;ut++)for(let W=0;W<V;W++){const P=c?H(M[W],ct[W],J):M[W];y?(E.copy(A.normals[ut]).multiplyScalar(P.x),w.copy(A.binormals[ut]).multiplyScalar(P.y),C.copy(_[ut]).add(E).add(w),ht(C.x,C.y,C.z)):ht(P.x,P.y,u/d*ut)}for(let ut=p-1;ut>=0;ut--){const W=ut/p,P=f*Math.cos(W*Math.PI/2),gt=g*Math.sin(W*Math.PI/2)+x;for(let _t=0,Ot=D.length;_t<Ot;_t++){const Tt=H(D[_t],X[_t],gt);ht(Tt.x,Tt.y,u+P)}for(let _t=0,Ot=T.length;_t<Ot;_t++){const Tt=T[_t];nt=j[_t];for(let Gt=0,Bt=Tt.length;Gt<Bt;Gt++){const B=H(Tt[Gt],nt[Gt],gt);y?ht(B.x,B.y+_[d-1].y,_[d-1].x+P):ht(B.x,B.y,u+P)}}}k(),st();function k(){const ut=o.length/3;if(c){let W=0,P=V*W;for(let gt=0;gt<N;gt++){const _t=F[gt];yt(_t[2]+P,_t[1]+P,_t[0]+P)}W=d+p*2,P=V*W;for(let gt=0;gt<N;gt++){const _t=F[gt];yt(_t[0]+P,_t[1]+P,_t[2]+P)}}else{for(let W=0;W<N;W++){const P=F[W];yt(P[2],P[1],P[0])}for(let W=0;W<N;W++){const P=F[W];yt(P[0]+V*d,P[1]+V*d,P[2]+V*d)}}n.addGroup(ut,o.length/3-ut,0)}function st(){const ut=o.length/3;let W=0;K(D,W),W+=D.length;for(let P=0,gt=T.length;P<gt;P++){const _t=T[P];K(_t,W),W+=_t.length}n.addGroup(ut,o.length/3-ut,1)}function K(ut,W){let P=ut.length;for(;--P>=0;){const gt=P;let _t=P-1;_t<0&&(_t=ut.length-1);for(let Ot=0,Tt=d+p*2;Ot<Tt;Ot++){const Gt=V*Ot,Bt=V*(Ot+1),B=W+gt+Gt,L=W+_t+Gt,it=W+_t+Bt,ft=W+gt+Bt;Pt(B,L,it,ft)}}}function ht(ut,W,P){l.push(ut),l.push(W),l.push(P)}function yt(ut,W,P){bt(ut),bt(W),bt(P);const gt=o.length/3,_t=S.generateTopUV(n,o,gt-3,gt-2,gt-1);St(_t[0]),St(_t[1]),St(_t[2])}function Pt(ut,W,P,gt){bt(ut),bt(W),bt(gt),bt(W),bt(P),bt(gt);const _t=o.length/3,Ot=S.generateSideWallUV(n,o,_t-6,_t-3,_t-2,_t-1);St(Ot[0]),St(Ot[1]),St(Ot[3]),St(Ot[1]),St(Ot[2]),St(Ot[3])}function bt(ut){o.push(l[ut*3+0]),o.push(l[ut*3+1]),o.push(l[ut*3+2])}function St(ut){s.push(ut.x),s.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Zu(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new ic[o.type]().fromJSON(o)),new zn(n,t.options)}}const qu={generateTopUV:function(i,t,e,n,o){const s=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],h=t[o*3],d=t[o*3+1];return[new le(s,r),new le(a,l),new le(h,d)]},generateSideWallUV:function(i,t,e,n,o,s){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],h=t[n*3],d=t[n*3+1],u=t[n*3+2],c=t[o*3],f=t[o*3+1],g=t[o*3+2],x=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(a-d)<Math.abs(r-h)?[new le(r,1-l),new le(h,1-u),new le(c,1-g),new le(x,1-m)]:[new le(a,1-l),new le(d,1-u),new le(f,1-g),new le(p,1-m)]}};function Zu(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,o=i.length;n<o;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ji extends Sr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,o=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ji(t.radius,t.detail)}}class qn extends cn{constructor(t=1,e=1,n=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:o};const s=t/2,r=e/2,a=Math.floor(n),l=Math.floor(o),h=a+1,d=l+1,u=t/a,c=e/l,f=[],g=[],x=[],p=[];for(let m=0;m<d;m++){const S=m*c-r;for(let _=0;_<h;_++){const y=_*u-s;g.push(y,-S,0),x.push(0,0,1),p.push(_/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){const _=S+h*m,y=S+h*(m+1),A=S+1+h*(m+1),w=S+1+h*m;f.push(_,y,w),f.push(y,A,w)}this.setIndex(f),this.setAttribute("position",new hn(g,3)),this.setAttribute("normal",new hn(x,3)),this.setAttribute("uv",new hn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.width,t.height,t.widthSegments,t.heightSegments)}}class hi extends cn{constructor(t=new yn([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],o=[],s=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let d=0;d<t.length;d++)h(t[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new hn(o,3)),this.setAttribute("normal",new hn(s,3)),this.setAttribute("uv",new hn(r,2));function h(d){const u=o.length/3,c=d.extractPoints(e);let f=c.shape;const g=c.holes;no.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const S=g[p];no.isClockWise(S)===!0&&(g[p]=S.reverse())}const x=no.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const S=g[p];f=f.concat(S)}for(let p=0,m=f.length;p<m;p++){const S=f[p];o.push(S.x,S.y,0),s.push(0,0,1),r.push(S.x,S.y)}for(let p=0,m=x.length;p<m;p++){const S=x[p],_=S[0]+u,y=S[1]+u,A=S[2]+u;n.push(_,y,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Ju(e,t)}static fromJSON(t,e){const n=[];for(let o=0,s=t.shapes.length;o<s;o++){const r=e[t.shapes[o]];n.push(r)}return new hi(n,t.curveSegments)}}function Ju(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const o=i[e];t.shapes.push(o.uuid)}else t.shapes.push(i.uuid);return t}class Vn extends cn{constructor(t=1,e=32,n=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let h=0;const d=[],u=new Z,c=new Z,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const S=[],_=m/n;let y=0;m===0&&r===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){const w=A/e;u.x=-t*Math.cos(o+w*s)*Math.sin(r+_*a),u.y=t*Math.cos(r+_*a),u.z=t*Math.sin(o+w*s)*Math.sin(r+_*a),g.push(u.x,u.y,u.z),c.copy(u).normalize(),x.push(c.x,c.y,c.z),p.push(w+y,1-_),S.push(h++)}d.push(S)}for(let m=0;m<n;m++)for(let S=0;S<e;S++){const _=d[m][S+1],y=d[m][S],A=d[m+1][S],w=d[m+1][S+1];(m!==0||r>0)&&f.push(_,y,w),(m!==n-1||l<Math.PI)&&f.push(y,A,w)}this.setIndex(f),this.setAttribute("position",new hn(g,3)),this.setAttribute("normal",new hn(x,3)),this.setAttribute("uv",new hn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class _i extends cn{constructor(t=1,e=.4,n=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:o,arc:s},n=Math.floor(n),o=Math.floor(o);const r=[],a=[],l=[],h=[],d=new Z,u=new Z,c=new Z;for(let f=0;f<=n;f++)for(let g=0;g<=o;g++){const x=g/o*s,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),c.subVectors(u,d).normalize(),l.push(c.x,c.y,c.z),h.push(g/o),h.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=o;g++){const x=(o+1)*f+g-1,p=(o+1)*(f-1)+g-1,m=(o+1)*(f-1)+g,S=(o+1)*f+g;r.push(x,p,S),r.push(p,m,S)}this.setIndex(r),this.setAttribute("position",new hn(a,3)),this.setAttribute("normal",new hn(l,3)),this.setAttribute("uv",new hn(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class vt extends cs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new an(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new an(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=w0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ku extends cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ju extends cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const hl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Qu{constructor(t,e,n){const o=this;let s=!1,r=0,a=0,l;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,s===!1&&o.onStart!==void 0&&o.onStart(d,r,a),s=!0},this.itemEnd=function(d){r++,o.onProgress!==void 0&&o.onProgress(d,r,a),r===a&&(s=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(d){o.onError!==void 0&&o.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return h.push(d,u),this},this.removeHandler=function(d){const u=h.indexOf(d);return u!==-1&&h.splice(u,2),this},this.getHandler=function(d){for(let u=0,c=h.length;u<c;u+=2){const f=h[u],g=h[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}}const th=new Qu;class Ac{constructor(t){this.manager=t!==void 0?t:th,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(o,s){n.load(t,o,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ac.DEFAULT_MATERIAL_NAME="__DEFAULT";class eh extends Ac{constructor(t){super(t)}load(t,e,n,o){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=hl.get(t);if(r!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0),r;const a=ws("img");function l(){d(),hl.add(t,this),e&&e(this),s.manager.itemEnd(t)}function h(u){d(),o&&o(u),s.manager.itemError(t),s.manager.itemEnd(t)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class nh extends Ac{constructor(t){super(t)}load(t,e,n,o){const s=new Zn,r=new eh(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,o),s}}class Cc extends Bn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new an(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ih extends Cc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new an(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Qr=new wn,fl=new Z,pl=new Z;class k0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new wn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sc,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new En(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;fl.setFromMatrixPosition(t.matrixWorld),e.position.copy(fl),pl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pl),e.updateMatrixWorld(),Qr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ml=new wn,_s=new Z,ta=new Z;class oh extends k0{constructor(){super(new ci(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new En(2,1,1,1),new En(0,1,1,1),new En(3,1,1,1),new En(1,1,1,1),new En(3,0,1,1),new En(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,o=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),_s.setFromMatrixPosition(t.matrixWorld),n.position.copy(_s),ta.copy(n.position),ta.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ta),n.updateMatrixWorld(),o.makeTranslation(-_s.x,-_s.y,-_s.z),ml.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ml)}}class bi extends Cc{constructor(t,e,n=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=o,this.shadow=new oh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class V0 extends I0{constructor(t=-1,e=1,n=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=o+e,l=o-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,r=s+h*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class sh extends k0{constructor(){super(new V0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rh extends Cc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.shadow=new sh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ah extends ci{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const gl=new wn;class ch{constructor(t,e,n=0,o=1/0){this.ray=new _c(t,e),this.near=n,this.far=o,this.camera=null,this.layers=new Mc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gl),this}intersectObject(t,e=!0,n=[]){return rc(t,this,n,e),n.sort(xl),n}intersectObjects(t,e=!0,n=[]){for(let o=0,s=t.length;o<s;o++)rc(t[o],this,n,e);return n.sort(xl),n}}function xl(i,t){return i.distance-t.distance}function rc(i,t,e,n){let o=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(o=!1),o===!0&&n===!0){const s=i.children;for(let r=0,a=s.length;r<a;r++)rc(s[r],t,e,!0)}}function _l(i,t,e,n){const o=lh(n);switch(e){case x0:return i*t;case M0:return i*t;case v0:return i*t*2;case fc:return i*t/o.components*o.byteLength;case pc:return i*t/o.components*o.byteLength;case y0:return i*t*2/o.components*o.byteLength;case mc:return i*t*2/o.components*o.byteLength;case _0:return i*t*3/o.components*o.byteLength;case wi:return i*t*4/o.components*o.byteLength;case gc:return i*t*4/o.components*o.byteLength;case lr:case dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ur:case hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:case Da:return Math.max(i,16)*Math.max(t,8)/4;case Pa:case La:return Math.max(i,8)*Math.max(t,8)/2;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Va:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fr:case Ka:case ja:return Math.ceil(i/4)*Math.ceil(t/4)*16;case S0:case Qa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case tc:case ec:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lh(i){switch(i){case Hi:case p0:return{byteLength:1,components:1};case Ss:case m0:case As:return{byteLength:2,components:1};case uc:case hc:return{byteLength:2,components:4};case So:case dc:case Ci:return{byteLength:4,components:1};case g0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function W0(){let i=null,t=!1,e=null,n=null;function o(s,r){e(s,r),n=i.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(o),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function dh(i){const t=new WeakMap;function e(a,l){const h=a.array,d=a.usage,u=h.byteLength,c=i.createBuffer();i.bindBuffer(l,c),i.bufferData(l,h,d),a.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:c,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,h){const d=l.array,u=l.updateRanges;if(i.bindBuffer(h,a),u.length===0)i.bufferSubData(h,0,d);else{u.sort((f,g)=>f.start-g.start);let c=0;for(let f=1;f<u.length;f++){const g=u[c],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++c,u[c]=x)}u.length=c+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];i.bufferSubData(h,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:o,remove:s,update:r}}var uh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hh=`#ifdef USE_ALPHAHASH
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
#endif`,fh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ph=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xh=`#ifdef USE_AOMAP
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
#endif`,_h=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mh=`#ifdef USE_BATCHING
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
#endif`,vh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bh=`#ifdef USE_IRIDESCENCE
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
#endif`,Th=`#ifdef USE_BUMPMAP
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
#endif`,Eh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ah=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ch=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ph=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ih=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Uh=`#define PI 3.141592653589793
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
} // validated`,Fh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nh=`vec3 transformedNormal = objectNormal;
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
#endif`,Oh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hh="gl_FragColor = linearToOutputTexel( gl_FragColor );",kh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vh=`#ifdef USE_ENVMAP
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
#endif`,Wh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xh=`#ifdef USE_ENVMAP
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
#endif`,Yh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$h=`#ifdef USE_ENVMAP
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
#endif`,qh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jh=`#ifdef USE_GRADIENTMAP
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
}`,Qh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nf=`uniform bool receiveShadow;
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
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,sf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,af=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lf=`PhysicalMaterial material;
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
#endif`,df=`struct PhysicalMaterial {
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
}`,uf=`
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
#endif`,hf=`#if defined( RE_IndirectDiffuse )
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
#endif`,ff=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_f=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yf=`#if defined( USE_POINTS_UV )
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
#endif`,Sf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ef=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`#ifdef USE_MORPHTARGETS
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
#endif`,Cf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Uf=`#ifdef USE_NORMALMAP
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
#endif`,Ff=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Of=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jf=`float getShadowMask() {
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
}`,Kf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jf=`#ifdef USE_SKINNING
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
#endif`,Qf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tp=`#ifdef USE_SKINNING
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
#endif`,ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,op=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hp=`uniform sampler2D t2D;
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`#include <common>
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
}`,_p=`#if DEPTH_PACKING == 3200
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
}`,Mp=`#define DISTANCE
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
}`,vp=`#define DISTANCE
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
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`uniform float scale;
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
}`,bp=`uniform vec3 diffuse;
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
}`,Tp=`#include <common>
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Ap=`#define LAMBERT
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
}`,Cp=`#define LAMBERT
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
}`,Rp=`#define MATCAP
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
}`,Pp=`#define MATCAP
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
}`,Ip=`#define NORMAL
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
}`,Lp=`#define NORMAL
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
}`,Dp=`#define PHONG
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
}`,Up=`#define PHONG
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
}`,Fp=`#define STANDARD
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
}`,Np=`#define STANDARD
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
}`,Op=`#define TOON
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
}`,zp=`#define TOON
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
}`,Bp=`uniform float size;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Hp=`#include <common>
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
}`,kp=`uniform vec3 color;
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
}`,Vp=`uniform float rotation;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,dn={alphahash_fragment:uh,alphahash_pars_fragment:hh,alphamap_fragment:fh,alphamap_pars_fragment:ph,alphatest_fragment:mh,alphatest_pars_fragment:gh,aomap_fragment:xh,aomap_pars_fragment:_h,batching_pars_vertex:Mh,batching_vertex:vh,begin_vertex:yh,beginnormal_vertex:Sh,bsdfs:wh,iridescence_fragment:bh,bumpmap_pars_fragment:Th,clipping_planes_fragment:Eh,clipping_planes_pars_fragment:Ah,clipping_planes_pars_vertex:Ch,clipping_planes_vertex:Rh,color_fragment:Ph,color_pars_fragment:Ih,color_pars_vertex:Lh,color_vertex:Dh,common:Uh,cube_uv_reflection_fragment:Fh,defaultnormal_vertex:Nh,displacementmap_pars_vertex:Oh,displacementmap_vertex:zh,emissivemap_fragment:Bh,emissivemap_pars_fragment:Gh,colorspace_fragment:Hh,colorspace_pars_fragment:kh,envmap_fragment:Vh,envmap_common_pars_fragment:Wh,envmap_pars_fragment:Xh,envmap_pars_vertex:Yh,envmap_physical_pars_fragment:of,envmap_vertex:$h,fog_vertex:qh,fog_pars_vertex:Zh,fog_fragment:Jh,fog_pars_fragment:Kh,gradientmap_pars_fragment:jh,lightmap_pars_fragment:Qh,lights_lambert_fragment:tf,lights_lambert_pars_fragment:ef,lights_pars_begin:nf,lights_toon_fragment:sf,lights_toon_pars_fragment:rf,lights_phong_fragment:af,lights_phong_pars_fragment:cf,lights_physical_fragment:lf,lights_physical_pars_fragment:df,lights_fragment_begin:uf,lights_fragment_maps:hf,lights_fragment_end:ff,logdepthbuf_fragment:pf,logdepthbuf_pars_fragment:mf,logdepthbuf_pars_vertex:gf,logdepthbuf_vertex:xf,map_fragment:_f,map_pars_fragment:Mf,map_particle_fragment:vf,map_particle_pars_fragment:yf,metalnessmap_fragment:Sf,metalnessmap_pars_fragment:wf,morphinstance_vertex:bf,morphcolor_vertex:Tf,morphnormal_vertex:Ef,morphtarget_pars_vertex:Af,morphtarget_vertex:Cf,normal_fragment_begin:Rf,normal_fragment_maps:Pf,normal_pars_fragment:If,normal_pars_vertex:Lf,normal_vertex:Df,normalmap_pars_fragment:Uf,clearcoat_normal_fragment_begin:Ff,clearcoat_normal_fragment_maps:Nf,clearcoat_pars_fragment:Of,iridescence_pars_fragment:zf,opaque_fragment:Bf,packing:Gf,premultiplied_alpha_fragment:Hf,project_vertex:kf,dithering_fragment:Vf,dithering_pars_fragment:Wf,roughnessmap_fragment:Xf,roughnessmap_pars_fragment:Yf,shadowmap_pars_fragment:$f,shadowmap_pars_vertex:qf,shadowmap_vertex:Zf,shadowmask_pars_fragment:Jf,skinbase_vertex:Kf,skinning_pars_vertex:jf,skinning_vertex:Qf,skinnormal_vertex:tp,specularmap_fragment:ep,specularmap_pars_fragment:np,tonemapping_fragment:ip,tonemapping_pars_fragment:op,transmission_fragment:sp,transmission_pars_fragment:rp,uv_pars_fragment:ap,uv_pars_vertex:cp,uv_vertex:lp,worldpos_vertex:dp,background_vert:up,background_frag:hp,backgroundCube_vert:fp,backgroundCube_frag:pp,cube_vert:mp,cube_frag:gp,depth_vert:xp,depth_frag:_p,distanceRGBA_vert:Mp,distanceRGBA_frag:vp,equirect_vert:yp,equirect_frag:Sp,linedashed_vert:wp,linedashed_frag:bp,meshbasic_vert:Tp,meshbasic_frag:Ep,meshlambert_vert:Ap,meshlambert_frag:Cp,meshmatcap_vert:Rp,meshmatcap_frag:Pp,meshnormal_vert:Ip,meshnormal_frag:Lp,meshphong_vert:Dp,meshphong_frag:Up,meshphysical_vert:Fp,meshphysical_frag:Np,meshtoon_vert:Op,meshtoon_frag:zp,points_vert:Bp,points_frag:Gp,shadow_vert:Hp,shadow_frag:kp,sprite_vert:Vp,sprite_frag:Wp},xe={common:{diffuse:{value:new an(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new sn}},envmap:{envMap:{value:null},envMapRotation:{value:new sn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new sn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new sn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new sn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new sn},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new sn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new sn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new sn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new sn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new an(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new an(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0},uvTransform:{value:new sn}},sprite:{diffuse:{value:new an(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}}},Ei={basic:{uniforms:jn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:dn.meshbasic_vert,fragmentShader:dn.meshbasic_frag},lambert:{uniforms:jn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new an(0)}}]),vertexShader:dn.meshlambert_vert,fragmentShader:dn.meshlambert_frag},phong:{uniforms:jn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new an(0)},specular:{value:new an(1118481)},shininess:{value:30}}]),vertexShader:dn.meshphong_vert,fragmentShader:dn.meshphong_frag},standard:{uniforms:jn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new an(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dn.meshphysical_vert,fragmentShader:dn.meshphysical_frag},toon:{uniforms:jn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new an(0)}}]),vertexShader:dn.meshtoon_vert,fragmentShader:dn.meshtoon_frag},matcap:{uniforms:jn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:dn.meshmatcap_vert,fragmentShader:dn.meshmatcap_frag},points:{uniforms:jn([xe.points,xe.fog]),vertexShader:dn.points_vert,fragmentShader:dn.points_frag},dashed:{uniforms:jn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dn.linedashed_vert,fragmentShader:dn.linedashed_frag},depth:{uniforms:jn([xe.common,xe.displacementmap]),vertexShader:dn.depth_vert,fragmentShader:dn.depth_frag},normal:{uniforms:jn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:dn.meshnormal_vert,fragmentShader:dn.meshnormal_frag},sprite:{uniforms:jn([xe.sprite,xe.fog]),vertexShader:dn.sprite_vert,fragmentShader:dn.sprite_frag},background:{uniforms:{uvTransform:{value:new sn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dn.background_vert,fragmentShader:dn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new sn}},vertexShader:dn.backgroundCube_vert,fragmentShader:dn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dn.cube_vert,fragmentShader:dn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dn.equirect_vert,fragmentShader:dn.equirect_frag},distanceRGBA:{uniforms:jn([xe.common,xe.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dn.distanceRGBA_vert,fragmentShader:dn.distanceRGBA_frag},shadow:{uniforms:jn([xe.lights,xe.fog,{color:{value:new an(0)},opacity:{value:1}}]),vertexShader:dn.shadow_vert,fragmentShader:dn.shadow_frag}};Ei.physical={uniforms:jn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new sn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new sn},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new sn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new sn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new sn},sheen:{value:0},sheenColor:{value:new an(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new sn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new sn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new sn},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new sn},attenuationDistance:{value:0},attenuationColor:{value:new an(0)},specularColor:{value:new an(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new sn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new sn},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new sn}}]),vertexShader:dn.meshphysical_vert,fragmentShader:dn.meshphysical_frag};const ir={r:0,b:0,g:0},lo=new Pi,Xp=new wn;function Yp(i,t,e,n,o,s,r){const a=new an(0);let l=s===!0?0:1,h,d,u=null,c=0,f=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function x(_){let y=!1;const A=g(_);A===null?m(a,l):A&&A.isColor&&(m(A,1),y=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(_,y){const A=g(y);A&&(A.isCubeTexture||A.mapping===yr)?(d===void 0&&(d=new O(new pe(1,1,1),new ki({name:"BackgroundCubeMaterial",uniforms:ns(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(d)),lo.copy(y.backgroundRotation),lo.x*=-1,lo.y*=-1,lo.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(lo.y*=-1,lo.z*=-1),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Xp.makeRotationFromEuler(lo)),d.material.toneMapped=xn.getTransfer(A.colorSpace)!==bn,(u!==A||c!==A.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,u=A,c=A.version,f=i.toneMapping),d.layers.enableAll(),_.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(h===void 0&&(h=new O(new qn(2,2),new ki({name:"BackgroundMaterial",uniforms:ns(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:io,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(h)),h.material.uniforms.t2D.value=A,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=xn.getTransfer(A.colorSpace)!==bn,A.matrixAutoUpdate===!0&&A.updateMatrix(),h.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||c!==A.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,c=A.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null))}function m(_,y){_.getRGB(ir,P0(i)),n.buffers.color.setClear(ir.r,ir.g,ir.b,y,r)}function S(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:x,addToRenderList:p,dispose:S}}function $p(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},o=c(null);let s=o,r=!1;function a(M,T,R,F,D){let H=!1;const V=u(F,R,T);s!==V&&(s=V,h(s.object)),H=f(M,F,R,D),H&&g(M,F,R,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,y(M,T,R,F),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function h(M){return i.bindVertexArray(M)}function d(M){return i.deleteVertexArray(M)}function u(M,T,R){const F=R.wireframe===!0;let D=n[M.id];D===void 0&&(D={},n[M.id]=D);let H=D[T.id];H===void 0&&(H={},D[T.id]=H);let V=H[F];return V===void 0&&(V=c(l()),H[F]=V),V}function c(M){const T=[],R=[],F=[];for(let D=0;D<e;D++)T[D]=0,R[D]=0,F[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:R,attributeDivisors:F,object:M,attributes:{},index:null}}function f(M,T,R,F){const D=s.attributes,H=T.attributes;let V=0;const N=R.getAttributes();for(const z in N)if(N[z].location>=0){const j=D[z];let nt=H[z];if(nt===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor)),j===void 0||j.attribute!==nt||nt&&j.data!==nt.data)return!0;V++}return s.attributesNum!==V||s.index!==F}function g(M,T,R,F){const D={},H=T.attributes;let V=0;const N=R.getAttributes();for(const z in N)if(N[z].location>=0){let j=H[z];j===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(j=M.instanceColor));const nt={};nt.attribute=j,j&&j.data&&(nt.data=j.data),D[z]=nt,V++}s.attributes=D,s.attributesNum=V,s.index=F}function x(){const M=s.newAttributes;for(let T=0,R=M.length;T<R;T++)M[T]=0}function p(M){m(M,0)}function m(M,T){const R=s.newAttributes,F=s.enabledAttributes,D=s.attributeDivisors;R[M]=1,F[M]===0&&(i.enableVertexAttribArray(M),F[M]=1),D[M]!==T&&(i.vertexAttribDivisor(M,T),D[M]=T)}function S(){const M=s.newAttributes,T=s.enabledAttributes;for(let R=0,F=T.length;R<F;R++)T[R]!==M[R]&&(i.disableVertexAttribArray(R),T[R]=0)}function _(M,T,R,F,D,H,V){V===!0?i.vertexAttribIPointer(M,T,R,D,H):i.vertexAttribPointer(M,T,R,F,D,H)}function y(M,T,R,F){x();const D=F.attributes,H=R.getAttributes(),V=T.defaultAttributeValues;for(const N in H){const z=H[N];if(z.location>=0){let X=D[N];if(X===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(X=M.instanceColor)),X!==void 0){const j=X.normalized,nt=X.itemSize,ct=t.get(X);if(ct===void 0)continue;const J=ct.buffer,k=ct.type,st=ct.bytesPerElement,K=k===i.INT||k===i.UNSIGNED_INT||X.gpuType===dc;if(X.isInterleavedBufferAttribute){const ht=X.data,yt=ht.stride,Pt=X.offset;if(ht.isInstancedInterleavedBuffer){for(let bt=0;bt<z.locationSize;bt++)m(z.location+bt,ht.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let bt=0;bt<z.locationSize;bt++)p(z.location+bt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let bt=0;bt<z.locationSize;bt++)_(z.location+bt,nt/z.locationSize,k,j,yt*st,(Pt+nt/z.locationSize*bt)*st,K)}else{if(X.isInstancedBufferAttribute){for(let ht=0;ht<z.locationSize;ht++)m(z.location+ht,X.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ht=0;ht<z.locationSize;ht++)p(z.location+ht);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ht=0;ht<z.locationSize;ht++)_(z.location+ht,nt/z.locationSize,k,j,nt*st,nt/z.locationSize*ht*st,K)}}else if(V!==void 0){const j=V[N];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(z.location,j);break;case 3:i.vertexAttrib3fv(z.location,j);break;case 4:i.vertexAttrib4fv(z.location,j);break;default:i.vertexAttrib1fv(z.location,j)}}}}S()}function A(){C();for(const M in n){const T=n[M];for(const R in T){const F=T[R];for(const D in F)d(F[D].object),delete F[D];delete T[R]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;const T=n[M.id];for(const R in T){const F=T[R];for(const D in F)d(F[D].object),delete F[D];delete T[R]}delete n[M.id]}function E(M){for(const T in n){const R=n[T];if(R[M.id]===void 0)continue;const F=R[M.id];for(const D in F)d(F[D].object),delete F[D];delete R[M.id]}}function C(){b(),r=!0,s!==o&&(s=o,h(s.object))}function b(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:p,disableUnusedAttributes:S}}function qp(i,t,e){let n;function o(h){n=h}function s(h,d){i.drawArrays(n,h,d),e.update(d,n,1)}function r(h,d,u){u!==0&&(i.drawArraysInstanced(n,h,d,u),e.update(d,n,u))}function a(h,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,d,0,u);let f=0;for(let g=0;g<u;g++)f+=d[g];e.update(f,n,1)}function l(h,d,u,c){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)r(h[g],d[g],c[g]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,d,0,c,0,u);let g=0;for(let x=0;x<u;x++)g+=d[x]*c[x];e.update(g,n,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Zp(i,t,e,n){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");o=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(E){return!(E!==wi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const C=E===As&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Hi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ci&&!C)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const d=l(h);d!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);const u=e.logarithmicDepthBuffer===!0,c=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:c,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:A,maxSamples:w}}function Jp(i){const t=this;let e=null,n=0,o=!1,s=!1;const r=new mo,a=new sn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,c){const f=u.length!==0||c||n!==0||o;return o=c,n=u.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,c){e=d(u,c,0)},this.setState=function(u,c,f){const g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!o||g===null||g.length===0||s&&!p)s?d(null):h();else{const S=s?0:n,_=S*4;let y=m.clippingState||null;l.value=y,y=d(g,c,_,f);for(let A=0;A!==_;++A)y[A]=e[A];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,c,f,g){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const m=f+x*4,S=c.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,y=f;_!==x;++_,y+=4)r.copy(u[_]).applyMatrix4(S,a),r.normal.toArray(p,y),p[y+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Kp(i){let t=new WeakMap;function e(r,a){return a===Aa?r.mapping=Ko:a===Ca&&(r.mapping=jo),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Aa||a===Ca)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const h=new cu(l.height);return h.fromEquirectangularTexture(i,r),t.set(r,h),r.addEventListener("dispose",o),e(h.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Yo=4,Ml=[.125,.215,.35,.446,.526,.582],Mo=20,ea=new V0,vl=new an;let na=null,ia=0,oa=0,sa=!1;const go=(1+Math.sqrt(5))/2,Bo=1/go,yl=[new Z(-go,Bo,0),new Z(go,Bo,0),new Z(-Bo,0,go),new Z(Bo,0,go),new Z(0,go,-Bo),new Z(0,go,Bo),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],jp=new Z;class Sl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,o=100,s={}){const{size:r=256,position:a=jp}=s;na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,o,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(na,ia,oa),this._renderer.xr.enabled=sa,t.scissorTest=!1,or(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ko||t.mapping===jo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ai,minFilter:Ai,generateMipmaps:!1,type:As,format:wi,colorSpace:es,depthBuffer:!1},o=wl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wl(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qp(s)),this._blurMaterial=tm(s,t,e)}return o}_compileMaterial(t){const e=new O(this._lodPlanes[0],t);this._renderer.compile(e,ea)}_sceneToCubeUV(t,e,n,o,s){const l=new ci(90,1,e,n),h=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,c=u.autoClear,f=u.toneMapping;u.getClearColor(vl),u.toneMapping=to,u.autoClear=!1;const g=new vc({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),x=new O(new pe,g);let p=!1;const m=t.background;m?m.isColor&&(g.color.copy(m),t.background=null,p=!0):(g.color.copy(vl),p=!0);for(let S=0;S<6;S++){const _=S%3;_===0?(l.up.set(0,h[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[S],s.y,s.z)):_===1?(l.up.set(0,0,h[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[S],s.z)):(l.up.set(0,h[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[S]));const y=this._cubeSize;or(o,_*y,S>2?y:0,y,y),u.setRenderTarget(o),p&&u.render(x,l),u.render(t,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=c,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,o=t.mapping===Ko||t.mapping===jo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bl());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new O(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;or(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,ea)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=yl[(o-s-1)%yl.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,o,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,o,"latitudinal",s),this._halfBlur(r,t,n,n,o,"longitudinal",s)}_halfBlur(t,e,n,o,s,r,a){const l=this._renderer,h=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new O(this._lodPlanes[o],h),c=h.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Mo-1),x=s/g,p=isFinite(s)?1+Math.floor(d*x):Mo;p>Mo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Mo}`);const m=[];let S=0;for(let E=0;E<Mo;++E){const C=E/x,b=Math.exp(-C*C/2);m.push(b),E===0?S+=b:E<p&&(S+=2*b)}for(let E=0;E<m.length;E++)m[E]=m[E]/S;c.envMap.value=t.texture,c.samples.value=p,c.weights.value=m,c.latitudinal.value=r==="latitudinal",a&&(c.poleAxis.value=a);const{_lodMax:_}=this;c.dTheta.value=g,c.mipInt.value=_-n;const y=this._sizeLods[o],A=3*y*(o>_-Yo?o-_+Yo:0),w=4*(this._cubeSize-y);or(e,A,w,3*y,2*y),l.setRenderTarget(e),l.render(u,ea)}}function Qp(i){const t=[],e=[],n=[];let o=i;const s=i-Yo+1+Ml.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);e.push(a);let l=1/a;r>i-Yo?l=Ml[r-i+Yo-1]:r===0&&(l=0),n.push(l);const h=1/(a-2),d=-h,u=1+h,c=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,g=6,x=3,p=2,m=1,S=new Float32Array(x*g*f),_=new Float32Array(p*g*f),y=new Float32Array(m*g*f);for(let w=0;w<f;w++){const E=w%3*2/3-1,C=w>2?0:-1,b=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];S.set(b,x*g*w),_.set(c,p*g*w);const M=[w,w,w,w,w,w];y.set(M,m*g*w)}const A=new cn;A.setAttribute("position",new Be(S,x)),A.setAttribute("uv",new Be(_,p)),A.setAttribute("faceIndex",new Be(y,m)),t.push(A),o>Yo&&o--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function wl(i,t,e){const n=new wo(i,t,e);return n.texture.mapping=yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function or(i,t,e,n,o){i.viewport.set(t,e,n,o),i.scissor.set(t,e,n,o)}function tm(i,t,e){const n=new Float32Array(Mo),o=new Z(0,1,0);return new ki({name:"SphericalGaussianBlur",defines:{n:Mo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function bl(){return new ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Tl(){return new ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Rc(){return`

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
	`}function em(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,h=l===Aa||l===Ca,d=l===Ko||l===jo;if(h||d){let u=t.get(a);const c=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==c)return e===null&&(e=new Sl(i)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return h&&f&&f.height>0||d&&f&&o(f)?(e===null&&(e=new Sl(i)),u=h?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function o(a){let l=0;const h=6;for(let d=0;d<h;d++)a[d]!==void 0&&l++;return l===h}function s(a){const l=a.target;l.removeEventListener("dispose",s);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function nm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let o;switch(n){case"WEBGL_depth_texture":o=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=i.getExtension(n)}return t[n]=o,o}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const o=e(n);return o===null&&po("THREE.WebGLRenderer: "+n+" extension not supported."),o}}}function im(i,t,e,n){const o={},s=new WeakMap;function r(u){const c=u.target;c.index!==null&&t.remove(c.index);for(const g in c.attributes)t.remove(c.attributes[g]);c.removeEventListener("dispose",r),delete o[c.id];const f=s.get(c);f&&(t.remove(f),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function a(u,c){return o[c.id]===!0||(c.addEventListener("dispose",r),o[c.id]=!0,e.memory.geometries++),c}function l(u){const c=u.attributes;for(const f in c)t.update(c[f],i.ARRAY_BUFFER)}function h(u){const c=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const S=f.array;x=f.version;for(let _=0,y=S.length;_<y;_+=3){const A=S[_+0],w=S[_+1],E=S[_+2];c.push(A,w,w,E,E,A)}}else if(g!==void 0){const S=g.array;x=g.version;for(let _=0,y=S.length/3-1;_<y;_+=3){const A=_+0,w=_+1,E=_+2;c.push(A,w,w,E,E,A)}}else return;const p=new(T0(c)?R0:C0)(c,1);p.version=x;const m=s.get(u);m&&t.remove(m),s.set(u,p)}function d(u){const c=s.get(u);if(c){const f=u.index;f!==null&&c.version<f.version&&h(u)}else h(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:d}}function om(i,t,e){let n;function o(c){n=c}let s,r;function a(c){s=c.type,r=c.bytesPerElement}function l(c,f){i.drawElements(n,f,s,c*r),e.update(f,n,1)}function h(c,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,c*r,g),e.update(f,n,g))}function d(c,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,c,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function u(c,f,g,x){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)h(c[m]/r,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,c,0,x,0,g);let m=0;for(let S=0;S<g;S++)m+=f[S]*x[S];e.update(m,n,1)}}this.setMode=o,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function sm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:n}}function rm(i,t,e){const n=new WeakMap,o=new En;function s(r,a,l){const h=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0;let c=n.get(a);if(c===void 0||c.count!==u){let M=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var f=M;c!==void 0&&c.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),x===!0&&(y=2),p===!0&&(y=3);let A=a.attributes.position.count*y,w=1;A>t.maxTextureSize&&(w=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const E=new Float32Array(A*w*4*u),C=new E0(E,A,w,u);C.type=Ci,C.needsUpdate=!0;const b=y*4;for(let T=0;T<u;T++){const R=m[T],F=S[T],D=_[T],H=A*w*4*T;for(let V=0;V<R.count;V++){const N=V*b;g===!0&&(o.fromBufferAttribute(R,V),E[H+N+0]=o.x,E[H+N+1]=o.y,E[H+N+2]=o.z,E[H+N+3]=0),x===!0&&(o.fromBufferAttribute(F,V),E[H+N+4]=o.x,E[H+N+5]=o.y,E[H+N+6]=o.z,E[H+N+7]=0),p===!0&&(o.fromBufferAttribute(D,V),E[H+N+8]=o.x,E[H+N+9]=o.y,E[H+N+10]=o.z,E[H+N+11]=D.itemSize===4?o.w:1)}}c={count:u,texture:C,size:new le(A,w)},n.set(a,c),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<h.length;p++)g+=h[p];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:s}}function am(i,t,e,n){let o=new WeakMap;function s(l){const h=n.render.frame,d=l.geometry,u=t.get(l,d);if(o.get(u)!==h&&(t.update(u),o.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),o.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),o.set(l,h))),l.isSkinnedMesh){const c=l.skeleton;o.get(c)!==h&&(c.update(),o.set(c,h))}return u}function r(){o=new WeakMap}function a(l){const h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:s,dispose:r}}const X0=new Zn,El=new U0(1,1),Y0=new E0,$0=new Xd,q0=new L0,Al=[],Cl=[],Rl=new Float32Array(16),Pl=new Float32Array(9),Il=new Float32Array(4);function ls(i,t,e){const n=i[0];if(n<=0||n>0)return i;const o=t*e;let s=Al[o];if(s===void 0&&(s=new Float32Array(o),Al[o]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(s,a)}return s}function Wn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function br(i,t){let e=Cl[t];e===void 0&&(e=new Int32Array(t),Cl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function cm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;i.uniform2fv(this.addr,t),Xn(e,t)}}function dm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Wn(e,t))return;i.uniform3fv(this.addr,t),Xn(e,t)}}function um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;i.uniform4fv(this.addr,t),Xn(e,t)}}function hm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Wn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xn(e,t)}else{if(Wn(e,n))return;Il.set(n),i.uniformMatrix2fv(this.addr,!1,Il),Xn(e,n)}}function fm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Wn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xn(e,t)}else{if(Wn(e,n))return;Pl.set(n),i.uniformMatrix3fv(this.addr,!1,Pl),Xn(e,n)}}function pm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Wn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xn(e,t)}else{if(Wn(e,n))return;Rl.set(n),i.uniformMatrix4fv(this.addr,!1,Rl),Xn(e,n)}}function mm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;i.uniform2iv(this.addr,t),Xn(e,t)}}function xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Wn(e,t))return;i.uniform3iv(this.addr,t),Xn(e,t)}}function _m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;i.uniform4iv(this.addr,t),Xn(e,t)}}function Mm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;i.uniform2uiv(this.addr,t),Xn(e,t)}}function ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Wn(e,t))return;i.uniform3uiv(this.addr,t),Xn(e,t)}}function Sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;i.uniform4uiv(this.addr,t),Xn(e,t)}}function wm(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o);let s;this.type===i.SAMPLER_2D_SHADOW?(El.compareFunction=b0,s=El):s=X0,e.setTexture2D(t||s,o)}function bm(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture3D(t||$0,o)}function Tm(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTextureCube(t||q0,o)}function Em(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture2DArray(t||Y0,o)}function Am(i){switch(i){case 5126:return cm;case 35664:return lm;case 35665:return dm;case 35666:return um;case 35674:return hm;case 35675:return fm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return xm;case 35669:case 35673:return _m;case 5125:return Mm;case 36294:return vm;case 36295:return ym;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return Em}}function Cm(i,t){i.uniform1fv(this.addr,t)}function Rm(i,t){const e=ls(t,this.size,2);i.uniform2fv(this.addr,e)}function Pm(i,t){const e=ls(t,this.size,3);i.uniform3fv(this.addr,e)}function Im(i,t){const e=ls(t,this.size,4);i.uniform4fv(this.addr,e)}function Lm(i,t){const e=ls(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dm(i,t){const e=ls(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Um(i,t){const e=ls(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Fm(i,t){i.uniform1iv(this.addr,t)}function Nm(i,t){i.uniform2iv(this.addr,t)}function Om(i,t){i.uniform3iv(this.addr,t)}function zm(i,t){i.uniform4iv(this.addr,t)}function Bm(i,t){i.uniform1uiv(this.addr,t)}function Gm(i,t){i.uniform2uiv(this.addr,t)}function Hm(i,t){i.uniform3uiv(this.addr,t)}function km(i,t){i.uniform4uiv(this.addr,t)}function Vm(i,t,e){const n=this.cache,o=t.length,s=br(e,o);Wn(n,s)||(i.uniform1iv(this.addr,s),Xn(n,s));for(let r=0;r!==o;++r)e.setTexture2D(t[r]||X0,s[r])}function Wm(i,t,e){const n=this.cache,o=t.length,s=br(e,o);Wn(n,s)||(i.uniform1iv(this.addr,s),Xn(n,s));for(let r=0;r!==o;++r)e.setTexture3D(t[r]||$0,s[r])}function Xm(i,t,e){const n=this.cache,o=t.length,s=br(e,o);Wn(n,s)||(i.uniform1iv(this.addr,s),Xn(n,s));for(let r=0;r!==o;++r)e.setTextureCube(t[r]||q0,s[r])}function Ym(i,t,e){const n=this.cache,o=t.length,s=br(e,o);Wn(n,s)||(i.uniform1iv(this.addr,s),Xn(n,s));for(let r=0;r!==o;++r)e.setTexture2DArray(t[r]||Y0,s[r])}function $m(i){switch(i){case 5126:return Cm;case 35664:return Rm;case 35665:return Pm;case 35666:return Im;case 35674:return Lm;case 35675:return Dm;case 35676:return Um;case 5124:case 35670:return Fm;case 35667:case 35671:return Nm;case 35668:case 35672:return Om;case 35669:case 35673:return zm;case 5125:return Bm;case 36294:return Gm;case 36295:return Hm;case 36296:return km;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return Ym}}class qm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Am(e.type)}}class Zm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$m(e.type)}}class Jm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(t,e[a.id],n)}}}const ra=/(\w+)(\])?(\[|\.)?/g;function Ll(i,t){i.seq.push(t),i.map[t.id]=t}function Km(i,t,e){const n=i.name,o=n.length;for(ra.lastIndex=0;;){const s=ra.exec(n),r=ra.lastIndex;let a=s[1];const l=s[2]==="]",h=s[3];if(l&&(a=a|0),h===void 0||h==="["&&r+2===o){Ll(e,h===void 0?new qm(a,i,t):new Zm(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Jm(a),Ll(e,u)),e=u}}}class mr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const s=t.getActiveUniform(e,o),r=t.getUniformLocation(e,s.name);Km(s,r,this)}}setValue(t,e,n,o){const s=this.map[e];s!==void 0&&s.setValue(t,n,o)}setOptional(t,e,n){const o=e[n];o!==void 0&&this.setValue(t,n,o)}static upload(t,e,n,o){for(let s=0,r=e.length;s!==r;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,o)}}static seqWithValue(t,e){const n=[];for(let o=0,s=t.length;o!==s;++o){const r=t[o];r.id in e&&n.push(r)}return n}}function Dl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const jm=37297;let Qm=0;function t1(i,t){const e=i.split(`
`),n=[],o=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=o;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Ul=new sn;function e1(i){xn._getMatrix(Ul,xn.workingColorSpace,i);const t=`mat3( ${Ul.elements.map(e=>e.toFixed(4))} )`;switch(xn.getTransfer(i)){case gr:return[t,"LinearTransferOETF"];case bn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=i.getShaderInfoLog(t).trim();if(n&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+o+`

`+t1(i.getShaderSource(t),r)}else return o}function n1(i,t){const e=e1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function i1(i,t){let e;switch(t){case _d:e="Linear";break;case Md:e="Reinhard";break;case vd:e="Cineon";break;case h0:e="ACESFilmic";break;case Sd:e="AgX";break;case wd:e="Neutral";break;case yd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const sr=new Z;function o1(){xn.getLuminanceCoefficients(sr);const i=sr.x.toFixed(4),t=sr.y.toFixed(4),e=sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ms).join(`
`)}function r1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function a1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let o=0;o<n;o++){const s=i.getActiveAttrib(t,o),r=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Ms(i){return i!==""}function Nl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ol(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const c1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ac(i){return i.replace(c1,d1)}const l1=new Map;function d1(i,t){let e=dn[t];if(e===void 0){const n=l1.get(t);if(n!==void 0)e=dn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ac(e)}const u1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zl(i){return i.replace(u1,h1)}function h1(i,t,e,n){let o="";for(let s=parseInt(t);s<parseInt(e);s++)o+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function Bl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function f1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===l0?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===d0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Oi&&(t="SHADOWMAP_TYPE_VSM"),t}function p1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ko:case jo:t="ENVMAP_TYPE_CUBE";break;case yr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function m1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case jo:t="ENVMAP_MODE_REFRACTION";break}return t}function g1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case u0:t="ENVMAP_BLENDING_MULTIPLY";break;case gd:t="ENVMAP_BLENDING_MIX";break;case xd:t="ENVMAP_BLENDING_ADD";break}return t}function x1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function _1(i,t,e,n){const o=i.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=f1(e),h=p1(e),d=m1(e),u=g1(e),c=x1(e),f=s1(e),g=r1(s),x=o.createProgram();let p,m,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ms).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ms).join(`
`),m.length>0&&(m+=`
`)):(p=[Bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ms).join(`
`),m=[Bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==to?"#define TONE_MAPPING":"",e.toneMapping!==to?dn.tonemapping_pars_fragment:"",e.toneMapping!==to?i1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",dn.colorspace_pars_fragment,n1("linearToOutputTexel",e.outputColorSpace),o1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ms).join(`
`)),r=ac(r),r=Nl(r,e),r=Ol(r,e),a=ac(a),a=Nl(a,e),a=Ol(a,e),r=zl(r),a=zl(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=S+p+r,y=S+m+a,A=Dl(o,o.VERTEX_SHADER,_),w=Dl(o,o.FRAGMENT_SHADER,y);o.attachShader(x,A),o.attachShader(x,w),e.index0AttributeName!==void 0?o.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(x,0,"position"),o.linkProgram(x);function E(T){if(i.debug.checkShaderErrors){const R=o.getProgramInfoLog(x).trim(),F=o.getShaderInfoLog(A).trim(),D=o.getShaderInfoLog(w).trim();let H=!0,V=!0;if(o.getProgramParameter(x,o.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,x,A,w);else{const N=Fl(o,A,"vertex"),z=Fl(o,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(x,o.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+R+`
`+N+`
`+z)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(F===""||D==="")&&(V=!1);V&&(T.diagnostics={runnable:H,programLog:R,vertexShader:{log:F,prefix:p},fragmentShader:{log:D,prefix:m}})}o.deleteShader(A),o.deleteShader(w),C=new mr(o,x),b=a1(o,x)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=o.getProgramParameter(x,jm)),M},this.destroy=function(){n.releaseStatesOfProgram(this),o.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=w,this}let M1=0;class v1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,o=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new y1(t),e.set(t,n)),n}}class y1{constructor(t){this.id=M1++,this.code=t,this.usedTimes=0}}function S1(i,t,e,n,o,s,r){const a=new Mc,l=new v1,h=new Set,d=[],u=o.logarithmicDepthBuffer,c=o.vertexTextures;let f=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return h.add(b),b===0?"uv":`uv${b}`}function p(b,M,T,R,F){const D=R.fog,H=F.geometry,V=b.isMeshStandardMaterial?R.environment:null,N=(b.isMeshStandardMaterial?e:t).get(b.envMap||V),z=N&&N.mapping===yr?N.image.height:null,X=g[b.type];b.precision!==null&&(f=o.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const j=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,nt=j!==void 0?j.length:0;let ct=0;H.morphAttributes.position!==void 0&&(ct=1),H.morphAttributes.normal!==void 0&&(ct=2),H.morphAttributes.color!==void 0&&(ct=3);let J,k,st,K;if(X){const Jt=Ei[X];J=Jt.vertexShader,k=Jt.fragmentShader}else J=b.vertexShader,k=b.fragmentShader,l.update(b),st=l.getVertexShaderID(b),K=l.getFragmentShaderID(b);const ht=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Pt=F.isInstancedMesh===!0,bt=F.isBatchedMesh===!0,St=!!b.map,ut=!!b.matcap,W=!!N,P=!!b.aoMap,gt=!!b.lightMap,_t=!!b.bumpMap,Ot=!!b.normalMap,Tt=!!b.displacementMap,Gt=!!b.emissiveMap,Bt=!!b.metalnessMap,B=!!b.roughnessMap,L=b.anisotropy>0,it=b.clearcoat>0,ft=b.dispersion>0,wt=b.iridescence>0,pt=b.sheen>0,Yt=b.transmission>0,Nt=L&&!!b.anisotropyMap,Xt=it&&!!b.clearcoatMap,te=it&&!!b.clearcoatNormalMap,Mt=it&&!!b.clearcoatRoughnessMap,It=wt&&!!b.iridescenceMap,Ut=wt&&!!b.iridescenceThicknessMap,qt=pt&&!!b.sheenColorMap,Ft=pt&&!!b.sheenRoughnessMap,lt=!!b.specularMap,Rt=!!b.specularColorMap,zt=!!b.specularIntensityMap,G=Yt&&!!b.transmissionMap,ot=Yt&&!!b.thicknessMap,q=!!b.gradientMap,rt=!!b.alphaMap,et=b.alphaTest>0,xt=!!b.alphaHash,At=!!b.extensions;let jt=to;b.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(jt=i.toneMapping);const $t={shaderID:X,shaderType:b.type,shaderName:b.name,vertexShader:J,fragmentShader:k,defines:b.defines,customVertexShaderID:st,customFragmentShaderID:K,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:bt,batchingColor:bt&&F._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&F.instanceColor!==null,instancingMorph:Pt&&F.morphTexture!==null,supportsVertexTextures:c,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:es,alphaToCoverage:!!b.alphaToCoverage,map:St,matcap:ut,envMap:W,envMapMode:W&&N.mapping,envMapCubeUVHeight:z,aoMap:P,lightMap:gt,bumpMap:_t,normalMap:Ot,displacementMap:c&&Tt,emissiveMap:Gt,normalMapObjectSpace:Ot&&b.normalMapType===Ad,normalMapTangentSpace:Ot&&b.normalMapType===w0,metalnessMap:Bt,roughnessMap:B,anisotropy:L,anisotropyMap:Nt,clearcoat:it,clearcoatMap:Xt,clearcoatNormalMap:te,clearcoatRoughnessMap:Mt,dispersion:ft,iridescence:wt,iridescenceMap:It,iridescenceThicknessMap:Ut,sheen:pt,sheenColorMap:qt,sheenRoughnessMap:Ft,specularMap:lt,specularColorMap:Rt,specularIntensityMap:zt,transmission:Yt,transmissionMap:G,thicknessMap:ot,gradientMap:q,opaque:b.transparent===!1&&b.blending===$o&&b.alphaToCoverage===!1,alphaMap:rt,alphaTest:et,alphaHash:xt,combine:b.combine,mapUv:St&&x(b.map.channel),aoMapUv:P&&x(b.aoMap.channel),lightMapUv:gt&&x(b.lightMap.channel),bumpMapUv:_t&&x(b.bumpMap.channel),normalMapUv:Ot&&x(b.normalMap.channel),displacementMapUv:Tt&&x(b.displacementMap.channel),emissiveMapUv:Gt&&x(b.emissiveMap.channel),metalnessMapUv:Bt&&x(b.metalnessMap.channel),roughnessMapUv:B&&x(b.roughnessMap.channel),anisotropyMapUv:Nt&&x(b.anisotropyMap.channel),clearcoatMapUv:Xt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:te&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&x(b.sheenRoughnessMap.channel),specularMapUv:lt&&x(b.specularMap.channel),specularColorMapUv:Rt&&x(b.specularColorMap.channel),specularIntensityMapUv:zt&&x(b.specularIntensityMap.channel),transmissionMapUv:G&&x(b.transmissionMap.channel),thicknessMapUv:ot&&x(b.thicknessMap.channel),alphaMapUv:rt&&x(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ot||L),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(St||rt),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:yt,skinning:F.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:ct,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:jt,decodeVideoTexture:St&&b.map.isVideoTexture===!0&&xn.getTransfer(b.map.colorSpace)===bn,decodeVideoTextureEmissive:Gt&&b.emissiveMap.isVideoTexture===!0&&xn.getTransfer(b.emissiveMap.colorSpace)===bn,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===_n,flipSided:b.side===ti,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:At&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&b.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return $t.vertexUv1s=h.has(1),$t.vertexUv2s=h.has(2),$t.vertexUv3s=h.has(3),h.clear(),$t}function m(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const T in b.defines)M.push(T),M.push(b.defines[T]);return b.isRawShaderMaterial===!1&&(S(M,b),_(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function S(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function _(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){const M=g[b.type];let T;if(M){const R=Ei[M];T=ou.clone(R.uniforms)}else T=b.uniforms;return T}function A(b,M){let T;for(let R=0,F=d.length;R<F;R++){const D=d[R];if(D.cacheKey===M){T=D,++T.usedTimes;break}}return T===void 0&&(T=new _1(i,M,b,s),d.push(T)),T}function w(b){if(--b.usedTimes===0){const M=d.indexOf(b);d[M]=d[d.length-1],d.pop(),b.destroy()}}function E(b){l.remove(b)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:A,releaseProgram:w,releaseShaderCache:E,programs:d,dispose:C}}function w1(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function o(r,a,l){i.get(r)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:o,dispose:s}}function b1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Gl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hl(){const i=[];let t=0;const e=[],n=[],o=[];function s(){t=0,e.length=0,n.length=0,o.length=0}function r(u,c,f,g,x,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:c,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=c,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function a(u,c,f,g,x,p){const m=r(u,c,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?o.push(m):e.push(m)}function l(u,c,f,g,x,p){const m=r(u,c,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?o.unshift(m):e.unshift(m)}function h(u,c){e.length>1&&e.sort(u||b1),n.length>1&&n.sort(c||Gl),o.length>1&&o.sort(c||Gl)}function d(){for(let u=t,c=i.length;u<c;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:o,init:s,push:a,unshift:l,finish:d,sort:h}}function T1(){let i=new WeakMap;function t(n,o){const s=i.get(n);let r;return s===void 0?(r=new Hl,i.set(n,[r])):o>=s.length?(r=new Hl,s.push(r)):r=s[o],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function E1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Z,color:new an};break;case"SpotLight":e={position:new Z,direction:new Z,color:new an,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new an,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new an,groundColor:new an};break;case"RectAreaLight":e={color:new an,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function A1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let C1=0;function R1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function P1(i){const t=new E1,e=A1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new Z);const o=new Z,s=new wn,r=new wn;function a(h){let d=0,u=0,c=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,S=0,_=0,y=0,A=0,w=0,E=0;h.sort(R1);for(let b=0,M=h.length;b<M;b++){const T=h[b],R=T.color,F=T.intensity,D=T.distance,H=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)d+=R.r*F,u+=R.g*F,c+=R.b*F;else if(T.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(T.sh.coefficients[V],F);E++}else if(T.isDirectionalLight){const V=t.get(T);if(V.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const N=T.shadow,z=e.get(T);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=T.shadow.matrix,S++}n.directional[f]=V,f++}else if(T.isSpotLight){const V=t.get(T);V.position.setFromMatrixPosition(T.matrixWorld),V.color.copy(R).multiplyScalar(F),V.distance=D,V.coneCos=Math.cos(T.angle),V.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),V.decay=T.decay,n.spot[x]=V;const N=T.shadow;if(T.map&&(n.spotLightMap[A]=T.map,A++,N.updateMatrices(T),T.castShadow&&w++),n.spotLightMatrix[x]=N.matrix,T.castShadow){const z=e.get(T);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=H,y++}x++}else if(T.isRectAreaLight){const V=t.get(T);V.color.copy(R).multiplyScalar(F),V.halfWidth.set(T.width*.5,0,0),V.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=V,p++}else if(T.isPointLight){const V=t.get(T);if(V.color.copy(T.color).multiplyScalar(T.intensity),V.distance=T.distance,V.decay=T.decay,T.castShadow){const N=T.shadow,z=e.get(T);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,z.shadowCameraNear=N.camera.near,z.shadowCameraFar=N.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=T.shadow.matrix,_++}n.point[g]=V,g++}else if(T.isHemisphereLight){const V=t.get(T);V.skyColor.copy(T.color).multiplyScalar(F),V.groundColor.copy(T.groundColor).multiplyScalar(F),n.hemi[m]=V,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=c;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==S||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==A||C.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,C.directionalLength=f,C.pointLength=g,C.spotLength=x,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=S,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=A,C.numLightProbes=E,n.version=C1++)}function l(h,d){let u=0,c=0,f=0,g=0,x=0;const p=d.matrixWorldInverse;for(let m=0,S=h.length;m<S;m++){const _=h[m];if(_.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),o.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(o),y.direction.transformDirection(p),u++}else if(_.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(_.matrixWorld),o.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(o),y.direction.transformDirection(p),f++}else if(_.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),r.identity(),s.copy(_.matrixWorld),s.premultiply(p),r.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(_.isPointLight){const y=n.point[c];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),c++}else if(_.isHemisphereLight){const y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function kl(i){const t=new P1(i),e=[],n=[];function o(d){h.camera=d,e.length=0,n.length=0}function s(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:h,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function I1(i){let t=new WeakMap;function e(o,s=0){const r=t.get(o);let a;return r===void 0?(a=new kl(i),t.set(o,[a])):s>=r.length?(a=new kl(i),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const L1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D1=`uniform sampler2D shadow_pass;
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
}`;function U1(i,t,e){let n=new Sc;const o=new le,s=new le,r=new En,a=new Ku({depthPacking:Ed}),l=new ju,h={},d=e.maxTextureSize,u={[io]:ti,[ti]:io,[_n]:_n},c=new ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:L1,fragmentShader:D1}),f=c.clone();f.defines.HORIZONTAL_PASS=1;const g=new cn;g.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new O(g,c),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=l0;let m=this.type;this.render=function(w,E,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const b=i.getRenderTarget(),M=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Qi),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const F=m!==Oi&&this.type===Oi,D=m===Oi&&this.type!==Oi;for(let H=0,V=w.length;H<V;H++){const N=w[H],z=N.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;o.copy(z.mapSize);const X=z.getFrameExtents();if(o.multiply(X),s.copy(z.mapSize),(o.x>d||o.y>d)&&(o.x>d&&(s.x=Math.floor(d/X.x),o.x=s.x*X.x,z.mapSize.x=s.x),o.y>d&&(s.y=Math.floor(d/X.y),o.y=s.y*X.y,z.mapSize.y=s.y)),z.map===null||F===!0||D===!0){const nt=this.type!==Oi?{minFilter:di,magFilter:di}:{};z.map!==null&&z.map.dispose(),z.map=new wo(o.x,o.y,nt),z.map.texture.name=N.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const j=z.getViewportCount();for(let nt=0;nt<j;nt++){const ct=z.getViewport(nt);r.set(s.x*ct.x,s.y*ct.y,s.x*ct.z,s.y*ct.w),R.viewport(r),z.updateMatrices(N,nt),n=z.getFrustum(),y(E,C,z.camera,N,this.type)}z.isPointLightShadow!==!0&&this.type===Oi&&S(z,C),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(b,M,T)};function S(w,E){const C=t.update(x);c.defines.VSM_SAMPLES!==w.blurSamples&&(c.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,c.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new wo(o.x,o.y)),c.uniforms.shadow_pass.value=w.map.texture,c.uniforms.resolution.value=w.mapSize,c.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,C,c,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,C,f,x,null)}function _(w,E,C,b){let M=null;const T=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)M=T;else if(M=C.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const R=M.uuid,F=E.uuid;let D=h[R];D===void 0&&(D={},h[R]=D);let H=D[F];H===void 0&&(H=M.clone(),D[F]=H,E.addEventListener("dispose",A)),M=H}if(M.visible=E.visible,M.wireframe=E.wireframe,b===Oi?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const R=i.properties.get(M);R.light=C}return M}function y(w,E,C,b,M){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Oi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const F=t.update(w),D=w.material;if(Array.isArray(D)){const H=F.groups;for(let V=0,N=H.length;V<N;V++){const z=H[V],X=D[z.materialIndex];if(X&&X.visible){const j=_(w,X,b,M);w.onBeforeShadow(i,w,E,C,F,j,z),i.renderBufferDirect(C,null,F,j,w,z),w.onAfterShadow(i,w,E,C,F,j,z)}}}else if(D.visible){const H=_(w,D,b,M);w.onBeforeShadow(i,w,E,C,F,H,null),i.renderBufferDirect(C,null,F,H,w,null),w.onAfterShadow(i,w,E,C,F,H,null)}}const R=w.children;for(let F=0,D=R.length;F<D;F++)y(R[F],E,C,b,M)}function A(w){w.target.removeEventListener("dispose",A);for(const C in h){const b=h[C],M=w.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const F1={[va]:ya,[Sa]:Ta,[wa]:Ea,[Jo]:ba,[ya]:va,[Ta]:Sa,[Ea]:wa,[ba]:Jo};function N1(i,t){function e(){let G=!1;const ot=new En;let q=null;const rt=new En(0,0,0,0);return{setMask:function(et){q!==et&&!G&&(i.colorMask(et,et,et,et),q=et)},setLocked:function(et){G=et},setClear:function(et,xt,At,jt,$t){$t===!0&&(et*=jt,xt*=jt,At*=jt),ot.set(et,xt,At,jt),rt.equals(ot)===!1&&(i.clearColor(et,xt,At,jt),rt.copy(ot))},reset:function(){G=!1,q=null,rt.set(-1,0,0,0)}}}function n(){let G=!1,ot=!1,q=null,rt=null,et=null;return{setReversed:function(xt){if(ot!==xt){const At=t.get("EXT_clip_control");ot?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT);const jt=et;et=null,this.setClear(jt)}ot=xt},getReversed:function(){return ot},setTest:function(xt){xt?ht(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(xt){q!==xt&&!G&&(i.depthMask(xt),q=xt)},setFunc:function(xt){if(ot&&(xt=F1[xt]),rt!==xt){switch(xt){case va:i.depthFunc(i.NEVER);break;case ya:i.depthFunc(i.ALWAYS);break;case Sa:i.depthFunc(i.LESS);break;case Jo:i.depthFunc(i.LEQUAL);break;case wa:i.depthFunc(i.EQUAL);break;case ba:i.depthFunc(i.GEQUAL);break;case Ta:i.depthFunc(i.GREATER);break;case Ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=xt}},setLocked:function(xt){G=xt},setClear:function(xt){et!==xt&&(ot&&(xt=1-xt),i.clearDepth(xt),et=xt)},reset:function(){G=!1,q=null,rt=null,et=null,ot=!1}}}function o(){let G=!1,ot=null,q=null,rt=null,et=null,xt=null,At=null,jt=null,$t=null;return{setTest:function(Jt){G||(Jt?ht(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(Jt){ot!==Jt&&!G&&(i.stencilMask(Jt),ot=Jt)},setFunc:function(Jt,fe,Vt){(q!==Jt||rt!==fe||et!==Vt)&&(i.stencilFunc(Jt,fe,Vt),q=Jt,rt=fe,et=Vt)},setOp:function(Jt,fe,Vt){(xt!==Jt||At!==fe||jt!==Vt)&&(i.stencilOp(Jt,fe,Vt),xt=Jt,At=fe,jt=Vt)},setLocked:function(Jt){G=Jt},setClear:function(Jt){$t!==Jt&&(i.clearStencil(Jt),$t=Jt)},reset:function(){G=!1,ot=null,q=null,rt=null,et=null,xt=null,At=null,jt=null,$t=null}}}const s=new e,r=new n,a=new o,l=new WeakMap,h=new WeakMap;let d={},u={},c=new WeakMap,f=[],g=null,x=!1,p=null,m=null,S=null,_=null,y=null,A=null,w=null,E=new an(0,0,0),C=0,b=!1,M=null,T=null,R=null,F=null,D=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,N=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(z)[1]),V=N>=1):z.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),V=N>=2);let X=null,j={};const nt=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),J=new En().fromArray(nt),k=new En().fromArray(ct);function st(G,ot,q,rt){const et=new Uint8Array(4),xt=i.createTexture();i.bindTexture(G,xt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let At=0;At<q;At++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(ot+At,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return xt}const K={};K[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),r.setFunc(Jo),_t(!1),Ot(Ic),ht(i.CULL_FACE),P(Qi);function ht(G){d[G]!==!0&&(i.enable(G),d[G]=!0)}function yt(G){d[G]!==!1&&(i.disable(G),d[G]=!1)}function Pt(G,ot){return u[G]!==ot?(i.bindFramebuffer(G,ot),u[G]=ot,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ot),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function bt(G,ot){let q=f,rt=!1;if(G){q=c.get(ot),q===void 0&&(q=[],c.set(ot,q));const et=G.textures;if(q.length!==et.length||q[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,At=et.length;xt<At;xt++)q[xt]=i.COLOR_ATTACHMENT0+xt;q.length=et.length,rt=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,rt=!0);rt&&i.drawBuffers(q)}function St(G){return g!==G?(i.useProgram(G),g=G,!0):!1}const ut={[xo]:i.FUNC_ADD,[Q0]:i.FUNC_SUBTRACT,[td]:i.FUNC_REVERSE_SUBTRACT};ut[ed]=i.MIN,ut[nd]=i.MAX;const W={[id]:i.ZERO,[od]:i.ONE,[sd]:i.SRC_COLOR,[_a]:i.SRC_ALPHA,[ud]:i.SRC_ALPHA_SATURATE,[ld]:i.DST_COLOR,[ad]:i.DST_ALPHA,[rd]:i.ONE_MINUS_SRC_COLOR,[Ma]:i.ONE_MINUS_SRC_ALPHA,[dd]:i.ONE_MINUS_DST_COLOR,[cd]:i.ONE_MINUS_DST_ALPHA,[hd]:i.CONSTANT_COLOR,[fd]:i.ONE_MINUS_CONSTANT_COLOR,[pd]:i.CONSTANT_ALPHA,[md]:i.ONE_MINUS_CONSTANT_ALPHA};function P(G,ot,q,rt,et,xt,At,jt,$t,Jt){if(G===Qi){x===!0&&(yt(i.BLEND),x=!1);return}if(x===!1&&(ht(i.BLEND),x=!0),G!==j0){if(G!==p||Jt!==b){if((m!==xo||y!==xo)&&(i.blendEquation(i.FUNC_ADD),m=xo,y=xo),Jt)switch(G){case $o:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lc:i.blendFunc(i.ONE,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case $o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}S=null,_=null,A=null,w=null,E.set(0,0,0),C=0,p=G,b=Jt}return}et=et||ot,xt=xt||q,At=At||rt,(ot!==m||et!==y)&&(i.blendEquationSeparate(ut[ot],ut[et]),m=ot,y=et),(q!==S||rt!==_||xt!==A||At!==w)&&(i.blendFuncSeparate(W[q],W[rt],W[xt],W[At]),S=q,_=rt,A=xt,w=At),(jt.equals(E)===!1||$t!==C)&&(i.blendColor(jt.r,jt.g,jt.b,$t),E.copy(jt),C=$t),p=G,b=!1}function gt(G,ot){G.side===_n?yt(i.CULL_FACE):ht(i.CULL_FACE);let q=G.side===ti;ot&&(q=!q),_t(q),G.blending===$o&&G.transparent===!1?P(Qi):P(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),r.setFunc(G.depthFunc),r.setTest(G.depthTest),r.setMask(G.depthWrite),s.setMask(G.colorWrite);const rt=G.stencilWrite;a.setTest(rt),rt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Gt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(G){M!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),M=G)}function Ot(G){G!==J0?(ht(i.CULL_FACE),G!==T&&(G===Ic?i.cullFace(i.BACK):G===K0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),T=G}function Tt(G){G!==R&&(V&&i.lineWidth(G),R=G)}function Gt(G,ot,q){G?(ht(i.POLYGON_OFFSET_FILL),(F!==ot||D!==q)&&(i.polygonOffset(ot,q),F=ot,D=q)):yt(i.POLYGON_OFFSET_FILL)}function Bt(G){G?ht(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function B(G){G===void 0&&(G=i.TEXTURE0+H-1),X!==G&&(i.activeTexture(G),X=G)}function L(G,ot,q){q===void 0&&(X===null?q=i.TEXTURE0+H-1:q=X);let rt=j[q];rt===void 0&&(rt={type:void 0,texture:void 0},j[q]=rt),(rt.type!==G||rt.texture!==ot)&&(X!==q&&(i.activeTexture(q),X=q),i.bindTexture(G,ot||K[G]),rt.type=G,rt.texture=ot)}function it(){const G=j[X];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ft(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function wt(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pt(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Yt(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function te(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Mt(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function It(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ut(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qt(G){J.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),J.copy(G))}function Ft(G){k.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),k.copy(G))}function lt(G,ot){let q=h.get(ot);q===void 0&&(q=new WeakMap,h.set(ot,q));let rt=q.get(G);rt===void 0&&(rt=i.getUniformBlockIndex(ot,G.name),q.set(G,rt))}function Rt(G,ot){const rt=h.get(ot).get(G);l.get(ot)!==rt&&(i.uniformBlockBinding(ot,rt,G.__bindingPointIndex),l.set(ot,rt))}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},X=null,j={},u={},c=new WeakMap,f=[],g=null,x=!1,p=null,m=null,S=null,_=null,y=null,A=null,w=null,E=new an(0,0,0),C=0,b=!1,M=null,T=null,R=null,F=null,D=null,J.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:ht,disable:yt,bindFramebuffer:Pt,drawBuffers:bt,useProgram:St,setBlending:P,setMaterial:gt,setFlipSided:_t,setCullFace:Ot,setLineWidth:Tt,setPolygonOffset:Gt,setScissorTest:Bt,activeTexture:B,bindTexture:L,unbindTexture:it,compressedTexImage2D:ft,compressedTexImage3D:wt,texImage2D:It,texImage3D:Ut,updateUBOMapping:lt,uniformBlockBinding:Rt,texStorage2D:te,texStorage3D:Mt,texSubImage2D:pt,texSubImage3D:Yt,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Xt,scissor:qt,viewport:Ft,reset:zt}}function O1(i,t,e,n,o,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new le,d=new WeakMap;let u;const c=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,L){return f?new OffscreenCanvas(B,L):ws("canvas")}function x(B,L,it){let ft=1;const wt=Bt(B);if((wt.width>it||wt.height>it)&&(ft=it/Math.max(wt.width,wt.height)),ft<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){const pt=Math.floor(ft*wt.width),Yt=Math.floor(ft*wt.height);u===void 0&&(u=g(pt,Yt));const Nt=L?g(pt,Yt):u;return Nt.width=pt,Nt.height=Yt,Nt.getContext("2d").drawImage(B,0,0,pt,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+wt.width+"x"+wt.height+") to ("+pt+"x"+Yt+")."),Nt}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+wt.width+"x"+wt.height+")."),B;return B}function p(B){return B.generateMipmaps}function m(B){i.generateMipmap(B)}function S(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(B,L,it,ft,wt=!1){if(B!==null){if(i[B]!==void 0)return i[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let pt=L;if(L===i.RED&&(it===i.FLOAT&&(pt=i.R32F),it===i.HALF_FLOAT&&(pt=i.R16F),it===i.UNSIGNED_BYTE&&(pt=i.R8)),L===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&(pt=i.R8UI),it===i.UNSIGNED_SHORT&&(pt=i.R16UI),it===i.UNSIGNED_INT&&(pt=i.R32UI),it===i.BYTE&&(pt=i.R8I),it===i.SHORT&&(pt=i.R16I),it===i.INT&&(pt=i.R32I)),L===i.RG&&(it===i.FLOAT&&(pt=i.RG32F),it===i.HALF_FLOAT&&(pt=i.RG16F),it===i.UNSIGNED_BYTE&&(pt=i.RG8)),L===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&(pt=i.RG8UI),it===i.UNSIGNED_SHORT&&(pt=i.RG16UI),it===i.UNSIGNED_INT&&(pt=i.RG32UI),it===i.BYTE&&(pt=i.RG8I),it===i.SHORT&&(pt=i.RG16I),it===i.INT&&(pt=i.RG32I)),L===i.RGB_INTEGER&&(it===i.UNSIGNED_BYTE&&(pt=i.RGB8UI),it===i.UNSIGNED_SHORT&&(pt=i.RGB16UI),it===i.UNSIGNED_INT&&(pt=i.RGB32UI),it===i.BYTE&&(pt=i.RGB8I),it===i.SHORT&&(pt=i.RGB16I),it===i.INT&&(pt=i.RGB32I)),L===i.RGBA_INTEGER&&(it===i.UNSIGNED_BYTE&&(pt=i.RGBA8UI),it===i.UNSIGNED_SHORT&&(pt=i.RGBA16UI),it===i.UNSIGNED_INT&&(pt=i.RGBA32UI),it===i.BYTE&&(pt=i.RGBA8I),it===i.SHORT&&(pt=i.RGBA16I),it===i.INT&&(pt=i.RGBA32I)),L===i.RGB&&it===i.UNSIGNED_INT_5_9_9_9_REV&&(pt=i.RGB9_E5),L===i.RGBA){const Yt=wt?gr:xn.getTransfer(ft);it===i.FLOAT&&(pt=i.RGBA32F),it===i.HALF_FLOAT&&(pt=i.RGBA16F),it===i.UNSIGNED_BYTE&&(pt=Yt===bn?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function y(B,L){let it;return B?L===null||L===So||L===Qo?it=i.DEPTH24_STENCIL8:L===Ci?it=i.DEPTH32F_STENCIL8:L===Ss&&(it=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===So||L===Qo?it=i.DEPTH_COMPONENT24:L===Ci?it=i.DEPTH_COMPONENT32F:L===Ss&&(it=i.DEPTH_COMPONENT16),it}function A(B,L){return p(B)===!0||B.isFramebufferTexture&&B.minFilter!==di&&B.minFilter!==Ai?Math.log2(Math.max(L.width,L.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?L.mipmaps.length:1}function w(B){const L=B.target;L.removeEventListener("dispose",w),C(L),L.isVideoTexture&&d.delete(L)}function E(B){const L=B.target;L.removeEventListener("dispose",E),M(L)}function C(B){const L=n.get(B);if(L.__webglInit===void 0)return;const it=B.source,ft=c.get(it);if(ft){const wt=ft[L.__cacheKey];wt.usedTimes--,wt.usedTimes===0&&b(B),Object.keys(ft).length===0&&c.delete(it)}n.remove(B)}function b(B){const L=n.get(B);i.deleteTexture(L.__webglTexture);const it=B.source,ft=c.get(it);delete ft[L.__cacheKey],r.memory.textures--}function M(B){const L=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(L.__webglFramebuffer[ft]))for(let wt=0;wt<L.__webglFramebuffer[ft].length;wt++)i.deleteFramebuffer(L.__webglFramebuffer[ft][wt]);else i.deleteFramebuffer(L.__webglFramebuffer[ft]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[ft])}else{if(Array.isArray(L.__webglFramebuffer))for(let ft=0;ft<L.__webglFramebuffer.length;ft++)i.deleteFramebuffer(L.__webglFramebuffer[ft]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let ft=0;ft<L.__webglColorRenderbuffer.length;ft++)L.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[ft]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}const it=B.textures;for(let ft=0,wt=it.length;ft<wt;ft++){const pt=n.get(it[ft]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),r.memory.textures--),n.remove(it[ft])}n.remove(B)}let T=0;function R(){T=0}function F(){const B=T;return B>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+o.maxTextures),T+=1,B}function D(B){const L=[];return L.push(B.wrapS),L.push(B.wrapT),L.push(B.wrapR||0),L.push(B.magFilter),L.push(B.minFilter),L.push(B.anisotropy),L.push(B.internalFormat),L.push(B.format),L.push(B.type),L.push(B.generateMipmaps),L.push(B.premultiplyAlpha),L.push(B.flipY),L.push(B.unpackAlignment),L.push(B.colorSpace),L.join()}function H(B,L){const it=n.get(B);if(B.isVideoTexture&&Tt(B),B.isRenderTargetTexture===!1&&B.version>0&&it.__version!==B.version){const ft=B.image;if(ft===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(it,B,L);return}}e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+L)}function V(B,L){const it=n.get(B);if(B.version>0&&it.__version!==B.version){k(it,B,L);return}e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+L)}function N(B,L){const it=n.get(B);if(B.version>0&&it.__version!==B.version){k(it,B,L);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+L)}function z(B,L){const it=n.get(B);if(B.version>0&&it.__version!==B.version){st(it,B,L);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+L)}const X={[Gi]:i.REPEAT,[vo]:i.CLAMP_TO_EDGE,[Ra]:i.MIRRORED_REPEAT},j={[di]:i.NEAREST,[bd]:i.NEAREST_MIPMAP_NEAREST,[Ps]:i.NEAREST_MIPMAP_LINEAR,[Ai]:i.LINEAR,[Tr]:i.LINEAR_MIPMAP_NEAREST,[yo]:i.LINEAR_MIPMAP_LINEAR},nt={[Cd]:i.NEVER,[Ud]:i.ALWAYS,[Rd]:i.LESS,[b0]:i.LEQUAL,[Pd]:i.EQUAL,[Dd]:i.GEQUAL,[Id]:i.GREATER,[Ld]:i.NOTEQUAL};function ct(B,L){if(L.type===Ci&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===Ai||L.magFilter===Tr||L.magFilter===Ps||L.magFilter===yo||L.minFilter===Ai||L.minFilter===Tr||L.minFilter===Ps||L.minFilter===yo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,X[L.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,X[L.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,X[L.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,j[L.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,j[L.minFilter]),L.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,nt[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===di||L.minFilter!==Ps&&L.minFilter!==yo||L.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){const it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,o.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function J(B,L){let it=!1;B.__webglInit===void 0&&(B.__webglInit=!0,L.addEventListener("dispose",w));const ft=L.source;let wt=c.get(ft);wt===void 0&&(wt={},c.set(ft,wt));const pt=D(L);if(pt!==B.__cacheKey){wt[pt]===void 0&&(wt[pt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,it=!0),wt[pt].usedTimes++;const Yt=wt[B.__cacheKey];Yt!==void 0&&(wt[B.__cacheKey].usedTimes--,Yt.usedTimes===0&&b(L)),B.__cacheKey=pt,B.__webglTexture=wt[pt].texture}return it}function k(B,L,it){let ft=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(ft=i.TEXTURE_3D);const wt=J(B,L),pt=L.source;e.bindTexture(ft,B.__webglTexture,i.TEXTURE0+it);const Yt=n.get(pt);if(pt.version!==Yt.__version||wt===!0){e.activeTexture(i.TEXTURE0+it);const Nt=xn.getPrimaries(xn.workingColorSpace),Xt=L.colorSpace===Ki?null:xn.getPrimaries(L.colorSpace),te=L.colorSpace===Ki||Nt===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let Mt=x(L.image,!1,o.maxTextureSize);Mt=Gt(L,Mt);const It=s.convert(L.format,L.colorSpace),Ut=s.convert(L.type);let qt=_(L.internalFormat,It,Ut,L.colorSpace,L.isVideoTexture);ct(ft,L);let Ft;const lt=L.mipmaps,Rt=L.isVideoTexture!==!0,zt=Yt.__version===void 0||wt===!0,G=pt.dataReady,ot=A(L,Mt);if(L.isDepthTexture)qt=y(L.format===ts,L.type),zt&&(Rt?e.texStorage2D(i.TEXTURE_2D,1,qt,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,qt,Mt.width,Mt.height,0,It,Ut,null));else if(L.isDataTexture)if(lt.length>0){Rt&&zt&&e.texStorage2D(i.TEXTURE_2D,ot,qt,lt[0].width,lt[0].height);for(let q=0,rt=lt.length;q<rt;q++)Ft=lt[q],Rt?G&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Ft.width,Ft.height,It,Ut,Ft.data):e.texImage2D(i.TEXTURE_2D,q,qt,Ft.width,Ft.height,0,It,Ut,Ft.data);L.generateMipmaps=!1}else Rt?(zt&&e.texStorage2D(i.TEXTURE_2D,ot,qt,Mt.width,Mt.height),G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt.width,Mt.height,It,Ut,Mt.data)):e.texImage2D(i.TEXTURE_2D,0,qt,Mt.width,Mt.height,0,It,Ut,Mt.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Rt&&zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,qt,lt[0].width,lt[0].height,Mt.depth);for(let q=0,rt=lt.length;q<rt;q++)if(Ft=lt[q],L.format!==wi)if(It!==null)if(Rt){if(G)if(L.layerUpdates.size>0){const et=_l(Ft.width,Ft.height,L.format,L.type);for(const xt of L.layerUpdates){const At=Ft.data.subarray(xt*et/Ft.data.BYTES_PER_ELEMENT,(xt+1)*et/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,xt,Ft.width,Ft.height,1,It,At)}L.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ft.width,Ft.height,Mt.depth,It,Ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,qt,Ft.width,Ft.height,Mt.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?G&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ft.width,Ft.height,Mt.depth,It,Ut,Ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,qt,Ft.width,Ft.height,Mt.depth,0,It,Ut,Ft.data)}else{Rt&&zt&&e.texStorage2D(i.TEXTURE_2D,ot,qt,lt[0].width,lt[0].height);for(let q=0,rt=lt.length;q<rt;q++)Ft=lt[q],L.format!==wi?It!==null?Rt?G&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Ft.width,Ft.height,It,Ft.data):e.compressedTexImage2D(i.TEXTURE_2D,q,qt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?G&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Ft.width,Ft.height,It,Ut,Ft.data):e.texImage2D(i.TEXTURE_2D,q,qt,Ft.width,Ft.height,0,It,Ut,Ft.data)}else if(L.isDataArrayTexture)if(Rt){if(zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,qt,Mt.width,Mt.height,Mt.depth),G)if(L.layerUpdates.size>0){const q=_l(Mt.width,Mt.height,L.format,L.type);for(const rt of L.layerUpdates){const et=Mt.data.subarray(rt*q/Mt.data.BYTES_PER_ELEMENT,(rt+1)*q/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,Mt.width,Mt.height,1,It,Ut,et)}L.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,It,Ut,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,qt,Mt.width,Mt.height,Mt.depth,0,It,Ut,Mt.data);else if(L.isData3DTexture)Rt?(zt&&e.texStorage3D(i.TEXTURE_3D,ot,qt,Mt.width,Mt.height,Mt.depth),G&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,It,Ut,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,qt,Mt.width,Mt.height,Mt.depth,0,It,Ut,Mt.data);else if(L.isFramebufferTexture){if(zt)if(Rt)e.texStorage2D(i.TEXTURE_2D,ot,qt,Mt.width,Mt.height);else{let q=Mt.width,rt=Mt.height;for(let et=0;et<ot;et++)e.texImage2D(i.TEXTURE_2D,et,qt,q,rt,0,It,Ut,null),q>>=1,rt>>=1}}else if(lt.length>0){if(Rt&&zt){const q=Bt(lt[0]);e.texStorage2D(i.TEXTURE_2D,ot,qt,q.width,q.height)}for(let q=0,rt=lt.length;q<rt;q++)Ft=lt[q],Rt?G&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,It,Ut,Ft):e.texImage2D(i.TEXTURE_2D,q,qt,It,Ut,Ft);L.generateMipmaps=!1}else if(Rt){if(zt){const q=Bt(Mt);e.texStorage2D(i.TEXTURE_2D,ot,qt,q.width,q.height)}G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,Ut,Mt)}else e.texImage2D(i.TEXTURE_2D,0,qt,It,Ut,Mt);p(L)&&m(ft),Yt.__version=pt.version,L.onUpdate&&L.onUpdate(L)}B.__version=L.version}function st(B,L,it){if(L.image.length!==6)return;const ft=J(B,L),wt=L.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+it);const pt=n.get(wt);if(wt.version!==pt.__version||ft===!0){e.activeTexture(i.TEXTURE0+it);const Yt=xn.getPrimaries(xn.workingColorSpace),Nt=L.colorSpace===Ki?null:xn.getPrimaries(L.colorSpace),Xt=L.colorSpace===Ki||Yt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);const te=L.isCompressedTexture||L.image[0].isCompressedTexture,Mt=L.image[0]&&L.image[0].isDataTexture,It=[];for(let rt=0;rt<6;rt++)!te&&!Mt?It[rt]=x(L.image[rt],!0,o.maxCubemapSize):It[rt]=Mt?L.image[rt].image:L.image[rt],It[rt]=Gt(L,It[rt]);const Ut=It[0],qt=s.convert(L.format,L.colorSpace),Ft=s.convert(L.type),lt=_(L.internalFormat,qt,Ft,L.colorSpace),Rt=L.isVideoTexture!==!0,zt=pt.__version===void 0||ft===!0,G=wt.dataReady;let ot=A(L,Ut);ct(i.TEXTURE_CUBE_MAP,L);let q;if(te){Rt&&zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,lt,Ut.width,Ut.height);for(let rt=0;rt<6;rt++){q=It[rt].mipmaps;for(let et=0;et<q.length;et++){const xt=q[et];L.format!==wi?qt!==null?Rt?G&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,et,0,0,xt.width,xt.height,qt,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,et,lt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,et,0,0,xt.width,xt.height,qt,Ft,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,et,lt,xt.width,xt.height,0,qt,Ft,xt.data)}}}else{if(q=L.mipmaps,Rt&&zt){q.length>0&&ot++;const rt=Bt(It[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,lt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(Mt){Rt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,It[rt].width,It[rt].height,qt,Ft,It[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,lt,It[rt].width,It[rt].height,0,qt,Ft,It[rt].data);for(let et=0;et<q.length;et++){const At=q[et].image[rt].image;Rt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,et+1,0,0,At.width,At.height,qt,Ft,At.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,et+1,lt,At.width,At.height,0,qt,Ft,At.data)}}else{Rt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,qt,Ft,It[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,lt,qt,Ft,It[rt]);for(let et=0;et<q.length;et++){const xt=q[et];Rt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,et+1,0,0,qt,Ft,xt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,et+1,lt,qt,Ft,xt.image[rt])}}}p(L)&&m(i.TEXTURE_CUBE_MAP),pt.__version=wt.version,L.onUpdate&&L.onUpdate(L)}B.__version=L.version}function K(B,L,it,ft,wt,pt){const Yt=s.convert(it.format,it.colorSpace),Nt=s.convert(it.type),Xt=_(it.internalFormat,Yt,Nt,it.colorSpace),te=n.get(L),Mt=n.get(it);if(Mt.__renderTarget=L,!te.__hasExternalTextures){const It=Math.max(1,L.width>>pt),Ut=Math.max(1,L.height>>pt);wt===i.TEXTURE_3D||wt===i.TEXTURE_2D_ARRAY?e.texImage3D(wt,pt,Xt,It,Ut,L.depth,0,Yt,Nt,null):e.texImage2D(wt,pt,Xt,It,Ut,0,Yt,Nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),Ot(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,wt,Mt.__webglTexture,0,_t(L)):(wt===i.TEXTURE_2D||wt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&wt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,wt,Mt.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(B,L,it){if(i.bindRenderbuffer(i.RENDERBUFFER,B),L.depthBuffer){const ft=L.depthTexture,wt=ft&&ft.isDepthTexture?ft.type:null,pt=y(L.stencilBuffer,wt),Yt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=_t(L);Ot(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt,pt,L.width,L.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,pt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,pt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Yt,i.RENDERBUFFER,B)}else{const ft=L.textures;for(let wt=0;wt<ft.length;wt++){const pt=ft[wt],Yt=s.convert(pt.format,pt.colorSpace),Nt=s.convert(pt.type),Xt=_(pt.internalFormat,Yt,Nt,pt.colorSpace),te=_t(L);it&&Ot(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,Xt,L.width,L.height):Ot(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,Xt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,Xt,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(B,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ft=n.get(L.depthTexture);ft.__renderTarget=L,(!ft.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),H(L.depthTexture,0);const wt=ft.__webglTexture,pt=_t(L);if(L.depthTexture.format===qo)Ot(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,wt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,wt,0);else if(L.depthTexture.format===ts)Ot(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,wt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,wt,0);else throw new Error("Unknown depthTexture format")}function Pt(B){const L=n.get(B),it=B.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==B.depthTexture){const ft=B.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),ft){const wt=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,ft.removeEventListener("dispose",wt)};ft.addEventListener("dispose",wt),L.__depthDisposeCallback=wt}L.__boundDepthTexture=ft}if(B.depthTexture&&!L.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");yt(L.__webglFramebuffer,B)}else if(it){L.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[ft]),L.__webglDepthbuffer[ft]===void 0)L.__webglDepthbuffer[ft]=i.createRenderbuffer(),ht(L.__webglDepthbuffer[ft],B,!1);else{const wt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=L.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,pt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),ht(L.__webglDepthbuffer,B,!1);else{const ft=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(B,L,it){const ft=n.get(B);L!==void 0&&K(ft.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&Pt(B)}function St(B){const L=B.texture,it=n.get(B),ft=n.get(L);B.addEventListener("dispose",E);const wt=B.textures,pt=B.isWebGLCubeRenderTarget===!0,Yt=wt.length>1;if(Yt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=L.version,r.memory.textures++),pt){it.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(L.mipmaps&&L.mipmaps.length>0){it.__webglFramebuffer[Nt]=[];for(let Xt=0;Xt<L.mipmaps.length;Xt++)it.__webglFramebuffer[Nt][Xt]=i.createFramebuffer()}else it.__webglFramebuffer[Nt]=i.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){it.__webglFramebuffer=[];for(let Nt=0;Nt<L.mipmaps.length;Nt++)it.__webglFramebuffer[Nt]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if(Yt)for(let Nt=0,Xt=wt.length;Nt<Xt;Nt++){const te=n.get(wt[Nt]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),r.memory.textures++)}if(B.samples>0&&Ot(B)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Nt=0;Nt<wt.length;Nt++){const Xt=wt[Nt];it.__webglColorRenderbuffer[Nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[Nt]);const te=s.convert(Xt.format,Xt.colorSpace),Mt=s.convert(Xt.type),It=_(Xt.internalFormat,te,Mt,Xt.colorSpace,B.isXRRenderTarget===!0),Ut=_t(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,It,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,it.__webglColorRenderbuffer[Nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(it.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),ct(i.TEXTURE_CUBE_MAP,L);for(let Nt=0;Nt<6;Nt++)if(L.mipmaps&&L.mipmaps.length>0)for(let Xt=0;Xt<L.mipmaps.length;Xt++)K(it.__webglFramebuffer[Nt][Xt],B,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Xt);else K(it.__webglFramebuffer[Nt],B,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);p(L)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Yt){for(let Nt=0,Xt=wt.length;Nt<Xt;Nt++){const te=wt[Nt],Mt=n.get(te);e.bindTexture(i.TEXTURE_2D,Mt.__webglTexture),ct(i.TEXTURE_2D,te),K(it.__webglFramebuffer,B,te,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,0),p(te)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Nt=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Nt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Nt,ft.__webglTexture),ct(Nt,L),L.mipmaps&&L.mipmaps.length>0)for(let Xt=0;Xt<L.mipmaps.length;Xt++)K(it.__webglFramebuffer[Xt],B,L,i.COLOR_ATTACHMENT0,Nt,Xt);else K(it.__webglFramebuffer,B,L,i.COLOR_ATTACHMENT0,Nt,0);p(L)&&m(Nt),e.unbindTexture()}B.depthBuffer&&Pt(B)}function ut(B){const L=B.textures;for(let it=0,ft=L.length;it<ft;it++){const wt=L[it];if(p(wt)){const pt=S(B),Yt=n.get(wt).__webglTexture;e.bindTexture(pt,Yt),m(pt),e.unbindTexture()}}}const W=[],P=[];function gt(B){if(B.samples>0){if(Ot(B)===!1){const L=B.textures,it=B.width,ft=B.height;let wt=i.COLOR_BUFFER_BIT;const pt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Yt=n.get(B),Nt=L.length>1;if(Nt)for(let Xt=0;Xt<L.length;Xt++)e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Xt=0;Xt<L.length;Xt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(wt|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(wt|=i.STENCIL_BUFFER_BIT)),Nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Yt.__webglColorRenderbuffer[Xt]);const te=n.get(L[Xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,it,ft,0,0,it,ft,wt,i.NEAREST),l===!0&&(W.length=0,P.length=0,W.push(i.COLOR_ATTACHMENT0+Xt),B.depthBuffer&&B.resolveDepthBuffer===!1&&(W.push(pt),P.push(pt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,W))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Nt)for(let Xt=0;Xt<L.length;Xt++){e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,Yt.__webglColorRenderbuffer[Xt]);const te=n.get(L[Xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){const L=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function _t(B){return Math.min(o.maxSamples,B.samples)}function Ot(B){const L=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Tt(B){const L=r.render.frame;d.get(B)!==L&&(d.set(B,L),B.update())}function Gt(B,L){const it=B.colorSpace,ft=B.format,wt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||it!==es&&it!==Ki&&(xn.getTransfer(it)===bn?(ft!==wi||wt!==Hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),L}function Bt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(h.width=B.naturalWidth||B.width,h.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(h.width=B.displayWidth,h.height=B.displayHeight):(h.width=B.width,h.height=B.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=R,this.setTexture2D=H,this.setTexture2DArray=V,this.setTexture3D=N,this.setTextureCube=z,this.rebindTextures=bt,this.setupRenderTarget=St,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=K,this.useMultisampledRTT=Ot}function z1(i,t){function e(n,o=Ki){let s;const r=xn.getTransfer(o);if(n===Hi)return i.UNSIGNED_BYTE;if(n===uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===g0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===p0)return i.BYTE;if(n===m0)return i.SHORT;if(n===Ss)return i.UNSIGNED_SHORT;if(n===dc)return i.INT;if(n===So)return i.UNSIGNED_INT;if(n===Ci)return i.FLOAT;if(n===As)return i.HALF_FLOAT;if(n===x0)return i.ALPHA;if(n===_0)return i.RGB;if(n===wi)return i.RGBA;if(n===M0)return i.LUMINANCE;if(n===v0)return i.LUMINANCE_ALPHA;if(n===qo)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===fc)return i.RED;if(n===pc)return i.RED_INTEGER;if(n===y0)return i.RG;if(n===mc)return i.RG_INTEGER;if(n===gc)return i.RGBA_INTEGER;if(n===lr||n===dr||n===ur||n===hr)if(r===bn)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===lr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===lr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pa||n===Ia||n===La||n===Da)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Pa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ia)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===La)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Da)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ua||n===Fa||n===Na)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ua||n===Fa)return r===bn?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Na)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oa||n===za||n===Ba||n===Ga||n===Ha||n===ka||n===Va||n===Wa||n===Xa||n===Ya||n===$a||n===qa||n===Za||n===Ja)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Oa)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===za)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ba)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ga)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ha)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ka)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Va)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wa)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xa)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ya)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$a)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qa)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Za)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fr||n===Ka||n===ja)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===fr)return r===bn?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ka)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ja)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===S0||n===Qa||n===tc||n===ec)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===fr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Qa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ec)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const B1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G1=`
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

}`;class H1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const o=new Zn,s=t.properties.get(o);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ki({vertexShader:B1,fragmentShader:G1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new O(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class k1 extends os{constructor(t,e){super();const n=this;let o=null,s=1,r=null,a="local-floor",l=1,h=null,d=null,u=null,c=null,f=null,g=null;const x=new H1,p=e.getContextAttributes();let m=null,S=null;const _=[],y=[],A=new le;let w=null;const E=new ci;E.viewport=new En;const C=new ci;C.viewport=new En;const b=[E,C],M=new ah;let T=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let st=_[k];return st===void 0&&(st=new Yr,_[k]=st),st.getTargetRaySpace()},this.getControllerGrip=function(k){let st=_[k];return st===void 0&&(st=new Yr,_[k]=st),st.getGripSpace()},this.getHand=function(k){let st=_[k];return st===void 0&&(st=new Yr,_[k]=st),st.getHandSpace()};function F(k){const st=y.indexOf(k.inputSource);if(st===-1)return;const K=_[st];K!==void 0&&(K.update(k.inputSource,k.frame,h||r),K.dispatchEvent({type:k.type,data:k.inputSource}))}function D(){o.removeEventListener("select",F),o.removeEventListener("selectstart",F),o.removeEventListener("selectend",F),o.removeEventListener("squeeze",F),o.removeEventListener("squeezestart",F),o.removeEventListener("squeezeend",F),o.removeEventListener("end",D),o.removeEventListener("inputsourceschange",H);for(let k=0;k<_.length;k++){const st=y[k];st!==null&&(y[k]=null,_[k].disconnect(st))}T=null,R=null,x.reset(),t.setRenderTarget(m),f=null,c=null,u=null,o=null,S=null,J.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(k){h=k},this.getBaseLayer=function(){return c!==null?c:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(k){if(o=k,o!==null){if(m=t.getRenderTarget(),o.addEventListener("select",F),o.addEventListener("selectstart",F),o.addEventListener("selectend",F),o.addEventListener("squeeze",F),o.addEventListener("squeezestart",F),o.addEventListener("squeezeend",F),o.addEventListener("end",D),o.addEventListener("inputsourceschange",H),p.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,ht=null,yt=null;p.depth&&(yt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=p.stencil?ts:qo,ht=p.stencil?Qo:So);const Pt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:s};u=new XRWebGLBinding(o,e),c=u.createProjectionLayer(Pt),o.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),S=new wo(c.textureWidth,c.textureHeight,{format:wi,type:Hi,depthTexture:new U0(c.textureWidth,c.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{const K={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(o,e,K),o.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new wo(f.framebufferWidth,f.framebufferHeight,{format:wi,type:Hi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),h=null,r=await o.requestReferenceSpace(a),J.setContext(o),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(k){for(let st=0;st<k.removed.length;st++){const K=k.removed[st],ht=y.indexOf(K);ht>=0&&(y[ht]=null,_[ht].disconnect(K))}for(let st=0;st<k.added.length;st++){const K=k.added[st];let ht=y.indexOf(K);if(ht===-1){for(let Pt=0;Pt<_.length;Pt++)if(Pt>=y.length){y.push(K),ht=Pt;break}else if(y[Pt]===null){y[Pt]=K,ht=Pt;break}if(ht===-1)break}const yt=_[ht];yt&&yt.connect(K)}}const V=new Z,N=new Z;function z(k,st,K){V.setFromMatrixPosition(st.matrixWorld),N.setFromMatrixPosition(K.matrixWorld);const ht=V.distanceTo(N),yt=st.projectionMatrix.elements,Pt=K.projectionMatrix.elements,bt=yt[14]/(yt[10]-1),St=yt[14]/(yt[10]+1),ut=(yt[9]+1)/yt[5],W=(yt[9]-1)/yt[5],P=(yt[8]-1)/yt[0],gt=(Pt[8]+1)/Pt[0],_t=bt*P,Ot=bt*gt,Tt=ht/(-P+gt),Gt=Tt*-P;if(st.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Gt),k.translateZ(Tt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),yt[10]===-1)k.projectionMatrix.copy(st.projectionMatrix),k.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Bt=bt+Tt,B=St+Tt,L=_t-Gt,it=Ot+(ht-Gt),ft=ut*St/B*Bt,wt=W*St/B*Bt;k.projectionMatrix.makePerspective(L,it,ft,wt,Bt,B),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function X(k,st){st===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(st.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(o===null)return;let st=k.near,K=k.far;x.texture!==null&&(x.depthNear>0&&(st=x.depthNear),x.depthFar>0&&(K=x.depthFar)),M.near=C.near=E.near=st,M.far=C.far=E.far=K,(T!==M.near||R!==M.far)&&(o.updateRenderState({depthNear:M.near,depthFar:M.far}),T=M.near,R=M.far),E.layers.mask=k.layers.mask|2,C.layers.mask=k.layers.mask|4,M.layers.mask=E.layers.mask|C.layers.mask;const ht=k.parent,yt=M.cameras;X(M,ht);for(let Pt=0;Pt<yt.length;Pt++)X(yt[Pt],ht);yt.length===2?z(M,E,C):M.projectionMatrix.copy(E.projectionMatrix),j(k,M,ht)};function j(k,st,K){K===null?k.matrix.copy(st.matrixWorld):(k.matrix.copy(K.matrixWorld),k.matrix.invert(),k.matrix.multiply(st.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(st.projectionMatrix),k.projectionMatrixInverse.copy(st.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=nc*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(c===null&&f===null))return l},this.setFoveation=function(k){l=k,c!==null&&(c.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let nt=null;function ct(k,st){if(d=st.getViewerPose(h||r),g=st,d!==null){const K=d.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let ht=!1;K.length!==M.cameras.length&&(M.cameras.length=0,ht=!0);for(let bt=0;bt<K.length;bt++){const St=K[bt];let ut=null;if(f!==null)ut=f.getViewport(St);else{const P=u.getViewSubImage(c,St);ut=P.viewport,bt===0&&(t.setRenderTargetTextures(S,P.colorTexture,c.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(S))}let W=b[bt];W===void 0&&(W=new ci,W.layers.enable(bt),W.viewport=new En,b[bt]=W),W.matrix.fromArray(St.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(St.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(ut.x,ut.y,ut.width,ut.height),bt===0&&(M.matrix.copy(W.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ht===!0&&M.cameras.push(W)}const yt=o.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&u){const bt=u.getDepthInformation(K[0]);bt&&bt.isValid&&bt.texture&&x.init(t,bt,o.renderState)}}for(let K=0;K<_.length;K++){const ht=y[K],yt=_[K];ht!==null&&yt!==void 0&&yt.update(ht,st,h||r)}nt&&nt(k,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const J=new W0;J.setAnimationLoop(ct),this.setAnimationLoop=function(k){nt=k},this.dispose=function(){}}}const uo=new Pi,V1=new wn;function W1(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,P0(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function o(p,m,S,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),d(p,m)):m.isMeshStandardMaterial?(s(p,m),c(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,S,_):m.isSpriteMaterial?h(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ti&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ti&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const S=t.get(m),_=S.envMap,y=S.envMapRotation;_&&(p.envMap.value=_,uo.copy(y),uo.x*=-1,uo.y*=-1,uo.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(uo.y*=-1,uo.z*=-1),p.envMapRotation.value.setFromMatrix4(V1.makeRotationFromEuler(uo)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=_*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function c(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,S){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ti&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const S=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:o}}function X1(i,t,e,n){let o={},s={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,_){const y=_.program;n.uniformBlockBinding(S,y)}function h(S,_){let y=o[S.id];y===void 0&&(g(S),y=d(S),o[S.id]=y,S.addEventListener("dispose",p));const A=_.program;n.updateUBOMapping(S,A);const w=t.render.frame;s[S.id]!==w&&(c(S),s[S.id]=w)}function d(S){const _=u();S.__bindingPointIndex=_;const y=i.createBuffer(),A=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let S=0;S<a;S++)if(r.indexOf(S)===-1)return r.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(S){const _=o[S.id],y=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,E=y.length;w<E;w++){const C=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,M=C.length;b<M;b++){const T=C[b];if(f(T,w,b,A)===!0){const R=T.__offset,F=Array.isArray(T.value)?T.value:[T.value];let D=0;for(let H=0;H<F.length;H++){const V=F[H],N=x(V);typeof V=="number"||typeof V=="boolean"?(T.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,R+D,T.__data)):V.isMatrix3?(T.__data[0]=V.elements[0],T.__data[1]=V.elements[1],T.__data[2]=V.elements[2],T.__data[3]=0,T.__data[4]=V.elements[3],T.__data[5]=V.elements[4],T.__data[6]=V.elements[5],T.__data[7]=0,T.__data[8]=V.elements[6],T.__data[9]=V.elements[7],T.__data[10]=V.elements[8],T.__data[11]=0):(V.toArray(T.__data,D),D+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,_,y,A){const w=S.value,E=_+"_"+y;if(A[E]===void 0)return typeof w=="number"||typeof w=="boolean"?A[E]=w:A[E]=w.clone(),!0;{const C=A[E];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return A[E]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(S){const _=S.uniforms;let y=0;const A=16;for(let E=0,C=_.length;E<C;E++){const b=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,T=b.length;M<T;M++){const R=b[M],F=Array.isArray(R.value)?R.value:[R.value];for(let D=0,H=F.length;D<H;D++){const V=F[D],N=x(V),z=y%A,X=z%N.boundary,j=z+X;y+=X,j!==0&&A-j<N.storage&&(y+=A-j),R.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=N.storage}}}const w=y%A;return w>0&&(y+=A-w),S.__size=y,S.__cache={},this}function x(S){const _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function p(S){const _=S.target;_.removeEventListener("dispose",p);const y=r.indexOf(_.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(o[_.id]),delete o[_.id],delete s[_.id]}function m(){for(const S in o)i.deleteBuffer(o[S]);r=[],o={},s={}}return{bind:l,update:h,dispose:m}}class Y1{constructor(t={}){const{canvas:e=Nd(),context:n=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:c=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const S=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=to,this.toneMappingExposure=1;const y=this;let A=!1,w=0,E=0,C=null,b=-1,M=null;const T=new En,R=new En;let F=null;const D=new an(0);let H=0,V=e.width,N=e.height,z=1,X=null,j=null;const nt=new En(0,0,V,N),ct=new En(0,0,V,N);let J=!1;const k=new Sc;let st=!1,K=!1;this.transmissionResolutionScale=1;const ht=new wn,yt=new wn,Pt=new Z,bt=new En,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function W(){return C===null?z:1}let P=n;function gt(I,Q){return e.getContext(I,Q)}try{const I={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${lc}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",et,!1),e.addEventListener("webglcontextcreationerror",xt,!1),P===null){const Q="webgl2";if(P=gt(Q,I),P===null)throw gt(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let _t,Ot,Tt,Gt,Bt,B,L,it,ft,wt,pt,Yt,Nt,Xt,te,Mt,It,Ut,qt,Ft,lt,Rt,zt,G;function ot(){_t=new nm(P),_t.init(),Rt=new z1(P,_t),Ot=new Zp(P,_t,t,Rt),Tt=new N1(P,_t),Ot.reverseDepthBuffer&&c&&Tt.buffers.depth.setReversed(!0),Gt=new sm(P),Bt=new w1,B=new O1(P,_t,Tt,Bt,Ot,Rt,Gt),L=new Kp(y),it=new em(y),ft=new dh(P),zt=new $p(P,ft),wt=new im(P,ft,Gt,zt),pt=new am(P,wt,ft,Gt),qt=new rm(P,Ot,B),Mt=new Jp(Bt),Yt=new S1(y,L,it,_t,Ot,zt,Mt),Nt=new W1(y,Bt),Xt=new T1,te=new I1(_t),Ut=new Yp(y,L,it,Tt,pt,f,l),It=new U1(y,pt,Ot),G=new X1(P,Gt,Ot,Tt),Ft=new qp(P,_t,Gt),lt=new om(P,_t,Gt),Gt.programs=Yt.programs,y.capabilities=Ot,y.extensions=_t,y.properties=Bt,y.renderLists=Xt,y.shadowMap=It,y.state=Tt,y.info=Gt}ot();const q=new k1(y,P);this.xr=q,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const I=_t.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=_t.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(I){I!==void 0&&(z=I,this.setSize(V,N,!1))},this.getSize=function(I){return I.set(V,N)},this.setSize=function(I,Q,at=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=I,N=Q,e.width=Math.floor(I*z),e.height=Math.floor(Q*z),at===!0&&(e.style.width=I+"px",e.style.height=Q+"px"),this.setViewport(0,0,I,Q)},this.getDrawingBufferSize=function(I){return I.set(V*z,N*z).floor()},this.setDrawingBufferSize=function(I,Q,at){V=I,N=Q,z=at,e.width=Math.floor(I*at),e.height=Math.floor(Q*at),this.setViewport(0,0,I,Q)},this.getCurrentViewport=function(I){return I.copy(T)},this.getViewport=function(I){return I.copy(nt)},this.setViewport=function(I,Q,at,Y){I.isVector4?nt.set(I.x,I.y,I.z,I.w):nt.set(I,Q,at,Y),Tt.viewport(T.copy(nt).multiplyScalar(z).round())},this.getScissor=function(I){return I.copy(ct)},this.setScissor=function(I,Q,at,Y){I.isVector4?ct.set(I.x,I.y,I.z,I.w):ct.set(I,Q,at,Y),Tt.scissor(R.copy(ct).multiplyScalar(z).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(I){Tt.setScissorTest(J=I)},this.setOpaqueSort=function(I){X=I},this.setTransparentSort=function(I){j=I},this.getClearColor=function(I){return I.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(I=!0,Q=!0,at=!0){let Y=0;if(I){let U=!1;if(C!==null){const $=C.texture.format;U=$===gc||$===mc||$===pc}if(U){const $=C.texture.type,tt=$===Hi||$===So||$===Ss||$===Qo||$===uc||$===hc,dt=Ut.getClearColor(),mt=Ut.getClearAlpha(),Ht=dt.r,Lt=dt.g,Dt=dt.b;tt?(g[0]=Ht,g[1]=Lt,g[2]=Dt,g[3]=mt,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Ht,x[1]=Lt,x[2]=Dt,x[3]=mt,P.clearBufferiv(P.COLOR,0,x))}else Y|=P.COLOR_BUFFER_BIT}Q&&(Y|=P.DEPTH_BUFFER_BIT),at&&(Y|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",et,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ut.dispose(),Xt.dispose(),te.dispose(),Bt.dispose(),L.dispose(),it.dispose(),pt.dispose(),zt.dispose(),G.dispose(),Yt.dispose(),q.dispose(),q.removeEventListener("sessionstart",de),q.removeEventListener("sessionend",Se),he.stop()};function rt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function et(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const I=Gt.autoReset,Q=It.enabled,at=It.autoUpdate,Y=It.needsUpdate,U=It.type;ot(),Gt.autoReset=I,It.enabled=Q,It.autoUpdate=at,It.needsUpdate=Y,It.type=U}function xt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function At(I){const Q=I.target;Q.removeEventListener("dispose",At),jt(Q)}function jt(I){$t(I),Bt.remove(I)}function $t(I){const Q=Bt.get(I).programs;Q!==void 0&&(Q.forEach(function(at){Yt.releaseProgram(at)}),I.isShaderMaterial&&Yt.releaseShaderCache(I))}this.renderBufferDirect=function(I,Q,at,Y,U,$){Q===null&&(Q=St);const tt=U.isMesh&&U.matrixWorld.determinant()<0,dt=Et(I,Q,at,Y,U);Tt.setMaterial(Y,tt);let mt=at.index,Ht=1;if(Y.wireframe===!0){if(mt=wt.getWireframeAttribute(at),mt===void 0)return;Ht=2}const Lt=at.drawRange,Dt=at.attributes.position;let Zt=Lt.start*Ht,Te=(Lt.start+Lt.count)*Ht;$!==null&&(Zt=Math.max(Zt,$.start*Ht),Te=Math.min(Te,($.start+$.count)*Ht)),mt!==null?(Zt=Math.max(Zt,0),Te=Math.min(Te,mt.count)):Dt!=null&&(Zt=Math.max(Zt,0),Te=Math.min(Te,Dt.count));const ye=Te-Zt;if(ye<0||ye===1/0)return;zt.setup(U,Y,dt,at,mt);let Re,Ee=Ft;if(mt!==null&&(Re=ft.get(mt),Ee=lt,Ee.setIndex(Re)),U.isMesh)Y.wireframe===!0?(Tt.setLineWidth(Y.wireframeLinewidth*W()),Ee.setMode(P.LINES)):Ee.setMode(P.TRIANGLES);else if(U.isLine){let oe=Y.linewidth;oe===void 0&&(oe=1),Tt.setLineWidth(oe*W()),U.isLineSegments?Ee.setMode(P.LINES):U.isLineLoop?Ee.setMode(P.LINE_LOOP):Ee.setMode(P.LINE_STRIP)}else U.isPoints?Ee.setMode(P.POINTS):U.isSprite&&Ee.setMode(P.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)po("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(_t.get("WEBGL_multi_draw"))Ee.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const oe=U._multiDrawStarts,Ke=U._multiDrawCounts,Ct=U._multiDrawCount,ae=mt?ft.get(mt).bytesPerElement:1,De=Bt.get(Y).currentProgram.getUniforms();for(let Le=0;Le<Ct;Le++)De.setValue(P,"_gl_DrawID",Le),Ee.render(oe[Le]/ae,Ke[Le])}else if(U.isInstancedMesh)Ee.renderInstances(Zt,ye,U.count);else if(at.isInstancedBufferGeometry){const oe=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Ke=Math.min(at.instanceCount,oe);Ee.renderInstances(Zt,ye,Ke)}else Ee.render(Zt,ye)};function Jt(I,Q,at){I.transparent===!0&&I.side===_n&&I.forceSinglePass===!1?(I.side=ti,I.needsUpdate=!0,Me(I,Q,at),I.side=io,I.needsUpdate=!0,Me(I,Q,at),I.side=_n):Me(I,Q,at)}this.compile=function(I,Q,at=null){at===null&&(at=I),m=te.get(at),m.init(Q),_.push(m),at.traverseVisible(function(U){U.isLight&&U.layers.test(Q.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),I!==at&&I.traverseVisible(function(U){U.isLight&&U.layers.test(Q.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),m.setupLights();const Y=new Set;return I.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const $=U.material;if($)if(Array.isArray($))for(let tt=0;tt<$.length;tt++){const dt=$[tt];Jt(dt,at,U),Y.add(dt)}else Jt($,at,U),Y.add($)}),m=_.pop(),Y},this.compileAsync=function(I,Q,at=null){const Y=this.compile(I,Q,at);return new Promise(U=>{function $(){if(Y.forEach(function(tt){Bt.get(tt).currentProgram.isReady()&&Y.delete(tt)}),Y.size===0){U(I);return}setTimeout($,10)}_t.get("KHR_parallel_shader_compile")!==null?$():setTimeout($,10)})};let fe=null;function Vt(I){fe&&fe(I)}function de(){he.stop()}function Se(){he.start()}const he=new W0;he.setAnimationLoop(Vt),typeof self<"u"&&he.setContext(self),this.setAnimationLoop=function(I){fe=I,q.setAnimationLoop(I),I===null?he.stop():he.start()},q.addEventListener("sessionstart",de),q.addEventListener("sessionend",Se),this.render=function(I,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(Q),Q=q.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,Q,C),m=te.get(I,_.length),m.init(Q),_.push(m),yt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),k.setFromProjectionMatrix(yt),K=this.localClippingEnabled,st=Mt.init(this.clippingPlanes,K),p=Xt.get(I,S.length),p.init(),S.push(p),q.enabled===!0&&q.isPresenting===!0){const $=y.xr.getDepthSensingMesh();$!==null&&se($,Q,-1/0,y.sortObjects)}se(I,Q,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(X,j),ut=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,ut&&Ut.addToRenderList(p,I),this.info.render.frame++,st===!0&&Mt.beginShadows();const at=m.state.shadowsArray;It.render(at,I,Q),st===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=p.opaque,U=p.transmissive;if(m.setupLights(),Q.isArrayCamera){const $=Q.cameras;if(U.length>0)for(let tt=0,dt=$.length;tt<dt;tt++){const mt=$[tt];Ce(Y,U,I,mt)}ut&&Ut.render(I);for(let tt=0,dt=$.length;tt<dt;tt++){const mt=$[tt];be(p,I,mt,mt.viewport)}}else U.length>0&&Ce(Y,U,I,Q),ut&&Ut.render(I),be(p,I,Q);C!==null&&E===0&&(B.updateMultisampleRenderTarget(C),B.updateRenderTargetMipmap(C)),I.isScene===!0&&I.onAfterRender(y,I,Q),zt.resetDefaultState(),b=-1,M=null,_.pop(),_.length>0?(m=_[_.length-1],st===!0&&Mt.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?p=S[S.length-1]:p=null};function se(I,Q,at,Y){if(I.visible===!1)return;if(I.layers.test(Q.layers)){if(I.isGroup)at=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Q);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||k.intersectsSprite(I)){Y&&bt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(yt);const tt=pt.update(I),dt=I.material;dt.visible&&p.push(I,tt,dt,at,bt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||k.intersectsObject(I))){const tt=pt.update(I),dt=I.material;if(Y&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),bt.copy(I.boundingSphere.center)):(tt.boundingSphere===null&&tt.computeBoundingSphere(),bt.copy(tt.boundingSphere.center)),bt.applyMatrix4(I.matrixWorld).applyMatrix4(yt)),Array.isArray(dt)){const mt=tt.groups;for(let Ht=0,Lt=mt.length;Ht<Lt;Ht++){const Dt=mt[Ht],Zt=dt[Dt.materialIndex];Zt&&Zt.visible&&p.push(I,tt,Zt,at,bt.z,Dt)}}else dt.visible&&p.push(I,tt,dt,at,bt.z,null)}}const $=I.children;for(let tt=0,dt=$.length;tt<dt;tt++)se($[tt],Q,at,Y)}function be(I,Q,at,Y){const U=I.opaque,$=I.transmissive,tt=I.transparent;m.setupLightsView(at),st===!0&&Mt.setGlobalState(y.clippingPlanes,at),Y&&Tt.viewport(T.copy(Y)),U.length>0&&Wt(U,Q,at),$.length>0&&Wt($,Q,at),tt.length>0&&Wt(tt,Q,at),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Ce(I,Q,at,Y){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new wo(1,1,{generateMipmaps:!0,type:_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float")?As:Hi,minFilter:yo,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xn.workingColorSpace}));const $=m.state.transmissionRenderTarget[Y.id],tt=Y.viewport||T;$.setSize(tt.z*y.transmissionResolutionScale,tt.w*y.transmissionResolutionScale);const dt=y.getRenderTarget();y.setRenderTarget($),y.getClearColor(D),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),ut&&Ut.render(at);const mt=y.toneMapping;y.toneMapping=to;const Ht=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),st===!0&&Mt.setGlobalState(y.clippingPlanes,Y),Wt(I,at,Y),B.updateMultisampleRenderTarget($),B.updateRenderTargetMipmap($),_t.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let Dt=0,Zt=Q.length;Dt<Zt;Dt++){const Te=Q[Dt],ye=Te.object,Re=Te.geometry,Ee=Te.material,oe=Te.group;if(Ee.side===_n&&ye.layers.test(Y.layers)){const Ke=Ee.side;Ee.side=ti,Ee.needsUpdate=!0,_e(ye,at,Y,Re,Ee,oe),Ee.side=Ke,Ee.needsUpdate=!0,Lt=!0}}Lt===!0&&(B.updateMultisampleRenderTarget($),B.updateRenderTargetMipmap($))}y.setRenderTarget(dt),y.setClearColor(D,H),Ht!==void 0&&(Y.viewport=Ht),y.toneMapping=mt}function Wt(I,Q,at){const Y=Q.isScene===!0?Q.overrideMaterial:null;for(let U=0,$=I.length;U<$;U++){const tt=I[U],dt=tt.object,mt=tt.geometry,Ht=Y===null?tt.material:Y,Lt=tt.group;dt.layers.test(at.layers)&&_e(dt,Q,at,mt,Ht,Lt)}}function _e(I,Q,at,Y,U,$){I.onBeforeRender(y,Q,at,Y,U,$),I.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),U.onBeforeRender(y,Q,at,Y,I,$),U.transparent===!0&&U.side===_n&&U.forceSinglePass===!1?(U.side=ti,U.needsUpdate=!0,y.renderBufferDirect(at,Q,Y,U,I,$),U.side=io,U.needsUpdate=!0,y.renderBufferDirect(at,Q,Y,U,I,$),U.side=_n):y.renderBufferDirect(at,Q,Y,U,I,$),I.onAfterRender(y,Q,at,Y,U,$)}function Me(I,Q,at){Q.isScene!==!0&&(Q=St);const Y=Bt.get(I),U=m.state.lights,$=m.state.shadowsArray,tt=U.state.version,dt=Yt.getParameters(I,U.state,$,Q,at),mt=Yt.getProgramCacheKey(dt);let Ht=Y.programs;Y.environment=I.isMeshStandardMaterial?Q.environment:null,Y.fog=Q.fog,Y.envMap=(I.isMeshStandardMaterial?it:L).get(I.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&I.envMap===null?Q.environmentRotation:I.envMapRotation,Ht===void 0&&(I.addEventListener("dispose",At),Ht=new Map,Y.programs=Ht);let Lt=Ht.get(mt);if(Lt!==void 0){if(Y.currentProgram===Lt&&Y.lightsStateVersion===tt)return Je(I,dt),Lt}else dt.uniforms=Yt.getUniforms(I),I.onBeforeCompile(dt,y),Lt=Yt.acquireProgram(dt,mt),Ht.set(mt,Lt),Y.uniforms=dt.uniforms;const Dt=Y.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Dt.clippingPlanes=Mt.uniform),Je(I,dt),Y.needsLights=ie(I),Y.lightsStateVersion=tt,Y.needsLights&&(Dt.ambientLightColor.value=U.state.ambient,Dt.lightProbe.value=U.state.probe,Dt.directionalLights.value=U.state.directional,Dt.directionalLightShadows.value=U.state.directionalShadow,Dt.spotLights.value=U.state.spot,Dt.spotLightShadows.value=U.state.spotShadow,Dt.rectAreaLights.value=U.state.rectArea,Dt.ltc_1.value=U.state.rectAreaLTC1,Dt.ltc_2.value=U.state.rectAreaLTC2,Dt.pointLights.value=U.state.point,Dt.pointLightShadows.value=U.state.pointShadow,Dt.hemisphereLights.value=U.state.hemi,Dt.directionalShadowMap.value=U.state.directionalShadowMap,Dt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Dt.spotShadowMap.value=U.state.spotShadowMap,Dt.spotLightMatrix.value=U.state.spotLightMatrix,Dt.spotLightMap.value=U.state.spotLightMap,Dt.pointShadowMap.value=U.state.pointShadowMap,Dt.pointShadowMatrix.value=U.state.pointShadowMatrix),Y.currentProgram=Lt,Y.uniformsList=null,Lt}function Pe(I){if(I.uniformsList===null){const Q=I.currentProgram.getUniforms();I.uniformsList=mr.seqWithValue(Q.seq,I.uniforms)}return I.uniformsList}function Je(I,Q){const at=Bt.get(I);at.outputColorSpace=Q.outputColorSpace,at.batching=Q.batching,at.batchingColor=Q.batchingColor,at.instancing=Q.instancing,at.instancingColor=Q.instancingColor,at.instancingMorph=Q.instancingMorph,at.skinning=Q.skinning,at.morphTargets=Q.morphTargets,at.morphNormals=Q.morphNormals,at.morphColors=Q.morphColors,at.morphTargetsCount=Q.morphTargetsCount,at.numClippingPlanes=Q.numClippingPlanes,at.numIntersection=Q.numClipIntersection,at.vertexAlphas=Q.vertexAlphas,at.vertexTangents=Q.vertexTangents,at.toneMapping=Q.toneMapping}function Et(I,Q,at,Y,U){Q.isScene!==!0&&(Q=St),B.resetTextureUnits();const $=Q.fog,tt=Y.isMeshStandardMaterial?Q.environment:null,dt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:es,mt=(Y.isMeshStandardMaterial?it:L).get(Y.envMap||tt),Ht=Y.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Lt=!!at.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Dt=!!at.morphAttributes.position,Zt=!!at.morphAttributes.normal,Te=!!at.morphAttributes.color;let ye=to;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ye=y.toneMapping);const Re=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Ee=Re!==void 0?Re.length:0,oe=Bt.get(Y),Ke=m.state.lights;if(st===!0&&(K===!0||I!==M)){const Ie=I===M&&Y.id===b;Mt.setState(Y,I,Ie)}let Ct=!1;Y.version===oe.__version?(oe.needsLights&&oe.lightsStateVersion!==Ke.state.version||oe.outputColorSpace!==dt||U.isBatchedMesh&&oe.batching===!1||!U.isBatchedMesh&&oe.batching===!0||U.isBatchedMesh&&oe.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&oe.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&oe.instancing===!1||!U.isInstancedMesh&&oe.instancing===!0||U.isSkinnedMesh&&oe.skinning===!1||!U.isSkinnedMesh&&oe.skinning===!0||U.isInstancedMesh&&oe.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&oe.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&oe.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&oe.instancingMorph===!1&&U.morphTexture!==null||oe.envMap!==mt||Y.fog===!0&&oe.fog!==$||oe.numClippingPlanes!==void 0&&(oe.numClippingPlanes!==Mt.numPlanes||oe.numIntersection!==Mt.numIntersection)||oe.vertexAlphas!==Ht||oe.vertexTangents!==Lt||oe.morphTargets!==Dt||oe.morphNormals!==Zt||oe.morphColors!==Te||oe.toneMapping!==ye||oe.morphTargetsCount!==Ee)&&(Ct=!0):(Ct=!0,oe.__version=Y.version);let ae=oe.currentProgram;Ct===!0&&(ae=Me(Y,Q,U));let De=!1,Le=!1,$e=!1;const ue=ae.getUniforms(),we=oe.uniforms;if(Tt.useProgram(ae.program)&&(De=!0,Le=!0,$e=!0),Y.id!==b&&(b=Y.id,Le=!0),De||M!==I){Tt.buffers.depth.getReversed()?(ht.copy(I.projectionMatrix),zd(ht),Bd(ht),ue.setValue(P,"projectionMatrix",ht)):ue.setValue(P,"projectionMatrix",I.projectionMatrix),ue.setValue(P,"viewMatrix",I.matrixWorldInverse);const ee=ue.map.cameraPosition;ee!==void 0&&ee.setValue(P,Pt.setFromMatrixPosition(I.matrixWorld)),Ot.logarithmicDepthBuffer&&ue.setValue(P,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ue.setValue(P,"isOrthographic",I.isOrthographicCamera===!0),M!==I&&(M=I,Le=!0,$e=!0)}if(U.isSkinnedMesh){ue.setOptional(P,U,"bindMatrix"),ue.setOptional(P,U,"bindMatrixInverse");const Ie=U.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ue.setValue(P,"boneTexture",Ie.boneTexture,B))}U.isBatchedMesh&&(ue.setOptional(P,U,"batchingTexture"),ue.setValue(P,"batchingTexture",U._matricesTexture,B),ue.setOptional(P,U,"batchingIdTexture"),ue.setValue(P,"batchingIdTexture",U._indirectTexture,B),ue.setOptional(P,U,"batchingColorTexture"),U._colorsTexture!==null&&ue.setValue(P,"batchingColorTexture",U._colorsTexture,B));const Ve=at.morphAttributes;if((Ve.position!==void 0||Ve.normal!==void 0||Ve.color!==void 0)&&qt.update(U,at,ae),(Le||oe.receiveShadow!==U.receiveShadow)&&(oe.receiveShadow=U.receiveShadow,ue.setValue(P,"receiveShadow",U.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(we.envMap.value=mt,we.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&Q.environment!==null&&(we.envMapIntensity.value=Q.environmentIntensity),Le&&(ue.setValue(P,"toneMappingExposure",y.toneMappingExposure),oe.needsLights&&Kt(we,$e),$&&Y.fog===!0&&Nt.refreshFogUniforms(we,$),Nt.refreshMaterialUniforms(we,Y,z,N,m.state.transmissionRenderTarget[I.id]),mr.upload(P,Pe(oe),we,B)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(mr.upload(P,Pe(oe),we,B),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ue.setValue(P,"center",U.center),ue.setValue(P,"modelViewMatrix",U.modelViewMatrix),ue.setValue(P,"normalMatrix",U.normalMatrix),ue.setValue(P,"modelMatrix",U.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Ie=Y.uniformsGroups;for(let ee=0,Ne=Ie.length;ee<Ne;ee++){const kt=Ie[ee];G.update(kt,ae),G.bind(kt,ae)}}return ae}function Kt(I,Q){I.ambientLightColor.needsUpdate=Q,I.lightProbe.needsUpdate=Q,I.directionalLights.needsUpdate=Q,I.directionalLightShadows.needsUpdate=Q,I.pointLights.needsUpdate=Q,I.pointLightShadows.needsUpdate=Q,I.spotLights.needsUpdate=Q,I.spotLightShadows.needsUpdate=Q,I.rectAreaLights.needsUpdate=Q,I.hemisphereLights.needsUpdate=Q}function ie(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,Q,at){Bt.get(I.texture).__webglTexture=Q,Bt.get(I.depthTexture).__webglTexture=at;const Y=Bt.get(I);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=at===void 0,Y.__autoAllocateDepthBuffer||_t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,Q){const at=Bt.get(I);at.__webglFramebuffer=Q,at.__useDefaultFramebuffer=Q===void 0};const Ae=P.createFramebuffer();this.setRenderTarget=function(I,Q=0,at=0){C=I,w=Q,E=at;let Y=!0,U=null,$=!1,tt=!1;if(I){const mt=Bt.get(I);if(mt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(P.FRAMEBUFFER,null),Y=!1;else if(mt.__webglFramebuffer===void 0)B.setupRenderTarget(I);else if(mt.__hasExternalTextures)B.rebindTextures(I,Bt.get(I.texture).__webglTexture,Bt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Dt=I.depthTexture;if(mt.__boundDepthTexture!==Dt){if(Dt!==null&&Bt.has(Dt)&&(I.width!==Dt.image.width||I.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(I)}}const Ht=I.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(tt=!0);const Lt=Bt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Lt[Q])?U=Lt[Q][at]:U=Lt[Q],$=!0):I.samples>0&&B.useMultisampledRTT(I)===!1?U=Bt.get(I).__webglMultisampledFramebuffer:Array.isArray(Lt)?U=Lt[at]:U=Lt,T.copy(I.viewport),R.copy(I.scissor),F=I.scissorTest}else T.copy(nt).multiplyScalar(z).floor(),R.copy(ct).multiplyScalar(z).floor(),F=J;if(at!==0&&(U=Ae),Tt.bindFramebuffer(P.FRAMEBUFFER,U)&&Y&&Tt.drawBuffers(I,U),Tt.viewport(T),Tt.scissor(R),Tt.setScissorTest(F),$){const mt=Bt.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt.__webglTexture,at)}else if(tt){const mt=Bt.get(I.texture),Ht=Q;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,mt.__webglTexture,at,Ht)}else if(I!==null&&at!==0){const mt=Bt.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,mt.__webglTexture,at)}b=-1},this.readRenderTargetPixels=function(I,Q,at,Y,U,$,tt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=Bt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&tt!==void 0&&(dt=dt[tt]),dt){Tt.bindFramebuffer(P.FRAMEBUFFER,dt);try{const mt=I.texture,Ht=mt.format,Lt=mt.type;if(!Ot.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=I.width-Y&&at>=0&&at<=I.height-U&&P.readPixels(Q,at,Y,U,Rt.convert(Ht),Rt.convert(Lt),$)}finally{const mt=C!==null?Bt.get(C).__webglFramebuffer:null;Tt.bindFramebuffer(P.FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(I,Q,at,Y,U,$,tt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=Bt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&tt!==void 0&&(dt=dt[tt]),dt){const mt=I.texture,Ht=mt.format,Lt=mt.type;if(!Ot.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=I.width-Y&&at>=0&&at<=I.height-U){Tt.bindFramebuffer(P.FRAMEBUFFER,dt);const Dt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Dt),P.bufferData(P.PIXEL_PACK_BUFFER,$.byteLength,P.STREAM_READ),P.readPixels(Q,at,Y,U,Rt.convert(Ht),Rt.convert(Lt),0);const Zt=C!==null?Bt.get(C).__webglFramebuffer:null;Tt.bindFramebuffer(P.FRAMEBUFFER,Zt);const Te=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Od(P,Te,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Dt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,$),P.deleteBuffer(Dt),P.deleteSync(Te),$}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Q=null,at=0){I.isTexture!==!0&&(po("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,I=arguments[1]);const Y=Math.pow(2,-at),U=Math.floor(I.image.width*Y),$=Math.floor(I.image.height*Y),tt=Q!==null?Q.x:0,dt=Q!==null?Q.y:0;B.setTexture2D(I,0),P.copyTexSubImage2D(P.TEXTURE_2D,at,0,0,tt,dt,U,$),Tt.unbindTexture()};const ke=P.createFramebuffer(),Fe=P.createFramebuffer();this.copyTextureToTexture=function(I,Q,at=null,Y=null,U=0,$=null){I.isTexture!==!0&&(po("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,I=arguments[1],Q=arguments[2],$=arguments[3]||0,at=null),$===null&&(U!==0?(po("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),$=U,U=0):$=0);let tt,dt,mt,Ht,Lt,Dt,Zt,Te,ye;const Re=I.isCompressedTexture?I.mipmaps[$]:I.image;if(at!==null)tt=at.max.x-at.min.x,dt=at.max.y-at.min.y,mt=at.isBox3?at.max.z-at.min.z:1,Ht=at.min.x,Lt=at.min.y,Dt=at.isBox3?at.min.z:0;else{const Ve=Math.pow(2,-U);tt=Math.floor(Re.width*Ve),dt=Math.floor(Re.height*Ve),I.isDataArrayTexture?mt=Re.depth:I.isData3DTexture?mt=Math.floor(Re.depth*Ve):mt=1,Ht=0,Lt=0,Dt=0}Y!==null?(Zt=Y.x,Te=Y.y,ye=Y.z):(Zt=0,Te=0,ye=0);const Ee=Rt.convert(Q.format),oe=Rt.convert(Q.type);let Ke;Q.isData3DTexture?(B.setTexture3D(Q,0),Ke=P.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(B.setTexture2DArray(Q,0),Ke=P.TEXTURE_2D_ARRAY):(B.setTexture2D(Q,0),Ke=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Q.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,Q.unpackAlignment);const Ct=P.getParameter(P.UNPACK_ROW_LENGTH),ae=P.getParameter(P.UNPACK_IMAGE_HEIGHT),De=P.getParameter(P.UNPACK_SKIP_PIXELS),Le=P.getParameter(P.UNPACK_SKIP_ROWS),$e=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Re.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Re.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ht),P.pixelStorei(P.UNPACK_SKIP_ROWS,Lt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Dt);const ue=I.isDataArrayTexture||I.isData3DTexture,we=Q.isDataArrayTexture||Q.isData3DTexture;if(I.isDepthTexture){const Ve=Bt.get(I),Ie=Bt.get(Q),ee=Bt.get(Ve.__renderTarget),Ne=Bt.get(Ie.__renderTarget);Tt.bindFramebuffer(P.READ_FRAMEBUFFER,ee.__webglFramebuffer),Tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let kt=0;kt<mt;kt++)ue&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Bt.get(I).__webglTexture,U,Dt+kt),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Bt.get(Q).__webglTexture,$,ye+kt)),P.blitFramebuffer(Ht,Lt,tt,dt,Zt,Te,tt,dt,P.DEPTH_BUFFER_BIT,P.NEAREST);Tt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(U!==0||I.isRenderTargetTexture||Bt.has(I)){const Ve=Bt.get(I),Ie=Bt.get(Q);Tt.bindFramebuffer(P.READ_FRAMEBUFFER,ke),Tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Fe);for(let ee=0;ee<mt;ee++)ue?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ve.__webglTexture,U,Dt+ee):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ve.__webglTexture,U),we?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ie.__webglTexture,$,ye+ee):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ie.__webglTexture,$),U!==0?P.blitFramebuffer(Ht,Lt,tt,dt,Zt,Te,tt,dt,P.COLOR_BUFFER_BIT,P.NEAREST):we?P.copyTexSubImage3D(Ke,$,Zt,Te,ye+ee,Ht,Lt,tt,dt):P.copyTexSubImage2D(Ke,$,Zt,Te,Ht,Lt,tt,dt);Tt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else we?I.isDataTexture||I.isData3DTexture?P.texSubImage3D(Ke,$,Zt,Te,ye,tt,dt,mt,Ee,oe,Re.data):Q.isCompressedArrayTexture?P.compressedTexSubImage3D(Ke,$,Zt,Te,ye,tt,dt,mt,Ee,Re.data):P.texSubImage3D(Ke,$,Zt,Te,ye,tt,dt,mt,Ee,oe,Re):I.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,$,Zt,Te,tt,dt,Ee,oe,Re.data):I.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,$,Zt,Te,Re.width,Re.height,Ee,Re.data):P.texSubImage2D(P.TEXTURE_2D,$,Zt,Te,tt,dt,Ee,oe,Re);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ct),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ae),P.pixelStorei(P.UNPACK_SKIP_PIXELS,De),P.pixelStorei(P.UNPACK_SKIP_ROWS,Le),P.pixelStorei(P.UNPACK_SKIP_IMAGES,$e),$===0&&Q.generateMipmaps&&P.generateMipmap(Ke),Tt.unbindTexture()},this.copyTextureToTexture3D=function(I,Q,at=null,Y=null,U=0){return I.isTexture!==!0&&(po("WebGLRenderer: copyTextureToTexture3D function signature has changed."),at=arguments[0]||null,Y=arguments[1]||null,I=arguments[2],Q=arguments[3],U=arguments[4]||0),po('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,Q,at,Y,U)},this.initRenderTarget=function(I){Bt.get(I).__webglFramebuffer===void 0&&B.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?B.setTextureCube(I,0):I.isData3DTexture?B.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?B.setTexture2DArray(I,0):B.setTexture2D(I,0),Tt.unbindTexture()},this.resetState=function(){w=0,E=0,C=null,Tt.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=xn._getDrawingBufferColorSpace(t),e.unpackColorSpace=xn._getUnpackColorSpace()}}function Ti(i){let t=i>>>0;return function(){t+=1831565813;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}function ce(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function ze(i,t=!0){return i.wrapS=Gi,i.wrapT=Gi,i.anisotropy=8,t&&(i.colorSpace=rn),i.needsUpdate=!0,i}function is(i,t,e={}){const o=Ti(i),s=ce(512,512),r=ce(512,512),a=s.getContext("2d"),l=r.getContext("2d");a.fillStyle=t.mortar,a.fillRect(0,0,512,512),l.fillStyle="#383838",l.fillRect(0,0,512,512);const h=e.rows||14,d=512/h,u=e.gap||3.5;for(let c=0;c<h;c++){const f=c*d,g=d-u;let x=-o()*48;for(;x<560;){const p=e.ashlar?58+o()*54:38+o()*64,m=p-u,S=e.ashlar?(o()-.5)*1.6:(o()-.5)*4.5,_=e.ashlar?(o()-.5)*1.5:(o()-.5)*5,y=t.stones[Math.floor(o()*t.stones.length)],A=.86+o()*.28,w=Math.min(255,Math.max(0,Math.round(y[0]*A))),E=Math.min(255,Math.max(0,Math.round(y[1]*A))),C=Math.min(255,Math.max(0,Math.round(y[2]*A))),b=M=>{const T=x+M,R=f+S+u*.5,F=Math.max(8,g+_),D=e.ashlar?2.5:5.5;a.beginPath(),a.roundRect(T,R,m,F,D),a.fillStyle=`rgb(${w},${E},${C})`,a.fill();const H=a.createLinearGradient(T,R,T,R+F);H.addColorStop(0,"rgba(255,248,236,0.12)"),H.addColorStop(.75,"rgba(0,0,0,0)"),H.addColorStop(1,"rgba(0,0,0,0.22)"),a.fillStyle=H,a.fill();for(let N=0;N<5;N++){const z=T+o()*m,X=R+o()*F,j=1+o()*3;a.fillStyle=o()>.5?"rgba(255,250,240,0.06)":"rgba(30,28,22,0.09)",a.fillRect(z,X,j,j)}const V=Math.round(145+o()*90);l.beginPath(),l.roundRect(T,R,m,F,D),l.fillStyle=`rgb(${V},${V},${V})`,l.fill()};b(0),x<0&&b(512),x+m>512&&b(-512),x+=p}}for(let c=0;c<3600;c++){const f=o()*512,g=o()*512,x=.04+o()*.07;a.fillStyle=o()>.5?`rgba(255,248,230,${x})`:`rgba(25,22,18,${x})`,a.fillRect(f,g,1.5,1.5)}return{map:ze(new re(s),!0),bumpMap:ze(new re(r),!1)}}function cc(i,t="slate"){const n=Ti(i),o=ce(512,512),s=ce(512,512),r=o.getContext("2d"),a=s.getContext("2d");if(t==="slate"){r.fillStyle="#2d3135",r.fillRect(0,0,512,512),a.fillStyle="#303030",a.fillRect(0,0,512,512);const l=18,h=512/l;for(let d=0;d<l;d++){const u=d*h;let c=-30+d%2*18;for(;c<542;){const f=34+n()*26,g=h-2,x=66+Math.floor(n()*34),p=Math.floor(n()*10),m=Math.floor(n()*12),S=x+p,_=x+3+Math.floor(p*.5),y=x+m;r.fillStyle=`rgb(${S},${_},${y})`,r.fillRect(c,u,f-2,g),n()>.86&&(r.fillStyle=`rgba(116, 128, 72, ${.18+n()*.22})`,r.fillRect(c+n()*6,u+n()*6,f*.45,g*.45)),r.fillStyle="rgba(10, 12, 14, 0.45)",r.fillRect(c,u+g-3,f-2,3);const A=Math.round(130+n()*90);a.fillStyle=`rgb(${A},${A},${A})`,a.fillRect(c,u,f-2,g-2),c+=f}}}else{r.fillStyle="#5a3a29",r.fillRect(0,0,512,512),a.fillStyle="#404040",a.fillRect(0,0,512,512);const l=16,h=10,d=512/l,u=512/h;for(let c=0;c<h;c++)for(let f=0;f<l;f++){const g=f*d,x=c*u,p=n(),m=Math.round(145+p*38),S=Math.round(86+p*26),_=Math.round(56+p*18),y=r.createLinearGradient(g,x,g+d,x);y.addColorStop(0,`rgb(${m-32},${S-20},${_-14})`),y.addColorStop(.45,`rgb(${m+12},${S+8},${_+5})`),y.addColorStop(1,`rgb(${m-40},${S-26},${_-18})`),r.fillStyle=y,r.fillRect(g,x,d,u-2),r.fillStyle="rgba(20,10,5,0.4)",r.fillRect(g,x+u-4,d,4);const A=a.createLinearGradient(g,x,g+d,x);A.addColorStop(0,"#3a3a3a"),A.addColorStop(.5,"#eaeaea"),A.addColorStop(1,"#3a3a3a"),a.fillStyle=A,a.fillRect(g,x,d,u-2)}}return{map:ze(new re(o),!0),bumpMap:ze(new re(s),!1)}}function $1(){const t=Ti(99123),e=ce(256,256),n=e.getContext("2d");n.fillStyle="#808080",n.fillRect(0,0,256,256);for(let s=0;s<6e3;s++){const r=Math.round(90+t()*80);n.fillStyle=`rgb(${r},${r},${r})`;const a=1+t()*3;n.fillRect(t()*256,t()*256,a,a)}const o=ze(new re(e),!1);return o.repeat.set(90,90),o}function q1(){const t=[{mortar:"#8f8574",stones:[[176,162,141],[163,148,127],[184,173,152],[149,136,118]],opts:{rows:14,ashlar:!0,gap:3}},{mortar:"#77746d",stones:[[145,142,134],[130,127,120],[158,154,145],[120,118,112]],opts:{rows:15,ashlar:!1,gap:3.5}},{mortar:"#b2a896",stones:[[192,181,163],[176,165,148],[162,153,138],[200,190,174]],opts:{rows:13,ashlar:!1,gap:4.5}},{mortar:"#696054",stones:[[126,114,99],[112,102,89],[140,126,109],[104,94,82]],opts:{rows:16,ashlar:!1,gap:3.5}}].map((r,a)=>{const{map:l,bumpMap:h}=is(1e3+a*137,r,r.opts);return{map:l,bumpMap:h,createMaterial(d=1,u=1){const c=l.clone(),f=h.clone();return c.repeat.set(d,u),f.repeat.set(d,u),c.needsUpdate=!0,f.needsUpdate=!0,new vt({map:c,bumpMap:f,bumpScale:.08,roughness:.92,metalness:.02})}}}),e=cc(3001,"slate"),n=cc(3009,"tile"),o=[e,n],s=is(777,{mortar:"#887f70",stones:[[168,157,139],[154,144,127],[179,169,151],[146,137,121]]},{rows:18,ashlar:!0,gap:2.5});return{stones:t,roofs:o,churchStone:s,groundDetailBump:$1(),darkTimber:new vt({color:4928805,roughness:.88,metalness:.02}),oakDoor:new vt({color:3876376,roughness:.85,metalness:.05}),lintelStone:new vt({color:10787465,roughness:.9,metalness:.02}),darkGlass:new vt({color:1778730,roughness:.25,metalness:.35}),iron:new vt({color:2500650,roughness:.55,metalness:.72}),shutterColors:[new vt({color:3492666,roughness:.82}),new vt({color:6044712,roughness:.82}),new vt({color:3819862,roughness:.82})],belfryDark:new vt({color:1381394,roughness:.95}),highlightLineMat:new D0({color:15052138,transparent:!0,opacity:.9}),...Z1(),...K1(),...j1(),...Q1(),...tg(),...eg(),...ng(),...ig()}}function Z1(){const i=Ti(220194),t=512,e=ce(t,t),n=ce(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#904847",o.fillRect(0,0,t,t),s.fillStyle="#808080",s.fillRect(0,0,t,t);for(let M=0;M<65;M++){const T=i()*t,R=i()*t,F=36+i()*68,D=o.createRadialGradient(T,R,4,T,R,F),H=i()>.45;D.addColorStop(0,H?"rgba(164, 86, 80, 0.16)":"rgba(104, 48, 48, 0.18)"),D.addColorStop(1,"rgba(144, 72, 71, 0)"),o.fillStyle=D,o.fillRect(T-F,R-F,F*2,F*2)}for(let M=0;M<18e3;M++){const T=i()*t,R=i()*t,F=1.2+i()*3.1,D=i();D>.62?(o.fillStyle=`rgba(176, 98, 92, ${.22+i()*.25})`,s.fillStyle=`rgb(${200+Math.floor(i()*55)},${200+Math.floor(i()*55)},${200+Math.floor(i()*55)})`):D<.34?(o.fillStyle=`rgba(92, 42, 42, ${.25+i()*.28})`,s.fillStyle=`rgb(${40+Math.floor(i()*55)},${40+Math.floor(i()*55)},${40+Math.floor(i()*55)})`):(o.fillStyle=`rgba(146, 74, 72, ${.18+i()*.2})`,s.fillStyle=`rgb(${120+Math.floor(i()*45)},${120+Math.floor(i()*45)},${120+Math.floor(i()*45)})`),o.fillRect(T,R,F,F),s.fillRect(T,R,F,F)}const r=ze(new re(e),!0),a=ze(new re(n),!1),l=ce(512,64),h=l.getContext("2d");h.fillStyle="#eee9dd",h.fillRect(0,0,512,64),h.fillStyle="#b9b09e",h.fillRect(0,0,512,5),h.fillRect(0,59,512,5);for(let M=16;M<512;M+=32)h.fillStyle="#6f645d",h.beginPath(),h.arc(M,32,6.5,0,Math.PI*2),h.fill(),h.fillStyle="#dfd8ca",h.beginPath(),h.arc(M,32,2.8,0,Math.PI*2),h.fill(),h.fillStyle="#7e736b",h.beginPath(),h.moveTo(M+16,22),h.lineTo(M+21,32),h.lineTo(M+16,42),h.lineTo(M+11,32),h.closePath(),h.fill();const d=ze(new re(l),!0);d.repeat.set(9,1);const u=ce(256,64),c=u.getContext("2d");c.clearRect(0,0,256,64),c.fillStyle="#efeae0",c.fillRect(0,0,256,36),c.fillStyle="#cfc7b7",c.fillRect(0,32,256,5),c.fillStyle="#efeae0";for(let M=0;M<256;M+=16)c.fillRect(M+2,36,9,19);const f=ze(new re(u),!0);f.repeat.set(16,1);const g=ce(512,384),x=ce(512,384),p=g.getContext("2d"),m=x.getContext("2d");p.fillStyle="#6f472c",p.fillRect(0,0,512,384),m.fillStyle="#707070",m.fillRect(0,0,512,384);const S=32,_=512/S;for(let M=0;M<S;M++){const T=M*_,R=.88+i()*.24,F=Math.min(255,Math.round(126*R)),D=Math.min(255,Math.round(82*R)),H=Math.min(255,Math.round(52*R));p.fillStyle=`rgb(${F},${D},${H})`,p.fillRect(T+1,0,_-2.5,384),p.fillStyle="rgba(28, 16, 8, 0.55)",p.fillRect(T+_-2,0,2,384),m.fillStyle="#c8c8c8",m.fillRect(T+1,0,_-2.5,384),m.fillStyle="#242424",m.fillRect(T+_-2,0,2,384)}p.fillStyle="#26170d",p.fillRect(253,0,6,384);const y=p.createLinearGradient(0,310,0,384);y.addColorStop(0,"rgba(0,0,0,0)"),y.addColorStop(1,"rgba(20,14,10,0.38)"),p.fillStyle=y,p.fillRect(0,310,512,74),p.fillStyle="#737679";for(const M of[76,300])p.fillRect(0,M,130,12),p.fillRect(382,M,130,12),p.fillStyle="#404244",p.fillRect(0,M+10,130,3),p.fillRect(382,M+10,130,3),p.fillStyle="#737679";const A=new re(g);A.colorSpace=rn,A.anisotropy=8;const w=new re(x),E=ce(256,160),C=E.getContext("2d");C.clearRect(0,0,256,160),C.fillStyle="#9b9a94",C.beginPath(),C.moveTo(18,160),C.lineTo(14,108),C.quadraticCurveTo(40,74,82,82),C.quadraticCurveTo(118,52,162,66),C.quadraticCurveTo(212,58,224,106),C.quadraticCurveTo(240,132,236,160),C.closePath(),C.fill();for(let M=0;M<900;M++){const T=20+i()*210,R=65+i()*94;C.fillStyle=i()>.5?"rgba(215,212,202,0.12)":"rgba(65,64,60,0.16)",C.fillRect(T,R,2.5,2.5)}const b=new re(E);return b.colorSpace=rn,{c01Stucco:{map:r,bumpMap:a},c01FriezeMat:new vt({map:d,roughness:.88,metalness:0}),c01DentilMat:new vt({map:f,transparent:!0,alphaTest:.25,roughness:.85,metalness:0}),c01CreamPlaster:new vt({color:15525852,roughness:.85,metalness:.01}),c01WarmWood:new vt({color:8080170,roughness:.72,metalness:.04}),c01BlueTrim:new vt({color:2506598,roughness:.8,metalness:.05}),c01GarageGateMat:new vt({map:A,bumpMap:w,bumpScale:.06,roughness:.78,metalness:.06}),c01WeatheredPatchMat:new vt({map:b,transparent:!0,depthWrite:!1,roughness:.96,metalness:0}),c01PlaqueMat:J1()}}function J1(){const i=ce(128,84),t=i.getContext("2d");t.fillStyle="#f2ead8",t.fillRect(0,0,128,84),t.strokeStyle="#3d5875",t.lineWidth=6,t.strokeRect(5,5,118,74),t.fillStyle="#2d455e",t.font="bold 28px Georgia, serif",t.textAlign="center",t.fillText("Nº 22",64,52);const e=new re(i);return e.colorSpace=rn,new vt({map:e,roughness:.55,metalness:.05})}function K1(){const i=Ti(2101894),t=512,e=ce(t,t),n=ce(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#aba69a",o.fillRect(0,0,t,t),s.fillStyle="#3c3c3c",s.fillRect(0,0,t,t);const r=[[140,144,148],[154,152,144],[168,159,142],[176,158,128],[130,134,138],[162,160,152]];let a=0;for(;a<t;){const Y=18+Math.floor(i()*19),U=2.6+i()*1.4;let $=-i()*44;for(;$<t+44;){const tt=22+i()*54,dt=(i()-.5)*4.5,mt=(i()-.5)*2.5,Ht=r[Math.floor(i()*r.length)],Lt=.88+i()*.22,Dt=Math.min(255,Math.max(0,Math.round(Ht[0]*Lt))),Zt=Math.min(255,Math.max(0,Math.round(Ht[1]*Lt))),Te=Math.min(255,Math.max(0,Math.round(Ht[2]*Lt))),ye=Math.round(148+i()*92),Re=Ee=>{const oe=$+Ee+U*.5,Ke=a+mt+U*.5,Ct=Math.max(10,tt-U),ae=Math.max(10,Y-U+dt),De=2.5+i()*3.5;o.beginPath(),o.roundRect(oe,Ke,Ct,ae,De),o.fillStyle=`rgb(${Dt},${Zt},${Te})`,o.fill();const Le=o.createLinearGradient(oe,Ke,oe,Ke+ae);Le.addColorStop(0,"rgba(255,252,242,0.14)"),Le.addColorStop(.68,"rgba(0,0,0,0)"),Le.addColorStop(1,"rgba(22,22,20,0.24)"),o.fillStyle=Le,o.fill(),s.beginPath(),s.roundRect(oe,Ke,Ct,ae,De),s.fillStyle=`rgb(${ye},${ye},${ye})`,s.fill()};Re(0),$<0&&Re(t),$+tt>t&&Re(-t),$+=tt}a+=Y}for(let Y=0;Y<4200;Y++){const U=i()*t,$=i()*t,tt=.04+i()*.07;o.fillStyle=i()>.5?`rgba(255,250,238,${tt})`:`rgba(26,26,24,${tt})`,o.fillRect(U,$,1.6,1.6)}const l=ze(new re(e),!0),h=ze(new re(n),!1),d=ce(512,512),u=ce(512,512),c=d.getContext("2d"),f=u.getContext("2d");c.fillStyle="#363f47",c.fillRect(0,0,512,512),f.fillStyle="#404040",f.fillRect(0,0,512,512);const g=20,x=14,p=512/g,m=512/x;for(let Y=0;Y<x;Y++)for(let U=0;U<g;U++){const $=U*p,tt=Y*m,dt=.88+i()*.24,mt=Math.round(62*dt),Ht=Math.round(72*dt),Lt=Math.round(80*dt),Dt=c.createLinearGradient($,tt,$+p,tt);Dt.addColorStop(0,`rgb(${mt-14},${Ht-15},${Lt-16})`),Dt.addColorStop(.5,`rgb(${mt+12},${Ht+14},${Lt+16})`),Dt.addColorStop(1,`rgb(${mt-16},${Ht-17},${Lt-18})`),c.fillStyle=Dt,c.fillRect($,tt,p,m-1.5),c.fillStyle="rgba(12,16,20,0.48)",c.fillRect($,tt+m-3,p,3);const Zt=f.createLinearGradient($,tt,$+p,tt);Zt.addColorStop(0,"#363636"),Zt.addColorStop(.5,"#e8e8e8"),Zt.addColorStop(1,"#363636"),f.fillStyle=Zt,f.fillRect($,tt,p,m-2)}const S=ze(new re(d),!0),_=ze(new re(u),!1),y=ce(256,256),A=ce(256,256),w=y.getContext("2d"),E=A.getContext("2d");w.fillStyle="#703d24",w.fillRect(0,0,256,256),E.fillStyle="#404040",E.fillRect(0,0,256,256);const C=28,b=256/C;for(let Y=0;Y<C;Y++){const U=Y*b,$=.9+i()*.2;w.fillStyle=`rgb(${Math.round(145*$)},${Math.round(82*$)},${Math.round(52*$)})`,w.fillRect(0,U+1,256,b-2.2),w.fillStyle="rgba(32,14,8,0.55)",w.fillRect(0,U+b-1.8,256,1.8),E.fillStyle="#d4d4d4",E.fillRect(0,U+1,256,b-2.2)}const M=new re(y);M.colorSpace=rn;const T=new re(A),R=ce(256,128),F=R.getContext("2d");F.fillStyle="#788e71",F.fillRect(0,0,256,128);for(let Y=0;Y<20;Y++){const U=Y*6.4,$=.92+i()*.16;F.fillStyle=`rgb(${Math.round(142*$)},${Math.round(166*$)},${Math.round(134*$)})`,F.fillRect(0,U+.8,256,4.4),F.fillStyle="rgba(42,56,38,0.45)",F.fillRect(0,U+5.2,256,1.2)}F.fillStyle="#5c6b56",F.fillRect(52,0,5,128),F.fillRect(199,0,5,128);const D=new re(R);D.colorSpace=rn;const H=ce(256,256),V=H.getContext("2d");V.fillStyle="#c97324",V.fillRect(0,0,256,256);const N=12,z=256/N;for(let Y=0;Y<N;Y++){const U=.9+i()*.2;V.fillStyle=`rgb(${Math.min(255,Math.round(201*U))},${Math.min(255,Math.round(115*U))},${Math.min(255,Math.round(36*U))})`,V.fillRect(Y*z+1,0,z-2.2,256),V.fillStyle="rgba(72, 34, 10, 0.42)",V.fillRect(Y*z+z-2.2,0,2.2,256)}const X=new re(H);X.colorSpace=rn,X.wrapS=Gi,X.wrapT=Gi;const j=ce(512,512),nt=ce(512,512),ct=j.getContext("2d"),J=nt.getContext("2d");ct.fillStyle="#9fa19e",ct.fillRect(0,0,512,512),J.fillStyle="#808080",J.fillRect(0,0,512,512);for(let Y=0;Y<85;Y++){const U=i()*512,$=i()*512,tt=32+i()*88,dt=ct.createRadialGradient(U,$,4,U,$,tt),mt=i()>.5?"rgba(195,197,192,0.14)":i()>.35?"rgba(118,120,115,0.16)":"rgba(92,102,80,0.10)";dt.addColorStop(0,mt),dt.addColorStop(1,"rgba(0,0,0,0)"),ct.fillStyle=dt,ct.fillRect(U-tt,$-tt,tt*2,tt*2)}for(let Y=0;Y<42;Y++){const U=i()*512,$=2+i()*9,tt=90+i()*280,dt=i()*(512-tt*.3),mt=ct.createLinearGradient(U,dt,U,dt+tt);mt.addColorStop(0,"rgba(72,74,70,0.16)"),mt.addColorStop(.7,"rgba(72,74,70,0.06)"),mt.addColorStop(1,"rgba(0,0,0,0)"),ct.fillStyle=mt,ct.fillRect(U,dt,$,tt)}for(let Y=0;Y<4600;Y++){const U=i()*512,$=i()*512,tt=.04+i()*.07;ct.fillStyle=i()>.5?`rgba(232,232,228,${tt})`:`rgba(54,55,52,${tt})`,ct.fillRect(U,$,1.8,1.8);const dt=Math.round(108+i()*44);J.fillStyle=`rgb(${dt},${dt},${dt})`,J.fillRect(U,$,1.8,1.8)}const k=ze(new re(j),!0),st=ze(new re(nt),!1),K=ce(512,512),ht=ce(512,512),yt=K.getContext("2d"),Pt=ht.getContext("2d");yt.fillStyle="#9b9992",yt.fillRect(0,0,512,512),Pt.fillStyle="#808080",Pt.fillRect(0,0,512,512);for(let Y=0;Y<70;Y++){const U=i()*512,$=i()*512,tt=28+i()*76,dt=yt.createRadialGradient(U,$,4,U,$,tt);dt.addColorStop(0,i()>.5?"rgba(182,178,168,0.16)":"rgba(98,96,88,0.15)"),dt.addColorStop(1,"rgba(0,0,0,0)"),yt.fillStyle=dt,yt.fillRect(U-tt,$-tt,tt*2,tt*2)}for(let Y=0;Y<5200;Y++){const U=i()*512,$=i()*512,tt=.04+i()*.06;yt.fillStyle=i()>.5?`rgba(220,218,210,${tt})`:`rgba(52,50,46,${tt})`,yt.fillRect(U,$,2,2);const dt=Math.round(104+i()*52);Pt.fillStyle=`rgb(${dt},${dt},${dt})`,Pt.fillRect(U,$,2,2)}const bt=ze(new re(K),!0),St=ze(new re(ht),!1),ut=ce(256,256),W=ut.getContext("2d");W.fillStyle="#5e493e",W.fillRect(0,0,256,256);const P=4,gt=256/P;for(let Y=0;Y<P;Y++)for(let U=0;U<P;U++){const $=.91+i()*.16,tt=Math.min(255,Math.round(200*$)),dt=Math.min(255,Math.round(122*$)),mt=Math.min(255,Math.round(82*$));W.fillStyle=`rgb(${tt},${dt},${mt})`,W.fillRect(U*gt+3,Y*gt+3,gt-6,gt-6),W.fillStyle="rgba(255,220,190,0.08)",W.fillRect(U*gt+4,Y*gt+4,gt-8,8)}const _t=ze(new re(ut),!0);_t.repeat.set(3.5,2.2);const Ot=ce(512,512),Tt=ce(512,512),Gt=Ot.getContext("2d"),Bt=Tt.getContext("2d");Gt.fillStyle="#564f47",Gt.fillRect(0,0,512,512),Bt.fillStyle="#383838",Bt.fillRect(0,0,512,512);const B=16,L=11,it=512/B,ft=512/L;for(let Y=0;Y<L;Y++)for(let U=0;U<B;U++){const $=U*it,tt=Y*ft,dt=.88+i()*.24,mt=Math.round(132*dt),Ht=Math.round(122*dt),Lt=Math.round(112*dt),Dt=Gt.createLinearGradient($,tt,$+it,tt);Dt.addColorStop(0,`rgb(${mt-24},${Ht-22},${Lt-20})`),Dt.addColorStop(.48,`rgb(${mt+16},${Ht+14},${Lt+12})`),Dt.addColorStop(1,`rgb(${mt-26},${Ht-24},${Lt-22})`),Gt.fillStyle=Dt,Gt.fillRect($,tt,it-1,ft-2),i()>.78&&(Gt.fillStyle=`rgba(98,108,68,${.12+i()*.16})`,Gt.fillRect($+3,tt+2,it*.55,ft*.5)),Gt.fillStyle="rgba(22,18,15,0.52)",Gt.fillRect($,tt+ft-3.5,it,3.5);const Zt=Bt.createLinearGradient($,tt,$+it,tt);Zt.addColorStop(0,"#444444"),Zt.addColorStop(.5,"#e8e8e8"),Zt.addColorStop(1,"#444444"),Bt.fillStyle=Zt,Bt.fillRect($,tt,it-1,ft-2)}const wt=ze(new re(Ot),!0),pt=ze(new re(Tt),!1),Yt=ce(256,256),Nt=Yt.getContext("2d");Nt.fillStyle="#382a20",Nt.fillRect(0,0,256,256),Nt.fillStyle="#dcdad2",Nt.fillRect(14,14,228,228);for(const Y of[14,134]){const $=Nt.createLinearGradient(Y,0,Y+108,0);$.addColorStop(0,"#bebcb4"),$.addColorStop(.18,"#eceae3"),$.addColorStop(.36,"#cbcac2"),$.addColorStop(.54,"#f0eee8"),$.addColorStop(.72,"#c8c6be"),$.addColorStop(.88,"#e8e6de"),$.addColorStop(1,"#b6b4ac"),Nt.fillStyle=$,Nt.fillRect(Y,14,108,228);const tt=Nt.createLinearGradient(0,14,0,74);tt.addColorStop(0,"rgba(60,64,70,0.22)"),tt.addColorStop(1,"rgba(60,64,70,0)"),Nt.fillStyle=tt,Nt.fillRect(Y,14,108,60)}Nt.fillStyle="#3a2b20",Nt.fillRect(122,10,12,236);const Xt=new re(Yt);Xt.colorSpace=rn;const te=ce(512,512),Mt=ce(512,512),It=te.getContext("2d"),Ut=Mt.getContext("2d");It.fillStyle="#7b7466",It.fillRect(0,0,512,512),Ut.fillStyle="#383838",Ut.fillRect(0,0,512,512);const qt=[[168,162,148],[182,174,158],[152,146,134],[175,166,148],[142,138,126]];let Ft=0;for(;Ft<512;){const Y=48+Math.floor(i()*34);let U=-i()*48;for(;U<560;){const $=52+i()*68,tt=qt[Math.floor(i()*qt.length)],dt=.9+i()*.18,mt=Ht=>{const Lt=U+Ht+3,Dt=Ft+3,Zt=Math.max(20,$-6),Te=Math.max(20,Y-6);It.beginPath(),It.moveTo(Lt+i()*6,Dt+i()*5),It.lineTo(Lt+Zt-i()*6,Dt+i()*5),It.lineTo(Lt+Zt-i()*5,Dt+Te-i()*6),It.lineTo(Lt+i()*5,Dt+Te-i()*6),It.closePath(),It.fillStyle=`rgb(${Math.round(tt[0]*dt)},${Math.round(tt[1]*dt)},${Math.round(tt[2]*dt)})`,It.fill(),Ut.beginPath(),Ut.roundRect(Lt,Dt,Zt,Te,6);const ye=Math.round(150+i()*70);Ut.fillStyle=`rgb(${ye},${ye},${ye})`,Ut.fill()};mt(0),U<0&&mt(512),U+$>512&&mt(-512),U+=$}Ft+=Y}const lt=ze(new re(te),!0),Rt=ze(new re(Mt),!1),zt=ce(512,512),G=zt.getContext("2d");G.fillStyle="#5a8e36",G.fillRect(0,0,512,512);for(let Y=0;Y<8;Y++)G.fillStyle=Y%2===0?"rgba(116,166,64,0.16)":"rgba(54,96,30,0.14)",G.fillRect(Y*64,0,64,512);for(let Y=0;Y<45;Y++){const U=i()*512,$=i()*512,tt=35+i()*75,dt=G.createRadialGradient(U,$,4,U,$,tt);dt.addColorStop(0,i()>.5?"rgba(128,176,66,0.14)":"rgba(48,88,28,0.14)"),dt.addColorStop(1,"rgba(0,0,0,0)"),G.fillStyle=dt,G.fillRect(U-tt,$-tt,tt*2,tt*2)}for(let Y=0;Y<6e3;Y++){const U=i()*512,$=i()*512;G.fillStyle=i()>.48?"rgba(148,198,82,0.22)":"rgba(38,72,22,0.24)",G.fillRect(U,$,1.5+i()*2,2.5+i()*4.5)}const ot=ze(new re(zt),!0),q=ce(512,512),rt=ce(512,512),et=q.getContext("2d"),xt=rt.getContext("2d");et.fillStyle="#243a1a",et.fillRect(0,0,512,512),xt.fillStyle="#404040",xt.fillRect(0,0,512,512);const At=["#1e3d14","#2d591e","#3e7326","#579231","#6fa83d"];for(let Y=0;Y<2400;Y++){const U=i()*512,$=i()*512,tt=7+i()*14,dt=(mt,Ht)=>{et.save(),et.translate(U+mt,$+Ht),et.rotate(i()*Math.PI*2),et.fillStyle=At[Math.floor(i()*At.length)],et.beginPath(),et.moveTo(0,-tt),et.bezierCurveTo(tt*.9,-tt*.35,tt*.85,tt*.72,0,tt*.95),et.bezierCurveTo(-tt*.85,tt*.72,-tt*.9,-tt*.35,0,-tt),et.fill(),et.restore();const Lt=130+Math.floor(i()*115);xt.fillStyle=`rgb(${Lt},${Lt},${Lt})`,xt.beginPath(),xt.arc(U+mt,$+Ht,tt*.65,0,Math.PI*2),xt.fill()};dt(0,0),U<20&&dt(512,0),U>492&&dt(-512,0),$<20&&dt(0,512),$>492&&dt(0,-512)}const jt=ze(new re(q),!0),$t=ze(new re(rt),!1),Jt=ce(512,512),fe=ce(512,512),Vt=Jt.getContext("2d"),de=fe.getContext("2d");Vt.clearRect(0,0,512,512),de.fillStyle="#404040",de.fillRect(0,0,512,512);for(let Y=0;Y<1800;Y++){const U=i()*Math.PI*2,$=Math.pow(i(),.68)*198,tt=256+Math.cos(U)*$*(1+.12*Math.sin(U*3)),dt=256+Math.sin(U)*$*(.94+.1*Math.cos(U*2));if(tt<26||tt>486||dt<26||dt>486)continue;const mt=9+i()*16,Ht=At[Math.floor(i()*At.length)];Vt.save(),Vt.translate(tt,dt),Vt.rotate(i()*Math.PI*2),Vt.fillStyle=Ht,Vt.beginPath(),Vt.moveTo(0,-mt),Vt.lineTo(mt*.42,-mt*.25),Vt.lineTo(mt*.95,-mt*.05),Vt.lineTo(mt*.52,mt*.45),Vt.lineTo(0,mt*.92),Vt.lineTo(-mt*.52,mt*.45),Vt.lineTo(-mt*.95,-mt*.05),Vt.lineTo(-mt*.42,-mt*.25),Vt.closePath(),Vt.fill(),Vt.restore();const Lt=135+Math.floor(i()*110);de.fillStyle=`rgb(${Lt},${Lt},${Lt})`,de.beginPath(),de.arc(tt,dt,mt*.6,0,Math.PI*2),de.fill()}const Se=new re(Jt);Se.colorSpace=rn,Se.anisotropy=8;const he=new re(fe),se=ce(512,512),be=ce(512,512),Ce=se.getContext("2d"),Wt=be.getContext("2d");Ce.fillStyle="#574b3f",Ce.fillRect(0,0,512,512),Wt.fillStyle="#888888",Wt.fillRect(0,0,512,512);for(let Y=0;Y<160;Y++){const U=i()*512,$=3+i()*11,tt=i()>.35;Ce.fillStyle=tt?`rgba(38,31,24,${.32+i()*.36})`:`rgba(116,104,88,${.18+i()*.25})`,Wt.fillStyle=tt?"rgb(42,42,42)":"rgb(185,185,185)";let dt=U;for(let mt=0;mt<512;mt+=22)dt+=(i()-.5)*6,Ce.fillRect(dt,mt,$,24),Wt.fillRect(dt,mt,$,24)}const _e=ze(new re(se),!0),Me=ze(new re(be),!1),Pe=ce(512,512),Je=ce(512,512),Et=Pe.getContext("2d"),Kt=Je.getContext("2d");Et.clearRect(0,0,512,512),Kt.fillStyle="#404040",Kt.fillRect(0,0,512,512),Et.strokeStyle="rgba(58,44,30,0.65)",Et.lineWidth=5;for(let Y=0;Y<8;Y++){const U=Y/8*Math.PI*2+i()*.4;Et.beginPath(),Et.moveTo(256,256),Et.quadraticCurveTo(256+Math.cos(U+.2)*90,256+Math.sin(U+.2)*90,256+Math.cos(U)*180,256+Math.sin(U)*180),Et.stroke()}const ie=["#2f5a18","#467b21","#5f9a2b","#79b437","#90c447"];for(let Y=0;Y<650;Y++){const U=i()*Math.PI*2,$=Math.pow(i(),.58)*234,tt=256+Math.cos(U)*$*(1+.14*Math.cos(U*4)),dt=256+Math.sin(U)*$*(1+.12*Math.sin(U*3));if(tt<12||tt>500||dt<12||dt>500)continue;const mt=13+i()*17,Ht=7+i()*10,Lt=ie[Math.floor(i()*ie.length)];Et.save(),Et.translate(tt,dt),Et.rotate(i()*Math.PI*2),Et.fillStyle=Lt,Et.beginPath(),Et.ellipse(0,0,mt,Ht,0,0,Math.PI*2),Et.fill(),Et.strokeStyle="rgba(28,50,14,0.22)",Et.lineWidth=1.2,Et.beginPath(),Et.moveTo(-mt*.85,0),Et.lineTo(mt*.85,0),Et.stroke(),Et.restore();const Dt=140+Math.floor(i()*105);Kt.fillStyle=`rgb(${Dt},${Dt},${Dt})`,Kt.beginPath(),Kt.arc(tt,dt,mt*.6,0,Math.PI*2),Kt.fill()}const Ae=new re(Pe);Ae.colorSpace=rn,Ae.anisotropy=8;const ke=new re(Je),Fe=ce(256,256),I=Fe.getContext("2d");I.clearRect(0,0,256,256);for(let Y=0;Y<180;Y++){const U=i()*Math.PI*2,$=Math.pow(i(),.7)*108,tt=128+Math.cos(U)*$,dt=128+Math.sin(U)*$;I.fillStyle=At[Math.floor(i()*3)],I.beginPath(),I.ellipse(tt,dt,8+i()*6,6+i()*4,i()*Math.PI,0,Math.PI*2),I.fill()}const Q=["#8f62a8","#a97ec2","#c29ed6"];for(let Y=0;Y<240;Y++){const U=i()*Math.PI*2,$=Math.pow(i(),.65)*98,tt=128+Math.cos(U)*$,dt=120+Math.sin(U)*$*.92;I.fillStyle=Q[Math.floor(i()*Q.length)],I.beginPath(),I.arc(tt,dt,4+i()*5.5,0,Math.PI*2),I.fill()}const at=new re(Fe);return at.colorSpace=rn,at.anisotropy=4,{c14Stone:{map:l,bumpMap:h},c14DarkRoof:{map:S,bumpMap:_},c14GreyPlaster:{map:k,bumpMap:st},c14BridgeTileRoof:{map:wt,bumpMap:pt},c14CutStone:new vt({color:11249046,roughness:.87,metalness:.02}),c14ConcreteRamp:new vt({map:bt,bumpMap:St,bumpScale:.06,roughness:.92,metalness:.01}),c14TerracottaTile:new vt({map:_t,roughness:.8,metalness:.02}),c14CurtainWindow:new vt({map:Xt,roughness:.48,metalness:.08}),c14Flagstone:new vt({map:lt,bumpMap:Rt,bumpScale:.07,roughness:.94,metalness:.01}),c14GardenGrass:new vt({map:ot,roughness:.94,metalness:0}),c14IvyWallMat:new vt({map:jt,bumpMap:$t,bumpScale:.1,roughness:.9,metalness:0}),c14GardenIvyCard:new vt({map:Se,bumpMap:he,bumpScale:.08,alphaTest:.25,transparent:!1,side:_n,roughness:.86,metalness:0}),c14TreeBark:new vt({map:_e,bumpMap:Me,bumpScale:.14,roughness:.95,metalness:0}),c14TreeLeafCard:new vt({map:Ae,bumpMap:ke,bumpScale:.07,alphaTest:.3,transparent:!1,side:_n,roughness:.84,metalness:0}),c14LilacBloomCard:new vt({map:at,alphaTest:.25,transparent:!1,side:_n,roughness:.82,metalness:0}),c14RusticRailWood:new vt({color:5388583,roughness:.9,metalness:.02}),c14WarmSlats:new vt({map:M,bumpMap:T,bumpScale:.05,roughness:.78,metalness:.02}),c14SageBlind:new vt({map:D,roughness:.84,metalness:0}),c14SteelFlue:new vt({color:14476266,metalness:.85,roughness:.22}),c14BlueBeam:new vt({color:6782144,roughness:.72,metalness:.04}),c14BlueUnderside:new vt({color:9017796,roughness:.86,metalness:.01}),c14HoneyWood:new vt({map:X,roughness:.68,metalness:.04}),c14TimberLintel:new vt({color:8147762,roughness:.86,metalness:.02}),c14SkylightGlass:new vt({color:7308700,roughness:.16,metalness:.55}),c14CypressGreen:new vt({color:3496232,roughness:.88,metalness:0}),c14FlowerMix:new vt({color:13383730,roughness:.82,metalness:0}),c14FlowerViolet:new vt({color:9063308,roughness:.82,metalness:0}),c14DoghouseBlue:new vt({color:2779573,roughness:.7,metalness:.04})}}function j1(){const i=Ti(1101894),t=512,e=ce(t,t),n=ce(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#dec18d",o.fillRect(0,0,t,t),s.fillStyle="#808080",s.fillRect(0,0,t,t);for(let V=0;V<60;V++){const N=i()*t,z=i()*t,X=42+i()*78,j=o.createRadialGradient(N,z,4,N,z,X),nt=i()>.45;j.addColorStop(0,nt?"rgba(232, 208, 162, 0.14)":"rgba(196, 162, 110, 0.14)"),j.addColorStop(1,"rgba(222, 193, 141, 0)"),o.fillStyle=j,o.fillRect(N-X,z-X,X*2,X*2)}for(let V=0;V<6e3;V++){const N=i()*t,z=i()*t,X=1+i()*1.8,j=.04+i()*.07;o.fillStyle=i()>.5?`rgba(244, 228, 192, ${j})`:`rgba(176, 144, 96, ${j})`,o.fillRect(N,z,X,X);const nt=i()>.5?138+Math.floor(i()*24):108+Math.floor(i()*20);s.fillStyle=`rgb(${nt},${nt},${nt})`,s.fillRect(N,z,X,X)}const r=ze(new re(e),!0),a=ze(new re(n),!1),l=512,h=ce(l,l),d=ce(l,l),u=h.getContext("2d"),c=d.getContext("2d");u.fillStyle="#9f8f74",u.fillRect(0,0,l,l),c.fillStyle="#3c3c3c",c.fillRect(0,0,l,l);const f=[[176,151,112],[194,168,125],[160,138,104],[184,158,116],[145,126,97],[202,179,138]];let g=0;for(;g<l;){const V=17+Math.floor(i()*19),N=2.4+i()*1.4;let z=-i()*44;for(;z<l+44;){const X=20+i()*52,j=(i()-.5)*4.2,nt=(i()-.5)*2.4,ct=f[Math.floor(i()*f.length)],J=.88+i()*.22,k=Math.min(255,Math.max(0,Math.round(ct[0]*J))),st=Math.min(255,Math.max(0,Math.round(ct[1]*J))),K=Math.min(255,Math.max(0,Math.round(ct[2]*J))),ht=Math.round(145+i()*95),yt=Pt=>{const bt=z+Pt+N*.5,St=g+nt+N*.5,ut=Math.max(10,X-N),W=Math.max(10,V-N+j),P=2.2+i()*3.2;u.beginPath(),u.roundRect(bt,St,ut,W,P),u.fillStyle=`rgb(${k},${st},${K})`,u.fill();const gt=u.createLinearGradient(bt,St,bt,St+W);gt.addColorStop(0,"rgba(255,248,228,0.16)"),gt.addColorStop(.68,"rgba(0,0,0,0)"),gt.addColorStop(1,"rgba(38,28,16,0.24)"),u.fillStyle=gt,u.fill(),c.beginPath(),c.roundRect(bt,St,ut,W,P),c.fillStyle=`rgb(${ht},${ht},${ht})`,c.fill()};yt(0),z<0&&yt(l),z+X>l&&yt(-l),z+=X}g+=V}for(let V=0;V<4200;V++){const N=i()*l,z=i()*l,X=.04+i()*.07;u.fillStyle=i()>.5?`rgba(255,248,228,${X})`:`rgba(42,32,18,${X})`,u.fillRect(N,z,1.6,1.6)}const x=ze(new re(h),!0),p=ze(new re(d),!1),m=ce(512,64),S=m.getContext("2d");S.fillStyle="#f1eee6",S.fillRect(0,0,512,64),S.fillStyle="#cbc5b8",S.fillRect(0,0,512,5),S.fillRect(0,59,512,5);for(let V=0;V<512;V+=32)S.fillStyle="#d5cfc2",S.beginPath(),S.moveTo(V+16,14),S.lineTo(V+28,32),S.lineTo(V+16,50),S.lineTo(V+4,32),S.closePath(),S.fill(),S.fillStyle="#f1eee6",S.beginPath(),S.arc(V+16,32,5,0,Math.PI*2),S.fill();const _=ze(new re(m),!0);_.repeat.set(10,1);const y=ce(256,64),A=y.getContext("2d");A.clearRect(0,0,256,64),A.fillStyle="#f1eee6",A.fillRect(0,0,256,30),A.fillStyle="#cbc5b8",A.fillRect(0,26,256,4);for(let V=0;V<256;V+=14)A.fillStyle="#f1eee6",A.fillRect(V+2,30,8,24),A.fillStyle="#b9b2a4",A.fillRect(V+2,52,8,4);const w=ze(new re(y),!0);w.repeat.set(20,1);const E=ce(512,384),C=E.getContext("2d"),b=C.createLinearGradient(0,0,0,384);b.addColorStop(0,"#475662"),b.addColorStop(.28,"#627380"),b.addColorStop(.65,"#8495a1"),b.addColorStop(1,"#7a8b96"),C.fillStyle=b,C.fillRect(0,0,512,384);const M=C.createLinearGradient(0,0,88,0);M.addColorStop(0,"#8c9da9"),M.addColorStop(1,"rgba(71, 86, 98, 0)"),C.fillStyle=M,C.fillRect(0,0,88,384);const T=C.createLinearGradient(512,0,424,0);T.addColorStop(0,"#8c9da9"),T.addColorStop(1,"rgba(71, 86, 98, 0)"),C.fillStyle=T,C.fillRect(424,0,88,384),C.fillStyle="rgba(22, 30, 36, 0.35)",C.fillRect(72,118,368,266);for(const V of[104,294]){C.fillStyle="#2a1d15",C.fillRect(V,128,114,256),C.fillStyle="#172028",C.fillRect(V+12,146,41,148),C.fillRect(V+61,146,41,148);const N=C.createLinearGradient(V+12,146,V+53,294);N.addColorStop(0,"rgba(160,185,205,0.16)"),N.addColorStop(.5,"rgba(255,255,255,0.03)"),N.addColorStop(1,"rgba(10,16,22,0)"),C.fillStyle=N,C.fillRect(V+12,146,41,148),C.fillRect(V+61,146,41,148),C.fillStyle="#2a1d15",C.fillRect(V+12,222,90,6),C.fillStyle="#221710",C.fillRect(V+14,308,86,62)}C.fillStyle="#53626d",C.fillRect(218,118,76,266);const R=new re(E);R.colorSpace=rn,R.anisotropy=8;const F=ce(128,64),D=F.getContext("2d");D.fillStyle="#e2d7c2",D.fillRect(0,0,128,64),D.strokeStyle="#9c9282",D.lineWidth=4,D.strokeRect(3,3,122,58),D.fillStyle="#2c241d",D.font="bold 38px Georgia, serif",D.textAlign="center",D.textBaseline="middle",D.fillText("11A",64,34);const H=new re(F);return H.colorSpace=rn,{c12OchrePlaster:{map:r,bumpMap:a},c12WarmStone:{map:x,bumpMap:p},c12WhiteTrim:new vt({color:15855334,roughness:.84,metalness:.01}),c12QuoinRed:new vt({color:11025192,roughness:.86,metalness:.01}),c12RevealBlueGrey:new vt({color:9281194,roughness:.88,metalness:.01}),c12ImpostaMat:new vt({map:_,roughness:.84,metalness:.01}),c12DentilMat:new vt({map:w,transparent:!0,alphaTest:.25,roughness:.84,metalness:0}),c12LoggiaVaultMat:new vt({map:R,roughness:.78,metalness:.04}),c12Plaque11A:new vt({map:H,roughness:.65,metalness:.02}),c12GutterMetal:new vt({color:11975614,roughness:.42,metalness:.55}),c12DarkTimber:new vt({color:4927519,roughness:.82,metalness:.03}),c12DoorStone:new vt({color:11314326,roughness:.88,metalness:.02})}}function Q1(){const i=Ti(401894),t=512,e=ce(t,t),n=ce(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#f1ede1",o.fillRect(0,0,t,t),s.fillStyle="#808080",s.fillRect(0,0,t,t);for(let D=0;D<55;D++){const H=i()*t,V=i()*t,N=44+i()*82,z=o.createRadialGradient(H,V,4,H,V,N),X=i()>.45;z.addColorStop(0,X?"rgba(255, 252, 244, 0.16)":"rgba(220, 213, 198, 0.16)"),z.addColorStop(1,"rgba(241, 237, 225, 0)"),o.fillStyle=z,o.fillRect(H-N,V-N,N*2,N*2)}for(let D=0;D<4500;D++){const H=i()*t,V=i()*t,N=1+i()*1.6,z=.03+i()*.05;o.fillStyle=i()>.5?`rgba(255,253,248,${z})`:`rgba(196,188,172,${z})`,o.fillRect(H,V,N,N);const X=i()>.5?136+Math.floor(i()*18):112+Math.floor(i()*16);s.fillStyle=`rgb(${X},${X},${X})`,s.fillRect(H,V,N,N)}const r=ze(new re(e),!0),a=ze(new re(n),!1),l=ce(t,t),h=ce(t,t),d=l.getContext("2d"),u=h.getContext("2d");d.fillStyle="#b77c69",d.fillRect(0,0,t,t),u.fillStyle="#808080",u.fillRect(0,0,t,t);for(let D=0;D<70;D++){const H=i()*t,V=i()*t,N=32+i()*64,z=d.createRadialGradient(H,V,4,H,V,N),X=i()>.45;z.addColorStop(0,X?"rgba(202, 146, 126, 0.2)":"rgba(150, 96, 80, 0.2)"),z.addColorStop(1,"rgba(183, 124, 105, 0)"),d.fillStyle=z,d.fillRect(H-N,V-N,N*2,N*2)}for(let D=0;D<14e3;D++){const H=i()*t,V=i()*t,N=1.2+i()*2.8,z=i();z>.62?(d.fillStyle=`rgba(216, 166, 146, ${.18+i()*.22})`,u.fillStyle=`rgb(${195+Math.floor(i()*50)},${195+Math.floor(i()*50)},${195+Math.floor(i()*50)})`):z<.35?(d.fillStyle=`rgba(128, 78, 66, ${.2+i()*.22})`,u.fillStyle=`rgb(${48+Math.floor(i()*48)},${48+Math.floor(i()*48)},${48+Math.floor(i()*48)})`):(d.fillStyle=`rgba(176, 118, 100, ${.16+i()*.16})`,u.fillStyle=`rgb(${120+Math.floor(i()*35)},${120+Math.floor(i()*35)},${120+Math.floor(i()*35)})`),d.fillRect(H,V,N,N),u.fillRect(H,V,N,N)}const c=ze(new re(l),!0),f=ze(new re(h),!1),g=ce(256,256),x=g.getContext("2d");x.fillStyle="#8b684d",x.fillRect(0,0,256,256);const p=26,m=256/p;for(let D=0;D<p;D++){const H=D*m,V=.92+i()*.16;x.fillStyle=`rgb(${Math.round(150*V)},${Math.round(115*V)},${Math.round(88*V)})`,x.fillRect(0,H+1,256,m-2.2),x.fillStyle="rgba(42, 26, 16, 0.45)",x.fillRect(0,H+m-1.6,256,1.6)}const S=new re(g);S.colorSpace=rn;const _=ce(256,384),y=_.getContext("2d");y.fillStyle="#cfc8bc",y.fillRect(0,0,256,384);const A=8,w=256/A;for(let D=0;D<A;D++){const H=.95+i()*.1;y.fillStyle=`rgb(${Math.round(207*H)},${Math.round(200*H)},${Math.round(188*H)})`,y.fillRect(D*w+1,0,w-2,384),y.fillStyle="rgba(85, 78, 68, 0.35)",y.fillRect(D*w+w-2,0,2,384)}y.fillStyle="rgba(55, 48, 40, 0.55)",y.fillRect(126,0,4,384),y.fillStyle="#33302d",y.fillRect(108,188,10,32),y.fillRect(138,188,10,32);const E=new re(_);E.colorSpace=rn;const C=ce(256,128),b=C.getContext("2d");b.fillStyle="#efe6d4",b.fillRect(0,0,256,128),b.strokeStyle="#8a5f42",b.lineWidth=10,b.strokeRect(5,5,246,118),b.strokeStyle="#b98f6d",b.lineWidth=3,b.strokeRect(14,14,228,100),b.fillStyle="#5b3a24",b.font="italic bold 36px Georgia, serif",b.textAlign="center",b.textBaseline="middle",b.fillText("Casa",128,46),b.font="italic bold 42px Georgia, serif",b.fillText("Tomás",128,86);const M=new re(C);M.colorSpace=rn;const T=ce(96,64),R=T.getContext("2d");R.fillStyle="#2d2a26",R.fillRect(0,0,96,64),R.strokeStyle="#dfd8ca",R.lineWidth=4,R.strokeRect(4,4,88,56),R.fillStyle="#f5f0e6",R.font="bold 40px Georgia, serif",R.textAlign="center",R.textBaseline="middle",R.fillText("4",48,34);const F=new re(T);return F.colorSpace=rn,{c15IvoryStucco:{map:r,bumpMap:a},c15SalmonPlinth:{map:c,bumpMap:f},c15EaveSoffit:new vt({color:11893592,roughness:.86,metalness:.01}),c15CorbelWood:new vt({color:6964784,roughness:.84,metalness:.02}),c15ColumnWhite:new vt({color:16052712,roughness:.68,metalness:.02}),c15PorchConcrete:new vt({color:11512220,roughness:.92,metalness:.02}),c15LightWood:new vt({color:10187855,roughness:.78,metalness:.02}),c15RolledBlind:new vt({map:S,roughness:.82,metalness:.02}),c15PaleDoor:new vt({map:E,roughness:.76,metalness:.02}),c15NamePlaque:new vt({map:M,roughness:.52,metalness:.04}),c15NumberPlaque:new vt({map:F,roughness:.6,metalness:.08}),c15Foliage:new vt({color:4548918,roughness:.88,metalness:0}),c15PotClay:new vt({color:11556924,roughness:.85,metalness:.01})}}function tg(){const i=Ti(701894),t=512,e=ce(t,t),n=ce(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#8f887b",o.fillRect(0,0,t,t),s.fillStyle="#3c3c3c",s.fillRect(0,0,t,t);const r=[[148,144,132],[162,155,138],[134,132,124],[170,158,136],[122,120,114],[156,152,140]];let a=0;for(;a<t;){const St=18+Math.floor(i()*18),ut=2.5+i()*1.4;let W=-i()*42;for(;W<t+42;){const P=22+i()*50,gt=(i()-.5)*4,_t=(i()-.5)*2.2,Ot=r[Math.floor(i()*r.length)],Tt=.88+i()*.22,Gt=Math.min(255,Math.max(0,Math.round(Ot[0]*Tt))),Bt=Math.min(255,Math.max(0,Math.round(Ot[1]*Tt))),B=Math.min(255,Math.max(0,Math.round(Ot[2]*Tt))),L=Math.round(145+i()*92),it=ft=>{const wt=W+ft+ut*.5,pt=a+_t+ut*.5,Yt=Math.max(10,P-ut),Nt=Math.max(10,St-ut+gt),Xt=2.5+i()*3.2;o.beginPath(),o.roundRect(wt,pt,Yt,Nt,Xt),o.fillStyle=`rgb(${Gt},${Bt},${B})`,o.fill();const te=o.createLinearGradient(wt,pt,wt,pt+Nt);te.addColorStop(0,"rgba(255,252,240,0.14)"),te.addColorStop(.68,"rgba(0,0,0,0)"),te.addColorStop(1,"rgba(22,22,18,0.24)"),o.fillStyle=te,o.fill(),s.beginPath(),s.roundRect(wt,pt,Yt,Nt,Xt),s.fillStyle=`rgb(${L},${L},${L})`,s.fill()};it(0),W<0&&it(t),W+P>t&&it(-t),W+=P}a+=St}for(let St=0;St<4e3;St++){const ut=i()*t,W=i()*t,P=.04+i()*.07;o.fillStyle=i()>.5?`rgba(255,250,238,${P})`:`rgba(26,24,20,${P})`,o.fillRect(ut,W,1.6,1.6)}const l=ze(new re(e),!0),h=ze(new re(n),!1),d=ce(512,512),u=ce(512,512),c=d.getContext("2d"),f=u.getContext("2d");c.fillStyle="#5e6a73",c.fillRect(0,0,512,512),f.fillStyle="#808080",f.fillRect(0,0,512,512);for(let St=0;St<60;St++){const ut=i()*512,W=i()*512,P=36+i()*72,gt=c.createRadialGradient(ut,W,4,ut,W,P);gt.addColorStop(0,i()>.5?"rgba(116, 130, 140, 0.16)":"rgba(66, 76, 84, 0.18)"),gt.addColorStop(1,"rgba(94, 106, 115, 0)"),c.fillStyle=gt,c.fillRect(ut-P,W-P,P*2,P*2)}for(let St=0;St<8e3;St++){const ut=i()*512,W=i()*512,P=1+i()*2.2;c.fillStyle=i()>.5?"rgba(155,168,176,0.06)":"rgba(42,48,54,0.08)",c.fillRect(ut,W,P,P);const gt=i()>.5?145:108;f.fillStyle=`rgb(${gt},${gt},${gt})`,f.fillRect(ut,W,P,P)}const g=ze(new re(d),!0),x=ze(new re(u),!1),p=ce(512,512),m=ce(512,512),S=p.getContext("2d"),_=m.getContext("2d");S.fillStyle="#d79944",S.fillRect(0,0,512,512),_.fillStyle="#808080",_.fillRect(0,0,512,512);for(let St=0;St<65;St++){const ut=i()*512,W=i()*512,P=40+i()*80,gt=S.createRadialGradient(ut,W,4,ut,W,P);gt.addColorStop(0,i()>.45?"rgba(232, 174, 88, 0.18)":"rgba(182, 122, 46, 0.18)"),gt.addColorStop(1,"rgba(215, 153, 68, 0)"),S.fillStyle=gt,S.fillRect(ut-P,W-P,P*2,P*2)}for(let St=0;St<6e3;St++){const ut=i()*512,W=i()*512;S.fillStyle=i()>.5?"rgba(248, 214, 150, 0.06)":"rgba(148, 96, 30, 0.07)",S.fillRect(ut,W,1.6,1.6);const P=i()>.5?140:112;_.fillStyle=`rgb(${P},${P},${P})`,_.fillRect(ut,W,1.6,1.6)}const y=ze(new re(p),!0),A=ze(new re(m),!1),w=ce(512,512),E=ce(512,512),C=w.getContext("2d"),b=E.getContext("2d");C.fillStyle="#9e8874",C.fillRect(0,0,512,512),b.fillStyle="#404040",b.fillRect(0,0,512,512);const M=22,T=12,R=512/M,F=512/T;for(let St=0;St<T;St++)for(let ut=0;ut<M;ut++){const W=ut*R,P=St*F,gt=.88+i()*.24,_t=Math.min(255,Math.round(158*gt)),Ot=Math.min(255,Math.round(136*gt)),Tt=Math.min(255,Math.round(116*gt)),Gt=C.createLinearGradient(W,P,W+R,P);Gt.addColorStop(0,`rgb(${_t-28},${Ot-24},${Tt-22})`),Gt.addColorStop(.5,`rgb(${Math.min(255,_t+18)},${Math.min(255,Ot+16)},${Math.min(255,Tt+14)})`),Gt.addColorStop(1,`rgb(${_t-32},${Ot-28},${Tt-25})`),C.fillStyle=Gt,C.fillRect(W,P,R,F-1.8),C.fillStyle="rgba(42,32,22,0.52)",C.fillRect(W,P+F-3.2,R,3.2);const Bt=b.createLinearGradient(W,P,W+R,P);Bt.addColorStop(0,"#2e2e2e"),Bt.addColorStop(.5,"#f0f0f0"),Bt.addColorStop(1,"#2e2e2e"),b.fillStyle=Bt,b.fillRect(W,P,R,F-2.2)}const D=ze(new re(w),!0),H=ze(new re(E),!1),V=ce(256,64),N=V.getContext("2d");N.fillStyle="#33261e",N.fillRect(0,0,256,64),N.fillStyle="#8d4124",N.fillRect(8,8,240,48),N.strokeStyle="#c97848",N.lineWidth=3,N.strokeRect(14,14,228,36);const z=new re(V);z.colorSpace=rn;const X=ce(256,256),j=X.getContext("2d");j.fillStyle="#8b7b69",j.fillRect(0,0,256,256);const nt=12,ct=256/nt;for(let St=0;St<nt;St++){const ut=.85+i()*.28;j.fillStyle=`rgb(${Math.round(138*ut)},${Math.round(122*ut)},${Math.round(104*ut)})`,j.fillRect(St*ct+1,0,ct-2.2,256),j.fillStyle="rgba(38,30,22,0.58)",j.fillRect(St*ct+ct-2.2,0,2.2,256)}j.fillStyle="rgba(26,20,16,0.72)",j.fillRect(126,0,4,256),j.fillStyle="#6f6152",j.fillRect(0,48,256,16),j.fillRect(0,196,256,16);const J=new re(X);J.colorSpace=rn;const k=ce(512,512),st=ce(512,512),K=k.getContext("2d"),ht=st.getContext("2d");K.clearRect(0,0,512,512),ht.fillStyle="#404040",ht.fillRect(0,0,512,512);const yt=["#1f3d16","#2d5420","#3f7029","#568c32","#6fa33d"];for(let St=0;St<2400;St++){const ut=i(),W=i(),P=(ut-.52)/(.48-(1-W)*.14+Math.sin(W*9)*.05),gt=W<.08+Math.sin(ut*14)*.04;if(Math.abs(P)>1&&i()>.15||gt&&i()>.25||ut<.24&&W<.35&&i()>.35)continue;const _t=ut*512,Ot=W*512,Tt=7+i()*14,Gt=yt[Math.floor(i()*yt.length)];K.save(),K.translate(_t,Ot),K.rotate(i()*Math.PI*2),K.fillStyle=Gt,K.beginPath(),K.moveTo(0,-Tt),K.bezierCurveTo(Tt*.9,-Tt*.4,Tt*.85,Tt*.7,0,Tt*.9),K.bezierCurveTo(-Tt*.85,Tt*.7,-Tt*.9,-Tt*.4,0,-Tt),K.fill(),K.restore();const Bt=135+Math.floor(i()*110);ht.fillStyle=`rgb(${Bt},${Bt},${Bt})`,ht.beginPath(),ht.arc(_t,Ot,Tt*.7,0,Math.PI*2),ht.fill()}const Pt=new re(k);Pt.colorSpace=rn,Pt.anisotropy=8;const bt=new re(st);return{c02Stone:{map:l,bumpMap:h},c02SlatePlaster:{map:g,bumpMap:x},c02EastOchre:{map:y,bumpMap:A},c02TileRoof:{map:D,bumpMap:H},c02GalleryCream:new vt({color:15591386,roughness:.88,metalness:.01}),c02SpandrelPlaque:new vt({map:z,roughness:.72,metalness:.04}),c02BarnDoor:new vt({map:J,roughness:.9,metalness:.01}),c02IvyMat:new vt({map:Pt,bumpMap:bt,bumpScale:.08,alphaTest:.25,transparent:!1,side:_n,roughness:.86,metalness:0}),c02IvyClusterMat:new vt({color:3894055,roughness:.88,metalness:0}),c02IvyBrightMat:new vt({color:5474353,roughness:.86,metalness:0}),c02TrumpetRedMat:new vt({color:13912100,roughness:.78,metalness:0}),c02GeraniumRedMat:new vt({color:13118251,roughness:.8,metalness:0}),c02VineWoodMat:new vt({color:5259314,roughness:.92,metalness:0}),c02DarkWood:new vt({color:4139292,roughness:.78,metalness:.04})}}function eg(){const i=Ti(130016),t=is(1301,{mortar:"#c8c1b4",stones:[[224,216,202],[214,204,186],[202,193,176],[232,226,212],[184,176,162]]},{rows:20,gap:2.8,ashlar:!1}),e=512,n=ce(e,e),o=ce(e,e),s=n.getContext("2d"),r=o.getContext("2d");s.fillStyle="#ded7c8",s.fillRect(0,0,e,e),r.fillStyle="#808080",r.fillRect(0,0,e,e);for(let M=0;M<65;M++){const T=i()*e,R=i()*e,F=40+i()*95,D=i()>.45,H=s.createRadialGradient(T,R,4,T,R,F);H.addColorStop(0,D?"rgba(244,238,226,0.11)":"rgba(150,140,122,0.10)"),H.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=H,s.fillRect(T-F,R-F,F*2,F*2)}for(let M=0;M<2400;M++){const T=i()*e,R=i()*e,F=.03+i()*.05;s.fillStyle=i()>.5?`rgba(255,250,240,${F})`:`rgba(110,102,88,${F})`,s.fillRect(T,R,2,2);const D=Math.round(118+i()*20);r.fillStyle=`rgb(${D},${D},${D})`,r.fillRect(T,R,2,2)}const a={map:ze(new re(n),!0),bumpMap:ze(new re(o),!1)},l=is(1304,{mortar:"#6b665d",stones:[[166,160,149],[152,146,135],[180,173,161],[138,132,122]]},{rows:10,gap:3,ashlar:!0}),h=ce(e,e),d=ce(e,e),u=h.getContext("2d"),c=d.getContext("2d");u.fillStyle="#9c9890",u.fillRect(0,0,e,e),c.fillStyle="#808080",c.fillRect(0,0,e,e);for(let M=0;M<80;M++){const T=i()*e,R=i()*e,F=35+i()*90,D=u.createRadialGradient(T,R,4,T,R,F),H=i()>.5?"rgba(122,118,108,0.16)":i()>.4?"rgba(182,178,168,0.13)":"rgba(104,108,82,0.11)";D.addColorStop(0,H),D.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=D,u.fillRect(T-F,R-F,F*2,F*2)}for(let M=0;M<48;M++){const T=i()*e,R=2+i()*8,F=120+i()*340,D=i()*(e-F*.4),H=u.createLinearGradient(T,D,T,D+F);H.addColorStop(0,"rgba(72,68,62,0.14)"),H.addColorStop(.65,"rgba(72,68,62,0.06)"),H.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=H,u.fillRect(T,D,R,F)}for(let M=0;M<2800;M++){const T=i()*e,R=i()*e,F=.04+i()*.06;u.fillStyle=i()>.5?`rgba(220,216,206,${F})`:`rgba(60,58,52,${F})`,u.fillRect(T,R,2,2);const D=Math.round(110+i()*40);c.fillStyle=`rgb(${D},${D},${D})`,c.fillRect(T,R,2,2)}const f={map:ze(new re(h),!0),bumpMap:ze(new re(d),!1)},g=ce(e,e),x=ce(e,e),p=g.getContext("2d"),m=x.getContext("2d");p.fillStyle="#4f463d",p.fillRect(0,0,e,e),m.fillStyle="#3c3c3c",m.fillRect(0,0,e,e);const S=16,_=12,y=e/S,A=e/_;for(let M=0;M<_;M++)for(let T=0;T<S;T++){const R=T*y,F=M*A,D=i(),H=Math.round(114+D*34),V=Math.round(92+D*26),N=Math.round(78+D*22),z=p.createLinearGradient(R,F,R+y,F);z.addColorStop(0,`rgb(${H-24},${V-20},${N-16})`),z.addColorStop(.45,`rgb(${H+10},${V+8},${N+6})`),z.addColorStop(1,`rgb(${H-26},${V-22},${N-18})`),p.fillStyle=z,p.fillRect(R,F,y-1,A-2),i()>.82&&(p.fillStyle=`rgba(116, 118, 76, ${.14+i()*.16})`,p.fillRect(R+2,F+2,y*.55,A*.55)),p.fillStyle="rgba(20,16,14,0.42)",p.fillRect(R,F+A-3,y,3);const X=m.createLinearGradient(R,F,R+y,F);X.addColorStop(0,"#505050"),X.addColorStop(.5,"#d8d8d8"),X.addColorStop(1,"#484848"),m.fillStyle=X,m.fillRect(R,F,y,A-2)}const w={map:ze(new re(g),!0),bumpMap:ze(new re(x),!1)},E=ce(256,256),C=E.getContext("2d");C.fillStyle="#9a6f50",C.fillRect(0,0,256,256);for(let M=0;M<256;M+=8){const T=.92+i()*.14;C.fillStyle=`rgb(${Math.round(154*T)},${Math.round(111*T)},${Math.round(80*T)})`,C.fillRect(0,M,256,6),C.fillStyle="rgba(42, 26, 18, 0.52)",C.fillRect(0,M+6,256,2)}const b=ze(new re(E),!0);return{c13Limestone:t,c13SidePlaster:a,c13AshlarStair:l,c13BarnPlaster:f,c13WarmRoof:w,c13RolledShutter:new vt({map:b,roughness:.84,metalness:.02}),c13CutStone:new vt({color:14341318,roughness:.86,metalness:.02}),c13DormerPlaster:new vt({color:12745314,roughness:.88,metalness:.01}),c13WoodFrame:new vt({color:10250306,roughness:.78,metalness:.02}),c13EntranceDoor:new vt({color:9866880,roughness:.84,metalness:.03}),c13GreenShutter:new vt({color:8823662,roughness:.84,metalness:.02}),c13BarnWood:new vt({color:8217936,roughness:.9,metalness:.02}),c13PlinthGrey:new vt({color:10920344,roughness:.9,metalness:.02}),c13MeterBox:new vt({color:14210510,roughness:.75,metalness:.08})}}function ng(){const i=Ti(600009),t=is(601,{mortar:"#a9a296",stones:[[172,167,156],[156,152,144],[184,173,154],[140,141,138],[194,185,168]]},{rows:17,gap:3,ashlar:!1}),e=ce(256,384),n=e.getContext("2d");n.fillStyle="#7e5336",n.fillRect(0,0,256,384);const o=10,s=256/o;for(let g=0;g<o;g++){const x=.9+i()*.18;n.fillStyle=`rgb(${Math.round(126*x)},${Math.round(83*x)},${Math.round(54*x)})`,n.fillRect(g*s+1,0,s-2,384);for(let p=0;p<6;p++){const m=g*s+2+i()*(s-4);n.fillStyle=i()>.5?"rgba(255,224,190,0.06)":"rgba(30,18,10,0.12)",n.fillRect(m,0,1.5,384)}n.fillStyle="rgba(34, 20, 12, 0.45)",n.fillRect(g*s+s-2,0,2,384)}n.fillStyle="rgba(24, 14, 8, 0.65)",n.fillRect(126,0,4,384),n.fillStyle="rgba(32, 18, 10, 0.22)",n.fillRect(0,56,256,4),n.fillRect(0,322,256,4);const r=new re(e);r.colorSpace=rn,r.anisotropy=8;const a=ce(256,256),l=a.getContext("2d");l.fillStyle="#67b34e",l.fillRect(0,0,256,256),l.strokeStyle="#f4f8f2",l.lineWidth=10,l.strokeRect(14,14,228,228),l.fillStyle="#ffffff",l.font='bold 116px "Instrument Sans", Arial, sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText("CR",128,114),l.font='bold 26px "Instrument Sans", Arial, sans-serif',l.fillText("CASA RURAL",128,186);const h=new re(a);h.colorSpace=rn,h.anisotropy=8;const d=ce(384,180),u=d.getContext("2d");u.fillStyle="#e5dfd0",u.fillRect(0,0,384,180);for(let g=0;g<650;g++){const x=i()*384,p=i()*180,m=.03+i()*.06;u.fillStyle=i()>.5?`rgba(255,252,244,${m})`:`rgba(128,120,104,${m})`,u.fillRect(x,p,2,2)}u.strokeStyle="rgba(138,130,114,0.45)",u.lineWidth=8,u.strokeRect(6,6,372,168),u.fillStyle="rgba(118,110,98,0.34)",u.fillRect(68,56,248,8),u.fillRect(92,84,200,6),u.fillRect(116,110,152,6);const c=new re(d);c.colorSpace=rn;const f=cc(609,"slate");return{c06RubbleStone:t,c06RoofSlate:f,c06WoodShutter:new vt({map:r,roughness:.82,metalness:.02}),c06CRPlaque:new vt({map:h,roughness:.42,metalness:.08}),c06WallPlaque:new vt({map:c,roughness:.85,metalness:.02}),c06CutStone:new vt({color:13222580,roughness:.86,metalness:.02}),c06BenchTop:new vt({color:12762288,roughness:.88,metalness:.02}),c06DoorWood:new vt({color:7227181,roughness:.82,metalness:.02}),c06Kickplate:new vt({color:2435116,roughness:.42,metalness:.55}),c06WhiteBox:new vt({color:15460318,roughness:.72,metalness:.04}),c06RailTop:new vt({color:12101773,roughness:.5,metalness:.45})}}function ig(){const i=Ti(300020),t=is(303,{mortar:"#b2aa9c",stones:[[168,163,152],[150,147,140],[182,172,154],[136,138,136],[192,184,169],[158,148,132]]},{rows:16,gap:3.2,ashlar:!1}),e=ce(512,512),n=ce(512,512),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#5a4434",o.fillRect(0,0,512,512),s.fillStyle="#404040",s.fillRect(0,0,512,512);const r=14,a=16,l=512/r,h=512/a;for(let M=0;M<a;M++){const T=M*h;for(let R=0;R<r;R++){const F=R*l+M%2*l*.14,D=.8+i()*.36,H=Math.min(255,Math.round(138*D)),V=Math.min(255,Math.round(98*D)),N=Math.min(255,Math.round(72*D)),z=o.createLinearGradient(F,0,F+l,0);z.addColorStop(0,`rgb(${Math.round(H*.65)},${Math.round(V*.65)},${Math.round(N*.65)})`),z.addColorStop(.45,`rgb(${H},${V},${N})`),z.addColorStop(.85,`rgb(${Math.round(H*.82)},${Math.round(V*.82)},${Math.round(N*.82)})`),z.addColorStop(1,`rgb(${Math.round(H*.55)},${Math.round(V*.55)},${Math.round(N*.55)})`),o.fillStyle=z,o.fillRect(F,T,l-1.5,h-2),i()>.72&&(o.fillStyle=`rgba(98, 108, 72, ${.14+i()*.18})`,o.fillRect(F+2,T+2,l*.6,h*.55)),i()>.78&&(o.fillStyle=`rgba(76, 78, 80, ${.18+i()*.22})`,o.fillRect(F+l*.25,T+1,l*.5,h*.75)),o.fillStyle="rgba(28, 18, 12, 0.45)",o.fillRect(F,T+h-2.5,l,2.5);const X=s.createLinearGradient(F,0,F+l,0);X.addColorStop(0,"#383838"),X.addColorStop(.5,"#d8d8d8"),X.addColorStop(1,"#303030"),s.fillStyle=X,s.fillRect(F,T,l-1.5,h-2)}}const d=ze(new re(e),!0),u=ze(new re(n),!1),c=ce(512,512),f=c.getContext("2d"),g=f.createLinearGradient(0,0,0,512);g.addColorStop(0,"#96a7b0"),g.addColorStop(.6,"#8798a1"),g.addColorStop(1,"#75858e"),f.fillStyle=g,f.fillRect(0,0,512,512);const x=16,p=512/x;for(let M=0;M<x;M++){const T=M*p;f.fillStyle="rgba(255, 255, 255, 0.08)",f.fillRect(T+2,0,3,512),f.fillStyle="rgba(32, 42, 48, 0.14)",f.fillRect(T+p-3,0,3,512)}f.fillStyle="rgba(34, 44, 50, 0.28)",f.fillRect(0,248,512,6),f.fillStyle="rgba(255, 255, 255, 0.09)",f.fillRect(0,254,512,3);for(let M=0;M<42;M++){const T=i()*512,R=380+i()*132,F=6+i()*24;f.fillStyle=i()>.45?`rgba(116, 78, 50, ${.08+i()*.16})`:`rgba(54, 62, 66, ${.08+i()*.16})`,f.fillRect(T,R,F,4+i()*18)}f.fillStyle="rgba(24, 30, 34, 0.72)",f.fillRect(253,0,6,512);const m=new re(c);m.colorSpace=rn,m.anisotropy=8;const S=ce(512,256),_=S.getContext("2d");_.fillStyle="#4d3324",_.fillRect(0,0,512,256);for(let M=0;M<60;M++){const T=i()*256;_.fillStyle=i()>.5?`rgba(112, 76, 50, ${.08+i()*.14})`:`rgba(26, 16, 10, ${.08+i()*.18})`,_.fillRect(0,T,512,1.5+i()*3.5)}_.fillStyle="rgba(24, 14, 8, 0.35)",_.fillRect(0,126,512,3),_.strokeStyle="#332015",_.lineWidth=14,_.strokeRect(7,7,498,242),_.strokeStyle="rgba(182, 134, 82, 0.28)",_.lineWidth=2,_.strokeRect(18,18,476,220),_.fillStyle="rgba(24, 17, 13, 0.72)",_.beginPath(),_.moveTo(22,232),_.lineTo(22,178),_.lineTo(42,160),_.lineTo(62,178),_.lineTo(62,152),_.lineTo(74,128),_.lineTo(86,152),_.lineTo(86,184),_.lineTo(106,170),_.lineTo(126,184),_.lineTo(126,198),_.lineTo(154,198),_.lineTo(154,232),_.closePath(),_.fill(),_.fillStyle="rgba(140, 96, 58, 0.28)",_.fillRect(68,158,12,16),_.fillRect(36,186,14,14),_.save(),_.translate(454,58),_.strokeStyle="rgba(196, 148, 86, 0.72)",_.lineWidth=3,_.beginPath(),_.arc(0,0,26,0,Math.PI*2),_.stroke(),_.fillStyle="rgba(30, 18, 12, 0.55)",_.beginPath(),_.arc(0,0,22,0,Math.PI*2),_.fill(),_.fillStyle="rgba(202, 154, 88, 0.78)";for(let M=0;M<8;M++)_.save(),_.rotate(M*Math.PI/4),_.beginPath(),_.ellipse(0,-12,3.6,8.5,0,0,Math.PI*2),_.fill(),_.restore();_.restore(),_.textAlign="center",_.textBaseline="middle",_.fillStyle="rgba(20, 12, 8, 0.65)",_.font='bold 58px "Newsreader", Georgia, serif',_.fillText("LIGÜERRE",260,90),_.font='italic bold 54px "Newsreader", Georgia, serif',_.fillText("de ARA",268,158),_.fillStyle="#c89b5d",_.font='bold 58px "Newsreader", Georgia, serif',_.fillText("LIGÜERRE",258,88),_.font='italic bold 54px "Newsreader", Georgia, serif',_.fillText("de ARA",266,156),_.fillStyle="#1f1814";for(const[M,T]of[[28,28],[484,28],[28,228],[484,228]])_.beginPath(),_.arc(M,T,5,0,Math.PI*2),_.fill();const y=new re(S);y.colorSpace=rn,y.anisotropy=8;const A=ce(384,576),w=A.getContext("2d");w.fillStyle="#0c4c8e",w.fillRect(0,0,384,288),w.fillStyle="#e9c726",w.fillRect(0,288,384,288),w.fillStyle="#e9c726",w.strokeStyle="#e9c726",w.lineCap="round";const E=58,C=144;for(let M=0;M<9;M++){const T=M/8,R=-.82+T*1.64,F=205+Math.cos((T-.5)*Math.PI*.92)*62,D=E+Math.cos(R)*F,H=C+Math.sin(R)*F,V=-Math.sin(R),N=Math.cos(R),z=8.5,X=2.8;w.beginPath(),w.moveTo(E+V*X,C+N*X),w.lineTo(D+V*z,H+N*z),w.arc(D,H,z,R-Math.PI*.5,R+Math.PI*.5,!1),w.lineTo(E-V*X,C-N*X),w.closePath(),w.fill()}w.beginPath(),w.arc(E+6,C,12,0,Math.PI*2),w.fill(),w.fillStyle="#0c4c8e",w.textAlign="left",w.textBaseline="middle",w.font='bold 74px "Instrument Sans", Arial, sans-serif',w.fillText("Camino",28,356),w.font='bold 68px "Instrument Sans", Arial, sans-serif',w.fillText("de",28,420),w.font='bold 74px "Instrument Sans", Arial, sans-serif',w.fillText("Santiago",28,488),w.font='bold 21px "Instrument Sans", Arial, sans-serif',w.fillText("Itinerario Cultural Europeo",28,544);const b=new re(A);return b.colorSpace=rn,b.anisotropy=8,{c03Stone:t,c03ClayRoof:{map:d,bumpMap:u},c03CutStone:new vt({color:11117205,roughness:.88,metalness:.02}),c03MetalGate:new vt({map:m,roughness:.56,metalness:.36}),c03GateTrim:new vt({color:3422783,roughness:.55,metalness:.55}),c03VillageSign:new vt({map:y,roughness:.82,metalness:.02}),c03CaminoSign:new vt({map:b,roughness:.42,metalness:.18})}}function og(i,t,e){const o=Math.max(256,Math.min(1024,Math.round(e/Math.max(t,1)*1024))),s=ce(1024,o),r=s.getContext("2d");r.fillStyle="#5c554c",r.fillRect(0,0,1024,o);const a=i.naturalWidth/Math.max(i.naturalHeight,1),l=1024/o;let h=0,d=0,u=i.naturalWidth,c=i.naturalHeight;a>l?(u=i.naturalHeight*l,h=(i.naturalWidth-u)*.5):(c=i.naturalWidth/l,d=(i.naturalHeight-c)*.5),r.drawImage(i,h,d,u,c,0,0,1024,o);const f=r.createLinearGradient(0,o*.82,0,o);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(1,"rgba(0,0,0,0.22)"),r.fillStyle=f,r.fillRect(0,o*.82,1024,o*.18);const g=new re(s);return g.colorSpace=rn,g.anisotropy=8,g.needsUpdate=!0,new vt({map:g,roughness:.88,metalness:.02})}function ui(i,t,e){const n=i.map.clone(),o=i.bumpMap.clone();return n.repeat.set(t,e),o.repeat.set(t,e),n.needsUpdate=!0,o.needsUpdate=!0,new vt({map:n,bumpMap:o,bumpScale:.09,roughness:.86,metalness:.04})}function sg(i){const t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return new Uint16Array(e.buffer)}function Vl(i){const t=sg(i.data),e=new Float32Array(t.length),{minY:n,scale:o,cols:s,rows:r,originY:a}=i;for(let c=0;c<t.length;c++)e[c]=n+t[c]*o-a;const{minX:l,maxX:h,minZ:d,maxZ:u}=i.bboxLocal;return{cols:s,rows:r,minX:l,maxX:h,minZ:d,maxZ:u,width:h-l,depth:u-d,minY:i.minY,maxY:i.maxY,originY:a,heights:e,sample(c,f){const g=(c-l)/(h-l)*(s-1),x=(f-d)/(u-d)*(r-1),p=Math.max(0,Math.min(s-1.0001,g)),m=Math.max(0,Math.min(r-1.0001,x)),S=Math.floor(p),_=Math.floor(m),y=Math.min(s-1,S+1),A=Math.min(r-1,_+1),w=p-S,E=m-_,C=e[_*s+S],b=e[_*s+y],M=e[A*s+S],T=e[A*s+y],R=C+(b-C)*w,F=M+(T-M)*w;return R+(F-R)*E}}}function Wl(i,t){return new Promise((e,n)=>{i.load(t,o=>{o.colorSpace=rn,o.anisotropy=8,e(o)},void 0,n)})}function Xl(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}async function rg(i,t){const[e,n]=await Promise.all([fetch("./data/elev_inner.json").then(w=>w.json()),fetch("./data/elev_outer.json").then(w=>w.json())]),o=Vl(e),s=Vl(n),r=new nh,[a,l]=await Promise.all([Wl(r,"./data/ortho_inner.jpg"),Wl(r,"./data/ortho_outer.jpg")]),h=o.width*.5,d=o.depth*.5,u=Math.min(h,d)-35,c=Math.min(h,d);function f(w,E){const C=Math.max(Math.abs(w),Math.abs(E));if(C<=u)return o.sample(w,E);if(C>=c)return s.sample(w,E);const b=Xl(u,c,C),M=o.sample(w,E),T=s.sample(w,E);return M+(T-M)*b}const g=new qn(o.width,o.depth,o.cols-1,o.rows-1);g.rotateX(-Math.PI/2);const x=g.attributes.position;for(let w=0;w<x.count;w++){const E=x.getX(w),C=x.getZ(w);x.setY(w,f(E,C))}g.computeVertexNormals();const p=new vt({map:a,bumpMap:t.groundDetailBump,bumpScale:.08,roughness:.96,metalness:0}),m=new O(g,p);m.receiveShadow=!0,m.name="terrain_inner",i.add(m);const S=new qn(s.width,s.depth,s.cols-1,s.rows-1);S.rotateX(-Math.PI/2);const _=S.attributes.position;for(let w=0;w<_.count;w++){const E=_.getX(w),C=_.getZ(w);let b=s.sample(E,C);const M=Math.max(Math.abs(E),Math.abs(C));if(M<c+20){const T=(1-Xl(u-20,c+20,M))*4;b-=T}_.setY(w,b)}S.computeVertexNormals();const y=new vt({map:l,roughness:.98,metalness:0}),A=new O(S,y);return A.receiveShadow=!1,A.name="terrain_outer",i.add(A),{originY:e.originY,innerBounds:e.bboxLocal,outerBounds:n.bboxLocal,getElevation:f,innerMesh:m,outerMesh:A}}function v(i,t,e,n,o,s,r,a,l=!1,h=!0){const d=new O(new pe(t,e,n),o);return d.position.set(s,r,a),d.castShadow=l,d.receiveShadow=h,i.add(d),d}function Tn(i,t,e,n,o=3.5,s=!1){const[r,a]=i,[l,h]=t,d=Math.hypot(l-r,h-a),u=n-e,c=new cn,f=new Float32Array([r,e,a,r,n,a,l,n,h,r,e,a,l,n,h,l,e,h]),g=s?1:d/o,x=s?1:u/o,p=s?new Float32Array([1,0,1,1,0,1,1,0,0,1,0,0]):new Float32Array([0,0,0,x,g,x,0,0,g,x,g,0]);return c.setAttribute("position",new Be(f,3)),c.setAttribute("uv",new Be(p,2)),c.computeVertexNormals(),c}function li(i,t,e){let n="Norte";return Math.abs(i)>Math.abs(t)?n=i>0?"Este":"Oeste":n=t<0?"Norte":"Sur",`Cara ${n} · ${e.toFixed(1).replace(".",",")} m`}function Qn(i,t,e){const n=e.exterior;i.push({buildingId:t,exterior:n,holes:e.holes||[],minX:Math.min(...n.map(o=>o[0])),maxX:Math.max(...n.map(o=>o[0])),minZ:Math.min(...n.map(o=>o[1])),maxZ:Math.max(...n.map(o=>o[1]))})}function Pn(i,t,e,n,o){const s=Math.hypot(t[0]-i[0],t[1]-i[1]),r=Math.atan2(e,n);return{fYaw:r,flen:s,placeOnFacade:(h,d,u=0)=>{const c=t[0]+(i[0]-t[0])*h+e*u,f=t[1]+(i[1]-t[1])*h+n*u,g=new me;return g.position.set(c,d,f),g.rotation.y=r,g},groundAtS:h=>{const d=t[0]+(i[0]-t[0])*h,u=t[1]+(i[1]-t[1])*h;return o(d,u)}}}function Ri(i,t,e,n,o,s,r,a,l=!1){const d=t.lenU*.5+.48,u=t.lenV*.5+.48,c=Math.min(3.5,Math.max(1.5,t.lenV*.5*n)),f=(ht,yt,Pt)=>[t.cx+ht*t.ux+yt*t.vx,Pt,t.cz+ht*t.uz+yt*t.vz],g=f(-d,0,e+c),x=f(+d,0,e+c),p=f(-d,-u,e-.14),m=f(+d,-u,e-.14),S=f(-d,+u,e-.14),_=f(+d,+u,e-.14),y=Math.hypot(u,c+.14),A=d*2/3.2,w=y/2.5,E=new cn,C=new Float32Array([...p,...m,...x,...p,...x,...g,..._,...S,...g,..._,...g,...x]),b=new Float32Array([0,0,A,0,A,w,0,0,A,w,0,w,0,0,A,0,A,w,0,0,A,w,0,w]);E.setAttribute("position",new Be(C,3)),E.setAttribute("uv",new Be(b,2)),E.computeVertexNormals();const M=o.clone();M.side=_n;const T=new O(E,M);T.castShadow=!0,T.receiveShadow=!0,i.add(T);const R=new ne(.12,.12,d*2+.1,6);R.rotateZ(Math.PI/2);const F=new O(R,r.darkTimber);F.position.set(t.cx,e+c+.05,t.cz),F.rotation.y=Math.atan2(-t.uz,t.ux),i.add(F);const D=t.lenU*.5-.03,H=t.lenV*.5,V=f(-D,-H,e),N=f(-D,+H,e),z=f(-D,0,e+c),X=f(+D,+H,e),j=f(+D,-H,e),nt=f(+D,0,e+c),ct=new cn,J=new Float32Array([...N,...V,...z,...j,...X,...nt]),k=new Float32Array([0,0,H*2/3.5,0,H/3.5,c/3.5,0,0,H*2/3.5,0,H/3.5,c/3.5]);ct.setAttribute("position",new Be(J,3)),ct.setAttribute("uv",new Be(k,2)),ct.computeVertexNormals();const st=s.clone();st.side=_n;const K=new O(ct,st);if(K.castShadow=!0,K.receiveShadow=!0,i.add(K),l){const ht=f(0,a*(u-.02),e-.16),yt=new O(new ne(.06,.06,d*2,8),r.iron);yt.rotation.z=Math.PI/2,yt.position.set(ht[0],ht[1],ht[2]),yt.rotation.y=Math.atan2(-t.uz,t.ux),i.add(yt);const Pt=f(t.lenU*.34,a*.85,e+c*.72),bt=new me;bt.position.set(Pt[0],Pt[1],Pt[2]);const St=new O(new ne(.38,.44,2,10),r.c01CreamPlaster);St.position.y=.85,St.castShadow=!0,bt.add(St);const ut=new O(new Rn(.56,.65,10),M);ut.position.y=2.05,ut.castShadow=!0,bt.add(ut);const W=new O(new Vn(.09,7,7),r.lintelStone);W.position.y=2.4,bt.add(W),i.add(bt)}}function Cs(i,t,e,n,o=3.2){const s=new yn;t.forEach(([d,u],c)=>{c===0?s.moveTo(d,-u):s.lineTo(d,-u)}),s.closePath();const r=new zn(s,{depth:.32,bevelEnabled:!0,bevelThickness:.12,bevelSize:.24,bevelSegments:2});r.rotateX(-Math.PI/2);const a=r.attributes.position,l=r.attributes.uv;for(let d=0;d<a.count;d++)l.setXY(d,a.getX(d)/o,a.getZ(d)/o);l.needsUpdate=!0;const h=new O(r,n);h.position.y=e-.04,h.castShadow=!0,h.receiveShadow=!0,i.add(h)}function ag(i,t){v(i,1.24,.16,.1,t.c01CreamPlaster,0,1.76*.5-.16*.5,.05,!0),v(i,1.24,.16,.12,t.c01CreamPlaster,0,-1.76*.5+.16*.5,.06,!0),v(i,.16,1.76-.16*2,.1,t.c01CreamPlaster,-1.24*.5+.16*.5,0,.05,!0),v(i,.16,1.76-.16*2,.1,t.c01CreamPlaster,1.24*.5-.16*.5,0,.05,!0),v(i,.2,.18,.13,t.c01CreamPlaster,0,1.76*.5-.04,.065);const s=1.24-.16*2,r=1.76-.16*2;v(i,s,r,.04,t.c01WarmWood,0,0,.025);const a=(s-.14)*.5,l=r-.24;v(i,a,l,.03,t.darkGlass,-a*.5-.025,-.02,.042),v(i,a,l,.03,t.darkGlass,a*.5+.025,-.02,.042),v(i,s-.04,.06,.05,t.c01WarmWood,0,.26,.05),v(i,.055,r-.06,.05,t.c01WarmWood,0,0,.05),v(i,s,.14,.06,t.c01WarmWood,0,r*.5-.07,.045);const h=-r*.5+.44;v(i,s+.08,.04,.04,t.iron,0,h,.11),v(i,s+.08,.03,.03,t.iron,0,-r*.5+.04,.11);for(let d=-2;d<=2;d++)v(i,.024,.42,.024,t.iron,d*.18,-r*.5+.24,.11)}function cg(i,t){v(i,1.24,.16,.1,t.c01CreamPlaster,0,1.88*.5-.16*.5,.05,!0),v(i,1.24,.16,.12,t.c01CreamPlaster,0,-1.88*.5+.16*.5,.06,!0),v(i,.16,1.88-.16*2,.1,t.c01CreamPlaster,-1.24*.5+.16*.5,0,.05,!0),v(i,.16,1.88-.16*2,.1,t.c01CreamPlaster,1.24*.5-.16*.5,0,.05,!0),v(i,.2,.18,.13,t.c01CreamPlaster,0,1.88*.5-.04,.065);const s=1.24-.16*2,r=1.88-.16*2;v(i,s,r*.52,.035,t.c01CreamPlaster,0,-r*.24,.025);const a=r*.44,l=r*.28;v(i,s,a,.045,t.c01WarmWood,0,l,.03),v(i,s-.16,a-.18,.035,t.darkGlass,0,l,.046),v(i,s+.04,.08,.09,t.c01WarmWood,0,l-a*.5,.055)}function lg(i,t){v(i,1.98,.18,.1,t.c01CreamPlaster,0,2.18*.5-.18*.5,.05,!0),v(i,.18,2.18-.18,.1,t.c01CreamPlaster,-1.98*.5+.18*.5,-.18*.5,.05,!0),v(i,.18,2.18-.18,.1,t.c01CreamPlaster,1.98*.5-.18*.5,-.18*.5,.05,!0);const r=1.98-.18*2,a=2.18-.18,l=.08;v(i,r,a,.04,t.c01CreamPlaster,0,-.18*.5,.02),v(i,l,a,.42,t.c01CreamPlaster,-r*.5+l*.5,-.18*.5,.42*.5,!0),v(i,l,a,.42,t.c01CreamPlaster,r*.5-l*.5,-.18*.5,.42*.5,!0),v(i,r,l,.42,t.c01CreamPlaster,0,2.18*.5-.18-l*.5,.42*.5,!0);const h=1.12,d=a-.12;v(i,h,d,.05,t.c01WarmWood,0,-.18*.5-.04,.05);const u=(h-.16)*.5,c=d*.56;v(i,u,c,.04,t.darkGlass,-u*.5-.025,.16,.068),v(i,u,c,.04,t.darkGlass,u*.5+.025,.16,.068),v(i,h-.04,.06,.06,t.c01WarmWood,0,.16,.072),v(i,.055,d,.06,t.c01WarmWood,0,-.18*.5-.04,.072);const f=1.98+.16,g=.68;v(i,f,.14,g,t.lintelStone,0,-2.18*.5-.05,g*.5,!0);const x=.94,p=-2.18*.5+.02,m=g-.07;v(i,f-.06,.045,.045,t.iron,0,p+x,m),v(i,f-.06,.04,.04,t.iron,0,p+.12,m),v(i,f-.06,.04,.04,t.iron,0,p+x-.14,m);const S=11;for(let _=0;_<S;_++){const y=_/(S-1),A=(y-.5)*(f-.16),w=Math.sin(y*Math.PI)*.06,E=new O(new pe(.026,x,.026),t.iron);E.position.set(A,p+x*.5,m+w),i.add(E)}for(const _ of[-1.03,f*.5-.04])v(i,.04,.045,g-.06,t.iron,_,p+x,g*.5),v(i,.035,.035,g-.06,t.iron,_,p+.12,g*.5),v(i,.026,x,.026,t.iron,_,p+x*.5,g*.5)}function dg(i,t,e,n,o,s,r){const[a,l]=t,[h,d]=e,u=h-a,c=d-l,f=Math.hypot(u,c);if(f<3.6||s<1)return;const g=c/f,x=-u/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/3.8)));for(let S=1;S<Math.min(s,3);S++){const _=n+S*2.95+.7;if(!(_+1>o))for(let y=0;y<m;y++){const A=(y+1)/(m+1),w=new me;w.position.set(a+u*A+g*.03,_,l+c*A+x*.03),w.rotation.y=p,v(w,1.05,1.38,.08,r.c01CreamPlaster,0,0,.03),v(w,.78,1.08,.05,r.c01WarmWood,0,0,.06),v(w,.62,.9,.04,r.darkGlass,0,0,.075),i.add(w)}}}function ug(i,t,e,n,o,s){const r=new Map;let a=null,l=null,h=-1/0;const d=t.parts.find(et=>et.id.endsWith("_part2"))||t.parts[0],u=t.parts.find(et=>et.id.endsWith("_part4"));let c=-1,f=-1;for(let et=0;et<d.exterior.length;et++){const xt=d.exterior[et],At=d.exterior[(et+1)%d.exterior.length],jt=At[0]-xt[0],$t=At[1]-xt[1],Jt=Math.hypot(jt,$t);-jt/(Jt||1)<-.7&&Jt>f&&(f=Jt,c=et)}const g=d.exterior[c],x=d.exterior[(c+1)%d.exterior.length],p=x[0]-g[0],m=x[1]-g[1],S=Math.hypot(p,m),_=m/S,y=-p/S,A=e(x[0],x[1]),w=e(g[0],g[1]),E=Math.max(A,w)+9.45,C=new vt({map:n.c01Stucco.map,bumpMap:n.c01Stucco.bumpMap,bumpScale:.14,roughness:.94,metalness:.01}),b=ui(n.roofs[1],1,1);for(const et of t.parts){const xt=et.exterior;if(!xt||xt.length<3)continue;const At=xt.map(([Vt,de])=>e(Vt,de)),jt=Math.min(...At),$t=Math.max(...At),Jt=jt-3.6;let fe;et===d||et===u?fe=E:et.floors<=2?fe=Math.min(E-.6,$t+.35+et.floors*2.8):fe=Math.min(E-.15,$t+.35+et.floors*2.85),fe>h&&(h=fe),Qn(s,t.id,et);for(let Vt=0;Vt<xt.length;Vt++){const de=xt[Vt],Se=xt[(Vt+1)%xt.length],he=Math.hypot(Se[0]-de[0],Se[1]-de[1]);if(he<.05)continue;const se=et===d&&Vt===c,be=`${et.id}_e${Vt}`,Ce=(Se[1]-de[1])/he,Wt=-(Se[0]-de[0])/he,_e=(de[0]+Se[0])*.5,Me=(de[1]+Se[1])*.5,Pe=e(_e,Me),Je=Tn(de,Se,Jt,fe,3.2,!1),Et=new O(Je,C);Et.castShadow=!0,Et.receiveShadow=!0,Et.userData={buildingId:t.id,wallKey:be,isMainFacade:se},i.add(Et),o.push(Et);const Kt=Tn(de,Se,Pe-.15,fe,3.2,!0),ie=new O(Kt,new vt({visible:!1}));ie.position.set(Ce*.04,0,Wt*.04),ie.visible=!1,ie.userData={buildingId:t.id,wallKey:be,isPhotoOverlay:!0},i.add(ie);const Ae=new me;if(Ae.userData={buildingId:t.id,wallKey:be,isFacadeDetail:!0,isMainDetail:se},!se&&he>=3.6&&!(et===d&&Vt===1||et===u&&Vt===2)){const I=(e(de[0],de[1])+e(Se[0],Se[1]))*.5;dg(Ae,de,Se,I,fe,Math.min(et.floors,3),n)}i.add(Ae);const ke={wallKey:be,label:se?`Fachada principal (Norte) · ${he.toFixed(1).replace(".",",")} m`:li(Ce,Wt,he),mesh:Et,overlayMesh:ie,decGroup:Ae,width:he,height:fe-(Pe-.15),midX:_e,midZ:Me,midGroundY:Pe,nx:Ce,nz:Wt,hasPhoto:!1,photoDataUrl:null};r.set(be,ke),se&&(a=ke)}}const M=a.decGroup,{placeOnFacade:T,groundAtS:R}=Pn(g,x,_,y,e),F=(E+Math.min(A,w)-1.2)*.5,D=E-(Math.min(A,w)-1.2),H=T(.013,F,.04);v(H,.44,D,.1,n.c01CreamPlaster,0,0,0,!0),M.add(H);const V=T(.987,F,.04);v(V,.44,D,.1,n.c01CreamPlaster,0,0,0,!0),M.add(V);const N=T(.026,F,.11),z=new O(new ne(.042,.042,D,8),n.lintelStone);N.add(z),M.add(N);const X=T(.5,E-.24,.05);v(X,S+.06,.48,.12,n.c01CreamPlaster,0,0,0),M.add(X);const j=T(.5,E-.56,.055),nt=new O(new qn(S-.1,.26),n.c01DentilMat);j.add(nt),M.add(j);const ct=T(.5,E-3.3,.055);v(ct,S-.2,.22,.06,n.c01FriezeMat,0,0,0),M.add(ct);const J=R(.11),k=T(.11,J+.72,.045),st=new O(new qn(2.35,1.45),n.c01WeatheredPatchMat);k.add(st),M.add(k);const K=E-4.72,ht=E-1.92,yt=[{s:.095,kind:"std"},{s:.245,kind:"balcony"},{s:.42,kind:"std"},{s:.525,kind:"half"},{s:.7,kind:"std"},{s:.855,kind:"balcony"}];for(const et of yt)for(const xt of[K,ht]){const At=T(et.s,xt,.02);et.kind==="std"?ag(At,n):et.kind==="half"?cg(At,n):lg(At,n),M.add(At)}const Pt=T(.34,E-4.45,.04);v(Pt,.05,.28,.05,n.iron,0,-.05,.04),v(Pt,.045,.045,.42,n.iron,0,.04,.23);const bt=new O(new Rn(.16,.14,4),n.iron);bt.rotation.y=Math.PI/4,bt.position.set(0,-.02,.42),Pt.add(bt);const St=new vt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),ut=new O(new pe(.16,.22,.16),St);ut.position.set(0,-.18,.42),Pt.add(ut);const W=new bi(16758880,0,18,1.7);W.position.set(0,-.22,.55),Pt.add(W),M.add(Pt),l={glassMat:St,light:W};const P=R(.23),gt=T(.23,P+1.48,.03);v(gt,.36,.44,.06,n.belfryDark,0,0,.01),M.add(gt);const _t=R(.32),Ot=T(.32,_t+1.24,.06);v(Ot,.24,.34,.14,n.iron,0,0,.06,!0),M.add(Ot);const Tt=R(.425),Gt=1.38,Bt=2.22,B=T(.425,Tt,.03);v(B,Gt+.46,Bt+.14,.2,n.lintelStone,0,(Bt+.14)*.5-.14,.04,!0);const L=(Gt+.46)*.5,it=new yn;it.moveTo(-L,0),it.quadraticCurveTo(0,.42,L,0),it.closePath();const ft=new O(new zn(it,{depth:.2,bevelEnabled:!1}),n.lintelStone);ft.position.set(0,Bt-.02,-.06),ft.castShadow=!0,B.add(ft),v(B,.18,.24,.23,n.lintelStone,0,Bt+.14,.045),v(B,Gt+.08,Bt-.04,.08,n.c01BlueTrim,0,(Bt-.04)*.5-.1,.13),v(B,Gt-.12,Bt-.12,.08,n.oakDoor,0,(Bt-.12)*.5-.1,.16),v(B,Gt+.55,.22,.48,n.lintelStone,0,.04,.22,!0),M.add(B);const wt=R(.505),pt=T(.505,wt+2.28,.05);v(pt,.44,.3,.04,n.c01PlaqueMat,0,0,.01),M.add(pt);const Yt=R(.555),Nt=T(.555,Yt,.26);v(Nt,2.05,.54,.42,n.lintelStone,0,.2,0,!0),v(Nt,2.18,.11,.52,n.c01CreamPlaster,0,.5,.04,!0),M.add(Nt);const Xt=R(.725),te=3.25,Mt=2.38,It=T(.725,Xt,.04);v(It,te+.18,Mt+.12,.14,n.lintelStone,0,Mt*.5-.12,.01),v(It,te,Mt,.08,n.c01GarageGateMat,0,Mt*.5-.14,.06,!0),M.add(It);const Ut=(g[0]-x[0])/S,qt=(g[1]-x[1])/S,Ft=-_,lt=-y,Rt=[...d.exterior,...u?u.exterior:[]];let zt=1/0,G=-1/0,ot=1/0,q=-1/0;for(const[et,xt]of Rt){const At=et*Ut+xt*qt,jt=et*Ft+xt*lt;At<zt&&(zt=At),At>G&&(G=At),jt<ot&&(ot=jt),jt>q&&(q=jt)}const rt={cx:(zt+G)*.5*Ut+(ot+q)*.5*Ft,cz:(zt+G)*.5*qt+(ot+q)*.5*lt,ux:Ut,uz:qt,vx:Ft,vz:lt,lenU:G-zt,lenV:q-ot};Ri(i,rt,E,.42,b,C,n,-1,!0);for(const et of t.parts){if(et===d||et===u)continue;const xt=et.exterior.map(([$t,Jt])=>e($t,Jt)),At=Math.max(...xt),jt=et.floors<=2?Math.min(E-.6,At+.35+et.floors*2.8):Math.min(E-.15,At+.35+et.floors*2.85);Cs(i,et.exterior,jt,b,3.2)}return{walls:r,mainFacade:a,buildingMaxY:h,lanternRef:l,customStyleLabel:"Arquitectura real modelada en 3D (revoco teja y balcones)"}}function aa(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function hg(i,t,e,n,o,s,r){const[a,l]=t,[h,d]=e,u=h-a,c=d-l,f=Math.hypot(u,c);if(f<4.5)return;const g=c/f,x=-u/f,p=Math.atan2(g,x),m=f>12?4:Math.max(1,Math.floor((f-1.5)/4.2));for(let S=1;S<Math.min(s,2);S++){const _=n+S*3.05+.55;if(!(_+.9>o))for(let y=0;y<m;y++){const A=(y+1)/(m+1),w=new me;w.position.set(a+u*A+g*.03,_,l+c*A+x*.03),w.rotation.y=p,v(w,1,1.38,.08,r.lintelStone,0,0,.03),v(w,.76,1.12,.05,r.c02DarkWood,0,0,.055),v(w,.6,.94,.04,r.darkGlass,0,0,.072),i.add(w)}}}function Yl(i,t,e,n,o,s,r,a,l){const h=t*.5,d=new yn;d.moveTo(-h,0),d.quadraticCurveTo(0,e*2,h,0),d.lineTo(h,n),d.lineTo(-h,n),d.closePath();const u=new zn(d,{depth:o,bevelEnabled:!1,curveSegments:16}),c=new O(u,s);return c.position.set(r,a,l-o*.5),c.castShadow=!0,c.receiveShadow=!0,i.add(c),c}function fg(i,t,e,n,o,s,r,a,l){const h=-t.lenV*.5+1.05,d=-.5,u=d-h,c=(h+d)*.5,f=1.48,g=n+.05,x=n+1.72,p=n+Math.min(o-.52,2.48),m=x-g,S=new me;S.position.set(t.cx+e*t.ux+c*t.vx,0,t.cz+e*t.uz+c*t.vz),S.rotation.y=l;const _=u*.5;v(S,f,m,u,r,0,g+m*.5,0,!0,!0);const y=.96,A=.92,w=n+1.12;v(S,y+.14,A+.14,.08,a.c02DarkWood,0,w,_+.03),v(S,y,A,.06,a.darkGlass,0,w,_+.06),v(S,y,.18,.07,a.c02DarkWood,0,w+A*.5-.09,_+.072);const E=new yn;E.moveTo(-f*.5-.02,x-.03),E.lineTo(f*.5+.02,x-.03),E.lineTo(0,p),E.closePath();const C=r.clone();C.side=_n;const b=new O(new hi(E),C);b.position.z=_+.04,b.castShadow=!0,S.add(b);const M=f*.5+.28,T=_+.34,R=-u*.5-.12,F=x-.08,D=new cn,H=new Float32Array([-M,F,R,-M,F,T,0,p+.06,T,-M,F,R,0,p+.06,T,0,p+.06,R,M,F,T,M,F,R,0,p+.06,R,M,F,T,0,p+.06,R,0,p+.06,T]),V=new Float32Array([0,0,1,0,1,.55,0,0,1,.55,0,.55,0,0,1,0,1,.55,0,0,1,.55,0,.55]);D.setAttribute("position",new Be(H,3)),D.setAttribute("uv",new Be(V,2)),D.computeVertexNormals();const N=s.clone();N.side=_n;const z=new O(D,N);z.castShadow=!0,z.receiveShadow=!0,S.add(z);const X=new O(new ne(.06,.06,T-R+.08,6),a.iron);X.rotation.x=Math.PI/2,X.position.set(0,p+.09,(T+R)*.5),S.add(X),i.add(S)}function pg(i,t,e,n,o,s,r,a){const h=t.lenU*.5+.55,d=t.lenV*.5+.55,u=(ct,J,k)=>[t.cx+ct*t.ux+J*t.vx,k,t.cz+ct*t.uz+J*t.vz],c=u(-h,0,e+n),f=u(+h,0,e+n),g=u(-h,-d,e-.14),x=u(+h,-d,e-.14),p=u(-h,+d,e-.14),m=u(+h,+d,e-.14),S=Math.hypot(d,n+.14),_=h*2/3,y=S/2.4,A=new cn,w=new Float32Array([...g,...x,...f,...g,...f,...c,...m,...p,...c,...m,...c,...f]),E=new Float32Array([0,0,_,0,_,y,0,0,_,y,0,y,0,0,_,0,_,y,0,0,_,y,0,y]);A.setAttribute("position",new Be(w,3)),A.setAttribute("uv",new Be(E,2)),A.computeVertexNormals();const C=o.clone();C.side=_n;const b=new O(A,C);b.castShadow=!0,b.receiveShadow=!0,i.add(b);const M=new ne(.11,.11,h*2+.12,6);M.rotateZ(Math.PI/2);const T=new O(M,a.c02DarkWood);T.position.set(t.cx,e+n+.05,t.cz),T.rotation.y=Math.atan2(-t.uz,t.ux),i.add(T);const R=t.lenU*.5-.02,F=t.lenV*.5,D=new cn;D.setAttribute("position",new Be(new Float32Array([...u(-R,+F,e),...u(-R,-F,e),...u(-R,0,e+n)]),3)),D.setAttribute("uv",new Be(new Float32Array([0,0,F*2/3.5,0,F/3.5,n/3.5]),2)),D.computeVertexNormals();const H=r.clone();H.side=_n;const V=new O(D,H);V.castShadow=!0,V.receiveShadow=!0,i.add(V);const N=new cn;N.setAttribute("position",new Be(new Float32Array([...u(+R,-F,e),...u(+R,+F,e),...u(+R,0,e+n)]),3)),N.setAttribute("uv",new Be(new Float32Array([0,0,F*2/3.5,0,F/3.5,n/3.5]),2)),N.computeVertexNormals();const z=s.clone();z.side=_n;const X=new O(N,z);X.castShadow=!0,X.receiveShadow=!0,i.add(X);const j=u(0,-(d-.04),e-.16),nt=new O(new ne(.055,.055,h*2,8),a.iron);nt.rotation.z=Math.PI/2,nt.rotation.y=Math.atan2(-t.uz,t.ux),nt.position.set(...j),i.add(nt)}function mg(i,t,e){const n=new me;v(n,.05,.28,.05,e.iron,0,-.04,.03),v(n,.04,.04,t,e.iron,0,.06,t*.5);const o=new O(new pe(.03,.24,.03),e.iron);o.position.set(0,-.03,t*.36),o.rotation.x=.72,n.add(o);const s=t-.04,r=new O(new Rn(.18,.15,4),e.iron);r.rotation.y=Math.PI/4,r.position.set(0,0,s),n.add(r);const a=new vt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),l=new O(new pe(.17,.23,.17),a);l.position.set(0,-.16,s),n.add(l);const h=new bi(16758880,0,18,1.7);return h.position.set(0,-.2,s+.16),n.add(h),i.add(n),{glassMat:a,light:h}}function gg(i,t,e,n,o){const s=new me;s.position.set(t,e,n);const r=new O(new ne(.14,.2,.65,8),o.iron);r.position.y=.32,r.castShadow=!0,s.add(r);const a=new O(new ne(.06,.08,3.05,8),o.iron);a.position.y=2.15,a.castShadow=!0,s.add(a);const l=new vt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),h=new O(new ne(.2,.14,.34,4),l);h.rotation.y=Math.PI/4,h.position.y=3.82,s.add(h);const d=new O(new Rn(.26,.18,4),o.iron);d.rotation.y=Math.PI/4,d.position.y=4.08,s.add(d);const u=new bi(16758880,0,20,1.7);return u.position.set(0,3.72,0),s.add(u),i.add(s),{glassMat:l,light:u}}function $l(i,t,e,n,o,s){const r=new me;r.position.set(t,e,n),r.rotation.y=o,v(r,.42,.035,.4,s,0,.44,0),v(r,.42,.38,.035,s,0,.65,-.18);for(const a of[-.18,.18])for(const l of[-.17,.17])v(r,.03,.44,.03,s,a,.22,l);i.add(r)}function xg(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let h=-1/0;const d=t.parts.find(lt=>lt.id.endsWith("_part1")),u=t.parts.find(lt=>lt.id.endsWith("_part2")),c=t.parts.find(lt=>lt.id.endsWith("_part3")),f=t.parts.find(lt=>lt.id.endsWith("_part4")),g=t.parts.find(lt=>lt.id.endsWith("_part5")),x=t.parts.find(lt=>lt.id.endsWith("_part6"))||t.parts[0],p=t.parts.find(lt=>lt.id.endsWith("_part7")),m=new vt({map:n.c02Stone.map,bumpMap:n.c02Stone.bumpMap,bumpScale:.12,roughness:.92,metalness:.02}),S=new vt({map:n.c02SlatePlaster.map,bumpMap:n.c02SlatePlaster.bumpMap,bumpScale:.06,roughness:.88,metalness:.02}),_=new vt({map:n.c02EastOchre.map,bumpMap:n.c02EastOchre.bumpMap,bumpScale:.05,roughness:.88,metalness:.01}),y=ui(n.c02TileRoof,1,1),A=ui(n.roofs[0],1,1);let w=-1,E=-1;for(let lt=0;lt<x.exterior.length;lt++){const Rt=x.exterior[lt],zt=x.exterior[(lt+1)%x.exterior.length],G=zt[0]-Rt[0],ot=zt[1]-Rt[1],q=Math.hypot(G,ot);-G/(q||1)>.7&&q>E&&(E=q,w=lt)}const C=x.exterior[w],b=x.exterior[(w+1)%x.exterior.length],M=(b[1]-C[1])/E,T=-(b[0]-C[0])/E,R=10.58,F=13.78,D=17.28,V=Math.min(...[g,x].filter(Boolean).flatMap(lt=>lt.exterior.map(([Rt,zt])=>e(Rt,zt))))-3.6;h=Math.max(h,D);for(const lt of[g,x,p].filter(Boolean))Qn(s,t.id,lt);for(const lt of[x,g].filter(Boolean)){const Rt=lt.exterior;for(let zt=0;zt<Rt.length;zt++){const G=Rt[zt],ot=Rt[(zt+1)%Rt.length],q=Math.hypot(ot[0]-G[0],ot[1]-G[1]);if(q<.05)continue;const rt=lt===x&&zt===w,et=lt===x&&(zt===3||zt===4)||lt===g&&zt===3,xt=lt===x&&zt===2||lt===g&&zt===0,At=`${lt.id}_e${zt}`,jt=(ot[1]-G[1])/q,$t=-(ot[0]-G[0])/q,Jt=(G[0]+ot[0])*.5,fe=(G[1]+ot[1])*.5,Vt=e(Jt,fe);let de;if(rt){const Ce=Tn(G,ot,V,F,3.4,!1);de=new O(Ce,m),de.castShadow=!0,de.receiveShadow=!0,de.userData={buildingId:t.id,wallKey:At,isMainFacade:!0},i.add(de),o.push(de);const Wt=Tn(G,ot,F,D,3.4,!1),_e=new O(Wt,n.c02GalleryCream);_e.castShadow=!0,_e.receiveShadow=!0,_e.userData={buildingId:t.id,wallKey:At,isMainFacade:!0},i.add(_e),o.push(_e)}else{const Ce=et?_:m,Wt=Tn(G,ot,V,D,3.5,!1);de=new O(Wt,Ce),de.castShadow=!0,de.receiveShadow=!0,de.userData={buildingId:t.id,wallKey:At,isMainFacade:!1},i.add(de),o.push(de)}const Se=Tn(G,ot,Vt-.15,D,3.5,!0),he=new O(Se,new vt({visible:!1}));he.position.set(jt*.04,0,$t*.04),he.visible=!1,he.userData={buildingId:t.id,wallKey:At,isPhotoOverlay:!0},i.add(he);const se=new me;if(se.userData={buildingId:t.id,wallKey:At,isFacadeDetail:!0,isMainDetail:rt},!rt&&!et&&!xt&&q>=4.5){const Ce=(e(G[0],G[1])+e(ot[0],ot[1]))*.5;hg(se,G,ot,Ce,D,2,n)}i.add(se);const be={wallKey:At,label:rt?`Fachada principal (Sur) · ${q.toFixed(1).replace(".",",")} m`:li(jt,$t,q),mesh:de,overlayMesh:he,decGroup:se,width:q,height:D-(Vt-.15),midX:Jt,midZ:fe,midGroundY:Vt,nx:jt,nz:$t,hasPhoto:!1,photoDataUrl:null};r.set(At,be),rt&&(a=be)}}const N=a.decGroup,{fYaw:z,placeOnFacade:X}=Pn(C,b,M,T,e),j=[.205,.4,.6,.795],nt=[.115,.302,.5,.698,.885],ct=1.18,J=X(.5,R-.75,.68);v(J,E+.12,1.5,1.48,n.lintelStone,0,0,0,!1,!0),N.add(J);const k=X(.5,F,.68);v(k,E+.16,.24,1.48,m,0,0,0,!0,!0),N.add(k);const st=X(.5,D-.12,.68);v(st,E+.16,.14,1.46,n.c02GalleryCream,0,0,0),N.add(st);const K=X(.025,(R+F)*.5,ct*.5+.08);v(K,.92,F-R+.1,ct+.18,m,0,0,0,!0,!0),N.add(K);const ht=X(.025,(F+D)*.5,ct*.5+.08);v(ht,.88,D-F,.42,S,0,0,ct*.5-.08,!0,!0),N.add(ht);const yt=X(.972,(R+D-1.35)*.5,ct*.5+.1);v(yt,1.08,D-1.35-R,ct+.2,m,0,0,0,!0,!0),v(yt,1.08,1.35,.34,S,0,(D-R-1.35)*.5,ct*.5-.04,!0);const Pt=new O(new ne(.045,.045,D-R,8),n.iron);Pt.position.set(.42,.68,ct*.5+.14),yt.add(Pt),N.add(yt);for(let lt=0;lt<j.length;lt++){const Rt=j[lt],zt=X(Rt,R,ct);v(zt,.52,.18,.52,n.lintelStone,0,.09,0,!0);const G=new O(new ne(.2,.22,2.02,12),m);G.position.y=1.19,G.castShadow=!0,G.receiveShadow=!0,zt.add(G),v(zt,.5,.16,.5,n.lintelStone,0,2.28,0,!0),(lt===1||lt===2)&&v(zt,.26,.28,.06,n.c02GalleryCream,0,2.95,.19),N.add(zt);const ot=X(Rt,F+.12,ct),q=new O(new ne(.085,.095,1.98,10),n.c02DarkWood);q.position.y=.99,q.castShadow=!0,ot.add(q),v(ot,.34,.14,.22,n.c02DarkWood,0,1.98,0,!0),N.add(ot)}const bt=[.045,...j,.955];for(let lt=0;lt<5;lt++){const Rt=bt[lt],zt=bt[lt+1],G=(Rt+zt)*.5,ot=(zt-Rt)*E+.08,q=X(G,R+2.34,ct);Yl(q,ot,.22,.86,.34,m,0,0,0),N.add(q);const rt=X(G,F+2.02,ct);Yl(rt,ot+.02,.28,1.48,.28,S,0,0,0),v(rt,1.12,.24,.05,n.c02SpandrelPlaque,0,1.06,.155),N.add(rt);const et=X(G,F+.12,ct+.02),xt=ot-.16,At=.96;v(et,xt,.038,.038,n.iron,0,At,0),v(et,xt,.03,.03,n.iron,0,.1,0);const jt=Math.max(9,Math.round(xt*4.5));for(let $t=0;$t<jt;$t++){const Jt=($t/(jt-1)-.5)*(xt-.08);if(v(et,.02,At,.02,n.iron,Jt,At*.5,0),$t%2===1&&$t<jt-1){const fe=new O(new _i(.065,.011,6,10),n.iron);fe.position.set(Jt,.24,0),et.add(fe)}}if(lt<4)for(const $t of[-xt*.24,xt*.24]){v(et,.58,.16,.18,n.c15PotClay,$t,At-.06,.08);for(let Jt=-2;Jt<=2;Jt++){const fe=new O(new eo(.085,0),n.c02IvyClusterMat);if(fe.position.set($t+Jt*.1,At+.06,.09),et.add(fe),Math.abs(Jt)<=1){const Vt=new O(new eo(.048,0),n.c02GeraniumRedMat);Vt.position.set($t+Jt*.13,At+.12,.12),et.add(Vt)}}}lt>=3&&$l(et,.25,0,-.45,-.35,n.c02GalleryCream),N.add(et)}for(let lt=0;lt<nt.length;lt++){const Rt=nt[lt],zt=X(Rt,F+1.28,.02);v(zt,1.38,2.28,.06,n.c02DarkWood,0,0,.03),v(zt,.56,1.68,.04,n.darkGlass,-.32,.14,.055),v(zt,.56,1.68,.04,n.darkGlass,.32,.14,.055),v(zt,1.32,.04,.05,n.c02DarkWood,0,.2,.072),v(zt,.05,2.2,.055,n.c02DarkWood,0,0,.072),N.add(zt);const G=X(Rt,R,.02);if(lt===2){const ot=new yn;ot.moveTo(-.68,0),ot.lineTo(-.68,1.65),ot.absarc(0,1.65,.68,Math.PI,0,!0),ot.lineTo(.68,0),ot.closePath();const q=new O(new zn(ot,{depth:.08,bevelEnabled:!1,curveSegments:14}),n.c02DarkWood);q.position.z=.01,G.add(q),v(G,1,.45,.03,n.c02GalleryCream,0,1.85,.095)}else if(lt===0)v(G,1.08,1.98,.06,n.belfryDark,0,1.02,.03);else{v(G,1.02,1.56,.08,n.c02DarkWood,0,1.48,.035),v(G,.84,1.38,.04,n.darkGlass,0,1.48,.065);for(let ot=-2;ot<=2;ot++)v(G,.02,1.42,.02,n.iron,ot*.17,1.48,.1);$l(G,.72,0,.46,.25,n.iron)}N.add(G)}const St=X(.96,R,ct+.26),ut=new O(new ne(.62,.65,.36,12,1,!1,-Math.PI*.5,Math.PI),m);ut.position.y=.16,ut.castShadow=!0,St.add(ut);const W=aa(20207),P=(lt,Rt,zt,G,ot,q,rt=0)=>{const et=new O(new qn(ot,ot*.92),q);et.position.set(Rt,zt,G),et.rotation.set((W()-.5)*.35,(W()-.5)*.55,rt),et.castShadow=!0,lt.add(et);const xt=new O(new qn(ot*.85,ot*.85),q);xt.position.set(Rt,zt,G+.05),xt.rotation.set(.32+(W()-.5)*.35,.72+(W()-.5)*.5,rt+.6),lt.add(xt)},gt=new O(new ne(.055,.09,3.35,7),n.c02VineWoodMat);gt.position.set(.12,1.78,.04),gt.rotation.z=.12,St.add(gt);const _t=new O(new ne(.038,.055,4.8,6),n.c02VineWoodMat);_t.position.set(-2.05,3.62,.06),_t.rotation.z=Math.PI*.5-.06,St.add(_t);for(let lt=0;lt<28;lt++){const Rt=-.55-lt*.21+(W()-.5)*.28,zt=3.55+Math.sin(lt*.7)*.36+(lt<5?-lt*.18:0),G=.08+(W()-.5)*.14;P(St,Rt,zt,G,.78+W()*.42,n.c02IvyMat,W()*Math.PI)}for(let lt=0;lt<18;lt++){const Rt=.55+lt*.2,zt=.2+(W()-.5)*.4;P(St,zt,Rt,.1+(W()-.5)*.1,.65+W()*.38,n.c02IvyMat,W()*Math.PI)}const Ot=X(.98,R+3.52,ct+.32);l.push(mg(Ot,.62,n)),N.add(Ot),N.add(St);const Tt=(C[0]-b[0])/E,Gt=(C[1]-b[1])/E,Bt=-M,B=-T,L=[g,x,p].filter(Boolean).flatMap(lt=>lt.exterior);let it=1/0,ft=-1/0,wt=1/0,pt=-1/0;for(const[lt,Rt]of L){const zt=lt*Tt+Rt*Gt,G=lt*Bt+Rt*B;zt<it&&(it=zt),zt>ft&&(ft=zt),G<wt&&(wt=G),G>pt&&(pt=G)}const Yt={cx:(it+ft)*.5*Tt+(wt+pt)*.5*Bt,cz:(it+ft)*.5*Gt+(wt+pt)*.5*B,ux:Tt,uz:Gt,vx:Bt,vz:B,lenU:ft-it,lenV:pt-wt},Nt=3.45;pg(i,Yt,D,Nt,y,_,m,n);for(const lt of nt)fg(i,Yt,(lt-.5)*E,D,Nt,y,S,n,z);const te=(r.get(`${x.id}_e4`)||a).decGroup,Mt=[13.53,-24.11],It=[10.98,-13.51],Ut=Math.hypot(It[0]-Mt[0],It[1]-Mt[1]),qt=Pn(Mt,It,(It[1]-Mt[1])/Ut,-(It[0]-Mt[0])/Ut,e);for(let lt=0;lt<14;lt++){const Rt=qt.placeOnFacade(.025,R+.3+lt*.48,.04);v(Rt,lt%2===0?.5:.32,.42,.08,m,0,0,0,!0),te.add(Rt)}for(const[lt,Rt]of[[.28,!1],[.56,!0]]){const zt=qt.placeOnFacade(lt,R+1.55,.03);v(zt,1.06,1.62,.09,m,0,0,.03),v(zt,.82,1.38,.05,n.darkGlass,0,0,.06);for(let q=-2;q<=2;q++)v(zt,.02,1.38,.02,n.iron,q*.16,0,.095);te.add(zt);const G=qt.placeOnFacade(lt,F+1.48,.03);v(G,1.08,1.88,.09,m,0,0,.03),v(G,.84,1.64,.05,n.darkGlass,0,0,.06),v(G,1.06,.04,.04,n.iron,0,-.35,.1);for(let q=-2;q<=2;q++)v(G,.02,.5,.02,n.iron,q*.18,-.6,.1);te.add(G);const ot=qt.placeOnFacade(Rt?.52:.34,D+1.35,.03);if(!Rt)v(ot,.72,1.02,.08,m,0,0,.03),v(ot,.52,.84,.05,n.darkGlass,0,0,.055);else{v(ot,1.08,1.72,.08,m,0,0,.03),v(ot,.86,1.5,.05,n.c02DarkWood,0,0,.055),v(ot,1.24,.12,.44,n.lintelStone,0,-.88,.2,!0),v(ot,1.2,.035,.035,n.iron,0,-.02,.38);for(let q=-4;q<=4;q++)v(ot,.02,.88,.02,n.iron,q*.13,-.45,.38)}te.add(ot)}for(let lt=0;lt<18;lt++){const Rt=.02+lt%6*.055,zt=R+3.1+Math.floor(lt/6)*.52+(W()-.5)*.26,G=qt.placeOnFacade(Rt,zt,.12);P(G,0,0,0,.72+W()*.36,n.c02IvyMat,W()*Math.PI),te.add(G)}const Ft=qt.placeOnFacade(-.14,R+.65,1.55);Ft.rotation.y+=Math.PI*.5,v(Ft,3,.04,.04,n.iron,0,.5,0),v(Ft,3,.035,.035,n.iron,0,-.45,0);for(let lt=0;lt<15;lt++)v(Ft,.022,1,.022,n.iron,(lt/14-.5)*2.85,.02,0);for(let lt=0;lt<14;lt++)P(Ft,(lt/13-.5)*2.75,.16+(W()-.5)*.28,(W()-.5)*.12,.72+W()*.3,n.c02IvyMat,W()*Math.PI);if(te.add(Ft),c){const lt=c.exterior,Rt=Math.min(...lt.map(([Vt,de])=>e(Vt,de))),zt=12.6;Qn(s,t.id,c);for(let Vt=0;Vt<lt.length;Vt++){const de=lt[Vt],Se=lt[(Vt+1)%lt.length],he=Math.hypot(Se[0]-de[0],Se[1]-de[1]);if(he<.05)continue;const se=`${c.id}_e${Vt}`,be=Tn(de,Se,Rt-2.6,zt,3,!1),Ce=new O(be,m);Ce.castShadow=!0,Ce.receiveShadow=!0,Ce.userData={buildingId:t.id,wallKey:se,isMainFacade:!1},i.add(Ce),o.push(Ce);const Wt=Tn(de,Se,Rt,zt,3,!0),_e=new O(Wt,new vt({visible:!1}));_e.visible=!1,_e.userData={buildingId:t.id,wallKey:se,isPhotoOverlay:!0},i.add(_e);const Me=(Se[1]-de[1])/he,Pe=-(Se[0]-de[0])/he;r.set(se,{wallKey:se,label:li(Me,Pe,he),mesh:Ce,overlayMesh:_e,decGroup:new me,width:he,height:zt-Rt,midX:(de[0]+Se[0])*.5,midZ:(de[1]+Se[1])*.5,midGroundY:e((de[0]+Se[0])*.5,(de[1]+Se[1])*.5),nx:Me,nz:Pe,hasPhoto:!1,photoDataUrl:null})}const G=new yn;lt.forEach(([Vt,de],Se)=>{Se===0?G.moveTo(Vt,-de):G.lineTo(Vt,-de)}),G.closePath();const ot=new O(new hi(G),n.c02IvyClusterMat);ot.rotation.x=-Math.PI/2,ot.position.y=zt+.04,ot.receiveShadow=!0,i.add(ot);const q=aa(33007);for(let Vt=0;Vt<54;Vt++){const de=Vt<34?3:0,Se=lt[de],he=lt[(de+1)%lt.length],se=q(),be=Se[0]+(he[0]-Se[0])*se+(q()-.5)*.28,Ce=Se[1]+(he[1]-Se[1])*se+(q()-.5)*.28,Wt=zt-.06+q()*.42;P(i,be,Wt,Ce,.68+q()*.46,n.c02IvyMat,q()*Math.PI)}for(let Vt=0;Vt<16;Vt++){const de=1.65+(q()-.5)*1.3,Se=-7.8+(q()-.5)*1.7,he=zt+.35+q()*1.05;P(i,de,he,Se,.66+q()*.34,n.c02IvyMat,q()*Math.PI);const se=new O(new ji(.08+q()*.04,1),n.c02TrumpetRedMat);se.position.set(de+.14,he+.08,Se+.12),i.add(se)}const rt=e(2.8,-3.5);l.push(gg(i,2.8,rt-.15,-3.5,n));const et=[-3.62,-2.53],xt=[-10,-3.6],At=Math.hypot(xt[0]-et[0],xt[1]-et[1]),jt=new me,$t=(et[0]+xt[0])*.5,Jt=(et[1]+xt[1])*.5,fe=e($t,Jt);jt.position.set($t,fe+.55,Jt),jt.rotation.y=Math.atan2(1.0700000000000003,xt[0]-et[0]),v(jt,At,.04,.04,n.iron,0,.45,0),v(jt,At,.035,.035,n.iron,0,-.35,0);for(let Vt=0;Vt<24;Vt++)v(jt,.022,.96,.022,n.iron,(Vt/23-.5)*At,.02,0);for(const Vt of[-At*.5,0,At*.5])v(jt,.09,1.25,.09,n.c02DarkWood,Vt,-.05,0,!0);i.add(jt)}if(f){const lt=f.exterior,Rt=Math.min(...lt.map(([he,se])=>e(he,se))),G=Math.max(...lt.map(([he,se])=>e(he,se)))+4.25;h=Math.max(h,G),Qn(s,t.id,f);for(let he=0;he<lt.length;he++){const se=lt[he],be=lt[(he+1)%lt.length],Ce=Math.hypot(be[0]-se[0],be[1]-se[1]);if(Ce<.05)continue;const Wt=`${f.id}_e${he}`,_e=Tn(se,be,Rt-3.6,G,3.3,!1),Me=new O(_e,m);Me.castShadow=!0,Me.receiveShadow=!0,Me.userData={buildingId:t.id,wallKey:Wt,isMainFacade:!1},i.add(Me),o.push(Me);const Pe=Tn(se,be,Rt,G,3.3,!0),Je=new O(Pe,new vt({visible:!1}));Je.visible=!1,Je.userData={buildingId:t.id,wallKey:Wt,isPhotoOverlay:!0},i.add(Je);const Et=new me;Et.userData={buildingId:t.id,wallKey:Wt,isFacadeDetail:!0,isMainDetail:!1},i.add(Et);const Kt=(be[1]-se[1])/Ce,ie=-(be[0]-se[0])/Ce;r.set(Wt,{wallKey:Wt,label:li(Kt,ie,Ce),mesh:Me,overlayMesh:Je,decGroup:Et,width:Ce,height:G-Rt,midX:(se[0]+be[0])*.5,midZ:(se[1]+be[1])*.5,midGroundY:e((se[0]+be[0])*.5,(se[1]+be[1])*.5),nx:Kt,nz:ie,hasPhoto:!1,photoDataUrl:null})}const ot=lt[5],q=lt[0],rt=Math.hypot(q[0]-ot[0],q[1]-ot[1]),et=(q[0]-ot[0])/rt,xt=(q[1]-ot[1])/rt,At=-xt,jt=et;let $t=1/0,Jt=-1/0,fe=1/0,Vt=-1/0;for(const[he,se]of lt){const be=he*et+se*xt,Ce=he*At+se*jt;be<$t&&($t=be),be>Jt&&(Jt=be),Ce<fe&&(fe=Ce),Ce>Vt&&(Vt=Ce)}const de={cx:($t+Jt)*.5*et+(fe+Vt)*.5*At,cz:($t+Jt)*.5*xt+(fe+Vt)*.5*jt,ux:et,uz:xt,vx:At,vz:jt,lenU:Jt-$t,lenV:Vt-fe};Ri(i,de,G,.56,A,m,n,-1,!1);const Se=r.get(`${f.id}_e5`);if(Se){const he=Se.decGroup,se=Pn(ot,q,(q[1]-ot[1])/rt,-(q[0]-ot[0])/rt,e),be=se.groundAtS(.14),Ce=se.placeOnFacade(.14,be,.03);v(Ce,2.32,.24,.14,n.c02DarkWood,0,2.52,.04,!0),v(Ce,2.05,2.48,.07,n.c02BarnDoor,0,1.22,.03,!0),he.add(Ce);const Wt=se.groundAtS(.4),_e=G-(Wt-.15),Me=rt*.5,Pe=se.placeOnFacade(.4,Wt-.1+_e*.5,.065),Je=new O(new qn(Me,_e+.15),n.c02IvyMat);Je.receiveShadow=!0,Pe.add(Je),he.add(Pe);const Et=aa(44007);for(let ie=0;ie<28;ie++){const Ae=.18+Et()*.44,ke=se.groundAtS(Ae),Fe=.1+Et()*.85;if(Ae<.27&&Fe<.52&&Et()>.35)continue;const I=ke+Fe*(G-ke),Q=se.placeOnFacade(Ae,I,.09+Et()*.11),at=new O(new qn(.95+Et()*.45,.9+Et()*.45),n.c02IvyMat);at.rotation.set((Et()-.5)*.24,(Et()-.5)*.38,Et()*Math.PI),at.castShadow=!0,at.receiveShadow=!0,Q.add(at),he.add(Q)}const Kt=se.placeOnFacade(.84,G-1.15,.03);v(Kt,.78,.14,.12,n.lintelStone,0,.38,.04),v(Kt,.6,.66,.07,n.belfryDark,0,0,.03),he.add(Kt)}}for(const lt of[d,u].filter(Boolean)){const Rt=lt.exterior,zt=Rt.map(([rt,et])=>e(rt,et)),G=Math.min(...zt),q=Math.max(...zt)+2.85;Qn(s,t.id,lt);for(let rt=0;rt<Rt.length;rt++){const et=Rt[rt],xt=Rt[(rt+1)%Rt.length],At=Math.hypot(xt[0]-et[0],xt[1]-et[1]);if(At<.05)continue;const jt=`${lt.id}_e${rt}`,$t=Tn(et,xt,G-3,q,3.4,!1),Jt=new O($t,m);Jt.castShadow=!0,Jt.receiveShadow=!0,Jt.userData={buildingId:t.id,wallKey:jt,isMainFacade:!1},i.add(Jt),o.push(Jt);const fe=Tn(et,xt,G,q,3.4,!0),Vt=new O(fe,new vt({visible:!1}));Vt.visible=!1,Vt.userData={buildingId:t.id,wallKey:jt,isPhotoOverlay:!0},i.add(Vt);const de=(xt[1]-et[1])/At,Se=-(xt[0]-et[0])/At;r.set(jt,{wallKey:jt,label:li(de,Se,At),mesh:Jt,overlayMesh:Vt,decGroup:new me,width:At,height:q-G,midX:(et[0]+xt[0])*.5,midZ:(et[1]+xt[1])*.5,midGroundY:e((et[0]+xt[0])*.5,(et[1]+xt[1])*.5),nx:de,nz:Se,hasPhoto:!1,photoDataUrl:null})}Cs(i,Rt,q,A,3.2)}return{walls:r,mainFacade:a,buildingMaxY:Math.max(h,D+3.6),lanternRefs:l,customFocus:{x:8.5,z:1.5,lookX:-2.5,lookZ:-14,pitch:.13},customStyleLabel:"Arquitectura real modelada en 3D (galería de 5 arcos, 5 buhardillas, fachada Este ocre y borda con hiedra)"}}function _g(i,t,e){const n=new me;v(n,.055,.34,.05,e.iron,0,-.04,.025),v(n,.04,.04,t,e.iron,0,.08,t*.5);const o=new O(new pe(.026,.36,.026),e.iron);o.position.set(0,-.06,t*.34),o.rotation.x=.78,n.add(o);const s=new O(new _i(.075,.012,6,12),e.iron);s.rotation.y=Math.PI/2,s.position.set(0,-.02,t*.22),n.add(s);const r=new O(new _i(.05,.011,6,10),e.iron);r.rotation.y=Math.PI/2,r.position.set(0,.03,t*.52),n.add(r);const a=t-.04,l=new O(new Rn(.18,.16,4),e.iron);l.rotation.y=Math.PI/4,l.position.set(0,.02,a),n.add(l);const h=new vt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),d=new O(new ne(.11,.075,.26,4),h);d.rotation.y=Math.PI/4,d.position.set(0,-.14,a),n.add(d);const u=new O(new ne(.08,.038,.06,4),e.iron);u.rotation.y=Math.PI/4,u.position.set(0,-.3,a),n.add(u);const c=new bi(16758880,0,20,1.65);return c.position.set(0,-.22,a+.18),n.add(c),i.add(n),{glassMat:h,light:c}}function ql(i,t,e,n,o,s,r,a,l){const h=Math.hypot(e[0]-t[0],e[1]-t[1]),d=new cn,u=new Float32Array([t[0],o,t[1],e[0],o,e[1],n[0],s,n[1]]),c=(o-r)/a,f=(s-r)/a,g=h/a,x=new Float32Array([0,c,g,c,g*.5,f]);d.setAttribute("position",new Be(u,3)),d.setAttribute("uv",new Be(x,2)),d.computeVertexNormals();const p=new O(d,l);p.castShadow=!0,p.receiveShadow=!0,i.add(p)}function Go(i,t,e,n,o,s){const r=e[0]-t[0],a=e[1]-t[1],l=e[2]-t[2],h=Math.hypot(r,a,l),d=new O(new pe(n,o,h),s);d.position.set((t[0]+e[0])*.5,(t[1]+e[1])*.5,(t[2]+e[2])*.5),d.lookAt(e[0],e[1],e[2]),d.castShadow=!0,d.receiveShadow=!0,i.add(d)}function Mg(i,t,e,n,o,s){const r=new Map;let a=null;const l=[],h=t.parts[0],d=h.exterior;Qn(s,t.id,h);const u=d.map(([Mt,It])=>e(Mt,It)),c=Math.min(...u),f=Math.max(...u),g=c-3,x=f+3.08,p=1.42,m=x+p;let S=-1,_=-1,y=-1;for(let Mt=0;Mt<d.length;Mt++){const It=d[Mt],Ut=d[(Mt+1)%d.length],qt=Ut[0]-It[0],Ft=Ut[1]-It[1],lt=Math.hypot(qt,Ft)||1,Rt=Ft/lt,zt=-qt/lt;zt<-.6?S=Mt:zt>.6?_=Mt:Rt>.6||Rt<-.6&&(y=Mt)}const A=3.2,w=new vt({map:n.c03Stone.map,bumpMap:n.c03Stone.bumpMap,bumpScale:.14,roughness:.92,metalness:.02}),E=ui(n.c03ClayRoof,1,1);E.side=_n;for(let Mt=0;Mt<d.length;Mt++){const It=d[Mt],Ut=d[(Mt+1)%d.length],qt=Math.hypot(Ut[0]-It[0],Ut[1]-It[1]);if(qt<.05)continue;const Ft=Mt===y,lt=Mt===S,Rt=`${h.id}_e${Mt}`,zt=(Ut[1]-It[1])/qt,G=-(Ut[0]-It[0])/qt,ot=(It[0]+Ut[0])*.5,q=(It[1]+Ut[1])*.5,rt=e(ot,q),et=Tn(It,Ut,g,x,A,!1),xt=new O(et,w);xt.castShadow=!0,xt.receiveShadow=!0,xt.userData={buildingId:t.id,wallKey:Rt,isMainFacade:Ft},i.add(xt),o.push(xt);const At=Tn(It,Ut,rt-.15,x,A,!0),jt=new O(At,new vt({visible:!1}));jt.position.set(zt*.04,0,G*.04),jt.visible=!1,jt.userData={buildingId:t.id,wallKey:Rt,isPhotoOverlay:!0},i.add(jt);const $t=new me;$t.userData={buildingId:t.id,wallKey:Rt,isFacadeDetail:!0,isMainDetail:Ft},i.add($t);const Jt=Ft?`Fachada principal (Oeste) · ${qt.toFixed(1).replace(".",",")} m`:lt?`Fachada Norte (Portón) · ${qt.toFixed(1).replace(".",",")} m`:li(zt,G,qt),fe={wallKey:Rt,label:Jt,mesh:xt,overlayMesh:jt,decGroup:$t,width:qt,height:x-(rt-.15),midX:ot,midZ:q,midGroundY:rt,nx:zt,nz:G,hasPhoto:!1,photoDataUrl:null};r.set(Rt,fe),Ft&&(a=fe)}const C=d[S],b=d[(S+1)%d.length],M=d[_],T=d[(_+1)%d.length],R=[(C[0]+b[0])*.5,(C[1]+b[1])*.5],F=[(T[0]+M[0])*.5,(T[1]+M[1])*.5];ql(i,b,C,R,x,m,g,A,w),ql(i,T,M,F,x,m,g,A,w);const D=F[0]-R[0],H=F[1]-R[1],V=Math.hypot(D,H)||1,N=[D/V,H/V],z=.26,X=.38,j=[R[0]-N[0]*z,m,R[1]-N[1]*z],nt=[F[0]+N[0]*z,m,F[1]+N[1]*z];function ct(Mt,It,Ut){const qt=Mt[0]-It[0],Ft=Mt[1]-It[1],lt=Math.hypot(qt,Ft)||1,Rt=p*(X/lt);return[Mt[0]+qt/lt*X+N[0]*z*Ut,x-Rt,Mt[1]+Ft/lt*X+N[1]*z*Ut]}const J=ct(C,R,-1),k=ct(T,F,1),st=ct(b,R,-1),K=ct(M,F,1);function ht(Mt,It,Ut,qt){const Ft=Math.hypot(It[0]-Mt[0],It[2]-Mt[2]),lt=Math.hypot(Mt[0]-qt[0],Mt[1]-qt[1],Mt[2]-qt[2]),Rt=new cn,zt=new Float32Array([...Mt,...It,...Ut,...Mt,...Ut,...qt]),G=Ft/2.6,ot=lt/2.2,q=new Float32Array([0,0,G,0,G,ot,0,0,G,ot,0,ot]);Rt.setAttribute("position",new Be(zt,3)),Rt.setAttribute("uv",new Be(q,2)),Rt.computeVertexNormals();const rt=new O(Rt,E);rt.castShadow=!0,rt.receiveShadow=!0,i.add(rt)}ht(k,J,j,nt),ht(st,K,nt,j);const yt=Math.hypot(nt[0]-j[0],nt[2]-j[2])+.08,Pt=new O(new ne(.11,.11,yt,8),n.c03CutStone);Pt.rotation.x=Math.PI/2,Pt.position.set((j[0]+nt[0])*.5,m+.05,(j[2]+nt[2])*.5),Pt.lookAt(nt[0],m+.05,nt[2]),Pt.rotateX(Math.PI/2),Pt.castShadow=!0,i.add(Pt),Go(i,J,k,.08,.16,n.darkTimber),Go(i,st,K,.08,.16,n.darkTimber),Go(i,J,j,.09,.14,n.darkTimber),Go(i,st,j,.09,.14,n.darkTimber),Go(i,k,nt,.09,.14,n.darkTimber),Go(i,K,nt,.09,.14,n.darkTimber);const bt=r.get(`${h.id}_e${y}`),St=d[y],ut=d[(y+1)%d.length],W=Pn(St,ut,bt.nx,bt.nz,e),P=W.groundAtS(.115),gt=W.placeOnFacade(.115,P+2.42,.025);v(gt,.8,.4,.036,n.darkTimber,0,0,0,!0,!0),v(gt,.78,.38,.012,n.c03VillageSign,0,0,.018,!1,!0),bt.decGroup.add(gt);const _t=W.placeOnFacade(.115,P+1.44,.022);v(_t,.44,.66,.022,n.c03CaminoSign,0,0,0,!0,!0),bt.decGroup.add(_t);const Ot=W.placeOnFacade(.06,x-.42,.04);Ot.rotation.y+=.32,l.push(_g(Ot,.56,n)),bt.decGroup.add(Ot);const Tt=r.get(`${h.id}_e${S}`),Gt=d[S],Bt=d[(S+1)%d.length],B=Pn(Gt,Bt,Tt.nx,Tt.nz,e),L=B.groundAtS(.45),it=B.placeOnFacade(.45,L,.02),ft=2.62,wt=2.68;v(it,2.92,.18,.22,n.c03CutStone,0,wt+.06,.06,!0,!0),v(it,2.76,.1,.24,n.c03CutStone,0,.02,.06,!1,!0),v(it,.09,wt+.04,.14,n.c03GateTrim,-ft*.5+.015,wt*.5,.04,!0),v(it,.09,wt+.04,.14,n.c03GateTrim,ft*.5-.015,wt*.5,.04,!0),v(it,ft,.09,.14,n.c03GateTrim,0,wt-.04,.04,!0),v(it,2.56,2.64,.08,n.c03MetalGate,0,wt*.5-.02,.01,!0,!0),v(it,.055,2.6,.025,n.c03GateTrim,0,wt*.5-.02,.058,!0);for(const Mt of[.58,2.1])v(it,.42,.055,.022,n.c03GateTrim,-ft*.5+.24,Mt,.058),v(it,.42,.055,.022,n.c03GateTrim,ft*.5-.24,Mt,.058);v(it,.34,.042,.032,n.c03GateTrim,0,1.18,.068),v(it,.08,.12,.036,n.c03GateTrim,.14,1.18,.072),Tt.decGroup.add(it);const pt=r.get(`${h.id}_e${_}`),Yt=d[_],Nt=d[(_+1)%d.length],te=Pn(Yt,Nt,pt.nx,pt.nz,e).placeOnFacade(.5,x+p*.34,.03);return v(te,.72,.12,.1,n.c03CutStone,0,.34,.03,!0),v(te,.72,.1,.12,n.c03CutStone,0,-.34,.04,!0),v(te,.54,.58,.06,n.darkTimber,0,0,.025,!0),pt.decGroup.add(te),{walls:r,mainFacade:a,buildingMaxY:m,lanternRefs:l,customStyleLabel:"Borda tradicional modelada en 3D (portón metálico Norte, cartel Ligüerre de Ara y Camino de Santiago)",customFocus:{x:-17.5,z:4.8,lookX:-11.5,lookZ:15,pitch:.04}}}function Ji(i,t,e,n,o,s,r,a,l){const[h,d]=t,[u,c]=e,f=u-h,g=c-d,x=Math.hypot(f,g),p=g/x,m=-f/x,_=Pn(t,e,p,m,l).placeOnFacade(n,o,.02);v(_,s+.22,.14,.12,a.c06CutStone,0,r*.5+.06,.04,!0),v(_,s+.22,.12,.16,a.c06CutStone,0,-r*.5-.05,.06,!0),v(_,s,r,.06,a.belfryDark,0,0,.02),v(_,s-.12,r-.1,.04,a.c06WoodShutter,0,0,.042),i.add(_)}function vg(i,t,e){const n=new me;v(n,.06,.34,.05,e.iron,0,-.05,.03),v(n,.04,.04,t,e.iron,0,.08,t*.5);const o=new O(new pe(.028,.32,.028),e.iron);o.position.set(0,-.05,t*.36),o.rotation.x=.76,n.add(o);const s=new O(new _i(.07,.012,6,12),e.iron);s.rotation.y=Math.PI/2,s.position.set(0,-.01,t*.24),n.add(s);const r=t-.04,a=new O(new Rn(.19,.16,4),e.iron);a.rotation.y=Math.PI/4,a.position.set(0,.02,r),n.add(a);const l=new vt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),h=new O(new ne(.115,.08,.27,4),l);h.rotation.y=Math.PI/4,h.position.set(0,-.15,r),n.add(h);const d=new O(new ne(.085,.04,.06,4),e.iron);d.rotation.y=Math.PI/4,d.position.set(0,-.31,r),n.add(d);const u=new bi(16758880,0,20,1.65);return u.position.set(0,-.22,r+.22),n.add(u),i.add(n),{glassMat:l,light:u}}function yg(i,t,e,n,o){v(i,.17,.1,.54,o,t,e+.1,n,!0),v(i,.15,.1,.39,o,t,e,n-.075,!0),v(i,.14,.09,.24,o,t,e-.09,n-.15,!0)}function Zl(i,t,e,n,o,s,r="z"){const l=[[0,0,.24,.08075],[.24,.08075,.54,.095],[.54,.095,.82,.04275],[.82,.04275,1,0]];for(const[h,d,u,c]of l){const f=e+h*n,g=e+u*n,x=g-f,p=c-d,m=Math.hypot(x,p),S=new O(new pe(.018,m+.008,.018),s),_=(f+g)*.5,y=(d+c)*.5;r==="z"?(S.position.set(t,_,o+y),S.rotation.x=Math.atan2(p,x)):(S.position.set(t+(r==="x+"?y:-y),_,o),S.rotation.z=(r==="x+"?-1:1)*Math.atan2(p,x)),i.add(S)}}function Jl(i,t,e,n,o,s=!1){v(i,t,.12,e,o.c06CutStone,0,-.06,e*.5+.02,!0,!0);for(let u=0;u<n;u++){const f=((n===1?.5:u/(n-1))-.5)*(t-.42);yg(i,f,-.26,e*.46,o.c06CutStone)}const r=.96,a=e-.04,l=t-.08,h=s?o.c06RailTop:o.iron;v(i,l,.036,.036,h,0,r,a),v(i,l,.022,.022,o.iron,0,r-.16,a+.038),v(i,l,.026,.026,o.iron,0,.24,a+.08),v(i,l,.03,.03,o.iron,0,.04,a);const d=Math.max(10,Math.round(l*6.8));for(let u=0;u<d;u++){const c=(u/(d-1)-.5)*(l-.06);if(Zl(i,c,.02,r-.02,a,o.iron,"z"),u<d-1&&u%2===0){const f=c+(l-.06)/((d-1)*2),g=new O(new _i(.048,.008,5,10),o.iron);g.position.set(f,.13,a+.048),i.add(g)}}for(const u of[-1,1]){const c=u*(l*.5-.01),f=u>0?"x+":"x-";v(i,.03,.034,e-.06,h,c,r,e*.5+.01),v(i,.026,.026,e-.06,o.iron,c,.04,e*.5+.01);for(let g=0;g<4;g++){const x=.14+g/3*(e-.2);Zl(i,c,.02,r-.02,x,o.iron,f)}}}function ca(i,t,e,n,o,s=.34,r=.22){v(i,t+s,r,.14,o.c06CutStone,0,e*.5+r*.45,.04,!0),n&&v(i,t+.24,.11,.18,o.c06CutStone,0,-e*.5-.05,.06,!0),v(i,t+.08,e+.04,.06,o.belfryDark,0,0,.022),v(i,t,e,.045,o.c06WoodShutter,0,0,.046),v(i,.022,e-.06,.02,o.belfryDark,0,0,.066)}function Sg(i,t,e,n,o){const s=new me;s.position.set(t,e,n);const r=new O(new ne(.24,.3,3,12),o.c06CutStone);r.position.y=.7,r.castShadow=!0,r.receiveShadow=!0,s.add(r);const a=new O(new ne(.36,.32,.11,12),o.c06CutStone);a.position.y=2.02,a.castShadow=!0,s.add(a);const l=new O(new ne(.22,.23,.28,12),o.belfryDark);l.position.y=2.21,s.add(l);const h=new O(new ne(.38,.35,.11,12),o.c06CutStone);h.position.y=2.4,h.castShadow=!0,s.add(h);for(let c=0;c<4;c++){const f=c/4*Math.PI*2,g=new O(new pe(.06,.3,.06),o.c06CutStone);g.position.set(Math.cos(f)*.23,2.21,Math.sin(f)*.23),s.add(g)}const d=new O(new Rn(.42,.42,12),o.c06CutStone);d.position.y=2.66,d.castShadow=!0,s.add(d);const u=new O(new Rn(.11,.44,10),o.c06CutStone);u.position.y=3.04,u.castShadow=!0,s.add(u),i.add(s)}function wg(i,t,e,n,o,s){const r=new Map;let a=null;const l=[],h=t.parts[0];Qn(s,t.id,h);const d=[14.35,-11.4],u=[22.35,-9.35],c=[17.25,-22.74],f=[25.33,-20.74],g=e(d[0],d[1]),x=e(u[0],u[1]),p=(g+x)*.5,m=Math.min(g,x,e(c[0],c[1]),e(f[0],f[1])),S=m-3.6,_=g+7.35,y=_+4.4,A=new vt({map:n.c06RubbleStone.map,bumpMap:n.c06RubbleStone.bumpMap,bumpScale:.13,roughness:.91,metalness:.02}),w=ui(n.c06RoofSlate,1,1),E=(rt,et,xt,At,jt,$t=!1)=>{const Jt=Math.hypot(At[0]-xt[0],At[1]-xt[1]),fe=(At[1]-xt[1])/Jt,Vt=-(At[0]-xt[0])/Jt,de=(xt[0]+At[0])*.5,Se=(xt[1]+At[1])*.5,he=e(de,Se),se=Tn(xt,At,S,_,jt,!1),be=new O(se,A);be.castShadow=!0,be.receiveShadow=!0,be.userData={buildingId:t.id,wallKey:rt,isMainFacade:$t},i.add(be),o.push(be);const Ce=Tn(xt,At,he-.15,_,jt,!0),Wt=new O(Ce,new vt({visible:!1}));Wt.position.set(fe*.04,0,Vt*.04),Wt.visible=!1,Wt.userData={buildingId:t.id,wallKey:rt,isPhotoOverlay:!0},i.add(Wt);const _e=new me;_e.userData={buildingId:t.id,wallKey:rt,isFacadeDetail:!0,isMainDetail:$t},i.add(_e);const Me={wallKey:rt,label:et,mesh:be,overlayMesh:Wt,decGroup:_e,width:Jt,height:_-(he-.15),midX:de,midZ:Se,midGroundY:he,nx:fe,nz:Vt,hasPhoto:!1,photoDataUrl:null};return r.set(rt,Me),Me},C=Math.hypot(d[0]-u[0],d[1]-u[1]);a=E("main_front_south",`Fachada principal (Sur) · ${C.toFixed(1).replace(".",",")} m`,u,d,3.6,!0);const b=E("side_west","Fachada lateral Oeste · 11,7 m",d,c,3.6),M=E("rear_north","Fachada trasera (Norte) · 8,3 m",c,f,3.6),T=E("side_east","Fachada lateral Este · 11,8 m",f,u,3.6);Ji(b.decGroup,d,c,.25,p+3.85,.86,1.12,n,e),Ji(b.decGroup,d,c,.25,p+6.05,.84,1.04,n,e),Ji(M.decGroup,c,f,.3,p+3.85,.9,1.18,n,e),Ji(M.decGroup,c,f,.7,p+3.85,.9,1.18,n,e),Ji(M.decGroup,c,f,.3,p+6.1,.86,1.1,n,e),Ji(M.decGroup,c,f,.7,p+6.1,.86,1.1,n,e),Ji(T.decGroup,f,u,.62,p+3.85,.86,1.12,n,e),Ji(T.decGroup,f,u,.62,p+6.05,.84,1.06,n,e);const R=Math.hypot(u[0]-f[0],u[1]-f[1]),D=Pn(f,u,(u[1]-f[1])/R,-(u[0]-f[0])/R,e).placeOnFacade(.055,x+3.96,.04);l.push(vg(D,.68,n)),T.decGroup.add(D);const H=a.decGroup,V=d[0]-u[0],z=(d[1]-u[1])/C,X=-V/C,j=Pn(u,d,z,X,e),nt=Math.floor((_-m)/.48);for(let rt=0;rt<nt;rt++){const et=m+.24+rt*.48;if(et>_-.15)continue;const At=rt%2===0?.46:.28,jt=j.placeOnFacade(0,et,.02);v(jt,At,.38,.06,n.c06CutStone,At*.5-.02,0,.01),H.add(jt);const $t=j.placeOnFacade(1,et,.02);v($t,At,.38,.06,n.c06CutStone,-At*.5+.02,0,.01),H.add($t)}const ct=j.placeOnFacade(.012,(_+g)*.5,.1);ct.add(new O(new ne(.04,.04,_-g+.2,8),n.iron)),H.add(ct);const J=j.groundAtS(.27),k=j.placeOnFacade(.27,J,.02),st=1.12,K=2.08;for(const rt of[-1,1])v(k,.22,K+.06,.16,n.c06CutStone,rt*(st*.5+.11),K*.5,.05,!0),v(k,.28,.24,.22,n.c06CutStone,rt*(st*.5+.11),.1,.07,!0);v(k,1.68,.28,.18,n.c06CutStone,0,K+.14,.06,!0),v(k,st+.04,K+.02,.06,n.belfryDark,0,K*.5,.01),v(k,st,K,.045,n.c06DoorWood,0,K*.5,.032);const ht=K*.38;v(k,st,ht,.03,n.c06Kickplate,0,ht*.5,.055),v(k,.26,.84,.025,n.darkGlass,0,ht+.62,.058),v(k,.04,.16,.04,n.iron,.36,.96,.072),v(k,1.62,.08,.92,n.c06BenchTop,0,-.02,.46,!1,!0),H.add(k);const yt=j.groundAtS(.095),Pt=j.placeOnFacade(.095,yt+1.82,.02);v(Pt,.42,.42,.04,n.c06CRPlaque,0,0,.02),H.add(Pt);const bt=j.placeOnFacade(.095,yt+1.24,.02);v(bt,.3,.3,.06,n.iron,0,0,.008),v(bt,.26,.26,.05,n.c06BenchTop,0,0,.022),H.add(bt);const St=j.placeOnFacade(.085,yt+3.25,.03);v(St,.34,.46,.14,n.c06WhiteBox,0,0,.06,!0),v(St,.025,1.38,.025,n.iron,.05,.9,.02),v(St,.72,.025,.025,n.iron,-.3,1.58,.02),v(St,.025,.56,.025,n.iron,-.14,-.34,.02),v(St,.22,.025,.025,n.iron,-.04,-.6,.02),H.add(St);const ut=j.placeOnFacade(.405,J+1.42,.03);v(ut,.24,.32,.12,n.iron,0,0,.06,!0),H.add(ut);const W=.66,P=j.groundAtS(W),gt=3.55,_t=P+.56,Ot=j.placeOnFacade(W,0,.3);v(Ot,gt,.13,.48,n.c06BenchTop,0,_t,0,!0,!0);for(const rt of[-1.36,0,1.36]){const et=_t-.06,xt=m-.25;v(Ot,.24,et-xt,.38,n.c06CutStone,rt,(et+xt)*.5,0,!0,!0)}H.add(Ot);const Tt=j.placeOnFacade(.28,p+3.92,.02);v(Tt,1.06,.5,.05,n.c06WallPlaque,0,0,.02),H.add(Tt);const Gt=p+2.86,Bt=j.placeOnFacade(.585,Gt,.01);Jl(Bt,3.68,.58,5,n,!0),H.add(Bt);for(const rt of[.46,.7]){const et=j.placeOnFacade(rt,Gt+1.01,.01);ca(et,.98,2.02,!1,n,.34,.22),H.add(et)}const B=p+5.28,L=j.placeOnFacade(.46,B,.01);Jl(L,1.74,.54,3,n,!1),H.add(L);const it=j.placeOnFacade(.46,B+.99,.01);ca(it,.98,1.98,!1,n,.44,.22),H.add(it);const ft=1.16,wt=j.placeOnFacade(.7,B+1.98-ft*.5,.01);ca(wt,.92,ft,!0,n,.34,.2),H.add(wt);const pt=-z,Yt=-X,Nt=-Yt,Xt=pt,te=[d,u,c,f];let Mt=1/0,It=-1/0,Ut=1/0,qt=-1/0;for(const[rt,et]of te){const xt=rt*pt+et*Yt,At=rt*Nt+et*Xt;xt<Mt&&(Mt=xt),xt>It&&(It=xt),At<Ut&&(Ut=At),At>qt&&(qt=At)}const Ft={cx:(Mt+It)*.5*pt+(Ut+qt)*.5*Nt,cz:(Mt+It)*.5*Yt+(Ut+qt)*.5*Xt,ux:pt,uz:Yt,vx:Nt,vz:Xt,lenU:It-Mt,lenV:qt-Ut};Ri(i,Ft,_,.51,w,A,n,-1,!1);const lt=Math.min(3.5,Math.max(1.5,Ft.lenV*.5*.51)),Rt=(rt,et,xt)=>[Ft.cx+rt*Ft.ux+et*Ft.vx,xt,Ft.cz+rt*Ft.uz+et*Ft.vz],zt=-Ft.lenU*.5-.44,G=Ft.lenV*.5+.48,ot=Rt(zt,0,_+lt+.04);for(const rt of[-1,1]){const et=Rt(zt,rt*G,_-.14),xt=new Z(...et),At=new Z(...ot),jt=new Z().subVectors(At,xt),$t=new O(new pe(.18,jt.length()+.1,.24),n.darkTimber);$t.position.copy(xt).add(At).multiplyScalar(.5),$t.quaternion.setFromUnitVectors(new Z(0,1,0),jt.normalize()),i.add($t)}const q=Rt(-Ft.lenU*.5+1.85,2.78,_+lt*.62);return Sg(i,q[0],q[1],q[2],n),{walls:r,mainFacade:a,buildingMaxY:y,lanternRefs:l,customFocus:{x:14.2,z:.2,lookX:18.35,lookZ:-10.38,pitch:.22},customStyleLabel:"Arquitectura real modelada en 3D (Casa Rural nº 9: piedra del Sobrarbe, balcones de forja panzuda, banco corrido y chimenea espantabrujas)"}}function bg(i,t,e,n,o,s,r){const[a,l]=t,[h,d]=e,u=h-a,c=d-l,f=Math.hypot(u,c);if(f<3.6||s<1)return;const g=c/f,x=-u/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/4.2)));for(let S=1;S<Math.min(s,3);S++){const _=n+S*2.95+.6;if(!(_+.95>o))for(let y=0;y<m;y++){const A=(y+1)/(m+1),w=new me;w.position.set(a+u*A+g*.03,_,l+c*A+x*.03),w.rotation.y=p,v(w,1,1.38,.08,r.c12DoorStone,0,0,.03),v(w,.74,1.12,.05,r.c12DarkTimber,0,0,.06),v(w,.58,.92,.04,r.darkGlass,0,0,.078),i.add(w)}}}function la(i,t,e,n,o){const a=t*.5,l=e*.5,h=t-.14*2,d=e-.14*2;v(i,.14,e-.14,.09,o.c12WhiteTrim,-a+.14*.5,-.14*.5,.055,!0),v(i,.14,e-.14,.09,o.c12WhiteTrim,a-.14*.5,-.14*.5,.055,!0),v(i,t+.04,.14,.11,o.c12WhiteTrim,0,-l+.14*.5,.065,!0);const u=new yn;u.moveTo(-a,0),u.quadraticCurveTo(0,.11,a,0),u.lineTo(a,.14+.02),u.quadraticCurveTo(0,.11+.14+.02,-a,.14+.02),u.closePath();const c=new O(new zn(u,{depth:.09,bevelEnabled:!1,curveSegments:14}),o.c12WhiteTrim);c.position.set(0,l-.14,.01),c.castShadow=!0,i.add(c);const f=new yn;f.moveTo(-h*.5,-d*.5),f.lineTo(h*.5,-d*.5),f.lineTo(h*.5,d*.5),f.quadraticCurveTo(0,d*.5+.11,-h*.5,d*.5),f.closePath();const g=new O(new hi(f,12),o.c12RevealBlueGrey);g.position.set(0,0,.032),i.add(g),v(i,.11,d,.065,o.c12RevealBlueGrey,-h*.5+.055,0,.058),v(i,.11,d,.065,o.c12RevealBlueGrey,h*.5-.055,0,.058),v(i,h,.09,.065,o.c12RevealBlueGrey,0,-d*.5+.045,.058);const x=h-.18,p=d-.14;v(i,x,p,.035,o.c12DarkTimber,0,-.02,.048);const m=(x-.11)*.5,S=p-.14;if(v(i,m,S,.028,o.darkGlass,-m*.5-.018,-.02,.06),v(i,m,S,.028,o.darkGlass,m*.5+.018,-.02,.06),v(i,.04,p-.04,.042,o.c12DarkTimber,0,-.02,.068),v(i,x-.04,.04,.04,o.c12DarkTimber,0,p*.22,.068),n){const _=Math.min(.56,p*.34),y=-d*.5+.04,A=.115;v(i,h-.02,.032,.032,o.iron,0,y+_,A),v(i,h-.02,.026,.026,o.iron,0,y+.04,A);const w=Math.max(5,Math.round(h*6.5));for(let E=0;E<w;E++){const b=(E/(w-1)-.5)*(h-.14);v(i,.02,_,.02,o.iron,b,y+_*.5,A)}}}function Tg(i,t,e,n){const r=t*.5,a=e*.5,l=t-.14*2,h=e-.14;v(i,.14,e-.14,.095,n.c12WhiteTrim,-r+.14*.5,-.14*.5,.055,!0),v(i,.14,e-.14,.095,n.c12WhiteTrim,r-.14*.5,-.14*.5,.055,!0);const d=new yn;d.moveTo(-r,0),d.quadraticCurveTo(0,.14,r,0),d.lineTo(r,.14+.03),d.quadraticCurveTo(0,.14+.14+.03,-r,.14+.03),d.closePath();const u=new O(new zn(d,{depth:.095,bevelEnabled:!1,curveSegments:16}),n.c12WhiteTrim);u.position.set(0,a-.14,.01),u.castShadow=!0,i.add(u);const c=new yn;c.moveTo(-l*.5,-a),c.lineTo(l*.5,-a),c.lineTo(l*.5,a-.14),c.quadraticCurveTo(0,a-.14+.14,-l*.5,a-.14),c.closePath();const f=new O(new hi(c,14),n.c12RevealBlueGrey);f.position.set(0,0,.032),i.add(f),v(i,.14,h,.075,n.c12RevealBlueGrey,-l*.5+.07,-.14*.5,.06),v(i,.14,h,.075,n.c12RevealBlueGrey,l*.5-.07,-.14*.5,.06);const g=l-.24,x=h-.12;v(i,g,x,.04,n.c12DarkTimber,0,-.14*.5-.04,.048);const p=(g-.12)*.5;v(i,p,x*.62,.03,n.darkGlass,-p*.5-.018,.14,.062),v(i,p,x*.62,.03,n.darkGlass,p*.5+.018,.14,.062),v(i,.04,x,.045,n.c12DarkTimber,0,-.14*.5-.04,.07);const m=t+.14,S=.36;v(i,m,.11,S,n.c12DoorStone,0,-a-.04,S*.5+.02,!0);const _=1,y=-a+.02,A=S-.03;v(i,m-.04,.038,.038,n.iron,0,y+_,A),v(i,m-.04,.03,.03,n.iron,0,y+.09,A);const w=11;for(let E=0;E<w;E++){const C=(E/(w-1)-.5)*(m-.14);v(i,.022,_,.022,n.iron,C,y+_*.5,A)}for(const E of[-.77,m*.5-.03])v(i,.032,.038,S-.05,n.iron,E,y+_,S*.5+.01),v(i,.028,.028,S-.05,n.iron,E,y+.09,S*.5+.01)}function Eg(i,t){const h=.41999999999999993,d=1.14-.16,u=new yn;u.moveTo(-1.52,-1.14),u.lineTo(-1.52,h+.04),u.bezierCurveTo(-1.52,1.14+.06,-1.52*.45,1.14+.14,0,1.14+.14),u.bezierCurveTo(1.52*.45,1.14+.14,1.52,1.14+.06,1.52,h+.04),u.lineTo(1.52,-1.14),u.lineTo(1.36,-1.14),u.lineTo(1.36,h),u.bezierCurveTo(1.36,d-.02,1.36*.44,d+.12,0,d+.12),u.bezierCurveTo(-1.36*.44,d+.12,-1.36,d-.02,-1.36,h),u.lineTo(-1.36,-1.14),u.closePath();const c=new O(new zn(u,{depth:.1,bevelEnabled:!1,curveSegments:22}),t.c12WhiteTrim);c.position.set(0,0,.02),c.castShadow=!0,c.receiveShadow=!0,i.add(c);const f=new yn;f.moveTo(-1.36,-1.14),f.lineTo(1.36,-1.14),f.lineTo(1.36,h),f.bezierCurveTo(1.36,d-.02,1.36*.44,d+.12,0,d+.12),f.bezierCurveTo(-1.36*.44,d+.12,-1.36,d-.02,-1.36,h),f.closePath();const g=new hi(f,22),x=g.attributes.position,p=g.attributes.uv,m=d+.12- -1.14;for(let T=0;T<x.count;T++){const R=(x.getX(T)+1.36)/2.72,F=(x.getY(T)+1.14)/m;p.setXY(T,R,F)}p.needsUpdate=!0;const S=new O(g,t.c12LoggiaVaultMat);S.position.set(0,0,.036),i.add(S),v(i,.09,h+1.14,.12,t.c12RevealBlueGrey,-1.36+.045,(-1.14+h)*.5,.068),v(i,.09,h+1.14,.12,t.c12RevealBlueGrey,1.36-.045,(-1.14+h)*.5,.068);const _=3.14,y=.62;v(i,_,.14,y,t.c12DoorStone,0,-1.14-.05,y*.5+.02,!0),v(i,_+.06,.06,y+.04,t.c12DoorStone,0,-1.14-.02,y*.5+.02,!0);const A=7;for(let T=0;T<A;T++){const F=-1.36+T/(A-1)*2.72;v(i,.16,.16,.46,t.c12DoorStone,F,-1.14-.18,.25,!0),v(i,.14,.16,.28,t.c12DoorStone,F,-1.14-.3,.16,!0)}const w=.96,E=-1.14+.02,C=y-.05;v(i,_-.06,.042,.042,t.iron,0,E+w,C),v(i,_-.06,.032,.032,t.iron,0,E+w-.15,C),v(i,_-.06,.032,.032,t.iron,0,E+.12,C);const b=17;for(let T=0;T<b;T++){const R=T/(b-1),F=(R-.5)*(_-.16),D=Math.sin(R*Math.PI)*.065;if(v(i,.024,w,.024,t.iron,F,E+w*.5,C+D),T%2===1&&T<b-1){const H=new O(new _i(.068,.012,6,12),t.iron);H.position.set(F,E+w-.075,C+D),i.add(H)}}const M=new O(new _i(.22,.016,6,16),t.iron);M.position.set(0,E+w*.52,C+.075),i.add(M);for(const T of[-1.53,_*.5-.04])v(i,.038,.042,y-.06,t.iron,T,E+w,y*.5+.01),v(i,.032,.032,y-.06,t.iron,T,E+.12,y*.5+.01),v(i,.024,w,.024,t.iron,T,E+w*.5,y*.5+.01)}function Kl(i,t,e,n,o,s,r,a,l){const h=-t.lenV*.5+.92,d=-.35,u=d-h,c=(h+d)*.5,f=1.56,g=n+.05,x=n+1.88,p=n+Math.min(o-.55,2.78),m=x-g,S=new me;S.position.set(t.cx+e*t.ux+c*t.vx,0,t.cz+e*t.uz+c*t.vz),S.rotation.y=l;const _=u*.5;v(S,f,m,u,s,0,g+m*.5,0,!0,!0);const y=1.24,A=1.06,w=n+1.28;v(S,y+.16,A+.16,.1,a.c12DarkTimber,0,w,_+.04,!0),v(S,y,A,.06,a.darkGlass,0,w,_+.08),v(S,.05,A,.075,a.c12DarkTimber,0,w,_+.095),v(S,y+.22,.1,.14,a.c12DarkTimber,0,w-A*.5-.05,_+.08);const E=f*.5+.04,C=new hi((()=>{const K=new yn;return K.moveTo(-E,x-.04),K.lineTo(E,x-.04),K.lineTo(0,p),K.closePath(),K})()),b=a.c12DarkTimber.clone();b.side=_n;const M=new O(C,b);M.position.z=_+.05,M.castShadow=!0,S.add(M);const T=M.clone();T.position.z=-u*.5,S.add(T);const R=.62,F=1.18,D=x-.12,H=_+R,V=-u*.5-.18,N=new cn,z=new Float32Array([-F,D,V,-F,D,H,0,p+.08,H,-F,D,V,0,p+.08,H,0,p+.08,V,F,D,H,F,D,V,0,p+.08,V,F,D,H,0,p+.08,V,0,p+.08,H]),X=new Float32Array([0,0,1.2,0,1.2,.7,0,0,1.2,.7,0,.7,0,0,1.2,0,1.2,.7,0,0,1.2,.7,0,.7]);N.setAttribute("position",new Be(z,3)),N.setAttribute("uv",new Be(X,2)),N.computeVertexNormals();const j=r.clone();j.side=_n;const nt=new O(N,j);nt.castShadow=!0,nt.receiveShadow=!0,S.add(nt);const ct=H-V,J=new O(new ne(.075,.075,ct+.14,6),a.c12DarkTimber);J.rotation.x=Math.PI/2,J.position.set(0,p+.12,(H+V)*.5),S.add(J);const k=Math.hypot(F,p+.08-D),st=Math.atan2(p+.08-D,F);for(const K of[-1,1]){const ht=new O(new pe(k+.08,.14,.08),a.c12DarkTimber);ht.position.set(K*F*.5,(D+p+.08)*.5-.04,H+.01),ht.rotation.z=-K*st,ht.castShadow=!0,S.add(ht);const yt=new O(new pe(.14,.16,.58),a.c12DarkTimber);yt.position.set(K*(f*.5+.12),x-.18,_+.28),yt.castShadow=!0,S.add(yt);const Pt=new O(new pe(.11,.42,.11),a.c12DarkTimber);Pt.position.set(K*(f*.5+.08),x-.42,_+.18),Pt.rotation.x=-.58,S.add(Pt)}i.add(S)}function jl(i,t,e,n,o,s,r){const a=new me;a.position.set(t,o,s),v(a,.05,.26,.05,r.iron,0,-.04,.03),v(a,.04,.04,n,r.iron,e*.06,.06,n*.5);const l=new O(new pe(.03,.24,.03),r.iron);l.position.set(e*.04,-.03,n*.36),l.rotation.x=.72,a.add(l);const h=e*.06,d=n-.04,u=new O(new Rn(.17,.14,4),r.iron);u.rotation.y=Math.PI/4,u.position.set(h,0,d),a.add(u);const c=new vt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),f=new O(new pe(.16,.21,.16),c);f.position.set(h,-.15,d),a.add(f);const g=new bi(16758880,0,18,1.7);return g.position.set(h,-.19,d+.14),a.add(g),i.add(a),{glassMat:c,light:g}}function Ag(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let h=-1/0;const d=t.parts.find(U=>U.id.endsWith("_part1")),u=t.parts.find(U=>U.id.endsWith("_part2")),c=t.parts.find(U=>U.id.endsWith("_part3")),f=t.parts.find(U=>U.id.endsWith("_part4"))||t.parts[0],g=t.parts.find(U=>U.id.endsWith("_part5")),x=t.parts.find(U=>U.id.endsWith("_part6")),p=new Set([f,g,x].filter(Boolean));let m=-1,S=-1;for(let U=0;U<f.exterior.length;U++){const $=f.exterior[U],tt=f.exterior[(U+1)%f.exterior.length],dt=tt[0]-$[0],mt=tt[1]-$[1],Ht=Math.hypot(dt,mt);-dt/(Ht||1)>.7&&Ht>S&&(S=Ht,m=U)}const _=f.exterior[m],y=f.exterior[(m+1)%f.exterior.length],A=y[0]-_[0],w=y[1]-_[1],E=Math.hypot(A,w),C=w/E,b=-A/E,M=e(y[0],y[1]),T=e(_[0],_[1]),R=Math.max(M,T)+9.55,D=Math.min(...[...p].flatMap(U=>U.exterior.map(([$,tt])=>e($,tt))))-3.6,V=(u?Math.max(...u.exterior.map(([U,$])=>e(U,$))):8.73)+5.75,z=(c?Math.max(...c.exterior.map(([U,$])=>e(U,$))):8.89)+1.55,j=(d?Math.max(...d.exterior.map(([U,$])=>e(U,$))):7.99)+4.9,nt=new vt({map:n.c12OchrePlaster.map,bumpMap:n.c12OchrePlaster.bumpMap,bumpScale:.055,roughness:.9,metalness:.01}),ct=new vt({map:n.c12WarmStone.map,bumpMap:n.c12WarmStone.bumpMap,bumpScale:.14,roughness:.92,metalness:.02}),J=ui(n.roofs[1],1,1);for(const U of t.parts){const $=U.exterior;if(!$||$.length<3)continue;const tt=$.map(([Dt,Zt])=>e(Dt,Zt)),dt=Math.min(...tt),mt=p.has(U),Ht=mt?D:dt-3.6;let Lt;mt?Lt=R:U===u?Lt=V:U===c?Lt=z:U===d?Lt=j:Lt=dt+4.5,Lt>h&&(h=Lt),Qn(s,t.id,U);for(let Dt=0;Dt<$.length;Dt++){const Zt=$[Dt],Te=$[(Dt+1)%$.length],ye=Math.hypot(Te[0]-Zt[0],Te[1]-Zt[1]);if(ye<.05)continue;const Re=U===f&&Dt===m,Ee=`${U.id}_e${Dt}`,oe=(Te[1]-Zt[1])/ye,Ke=-(Te[0]-Zt[0])/ye,Ct=(Zt[0]+Te[0])*.5,ae=(Zt[1]+Te[1])*.5,De=e(Ct,ae),Le=Re?3.2:3.6,$e=Re?nt:ct,ue=Tn(Zt,Te,Ht,Lt,Le,!1),we=new O(ue,$e);we.castShadow=!0,we.receiveShadow=!0,we.userData={buildingId:t.id,wallKey:Ee,isMainFacade:Re},i.add(we),o.push(we);const Ve=Tn(Zt,Te,De-.15,Lt,Le,!0),Ie=new O(Ve,new vt({visible:!1}));Ie.position.set(oe*.04,0,Ke*.04),Ie.visible=!1,Ie.userData={buildingId:t.id,wallKey:Ee,isPhotoOverlay:!0},i.add(Ie);const ee=new me;if(ee.userData={buildingId:t.id,wallKey:Ee,isFacadeDetail:!0,isMainDetail:Re},!Re&&!(U===f&&Dt===3||U===g&&(Dt===0||Dt===2)||U===x&&Dt===0||U===c&&(Dt===1||Dt===2||Dt===3)||U===u&&(Dt===4||Dt===5)||U===d&&(Dt===1||Dt===2||Dt===3))&&!(U===f&&Dt===0||U===g&&Dt===3||U===x&&Dt===3)&&!(U===u&&Dt===1)&&!(U===c&&Dt===0)&&!(U===f&&Dt===2)&&ye>=3.8&&U!==c){const Qe=(e(Zt[0],Zt[1])+e(Te[0],Te[1]))*.5;bg(ee,Zt,Te,Qe,Lt,Math.min(U.floors,3),n)}i.add(ee);const He={wallKey:Ee,label:Re?`Fachada principal (Sur) · ${ye.toFixed(1).replace(".",",")} m`:li(oe,Ke,ye),mesh:we,overlayMesh:Ie,decGroup:ee,width:ye,height:Lt-(De-.15),midX:Ct,midZ:ae,midGroundY:De,nx:oe,nz:Ke,hasPhoto:!1,photoDataUrl:null};r.set(Ee,He),Re&&(a=He)}}const k=a.decGroup,{fYaw:st,placeOnFacade:K,groundAtS:ht}=Pn(_,y,C,b,e),yt=Math.min(M,T)-.55,Pt=R-.36,bt=24,St=(Pt-yt)/bt;for(let U=0;U<bt;U++){const $=U%2===0?n.c12QuoinRed:n.c12WhiteTrim,tt=yt+(U+.5)*St,dt=St*.99,mt=K(0,tt,0);v(mt,.62,dt,.09,$,.31,0,.04,!0),v(mt,.09,dt,.3,$,-.02,0,-.1,!0),k.add(mt);const Ht=K(1,tt,0);v(Ht,.62,dt,.09,$,-.31,0,.04,!0),v(Ht,.09,dt,.3,$,.02,0,-.1,!0),k.add(Ht)}const ut=R-6.32,W=R-3.22,P=K(.5,ut,.035);v(P,E-1.2,.22,.06,n.c12ImpostaMat,0,0,0),k.add(P);const gt=K(.5,W,.035);v(gt,E-1.2,.22,.06,n.c12ImpostaMat,0,0,0),k.add(gt);const _t=K(.5,R-.14,.24);v(_t,E+.88,.16,.56,n.c12WhiteTrim,0,0,0),k.add(_t);const Ot=K(.5,R-.42,.06),Tt=new O(new qn(E-.1,.3),n.c12DentilMat);Ot.add(Tt),k.add(Ot);const Gt=K(.5,R-.18,.48),Bt=new O(new ne(.055,.055,E+.96,8),n.c12GutterMetal);Bt.rotation.z=Math.PI/2,Gt.add(Bt),k.add(Gt);const B=ht(.946),L=R-.36,it=L-(B-.1),ft=K(.946,(L+B-.1)*.5,.11);ft.add(new O(new ne(.045,.045,it,8),n.c12GutterMetal)),k.add(ft);const wt=K(.946,R-.27,.29),pt=new O(new ne(.042,.042,.42,8),n.c12GutterMetal);pt.rotation.x=1.12,wt.add(pt),k.add(wt);const Yt=ht(.015),Nt=L-(Yt-.1),Xt=K(.015,(L+Yt-.1)*.5,.1);Xt.add(new O(new ne(.036,.036,Nt,8),n.c12GutterMetal)),k.add(Xt);const te=R-4.76,Mt=R-1.78,It=[{s:.13,gw:1.04,gh:1.46,uw:1.04,uh:1.96},{s:.265,gw:1.04,gh:1.46,uw:1.04,uh:1.96},{s:.685,gw:1.12,gh:1.48,uw:1.12,uh:1.96},{s:.84,gw:1.44,gh:1.52,uw:1.46,uh:2.02}];for(const U of It){const $=K(U.s,ht(U.s)+1.48,.02);la($,U.gw,U.gh,!1,n),k.add($);const tt=K(U.s,te,.02);la(tt,U.uw,U.uh,!0,n),k.add(tt);const dt=K(U.s,Mt,.02);la(dt,U.uw,U.uh,!0,n),k.add(dt)}const Ut=.475,qt=ht(Ut),Ft=K(Ut,qt,.02),lt=1.22,Rt=2.34;v(Ft,.2,Rt+.14,.14,n.c12DoorStone,-lt*.5-.1,(Rt+.14)*.5-.12,.06,!0),v(Ft,.2,Rt+.14,.14,n.c12DoorStone,lt*.5+.1,(Rt+.14)*.5-.12,.06,!0),v(Ft,lt+.4,.22,.15,n.c12DoorStone,0,Rt+.02,.065,!0),v(Ft,lt,Rt,.05,n.belfryDark,0,Rt*.5-.1,.032),v(Ft,lt-.1,Rt-.08,.05,n.c12DarkTimber,0,Rt*.5-.1,.045),v(Ft,lt*.5-.12,Rt*.42,.03,n.belfryDark,-lt*.24,Rt*.65,.062),v(Ft,lt*.5-.12,Rt*.42,.03,n.belfryDark,lt*.24,Rt*.65,.062),v(Ft,lt+.46,.18,.34,n.c12DoorStone,0,.02,.14,!0),v(Ft,.36,.18,.04,n.c12Plaque11A,0,Rt+.28,.055),k.add(Ft);const zt=K(Ut,ut+1.38,.02);Tg(zt,1.46,2.46,n),k.add(zt);const G=K(Ut,W+1.32,.02);Eg(G,n),k.add(G);const ot=(_[0]-y[0])/E,q=(_[1]-y[1])/E,rt=-C,et=-b,xt=[...p].flatMap(U=>U.exterior);let At=1/0,jt=-1/0,$t=1/0,Jt=-1/0;for(const[U,$]of xt){const tt=U*ot+$*q,dt=U*rt+$*et;tt<At&&(At=tt),tt>jt&&(jt=tt),dt<$t&&($t=dt),dt>Jt&&(Jt=dt)}const fe={cx:(At+jt)*.5*ot+($t+Jt)*.5*rt,cz:(At+jt)*.5*q+($t+Jt)*.5*et,ux:ot,uz:q,vx:rt,vz:et,lenU:jt-At,lenV:Jt-$t},Vt=Math.min(3.5,Math.max(1.5,fe.lenV*.5*.64));Ri(i,fe,R,.64,J,ct,n,-1,!1),Kl(i,fe,(.24-.5)*fe.lenU,R,Vt,ct,J,n,st),Kl(i,fe,(.77-.5)*fe.lenU,R,Vt,ct,J,n,st);const Se=(g&&r.get(`${g.id}_e3`)||a).decGroup,he=[33.54,-37.32],se=[31.21,-27.17],be=Math.hypot(se[0]-he[0],se[1]-he[1]),Ce=(se[1]-he[1])/be,Wt=-(se[0]-he[0])/be,_e=Pn(he,se,Ce,Wt,e),Me=_e.groundAtS(.42),Pe=R+2.45,Je=_e.placeOnFacade(.42,(Pe+Me-.1)*.5,.1);Je.add(new O(new ne(.045,.045,Pe-(Me-.1),8),n.c12GutterMetal)),Se.add(Je);const Et=.62,Kt=_e.groundAtS(Et),ie=_e.placeOnFacade(Et,Kt,.03);v(ie,1.32,.2,.16,n.c12DoorStone,0,2.18,.05,!0),v(ie,1.04,2.12,.08,n.belfryDark,0,1.02,.03),v(ie,.96,2.04,.05,n.c12DarkTimber,0,1,.045),Se.add(ie);const Ae=_e.groundAtS(.77),ke=_e.placeOnFacade(.77,Ae+1.35,.03);v(ke,.4,.9,.08,n.c12DoorStone,0,0,.02),v(ke,.26,.78,.08,n.belfryDark,0,0,.035),Se.add(ke);const Fe=_e.placeOnFacade(Et,te,.03);v(Fe,1.12,.16,.14,n.c12DoorStone,0,.9,.05,!0),v(Fe,1.12,.14,.18,n.c12DoorStone,0,-.88,.06,!0),v(Fe,.88,1.66,.07,n.belfryDark,0,0,.025),v(Fe,.78,1.56,.04,n.darkGlass,0,0,.04),v(Fe,.92,.03,.03,n.iron,0,-.45,.1),Se.add(Fe);const I=_e.placeOnFacade(Et,Mt-.1,.03);v(I,1.32,.18,.15,n.c12DoorStone,0,1.08,.05,!0),v(I,1.1,2.04,.07,n.belfryDark,0,0,.025),v(I,1,1.94,.04,n.c12DarkTimber,0,0,.042),v(I,1.32,.11,.4,n.c12DoorStone,0,-1.04,.2,!0),v(I,1.26,.036,.036,n.iron,0,-.06,.36),v(I,1.26,.03,.03,n.iron,0,-.92,.36);for(let U=0;U<9;U++){const $=(U/8-.5)*1.18;v(I,.022,.94,.022,n.iron,$,-.52,.36)}for(const U of[-.61,.61])v(I,.03,.036,.36,n.iron,U,-.06,.18);Se.add(I);const Q=_e.placeOnFacade(.56,R+1.25,.03);v(Q,.78,.14,.12,n.c12DoorStone,0,.55,.04),v(Q,.6,.98,.07,n.belfryDark,0,0,.03),Se.add(Q);const at=_e.placeOnFacade(.96,_e.groundAtS(.96)+3.45,.04);l.push(jl(at,0,1,.58,0,0,n)),Se.add(at);const Y=r.get(`${f.id}_e2`);if(Y){const U=f.exterior[2],$=f.exterior[3],tt=Math.hypot($[0]-U[0],$[1]-U[1]),dt=Pn(U,$,($[1]-U[1])/tt,-($[0]-U[0])/tt,e),mt=dt.placeOnFacade(.75,dt.groundAtS(.75)+3.85,.04);l.push(jl(mt,0,-1,.56,0,0,n)),Y.decGroup.add(mt)}if(u){const U=u.exterior[5],$=u.exterior[0],tt=Math.hypot($[0]-U[0],$[1]-U[1]),dt=($[0]-U[0])/tt,mt=($[1]-U[1])/tt,Ht=-mt,Lt=dt;let Dt=1/0,Zt=-1/0,Te=1/0,ye=-1/0;for(const[oe,Ke]of u.exterior){const Ct=oe*dt+Ke*mt,ae=oe*Ht+Ke*Lt;Ct<Dt&&(Dt=Ct),Ct>Zt&&(Zt=Ct),ae<Te&&(Te=ae),ae>ye&&(ye=ae)}const Re={cx:(Dt+Zt)*.5*dt+(Te+ye)*.5*Ht,cz:(Dt+Zt)*.5*mt+(Te+ye)*.5*Lt,ux:dt,uz:mt,vx:Ht,vz:Lt,lenU:Zt-Dt,lenV:ye-Te};Ri(i,Re,V,.62,J,ct,n,-1,!1);const Ee=r.get(`${u.id}_e1`);if(Ee){const oe=u.exterior[1],Ke=u.exterior[2],Ct=Math.hypot(Ke[0]-oe[0],Ke[1]-oe[1]),ae=Pn(oe,Ke,(Ke[1]-oe[1])/Ct,-(Ke[0]-oe[0])/Ct,e);for(const $e of[.28,.72]){const ue=ae.groundAtS($e),we=ae.placeOnFacade($e,ue+3.05,.03);v(we,1.06,.16,.12,n.c12DoorStone,0,1,.04),v(we,.94,1.85,.07,n.belfryDark,0,0,.03),v(we,.88,1.78,.05,n.c12DarkTimber,0,0,.045),Ee.decGroup.add(we);const Ve=ae.placeOnFacade($e,ue+.9,.03);v(Ve,.94,1.45,.07,n.belfryDark,0,0,.03),Ee.decGroup.add(Ve)}const De=ae.placeOnFacade(.5,V+.85,.03);v(De,.28,.72,.07,n.belfryDark,0,0,.03),Ee.decGroup.add(De);const Le=ae.placeOnFacade(.5,ae.groundAtS(.5)+.65,.35);v(Le,Ct*.82,.04,.04,n.iron,0,.5,0),v(Le,Ct*.82,.035,.035,n.iron,0,-.35,0);for(let $e=0;$e<19;$e++){const ue=($e/18-.5)*(Ct*.8);v(Le,.022,.88,.022,n.iron,ue,.08,0)}Ee.decGroup.add(Le)}}if(c){const U=new yn;c.exterior.forEach(([mt,Ht],Lt)=>{Lt===0?U.moveTo(mt,-Ht):U.lineTo(mt,-Ht)}),U.closePath();const $=new hi(U);$.rotateX(-Math.PI/2);const tt=new O($,n.c12DoorStone);tt.position.y=z+.02,tt.receiveShadow=!0,i.add(tt);const dt=r.get(`${c.id}_e0`);if(dt){const mt=c.exterior[0],Ht=c.exterior[1],Lt=Math.hypot(Ht[0]-mt[0],Ht[1]-mt[1]),Zt=Pn(mt,Ht,(Ht[1]-mt[1])/Lt,-(Ht[0]-mt[0])/Lt,e).placeOnFacade(.5,z+.56,.08);v(Zt,Lt-.14,.04,.04,n.iron,0,.52,0),v(Zt,Lt-.14,.035,.035,n.iron,0,-.46,0);const Te=15;for(let ye=0;ye<Te;ye++){const Re=(ye/(Te-1)-.5)*(Lt-.24);v(Zt,.024,1.06,.024,n.iron,Re,.02,0)}dt.decGroup.add(Zt)}}return d&&Cs(i,d.exterior,j,J,3.2),{walls:r,mainFacade:a,buildingMaxY:Math.max(h,R+3.4),lanternRefs:l,customFocus:{x:30.8,z:-18.5,lookX:24,lookZ:-30.5,pitch:.26},customStyleLabel:"Arquitectura real modelada en 3D (fachada ocre, esquinales rojo/blanco, galería y buhardillas)"}}function Cg(i,t,e,n,o,s,r){const[a,l]=t,[h,d]=e,u=h-a,c=d-l,f=Math.hypot(u,c);if(f<3.8||s<1)return;const g=c/f,x=-u/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.8)/4.2)));for(let S=1;S<Math.min(s,3);S++){const _=n+S*2.95+.5;if(!(_+.95>o))for(let y=0;y<m;y++){const A=(y+1)/(m+1),w=new me;w.position.set(a+u*A+g*.03,_,l+c*A+x*.03),w.rotation.y=p,v(w,1,1.32,.08,r.c13CutStone,0,0,.02),v(w,.74,1.08,.05,r.c13WoodFrame,0,0,.055),v(w,.58,.92,.04,r.darkGlass,0,0,.072),i.add(w)}}}function Rg(i,t,e,n){const o=new me;v(o,.06,.34,.05,n.iron,0,-.05,.03),v(o,.04,.04,e,n.iron,t*.04,.08,e*.5);const s=new O(new pe(.028,.32,.028),n.iron);s.position.set(t*.03,-.05,e*.36),s.rotation.x=.76,o.add(s);const r=t*.04,a=e-.04,l=new O(new _i(.07,.012,6,12),n.iron);l.rotation.y=Math.PI/2,l.position.set(r,-.01,e*.24),o.add(l);const h=new O(new Rn(.19,.16,4),n.iron);h.rotation.y=Math.PI/4,h.position.set(r,.02,a),o.add(h);const d=new vt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),u=new O(new ne(.11,.08,.26,4),d);u.rotation.y=Math.PI/4,u.position.set(r,-.15,a),o.add(u);const c=new O(new ne(.085,.04,.06,4),n.iron);c.rotation.y=Math.PI/4,c.position.set(r,-.3,a),o.add(c);const f=new bi(16758880,0,20,1.65);return f.position.set(r,-.22,a+.2),o.add(f),i.add(o),{glassMat:d,light:f}}function Pg(i,t,e,n,o){v(i,.16,.1,.56,o,t,e+.1,n,!0),v(i,.15,.1,.4,o,t,e,n-.08,!0),v(i,.14,.09,.24,o,t,e-.09,n-.16,!0)}function Ql(i,t,e,n,o,s,r){v(i,t,.12,e,r.c13CutStone,0,-.06,e*.5+.02,!0,!0);for(let g=0;g<s;g++){const x=s===2?g===0?-t*.31:t*.31:(g-1)*(t*.33);Pg(i,x,-.26,e*.48,r.c13CutStone)}const a=o*.5;v(i,n+.22,.14,.12,r.c13CutStone,0,o+.06,.04,!0),v(i,n+.08,o+.04,.06,r.belfryDark,0,a,.025),v(i,.06,o,.07,r.c13WoodFrame,-n*.5+.03,a,.04),v(i,.06,o,.07,r.c13WoodFrame,n*.5-.03,a,.04);const l=o*.88,h=r.c13RolledShutter.clone();h.map=r.c13RolledShutter.map.clone(),h.map.repeat.set(1,1.8),h.map.needsUpdate=!0,v(i,n-.1,l,.05,h,0,o-l*.5,.045),v(i,n-.1,o-l+.04,.04,r.darkGlass,0,(o-l)*.5,.042);const d=.96,u=e-.02,c=t-.06;v(i,c,.034,.034,r.iron,0,d,u),v(i,c,.024,.024,r.iron,0,d-.16,u),v(i,c,.026,.026,r.iron,0,.19,u),v(i,c,.028,.028,r.iron,0,.04,u);const f=Math.max(9,Math.round(c*6.5));for(let g=0;g<f;g++){const x=(g/(f-1)-.5)*(c-.06);if(v(i,.018,d-.04,.018,r.iron,x,d*.5,u),g<f-1&&g%2===0){const p=x+(c-.06)/((f-1)*2),m=new O(new _i(.052,.008,5,10),r.iron);m.position.set(p,.115,u),i.add(m)}}for(const g of[-c*.5+.01,c*.5-.01]){v(i,.026,.032,e-.04,r.iron,g,d,e*.5+.01),v(i,.022,.024,e-.04,r.iron,g,.19,e*.5+.01);for(let x=0;x<4;x++){const p=.14+x/3*(e-.2);v(i,.018,d-.04,.018,r.iron,g,d*.5,p)}}}function da(i,t,e,n,o){if(v(i,t+.18,.12,.16,o.c13CutStone,0,-e*.5-.05,.06,!0),v(i,t+.18,.13,.11,o.c13CutStone,0,e*.5+.06,.035,!0),v(i,t,e,.06,o.belfryDark,0,0,.022),v(i,t-.04,.06,.06,o.c13WoodFrame,0,e*.5-.03,.045),v(i,t-.04,.06,.06,o.c13WoodFrame,0,-e*.5+.03,.045),v(i,.06,e-.06,.06,o.c13WoodFrame,-t*.5+.03,0,.045),v(i,.06,e-.06,.06,o.c13WoodFrame,t*.5-.03,0,.045),v(i,t-.14,e-.12,.03,o.darkGlass,0,0,.04),v(i,.04,e-.12,.045,o.c13WoodFrame,0,0,.056),v(i,t-.14,.036,.045,o.c13WoodFrame,0,-e*.08,.056),n>0){const s=e*n,r=o.c13RolledShutter.clone();r.map=o.c13RolledShutter.map.clone(),r.map.repeat.set(1,Math.max(.6,n*1.6)),r.map.needsUpdate=!0,v(i,t-.08,s,.045,r,0,e*.5-s*.5,.064)}}function Ig(i,t,e,n,o,s){const a=t.lenU*.5+.58,l=t.lenV*.5+.58,h=Math.max(1.2,a-l),d=(Pt,bt,St)=>[t.cx+Pt*t.ux+bt*t.vx,St,t.cz+Pt*t.uz+bt*t.vz],u=d(-h,0,e+n),c=d(+h,0,e+n),f=d(-a,+l,e-.14),g=d(-a,-l,e-.14),x=d(+a,+l,e-.14),p=d(+a,-l,e-.14),m=Math.hypot(l,n+.14),S=a*2/3,_=h*2/3,y=l*2/3,A=m/2.4,w=(S-_)*.5,E=new cn,C=new Float32Array([...g,...f,...u,...x,...p,...c,...f,...x,...c,...f,...c,...u,...p,...g,...u,...p,...u,...c]),b=new Float32Array([0,0,y,0,y*.5,A,0,0,y,0,y*.5,A,0,0,S,0,w+_,A,0,0,w+_,A,w,A,0,0,S,0,w+_,A,0,0,w+_,A,w,A]);E.setAttribute("position",new Be(C,3)),E.setAttribute("uv",new Be(b,2)),E.computeVertexNormals();const M=o.clone();M.side=_n;const T=new O(E,M);T.castShadow=!0,T.receiveShadow=!0,i.add(T);const R=(Pt,bt,St,ut=s.iron)=>{const W=new Z(...Pt),P=new Z(...bt),gt=new Z().subVectors(P,W),_t=new O(new ne(St,St,gt.length()+.08,6),ut);_t.position.copy(W).add(P).multiplyScalar(.5),_t.quaternion.setFromUnitVectors(new Z(0,1,0),gt.normalize()),i.add(_t)};R(u,c,.11,s.darkTimber),R(u,g,.075,s.darkTimber),R(u,f,.075,s.darkTimber),R(c,p,.075,s.darkTimber),R(c,x,.075,s.darkTimber),R(g,f,.06,s.iron),R(f,x,.055,s.iron);const F=new me;F.position.set(t.cx,e-.11,t.cz),F.rotation.y=Math.atan2(-t.uz,t.ux),v(F,t.lenU+.58*1.9,.12,t.lenV+.58*1.9,s.darkTimber,0,0,0,!1,!0),i.add(F);const D=-a+1.45,H=d(D,.05,e+.56),V=new me;V.position.set(H[0],H[1],H[2]),V.rotation.y=Math.atan2(-t.ux,-t.uz);const N=1.72,z=1.24,X=1.9;v(V,N,z,X,s.c13DormerPlaster,0,z*.5,-X*.35,!0,!0);const j=X*.15;v(V,1.02,.86,.06,s.c13WoodFrame,0,z*.52,j+.01),v(V,.82,.68,.04,s.darkGlass,0,z*.52,j+.032),v(V,.035,.68,.05,s.c13WoodFrame,0,z*.52,j+.048),v(V,1.12,.09,.12,s.c13CutStone,0,z*.52-.45,j+.04);const nt=N*.5+.24,ct=.52;for(const Pt of[-1,1]){const bt=Math.hypot(nt,ct),St=new O(new pe(bt,.09,X+.42),M);St.position.set(Pt*nt*.5,z+ct*.5,-X*.32),St.rotation.z=-Pt*Math.atan2(ct,nt),St.castShadow=!0,V.add(St)}const J=new yn;J.moveTo(-N*.5,0),J.lineTo(N*.5,0),J.lineTo(0,ct-.04),J.closePath();const k=new O(new hi(J),s.c13DormerPlaster);k.position.set(0,z,j+.01),V.add(k),i.add(V);const st=d(-h+.6,-2.55,e+1.35),K=new O(new ne(.11,.13,.9,8),s.iron);K.position.set(st[0],st[1],st[2]),K.castShadow=!0,i.add(K);const ht=d(.6,-l+1.2,e+2.65),yt=new O(new ne(.02,.025,2.2,6),s.iron);yt.position.set(ht[0],ht[1],ht[2]),i.add(yt);for(const[Pt,bt]of[[.75,.9],[.45,.6]]){const St=new O(new pe(bt,.022,.022),s.iron);St.position.set(ht[0],ht[1]+Pt,ht[2]),i.add(St)}}function Lg(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let h=-1/0;const d=t.parts.find(Wt=>Wt.id.endsWith("_part1")),u=t.parts.find(Wt=>Wt.id.endsWith("_part2")),c=t.parts.find(Wt=>Wt.id.endsWith("_part3")),f=t.parts.find(Wt=>Wt.id.endsWith("_part4")),g=new Set([d,u,f].filter(Boolean));for(const Wt of t.parts)Wt.exterior&&Wt.exterior.length>=3&&Qn(s,t.id,Wt);const x=d.exterior[3],p=u.exterior[4],m=p[0]-x[0],S=p[1]-x[1],_=Math.hypot(m,S),y=S/_,A=-m/_,w=x[0],E=x[1],C=m/_,b=S/_,M=(Wt,_e,Me)=>[w+Wt*C+_e*y,Me,E+Wt*b+_e*A],T=e(x[0],x[1]),R=e(p[0],p[1]),F=(T+R)*.5,D=Math.max(R,T)+7.6;h=D+3.2;const V=Math.min(...[...g].flatMap(Wt=>Wt.exterior.map(([_e,Me])=>e(_e,Me))))-3.6,N=19.45,z=22.35,X=-1.6,j=5.95,nt=-9.6,ct=Wt=>Wt>=X?z-(Wt-X)/(j-X)*(z-N):z-(X-Wt)/(X-nt)*(z-N),J=new vt({map:n.c13Limestone.map,bumpMap:n.c13Limestone.bumpMap,bumpScale:.12,roughness:.9,metalness:.02}),k=new vt({map:n.c13SidePlaster.map,bumpMap:n.c13SidePlaster.bumpMap,bumpScale:.04,roughness:.92,metalness:.01}),st=new vt({map:n.c13AshlarStair.map,bumpMap:n.c13AshlarStair.bumpMap,bumpScale:.11,roughness:.88,metalness:.02}),K=new vt({map:n.c13BarnPlaster.map,bumpMap:n.c13BarnPlaster.bumpMap,bumpScale:.07,roughness:.93,metalness:.01}),ht=ui(n.c13WarmRoof,1,1),yt=(Wt,_e,Me,Pe,Je,Et,Kt,ie,Ae=!1)=>{const ke=Math.hypot(Pe[0]-Me[0],Pe[1]-Me[1]),Fe=(Pe[1]-Me[1])/ke,I=-(Pe[0]-Me[0])/ke,Q=(Me[0]+Pe[0])*.5,at=(Me[1]+Pe[1])*.5,Y=e(Q,at),U=Tn(Me,Pe,Je,Et,ie,!1),$=new O(U,Kt);$.castShadow=!0,$.receiveShadow=!0,$.userData={buildingId:t.id,wallKey:Wt,isMainFacade:Ae},i.add($),o.push($);const tt=Tn(Me,Pe,Y-.15,Et,ie,!0),dt=new O(tt,new vt({visible:!1}));dt.position.set(Fe*.04,0,I*.04),dt.visible=!1,dt.userData={buildingId:t.id,wallKey:Wt,isPhotoOverlay:!0},i.add(dt);const mt=new me;mt.userData={buildingId:t.id,wallKey:Wt,isFacadeDetail:!0,isMainDetail:Ae},i.add(mt);const Ht={wallKey:Wt,label:_e,mesh:$,overlayMesh:dt,decGroup:mt,width:ke,height:Et-(Y-.15),midX:Q,midZ:at,midGroundY:Y,nx:Fe,nz:I,hasPhoto:!1,photoDataUrl:null};return r.set(Wt,Ht),Ht};a=yt("main_front_nne",`Fachada principal (Norte) · ${_.toFixed(1).replace(".",",")} m`,x,p,V,D,J,3.6,!0);const Pt=new Map([[d,new Set([3,4,5])],[f,new Set([1,2,3,4])],[u,new Set([2,3,4])]]);for(const Wt of[d,f,u]){const _e=Wt.exterior,Me=Pt.get(Wt);for(let Pe=0;Pe<_e.length;Pe++){if(Me.has(Pe))continue;const Je=_e[Pe],Et=_e[(Pe+1)%_e.length],Kt=Math.hypot(Et[0]-Je[0],Et[1]-Je[1]);if(Kt<.05)continue;const ie=(Et[1]-Je[1])/Kt,Ae=-(Et[0]-Je[0])/Kt,ke=Wt===d&&(Pe===1||Pe===2),Fe=yt(`${Wt.id}_e${Pe}`,ke?`Fachada lateral Oeste · ${Kt.toFixed(1).replace(".",",")} m`:li(ie,Ae,Kt),Je,Et,V,D,ke?k:J,ke?4.4:3.6,!1);if(ke){const I=Pn(Je,Et,ie,Ae,e),Q=(e(Je[0],Je[1])+e(Et[0],Et[1]))*.5,at=I.placeOnFacade(.5,Q+.15,.025);v(at,Kt+.04,1.3,.04,n.c13PlinthGrey,0,0,0),Fe.decGroup.add(at);const Y=Math.max(4,Math.round(Kt/.85));for(let U=0;U<Y;U++){const $=(U+.5)/Y,tt=I.placeOnFacade($,D-.34,.18);v(tt,.16,.22,.38,n.c13CutStone,0,.06,0,!0),v(tt,.14,.16,.22,n.c13CutStone,0,-.09,-.08,!0),Fe.decGroup.add(tt)}if(Pe===2){const $=I.groundAtS(.42);for(const Lt of[$+2.05,$+5.15]){const Dt=I.placeOnFacade(.42,Lt,.02);v(Dt,.92,1.38,.08,n.c13CutStone,0,0,.02),v(Dt,.72,1.18,.06,n.belfryDark,0,0,.04),v(Dt,.62,1.06,.04,n.darkGlass,0,0,.056),Fe.decGroup.add(Dt)}const tt=I.groundAtS(.06),dt=I.placeOnFacade(.06,tt+3.95,.04);l.push(Rg(dt,0,.62,n)),Fe.decGroup.add(dt);const mt=I.placeOnFacade(.09,tt+2.05,.03);v(mt,.34,.44,.14,n.c13MeterBox,0,0,.06,!0),Fe.decGroup.add(mt);const Ht=I.placeOnFacade(.06,tt+3.6,.04);Ht.add(new O(new ne(.025,.025,7.6,6),n.iron)),Fe.decGroup.add(Ht)}}else if(Kt>=4){const I=(e(Je[0],Je[1])+e(Et[0],Et[1]))*.5;Cg(Fe.decGroup,Je,Et,I,D,3,n)}}}const bt=a.decGroup,St=Pn(x,p,y,A,e),ut=F+3.68,W=F+1.3,P=St.placeOnFacade(.5,ut,.04);v(P,_+.12,.24,.09,n.c13CutStone,0,0,0,!0),bt.add(P);const gt=St.placeOnFacade(.5,D-.16,.06);v(gt,_+.18,.22,.13,n.c13CutStone,0,0,0,!0),bt.add(gt);const _t=ut+.28,Ot=St.placeOnFacade(.19,_t,.01);Ql(Ot,1.48,.58,1.02,2.24,2,n),bt.add(Ot);const Tt=St.placeOnFacade(.49,_t+1.47,.01);da(Tt,1.04,1.54,.18,n),bt.add(Tt);const Gt=St.placeOnFacade(.78,_t,.01);Ql(Gt,2.08,.64,1.3,2.26,3,n),bt.add(Gt);const Bt=St.placeOnFacade(.19,W+1.05,.01);da(Bt,.84,2.1,0,n),bt.add(Bt);const B=St.placeOnFacade(.49,W,.01);v(B,1.24,.16,.12,n.c13CutStone,0,2.22,.04,!0),v(B,1.08,2.18,.06,n.belfryDark,0,1.09,.025),v(B,.98,1.98,.045,n.c13EntranceDoor,0,.99,.045),v(B,.025,1.94,.02,n.belfryDark,0,.99,.068),v(B,.04,.14,.04,n.iron,-.34,.98,.082),v(B,.98,.22,.035,n.darkGlass,0,2.02,.045),v(B,1.18,.1,.24,n.c13CutStone,0,.02,.1,!0),bt.add(B);const L=St.placeOnFacade(.78,W+.84,.01);da(L,1.12,1.58,.4,n),bt.add(L);const it=St.placeOnFacade(.91,T+1.05,.02);v(it,.42,.42,.06,n.c13CutStone,0,0,.01),v(it,.34,.34,.04,n.c13MeterBox,0,0,.035),bt.add(it);const ft=new me,wt=1.38,pt=Math.min(T,R)-.55,Yt=(.08-.5)*_,Nt=(.34-.5)*_,Xt=(.56-.5)*_,te=(.76-.5)*_,Mt=W+.56,It=W-.88,Ut=new yn;Ut.moveTo(Yt,pt),Ut.lineTo(te,pt),Ut.lineTo(te,It),Ut.lineTo(Xt,Mt),Ut.lineTo(Nt,Mt),Ut.lineTo(Yt,It+.14),Ut.closePath();const qt=new zn(Ut,{depth:.28,bevelEnabled:!1}),Ft=qt.attributes.position,lt=qt.attributes.uv;for(let Wt=0;Wt<Ft.count;Wt++)lt.setXY(Wt,Ft.getX(Wt)/3,Ft.getY(Wt)/2.2);lt.needsUpdate=!0;const Rt=new O(qt,st);Rt.position.z=wt-.28,Rt.castShadow=!0,Rt.receiveShadow=!0,ft.add(Rt);const zt=(Wt,_e,Me,Pe)=>{const Je=Me-Wt,Et=Pe-_e,Kt=Math.hypot(Je,Et),ie=new O(new pe(Kt+.08,.11,.34),n.c13CutStone);ie.position.set((Wt+Me)*.5,(_e+Pe)*.5+.04,wt-.14),ie.rotation.z=Math.atan2(Et,Je),ie.castShadow=!0,ie.receiveShadow=!0,ft.add(ie)};zt(Yt,It+.14,Nt,Mt),zt(Nt,Mt,Xt,Mt),zt(Xt,Mt,te,It);const G=Xt-Nt;v(ft,G+.04,W-pt,wt-.26,st,(Nt+Xt)*.5,(W+pt)*.5,(wt-.26)*.5,!0,!0),v(ft,G+.06,.09,wt-.24,n.c13CutStone,(Nt+Xt)*.5,W-.02,(wt-.24)*.5,!1,!0);const ot=7,q=(te-Xt)/ot,rt=(W-T)/ot;for(let Wt=0;Wt<ot;Wt++){const _e=Xt+(Wt+.5)*q,Me=W-(Wt+1)*rt;v(ft,q+.04,Me-pt,wt-.26,n.c13CutStone,_e,(Me+pt)*.5,(wt-.26)*.5,!0,!0)}const et=6,xt=(Nt-Yt)/et,At=(W-R)/et;for(let Wt=0;Wt<et;Wt++){const _e=Nt-(Wt+.5)*xt,Me=W-(Wt+1)*At;v(ft,xt+.04,Me-pt,wt-.26,n.c13CutStone,_e,(Me+pt)*.5,(wt-.26)*.5,!0,!0)}v(ft,.38,It+.16-pt,.38,n.c13CutStone,te+.04,(It+.16+pt)*.5,wt-.16,!0,!0),v(ft,.44,.09,.44,n.c13CutStone,te+.04,It+.2,wt-.16,!0);const jt=St.placeOnFacade(.5,0,0);jt.add(ft),bt.add(jt);const $t=-y,Jt=-A,fe=-C,Vt=-b,de=[...g].flatMap(Wt=>Wt.exterior);let Se=1/0,he=-1/0,se=1/0,be=-1/0;for(const[Wt,_e]of de){const Me=Wt*$t+_e*Jt,Pe=Wt*fe+_e*Vt;Me<Se&&(Se=Me),Me>he&&(he=Me),Pe<se&&(se=Pe),Pe>be&&(be=Pe)}const Ce={cx:(Se+he)*.5*$t+(se+be)*.5*fe,cz:(Se+he)*.5*Jt+(se+be)*.5*Vt,ux:$t,uz:Jt,vx:fe,vz:Vt,lenU:he-Se,lenV:be-se};if(Ig(i,Ce,D,2.55,ht,n),c){const Wt=c.exterior,Me=Math.min(...Wt.map(([kt,ge])=>e(kt,ge)))-3.6;for(let kt=0;kt<Wt.length;kt++){if(kt===1)continue;const ge=Wt[kt],qe=Wt[(kt+1)%Wt.length],Ge=Math.hypot(qe[0]-ge[0],qe[1]-ge[1]);if(Ge<.05)continue;const He=(qe[1]-ge[1])/Ge,Qe=-(qe[0]-ge[0])/Ge;if(kt===2){const gn=ct(0);yt(`${c.id}_e2`,li(He,Qe,Ge),ge,qe,Me,gn,J,3.6);continue}if(kt===3){const gn=ct(5.32),on=Pn(ge,qe,He,Qe,e),In=on.groundAtS(.5),Ue=18.02,nn=yt(`${c.id}_e3`,`Pajar / cobertizo (Oeste) · ${Ge.toFixed(1).replace(".",",")} m`,ge,qe,Ue,gn,K,4),ln=1.35,fn=[ge[0]-He*ln,ge[1]-Qe*ln],An=[qe[0]-He*ln,qe[1]-Qe*ln],Mn=Tn(fn,An,Me,Ue+.05,3.5,!1),Qt=new O(Mn,J);Qt.receiveShadow=!0,Qt.castShadow=!0,i.add(Qt);for(const[Fn,Yn]of[[ge,fn],[An,qe]]){const ei=Tn(Fn,Yn,Me,Ue+.05,3.5,!1),Mi=new O(ei,st);Mi.material=st.clone(),Mi.material.side=_n,i.add(Mi)}const je=on.placeOnFacade(.5,Ue,-.45);v(je,Ge+.14,.24,1.55,n.darkTimber,0,-.1,0,!0,!0),v(je,Ge+.18,.09,.36,ht,0,.05,.62,!0),nn.decGroup.add(je);const Cn=on.placeOnFacade(.76,Ue+1.5,.02);v(Cn,2.55,3.1,.06,J,0,0,0),nn.decGroup.add(Cn);const vn=on.placeOnFacade(.31,Ue+.88,.03);v(vn,.88,1.76,.08,n.belfryDark,0,0,.01),v(vn,.78,1.66,.05,n.c13BarnWood,0,0,.045,!0),v(vn,.96,.14,.12,n.darkTimber,0,.92,.04),nn.decGroup.add(vn);const On=on.placeOnFacade(.72,Ue+1.08,.05);v(On,1.88,2.18,.09,n.belfryDark,0,0,.01),v(On,.9,2.08,.05,n.c13BarnWood,-.45,0,.045);const Un=new me;Un.position.set(.92,0,.08),Un.rotation.y=-.28,v(Un,.84,2.06,.055,n.c13GreenShutter,.42,0,0,!0),v(Un,.84,.08,.07,n.c13WoodFrame,.42,.72,.01),v(Un,.84,.08,.07,n.c13WoodFrame,.42,-.72,.01),On.add(Un),v(On,2.04,.16,.14,n.darkTimber,0,1.15,.04),nn.decGroup.add(On);const Hn=new vt({color:13617332,roughness:.72}),Dn=on.placeOnFacade(.22,In+1.55,-ln+.04);v(Dn,.76,.84,.06,n.c13CutStone,0,0,.01),v(Dn,.56,.64,.04,Hn,0,0,.04),nn.decGroup.add(Dn);const Sn=on.placeOnFacade(.68,In+1.05,-ln+.04);v(Sn,1.12,2.08,.07,n.c13BarnWood,0,0,.03),v(Sn,.58,.68,.06,n.c13CutStone,-.98,.42,.02),v(Sn,.42,.52,.05,Hn,-.98,.42,.045),nn.decGroup.add(Sn);const kn=on.placeOnFacade(.06,(Ue+Me)*.5,-.25);v(kn,.62,Ue-Me,.72,J,0,0,0,!0,!0),nn.decGroup.add(kn);const fi=[M(10.66,5.32,gn-.05),M(10.93,0,gn-.05),M(10.93,0,ct(0)+.04)],Ye=new cn;Ye.setAttribute("position",new Be(new Float32Array([...fi[0],...fi[1],...fi[2]]),3)),Ye.setAttribute("uv",new Be(new Float32Array([0,0,1.8,0,1.8,.9]),2)),Ye.computeVertexNormals();const un=J.clone();un.side=_n;const mn=new O(Ye,un);mn.castShadow=!0,mn.receiveShadow=!0,i.add(mn);continue}const en=yt(`${c.id}_e${kt}`,li(He,Qe,Ge),ge,qe,Me,N,J,3.6);if(kt===4){const gn=Pn(ge,qe,He,Qe,e),on=N,In=N-1.25,Ue=gn.placeOnFacade(.5,(on+In)*.5,.025);v(Ue,Ge+.04,on-In,.04,K,0,0,0),en.decGroup.add(Ue);for(const nn of[.34,.68]){const ln=gn.groundAtS(nn),fn=gn.placeOnFacade(nn,ln+1.55,.03);v(fn,.96,.96,.08,n.c13CutStone,0,0,.01),v(fn,.72,.72,.06,n.belfryDark,0,0,.04),en.decGroup.add(fn)}}}const Pe=new cn,Je=new Float32Array([...M(22.92,5.84,N),...M(23.07,-9.28,N),...M(23,X,z)]);Pe.setAttribute("position",new Be(Je,3)),Pe.setAttribute("uv",new Be(new Float32Array([0,0,4.2,0,2.1,1]),2)),Pe.computeVertexNormals();const Et=J.clone();Et.side=_n,i.add(new O(Pe,Et));const Kt=new cn,ie=new Float32Array([...M(9.43,0,N),...M(9.71,-9.41,N),...M(9.6,X,z)]);Kt.setAttribute("position",new Be(ie,3)),Kt.setAttribute("uv",new Be(new Float32Array([0,0,2.6,0,1.3,1]),2)),Kt.computeVertexNormals(),i.add(new O(Kt,Et));const Ae=(kt,ge,qe,Ge,He,Qe)=>{const en=M(kt,qe,He),gn=M(ge,qe,He),on=M(ge,Ge,Qe),In=M(kt,Ge,Qe),Ue=new cn;Ue.setAttribute("position",new Be(new Float32Array([...en,...gn,...on,...en,...on,...In]),3));const nn=Math.abs(ge-kt)/3,ln=Math.hypot(Ge-qe,Qe-He)/2.4;Ue.setAttribute("uv",new Be(new Float32Array([0,0,nn,0,nn,ln,0,0,nn,ln,0,ln]),2)),Ue.computeVertexNormals();const fn=ht.clone();fn.side=_n;const An=new O(Ue,fn);An.castShadow=!0,An.receiveShadow=!0,i.add(An)};Ae(10.45,23.45,j+.25,X,N-.14,z),Ae(10.45,23.45,X,nt-.2,z,N-.14),Ae(9.35,10.65,.25,X,ct(.25),z),Ae(9.35,10.65,X,nt-.2,z,N-.14);const ke=new Z(...M(9.35,X,z+.05)),Fe=new Z(...M(23.45,X,z+.05)),I=new Z().subVectors(Fe,ke),Q=new O(new ne(.11,.11,I.length(),6),n.darkTimber);Q.position.copy(ke).add(Fe).multiplyScalar(.5),Q.quaternion.setFromUnitVectors(new Z(0,1,0),I.normalize()),i.add(Q);const at=1.25,Y=10.66,U=9.46,$=5.26,tt=5.32,dt=18,mt=e(...M($,tt,0).filter((kt,ge)=>ge!==1)),Ht=Math.min(mt,e(...M(Y,tt,0).filter((kt,ge)=>ge!==1)))-.6,Lt=new me,Dt=M($,tt,0);Lt.position.set(Dt[0],0,Dt[2]),Lt.rotation.y=Math.atan2(-b,C);const Zt=Y-$,Te=Y-U,ye=U-$,Re=new yn;Re.moveTo(0,Ht),Re.lineTo(Zt,Ht),Re.lineTo(Zt,dt),Re.lineTo(ye,dt),Re.lineTo(0,mt+.14),Re.closePath();const Ee=new zn(Re,{depth:at,bevelEnabled:!1}),oe=Ee.attributes.position,Ke=Ee.attributes.uv;for(let kt=0;kt<oe.count;kt++)Ke.setXY(kt,oe.getX(kt)/3.8,oe.getY(kt)/3.4);Ke.needsUpdate=!0;const Ct=new O(Ee,K);Ct.castShadow=!0,Ct.receiveShadow=!0,Lt.add(Ct);const ae=14,De=ye/ae,Le=(dt-mt)/ae;for(let kt=0;kt<ae;kt++){const ge=mt+(kt+1)*Le;v(Lt,De+.04,.11,at-.04,n.c13CutStone,(kt+.5)*De,ge-.02,at*.5,!1,!0)}v(Lt,Te+.04,.11,at+.02,n.c13CutStone,ye+Te*.5,dt-.02,at*.5,!0,!0);const $e=.96,ue=.04,we=(kt,ge,qe,Ge,He=.032)=>{const Qe=qe-kt,en=Ge-ge,gn=new O(new pe(Math.hypot(Qe,en)+.04,He,He),n.iron);gn.position.set((kt+qe)*.5,(ge+Ge)*.5,ue),gn.rotation.z=Math.atan2(en,Qe),gn.castShadow=!0,Lt.add(gn)};we(0,mt+.14+$e,ye,dt+$e,.038),we(0,mt+.28,ye,dt+.14,.026),we(ye,dt+$e,Zt,dt+$e,.038),we(ye,dt+.14,Zt,dt+.14,.026);const Ve=24;for(let kt=0;kt<Ve;kt++){const ge=kt/(Ve-1)*Zt,qe=ge<=ye?mt+.14+ge/ye*(dt-mt):dt;v(Lt,.022,$e,.022,n.iron,ge,qe+$e*.5,ue)}v(Lt,.28,1.48,.28,n.c13CutStone,-.14,mt+.38,ue+.12,!0);const Ie=at+.04,ee=1.12,Ne=Ie+ee*.5;v(Lt,.032,.036,ee,n.iron,-.14,mt+.98,Ne),v(Lt,.032,.032,ee,n.iron,-.14,mt+.12,Ne);for(let kt=0;kt<8;kt++){const ge=Ie+.06+kt/7*(ee-.12);v(Lt,.02,1.16,.02,n.iron,-.14,mt+.42,ge)}i.add(Lt)}return{walls:r,mainFacade:a,buildingMaxY:h,lanternRefs:l,customFocus:{x:-11.4,z:28.6,lookX:-5,lookZ:42,pitch:.24},customStyleLabel:"Arquitectura real modelada en 3D (piedra caliza, doble escalinata, balcones, buhardilla y pajar con escalera exterior)"}}function rr(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ar(i,t){const e=Math.max(0,Math.min(1,t));if(i.length===1)return[i[0][0],i[0][1]];const n=[];let o=0;for(let a=0;a<i.length-1;a++){const l=Math.hypot(i[a+1][0]-i[a][0],i[a+1][1]-i[a][1]);n.push(l),o+=l}const s=e*o;let r=0;for(let a=0;a<n.length;a++){if(r+n[a]>=s||a===n.length-1){const l=n[a]>1e-6?(s-r)/n[a]:0;return[i[a][0]+(i[a+1][0]-i[a][0])*l,i[a][1]+(i[a+1][1]-i[a][1])*l]}r+=n[a]}return[i[i.length-1][0],i[i.length-1][1]]}function ua(i,t,e,n,o,s,r,a,l,h){const d=i[0],u=i[i.length-1],c=t[0],f=t[t.length-1],g=[],x=[],p=[];for(let y=0;y<=s;y++){const A=y/s,w=ar(e,A),E=ar(n,A);for(let C=0;C<=o;C++){const b=C/o,M=ar(i,b),T=ar(t,b),R=(1-A)*M[0]+A*T[0]+(1-b)*w[0]+b*E[0]-((1-b)*(1-A)*d[0]+b*(1-A)*u[0]+(1-b)*A*c[0]+b*A*f[0]),F=(1-A)*M[1]+A*T[1]+(1-b)*w[1]+b*E[1]-((1-b)*(1-A)*d[1]+b*(1-A)*u[1]+(1-b)*A*c[1]+b*A*f[1]),D=typeof r=="function"?r(R,F):r,H=a(R,F)+D;g.push(R,H,F),x.push(R/h,F/h)}}const m=o+1;for(let y=0;y<s;y++)for(let A=0;A<o;A++){const w=y*m+A,E=w+1,C=w+m,b=C+1;p.push(w,C,b,w,b,E)}const S=new cn;S.setAttribute("position",new hn(g,3)),S.setAttribute("uv",new hn(x,2)),S.setIndex(p),S.computeVertexNormals();const _=new O(S,l);return _.receiveShadow=!0,_.castShadow=!1,_}function Dg(i,t,e,n,o,s,r,a,l,h,d,u=2.8){const c=e[0]-t[0],f=e[1]-t[1],g=Math.hypot(c,f);if(g<.1)return;const x=-f/g,p=c/g,m=s*.5,S=Math.max(2,Math.ceil(g/1.9)),_=[],y=[],A=(F,D,H,V,N,z,X,j)=>{_.push(...F,...D,...H,...F,...H,...V),y.push(N,z,X,z,X,j,N,z,X,j,N,j)},w=[];for(let F=0;F<=S;F++){const D=F/S,H=t[0]+c*D,V=t[1]+f*D,N=l(H,V),z=N+n+(o-n)*D,X=N-r;w.push({t:D,u:D*g/u,topY:z,botY:X,fX:H+x*m,fZ:V+p*m,bX:H-x*m,bZ:V-p*m})}for(let F=0;F<S;F++){const D=w[F],H=w[F+1],V=(D.topY-D.botY)/u,N=(H.topY-H.botY)/u;A([D.fX,D.botY,D.fZ],[H.fX,H.botY,H.fZ],[H.fX,H.topY,H.fZ],[D.fX,D.topY,D.fZ],D.u,0,H.u,N),A([H.bX,H.botY,H.bZ],[D.bX,D.botY,D.bZ],[D.bX,D.topY,D.bZ],[H.bX,H.topY,H.bZ],H.u,0,D.u,V),A([D.fX,D.topY,D.fZ],[H.fX,H.topY,H.fZ],[H.bX,H.topY,H.bZ],[D.bX,D.topY,D.bZ],D.u,0,H.u,s/u)}const E=w[0],C=w[S];A([E.bX,E.botY,E.bZ],[E.fX,E.botY,E.fZ],[E.fX,E.topY,E.fZ],[E.bX,E.topY,E.bZ],0,0,s/u,(E.topY-E.botY)/u),A([C.fX,C.botY,C.fZ],[C.bX,C.botY,C.bZ],[C.bX,C.topY,C.bZ],[C.fX,C.topY,C.fZ],0,0,s/u,(C.topY-C.botY)/u);const b=new cn;b.setAttribute("position",new hn(_,3)),b.setAttribute("uv",new hn(y,2)),b.computeVertexNormals();const M=new O(b,a);M.castShadow=!0,M.receiveShadow=!0,i.add(M);const T=m+.04,R=[[t[0]+x*T,t[1]+p*T],[e[0]+x*T,e[1]+p*T],[e[0]-x*T,e[1]-p*T],[t[0]-x*T,t[1]-p*T]];Qn(h,d,{exterior:R,holes:[]})}function Ho(i=!0){const t=[],e=new qn(1,1);t.push(e);const n=new qn(1,1);if(n.rotateY(Math.PI*.44),t.push(n),i){const u=new qn(.95,.95);u.rotateX(Math.PI*.36),u.rotateY(Math.PI*.22),t.push(u)}let o=0;for(const u of t)o+=u.toNonIndexed().attributes.position.count;const s=new Float32Array(o*3),r=new Float32Array(o*3),a=new Float32Array(o*2);let l=0,h=0;for(const u of t){const c=u.toNonIndexed();s.set(c.attributes.position.array,l),r.set(c.attributes.normal.array,l),a.set(c.attributes.uv.array,h),l+=c.attributes.position.array.length,h+=c.attributes.uv.array.length}const d=new cn;return d.setAttribute("position",new Be(s,3)),d.setAttribute("normal",new Be(r,3)),d.setAttribute("uv",new Be(a,2)),d}function ho(i,t,e,n,o,s){const r=new Z(...t),l=new Z(...e).clone().sub(r),h=l.length();if(h<.05)return;const d=new ne(o,n,h,7),u=new O(d,s);u.position.copy(r).addScaledVector(l,.5),u.quaternion.setFromUnitVectors(new Z(0,1,0),l.normalize()),u.castShadow=!0,u.receiveShadow=!0,i.add(u)}function ha(i,t){return{ring:i,minX:Math.min(...i.map(e=>e[0])),maxX:Math.max(...i.map(e=>e[0])),minZ:Math.min(...i.map(e=>e[1])),maxZ:Math.max(...i.map(e=>e[1])),heightAt:t}}function Ug(i,t,e,n,o,s,r){const[a,l]=t,[h,d]=e,u=h-a,c=d-l,f=Math.hypot(u,c);if(f<3.6||s<1)return;const g=c/f,x=-u/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/3.8)));for(let S=1;S<Math.min(s,3);S++){const _=n+S*2.95+.65;if(!(_+.95>o))for(let y=0;y<m;y++){const A=(y+1)/(m+1),w=new me;w.position.set(a+u*A+g*.03,_,l+c*A+x*.03),w.rotation.y=p,v(w,1.02,1.32,.08,r.c14CutStone,0,0,.03),v(w,.78,1.06,.06,r.c14WarmSlats,0,0,.06),i.add(w)}}}function Fg(i,t,e,n,o,s){const r=new me;r.position.set(t,e,n);const a=new O(new ne(.48,.72,3.2,14),o);a.position.y=1.1,a.castShadow=!0,a.receiveShadow=!0,r.add(a);const l=new O(new ne(.42,.44,.44,12),s);l.position.y=2.86,r.add(l);const h=new O(new ne(.56,.5,.14,14),o);h.position.y=2.64,r.add(h);for(let p=0;p<6;p++){const m=p/6*Math.PI*2,S=Math.cos(m)*.47,_=Math.sin(m)*.47;for(const y of[-.42,.42]){const A=new O(new pe(.08,.48,.08),o);A.position.set(S,2.86,_),A.rotation.y=-m,A.rotation.x=y,r.add(A)}}const d=new O(new ne(.78,.84,.18,14),o);d.position.y=3.16,d.castShadow=!0,r.add(d);const u=new O(new ne(.42,.78,.22,14),o);u.position.y=3.34,u.castShadow=!0,r.add(u);const c=new O(new ne(.14,.18,.24,10),o);c.position.y=3.55,r.add(c);const f=new O(new ne(.075,.12,.26,10),o);f.position.y=3.78,r.add(f);const g=new O(new Rn(.13,.36,10),o);g.position.y=4.06,r.add(g);const x=new O(new Vn(.08,8,8),o);x.position.y=4.24,r.add(x),i.add(r)}function Ng(i,t,e,n,o,s){const r=new Map;let a=null;const l=[],h=[];let d=-1/0;const u=t.parts.find(Ct=>Ct.id.endsWith("_part1"))||t.parts[0],c=t.parts.find(Ct=>Ct.id.endsWith("_part2")),f=t.parts.find(Ct=>Ct.id.endsWith("_part3")),g=t.parts.find(Ct=>Ct.id.endsWith("_part4")),x=t.parts.find(Ct=>Ct.id.endsWith("_part5")),p=t.parts.find(Ct=>Ct.id.endsWith("_part6")),m=t.parts.find(Ct=>Ct.id.endsWith("_part7")),S=new Set([u,c,f].filter(Boolean));let _=-1,y=-1;for(let Ct=0;Ct<u.exterior.length;Ct++){const ae=u.exterior[Ct],De=u.exterior[(Ct+1)%u.exterior.length],Le=De[0]-ae[0],$e=De[1]-ae[1],ue=Math.hypot(Le,$e);$e/(ue||1)<-.7&&ue>y&&(y=ue,_=Ct)}const A=u.exterior[_],w=u.exterior[(_+1)%u.exterior.length],E=w[0]-A[0],C=w[1]-A[1],b=Math.hypot(E,C),M=C/b,T=-E/b,R=e(w[0],w[1]),F=e(A[0],A[1]),D=Math.max(R,F)+9.15,H=12.15,V=14.98,N=14.52,z=15.58,X=new vt({map:n.c14Stone.map,bumpMap:n.c14Stone.bumpMap,bumpScale:.14,roughness:.92,metalness:.02}),j=new vt({map:n.c14GreyPlaster.map,bumpMap:n.c14GreyPlaster.bumpMap,bumpScale:.08,roughness:.9,metalness:.02}),nt=n.c14HoneyWood.clone(),ct=n.c14HoneyWood.map.clone();ct.wrapS=Gi,ct.wrapT=Gi,ct.needsUpdate=!0,nt.map=ct;const J=ui(n.c14DarkRoof,1,1),k=ui(n.c14BridgeTileRoof,1,1);for(const Ct of t.parts){const ae=Ct.exterior;if(!ae||ae.length<3)continue;const De=ae.map(([Ie,ee])=>e(Ie,ee)),Le=Math.min(...De),$e=Math.max(...De),ue=Ct===x,we=ue?H:Le-3.6;let Ve;S.has(Ct)?Ve=D:Ct===g?Ve=V:ue?Ve=N:Ct===p?Ve=z:Ve=$e+3,Ve>d&&(d=Ve),ue||Qn(s,t.id,Ct);for(let Ie=0;Ie<ae.length;Ie++){const ee=ae[Ie],Ne=ae[(Ie+1)%ae.length],kt=Math.hypot(Ne[0]-ee[0],Ne[1]-ee[1]);if(kt<.05||ue&&(Ie===1||Ie===3))continue;const ge=Ct===u&&Ie===_,qe=ue&&Ie===0,Ge=`${Ct.id}_e${Ie}`,He=(Ne[1]-ee[1])/kt,Qe=-(Ne[0]-ee[0])/kt,en=(ee[0]+Ne[0])*.5,gn=(ee[1]+Ne[1])*.5,on=e(en,gn),In=Tn(ee,Ne,we,Ve,3.6,!1),Ue=new O(In,qe?nt:X);Ue.castShadow=!0,Ue.receiveShadow=!0,Ue.userData={buildingId:t.id,wallKey:Ge,isMainFacade:ge},i.add(Ue),o.push(Ue);const nn=Tn(ee,Ne,ue?H:on-.15,Ve,3.6,!0),ln=new O(nn,new vt({visible:!1}));ln.position.set(He*.04,0,Qe*.04),ln.visible=!1,ln.userData={buildingId:t.id,wallKey:Ge,isPhotoOverlay:!0},i.add(ln);const fn=new me;if(fn.userData={buildingId:t.id,wallKey:Ge,isFacadeDetail:!0,isMainDetail:ge},!ge&&!ue&&kt>=3.6&&!(Ct===u&&Ie===4||Ct===c&&(Ie===1||Ie===3)||Ct===f&&(Ie===0||Ie===2||Ie===6)||Ct===g&&(Ie===0||Ie===1||Ie===3)||Ct===p&&(Ie===2||Ie===4||Ie===5)||Ct===m&&Ie===0)){const Qt=(e(ee[0],ee[1])+e(Ne[0],Ne[1]))*.5;Ug(fn,ee,Ne,Qt,Ve,Math.min(Ct.floors,3),n)}i.add(fn);const An={wallKey:Ge,label:ge?`Fachada principal (Oeste) · ${kt.toFixed(1).replace(".",",")} m`:li(He,Qe,kt),mesh:Ue,overlayMesh:ln,decGroup:fn,width:kt,height:Ve-(ue?H:on-.15),midX:en,midZ:gn,midGroundY:on,nx:He,nz:Qe,hasPhoto:!1,photoDataUrl:null};r.set(Ge,An),ge&&(a=An)}}const st=a.decGroup,{placeOnFacade:K,groundAtS:ht}=Pn(A,w,M,T,e),yt=R-.3,Pt=D-.35,bt=13,St=(Pt-yt)/bt;for(let Ct=0;Ct<bt;Ct++){const ae=Ct%2===0?.44:.28,De=yt+(Ct+.5)*St,Le=K(.018,De,.035);v(Le,ae,St*.86,.08,n.c14CutStone,0,0,0,!0),st.add(Le)}const ut=Pt-yt,W=K(.015,(yt+Pt)*.5,.12),P=new O(new ne(.044,.044,ut,8),n.iron);W.add(P),st.add(W);const gt=K(.03,D-3.55,.05);v(gt,.05,.24,.05,n.iron,0,-.04,.04),v(gt,.04,.04,.56,n.iron,-.08,.06,.28);const _t=new O(new Rn(.18,.14,4),n.iron);_t.rotation.y=Math.PI/4,_t.position.set(-.08,0,.52),gt.add(_t);const Ot=new vt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),Tt=new O(new pe(.16,.2,.16),Ot);Tt.position.set(-.08,-.14,.52),gt.add(Tt);const Gt=new bi(16758880,0,18,1.7);Gt.position.set(-.08,-.18,.65),gt.add(Gt),st.add(gt),l.push({glassMat:Ot,light:Gt});for(let Ct=0;Ct<18;Ct++){const ae=.04+Ct/17*.92,De=K(ae,D-.28,.18);v(De,.17,.18,.44,n.c14CutStone,0,.06,.02,!0),v(De,.16,.14,.28,n.c14CutStone,0,-.08,-.05,!0),st.add(De)}const Bt=D-4.7,B=D-1.85,L=ht(.19),it=K(.19,L+1.15,.03);v(it,.22,.62,.08,n.c14CutStone,0,0,.01),v(it,.12,.5,.09,n.belfryDark,0,0,.02),st.add(it);const ft=K(.14,Bt,.02);v(ft,1.06,.22,.16,n.c14CutStone,0,.88,.05,!0),v(ft,1.04,.12,.2,n.c14CutStone,0,-.84,.07,!0),v(ft,.88,1.58,.06,n.c14WarmSlats,0,0,.03),st.add(ft);const wt=ht(.4),pt=K(.4,wt,.03);v(pt,1.52,2.24,.08,n.belfryDark,0,1.02,.02),v(pt,.32,1.52,.26,n.c14CutStone,-.9,.72,.08,!0),v(pt,.32,1.52,.26,n.c14CutStone,.9,.72,.08,!0),v(pt,.42,.15,.32,n.c14CutStone,-.9,1.5,.09,!0),v(pt,.42,.15,.32,n.c14CutStone,.9,1.5,.09,!0);const Yt=new yn;Yt.absarc(0,0,1.06,0,Math.PI,!1),Yt.lineTo(-.74,0),Yt.absarc(0,0,.74,Math.PI,0,!0),Yt.closePath();const Nt=new zn(Yt,{depth:.26,bevelEnabled:!1,curveSegments:20}),Xt=new O(Nt,n.c14CutStone);Xt.position.set(0,1.52,-.05),Xt.castShadow=!0,Xt.receiveShadow=!0,pt.add(Xt),v(pt,2.26,.16,.26,n.c14CutStone,0,2.66,.08,!0);const te=new yn;te.moveTo(-.21,0),te.lineTo(.21,0),te.lineTo(.21,.09),te.lineTo(.195,.11),te.lineTo(.155,.52),te.absarc(0,.52,.155,0,Math.PI,!1),te.lineTo(-.195,.11),te.lineTo(-.21,.09),te.closePath();const Mt=new zn(te,{depth:.042,bevelEnabled:!0,bevelThickness:.01,bevelSize:.01,bevelSegments:4,curveSegments:16});for(const Ct of[-.88,.88]){const ae=new O(Mt,n.c14CutStone);ae.position.set(Ct,2.735,-.036),ae.castShadow=!0,ae.receiveShadow=!0,pt.add(ae)}v(pt,.34,.34,.06,n.c14CutStone,0,2.98,-.005,!0),st.add(pt);const It=K(.4,Bt,.02);v(It,1.4,.22,.16,n.c14CutStone,0,.92,.05,!0),v(It,1.4,.14,.22,n.c14CutStone,0,-.88,.07,!0),v(It,1.22,1.66,.05,n.c01WarmWood,0,0,.025),v(It,.48,.96,.04,n.darkGlass,-.28,-.26,.042),v(It,.48,.96,.04,n.darkGlass,.28,-.26,.042),v(It,.06,1.04,.06,n.c01WarmWood,0,-.26,.05),v(It,1.2,.56,.065,n.c14SageBlind,0,.5,.06),v(It,1.22,.032,.032,n.iron,0,-.58,.11),st.add(It);const Ut=K(.4,B,.02),qt=1.26,Ft=1.2,lt=.24;v(Ut,qt,lt,.14,n.c14CutStone,0,Ft*.5-lt*.5,.05,!0),v(Ut,qt,lt,.16,n.c14CutStone,0,-Ft*.5+lt*.5,.06,!0),v(Ut,lt,Ft-lt*2,.14,n.c14CutStone,-qt*.5+lt*.5,0,.05,!0),v(Ut,lt,Ft-lt*2,.14,n.c14CutStone,qt*.5-lt*.5,0,.05,!0),v(Ut,.78,.72,.04,n.darkGlass,0,0,.03),v(Ut,.05,.72,.055,n.c01WarmWood,0,0,.048),v(Ut,.78,.05,.055,n.c01WarmWood,0,0,.048),v(Ut,.58,.16,.09,n.c14CutStone,0,-.92,.04),st.add(Ut);const Rt=.485,zt=.99,G=(Rt+zt)*.5,q=(zt-Rt)*b*.5,rt=ht(Rt),et=ht(zt),xt=(rt+et)*.5,At=(et-rt)*.5,jt=K(G,xt,0),$t=new yn;$t.moveTo(-q,-At-.5),$t.lineTo(q,At-.5),$t.lineTo(q,At+.46),$t.lineTo(-q,-At+.46),$t.closePath();const Jt=new zn($t,{depth:.46,bevelEnabled:!1}),fe=Jt.attributes.uv;for(let Ct=0;Ct<fe.count;Ct++)fe.setXY(Ct,fe.getX(Ct)/3.6,fe.getY(Ct)/3.6);fe.needsUpdate=!0;const Vt=new O(Jt,X);Vt.position.z=-.02,Vt.castShadow=!0,Vt.receiveShadow=!0,jt.add(Vt);const de=new yn;de.moveTo(-q-.025,-At+.45),de.lineTo(q+.025,At+.45),de.lineTo(q+.025,At+.55),de.lineTo(-q-.025,-At+.55),de.closePath();const Se=new zn(de,{depth:.52,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:2}),he=new O(Se,n.c14CutStone);he.position.z=-.02,he.castShadow=!0,he.receiveShadow=!0,jt.add(he),st.add(jt);const se=K(.77,Bt,.02);v(se,1.14,.22,.16,n.c14CutStone,0,.88,.05,!0),v(se,1.12,.12,.2,n.c14CutStone,0,-.84,.07,!0),v(se,.96,1.58,.06,n.c14WarmSlats,0,0,.03),v(se,.98,.032,.032,n.iron,0,-.58,.11),st.add(se);const be=K(.77,B-.05,.02),Ce=1.52,Wt=2.18;v(be,.16,Wt-.25,.14,n.c14CutStone,-Ce*.5-.04,-.1,.05,!0),v(be,.16,Wt-.25,.14,n.c14CutStone,Ce*.5+.04,-.1,.05,!0);const _e=new yn;_e.moveTo(-.88,0),_e.quadraticCurveTo(0,.34,Ce*.5+.12,0),_e.lineTo(Ce*.5+.12,.22),_e.quadraticCurveTo(0,.56,-.88,.22),_e.closePath();const Me=new O(new zn(_e,{depth:.16,bevelEnabled:!1}),n.c14CutStone);Me.position.set(0,Wt*.5-.24,-.02),Me.castShadow=!0,be.add(Me),v(be,Ce-.08,Wt-.12,.06,n.c14WarmSlats,0,-.06,.03),v(be,Ce+.24,.12,.24,n.c14CutStone,0,-Wt*.5,.09,!0);const Pe=1.02,Je=-Wt*.5+.06;v(be,Ce+.04,.04,.04,n.iron,0,Je+Pe,.12),v(be,Ce+.04,.035,.035,n.iron,0,Je+.08,.12);for(let Ct=0;Ct<11;Ct++){const ae=(Ct/10-.5)*(Ce-.08);v(be,.024,Pe,.024,n.iron,ae,Je+Pe*.5,.12)}st.add(be);const Et=(A[0]-w[0])/b,Kt=(A[1]-w[1])/b,ie=-M,Ae=-T,ke=[...S].flatMap(Ct=>Ct.exterior);let Fe=1/0,I=-1/0,Q=1/0,at=-1/0;for(const[Ct,ae]of ke){const De=Ct*Et+ae*Kt,Le=Ct*ie+ae*Ae;De<Fe&&(Fe=De),De>I&&(I=De),Le<Q&&(Q=Le),Le>at&&(at=Le)}const Y={cx:(Fe+I)*.5*Et+(Q+at)*.5*ie,cz:(Fe+I)*.5*Kt+(Q+at)*.5*Ae,ux:Et,uz:Kt,vx:ie,vz:Ae,lenU:I-Fe,lenV:at-Q};Ri(i,Y,D,.44,J,X,n,-1,!1);const U=Y.lenV*.5+.48,$=Y.lenU*.5+.48,tt=Math.min(3.5,Math.max(1.5,Y.lenV*.5*.44)),dt=(Ct,ae,De)=>[Y.cx+Ct*Et+ae*ie,De,Y.cz+Ct*Kt+ae*Ae],mt=dt(0,-U+.02,D-.14),Ht=new O(new ne(.06,.06,$*2,8),n.iron);Ht.rotation.z=Math.PI/2,Ht.rotation.y=Math.atan2(-Kt,Et),Ht.position.set(mt[0],mt[1],mt[2]),i.add(Ht);const Lt=-Y.lenU*.29,Dt=-Y.lenV*.24,Zt=dt(Lt,Dt,D+tt*.46);Fg(i,Zt[0],Zt[1],Zt[2],n.c14CutStone,n.belfryDark);const Te=Y.lenU*.17,ye=-Y.lenV*.22,Re=dt(Te,ye,D+tt*.5),Ee=new me;Ee.position.set(Re[0],Re[1],Re[2]);const oe=new O(new ne(.1,.1,2.85,10),n.c14SteelFlue);oe.position.y=1.1,oe.castShadow=!0,Ee.add(oe);const Ke=new O(new Rn(.22,.16,10),n.c14SteelFlue);if(Ke.position.y=2.66,Ee.add(Ke),i.add(Ee),g&&x){const Ct=g.exterior[0],ae=g.exterior[1],De=Math.hypot(ae[0]-Ct[0],ae[1]-Ct[1]),Le=r.get(`${g.id}_e0`);if(Le){const Ue=Pn(Ct,ae,(ae[1]-Ct[1])/De,-(ae[0]-Ct[0])/De,e),nn=Ue.placeOnFacade(.34,V-1.38,.03);v(nn,.72,.78,.1,n.c14CutStone,0,0,.03,!0),v(nn,.54,.6,.07,n.belfryDark,0,0,.05),v(nn,.84,.09,.18,n.c14CutStone,0,-.43,.08,!0),Le.decGroup.add(nn);const ln=Ue.groundAtS(.8),fn=Ue.placeOnFacade(.8,ln+.65,.03);v(fn,1.12,.16,.14,n.c14TimberLintel,0,.68,.04,!0),v(fn,.94,1.24,.07,n.c14TimberLintel,0,0,.03),v(fn,.34,.44,.05,n.belfryDark,-.2,.22,.06),v(fn,.34,.44,.05,n.belfryDark,.2,.22,.06),Le.decGroup.add(fn);const An=Ue.groundAtS(.62),Mn=Ue.placeOnFacade(.62,An+.36,.34);v(Mn,1.28,.72,.62,n.c14CutStone,0,0,0,!0,!0),v(Mn,1.04,.18,.4,n.belfryDark,0,.32,0),Le.decGroup.add(Mn);const Qt=Ue.groundAtS(.985),je=Ue.placeOnFacade(.985,(N+Qt)*.5,.12);je.add(new O(new ne(.048,.048,N-Qt+.2,8),n.iron)),Le.decGroup.add(je)}const $e=x.exterior,ue=$e[0],we=$e[1],Ve=$e[2],Ie=$e[3],ee=Math.hypot(we[0]-ue[0],we[1]-ue[1]),Ne=Math.hypot(Ve[0]-we[0],Ve[1]-we[1]),kt=(ue[0]+we[0]+Ve[0]+Ie[0])*.25,ge=(ue[1]+we[1]+Ve[1]+Ie[1])*.25,qe=Math.atan2(-(ue[1]-we[1]),ue[0]-we[0]),Ge=r.get(`${x.id}_e0`);if(Ge){const Ue=Pn(ue,we,(we[1]-ue[1])/ee,-(we[0]-ue[0])/ee,e),nn=Ue.placeOnFacade(.5,13.55,.03);v(nn,.92,.96,.08,n.c14TimberLintel,0,0,.02,!0),v(nn,.78,.82,.07,nt,0,0,.055,!0),v(nn,.14,.04,.04,n.iron,.32,.24,.095),v(nn,.14,.04,.04,n.iron,.32,-.24,.095),Ge.decGroup.add(nn);const ln=Ue.placeOnFacade(.5,N-.14,.28),fn=new O(new ne(.05,.05,ee+.65,8),n.iron);fn.rotation.z=Math.PI/2,ln.add(fn),Ge.decGroup.add(ln)}const He=new me;He.position.set(kt,0,ge),He.rotation.y=qe,v(He,ee+.2,.16,Ne+.15,n.c14TimberLintel,0,H+.04,0,!0,!0);for(let Ue=0;Ue<5;Ue++){const nn=(Ue/4-.5)*(Ne-.45);v(He,ee+.22,.2,.18,n.darkTimber,0,H-.08,nn,!0)}v(He,ee+.26,.26,.24,n.c14TimberLintel,0,H+.14,Ne*.5-.06,!0),v(He,ee+.26,.26,.24,n.c14TimberLintel,0,H+.14,-Ne*.5+.06,!0),i.add(He);const Qe=(ue[0]-we[0])/ee,en=(ue[1]-we[1])/ee,gn=-en,on=Qe,In=(Ue,nn=0)=>{let ln=1/0,fn=-1/0,An=1/0,Mn=-1/0;for(const[Qt,je]of Ue){const Cn=Qt*Qe+je*en,vn=Qt*gn+je*on;Cn<ln&&(ln=Cn),Cn>fn&&(fn=Cn),vn<An&&(An=vn),vn>Mn&&(Mn=vn)}return{cx:(ln+fn)*.5*Qe+(An+Mn)*.5*gn,cz:(ln+fn)*.5*en+(An+Mn)*.5*on,ux:Qe,uz:en,vx:gn,vz:on,lenU:fn-ln+nn,lenV:Mn-An}};Ri(i,In(g.exterior,.15),V,.46,k,X,n,-1,!1),Ri(i,In(x.exterior,.35),N,.46,k,X,n,-1,!1)}if(f&&g){const Ct=g.exterior[1],ae=g.exterior[0],De=Math.hypot(ae[0]-Ct[0],ae[1]-Ct[1]),Le=(ae[0]-Ct[0])/De,$e=(ae[1]-Ct[1])/De,ue=-$e,we=Le,Ve=42.15,Ie=-20.53,ee=(Ye,un)=>[Ve+Ye*Le+un*ue,Ie+Ye*$e+un*we],Ne=(Ye,un)=>{const mn=Ye-Ve,Fn=un-Ie;return[mn*Le+Fn*$e,mn*ue+Fn*we]},kt=new me;kt.position.set(Ve,0,Ie),kt.rotation.y=Math.atan2(-$e,Le),i.add(kt);const ge=11.45,qe=ee(2.28,7.8),Ge=e(qe[0],qe[1])+.04;v(kt,1.71,1.82,2.86,X,.6,9.51,5.48,!0,!0),v(kt,1.92,.14,3.04,n.c14ConcreteRamp,.68,10.55,5.48,!0,!0),v(kt,1.87,2.43,2.95,j,.685,11.835,5.48,!0,!0),v(kt,.1,1.48,1.52,n.c14TimberLintel,1.62,11.88,5.48,!0),v(kt,.08,1.36,1.38,n.c14CurtainWindow,1.645,11.88,5.48),v(kt,.2,.1,1.58,n.c14TerracottaTile,1.68,11.12,5.48,!0);const He=new yn;He.moveTo(-6.955,13.03),He.lineTo(-4.005,13.03),He.lineTo(-5.48,13.86),He.closePath();const Qe=new O(new hi(He),j);Qe.rotation.y=Math.PI/2,Qe.position.x=1.622,Qe.castShadow=!0,Qe.receiveShadow=!0,kt.add(Qe);const en=[[-.25,13.02,3.72],[1.94,13.02,3.72],[1.94,13.88,5.48],[-.25,13.88,5.48],[1.94,13.02,7.23],[-.25,13.02,7.23],[-.25,13.88,5.48],[1.94,13.88,5.48]],gn=new cn;gn.setAttribute("position",new hn([...en[0],...en[1],...en[2],...en[0],...en[2],...en[3],...en[4],...en[5],...en[6],...en[4],...en[6],...en[7]],3)),gn.setAttribute("uv",new hn([0,0,1.1,0,1.1,.9,0,0,1.1,.9,0,.9,0,0,1.1,0,1.1,.9,0,0,1.1,.9,0,.9],2)),gn.computeVertexNormals();const on=k.clone();on.side=_n;const In=new O(gn,on);In.castShadow=!0,In.receiveShadow=!0,kt.add(In);const Ue=new O(new ne(.065,.065,2.24,6),n.darkTimber);Ue.rotation.z=Math.PI/2,Ue.position.set(.845,13.9,5.48),kt.add(Ue),Qn(s,t.id,{exterior:[ee(-.25,4.15),ee(1.42,4.15),ee(1.42,6.8),ee(-.25,6.8)],holes:[]}),v(kt,4.78,.22,2.6,n.c14ConcreteRamp,2.29,ge-.11,1.2,!0,!0),v(kt,4.7,.02,2.52,n.c14TerracottaTile,2.28,ge+.01,1.2,!1,!0),v(kt,3.05,.22,1.2,n.c14ConcreteRamp,1.425,ge-.11,3.08,!0,!0),v(kt,2.98,.02,1.16,n.c14TerracottaTile,1.42,ge+.01,3.08,!1,!0),v(kt,4.6,.12,2.4,n.darkTimber,2.25,ge-.26,1.18,!0),v(kt,.48,ge-8.5,.48,X,1.65,(ge+8.5)*.5,2.42,!0,!0),v(kt,1.36,1.28,.18,j,2.29,11.87,3.24,!0,!0),v(kt,1.4,.07,.24,n.c14ConcreteRamp,2.29,12.52,3.24,!0),v(kt,.18,1.28,1.3,j,2.92,11.87,3.08,!0,!0),v(kt,.24,.07,1.34,n.c14ConcreteRamp,2.92,12.52,3.08,!0);const nn=(Ye,un,mn,Fn)=>{const Yn=new me;Yn.position.set(Ye,ge+.02,un),Fn||(Yn.rotation.y=Math.PI/2),v(Yn,mn,.04,.04,n.iron,0,1,0),v(Yn,mn,.035,.035,n.iron,0,.1,0),v(Yn,mn,.025,.025,n.iron,0,.42,0),v(Yn,mn,.025,.025,n.iron,0,.68,0);const ei=Math.max(6,Math.round(mn/.14));for(let Mi=0;Mi<=ei;Mi++){const Oe=(Mi/ei-.5)*mn;if(v(Yn,.02,1,.02,n.iron,Oe,.5,0),Mi<ei&&Mi%2===0){const ve=new O(new pe(.14,.14,.02),n.iron);ve.position.set(Oe+mn/ei/2,.55,0),ve.rotation.z=Math.PI/4,Yn.add(ve)}}kt.add(Yn)};nn(3.8,2.46,1.76,!0),nn(4.66,1.23,2.46,!1),v(kt,.12,2.15,1.08,n.c14TimberLintel,.08,ge+1.08,1.85),v(kt,.08,2.02,.9,n.darkTimber,.12,ge+1.01,1.85),v(kt,.05,.95,.34,n.darkGlass,.15,ge+1.32,1.85);const ln=new O(new ne(.044,.044,6.2,8),n.iron);ln.position.set(.12,ge+2.8,.12),kt.add(ln);for(const[Ye,un]of[[2.2,.14],[5.4,.28]])v(kt,.1,1.36,1.02,n.c14CutStone,un,14.35,Ye),v(kt,.08,1.14,.82,n.c14HoneyWood,un+.03,14.35,Ye),v(kt,.05,.94,.62,n.darkGlass,un+.06,14.35,Ye);const fn=new O(new ne(.36,.36,.04,10),n.iron);fn.position.set(3.2,ge+.72,1.25),kt.add(fn);const An=new O(new ne(.03,.04,.72,6),n.iron);An.position.set(3.2,ge+.36,1.25),kt.add(An);for(const[Ye,un,mn]of[[2.62,1.2,1.5],[3.75,1.15,-1.5],[3.2,.65,0]]){const Fn=new me;Fn.position.set(Ye,ge+.02,un),Fn.rotation.y=mn,v(Fn,.42,.04,.4,n.iron,0,.44,0),v(Fn,.42,.44,.04,n.iron,0,.66,-.18),kt.add(Fn)}const Mn=new yn;Mn.moveTo(-7.8,8.4),Mn.lineTo(-3.55,8.4),Mn.lineTo(-3.55,ge),Mn.lineTo(-7.8,Ge),Mn.closePath();const Qt=new zn(Mn,{depth:1.33,bevelEnabled:!1});Qt.rotateY(Math.PI/2);const je=Qt.attributes.position,Cn=Qt.attributes.uv;for(let Ye=0;Ye<je.count;Ye++)Cn.setXY(Ye,(je.getX(Ye)+je.getZ(Ye))*.35,je.getY(Ye)*.35);Cn.needsUpdate=!0;const vn=new O(Qt,n.c14ConcreteRamp);vn.position.set(1.62,0,0),vn.castShadow=!0,vn.receiveShadow=!0,kt.add(vn);const On=7.8-3.65,Un=ge-Ge,Hn=Math.hypot(On,Un),Dn=Math.atan2(Un,On);for(let Ye=0;Ye<5;Ye++){const un=Ye/4,mn=7.8-un*On,Fn=Ge+un*Un;v(kt,.1,.96,.1,n.c14RusticRailWood,2.9,Fn+.48,mn,!0)}for(const Ye of[.46,.88]){const un=new O(new pe(.065,.09,Hn),n.c14RusticRailWood);un.position.set(2.9,(Ge+ge)*.5+Ye,(7.8+3.65)*.5),un.rotation.x=Dn,un.castShadow=!0,kt.add(un)}v(kt,.78,1.98,4.3,X,3.34,9.56,5.7,!0,!0),v(kt,.86,.1,4.38,n.c14CutStone,3.34,10.58,5.7,!0,!0);const Sn=rr(14088),kn=Ho(!1);for(let Ye=0;Ye<14;Ye++){const un=3.85+Sn()*3.7,mn=new O(kn,n.c14GardenIvyCard),Fn=.62+Sn()*.36;if(mn.scale.set(Fn,Fn*.9,Fn),mn.position.set(3.22+(Sn()-.5)*.32,10.76+Sn()*.25,un),mn.rotation.y=Sn()*Math.PI,kt.add(mn),Ye%3===0){const Yn=new O(new ji(.11+Sn()*.05,0),Ye%6===0?n.c14FlowerMix:n.c14FlowerViolet);Yn.position.set(3.24+(Sn()-.5)*.24,10.86+Sn()*.18,un),kt.add(Yn)}}for(const Ye of[4.25,5.6,7.1]){const un=new O(new ne(.16,.11,.24,8),n.c15PotClay);un.position.set(3.52,10.75,Ye),un.castShadow=!0,kt.add(un);const mn=new O(kn,n.c14GardenIvyCard);mn.scale.set(.42,.36,.42),mn.position.set(3.52,10.97,Ye),mn.rotation.y=Ye*1.3,kt.add(mn)}const fi=Ye=>Math.max(0,Math.min(1,(7.85-Ye)/(7.85-3.55)));h.push(ha([ee(1.55,3.4),ee(3.05,3.4),ee(3.05,8.05),ee(1.55,8.05)],(Ye,un)=>Ge+(ge-Ge)*fi(Ne(Ye,un)[1])),ha([ee(-.15,2.35),ee(2.98,2.35),ee(2.98,3.75),ee(-.15,3.75)],()=>ge),ha([ee(-.15,-.15),ee(4.72,-.15),ee(4.72,2.55),ee(-.15,2.55)],()=>ge))}{const Ct=new me;Ct.name="c14_garden_and_courtyard",i.add(Ct),Ct.add(ua([[42.2,-20.4],[50.25,-17.95]],[[42.2,-9.2],[48.75,-11.97]],[[42.2,-20.4],[42.2,-9.2]],[[50.25,-17.95],[49.69,-15.29],[48.75,-11.97]],8,10,.045,e,n.c14Flagstone,3.2)),x&&Ct.add(ua([[48.95,-24.55],[51.6,-23.7]],[[47.65,-18.78],[50.29,-17.94]],[[48.95,-24.55],[47.65,-18.78]],[[51.6,-23.7],[50.29,-17.94]],4,7,.045,e,n.c14Flagstone,3.2));const ae=[[42.3,-9.2],[40.6,-2],[39.5,4.8],[39.4,9.8]];Ct.add(ua([[42.3,-9.2],[48.75,-11.97],[67.66,-6.61]],[[39.4,9.8],[45.2,10.2],[55.5,10.9],[62.2,11.2]],ae,[[67.66,-6.61],[68.6,-6.2],[68.2,-1.2],[66,5.2],[62.2,11.2]],20,18,(Qt,je)=>.11+.24*Math.exp(-((Qt-60.5)**2+(je-10.2)**2)/14),e,n.c14GardenGrass,6.5));const De=[{a:[42.3,-9.2],b:[40.6,-2],hA:2.05,hB:2.05,ivy:!0},{a:[40.6,-2],b:[39.5,4.8],hA:2.05,hB:1.95,ivy:!0},{a:[39.5,4.8],b:[39.4,9.8],hA:1.95,hB:1.75,ivy:!0},{a:[39.4,9.8],b:[45.2,10.2],hA:1.7,hB:1.65,ivy:!0},{a:[45.2,10.2],b:[48,10.4],hA:1.68,hB:1.68,ivy:!1},{a:[48,10.4],b:[55.5,10.9],hA:1.65,hB:1.65,ivy:!0},{a:[55.5,10.9],b:[62.2,11.2],hA:1.65,hB:1.65,ivy:!0},{a:[62.2,11.2],b:[66,5.2],hA:1.65,hB:1.65,ivy:!0},{a:[66,5.2],b:[68.2,-1.2],hA:1.65,hB:1.65,ivy:!0},{a:[68.2,-1.2],b:[68.6,-6.2],hA:1.65,hB:1.6,ivy:!0}];for(const Qt of De)Dg(Ct,Qt.a,Qt.b,Qt.hA,Qt.hB,.58,1.1,Qt.ivy?n.c14IvyWallMat:X,e,s,t.id,2.8);const Le=e(46.6,11),$e=new me;$e.position.set(46.6,Le,11.35),$e.rotation.y=-.07,v($e,2.7,2.15,1.8,X,0,1,0,!0,!0);const ue=new O(new pe(3.05,.12,2.25),k);ue.position.set(0,2.22,-.06),ue.rotation.x=.28,ue.castShadow=!0,$e.add(ue),Ct.add($e);const we=rr(14772),Ve=[];for(const Qt of De){if(!Qt.ivy)continue;const je=Qt.b[0]-Qt.a[0],Cn=Qt.b[1]-Qt.a[1],vn=Math.hypot(je,Cn),On=-Cn/vn,Un=je/vn,Hn=Math.max(10,Math.round(vn*4.4));for(let Dn=0;Dn<Hn;Dn++){const Sn=(Dn+we()*.85)/Hn,kn=Qt.a[0]+je*Sn,fi=Qt.a[1]+Cn*Sn,Ye=e(kn,fi),un=Qt.hA+(Qt.hB-Qt.hA)*Sn,mn=Dn%3,Fn=mn===0?(we()-.5)*.34:mn===1?-.34-we()*.16:.32+we()*.16,Yn=mn===0?.86+we()*.2:.32+we()*.56;Ve.push({x:kn+On*Fn,y:Ye+un*Yn,z:fi+Un*Fn,sx:1.2+we()*.72,sy:.76+we()*.42,ry:we()*Math.PI*2,rx:(we()-.5)*.22,shade:.9+we()*.38})}}const Ie=Ho(!0),ee=new Wo(Ie,n.c14GardenIvyCard,Ve.length);ee.castShadow=!0,ee.receiveShadow=!0;const Ne=new Bn,kt=new an;Ve.forEach((Qt,je)=>{Ne.position.set(Qt.x,Qt.y,Qt.z),Ne.rotation.set(Qt.rx,Qt.ry,0),Ne.scale.set(Qt.sx,Qt.sy,Qt.sx),Ne.updateMatrix(),ee.setMatrixAt(je,Ne.matrix),kt.setRGB(Qt.shade*.98,Qt.shade*1.08,Qt.shade*.88),ee.setColorAt(je,kt)}),ee.instanceMatrix.needsUpdate=!0,ee.instanceColor&&(ee.instanceColor.needsUpdate=!0),Ct.add(ee);const ge=Ho(!0);for(const[Qt,je,Cn]of[[47.3,9.6,1.45],[61.5,10.4,1.7]]){const vn=e(Qt,je),On=7;for(let Un=0;Un<On;Un++){const Hn=Un/On*Math.PI*2,Dn=.25+we()*.45,Sn=new O(Un%2===0?ge:Ie,Un%2===0?n.c14LilacBloomCard:n.c14GardenIvyCard),kn=Cn*(.7+we()*.45);Sn.scale.set(kn,kn*1.05,kn),Sn.position.set(Qt+Math.cos(Hn)*Dn,vn+.95+we()*1.15,je+Math.sin(Hn)*Dn),Sn.rotation.y=we()*Math.PI,Sn.castShadow=!0,Ct.add(Sn)}}const qe=rr(14991),Ge=71.4,He=1.6,Qe=e(Ge,He),en=new me;en.position.set(Ge,Qe,He),Ct.add(en),ho(en,[0,-.8,0],[.15,4.4,-.1],.82,.5,n.c14TreeBark);for(let Qt=0;Qt<3;Qt++){const je=Qt/3*Math.PI*2+.4;ho(en,[Math.cos(je)*1.1,-.35,Math.sin(je)*1.1],[Math.cos(je)*.25,1.5,Math.sin(je)*.25],.38,.24,n.c14TreeBark)}const gn=[{end:[-5.8,7.6,1.2],r0:.36,r1:.14},{end:[-3.9,9.8,-3.8],r0:.34,r1:.14},{end:[-2.4,11.4,2.8],r0:.32,r1:.12},{end:[1.8,12.2,-1.6],r0:.35,r1:.14},{end:[4.6,9.4,2.5],r0:.32,r1:.13},{end:[4,8.8,-3.9],r0:.3,r1:.12}],on=[];for(const Qt of gn){const je=[Qt.end[0]*.48,4.1+(Qt.end[1]-4.1)*.52,Qt.end[2]*.48];ho(en,[.15,4.1,-.1],je,Qt.r0,(Qt.r0+Qt.r1)*.52,n.c14TreeBark),ho(en,je,Qt.end,(Qt.r0+Qt.r1)*.52,Qt.r1,n.c14TreeBark),on.push({x:Ge+Qt.end[0],y:Qe+Qt.end[1],z:He+Qt.end[2],rad:3.1});for(let Cn=0;Cn<2;Cn++){const vn=[Qt.end[0]+(qe()-.5)*3.8,Qt.end[1]+.8+qe()*2.2,Qt.end[2]+(qe()-.5)*3.8];ho(en,je,vn,Qt.r1*1.1,.08,n.c14TreeBark),on.push({x:Ge+vn[0],y:Qe+vn[1],z:He+vn[2],rad:2.8})}}on.push({x:Ge-.5,y:Qe+12.6,z:He+.2,rad:3.6}),on.push({x:Ge-2.8,y:Qe+10.6,z:He+.4,rad:3.4}),on.push({x:Ge+1.8,y:Qe+10.8,z:He+.8,rad:3.3}),on.push({x:Ge-.2,y:Qe+8.6,z:He-2.4,rad:3.2}),Qn(s,t.id,{exterior:[[Ge-.65,He-.65],[Ge+.65,He-.65],[Ge+.65,He+.65],[Ge-.65,He+.65]],holes:[]});const In=71.8,Ue=10.6,nn=e(In,Ue),ln=new me;ln.position.set(In,nn,Ue),ho(ln,[0,-.5,0],[0,3.2,0],.34,.2,n.c14TreeBark);for(const[Qt,je,Cn]of[[-2,5.4,1.2],[1.8,5.6,-1],[-.4,6.2,-1.6],[1.2,5.2,1.8]])ho(ln,[0,2.8,0],[Qt,je,Cn],.16,.06,n.c14TreeBark),on.push({x:In+Qt,y:nn+je,z:Ue+Cn,rad:2.2});Ct.add(ln),on.push({x:71.5,y:e(71.5,-5)+2.8,z:-5,rad:2.6});const fn=[];for(const Qt of on){const je=Qt.rad>=3?8:5;for(let Cn=0;Cn<je;Cn++){const vn=qe()*Math.PI*2,On=Math.pow(qe(),.6)*Qt.rad,Un=(qe()-.42)*Qt.rad*.9,Hn=2+qe()*1.45,Dn=Un>.2?1.08+qe()*.22:.84+qe()*.24;fn.push({x:Qt.x+Math.cos(vn)*On,y:Qt.y+Un,z:Qt.z+Math.sin(vn)*On,s:Hn,rx:(qe()-.5)*.5,ry:qe()*Math.PI*2,rz:(qe()-.5)*.35,shade:Dn})}}const An=Ho(!0),Mn=new Wo(An,n.c14TreeLeafCard,fn.length);Mn.castShadow=!0,Mn.receiveShadow=!0,fn.forEach((Qt,je)=>{Ne.position.set(Qt.x,Qt.y,Qt.z),Ne.rotation.set(Qt.rx,Qt.ry,Qt.rz),Ne.scale.set(Qt.s,Qt.s*.92,Qt.s),Ne.updateMatrix(),Mn.setMatrixAt(je,Ne.matrix),kt.setRGB(Qt.shade*.98,Qt.shade*1.08,Qt.shade*.85),Mn.setColorAt(je,kt)}),Mn.instanceMatrix.needsUpdate=!0,Mn.instanceColor&&(Mn.instanceColor.needsUpdate=!0),Ct.add(Mn)}if(p){const Ct=p.exterior,ae=Ct[2],De=Ct[3],Le=De[0]-ae[0],$e=De[1]-ae[1],ue=Math.hypot(Le,$e),we=$e/ue,Ve=-Le/ue,Ie=Math.atan2(we,Ve),ee=Pn(ae,De,we,Ve,e),Ne=r.get(`${p.id}_e2`).decGroup,kt=9.52,ge=12.02,qe=(ae[0]-De[0])/ue,Ge=(ae[1]-De[1])/ue,He=-we,Qe=-Ve;let en=1/0,gn=-1/0,on=1/0,In=-1/0;for(const[Oe,ve]of Ct){const We=Oe*qe+ve*Ge,Ze=Oe*He+ve*Qe;We<en&&(en=We),We>gn&&(gn=We),Ze<on&&(on=Ze),Ze>In&&(In=Ze)}const Ue={cx:(en+gn)*.5*qe+(on+In)*.5*He,cz:(en+gn)*.5*Ge+(on+In)*.5*Qe,ux:qe,uz:Ge,vx:He,vz:Qe,lenU:gn-en,lenV:In-on},nn=Ue.lenV*.5+.48,ln=Math.min(3.5,Math.max(1.5,Ue.lenV*.5*.58));Ri(i,Ue,z,.58,J,X,n,-1,!1);const fn=[Ue.cx+(-nn+.03)*He,z-.16,Ue.cz+(-nn+.03)*Qe],An=new O(new ne(.055,.055,Ue.lenU+.96,8),n.iron);An.rotation.z=Math.PI/2,An.rotation.y=Math.atan2(-Ge,qe),An.position.set(...fn),i.add(An);const Mn=ee.placeOnFacade(.018,(z+kt)*.5,.12);Mn.add(new O(new ne(.045,.045,z-kt,8),n.iron)),Ne.add(Mn);const Qt=Math.atan2(ln+.14,nn),je=[{s:.16,w:1.05,h:1.15},{s:.3,w:1.05,h:1.15},{s:.5,w:1.05,h:1.15},{s:.65,w:.66,h:.72}];for(const Oe of je){const ve=(Oe.s-.5)*ue,We=-nn*.44,Ze=z-.14+(ln+.14)*(1-Math.abs(We)/nn),Xe=new me;Xe.position.set(Ue.cx+ve*qe+We*He,Ze+.06,Ue.cz+ve*Ge+We*Qe),Xe.rotation.order="YXZ",Xe.rotation.y=Ie,Xe.rotation.x=Qt,v(Xe,Oe.w+.16,.1,Oe.h+.16,n.iron,0,0,0),v(Xe,Oe.w,.08,Oe.h,n.c14SkylightGlass,0,.04,0),i.add(Xe)}const Cn=[[.015,.155],[.225,.415],[.415,.605],[.675,.975]];for(const[Oe,ve]of Cn){const We=(Oe+ve)*.5,Ze=(ve-Oe)*ue,Xe=ee.placeOnFacade(We,ge,1.04);v(Xe,Ze,.16,2.08,n.c14CutStone,0,0,0,!0,!0),v(Xe,Ze-.04,.06,2,n.c14BlueUnderside,0,-.1,0),v(Xe,Ze+.04,.24,.16,n.c14BlueBeam,0,-.06,1.04,!0),v(Xe,Ze+.06,.08,.2,n.c14BlueBeam,0,.02,1.05,!0),Ne.add(Xe)}for(const Oe of[.19,.64]){const ve=ee.placeOnFacade(Oe,ge,.95);v(ve,1.44,.16,1.9,n.c14CutStone,0,0,0,!0,!0),v(ve,1.44,.06,1.84,n.c14BlueUnderside,0,-.1,0),Ne.add(ve)}const vn=[.025,.155,.225,.415,.605,.675,.965],On=(Oe,ve,We,Ze,Xe=1,ni=n.c14FlowerMix)=>{const ii=new O(new ne(.15*Xe,.11*Xe,.22*Xe,8),n.c15PotClay);ii.position.set(ve,We+.11*Xe,Ze),ii.castShadow=!0,Oe.add(ii);const pi=new O(new ji(.18*Xe,0),n.c14CypressGreen);pi.position.set(ve,We+.28*Xe,Ze),Oe.add(pi);const Vi=new O(new ji(.09*Xe,0),ni);Vi.position.set(ve+.06*Xe,We+.36*Xe,Ze+.06*Xe),Oe.add(Vi)};for(let Oe=0;Oe<vn.length;Oe++){const ve=vn[Oe],We=ee.placeOnFacade(ve,kt-.35,1.86),Ze=ge+1.04-(kt-.35);v(We,.46,Ze,.46,X,0,Ze*.5,0,!0,!0),v(We,.54,.1,.54,n.c14CutStone,0,Ze+.04,0,!0),On(We,0,Ze+.09,0,.92,Oe%2===0?n.c14FlowerMix:n.c14FlowerViolet),Ne.add(We)}const Un=[[.025,.155],[.225,.415],[.415,.605],[.675,.965]];for(const[Oe,ve]of Un){const We=(Oe+ve)*.5,Ze=(ve-Oe)*ue-.44,Xe=ee.placeOnFacade(We,ge+.08,1.9),ni=.96;v(Xe,Ze,.038,.038,n.iron,0,ni,0),v(Xe,Ze,.03,.03,n.iron,0,.08,0);const ii=Math.max(8,Math.round(Ze*4.8));for(let mi=0;mi<ii;mi++){const Rs=(mi/(ii-1)-.5)*(Ze-.08);v(Xe,.02,ni,.02,n.iron,Rs,ni*.5,0)}v(Xe,.62,.16,.18,n.c15PotClay,0,ni-.05,.1);for(let mi=-2;mi<=2;mi++){const Rs=new O(new ji(.09,0),n.c14CypressGreen);if(Rs.position.set(mi*.11,ni+.06,.1),Xe.add(Rs),Math.abs(mi)<=1){const Pc=new O(new ji(.055,0),n.c14FlowerMix);Pc.position.set(mi*.14,ni+.12,.13),Xe.add(Pc)}}const pi=new O(new ne(.32,.32,.04,10),n.iron);pi.position.set(0,.72,-.78),Xe.add(pi);const Vi=new O(new ne(.03,.04,.72,6),n.iron);Vi.position.set(0,.36,-.78),Xe.add(Vi);for(const mi of[-.55,.55])v(Xe,.38,.035,.36,n.iron,mi,.44,-.78),v(Xe,.38,.38,.035,n.iron,mi,.64,-.95);Ne.add(Xe)}for(const Oe of[.025,.965]){const ve=ee.placeOnFacade(Oe,ge+.08,.95);v(ve,.038,.038,1.85,n.iron,0,.96,0),v(ve,.03,.03,1.85,n.iron,0,.08,0);for(let We=0;We<7;We++)v(ve,.02,.96,.02,n.iron,0,.48,(We/6-.5)*1.75);Ne.add(ve)}const Hn=ge-kt,Dn=1.48,Sn=11;for(const Oe of[.19,.64]){const ve=ee.placeOnFacade(Oe,kt,1.88);for(let Xe=0;Xe<Sn;Xe++){const ni=Xe/(Sn-1),ii=(Sn-Xe)*(Hn/Sn)-.08,pi=ni*Dn;v(ve,1.24,ii+.12,Dn/Sn+.06,X,0,(ii-.06)*.5,pi,!0,!0),v(ve,1.28,.07,Dn/Sn+.08,n.c14CutStone,0,ii,pi,!0,!0)}const We=Math.hypot(Hn,Dn),Ze=Math.atan2(Hn,Dn);for(const Xe of[-.63,.63]){const ni=new O(new pe(.038,.038,We),n.iron);ni.position.set(Xe,Hn*.5+.9,Dn*.5),ni.rotation.x=Ze,ve.add(ni);const ii=new O(new pe(.08,.16,We),n.c14BlueBeam);ii.position.set(Xe,Hn*.5-.06,Dn*.5),ii.rotation.x=Ze,ve.add(ii);for(let pi=0;pi<=3;pi++){const Vi=pi/3;v(ve,.028,.92,.028,n.iron,Xe,Hn*(1-Vi)+.45,Vi*Dn)}}Ne.add(ve)}for(const Oe of[.145,.32,.505,.87]){const ve=ee.placeOnFacade(Oe,ge,.02);v(ve,1.85,.18,.14,n.c14TimberLintel,0,2.22,.04,!0),v(ve,1.18,2.12,.06,n.c14HoneyWood,0,1.06,.03),v(ve,.46,1.56,.04,n.darkGlass,-.26,1.16,.055),v(ve,.46,1.56,.04,n.darkGlass,.26,1.16,.055),v(ve,.48,2.05,.06,n.c14HoneyWood,-.84,1.06,.065,!0),v(ve,.48,2.05,.06,n.c14HoneyWood,.84,1.06,.065,!0),Ne.add(ve)}const kn=ee.placeOnFacade(.66,ge+1.42,.02);v(kn,1.52,.16,.14,n.c14TimberLintel,0,.68,.04,!0),v(kn,1.28,1.14,.06,n.c14HoneyWood,0,0,.03),v(kn,.5,.96,.04,n.darkGlass,-.29,0,.055),v(kn,.5,.96,.04,n.darkGlass,.29,0,.055),v(kn,1.38,.1,.16,n.c14CutStone,0,-.6,.06),Ne.add(kn);const fi=new vt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28});for(const Oe of[.06,.24,.42,.59,.76,.94]){const ve=ee.placeOnFacade(Oe,ge+2.05,.04);v(ve,.05,.24,.05,n.iron,0,-.04,.03),v(ve,.04,.04,.34,n.iron,0,.06,.17);const We=new O(new Rn(.14,.12,4),n.iron);We.rotation.y=Math.PI/4,We.position.set(0,0,.32),ve.add(We);const Ze=new O(new pe(.13,.18,.13),fi);Ze.position.set(0,-.13,.32),ve.add(Ze),Ne.add(ve)}for(const Oe of[.16,.5,.84]){const ve=new bi(16758880,0,18,1.7),We=ee.placeOnFacade(Oe,ge+1.85,.7);We.add(ve),Ne.add(We),l.push({glassMat:fi,light:ve})}const Ye=ee.placeOnFacade(.5,kt-.75,1.78);v(Ye,ue+.25,1.5,3.6,X,0,0,0,!1,!0),v(Ye,ue+.3,.12,3.64,n.c14CutStone,0,.72,0,!1,!0),Ne.add(Ye);for(const Oe of[.28,.49,.77]){const ve=ee.placeOnFacade(Oe,kt,.02);v(ve,1.06,2.08,.06,n.c14TimberLintel,0,1.04,.03),v(ve,.88,1.98,.05,n.c14HoneyWood,0,1,.048),Ne.add(ve)}const un=ee.placeOnFacade(.89,kt,.52);v(un,.82,.62,.76,n.c14CutStone,0,.31,0,!0),v(un,.34,.44,.08,n.belfryDark,0,.22,.38);const mn=new O(new Rn(.68,.36,4),n.c14DoghouseBlue);mn.rotation.y=Math.PI/4,mn.scale.set(1.12,1,1),mn.position.y=.78,un.add(mn),Ne.add(un);const Fn=[[.015,.15],[.23,.6],[.68,.98]];for(const[Oe,ve]of Fn){const We=(Oe+ve)*.5,Ze=(ve-Oe)*ue,Xe=ee.placeOnFacade(We,kt+.14,3.45);v(Xe,Ze,1.25,.36,X,0,0,0,!0,!0),v(Xe,Ze+.08,.1,.44,n.c14CutStone,0,.66,0,!0,!0),On(Xe,-Ze*.25,.71,0,1.05,n.c14FlowerMix),On(Xe,Ze*.22,.71,0,.95,n.c14FlowerViolet),Ne.add(Xe)}const Yn=Ho(!0),ei=rr(14025);for(let Oe=0;Oe<8;Oe++){const ve=ee.placeOnFacade(.025+(ei()-.5)*.04,kt+.35+Oe/7*1.45,2.08+ei()*.24),We=new O(Yn,n.c14GardenIvyCard),Ze=.52+ei()*.3;We.scale.set(Ze,Ze*.92,Ze),We.rotation.set((ei()-.5)*.35,ei()*Math.PI*2,(ei()-.5)*.25),ve.add(We),Ne.add(ve)}const Mi=Ho(!1);for(const Oe of[.06,.11,.29,.36,.49,.55,.74,.85]){const ve=ee.groundAtS(Oe),We=ee.placeOnFacade(Oe,ve+.45,3.92),Ze=new O(Mi,n.c14LilacBloomCard);Ze.scale.set(.62,.72,.62),Ze.rotation.y=ei()*Math.PI,We.add(Ze),Ne.add(We)}for(const Oe of[.145,.59]){const ve=ee.placeOnFacade(Oe,kt,1.15),We=new O(new Rn(.32,1.55,8),n.c14CypressGreen);We.position.y=.85,We.castShadow=!0,ve.add(We),Ne.add(ve)}for(const Oe of[.05,.44,.93]){const ve=ee.placeOnFacade(Oe,kt+.95,3.45);v(ve,.1,.28,.1,n.iron,0,0,0);const We=new O(new pe(.16,.18,.16),fi);We.position.y=.22,ve.add(We);const Ze=new O(new Rn(.18,.12,4),n.iron);Ze.rotation.y=Math.PI/4,Ze.position.y=.36,ve.add(Ze),Ne.add(ve)}}if(m){const Ct=m.exterior.map(([De,Le])=>e(De,Le)),ae=Math.max(...Ct)+3;Cs(i,m.exterior,ae,J,3.4)}return{walls:r,mainFacade:a,buildingMaxY:d,lanternRefs:l,walkSurfaces:h,customStyleLabel:"Arquitectura real modelada en 3D (portada espantabrujas, balcón con rampa, puente de madera, apartamentos, jardín con muro de hiedra y gran árbol)"}}function Og(i,t,e,n,o,s,r){const[a,l]=t,[h,d]=e,u=h-a,c=d-l,f=Math.hypot(u,c);if(f<3.6||s<1)return;const g=c/f,x=-u/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/4.2)));for(let S=1;S<Math.min(s,2);S++){const _=n+S*2.85+.55;if(!(_+.9>o))for(let y=0;y<m;y++){const A=(y+1)/(m+1),w=new me;w.position.set(a+u*A+g*.03,_,l+c*A+x*.03),w.rotation.y=p,v(w,1,1.32,.08,r.lintelStone,0,0,.03),v(w,.76,1.06,.05,r.darkTimber,0,0,.055),v(w,.6,.88,.04,r.darkGlass,0,0,.072),i.add(w)}}}function zg(i,t,e,n,o,s){const[r,a]=t,[l,h]=e,d=l-r,u=h-a,c=Math.hypot(d,u);if(c<4.5)return;const f=u/c,g=-d/c,x=Math.atan2(f,g),p=c>11?3:2;for(const m of[n+2.1,n+4.85])if(!(m+1.1>o))for(let S=0;S<p;S++){const _=(S+1)/(p+1),y=new me;y.position.set(r+d*_+f*.03,m,a+u*_+g*.03),y.rotation.y=x,v(y,.94,1.5,.06,s.c15LightWood,0,0,.03),v(y,.76,1.32,.05,s.darkGlass,0,0,.048),v(y,.04,1.32,.06,s.c15LightWood,0,0,.06),v(y,1.08,.12,.22,s.c15SalmonPlinthMat,0,-.8,.08,!0),i.add(y)}}function cr(i,t,e,n,o,s){const r=new me;r.position.set(t,e,n);const a=new O(new ne(.19*o,.13*o,.28*o,8),s.c15PotClay);a.position.y=.14*o,a.castShadow=!0,r.add(a);const l=[[0,.42,0,.26],[-.14,.36,.1,.19],[.15,.38,-.06,.2],[.02,.54,.06,.17]];for(const[h,d,u,c]of l){const f=new O(new eo(c*o,0),s.c15Foliage);f.position.set(h*o,d*o,u*o),f.castShadow=!0,r.add(f)}i.add(r)}function t0(i,t,e,n){const o=new me;v(o,.05,.28,.05,n.iron,0,-.04,.03),v(o,.04,.04,e,n.iron,t*.08,.06,e*.5);const s=new O(new pe(.03,.26,.03),n.iron);s.position.set(t*.05,-.03,e*.38),s.rotation.x=.72,o.add(s);const r=t*.08,a=e-.04,l=new O(new Rn(.18,.15,4),n.iron);l.rotation.y=Math.PI/4,l.position.set(r,0,a),o.add(l);const h=new vt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),d=new O(new pe(.17,.23,.17),h);d.position.set(r,-.16,a),o.add(d);const u=new bi(16758880,0,18,1.7);return u.position.set(r,-.2,a+.16),o.add(u),i.add(o),{glassMat:h,light:u}}function Bg(i,t,e,n,o,s){const a=t.lenU*.5+.68,l=t.lenV*.5+.68,h=Math.max(.8,a-l),d=(H,V,N)=>[t.cx+H*t.ux+V*t.vx,N,t.cz+H*t.uz+V*t.vz],u=d(-h,0,e+n),c=d(+h,0,e+n),f=d(-a,-l,e-.16),g=d(+a,-l,e-.16),x=d(-a,+l,e-.16),p=d(+a,+l,e-.16),m=Math.hypot(l,n+.16),S=a*2/3.2,_=h*2/3.2,y=l*2/3.2,A=m/2.6,w=(S-_)*.5,E=new cn,C=new Float32Array([...f,...g,...c,...f,...c,...u,...p,...x,...u,...p,...u,...c,...x,...f,...u,...g,...p,...c]),b=new Float32Array([0,0,S,0,w+_,A,0,0,w+_,A,w,A,0,0,S,0,w+_,A,0,0,w+_,A,w,A,0,0,y,0,y*.5,A,0,0,y,0,y*.5,A]);E.setAttribute("position",new Be(C,3)),E.setAttribute("uv",new Be(b,2)),E.computeVertexNormals();const M=o.clone();M.side=_n;const T=new O(E,M);T.castShadow=!0,T.receiveShadow=!0,i.add(T);const R=(H,V,N)=>{const z=new Z(...H),X=new Z(...V),j=new Z().subVectors(X,z),nt=j.length(),ct=new O(new ne(N,N,nt+.08,6),s.iron);ct.position.copy(z).add(X).multiplyScalar(.5),ct.quaternion.setFromUnitVectors(new Z(0,1,0),j.normalize()),i.add(ct)};R(u,c,.11),R(u,f,.075),R(u,x,.075),R(c,g,.075),R(c,p,.075),R(f,g,.065),R(x,p,.065),R(f,x,.065),R(g,p,.065);const F=new me;F.position.set(t.cx,0,t.cz),F.rotation.y=Math.atan2(-t.uz,t.ux),v(F,t.lenU+1.24,.14,t.lenV+1.24,s.c15EaveSoffit,0,e-.1,0,!1,!0);const D=(H,V,N,z)=>{for(let X=0;X<H;X++){const nt=((X+.5)/H-.5)*(V-.5),ct=new me;N==="u"?(ct.position.set(nt,e-.24,z*(t.lenV*.5+.26)),v(ct,.13,.15,.62,s.c15CorbelWood,0,.04,z*.04,!0),v(ct,.12,.14,.38,s.c15CorbelWood,0,-.09,-z*.08,!0)):(ct.position.set(z*(t.lenU*.5+.26),e-.24,nt),v(ct,.62,.15,.13,s.c15CorbelWood,z*.04,.04,0,!0),v(ct,.38,.14,.12,s.c15CorbelWood,-z*.08,-.09,0,!0)),F.add(ct)}};D(15,t.lenU,"u",-1),D(15,t.lenU,"u",1),D(10,t.lenV,"v",-1),D(10,t.lenV,"v",1);for(const H of[-h+.25,h-.25]){const V=new me;V.position.set(H,e+n-.25,0),v(V,.72,1.75,.62,s.darkTimber,0,.65,0,!0),v(V,.78,.28,.68,s.belfryDark,0,1.38,0);const N=new O(new Rn(.62,.36,4),s.iron);N.rotation.y=Math.PI/4,N.scale.set(1.15,1,.95),N.position.y=1.66,N.castShadow=!0,V.add(N),F.add(V)}i.add(F)}function ko(i,t,e,n,o,s=!0){v(i,t,e,.04,o.c15LightWood,0,0,.025);const r=t-.14,a=e-.14;if(v(i,r,a,.032,o.darkGlass,0,0,.042),v(i,.04,a,.04,o.c15LightWood,0,0,.056),v(i,r,.035,.04,o.c15LightWood,0,-.05,.056),n>0){const l=a*n;v(i,r+.02,l,.045,o.c15RolledBlind,0,a*.5-l*.5,.062)}s&&v(i,t+.12,.1,.16,o.c15SalmonPlinthMat,0,-e*.5-.04,.06,!0)}function Gg(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let h=-1/0;const d=t.parts.find(Et=>Et.id.endsWith("_part1"))||t.parts[0];t.parts.find(Et=>Et.id.endsWith("_part2"));const u=t.parts.find(Et=>Et.id.endsWith("_part3")),c=t.parts.find(Et=>Et.id.endsWith("_part4")),f=t.parts.find(Et=>Et.id.endsWith("_part5")),g=t.parts.find(Et=>Et.id.endsWith("_part6")),x=new vt({map:n.c15SalmonPlinth.map,bumpMap:n.c15SalmonPlinth.bumpMap,bumpScale:.1,roughness:.9,metalness:.01}),p={...n,c15SalmonPlinthMat:x},m=new vt({map:n.c15IvoryStucco.map,bumpMap:n.c15IvoryStucco.bumpMap,bumpScale:.04,roughness:.88,metalness:.01}),S=ui(n.c14DarkRoof,1,1),_=n.stones[1],y=new vt({map:_.map,bumpMap:_.bumpMap,bumpScale:.09,roughness:.92,metalness:.02}),A=ui(n.roofs[0],1,1);let w=-1,E=-1,C=-1,b=-1;for(let Et=0;Et<d.exterior.length;Et++){const Kt=d.exterior[Et],ie=d.exterior[(Et+1)%d.exterior.length],Ae=ie[0]-Kt[0],ke=ie[1]-Kt[1],Fe=Math.hypot(Ae,ke),I=ke/(Fe||1),Q=-Ae/(Fe||1);I>.7&&Fe>E&&(E=Fe,w=Et),Q<-.7&&Fe>b&&(b=Fe,C=Et)}const M=d.exterior[w],T=d.exterior[(w+1)%d.exterior.length],R=(T[1]-M[1])/E,F=-(T[0]-M[0])/E,D=d.exterior[C],H=d.exterior[(C+1)%d.exterior.length],V=(H[1]-D[1])/b,N=-(H[0]-D[0])/b,z=e(T[0],T[1]),X=e(M[0],M[1]),j=Math.max(z,X)+.36,nt=j+6.35,ct=j+3.16,k=Math.min(...d.exterior.map(([Et,Kt])=>e(Et,Kt)))-3.6;{const Et=d.exterior;h=Math.max(h,nt),Qn(s,t.id,{exterior:Et,holes:[]});for(let Kt=0;Kt<Et.length;Kt++){const ie=Et[Kt],Ae=Et[(Kt+1)%Et.length],ke=Math.hypot(Ae[0]-ie[0],Ae[1]-ie[1]);if(ke<.05)continue;const Fe=Kt===w,I=Kt===C,Q=`${d.id}_e${Kt}`,at=(Ae[1]-ie[1])/ke,Y=-(Ae[0]-ie[0])/ke,U=(ie[0]+Ae[0])*.5,$=(ie[1]+Ae[1])*.5,tt=e(U,$),dt=Tn(ie,Ae,k,nt,3.6,!1),mt=new O(dt,m);mt.castShadow=!0,mt.receiveShadow=!0,mt.userData={buildingId:t.id,wallKey:Q,isMainFacade:Fe},i.add(mt),o.push(mt);const Ht=Tn(ie,Ae,tt-.15,nt,3.6,!0),Lt=new O(Ht,new vt({visible:!1}));Lt.position.set(at*.04,0,Y*.04),Lt.visible=!1,Lt.userData={buildingId:t.id,wallKey:Q,isPhotoOverlay:!0},i.add(Lt);const Dt=new me;if(Dt.userData={buildingId:t.id,wallKey:Q,isFacadeDetail:!0,isMainDetail:Fe},!Fe&&!I&&ke>=4.5){const Te=Pn(ie,Ae,at,Y,e),ye=15.22,Re=Math.min(e(ie[0],ie[1]),e(Ae[0],Ae[1]))-.5,Ee=Te.placeOnFacade(.5,(ye+Re)*.5,.055);v(Ee,ke+.08,ye-Re,.09,x,0,0,0),Dt.add(Ee);const oe=(e(ie[0],ie[1])+e(Ae[0],Ae[1]))*.5;zg(Dt,ie,Ae,oe,nt,p)}i.add(Dt);const Zt={wallKey:Q,label:Fe?`Fachada principal (Este) · ${ke.toFixed(1).replace(".",",")} m`:I?`Cara Norte · ${ke.toFixed(1).replace(".",",")} m`:li(at,Y,ke),mesh:mt,overlayMesh:Lt,decGroup:Dt,width:ke,height:nt-(tt-.15),midX:U,midZ:$,midGroundY:tt,nx:at,nz:Y,hasPhoto:!1,photoDataUrl:null};r.set(Q,Zt),Fe&&(a=Zt)}}const st=(H[0]-D[0])/b,K=(H[1]-D[1])/b,ht=-V,yt=-N;let Pt=1/0,bt=-1/0,St=1/0,ut=-1/0;for(const[Et,Kt]of d.exterior){const ie=Et*st+Kt*K,Ae=Et*ht+Kt*yt;ie<Pt&&(Pt=ie),ie>bt&&(bt=ie),Ae<St&&(St=Ae),Ae>ut&&(ut=Ae)}const W={cx:(Pt+bt)*.5*st+(St+ut)*.5*ht,cz:(Pt+bt)*.5*K+(St+ut)*.5*yt,ux:st,uz:K,vx:ht,vz:yt,lenU:bt-Pt,lenV:ut-St};Bg(i,W,nt,3.25,S,p);const P=a.decGroup,gt=Pn(M,T,R,F,e),_t=E*.96,Ot=1.9,Tt=2.4,Gt=gt.placeOnFacade(.48,j-Tt*.5,Ot*.5);v(Gt,_t,Tt,Ot,n.c15PorchConcrete,0,0,0,!0,!0),v(Gt,_t+.08,.1,Ot+.08,n.lintelStone,0,Tt*.5-.04,0,!0,!0),P.add(Gt);const Bt=gt.placeOnFacade(.23,j,Ot);for(let Et=0;Et<3;Et++){const Kt=-(Et+1)*.17+.08,ie=.22+Et*.32;v(Bt,2.05,.24,.36,n.c15PorchConcrete,0,Kt,ie,!0,!0)}P.add(Bt);const B=gt.placeOnFacade(.925,j-.25,Ot*.65);v(B,.98,.72,.98,y,0,0,0,!0,!0),cr(B,0,.3,0,1.35,p),P.add(B);for(const[Et,Kt,ie]of[[.13,Ot-.25,1],[.33,Ot-.25,1.08],[.83,Ot-.3,1.15]]){const Ae=gt.placeOnFacade(Et,j,Kt);cr(Ae,0,0,0,ie,p),P.add(Ae)}const L=gt.placeOnFacade(.59,j,.42);v(L,1.32,.06,.42,n.c15LightWood,0,.46,0,!0),v(L,1.32,.42,.05,n.c15LightWood,0,.74,-.18,!0);for(const Et of[-.56,.56])v(L,.06,.48,.4,n.iron,Et,.24,0,!0),v(L,.05,.38,.05,n.iron,Et,.62,-.17);P.add(L);const it=ct-.22-j,ft=.94,wt=it-ft-.22;for(const Et of[.06,.4]){const Kt=gt.placeOnFacade(Et,j,1.56);v(Kt,.44,ft,.44,x,0,ft*.5,0,!0,!0),v(Kt,.5,.08,.5,x,0,ft-.04,0,!0),v(Kt,.38,.08,.38,n.c15ColumnWhite,0,ft+.04,0,!0);const ie=new O(new ne(.145,.165,wt,16),n.c15ColumnWhite);ie.position.y=ft+.08+wt*.5,ie.castShadow=!0,ie.receiveShadow=!0,Kt.add(ie),v(Kt,.36,.08,.36,n.c15ColumnWhite,0,ft+.08+wt+.04,0,!0),v(Kt,.42,.09,.42,n.c15ColumnWhite,0,ft+.08+wt+.11,0,!0),P.add(Kt)}const pt=E*.94,Yt=1.72,Nt=gt.placeOnFacade(.48,ct-.12,Yt*.5);v(Nt,pt,.24,Yt,x,0,0,0,!0,!0),v(Nt,pt-.08,.05,Yt-.08,n.c15ColumnWhite,0,-.13,0);const Xt=.98,te=.12+Xt,Mt=.2,It=Yt*.5-.06;v(Nt,pt-.04,.042,.042,n.iron,0,te,It),v(Nt,pt-.04,.032,.032,n.iron,0,Mt,It),v(Nt,pt-.04,.025,.025,n.iron,0,te-.14,It);const Ut=42;for(let Et=0;Et<Ut;Et++){const Kt=(Et/(Ut-1)-.5)*(pt-.12);v(Nt,.022,Xt,.022,n.iron,Kt,.12+Xt*.5,It)}for(const Et of[-(pt*.5-.04),pt*.5-.04]){v(Nt,.04,.042,Yt-.08,n.iron,Et,te,0),v(Nt,.032,.032,Yt-.08,n.iron,Et,Mt,0);for(let Kt=0;Kt<7;Kt++){const ie=(Kt/6-.5)*(Yt-.14);v(Nt,.022,Xt,.022,n.iron,Et,.12+Xt*.5,ie)}}P.add(Nt);const qt=gt.placeOnFacade(.18,j+1.58,.02);ko(qt,.94,1.66,0,p,!0),cr(qt,-.22,-.82,.16,.52,p),P.add(qt);const Ft=1.22,lt=1.82,Rt=gt.placeOnFacade(.46,j,.02),zt=new yn;zt.moveTo(-Ft*.5,0),zt.lineTo(-Ft*.5,lt),zt.absarc(0,lt,Ft*.5,Math.PI,0,!0),zt.lineTo(Ft*.5,0),zt.closePath();const G=new O(new zn(zt,{depth:.06,bevelEnabled:!1,curveSegments:16}),n.c15PaleDoor);G.position.z=.01,Rt.add(G);const ot=new yn;ot.moveTo(-Ft*.44,lt+.04),ot.absarc(0,lt+.04,Ft*.44,Math.PI,0,!0),ot.closePath();const q=new O(new hi(ot,14),n.darkGlass);q.position.z=.075,Rt.add(q),v(Rt,Ft+.3,.09,.24,n.lintelStone,0,.04,.1,!0),P.add(Rt);const rt=gt.placeOnFacade(.56,j+1.48,.04);v(rt,.24,.32,.12,n.iron,0,0,.05,!0),v(rt,.28,.18,.03,n.c15NumberPlaque,0,.42,.01),P.add(rt);const et=gt.placeOnFacade(.72,j+1.58,.02);ko(et,1.04,1.72,0,p,!0),cr(et,.2,-.84,.16,.54,p),P.add(et);const xt=gt.placeOnFacade(.91,j+2.22,.04);v(xt,.68,.34,.04,n.c15NamePlaque,0,0,.015),P.add(xt);const At=[{s:.19,w:1.06,h:2.16,blind:.58},{s:.45,w:1.1,h:2.16,blind:.45},{s:.75,w:1.28,h:2.22,blind:.72}];for(const Et of At){const Kt=gt.placeOnFacade(Et.s,ct+Et.h*.5,.02);ko(Kt,Et.w,Et.h,Et.blind,p,!1),P.add(Kt)}const $t=r.get(`${d.id}_e4`).decGroup,Jt=Pn(D,H,V,N,e),fe=14.08,Vt=15.22,de=Math.min(e(D[0],D[1]),e(H[0],H[1]))-.6,Se=Jt.placeOnFacade(.5,(fe+de)*.5,.065);v(Se,b+.12,fe-de,.13,y,0,0,0,!1,!0),$t.add(Se);const he=Jt.placeOnFacade(.5,(Vt+fe)*.5,.035);v(he,b+.08,Vt-fe,.07,x,0,0,0,!1,!0),v(he,b+.1,.06,.095,x,0,(Vt-fe)*.5+.02,.01),$t.add(he);for(const Et of[.25,.75]){const Kt=Jt.placeOnFacade(Et,16.35,.02);ko(Kt,.84,1.66,0,p,!1),$t.add(Kt);const ie=Jt.placeOnFacade(Et,18.72,.02);ko(ie,1.04,2.02,.35,p,!1),v(ie,1.26,.15,.36,x,0,-1.06,.18,!0);const Ae=.96,ke=-.98,Fe=.32;v(ie,1.2,.038,.038,n.iron,0,ke+Ae,Fe),v(ie,1.2,.03,.03,n.iron,0,ke+.08,Fe);for(let I=0;I<9;I++){const Q=(I/8-.5)*1.1;if(v(ie,.022,Ae,.022,n.iron,Q,ke+Ae*.5,Fe),I%2===1&&I<8){const at=new O(new _i(.065,.011,6,10),n.iron);at.position.set(Q,ke+Ae*.5,Fe),ie.add(at)}}for(const I of[-.58,.58])v(ie,.03,.036,.32,n.iron,I,ke+Ae,.16),v(ie,.028,.028,.32,n.iron,I,ke+.08,.16);$t.add(ie)}const se=Jt.placeOnFacade(.5,17.55,.02),be=.66,Ce=.88,Wt=new yn;Wt.moveTo(-be*.5,-Ce*.5),Wt.lineTo(-be*.5,Ce*.5),Wt.absarc(0,Ce*.5,be*.5,Math.PI,0,!0),Wt.lineTo(be*.5,-Ce*.5),Wt.closePath();const _e=new O(new zn(Wt,{depth:.06,bevelEnabled:!1,curveSegments:14}),n.darkGlass);_e.position.z=.02,se.add(_e),v(se,.86,.24,.3,x,0,-Ce*.5-.14,.14,!0),v(se,.92,.06,.34,x,0,-Ce*.5-.04,.15,!0),$t.add(se);const Me=Jt.placeOnFacade(.5,19.65,.02);ko(Me,.66,.86,.25,p,!1),v(Me,.84,.22,.28,x,0,-.54,.13,!0),v(Me,.9,.06,.32,x,0,-.44,.14,!0),$t.add(Me);const Pe=Jt.placeOnFacade(.025,nt-2.3,.04);l.push(t0(Pe,-1,.62,p)),$t.add(Pe);const Je=Jt.placeOnFacade(.97,nt-2.5,.04);l.push(t0(Je,1,.58,p)),$t.add(Je);for(const Et of[u,c,f,g].filter(Boolean)){const Kt=Et.exterior;if(!Kt||Kt.length<3)continue;const ie=Kt.map(([Q,at])=>e(Q,at)),Ae=Math.min(...ie),ke=Math.max(...ie),Fe=Ae-3.6,I=ke+.4+Math.max(1,Et.floors)*2.8;I>h&&(h=I),Qn(s,t.id,Et);for(let Q=0;Q<Kt.length;Q++){const at=Kt[Q],Y=Kt[(Q+1)%Kt.length],U=Math.hypot(Y[0]-at[0],Y[1]-at[1]);if(U<.05)continue;const $=`${Et.id}_e${Q}`,tt=(Y[1]-at[1])/U,dt=-(Y[0]-at[0])/U,mt=(at[0]+Y[0])*.5,Ht=(at[1]+Y[1])*.5,Lt=e(mt,Ht),Dt=Tn(at,Y,Fe,I,3.5,!1),Zt=new O(Dt,y);Zt.castShadow=!0,Zt.receiveShadow=!0,Zt.userData={buildingId:t.id,wallKey:$,isMainFacade:!1},i.add(Zt),o.push(Zt);const Te=Tn(at,Y,Lt-.15,I,3.5,!0),ye=new O(Te,new vt({visible:!1}));ye.position.set(tt*.035,0,dt*.035),ye.visible=!1,ye.userData={buildingId:t.id,wallKey:$,isPhotoOverlay:!0},i.add(ye);const Re=new me;if(Re.userData={buildingId:t.id,wallKey:$,isFacadeDetail:!0,isMainDetail:!1},Et===c&&U>=3.8){const Ee=(e(at[0],at[1])+e(Y[0],Y[1]))*.5;Og(Re,at,Y,Ee,I,Et.floors,p)}if(Et===g&&Q===2){const Ee=Pn(at,Y,tt,dt,e),oe=Ee.groundAtS(.5),Ke=Ee.placeOnFacade(.5,oe,.03);v(Ke,2.55,.24,.16,n.darkTimber,0,2.85,.05,!0),v(Ke,2.25,2.85,.09,n.belfryDark,0,1.35,.03),Re.add(Ke)}i.add(Re),r.set($,{wallKey:$,label:li(tt,dt,U),mesh:Zt,overlayMesh:ye,decGroup:Re,width:U,height:I-(Lt-.15),midX:mt,midZ:Ht,midGroundY:Lt,nx:tt,nz:dt,hasPhoto:!1,photoDataUrl:null})}if(Et===c||Et===g){const Q=Et===c?[Kt[3],Kt[4]]:[Kt[1],Kt[2]],at=Q[1][0]-Q[0][0],Y=Q[1][1]-Q[0][1],U=Math.hypot(at,Y)||1,$=at/U,tt=Y/U,dt=-tt,mt=$;let Ht=1/0,Lt=-1/0,Dt=1/0,Zt=-1/0;for(const[ye,Re]of Kt){const Ee=ye*$+Re*tt,oe=ye*dt+Re*mt;Ee<Ht&&(Ht=Ee),Ee>Lt&&(Lt=Ee),oe<Dt&&(Dt=oe),oe>Zt&&(Zt=oe)}const Te={cx:(Ht+Lt)*.5*$+(Dt+Zt)*.5*dt,cz:(Ht+Lt)*.5*tt+(Dt+Zt)*.5*mt,ux:$,uz:tt,vx:dt,vz:mt,lenU:Lt-Ht,lenV:Zt-Dt};Ri(i,Te,I,.44,A,y,n,-1,!1)}else Cs(i,Kt,I,A,3.2)}return{walls:r,mainFacade:a,buildingMaxY:Math.max(h,nt+3.4),lanternRefs:l,customFocus:{x:-36.5,z:11.5,lookX:-50.5,lookZ:22,pitch:.14},customStyleLabel:"Arquitectura real modelada en 3D (Casa Tomás: porche con columnas, balcón corrido y cubierta a 4 aguas)"}}const Z0={"C-01":ug,"C-02":xg,"C-03":Mg,"C-06":wg,"C-12":Ag,"C-13":Lg,"C-14":Ng,"C-15":Gg};function Hg(i){return!!(i&&Z0[i.id])}function kg(i,t,e,n,o,s){return Z0[t.id](i,t,e,n,o,s)}function Vg(i){let t=0;for(let e=0;e<i.length;e++){const[n,o]=i[e],[s,r]=i[(e+1)%i.length];t+=n*r-s*o}return Math.abs(t)*.5}function fa(i,t,e){let n=!1;for(let o=0,s=e.length-1;o<e.length;s=o++){const[r,a]=e[o],[l,h]=e[s];a>t!=h>t&&i<(l-r)*(t-a)/(h-a||1e-12)+r&&(n=!n)}return n}function e0(i,t,e,n,o,s){const r=o-e,a=s-n,l=r*r+a*a;if(l<1e-9)return Math.hypot(i-e,t-n);const h=Math.max(0,Math.min(1,((i-e)*r+(t-n)*a)/l));return Math.hypot(i-(e+h*r),t-(n+h*a))}function Wg(i){let t=-1,e=1,n=0;for(let g=0;g<i.length;g++){const[x,p]=i[g],[m,S]=i[(g+1)%i.length],_=m-x,y=S-p,A=Math.hypot(_,y);A>t&&(t=A,e=_/A,n=y/A)}const o=-n,s=e;let r=1/0,a=-1/0,l=1/0,h=-1/0;for(const[g,x]of i){const p=g*e+x*n,m=g*o+x*s;p<r&&(r=p),p>a&&(a=p),m<l&&(l=m),m>h&&(h=m)}const d=a-r,u=h-l,c=(r+a)*.5*e+(l+h)*.5*o,f=(r+a)*.5*n+(l+h)*.5*s;return u>d?{cx:c,cz:f,ux:o,uz:s,vx:-e,vz:-n,lenU:u,lenV:d,area:d*u}:{cx:c,cz:f,ux:e,uz:n,vx:o,vz:s,lenU:d,lenV:u,area:d*u}}function pa(i,t,e,n,o=3.5,s=!1){const[r,a]=i,[l,h]=t,d=Math.hypot(l-r,h-a),u=n-e,c=new cn,f=new Float32Array([r,e,a,r,n,a,l,n,h,r,e,a,l,n,h,l,e,h]),g=s?1:d/o,x=s?1:u/o,p=s?new Float32Array([1,0,1,1,0,1,1,0,0,1,0,0]):new Float32Array([0,0,0,x,g,x,0,0,g,x,g,0]);return c.setAttribute("position",new Be(f,3)),c.setAttribute("uv",new Be(p,2)),c.computeVertexNormals(),c}function n0(i,t,e){let n="Norte";return Math.abs(i)>Math.abs(t)?n=i>0?"Este":"Oeste":n=t<0?"Norte":"Sur",`Cara ${n} · ${e.toFixed(1).replace(".",",")} m`}function Xg(i,t,e,n,o,s,r,a){const h=t.lenU*.5+.42,d=t.lenV*.5+.42,u=Math.min(3.4,Math.max(1.25,t.lenV*.5*n)),c=(st,K,ht)=>[t.cx+st*t.ux+K*t.vx,ht,t.cz+st*t.uz+K*t.vz],f=c(-h,0,e+u),g=c(+h,0,e+u),x=c(-h,-d,e-.16),p=c(+h,-d,e-.16),m=c(-h,+d,e-.16),S=c(+h,+d,e-.16),_=Math.hypot(d,u+.16),y=h*2/3.2,A=_/2.6,w=new cn,E=new Float32Array([...x,...p,...g,...x,...g,...f,...S,...m,...f,...S,...f,...g]),C=new Float32Array([0,0,y,0,y,A,0,0,y,A,0,A,0,0,y,0,y,A,0,0,y,A,0,A]);w.setAttribute("position",new Be(E,3)),w.setAttribute("uv",new Be(C,2)),w.computeVertexNormals();const b=new O(w,o);b.material.side=_n,b.castShadow=!0,b.receiveShadow=!0,i.add(b);const M=new ne(.11,.11,h*2+.12,6);M.rotateZ(Math.PI/2);const T=new O(M,r.darkTimber);T.position.set(t.cx,e+u+.04,t.cz),T.rotation.y=Math.atan2(-t.uz,t.ux),i.add(T);const R=t.lenU*.5-.02,F=t.lenV*.5,D=c(-R,-F,e),H=c(-R,+F,e),V=c(-R,0,e+u),N=c(+R,+F,e),z=c(+R,-F,e),X=c(+R,0,e+u),j=new cn,nt=new Float32Array([...H,...D,...V,...z,...N,...X]),ct=new Float32Array([0,0,F*2/3.5,0,F/3.5,u/3.5,0,0,F*2/3.5,0,F/3.5,u/3.5]);j.setAttribute("position",new Be(nt,3)),j.setAttribute("uv",new Be(ct,2)),j.computeVertexNormals();const J=s.clone();J.side=_n;const k=new O(j,J);if(k.castShadow=!0,k.receiveShadow=!0,i.add(k),a){const st=c(t.lenU*.22,t.lenV*.16,e+u*.65),K=new me;K.position.set(st[0],st[1],st[2]);const ht=new O(new ne(.42,.48,2.25,10),r.lintelStone);ht.position.y=.9,ht.castShadow=!0,K.add(ht);const yt=new O(new Rn(.62,.72,10),o);yt.position.y=2.3,yt.castShadow=!0,K.add(yt);const Pt=new O(new Vn(.11,7,7),r.lintelStone);Pt.position.y=2.7,K.add(Pt),i.add(K)}}function Yg(i,t,e,n,o,s){const r=new yn;t.forEach(([f,g],x)=>{x===0?r.moveTo(f,-g):r.lineTo(f,-g)}),r.closePath();for(const f of e){const g=new vr;f.forEach(([x,p],m)=>{m===0?g.moveTo(x,-p):g.lineTo(x,-p)}),g.closePath(),r.holes.push(g)}const a=new zn(r,{depth:.36,bevelEnabled:!0,bevelThickness:.14,bevelSize:.28,bevelSegments:2});a.rotateX(-Math.PI/2);const l=a.attributes.position,h=a.attributes.uv;for(let f=0;f<l.count;f++)h.setXY(f,l.getX(f)/3.4,l.getZ(f)/3.4);h.needsUpdate=!0;const d=new O(a,o);d.position.y=n-.04,d.castShadow=!0,d.receiveShadow=!0,i.add(d);const u=new zn(r,{depth:.16,bevelEnabled:!0,bevelThickness:.02,bevelSize:.18,bevelSegments:1});u.rotateX(-Math.PI/2);const c=new O(u,s.darkTimber);c.position.y=n-.14,i.add(c)}function $g(i,t,e,n,o,s,r,a,l,h){const[d,u]=t,[c,f]=e,g=c-d,x=f-u,p=Math.hypot(g,x);if(p<3.4)return;const m=x/p,S=-g/p,_=Math.atan2(m,S),y=(E,C,b=.05)=>{const M=d+g*E+m*b,T=u+x*E+S*b,R=new me;return R.position.set(M,C,T),R.rotation.y=_,R};if(r){const E=y(.5,n,.04),C=h?1.85:1.15,b=h?2.75:2.15,M=C+.44,T=new O(new pe(M,b+.18,.24),a.lintelStone);T.position.set(0,(b+.18)*.5-.15,.04),E.add(T);const R=new O(new ne(M*.5,M*.5,.24,14,1,!1,0,Math.PI),a.lintelStone);R.rotation.z=Math.PI/2,R.rotation.x=Math.PI/2,R.position.set(0,b-.02,.04),E.add(R);const F=new O(new pe(C,b-.05,.08),a.oakDoor);F.position.set(0,(b-.05)*.5-.15,.15),E.add(F);const D=new O(new ne(C*.5,C*.5,.08,12,1,!1,0,Math.PI),a.oakDoor);D.rotation.z=Math.PI/2,D.rotation.x=Math.PI/2,D.position.set(0,b-.16,.15),E.add(D),i.add(E)}if(h||s<1)return;const A=Math.max(1,Math.min(4,Math.floor((p-1.4)/3.4))),w=Math.min(s,4);for(let E=1;E<w;E++){const C=n+E*2.85+.55;if(!(C+.85>o))for(let b=0;b<A;b++){const M=(b+1)/(A+1),T=y(M,C,.04),R=.82,F=1.18,D=new O(new pe(R+.24,.12,.24),a.lintelStone);D.position.set(0,-F*.5-.04,.08),T.add(D);const H=new O(new pe(R+.28,.16,.2),a.lintelStone);H.position.set(0,F*.5+.06,.05),T.add(H);const V=new O(new pe(R,F,.06),a.darkGlass);V.position.set(0,0,.03),T.add(V);const N=new O(new pe(.05,F,.09),a.darkTimber);N.position.set(0,0,.05),T.add(N);const z=new O(new pe(R,.05,.09),a.darkTimber);z.position.set(0,.12,.05),T.add(z);const X=.32,j=new O(new pe(X,F-.04,.05),l);j.position.set(-R*.5-X*.5-.02,0,.07),T.add(j);const nt=new O(new pe(X,F-.04,.05),l);if(nt.position.set(R*.5+X*.5+.02,0,.07),T.add(nt),r&&E===1&&b===Math.floor(A/2)){const ct=new O(new pe(1.7,.1,.65),a.lintelStone);ct.position.set(0,-F*.5-.08,.32),T.add(ct);const J=new O(new pe(1.7,.05,.05),a.iron);J.position.set(0,-F*.5+.78,.6),T.add(J);for(let K=-3;K<=3;K++){const ht=new O(new pe(.035,.86,.035),a.iron);ht.position.set(K*.25,-F*.5+.35,.6),T.add(ht)}const k=new O(new pe(.04,.05,.6),a.iron);k.position.set(-.83,-F*.5+.78,.32),T.add(k);const st=k.clone();st.position.x=.83,T.add(st)}i.add(T)}}}function qg(i,t,e,n){const r=t.cx-t.ux*(t.lenU*.42),a=t.cz-t.uz*(t.lenU*.42),l=new me;l.position.set(r,e-2,a),l.rotation.y=Math.atan2(-t.uz,t.ux);const h=n.churchStone.map.clone(),d=n.churchStone.bumpMap.clone();h.repeat.set(1.3,4),d.repeat.set(1.3,4),h.needsUpdate=!0,d.needsUpdate=!0;const u=new vt({map:h,bumpMap:d,bumpScale:.09,roughness:.9}),c=new O(new pe(4.3,13.8+2,4.3),u);c.position.y=(13.8+2)*.5,c.castShadow=!0,c.receiveShadow=!0,l.add(c);const f=new O(new pe(4.3+.32,.28,4.3+.32),n.lintelStone);f.position.y=13.8-1.15,l.add(f);const g=13.8+.25;for(let _=0;_<4;_++){const y=new me;y.rotation.y=_*Math.PI/2;for(const A of[-.82,.82]){const w=new O(new pe(.92,1.55,.14),n.belfryDark);w.position.set(A,g,4.3*.5+.02),y.add(w);const E=new O(new ne(.46,.46,.14,10,1,!1,0,Math.PI),n.belfryDark);E.rotation.z=Math.PI/2,E.rotation.x=Math.PI/2,E.position.set(A,g+.77,4.3*.5+.02),y.add(E)}l.add(y)}const x=ui(n.roofs[0],2,2),p=new O(new Rn(4.3*.79,4.4,4),x);p.rotation.y=Math.PI/4,p.position.y=13.8+2+2.2-.12,p.castShadow=!0,l.add(p);const m=new O(new pe(.11,1.65,.11),n.iron);m.position.y=13.8+2+4.4+.45,l.add(m);const S=new O(new pe(.95,.11,.11),n.iron);S.position.y=13.8+2+4.4+.8,l.add(S),i.add(l)}function Zg(i,t,e,n){const o=new me;o.name="village_buildings",i.add(o);const s=new Map,r=[],a=[],l=[],h=[];for(const d of t.buildings){const u=new me;u.name=`building_${d.id}`,u.userData={buildingId:d.id};let c=null,f=new Map,g=-1/0,x=null,p=null;if(Hg(d)){const w=kg(u,d,e,n,r,a);f=w.walls,c=w.mainFacade,g=w.buildingMaxY,x=w.customStyleLabel,p=w.customFocus||null,w.lanternRef&&h.push(w.lanternRef),w.lanternRefs&&h.push(...w.lanternRefs),w.walkSurfaces&&l.push(...w.walkSurfaces)}else{const w=d.isChurch?n.churchStone:n.stones[d.stoneVariant%n.stones.length],E=n.roofs[d.roofVariant%n.roofs.length],C=n.shutterColors[d.stoneVariant%n.shutterColors.length],b=[...d.parts].sort((M,T)=>{if(d.isChurch)return T.area-M.area;const R=M.floors*100+M.area;return T.floors*100+T.area-R})[0];for(const M of d.parts){const T=M.exterior;if(!T||T.length<3)continue;const R=T.map(([nt,ct])=>e(nt,ct)),F=Math.min(...R),D=Math.max(...R),H=R.reduce((nt,ct)=>nt+ct,0)/R.length,V=F-3.6;let N,z=!0;if(d.isChurch)N=H+6.8;else if(M.floors===0)N=D+1.35,z=!1;else if(d.condition==="declined")N=H+Math.max(2.1,M.floors*2.05),z=!1;else{const nt=d.use==="2_agriculture"||d.use==="3_industrial"?2.65:2.95;N=D+.4+M.floors*nt}N>g&&(g=N),a.push({buildingId:d.id,exterior:T,holes:M.holes||[],minX:Math.min(...T.map(nt=>nt[0])),maxX:Math.max(...T.map(nt=>nt[0])),minZ:Math.min(...T.map(nt=>nt[1])),maxZ:Math.max(...T.map(nt=>nt[1]))});let X=-1;if(M===b&&M.floors>=1&&d.condition!=="declined"){if(d.entrance){let nt=1/0;for(let ct=0;ct<T.length;ct++){const J=T[ct],k=T[(ct+1)%T.length];if(Math.hypot(k[0]-J[0],k[1]-J[1])<2.2)continue;const K=e0(d.entrance[0],d.entrance[1],J[0],J[1],k[0],k[1]);K<nt&&(nt=K,X=ct)}}if(X===-1){let nt=-1;for(let ct=0;ct<T.length;ct++){const J=T[ct],k=T[(ct+1)%T.length],st=Math.hypot(k[0]-J[0],k[1]-J[1]);st>nt&&(nt=st,X=ct)}}}const j=new vt({map:w.map,bumpMap:w.bumpMap,bumpScale:.08,roughness:.92,metalness:.02});for(let nt=0;nt<T.length;nt++){const ct=T[nt],J=T[(nt+1)%T.length],k=Math.hypot(J[0]-ct[0],J[1]-ct[1]);if(k<.05)continue;const st=nt===X,K=`${M.id}_e${nt}`,ht=(J[1]-ct[1])/k,yt=-(J[0]-ct[0])/k,Pt=(ct[0]+J[0])*.5,bt=(ct[1]+J[1])*.5,St=e(Pt,bt),ut=pa(ct,J,V,N,3.5,!1),W=new O(ut,j);W.castShadow=!0,W.receiveShadow=!0,W.userData={buildingId:d.id,wallKey:K,isMainFacade:st},u.add(W),r.push(W);const P=pa(ct,J,St-.15,N,3.5,!0),gt=new O(P,new vt({visible:!1}));gt.position.set(ht*.035,0,yt*.035),gt.visible=!1,gt.userData={buildingId:d.id,wallKey:K,isPhotoOverlay:!0},u.add(gt);const _t=new me;if(_t.userData={buildingId:d.id,wallKey:K,isFacadeDetail:!0,isMainDetail:st},M.floors>=1&&d.condition!=="declined"&&k>=3.4){const Tt=(e(ct[0],ct[1])+e(J[0],J[1]))*.5;$g(_t,ct,J,Tt,N,M.floors,st,n,C,d.isChurch)}u.add(_t);const Ot={wallKey:K,label:st?`Fachada principal · ${n0(ht,yt,k)}`:n0(ht,yt,k),mesh:W,overlayMesh:gt,decGroup:_t,width:k,height:N-(St-.15),midX:Pt,midZ:bt,midGroundY:St,nx:ht,nz:yt,hasPhoto:!1,photoDataUrl:null};f.set(K,Ot),st&&(c=Ot)}for(const nt of M.holes||[])for(let ct=0;ct<nt.length;ct++){const J=nt[ct],k=nt[(ct+1)%nt.length];if(Math.hypot(k[0]-J[0],k[1]-J[1])<.05)continue;const st=pa(J,k,V,N,3.5,!1),K=new O(st,j);K.castShadow=!0,K.receiveShadow=!0,K.userData={buildingId:d.id},u.add(K),r.push(K)}if(z){const nt=Wg(T),ct=Vg(T),J=nt.area>0?ct/nt.area:0,k=ui(E,1,1);if((!M.holes||M.holes.length===0)&&J>.72){const st=d.isChurch?.62:.44,K=!d.isChurch&&M===b&&d.use==="1_residential";Xg(u,nt,N,st,k,j,n,K)}else Yg(u,T,M.holes||[],N,k,n);d.isChurch&&M===b&&qg(u,nt,H,n)}else{const nt=new yn;T.forEach(([k,st],K)=>{K===0?nt.moveTo(k,-st):nt.lineTo(k,-st)}),nt.closePath();const ct=new hi(nt);ct.rotateX(-Math.PI/2);const J=new O(ct,n.lintelStone);J.position.y=N+.02,J.receiveShadow=!0,u.add(J)}}}const m=new oo().setFromObject(u),S=new Z,_=new Z;m.getSize(S),m.getCenter(_);const y=new Pu(new pe(S.x+.65,S.y+.65,S.z+.65)),A=new gu(y,n.highlightLineMat);A.position.copy(_),A.visible=!1,i.add(A),o.add(u),s.set(d.id,{data:d,group:u,highlightMesh:A,walls:f,mainFacade:c,customStyleLabel:x,customFocus:p,centerX:_.x,centerZ:_.z,topY:g})}return{buildingsGroup:o,buildingsMap:s,clickableMeshes:r,collisionPolys:a,getSurfaceElevation(d,u,c=null){const f=e(d,u);if(c===null||l.length===0)return f;let g=f;for(const x of l){if(d<x.minX||d>x.maxX||u<x.minZ||u>x.maxZ||!fa(d,u,x.ring))continue;const p=x.heightAt(d,u);p<=c+.78&&p>g&&(g=p)}return g},setLanternGlow(d){for(const u of h)u.glassMat.emissiveIntensity=.18+d*2.4,u.light.intensity=d*12},isBlocked(d,u,c=.65){for(const f of a)if(!(d<f.minX-c||d>f.maxX+c||u<f.minZ-c||u>f.maxZ+c)){if(fa(d,u,f.exterior)){let g=!1;for(const x of f.holes)if(fa(d,u,x)){g=!0;break}if(!g)return!0}for(let g=0;g<f.exterior.length;g++){const x=f.exterior[g],p=f.exterior[(g+1)%f.exterior.length];if(e0(d,u,x[0],x[1],p[0],p[1])<c)return!0}}return!1}}}function i0(i){let t=0;for(const r of i){const a=r.index?r.toNonIndexed():r;t+=a.attributes.position.count}const e=new Float32Array(t*3),n=new Float32Array(t*3);let o=0;for(const r of i){const a=r.index?r.toNonIndexed():r;a.attributes.normal||a.computeVertexNormals();const l=a.attributes.position.array,h=a.attributes.normal.array;e.set(l,o),n.set(h,o),o+=l.length}const s=new cn;return s.setAttribute("position",new Be(e,3)),s.setAttribute("normal",new Be(n,3)),s}function Jg(i,t,e,n){const o=new me;o.name="vegetation_and_props",i.add(o);const s=(t.trees||[]).filter(p=>Math.hypot(p.x-71.5,p.z-3.5)>=10.5),r=s.filter(p=>p.t===0),a=s.filter(p=>p.t!==0);if(r.length>0){const p=new ne(.16,.34,4.2,6);p.translate(0,2.1,0);const m=new vt({color:6045228,roughness:.95}),S=new Rn(2.3,3.6,7);S.translate(0,4.2,0);const _=new Rn(1.85,3.3,7);_.translate(0,6.2,0);const y=new Rn(1.25,2.8,7);y.translate(0,8,0);const A=i0([S,_,y]),w=new vt({color:3099442,roughness:.9,flatShading:!0}),E=new Wo(p,m,r.length),C=new Wo(A,w,r.length);E.castShadow=!1,C.castShadow=!0,C.receiveShadow=!0;const b=new Bn,M=new an;r.forEach((T,R)=>{const F=e(T.x,T.z)-.35;b.position.set(T.x,F,T.z),b.rotation.set(0,T.r||0,0),b.scale.set(T.s*.95,T.s*1.12,T.s*.95),b.updateMatrix(),E.setMatrixAt(R,b.matrix),C.setMatrixAt(R,b.matrix);const D=.85+R*37%100/300;M.setRGB(.18*D,.3*D,.19*D),C.setColorAt(R,M)}),E.instanceMatrix.needsUpdate=!0,C.instanceMatrix.needsUpdate=!0,C.instanceColor&&(C.instanceColor.needsUpdate=!0),o.add(E),o.add(C)}if(a.length>0){const p=new ne(.18,.32,3,6);p.translate(0,1.5,0);const m=new vt({color:5193262,roughness:.96}),S=new eo(2.2,0);S.translate(0,4.2,0);const _=new eo(1.55,0);_.translate(1.1,3.8,.4);const y=new eo(1.45,0);y.translate(-1,3.7,-.5);const A=i0([S,_,y]),w=new vt({color:16777215,roughness:.92,flatShading:!0}),E=new Wo(p,m,a.length),C=new Wo(A,w,a.length);C.castShadow=!0,C.receiveShadow=!0;const b=new Bn,M=new an;a.forEach((T,R)=>{const F=e(T.x,T.z)-.35;b.position.set(T.x,F,T.z),b.rotation.set(0,T.r||0,0),b.scale.set(T.s*.92,T.s*.88,T.s*.92),b.updateMatrix(),E.setMatrixAt(R,b.matrix),C.setMatrixAt(R,b.matrix);const D=R*53%100/100;M.setRGB(.27+D*.14,.38+D*.1,.18+D*.04),C.setColorAt(R,M)}),E.instanceMatrix.needsUpdate=!0,C.instanceMatrix.needsUpdate=!0,C.instanceColor&&(C.instanceColor.needsUpdate=!0),o.add(E),o.add(C)}const l=new vt({color:2369064,roughness:.55,metalness:.7}),h=new vt({color:16770224,emissive:16757575,emissiveIntensity:.15,roughness:.3}),d=[],u=[[-25,22],[2,2],[12,-14],[20,-34],[18,-56],[8,-76],[-16,40]],c=[];for(const[p,m]of u){let S=p,_=m;if(n(S,_,1.3)){let M=!1;for(let T=2;T<=12&&!M;T+=2)for(let R=0;R<8;R++){const F=R/8*Math.PI*2,D=p+Math.cos(F)*T,H=m+Math.sin(F)*T;if(!n(D,H,1.3)){S=D,_=H,M=!0;break}}if(!M)continue}const y=e(S,_),A=new me;A.position.set(S,y,_);const w=new O(new ne(.055,.085,3.6,8),l);w.position.y=1.8,w.castShadow=!0,A.add(w);const E=new O(new pe(.55,.06,.06),l);E.position.set(.25,3.55,0),A.add(E);const C=new O(new Rn(.24,.18,4),l);C.rotation.y=Math.PI/4,C.position.set(.48,3.5,0),A.add(C);const b=new O(new pe(.22,.28,.22),h);if(b.position.set(.48,3.28,0),A.add(b),c.length<4){const M=new bi(16758880,0,22,1.6);M.position.set(.48,3.25,0),A.add(M),d.push(M)}o.add(A),c.push([S,_])}const f=t.spawn,g=[[3,-4.5],[-3.2,-4],[3.8,3],[-3.8,3]];let x=null;for(const[p,m]of g){const S=f.x+p,_=f.z+m;if(!n(S,_,1.2)){x=[S,_];break}}if(x){const[p,m]=x,S=e(p,m),_=new me;_.position.set(p,S,m),_.rotation.y=f.yaw+Math.PI*.12;const y=new vt({color:4928804,roughness:.9}),A=new O(new ne(.06,.075,2,8),y);A.position.y=1,A.castShadow=!0,_.add(A);const w=document.createElement("canvas");w.width=512,w.height=192;const E=w.getContext("2d");E.fillStyle="#3d2c1e",E.fillRect(0,0,w.width,w.height),E.strokeStyle="#c8a97a",E.lineWidth=8,E.strokeRect(12,12,w.width-24,w.height-24),E.fillStyle="#f5ebd6",E.font="bold 46px Georgia, serif",E.textAlign="center",E.fillText("LIGÜERRE DE ARA",256,88),E.fillStyle="#d9b578",E.font="600 26px system-ui, sans-serif",E.fillText("FISCAL · SOBRARBE · 723 m",256,138);const C=new re(w);C.colorSpace=rn;const b=new vt({map:C,roughness:.78}),M=new O(new pe(1.55,.58,.08),y);M.position.y=1.75,M.castShadow=!0,_.add(M);const T=new O(new qn(1.5,.54),b);T.position.set(0,1.75,.045),_.add(T);const R=new O(new qn(1.5,.54),b);R.position.set(0,1.75,-.045),R.rotation.y=Math.PI,_.add(R),o.add(_)}return{setLanternGlow(p){h.emissiveIntensity=.15+p*2.2;for(const m of d)m.intensity=p*14}}}const Vo=1.68,ma=1.5,ga=4.4,o0=2.2,Kg=9.5,xa=-.2,s0=.42,r0=18,a0=.65,jg=.85,Qg=6.95,c0=21,t2=.12;function e2(i,t,e,n,o,s,r={}){const a=r.character||null,l=r.onModeChange||null,h=o.x,d=o.z,u=e(h,d),c={mode:"third",lastWalkMode:"third",pos:new Z(h,u+Vo,d),currentGroundY:u,groundPos:{x:h,z:d},footY:u,velY:0,isGrounded:!0,jumpOffset:0,jumpBuffer:0,landImpact:0,yaw:o.yaw||0,charYaw:o.yaw||0,pitch:xa,cameraDist:ga,currentCamDist:ga,camPos:new Z,bobPhase:0,pointerLocked:!1,dragging:!1,dragMoved:0,lastX:0,lastY:0,keys:new Set,transition:null};i.rotation.order="YXZ";const f=new Z(0,1,0),g={pos:new Z,safeDist:ga};function x(J,k=c.mode){return k==="third"?Math.max(-1.15,Math.min(.55,J)):Math.max(-1.42,Math.min(1.42,J))}function p(J){return J==="walk"?c.lastWalkMode||"third":J==="third"||J==="first"||J==="drone"?J:c.lastWalkMode||"third"}function m(J,k){let st=(k-J+Math.PI)%(Math.PI*2)-Math.PI;return st<-Math.PI&&(st+=Math.PI*2),st}function S(J,k,st,K=null){const yt=e(J-.35,k,K),Pt=e(J+.35,k,K),bt=e(J,k-.35,K),St=e(J,k+.35,K);return st.set(yt-Pt,2*.35,bt-St).normalize()}function _(J,k){const st=Math.cos(k);return{x:-Math.sin(J)*st,y:Math.sin(k),z:-Math.cos(J)*st}}function y(J,k,st,K,ht,yt){const Pt=_(K,ht);let bt=0;for(let St=1;St<=r0;St++){const ut=.08+.92*St/r0,W=yt*ut,P=J-Pt.x*W,gt=k-Pt.y*W,_t=st-Pt.z*W;if(n(P,_t,s0)||gt<e(P,_t,null)+s0)return Math.max(a0,bt||a0);bt=W}return yt}function A(J,k,st,K,ht,yt,Pt=null){const St=e(J,k,Pt)+ma,ut=y(J,St,k,st,K,ht),W=_(st,K),P=J-W.x*ut,gt=k-W.z*ut,_t=Math.max(St-W.y*ut,e(P,gt,null)+.35);return yt.pos.set(P,_t,gt),yt.safeDist=ut,yt}function w(J,k,st=.85){let K=Math.max(-460,Math.min(460,J)),ht=Math.max(-460,Math.min(460,k));if(!n(K,ht,st))return{x:K,z:ht};for(let yt=2;yt<=24;yt+=2)for(let Pt=0;Pt<12;Pt++){const bt=Pt/12*Math.PI*2,St=Math.max(-460,Math.min(460,K+Math.cos(bt)*yt)),ut=Math.max(-460,Math.min(460,ht+Math.sin(bt)*yt));if(!n(St,ut,st))return{x:St,z:ut}}return{x:o.x,z:o.z}}function E(){const J=document.getElementById("crosshair");J&&J.classList.toggle("hidden",!(c.pointerLocked&&c.mode==="first"))}function C(J){c.footY=J,c.velY=0,c.isGrounded=!0,c.jumpOffset=0,c.jumpBuffer=0,c.landImpact=0}function b(){(c.mode==="third"||c.mode==="first")&&(c.jumpBuffer=t2)}function M(J,k,st){if(!a)return;const K=c.mode==="drone",ht=K?c.groundPos.x:c.pos.x,yt=K?c.groundPos.z:c.pos.z,Pt=K?null:c.currentGroundY,bt=K?e(ht,yt,null):c.currentGroundY;S(ht,yt,f,Pt),a.setPose(ht,bt,yt,c.charYaw,f),a.update(J,{speed:k,maxWalkSpeed:5.6,isSprinting:st,jumpOffset:K?0:c.jumpOffset,jumpVel:K?0:c.velY,isGrounded:K?!0:c.isGrounded,landImpact:K?0:c.landImpact});const St=c.mode==="first"||c.mode==="third"&&c.currentCamDist<jg;a.setVisible(!St)}function T(J){const k=p(J);if(c.mode===k)return;const st=c.mode;if(c.mode=k,(k==="third"||k==="first")&&(c.lastWalkMode=k),c.transition=null,E(),k==="drone"){const K=st==="drone"?c.groundPos.x:c.pos.x,ht=st==="drone"?c.groundPos.z:c.pos.z;c.groundPos.x=K,c.groundPos.z=ht,C(e(K,ht,null));const yt=new Z(K-45,Math.max(e(K,ht,null)+58,75),ht+65),Pt=0,bt=-10,St=Pt-yt.x,ut=bt-yt.z,W=Math.atan2(-St,-ut),P=Math.hypot(St,ut),gt=e(Pt,bt,null)-yt.y,_t=x(Math.atan2(gt,P),"drone");c.transition={kind:"drone",fromPos:i.position.clone(),toPos:yt,fromYaw:c.yaw,toYaw:W,fromPitch:c.pitch,toPitch:_t,t:0,dur:.9};return}if(st==="drone"){const K=Math.max(-440,Math.min(440,c.pos.x)),ht=Math.max(-440,Math.min(440,c.pos.z)),yt=w(K,ht,.9),Pt=e(yt.x,yt.z,null);c.currentGroundY=Pt;const bt=k==="third"?xa:-.02;c.groundPos.x=yt.x,c.groundPos.z=yt.z,C(Pt),c.charYaw=c.yaw;const St=new Z(yt.x,Pt+Vo,yt.z),ut=k==="third"?A(yt.x,yt.z,c.yaw,bt,c.cameraDist,g,Pt).pos.clone():St.clone();c.pos.copy(St),c.currentCamDist=k==="third"?g.safeDist:0,c.transition={kind:"cam-to-ground",fromPos:i.position.clone(),toPos:ut,fromYaw:c.yaw,toYaw:c.yaw,fromPitch:c.pitch,toPitch:bt,t:0,dur:.75};return}if(k==="third"){c.charYaw=c.yaw;const K=c.pitch>-.08&&c.pitch<.14?xa:x(c.pitch,"third");Math.abs(K-c.pitch)>.01&&(c.transition={kind:"pitch",fromPitch:c.pitch,toPitch:K,t:0,dur:.3})}else{const K=Math.max(-.5,x(c.pitch,"first"));Math.abs(K-c.pitch)>.01&&(c.transition={kind:"pitch",fromPitch:c.pitch,toPitch:K,t:0,dur:.25})}}function R(J,k,st=null,K=null,ht=!1){const yt=c.mode;ht&&c.mode==="drone"&&(c.mode=c.lastWalkMode||"third",E(),l&&l(c.mode,!1));const Pt=Math.max(-460,Math.min(460,J)),bt=Math.max(-460,Math.min(460,k)),St=c.mode==="drone"?{x:Pt,z:bt}:w(Pt,bt,.85),ut=e(St.x,St.z,null);c.mode!=="drone"&&(c.currentGroundY=ut);const W=st!==null?st:c.yaw;let P=c.pitch;if(K!==null&&(P=c.mode==="third"?Math.max(-.65,Math.min(.25,K-.14)):K),P=x(P,c.mode),c.mode==="drone"){const Ot=Math.max(ut+28,c.pos.y);c.transition={kind:"drone",fromPos:i.position.clone(),toPos:new Z(St.x,Ot,St.z),fromYaw:c.yaw,toYaw:W,fromPitch:c.pitch,toPitch:P,t:0,dur:.6};return}c.groundPos.x=St.x,c.groundPos.z=St.z,C(ut);const gt=c.charYaw;st!==null&&yt==="drone"&&(c.charYaw=W);const _t=new Z(St.x,ut+Vo,St.z);if(yt==="drone"){const Ot=c.mode==="third"?A(St.x,St.z,W,P,c.cameraDist,g,ut).pos.clone():_t.clone();c.pos.copy(_t),c.currentCamDist=c.mode==="third"?g.safeDist:0,c.transition={kind:"cam-to-ground",fromPos:i.position.clone(),toPos:Ot,fromYaw:c.yaw,toYaw:W,fromPitch:c.pitch,toPitch:P,t:0,dur:.65};return}c.transition={kind:"player",fromPos:c.pos.clone(),toPos:_t,fromYaw:c.yaw,toYaw:W,fromCharYaw:gt,toCharYaw:W,fromPitch:c.pitch,toPitch:P,t:0,dur:.6}}function F(){if(t.requestPointerLock)try{t.requestPointerLock()}catch{}}const D=J=>{if(J.target&&(J.target.tagName==="INPUT"||J.target.tagName==="TEXTAREA"))return;if(J.code==="Space"){J.preventDefault(),J.target&&J.target.tagName==="BUTTON"&&J.target.blur(),J.repeat||b(),c.keys.add(J.code);return}if((J.code==="KeyV"||!J.ctrlKey&&!J.metaKey&&!J.altKey&&J.key&&J.key.toLowerCase()==="v")&&!J.repeat){c.mode==="drone"?T("third"):T(c.mode==="third"?"first":"third"),l&&l(c.mode,!0);return}["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(J.code)&&J.preventDefault(),c.keys.add(J.code)},H=J=>c.keys.delete(J.code);window.addEventListener("keydown",D),window.addEventListener("keyup",H),window.addEventListener("blur",()=>{c.keys.clear(),c.jumpBuffer=0});const V=()=>{c.pointerLocked=document.pointerLockElement===t,document.body.classList.toggle("pointer-locked",c.pointerLocked),E()};document.addEventListener("pointerlockchange",V);const N=J=>{J.button!==0&&J.pointerType==="mouse"||(c.dragging=!0,c.dragMoved=0,c.lastX=J.clientX,c.lastY=J.clientY)},z=J=>{if(c.pointerLocked){c.yaw-=J.movementX*.0024,c.pitch=x(c.pitch-J.movementY*.0024),c.transition=null;return}if(!c.dragging)return;const k=J.clientX-c.lastX,st=J.clientY-c.lastY;c.lastX=J.clientX,c.lastY=J.clientY,c.dragMoved+=Math.hypot(k,st),c.dragMoved>3&&(c.yaw-=k*.0042,c.pitch=x(c.pitch-st*.0042),c.transition=null)},X=J=>{const k=c.dragging&&c.dragMoved<6;c.dragging=!1,k&&s&&s(J.clientX,J.clientY)};t.addEventListener("pointerdown",N),window.addEventListener("pointermove",z),window.addEventListener("pointerup",X),t.addEventListener("dblclick",()=>F());const j=J=>{if(c.mode==="third"){J.preventDefault(),c.cameraDist=Math.max(o0,Math.min(Kg,c.cameraDist+Math.sign(J.deltaY)*.55));return}if(c.mode!=="drone")return;J.preventDefault();const k=new Z(-Math.sin(c.yaw),0,-Math.cos(c.yaw)),st=-Math.sign(J.deltaY)*10;c.pos.addScaledVector(k,st*.6),c.pos.y=Math.max(e(c.pos.x,c.pos.z,null)+4,Math.min(900,c.pos.y+Math.sign(J.deltaY)*4))};t.addEventListener("wheel",j,{passive:!1});function nt(J){const k=Math.max(0,Math.min(.05,J)),st=c.pos.x,K=c.pos.z;let ht=null;if(c.transition){c.transition.t+=k;const Tt=Math.min(1,c.transition.t/c.transition.dur),Gt=1-Math.pow(1-Tt,3);c.transition.kind==="pitch"?c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*Gt:c.transition.kind==="cam-to-ground"?(ht=c.camPos.lerpVectors(c.transition.fromPos,c.transition.toPos,Gt),c.yaw=c.transition.fromYaw+m(c.transition.fromYaw,c.transition.toYaw)*Gt,c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*Gt):(c.pos.lerpVectors(c.transition.fromPos,c.transition.toPos,Gt),c.yaw=c.transition.fromYaw+m(c.transition.fromYaw,c.transition.toYaw)*Gt,c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*Gt,c.transition.kind==="player"&&c.transition.fromCharYaw!==void 0&&(c.charYaw=c.transition.fromCharYaw+m(c.transition.fromCharYaw,c.transition.toCharYaw)*Gt)),Tt>=1&&(c.transition=null)}const yt=(c.keys.has("KeyW")||c.keys.has("ArrowUp")?1:0)-(c.keys.has("KeyS")||c.keys.has("ArrowDown")?1:0),Pt=(c.keys.has("KeyD")||c.keys.has("ArrowRight")?1:0)-(c.keys.has("KeyA")||c.keys.has("ArrowLeft")?1:0),bt=c.keys.has("ShiftLeft")||c.keys.has("ShiftRight"),St=-Math.sin(c.yaw),ut=-Math.cos(c.yaw),W=Math.cos(c.yaw),P=-Math.sin(c.yaw),gt=c.mode==="third"||c.mode==="first",_t=yt!==0||Pt!==0;if(_t){c.transition=null,ht=null;const Tt=Math.hypot(yt,Pt)||1,Gt=(St*yt+W*Pt)/Tt,Bt=(ut*yt+P*Pt)/Tt,B=gt?bt?12.5:5.6:bt?95:38,L=Gt*B*k,it=Bt*B*k;if(gt){const ft=Math.max(-465,Math.min(465,c.pos.x+L)),wt=Math.max(-465,Math.min(465,c.pos.z+it));if(n(ft,wt,.7)?n(ft,c.pos.z,.7)?n(c.pos.x,wt,.7)||(c.pos.z=wt):c.pos.x=ft:(c.pos.x=ft,c.pos.z=wt),c.groundPos.x=c.pos.x,c.groundPos.z=c.pos.z,c.isGrounded&&(c.bobPhase+=k*(bt?12:7.5)),c.mode==="third"){const pt=Math.atan2(-Gt,-Bt),Yt=1-Math.exp(-12*k);c.charYaw+=m(c.charYaw,pt)*Yt}else c.charYaw=c.yaw}else c.pos.x=Math.max(-3200,Math.min(3200,c.pos.x+L)),c.pos.z=Math.max(-3200,Math.min(3200,c.pos.z+it))}let Ot=0;if(gt){const Tt=Math.max(c.currentGroundY,c.footY),Gt=e(c.pos.x,c.pos.z,Tt);if(c.currentGroundY=Gt,c.landImpact=Math.max(0,c.landImpact-k*5.2),c.transition&&c.transition.kind!=="pitch"&&(c.jumpBuffer>0?(c.transition=null,ht=null):C(Gt)),(!c.transition||c.transition.kind==="pitch")&&(c.isGrounded&&(c.footY=Gt,c.velY=0,c.jumpBuffer>0&&(c.isGrounded=!1,c.velY=Qg,c.jumpBuffer=0,c.landImpact=0)),!c.isGrounded&&(c.footY+=c.velY*k-.5*c0*k*k,c.velY-=c0*k,c.footY<Gt&&c.velY>0&&(c.footY=Gt),c.footY<=Gt&&c.velY<=0))){const L=-c.velY;c.footY=Gt,c.velY=0,c.isGrounded=!0,c.landImpact=Math.min(1,Math.max(.32,L/9.5))}c.jumpBuffer=Math.max(0,c.jumpBuffer-k),c.jumpOffset=Math.max(0,c.footY-Gt);const Bt=c.mode==="first"&&_t&&c.isGrounded?Math.sin(c.bobPhase)*.045:0,B=c.mode==="first"?-c.landImpact*.075:0;if(c.pos.y=c.footY+Vo+Bt+B,(!c.transition||c.transition.kind==="pitch")&&(Ot=Math.hypot(c.pos.x-st,c.pos.z-K)/Math.max(k,1e-4)),ht)i.position.copy(ht);else if(c.mode==="third"){const L=Gt+c.jumpOffset*.75+ma,it=y(c.pos.x,L,c.pos.z,c.yaw,c.pitch,c.cameraDist),ft=it<c.currentCamDist?22:7;c.currentCamDist+=(it-c.currentCamDist)*(1-Math.exp(-ft*k)),Math.abs(it-c.currentCamDist)<.005&&(c.currentCamDist=it);const wt=_(c.yaw,c.pitch),pt=c.pos.x-wt.x*c.currentCamDist,Yt=c.pos.z-wt.z*c.currentCamDist,Nt=Math.max(L-wt.y*c.currentCamDist,e(pt,Yt,null)+.35);i.position.set(pt,Nt,Yt)}else if(c.currentCamDist>.02){c.currentCamDist+=(0-c.currentCamDist)*(1-Math.exp(-16*k)),c.currentCamDist<.02&&(c.currentCamDist=0);const L=Math.min(1,c.currentCamDist/Math.max(o0,.1)),it=c.footY+Vo+(ma-Vo)*L,ft=_(c.yaw,c.pitch),wt=c.pos.x-ft.x*c.currentCamDist,pt=c.pos.z-ft.z*c.currentCamDist,Yt=Math.max(it-ft.y*c.currentCamDist,e(wt,pt,null)+.35);i.position.set(wt,Yt,pt)}else c.currentCamDist=0,i.position.copy(c.pos)}else{const Tt=(c.keys.has("Space")||c.keys.has("KeyE")?1:0)-(c.keys.has("KeyQ")||c.keys.has("KeyC")?1:0);Tt!==0&&(c.transition=null,c.pos.y+=Tt*(bt?75:32)*k);const Gt=e(c.pos.x,c.pos.z,null)+4;c.pos.y<Gt&&(c.pos.y=Gt),c.pos.y>1200&&(c.pos.y=1200),i.position.copy(c.pos)}i.rotation.y=c.yaw,i.rotation.x=c.pitch,M(k,Ot,bt&&Ot>7)}const ct=A(c.pos.x,c.pos.z,c.yaw,c.pitch,c.cameraDist,g,c.currentGroundY);return c.currentCamDist=ct.safeDist,i.position.copy(ct.pos),i.rotation.y=c.yaw,i.rotation.x=c.pitch,M(0,0,!1),{state:c,update:nt,setMode:T,teleport:R,requestPointerLock:F,setVirtualKey(J,k){J==="Space"&&k&&!c.keys.has("Space")&&b(),k?c.keys.add(J):c.keys.delete(J)},getHeadingDegrees(){let J=-c.yaw*180/Math.PI;return J=(J%360+360)%360,Math.round(J)}}}const n2=new Z(0,1,0);function Ln(i,t,e){return i+(t-i)*e}function fo(i,t,e){return Math.max(t,Math.min(e,i))}function i2(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,128*.08,128/2,128/2,128*.5);n.addColorStop(0,"rgba(18, 20, 22, 0.48)"),n.addColorStop(.55,"rgba(18, 20, 22, 0.22)"),n.addColorStop(1,"rgba(18, 20, 22, 0.0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const o=new re(t);return o.needsUpdate=!0,o}function tn(i){return i.castShadow=!0,i.receiveShadow=!0,i}function o2(){const i=new me;i.name="pyrenean_hiker";const t=new me;t.position.set(0,.04,0);const e=new vc({map:i2(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),n=new O(new Ec(.46,20),e);n.rotation.x=-Math.PI/2,t.add(n),i.add(t);const o=new me;o.name="hiker_body",i.add(o);const s=new vt({color:12868150,roughness:.82,metalness:.02}),r=new vt({color:2896952,roughness:.86,metalness:.04}),a=new vt({color:15261387,roughness:.9}),l=new vt({color:6055512,roughness:.88,metalness:.02}),h=new vt({color:4739396,roughness:.92}),d=new vt({color:3877406,roughness:.84}),u=new vt({color:13146962,roughness:.38,metalness:.65}),c=new vt({color:14659725,roughness:.72}),f=new vt({color:4665635,roughness:.9}),g=new vt({color:1972760,roughness:.35}),x=new vt({color:5135431,roughness:.86}),p=new vt({color:12748102,roughness:.8}),m=new vt({color:4613707,roughness:.86}),S=new vt({color:3691068,roughness:.88}),_=new vt({color:13736018,roughness:.78}),y=new vt({color:8886679,roughness:.9}),A=new vt({color:5145512,roughness:.35,metalness:.45}),w=new vt({color:6505003,roughness:.82}),E=new vt({color:10054983,roughness:.84}),C=new vt({color:2039067,roughness:.96}),b=.89,M=new me;M.position.set(0,b,0),o.add(M);const T=tn(new O(new ne(.155,.165,.15,14),l));T.scale.set(1.16,1,.78),T.position.set(0,-.02,0),M.add(T);const R=tn(new O(new ne(.162,.162,.042,16),d));R.scale.set(1.18,1,.8),R.position.set(0,.035,0),M.add(R);const F=tn(new O(new pe(.056,.048,.022),u));F.position.set(0,.035,-.132),M.add(F);const D=new me;D.position.set(0,.04,0),M.add(D);const H=tn(new O(new ne(.185,.155,.44,14),s));H.scale.set(1.18,1,.72),H.position.set(0,.22,0),D.add(H);const V=tn(new O(new ne(.162,.164,.055,14),s));V.scale.set(1.18,1,.74),V.position.set(0,.015,0),D.add(V);const N=tn(new O(new ne(.182,.19,.135,14),r));N.scale.set(1.19,1,.74),N.position.set(0,.375,0),D.add(N);const z=tn(new O(new _o(.088,.3,6,12),r));z.rotation.z=Math.PI/2,z.scale.set(1,1,.92),z.position.set(0,.4,.004),D.add(z);const X=tn(new O(new ne(.098,.118,.08,14),r));X.position.set(0,.465,.005),D.add(X);const j=tn(new O(new ne(.082,.092,.045,14),a));j.position.set(0,.495,.002),D.add(j);const nt=new O(new pe(.016,.42,.014),r);nt.position.set(0,.22,-.125),nt.rotation.x=.048,D.add(nt);const ct=new O(new pe(.075,.014,.012),d);ct.position.set(.095,.295,-.13),D.add(ct);for(const G of[-1,1]){const ot=tn(new O(new pe(.044,.36,.022),_));ot.position.set(G*.112,.255,-.133),ot.rotation.x=.045,D.add(ot);const q=tn(new O(new pe(.046,.026,.22),_));q.position.set(G*.112,.456,.01),q.rotation.x=-.12,D.add(q);const rt=new O(new pe(.048,.024,.028),d);rt.position.set(G*.112,.155,-.131),D.add(rt)}const J=new O(new pe(.22,.02,.018),d);J.position.set(0,.31,-.143),D.add(J);const k=new me;k.name="backpack",k.position.set(0,.255,.205),D.add(k);const st=tn(new O(new pe(.3,.38,.175),m));k.add(st);for(const G of[-1,1]){const ot=tn(new O(new ne(.084,.084,.36,10),m));ot.scale.set(.42,1,1),ot.position.set(G*.138,0,0),k.add(ot)}const K=tn(new O(new ne(.095,.095,.32,12),S));K.rotation.z=Math.PI/2,K.scale.set(.85,1,1.05),K.position.set(0,.185,.006),k.add(K);const ht=tn(new O(new pe(.22,.19,.055),S));ht.position.set(0,-.04,.102),k.add(ht);for(const G of[-1,1]){const ot=tn(new O(new pe(.028,.29,.016),_));ot.position.set(G*.082,.06,.13),k.add(ot);const q=new O(new pe(.036,.028,.022),u);q.position.set(G*.082,-.02,.134),k.add(q);const rt=tn(new O(new pe(.028,.018,.13),_));rt.position.set(G*.082,.242,.045),rt.rotation.x=.22,k.add(rt)}const yt=tn(new O(new ne(.056,.056,.34,12),y));yt.rotation.z=Math.PI/2,yt.position.set(0,-.225,.032),k.add(yt);for(const G of[-1,1]){const ot=tn(new O(new ne(.061,.061,.022,12),_));ot.rotation.z=Math.PI/2,ot.position.set(G*.085,-.225,.032),k.add(ot)}const Pt=tn(new O(new pe(.045,.13,.115),r));Pt.position.set(.17,-.09,.005),k.add(Pt);const bt=tn(new O(new ne(.036,.036,.135,12),A));bt.position.set(.174,-.015,.005),k.add(bt);const St=new O(new ne(.021,.024,.028,10),d);St.position.set(.174,.064,.005),k.add(St);const ut=new O(new pe(.085,.018,.018),d);ut.position.set(0,.258,-.03),k.add(ut);const W=new me;W.position.set(0,.5,0),D.add(W);const P=tn(new O(new ne(.056,.064,.11,12),c));P.position.set(0,.04,0),W.add(P);const gt=tn(new O(new Vn(.125,16,14),c));gt.scale.set(.94,1.06,.98),gt.position.set(0,.16,-.005),W.add(gt);for(const G of[-1,1]){const ot=tn(new O(new Vn(.026,8,8),c));ot.scale.set(.6,1.1,.85),ot.position.set(G*.114,.155,.005),W.add(ot)}const _t=tn(new O(new Vn(.022,8,8),c));_t.scale.set(.85,1.05,1.2),_t.position.set(0,.152,-.122),W.add(_t);for(const G of[-1,1]){const ot=new O(new Vn(.013,8,8),g);ot.position.set(G*.042,.175,-.112),W.add(ot);const q=new O(new pe(.032,.01,.012),f);q.position.set(G*.042,.201,-.112),q.rotation.z=G*-.08,W.add(q)}const Ot=new O(new pe(.038,.009,.01),new vt({color:10775638,roughness:.78}));Ot.position.set(0,.116,-.114),W.add(Ot);const Tt=tn(new O(new Vn(.125,14,12,0,Math.PI*2,0,Math.PI*.62),f));Tt.scale.set(.96,.96,.96),Tt.rotation.x=1.06,Tt.position.set(0,.154,.008),W.add(Tt);const Gt=tn(new O(new Vn(.138,16,12,0,Math.PI*2,0,Math.PI*.54),x));Gt.scale.set(.99,.92,1.06),Gt.position.set(0,.207,.004),Gt.rotation.x=.02,W.add(Gt);const Bt=tn(new O(new ne(.138,.139,.028,16),p));Bt.scale.set(.99,1,1.06),Bt.position.set(0,.209,.004),Bt.rotation.x=.02,W.add(Bt);const B=tn(new O(new ne(.122,.129,.016,14,1,!1,Math.PI*.58,Math.PI*.84),x));B.scale.set(1.02,1,1.48),B.position.set(0,.199,-.02),B.rotation.x=.08,W.add(B);const L=new O(new Vn(.016,8,6),p);L.position.set(0,.333,.006),W.add(L);function it(G){const ot=new me;ot.position.set(G*.235,.4,0),D.add(ot);const q=tn(new O(new Vn(.058,12,10),r));ot.add(q);const rt=tn(new O(new _o(.056,.21,6,10),s));rt.position.set(0,-.14,0),ot.add(rt);const et=new me;et.position.set(0,-.26,0),ot.add(et);const xt=tn(new O(new Vn(.054,12,10),s));et.add(xt);const At=tn(new O(new _o(.05,.18,6,10),s));At.position.set(0,-.095,0),et.add(At);const jt=tn(new O(new ne(.05,.045,.036,10),r));jt.position.set(0,-.192,0),et.add(jt);const $t=tn(new O(new Vn(.045,10,8),c));return $t.scale.set(.84,1.12,.94),$t.position.set(0,-.24,-.004),et.add($t),{shoulder:ot,elbow:et}}const ft=it(-1),wt=it(1);function pt(G){const ot=new me;ot.position.set(G*.105,-.02,0),M.add(ot);const q=tn(new O(new Vn(.074,12,10),l));ot.add(q);const rt=tn(new O(new _o(.074,.3,6,10),l));rt.position.set(0,-.21,0),ot.add(rt);const et=new me;et.position.set(0,-.41,0),ot.add(et);const xt=tn(new O(new Vn(.068,12,10),l));et.add(xt);const At=tn(new O(new pe(.092,.08,.036),h));At.position.set(0,.012,-.056),et.add(At);const jt=tn(new O(new _o(.062,.28,6,10),l));jt.position.set(0,-.16,0),et.add(jt);const $t=tn(new O(new ne(.066,.068,.048,12),E));$t.position.set(0,-.322,.002),et.add($t);const Jt=tn(new O(new pe(.116,.1,.145),w));Jt.position.set(0,-.378,-.008),et.add(Jt);const fe=tn(new O(new Vn(.064,10,8),w));fe.scale.set(.92,.72,1.38),fe.position.set(0,-.398,-.092),et.add(fe);const Vt=tn(new O(new pe(.126,.04,.248),C));return Vt.position.set(0,-.44,-.05),et.add(Vt),{hip:ot,knee:et}}const Yt=pt(-1),Nt=pt(1);let Xt=0,te=0,Mt=0,It=0,Ut=0;const qt=new rs,Ft=new Z(0,1,0);function lt(G,ot,q,rt,et){i.position.set(G,ot,q),o.rotation.y=rt,et?(Ft.copy(et).normalize(),qt.setFromUnitVectors(n2,Ft),t.quaternion.copy(qt)):t.quaternion.identity()}function Rt(G,{speed:ot=0,maxWalkSpeed:q=5.6,isSprinting:rt=!1,jumpOffset:et=0,jumpVel:xt=0,isGrounded:At=!0,landImpact:jt=0}={}){const $t=Math.max(0,Math.min(.1,G)),Jt=1-Math.exp(-10*$t);Xt+=(ot-Xt)*Jt;const fe=rt||Xt>q*1.15?1:0;te+=(fe-te)*(1-Math.exp(-8*$t));const Vt=fo(Xt/1.2,0,1),de=Math.max(0,et);o.position.y=de;const Se=fo(de/1.35,0,1);n.scale.setScalar(Ln(1,.7,Se)),e.opacity=Ln(1,.32,Se);const he=At?14:18;Ut+=((At?0:1)-Ut)*(1-Math.exp(-he*$t)),Mt+=Xt*$t*1.48*(1-Ut),It+=$t;const se=fo(jt,0,1)*(1-Ut),be=Ln(.56,.92,te)*Vt,Ce=Ln(.58,1.05,te)*Vt,Wt=Math.sin(Mt)*be+.42*se,_e=Math.sin(Mt+Math.PI)*be+.42*se,Me=-(Math.max(0,Math.cos(Mt))*Ce+.06*Vt)-.84*se,Pe=-(Math.max(0,Math.cos(Mt+Math.PI))*Ce+.06*Vt)-.84*se,Je=Ln(.44,.8,te)*Vt,Et=Math.sin(Mt+Math.PI)*Je,Kt=Math.sin(Mt)*Je,ie=-.075-.03*te*Vt-.1*se,Ae=.075+.03*te*Vt+.1*se,ke=Ln(.32,.68,te),Fe=.14+(.14+Math.max(0,Math.sin(Mt+Math.PI))*ke)*Vt,I=.14+(.14+Math.max(0,Math.sin(Mt))*ke)*Vt,Q=(Math.abs(Math.cos(Mt))*.032-.018)*Vt,at=Math.sin(It*2.1)*.008*(1-Vt),Y=b+Q-.076*se,U=Math.cos(Mt)*.032*Vt,$=-Ln(.06,.16,te)*Vt-.12*se,tt=Math.sin(Mt)*.09*Vt,dt=fo(xt/6.95,-1,1),mt=fo((dt+.5)/1.5,0,1),Ht=fo(Xt/3,0,1),Lt=Math.sin(Mt)>=0?1:-1,Dt=Ln(.32,.62,mt),Zt=Dt+Lt*.24*Ht,Te=Dt-Lt*.24*Ht,ye=Ln(-.48,-1.06,mt),Re=ye-(Lt>0?.14:0)*Ht,Ee=ye-(Lt<0?.14:0)*Ht,oe=Ln(.45,.92,fo((dt+.6)/1.6,0,1)),Ke=oe-Lt*.24*Ht,Ct=oe+Lt*.24*Ht,ae=.34+.14*Math.max(0,dt),De=Ln(.55,.88,mt),Le=b+.03*Math.max(0,dt),$e=Lt*.03*Ht,ue=-.13-.08*Ht,we=Lt*.08*Ht;Yt.hip.rotation.x=Ln(Wt,Zt,Ut),Nt.hip.rotation.x=Ln(_e,Te,Ut),Yt.knee.rotation.x=Ln(Me,Re,Ut),Nt.knee.rotation.x=Ln(Pe,Ee,Ut),ft.shoulder.rotation.x=Ln(Et,Ke,Ut),wt.shoulder.rotation.x=Ln(Kt,Ct,Ut),ft.shoulder.rotation.z=Ln(ie,-ae,Ut),wt.shoulder.rotation.z=Ln(Ae,ae,Ut),ft.elbow.rotation.x=Ln(Fe,De,Ut),wt.elbow.rotation.x=Ln(I,De,Ut),M.position.y=Ln(Y,Le,Ut),M.rotation.z=Ln(U,$e,Ut),D.position.y=.04+at*(1-Ut),D.rotation.x=Ln($,ue,Ut),D.rotation.y=Ln(tt,we,Ut);const Ve=Math.sin(It*.65)*.06*(1-Vt);W.rotation.x=-D.rotation.x*.72+Math.sin(It*1.1)*.015*(1-Vt)*(1-Ut),W.rotation.y=-D.rotation.y*.65+Ve*(1-Ut)}function zt(G){i.visible=G}return{group:i,setPose:lt,update:Rt,setVisible:zt}}function s2(i,t,e){const n=i.getContext("2d"),o=t.minimapBbox,s=new Image;let r=!1;s.onload=()=>{r=!0},s.src="./data/ortho_minimap.jpg";function a(d,u){const c=(d-o.minX)/(o.maxX-o.minX),f=(u-o.minZ)/(o.maxZ-o.minZ);return[c*i.width,f*i.height]}function l(d,u){const c=i.getBoundingClientRect(),f=d/c.width,g=u/c.height;return[o.minX+f*(o.maxX-o.minX),o.minZ+g*(o.maxZ-o.minZ)]}i.addEventListener("click",d=>{const u=i.getBoundingClientRect(),[c,f]=l(d.clientX-u.left,d.clientY-u.top);e(c,f)});function h(d,u,c,f){const g=i.width,x=i.height;n.clearRect(0,0,g,x),r?(n.drawImage(s,0,0,g,x),n.fillStyle="rgba(12, 16, 18, 0.22)",n.fillRect(0,0,g,x)):(n.fillStyle="#252c28",n.fillRect(0,0,g,x));for(const E of t.buildings){const C=E.id===f;for(const b of E.parts)!b.exterior||b.exterior.length<3||(n.beginPath(),b.exterior.forEach(([M,T],R)=>{const[F,D]=a(M,T);R===0?n.moveTo(F,D):n.lineTo(F,D)}),n.closePath(),C?(n.fillStyle="rgba(217, 155, 82, 0.78)",n.strokeStyle="#ffffff",n.lineWidth=1.5):E.isChurch?(n.fillStyle="rgba(229, 173, 106, 0.65)",n.strokeStyle="rgba(255, 245, 224, 0.9)",n.lineWidth=1):(n.fillStyle="rgba(235, 226, 210, 0.42)",n.strokeStyle="rgba(20, 22, 24, 0.6)",n.lineWidth=.7),n.fill(),n.stroke())}const[p,m]=a(d,u),S=Math.max(8,Math.min(g-8,p)),_=Math.max(8,Math.min(x-8,m)),y=-Math.sin(c),A=-Math.cos(c),w=Math.atan2(A,y);n.save(),n.translate(S,_),n.rotate(w),n.beginPath(),n.moveTo(0,0),n.arc(0,0,22,-.45,.45),n.closePath(),n.fillStyle="rgba(217, 155, 82, 0.38)",n.fill(),n.restore(),n.beginPath(),n.arc(S,_,4.6,0,Math.PI*2),n.fillStyle="#d99b52",n.fill(),n.lineWidth=1.8,n.strokeStyle="#ffffff",n.stroke()}return{render:h}}const r2=["N","NE","E","SE","S","SO","O","NO"];function a2(i){const t=document.getElementById("loading-overlay"),e=document.getElementById("loading-status"),n=document.getElementById("loading-bar-fill"),o=document.getElementById("hud-header"),s=document.getElementById("hud-minimap-wrap"),r=document.getElementById("hud-toolbar"),a=document.getElementById("controls-hint"),l=document.getElementById("touch-controls"),h=document.getElementById("hud-alt"),d=document.getElementById("hud-compass"),u=document.getElementById("hud-deg"),c=document.getElementById("hud-zone"),f=document.getElementById("minimap-toggle-btn"),g=document.getElementById("poi-list"),x=document.getElementById("mode-third-btn"),p=document.getElementById("mode-first-btn"),m=document.getElementById("mode-drone-btn"),S=[...document.querySelectorAll(".time-btn")],_=document.getElementById("inspect-toggle-btn"),y=document.getElementById("immersive-btn"),A=document.getElementById("house-inspector"),w=document.getElementById("insp-close-btn"),E=document.getElementById("insp-id"),C=document.getElementById("insp-id-inline"),b=document.getElementById("insp-label"),M=document.getElementById("insp-ref"),T=document.getElementById("insp-use"),R=document.getElementById("insp-floors"),F=document.getElementById("insp-year"),D=document.getElementById("insp-wall"),H=document.getElementById("insp-style"),V=document.getElementById("insp-photo-input"),N=document.getElementById("insp-reset-photo-btn"),z=document.getElementById("insp-focus-btn"),X=document.getElementById("insp-photo-preview-wrap"),j=document.getElementById("insp-photo-preview"),nt=document.getElementById("toast");let ct=null,J=null,k=null;function st(W,P=2800){nt.textContent=W,nt.classList.remove("hidden"),clearTimeout(ct),ct=setTimeout(()=>nt.classList.add("hidden"),P)}function K(W,P){n.style.width=`${W}%`,P&&(e.textContent=P)}function ht(W){g.innerHTML="";for(const P of W){const gt=document.createElement("button");gt.type="button",gt.className="poi-btn",gt.textContent=P.name,gt.addEventListener("click",()=>i.onTeleportPoi(P)),g.appendChild(gt)}o.classList.remove("hidden"),s.classList.remove("hidden"),r.classList.remove("hidden"),a.classList.remove("hidden"),("ontouchstart"in window||window.innerWidth<=720)&&l.classList.remove("hidden"),t.classList.add("fade-out"),setTimeout(()=>t.classList.add("hidden"),500)}function yt(W,P,gt,_t){h.textContent=`${Math.round(W)} m`;const Ot=Math.round(P/45)%8;d.textContent=r2[Ot],u.textContent=`${P}°`,c.textContent=gt==="drone"?"Vista aérea":_t}function Pt(W){x.classList.toggle("active",W==="third"),p.classList.toggle("active",W==="first"),m.classList.toggle("active",W==="drone")}function bt(W){_.setAttribute("aria-pressed",W?"true":"false")}function St(W,P=null){const gt=P||W.mainFacade;J=W.data.id,k=gt?gt.wallKey:null;const _t=W.data;E.textContent=_t.id,C.textContent=_t.id,b.textContent=_t.label,M.textContent=_t.ref,T.textContent=_t.useLabel,R.textContent=_t.maxFloors===0?"Patio / muro":`${_t.maxFloors} ${_t.maxFloors===1?"planta":"plantas"}`,F.textContent=_t.year?`${_t.year}`:"—",D.textContent=gt?gt.label:"Sin pared editable";const Ot=!!(gt&&gt.hasPhoto);H.textContent=Ot?"Foto de prueba aplicada en esta pared":W.customStyleLabel?W.customStyleLabel:_t.condition==="declined"?"Ruina de piedra tradicional":"Piedra tradicional pirenaica",N.disabled=!Ot,gt&&gt.photoDataUrl?(j.src=gt.photoDataUrl,X.classList.remove("hidden")):X.classList.add("hidden"),A.classList.remove("hidden"),window.innerWidth<=900&&(s.classList.add("collapsed"),f.textContent="+")}function ut(){J=null,k=null,A.classList.add("hidden")}f.addEventListener("click",()=>{const W=s.classList.toggle("collapsed");f.textContent=W?"+":"−"}),x.addEventListener("click",()=>{Pt("third"),i.onModeChange("third")}),p.addEventListener("click",()=>{Pt("first"),i.onModeChange("first")}),m.addEventListener("click",()=>{Pt("drone"),i.onModeChange("drone")});for(const W of S)W.addEventListener("click",()=>{S.forEach(P=>P.classList.remove("active")),W.classList.add("active"),i.onTimeChange(W.dataset.time)});_.addEventListener("click",()=>{i.onToggleInspect()}),y.addEventListener("click",()=>{i.onRequestImmersive(),st("Modo inmersivo: mueve el ratón libremente (ESC para salir)")}),w.addEventListener("click",()=>{ut(),i.onCloseInspector()}),V.addEventListener("change",W=>{const P=W.target.files&&W.target.files[0];!P||!J||(i.onApplyPhoto(J,k,P),V.value="")}),N.addEventListener("click",()=>{J&&i.onResetPhoto(J,k)}),z.addEventListener("click",()=>{J&&i.onFocusBuilding(J)});for(const W of l.querySelectorAll(".touch-btn")){const P=W.dataset.key;W.addEventListener("pointerdown",_t=>{_t.preventDefault(),i.onVirtualKey(P,!0)});const gt=()=>i.onVirtualKey(P,!1);W.addEventListener("pointerup",gt),W.addEventListener("pointercancel",gt),W.addEventListener("pointerleave",gt)}return{setProgress:K,finishLoading:ht,updateTelemetry:yt,setModeActive:Pt,setInspectMode:bt,openInspector:St,closeInspector:ut,showToast:st}}const si={dawn:{zenith:3886456,horizon:15247484,fog:14461321,fogDensity:18e-5,sunColor:16757629,sunIntensity:1.55,sunPos:[2200,480,-1400],hemiSky:14264470,hemiGround:4932152,hemiIntensity:.68,exposure:1,lantern:.8},morning:{zenith:3962547,horizon:14149618,fog:13360616,fogDensity:13e-5,sunColor:16774108,sunIntensity:2.35,sunPos:[1800,1450,950],hemiSky:13361909,hemiGround:6052680,hemiIntensity:.85,exposure:1.05,lantern:0},noon:{zenith:3108016,horizon:13492720,fog:13229032,fogDensity:11e-5,sunColor:16777215,sunIntensity:2.6,sunPos:[350,2600,900],hemiSky:14479615,hemiGround:6447698,hemiIntensity:.92,exposure:1,lantern:0},dusk:{zenith:2503772,horizon:14649439,fog:10909803,fogDensity:17e-5,sunColor:16751196,sunIntensity:1.9,sunPos:[-2100,480,650],hemiSky:11963792,hemiGround:4537139,hemiIntensity:.82,exposure:1.12,lantern:1}};function c2(){const i=new ki({side:ti,depthWrite:!1,uniforms:{topColor:{value:new an(si.morning.zenith)},bottomColor:{value:new an(si.morning.horizon)},sunDir:{value:new Z(.6,.5,.3).normalize()},sunColor:{value:new an(16773590)}},vertexShader:`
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
    `}),t=new O(new Vn(9500,32,18),i);return t.name="sky_dome",{mesh:t,mat:i}}async function l2(){const i=document.getElementById("scene-canvas");let t=null,e=null,n=null,o=null,s=!1;const r=a2({onModeChange:N=>{t&&t.setMode(N)},onTimeChange:N=>p(N),onTeleportPoi:N=>{t&&(t.teleport(N.x,N.z,N.yaw,N.pitch,!0),r.setModeActive(t.state.mode),r.showToast(`Ubicación: ${N.name}`))},onToggleInspect:()=>{if(s=!s,r.setInspectMode(s),e)for(const[N,z]of e.buildingsMap.entries())z.highlightMesh.visible=s||N===o;r.showToast(s?"Modo casas activo: haz clic en cualquier edificio para ver su código o probar una foto":"Resaltado de casas desactivado")},onRequestImmersive:()=>{t&&t.requestPointerLock()},onCloseInspector:()=>{if(o=null,e)for(const N of e.buildingsMap.values())N.highlightMesh.visible=s},onApplyPhoto:(N,z,X)=>C(N,z,X),onResetPhoto:(N,z)=>b(N,z),onFocusBuilding:N=>M(N),onVirtualKey:(N,z)=>{t&&t.setVirtualKey(N,z)}}),a=new Y1({canvas:i,antialias:!0,powerPreference:"high-performance"});a.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),a.setSize(window.innerWidth,window.innerHeight),a.shadowMap.enabled=!0,a.shadowMap.type=d0,a.toneMapping=h0,a.toneMappingExposure=si.morning.exposure;const l=new du;l.background=new an(si.morning.horizon);const h=new yc(si.morning.fog,si.morning.fogDensity);l.fog=h;const d=new ci(62,window.innerWidth/window.innerHeight,.3,16e3),u=c2();l.add(u.mesh);const c=new ih(si.morning.hemiSky,si.morning.hemiGround,si.morning.hemiIntensity);l.add(c);const f=new rh(si.morning.sunColor,si.morning.sunIntensity);f.position.set(...si.morning.sunPos),f.castShadow=!0,f.shadow.mapSize.width=2048,f.shadow.mapSize.height=2048,f.shadow.camera.near=200,f.shadow.camera.far=6e3;const g=240;f.shadow.camera.left=-g,f.shadow.camera.right=g,f.shadow.camera.top=g,f.shadow.camera.bottom=-g,f.shadow.bias=-45e-5,l.add(f);let x=null;function p(N){const z=si[N]||si.morning;u.mat.uniforms.topColor.value.setHex(z.zenith),u.mat.uniforms.bottomColor.value.setHex(z.horizon),u.mat.uniforms.sunDir.value.set(...z.sunPos).normalize(),u.mat.uniforms.sunColor.value.setHex(z.sunColor),l.background.setHex(z.horizon),h.color.setHex(z.fog),h.density=z.fogDensity,f.color.setHex(z.sunColor),f.intensity=z.sunIntensity,f.position.set(...z.sunPos),c.color.setHex(z.hemiSky),c.groundColor.setHex(z.hemiGround),c.intensity=z.hemiIntensity,a.toneMappingExposure=z.exposure,x&&x.setLanternGlow(z.lantern),e&&e.setLanternGlow&&e.setLanternGlow(z.lantern)}r.setProgress(18,"Generando texturas de piedra y losa pirenaica…");const m=q1();r.setProgress(38,"Descargando relieve IGN (Peña Canciás y Valle del Ara)…");const S=await rg(l,m);r.setProgress(68,"Cargando huellas reales del Catastro…");const _=await fetch("./data/village.json").then(N=>N.json());r.setProgress(82,"Levantando casas tradicionales e Iglesia de la Asunción…"),e=Zg(l,_,S.getElevation,m),r.setProgress(92,"Plantando pinares y quejigales reales…"),x=Jg(l,_,S.getElevation,e.isBlocked),p("morning");const y=new ch,A=new le;function w(N,z=null){const X=e.buildingsMap.get(N);if(!X)return;o=N;for(const[nt,ct]of e.buildingsMap.entries())ct.highlightMesh.visible=s||nt===N;const j=z&&X.walls&&X.walls.get(z)||X.mainFacade;r.openInspector(X,j)}function E(N,z){const X=i.getBoundingClientRect();A.x=(N-X.left)/X.width*2-1,A.y=-((z-X.top)/X.height)*2+1,y.setFromCamera(A,d);const j=y.intersectObjects(e.clickableMeshes,!1);if(j.length>0){const nt=j[0];if(nt.distance<280){const ct=nt.object.userData&&nt.object.userData.buildingId,J=nt.object.userData&&nt.object.userData.wallKey;ct&&w(ct,J||null)}}}function C(N,z,X){const j=e.buildingsMap.get(N),nt=j&&z&&j.walls&&j.walls.get(z)||j&&j.mainFacade;if(!j||!nt){r.showToast("Esta pared no admite foto de vista previa");return}const ct=new FileReader;ct.onload=()=>{const J=ct.result,k=new Image;k.onload=()=>{const st=og(k,nt.width,nt.height);nt.overlayMesh.material=st,nt.overlayMesh.visible=!0,nt.decGroup&&(nt.decGroup.visible=!1),nt.hasPhoto=!0,nt.photoDataUrl=J,r.openInspector(j,nt),r.showToast(`Foto aplicada en ${j.data.id} (${nt.label})`)},k.src=J},ct.readAsDataURL(X)}function b(N,z){const X=e.buildingsMap.get(N),j=X&&z&&X.walls&&X.walls.get(z)||X&&X.mainFacade;!X||!j||(j.overlayMesh.visible=!1,j.decGroup&&(j.decGroup.visible=!0),j.hasPhoto=!1,j.photoDataUrl=null,r.openInspector(X,j),r.showToast(`Restaurado acabado original en ${X.data.id}`))}function M(N){const z=e.buildingsMap.get(N);if(!(!z||!t)){if(z.customFocus){const X=z.customFocus,j=Math.atan2(-(X.lookX-X.x),-(X.lookZ-X.z));t.teleport(X.x,X.z,j,X.pitch??.16,!0)}else if(z.mainFacade){const X=z.mainFacade,j=Math.max(10,Math.min(20,X.width*1.12)),nt=X.midX+X.nx*j,ct=X.midZ+X.nz*j,J=Math.atan2(-(X.midX-nt),-(X.midZ-ct));t.teleport(nt,ct,J,.08,!0)}else t.teleport(z.centerX+12,z.centerZ+12,null,.04,!0);r.setModeActive(t.state.mode)}}const T=o2();l.add(T.group),t=e2(d,i,e.getSurfaceElevation,e.isBlocked,_.spawn,E,{character:T,onModeChange:(N,z)=>{r.setModeActive(N),z&&r.showToast(N==="third"?"Vista: 3ª persona (tecla V)":"Vista: 1ª persona (tecla V)")}});const R=document.getElementById("minimap-canvas");n=s2(R,_,(N,z)=>{t.teleport(N,z,null,null,!1),r.showToast("Desplazado al punto seleccionado en el mapa")}),window.addEventListener("resize",()=>{d.aspect=window.innerWidth/window.innerHeight,d.updateProjectionMatrix(),a.setSize(window.innerWidth,window.innerHeight)}),r.setProgress(100,"¡Listo para pasear!"),r.finishLoading(_.pois);function F(N,z){let X="Ligüerre de Ara",j=1/0;for(const nt of _.pois){const ct=Math.hypot(N-nt.x,z-nt.z);ct<j&&(j=ct,X=nt.name)}return j>180?"Entorno del valle":X}window.__LIGUERRE__={villageMeta:_.meta,buildingsCount:_.buildings.length,treesCount:_.trees.length,selectBuilding(N,z=null){w(N,z)},focusBuilding(N){w(N,null),M(N)},selectFirstResidential(){const N=_.buildings.find(z=>z.use==="1_residential")||_.buildings[0];return N&&w(N.id),N?N.id:null},setMode(N){t.setMode(N),r.setModeActive(t.state.mode)},getState(){return{mode:t.state.mode,x:Math.round(t.state.pos.x*10)/10,y:Math.round((t.state.pos.y+S.originY)*10)/10,z:Math.round(t.state.pos.z*10)/10,charYaw:Math.round(t.state.charYaw*1e3)/1e3,cameraDist:Math.round(t.state.currentCamDist*100)/100,jumpOffset:Math.round(t.state.jumpOffset*100)/100,isGrounded:t.state.isGrounded,characterVisible:T.group.visible,selectedBuildingId:o}}};let D=performance.now(),H=0;function V(N){requestAnimationFrame(V);const z=Math.min(.05,(N-D)*.001);if(D=N,t.update(z),u.mesh.position.copy(d.position),H+=z,H>.08){H=0;const X=t.state.pos.x,j=t.state.pos.z,nt=t.state.pos.y+S.originY;r.updateTelemetry(nt,t.getHeadingDegrees(),t.state.mode,F(X,j)),n.render(X,j,t.state.yaw,o)}a.render(l,d)}requestAnimationFrame(V)}l2().catch(i=>{console.error("Error inicializando Ligüerre de Ara 3D:",i);const t=document.getElementById("loading-status");t&&(t.textContent=`Error al cargar la escena: ${i.message}`)});
