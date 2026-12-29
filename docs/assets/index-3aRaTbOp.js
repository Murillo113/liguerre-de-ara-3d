(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const za="174",C0=0,ac=1,R0=2,zl=1,Bl=2,pi=3,Ii=0,Ln=1,nn=2,Ci=0,_o=1,cc=2,lc=3,dc=4,P0=5,Vi=100,D0=101,I0=102,L0=103,U0=104,F0=200,N0=201,O0=202,z0=203,$r=204,qr=205,B0=206,G0=207,H0=208,k0=209,V0=210,W0=211,X0=212,Y0=213,$0=214,Zr=0,Jr=1,Kr=2,So=3,jr=4,Qr=5,ta=6,ea=7,Gl=0,q0=1,Z0=2,Ri=0,J0=1,K0=2,j0=3,Hl=4,Q0=5,td=6,ed=7,kl=300,yo=301,wo=302,na=303,ia=304,Zs=306,qo=1e3,Yi=1001,oa=1002,Gn=1003,nd=1004,ss=1005,ni=1006,ir=1007,$i=1008,_i=1009,Vl=1010,Wl=1011,Zo=1012,Ba=1013,Zi=1014,ii=1015,es=1016,Ga=1017,Ha=1018,bo=1020,Xl=35902,Yl=1021,$l=1022,jn=1023,ql=1024,Zl=1025,vo=1026,To=1027,ka=1028,Va=1029,Jl=1030,Wa=1031,Xa=1033,Os=33776,zs=33777,Bs=33778,Gs=33779,sa=35840,ra=35841,aa=35842,ca=35843,la=36196,da=37492,ua=37496,ha=37808,fa=37809,pa=37810,ma=37811,ga=37812,xa=37813,_a=37814,va=37815,Ma=37816,Sa=37817,ya=37818,wa=37819,ba=37820,Ta=37821,Hs=36492,Ea=36494,Aa=36495,Kl=36283,Ca=36284,Ra=36285,Pa=36286,id=3200,od=3201,jl=0,sd=1,Ai="",$e="srgb",Eo="srgb-linear",Ws="linear",Qe="srgb",ji=7680,uc=519,rd=512,ad=513,cd=514,Ql=515,ld=516,dd=517,ud=518,hd=519,hc=35044,fc="300 es",mi=2e3,Xs=2001;class Co{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const o=n[t];if(o!==void 0){const s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const o=n.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,t);t.target=null}}}const Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ks=Math.PI/180,Da=180/Math.PI;function Ro(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function Ve(i,t,e){return Math.max(t,Math.min(e,i))}function fd(i,t){return(i%t+t)%t}function or(i,t,e){return(1-e)*i+e*t}function Fo(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Kt{constructor(t=0,e=0){Kt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6],this.y=o[1]*e+o[4]*n+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ve(this.x,t.x,e.x),this.y=Ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ve(this.x,t,e),this.y=Ve(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),o=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*o+t.x,this.y=s*o+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ze{constructor(t,e,n,o,s,r,a,l,d){ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,l,d)}set(t,e,n,o,s,r,a,l,d){const u=this.elements;return u[0]=t,u[1]=o,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=r,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[3],l=n[6],d=n[1],u=n[4],h=n[7],c=n[2],f=n[5],g=n[8],x=o[0],p=o[3],m=o[6],S=o[1],M=o[4],v=o[7],C=o[2],b=o[5],E=o[8];return s[0]=r*x+a*S+l*C,s[3]=r*p+a*M+l*b,s[6]=r*m+a*v+l*E,s[1]=d*x+u*S+h*C,s[4]=d*p+u*M+h*b,s[7]=d*m+u*v+h*E,s[2]=c*x+f*S+g*C,s[5]=c*p+f*M+g*b,s[8]=c*m+f*v+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],d=t[7],u=t[8];return e*r*u-e*a*d-n*s*u+n*a*l+o*s*d-o*r*l}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],d=t[7],u=t[8],h=u*r-a*d,c=a*l-u*s,f=d*s-r*l,g=e*h+n*c+o*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=h*x,t[1]=(o*d-u*n)*x,t[2]=(a*n-o*r)*x,t[3]=c*x,t[4]=(u*e-o*l)*x,t[5]=(o*s-a*e)*x,t[6]=f*x,t[7]=(n*l-d*e)*x,t[8]=(r*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,o,s,r,a){const l=Math.cos(s),d=Math.sin(s);return this.set(n*l,n*d,-n*(l*r+d*a)+r+t,-o*d,o*l,-o*(-d*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(sr.makeScale(t,e)),this}rotate(t){return this.premultiply(sr.makeRotation(-t)),this}translate(t,e){return this.premultiply(sr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<9;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const sr=new ze;function t0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pd(){const i=Jo("canvas");return i.style.display="block",i}const pc={};function Gi(i){i in pc||(pc[i]=!0,console.warn(i))}function md(i,t,e){return new Promise(function(n,o){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function gd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function xd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const mc=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gc=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _d(){const i={enabled:!0,workingColorSpace:Eo,spaces:{},convert:function(o,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Qe&&(o.r=gi(o.r),o.g=gi(o.g),o.b=gi(o.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Qe&&(o.r=Mo(o.r),o.g=Mo(o.g),o.b=Mo(o.b))),o},fromWorkingColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},toWorkingColorSpace:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Ai?Ws:this.spaces[o].transfer},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,r){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Eo]:{primaries:t,whitePoint:n,transfer:Ws,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:Qe,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}const Je=_d();function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Qi;class vd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Qi===void 0&&(Qi=Jo("canvas")),Qi.width=t.width,Qi.height=t.height;const n=Qi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Qi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Jo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const o=n.getImageData(0,0,t.width,t.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=gi(s[r]/255)*255;return n.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gi(e[n]/255)*255):e[n]=gi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Md=0;class Ya{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Ro(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(rr(o[r].image)):s.push(rr(o[r]))}else s=rr(o);n.url=s}return e||(t.images[this.uuid]=n),n}}function rr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sd=0;class En extends Co{constructor(t=En.DEFAULT_IMAGE,e=En.DEFAULT_MAPPING,n=Yi,o=Yi,s=ni,r=$i,a=jn,l=_i,d=En.DEFAULT_ANISOTROPY,u=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Ro(),this.name="",this.source=new Ya(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=d,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qo:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qo:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=kl;En.DEFAULT_ANISOTROPY=1;class tn{constructor(t=0,e=0,n=0,o=1){tn.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,o){return this.x=t,this.y=e,this.z=n,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*o+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*o+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*o+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*o+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,o,s;const l=t.elements,d=l[0],u=l[4],h=l[8],c=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-c)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+c)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(d+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(d+1)/2,v=(f+1)/2,C=(m+1)/2,b=(u+c)/4,E=(h+x)/4,P=(g+p)/4;return M>v&&M>C?M<.01?(n=0,o=.707106781,s=.707106781):(n=Math.sqrt(M),o=b/n,s=E/n):v>C?v<.01?(n=.707106781,o=0,s=.707106781):(o=Math.sqrt(v),n=b/o,s=P/o):C<.01?(n=.707106781,o=.707106781,s=0):(s=Math.sqrt(C),n=E/s,o=P/s),this.set(n,o,s,e),this}let S=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(c-u)*(c-u));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(h-x)/S,this.z=(c-u)/S,this.w=Math.acos((d+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ve(this.x,t.x,e.x),this.y=Ve(this.y,t.y,e.y),this.z=Ve(this.z,t.z,e.z),this.w=Ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ve(this.x,t,e),this.y=Ve(this.y,t,e),this.z=Ve(this.z,t,e),this.w=Ve(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yd extends Co{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e);const o={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new En(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const o=Object.assign({},t.textures[e].image);this.textures[e].source=new Ya(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ji extends yd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class e0 extends En{constructor(t=null,e=1,n=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class wd extends En{constructor(t=null,e=1,n=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Po{constructor(t=0,e=0,n=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=o}static slerpFlat(t,e,n,o,s,r,a){let l=n[o+0],d=n[o+1],u=n[o+2],h=n[o+3];const c=s[r+0],f=s[r+1],g=s[r+2],x=s[r+3];if(a===0){t[e+0]=l,t[e+1]=d,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=c,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==c||d!==f||u!==g){let p=1-a;const m=l*c+d*f+u*g+h*x,S=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const C=Math.sqrt(M),b=Math.atan2(C,m*S);p=Math.sin(p*b)/C,a=Math.sin(a*b)/C}const v=a*S;if(l=l*p+c*v,d=d*p+f*v,u=u*p+g*v,h=h*p+x*v,p===1-a){const C=1/Math.sqrt(l*l+d*d+u*u+h*h);l*=C,d*=C,u*=C,h*=C}}t[e]=l,t[e+1]=d,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,o,s,r){const a=n[o],l=n[o+1],d=n[o+2],u=n[o+3],h=s[r],c=s[r+1],f=s[r+2],g=s[r+3];return t[e]=a*g+u*h+l*f-d*c,t[e+1]=l*g+u*c+d*h-a*f,t[e+2]=d*g+u*f+a*c-l*h,t[e+3]=u*g-a*h-l*c-d*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,o){return this._x=t,this._y=e,this._z=n,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,o=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,d=a(n/2),u=a(o/2),h=a(s/2),c=l(n/2),f=l(o/2),g=l(s/2);switch(r){case"XYZ":this._x=c*u*h+d*f*g,this._y=d*f*h-c*u*g,this._z=d*u*g+c*f*h,this._w=d*u*h-c*f*g;break;case"YXZ":this._x=c*u*h+d*f*g,this._y=d*f*h-c*u*g,this._z=d*u*g-c*f*h,this._w=d*u*h+c*f*g;break;case"ZXY":this._x=c*u*h-d*f*g,this._y=d*f*h+c*u*g,this._z=d*u*g+c*f*h,this._w=d*u*h-c*f*g;break;case"ZYX":this._x=c*u*h-d*f*g,this._y=d*f*h+c*u*g,this._z=d*u*g-c*f*h,this._w=d*u*h+c*f*g;break;case"YZX":this._x=c*u*h+d*f*g,this._y=d*f*h+c*u*g,this._z=d*u*g-c*f*h,this._w=d*u*h-c*f*g;break;case"XZY":this._x=c*u*h-d*f*g,this._y=d*f*h-c*u*g,this._z=d*u*g+c*f*h,this._w=d*u*h+c*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,o=Math.sin(n);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],o=e[4],s=e[8],r=e[1],a=e[5],l=e[9],d=e[2],u=e[6],h=e[10],c=n+a+h;if(c>0){const f=.5/Math.sqrt(c+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-d)*f,this._z=(r-o)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(o+r)/f,this._z=(s+d)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(s-d)/f,this._x=(o+r)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(r-o)/f,this._x=(s+d)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const o=Math.min(1,e/n);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,o=t._y,s=t._z,r=t._w,a=e._x,l=e._y,d=e._z,u=e._w;return this._x=n*u+r*a+o*d-s*l,this._y=o*u+r*l+s*a-n*d,this._z=s*u+r*d+n*l-o*a,this._w=r*u-n*a-o*l-s*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,o=this._y,s=this._z,r=this._w;let a=r*t._w+n*t._x+o*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=o,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*o+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const d=Math.sqrt(l),u=Math.atan2(d,a),h=Math.sin((1-e)*u)/d,c=Math.sin(e*u)/d;return this._w=r*h+this._w*c,this._x=n*h+this._x*c,this._y=o*h+this._y*c,this._z=s*h+this._z*c,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),o=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(t=0,e=0,n=0){Z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*o,this.y=s[1]*e+s[4]*n+s[7]*o,this.z=s[2]*e+s[5]*n+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*o+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*o+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*o+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,o=this.z,s=t.x,r=t.y,a=t.z,l=t.w,d=2*(r*o-a*n),u=2*(a*e-s*o),h=2*(s*n-r*e);return this.x=e+l*d+r*h-a*u,this.y=n+l*u+a*d-s*h,this.z=o+l*h+s*u-r*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*o,this.y=s[1]*e+s[5]*n+s[9]*o,this.z=s[2]*e+s[6]*n+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ve(this.x,t.x,e.x),this.y=Ve(this.y,t.y,e.y),this.z=Ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ve(this.x,t,e),this.y=Ve(this.y,t,e),this.z=Ve(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,o=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=o*l-s*a,this.y=s*r-n*l,this.z=n*a-o*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ar.copy(this).projectOnVector(t),this.sub(ar)}reflect(t){return this.sub(ar.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,o=this.z-t.z;return e*e+n*n+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const o=Math.sin(e)*t;return this.x=o*Math.sin(n),this.y=Math.cos(e)*t,this.z=o*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ar=new Z,xc=new Po;class Li{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Zn):Zn.fromBufferAttribute(s,r),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rs.copy(n.boundingBox)),rs.applyMatrix4(t.matrixWorld),this.union(rs)}const o=t.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(No),as.subVectors(this.max,No),to.subVectors(t.a,No),eo.subVectors(t.b,No),no.subVectors(t.c,No),Mi.subVectors(eo,to),Si.subVectors(no,eo),Ui.subVectors(to,no);let e=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-Ui.z,Ui.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,Ui.z,0,-Ui.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-Ui.y,Ui.x,0];return!cr(e,to,eo,no,as)||(e=[1,0,0,0,1,0,0,0,1],!cr(e,to,eo,no,as))?!1:(cs.crossVectors(Mi,Si),e=[cs.x,cs.y,cs.z],cr(e,to,eo,no,as))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const li=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Zn=new Z,rs=new Li,to=new Z,eo=new Z,no=new Z,Mi=new Z,Si=new Z,Ui=new Z,No=new Z,as=new Z,cs=new Z,Fi=new Z;function cr(i,t,e,n,o){for(let s=0,r=i.length-3;s<=r;s+=3){Fi.fromArray(i,s);const a=o.x*Math.abs(Fi.x)+o.y*Math.abs(Fi.y)+o.z*Math.abs(Fi.z),l=t.dot(Fi),d=e.dot(Fi),u=n.dot(Fi);if(Math.max(-Math.max(l,d,u),Math.min(l,d,u))>a)return!1}return!0}const bd=new Li,Oo=new Z,lr=new Z;class Do{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):bd.setFromPoints(t).getCenter(n);let o=0;for(let s=0,r=t.length;s<r;s++)o=Math.max(o,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Oo.subVectors(t,this.center);const e=Oo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),o=(n-this.radius)*.5;this.center.addScaledVector(Oo,o/n),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Oo.copy(t.center).add(lr)),this.expandByPoint(Oo.copy(t.center).sub(lr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const di=new Z,dr=new Z,ls=new Z,yi=new Z,ur=new Z,ds=new Z,hr=new Z;class $a{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,o){dr.copy(t).add(e).multiplyScalar(.5),ls.copy(e).sub(t).normalize(),yi.copy(this.origin).sub(dr);const s=t.distanceTo(e)*.5,r=-this.direction.dot(ls),a=yi.dot(this.direction),l=-yi.dot(ls),d=yi.lengthSq(),u=Math.abs(1-r*r);let h,c,f,g;if(u>0)if(h=r*l-a,c=r*a-l,g=s*u,h>=0)if(c>=-g)if(c<=g){const x=1/u;h*=x,c*=x,f=h*(h+r*c+2*a)+c*(r*h+c+2*l)+d}else c=s,h=Math.max(0,-(r*c+a)),f=-h*h+c*(c+2*l)+d;else c=-s,h=Math.max(0,-(r*c+a)),f=-h*h+c*(c+2*l)+d;else c<=-g?(h=Math.max(0,-(-r*s+a)),c=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+c*(c+2*l)+d):c<=g?(h=0,c=Math.min(Math.max(-s,-l),s),f=c*(c+2*l)+d):(h=Math.max(0,-(r*s+a)),c=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+c*(c+2*l)+d);else c=r>0?-s:s,h=Math.max(0,-(r*c+a)),f=-h*h+c*(c+2*l)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,h),o&&o.copy(dr).addScaledVector(ls,c),f}intersectSphere(t,e){di.subVectors(t.center,this.origin);const n=di.dot(this.direction),o=di.dot(di)-n*n,s=t.radius*t.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,o,s,r,a,l;const d=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,c=this.origin;return d>=0?(n=(t.min.x-c.x)*d,o=(t.max.x-c.x)*d):(n=(t.max.x-c.x)*d,o=(t.min.x-c.x)*d),u>=0?(s=(t.min.y-c.y)*u,r=(t.max.y-c.y)*u):(s=(t.max.y-c.y)*u,r=(t.min.y-c.y)*u),n>r||s>o||((s>n||isNaN(n))&&(n=s),(r<o||isNaN(o))&&(o=r),h>=0?(a=(t.min.z-c.z)*h,l=(t.max.z-c.z)*h):(a=(t.max.z-c.z)*h,l=(t.min.z-c.z)*h),n>l||a>o)||((a>n||n!==n)&&(n=a),(l<o||o!==o)&&(o=l),o<0)?null:this.at(n>=0?n:o,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,o,s){ur.subVectors(e,t),ds.subVectors(n,t),hr.crossVectors(ur,ds);let r=this.direction.dot(hr),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;yi.subVectors(this.origin,t);const l=a*this.direction.dot(ds.crossVectors(yi,ds));if(l<0)return null;const d=a*this.direction.dot(ur.cross(yi));if(d<0||l+d>r)return null;const u=-a*yi.dot(hr);return u<0?null:this.at(u/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class je{constructor(t,e,n,o,s,r,a,l,d,u,h,c,f,g,x,p){je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,l,d,u,h,c,f,g,x,p)}set(t,e,n,o,s,r,a,l,d,u,h,c,f,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=o,m[1]=s,m[5]=r,m[9]=a,m[13]=l,m[2]=d,m[6]=u,m[10]=h,m[14]=c,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new je().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,o=1/io.setFromMatrixColumn(t,0).length(),s=1/io.setFromMatrixColumn(t,1).length(),r=1/io.setFromMatrixColumn(t,2).length();return e[0]=n[0]*o,e[1]=n[1]*o,e[2]=n[2]*o,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,o=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(o),d=Math.sin(o),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const c=r*u,f=r*h,g=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=d,e[1]=f+g*d,e[5]=c-x*d,e[9]=-a*l,e[2]=x-c*d,e[6]=g+f*d,e[10]=r*l}else if(t.order==="YXZ"){const c=l*u,f=l*h,g=d*u,x=d*h;e[0]=c+x*a,e[4]=g*a-f,e[8]=r*d,e[1]=r*h,e[5]=r*u,e[9]=-a,e[2]=f*a-g,e[6]=x+c*a,e[10]=r*l}else if(t.order==="ZXY"){const c=l*u,f=l*h,g=d*u,x=d*h;e[0]=c-x*a,e[4]=-r*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*u,e[9]=x-c*a,e[2]=-r*d,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const c=r*u,f=r*h,g=a*u,x=a*h;e[0]=l*u,e[4]=g*d-f,e[8]=c*d+x,e[1]=l*h,e[5]=x*d+c,e[9]=f*d-g,e[2]=-d,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const c=r*l,f=r*d,g=a*l,x=a*d;e[0]=l*u,e[4]=x-c*h,e[8]=g*h+f,e[1]=h,e[5]=r*u,e[9]=-a*u,e[2]=-d*u,e[6]=f*h+g,e[10]=c-x*h}else if(t.order==="XZY"){const c=r*l,f=r*d,g=a*l,x=a*d;e[0]=l*u,e[4]=-h,e[8]=d*u,e[1]=c*h+x,e[5]=r*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=x*h+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Td,t,Ed)}lookAt(t,e,n){const o=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),wi.crossVectors(n,On),wi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),wi.crossVectors(n,On)),wi.normalize(),us.crossVectors(On,wi),o[0]=wi.x,o[4]=us.x,o[8]=On.x,o[1]=wi.y,o[5]=us.y,o[9]=On.y,o[2]=wi.z,o[6]=us.z,o[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[4],l=n[8],d=n[12],u=n[1],h=n[5],c=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],S=n[3],M=n[7],v=n[11],C=n[15],b=o[0],E=o[4],P=o[8],w=o[12],_=o[1],T=o[5],I=o[9],U=o[13],F=o[2],W=o[6],k=o[10],N=o[14],G=o[3],q=o[7],V=o[11],z=o[15];return s[0]=r*b+a*_+l*F+d*G,s[4]=r*E+a*T+l*W+d*q,s[8]=r*P+a*I+l*k+d*V,s[12]=r*w+a*U+l*N+d*z,s[1]=u*b+h*_+c*F+f*G,s[5]=u*E+h*T+c*W+f*q,s[9]=u*P+h*I+c*k+f*V,s[13]=u*w+h*U+c*N+f*z,s[2]=g*b+x*_+p*F+m*G,s[6]=g*E+x*T+p*W+m*q,s[10]=g*P+x*I+p*k+m*V,s[14]=g*w+x*U+p*N+m*z,s[3]=S*b+M*_+v*F+C*G,s[7]=S*E+M*T+v*W+C*q,s[11]=S*P+M*I+v*k+C*V,s[15]=S*w+M*U+v*N+C*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],o=t[8],s=t[12],r=t[1],a=t[5],l=t[9],d=t[13],u=t[2],h=t[6],c=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+s*l*h-o*d*h-s*a*c+n*d*c+o*a*f-n*l*f)+x*(+e*l*f-e*d*c+s*r*c-o*r*f+o*d*u-s*l*u)+p*(+e*d*h-e*a*f-s*r*h+n*r*f+s*a*u-n*d*u)+m*(-o*a*u-e*l*h+e*a*c+o*r*h-n*r*c+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],d=t[7],u=t[8],h=t[9],c=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],S=h*p*d-x*c*d+x*l*f-a*p*f-h*l*m+a*c*m,M=g*c*d-u*p*d-g*l*f+r*p*f+u*l*m-r*c*m,v=u*x*d-g*h*d+g*a*f-r*x*f-u*a*m+r*h*m,C=g*h*l-u*x*l-g*a*c+r*x*c+u*a*p-r*h*p,b=e*S+n*M+o*v+s*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return t[0]=S*E,t[1]=(x*c*s-h*p*s-x*o*f+n*p*f+h*o*m-n*c*m)*E,t[2]=(a*p*s-x*l*s+x*o*d-n*p*d-a*o*m+n*l*m)*E,t[3]=(h*l*s-a*c*s-h*o*d+n*c*d+a*o*f-n*l*f)*E,t[4]=M*E,t[5]=(u*p*s-g*c*s+g*o*f-e*p*f-u*o*m+e*c*m)*E,t[6]=(g*l*s-r*p*s-g*o*d+e*p*d+r*o*m-e*l*m)*E,t[7]=(r*c*s-u*l*s+u*o*d-e*c*d-r*o*f+e*l*f)*E,t[8]=v*E,t[9]=(g*h*s-u*x*s-g*n*f+e*x*f+u*n*m-e*h*m)*E,t[10]=(r*x*s-g*a*s+g*n*d-e*x*d-r*n*m+e*a*m)*E,t[11]=(u*a*s-r*h*s-u*n*d+e*h*d+r*n*f-e*a*f)*E,t[12]=C*E,t[13]=(u*x*o-g*h*o+g*n*c-e*x*c-u*n*p+e*h*p)*E,t[14]=(g*a*o-r*x*o-g*n*l+e*x*l+r*n*p-e*a*p)*E,t[15]=(r*h*o-u*a*o+u*n*l-e*h*l-r*n*c+e*a*c)*E,this}scale(t){const e=this.elements,n=t.x,o=t.y,s=t.z;return e[0]*=n,e[4]*=o,e[8]*=s,e[1]*=n,e[5]*=o,e[9]*=s,e[2]*=n,e[6]*=o,e[10]*=s,e[3]*=n,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,o))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),o=Math.sin(e),s=1-n,r=t.x,a=t.y,l=t.z,d=s*r,u=s*a;return this.set(d*r+n,d*a-o*l,d*l+o*a,0,d*a+o*l,u*a+n,u*l-o*r,0,d*l-o*a,u*l+o*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,o,s,r){return this.set(1,n,s,0,t,1,r,0,e,o,1,0,0,0,0,1),this}compose(t,e,n){const o=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,d=s+s,u=r+r,h=a+a,c=s*d,f=s*u,g=s*h,x=r*u,p=r*h,m=a*h,S=l*d,M=l*u,v=l*h,C=n.x,b=n.y,E=n.z;return o[0]=(1-(x+m))*C,o[1]=(f+v)*C,o[2]=(g-M)*C,o[3]=0,o[4]=(f-v)*b,o[5]=(1-(c+m))*b,o[6]=(p+S)*b,o[7]=0,o[8]=(g+M)*E,o[9]=(p-S)*E,o[10]=(1-(c+x))*E,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,n){const o=this.elements;let s=io.set(o[0],o[1],o[2]).length();const r=io.set(o[4],o[5],o[6]).length(),a=io.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],Jn.copy(this);const d=1/s,u=1/r,h=1/a;return Jn.elements[0]*=d,Jn.elements[1]*=d,Jn.elements[2]*=d,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=h,Jn.elements[9]*=h,Jn.elements[10]*=h,e.setFromRotationMatrix(Jn),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,o,s,r,a=mi){const l=this.elements,d=2*s/(e-t),u=2*s/(n-o),h=(e+t)/(e-t),c=(n+o)/(n-o);let f,g;if(a===mi)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===Xs)f=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,o,s,r,a=mi){const l=this.elements,d=1/(e-t),u=1/(n-o),h=1/(r-s),c=(e+t)*d,f=(n+o)*u;let g,x;if(a===mi)g=(r+s)*h,x=-2*h;else if(a===Xs)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*d,l[4]=0,l[8]=0,l[12]=-c,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<16;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const io=new Z,Jn=new je,Td=new Z(0,0,0),Ed=new Z(1,1,1),wi=new Z,us=new Z,On=new Z,_c=new je,vc=new Po;class oi{constructor(t=0,e=0,n=0,o=oi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,o=this._order){return this._x=t,this._y=e,this._z=n,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const o=t.elements,s=o[0],r=o[4],a=o[8],l=o[1],d=o[5],u=o[9],h=o[2],c=o[6],f=o[10];switch(e){case"XYZ":this._y=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(c,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,d)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,d)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(c,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,d));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ve(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(c,d),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _c.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_c,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vc.setFromEuler(this),this.setFromQuaternion(vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oi.DEFAULT_ORDER="XYZ";class qa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ad=0;const Mc=new Z,oo=new Po,ui=new je,hs=new Z,zo=new Z,Cd=new Z,Rd=new Po,Sc=new Z(1,0,0),yc=new Z(0,1,0),wc=new Z(0,0,1),bc={type:"added"},Pd={type:"removed"},so={type:"childadded",child:null},fr={type:"childremoved",child:null};class xn extends Co{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Ro(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();const t=new Z,e=new oi,n=new Po,o=new Z(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new je},normalMatrix:{value:new ze}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return oo.setFromAxisAngle(t,e),this.quaternion.multiply(oo),this}rotateOnWorldAxis(t,e){return oo.setFromAxisAngle(t,e),this.quaternion.premultiply(oo),this}rotateX(t){return this.rotateOnAxis(Sc,t)}rotateY(t){return this.rotateOnAxis(yc,t)}rotateZ(t){return this.rotateOnAxis(wc,t)}translateOnAxis(t,e){return Mc.copy(t).applyQuaternion(this.quaternion),this.position.add(Mc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sc,t)}translateY(t){return this.translateOnAxis(yc,t)}translateZ(t){return this.translateOnAxis(wc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hs.copy(t):hs.set(t,e,n);const o=this.parent;this.updateWorldMatrix(!0,!1),zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(zo,hs,this.up):ui.lookAt(hs,zo,this.up),this.quaternion.setFromRotationMatrix(ui),o&&(ui.extractRotation(o.matrixWorld),oo.setFromRotationMatrix(ui),this.quaternion.premultiply(oo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bc),so.child=t,this.dispatchEvent(so),so.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pd),fr.child=t,this.dispatchEvent(fr),fr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bc),so.child=t,this.dispatchEvent(so),so.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,o=this.children.length;n<o;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,t,Cd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,Rd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let d=0,u=l.length;d<u;d++){const h=l[d];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,d=this.material.length;l<d;l++)a.push(s(t.materials,this.material[l]));o.material=a}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];o.animations.push(s(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),d=r(t.textures),u=r(t.images),h=r(t.shapes),c=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),d.length>0&&(n.textures=d),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),c.length>0&&(n.skeletons=c),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=o,n;function r(a){const l=[];for(const d in a){const u=a[d];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const o=t.children[n];this.add(o.clone())}return this}}xn.DEFAULT_UP=new Z(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kn=new Z,hi=new Z,pr=new Z,fi=new Z,ro=new Z,ao=new Z,Tc=new Z,mr=new Z,gr=new Z,xr=new Z,_r=new tn,vr=new tn,Mr=new tn;class Wn{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,o){o.subVectors(n,e),Kn.subVectors(t,e),o.cross(Kn);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,e,n,o,s){Kn.subVectors(o,e),hi.subVectors(n,e),pr.subVectors(t,e);const r=Kn.dot(Kn),a=Kn.dot(hi),l=Kn.dot(pr),d=hi.dot(hi),u=hi.dot(pr),h=r*d-a*a;if(h===0)return s.set(0,0,0),null;const c=1/h,f=(d*l-a*u)*c,g=(r*u-a*l)*c;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,o){return this.getBarycoord(t,e,n,o,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,o,s,r,a,l){return this.getBarycoord(t,e,n,o,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fi.x),l.addScaledVector(r,fi.y),l.addScaledVector(a,fi.z),l)}static getInterpolatedAttribute(t,e,n,o,s,r){return _r.setScalar(0),vr.setScalar(0),Mr.setScalar(0),_r.fromBufferAttribute(t,e),vr.fromBufferAttribute(t,n),Mr.fromBufferAttribute(t,o),r.setScalar(0),r.addScaledVector(_r,s.x),r.addScaledVector(vr,s.y),r.addScaledVector(Mr,s.z),r}static isFrontFacing(t,e,n,o){return Kn.subVectors(n,e),hi.subVectors(t,e),Kn.cross(hi).dot(o)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,o){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,n,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Kn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Wn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,o,s){return Wn.getInterpolation(t,this.a,this.b,this.c,e,n,o,s)}containsPoint(t){return Wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,o=this.b,s=this.c;let r,a;ro.subVectors(o,n),ao.subVectors(s,n),mr.subVectors(t,n);const l=ro.dot(mr),d=ao.dot(mr);if(l<=0&&d<=0)return e.copy(n);gr.subVectors(t,o);const u=ro.dot(gr),h=ao.dot(gr);if(u>=0&&h<=u)return e.copy(o);const c=l*h-u*d;if(c<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(n).addScaledVector(ro,r);xr.subVectors(t,s);const f=ro.dot(xr),g=ao.dot(xr);if(g>=0&&f<=g)return e.copy(s);const x=f*d-l*g;if(x<=0&&d>=0&&g<=0)return a=d/(d-g),e.copy(n).addScaledVector(ao,a);const p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return Tc.subVectors(s,o),a=(h-u)/(h-u+(f-g)),e.copy(o).addScaledVector(Tc,a);const m=1/(p+x+c);return r=x*m,a=c*m,e.copy(n).addScaledVector(ro,r).addScaledVector(ao,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const n0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},fs={h:0,s:0,l:0};function Sr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ge{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Je.toWorkingColorSpace(this,e),this}setRGB(t,e,n,o=Je.workingColorSpace){return this.r=t,this.g=e,this.b=n,Je.toWorkingColorSpace(this,o),this}setHSL(t,e,n,o=Je.workingColorSpace){if(t=fd(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Sr(r,s,t+1/3),this.g=Sr(r,s,t),this.b=Sr(r,s,t-1/3)}return Je.toWorkingColorSpace(this,o),this}setStyle(t,e=$e){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const n=n0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Mo(t.r),this.g=Mo(t.g),this.b=Mo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return Je.fromWorkingColorSpace(Rn.copy(this),t),Math.round(Ve(Rn.r*255,0,255))*65536+Math.round(Ve(Rn.g*255,0,255))*256+Math.round(Ve(Rn.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Je.workingColorSpace){Je.fromWorkingColorSpace(Rn.copy(this),e);const n=Rn.r,o=Rn.g,s=Rn.b,r=Math.max(n,o,s),a=Math.min(n,o,s);let l,d;const u=(a+r)/2;if(a===r)l=0,d=0;else{const h=r-a;switch(d=u<=.5?h/(r+a):h/(2-r-a),r){case n:l=(o-s)/h+(o<s?6:0);break;case o:l=(s-n)/h+2;break;case s:l=(n-o)/h+4;break}l/=6}return t.h=l,t.s=d,t.l=u,t}getRGB(t,e=Je.workingColorSpace){return Je.fromWorkingColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=$e){Je.fromWorkingColorSpace(Rn.copy(this),t);const e=Rn.r,n=Rn.g,o=Rn.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(o*255)})`}offsetHSL(t,e,n){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(fs);const n=or(bi.h,fs.h,e),o=or(bi.s,fs.s,e),s=or(bi.l,fs.l,e);return this.setHSL(n,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*o,this.g=s[1]*e+s[4]*n+s[7]*o,this.b=s[2]*e+s[5]*n+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new Ge;Ge.NAMES=n0;let Dd=0;class Io extends Co{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Ro(),this.name="",this.type="Material",this.blending=_o,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$r,this.blendDst=qr,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=So,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(n):o&&o.isVector3&&n&&n.isVector3?o.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_o&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$r&&(n.blendSrc=this.blendSrc),this.blendDst!==qr&&(n.blendDst=this.blendDst),this.blendEquation!==Vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==So&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function o(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(e){const s=o(t.textures),r=o(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const o=e.length;n=new Array(o);for(let s=0;s!==o;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Za extends Io{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const mn=new Z,ps=new Kt;let Id=0;class Le{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Id++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hc,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=e.array[n+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ps.fromBufferAttribute(this,e),ps.applyMatrix3(t),this.setXY(e,ps.x,ps.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fo(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Un(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fo(e,this.array)),e}setX(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fo(e,this.array)),e}setY(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fo(e,this.array)),e}setW(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,o){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array),o=Un(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this}setXYZW(t,e,n,o,s){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array),o=Un(o,this.array),s=Un(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hc&&(t.usage=this.usage),t}}class i0 extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class o0 extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ze extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ld=0;const Vn=new je,yr=new xn,co=new Z,zn=new Li,Bo=new Li,Tn=new Z;class qe extends Co{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Ro(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(t0(t)?o0:i0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ze().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return yr.lookAt(t),yr.updateMatrix(),this.applyMatrix4(yr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let o=0,s=t.length;o<s;o++){const r=t[o];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ze(n,3))}else{const n=Math.min(t.length,e.count);for(let o=0;o<n;o++){const s=t[o];e.setXYZ(o,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,o=e.length;n<o;n++){const s=e[n];zn.setFromBufferAttribute(s),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Do);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){const n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];Bo.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(zn.min,Bo.min),zn.expandByPoint(Tn),Tn.addVectors(zn.max,Bo.max),zn.expandByPoint(Tn)):(zn.expandByPoint(Bo.min),zn.expandByPoint(Bo.max))}zn.getCenter(n);let o=0;for(let s=0,r=t.count;s<r;s++)Tn.fromBufferAttribute(t,s),o=Math.max(o,n.distanceToSquared(Tn));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],l=this.morphTargetsRelative;for(let d=0,u=a.count;d<u;d++)Tn.fromBufferAttribute(a,d),l&&(co.fromBufferAttribute(t,d),Tn.add(co)),o=Math.max(o,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,o=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new Z,l[P]=new Z;const d=new Z,u=new Z,h=new Z,c=new Kt,f=new Kt,g=new Kt,x=new Z,p=new Z;function m(P,w,_){d.fromBufferAttribute(n,P),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,_),c.fromBufferAttribute(s,P),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,_),u.sub(d),h.sub(d),f.sub(c),g.sub(c);const T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(T),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(T),a[P].add(x),a[w].add(x),a[_].add(x),l[P].add(p),l[w].add(p),l[_].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,w=S.length;P<w;++P){const _=S[P],T=_.start,I=_.count;for(let U=T,F=T+I;U<F;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const M=new Z,v=new Z,C=new Z,b=new Z;function E(P){C.fromBufferAttribute(o,P),b.copy(C);const w=a[P];M.copy(w),M.sub(C.multiplyScalar(C.dot(w))).normalize(),v.crossVectors(b,w);const T=v.dot(l[P])<0?-1:1;r.setXYZW(P,M.x,M.y,M.z,T)}for(let P=0,w=S.length;P<w;++P){const _=S[P],T=_.start,I=_.count;for(let U=T,F=T+I;U<F;U+=3)E(t.getX(U+0)),E(t.getX(U+1)),E(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let c=0,f=n.count;c<f;c++)n.setXYZ(c,0,0,0);const o=new Z,s=new Z,r=new Z,a=new Z,l=new Z,d=new Z,u=new Z,h=new Z;if(t)for(let c=0,f=t.count;c<f;c+=3){const g=t.getX(c+0),x=t.getX(c+1),p=t.getX(c+2);o.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),u.subVectors(r,s),h.subVectors(o,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),d.fromBufferAttribute(n,p),a.add(u),l.add(u),d.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,d.x,d.y,d.z)}else for(let c=0,f=e.count;c<f;c+=3)o.fromBufferAttribute(e,c+0),s.fromBufferAttribute(e,c+1),r.fromBufferAttribute(e,c+2),u.subVectors(r,s),h.subVectors(o,s),u.cross(h),n.setXYZ(c+0,u.x,u.y,u.z),n.setXYZ(c+1,u.x,u.y,u.z),n.setXYZ(c+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(a,l){const d=a.array,u=a.itemSize,h=a.normalized,c=new d.constructor(l.length*u);let f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let m=0;m<u;m++)c[g++]=d[f++]}return new Le(c,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new qe,n=this.index.array,o=this.attributes;for(const a in o){const l=o[a],d=t(l,n);e.setAttribute(a,d)}const s=this.morphAttributes;for(const a in s){const l=[],d=s[a];for(let u=0,h=d.length;u<h;u++){const c=d[u],f=t(c,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const d=r[a];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const d in l)l[d]!==void 0&&(t[d]=l[d]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const d=n[l];t.data.attributes[l]=d.toJSON(t.data)}const o={};let s=!1;for(const l in this.morphAttributes){const d=this.morphAttributes[l],u=[];for(let h=0,c=d.length;h<c;h++){const f=d[h];u.push(f.toJSON(t.data))}u.length>0&&(o[l]=u,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const o=t.attributes;for(const d in o){const u=o[d];this.setAttribute(d,u.clone(e))}const s=t.morphAttributes;for(const d in s){const u=[],h=s[d];for(let c=0,f=h.length;c<f;c++)u.push(h[c].clone(e));this.morphAttributes[d]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let d=0,u=r.length;d<u;d++){const h=r[d];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ec=new je,Ni=new $a,ms=new Do,Ac=new Z,gs=new Z,xs=new Z,_s=new Z,wr=new Z,vs=new Z,Cc=new Z,Ms=new Z;class H extends xn{constructor(t=new qe,e=new Za){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,o=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(o,t);const a=this.morphTargetInfluences;if(s&&a){vs.set(0,0,0);for(let l=0,d=s.length;l<d;l++){const u=a[l],h=s[l];u!==0&&(wr.fromBufferAttribute(h,t),r?vs.addScaledVector(wr,u):vs.addScaledVector(wr.sub(e),u))}e.add(vs)}return e}raycast(t,e){const n=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(s),Ni.copy(t.ray).recast(t.near),!(ms.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(ms,Ac)===null||Ni.origin.distanceToSquared(Ac)>(t.far-t.near)**2))&&(Ec.copy(s).invert(),Ni.copy(t.ray).applyMatrix4(Ec),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,n){let o;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,d=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,c=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=c.length;g<x;g++){const p=c[g],m=r[p.materialIndex],S=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=S,C=M;v<C;v+=3){const b=a.getX(v),E=a.getX(v+1),P=a.getX(v+2);o=Ss(this,m,t,n,d,u,h,b,E,P),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const S=a.getX(p),M=a.getX(p+1),v=a.getX(p+2);o=Ss(this,r,t,n,d,u,h,S,M,v),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=c.length;g<x;g++){const p=c[g],m=r[p.materialIndex],S=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=S,C=M;v<C;v+=3){const b=v,E=v+1,P=v+2;o=Ss(this,m,t,n,d,u,h,b,E,P),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const S=p,M=p+1,v=p+2;o=Ss(this,r,t,n,d,u,h,S,M,v),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}}}function Ud(i,t,e,n,o,s,r,a){let l;if(t.side===Ln?l=n.intersectTriangle(r,s,o,!0,a):l=n.intersectTriangle(o,s,r,t.side===Ii,a),l===null)return null;Ms.copy(a),Ms.applyMatrix4(i.matrixWorld);const d=e.ray.origin.distanceTo(Ms);return d<e.near||d>e.far?null:{distance:d,point:Ms.clone(),object:i}}function Ss(i,t,e,n,o,s,r,a,l,d){i.getVertexPosition(a,gs),i.getVertexPosition(l,xs),i.getVertexPosition(d,_s);const u=Ud(i,t,e,n,gs,xs,_s,Cc);if(u){const h=new Z;Wn.getBarycoord(Cc,gs,xs,_s,h),o&&(u.uv=Wn.getInterpolatedAttribute(o,a,l,d,h,new Kt)),s&&(u.uv1=Wn.getInterpolatedAttribute(s,a,l,d,h,new Kt)),r&&(u.normal=Wn.getInterpolatedAttribute(r,a,l,d,h,new Z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const c={a,b:l,c:d,normal:new Z,materialIndex:0};Wn.getNormal(gs,xs,_s,c.normal),u.face=c,u.barycoord=h}return u}class ue extends qe{constructor(t=1,e=1,n=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const l=[],d=[],u=[],h=[];let c=0,f=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,o,r,2),g("x","z","y",1,-1,t,n,-e,o,r,3),g("x","y","z",1,-1,t,e,n,o,s,4),g("x","y","z",-1,-1,t,e,-n,o,s,5),this.setIndex(l),this.setAttribute("position",new Ze(d,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(h,2));function g(x,p,m,S,M,v,C,b,E,P,w){const _=v/E,T=C/P,I=v/2,U=C/2,F=b/2,W=E+1,k=P+1;let N=0,G=0;const q=new Z;for(let V=0;V<k;V++){const z=V*T-U;for(let $=0;$<W;$++){const lt=$*_-I;q[x]=lt*S,q[p]=z*M,q[m]=F,d.push(q.x,q.y,q.z),q[x]=0,q[p]=0,q[m]=b>0?1:-1,u.push(q.x,q.y,q.z),h.push($/E),h.push(1-V/P),N+=1}}for(let V=0;V<P;V++)for(let z=0;z<E;z++){const $=c+z+W*V,lt=c+z+W*(V+1),Y=c+(z+1)+W*(V+1),it=c+(z+1)+W*V;l.push($,lt,it),l.push(lt,Y,it),G+=6}a.addGroup(f,G,w),f+=G,c+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ue(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ao(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const o=i[e][n];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=o.clone():Array.isArray(o)?t[e][n]=o.slice():t[e][n]=o}}return t}function Dn(i){const t={};for(let e=0;e<i.length;e++){const n=Ao(i[e]);for(const o in n)t[o]=n[o]}return t}function Fd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function s0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Je.workingColorSpace}const Nd={clone:Ao,merge:Dn};var Od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vi extends Io{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Od,this.fragmentShader=zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ao(t.uniforms),this.uniformsGroups=Fd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?e.uniforms[o]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[o]={type:"m4",value:r.toArray()}:e.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const o in this.extensions)this.extensions[o]===!0&&(n[o]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class r0 extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ti=new Z,Rc=new Kt,Pc=new Kt;class Bn extends r0{constructor(t=50,e=1,n=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,Rc,Pc),e.subVectors(Pc,Rc)}setViewOffset(t,e,n,o,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ks*.5*this.fov)/this.zoom,n=2*e,o=this.aspect*n,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,d=r.fullHeight;s+=r.offsetX*o/l,e-=r.offsetY*n/d,o*=r.width/l,n*=r.height/d}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const lo=-90,uo=1;class Bd extends xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Bn(lo,uo,t,e);o.layers=this.layers,this.add(o);const s=new Bn(lo,uo,t,e);s.layers=this.layers,this.add(s);const r=new Bn(lo,uo,t,e);r.layers=this.layers,this.add(r);const a=new Bn(lo,uo,t,e);a.layers=this.layers,this.add(a);const l=new Bn(lo,uo,t,e);l.layers=this.layers,this.add(l);const d=new Bn(lo,uo,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,o,s,r,a,l]=e;for(const d of e)this.remove(d);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,d,u]=this.children,h=t.getRenderTarget(),c=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,o),t.render(e,s),t.setRenderTarget(n,1,o),t.render(e,r),t.setRenderTarget(n,2,o),t.render(e,a),t.setRenderTarget(n,3,o),t.render(e,l),t.setRenderTarget(n,4,o),t.render(e,d),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,o),t.render(e,u),t.setRenderTarget(h,c,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class a0 extends En{constructor(t,e,n,o,s,r,a,l,d,u){t=t!==void 0?t:[],e=e!==void 0?e:yo,super(t,e,n,o,s,r,a,l,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Gd extends Ji{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},o=[n,n,n,n,n,n];this.texture=new a0(o,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ni}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ue(5,5,5),s=new vi({name:"CubemapFromEquirect",uniforms:Ao(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:Ci});s.uniforms.tEquirect.value=e;const r=new H(o,s),a=e.minFilter;return e.minFilter===$i&&(e.minFilter=ni),new Bd(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,o){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,o);t.setRenderTarget(s)}}class fe extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hd={type:"move"};class br{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let o=null,s=null,r=null;const a=this._targetRay,l=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){r=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),m=this._getHandJoint(d,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=d.joints["index-finger-tip"],h=d.joints["thumb-tip"],c=u.position.distanceTo(h.position),f=.02,g=.005;d.inputState.pinching&&c>f+g?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&c<=f-g&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(o=e.getPose(t.targetRaySpace,n),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hd)))}return a!==null&&(a.visible=o!==null),l!==null&&(l.visible=s!==null),d!==null&&(d.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ja{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(t),this.density=e}clone(){return new Ja(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class kd extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Vd extends En{constructor(t=null,e=1,n=1,o,s,r,a,l,d=Gn,u=Gn,h,c){super(null,r,a,l,d,u,o,s,h,c),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dc extends Le{constructor(t,e,n,o=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ho=new je,Ic=new je,ys=[],Lc=new Li,Wd=new je,Go=new H,Ho=new Do;class ws extends H{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<n;o++)this.setMatrixAt(o,Wd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ho),Lc.copy(t.boundingBox).applyMatrix4(ho),this.boundingBox.union(Lc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Do),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ho),Ho.copy(t.boundingSphere).applyMatrix4(ho),this.boundingSphere.union(Ho)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,o=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=o[r+a]}raycast(t,e){const n=this.matrixWorld,o=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ho.copy(this.boundingSphere),Ho.applyMatrix4(n),t.ray.intersectsSphere(Ho)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,ho),Ic.multiplyMatrices(n,ho),Go.matrixWorld=Ic,Go.raycast(t,ys);for(let r=0,a=ys.length;r<a;r++){const l=ys[r];l.instanceId=s,l.object=this,e.push(l)}ys.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Dc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,o=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vd(new Float32Array(o*this.count),o,this.count,ka,ii));const s=this.morphTexture.source.data.data;let r=0;for(let d=0;d<n.length;d++)r+=n[d];const a=this.geometry.morphTargetsRelative?1:1-r,l=o*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Tr=new Z,Xd=new Z,Yd=new ze;class Hi{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,o){return this.normal.set(t,e,n),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const o=Tr.subVectors(n,e).cross(Xd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Tr),o=this.normal.dot(n);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Yd.getNormalMatrix(t),o=this.coplanarPoint(Tr).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Oi=new Do,bs=new Z;class Ka{constructor(t=new Hi,e=new Hi,n=new Hi,o=new Hi,s=new Hi,r=new Hi){this.planes=[t,e,n,o,s,r]}set(t,e,n,o,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi){const n=this.planes,o=t.elements,s=o[0],r=o[1],a=o[2],l=o[3],d=o[4],u=o[5],h=o[6],c=o[7],f=o[8],g=o[9],x=o[10],p=o[11],m=o[12],S=o[13],M=o[14],v=o[15];if(n[0].setComponents(l-s,c-d,p-f,v-m).normalize(),n[1].setComponents(l+s,c+d,p+f,v+m).normalize(),n[2].setComponents(l+r,c+u,p+g,v+S).normalize(),n[3].setComponents(l-r,c-u,p-g,v-S).normalize(),n[4].setComponents(l-a,c-h,p-x,v-M).normalize(),e===mi)n[5].setComponents(l+a,c+h,p+x,v+M).normalize();else if(e===Xs)n[5].setComponents(a,h,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){return Oi.center.set(0,0,0),Oi.radius=.7071067811865476,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){const e=this.planes,n=t.center,o=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const o=e[n];if(bs.x=o.normal.x>0?t.max.x:t.min.x,bs.y=o.normal.y>0?t.max.y:t.min.y,bs.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(bs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class c0 extends Io{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ys=new Z,$s=new Z,Uc=new je,ko=new $a,Ts=new Do,Er=new Z,Fc=new Z;class $d extends xn{constructor(t=new qe,e=new c0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let o=1,s=e.count;o<s;o++)Ys.fromBufferAttribute(e,o-1),$s.fromBufferAttribute(e,o),n[o]=n[o-1],n[o]+=Ys.distanceTo($s);t.setAttribute("lineDistance",new Ze(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,o=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ts.copy(n.boundingSphere),Ts.applyMatrix4(o),Ts.radius+=s,t.ray.intersectsSphere(Ts)===!1)return;Uc.copy(o).invert(),ko.copy(t.ray).applyMatrix4(Uc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,d=this.isLineSegments?2:1,u=n.index,c=n.attributes.position;if(u!==null){const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let x=f,p=g-1;x<p;x+=d){const m=u.getX(x),S=u.getX(x+1),M=Es(this,t,ko,l,m,S,x);M&&e.push(M)}if(this.isLineLoop){const x=u.getX(g-1),p=u.getX(f),m=Es(this,t,ko,l,x,p,g-1);m&&e.push(m)}}else{const f=Math.max(0,r.start),g=Math.min(c.count,r.start+r.count);for(let x=f,p=g-1;x<p;x+=d){const m=Es(this,t,ko,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=Es(this,t,ko,l,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Es(i,t,e,n,o,s,r){const a=i.geometry.attributes.position;if(Ys.fromBufferAttribute(a,o),$s.fromBufferAttribute(a,s),e.distanceSqToSegment(Ys,$s,Er,Fc)>n)return;Er.applyMatrix4(i.matrixWorld);const d=t.ray.origin.distanceTo(Er);if(!(d<t.near||d>t.far))return{distance:d,point:Fc.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const Nc=new Z,Oc=new Z;class qd extends $d{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let o=0,s=e.count;o<s;o+=2)Nc.fromBufferAttribute(e,o),Oc.fromBufferAttribute(e,o+1),n[o]=o===0?0:n[o-1],n[o+1]=n[o]+Nc.distanceTo(Oc);t.setAttribute("lineDistance",new Ze(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ve extends En{constructor(t,e,n,o,s,r,a,l,d){super(t,e,n,o,s,r,a,l,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class l0 extends En{constructor(t,e,n,o,s,r,a,l,d,u=vo){if(u!==vo&&u!==To)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===vo&&(n=Zi),n===void 0&&u===To&&(n=bo),super(null,o,s,r,a,l,u,n,d),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Gn,this.minFilter=l!==void 0?l:Gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ya(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,o=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(o),e.push(s),o=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let o=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let a=0,l=s-1,d;for(;a<=l;)if(o=Math.floor(a+(l-a)/2),d=n[o]-r,d<0)a=o+1;else if(d>0)l=o-1;else{l=o;break}if(o=l,n[o]===r)return o/(s-1);const u=n[o],c=n[o+1]-u,f=(r-u)/c;return(o+f)/(s-1)}getTangent(t,e){let o=t-1e-4,s=t+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),a=this.getPoint(s),l=e||(r.isVector2?new Kt:new Z);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new Z,o=[],s=[],r=[],a=new Z,l=new je;for(let f=0;f<=t;f++){const g=f/t;o[f]=this.getTangentAt(g,new Z)}s[0]=new Z,r[0]=new Z;let d=Number.MAX_VALUE;const u=Math.abs(o[0].x),h=Math.abs(o[0].y),c=Math.abs(o[0].z);u<=d&&(d=u,n.set(1,0,0)),h<=d&&(d=h,n.set(0,1,0)),c<=d&&n.set(0,0,1),a.crossVectors(o[0],n).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(o[f-1],o[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ve(o[f-1].dot(o[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(o[f],s[f])}if(e===!0){let f=Math.acos(Ve(s[0].dot(s[t]),-1,1));f/=t,o[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(o[g],f*g)),r[g].crossVectors(o[g],s[g])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ja extends ai{constructor(t=0,e=0,n=1,o=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Kt){const n=e,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),d=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),c=l-this.aX,f=d-this.aY;l=c*u-f*h+this.aX,d=c*h+f*u+this.aY}return n.set(l,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Zd extends ja{constructor(t,e,n,o,s,r){super(t,e,n,n,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Qa(){let i=0,t=0,e=0,n=0;function o(s,r,a,l){i=s,t=a,e=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,d){o(r,a,d*(a-s),d*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,d,u,h){let c=(r-s)/d-(a-s)/(d+u)+(a-r)/u,f=(a-r)/u-(l-r)/(u+h)+(l-a)/h;c*=u,f*=u,o(r,a,c,f)},calc:function(s){const r=s*s,a=r*s;return i+t*s+e*r+n*a}}}const As=new Z,Ar=new Qa,Cr=new Qa,Rr=new Qa;class Jd extends ai{constructor(t=[],e=!1,n="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=o}getPoint(t,e=new Z){const n=e,o=this.points,s=o.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let d,u;this.closed||a>0?d=o[(a-1)%s]:(As.subVectors(o[0],o[1]).add(o[0]),d=As);const h=o[a%s],c=o[(a+1)%s];if(this.closed||a+2<s?u=o[(a+2)%s]:(As.subVectors(o[s-1],o[s-2]).add(o[s-1]),u=As),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(d.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(c),f),p=Math.pow(c.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Ar.initNonuniformCatmullRom(d.x,h.x,c.x,u.x,g,x,p),Cr.initNonuniformCatmullRom(d.y,h.y,c.y,u.y,g,x,p),Rr.initNonuniformCatmullRom(d.z,h.z,c.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(Ar.initCatmullRom(d.x,h.x,c.x,u.x,this.tension),Cr.initCatmullRom(d.y,h.y,c.y,u.y,this.tension),Rr.initCatmullRom(d.z,h.z,c.z,u.z,this.tension));return n.set(Ar.calc(l),Cr.calc(l),Rr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new Z().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function zc(i,t,e,n,o){const s=(n-t)*.5,r=(o-e)*.5,a=i*i,l=i*a;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*a+s*i+e}function Kd(i,t){const e=1-i;return e*e*t}function jd(i,t){return 2*(1-i)*i*t}function Qd(i,t){return i*i*t}function Yo(i,t,e,n){return Kd(i,t)+jd(i,e)+Qd(i,n)}function tu(i,t){const e=1-i;return e*e*e*t}function eu(i,t){const e=1-i;return 3*e*e*i*t}function nu(i,t){return 3*(1-i)*i*i*t}function iu(i,t){return i*i*i*t}function $o(i,t,e,n,o){return tu(i,t)+eu(i,e)+nu(i,n)+iu(i,o)}class d0 extends ai{constructor(t=new Kt,e=new Kt,n=new Kt,o=new Kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new Kt){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set($o(t,o.x,s.x,r.x,a.x),$o(t,o.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ou extends ai{constructor(t=new Z,e=new Z,n=new Z,o=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new Z){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set($o(t,o.x,s.x,r.x,a.x),$o(t,o.y,s.y,r.y,a.y),$o(t,o.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class u0 extends ai{constructor(t=new Kt,e=new Kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Kt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class su extends ai{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class h0 extends ai{constructor(t=new Kt,e=new Kt,n=new Kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Kt){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(Yo(t,o.x,s.x,r.x),Yo(t,o.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ru extends ai{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(Yo(t,o.x,s.x,r.x),Yo(t,o.y,s.y,r.y),Yo(t,o.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class f0 extends ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Kt){const n=e,o=this.points,s=(o.length-1)*t,r=Math.floor(s),a=s-r,l=o[r===0?r:r-1],d=o[r],u=o[r>o.length-2?o.length-1:r+1],h=o[r>o.length-3?o.length-1:r+2];return n.set(zc(a,l.x,d.x,u.x,h.x),zc(a,l.y,d.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new Kt().fromArray(o))}return this}}var Ia=Object.freeze({__proto__:null,ArcCurve:Zd,CatmullRomCurve3:Jd,CubicBezierCurve:d0,CubicBezierCurve3:ou,EllipseCurve:ja,LineCurve:u0,LineCurve3:su,QuadraticBezierCurve:h0,QuadraticBezierCurve3:ru,SplineCurve:f0});class au extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ia[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=n){const r=o[s]-n,a=this.curves[s],l=a.getLength(),d=l===0?0:1-r/l;return a.getPointAt(d,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,o=this.curves.length;n<o;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let o=0,s=this.curves;o<s.length;o++){const r=s[o],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let d=0;d<l.length;d++){const u=l[d];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const o=this.curves[e];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(new Ia[o.type]().fromJSON(o))}return this}}class qs extends au{constructor(t){super(),this.type="Path",this.currentPoint=new Kt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new u0(this.currentPoint.clone(),new Kt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,o){const s=new h0(this.currentPoint.clone(),new Kt(t,e),new Kt(n,o));return this.curves.push(s),this.currentPoint.set(n,o),this}bezierCurveTo(t,e,n,o,s,r){const a=new d0(this.currentPoint.clone(),new Kt(t,e),new Kt(n,o),new Kt(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new f0(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,o,s,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,o,s,r),this}absarc(t,e,n,o,s,r){return this.absellipse(t,e,n,n,o,s,r),this}ellipse(t,e,n,o,s,r,a,l){const d=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+d,e+u,n,o,s,r,a,l),this}absellipse(t,e,n,o,s,r,a,l){const d=new ja(t,e,n,o,s,r,a,l);if(this.curves.length>0){const h=d.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(d);const u=d.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class tc extends qe{constructor(t=[new Kt(0,-.5),new Kt(.5,0),new Kt(0,.5)],e=12,n=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:o},e=Math.floor(e),o=Ve(o,0,Math.PI*2);const s=[],r=[],a=[],l=[],d=[],u=1/e,h=new Z,c=new Kt,f=new Z,g=new Z,x=new Z;let p=0,m=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let S=0;S<=e;S++){const M=n+S*u*o,v=Math.sin(M),C=Math.cos(M);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*v,h.y=t[b].y,h.z=t[b].x*C,r.push(h.x,h.y,h.z),c.x=S/e,c.y=b/(t.length-1),a.push(c.x,c.y);const E=l[3*b+0]*v,P=l[3*b+1],w=l[3*b+0]*C;d.push(E,P,w)}}for(let S=0;S<e;S++)for(let M=0;M<t.length-1;M++){const v=M+S*t.length,C=v,b=v+t.length,E=v+t.length+1,P=v+1;s.push(C,b,P),s.push(E,P,b)}this.setIndex(s),this.setAttribute("position",new Ze(r,3)),this.setAttribute("uv",new Ze(a,2)),this.setAttribute("normal",new Ze(d,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tc(t.points,t.segments,t.phiStart,t.phiLength)}}class Wi extends tc{constructor(t=1,e=1,n=4,o=8){const s=new qs;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),o),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:o}}static fromJSON(t){return new Wi(t.radius,t.length,t.capSegments,t.radialSegments)}}class ec extends qe{constructor(t=1,e=32,n=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:o},e=Math.max(3,e);const s=[],r=[],a=[],l=[],d=new Z,u=new Kt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,c=3;h<=e;h++,c+=3){const f=n+h/e*o;d.x=t*Math.cos(f),d.y=t*Math.sin(f),r.push(d.x,d.y,d.z),a.push(0,0,1),u.x=(r[c]/t+1)/2,u.y=(r[c+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ze(r,3)),this.setAttribute("normal",new Ze(a,3)),this.setAttribute("uv",new Ze(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ec(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class te extends qe{constructor(t=1,e=1,n=1,o=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const d=this;o=Math.floor(o),s=Math.floor(s);const u=[],h=[],c=[],f=[];let g=0;const x=[],p=n/2;let m=0;S(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ze(h,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(f,2));function S(){const v=new Z,C=new Z;let b=0;const E=(e-t)/n;for(let P=0;P<=s;P++){const w=[],_=P/s,T=_*(e-t)+t;for(let I=0;I<=o;I++){const U=I/o,F=U*l+a,W=Math.sin(F),k=Math.cos(F);C.x=T*W,C.y=-_*n+p,C.z=T*k,h.push(C.x,C.y,C.z),v.set(W,E,k).normalize(),c.push(v.x,v.y,v.z),f.push(U,1-_),w.push(g++)}x.push(w)}for(let P=0;P<o;P++)for(let w=0;w<s;w++){const _=x[w][P],T=x[w+1][P],I=x[w+1][P+1],U=x[w][P+1];(t>0||w!==0)&&(u.push(_,T,U),b+=3),(e>0||w!==s-1)&&(u.push(T,I,U),b+=3)}d.addGroup(m,b,0),m+=b}function M(v){const C=g,b=new Kt,E=new Z;let P=0;const w=v===!0?t:e,_=v===!0?1:-1;for(let I=1;I<=o;I++)h.push(0,p*_,0),c.push(0,_,0),f.push(.5,.5),g++;const T=g;for(let I=0;I<=o;I++){const F=I/o*l+a,W=Math.cos(F),k=Math.sin(F);E.x=w*k,E.y=p*_,E.z=w*W,h.push(E.x,E.y,E.z),c.push(0,_,0),b.x=W*.5+.5,b.y=k*.5*_+.5,f.push(b.x,b.y),g++}for(let I=0;I<o;I++){const U=C+I,F=T+I;v===!0?u.push(F,F+1,U):u.push(F+1,F,U),P+=3}d.addGroup(m,P,v===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new te(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class en extends te{constructor(t=1,e=1,n=32,o=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,o,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:o,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new en(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Js extends qe{constructor(t=[],e=[],n=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:o};const s=[],r=[];a(o),d(n),u(),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(s.slice(),3)),this.setAttribute("uv",new Ze(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const M=new Z,v=new Z,C=new Z;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],v),f(e[b+2],C),l(M,v,C,S)}function l(S,M,v,C){const b=C+1,E=[];for(let P=0;P<=b;P++){E[P]=[];const w=S.clone().lerp(v,P/b),_=M.clone().lerp(v,P/b),T=b-P;for(let I=0;I<=T;I++)I===0&&P===b?E[P][I]=w:E[P][I]=w.clone().lerp(_,I/T)}for(let P=0;P<b;P++)for(let w=0;w<2*(b-P)-1;w++){const _=Math.floor(w/2);w%2===0?(c(E[P][_+1]),c(E[P+1][_]),c(E[P][_])):(c(E[P][_+1]),c(E[P+1][_+1]),c(E[P+1][_]))}}function d(S){const M=new Z;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(S),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function u(){const S=new Z;for(let M=0;M<s.length;M+=3){S.x=s[M+0],S.y=s[M+1],S.z=s[M+2];const v=p(S)/2/Math.PI+.5,C=m(S)/Math.PI+.5;r.push(v,1-C)}g(),h()}function h(){for(let S=0;S<r.length;S+=6){const M=r[S+0],v=r[S+2],C=r[S+4],b=Math.max(M,v,C),E=Math.min(M,v,C);b>.9&&E<.1&&(M<.2&&(r[S+0]+=1),v<.2&&(r[S+2]+=1),C<.2&&(r[S+4]+=1))}}function c(S){s.push(S.x,S.y,S.z)}function f(S,M){const v=S*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const S=new Z,M=new Z,v=new Z,C=new Z,b=new Kt,E=new Kt,P=new Kt;for(let w=0,_=0;w<s.length;w+=9,_+=6){S.set(s[w+0],s[w+1],s[w+2]),M.set(s[w+3],s[w+4],s[w+5]),v.set(s[w+6],s[w+7],s[w+8]),b.set(r[_+0],r[_+1]),E.set(r[_+2],r[_+3]),P.set(r[_+4],r[_+5]),C.copy(S).add(M).add(v).divideScalar(3);const T=p(C);x(b,_+0,S,T),x(E,_+2,M,T),x(P,_+4,v,T)}}function x(S,M,v,C){C<0&&S.x===1&&(r[M]=S.x-1),v.x===0&&v.z===0&&(r[M]=C/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Js(t.vertices,t.indices,t.radius,t.details)}}class Pi extends Js{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,o=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-o,-n,0,-o,n,0,o,-n,0,o,n,-o,-n,0,-o,n,0,o,-n,0,o,n,0,-n,0,-o,n,0,-o,-n,0,o,n,0,o],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Pi(t.radius,t.detail)}}const Cs=new Z,Rs=new Z,Pr=new Z,Ps=new Wn;class cu extends qe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const o=Math.pow(10,4),s=Math.cos(ks*e),r=t.getIndex(),a=t.getAttribute("position"),l=r?r.count:a.count,d=[0,0,0],u=["a","b","c"],h=new Array(3),c={},f=[];for(let g=0;g<l;g+=3){r?(d[0]=r.getX(g),d[1]=r.getX(g+1),d[2]=r.getX(g+2)):(d[0]=g,d[1]=g+1,d[2]=g+2);const{a:x,b:p,c:m}=Ps;if(x.fromBufferAttribute(a,d[0]),p.fromBufferAttribute(a,d[1]),m.fromBufferAttribute(a,d[2]),Ps.getNormal(Pr),h[0]=`${Math.round(x.x*o)},${Math.round(x.y*o)},${Math.round(x.z*o)}`,h[1]=`${Math.round(p.x*o)},${Math.round(p.y*o)},${Math.round(p.z*o)}`,h[2]=`${Math.round(m.x*o)},${Math.round(m.y*o)},${Math.round(m.z*o)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let S=0;S<3;S++){const M=(S+1)%3,v=h[S],C=h[M],b=Ps[u[S]],E=Ps[u[M]],P=`${v}_${C}`,w=`${C}_${v}`;w in c&&c[w]?(Pr.dot(c[w].normal)<=s&&(f.push(b.x,b.y,b.z),f.push(E.x,E.y,E.z)),c[w]=null):P in c||(c[P]={index0:d[S],index1:d[M],normal:Pr.clone()})}}for(const g in c)if(c[g]){const{index0:x,index1:p}=c[g];Cs.fromBufferAttribute(a,x),Rs.fromBufferAttribute(a,p),f.push(Cs.x,Cs.y,Cs.z),f.push(Rs.x,Rs.y,Rs.z)}this.setAttribute("position",new Ze(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class ln extends qs{constructor(t){super(t),this.uuid=Ro(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,o=this.holes.length;n<o;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const o=this.holes[e];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(new qs().fromJSON(o))}return this}}class lu{static triangulate(t,e,n=2){const o=e&&e.length,s=o?e[0]*n:t.length;let r=p0(t,0,s,n,!0);const a=[];if(!r||r.next===r.prev)return a;let l,d,u,h,c,f,g;if(o&&(r=pu(t,e,r,n)),t.length>80*n){l=u=t[0],d=h=t[1];for(let x=n;x<s;x+=n)c=t[x],f=t[x+1],c<l&&(l=c),f<d&&(d=f),c>u&&(u=c),f>h&&(h=f);g=Math.max(u-l,h-d),g=g!==0?32767/g:0}return Ko(r,a,n,l,d,g,0),a}}function p0(i,t,e,n,o){let s,r;if(o===Tu(i,t,e,n)>0)for(s=t;s<e;s+=n)r=Bc(s,i[s],i[s+1],r);else for(s=e-n;s>=t;s-=n)r=Bc(s,i[s],i[s+1],r);return r&&Ks(r,r.next)&&(Qo(r),r=r.next),r}function Ki(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ks(e,e.next)||un(e.prev,e,e.next)===0)){if(Qo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ko(i,t,e,n,o,s,r){if(!i)return;!r&&s&&vu(i,n,o,s);let a=i,l,d;for(;i.prev!==i.next;){if(l=i.prev,d=i.next,s?uu(i,n,o,s):du(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(d.i/e|0),Qo(i),i=d.next,a=d.next;continue}if(i=d,i===a){r?r===1?(i=hu(Ki(i),t,e),Ko(i,t,e,n,o,s,2)):r===2&&fu(i,t,e,n,o,s):Ko(Ki(i),t,e,n,o,s,1);break}}}function du(i){const t=i.prev,e=i,n=i.next;if(un(t,e,n)>=0)return!1;const o=t.x,s=e.x,r=n.x,a=t.y,l=e.y,d=n.y,u=o<s?o<r?o:r:s<r?s:r,h=a<l?a<d?a:d:l<d?l:d,c=o>s?o>r?o:r:s>r?s:r,f=a>l?a>d?a:d:l>d?l:d;let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=c&&g.y>=h&&g.y<=f&&go(o,a,s,l,r,d,g.x,g.y)&&un(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function uu(i,t,e,n){const o=i.prev,s=i,r=i.next;if(un(o,s,r)>=0)return!1;const a=o.x,l=s.x,d=r.x,u=o.y,h=s.y,c=r.y,f=a<l?a<d?a:d:l<d?l:d,g=u<h?u<c?u:c:h<c?h:c,x=a>l?a>d?a:d:l>d?l:d,p=u>h?u>c?u:c:h>c?h:c,m=La(f,g,t,e,n),S=La(x,p,t,e,n);let M=i.prevZ,v=i.nextZ;for(;M&&M.z>=m&&v&&v.z<=S;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=p&&M!==o&&M!==r&&go(a,u,l,h,d,c,M.x,M.y)&&un(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=p&&v!==o&&v!==r&&go(a,u,l,h,d,c,v.x,v.y)&&un(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=p&&M!==o&&M!==r&&go(a,u,l,h,d,c,M.x,M.y)&&un(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=S;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=p&&v!==o&&v!==r&&go(a,u,l,h,d,c,v.x,v.y)&&un(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function hu(i,t,e){let n=i;do{const o=n.prev,s=n.next.next;!Ks(o,s)&&m0(o,n,n.next,s)&&jo(o,s)&&jo(s,o)&&(t.push(o.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Qo(n),Qo(n.next),n=i=s),n=n.next}while(n!==i);return Ki(n)}function fu(i,t,e,n,o,s){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&yu(r,a)){let l=g0(r,a);r=Ki(r,r.next),l=Ki(l,l.next),Ko(r,t,e,n,o,s,0),Ko(l,t,e,n,o,s,0);return}a=a.next}r=r.next}while(r!==i)}function pu(i,t,e,n){const o=[];let s,r,a,l,d;for(s=0,r=t.length;s<r;s++)a=t[s]*n,l=s<r-1?t[s+1]*n:i.length,d=p0(i,a,l,n,!1),d===d.next&&(d.steiner=!0),o.push(Su(d));for(o.sort(mu),s=0;s<o.length;s++)e=gu(o[s],e);return e}function mu(i,t){return i.x-t.x}function gu(i,t){const e=xu(i,t);if(!e)return t;const n=g0(e,i);return Ki(n,n.next),Ki(e,e.next)}function xu(i,t){let e=t,n=-1/0,o;const s=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const c=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(c<=s&&c>n&&(n=c,o=e.x<e.next.x?e:e.next,c===s))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,d=o.y;let u=1/0,h;e=o;do s>=e.x&&e.x>=l&&s!==e.x&&go(r<d?s:n,r,l,d,r<d?n:s,r,e.x,e.y)&&(h=Math.abs(r-e.y)/(s-e.x),jo(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&_u(o,e)))&&(o=e,u=h)),e=e.next;while(e!==a);return o}function _u(i,t){return un(i.prev,i,t.prev)<0&&un(t.next,i,i.next)<0}function vu(i,t,e,n){let o=i;do o.z===0&&(o.z=La(o.x,o.y,t,e,n)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==i);o.prevZ.nextZ=null,o.prevZ=null,Mu(o)}function Mu(i){let t,e,n,o,s,r,a,l,d=1;do{for(e=i,i=null,s=null,r=0;e;){for(r++,n=e,a=0,t=0;t<d&&(a++,n=n.nextZ,!!n);t++);for(l=d;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(o=e,e=e.nextZ,a--):(o=n,n=n.nextZ,l--),s?s.nextZ=o:i=o,o.prevZ=s,s=o;e=n}s.nextZ=null,d*=2}while(r>1);return i}function La(i,t,e,n,o){return i=(i-e)*o|0,t=(t-n)*o|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Su(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function go(i,t,e,n,o,s,r,a){return(o-r)*(t-a)>=(i-r)*(s-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(o-r)*(n-a)}function yu(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!wu(i,t)&&(jo(i,t)&&jo(t,i)&&bu(i,t)&&(un(i.prev,i,t.prev)||un(i,t.prev,t))||Ks(i,t)&&un(i.prev,i,i.next)>0&&un(t.prev,t,t.next)>0)}function un(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ks(i,t){return i.x===t.x&&i.y===t.y}function m0(i,t,e,n){const o=Is(un(i,t,e)),s=Is(un(i,t,n)),r=Is(un(e,n,i)),a=Is(un(e,n,t));return!!(o!==s&&r!==a||o===0&&Ds(i,e,t)||s===0&&Ds(i,n,t)||r===0&&Ds(e,i,n)||a===0&&Ds(e,t,n))}function Ds(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Is(i){return i>0?1:i<0?-1:0}function wu(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&m0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function jo(i,t){return un(i.prev,i,i.next)<0?un(i,t,i.next)>=0&&un(i,i.prev,t)>=0:un(i,t,i.prev)<0||un(i,i.next,t)<0}function bu(i,t){let e=i,n=!1;const o=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&o<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function g0(i,t){const e=new Ua(i.i,i.x,i.y),n=new Ua(t.i,t.x,t.y),o=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=o,o.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Bc(i,t,e,n){const o=new Ua(i,t,e);return n?(o.next=n.next,o.prev=n,n.next.prev=o,n.next=o):(o.prev=o,o.next=o),o}function Qo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ua(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Tu(i,t,e,n){let o=0;for(let s=t,r=e-n;s<e;s+=n)o+=(i[r]-i[s])*(i[s+1]+i[r+1]),r=s;return o}class Di{static area(t){const e=t.length;let n=0;for(let o=e-1,s=0;s<e;o=s++)n+=t[o].x*t[s].y-t[s].x*t[o].y;return n*.5}static isClockWise(t){return Di.area(t)<0}static triangulateShape(t,e){const n=[],o=[],s=[];Gc(t),Hc(n,t);let r=t.length;e.forEach(Gc);for(let l=0;l<e.length;l++)o.push(r),r+=e[l].length,Hc(n,e[l]);const a=lu.triangulate(n,o);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Gc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class An extends qe{constructor(t=new ln([new Kt(.5,.5),new Kt(-.5,.5),new Kt(-.5,-.5),new Kt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,o=[],s=[];for(let a=0,l=t.length;a<l;a++){const d=t[a];r(d)}this.setAttribute("position",new Ze(o,3)),this.setAttribute("uv",new Ze(s,2)),this.computeVertexNormals();function r(a){const l=[],d=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let c=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Eu;let M,v=!1,C,b,E,P;m&&(M=m.getSpacedPoints(u),v=!0,c=!1,C=m.computeFrenetFrames(u,!1),b=new Z,E=new Z,P=new Z),c||(p=0,f=0,g=0,x=0);const w=a.extractPoints(d);let _=w.shape;const T=w.holes;if(!Di.isClockWise(_)){_=_.reverse();for(let dt=0,K=T.length;dt<K;dt++){const D=T[dt];Di.isClockWise(D)&&(T[dt]=D.reverse())}}const U=Di.triangulateShape(_,T),F=_;for(let dt=0,K=T.length;dt<K;dt++){const D=T[dt];_=_.concat(D)}function W(dt,K,D){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(K,D)}const k=_.length,N=U.length;function G(dt,K,D){let ht,nt,gt;const Et=dt.x-K.x,Ht=dt.y-K.y,Lt=D.x-dt.x,L=D.y-dt.y,R=Et*Et+Ht*Ht,et=Et*L-Ht*Lt;if(Math.abs(et)>Number.EPSILON){const mt=Math.sqrt(R),vt=Math.sqrt(Lt*Lt+L*L),ft=K.x-Ht/mt,Xt=K.y+Et/mt,zt=D.x-L/vt,Bt=D.y+Lt/vt,ie=((zt-ft)*L-(Bt-Xt)*Lt)/(Et*L-Ht*Lt);ht=ft+Et*ie-dt.x,nt=Xt+Ht*ie-dt.y;const At=ht*ht+nt*nt;if(At<=2)return new Kt(ht,nt);gt=Math.sqrt(At/2)}else{let mt=!1;Et>Number.EPSILON?Lt>Number.EPSILON&&(mt=!0):Et<-Number.EPSILON?Lt<-Number.EPSILON&&(mt=!0):Math.sign(Ht)===Math.sign(L)&&(mt=!0),mt?(ht=-Ht,nt=Et,gt=Math.sqrt(R)):(ht=Et,nt=Ht,gt=Math.sqrt(R/2))}return new Kt(ht/gt,nt/gt)}const q=[];for(let dt=0,K=F.length,D=K-1,ht=dt+1;dt<K;dt++,D++,ht++)D===K&&(D=0),ht===K&&(ht=0),q[dt]=G(F[dt],F[D],F[ht]);const V=[];let z,$=q.concat();for(let dt=0,K=T.length;dt<K;dt++){const D=T[dt];z=[];for(let ht=0,nt=D.length,gt=nt-1,Et=ht+1;ht<nt;ht++,gt++,Et++)gt===nt&&(gt=0),Et===nt&&(Et=0),z[ht]=G(D[ht],D[gt],D[Et]);V.push(z),$=$.concat(z)}for(let dt=0;dt<p;dt++){const K=dt/p,D=f*Math.cos(K*Math.PI/2),ht=g*Math.sin(K*Math.PI/2)+x;for(let nt=0,gt=F.length;nt<gt;nt++){const Et=W(F[nt],q[nt],ht);at(Et.x,Et.y,-D)}for(let nt=0,gt=T.length;nt<gt;nt++){const Et=T[nt];z=V[nt];for(let Ht=0,Lt=Et.length;Ht<Lt;Ht++){const L=W(Et[Ht],z[Ht],ht);at(L.x,L.y,-D)}}}const lt=g+x;for(let dt=0;dt<k;dt++){const K=c?W(_[dt],$[dt],lt):_[dt];v?(E.copy(C.normals[0]).multiplyScalar(K.x),b.copy(C.binormals[0]).multiplyScalar(K.y),P.copy(M[0]).add(E).add(b),at(P.x,P.y,P.z)):at(K.x,K.y,0)}for(let dt=1;dt<=u;dt++)for(let K=0;K<k;K++){const D=c?W(_[K],$[K],lt):_[K];v?(E.copy(C.normals[dt]).multiplyScalar(D.x),b.copy(C.binormals[dt]).multiplyScalar(D.y),P.copy(M[dt]).add(E).add(b),at(P.x,P.y,P.z)):at(D.x,D.y,h/u*dt)}for(let dt=p-1;dt>=0;dt--){const K=dt/p,D=f*Math.cos(K*Math.PI/2),ht=g*Math.sin(K*Math.PI/2)+x;for(let nt=0,gt=F.length;nt<gt;nt++){const Et=W(F[nt],q[nt],ht);at(Et.x,Et.y,h+D)}for(let nt=0,gt=T.length;nt<gt;nt++){const Et=T[nt];z=V[nt];for(let Ht=0,Lt=Et.length;Ht<Lt;Ht++){const L=W(Et[Ht],z[Ht],ht);v?at(L.x,L.y+M[u-1].y,M[u-1].x+D):at(L.x,L.y,h+D)}}}Y(),it();function Y(){const dt=o.length/3;if(c){let K=0,D=k*K;for(let ht=0;ht<N;ht++){const nt=U[ht];wt(nt[2]+D,nt[1]+D,nt[0]+D)}K=u+p*2,D=k*K;for(let ht=0;ht<N;ht++){const nt=U[ht];wt(nt[0]+D,nt[1]+D,nt[2]+D)}}else{for(let K=0;K<N;K++){const D=U[K];wt(D[2],D[1],D[0])}for(let K=0;K<N;K++){const D=U[K];wt(D[0]+k*u,D[1]+k*u,D[2]+k*u)}}n.addGroup(dt,o.length/3-dt,0)}function it(){const dt=o.length/3;let K=0;tt(F,K),K+=F.length;for(let D=0,ht=T.length;D<ht;D++){const nt=T[D];tt(nt,K),K+=nt.length}n.addGroup(dt,o.length/3-dt,1)}function tt(dt,K){let D=dt.length;for(;--D>=0;){const ht=D;let nt=D-1;nt<0&&(nt=dt.length-1);for(let gt=0,Et=u+p*2;gt<Et;gt++){const Ht=k*gt,Lt=k*(gt+1),L=K+ht+Ht,R=K+nt+Ht,et=K+nt+Lt,mt=K+ht+Lt;Ct(L,R,et,mt)}}}function at(dt,K,D){l.push(dt),l.push(K),l.push(D)}function wt(dt,K,D){Tt(dt),Tt(K),Tt(D);const ht=o.length/3,nt=S.generateTopUV(n,o,ht-3,ht-2,ht-1);It(nt[0]),It(nt[1]),It(nt[2])}function Ct(dt,K,D,ht){Tt(dt),Tt(K),Tt(ht),Tt(K),Tt(D),Tt(ht);const nt=o.length/3,gt=S.generateSideWallUV(n,o,nt-6,nt-3,nt-2,nt-1);It(gt[0]),It(gt[1]),It(gt[3]),It(gt[1]),It(gt[2]),It(gt[3])}function Tt(dt){o.push(l[dt*3+0]),o.push(l[dt*3+1]),o.push(l[dt*3+2])}function It(dt){s.push(dt.x),s.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Au(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new Ia[o.type]().fromJSON(o)),new An(n,t.options)}}const Eu={generateTopUV:function(i,t,e,n,o){const s=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],d=t[o*3],u=t[o*3+1];return[new Kt(s,r),new Kt(a,l),new Kt(d,u)]},generateSideWallUV:function(i,t,e,n,o,s){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],d=t[n*3],u=t[n*3+1],h=t[n*3+2],c=t[o*3],f=t[o*3+1],g=t[o*3+2],x=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(a-u)<Math.abs(r-d)?[new Kt(r,1-l),new Kt(d,1-h),new Kt(c,1-g),new Kt(x,1-m)]:[new Kt(a,1-l),new Kt(u,1-h),new Kt(f,1-g),new Kt(p,1-m)]}};function Au(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,o=i.length;n<o;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class qi extends Js{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,o=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new qi(t.radius,t.detail)}}class In extends qe{constructor(t=1,e=1,n=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:o};const s=t/2,r=e/2,a=Math.floor(n),l=Math.floor(o),d=a+1,u=l+1,h=t/a,c=e/l,f=[],g=[],x=[],p=[];for(let m=0;m<u;m++){const S=m*c-r;for(let M=0;M<d;M++){const v=M*h-s;g.push(v,-S,0),x.push(0,0,1),p.push(M/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){const M=S+d*m,v=S+d*(m+1),C=S+1+d*(m+1),b=S+1+d*m;f.push(M,v,b),f.push(v,C,b)}this.setIndex(f),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.width,t.height,t.widthSegments,t.heightSegments)}}class $n extends qe{constructor(t=new ln([new Kt(0,.5),new Kt(-.5,-.5),new Kt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],o=[],s=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)d(t);else for(let u=0;u<t.length;u++)d(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(s,3)),this.setAttribute("uv",new Ze(r,2));function d(u){const h=o.length/3,c=u.extractPoints(e);let f=c.shape;const g=c.holes;Di.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const S=g[p];Di.isClockWise(S)===!0&&(g[p]=S.reverse())}const x=Di.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const S=g[p];f=f.concat(S)}for(let p=0,m=f.length;p<m;p++){const S=f[p];o.push(S.x,S.y,0),s.push(0,0,1),r.push(S.x,S.y)}for(let p=0,m=x.length;p<m;p++){const S=x[p],M=S[0]+h,v=S[1]+h,C=S[2]+h;n.push(M,v,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Cu(e,t)}static fromJSON(t,e){const n=[];for(let o=0,s=t.shapes.length;o<s;o++){const r=e[t.shapes[o]];n.push(r)}return new $n(n,t.curveSegments)}}function Cu(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const o=i[e];t.shapes.push(o.uuid)}else t.shapes.push(i.uuid);return t}class gn extends qe{constructor(t=1,e=32,n=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let d=0;const u=[],h=new Z,c=new Z,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const S=[],M=m/n;let v=0;m===0&&r===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){const b=C/e;h.x=-t*Math.cos(o+b*s)*Math.sin(r+M*a),h.y=t*Math.cos(r+M*a),h.z=t*Math.sin(o+b*s)*Math.sin(r+M*a),g.push(h.x,h.y,h.z),c.copy(h).normalize(),x.push(c.x,c.y,c.z),p.push(b+v,1-M),S.push(d++)}u.push(S)}for(let m=0;m<n;m++)for(let S=0;S<e;S++){const M=u[m][S+1],v=u[m][S],C=u[m+1][S],b=u[m+1][S+1];(m!==0||r>0)&&f.push(M,v,b),(m!==n-1||l<Math.PI)&&f.push(v,C,b)}this.setIndex(f),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class si extends qe{constructor(t=1,e=.4,n=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:o,arc:s},n=Math.floor(n),o=Math.floor(o);const r=[],a=[],l=[],d=[],u=new Z,h=new Z,c=new Z;for(let f=0;f<=n;f++)for(let g=0;g<=o;g++){const x=g/o*s,p=f/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(x),h.y=(t+e*Math.cos(p))*Math.sin(x),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),c.subVectors(h,u).normalize(),l.push(c.x,c.y,c.z),d.push(g/o),d.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=o;g++){const x=(o+1)*f+g-1,p=(o+1)*(f-1)+g-1,m=(o+1)*(f-1)+g,S=(o+1)*f+g;r.push(x,p,S),r.push(p,m,S)}this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Mt extends Io{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jl,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ru extends Io{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Pu extends Io{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const kc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Du{constructor(t,e,n){const o=this;let s=!1,r=0,a=0,l;const d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,s===!1&&o.onStart!==void 0&&o.onStart(u,r,a),s=!0},this.itemEnd=function(u){r++,o.onProgress!==void 0&&o.onProgress(u,r,a),r===a&&(s=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(u){o.onError!==void 0&&o.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return d.push(u,h),this},this.removeHandler=function(u){const h=d.indexOf(u);return h!==-1&&d.splice(h,2),this},this.getHandler=function(u){for(let h=0,c=d.length;h<c;h+=2){const f=d[h],g=d[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}}const Iu=new Du;class nc{constructor(t){this.manager=t!==void 0?t:Iu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(o,s){n.load(t,o,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}nc.DEFAULT_MATERIAL_NAME="__DEFAULT";class Lu extends nc{constructor(t){super(t)}load(t,e,n,o){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=kc.get(t);if(r!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0),r;const a=Jo("img");function l(){u(),kc.add(t,this),e&&e(this),s.manager.itemEnd(t)}function d(h){u(),o&&o(h),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",d,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",d,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class Uu extends nc{constructor(t){super(t)}load(t,e,n,o){const s=new En,r=new Lu(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,o),s}}class ic extends xn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Fu extends ic{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Dr=new je,Vc=new Z,Wc=new Z;class x0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ka,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Vc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vc),Wc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wc),e.updateMatrixWorld(),Dr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Xc=new je,Vo=new Z,Ir=new Z;class Nu extends x0{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Kt(4,2),this._viewportCount=6,this._viewports=[new tn(2,1,1,1),new tn(0,1,1,1),new tn(3,1,1,1),new tn(1,1,1,1),new tn(3,0,1,1),new tn(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,o=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Vo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Vo),Ir.copy(n.position),Ir.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ir),n.updateMatrixWorld(),o.makeTranslation(-Vo.x,-Vo.y,-Vo.z),Xc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xc)}}class ri extends ic{constructor(t,e,n=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=o,this.shadow=new Nu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class _0 extends r0{constructor(t=-1,e=1,n=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=o+e,l=o-e;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,r=s+d*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ou extends x0{constructor(){super(new _0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zu extends ic{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new Ou}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Bu extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const Yc=new je;class Gu{constructor(t,e,n=0,o=1/0){this.ray=new $a(t,e),this.near=n,this.far=o,this.camera=null,this.layers=new qa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yc),this}intersectObject(t,e=!0,n=[]){return Fa(t,this,n,e),n.sort($c),n}intersectObjects(t,e=!0,n=[]){for(let o=0,s=t.length;o<s;o++)Fa(t[o],this,n,e);return n.sort($c),n}}function $c(i,t){return i.distance-t.distance}function Fa(i,t,e,n){let o=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(o=!1),o===!0&&n===!0){const s=i.children;for(let r=0,a=s.length;r<a;r++)Fa(s[r],t,e,!0)}}function qc(i,t,e,n){const o=Hu(n);switch(e){case Yl:return i*t;case ql:return i*t;case Zl:return i*t*2;case ka:return i*t/o.components*o.byteLength;case Va:return i*t/o.components*o.byteLength;case Jl:return i*t*2/o.components*o.byteLength;case Wa:return i*t*2/o.components*o.byteLength;case $l:return i*t*3/o.components*o.byteLength;case jn:return i*t*4/o.components*o.byteLength;case Xa:return i*t*4/o.components*o.byteLength;case Os:case zs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bs:case Gs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ra:case ca:return Math.max(i,16)*Math.max(t,8)/4;case sa:case aa:return Math.max(i,8)*Math.max(t,8)/2;case la:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ma:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ga:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case va:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ya:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ba:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ta:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Hs:case Ea:case Aa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Kl:case Ca:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ra:case Pa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hu(i){switch(i){case _i:case Vl:return{byteLength:1,components:1};case Zo:case Wl:case es:return{byteLength:2,components:1};case Ga:case Ha:return{byteLength:2,components:4};case Zi:case Ba:case ii:return{byteLength:4,components:1};case Xl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:za}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=za);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function v0(){let i=null,t=!1,e=null,n=null;function o(s,r){e(s,r),n=i.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(o),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function ku(i){const t=new WeakMap;function e(a,l){const d=a.array,u=a.usage,h=d.byteLength,c=i.createBuffer();i.bindBuffer(l,c),i.bufferData(l,d,u),a.onUploadCallback();let f;if(d instanceof Float32Array)f=i.FLOAT;else if(d instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)f=i.SHORT;else if(d instanceof Uint32Array)f=i.UNSIGNED_INT;else if(d instanceof Int32Array)f=i.INT;else if(d instanceof Int8Array)f=i.BYTE;else if(d instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:c,type:f,bytesPerElement:d.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,d){const u=l.array,h=l.updateRanges;if(i.bindBuffer(d,a),h.length===0)i.bufferSubData(d,0,u);else{h.sort((f,g)=>f.start-g.start);let c=0;for(let f=1;f<h.length;f++){const g=h[c],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++c,h[c]=x)}h.length=c+1;for(let f=0,g=h.length;f<g;f++){const x=h[f];i.bufferSubData(d,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const d=t.get(a);if(d===void 0)t.set(a,e(a,l));else if(d.version<a.version){if(d.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,a,l),d.version=a.version}}return{get:o,remove:s,update:r}}var Vu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wu=`#ifdef USE_ALPHAHASH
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
#endif`,Xu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$u=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zu=`#ifdef USE_AOMAP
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
#endif`,Ju=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ku=`#ifdef USE_BATCHING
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
#endif`,ju=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,th=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nh=`#ifdef USE_IRIDESCENCE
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
#endif`,ih=`#ifdef USE_BUMPMAP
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
#endif`,oh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ah=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ch=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,uh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hh=`#define PI 3.141592653589793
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
} // validated`,fh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ph=`vec3 transformedNormal = objectNormal;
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
#endif`,mh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_h=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sh=`#ifdef USE_ENVMAP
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
#endif`,yh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wh=`#ifdef USE_ENVMAP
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
#endif`,bh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Th=`#ifdef USE_ENVMAP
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
#endif`,Eh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ah=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ch=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ph=`#ifdef USE_GRADIENTMAP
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
}`,Dh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ih=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uh=`uniform bool receiveShadow;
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
#endif`,Fh=`#ifdef USE_ENVMAP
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
#endif`,Nh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Oh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gh=`PhysicalMaterial material;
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
#endif`,Hh=`struct PhysicalMaterial {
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
}`,kh=`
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
#endif`,Vh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$h=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jh=`#if defined( USE_POINTS_UV )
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
#endif`,Qh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ef=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nf=`#if defined( USE_MORPHCOLORS )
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
#endif`,sf=`#ifdef USE_MORPHTARGETS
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
#endif`,rf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hf=`#ifdef USE_NORMALMAP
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
#endif`,ff=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gf=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_f=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wf=`float roughnessFactor = roughness;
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
#endif`,Ef=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Af=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cf=`float getShadowMask() {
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
}`,Rf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pf=`#ifdef USE_SKINNING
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
#endif`,Lf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ff=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Of=`#ifdef USE_TRANSMISSION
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
#endif`,Bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wf=`uniform sampler2D t2D;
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
}`,Xf=`varying vec3 vWorldDirection;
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
}`,qf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zf=`#include <common>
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
}`,Jf=`#if DEPTH_PACKING == 3200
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
}`,Kf=`#define DISTANCE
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
}`,jf=`#define DISTANCE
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
}`,Qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ep=`uniform float scale;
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
}`,np=`uniform vec3 diffuse;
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
}`,ip=`#include <common>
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
}`,sp=`#define LAMBERT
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
}`,rp=`#define LAMBERT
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
}`,ap=`#define MATCAP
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
}`,cp=`#define MATCAP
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
}`,lp=`#define NORMAL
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
}`,dp=`#define NORMAL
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
}`,up=`#define PHONG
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
}`,hp=`#define PHONG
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
}`,fp=`#define STANDARD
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
}`,pp=`#define STANDARD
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
}`,mp=`#define TOON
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
}`,gp=`#define TOON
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
}`,_p=`uniform vec3 diffuse;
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
}`,vp=`#include <common>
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
}`,Mp=`uniform vec3 color;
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
}`,Sp=`uniform float rotation;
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
}`,yp=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:Vu,alphahash_pars_fragment:Wu,alphamap_fragment:Xu,alphamap_pars_fragment:Yu,alphatest_fragment:$u,alphatest_pars_fragment:qu,aomap_fragment:Zu,aomap_pars_fragment:Ju,batching_pars_vertex:Ku,batching_vertex:ju,begin_vertex:Qu,beginnormal_vertex:th,bsdfs:eh,iridescence_fragment:nh,bumpmap_pars_fragment:ih,clipping_planes_fragment:oh,clipping_planes_pars_fragment:sh,clipping_planes_pars_vertex:rh,clipping_planes_vertex:ah,color_fragment:ch,color_pars_fragment:lh,color_pars_vertex:dh,color_vertex:uh,common:hh,cube_uv_reflection_fragment:fh,defaultnormal_vertex:ph,displacementmap_pars_vertex:mh,displacementmap_vertex:gh,emissivemap_fragment:xh,emissivemap_pars_fragment:_h,colorspace_fragment:vh,colorspace_pars_fragment:Mh,envmap_fragment:Sh,envmap_common_pars_fragment:yh,envmap_pars_fragment:wh,envmap_pars_vertex:bh,envmap_physical_pars_fragment:Fh,envmap_vertex:Th,fog_vertex:Eh,fog_pars_vertex:Ah,fog_fragment:Ch,fog_pars_fragment:Rh,gradientmap_pars_fragment:Ph,lightmap_pars_fragment:Dh,lights_lambert_fragment:Ih,lights_lambert_pars_fragment:Lh,lights_pars_begin:Uh,lights_toon_fragment:Nh,lights_toon_pars_fragment:Oh,lights_phong_fragment:zh,lights_phong_pars_fragment:Bh,lights_physical_fragment:Gh,lights_physical_pars_fragment:Hh,lights_fragment_begin:kh,lights_fragment_maps:Vh,lights_fragment_end:Wh,logdepthbuf_fragment:Xh,logdepthbuf_pars_fragment:Yh,logdepthbuf_pars_vertex:$h,logdepthbuf_vertex:qh,map_fragment:Zh,map_pars_fragment:Jh,map_particle_fragment:Kh,map_particle_pars_fragment:jh,metalnessmap_fragment:Qh,metalnessmap_pars_fragment:tf,morphinstance_vertex:ef,morphcolor_vertex:nf,morphnormal_vertex:of,morphtarget_pars_vertex:sf,morphtarget_vertex:rf,normal_fragment_begin:af,normal_fragment_maps:cf,normal_pars_fragment:lf,normal_pars_vertex:df,normal_vertex:uf,normalmap_pars_fragment:hf,clearcoat_normal_fragment_begin:ff,clearcoat_normal_fragment_maps:pf,clearcoat_pars_fragment:mf,iridescence_pars_fragment:gf,opaque_fragment:xf,packing:_f,premultiplied_alpha_fragment:vf,project_vertex:Mf,dithering_fragment:Sf,dithering_pars_fragment:yf,roughnessmap_fragment:wf,roughnessmap_pars_fragment:bf,shadowmap_pars_fragment:Tf,shadowmap_pars_vertex:Ef,shadowmap_vertex:Af,shadowmask_pars_fragment:Cf,skinbase_vertex:Rf,skinning_pars_vertex:Pf,skinning_vertex:Df,skinnormal_vertex:If,specularmap_fragment:Lf,specularmap_pars_fragment:Uf,tonemapping_fragment:Ff,tonemapping_pars_fragment:Nf,transmission_fragment:Of,transmission_pars_fragment:zf,uv_pars_fragment:Bf,uv_pars_vertex:Gf,uv_vertex:Hf,worldpos_vertex:kf,background_vert:Vf,background_frag:Wf,backgroundCube_vert:Xf,backgroundCube_frag:Yf,cube_vert:$f,cube_frag:qf,depth_vert:Zf,depth_frag:Jf,distanceRGBA_vert:Kf,distanceRGBA_frag:jf,equirect_vert:Qf,equirect_frag:tp,linedashed_vert:ep,linedashed_frag:np,meshbasic_vert:ip,meshbasic_frag:op,meshlambert_vert:sp,meshlambert_frag:rp,meshmatcap_vert:ap,meshmatcap_frag:cp,meshnormal_vert:lp,meshnormal_frag:dp,meshphong_vert:up,meshphong_frag:hp,meshphysical_vert:fp,meshphysical_frag:pp,meshtoon_vert:mp,meshtoon_frag:gp,points_vert:xp,points_frag:_p,shadow_vert:vp,shadow_frag:Mp,sprite_vert:Sp,sprite_frag:yp},re={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},ei={basic:{uniforms:Dn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Dn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Dn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Dn([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Dn([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Dn([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Dn([re.points,re.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Dn([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Dn([re.common,re.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Dn([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Dn([re.sprite,re.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:Dn([re.common,re.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:Dn([re.lights,re.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};ei.physical={uniforms:Dn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};const Ls={r:0,b:0,g:0},zi=new oi,wp=new je;function bp(i,t,e,n,o,s,r){const a=new Ge(0);let l=s===!0?0:1,d,u,h=null,c=0,f=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1;const C=g(M);C===null?m(a,l):C&&C.isColor&&(m(C,1),v=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,v){const C=g(v);C&&(C.isCubeTexture||C.mapping===Zs)?(u===void 0&&(u=new H(new ue(1,1,1),new vi({name:"BackgroundCubeMaterial",uniforms:Ao(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(u)),zi.copy(v.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wp.makeRotationFromEuler(zi)),u.material.toneMapped=Je.getTransfer(C.colorSpace)!==Qe,(h!==C||c!==C.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=C,c=C.version,f=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(d===void 0&&(d=new H(new In(2,2),new vi({name:"BackgroundMaterial",uniforms:Ao(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(d)),d.material.uniforms.t2D.value=C,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.toneMapped=Je.getTransfer(C.colorSpace)!==Qe,C.matrixAutoUpdate===!0&&C.updateMatrix(),d.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||c!==C.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=C,c=C.version,f=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null))}function m(M,v){M.getRGB(Ls,s0(i)),n.buffers.color.setClear(Ls.r,Ls.g,Ls.b,v,r)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(a,l)},render:x,addToRenderList:p,dispose:S}}function Tp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},o=c(null);let s=o,r=!1;function a(_,T,I,U,F){let W=!1;const k=h(U,I,T);s!==k&&(s=k,d(s.object)),W=f(_,U,I,F),W&&g(_,U,I,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,v(_,T,I,U),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function d(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,T,I){const U=I.wireframe===!0;let F=n[_.id];F===void 0&&(F={},n[_.id]=F);let W=F[T.id];W===void 0&&(W={},F[T.id]=W);let k=W[U];return k===void 0&&(k=c(l()),W[U]=k),k}function c(_){const T=[],I=[],U=[];for(let F=0;F<e;F++)T[F]=0,I[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:I,attributeDivisors:U,object:_,attributes:{},index:null}}function f(_,T,I,U){const F=s.attributes,W=T.attributes;let k=0;const N=I.getAttributes();for(const G in N)if(N[G].location>=0){const V=F[G];let z=W[G];if(z===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(z=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(z=_.instanceColor)),V===void 0||V.attribute!==z||z&&V.data!==z.data)return!0;k++}return s.attributesNum!==k||s.index!==U}function g(_,T,I,U){const F={},W=T.attributes;let k=0;const N=I.getAttributes();for(const G in N)if(N[G].location>=0){let V=W[G];V===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(V=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(V=_.instanceColor));const z={};z.attribute=V,V&&V.data&&(z.data=V.data),F[G]=z,k++}s.attributes=F,s.attributesNum=k,s.index=U}function x(){const _=s.newAttributes;for(let T=0,I=_.length;T<I;T++)_[T]=0}function p(_){m(_,0)}function m(_,T){const I=s.newAttributes,U=s.enabledAttributes,F=s.attributeDivisors;I[_]=1,U[_]===0&&(i.enableVertexAttribArray(_),U[_]=1),F[_]!==T&&(i.vertexAttribDivisor(_,T),F[_]=T)}function S(){const _=s.newAttributes,T=s.enabledAttributes;for(let I=0,U=T.length;I<U;I++)T[I]!==_[I]&&(i.disableVertexAttribArray(I),T[I]=0)}function M(_,T,I,U,F,W,k){k===!0?i.vertexAttribIPointer(_,T,I,F,W):i.vertexAttribPointer(_,T,I,U,F,W)}function v(_,T,I,U){x();const F=U.attributes,W=I.getAttributes(),k=T.defaultAttributeValues;for(const N in W){const G=W[N];if(G.location>=0){let q=F[N];if(q===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(q=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(q=_.instanceColor)),q!==void 0){const V=q.normalized,z=q.itemSize,$=t.get(q);if($===void 0)continue;const lt=$.buffer,Y=$.type,it=$.bytesPerElement,tt=Y===i.INT||Y===i.UNSIGNED_INT||q.gpuType===Ba;if(q.isInterleavedBufferAttribute){const at=q.data,wt=at.stride,Ct=q.offset;if(at.isInstancedInterleavedBuffer){for(let Tt=0;Tt<G.locationSize;Tt++)m(G.location+Tt,at.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Tt=0;Tt<G.locationSize;Tt++)p(G.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Tt=0;Tt<G.locationSize;Tt++)M(G.location+Tt,z/G.locationSize,Y,V,wt*it,(Ct+z/G.locationSize*Tt)*it,tt)}else{if(q.isInstancedBufferAttribute){for(let at=0;at<G.locationSize;at++)m(G.location+at,q.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let at=0;at<G.locationSize;at++)p(G.location+at);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let at=0;at<G.locationSize;at++)M(G.location+at,z/G.locationSize,Y,V,z*it,z/G.locationSize*at*it,tt)}}else if(k!==void 0){const V=k[N];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(G.location,V);break;case 3:i.vertexAttrib3fv(G.location,V);break;case 4:i.vertexAttrib4fv(G.location,V);break;default:i.vertexAttrib1fv(G.location,V)}}}}S()}function C(){P();for(const _ in n){const T=n[_];for(const I in T){const U=T[I];for(const F in U)u(U[F].object),delete U[F];delete T[I]}delete n[_]}}function b(_){if(n[_.id]===void 0)return;const T=n[_.id];for(const I in T){const U=T[I];for(const F in U)u(U[F].object),delete U[F];delete T[I]}delete n[_.id]}function E(_){for(const T in n){const I=n[T];if(I[_.id]===void 0)continue;const U=I[_.id];for(const F in U)u(U[F].object),delete U[F];delete I[_.id]}}function P(){w(),r=!0,s!==o&&(s=o,d(s.object))}function w(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:p,disableUnusedAttributes:S}}function Ep(i,t,e){let n;function o(d){n=d}function s(d,u){i.drawArrays(n,d,u),e.update(u,n,1)}function r(d,u,h){h!==0&&(i.drawArraysInstanced(n,d,u,h),e.update(u,n,h))}function a(d,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function l(d,u,h,c){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d.length;g++)r(d[g],u[g],c[g]);else{f.multiDrawArraysInstancedWEBGL(n,d,0,u,0,c,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*c[x];e.update(g,n,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ap(i,t,e,n){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");o=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(E){return!(E!==jn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const P=E===es&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==_i&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ii&&!P)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp";const u=l(d);u!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);const h=e.logarithmicDepthBuffer===!0,c=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:d,logarithmicDepthBuffer:h,reverseDepthBuffer:c,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:C,maxSamples:b}}function Cp(i){const t=this;let e=null,n=0,o=!1,s=!1;const r=new Hi,a=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,c){const f=h.length!==0||c||n!==0||o;return o=c,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,c){e=u(h,c,0)},this.setState=function(h,c,f){const g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!o||g===null||g.length===0||s&&!p)s?u(null):d();else{const S=s?0:n,M=S*4;let v=m.clippingState||null;l.value=v,v=u(g,c,M,f);for(let C=0;C!==M;++C)v[C]=e[C];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function d(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,c,f,g){const x=h!==null?h.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const m=f+x*4,S=c.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,v=f;M!==x;++M,v+=4)r.copy(h[M]).applyMatrix4(S,a),r.normal.toArray(p,v),p[v+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Rp(i){let t=new WeakMap;function e(r,a){return a===na?r.mapping=yo:a===ia&&(r.mapping=wo),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===na||a===ia)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const d=new Gd(l.height);return d.fromEquirectangularTexture(i,r),t.set(r,d),r.addEventListener("dispose",o),e(d.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const xo=4,Zc=[.125,.215,.35,.446,.526,.582],Xi=20,Lr=new _0,Jc=new Ge;let Ur=null,Fr=0,Nr=0,Or=!1;const ki=(1+Math.sqrt(5))/2,fo=1/ki,Kc=[new Z(-ki,fo,0),new Z(ki,fo,0),new Z(-fo,0,ki),new Z(fo,0,ki),new Z(0,ki,-fo),new Z(0,ki,fo),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],Pp=new Z;class jc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,o=100,s={}){const{size:r=256,position:a=Pp}=s;Ur=this._renderer.getRenderTarget(),Fr=this._renderer.getActiveCubeFace(),Nr=this._renderer.getActiveMipmapLevel(),Or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,o,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=el(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ur,Fr,Nr),this._renderer.xr.enabled=Or,t.scissorTest=!1,Us(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===yo||t.mapping===wo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ur=this._renderer.getRenderTarget(),Fr=this._renderer.getActiveCubeFace(),Nr=this._renderer.getActiveMipmapLevel(),Or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:es,format:jn,colorSpace:Eo,depthBuffer:!1},o=Qc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dp(s)),this._blurMaterial=Ip(s,t,e)}return o}_compileMaterial(t){const e=new H(this._lodPlanes[0],t);this._renderer.compile(e,Lr)}_sceneToCubeUV(t,e,n,o,s){const l=new Bn(90,1,e,n),d=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,c=h.autoClear,f=h.toneMapping;h.getClearColor(Jc),h.toneMapping=Ri,h.autoClear=!1;const g=new Za({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),x=new H(new ue,g);let p=!1;const m=t.background;m?m.isColor&&(g.color.copy(m),t.background=null,p=!0):(g.color.copy(Jc),p=!0);for(let S=0;S<6;S++){const M=S%3;M===0?(l.up.set(0,d[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[S],s.y,s.z)):M===1?(l.up.set(0,0,d[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[S],s.z)):(l.up.set(0,d[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[S]));const v=this._cubeSize;Us(o,M*v,S>2?v:0,v,v),h.setRenderTarget(o),p&&h.render(x,l),h.render(t,l)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=c,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,o=t.mapping===yo||t.mapping===wo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=el()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tl());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new H(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Us(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Lr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Kc[(o-s-1)%Kc.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,o,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,o,"latitudinal",s),this._halfBlur(r,t,n,n,o,"longitudinal",s)}_halfBlur(t,e,n,o,s,r,a){const l=this._renderer,d=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new H(this._lodPlanes[o],d),c=d.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Xi-1),x=s/g,p=isFinite(s)?1+Math.floor(u*x):Xi;p>Xi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Xi}`);const m=[];let S=0;for(let E=0;E<Xi;++E){const P=E/x,w=Math.exp(-P*P/2);m.push(w),E===0?S+=w:E<p&&(S+=2*w)}for(let E=0;E<m.length;E++)m[E]=m[E]/S;c.envMap.value=t.texture,c.samples.value=p,c.weights.value=m,c.latitudinal.value=r==="latitudinal",a&&(c.poleAxis.value=a);const{_lodMax:M}=this;c.dTheta.value=g,c.mipInt.value=M-n;const v=this._sizeLods[o],C=3*v*(o>M-xo?o-M+xo:0),b=4*(this._cubeSize-v);Us(e,C,b,3*v,2*v),l.setRenderTarget(e),l.render(h,Lr)}}function Dp(i){const t=[],e=[],n=[];let o=i;const s=i-xo+1+Zc.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);e.push(a);let l=1/a;r>i-xo?l=Zc[r-i+xo-1]:r===0&&(l=0),n.push(l);const d=1/(a-2),u=-d,h=1+d,c=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,p=2,m=1,S=new Float32Array(x*g*f),M=new Float32Array(p*g*f),v=new Float32Array(m*g*f);for(let b=0;b<f;b++){const E=b%3*2/3-1,P=b>2?0:-1,w=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];S.set(w,x*g*b),M.set(c,p*g*b);const _=[b,b,b,b,b,b];v.set(_,m*g*b)}const C=new qe;C.setAttribute("position",new Le(S,x)),C.setAttribute("uv",new Le(M,p)),C.setAttribute("faceIndex",new Le(v,m)),t.push(C),o>xo&&o--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Qc(i,t,e){const n=new Ji(i,t,e);return n.texture.mapping=Zs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Us(i,t,e,n,o){i.viewport.set(t,e,n,o),i.scissor.set(t,e,n,o)}function Ip(i,t,e){const n=new Float32Array(Xi),o=new Z(0,1,0);return new vi({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:oc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function tl(){return new vi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function el(){return new vi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function oc(){return`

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
	`}function Lp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,d=l===na||l===ia,u=l===yo||l===wo;if(d||u){let h=t.get(a);const c=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==c)return e===null&&(e=new jc(i)),h=d?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return d&&f&&f.height>0||u&&f&&o(f)?(e===null&&(e=new jc(i)),h=d?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function o(a){let l=0;const d=6;for(let u=0;u<d;u++)a[u]!==void 0&&l++;return l===d}function s(a){const l=a.target;l.removeEventListener("dispose",s);const d=t.get(l);d!==void 0&&(t.delete(l),d.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Up(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let o;switch(n){case"WEBGL_depth_texture":o=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=i.getExtension(n)}return t[n]=o,o}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const o=e(n);return o===null&&Gi("THREE.WebGLRenderer: "+n+" extension not supported."),o}}}function Fp(i,t,e,n){const o={},s=new WeakMap;function r(h){const c=h.target;c.index!==null&&t.remove(c.index);for(const g in c.attributes)t.remove(c.attributes[g]);c.removeEventListener("dispose",r),delete o[c.id];const f=s.get(c);f&&(t.remove(f),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function a(h,c){return o[c.id]===!0||(c.addEventListener("dispose",r),o[c.id]=!0,e.memory.geometries++),c}function l(h){const c=h.attributes;for(const f in c)t.update(c[f],i.ARRAY_BUFFER)}function d(h){const c=[],f=h.index,g=h.attributes.position;let x=0;if(f!==null){const S=f.array;x=f.version;for(let M=0,v=S.length;M<v;M+=3){const C=S[M+0],b=S[M+1],E=S[M+2];c.push(C,b,b,E,E,C)}}else if(g!==void 0){const S=g.array;x=g.version;for(let M=0,v=S.length/3-1;M<v;M+=3){const C=M+0,b=M+1,E=M+2;c.push(C,b,b,E,E,C)}}else return;const p=new(t0(c)?o0:i0)(c,1);p.version=x;const m=s.get(h);m&&t.remove(m),s.set(h,p)}function u(h){const c=s.get(h);if(c){const f=h.index;f!==null&&c.version<f.version&&d(h)}else d(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Np(i,t,e){let n;function o(c){n=c}let s,r;function a(c){s=c.type,r=c.bytesPerElement}function l(c,f){i.drawElements(n,f,s,c*r),e.update(f,n,1)}function d(c,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,c*r,g),e.update(f,n,g))}function u(c,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,c,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function h(c,f,g,x){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)d(c[m]/r,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,c,0,x,0,g);let m=0;for(let S=0;S<g;S++)m+=f[S]*x[S];e.update(m,n,1)}}this.setMode=o,this.setIndex=a,this.render=l,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Op(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:n}}function zp(i,t,e){const n=new WeakMap,o=new tn;function s(r,a,l){const d=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let c=n.get(a);if(c===void 0||c.count!==h){let _=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",_)};var f=_;c!==void 0&&c.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),x===!0&&(v=2),p===!0&&(v=3);let C=a.attributes.position.count*v,b=1;C>t.maxTextureSize&&(b=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const E=new Float32Array(C*b*4*h),P=new e0(E,C,b,h);P.type=ii,P.needsUpdate=!0;const w=v*4;for(let T=0;T<h;T++){const I=m[T],U=S[T],F=M[T],W=C*b*4*T;for(let k=0;k<I.count;k++){const N=k*w;g===!0&&(o.fromBufferAttribute(I,k),E[W+N+0]=o.x,E[W+N+1]=o.y,E[W+N+2]=o.z,E[W+N+3]=0),x===!0&&(o.fromBufferAttribute(U,k),E[W+N+4]=o.x,E[W+N+5]=o.y,E[W+N+6]=o.z,E[W+N+7]=0),p===!0&&(o.fromBufferAttribute(F,k),E[W+N+8]=o.x,E[W+N+9]=o.y,E[W+N+10]=o.z,E[W+N+11]=F.itemSize===4?o.w:1)}}c={count:h,texture:P,size:new Kt(C,b)},n.set(a,c),a.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<d.length;p++)g+=d[p];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",d)}l.getUniforms().setValue(i,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:s}}function Bp(i,t,e,n){let o=new WeakMap;function s(l){const d=n.render.frame,u=l.geometry,h=t.get(l,u);if(o.get(h)!==d&&(t.update(h),o.set(h,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),o.get(l)!==d&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),o.set(l,d))),l.isSkinnedMesh){const c=l.skeleton;o.get(c)!==d&&(c.update(),o.set(c,d))}return h}function r(){o=new WeakMap}function a(l){const d=l.target;d.removeEventListener("dispose",a),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:s,dispose:r}}const M0=new En,nl=new l0(1,1),S0=new e0,y0=new wd,w0=new a0,il=[],ol=[],sl=new Float32Array(16),rl=new Float32Array(9),al=new Float32Array(4);function Lo(i,t,e){const n=i[0];if(n<=0||n>0)return i;const o=t*e;let s=il[o];if(s===void 0&&(s=new Float32Array(o),il[o]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(s,a)}return s}function Mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function js(i,t){let e=ol[t];e===void 0&&(e=new Int32Array(t),ol[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Gp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Hp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2fv(this.addr,t),Sn(e,t)}}function kp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;i.uniform3fv(this.addr,t),Sn(e,t)}}function Vp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4fv(this.addr,t),Sn(e,t)}}function Wp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,n))return;al.set(n),i.uniformMatrix2fv(this.addr,!1,al),Sn(e,n)}}function Xp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,n))return;rl.set(n),i.uniformMatrix3fv(this.addr,!1,rl),Sn(e,n)}}function Yp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,n))return;sl.set(n),i.uniformMatrix4fv(this.addr,!1,sl),Sn(e,n)}}function $p(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2iv(this.addr,t),Sn(e,t)}}function Zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3iv(this.addr,t),Sn(e,t)}}function Jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4iv(this.addr,t),Sn(e,t)}}function Kp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2uiv(this.addr,t),Sn(e,t)}}function Qp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3uiv(this.addr,t),Sn(e,t)}}function tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4uiv(this.addr,t),Sn(e,t)}}function em(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o);let s;this.type===i.SAMPLER_2D_SHADOW?(nl.compareFunction=Ql,s=nl):s=M0,e.setTexture2D(t||s,o)}function nm(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture3D(t||y0,o)}function im(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTextureCube(t||w0,o)}function om(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture2DArray(t||S0,o)}function sm(i){switch(i){case 5126:return Gp;case 35664:return Hp;case 35665:return kp;case 35666:return Vp;case 35674:return Wp;case 35675:return Xp;case 35676:return Yp;case 5124:case 35670:return $p;case 35667:case 35671:return qp;case 35668:case 35672:return Zp;case 35669:case 35673:return Jp;case 5125:return Kp;case 36294:return jp;case 36295:return Qp;case 36296:return tm;case 35678:case 36198:case 36298:case 36306:case 35682:return em;case 35679:case 36299:case 36307:return nm;case 35680:case 36300:case 36308:case 36293:return im;case 36289:case 36303:case 36311:case 36292:return om}}function rm(i,t){i.uniform1fv(this.addr,t)}function am(i,t){const e=Lo(t,this.size,2);i.uniform2fv(this.addr,e)}function cm(i,t){const e=Lo(t,this.size,3);i.uniform3fv(this.addr,e)}function lm(i,t){const e=Lo(t,this.size,4);i.uniform4fv(this.addr,e)}function dm(i,t){const e=Lo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function um(i,t){const e=Lo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hm(i,t){const e=Lo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fm(i,t){i.uniform1iv(this.addr,t)}function pm(i,t){i.uniform2iv(this.addr,t)}function mm(i,t){i.uniform3iv(this.addr,t)}function gm(i,t){i.uniform4iv(this.addr,t)}function xm(i,t){i.uniform1uiv(this.addr,t)}function _m(i,t){i.uniform2uiv(this.addr,t)}function vm(i,t){i.uniform3uiv(this.addr,t)}function Mm(i,t){i.uniform4uiv(this.addr,t)}function Sm(i,t,e){const n=this.cache,o=t.length,s=js(e,o);Mn(n,s)||(i.uniform1iv(this.addr,s),Sn(n,s));for(let r=0;r!==o;++r)e.setTexture2D(t[r]||M0,s[r])}function ym(i,t,e){const n=this.cache,o=t.length,s=js(e,o);Mn(n,s)||(i.uniform1iv(this.addr,s),Sn(n,s));for(let r=0;r!==o;++r)e.setTexture3D(t[r]||y0,s[r])}function wm(i,t,e){const n=this.cache,o=t.length,s=js(e,o);Mn(n,s)||(i.uniform1iv(this.addr,s),Sn(n,s));for(let r=0;r!==o;++r)e.setTextureCube(t[r]||w0,s[r])}function bm(i,t,e){const n=this.cache,o=t.length,s=js(e,o);Mn(n,s)||(i.uniform1iv(this.addr,s),Sn(n,s));for(let r=0;r!==o;++r)e.setTexture2DArray(t[r]||S0,s[r])}function Tm(i){switch(i){case 5126:return rm;case 35664:return am;case 35665:return cm;case 35666:return lm;case 35674:return dm;case 35675:return um;case 35676:return hm;case 5124:case 35670:return fm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return gm;case 5125:return xm;case 36294:return _m;case 36295:return vm;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return bm}}class Em{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sm(e.type)}}class Am{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tm(e.type)}}class Cm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(t,e[a.id],n)}}}const zr=/(\w+)(\])?(\[|\.)?/g;function cl(i,t){i.seq.push(t),i.map[t.id]=t}function Rm(i,t,e){const n=i.name,o=n.length;for(zr.lastIndex=0;;){const s=zr.exec(n),r=zr.lastIndex;let a=s[1];const l=s[2]==="]",d=s[3];if(l&&(a=a|0),d===void 0||d==="["&&r+2===o){cl(e,d===void 0?new Em(a,i,t):new Am(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Cm(a),cl(e,h)),e=h}}}class Vs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const s=t.getActiveUniform(e,o),r=t.getUniformLocation(e,s.name);Rm(s,r,this)}}setValue(t,e,n,o){const s=this.map[e];s!==void 0&&s.setValue(t,n,o)}setOptional(t,e,n){const o=e[n];o!==void 0&&this.setValue(t,n,o)}static upload(t,e,n,o){for(let s=0,r=e.length;s!==r;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,o)}}static seqWithValue(t,e){const n=[];for(let o=0,s=t.length;o!==s;++o){const r=t[o];r.id in e&&n.push(r)}return n}}function ll(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Pm=37297;let Dm=0;function Im(i,t){const e=i.split(`
`),n=[],o=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=o;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const dl=new ze;function Lm(i){Je._getMatrix(dl,Je.workingColorSpace,i);const t=`mat3( ${dl.elements.map(e=>e.toFixed(4))} )`;switch(Je.getTransfer(i)){case Ws:return[t,"LinearTransferOETF"];case Qe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ul(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=i.getShaderInfoLog(t).trim();if(n&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+o+`

`+Im(i.getShaderSource(t),r)}else return o}function Um(i,t){const e=Lm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fm(i,t){let e;switch(t){case J0:e="Linear";break;case K0:e="Reinhard";break;case j0:e="Cineon";break;case Hl:e="ACESFilmic";break;case td:e="AgX";break;case ed:e="Neutral";break;case Q0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fs=new Z;function Nm(){Je.getLuminanceCoefficients(Fs);const i=Fs.x.toFixed(4),t=Fs.y.toFixed(4),e=Fs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Om(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function zm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Bm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let o=0;o<n;o++){const s=i.getActiveAttrib(t,o),r=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Xo(i){return i!==""}function hl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Gm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Na(i){return i.replace(Gm,km)}const Hm=new Map;function km(i,t){let e=Be[t];if(e===void 0){const n=Hm.get(t);if(n!==void 0)e=Be[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Na(e)}const Vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pl(i){return i.replace(Vm,Wm)}function Wm(i,t,e,n){let o="";for(let s=parseInt(t);s<parseInt(e);s++)o+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function ml(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Xm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===zl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ym(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case yo:case wo:t="ENVMAP_TYPE_CUBE";break;case Zs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $m(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case wo:t="ENVMAP_MODE_REFRACTION";break}return t}function qm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Gl:t="ENVMAP_BLENDING_MULTIPLY";break;case q0:t="ENVMAP_BLENDING_MIX";break;case Z0:t="ENVMAP_BLENDING_ADD";break}return t}function Zm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Jm(i,t,e,n){const o=i.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=Xm(e),d=Ym(e),u=$m(e),h=qm(e),c=Zm(e),f=Om(e),g=zm(s),x=o.createProgram();let p,m,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xo).join(`
`),m.length>0&&(m+=`
`)):(p=[ml(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),m=[ml(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?Be.tonemapping_pars_fragment:"",e.toneMapping!==Ri?Fm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,Um("linearToOutputTexel",e.outputColorSpace),Nm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xo).join(`
`)),r=Na(r),r=hl(r,e),r=fl(r,e),a=Na(a),a=hl(a,e),a=fl(a,e),r=pl(r),a=pl(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=S+p+r,v=S+m+a,C=ll(o,o.VERTEX_SHADER,M),b=ll(o,o.FRAGMENT_SHADER,v);o.attachShader(x,C),o.attachShader(x,b),e.index0AttributeName!==void 0?o.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(x,0,"position"),o.linkProgram(x);function E(T){if(i.debug.checkShaderErrors){const I=o.getProgramInfoLog(x).trim(),U=o.getShaderInfoLog(C).trim(),F=o.getShaderInfoLog(b).trim();let W=!0,k=!0;if(o.getProgramParameter(x,o.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,x,C,b);else{const N=ul(o,C,"vertex"),G=ul(o,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(x,o.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+N+`
`+G)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||F==="")&&(k=!1);k&&(T.diagnostics={runnable:W,programLog:I,vertexShader:{log:U,prefix:p},fragmentShader:{log:F,prefix:m}})}o.deleteShader(C),o.deleteShader(b),P=new Vs(o,x),w=Bm(o,x)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=o.getProgramParameter(x,Pm)),_},this.destroy=function(){n.releaseStatesOfProgram(this),o.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=b,this}let Km=0;class jm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,o=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Qm(t),e.set(t,n)),n}}class Qm{constructor(t){this.id=Km++,this.code=t,this.usedTimes=0}}function t1(i,t,e,n,o,s,r){const a=new qa,l=new jm,d=new Set,u=[],h=o.logarithmicDepthBuffer,c=o.vertexTextures;let f=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return d.add(w),w===0?"uv":`uv${w}`}function p(w,_,T,I,U){const F=I.fog,W=U.geometry,k=w.isMeshStandardMaterial?I.environment:null,N=(w.isMeshStandardMaterial?e:t).get(w.envMap||k),G=N&&N.mapping===Zs?N.image.height:null,q=g[w.type];w.precision!==null&&(f=o.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const V=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,z=V!==void 0?V.length:0;let $=0;W.morphAttributes.position!==void 0&&($=1),W.morphAttributes.normal!==void 0&&($=2),W.morphAttributes.color!==void 0&&($=3);let lt,Y,it,tt;if(q){const Vt=ei[q];lt=Vt.vertexShader,Y=Vt.fragmentShader}else lt=w.vertexShader,Y=w.fragmentShader,l.update(w),it=l.getVertexShaderID(w),tt=l.getFragmentShaderID(w);const at=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Ct=U.isInstancedMesh===!0,Tt=U.isBatchedMesh===!0,It=!!w.map,dt=!!w.matcap,K=!!N,D=!!w.aoMap,ht=!!w.lightMap,nt=!!w.bumpMap,gt=!!w.normalMap,Et=!!w.displacementMap,Ht=!!w.emissiveMap,Lt=!!w.metalnessMap,L=!!w.roughnessMap,R=w.anisotropy>0,et=w.clearcoat>0,mt=w.dispersion>0,vt=w.iridescence>0,ft=w.sheen>0,Xt=w.transmission>0,zt=R&&!!w.anisotropyMap,Bt=et&&!!w.clearcoatMap,ie=et&&!!w.clearcoatNormalMap,At=et&&!!w.clearcoatRoughnessMap,kt=vt&&!!w.iridescenceMap,qt=vt&&!!w.iridescenceThicknessMap,ee=ft&&!!w.sheenColorMap,Ft=ft&&!!w.sheenRoughnessMap,ot=!!w.specularMap,Rt=!!w.specularColorMap,bt=!!w.specularIntensityMap,O=Xt&&!!w.transmissionMap,ut=Xt&&!!w.thicknessMap,J=!!w.gradientMap,Q=!!w.alphaMap,st=w.alphaTest>0,pt=!!w.alphaHash,St=!!w.extensions;let Zt=Ri;w.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Zt=i.toneMapping);const Yt={shaderID:q,shaderType:w.type,shaderName:w.name,vertexShader:lt,fragmentShader:Y,defines:w.defines,customVertexShaderID:it,customFragmentShaderID:tt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Tt,batchingColor:Tt&&U._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&U.instanceColor!==null,instancingMorph:Ct&&U.morphTexture!==null,supportsVertexTextures:c,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Eo,alphaToCoverage:!!w.alphaToCoverage,map:It,matcap:dt,envMap:K,envMapMode:K&&N.mapping,envMapCubeUVHeight:G,aoMap:D,lightMap:ht,bumpMap:nt,normalMap:gt,displacementMap:c&&Et,emissiveMap:Ht,normalMapObjectSpace:gt&&w.normalMapType===sd,normalMapTangentSpace:gt&&w.normalMapType===jl,metalnessMap:Lt,roughnessMap:L,anisotropy:R,anisotropyMap:zt,clearcoat:et,clearcoatMap:Bt,clearcoatNormalMap:ie,clearcoatRoughnessMap:At,dispersion:mt,iridescence:vt,iridescenceMap:kt,iridescenceThicknessMap:qt,sheen:ft,sheenColorMap:ee,sheenRoughnessMap:Ft,specularMap:ot,specularColorMap:Rt,specularIntensityMap:bt,transmission:Xt,transmissionMap:O,thicknessMap:ut,gradientMap:J,opaque:w.transparent===!1&&w.blending===_o&&w.alphaToCoverage===!1,alphaMap:Q,alphaTest:st,alphaHash:pt,combine:w.combine,mapUv:It&&x(w.map.channel),aoMapUv:D&&x(w.aoMap.channel),lightMapUv:ht&&x(w.lightMap.channel),bumpMapUv:nt&&x(w.bumpMap.channel),normalMapUv:gt&&x(w.normalMap.channel),displacementMapUv:Et&&x(w.displacementMap.channel),emissiveMapUv:Ht&&x(w.emissiveMap.channel),metalnessMapUv:Lt&&x(w.metalnessMap.channel),roughnessMapUv:L&&x(w.roughnessMap.channel),anisotropyMapUv:zt&&x(w.anisotropyMap.channel),clearcoatMapUv:Bt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ie&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&x(w.sheenRoughnessMap.channel),specularMapUv:ot&&x(w.specularMap.channel),specularColorMapUv:Rt&&x(w.specularColorMap.channel),specularIntensityMapUv:bt&&x(w.specularIntensityMap.channel),transmissionMapUv:O&&x(w.transmissionMap.channel),thicknessMapUv:ut&&x(w.thicknessMap.channel),alphaMapUv:Q&&x(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(gt||R),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(It||Q),fog:!!F,useFog:w.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:wt,skinning:U.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:$,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zt,decodeVideoTexture:It&&w.map.isVideoTexture===!0&&Je.getTransfer(w.map.colorSpace)===Qe,decodeVideoTextureEmissive:Ht&&w.emissiveMap.isVideoTexture===!0&&Je.getTransfer(w.emissiveMap.colorSpace)===Qe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===nn,flipSided:w.side===Ln,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:St&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&w.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Yt.vertexUv1s=d.has(1),Yt.vertexUv2s=d.has(2),Yt.vertexUv3s=d.has(3),d.clear(),Yt}function m(w){const _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(const T in w.defines)_.push(T),_.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(S(_,w),M(_,w),_.push(i.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function S(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function M(w,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){const _=g[w.type];let T;if(_){const I=ei[_];T=Nd.clone(I.uniforms)}else T=w.uniforms;return T}function C(w,_){let T;for(let I=0,U=u.length;I<U;I++){const F=u[I];if(F.cacheKey===_){T=F,++T.usedTimes;break}}return T===void 0&&(T=new Jm(i,_,w,s),u.push(T)),T}function b(w){if(--w.usedTimes===0){const _=u.indexOf(w);u[_]=u[u.length-1],u.pop(),w.destroy()}}function E(w){l.remove(w)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:C,releaseProgram:b,releaseShaderCache:E,programs:u,dispose:P}}function e1(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function o(r,a,l){i.get(r)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:o,dispose:s}}function n1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function gl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xl(){const i=[];let t=0;const e=[],n=[],o=[];function s(){t=0,e.length=0,n.length=0,o.length=0}function r(h,c,f,g,x,p){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:c,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},i[t]=m):(m.id=h.id,m.object=h,m.geometry=c,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=p),t++,m}function a(h,c,f,g,x,p){const m=r(h,c,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?o.push(m):e.push(m)}function l(h,c,f,g,x,p){const m=r(h,c,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?o.unshift(m):e.unshift(m)}function d(h,c){e.length>1&&e.sort(h||n1),n.length>1&&n.sort(c||gl),o.length>1&&o.sort(c||gl)}function u(){for(let h=t,c=i.length;h<c;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:o,init:s,push:a,unshift:l,finish:u,sort:d}}function i1(){let i=new WeakMap;function t(n,o){const s=i.get(n);let r;return s===void 0?(r=new xl,i.set(n,[r])):o>=s.length?(r=new xl,s.push(r)):r=s[o],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function o1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Z,color:new Ge};break;case"SpotLight":e={position:new Z,direction:new Z,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":e={color:new Ge,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function s1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let r1=0;function a1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function c1(i){const t=new o1,e=s1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new Z);const o=new Z,s=new je,r=new je;function a(d){let u=0,h=0,c=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,S=0,M=0,v=0,C=0,b=0,E=0;d.sort(a1);for(let w=0,_=d.length;w<_;w++){const T=d[w],I=T.color,U=T.intensity,F=T.distance,W=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=I.r*U,h+=I.g*U,c+=I.b*U;else if(T.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(T.sh.coefficients[k],U);E++}else if(T.isDirectionalLight){const k=t.get(T);if(k.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const N=T.shadow,G=e.get(T);G.shadowIntensity=N.intensity,G.shadowBias=N.bias,G.shadowNormalBias=N.normalBias,G.shadowRadius=N.radius,G.shadowMapSize=N.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=T.shadow.matrix,S++}n.directional[f]=k,f++}else if(T.isSpotLight){const k=t.get(T);k.position.setFromMatrixPosition(T.matrixWorld),k.color.copy(I).multiplyScalar(U),k.distance=F,k.coneCos=Math.cos(T.angle),k.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),k.decay=T.decay,n.spot[x]=k;const N=T.shadow;if(T.map&&(n.spotLightMap[C]=T.map,C++,N.updateMatrices(T),T.castShadow&&b++),n.spotLightMatrix[x]=N.matrix,T.castShadow){const G=e.get(T);G.shadowIntensity=N.intensity,G.shadowBias=N.bias,G.shadowNormalBias=N.normalBias,G.shadowRadius=N.radius,G.shadowMapSize=N.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=W,v++}x++}else if(T.isRectAreaLight){const k=t.get(T);k.color.copy(I).multiplyScalar(U),k.halfWidth.set(T.width*.5,0,0),k.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=k,p++}else if(T.isPointLight){const k=t.get(T);if(k.color.copy(T.color).multiplyScalar(T.intensity),k.distance=T.distance,k.decay=T.decay,T.castShadow){const N=T.shadow,G=e.get(T);G.shadowIntensity=N.intensity,G.shadowBias=N.bias,G.shadowNormalBias=N.normalBias,G.shadowRadius=N.radius,G.shadowMapSize=N.mapSize,G.shadowCameraNear=N.camera.near,G.shadowCameraFar=N.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=T.shadow.matrix,M++}n.point[g]=k,g++}else if(T.isHemisphereLight){const k=t.get(T);k.skyColor.copy(T.color).multiplyScalar(U),k.groundColor.copy(T.groundColor).multiplyScalar(U),n.hemi[m]=k,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=c;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==p||P.hemiLength!==m||P.numDirectionalShadows!==S||P.numPointShadows!==M||P.numSpotShadows!==v||P.numSpotMaps!==C||P.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+C-b,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,P.directionalLength=f,P.pointLength=g,P.spotLength=x,P.rectAreaLength=p,P.hemiLength=m,P.numDirectionalShadows=S,P.numPointShadows=M,P.numSpotShadows=v,P.numSpotMaps=C,P.numLightProbes=E,n.version=r1++)}function l(d,u){let h=0,c=0,f=0,g=0,x=0;const p=u.matrixWorldInverse;for(let m=0,S=d.length;m<S;m++){const M=d[m];if(M.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),o.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(p),h++}else if(M.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(M.matrixWorld),o.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(p),f++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),r.identity(),s.copy(M.matrixWorld),s.premultiply(p),r.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const v=n.point[c];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),c++}else if(M.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function _l(i){const t=new c1(i),e=[],n=[];function o(u){d.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function r(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const d={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:d,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function l1(i){let t=new WeakMap;function e(o,s=0){const r=t.get(o);let a;return r===void 0?(a=new _l(i),t.set(o,[a])):s>=r.length?(a=new _l(i),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const d1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u1=`uniform sampler2D shadow_pass;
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
}`;function h1(i,t,e){let n=new Ka;const o=new Kt,s=new Kt,r=new tn,a=new Ru({depthPacking:od}),l=new Pu,d={},u=e.maxTextureSize,h={[Ii]:Ln,[Ln]:Ii,[nn]:nn},c=new vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:d1,fragmentShader:u1}),f=c.clone();f.defines.HORIZONTAL_PASS=1;const g=new qe;g.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new H(g,c),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zl;let m=this.type;this.render=function(b,E,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;const w=i.getRenderTarget(),_=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ci),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=m!==pi&&this.type===pi,F=m===pi&&this.type!==pi;for(let W=0,k=b.length;W<k;W++){const N=b[W],G=N.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;o.copy(G.mapSize);const q=G.getFrameExtents();if(o.multiply(q),s.copy(G.mapSize),(o.x>u||o.y>u)&&(o.x>u&&(s.x=Math.floor(u/q.x),o.x=s.x*q.x,G.mapSize.x=s.x),o.y>u&&(s.y=Math.floor(u/q.y),o.y=s.y*q.y,G.mapSize.y=s.y)),G.map===null||U===!0||F===!0){const z=this.type!==pi?{minFilter:Gn,magFilter:Gn}:{};G.map!==null&&G.map.dispose(),G.map=new Ji(o.x,o.y,z),G.map.texture.name=N.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const V=G.getViewportCount();for(let z=0;z<V;z++){const $=G.getViewport(z);r.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),I.viewport(r),G.updateMatrices(N,z),n=G.getFrustum(),v(E,P,G.camera,N,this.type)}G.isPointLightShadow!==!0&&this.type===pi&&S(G,P),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(w,_,T)};function S(b,E){const P=t.update(x);c.defines.VSM_SAMPLES!==b.blurSamples&&(c.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,c.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ji(o.x,o.y)),c.uniforms.shadow_pass.value=b.map.texture,c.uniforms.resolution.value=b.mapSize,c.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,P,c,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,P,f,x,null)}function M(b,E,P,w){let _=null;const T=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(T!==void 0)_=T;else if(_=P.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const I=_.uuid,U=E.uuid;let F=d[I];F===void 0&&(F={},d[I]=F);let W=F[U];W===void 0&&(W=_.clone(),F[U]=W,E.addEventListener("dispose",C)),_=W}if(_.visible=E.visible,_.wireframe=E.wireframe,w===pi?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:h[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const I=i.properties.get(_);I.light=P}return _}function v(b,E,P,w,_){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&_===pi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);const U=t.update(b),F=b.material;if(Array.isArray(F)){const W=U.groups;for(let k=0,N=W.length;k<N;k++){const G=W[k],q=F[G.materialIndex];if(q&&q.visible){const V=M(b,q,w,_);b.onBeforeShadow(i,b,E,P,U,V,G),i.renderBufferDirect(P,null,U,V,b,G),b.onAfterShadow(i,b,E,P,U,V,G)}}}else if(F.visible){const W=M(b,F,w,_);b.onBeforeShadow(i,b,E,P,U,W,null),i.renderBufferDirect(P,null,U,W,b,null),b.onAfterShadow(i,b,E,P,U,W,null)}}const I=b.children;for(let U=0,F=I.length;U<F;U++)v(I[U],E,P,w,_)}function C(b){b.target.removeEventListener("dispose",C);for(const P in d){const w=d[P],_=b.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}const f1={[Zr]:Jr,[Kr]:ta,[jr]:ea,[So]:Qr,[Jr]:Zr,[ta]:Kr,[ea]:jr,[Qr]:So};function p1(i,t){function e(){let O=!1;const ut=new tn;let J=null;const Q=new tn(0,0,0,0);return{setMask:function(st){J!==st&&!O&&(i.colorMask(st,st,st,st),J=st)},setLocked:function(st){O=st},setClear:function(st,pt,St,Zt,Yt){Yt===!0&&(st*=Zt,pt*=Zt,St*=Zt),ut.set(st,pt,St,Zt),Q.equals(ut)===!1&&(i.clearColor(st,pt,St,Zt),Q.copy(ut))},reset:function(){O=!1,J=null,Q.set(-1,0,0,0)}}}function n(){let O=!1,ut=!1,J=null,Q=null,st=null;return{setReversed:function(pt){if(ut!==pt){const St=t.get("EXT_clip_control");ut?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT);const Zt=st;st=null,this.setClear(Zt)}ut=pt},getReversed:function(){return ut},setTest:function(pt){pt?at(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(pt){J!==pt&&!O&&(i.depthMask(pt),J=pt)},setFunc:function(pt){if(ut&&(pt=f1[pt]),Q!==pt){switch(pt){case Zr:i.depthFunc(i.NEVER);break;case Jr:i.depthFunc(i.ALWAYS);break;case Kr:i.depthFunc(i.LESS);break;case So:i.depthFunc(i.LEQUAL);break;case jr:i.depthFunc(i.EQUAL);break;case Qr:i.depthFunc(i.GEQUAL);break;case ta:i.depthFunc(i.GREATER);break;case ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=pt}},setLocked:function(pt){O=pt},setClear:function(pt){st!==pt&&(ut&&(pt=1-pt),i.clearDepth(pt),st=pt)},reset:function(){O=!1,J=null,Q=null,st=null,ut=!1}}}function o(){let O=!1,ut=null,J=null,Q=null,st=null,pt=null,St=null,Zt=null,Yt=null;return{setTest:function(Vt){O||(Vt?at(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(Vt){ut!==Vt&&!O&&(i.stencilMask(Vt),ut=Vt)},setFunc:function(Vt,ae,Me){(J!==Vt||Q!==ae||st!==Me)&&(i.stencilFunc(Vt,ae,Me),J=Vt,Q=ae,st=Me)},setOp:function(Vt,ae,Me){(pt!==Vt||St!==ae||Zt!==Me)&&(i.stencilOp(Vt,ae,Me),pt=Vt,St=ae,Zt=Me)},setLocked:function(Vt){O=Vt},setClear:function(Vt){Yt!==Vt&&(i.clearStencil(Vt),Yt=Vt)},reset:function(){O=!1,ut=null,J=null,Q=null,st=null,pt=null,St=null,Zt=null,Yt=null}}}const s=new e,r=new n,a=new o,l=new WeakMap,d=new WeakMap;let u={},h={},c=new WeakMap,f=[],g=null,x=!1,p=null,m=null,S=null,M=null,v=null,C=null,b=null,E=new Ge(0,0,0),P=0,w=!1,_=null,T=null,I=null,U=null,F=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,N=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=N>=1):G.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=N>=2);let q=null,V={};const z=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),lt=new tn().fromArray(z),Y=new tn().fromArray($);function it(O,ut,J,Q){const st=new Uint8Array(4),pt=i.createTexture();i.bindTexture(O,pt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let St=0;St<J;St++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(ut+St,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return pt}const tt={};tt[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),at(i.DEPTH_TEST),r.setFunc(So),nt(!1),gt(ac),at(i.CULL_FACE),D(Ci);function at(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function wt(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Ct(O,ut){return h[O]!==ut?(i.bindFramebuffer(O,ut),h[O]=ut,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ut),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Tt(O,ut){let J=f,Q=!1;if(O){J=c.get(ut),J===void 0&&(J=[],c.set(ut,J));const st=O.textures;if(J.length!==st.length||J[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,St=st.length;pt<St;pt++)J[pt]=i.COLOR_ATTACHMENT0+pt;J.length=st.length,Q=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,Q=!0);Q&&i.drawBuffers(J)}function It(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const dt={[Vi]:i.FUNC_ADD,[D0]:i.FUNC_SUBTRACT,[I0]:i.FUNC_REVERSE_SUBTRACT};dt[L0]=i.MIN,dt[U0]=i.MAX;const K={[F0]:i.ZERO,[N0]:i.ONE,[O0]:i.SRC_COLOR,[$r]:i.SRC_ALPHA,[V0]:i.SRC_ALPHA_SATURATE,[H0]:i.DST_COLOR,[B0]:i.DST_ALPHA,[z0]:i.ONE_MINUS_SRC_COLOR,[qr]:i.ONE_MINUS_SRC_ALPHA,[k0]:i.ONE_MINUS_DST_COLOR,[G0]:i.ONE_MINUS_DST_ALPHA,[W0]:i.CONSTANT_COLOR,[X0]:i.ONE_MINUS_CONSTANT_COLOR,[Y0]:i.CONSTANT_ALPHA,[$0]:i.ONE_MINUS_CONSTANT_ALPHA};function D(O,ut,J,Q,st,pt,St,Zt,Yt,Vt){if(O===Ci){x===!0&&(wt(i.BLEND),x=!1);return}if(x===!1&&(at(i.BLEND),x=!0),O!==P0){if(O!==p||Vt!==w){if((m!==Vi||v!==Vi)&&(i.blendEquation(i.FUNC_ADD),m=Vi,v=Vi),Vt)switch(O){case _o:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cc:i.blendFunc(i.ONE,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case _o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}S=null,M=null,C=null,b=null,E.set(0,0,0),P=0,p=O,w=Vt}return}st=st||ut,pt=pt||J,St=St||Q,(ut!==m||st!==v)&&(i.blendEquationSeparate(dt[ut],dt[st]),m=ut,v=st),(J!==S||Q!==M||pt!==C||St!==b)&&(i.blendFuncSeparate(K[J],K[Q],K[pt],K[St]),S=J,M=Q,C=pt,b=St),(Zt.equals(E)===!1||Yt!==P)&&(i.blendColor(Zt.r,Zt.g,Zt.b,Yt),E.copy(Zt),P=Yt),p=O,w=!1}function ht(O,ut){O.side===nn?wt(i.CULL_FACE):at(i.CULL_FACE);let J=O.side===Ln;ut&&(J=!J),nt(J),O.blending===_o&&O.transparent===!1?D(Ci):D(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),s.setMask(O.colorWrite);const Q=O.stencilWrite;a.setTest(Q),Q&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ht(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(O){_!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),_=O)}function gt(O){O!==C0?(at(i.CULL_FACE),O!==T&&(O===ac?i.cullFace(i.BACK):O===R0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),T=O}function Et(O){O!==I&&(k&&i.lineWidth(O),I=O)}function Ht(O,ut,J){O?(at(i.POLYGON_OFFSET_FILL),(U!==ut||F!==J)&&(i.polygonOffset(ut,J),U=ut,F=J)):wt(i.POLYGON_OFFSET_FILL)}function Lt(O){O?at(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function L(O){O===void 0&&(O=i.TEXTURE0+W-1),q!==O&&(i.activeTexture(O),q=O)}function R(O,ut,J){J===void 0&&(q===null?J=i.TEXTURE0+W-1:J=q);let Q=V[J];Q===void 0&&(Q={type:void 0,texture:void 0},V[J]=Q),(Q.type!==O||Q.texture!==ut)&&(q!==J&&(i.activeTexture(J),q=J),i.bindTexture(O,ut||tt[O]),Q.type=O,Q.texture=ut)}function et(){const O=V[q];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function mt(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Xt(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Bt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ie(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function At(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function kt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function qt(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(O){lt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),lt.copy(O))}function Ft(O){Y.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Y.copy(O))}function ot(O,ut){let J=d.get(ut);J===void 0&&(J=new WeakMap,d.set(ut,J));let Q=J.get(O);Q===void 0&&(Q=i.getUniformBlockIndex(ut,O.name),J.set(O,Q))}function Rt(O,ut){const Q=d.get(ut).get(O);l.get(ut)!==Q&&(i.uniformBlockBinding(ut,Q,O.__bindingPointIndex),l.set(ut,Q))}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},q=null,V={},h={},c=new WeakMap,f=[],g=null,x=!1,p=null,m=null,S=null,M=null,v=null,C=null,b=null,E=new Ge(0,0,0),P=0,w=!1,_=null,T=null,I=null,U=null,F=null,lt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:at,disable:wt,bindFramebuffer:Ct,drawBuffers:Tt,useProgram:It,setBlending:D,setMaterial:ht,setFlipSided:nt,setCullFace:gt,setLineWidth:Et,setPolygonOffset:Ht,setScissorTest:Lt,activeTexture:L,bindTexture:R,unbindTexture:et,compressedTexImage2D:mt,compressedTexImage3D:vt,texImage2D:kt,texImage3D:qt,updateUBOMapping:ot,uniformBlockBinding:Rt,texStorage2D:ie,texStorage3D:At,texSubImage2D:ft,texSubImage3D:Xt,compressedTexSubImage2D:zt,compressedTexSubImage3D:Bt,scissor:ee,viewport:Ft,reset:bt}}function m1(i,t,e,n,o,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Kt,u=new WeakMap;let h;const c=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,R){return f?new OffscreenCanvas(L,R):Jo("canvas")}function x(L,R,et){let mt=1;const vt=Lt(L);if((vt.width>et||vt.height>et)&&(mt=et/Math.max(vt.width,vt.height)),mt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ft=Math.floor(mt*vt.width),Xt=Math.floor(mt*vt.height);h===void 0&&(h=g(ft,Xt));const zt=R?g(ft,Xt):h;return zt.width=ft,zt.height=Xt,zt.getContext("2d").drawImage(L,0,0,ft,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+ft+"x"+Xt+")."),zt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),L;return L}function p(L){return L.generateMipmaps}function m(L){i.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(L,R,et,mt,vt=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ft=R;if(R===i.RED&&(et===i.FLOAT&&(ft=i.R32F),et===i.HALF_FLOAT&&(ft=i.R16F),et===i.UNSIGNED_BYTE&&(ft=i.R8)),R===i.RED_INTEGER&&(et===i.UNSIGNED_BYTE&&(ft=i.R8UI),et===i.UNSIGNED_SHORT&&(ft=i.R16UI),et===i.UNSIGNED_INT&&(ft=i.R32UI),et===i.BYTE&&(ft=i.R8I),et===i.SHORT&&(ft=i.R16I),et===i.INT&&(ft=i.R32I)),R===i.RG&&(et===i.FLOAT&&(ft=i.RG32F),et===i.HALF_FLOAT&&(ft=i.RG16F),et===i.UNSIGNED_BYTE&&(ft=i.RG8)),R===i.RG_INTEGER&&(et===i.UNSIGNED_BYTE&&(ft=i.RG8UI),et===i.UNSIGNED_SHORT&&(ft=i.RG16UI),et===i.UNSIGNED_INT&&(ft=i.RG32UI),et===i.BYTE&&(ft=i.RG8I),et===i.SHORT&&(ft=i.RG16I),et===i.INT&&(ft=i.RG32I)),R===i.RGB_INTEGER&&(et===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),et===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),et===i.UNSIGNED_INT&&(ft=i.RGB32UI),et===i.BYTE&&(ft=i.RGB8I),et===i.SHORT&&(ft=i.RGB16I),et===i.INT&&(ft=i.RGB32I)),R===i.RGBA_INTEGER&&(et===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),et===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),et===i.UNSIGNED_INT&&(ft=i.RGBA32UI),et===i.BYTE&&(ft=i.RGBA8I),et===i.SHORT&&(ft=i.RGBA16I),et===i.INT&&(ft=i.RGBA32I)),R===i.RGB&&et===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),R===i.RGBA){const Xt=vt?Ws:Je.getTransfer(mt);et===i.FLOAT&&(ft=i.RGBA32F),et===i.HALF_FLOAT&&(ft=i.RGBA16F),et===i.UNSIGNED_BYTE&&(ft=Xt===Qe?i.SRGB8_ALPHA8:i.RGBA8),et===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),et===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function v(L,R){let et;return L?R===null||R===Zi||R===bo?et=i.DEPTH24_STENCIL8:R===ii?et=i.DEPTH32F_STENCIL8:R===Zo&&(et=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Zi||R===bo?et=i.DEPTH_COMPONENT24:R===ii?et=i.DEPTH_COMPONENT32F:R===Zo&&(et=i.DEPTH_COMPONENT16),et}function C(L,R){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==Gn&&L.minFilter!==ni?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function b(L){const R=L.target;R.removeEventListener("dispose",b),P(R),R.isVideoTexture&&u.delete(R)}function E(L){const R=L.target;R.removeEventListener("dispose",E),_(R)}function P(L){const R=n.get(L);if(R.__webglInit===void 0)return;const et=L.source,mt=c.get(et);if(mt){const vt=mt[R.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&w(L),Object.keys(mt).length===0&&c.delete(et)}n.remove(L)}function w(L){const R=n.get(L);i.deleteTexture(R.__webglTexture);const et=L.source,mt=c.get(et);delete mt[R.__cacheKey],r.memory.textures--}function _(L){const R=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(R.__webglFramebuffer[mt]))for(let vt=0;vt<R.__webglFramebuffer[mt].length;vt++)i.deleteFramebuffer(R.__webglFramebuffer[mt][vt]);else i.deleteFramebuffer(R.__webglFramebuffer[mt]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[mt])}else{if(Array.isArray(R.__webglFramebuffer))for(let mt=0;mt<R.__webglFramebuffer.length;mt++)i.deleteFramebuffer(R.__webglFramebuffer[mt]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let mt=0;mt<R.__webglColorRenderbuffer.length;mt++)R.__webglColorRenderbuffer[mt]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[mt]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const et=L.textures;for(let mt=0,vt=et.length;mt<vt;mt++){const ft=n.get(et[mt]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),r.memory.textures--),n.remove(et[mt])}n.remove(L)}let T=0;function I(){T=0}function U(){const L=T;return L>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+o.maxTextures),T+=1,L}function F(L){const R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function W(L,R){const et=n.get(L);if(L.isVideoTexture&&Et(L),L.isRenderTargetTexture===!1&&L.version>0&&et.__version!==L.version){const mt=L.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(et,L,R);return}}e.bindTexture(i.TEXTURE_2D,et.__webglTexture,i.TEXTURE0+R)}function k(L,R){const et=n.get(L);if(L.version>0&&et.__version!==L.version){Y(et,L,R);return}e.bindTexture(i.TEXTURE_2D_ARRAY,et.__webglTexture,i.TEXTURE0+R)}function N(L,R){const et=n.get(L);if(L.version>0&&et.__version!==L.version){Y(et,L,R);return}e.bindTexture(i.TEXTURE_3D,et.__webglTexture,i.TEXTURE0+R)}function G(L,R){const et=n.get(L);if(L.version>0&&et.__version!==L.version){it(et,L,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture,i.TEXTURE0+R)}const q={[qo]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[oa]:i.MIRRORED_REPEAT},V={[Gn]:i.NEAREST,[nd]:i.NEAREST_MIPMAP_NEAREST,[ss]:i.NEAREST_MIPMAP_LINEAR,[ni]:i.LINEAR,[ir]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},z={[rd]:i.NEVER,[hd]:i.ALWAYS,[ad]:i.LESS,[Ql]:i.LEQUAL,[cd]:i.EQUAL,[ud]:i.GEQUAL,[ld]:i.GREATER,[dd]:i.NOTEQUAL};function $(L,R){if(R.type===ii&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===ni||R.magFilter===ir||R.magFilter===ss||R.magFilter===$i||R.minFilter===ni||R.minFilter===ir||R.minFilter===ss||R.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,q[R.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,q[R.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,q[R.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,V[R.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,V[R.minFilter]),R.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,z[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Gn||R.minFilter!==ss&&R.minFilter!==$i||R.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,o.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function lt(L,R){let et=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",b));const mt=R.source;let vt=c.get(mt);vt===void 0&&(vt={},c.set(mt,vt));const ft=F(R);if(ft!==L.__cacheKey){vt[ft]===void 0&&(vt[ft]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,et=!0),vt[ft].usedTimes++;const Xt=vt[L.__cacheKey];Xt!==void 0&&(vt[L.__cacheKey].usedTimes--,Xt.usedTimes===0&&w(R)),L.__cacheKey=ft,L.__webglTexture=vt[ft].texture}return et}function Y(L,R,et){let mt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(mt=i.TEXTURE_3D);const vt=lt(L,R),ft=R.source;e.bindTexture(mt,L.__webglTexture,i.TEXTURE0+et);const Xt=n.get(ft);if(ft.version!==Xt.__version||vt===!0){e.activeTexture(i.TEXTURE0+et);const zt=Je.getPrimaries(Je.workingColorSpace),Bt=R.colorSpace===Ai?null:Je.getPrimaries(R.colorSpace),ie=R.colorSpace===Ai||zt===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let At=x(R.image,!1,o.maxTextureSize);At=Ht(R,At);const kt=s.convert(R.format,R.colorSpace),qt=s.convert(R.type);let ee=M(R.internalFormat,kt,qt,R.colorSpace,R.isVideoTexture);$(mt,R);let Ft;const ot=R.mipmaps,Rt=R.isVideoTexture!==!0,bt=Xt.__version===void 0||vt===!0,O=ft.dataReady,ut=C(R,At);if(R.isDepthTexture)ee=v(R.format===To,R.type),bt&&(Rt?e.texStorage2D(i.TEXTURE_2D,1,ee,At.width,At.height):e.texImage2D(i.TEXTURE_2D,0,ee,At.width,At.height,0,kt,qt,null));else if(R.isDataTexture)if(ot.length>0){Rt&&bt&&e.texStorage2D(i.TEXTURE_2D,ut,ee,ot[0].width,ot[0].height);for(let J=0,Q=ot.length;J<Q;J++)Ft=ot[J],Rt?O&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Ft.width,Ft.height,kt,qt,Ft.data):e.texImage2D(i.TEXTURE_2D,J,ee,Ft.width,Ft.height,0,kt,qt,Ft.data);R.generateMipmaps=!1}else Rt?(bt&&e.texStorage2D(i.TEXTURE_2D,ut,ee,At.width,At.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At.width,At.height,kt,qt,At.data)):e.texImage2D(i.TEXTURE_2D,0,ee,At.width,At.height,0,kt,qt,At.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Rt&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,ee,ot[0].width,ot[0].height,At.depth);for(let J=0,Q=ot.length;J<Q;J++)if(Ft=ot[J],R.format!==jn)if(kt!==null)if(Rt){if(O)if(R.layerUpdates.size>0){const st=qc(Ft.width,Ft.height,R.format,R.type);for(const pt of R.layerUpdates){const St=Ft.data.subarray(pt*st/Ft.data.BYTES_PER_ELEMENT,(pt+1)*st/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,pt,Ft.width,Ft.height,1,kt,St)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Ft.width,Ft.height,At.depth,kt,Ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,ee,Ft.width,Ft.height,At.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Ft.width,Ft.height,At.depth,kt,qt,Ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,ee,Ft.width,Ft.height,At.depth,0,kt,qt,Ft.data)}else{Rt&&bt&&e.texStorage2D(i.TEXTURE_2D,ut,ee,ot[0].width,ot[0].height);for(let J=0,Q=ot.length;J<Q;J++)Ft=ot[J],R.format!==jn?kt!==null?Rt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Ft.width,Ft.height,kt,Ft.data):e.compressedTexImage2D(i.TEXTURE_2D,J,ee,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?O&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Ft.width,Ft.height,kt,qt,Ft.data):e.texImage2D(i.TEXTURE_2D,J,ee,Ft.width,Ft.height,0,kt,qt,Ft.data)}else if(R.isDataArrayTexture)if(Rt){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,ee,At.width,At.height,At.depth),O)if(R.layerUpdates.size>0){const J=qc(At.width,At.height,R.format,R.type);for(const Q of R.layerUpdates){const st=At.data.subarray(Q*J/At.data.BYTES_PER_ELEMENT,(Q+1)*J/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,At.width,At.height,1,kt,qt,st)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,kt,qt,At.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,At.width,At.height,At.depth,0,kt,qt,At.data);else if(R.isData3DTexture)Rt?(bt&&e.texStorage3D(i.TEXTURE_3D,ut,ee,At.width,At.height,At.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,kt,qt,At.data)):e.texImage3D(i.TEXTURE_3D,0,ee,At.width,At.height,At.depth,0,kt,qt,At.data);else if(R.isFramebufferTexture){if(bt)if(Rt)e.texStorage2D(i.TEXTURE_2D,ut,ee,At.width,At.height);else{let J=At.width,Q=At.height;for(let st=0;st<ut;st++)e.texImage2D(i.TEXTURE_2D,st,ee,J,Q,0,kt,qt,null),J>>=1,Q>>=1}}else if(ot.length>0){if(Rt&&bt){const J=Lt(ot[0]);e.texStorage2D(i.TEXTURE_2D,ut,ee,J.width,J.height)}for(let J=0,Q=ot.length;J<Q;J++)Ft=ot[J],Rt?O&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,kt,qt,Ft):e.texImage2D(i.TEXTURE_2D,J,ee,kt,qt,Ft);R.generateMipmaps=!1}else if(Rt){if(bt){const J=Lt(At);e.texStorage2D(i.TEXTURE_2D,ut,ee,J.width,J.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,kt,qt,At)}else e.texImage2D(i.TEXTURE_2D,0,ee,kt,qt,At);p(R)&&m(mt),Xt.__version=ft.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function it(L,R,et){if(R.image.length!==6)return;const mt=lt(L,R),vt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+et);const ft=n.get(vt);if(vt.version!==ft.__version||mt===!0){e.activeTexture(i.TEXTURE0+et);const Xt=Je.getPrimaries(Je.workingColorSpace),zt=R.colorSpace===Ai?null:Je.getPrimaries(R.colorSpace),Bt=R.colorSpace===Ai||Xt===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);const ie=R.isCompressedTexture||R.image[0].isCompressedTexture,At=R.image[0]&&R.image[0].isDataTexture,kt=[];for(let Q=0;Q<6;Q++)!ie&&!At?kt[Q]=x(R.image[Q],!0,o.maxCubemapSize):kt[Q]=At?R.image[Q].image:R.image[Q],kt[Q]=Ht(R,kt[Q]);const qt=kt[0],ee=s.convert(R.format,R.colorSpace),Ft=s.convert(R.type),ot=M(R.internalFormat,ee,Ft,R.colorSpace),Rt=R.isVideoTexture!==!0,bt=ft.__version===void 0||mt===!0,O=vt.dataReady;let ut=C(R,qt);$(i.TEXTURE_CUBE_MAP,R);let J;if(ie){Rt&&bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,ot,qt.width,qt.height);for(let Q=0;Q<6;Q++){J=kt[Q].mipmaps;for(let st=0;st<J.length;st++){const pt=J[st];R.format!==jn?ee!==null?Rt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,st,0,0,pt.width,pt.height,ee,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,st,ot,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,st,0,0,pt.width,pt.height,ee,Ft,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,st,ot,pt.width,pt.height,0,ee,Ft,pt.data)}}}else{if(J=R.mipmaps,Rt&&bt){J.length>0&&ut++;const Q=Lt(kt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,ot,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(At){Rt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,kt[Q].width,kt[Q].height,ee,Ft,kt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ot,kt[Q].width,kt[Q].height,0,ee,Ft,kt[Q].data);for(let st=0;st<J.length;st++){const St=J[st].image[Q].image;Rt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,st+1,0,0,St.width,St.height,ee,Ft,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,st+1,ot,St.width,St.height,0,ee,Ft,St.data)}}else{Rt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ee,Ft,kt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ot,ee,Ft,kt[Q]);for(let st=0;st<J.length;st++){const pt=J[st];Rt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,st+1,0,0,ee,Ft,pt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,st+1,ot,ee,Ft,pt.image[Q])}}}p(R)&&m(i.TEXTURE_CUBE_MAP),ft.__version=vt.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function tt(L,R,et,mt,vt,ft){const Xt=s.convert(et.format,et.colorSpace),zt=s.convert(et.type),Bt=M(et.internalFormat,Xt,zt,et.colorSpace),ie=n.get(R),At=n.get(et);if(At.__renderTarget=R,!ie.__hasExternalTextures){const kt=Math.max(1,R.width>>ft),qt=Math.max(1,R.height>>ft);vt===i.TEXTURE_3D||vt===i.TEXTURE_2D_ARRAY?e.texImage3D(vt,ft,Bt,kt,qt,R.depth,0,Xt,zt,null):e.texImage2D(vt,ft,Bt,kt,qt,0,Xt,zt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),gt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,vt,At.__webglTexture,0,nt(R)):(vt===i.TEXTURE_2D||vt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,vt,At.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(L,R,et){if(i.bindRenderbuffer(i.RENDERBUFFER,L),R.depthBuffer){const mt=R.depthTexture,vt=mt&&mt.isDepthTexture?mt.type:null,ft=v(R.stencilBuffer,vt),Xt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=nt(R);gt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,ft,R.width,R.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,ft,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ft,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Xt,i.RENDERBUFFER,L)}else{const mt=R.textures;for(let vt=0;vt<mt.length;vt++){const ft=mt[vt],Xt=s.convert(ft.format,ft.colorSpace),zt=s.convert(ft.type),Bt=M(ft.internalFormat,Xt,zt,ft.colorSpace),ie=nt(R);et&&gt(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,Bt,R.width,R.height):gt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,Bt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=n.get(R.depthTexture);mt.__renderTarget=R,(!mt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),W(R.depthTexture,0);const vt=mt.__webglTexture,ft=nt(R);if(R.depthTexture.format===vo)gt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,vt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,vt,0);else if(R.depthTexture.format===To)gt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,vt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function Ct(L){const R=n.get(L),et=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){const mt=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),mt){const vt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,mt.removeEventListener("dispose",vt)};mt.addEventListener("dispose",vt),R.__depthDisposeCallback=vt}R.__boundDepthTexture=mt}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");wt(R.__webglFramebuffer,L)}else if(et){R.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[mt]),R.__webglDepthbuffer[mt]===void 0)R.__webglDepthbuffer[mt]=i.createRenderbuffer(),at(R.__webglDepthbuffer[mt],L,!1);else{const vt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=R.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,ft)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),at(R.__webglDepthbuffer,L,!1);else{const mt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(L,R,et){const mt=n.get(L);R!==void 0&&tt(mt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),et!==void 0&&Ct(L)}function It(L){const R=L.texture,et=n.get(L),mt=n.get(R);L.addEventListener("dispose",E);const vt=L.textures,ft=L.isWebGLCubeRenderTarget===!0,Xt=vt.length>1;if(Xt||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=R.version,r.memory.textures++),ft){et.__webglFramebuffer=[];for(let zt=0;zt<6;zt++)if(R.mipmaps&&R.mipmaps.length>0){et.__webglFramebuffer[zt]=[];for(let Bt=0;Bt<R.mipmaps.length;Bt++)et.__webglFramebuffer[zt][Bt]=i.createFramebuffer()}else et.__webglFramebuffer[zt]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){et.__webglFramebuffer=[];for(let zt=0;zt<R.mipmaps.length;zt++)et.__webglFramebuffer[zt]=i.createFramebuffer()}else et.__webglFramebuffer=i.createFramebuffer();if(Xt)for(let zt=0,Bt=vt.length;zt<Bt;zt++){const ie=n.get(vt[zt]);ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture(),r.memory.textures++)}if(L.samples>0&&gt(L)===!1){et.__webglMultisampledFramebuffer=i.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let zt=0;zt<vt.length;zt++){const Bt=vt[zt];et.__webglColorRenderbuffer[zt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,et.__webglColorRenderbuffer[zt]);const ie=s.convert(Bt.format,Bt.colorSpace),At=s.convert(Bt.type),kt=M(Bt.internalFormat,ie,At,Bt.colorSpace,L.isXRRenderTarget===!0),qt=nt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,kt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,et.__webglColorRenderbuffer[zt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(et.__webglDepthRenderbuffer=i.createRenderbuffer(),at(et.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),$(i.TEXTURE_CUBE_MAP,R);for(let zt=0;zt<6;zt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Bt=0;Bt<R.mipmaps.length;Bt++)tt(et.__webglFramebuffer[zt][Bt],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Bt);else tt(et.__webglFramebuffer[zt],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0);p(R)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Xt){for(let zt=0,Bt=vt.length;zt<Bt;zt++){const ie=vt[zt],At=n.get(ie);e.bindTexture(i.TEXTURE_2D,At.__webglTexture),$(i.TEXTURE_2D,ie),tt(et.__webglFramebuffer,L,ie,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,0),p(ie)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let zt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(zt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(zt,mt.__webglTexture),$(zt,R),R.mipmaps&&R.mipmaps.length>0)for(let Bt=0;Bt<R.mipmaps.length;Bt++)tt(et.__webglFramebuffer[Bt],L,R,i.COLOR_ATTACHMENT0,zt,Bt);else tt(et.__webglFramebuffer,L,R,i.COLOR_ATTACHMENT0,zt,0);p(R)&&m(zt),e.unbindTexture()}L.depthBuffer&&Ct(L)}function dt(L){const R=L.textures;for(let et=0,mt=R.length;et<mt;et++){const vt=R[et];if(p(vt)){const ft=S(L),Xt=n.get(vt).__webglTexture;e.bindTexture(ft,Xt),m(ft),e.unbindTexture()}}}const K=[],D=[];function ht(L){if(L.samples>0){if(gt(L)===!1){const R=L.textures,et=L.width,mt=L.height;let vt=i.COLOR_BUFFER_BIT;const ft=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xt=n.get(L),zt=R.length>1;if(zt)for(let Bt=0;Bt<R.length;Bt++)e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let Bt=0;Bt<R.length;Bt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(vt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(vt|=i.STENCIL_BUFFER_BIT)),zt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Xt.__webglColorRenderbuffer[Bt]);const ie=n.get(R[Bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,et,mt,0,0,et,mt,vt,i.NEAREST),l===!0&&(K.length=0,D.length=0,K.push(i.COLOR_ATTACHMENT0+Bt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(K.push(ft),D.push(ft),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),zt)for(let Bt=0;Bt<R.length;Bt++){e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,Xt.__webglColorRenderbuffer[Bt]);const ie=n.get(R[Bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,ie,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const R=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function nt(L){return Math.min(o.maxSamples,L.samples)}function gt(L){const R=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Et(L){const R=r.render.frame;u.get(L)!==R&&(u.set(L,R),L.update())}function Ht(L,R){const et=L.colorSpace,mt=L.format,vt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||et!==Eo&&et!==Ai&&(Je.getTransfer(et)===Qe?(mt!==jn||vt!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),R}function Lt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(d.width=L.naturalWidth||L.width,d.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(d.width=L.displayWidth,d.height=L.displayHeight):(d.width=L.width,d.height=L.height),d}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=W,this.setTexture2DArray=k,this.setTexture3D=N,this.setTextureCube=G,this.rebindTextures=Tt,this.setupRenderTarget=It,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=gt}function g1(i,t){function e(n,o=Ai){let s;const r=Je.getTransfer(o);if(n===_i)return i.UNSIGNED_BYTE;if(n===Ga)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vl)return i.BYTE;if(n===Wl)return i.SHORT;if(n===Zo)return i.UNSIGNED_SHORT;if(n===Ba)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===es)return i.HALF_FLOAT;if(n===Yl)return i.ALPHA;if(n===$l)return i.RGB;if(n===jn)return i.RGBA;if(n===ql)return i.LUMINANCE;if(n===Zl)return i.LUMINANCE_ALPHA;if(n===vo)return i.DEPTH_COMPONENT;if(n===To)return i.DEPTH_STENCIL;if(n===ka)return i.RED;if(n===Va)return i.RED_INTEGER;if(n===Jl)return i.RG;if(n===Wa)return i.RG_INTEGER;if(n===Xa)return i.RGBA_INTEGER;if(n===Os||n===zs||n===Bs||n===Gs)if(r===Qe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Os)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Os)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sa||n===ra||n===aa||n===ca)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===sa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ra)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===aa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ca)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===la||n===da||n===ua)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===la||n===da)return r===Qe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ua)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ha||n===fa||n===pa||n===ma||n===ga||n===xa||n===_a||n===va||n===Ma||n===Sa||n===ya||n===wa||n===ba||n===Ta)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ha)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fa)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pa)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ma)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ga)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xa)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_a)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===va)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ma)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sa)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ya)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wa)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ba)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ta)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hs||n===Ea||n===Aa)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Hs)return r===Qe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ea)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Aa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kl||n===Ca||n===Ra||n===Pa)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Hs)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ca)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ra)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const x1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_1=`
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

}`;class v1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const o=new En,s=t.properties.get(o);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new vi({vertexShader:x1,fragmentShader:_1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new H(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class M1 extends Co{constructor(t,e){super();const n=this;let o=null,s=1,r=null,a="local-floor",l=1,d=null,u=null,h=null,c=null,f=null,g=null;const x=new v1,p=e.getContextAttributes();let m=null,S=null;const M=[],v=[],C=new Kt;let b=null;const E=new Bn;E.viewport=new tn;const P=new Bn;P.viewport=new tn;const w=[E,P],_=new Bu;let T=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let it=M[Y];return it===void 0&&(it=new br,M[Y]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Y){let it=M[Y];return it===void 0&&(it=new br,M[Y]=it),it.getGripSpace()},this.getHand=function(Y){let it=M[Y];return it===void 0&&(it=new br,M[Y]=it),it.getHandSpace()};function U(Y){const it=v.indexOf(Y.inputSource);if(it===-1)return;const tt=M[it];tt!==void 0&&(tt.update(Y.inputSource,Y.frame,d||r),tt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){o.removeEventListener("select",U),o.removeEventListener("selectstart",U),o.removeEventListener("selectend",U),o.removeEventListener("squeeze",U),o.removeEventListener("squeezestart",U),o.removeEventListener("squeezeend",U),o.removeEventListener("end",F),o.removeEventListener("inputsourceschange",W);for(let Y=0;Y<M.length;Y++){const it=v[Y];it!==null&&(v[Y]=null,M[Y].disconnect(it))}T=null,I=null,x.reset(),t.setRenderTarget(m),f=null,c=null,h=null,o=null,S=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||r},this.setReferenceSpace=function(Y){d=Y},this.getBaseLayer=function(){return c!==null?c:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(Y){if(o=Y,o!==null){if(m=t.getRenderTarget(),o.addEventListener("select",U),o.addEventListener("selectstart",U),o.addEventListener("selectend",U),o.addEventListener("squeeze",U),o.addEventListener("squeezestart",U),o.addEventListener("squeezeend",U),o.addEventListener("end",F),o.addEventListener("inputsourceschange",W),p.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,at=null,wt=null;p.depth&&(wt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=p.stencil?To:vo,at=p.stencil?bo:Zi);const Ct={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:s};h=new XRWebGLBinding(o,e),c=h.createProjectionLayer(Ct),o.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),S=new Ji(c.textureWidth,c.textureHeight,{format:jn,type:_i,depthTexture:new l0(c.textureWidth,c.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{const tt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(o,e,tt),o.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Ji(f.framebufferWidth,f.framebufferHeight,{format:jn,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),d=null,r=await o.requestReferenceSpace(a),lt.setContext(o),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(Y){for(let it=0;it<Y.removed.length;it++){const tt=Y.removed[it],at=v.indexOf(tt);at>=0&&(v[at]=null,M[at].disconnect(tt))}for(let it=0;it<Y.added.length;it++){const tt=Y.added[it];let at=v.indexOf(tt);if(at===-1){for(let Ct=0;Ct<M.length;Ct++)if(Ct>=v.length){v.push(tt),at=Ct;break}else if(v[Ct]===null){v[Ct]=tt,at=Ct;break}if(at===-1)break}const wt=M[at];wt&&wt.connect(tt)}}const k=new Z,N=new Z;function G(Y,it,tt){k.setFromMatrixPosition(it.matrixWorld),N.setFromMatrixPosition(tt.matrixWorld);const at=k.distanceTo(N),wt=it.projectionMatrix.elements,Ct=tt.projectionMatrix.elements,Tt=wt[14]/(wt[10]-1),It=wt[14]/(wt[10]+1),dt=(wt[9]+1)/wt[5],K=(wt[9]-1)/wt[5],D=(wt[8]-1)/wt[0],ht=(Ct[8]+1)/Ct[0],nt=Tt*D,gt=Tt*ht,Et=at/(-D+ht),Ht=Et*-D;if(it.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ht),Y.translateZ(Et),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),wt[10]===-1)Y.projectionMatrix.copy(it.projectionMatrix),Y.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Lt=Tt+Et,L=It+Et,R=nt-Ht,et=gt+(at-Ht),mt=dt*It/L*Lt,vt=K*It/L*Lt;Y.projectionMatrix.makePerspective(R,et,mt,vt,Lt,L),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function q(Y,it){it===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(it.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(o===null)return;let it=Y.near,tt=Y.far;x.texture!==null&&(x.depthNear>0&&(it=x.depthNear),x.depthFar>0&&(tt=x.depthFar)),_.near=P.near=E.near=it,_.far=P.far=E.far=tt,(T!==_.near||I!==_.far)&&(o.updateRenderState({depthNear:_.near,depthFar:_.far}),T=_.near,I=_.far),E.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,_.layers.mask=E.layers.mask|P.layers.mask;const at=Y.parent,wt=_.cameras;q(_,at);for(let Ct=0;Ct<wt.length;Ct++)q(wt[Ct],at);wt.length===2?G(_,E,P):_.projectionMatrix.copy(E.projectionMatrix),V(Y,_,at)};function V(Y,it,tt){tt===null?Y.matrix.copy(it.matrixWorld):(Y.matrix.copy(tt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(it.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(it.projectionMatrix),Y.projectionMatrixInverse.copy(it.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Da*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(c===null&&f===null))return l},this.setFoveation=function(Y){l=Y,c!==null&&(c.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let z=null;function $(Y,it){if(u=it.getViewerPose(d||r),g=it,u!==null){const tt=u.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let at=!1;tt.length!==_.cameras.length&&(_.cameras.length=0,at=!0);for(let Tt=0;Tt<tt.length;Tt++){const It=tt[Tt];let dt=null;if(f!==null)dt=f.getViewport(It);else{const D=h.getViewSubImage(c,It);dt=D.viewport,Tt===0&&(t.setRenderTargetTextures(S,D.colorTexture,c.ignoreDepthValues?void 0:D.depthStencilTexture),t.setRenderTarget(S))}let K=w[Tt];K===void 0&&(K=new Bn,K.layers.enable(Tt),K.viewport=new tn,w[Tt]=K),K.matrix.fromArray(It.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(It.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(dt.x,dt.y,dt.width,dt.height),Tt===0&&(_.matrix.copy(K.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),at===!0&&_.cameras.push(K)}const wt=o.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&h){const Tt=h.getDepthInformation(tt[0]);Tt&&Tt.isValid&&Tt.texture&&x.init(t,Tt,o.renderState)}}for(let tt=0;tt<M.length;tt++){const at=v[tt],wt=M[tt];at!==null&&wt!==void 0&&wt.update(at,it,d||r)}z&&z(Y,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}const lt=new v0;lt.setAnimationLoop($),this.setAnimationLoop=function(Y){z=Y},this.dispose=function(){}}}const Bi=new oi,S1=new je;function y1(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,s0(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function o(p,m,S,M,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),c(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,S,M):m.isSpriteMaterial?d(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ln&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ln&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const S=t.get(m),M=S.envMap,v=S.envMapRotation;M&&(p.envMap.value=M,Bi.copy(v),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),p.envMapRotation.value.setFromMatrix4(S1.makeRotationFromEuler(Bi)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function c(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,S){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ln&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const S=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:o}}function w1(i,t,e,n){let o={},s={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){const v=M.program;n.uniformBlockBinding(S,v)}function d(S,M){let v=o[S.id];v===void 0&&(g(S),v=u(S),o[S.id]=v,S.addEventListener("dispose",p));const C=M.program;n.updateUBOMapping(S,C);const b=t.render.frame;s[S.id]!==b&&(c(S),s[S.id]=b)}function u(S){const M=h();S.__bindingPointIndex=M;const v=i.createBuffer(),C=S.__size,b=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function h(){for(let S=0;S<a;S++)if(r.indexOf(S)===-1)return r.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(S){const M=o[S.id],v=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,E=v.length;b<E;b++){const P=Array.isArray(v[b])?v[b]:[v[b]];for(let w=0,_=P.length;w<_;w++){const T=P[w];if(f(T,b,w,C)===!0){const I=T.__offset,U=Array.isArray(T.value)?T.value:[T.value];let F=0;for(let W=0;W<U.length;W++){const k=U[W],N=x(k);typeof k=="number"||typeof k=="boolean"?(T.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,I+F,T.__data)):k.isMatrix3?(T.__data[0]=k.elements[0],T.__data[1]=k.elements[1],T.__data[2]=k.elements[2],T.__data[3]=0,T.__data[4]=k.elements[3],T.__data[5]=k.elements[4],T.__data[6]=k.elements[5],T.__data[7]=0,T.__data[8]=k.elements[6],T.__data[9]=k.elements[7],T.__data[10]=k.elements[8],T.__data[11]=0):(k.toArray(T.__data,F),F+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,M,v,C){const b=S.value,E=M+"_"+v;if(C[E]===void 0)return typeof b=="number"||typeof b=="boolean"?C[E]=b:C[E]=b.clone(),!0;{const P=C[E];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return C[E]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function g(S){const M=S.uniforms;let v=0;const C=16;for(let E=0,P=M.length;E<P;E++){const w=Array.isArray(M[E])?M[E]:[M[E]];for(let _=0,T=w.length;_<T;_++){const I=w[_],U=Array.isArray(I.value)?I.value:[I.value];for(let F=0,W=U.length;F<W;F++){const k=U[F],N=x(k),G=v%C,q=G%N.boundary,V=G+q;v+=q,V!==0&&C-V<N.storage&&(v+=C-V),I.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=N.storage}}}const b=v%C;return b>0&&(v+=C-b),S.__size=v,S.__cache={},this}function x(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function p(S){const M=S.target;M.removeEventListener("dispose",p);const v=r.indexOf(M.__bindingPointIndex);r.splice(v,1),i.deleteBuffer(o[M.id]),delete o[M.id],delete s[M.id]}function m(){for(const S in o)i.deleteBuffer(o[S]);r=[],o={},s={}}return{bind:l,update:d,dispose:m}}class b1{constructor(t={}){const{canvas:e=pd(),context:n=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:c=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this.toneMapping=Ri,this.toneMappingExposure=1;const v=this;let C=!1,b=0,E=0,P=null,w=-1,_=null;const T=new tn,I=new tn;let U=null;const F=new Ge(0);let W=0,k=e.width,N=e.height,G=1,q=null,V=null;const z=new tn(0,0,k,N),$=new tn(0,0,k,N);let lt=!1;const Y=new Ka;let it=!1,tt=!1;this.transmissionResolutionScale=1;const at=new je,wt=new je,Ct=new Z,Tt=new tn,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dt=!1;function K(){return P===null?G:1}let D=n;function ht(A,X){return e.getContext(A,X)}try{const A={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${za}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",st,!1),e.addEventListener("webglcontextcreationerror",pt,!1),D===null){const X="webgl2";if(D=ht(X,A),D===null)throw ht(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let nt,gt,Et,Ht,Lt,L,R,et,mt,vt,ft,Xt,zt,Bt,ie,At,kt,qt,ee,Ft,ot,Rt,bt,O;function ut(){nt=new Up(D),nt.init(),Rt=new g1(D,nt),gt=new Ap(D,nt,t,Rt),Et=new p1(D,nt),gt.reverseDepthBuffer&&c&&Et.buffers.depth.setReversed(!0),Ht=new Op(D),Lt=new e1,L=new m1(D,nt,Et,Lt,gt,Rt,Ht),R=new Rp(v),et=new Lp(v),mt=new ku(D),bt=new Tp(D,mt),vt=new Fp(D,mt,Ht,bt),ft=new Bp(D,vt,mt,Ht),ee=new zp(D,gt,L),At=new Cp(Lt),Xt=new t1(v,R,et,nt,gt,bt,At),zt=new y1(v,Lt),Bt=new i1,ie=new l1(nt),qt=new bp(v,R,et,Et,ft,f,l),kt=new h1(v,ft,gt),O=new w1(D,Ht,gt,Et),Ft=new Ep(D,nt,Ht),ot=new Np(D,nt,Ht),Ht.programs=Xt.programs,v.capabilities=gt,v.extensions=nt,v.properties=Lt,v.renderLists=Bt,v.shadowMap=kt,v.state=Et,v.info=Ht}ut();const J=new M1(v,D);this.xr=J,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=nt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=nt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(A){A!==void 0&&(G=A,this.setSize(k,N,!1))},this.getSize=function(A){return A.set(k,N)},this.setSize=function(A,X,j=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=A,N=X,e.width=Math.floor(A*G),e.height=Math.floor(X*G),j===!0&&(e.style.width=A+"px",e.style.height=X+"px"),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(k*G,N*G).floor()},this.setDrawingBufferSize=function(A,X,j){k=A,N=X,G=j,e.width=Math.floor(A*j),e.height=Math.floor(X*j),this.setViewport(0,0,A,X)},this.getCurrentViewport=function(A){return A.copy(T)},this.getViewport=function(A){return A.copy(z)},this.setViewport=function(A,X,j,rt){A.isVector4?z.set(A.x,A.y,A.z,A.w):z.set(A,X,j,rt),Et.viewport(T.copy(z).multiplyScalar(G).round())},this.getScissor=function(A){return A.copy($)},this.setScissor=function(A,X,j,rt){A.isVector4?$.set(A.x,A.y,A.z,A.w):$.set(A,X,j,rt),Et.scissor(I.copy($).multiplyScalar(G).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(A){Et.setScissorTest(lt=A)},this.setOpaqueSort=function(A){q=A},this.setTransparentSort=function(A){V=A},this.getClearColor=function(A){return A.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,j=!0){let rt=0;if(A){let B=!1;if(P!==null){const ct=P.texture.format;B=ct===Xa||ct===Wa||ct===Va}if(B){const ct=P.texture.type,yt=ct===_i||ct===Zi||ct===Zo||ct===bo||ct===Ga||ct===Ha,_t=qt.getClearColor(),xt=qt.getClearAlpha(),Ot=_t.r,Pt=_t.g,Dt=_t.b;yt?(g[0]=Ot,g[1]=Pt,g[2]=Dt,g[3]=xt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Ot,x[1]=Pt,x[2]=Dt,x[3]=xt,D.clearBufferiv(D.COLOR,0,x))}else rt|=D.COLOR_BUFFER_BIT}X&&(rt|=D.DEPTH_BUFFER_BIT),j&&(rt|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),qt.dispose(),Bt.dispose(),ie.dispose(),Lt.dispose(),R.dispose(),et.dispose(),ft.dispose(),bt.dispose(),O.dispose(),Xt.dispose(),J.dispose(),J.removeEventListener("sessionstart",ne),J.removeEventListener("sessionend",pe),jt.stop()};function Q(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function st(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const A=Ht.autoReset,X=kt.enabled,j=kt.autoUpdate,rt=kt.needsUpdate,B=kt.type;ut(),Ht.autoReset=A,kt.enabled=X,kt.autoUpdate=j,kt.needsUpdate=rt,kt.type=B}function pt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function St(A){const X=A.target;X.removeEventListener("dispose",St),Zt(X)}function Zt(A){Yt(A),Lt.remove(A)}function Yt(A){const X=Lt.get(A).programs;X!==void 0&&(X.forEach(function(j){Xt.releaseProgram(j)}),A.isShaderMaterial&&Xt.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,j,rt,B,ct){X===null&&(X=It);const yt=B.isMesh&&B.matrixWorld.determinant()<0,_t=Ut(A,X,j,rt,B);Et.setMaterial(rt,yt);let xt=j.index,Ot=1;if(rt.wireframe===!0){if(xt=vt.getWireframeAttribute(j),xt===void 0)return;Ot=2}const Pt=j.drawRange,Dt=j.attributes.position;let Wt=Pt.start*Ot,le=(Pt.start+Pt.count)*Ot;ct!==null&&(Wt=Math.max(Wt,ct.start*Ot),le=Math.min(le,(ct.start+ct.count)*Ot)),xt!==null?(Wt=Math.max(Wt,0),le=Math.min(le,xt.count)):Dt!=null&&(Wt=Math.max(Wt,0),le=Math.min(le,Dt.count));const de=le-Wt;if(de<0||de===1/0)return;bt.setup(B,rt,_t,j,xt);let me,se=Ft;if(xt!==null&&(me=mt.get(xt),se=ot,se.setIndex(me)),B.isMesh)rt.wireframe===!0?(Et.setLineWidth(rt.wireframeLinewidth*K()),se.setMode(D.LINES)):se.setMode(D.TRIANGLES);else if(B.isLine){let $t=rt.linewidth;$t===void 0&&($t=1),Et.setLineWidth($t*K()),B.isLineSegments?se.setMode(D.LINES):B.isLineLoop?se.setMode(D.LINE_LOOP):se.setMode(D.LINE_STRIP)}else B.isPoints?se.setMode(D.POINTS):B.isSprite&&se.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Gi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),se.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))se.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const $t=B._multiDrawStarts,Re=B._multiDrawCounts,_e=B._multiDrawCount,Te=xt?mt.get(xt).bytesPerElement:1,He=Lt.get(rt).currentProgram.getUniforms();for(let Oe=0;Oe<_e;Oe++)He.setValue(D,"_gl_DrawID",Oe),se.render($t[Oe]/Te,Re[Oe])}else if(B.isInstancedMesh)se.renderInstances(Wt,de,B.count);else if(j.isInstancedBufferGeometry){const $t=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Re=Math.min(j.instanceCount,$t);se.renderInstances(Wt,de,Re)}else se.render(Wt,de)};function Vt(A,X,j){A.transparent===!0&&A.side===nn&&A.forceSinglePass===!1?(A.side=Ln,A.needsUpdate=!0,he(A,X,j),A.side=Ii,A.needsUpdate=!0,he(A,X,j),A.side=nn):he(A,X,j)}this.compile=function(A,X,j=null){j===null&&(j=A),m=ie.get(j),m.init(X),M.push(m),j.traverseVisible(function(B){B.isLight&&B.layers.test(X.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),A!==j&&A.traverseVisible(function(B){B.isLight&&B.layers.test(X.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();const rt=new Set;return A.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ct=B.material;if(ct)if(Array.isArray(ct))for(let yt=0;yt<ct.length;yt++){const _t=ct[yt];Vt(_t,j,B),rt.add(_t)}else Vt(ct,j,B),rt.add(ct)}),m=M.pop(),rt},this.compileAsync=function(A,X,j=null){const rt=this.compile(A,X,j);return new Promise(B=>{function ct(){if(rt.forEach(function(yt){Lt.get(yt).currentProgram.isReady()&&rt.delete(yt)}),rt.size===0){B(A);return}setTimeout(ct,10)}nt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let ae=null;function Me(A){ae&&ae(A)}function ne(){jt.stop()}function pe(){jt.start()}const jt=new v0;jt.setAnimationLoop(Me),typeof self<"u"&&jt.setContext(self),this.setAnimationLoop=function(A){ae=A,J.setAnimationLoop(A),A===null?jt.stop():jt.start()},J.addEventListener("sessionstart",ne),J.addEventListener("sessionend",pe),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(X),X=J.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,X,P),m=ie.get(A,M.length),m.init(X),M.push(m),wt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Y.setFromProjectionMatrix(wt),tt=this.localClippingEnabled,it=At.init(this.clippingPlanes,tt),p=Bt.get(A,S.length),p.init(),S.push(p),J.enabled===!0&&J.isPresenting===!0){const ct=v.xr.getDepthSensingMesh();ct!==null&&ce(ct,X,-1/0,v.sortObjects)}ce(A,X,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(q,V),dt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,dt&&qt.addToRenderList(p,A),this.info.render.frame++,it===!0&&At.beginShadows();const j=m.state.shadowsArray;kt.render(j,A,X),it===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=p.opaque,B=p.transmissive;if(m.setupLights(),X.isArrayCamera){const ct=X.cameras;if(B.length>0)for(let yt=0,_t=ct.length;yt<_t;yt++){const xt=ct[yt];Pe(rt,B,A,xt)}dt&&qt.render(A);for(let yt=0,_t=ct.length;yt<_t;yt++){const xt=ct[yt];ge(p,A,xt,xt.viewport)}}else B.length>0&&Pe(rt,B,A,X),dt&&qt.render(A),ge(p,A,X);P!==null&&E===0&&(L.updateMultisampleRenderTarget(P),L.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(v,A,X),bt.resetDefaultState(),w=-1,_=null,M.pop(),M.length>0?(m=M[M.length-1],it===!0&&At.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?p=S[S.length-1]:p=null};function ce(A,X,j,rt){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Y.intersectsSprite(A)){rt&&Tt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(wt);const yt=ft.update(A),_t=A.material;_t.visible&&p.push(A,yt,_t,j,Tt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Y.intersectsObject(A))){const yt=ft.update(A),_t=A.material;if(rt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Tt.copy(A.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Tt.copy(yt.boundingSphere.center)),Tt.applyMatrix4(A.matrixWorld).applyMatrix4(wt)),Array.isArray(_t)){const xt=yt.groups;for(let Ot=0,Pt=xt.length;Ot<Pt;Ot++){const Dt=xt[Ot],Wt=_t[Dt.materialIndex];Wt&&Wt.visible&&p.push(A,yt,Wt,j,Tt.z,Dt)}}else _t.visible&&p.push(A,yt,_t,j,Tt.z,null)}}const ct=A.children;for(let yt=0,_t=ct.length;yt<_t;yt++)ce(ct[yt],X,j,rt)}function ge(A,X,j,rt){const B=A.opaque,ct=A.transmissive,yt=A.transparent;m.setupLightsView(j),it===!0&&At.setGlobalState(v.clippingPlanes,j),rt&&Et.viewport(T.copy(rt)),B.length>0&&Gt(B,X,j),ct.length>0&&Gt(ct,X,j),yt.length>0&&Gt(yt,X,j),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Pe(A,X,j,rt){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[rt.id]===void 0&&(m.state.transmissionRenderTarget[rt.id]=new Ji(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?es:_i,minFilter:$i,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));const ct=m.state.transmissionRenderTarget[rt.id],yt=rt.viewport||T;ct.setSize(yt.z*v.transmissionResolutionScale,yt.w*v.transmissionResolutionScale);const _t=v.getRenderTarget();v.setRenderTarget(ct),v.getClearColor(F),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),dt&&qt.render(j);const xt=v.toneMapping;v.toneMapping=Ri;const Ot=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),m.setupLightsView(rt),it===!0&&At.setGlobalState(v.clippingPlanes,rt),Gt(A,j,rt),L.updateMultisampleRenderTarget(ct),L.updateRenderTargetMipmap(ct),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let Dt=0,Wt=X.length;Dt<Wt;Dt++){const le=X[Dt],de=le.object,me=le.geometry,se=le.material,$t=le.group;if(se.side===nn&&de.layers.test(rt.layers)){const Re=se.side;se.side=Ln,se.needsUpdate=!0,xe(de,j,rt,me,se,$t),se.side=Re,se.needsUpdate=!0,Pt=!0}}Pt===!0&&(L.updateMultisampleRenderTarget(ct),L.updateRenderTargetMipmap(ct))}v.setRenderTarget(_t),v.setClearColor(F,W),Ot!==void 0&&(rt.viewport=Ot),v.toneMapping=xt}function Gt(A,X,j){const rt=X.isScene===!0?X.overrideMaterial:null;for(let B=0,ct=A.length;B<ct;B++){const yt=A[B],_t=yt.object,xt=yt.geometry,Ot=rt===null?yt.material:rt,Pt=yt.group;_t.layers.test(j.layers)&&xe(_t,X,j,xt,Ot,Pt)}}function xe(A,X,j,rt,B,ct){A.onBeforeRender(v,X,j,rt,B,ct),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),B.onBeforeRender(v,X,j,rt,A,ct),B.transparent===!0&&B.side===nn&&B.forceSinglePass===!1?(B.side=Ln,B.needsUpdate=!0,v.renderBufferDirect(j,X,rt,B,A,ct),B.side=Ii,B.needsUpdate=!0,v.renderBufferDirect(j,X,rt,B,A,ct),B.side=nn):v.renderBufferDirect(j,X,rt,B,A,ct),A.onAfterRender(v,X,j,rt,B,ct)}function he(A,X,j){X.isScene!==!0&&(X=It);const rt=Lt.get(A),B=m.state.lights,ct=m.state.shadowsArray,yt=B.state.version,_t=Xt.getParameters(A,B.state,ct,X,j),xt=Xt.getProgramCacheKey(_t);let Ot=rt.programs;rt.environment=A.isMeshStandardMaterial?X.environment:null,rt.fog=X.fog,rt.envMap=(A.isMeshStandardMaterial?et:R).get(A.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,Ot===void 0&&(A.addEventListener("dispose",St),Ot=new Map,rt.programs=Ot);let Pt=Ot.get(xt);if(Pt!==void 0){if(rt.currentProgram===Pt&&rt.lightsStateVersion===yt)return Ne(A,_t),Pt}else _t.uniforms=Xt.getUniforms(A),A.onBeforeCompile(_t,v),Pt=Xt.acquireProgram(_t,xt),Ot.set(xt,Pt),rt.uniforms=_t.uniforms;const Dt=rt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Dt.clippingPlanes=At.uniform),Ne(A,_t),rt.needsLights=Qt(A),rt.lightsStateVersion=yt,rt.needsLights&&(Dt.ambientLightColor.value=B.state.ambient,Dt.lightProbe.value=B.state.probe,Dt.directionalLights.value=B.state.directional,Dt.directionalLightShadows.value=B.state.directionalShadow,Dt.spotLights.value=B.state.spot,Dt.spotLightShadows.value=B.state.spotShadow,Dt.rectAreaLights.value=B.state.rectArea,Dt.ltc_1.value=B.state.rectAreaLTC1,Dt.ltc_2.value=B.state.rectAreaLTC2,Dt.pointLights.value=B.state.point,Dt.pointLightShadows.value=B.state.pointShadow,Dt.hemisphereLights.value=B.state.hemi,Dt.directionalShadowMap.value=B.state.directionalShadowMap,Dt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Dt.spotShadowMap.value=B.state.spotShadowMap,Dt.spotLightMatrix.value=B.state.spotLightMatrix,Dt.spotLightMap.value=B.state.spotLightMap,Dt.pointShadowMap.value=B.state.pointShadowMap,Dt.pointShadowMatrix.value=B.state.pointShadowMatrix),rt.currentProgram=Pt,rt.uniformsList=null,Pt}function be(A){if(A.uniformsList===null){const X=A.currentProgram.getUniforms();A.uniformsList=Vs.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function Ne(A,X){const j=Lt.get(A);j.outputColorSpace=X.outputColorSpace,j.batching=X.batching,j.batchingColor=X.batchingColor,j.instancing=X.instancing,j.instancingColor=X.instancingColor,j.instancingMorph=X.instancingMorph,j.skinning=X.skinning,j.morphTargets=X.morphTargets,j.morphNormals=X.morphNormals,j.morphColors=X.morphColors,j.morphTargetsCount=X.morphTargetsCount,j.numClippingPlanes=X.numClippingPlanes,j.numIntersection=X.numClipIntersection,j.vertexAlphas=X.vertexAlphas,j.vertexTangents=X.vertexTangents,j.toneMapping=X.toneMapping}function Ut(A,X,j,rt,B){X.isScene!==!0&&(X=It),L.resetTextureUnits();const ct=X.fog,yt=rt.isMeshStandardMaterial?X.environment:null,_t=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Eo,xt=(rt.isMeshStandardMaterial?et:R).get(rt.envMap||yt),Ot=rt.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Pt=!!j.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Dt=!!j.morphAttributes.position,Wt=!!j.morphAttributes.normal,le=!!j.morphAttributes.color;let de=Ri;rt.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(de=v.toneMapping);const me=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,se=me!==void 0?me.length:0,$t=Lt.get(rt),Re=m.state.lights;if(it===!0&&(tt===!0||A!==_)){const sn=A===_&&rt.id===w;At.setState(rt,A,sn)}let _e=!1;rt.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Re.state.version||$t.outputColorSpace!==_t||B.isBatchedMesh&&$t.batching===!1||!B.isBatchedMesh&&$t.batching===!0||B.isBatchedMesh&&$t.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&$t.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&$t.instancing===!1||!B.isInstancedMesh&&$t.instancing===!0||B.isSkinnedMesh&&$t.skinning===!1||!B.isSkinnedMesh&&$t.skinning===!0||B.isInstancedMesh&&$t.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&$t.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&$t.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&$t.instancingMorph===!1&&B.morphTexture!==null||$t.envMap!==xt||rt.fog===!0&&$t.fog!==ct||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==At.numPlanes||$t.numIntersection!==At.numIntersection)||$t.vertexAlphas!==Ot||$t.vertexTangents!==Pt||$t.morphTargets!==Dt||$t.morphNormals!==Wt||$t.morphColors!==le||$t.toneMapping!==de||$t.morphTargetsCount!==se)&&(_e=!0):(_e=!0,$t.__version=rt.version);let Te=$t.currentProgram;_e===!0&&(Te=he(rt,X,B));let He=!1,Oe=!1,Ye=!1;const Ue=Te.getUniforms(),ke=$t.uniforms;if(Et.useProgram(Te.program)&&(He=!0,Oe=!0,Ye=!0),rt.id!==w&&(w=rt.id,Oe=!0),He||_!==A){Et.buffers.depth.getReversed()?(at.copy(A.projectionMatrix),gd(at),xd(at),Ue.setValue(D,"projectionMatrix",at)):Ue.setValue(D,"projectionMatrix",A.projectionMatrix),Ue.setValue(D,"viewMatrix",A.matrixWorldInverse);const rn=Ue.map.cameraPosition;rn!==void 0&&rn.setValue(D,Ct.setFromMatrixPosition(A.matrixWorld)),gt.logarithmicDepthBuffer&&Ue.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Ue.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,Oe=!0,Ye=!0)}if(B.isSkinnedMesh){Ue.setOptional(D,B,"bindMatrix"),Ue.setOptional(D,B,"bindMatrixInverse");const sn=B.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Ue.setValue(D,"boneTexture",sn.boneTexture,L))}B.isBatchedMesh&&(Ue.setOptional(D,B,"batchingTexture"),Ue.setValue(D,"batchingTexture",B._matricesTexture,L),Ue.setOptional(D,B,"batchingIdTexture"),Ue.setValue(D,"batchingIdTexture",B._indirectTexture,L),Ue.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&Ue.setValue(D,"batchingColorTexture",B._colorsTexture,L));const on=j.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&ee.update(B,j,Te),(Oe||$t.receiveShadow!==B.receiveShadow)&&($t.receiveShadow=B.receiveShadow,Ue.setValue(D,"receiveShadow",B.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(ke.envMap.value=xt,ke.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&X.environment!==null&&(ke.envMapIntensity.value=X.environmentIntensity),Oe&&(Ue.setValue(D,"toneMappingExposure",v.toneMappingExposure),$t.needsLights&&Jt(ke,Ye),ct&&rt.fog===!0&&zt.refreshFogUniforms(ke,ct),zt.refreshMaterialUniforms(ke,rt,G,N,m.state.transmissionRenderTarget[A.id]),Vs.upload(D,be($t),ke,L)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Vs.upload(D,be($t),ke,L),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Ue.setValue(D,"center",B.center),Ue.setValue(D,"modelViewMatrix",B.modelViewMatrix),Ue.setValue(D,"normalMatrix",B.normalMatrix),Ue.setValue(D,"modelMatrix",B.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const sn=rt.uniformsGroups;for(let rn=0,ti=sn.length;rn<ti;rn++){const Ce=sn[rn];O.update(Ce,Te),O.bind(Ce,Te)}}return Te}function Jt(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function Qt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,X,j){Lt.get(A.texture).__webglTexture=X,Lt.get(A.depthTexture).__webglTexture=j;const rt=Lt.get(A);rt.__hasExternalTextures=!0,rt.__autoAllocateDepthBuffer=j===void 0,rt.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,X){const j=Lt.get(A);j.__webglFramebuffer=X,j.__useDefaultFramebuffer=X===void 0};const Se=D.createFramebuffer();this.setRenderTarget=function(A,X=0,j=0){P=A,b=X,E=j;let rt=!0,B=null,ct=!1,yt=!1;if(A){const xt=Lt.get(A);if(xt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(D.FRAMEBUFFER,null),rt=!1;else if(xt.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(xt.__hasExternalTextures)L.rebindTextures(A,Lt.get(A.texture).__webglTexture,Lt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Dt=A.depthTexture;if(xt.__boundDepthTexture!==Dt){if(Dt!==null&&Lt.has(Dt)&&(A.width!==Dt.image.width||A.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}const Ot=A.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(yt=!0);const Pt=Lt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Pt[X])?B=Pt[X][j]:B=Pt[X],ct=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?B=Lt.get(A).__webglMultisampledFramebuffer:Array.isArray(Pt)?B=Pt[j]:B=Pt,T.copy(A.viewport),I.copy(A.scissor),U=A.scissorTest}else T.copy(z).multiplyScalar(G).floor(),I.copy($).multiplyScalar(G).floor(),U=lt;if(j!==0&&(B=Se),Et.bindFramebuffer(D.FRAMEBUFFER,B)&&rt&&Et.drawBuffers(A,B),Et.viewport(T),Et.scissor(I),Et.setScissorTest(U),ct){const xt=Lt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+X,xt.__webglTexture,j)}else if(yt){const xt=Lt.get(A.texture),Ot=X;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,xt.__webglTexture,j,Ot)}else if(A!==null&&j!==0){const xt=Lt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,xt.__webglTexture,j)}w=-1},this.readRenderTargetPixels=function(A,X,j,rt,B,ct,yt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Lt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(_t=_t[yt]),_t){Et.bindFramebuffer(D.FRAMEBUFFER,_t);try{const xt=A.texture,Ot=xt.format,Pt=xt.type;if(!gt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-rt&&j>=0&&j<=A.height-B&&D.readPixels(X,j,rt,B,Rt.convert(Ot),Rt.convert(Pt),ct)}finally{const xt=P!==null?Lt.get(P).__webglFramebuffer:null;Et.bindFramebuffer(D.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(A,X,j,rt,B,ct,yt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Lt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(_t=_t[yt]),_t){const xt=A.texture,Ot=xt.format,Pt=xt.type;if(!gt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=A.width-rt&&j>=0&&j<=A.height-B){Et.bindFramebuffer(D.FRAMEBUFFER,_t);const Dt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.bufferData(D.PIXEL_PACK_BUFFER,ct.byteLength,D.STREAM_READ),D.readPixels(X,j,rt,B,Rt.convert(Ot),Rt.convert(Pt),0);const Wt=P!==null?Lt.get(P).__webglFramebuffer:null;Et.bindFramebuffer(D.FRAMEBUFFER,Wt);const le=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await md(D,le,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ct),D.deleteBuffer(Dt),D.deleteSync(le),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,X=null,j=0){A.isTexture!==!0&&(Gi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,A=arguments[1]);const rt=Math.pow(2,-j),B=Math.floor(A.image.width*rt),ct=Math.floor(A.image.height*rt),yt=X!==null?X.x:0,_t=X!==null?X.y:0;L.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,yt,_t,B,ct),Et.unbindTexture()};const De=D.createFramebuffer(),Nt=D.createFramebuffer();this.copyTextureToTexture=function(A,X,j=null,rt=null,B=0,ct=null){A.isTexture!==!0&&(Gi("WebGLRenderer: copyTextureToTexture function signature has changed."),rt=arguments[0]||null,A=arguments[1],X=arguments[2],ct=arguments[3]||0,j=null),ct===null&&(B!==0?(Gi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=B,B=0):ct=0);let yt,_t,xt,Ot,Pt,Dt,Wt,le,de;const me=A.isCompressedTexture?A.mipmaps[ct]:A.image;if(j!==null)yt=j.max.x-j.min.x,_t=j.max.y-j.min.y,xt=j.isBox3?j.max.z-j.min.z:1,Ot=j.min.x,Pt=j.min.y,Dt=j.isBox3?j.min.z:0;else{const on=Math.pow(2,-B);yt=Math.floor(me.width*on),_t=Math.floor(me.height*on),A.isDataArrayTexture?xt=me.depth:A.isData3DTexture?xt=Math.floor(me.depth*on):xt=1,Ot=0,Pt=0,Dt=0}rt!==null?(Wt=rt.x,le=rt.y,de=rt.z):(Wt=0,le=0,de=0);const se=Rt.convert(X.format),$t=Rt.convert(X.type);let Re;X.isData3DTexture?(L.setTexture3D(X,0),Re=D.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(L.setTexture2DArray(X,0),Re=D.TEXTURE_2D_ARRAY):(L.setTexture2D(X,0),Re=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,X.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,X.unpackAlignment);const _e=D.getParameter(D.UNPACK_ROW_LENGTH),Te=D.getParameter(D.UNPACK_IMAGE_HEIGHT),He=D.getParameter(D.UNPACK_SKIP_PIXELS),Oe=D.getParameter(D.UNPACK_SKIP_ROWS),Ye=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,me.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,me.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ot),D.pixelStorei(D.UNPACK_SKIP_ROWS,Pt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Dt);const Ue=A.isDataArrayTexture||A.isData3DTexture,ke=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){const on=Lt.get(A),sn=Lt.get(X),rn=Lt.get(on.__renderTarget),ti=Lt.get(sn.__renderTarget);Et.bindFramebuffer(D.READ_FRAMEBUFFER,rn.__webglFramebuffer),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,ti.__webglFramebuffer);for(let Ce=0;Ce<xt;Ce++)Ue&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.get(A).__webglTexture,B,Dt+Ce),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.get(X).__webglTexture,ct,de+Ce)),D.blitFramebuffer(Ot,Pt,yt,_t,Wt,le,yt,_t,D.DEPTH_BUFFER_BIT,D.NEAREST);Et.bindFramebuffer(D.READ_FRAMEBUFFER,null),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||A.isRenderTargetTexture||Lt.has(A)){const on=Lt.get(A),sn=Lt.get(X);Et.bindFramebuffer(D.READ_FRAMEBUFFER,De),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,Nt);for(let rn=0;rn<xt;rn++)Ue?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,on.__webglTexture,B,Dt+rn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,on.__webglTexture,B),ke?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,sn.__webglTexture,ct,de+rn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,sn.__webglTexture,ct),B!==0?D.blitFramebuffer(Ot,Pt,yt,_t,Wt,le,yt,_t,D.COLOR_BUFFER_BIT,D.NEAREST):ke?D.copyTexSubImage3D(Re,ct,Wt,le,de+rn,Ot,Pt,yt,_t):D.copyTexSubImage2D(Re,ct,Wt,le,Ot,Pt,yt,_t);Et.bindFramebuffer(D.READ_FRAMEBUFFER,null),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ke?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Re,ct,Wt,le,de,yt,_t,xt,se,$t,me.data):X.isCompressedArrayTexture?D.compressedTexSubImage3D(Re,ct,Wt,le,de,yt,_t,xt,se,me.data):D.texSubImage3D(Re,ct,Wt,le,de,yt,_t,xt,se,$t,me):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ct,Wt,le,yt,_t,se,$t,me.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ct,Wt,le,me.width,me.height,se,me.data):D.texSubImage2D(D.TEXTURE_2D,ct,Wt,le,yt,_t,se,$t,me);D.pixelStorei(D.UNPACK_ROW_LENGTH,_e),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Te),D.pixelStorei(D.UNPACK_SKIP_PIXELS,He),D.pixelStorei(D.UNPACK_SKIP_ROWS,Oe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ye),ct===0&&X.generateMipmaps&&D.generateMipmap(Re),Et.unbindTexture()},this.copyTextureToTexture3D=function(A,X,j=null,rt=null,B=0){return A.isTexture!==!0&&(Gi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,rt=arguments[1]||null,A=arguments[2],X=arguments[3],B=arguments[4]||0),Gi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,X,j,rt,B)},this.initRenderTarget=function(A){Lt.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),Et.unbindTexture()},this.resetState=function(){b=0,E=0,P=null,Et.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Je._getDrawingBufferColorSpace(t),e.unpackColorSpace=Je._getUnpackColorSpace()}}function ci(i){let t=i>>>0;return function(){t+=1831565813;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}function ye(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function We(i,t=!0){return i.wrapS=qo,i.wrapT=qo,i.anisotropy=8,t&&(i.colorSpace=$e),i.needsUpdate=!0,i}function ts(i,t,e={}){const o=ci(i),s=ye(512,512),r=ye(512,512),a=s.getContext("2d"),l=r.getContext("2d");a.fillStyle=t.mortar,a.fillRect(0,0,512,512),l.fillStyle="#383838",l.fillRect(0,0,512,512);const d=e.rows||14,u=512/d,h=e.gap||3.5;for(let c=0;c<d;c++){const f=c*u,g=u-h;let x=-o()*48;for(;x<560;){const p=e.ashlar?58+o()*54:38+o()*64,m=p-h,S=e.ashlar?(o()-.5)*1.6:(o()-.5)*4.5,M=e.ashlar?(o()-.5)*1.5:(o()-.5)*5,v=t.stones[Math.floor(o()*t.stones.length)],C=.86+o()*.28,b=Math.min(255,Math.max(0,Math.round(v[0]*C))),E=Math.min(255,Math.max(0,Math.round(v[1]*C))),P=Math.min(255,Math.max(0,Math.round(v[2]*C))),w=_=>{const T=x+_,I=f+S+h*.5,U=Math.max(8,g+M),F=e.ashlar?2.5:5.5;a.beginPath(),a.roundRect(T,I,m,U,F),a.fillStyle=`rgb(${b},${E},${P})`,a.fill();const W=a.createLinearGradient(T,I,T,I+U);W.addColorStop(0,"rgba(255,248,236,0.12)"),W.addColorStop(.75,"rgba(0,0,0,0)"),W.addColorStop(1,"rgba(0,0,0,0.22)"),a.fillStyle=W,a.fill();for(let N=0;N<5;N++){const G=T+o()*m,q=I+o()*U,V=1+o()*3;a.fillStyle=o()>.5?"rgba(255,250,240,0.06)":"rgba(30,28,22,0.09)",a.fillRect(G,q,V,V)}const k=Math.round(145+o()*90);l.beginPath(),l.roundRect(T,I,m,U,F),l.fillStyle=`rgb(${k},${k},${k})`,l.fill()};w(0),x<0&&w(512),x+m>512&&w(-512),x+=p}}for(let c=0;c<3600;c++){const f=o()*512,g=o()*512,x=.04+o()*.07;a.fillStyle=o()>.5?`rgba(255,248,230,${x})`:`rgba(25,22,18,${x})`,a.fillRect(f,g,1.5,1.5)}return{map:We(new ve(s),!0),bumpMap:We(new ve(r),!1)}}function Oa(i,t="slate"){const n=ci(i),o=ye(512,512),s=ye(512,512),r=o.getContext("2d"),a=s.getContext("2d");if(t==="slate"){r.fillStyle="#2d3135",r.fillRect(0,0,512,512),a.fillStyle="#303030",a.fillRect(0,0,512,512);const l=18,d=512/l;for(let u=0;u<l;u++){const h=u*d;let c=-30+u%2*18;for(;c<542;){const f=34+n()*26,g=d-2,x=66+Math.floor(n()*34),p=Math.floor(n()*10),m=Math.floor(n()*12),S=x+p,M=x+3+Math.floor(p*.5),v=x+m;r.fillStyle=`rgb(${S},${M},${v})`,r.fillRect(c,h,f-2,g),n()>.86&&(r.fillStyle=`rgba(116, 128, 72, ${.18+n()*.22})`,r.fillRect(c+n()*6,h+n()*6,f*.45,g*.45)),r.fillStyle="rgba(10, 12, 14, 0.45)",r.fillRect(c,h+g-3,f-2,3);const C=Math.round(130+n()*90);a.fillStyle=`rgb(${C},${C},${C})`,a.fillRect(c,h,f-2,g-2),c+=f}}}else{r.fillStyle="#5a3a29",r.fillRect(0,0,512,512),a.fillStyle="#404040",a.fillRect(0,0,512,512);const l=16,d=10,u=512/l,h=512/d;for(let c=0;c<d;c++)for(let f=0;f<l;f++){const g=f*u,x=c*h,p=n(),m=Math.round(145+p*38),S=Math.round(86+p*26),M=Math.round(56+p*18),v=r.createLinearGradient(g,x,g+u,x);v.addColorStop(0,`rgb(${m-32},${S-20},${M-14})`),v.addColorStop(.45,`rgb(${m+12},${S+8},${M+5})`),v.addColorStop(1,`rgb(${m-40},${S-26},${M-18})`),r.fillStyle=v,r.fillRect(g,x,u,h-2),r.fillStyle="rgba(20,10,5,0.4)",r.fillRect(g,x+h-4,u,4);const C=a.createLinearGradient(g,x,g+u,x);C.addColorStop(0,"#3a3a3a"),C.addColorStop(.5,"#eaeaea"),C.addColorStop(1,"#3a3a3a"),a.fillStyle=C,a.fillRect(g,x,u,h-2)}}return{map:We(new ve(o),!0),bumpMap:We(new ve(s),!1)}}function T1(){const t=ci(99123),e=ye(256,256),n=e.getContext("2d");n.fillStyle="#808080",n.fillRect(0,0,256,256);for(let s=0;s<6e3;s++){const r=Math.round(90+t()*80);n.fillStyle=`rgb(${r},${r},${r})`;const a=1+t()*3;n.fillRect(t()*256,t()*256,a,a)}const o=We(new ve(e),!1);return o.repeat.set(90,90),o}function E1(){const t=[{mortar:"#8f8574",stones:[[176,162,141],[163,148,127],[184,173,152],[149,136,118]],opts:{rows:14,ashlar:!0,gap:3}},{mortar:"#77746d",stones:[[145,142,134],[130,127,120],[158,154,145],[120,118,112]],opts:{rows:15,ashlar:!1,gap:3.5}},{mortar:"#b2a896",stones:[[192,181,163],[176,165,148],[162,153,138],[200,190,174]],opts:{rows:13,ashlar:!1,gap:4.5}},{mortar:"#696054",stones:[[126,114,99],[112,102,89],[140,126,109],[104,94,82]],opts:{rows:16,ashlar:!1,gap:3.5}}].map((r,a)=>{const{map:l,bumpMap:d}=ts(1e3+a*137,r,r.opts);return{map:l,bumpMap:d,createMaterial(u=1,h=1){const c=l.clone(),f=d.clone();return c.repeat.set(u,h),f.repeat.set(u,h),c.needsUpdate=!0,f.needsUpdate=!0,new Mt({map:c,bumpMap:f,bumpScale:.08,roughness:.92,metalness:.02})}}}),e=Oa(3001,"slate"),n=Oa(3009,"tile"),o=[e,n],s=ts(777,{mortar:"#887f70",stones:[[168,157,139],[154,144,127],[179,169,151],[146,137,121]]},{rows:18,ashlar:!0,gap:2.5});return{stones:t,roofs:o,churchStone:s,groundDetailBump:T1(),darkTimber:new Mt({color:4928805,roughness:.88,metalness:.02}),oakDoor:new Mt({color:3876376,roughness:.85,metalness:.05}),lintelStone:new Mt({color:10787465,roughness:.9,metalness:.02}),darkGlass:new Mt({color:1778730,roughness:.25,metalness:.35}),iron:new Mt({color:2500650,roughness:.55,metalness:.72}),shutterColors:[new Mt({color:3492666,roughness:.82}),new Mt({color:6044712,roughness:.82}),new Mt({color:3819862,roughness:.82})],belfryDark:new Mt({color:1381394,roughness:.95}),highlightLineMat:new c0({color:15052138,transparent:!0,opacity:.9}),...A1(),...R1(),...P1(),...D1(),...I1(),...L1(),...U1()}}function A1(){const i=ci(220194),t=512,e=ye(t,t),n=ye(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#904847",o.fillRect(0,0,t,t),s.fillStyle="#808080",s.fillRect(0,0,t,t);for(let _=0;_<65;_++){const T=i()*t,I=i()*t,U=36+i()*68,F=o.createRadialGradient(T,I,4,T,I,U),W=i()>.45;F.addColorStop(0,W?"rgba(164, 86, 80, 0.16)":"rgba(104, 48, 48, 0.18)"),F.addColorStop(1,"rgba(144, 72, 71, 0)"),o.fillStyle=F,o.fillRect(T-U,I-U,U*2,U*2)}for(let _=0;_<18e3;_++){const T=i()*t,I=i()*t,U=1.2+i()*3.1,F=i();F>.62?(o.fillStyle=`rgba(176, 98, 92, ${.22+i()*.25})`,s.fillStyle=`rgb(${200+Math.floor(i()*55)},${200+Math.floor(i()*55)},${200+Math.floor(i()*55)})`):F<.34?(o.fillStyle=`rgba(92, 42, 42, ${.25+i()*.28})`,s.fillStyle=`rgb(${40+Math.floor(i()*55)},${40+Math.floor(i()*55)},${40+Math.floor(i()*55)})`):(o.fillStyle=`rgba(146, 74, 72, ${.18+i()*.2})`,s.fillStyle=`rgb(${120+Math.floor(i()*45)},${120+Math.floor(i()*45)},${120+Math.floor(i()*45)})`),o.fillRect(T,I,U,U),s.fillRect(T,I,U,U)}const r=We(new ve(e),!0),a=We(new ve(n),!1),l=ye(512,64),d=l.getContext("2d");d.fillStyle="#eee9dd",d.fillRect(0,0,512,64),d.fillStyle="#b9b09e",d.fillRect(0,0,512,5),d.fillRect(0,59,512,5);for(let _=16;_<512;_+=32)d.fillStyle="#6f645d",d.beginPath(),d.arc(_,32,6.5,0,Math.PI*2),d.fill(),d.fillStyle="#dfd8ca",d.beginPath(),d.arc(_,32,2.8,0,Math.PI*2),d.fill(),d.fillStyle="#7e736b",d.beginPath(),d.moveTo(_+16,22),d.lineTo(_+21,32),d.lineTo(_+16,42),d.lineTo(_+11,32),d.closePath(),d.fill();const u=We(new ve(l),!0);u.repeat.set(9,1);const h=ye(256,64),c=h.getContext("2d");c.clearRect(0,0,256,64),c.fillStyle="#efeae0",c.fillRect(0,0,256,36),c.fillStyle="#cfc7b7",c.fillRect(0,32,256,5),c.fillStyle="#efeae0";for(let _=0;_<256;_+=16)c.fillRect(_+2,36,9,19);const f=We(new ve(h),!0);f.repeat.set(16,1);const g=ye(512,384),x=ye(512,384),p=g.getContext("2d"),m=x.getContext("2d");p.fillStyle="#6f472c",p.fillRect(0,0,512,384),m.fillStyle="#707070",m.fillRect(0,0,512,384);const S=32,M=512/S;for(let _=0;_<S;_++){const T=_*M,I=.88+i()*.24,U=Math.min(255,Math.round(126*I)),F=Math.min(255,Math.round(82*I)),W=Math.min(255,Math.round(52*I));p.fillStyle=`rgb(${U},${F},${W})`,p.fillRect(T+1,0,M-2.5,384),p.fillStyle="rgba(28, 16, 8, 0.55)",p.fillRect(T+M-2,0,2,384),m.fillStyle="#c8c8c8",m.fillRect(T+1,0,M-2.5,384),m.fillStyle="#242424",m.fillRect(T+M-2,0,2,384)}p.fillStyle="#26170d",p.fillRect(253,0,6,384);const v=p.createLinearGradient(0,310,0,384);v.addColorStop(0,"rgba(0,0,0,0)"),v.addColorStop(1,"rgba(20,14,10,0.38)"),p.fillStyle=v,p.fillRect(0,310,512,74),p.fillStyle="#737679";for(const _ of[76,300])p.fillRect(0,_,130,12),p.fillRect(382,_,130,12),p.fillStyle="#404244",p.fillRect(0,_+10,130,3),p.fillRect(382,_+10,130,3),p.fillStyle="#737679";const C=new ve(g);C.colorSpace=$e,C.anisotropy=8;const b=new ve(x),E=ye(256,160),P=E.getContext("2d");P.clearRect(0,0,256,160),P.fillStyle="#9b9a94",P.beginPath(),P.moveTo(18,160),P.lineTo(14,108),P.quadraticCurveTo(40,74,82,82),P.quadraticCurveTo(118,52,162,66),P.quadraticCurveTo(212,58,224,106),P.quadraticCurveTo(240,132,236,160),P.closePath(),P.fill();for(let _=0;_<900;_++){const T=20+i()*210,I=65+i()*94;P.fillStyle=i()>.5?"rgba(215,212,202,0.12)":"rgba(65,64,60,0.16)",P.fillRect(T,I,2.5,2.5)}const w=new ve(E);return w.colorSpace=$e,{c01Stucco:{map:r,bumpMap:a},c01FriezeMat:new Mt({map:u,roughness:.88,metalness:0}),c01DentilMat:new Mt({map:f,transparent:!0,alphaTest:.25,roughness:.85,metalness:0}),c01CreamPlaster:new Mt({color:15525852,roughness:.85,metalness:.01}),c01WarmWood:new Mt({color:8080170,roughness:.72,metalness:.04}),c01BlueTrim:new Mt({color:2506598,roughness:.8,metalness:.05}),c01GarageGateMat:new Mt({map:C,bumpMap:b,bumpScale:.06,roughness:.78,metalness:.06}),c01WeatheredPatchMat:new Mt({map:w,transparent:!0,depthWrite:!1,roughness:.96,metalness:0}),c01PlaqueMat:C1()}}function C1(){const i=ye(128,84),t=i.getContext("2d");t.fillStyle="#f2ead8",t.fillRect(0,0,128,84),t.strokeStyle="#3d5875",t.lineWidth=6,t.strokeRect(5,5,118,74),t.fillStyle="#2d455e",t.font="bold 28px Georgia, serif",t.textAlign="center",t.fillText("Nº 22",64,52);const e=new ve(i);return e.colorSpace=$e,new Mt({map:e,roughness:.55,metalness:.05})}function R1(){const i=ci(2101894),t=512,e=ye(t,t),n=ye(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#aba69a",o.fillRect(0,0,t,t),s.fillStyle="#3c3c3c",s.fillRect(0,0,t,t);const r=[[140,144,148],[154,152,144],[168,159,142],[176,158,128],[130,134,138],[162,160,152]];let a=0;for(;a<t;){const V=18+Math.floor(i()*19),z=2.6+i()*1.4;let $=-i()*44;for(;$<t+44;){const lt=22+i()*54,Y=(i()-.5)*4.5,it=(i()-.5)*2.5,tt=r[Math.floor(i()*r.length)],at=.88+i()*.22,wt=Math.min(255,Math.max(0,Math.round(tt[0]*at))),Ct=Math.min(255,Math.max(0,Math.round(tt[1]*at))),Tt=Math.min(255,Math.max(0,Math.round(tt[2]*at))),It=Math.round(148+i()*92),dt=K=>{const D=$+K+z*.5,ht=a+it+z*.5,nt=Math.max(10,lt-z),gt=Math.max(10,V-z+Y),Et=2.5+i()*3.5;o.beginPath(),o.roundRect(D,ht,nt,gt,Et),o.fillStyle=`rgb(${wt},${Ct},${Tt})`,o.fill();const Ht=o.createLinearGradient(D,ht,D,ht+gt);Ht.addColorStop(0,"rgba(255,252,242,0.14)"),Ht.addColorStop(.68,"rgba(0,0,0,0)"),Ht.addColorStop(1,"rgba(22,22,20,0.24)"),o.fillStyle=Ht,o.fill(),s.beginPath(),s.roundRect(D,ht,nt,gt,Et),s.fillStyle=`rgb(${It},${It},${It})`,s.fill()};dt(0),$<0&&dt(t),$+lt>t&&dt(-t),$+=lt}a+=V}for(let V=0;V<4200;V++){const z=i()*t,$=i()*t,lt=.04+i()*.07;o.fillStyle=i()>.5?`rgba(255,250,238,${lt})`:`rgba(26,26,24,${lt})`,o.fillRect(z,$,1.6,1.6)}const l=We(new ve(e),!0),d=We(new ve(n),!1),u=ye(512,512),h=ye(512,512),c=u.getContext("2d"),f=h.getContext("2d");c.fillStyle="#363f47",c.fillRect(0,0,512,512),f.fillStyle="#404040",f.fillRect(0,0,512,512);const g=20,x=14,p=512/g,m=512/x;for(let V=0;V<x;V++)for(let z=0;z<g;z++){const $=z*p,lt=V*m,Y=.88+i()*.24,it=Math.round(62*Y),tt=Math.round(72*Y),at=Math.round(80*Y),wt=c.createLinearGradient($,lt,$+p,lt);wt.addColorStop(0,`rgb(${it-14},${tt-15},${at-16})`),wt.addColorStop(.5,`rgb(${it+12},${tt+14},${at+16})`),wt.addColorStop(1,`rgb(${it-16},${tt-17},${at-18})`),c.fillStyle=wt,c.fillRect($,lt,p,m-1.5),c.fillStyle="rgba(12,16,20,0.48)",c.fillRect($,lt+m-3,p,3);const Ct=f.createLinearGradient($,lt,$+p,lt);Ct.addColorStop(0,"#363636"),Ct.addColorStop(.5,"#e8e8e8"),Ct.addColorStop(1,"#363636"),f.fillStyle=Ct,f.fillRect($,lt,p,m-2)}const S=We(new ve(u),!0),M=We(new ve(h),!1),v=ye(256,256),C=ye(256,256),b=v.getContext("2d"),E=C.getContext("2d");b.fillStyle="#703d24",b.fillRect(0,0,256,256),E.fillStyle="#404040",E.fillRect(0,0,256,256);const P=28,w=256/P;for(let V=0;V<P;V++){const z=V*w,$=.9+i()*.2;b.fillStyle=`rgb(${Math.round(145*$)},${Math.round(82*$)},${Math.round(52*$)})`,b.fillRect(0,z+1,256,w-2.2),b.fillStyle="rgba(32,14,8,0.55)",b.fillRect(0,z+w-1.8,256,1.8),E.fillStyle="#d4d4d4",E.fillRect(0,z+1,256,w-2.2)}const _=new ve(v);_.colorSpace=$e;const T=new ve(C),I=ye(256,128),U=I.getContext("2d");U.fillStyle="#788e71",U.fillRect(0,0,256,128);for(let V=0;V<20;V++){const z=V*6.4,$=.92+i()*.16;U.fillStyle=`rgb(${Math.round(142*$)},${Math.round(166*$)},${Math.round(134*$)})`,U.fillRect(0,z+.8,256,4.4),U.fillStyle="rgba(42,56,38,0.45)",U.fillRect(0,z+5.2,256,1.2)}U.fillStyle="#5c6b56",U.fillRect(52,0,5,128),U.fillRect(199,0,5,128);const F=new ve(I);F.colorSpace=$e;const W=ye(256,256),k=W.getContext("2d");k.fillStyle="#c97324",k.fillRect(0,0,256,256);const N=12,G=256/N;for(let V=0;V<N;V++){const z=.9+i()*.2;k.fillStyle=`rgb(${Math.min(255,Math.round(201*z))},${Math.min(255,Math.round(115*z))},${Math.min(255,Math.round(36*z))})`,k.fillRect(V*G+1,0,G-2.2,256),k.fillStyle="rgba(72, 34, 10, 0.42)",k.fillRect(V*G+G-2.2,0,2.2,256)}const q=new ve(W);return q.colorSpace=$e,{c14Stone:{map:l,bumpMap:d},c14DarkRoof:{map:S,bumpMap:M},c14CutStone:new Mt({color:11249046,roughness:.87,metalness:.02}),c14WarmSlats:new Mt({map:_,bumpMap:T,bumpScale:.05,roughness:.78,metalness:.02}),c14SageBlind:new Mt({map:F,roughness:.84,metalness:0}),c14SteelFlue:new Mt({color:14476266,metalness:.85,roughness:.22}),c14BlueBeam:new Mt({color:6782144,roughness:.72,metalness:.04}),c14BlueUnderside:new Mt({color:9017796,roughness:.86,metalness:.01}),c14HoneyWood:new Mt({map:q,roughness:.68,metalness:.04}),c14TimberLintel:new Mt({color:8147762,roughness:.86,metalness:.02}),c14SkylightGlass:new Mt({color:7308700,roughness:.16,metalness:.55}),c14CypressGreen:new Mt({color:3496232,roughness:.88,metalness:0}),c14FlowerMix:new Mt({color:13383730,roughness:.82,metalness:0}),c14FlowerViolet:new Mt({color:9063308,roughness:.82,metalness:0}),c14DoghouseBlue:new Mt({color:2779573,roughness:.7,metalness:.04})}}function P1(){const i=ci(1101894),t=512,e=ye(t,t),n=ye(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#dec18d",o.fillRect(0,0,t,t),s.fillStyle="#808080",s.fillRect(0,0,t,t);for(let k=0;k<60;k++){const N=i()*t,G=i()*t,q=42+i()*78,V=o.createRadialGradient(N,G,4,N,G,q),z=i()>.45;V.addColorStop(0,z?"rgba(232, 208, 162, 0.14)":"rgba(196, 162, 110, 0.14)"),V.addColorStop(1,"rgba(222, 193, 141, 0)"),o.fillStyle=V,o.fillRect(N-q,G-q,q*2,q*2)}for(let k=0;k<6e3;k++){const N=i()*t,G=i()*t,q=1+i()*1.8,V=.04+i()*.07;o.fillStyle=i()>.5?`rgba(244, 228, 192, ${V})`:`rgba(176, 144, 96, ${V})`,o.fillRect(N,G,q,q);const z=i()>.5?138+Math.floor(i()*24):108+Math.floor(i()*20);s.fillStyle=`rgb(${z},${z},${z})`,s.fillRect(N,G,q,q)}const r=We(new ve(e),!0),a=We(new ve(n),!1),l=512,d=ye(l,l),u=ye(l,l),h=d.getContext("2d"),c=u.getContext("2d");h.fillStyle="#9f8f74",h.fillRect(0,0,l,l),c.fillStyle="#3c3c3c",c.fillRect(0,0,l,l);const f=[[176,151,112],[194,168,125],[160,138,104],[184,158,116],[145,126,97],[202,179,138]];let g=0;for(;g<l;){const k=17+Math.floor(i()*19),N=2.4+i()*1.4;let G=-i()*44;for(;G<l+44;){const q=20+i()*52,V=(i()-.5)*4.2,z=(i()-.5)*2.4,$=f[Math.floor(i()*f.length)],lt=.88+i()*.22,Y=Math.min(255,Math.max(0,Math.round($[0]*lt))),it=Math.min(255,Math.max(0,Math.round($[1]*lt))),tt=Math.min(255,Math.max(0,Math.round($[2]*lt))),at=Math.round(145+i()*95),wt=Ct=>{const Tt=G+Ct+N*.5,It=g+z+N*.5,dt=Math.max(10,q-N),K=Math.max(10,k-N+V),D=2.2+i()*3.2;h.beginPath(),h.roundRect(Tt,It,dt,K,D),h.fillStyle=`rgb(${Y},${it},${tt})`,h.fill();const ht=h.createLinearGradient(Tt,It,Tt,It+K);ht.addColorStop(0,"rgba(255,248,228,0.16)"),ht.addColorStop(.68,"rgba(0,0,0,0)"),ht.addColorStop(1,"rgba(38,28,16,0.24)"),h.fillStyle=ht,h.fill(),c.beginPath(),c.roundRect(Tt,It,dt,K,D),c.fillStyle=`rgb(${at},${at},${at})`,c.fill()};wt(0),G<0&&wt(l),G+q>l&&wt(-l),G+=q}g+=k}for(let k=0;k<4200;k++){const N=i()*l,G=i()*l,q=.04+i()*.07;h.fillStyle=i()>.5?`rgba(255,248,228,${q})`:`rgba(42,32,18,${q})`,h.fillRect(N,G,1.6,1.6)}const x=We(new ve(d),!0),p=We(new ve(u),!1),m=ye(512,64),S=m.getContext("2d");S.fillStyle="#f1eee6",S.fillRect(0,0,512,64),S.fillStyle="#cbc5b8",S.fillRect(0,0,512,5),S.fillRect(0,59,512,5);for(let k=0;k<512;k+=32)S.fillStyle="#d5cfc2",S.beginPath(),S.moveTo(k+16,14),S.lineTo(k+28,32),S.lineTo(k+16,50),S.lineTo(k+4,32),S.closePath(),S.fill(),S.fillStyle="#f1eee6",S.beginPath(),S.arc(k+16,32,5,0,Math.PI*2),S.fill();const M=We(new ve(m),!0);M.repeat.set(10,1);const v=ye(256,64),C=v.getContext("2d");C.clearRect(0,0,256,64),C.fillStyle="#f1eee6",C.fillRect(0,0,256,30),C.fillStyle="#cbc5b8",C.fillRect(0,26,256,4);for(let k=0;k<256;k+=14)C.fillStyle="#f1eee6",C.fillRect(k+2,30,8,24),C.fillStyle="#b9b2a4",C.fillRect(k+2,52,8,4);const b=We(new ve(v),!0);b.repeat.set(20,1);const E=ye(512,384),P=E.getContext("2d"),w=P.createLinearGradient(0,0,0,384);w.addColorStop(0,"#475662"),w.addColorStop(.28,"#627380"),w.addColorStop(.65,"#8495a1"),w.addColorStop(1,"#7a8b96"),P.fillStyle=w,P.fillRect(0,0,512,384);const _=P.createLinearGradient(0,0,88,0);_.addColorStop(0,"#8c9da9"),_.addColorStop(1,"rgba(71, 86, 98, 0)"),P.fillStyle=_,P.fillRect(0,0,88,384);const T=P.createLinearGradient(512,0,424,0);T.addColorStop(0,"#8c9da9"),T.addColorStop(1,"rgba(71, 86, 98, 0)"),P.fillStyle=T,P.fillRect(424,0,88,384),P.fillStyle="rgba(22, 30, 36, 0.35)",P.fillRect(72,118,368,266);for(const k of[104,294]){P.fillStyle="#2a1d15",P.fillRect(k,128,114,256),P.fillStyle="#172028",P.fillRect(k+12,146,41,148),P.fillRect(k+61,146,41,148);const N=P.createLinearGradient(k+12,146,k+53,294);N.addColorStop(0,"rgba(160,185,205,0.16)"),N.addColorStop(.5,"rgba(255,255,255,0.03)"),N.addColorStop(1,"rgba(10,16,22,0)"),P.fillStyle=N,P.fillRect(k+12,146,41,148),P.fillRect(k+61,146,41,148),P.fillStyle="#2a1d15",P.fillRect(k+12,222,90,6),P.fillStyle="#221710",P.fillRect(k+14,308,86,62)}P.fillStyle="#53626d",P.fillRect(218,118,76,266);const I=new ve(E);I.colorSpace=$e,I.anisotropy=8;const U=ye(128,64),F=U.getContext("2d");F.fillStyle="#e2d7c2",F.fillRect(0,0,128,64),F.strokeStyle="#9c9282",F.lineWidth=4,F.strokeRect(3,3,122,58),F.fillStyle="#2c241d",F.font="bold 38px Georgia, serif",F.textAlign="center",F.textBaseline="middle",F.fillText("11A",64,34);const W=new ve(U);return W.colorSpace=$e,{c12OchrePlaster:{map:r,bumpMap:a},c12WarmStone:{map:x,bumpMap:p},c12WhiteTrim:new Mt({color:15855334,roughness:.84,metalness:.01}),c12QuoinRed:new Mt({color:11025192,roughness:.86,metalness:.01}),c12RevealBlueGrey:new Mt({color:9281194,roughness:.88,metalness:.01}),c12ImpostaMat:new Mt({map:M,roughness:.84,metalness:.01}),c12DentilMat:new Mt({map:b,transparent:!0,alphaTest:.25,roughness:.84,metalness:0}),c12LoggiaVaultMat:new Mt({map:I,roughness:.78,metalness:.04}),c12Plaque11A:new Mt({map:W,roughness:.65,metalness:.02}),c12GutterMetal:new Mt({color:11975614,roughness:.42,metalness:.55}),c12DarkTimber:new Mt({color:4927519,roughness:.82,metalness:.03}),c12DoorStone:new Mt({color:11314326,roughness:.88,metalness:.02})}}function D1(){const i=ci(401894),t=512,e=ye(t,t),n=ye(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#f1ede1",o.fillRect(0,0,t,t),s.fillStyle="#808080",s.fillRect(0,0,t,t);for(let F=0;F<55;F++){const W=i()*t,k=i()*t,N=44+i()*82,G=o.createRadialGradient(W,k,4,W,k,N),q=i()>.45;G.addColorStop(0,q?"rgba(255, 252, 244, 0.16)":"rgba(220, 213, 198, 0.16)"),G.addColorStop(1,"rgba(241, 237, 225, 0)"),o.fillStyle=G,o.fillRect(W-N,k-N,N*2,N*2)}for(let F=0;F<4500;F++){const W=i()*t,k=i()*t,N=1+i()*1.6,G=.03+i()*.05;o.fillStyle=i()>.5?`rgba(255,253,248,${G})`:`rgba(196,188,172,${G})`,o.fillRect(W,k,N,N);const q=i()>.5?136+Math.floor(i()*18):112+Math.floor(i()*16);s.fillStyle=`rgb(${q},${q},${q})`,s.fillRect(W,k,N,N)}const r=We(new ve(e),!0),a=We(new ve(n),!1),l=ye(t,t),d=ye(t,t),u=l.getContext("2d"),h=d.getContext("2d");u.fillStyle="#b77c69",u.fillRect(0,0,t,t),h.fillStyle="#808080",h.fillRect(0,0,t,t);for(let F=0;F<70;F++){const W=i()*t,k=i()*t,N=32+i()*64,G=u.createRadialGradient(W,k,4,W,k,N),q=i()>.45;G.addColorStop(0,q?"rgba(202, 146, 126, 0.2)":"rgba(150, 96, 80, 0.2)"),G.addColorStop(1,"rgba(183, 124, 105, 0)"),u.fillStyle=G,u.fillRect(W-N,k-N,N*2,N*2)}for(let F=0;F<14e3;F++){const W=i()*t,k=i()*t,N=1.2+i()*2.8,G=i();G>.62?(u.fillStyle=`rgba(216, 166, 146, ${.18+i()*.22})`,h.fillStyle=`rgb(${195+Math.floor(i()*50)},${195+Math.floor(i()*50)},${195+Math.floor(i()*50)})`):G<.35?(u.fillStyle=`rgba(128, 78, 66, ${.2+i()*.22})`,h.fillStyle=`rgb(${48+Math.floor(i()*48)},${48+Math.floor(i()*48)},${48+Math.floor(i()*48)})`):(u.fillStyle=`rgba(176, 118, 100, ${.16+i()*.16})`,h.fillStyle=`rgb(${120+Math.floor(i()*35)},${120+Math.floor(i()*35)},${120+Math.floor(i()*35)})`),u.fillRect(W,k,N,N),h.fillRect(W,k,N,N)}const c=We(new ve(l),!0),f=We(new ve(d),!1),g=ye(256,256),x=g.getContext("2d");x.fillStyle="#8b684d",x.fillRect(0,0,256,256);const p=26,m=256/p;for(let F=0;F<p;F++){const W=F*m,k=.92+i()*.16;x.fillStyle=`rgb(${Math.round(150*k)},${Math.round(115*k)},${Math.round(88*k)})`,x.fillRect(0,W+1,256,m-2.2),x.fillStyle="rgba(42, 26, 16, 0.45)",x.fillRect(0,W+m-1.6,256,1.6)}const S=new ve(g);S.colorSpace=$e;const M=ye(256,384),v=M.getContext("2d");v.fillStyle="#cfc8bc",v.fillRect(0,0,256,384);const C=8,b=256/C;for(let F=0;F<C;F++){const W=.95+i()*.1;v.fillStyle=`rgb(${Math.round(207*W)},${Math.round(200*W)},${Math.round(188*W)})`,v.fillRect(F*b+1,0,b-2,384),v.fillStyle="rgba(85, 78, 68, 0.35)",v.fillRect(F*b+b-2,0,2,384)}v.fillStyle="rgba(55, 48, 40, 0.55)",v.fillRect(126,0,4,384),v.fillStyle="#33302d",v.fillRect(108,188,10,32),v.fillRect(138,188,10,32);const E=new ve(M);E.colorSpace=$e;const P=ye(256,128),w=P.getContext("2d");w.fillStyle="#efe6d4",w.fillRect(0,0,256,128),w.strokeStyle="#8a5f42",w.lineWidth=10,w.strokeRect(5,5,246,118),w.strokeStyle="#b98f6d",w.lineWidth=3,w.strokeRect(14,14,228,100),w.fillStyle="#5b3a24",w.font="italic bold 36px Georgia, serif",w.textAlign="center",w.textBaseline="middle",w.fillText("Casa",128,46),w.font="italic bold 42px Georgia, serif",w.fillText("Tomás",128,86);const _=new ve(P);_.colorSpace=$e;const T=ye(96,64),I=T.getContext("2d");I.fillStyle="#2d2a26",I.fillRect(0,0,96,64),I.strokeStyle="#dfd8ca",I.lineWidth=4,I.strokeRect(4,4,88,56),I.fillStyle="#f5f0e6",I.font="bold 40px Georgia, serif",I.textAlign="center",I.textBaseline="middle",I.fillText("4",48,34);const U=new ve(T);return U.colorSpace=$e,{c15IvoryStucco:{map:r,bumpMap:a},c15SalmonPlinth:{map:c,bumpMap:f},c15EaveSoffit:new Mt({color:11893592,roughness:.86,metalness:.01}),c15CorbelWood:new Mt({color:6964784,roughness:.84,metalness:.02}),c15ColumnWhite:new Mt({color:16052712,roughness:.68,metalness:.02}),c15PorchConcrete:new Mt({color:11512220,roughness:.92,metalness:.02}),c15LightWood:new Mt({color:10187855,roughness:.78,metalness:.02}),c15RolledBlind:new Mt({map:S,roughness:.82,metalness:.02}),c15PaleDoor:new Mt({map:E,roughness:.76,metalness:.02}),c15NamePlaque:new Mt({map:_,roughness:.52,metalness:.04}),c15NumberPlaque:new Mt({map:U,roughness:.6,metalness:.08}),c15Foliage:new Mt({color:4548918,roughness:.88,metalness:0}),c15PotClay:new Mt({color:11556924,roughness:.85,metalness:.01})}}function I1(){const i=ci(701894),t=512,e=ye(t,t),n=ye(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#8f887b",o.fillRect(0,0,t,t),s.fillStyle="#3c3c3c",s.fillRect(0,0,t,t);const r=[[148,144,132],[162,155,138],[134,132,124],[170,158,136],[122,120,114],[156,152,140]];let a=0;for(;a<t;){const D=18+Math.floor(i()*18),ht=2.5+i()*1.4;let nt=-i()*42;for(;nt<t+42;){const gt=22+i()*50,Et=(i()-.5)*4,Ht=(i()-.5)*2.2,Lt=r[Math.floor(i()*r.length)],L=.88+i()*.22,R=Math.min(255,Math.max(0,Math.round(Lt[0]*L))),et=Math.min(255,Math.max(0,Math.round(Lt[1]*L))),mt=Math.min(255,Math.max(0,Math.round(Lt[2]*L))),vt=Math.round(145+i()*92),ft=Xt=>{const zt=nt+Xt+ht*.5,Bt=a+Ht+ht*.5,ie=Math.max(10,gt-ht),At=Math.max(10,D-ht+Et),kt=2.5+i()*3.2;o.beginPath(),o.roundRect(zt,Bt,ie,At,kt),o.fillStyle=`rgb(${R},${et},${mt})`,o.fill();const qt=o.createLinearGradient(zt,Bt,zt,Bt+At);qt.addColorStop(0,"rgba(255,252,240,0.14)"),qt.addColorStop(.68,"rgba(0,0,0,0)"),qt.addColorStop(1,"rgba(22,22,18,0.24)"),o.fillStyle=qt,o.fill(),s.beginPath(),s.roundRect(zt,Bt,ie,At,kt),s.fillStyle=`rgb(${vt},${vt},${vt})`,s.fill()};ft(0),nt<0&&ft(t),nt+gt>t&&ft(-t),nt+=gt}a+=D}for(let D=0;D<4e3;D++){const ht=i()*t,nt=i()*t,gt=.04+i()*.07;o.fillStyle=i()>.5?`rgba(255,250,238,${gt})`:`rgba(26,24,20,${gt})`,o.fillRect(ht,nt,1.6,1.6)}const l=We(new ve(e),!0),d=We(new ve(n),!1),u=ye(512,512),h=ye(512,512),c=u.getContext("2d"),f=h.getContext("2d");c.fillStyle="#5e6a73",c.fillRect(0,0,512,512),f.fillStyle="#808080",f.fillRect(0,0,512,512);for(let D=0;D<60;D++){const ht=i()*512,nt=i()*512,gt=36+i()*72,Et=c.createRadialGradient(ht,nt,4,ht,nt,gt);Et.addColorStop(0,i()>.5?"rgba(116, 130, 140, 0.16)":"rgba(66, 76, 84, 0.18)"),Et.addColorStop(1,"rgba(94, 106, 115, 0)"),c.fillStyle=Et,c.fillRect(ht-gt,nt-gt,gt*2,gt*2)}for(let D=0;D<8e3;D++){const ht=i()*512,nt=i()*512,gt=1+i()*2.2;c.fillStyle=i()>.5?"rgba(155,168,176,0.06)":"rgba(42,48,54,0.08)",c.fillRect(ht,nt,gt,gt);const Et=i()>.5?145:108;f.fillStyle=`rgb(${Et},${Et},${Et})`,f.fillRect(ht,nt,gt,gt)}const g=We(new ve(u),!0),x=We(new ve(h),!1),p=ye(512,512),m=ye(512,512),S=p.getContext("2d"),M=m.getContext("2d");S.fillStyle="#d79944",S.fillRect(0,0,512,512),M.fillStyle="#808080",M.fillRect(0,0,512,512);for(let D=0;D<65;D++){const ht=i()*512,nt=i()*512,gt=40+i()*80,Et=S.createRadialGradient(ht,nt,4,ht,nt,gt);Et.addColorStop(0,i()>.45?"rgba(232, 174, 88, 0.18)":"rgba(182, 122, 46, 0.18)"),Et.addColorStop(1,"rgba(215, 153, 68, 0)"),S.fillStyle=Et,S.fillRect(ht-gt,nt-gt,gt*2,gt*2)}for(let D=0;D<6e3;D++){const ht=i()*512,nt=i()*512;S.fillStyle=i()>.5?"rgba(248, 214, 150, 0.06)":"rgba(148, 96, 30, 0.07)",S.fillRect(ht,nt,1.6,1.6);const gt=i()>.5?140:112;M.fillStyle=`rgb(${gt},${gt},${gt})`,M.fillRect(ht,nt,1.6,1.6)}const v=We(new ve(p),!0),C=We(new ve(m),!1),b=ye(512,512),E=ye(512,512),P=b.getContext("2d"),w=E.getContext("2d");P.fillStyle="#9e8874",P.fillRect(0,0,512,512),w.fillStyle="#404040",w.fillRect(0,0,512,512);const _=22,T=12,I=512/_,U=512/T;for(let D=0;D<T;D++)for(let ht=0;ht<_;ht++){const nt=ht*I,gt=D*U,Et=.88+i()*.24,Ht=Math.min(255,Math.round(158*Et)),Lt=Math.min(255,Math.round(136*Et)),L=Math.min(255,Math.round(116*Et)),R=P.createLinearGradient(nt,gt,nt+I,gt);R.addColorStop(0,`rgb(${Ht-28},${Lt-24},${L-22})`),R.addColorStop(.5,`rgb(${Math.min(255,Ht+18)},${Math.min(255,Lt+16)},${Math.min(255,L+14)})`),R.addColorStop(1,`rgb(${Ht-32},${Lt-28},${L-25})`),P.fillStyle=R,P.fillRect(nt,gt,I,U-1.8),P.fillStyle="rgba(42,32,22,0.52)",P.fillRect(nt,gt+U-3.2,I,3.2);const et=w.createLinearGradient(nt,gt,nt+I,gt);et.addColorStop(0,"#2e2e2e"),et.addColorStop(.5,"#f0f0f0"),et.addColorStop(1,"#2e2e2e"),w.fillStyle=et,w.fillRect(nt,gt,I,U-2.2)}const F=We(new ve(b),!0),W=We(new ve(E),!1),k=ye(256,64),N=k.getContext("2d");N.fillStyle="#33261e",N.fillRect(0,0,256,64),N.fillStyle="#8d4124",N.fillRect(8,8,240,48),N.strokeStyle="#c97848",N.lineWidth=3,N.strokeRect(14,14,228,36);const G=new ve(k);G.colorSpace=$e;const q=ye(256,256),V=q.getContext("2d");V.fillStyle="#8b7b69",V.fillRect(0,0,256,256);const z=12,$=256/z;for(let D=0;D<z;D++){const ht=.85+i()*.28;V.fillStyle=`rgb(${Math.round(138*ht)},${Math.round(122*ht)},${Math.round(104*ht)})`,V.fillRect(D*$+1,0,$-2.2,256),V.fillStyle="rgba(38,30,22,0.58)",V.fillRect(D*$+$-2.2,0,2.2,256)}V.fillStyle="rgba(26,20,16,0.72)",V.fillRect(126,0,4,256),V.fillStyle="#6f6152",V.fillRect(0,48,256,16),V.fillRect(0,196,256,16);const lt=new ve(q);lt.colorSpace=$e;const Y=ye(512,512),it=ye(512,512),tt=Y.getContext("2d"),at=it.getContext("2d");tt.clearRect(0,0,512,512),at.fillStyle="#404040",at.fillRect(0,0,512,512);const wt=["#1f3d16","#2d5420","#3f7029","#568c32","#6fa33d"];for(let D=0;D<2400;D++){const ht=i(),nt=i(),gt=(ht-.52)/(.48-(1-nt)*.14+Math.sin(nt*9)*.05),Et=nt<.08+Math.sin(ht*14)*.04;if(Math.abs(gt)>1&&i()>.15||Et&&i()>.25||ht<.24&&nt<.35&&i()>.35)continue;const Ht=ht*512,Lt=nt*512,L=7+i()*14,R=wt[Math.floor(i()*wt.length)];tt.save(),tt.translate(Ht,Lt),tt.rotate(i()*Math.PI*2),tt.fillStyle=R,tt.beginPath(),tt.moveTo(0,-L),tt.bezierCurveTo(L*.9,-L*.4,L*.85,L*.7,0,L*.9),tt.bezierCurveTo(-L*.85,L*.7,-L*.9,-L*.4,0,-L),tt.fill(),tt.restore();const et=135+Math.floor(i()*110);at.fillStyle=`rgb(${et},${et},${et})`,at.beginPath(),at.arc(Ht,Lt,L*.7,0,Math.PI*2),at.fill()}const Ct=new ve(Y);Ct.colorSpace=$e,Ct.anisotropy=8;const Tt=new ve(it),It=ye(256,144),dt=It.getContext("2d");dt.fillStyle="#8b5d3b",dt.fillRect(0,0,256,144),dt.strokeStyle="#52341e",dt.lineWidth=10,dt.strokeRect(5,5,246,134),dt.strokeStyle="#c89e72",dt.lineWidth=3,dt.strokeRect(16,16,224,112),dt.fillStyle="#efe4ce",dt.font="italic bold 30px Georgia, serif",dt.textAlign="center",dt.textBaseline="middle",dt.fillText("Casa Rural",128,54),dt.font="bold 26px Georgia, serif",dt.fillText("C/ Única, 7",128,96);const K=new ve(It);return K.colorSpace=$e,{c02Stone:{map:l,bumpMap:d},c02SlatePlaster:{map:g,bumpMap:x},c02EastOchre:{map:v,bumpMap:C},c02TileRoof:{map:F,bumpMap:W},c02GalleryCream:new Mt({color:15591386,roughness:.88,metalness:.01}),c02SpandrelPlaque:new Mt({map:G,roughness:.72,metalness:.04}),c02BarnDoor:new Mt({map:lt,roughness:.9,metalness:.01}),c02IvyMat:new Mt({map:Ct,bumpMap:Tt,bumpScale:.08,alphaTest:.25,transparent:!1,side:nn,roughness:.86,metalness:0}),c02IvyClusterMat:new Mt({color:3894055,roughness:.88,metalness:0}),c02IvyBrightMat:new Mt({color:5474353,roughness:.86,metalness:0}),c02TrumpetRedMat:new Mt({color:13912100,roughness:.78,metalness:0}),c02GeraniumRedMat:new Mt({color:13118251,roughness:.8,metalness:0}),c02VineWoodMat:new Mt({color:5259314,roughness:.92,metalness:0}),c02WelcomeSign:new Mt({map:K,roughness:.76,metalness:.02}),c02DarkWood:new Mt({color:4139292,roughness:.78,metalness:.04})}}function L1(){const i=ci(130016),t=ts(1301,{mortar:"#c8c1b4",stones:[[224,216,202],[214,204,186],[202,193,176],[232,226,212],[184,176,162]]},{rows:20,gap:2.8,ashlar:!1}),e=512,n=ye(e,e),o=ye(e,e),s=n.getContext("2d"),r=o.getContext("2d");s.fillStyle="#ded7c8",s.fillRect(0,0,e,e),r.fillStyle="#808080",r.fillRect(0,0,e,e);for(let _=0;_<65;_++){const T=i()*e,I=i()*e,U=40+i()*95,F=i()>.45,W=s.createRadialGradient(T,I,4,T,I,U);W.addColorStop(0,F?"rgba(244,238,226,0.11)":"rgba(150,140,122,0.10)"),W.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=W,s.fillRect(T-U,I-U,U*2,U*2)}for(let _=0;_<2400;_++){const T=i()*e,I=i()*e,U=.03+i()*.05;s.fillStyle=i()>.5?`rgba(255,250,240,${U})`:`rgba(110,102,88,${U})`,s.fillRect(T,I,2,2);const F=Math.round(118+i()*20);r.fillStyle=`rgb(${F},${F},${F})`,r.fillRect(T,I,2,2)}const a={map:We(new ve(n),!0),bumpMap:We(new ve(o),!1)},l=ts(1304,{mortar:"#6b665d",stones:[[166,160,149],[152,146,135],[180,173,161],[138,132,122]]},{rows:10,gap:3,ashlar:!0}),d=ye(e,e),u=ye(e,e),h=d.getContext("2d"),c=u.getContext("2d");h.fillStyle="#9c9890",h.fillRect(0,0,e,e),c.fillStyle="#808080",c.fillRect(0,0,e,e);for(let _=0;_<80;_++){const T=i()*e,I=i()*e,U=35+i()*90,F=h.createRadialGradient(T,I,4,T,I,U),W=i()>.5?"rgba(122,118,108,0.16)":i()>.4?"rgba(182,178,168,0.13)":"rgba(104,108,82,0.11)";F.addColorStop(0,W),F.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=F,h.fillRect(T-U,I-U,U*2,U*2)}for(let _=0;_<48;_++){const T=i()*e,I=2+i()*8,U=120+i()*340,F=i()*(e-U*.4),W=h.createLinearGradient(T,F,T,F+U);W.addColorStop(0,"rgba(72,68,62,0.14)"),W.addColorStop(.65,"rgba(72,68,62,0.06)"),W.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=W,h.fillRect(T,F,I,U)}for(let _=0;_<2800;_++){const T=i()*e,I=i()*e,U=.04+i()*.06;h.fillStyle=i()>.5?`rgba(220,216,206,${U})`:`rgba(60,58,52,${U})`,h.fillRect(T,I,2,2);const F=Math.round(110+i()*40);c.fillStyle=`rgb(${F},${F},${F})`,c.fillRect(T,I,2,2)}const f={map:We(new ve(d),!0),bumpMap:We(new ve(u),!1)},g=ye(e,e),x=ye(e,e),p=g.getContext("2d"),m=x.getContext("2d");p.fillStyle="#4f463d",p.fillRect(0,0,e,e),m.fillStyle="#3c3c3c",m.fillRect(0,0,e,e);const S=16,M=12,v=e/S,C=e/M;for(let _=0;_<M;_++)for(let T=0;T<S;T++){const I=T*v,U=_*C,F=i(),W=Math.round(114+F*34),k=Math.round(92+F*26),N=Math.round(78+F*22),G=p.createLinearGradient(I,U,I+v,U);G.addColorStop(0,`rgb(${W-24},${k-20},${N-16})`),G.addColorStop(.45,`rgb(${W+10},${k+8},${N+6})`),G.addColorStop(1,`rgb(${W-26},${k-22},${N-18})`),p.fillStyle=G,p.fillRect(I,U,v-1,C-2),i()>.82&&(p.fillStyle=`rgba(116, 118, 76, ${.14+i()*.16})`,p.fillRect(I+2,U+2,v*.55,C*.55)),p.fillStyle="rgba(20,16,14,0.42)",p.fillRect(I,U+C-3,v,3);const q=m.createLinearGradient(I,U,I+v,U);q.addColorStop(0,"#505050"),q.addColorStop(.5,"#d8d8d8"),q.addColorStop(1,"#484848"),m.fillStyle=q,m.fillRect(I,U,v,C-2)}const b={map:We(new ve(g),!0),bumpMap:We(new ve(x),!1)},E=ye(256,256),P=E.getContext("2d");P.fillStyle="#9a6f50",P.fillRect(0,0,256,256);for(let _=0;_<256;_+=8){const T=.92+i()*.14;P.fillStyle=`rgb(${Math.round(154*T)},${Math.round(111*T)},${Math.round(80*T)})`,P.fillRect(0,_,256,6),P.fillStyle="rgba(42, 26, 18, 0.52)",P.fillRect(0,_+6,256,2)}const w=We(new ve(E),!0);return{c13Limestone:t,c13SidePlaster:a,c13AshlarStair:l,c13BarnPlaster:f,c13WarmRoof:b,c13RolledShutter:new Mt({map:w,roughness:.84,metalness:.02}),c13CutStone:new Mt({color:14341318,roughness:.86,metalness:.02}),c13DormerPlaster:new Mt({color:12745314,roughness:.88,metalness:.01}),c13WoodFrame:new Mt({color:10250306,roughness:.78,metalness:.02}),c13EntranceDoor:new Mt({color:9866880,roughness:.84,metalness:.03}),c13GreenShutter:new Mt({color:8823662,roughness:.84,metalness:.02}),c13BarnWood:new Mt({color:8217936,roughness:.9,metalness:.02}),c13PlinthGrey:new Mt({color:10920344,roughness:.9,metalness:.02}),c13MeterBox:new Mt({color:14210510,roughness:.75,metalness:.08})}}function U1(){const i=ci(600009),t=ts(601,{mortar:"#a9a296",stones:[[172,167,156],[156,152,144],[184,173,154],[140,141,138],[194,185,168]]},{rows:17,gap:3,ashlar:!1}),e=ye(256,384),n=e.getContext("2d");n.fillStyle="#7e5336",n.fillRect(0,0,256,384);const o=10,s=256/o;for(let g=0;g<o;g++){const x=.9+i()*.18;n.fillStyle=`rgb(${Math.round(126*x)},${Math.round(83*x)},${Math.round(54*x)})`,n.fillRect(g*s+1,0,s-2,384);for(let p=0;p<6;p++){const m=g*s+2+i()*(s-4);n.fillStyle=i()>.5?"rgba(255,224,190,0.06)":"rgba(30,18,10,0.12)",n.fillRect(m,0,1.5,384)}n.fillStyle="rgba(34, 20, 12, 0.45)",n.fillRect(g*s+s-2,0,2,384)}n.fillStyle="rgba(24, 14, 8, 0.65)",n.fillRect(126,0,4,384),n.fillStyle="rgba(32, 18, 10, 0.22)",n.fillRect(0,56,256,4),n.fillRect(0,322,256,4);const r=new ve(e);r.colorSpace=$e,r.anisotropy=8;const a=ye(256,256),l=a.getContext("2d");l.fillStyle="#67b34e",l.fillRect(0,0,256,256),l.strokeStyle="#f4f8f2",l.lineWidth=10,l.strokeRect(14,14,228,228),l.fillStyle="#ffffff",l.font='bold 116px "Instrument Sans", Arial, sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText("CR",128,114),l.font='bold 26px "Instrument Sans", Arial, sans-serif',l.fillText("CASA RURAL",128,186);const d=new ve(a);d.colorSpace=$e,d.anisotropy=8;const u=ye(384,180),h=u.getContext("2d");h.fillStyle="#e5dfd0",h.fillRect(0,0,384,180);for(let g=0;g<650;g++){const x=i()*384,p=i()*180,m=.03+i()*.06;h.fillStyle=i()>.5?`rgba(255,252,244,${m})`:`rgba(128,120,104,${m})`,h.fillRect(x,p,2,2)}h.strokeStyle="rgba(138,130,114,0.45)",h.lineWidth=8,h.strokeRect(6,6,372,168),h.fillStyle="rgba(118,110,98,0.34)",h.fillRect(68,56,248,8),h.fillRect(92,84,200,6),h.fillRect(116,110,152,6);const c=new ve(u);c.colorSpace=$e;const f=Oa(609,"slate");return{c06RubbleStone:t,c06RoofSlate:f,c06WoodShutter:new Mt({map:r,roughness:.82,metalness:.02}),c06CRPlaque:new Mt({map:d,roughness:.42,metalness:.08}),c06WallPlaque:new Mt({map:c,roughness:.85,metalness:.02}),c06CutStone:new Mt({color:13222580,roughness:.86,metalness:.02}),c06BenchTop:new Mt({color:12762288,roughness:.88,metalness:.02}),c06DoorWood:new Mt({color:7227181,roughness:.82,metalness:.02}),c06Kickplate:new Mt({color:2435116,roughness:.42,metalness:.55}),c06WhiteBox:new Mt({color:15460318,roughness:.72,metalness:.04}),c06RailTop:new Mt({color:12101773,roughness:.5,metalness:.45})}}function F1(i,t,e){const o=Math.max(256,Math.min(1024,Math.round(e/Math.max(t,1)*1024))),s=ye(1024,o),r=s.getContext("2d");r.fillStyle="#5c554c",r.fillRect(0,0,1024,o);const a=i.naturalWidth/Math.max(i.naturalHeight,1),l=1024/o;let d=0,u=0,h=i.naturalWidth,c=i.naturalHeight;a>l?(h=i.naturalHeight*l,d=(i.naturalWidth-h)*.5):(c=i.naturalWidth/l,u=(i.naturalHeight-c)*.5),r.drawImage(i,d,u,h,c,0,0,1024,o);const f=r.createLinearGradient(0,o*.82,0,o);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(1,"rgba(0,0,0,0.22)"),r.fillStyle=f,r.fillRect(0,o*.82,1024,o*.18);const g=new ve(s);return g.colorSpace=$e,g.anisotropy=8,g.needsUpdate=!0,new Mt({map:g,roughness:.88,metalness:.02})}function Yn(i,t,e){const n=i.map.clone(),o=i.bumpMap.clone();return n.repeat.set(t,e),o.repeat.set(t,e),n.needsUpdate=!0,o.needsUpdate=!0,new Mt({map:n,bumpMap:o,bumpScale:.09,roughness:.86,metalness:.04})}function N1(i){const t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return new Uint16Array(e.buffer)}function vl(i){const t=N1(i.data),e=new Float32Array(t.length),{minY:n,scale:o,cols:s,rows:r,originY:a}=i;for(let c=0;c<t.length;c++)e[c]=n+t[c]*o-a;const{minX:l,maxX:d,minZ:u,maxZ:h}=i.bboxLocal;return{cols:s,rows:r,minX:l,maxX:d,minZ:u,maxZ:h,width:d-l,depth:h-u,minY:i.minY,maxY:i.maxY,originY:a,heights:e,sample(c,f){const g=(c-l)/(d-l)*(s-1),x=(f-u)/(h-u)*(r-1),p=Math.max(0,Math.min(s-1.0001,g)),m=Math.max(0,Math.min(r-1.0001,x)),S=Math.floor(p),M=Math.floor(m),v=Math.min(s-1,S+1),C=Math.min(r-1,M+1),b=p-S,E=m-M,P=e[M*s+S],w=e[M*s+v],_=e[C*s+S],T=e[C*s+v],I=P+(w-P)*b,U=_+(T-_)*b;return I+(U-I)*E}}}function Ml(i,t){return new Promise((e,n)=>{i.load(t,o=>{o.colorSpace=$e,o.anisotropy=8,e(o)},void 0,n)})}function Sl(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}async function O1(i,t){const[e,n]=await Promise.all([fetch("./data/elev_inner.json").then(b=>b.json()),fetch("./data/elev_outer.json").then(b=>b.json())]),o=vl(e),s=vl(n),r=new Uu,[a,l]=await Promise.all([Ml(r,"./data/ortho_inner.jpg"),Ml(r,"./data/ortho_outer.jpg")]),d=o.width*.5,u=o.depth*.5,h=Math.min(d,u)-35,c=Math.min(d,u);function f(b,E){const P=Math.max(Math.abs(b),Math.abs(E));if(P<=h)return o.sample(b,E);if(P>=c)return s.sample(b,E);const w=Sl(h,c,P),_=o.sample(b,E),T=s.sample(b,E);return _+(T-_)*w}const g=new In(o.width,o.depth,o.cols-1,o.rows-1);g.rotateX(-Math.PI/2);const x=g.attributes.position;for(let b=0;b<x.count;b++){const E=x.getX(b),P=x.getZ(b);x.setY(b,f(E,P))}g.computeVertexNormals();const p=new Mt({map:a,bumpMap:t.groundDetailBump,bumpScale:.08,roughness:.96,metalness:0}),m=new H(g,p);m.receiveShadow=!0,m.name="terrain_inner",i.add(m);const S=new In(s.width,s.depth,s.cols-1,s.rows-1);S.rotateX(-Math.PI/2);const M=S.attributes.position;for(let b=0;b<M.count;b++){const E=M.getX(b),P=M.getZ(b);let w=s.sample(E,P);const _=Math.max(Math.abs(E),Math.abs(P));if(_<c+20){const T=(1-Sl(h-20,c+20,_))*4;w-=T}M.setY(b,w)}S.computeVertexNormals();const v=new Mt({map:l,roughness:.98,metalness:0}),C=new H(S,v);return C.receiveShadow=!1,C.name="terrain_outer",i.add(C),{originY:e.originY,innerBounds:e.bboxLocal,outerBounds:n.bboxLocal,getElevation:f,innerMesh:m,outerMesh:C}}function y(i,t,e,n,o,s,r,a,l=!1,d=!0){const u=new H(new ue(t,e,n),o);return u.position.set(s,r,a),u.castShadow=l,u.receiveShadow=d,i.add(u),u}function cn(i,t,e,n,o=3.5,s=!1){const[r,a]=i,[l,d]=t,u=Math.hypot(l-r,d-a),h=n-e,c=new qe,f=new Float32Array([r,e,a,r,n,a,l,n,d,r,e,a,l,n,d,l,e,d]),g=s?1:u/o,x=s?1:h/o,p=s?new Float32Array([1,0,1,1,0,1,1,0,0,1,0,0]):new Float32Array([0,0,0,x,g,x,0,0,g,x,g,0]);return c.setAttribute("position",new Le(f,3)),c.setAttribute("uv",new Le(p,2)),c.computeVertexNormals(),c}function Xn(i,t,e){let n="Norte";return Math.abs(i)>Math.abs(t)?n=i>0?"Este":"Oeste":n=t<0?"Norte":"Sur",`Cara ${n} · ${e.toFixed(1).replace(".",",")} m`}function Qn(i,t,e){const n=e.exterior;i.push({buildingId:t,exterior:n,holes:e.holes||[],minX:Math.min(...n.map(o=>o[0])),maxX:Math.max(...n.map(o=>o[0])),minZ:Math.min(...n.map(o=>o[1])),maxZ:Math.max(...n.map(o=>o[1]))})}function hn(i,t,e,n,o){const s=Math.hypot(t[0]-i[0],t[1]-i[1]),r=Math.atan2(e,n);return{fYaw:r,flen:s,placeOnFacade:(d,u,h=0)=>{const c=t[0]+(i[0]-t[0])*d+e*h,f=t[1]+(i[1]-t[1])*d+n*h,g=new fe;return g.position.set(c,u,f),g.rotation.y=r,g},groundAtS:d=>{const u=t[0]+(i[0]-t[0])*d,h=t[1]+(i[1]-t[1])*d;return o(u,h)}}}function xi(i,t,e,n,o,s,r,a,l=!1){const u=t.lenU*.5+.48,h=t.lenV*.5+.48,c=Math.min(3.5,Math.max(1.5,t.lenV*.5*n)),f=(at,wt,Ct)=>[t.cx+at*t.ux+wt*t.vx,Ct,t.cz+at*t.uz+wt*t.vz],g=f(-u,0,e+c),x=f(+u,0,e+c),p=f(-u,-h,e-.14),m=f(+u,-h,e-.14),S=f(-u,+h,e-.14),M=f(+u,+h,e-.14),v=Math.hypot(h,c+.14),C=u*2/3.2,b=v/2.5,E=new qe,P=new Float32Array([...p,...m,...x,...p,...x,...g,...M,...S,...g,...M,...g,...x]),w=new Float32Array([0,0,C,0,C,b,0,0,C,b,0,b,0,0,C,0,C,b,0,0,C,b,0,b]);E.setAttribute("position",new Le(P,3)),E.setAttribute("uv",new Le(w,2)),E.computeVertexNormals();const _=o.clone();_.side=nn;const T=new H(E,_);T.castShadow=!0,T.receiveShadow=!0,i.add(T);const I=new te(.12,.12,u*2+.1,6);I.rotateZ(Math.PI/2);const U=new H(I,r.darkTimber);U.position.set(t.cx,e+c+.05,t.cz),U.rotation.y=Math.atan2(-t.uz,t.ux),i.add(U);const F=t.lenU*.5-.03,W=t.lenV*.5,k=f(-F,-W,e),N=f(-F,+W,e),G=f(-F,0,e+c),q=f(+F,+W,e),V=f(+F,-W,e),z=f(+F,0,e+c),$=new qe,lt=new Float32Array([...N,...k,...G,...V,...q,...z]),Y=new Float32Array([0,0,W*2/3.5,0,W/3.5,c/3.5,0,0,W*2/3.5,0,W/3.5,c/3.5]);$.setAttribute("position",new Le(lt,3)),$.setAttribute("uv",new Le(Y,2)),$.computeVertexNormals();const it=s.clone();it.side=nn;const tt=new H($,it);if(tt.castShadow=!0,tt.receiveShadow=!0,i.add(tt),l){const at=f(0,a*(h-.02),e-.16),wt=new H(new te(.06,.06,u*2,8),r.iron);wt.rotation.z=Math.PI/2,wt.position.set(at[0],at[1],at[2]),wt.rotation.y=Math.atan2(-t.uz,t.ux),i.add(wt);const Ct=f(t.lenU*.34,a*.85,e+c*.72),Tt=new fe;Tt.position.set(Ct[0],Ct[1],Ct[2]);const It=new H(new te(.38,.44,2,10),r.c01CreamPlaster);It.position.y=.85,It.castShadow=!0,Tt.add(It);const dt=new H(new en(.56,.65,10),_);dt.position.y=2.05,dt.castShadow=!0,Tt.add(dt);const K=new H(new gn(.09,7,7),r.lintelStone);K.position.y=2.4,Tt.add(K),i.add(Tt)}}function ns(i,t,e,n,o=3.2){const s=new ln;t.forEach(([u,h],c)=>{c===0?s.moveTo(u,-h):s.lineTo(u,-h)}),s.closePath();const r=new An(s,{depth:.32,bevelEnabled:!0,bevelThickness:.12,bevelSize:.24,bevelSegments:2});r.rotateX(-Math.PI/2);const a=r.attributes.position,l=r.attributes.uv;for(let u=0;u<a.count;u++)l.setXY(u,a.getX(u)/o,a.getZ(u)/o);l.needsUpdate=!0;const d=new H(r,n);d.position.y=e-.04,d.castShadow=!0,d.receiveShadow=!0,i.add(d)}function z1(i,t){y(i,1.24,.16,.1,t.c01CreamPlaster,0,1.76*.5-.16*.5,.05,!0),y(i,1.24,.16,.12,t.c01CreamPlaster,0,-1.76*.5+.16*.5,.06,!0),y(i,.16,1.76-.16*2,.1,t.c01CreamPlaster,-1.24*.5+.16*.5,0,.05,!0),y(i,.16,1.76-.16*2,.1,t.c01CreamPlaster,1.24*.5-.16*.5,0,.05,!0),y(i,.2,.18,.13,t.c01CreamPlaster,0,1.76*.5-.04,.065);const s=1.24-.16*2,r=1.76-.16*2;y(i,s,r,.04,t.c01WarmWood,0,0,.025);const a=(s-.14)*.5,l=r-.24;y(i,a,l,.03,t.darkGlass,-a*.5-.025,-.02,.042),y(i,a,l,.03,t.darkGlass,a*.5+.025,-.02,.042),y(i,s-.04,.06,.05,t.c01WarmWood,0,.26,.05),y(i,.055,r-.06,.05,t.c01WarmWood,0,0,.05),y(i,s,.14,.06,t.c01WarmWood,0,r*.5-.07,.045);const d=-r*.5+.44;y(i,s+.08,.04,.04,t.iron,0,d,.11),y(i,s+.08,.03,.03,t.iron,0,-r*.5+.04,.11);for(let u=-2;u<=2;u++)y(i,.024,.42,.024,t.iron,u*.18,-r*.5+.24,.11)}function B1(i,t){y(i,1.24,.16,.1,t.c01CreamPlaster,0,1.88*.5-.16*.5,.05,!0),y(i,1.24,.16,.12,t.c01CreamPlaster,0,-1.88*.5+.16*.5,.06,!0),y(i,.16,1.88-.16*2,.1,t.c01CreamPlaster,-1.24*.5+.16*.5,0,.05,!0),y(i,.16,1.88-.16*2,.1,t.c01CreamPlaster,1.24*.5-.16*.5,0,.05,!0),y(i,.2,.18,.13,t.c01CreamPlaster,0,1.88*.5-.04,.065);const s=1.24-.16*2,r=1.88-.16*2;y(i,s,r*.52,.035,t.c01CreamPlaster,0,-r*.24,.025);const a=r*.44,l=r*.28;y(i,s,a,.045,t.c01WarmWood,0,l,.03),y(i,s-.16,a-.18,.035,t.darkGlass,0,l,.046),y(i,s+.04,.08,.09,t.c01WarmWood,0,l-a*.5,.055)}function G1(i,t){y(i,1.98,.18,.1,t.c01CreamPlaster,0,2.18*.5-.18*.5,.05,!0),y(i,.18,2.18-.18,.1,t.c01CreamPlaster,-1.98*.5+.18*.5,-.18*.5,.05,!0),y(i,.18,2.18-.18,.1,t.c01CreamPlaster,1.98*.5-.18*.5,-.18*.5,.05,!0);const r=1.98-.18*2,a=2.18-.18,l=.08;y(i,r,a,.04,t.c01CreamPlaster,0,-.18*.5,.02),y(i,l,a,.42,t.c01CreamPlaster,-r*.5+l*.5,-.18*.5,.42*.5,!0),y(i,l,a,.42,t.c01CreamPlaster,r*.5-l*.5,-.18*.5,.42*.5,!0),y(i,r,l,.42,t.c01CreamPlaster,0,2.18*.5-.18-l*.5,.42*.5,!0);const d=1.12,u=a-.12;y(i,d,u,.05,t.c01WarmWood,0,-.18*.5-.04,.05);const h=(d-.16)*.5,c=u*.56;y(i,h,c,.04,t.darkGlass,-h*.5-.025,.16,.068),y(i,h,c,.04,t.darkGlass,h*.5+.025,.16,.068),y(i,d-.04,.06,.06,t.c01WarmWood,0,.16,.072),y(i,.055,u,.06,t.c01WarmWood,0,-.18*.5-.04,.072);const f=1.98+.16,g=.68;y(i,f,.14,g,t.lintelStone,0,-2.18*.5-.05,g*.5,!0);const x=.94,p=-2.18*.5+.02,m=g-.07;y(i,f-.06,.045,.045,t.iron,0,p+x,m),y(i,f-.06,.04,.04,t.iron,0,p+.12,m),y(i,f-.06,.04,.04,t.iron,0,p+x-.14,m);const S=11;for(let M=0;M<S;M++){const v=M/(S-1),C=(v-.5)*(f-.16),b=Math.sin(v*Math.PI)*.06,E=new H(new ue(.026,x,.026),t.iron);E.position.set(C,p+x*.5,m+b),i.add(E)}for(const M of[-1.03,f*.5-.04])y(i,.04,.045,g-.06,t.iron,M,p+x,g*.5),y(i,.035,.035,g-.06,t.iron,M,p+.12,g*.5),y(i,.026,x,.026,t.iron,M,p+x*.5,g*.5)}function H1(i,t,e,n,o,s,r){const[a,l]=t,[d,u]=e,h=d-a,c=u-l,f=Math.hypot(h,c);if(f<3.6||s<1)return;const g=c/f,x=-h/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/3.8)));for(let S=1;S<Math.min(s,3);S++){const M=n+S*2.95+.7;if(!(M+1>o))for(let v=0;v<m;v++){const C=(v+1)/(m+1),b=new fe;b.position.set(a+h*C+g*.03,M,l+c*C+x*.03),b.rotation.y=p,y(b,1.05,1.38,.08,r.c01CreamPlaster,0,0,.03),y(b,.78,1.08,.05,r.c01WarmWood,0,0,.06),y(b,.62,.9,.04,r.darkGlass,0,0,.075),i.add(b)}}}function k1(i,t,e,n,o,s){const r=new Map;let a=null,l=null,d=-1/0;const u=t.parts.find(st=>st.id.endsWith("_part2"))||t.parts[0],h=t.parts.find(st=>st.id.endsWith("_part4"));let c=-1,f=-1;for(let st=0;st<u.exterior.length;st++){const pt=u.exterior[st],St=u.exterior[(st+1)%u.exterior.length],Zt=St[0]-pt[0],Yt=St[1]-pt[1],Vt=Math.hypot(Zt,Yt);-Zt/(Vt||1)<-.7&&Vt>f&&(f=Vt,c=st)}const g=u.exterior[c],x=u.exterior[(c+1)%u.exterior.length],p=x[0]-g[0],m=x[1]-g[1],S=Math.hypot(p,m),M=m/S,v=-p/S,C=e(x[0],x[1]),b=e(g[0],g[1]),E=Math.max(C,b)+9.45,P=new Mt({map:n.c01Stucco.map,bumpMap:n.c01Stucco.bumpMap,bumpScale:.14,roughness:.94,metalness:.01}),w=Yn(n.roofs[1],1,1);for(const st of t.parts){const pt=st.exterior;if(!pt||pt.length<3)continue;const St=pt.map(([Me,ne])=>e(Me,ne)),Zt=Math.min(...St),Yt=Math.max(...St),Vt=Zt-3.6;let ae;st===u||st===h?ae=E:st.floors<=2?ae=Math.min(E-.6,Yt+.35+st.floors*2.8):ae=Math.min(E-.15,Yt+.35+st.floors*2.85),ae>d&&(d=ae),Qn(s,t.id,st);for(let Me=0;Me<pt.length;Me++){const ne=pt[Me],pe=pt[(Me+1)%pt.length],jt=Math.hypot(pe[0]-ne[0],pe[1]-ne[1]);if(jt<.05)continue;const ce=st===u&&Me===c,ge=`${st.id}_e${Me}`,Pe=(pe[1]-ne[1])/jt,Gt=-(pe[0]-ne[0])/jt,xe=(ne[0]+pe[0])*.5,he=(ne[1]+pe[1])*.5,be=e(xe,he),Ne=cn(ne,pe,Vt,ae,3.2,!1),Ut=new H(Ne,P);Ut.castShadow=!0,Ut.receiveShadow=!0,Ut.userData={buildingId:t.id,wallKey:ge,isMainFacade:ce},i.add(Ut),o.push(Ut);const Jt=cn(ne,pe,be-.15,ae,3.2,!0),Qt=new H(Jt,new Mt({visible:!1}));Qt.position.set(Pe*.04,0,Gt*.04),Qt.visible=!1,Qt.userData={buildingId:t.id,wallKey:ge,isPhotoOverlay:!0},i.add(Qt);const Se=new fe;if(Se.userData={buildingId:t.id,wallKey:ge,isFacadeDetail:!0,isMainDetail:ce},!ce&&jt>=3.6&&!(st===u&&Me===1||st===h&&Me===2)){const A=(e(ne[0],ne[1])+e(pe[0],pe[1]))*.5;H1(Se,ne,pe,A,ae,Math.min(st.floors,3),n)}i.add(Se);const De={wallKey:ge,label:ce?`Fachada principal (Norte) · ${jt.toFixed(1).replace(".",",")} m`:Xn(Pe,Gt,jt),mesh:Ut,overlayMesh:Qt,decGroup:Se,width:jt,height:ae-(be-.15),midX:xe,midZ:he,midGroundY:be,nx:Pe,nz:Gt,hasPhoto:!1,photoDataUrl:null};r.set(ge,De),ce&&(a=De)}}const _=a.decGroup,{placeOnFacade:T,groundAtS:I}=hn(g,x,M,v,e),U=(E+Math.min(C,b)-1.2)*.5,F=E-(Math.min(C,b)-1.2),W=T(.013,U,.04);y(W,.44,F,.1,n.c01CreamPlaster,0,0,0,!0),_.add(W);const k=T(.987,U,.04);y(k,.44,F,.1,n.c01CreamPlaster,0,0,0,!0),_.add(k);const N=T(.026,U,.11),G=new H(new te(.042,.042,F,8),n.lintelStone);N.add(G),_.add(N);const q=T(.5,E-.24,.05);y(q,S+.06,.48,.12,n.c01CreamPlaster,0,0,0),_.add(q);const V=T(.5,E-.56,.055),z=new H(new In(S-.1,.26),n.c01DentilMat);V.add(z),_.add(V);const $=T(.5,E-3.3,.055);y($,S-.2,.22,.06,n.c01FriezeMat,0,0,0),_.add($);const lt=I(.11),Y=T(.11,lt+.72,.045),it=new H(new In(2.35,1.45),n.c01WeatheredPatchMat);Y.add(it),_.add(Y);const tt=E-4.72,at=E-1.92,wt=[{s:.095,kind:"std"},{s:.245,kind:"balcony"},{s:.42,kind:"std"},{s:.525,kind:"half"},{s:.7,kind:"std"},{s:.855,kind:"balcony"}];for(const st of wt)for(const pt of[tt,at]){const St=T(st.s,pt,.02);st.kind==="std"?z1(St,n):st.kind==="half"?B1(St,n):G1(St,n),_.add(St)}const Ct=T(.34,E-4.45,.04);y(Ct,.05,.28,.05,n.iron,0,-.05,.04),y(Ct,.045,.045,.42,n.iron,0,.04,.23);const Tt=new H(new en(.16,.14,4),n.iron);Tt.rotation.y=Math.PI/4,Tt.position.set(0,-.02,.42),Ct.add(Tt);const It=new Mt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),dt=new H(new ue(.16,.22,.16),It);dt.position.set(0,-.18,.42),Ct.add(dt);const K=new ri(16758880,0,18,1.7);K.position.set(0,-.22,.55),Ct.add(K),_.add(Ct),l={glassMat:It,light:K};const D=I(.23),ht=T(.23,D+1.48,.03);y(ht,.36,.44,.06,n.belfryDark,0,0,.01),_.add(ht);const nt=I(.32),gt=T(.32,nt+1.24,.06);y(gt,.24,.34,.14,n.iron,0,0,.06,!0),_.add(gt);const Et=I(.425),Ht=1.38,Lt=2.22,L=T(.425,Et,.03);y(L,Ht+.46,Lt+.14,.2,n.lintelStone,0,(Lt+.14)*.5-.14,.04,!0);const R=(Ht+.46)*.5,et=new ln;et.moveTo(-R,0),et.quadraticCurveTo(0,.42,R,0),et.closePath();const mt=new H(new An(et,{depth:.2,bevelEnabled:!1}),n.lintelStone);mt.position.set(0,Lt-.02,-.06),mt.castShadow=!0,L.add(mt),y(L,.18,.24,.23,n.lintelStone,0,Lt+.14,.045),y(L,Ht+.08,Lt-.04,.08,n.c01BlueTrim,0,(Lt-.04)*.5-.1,.13),y(L,Ht-.12,Lt-.12,.08,n.oakDoor,0,(Lt-.12)*.5-.1,.16),y(L,Ht+.55,.22,.48,n.lintelStone,0,.04,.22,!0),_.add(L);const vt=I(.505),ft=T(.505,vt+2.28,.05);y(ft,.44,.3,.04,n.c01PlaqueMat,0,0,.01),_.add(ft);const Xt=I(.555),zt=T(.555,Xt,.26);y(zt,2.05,.54,.42,n.lintelStone,0,.2,0,!0),y(zt,2.18,.11,.52,n.c01CreamPlaster,0,.5,.04,!0),_.add(zt);const Bt=I(.725),ie=3.25,At=2.38,kt=T(.725,Bt,.04);y(kt,ie+.18,At+.12,.14,n.lintelStone,0,At*.5-.12,.01),y(kt,ie,At,.08,n.c01GarageGateMat,0,At*.5-.14,.06,!0),_.add(kt);const qt=(g[0]-x[0])/S,ee=(g[1]-x[1])/S,Ft=-M,ot=-v,Rt=[...u.exterior,...h?h.exterior:[]];let bt=1/0,O=-1/0,ut=1/0,J=-1/0;for(const[st,pt]of Rt){const St=st*qt+pt*ee,Zt=st*Ft+pt*ot;St<bt&&(bt=St),St>O&&(O=St),Zt<ut&&(ut=Zt),Zt>J&&(J=Zt)}const Q={cx:(bt+O)*.5*qt+(ut+J)*.5*Ft,cz:(bt+O)*.5*ee+(ut+J)*.5*ot,ux:qt,uz:ee,vx:Ft,vz:ot,lenU:O-bt,lenV:J-ut};xi(i,Q,E,.42,w,P,n,-1,!0);for(const st of t.parts){if(st===u||st===h)continue;const pt=st.exterior.map(([Yt,Vt])=>e(Yt,Vt)),St=Math.max(...pt),Zt=st.floors<=2?Math.min(E-.6,St+.35+st.floors*2.8):Math.min(E-.15,St+.35+st.floors*2.85);ns(i,st.exterior,Zt,w,3.2)}return{walls:r,mainFacade:a,buildingMaxY:d,lanternRef:l,customStyleLabel:"Arquitectura real modelada en 3D (revoco teja y balcones)"}}function Br(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function V1(i,t,e,n,o,s,r){const[a,l]=t,[d,u]=e,h=d-a,c=u-l,f=Math.hypot(h,c);if(f<4.5)return;const g=c/f,x=-h/f,p=Math.atan2(g,x),m=f>12?4:Math.max(1,Math.floor((f-1.5)/4.2));for(let S=1;S<Math.min(s,2);S++){const M=n+S*3.05+.55;if(!(M+.9>o))for(let v=0;v<m;v++){const C=(v+1)/(m+1),b=new fe;b.position.set(a+h*C+g*.03,M,l+c*C+x*.03),b.rotation.y=p,y(b,1,1.38,.08,r.lintelStone,0,0,.03),y(b,.76,1.12,.05,r.c02DarkWood,0,0,.055),y(b,.6,.94,.04,r.darkGlass,0,0,.072),i.add(b)}}}function yl(i,t,e,n,o,s,r,a,l){const d=t*.5,u=new ln;u.moveTo(-d,0),u.quadraticCurveTo(0,e*2,d,0),u.lineTo(d,n),u.lineTo(-d,n),u.closePath();const h=new An(u,{depth:o,bevelEnabled:!1,curveSegments:16}),c=new H(h,s);return c.position.set(r,a,l-o*.5),c.castShadow=!0,c.receiveShadow=!0,i.add(c),c}function W1(i,t,e,n,o,s,r,a,l){const d=-t.lenV*.5+1.05,u=-.5,h=u-d,c=(d+u)*.5,f=1.48,g=n+.05,x=n+1.72,p=n+Math.min(o-.52,2.48),m=x-g,S=new fe;S.position.set(t.cx+e*t.ux+c*t.vx,0,t.cz+e*t.uz+c*t.vz),S.rotation.y=l;const M=h*.5;y(S,f,m,h,r,0,g+m*.5,0,!0,!0);const v=.96,C=.92,b=n+1.12;y(S,v+.14,C+.14,.08,a.c02DarkWood,0,b,M+.03),y(S,v,C,.06,a.darkGlass,0,b,M+.06),y(S,v,.18,.07,a.c02DarkWood,0,b+C*.5-.09,M+.072);const E=new ln;E.moveTo(-f*.5-.02,x-.03),E.lineTo(f*.5+.02,x-.03),E.lineTo(0,p),E.closePath();const P=r.clone();P.side=nn;const w=new H(new $n(E),P);w.position.z=M+.04,w.castShadow=!0,S.add(w);const _=f*.5+.28,T=M+.34,I=-h*.5-.12,U=x-.08,F=new qe,W=new Float32Array([-_,U,I,-_,U,T,0,p+.06,T,-_,U,I,0,p+.06,T,0,p+.06,I,_,U,T,_,U,I,0,p+.06,I,_,U,T,0,p+.06,I,0,p+.06,T]),k=new Float32Array([0,0,1,0,1,.55,0,0,1,.55,0,.55,0,0,1,0,1,.55,0,0,1,.55,0,.55]);F.setAttribute("position",new Le(W,3)),F.setAttribute("uv",new Le(k,2)),F.computeVertexNormals();const N=s.clone();N.side=nn;const G=new H(F,N);G.castShadow=!0,G.receiveShadow=!0,S.add(G);const q=new H(new te(.06,.06,T-I+.08,6),a.iron);q.rotation.x=Math.PI/2,q.position.set(0,p+.09,(T+I)*.5),S.add(q),i.add(S)}function X1(i,t,e,n,o,s,r,a){const d=t.lenU*.5+.55,u=t.lenV*.5+.55,h=($,lt,Y)=>[t.cx+$*t.ux+lt*t.vx,Y,t.cz+$*t.uz+lt*t.vz],c=h(-d,0,e+n),f=h(+d,0,e+n),g=h(-d,-u,e-.14),x=h(+d,-u,e-.14),p=h(-d,+u,e-.14),m=h(+d,+u,e-.14),S=Math.hypot(u,n+.14),M=d*2/3,v=S/2.4,C=new qe,b=new Float32Array([...g,...x,...f,...g,...f,...c,...m,...p,...c,...m,...c,...f]),E=new Float32Array([0,0,M,0,M,v,0,0,M,v,0,v,0,0,M,0,M,v,0,0,M,v,0,v]);C.setAttribute("position",new Le(b,3)),C.setAttribute("uv",new Le(E,2)),C.computeVertexNormals();const P=o.clone();P.side=nn;const w=new H(C,P);w.castShadow=!0,w.receiveShadow=!0,i.add(w);const _=new te(.11,.11,d*2+.12,6);_.rotateZ(Math.PI/2);const T=new H(_,a.c02DarkWood);T.position.set(t.cx,e+n+.05,t.cz),T.rotation.y=Math.atan2(-t.uz,t.ux),i.add(T);const I=t.lenU*.5-.02,U=t.lenV*.5,F=new qe;F.setAttribute("position",new Le(new Float32Array([...h(-I,+U,e),...h(-I,-U,e),...h(-I,0,e+n)]),3)),F.setAttribute("uv",new Le(new Float32Array([0,0,U*2/3.5,0,U/3.5,n/3.5]),2)),F.computeVertexNormals();const W=r.clone();W.side=nn;const k=new H(F,W);k.castShadow=!0,k.receiveShadow=!0,i.add(k);const N=new qe;N.setAttribute("position",new Le(new Float32Array([...h(+I,-U,e),...h(+I,+U,e),...h(+I,0,e+n)]),3)),N.setAttribute("uv",new Le(new Float32Array([0,0,U*2/3.5,0,U/3.5,n/3.5]),2)),N.computeVertexNormals();const G=s.clone();G.side=nn;const q=new H(N,G);q.castShadow=!0,q.receiveShadow=!0,i.add(q);const V=h(0,-(u-.04),e-.16),z=new H(new te(.055,.055,d*2,8),a.iron);z.rotation.z=Math.PI/2,z.rotation.y=Math.atan2(-t.uz,t.ux),z.position.set(...V),i.add(z)}function Y1(i,t,e){const n=new fe;y(n,.05,.28,.05,e.iron,0,-.04,.03),y(n,.04,.04,t,e.iron,0,.06,t*.5);const o=new H(new ue(.03,.24,.03),e.iron);o.position.set(0,-.03,t*.36),o.rotation.x=.72,n.add(o);const s=t-.04,r=new H(new en(.18,.15,4),e.iron);r.rotation.y=Math.PI/4,r.position.set(0,0,s),n.add(r);const a=new Mt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),l=new H(new ue(.17,.23,.17),a);l.position.set(0,-.16,s),n.add(l);const d=new ri(16758880,0,18,1.7);return d.position.set(0,-.2,s+.16),n.add(d),i.add(n),{glassMat:a,light:d}}function $1(i,t,e,n,o){const s=new fe;s.position.set(t,e,n);const r=new H(new te(.14,.2,.65,8),o.iron);r.position.y=.32,r.castShadow=!0,s.add(r);const a=new H(new te(.06,.08,3.05,8),o.iron);a.position.y=2.15,a.castShadow=!0,s.add(a);const l=new Mt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),d=new H(new te(.2,.14,.34,4),l);d.rotation.y=Math.PI/4,d.position.y=3.82,s.add(d);const u=new H(new en(.26,.18,4),o.iron);u.rotation.y=Math.PI/4,u.position.y=4.08,s.add(u);const h=new ri(16758880,0,20,1.7);return h.position.set(0,3.72,0),s.add(h),i.add(s),{glassMat:l,light:h}}function wl(i,t,e,n,o,s){const r=new fe;r.position.set(t,e,n),r.rotation.y=o,y(r,.42,.035,.4,s,0,.44,0),y(r,.42,.38,.035,s,0,.65,-.18);for(const a of[-.18,.18])for(const l of[-.17,.17])y(r,.03,.44,.03,s,a,.22,l);i.add(r)}function q1(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let d=-1/0;const u=t.parts.find(ot=>ot.id.endsWith("_part1")),h=t.parts.find(ot=>ot.id.endsWith("_part2")),c=t.parts.find(ot=>ot.id.endsWith("_part3")),f=t.parts.find(ot=>ot.id.endsWith("_part4")),g=t.parts.find(ot=>ot.id.endsWith("_part5")),x=t.parts.find(ot=>ot.id.endsWith("_part6"))||t.parts[0],p=t.parts.find(ot=>ot.id.endsWith("_part7")),m=new Mt({map:n.c02Stone.map,bumpMap:n.c02Stone.bumpMap,bumpScale:.12,roughness:.92,metalness:.02}),S=new Mt({map:n.c02SlatePlaster.map,bumpMap:n.c02SlatePlaster.bumpMap,bumpScale:.06,roughness:.88,metalness:.02}),M=new Mt({map:n.c02EastOchre.map,bumpMap:n.c02EastOchre.bumpMap,bumpScale:.05,roughness:.88,metalness:.01}),v=Yn(n.c02TileRoof,1,1),C=Yn(n.roofs[0],1,1);let b=-1,E=-1;for(let ot=0;ot<x.exterior.length;ot++){const Rt=x.exterior[ot],bt=x.exterior[(ot+1)%x.exterior.length],O=bt[0]-Rt[0],ut=bt[1]-Rt[1],J=Math.hypot(O,ut);-O/(J||1)>.7&&J>E&&(E=J,b=ot)}const P=x.exterior[b],w=x.exterior[(b+1)%x.exterior.length],_=(w[1]-P[1])/E,T=-(w[0]-P[0])/E,I=10.58,U=13.78,F=17.28,k=Math.min(...[g,x].filter(Boolean).flatMap(ot=>ot.exterior.map(([Rt,bt])=>e(Rt,bt))))-3.6;d=Math.max(d,F);for(const ot of[g,x,p].filter(Boolean))Qn(s,t.id,ot);for(const ot of[x,g].filter(Boolean)){const Rt=ot.exterior;for(let bt=0;bt<Rt.length;bt++){const O=Rt[bt],ut=Rt[(bt+1)%Rt.length],J=Math.hypot(ut[0]-O[0],ut[1]-O[1]);if(J<.05)continue;const Q=ot===x&&bt===b,st=ot===x&&(bt===3||bt===4)||ot===g&&bt===3,pt=ot===x&&bt===2||ot===g&&bt===0,St=`${ot.id}_e${bt}`,Zt=(ut[1]-O[1])/J,Yt=-(ut[0]-O[0])/J,Vt=(O[0]+ut[0])*.5,ae=(O[1]+ut[1])*.5,Me=e(Vt,ae);let ne;if(Q){const Pe=cn(O,ut,k,U,3.4,!1);ne=new H(Pe,m),ne.castShadow=!0,ne.receiveShadow=!0,ne.userData={buildingId:t.id,wallKey:St,isMainFacade:!0},i.add(ne),o.push(ne);const Gt=cn(O,ut,U,F,3.4,!1),xe=new H(Gt,n.c02GalleryCream);xe.castShadow=!0,xe.receiveShadow=!0,xe.userData={buildingId:t.id,wallKey:St,isMainFacade:!0},i.add(xe),o.push(xe)}else{const Pe=st?M:m,Gt=cn(O,ut,k,F,3.5,!1);ne=new H(Gt,Pe),ne.castShadow=!0,ne.receiveShadow=!0,ne.userData={buildingId:t.id,wallKey:St,isMainFacade:!1},i.add(ne),o.push(ne)}const pe=cn(O,ut,Me-.15,F,3.5,!0),jt=new H(pe,new Mt({visible:!1}));jt.position.set(Zt*.04,0,Yt*.04),jt.visible=!1,jt.userData={buildingId:t.id,wallKey:St,isPhotoOverlay:!0},i.add(jt);const ce=new fe;if(ce.userData={buildingId:t.id,wallKey:St,isFacadeDetail:!0,isMainDetail:Q},!Q&&!st&&!pt&&J>=4.5){const Pe=(e(O[0],O[1])+e(ut[0],ut[1]))*.5;V1(ce,O,ut,Pe,F,2,n)}i.add(ce);const ge={wallKey:St,label:Q?`Fachada principal (Sur) · ${J.toFixed(1).replace(".",",")} m`:Xn(Zt,Yt,J),mesh:ne,overlayMesh:jt,decGroup:ce,width:J,height:F-(Me-.15),midX:Vt,midZ:ae,midGroundY:Me,nx:Zt,nz:Yt,hasPhoto:!1,photoDataUrl:null};r.set(St,ge),Q&&(a=ge)}}const N=a.decGroup,{fYaw:G,placeOnFacade:q}=hn(P,w,_,T,e),V=[.205,.4,.6,.795],z=[.115,.302,.5,.698,.885],$=1.18,lt=q(.5,I-.75,.68);y(lt,E+.12,1.5,1.48,n.lintelStone,0,0,0,!1,!0),N.add(lt);const Y=q(.5,U,.68);y(Y,E+.16,.24,1.48,m,0,0,0,!0,!0),N.add(Y);const it=q(.5,F-.12,.68);y(it,E+.16,.14,1.46,n.c02GalleryCream,0,0,0),N.add(it);const tt=q(.025,(I+U)*.5,$*.5+.08);y(tt,.92,U-I+.1,$+.18,m,0,0,0,!0,!0),N.add(tt);const at=q(.025,(U+F)*.5,$*.5+.08);y(at,.88,F-U,.42,S,0,0,$*.5-.08,!0,!0),N.add(at);const wt=q(.972,(I+F-1.35)*.5,$*.5+.1);y(wt,1.08,F-1.35-I,$+.2,m,0,0,0,!0,!0),y(wt,1.08,1.35,.34,S,0,(F-I-1.35)*.5,$*.5-.04,!0);const Ct=new H(new te(.045,.045,F-I,8),n.iron);Ct.position.set(.42,.68,$*.5+.14),wt.add(Ct),N.add(wt);for(let ot=0;ot<V.length;ot++){const Rt=V[ot],bt=q(Rt,I,$);y(bt,.52,.18,.52,n.lintelStone,0,.09,0,!0);const O=new H(new te(.2,.22,2.02,12),m);O.position.y=1.19,O.castShadow=!0,O.receiveShadow=!0,bt.add(O),y(bt,.5,.16,.5,n.lintelStone,0,2.28,0,!0),(ot===1||ot===2)&&y(bt,.26,.28,.06,n.c02GalleryCream,0,2.95,.19),N.add(bt);const ut=q(Rt,U+.12,$),J=new H(new te(.085,.095,1.98,10),n.c02DarkWood);J.position.y=.99,J.castShadow=!0,ut.add(J),y(ut,.34,.14,.22,n.c02DarkWood,0,1.98,0,!0),N.add(ut)}const Tt=[.045,...V,.955];for(let ot=0;ot<5;ot++){const Rt=Tt[ot],bt=Tt[ot+1],O=(Rt+bt)*.5,ut=(bt-Rt)*E+.08,J=q(O,I+2.34,$);yl(J,ut,.22,.86,.34,m,0,0,0),N.add(J);const Q=q(O,U+2.02,$);yl(Q,ut+.02,.28,1.48,.28,S,0,0,0),y(Q,1.12,.24,.05,n.c02SpandrelPlaque,0,1.06,.155),N.add(Q);const st=q(O,U+.12,$+.02),pt=ut-.16,St=.96;y(st,pt,.038,.038,n.iron,0,St,0),y(st,pt,.03,.03,n.iron,0,.1,0);const Zt=Math.max(9,Math.round(pt*4.5));for(let Yt=0;Yt<Zt;Yt++){const Vt=(Yt/(Zt-1)-.5)*(pt-.08);if(y(st,.02,St,.02,n.iron,Vt,St*.5,0),Yt%2===1&&Yt<Zt-1){const ae=new H(new si(.065,.011,6,10),n.iron);ae.position.set(Vt,.24,0),st.add(ae)}}if(ot<4)for(const Yt of[-pt*.24,pt*.24]){y(st,.58,.16,.18,n.c15PotClay,Yt,St-.06,.08);for(let Vt=-2;Vt<=2;Vt++){const ae=new H(new Pi(.085,0),n.c02IvyClusterMat);if(ae.position.set(Yt+Vt*.1,St+.06,.09),st.add(ae),Math.abs(Vt)<=1){const Me=new H(new Pi(.048,0),n.c02GeraniumRedMat);Me.position.set(Yt+Vt*.13,St+.12,.12),st.add(Me)}}}ot>=3&&wl(st,.25,0,-.45,-.35,n.c02GalleryCream),N.add(st)}for(let ot=0;ot<z.length;ot++){const Rt=z[ot],bt=q(Rt,U+1.28,.02);y(bt,1.38,2.28,.06,n.c02DarkWood,0,0,.03),y(bt,.56,1.68,.04,n.darkGlass,-.32,.14,.055),y(bt,.56,1.68,.04,n.darkGlass,.32,.14,.055),y(bt,1.32,.04,.05,n.c02DarkWood,0,.2,.072),y(bt,.05,2.2,.055,n.c02DarkWood,0,0,.072),N.add(bt);const O=q(Rt,I,.02);if(ot===2){const ut=new ln;ut.moveTo(-.68,0),ut.lineTo(-.68,1.65),ut.absarc(0,1.65,.68,Math.PI,0,!0),ut.lineTo(.68,0),ut.closePath();const J=new H(new An(ut,{depth:.08,bevelEnabled:!1,curveSegments:14}),n.c02DarkWood);J.position.z=.01,O.add(J),y(O,1,.45,.03,n.c02GalleryCream,0,1.85,.095)}else if(ot===0)y(O,1.08,1.98,.06,n.belfryDark,0,1.02,.03);else{y(O,1.02,1.56,.08,n.c02DarkWood,0,1.48,.035),y(O,.84,1.38,.04,n.darkGlass,0,1.48,.065);for(let ut=-2;ut<=2;ut++)y(O,.02,1.42,.02,n.iron,ut*.17,1.48,.1);wl(O,.72,0,.46,.25,n.iron)}N.add(O)}const It=q(.96,I,$+.26),dt=new H(new te(.62,.65,.36,12,1,!1,-Math.PI*.5,Math.PI),m);dt.position.y=.16,dt.castShadow=!0,It.add(dt);const K=Br(20207),D=(ot,Rt,bt,O,ut,J,Q=0)=>{const st=new H(new In(ut,ut*.92),J);st.position.set(Rt,bt,O),st.rotation.set((K()-.5)*.35,(K()-.5)*.55,Q),st.castShadow=!0,ot.add(st);const pt=new H(new In(ut*.85,ut*.85),J);pt.position.set(Rt,bt,O+.05),pt.rotation.set(.32+(K()-.5)*.35,.72+(K()-.5)*.5,Q+.6),ot.add(pt)},ht=new H(new te(.055,.09,3.35,7),n.c02VineWoodMat);ht.position.set(.12,1.78,.04),ht.rotation.z=.12,It.add(ht);const nt=new H(new te(.038,.055,4.8,6),n.c02VineWoodMat);nt.position.set(-2.05,3.62,.06),nt.rotation.z=Math.PI*.5-.06,It.add(nt);for(let ot=0;ot<28;ot++){const Rt=-.55-ot*.21+(K()-.5)*.28,bt=3.55+Math.sin(ot*.7)*.36+(ot<5?-ot*.18:0),O=.08+(K()-.5)*.14;D(It,Rt,bt,O,.78+K()*.42,n.c02IvyMat,K()*Math.PI)}for(let ot=0;ot<18;ot++){const Rt=.55+ot*.2,bt=.2+(K()-.5)*.4;D(It,bt,Rt,.1+(K()-.5)*.1,.65+K()*.38,n.c02IvyMat,K()*Math.PI)}const gt=q(.98,I+3.52,$+.32);l.push(Y1(gt,.62,n)),N.add(gt),N.add(It);const Et=(P[0]-w[0])/E,Ht=(P[1]-w[1])/E,Lt=-_,L=-T,R=[g,x,p].filter(Boolean).flatMap(ot=>ot.exterior);let et=1/0,mt=-1/0,vt=1/0,ft=-1/0;for(const[ot,Rt]of R){const bt=ot*Et+Rt*Ht,O=ot*Lt+Rt*L;bt<et&&(et=bt),bt>mt&&(mt=bt),O<vt&&(vt=O),O>ft&&(ft=O)}const Xt={cx:(et+mt)*.5*Et+(vt+ft)*.5*Lt,cz:(et+mt)*.5*Ht+(vt+ft)*.5*L,ux:Et,uz:Ht,vx:Lt,vz:L,lenU:mt-et,lenV:ft-vt},zt=3.45;X1(i,Xt,F,zt,v,M,m,n);for(const ot of z)W1(i,Xt,(ot-.5)*E,F,zt,v,S,n,G);const ie=(r.get(`${x.id}_e4`)||a).decGroup,At=[13.53,-24.11],kt=[10.98,-13.51],qt=Math.hypot(kt[0]-At[0],kt[1]-At[1]),ee=hn(At,kt,(kt[1]-At[1])/qt,-(kt[0]-At[0])/qt,e);for(let ot=0;ot<14;ot++){const Rt=ee.placeOnFacade(.025,I+.3+ot*.48,.04);y(Rt,ot%2===0?.5:.32,.42,.08,m,0,0,0,!0),ie.add(Rt)}for(const[ot,Rt]of[[.28,!1],[.56,!0]]){const bt=ee.placeOnFacade(ot,I+1.55,.03);y(bt,1.06,1.62,.09,m,0,0,.03),y(bt,.82,1.38,.05,n.darkGlass,0,0,.06);for(let J=-2;J<=2;J++)y(bt,.02,1.38,.02,n.iron,J*.16,0,.095);ie.add(bt);const O=ee.placeOnFacade(ot,U+1.48,.03);y(O,1.08,1.88,.09,m,0,0,.03),y(O,.84,1.64,.05,n.darkGlass,0,0,.06),y(O,1.06,.04,.04,n.iron,0,-.35,.1);for(let J=-2;J<=2;J++)y(O,.02,.5,.02,n.iron,J*.18,-.6,.1);ie.add(O);const ut=ee.placeOnFacade(Rt?.52:.34,F+1.35,.03);if(!Rt)y(ut,.72,1.02,.08,m,0,0,.03),y(ut,.52,.84,.05,n.darkGlass,0,0,.055);else{y(ut,1.08,1.72,.08,m,0,0,.03),y(ut,.86,1.5,.05,n.c02DarkWood,0,0,.055),y(ut,1.24,.12,.44,n.lintelStone,0,-.88,.2,!0),y(ut,1.2,.035,.035,n.iron,0,-.02,.38);for(let J=-4;J<=4;J++)y(ut,.02,.88,.02,n.iron,J*.13,-.45,.38)}ie.add(ut)}for(let ot=0;ot<18;ot++){const Rt=.02+ot%6*.055,bt=I+3.1+Math.floor(ot/6)*.52+(K()-.5)*.26,O=ee.placeOnFacade(Rt,bt,.12);D(O,0,0,0,.72+K()*.36,n.c02IvyMat,K()*Math.PI),ie.add(O)}const Ft=ee.placeOnFacade(-.14,I+.65,1.55);Ft.rotation.y+=Math.PI*.5,y(Ft,3,.04,.04,n.iron,0,.5,0),y(Ft,3,.035,.035,n.iron,0,-.45,0);for(let ot=0;ot<15;ot++)y(Ft,.022,1,.022,n.iron,(ot/14-.5)*2.85,.02,0);for(let ot=0;ot<14;ot++)D(Ft,(ot/13-.5)*2.75,.16+(K()-.5)*.28,(K()-.5)*.12,.72+K()*.3,n.c02IvyMat,K()*Math.PI);if(ie.add(Ft),c){const ot=c.exterior,Rt=Math.min(...ot.map(([ne,pe])=>e(ne,pe))),bt=12.6;Qn(s,t.id,c);for(let ne=0;ne<ot.length;ne++){const pe=ot[ne],jt=ot[(ne+1)%ot.length],ce=Math.hypot(jt[0]-pe[0],jt[1]-pe[1]);if(ce<.05)continue;const ge=`${c.id}_e${ne}`,Pe=cn(pe,jt,Rt-2.6,bt,3,!1),Gt=new H(Pe,m);Gt.castShadow=!0,Gt.receiveShadow=!0,Gt.userData={buildingId:t.id,wallKey:ge,isMainFacade:!1},i.add(Gt),o.push(Gt);const xe=cn(pe,jt,Rt,bt,3,!0),he=new H(xe,new Mt({visible:!1}));he.visible=!1,he.userData={buildingId:t.id,wallKey:ge,isPhotoOverlay:!0},i.add(he);const be=(jt[1]-pe[1])/ce,Ne=-(jt[0]-pe[0])/ce;r.set(ge,{wallKey:ge,label:Xn(be,Ne,ce),mesh:Gt,overlayMesh:he,decGroup:new fe,width:ce,height:bt-Rt,midX:(pe[0]+jt[0])*.5,midZ:(pe[1]+jt[1])*.5,midGroundY:e((pe[0]+jt[0])*.5,(pe[1]+jt[1])*.5),nx:be,nz:Ne,hasPhoto:!1,photoDataUrl:null})}const O=new ln;ot.forEach(([ne,pe],jt)=>{jt===0?O.moveTo(ne,-pe):O.lineTo(ne,-pe)}),O.closePath();const ut=new H(new $n(O),n.c02IvyClusterMat);ut.rotation.x=-Math.PI/2,ut.position.y=bt+.04,ut.receiveShadow=!0,i.add(ut);const J=Br(33007);for(let ne=0;ne<54;ne++){const pe=ne<34?3:0,jt=ot[pe],ce=ot[(pe+1)%ot.length],ge=J(),Pe=jt[0]+(ce[0]-jt[0])*ge+(J()-.5)*.28,Gt=jt[1]+(ce[1]-jt[1])*ge+(J()-.5)*.28,xe=bt-.06+J()*.42;D(i,Pe,xe,Gt,.68+J()*.46,n.c02IvyMat,J()*Math.PI)}for(let ne=0;ne<16;ne++){const pe=1.65+(J()-.5)*1.3,jt=-7.8+(J()-.5)*1.7,ce=bt+.35+J()*1.05;D(i,pe,ce,jt,.66+J()*.34,n.c02IvyMat,J()*Math.PI);const ge=new H(new qi(.08+J()*.04,1),n.c02TrumpetRedMat);ge.position.set(pe+.14,ce+.08,jt+.12),i.add(ge)}const Q=new fe;Q.position.set(2.35,bt-.1,-6.2),Q.rotation.y=.36,y(Q,.08,1.85,.08,n.c02DarkWood,-.52,.5,0,!0),y(Q,.08,1.85,.08,n.c02DarkWood,.52,.5,0,!0),y(Q,1.32,.74,.06,n.c02WelcomeSign,0,1.25,.04,!0),i.add(Q);const st=e(2.8,-3.5);l.push($1(i,2.8,st-.15,-3.5,n));const pt=[-3.62,-2.53],St=[-10,-3.6],Zt=Math.hypot(St[0]-pt[0],St[1]-pt[1]),Yt=new fe,Vt=(pt[0]+St[0])*.5,ae=(pt[1]+St[1])*.5,Me=e(Vt,ae);Yt.position.set(Vt,Me+.55,ae),Yt.rotation.y=Math.atan2(1.0700000000000003,St[0]-pt[0]),y(Yt,Zt,.04,.04,n.iron,0,.45,0),y(Yt,Zt,.035,.035,n.iron,0,-.35,0);for(let ne=0;ne<24;ne++)y(Yt,.022,.96,.022,n.iron,(ne/23-.5)*Zt,.02,0);for(const ne of[-Zt*.5,0,Zt*.5])y(Yt,.09,1.25,.09,n.c02DarkWood,ne,-.05,0,!0);i.add(Yt)}if(f){const ot=f.exterior,Rt=Math.min(...ot.map(([jt,ce])=>e(jt,ce))),O=Math.max(...ot.map(([jt,ce])=>e(jt,ce)))+4.25;d=Math.max(d,O),Qn(s,t.id,f);for(let jt=0;jt<ot.length;jt++){const ce=ot[jt],ge=ot[(jt+1)%ot.length],Pe=Math.hypot(ge[0]-ce[0],ge[1]-ce[1]);if(Pe<.05)continue;const Gt=`${f.id}_e${jt}`,xe=cn(ce,ge,Rt-3.6,O,3.3,!1),he=new H(xe,m);he.castShadow=!0,he.receiveShadow=!0,he.userData={buildingId:t.id,wallKey:Gt,isMainFacade:!1},i.add(he),o.push(he);const be=cn(ce,ge,Rt,O,3.3,!0),Ne=new H(be,new Mt({visible:!1}));Ne.visible=!1,Ne.userData={buildingId:t.id,wallKey:Gt,isPhotoOverlay:!0},i.add(Ne);const Ut=new fe;Ut.userData={buildingId:t.id,wallKey:Gt,isFacadeDetail:!0,isMainDetail:!1},i.add(Ut);const Jt=(ge[1]-ce[1])/Pe,Qt=-(ge[0]-ce[0])/Pe;r.set(Gt,{wallKey:Gt,label:Xn(Jt,Qt,Pe),mesh:he,overlayMesh:Ne,decGroup:Ut,width:Pe,height:O-Rt,midX:(ce[0]+ge[0])*.5,midZ:(ce[1]+ge[1])*.5,midGroundY:e((ce[0]+ge[0])*.5,(ce[1]+ge[1])*.5),nx:Jt,nz:Qt,hasPhoto:!1,photoDataUrl:null})}const ut=ot[5],J=ot[0],Q=Math.hypot(J[0]-ut[0],J[1]-ut[1]),st=(J[0]-ut[0])/Q,pt=(J[1]-ut[1])/Q,St=-pt,Zt=st;let Yt=1/0,Vt=-1/0,ae=1/0,Me=-1/0;for(const[jt,ce]of ot){const ge=jt*st+ce*pt,Pe=jt*St+ce*Zt;ge<Yt&&(Yt=ge),ge>Vt&&(Vt=ge),Pe<ae&&(ae=Pe),Pe>Me&&(Me=Pe)}const ne={cx:(Yt+Vt)*.5*st+(ae+Me)*.5*St,cz:(Yt+Vt)*.5*pt+(ae+Me)*.5*Zt,ux:st,uz:pt,vx:St,vz:Zt,lenU:Vt-Yt,lenV:Me-ae};xi(i,ne,O,.56,C,m,n,-1,!1);const pe=r.get(`${f.id}_e5`);if(pe){const jt=pe.decGroup,ce=hn(ut,J,(J[1]-ut[1])/Q,-(J[0]-ut[0])/Q,e),ge=ce.groundAtS(.14),Pe=ce.placeOnFacade(.14,ge,.03);y(Pe,2.32,.24,.14,n.c02DarkWood,0,2.52,.04,!0),y(Pe,2.05,2.48,.07,n.c02BarnDoor,0,1.22,.03,!0),jt.add(Pe);const Gt=ce.groundAtS(.4),xe=O-(Gt-.15),he=Q*.5,be=ce.placeOnFacade(.4,Gt-.1+xe*.5,.065),Ne=new H(new In(he,xe+.15),n.c02IvyMat);Ne.receiveShadow=!0,be.add(Ne),jt.add(be);const Ut=Br(44007);for(let Qt=0;Qt<28;Qt++){const Se=.18+Ut()*.44,De=ce.groundAtS(Se),Nt=.1+Ut()*.85;if(Se<.27&&Nt<.52&&Ut()>.35)continue;const A=De+Nt*(O-De),X=ce.placeOnFacade(Se,A,.09+Ut()*.11),j=new H(new In(.95+Ut()*.45,.9+Ut()*.45),n.c02IvyMat);j.rotation.set((Ut()-.5)*.24,(Ut()-.5)*.38,Ut()*Math.PI),j.castShadow=!0,j.receiveShadow=!0,X.add(j),jt.add(X)}const Jt=ce.placeOnFacade(.84,O-1.15,.03);y(Jt,.78,.14,.12,n.lintelStone,0,.38,.04),y(Jt,.6,.66,.07,n.belfryDark,0,0,.03),jt.add(Jt)}}for(const ot of[u,h].filter(Boolean)){const Rt=ot.exterior,bt=Rt.map(([Q,st])=>e(Q,st)),O=Math.min(...bt),J=Math.max(...bt)+2.85;Qn(s,t.id,ot);for(let Q=0;Q<Rt.length;Q++){const st=Rt[Q],pt=Rt[(Q+1)%Rt.length],St=Math.hypot(pt[0]-st[0],pt[1]-st[1]);if(St<.05)continue;const Zt=`${ot.id}_e${Q}`,Yt=cn(st,pt,O-3,J,3.4,!1),Vt=new H(Yt,m);Vt.castShadow=!0,Vt.receiveShadow=!0,Vt.userData={buildingId:t.id,wallKey:Zt,isMainFacade:!1},i.add(Vt),o.push(Vt);const ae=cn(st,pt,O,J,3.4,!0),Me=new H(ae,new Mt({visible:!1}));Me.visible=!1,Me.userData={buildingId:t.id,wallKey:Zt,isPhotoOverlay:!0},i.add(Me);const ne=(pt[1]-st[1])/St,pe=-(pt[0]-st[0])/St;r.set(Zt,{wallKey:Zt,label:Xn(ne,pe,St),mesh:Vt,overlayMesh:Me,decGroup:new fe,width:St,height:J-O,midX:(st[0]+pt[0])*.5,midZ:(st[1]+pt[1])*.5,midGroundY:e((st[0]+pt[0])*.5,(st[1]+pt[1])*.5),nx:ne,nz:pe,hasPhoto:!1,photoDataUrl:null})}ns(i,Rt,J,C,3.2)}return{walls:r,mainFacade:a,buildingMaxY:Math.max(d,F+3.6),lanternRefs:l,customFocus:{x:8.5,z:1.5,lookX:-2.5,lookZ:-14,pitch:.13},customStyleLabel:"Arquitectura real modelada en 3D (galería de 5 arcos, 5 buhardillas, fachada Este ocre y borda con hiedra)"}}function Ei(i,t,e,n,o,s,r,a,l){const[d,u]=t,[h,c]=e,f=h-d,g=c-u,x=Math.hypot(f,g),p=g/x,m=-f/x,M=hn(t,e,p,m,l).placeOnFacade(n,o,.02);y(M,s+.22,.14,.12,a.c06CutStone,0,r*.5+.06,.04,!0),y(M,s+.22,.12,.16,a.c06CutStone,0,-r*.5-.05,.06,!0),y(M,s,r,.06,a.belfryDark,0,0,.02),y(M,s-.12,r-.1,.04,a.c06WoodShutter,0,0,.042),i.add(M)}function Z1(i,t,e){const n=new fe;y(n,.06,.34,.05,e.iron,0,-.05,.03),y(n,.04,.04,t,e.iron,0,.08,t*.5);const o=new H(new ue(.028,.32,.028),e.iron);o.position.set(0,-.05,t*.36),o.rotation.x=.76,n.add(o);const s=new H(new si(.07,.012,6,12),e.iron);s.rotation.y=Math.PI/2,s.position.set(0,-.01,t*.24),n.add(s);const r=t-.04,a=new H(new en(.19,.16,4),e.iron);a.rotation.y=Math.PI/4,a.position.set(0,.02,r),n.add(a);const l=new Mt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),d=new H(new te(.115,.08,.27,4),l);d.rotation.y=Math.PI/4,d.position.set(0,-.15,r),n.add(d);const u=new H(new te(.085,.04,.06,4),e.iron);u.rotation.y=Math.PI/4,u.position.set(0,-.31,r),n.add(u);const h=new ri(16758880,0,20,1.65);return h.position.set(0,-.22,r+.22),n.add(h),i.add(n),{glassMat:l,light:h}}function J1(i,t,e,n,o){y(i,.17,.1,.54,o,t,e+.1,n,!0),y(i,.15,.1,.39,o,t,e,n-.075,!0),y(i,.14,.09,.24,o,t,e-.09,n-.15,!0)}function bl(i,t,e,n,o,s,r="z"){const l=[[0,0,.24,.08075],[.24,.08075,.54,.095],[.54,.095,.82,.04275],[.82,.04275,1,0]];for(const[d,u,h,c]of l){const f=e+d*n,g=e+h*n,x=g-f,p=c-u,m=Math.hypot(x,p),S=new H(new ue(.018,m+.008,.018),s),M=(f+g)*.5,v=(u+c)*.5;r==="z"?(S.position.set(t,M,o+v),S.rotation.x=Math.atan2(p,x)):(S.position.set(t+(r==="x+"?v:-v),M,o),S.rotation.z=(r==="x+"?-1:1)*Math.atan2(p,x)),i.add(S)}}function Tl(i,t,e,n,o,s=!1){y(i,t,.12,e,o.c06CutStone,0,-.06,e*.5+.02,!0,!0);for(let h=0;h<n;h++){const f=((n===1?.5:h/(n-1))-.5)*(t-.42);J1(i,f,-.26,e*.46,o.c06CutStone)}const r=.96,a=e-.04,l=t-.08,d=s?o.c06RailTop:o.iron;y(i,l,.036,.036,d,0,r,a),y(i,l,.022,.022,o.iron,0,r-.16,a+.038),y(i,l,.026,.026,o.iron,0,.24,a+.08),y(i,l,.03,.03,o.iron,0,.04,a);const u=Math.max(10,Math.round(l*6.8));for(let h=0;h<u;h++){const c=(h/(u-1)-.5)*(l-.06);if(bl(i,c,.02,r-.02,a,o.iron,"z"),h<u-1&&h%2===0){const f=c+(l-.06)/((u-1)*2),g=new H(new si(.048,.008,5,10),o.iron);g.position.set(f,.13,a+.048),i.add(g)}}for(const h of[-1,1]){const c=h*(l*.5-.01),f=h>0?"x+":"x-";y(i,.03,.034,e-.06,d,c,r,e*.5+.01),y(i,.026,.026,e-.06,o.iron,c,.04,e*.5+.01);for(let g=0;g<4;g++){const x=.14+g/3*(e-.2);bl(i,c,.02,r-.02,x,o.iron,f)}}}function Gr(i,t,e,n,o,s=.34,r=.22){y(i,t+s,r,.14,o.c06CutStone,0,e*.5+r*.45,.04,!0),n&&y(i,t+.24,.11,.18,o.c06CutStone,0,-e*.5-.05,.06,!0),y(i,t+.08,e+.04,.06,o.belfryDark,0,0,.022),y(i,t,e,.045,o.c06WoodShutter,0,0,.046),y(i,.022,e-.06,.02,o.belfryDark,0,0,.066)}function K1(i,t,e,n,o){const s=new fe;s.position.set(t,e,n);const r=new H(new te(.24,.3,3,12),o.c06CutStone);r.position.y=.7,r.castShadow=!0,r.receiveShadow=!0,s.add(r);const a=new H(new te(.36,.32,.11,12),o.c06CutStone);a.position.y=2.02,a.castShadow=!0,s.add(a);const l=new H(new te(.22,.23,.28,12),o.belfryDark);l.position.y=2.21,s.add(l);const d=new H(new te(.38,.35,.11,12),o.c06CutStone);d.position.y=2.4,d.castShadow=!0,s.add(d);for(let c=0;c<4;c++){const f=c/4*Math.PI*2,g=new H(new ue(.06,.3,.06),o.c06CutStone);g.position.set(Math.cos(f)*.23,2.21,Math.sin(f)*.23),s.add(g)}const u=new H(new en(.42,.42,12),o.c06CutStone);u.position.y=2.66,u.castShadow=!0,s.add(u);const h=new H(new en(.11,.44,10),o.c06CutStone);h.position.y=3.04,h.castShadow=!0,s.add(h),i.add(s)}function j1(i,t,e,n,o,s){const r=new Map;let a=null;const l=[],d=t.parts[0];Qn(s,t.id,d);const u=[14.35,-11.4],h=[22.35,-9.35],c=[17.25,-22.74],f=[25.33,-20.74],g=e(u[0],u[1]),x=e(h[0],h[1]),p=(g+x)*.5,m=Math.min(g,x,e(c[0],c[1]),e(f[0],f[1])),S=m-3.6,M=g+7.35,v=M+4.4,C=new Mt({map:n.c06RubbleStone.map,bumpMap:n.c06RubbleStone.bumpMap,bumpScale:.13,roughness:.91,metalness:.02}),b=Yn(n.c06RoofSlate,1,1),E=(Q,st,pt,St,Zt,Yt=!1)=>{const Vt=Math.hypot(St[0]-pt[0],St[1]-pt[1]),ae=(St[1]-pt[1])/Vt,Me=-(St[0]-pt[0])/Vt,ne=(pt[0]+St[0])*.5,pe=(pt[1]+St[1])*.5,jt=e(ne,pe),ce=cn(pt,St,S,M,Zt,!1),ge=new H(ce,C);ge.castShadow=!0,ge.receiveShadow=!0,ge.userData={buildingId:t.id,wallKey:Q,isMainFacade:Yt},i.add(ge),o.push(ge);const Pe=cn(pt,St,jt-.15,M,Zt,!0),Gt=new H(Pe,new Mt({visible:!1}));Gt.position.set(ae*.04,0,Me*.04),Gt.visible=!1,Gt.userData={buildingId:t.id,wallKey:Q,isPhotoOverlay:!0},i.add(Gt);const xe=new fe;xe.userData={buildingId:t.id,wallKey:Q,isFacadeDetail:!0,isMainDetail:Yt},i.add(xe);const he={wallKey:Q,label:st,mesh:ge,overlayMesh:Gt,decGroup:xe,width:Vt,height:M-(jt-.15),midX:ne,midZ:pe,midGroundY:jt,nx:ae,nz:Me,hasPhoto:!1,photoDataUrl:null};return r.set(Q,he),he},P=Math.hypot(u[0]-h[0],u[1]-h[1]);a=E("main_front_south",`Fachada principal (Sur) · ${P.toFixed(1).replace(".",",")} m`,h,u,3.6,!0);const w=E("side_west","Fachada lateral Oeste · 11,7 m",u,c,3.6),_=E("rear_north","Fachada trasera (Norte) · 8,3 m",c,f,3.6),T=E("side_east","Fachada lateral Este · 11,8 m",f,h,3.6);Ei(w.decGroup,u,c,.25,p+3.85,.86,1.12,n,e),Ei(w.decGroup,u,c,.25,p+6.05,.84,1.04,n,e),Ei(_.decGroup,c,f,.3,p+3.85,.9,1.18,n,e),Ei(_.decGroup,c,f,.7,p+3.85,.9,1.18,n,e),Ei(_.decGroup,c,f,.3,p+6.1,.86,1.1,n,e),Ei(_.decGroup,c,f,.7,p+6.1,.86,1.1,n,e),Ei(T.decGroup,f,h,.62,p+3.85,.86,1.12,n,e),Ei(T.decGroup,f,h,.62,p+6.05,.84,1.06,n,e);const I=Math.hypot(h[0]-f[0],h[1]-f[1]),F=hn(f,h,(h[1]-f[1])/I,-(h[0]-f[0])/I,e).placeOnFacade(.055,x+3.96,.04);l.push(Z1(F,.68,n)),T.decGroup.add(F);const W=a.decGroup,k=u[0]-h[0],G=(u[1]-h[1])/P,q=-k/P,V=hn(h,u,G,q,e),z=Math.floor((M-m)/.48);for(let Q=0;Q<z;Q++){const st=m+.24+Q*.48;if(st>M-.15)continue;const St=Q%2===0?.46:.28,Zt=V.placeOnFacade(0,st,.02);y(Zt,St,.38,.06,n.c06CutStone,St*.5-.02,0,.01),W.add(Zt);const Yt=V.placeOnFacade(1,st,.02);y(Yt,St,.38,.06,n.c06CutStone,-St*.5+.02,0,.01),W.add(Yt)}const $=V.placeOnFacade(.012,(M+g)*.5,.1);$.add(new H(new te(.04,.04,M-g+.2,8),n.iron)),W.add($);const lt=V.groundAtS(.27),Y=V.placeOnFacade(.27,lt,.02),it=1.12,tt=2.08;for(const Q of[-1,1])y(Y,.22,tt+.06,.16,n.c06CutStone,Q*(it*.5+.11),tt*.5,.05,!0),y(Y,.28,.24,.22,n.c06CutStone,Q*(it*.5+.11),.1,.07,!0);y(Y,1.68,.28,.18,n.c06CutStone,0,tt+.14,.06,!0),y(Y,it+.04,tt+.02,.06,n.belfryDark,0,tt*.5,.01),y(Y,it,tt,.045,n.c06DoorWood,0,tt*.5,.032);const at=tt*.38;y(Y,it,at,.03,n.c06Kickplate,0,at*.5,.055),y(Y,.26,.84,.025,n.darkGlass,0,at+.62,.058),y(Y,.04,.16,.04,n.iron,.36,.96,.072),y(Y,1.62,.08,.92,n.c06BenchTop,0,-.02,.46,!1,!0),W.add(Y);const wt=V.groundAtS(.095),Ct=V.placeOnFacade(.095,wt+1.82,.02);y(Ct,.42,.42,.04,n.c06CRPlaque,0,0,.02),W.add(Ct);const Tt=V.placeOnFacade(.095,wt+1.24,.02);y(Tt,.3,.3,.06,n.iron,0,0,.008),y(Tt,.26,.26,.05,n.c06BenchTop,0,0,.022),W.add(Tt);const It=V.placeOnFacade(.085,wt+3.25,.03);y(It,.34,.46,.14,n.c06WhiteBox,0,0,.06,!0),y(It,.025,1.38,.025,n.iron,.05,.9,.02),y(It,.72,.025,.025,n.iron,-.3,1.58,.02),y(It,.025,.56,.025,n.iron,-.14,-.34,.02),y(It,.22,.025,.025,n.iron,-.04,-.6,.02),W.add(It);const dt=V.placeOnFacade(.405,lt+1.42,.03);y(dt,.24,.32,.12,n.iron,0,0,.06,!0),W.add(dt);const K=.66,D=V.groundAtS(K),ht=3.55,nt=D+.56,gt=V.placeOnFacade(K,0,.3);y(gt,ht,.13,.48,n.c06BenchTop,0,nt,0,!0,!0);for(const Q of[-1.36,0,1.36]){const st=nt-.06,pt=m-.25;y(gt,.24,st-pt,.38,n.c06CutStone,Q,(st+pt)*.5,0,!0,!0)}W.add(gt);const Et=V.placeOnFacade(.28,p+3.92,.02);y(Et,1.06,.5,.05,n.c06WallPlaque,0,0,.02),W.add(Et);const Ht=p+2.86,Lt=V.placeOnFacade(.585,Ht,.01);Tl(Lt,3.68,.58,5,n,!0),W.add(Lt);for(const Q of[.46,.7]){const st=V.placeOnFacade(Q,Ht+1.01,.01);Gr(st,.98,2.02,!1,n,.34,.22),W.add(st)}const L=p+5.28,R=V.placeOnFacade(.46,L,.01);Tl(R,1.74,.54,3,n,!1),W.add(R);const et=V.placeOnFacade(.46,L+.99,.01);Gr(et,.98,1.98,!1,n,.44,.22),W.add(et);const mt=1.16,vt=V.placeOnFacade(.7,L+1.98-mt*.5,.01);Gr(vt,.92,mt,!0,n,.34,.2),W.add(vt);const ft=-G,Xt=-q,zt=-Xt,Bt=ft,ie=[u,h,c,f];let At=1/0,kt=-1/0,qt=1/0,ee=-1/0;for(const[Q,st]of ie){const pt=Q*ft+st*Xt,St=Q*zt+st*Bt;pt<At&&(At=pt),pt>kt&&(kt=pt),St<qt&&(qt=St),St>ee&&(ee=St)}const Ft={cx:(At+kt)*.5*ft+(qt+ee)*.5*zt,cz:(At+kt)*.5*Xt+(qt+ee)*.5*Bt,ux:ft,uz:Xt,vx:zt,vz:Bt,lenU:kt-At,lenV:ee-qt};xi(i,Ft,M,.51,b,C,n,-1,!1);const ot=Math.min(3.5,Math.max(1.5,Ft.lenV*.5*.51)),Rt=(Q,st,pt)=>[Ft.cx+Q*Ft.ux+st*Ft.vx,pt,Ft.cz+Q*Ft.uz+st*Ft.vz],bt=-Ft.lenU*.5-.44,O=Ft.lenV*.5+.48,ut=Rt(bt,0,M+ot+.04);for(const Q of[-1,1]){const st=Rt(bt,Q*O,M-.14),pt=new Z(...st),St=new Z(...ut),Zt=new Z().subVectors(St,pt),Yt=new H(new ue(.18,Zt.length()+.1,.24),n.darkTimber);Yt.position.copy(pt).add(St).multiplyScalar(.5),Yt.quaternion.setFromUnitVectors(new Z(0,1,0),Zt.normalize()),i.add(Yt)}const J=Rt(-Ft.lenU*.5+1.85,2.78,M+ot*.62);return K1(i,J[0],J[1],J[2],n),{walls:r,mainFacade:a,buildingMaxY:v,lanternRefs:l,customFocus:{x:14.2,z:.2,lookX:18.35,lookZ:-10.38,pitch:.22},customStyleLabel:"Arquitectura real modelada en 3D (Casa Rural nº 9: piedra del Sobrarbe, balcones de forja panzuda, banco corrido y chimenea espantabrujas)"}}function Q1(i,t,e,n,o,s,r){const[a,l]=t,[d,u]=e,h=d-a,c=u-l,f=Math.hypot(h,c);if(f<3.6||s<1)return;const g=c/f,x=-h/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/4.2)));for(let S=1;S<Math.min(s,3);S++){const M=n+S*2.95+.6;if(!(M+.95>o))for(let v=0;v<m;v++){const C=(v+1)/(m+1),b=new fe;b.position.set(a+h*C+g*.03,M,l+c*C+x*.03),b.rotation.y=p,y(b,1,1.38,.08,r.c12DoorStone,0,0,.03),y(b,.74,1.12,.05,r.c12DarkTimber,0,0,.06),y(b,.58,.92,.04,r.darkGlass,0,0,.078),i.add(b)}}}function Hr(i,t,e,n,o){const a=t*.5,l=e*.5,d=t-.14*2,u=e-.14*2;y(i,.14,e-.14,.09,o.c12WhiteTrim,-a+.14*.5,-.14*.5,.055,!0),y(i,.14,e-.14,.09,o.c12WhiteTrim,a-.14*.5,-.14*.5,.055,!0),y(i,t+.04,.14,.11,o.c12WhiteTrim,0,-l+.14*.5,.065,!0);const h=new ln;h.moveTo(-a,0),h.quadraticCurveTo(0,.11,a,0),h.lineTo(a,.14+.02),h.quadraticCurveTo(0,.11+.14+.02,-a,.14+.02),h.closePath();const c=new H(new An(h,{depth:.09,bevelEnabled:!1,curveSegments:14}),o.c12WhiteTrim);c.position.set(0,l-.14,.01),c.castShadow=!0,i.add(c);const f=new ln;f.moveTo(-d*.5,-u*.5),f.lineTo(d*.5,-u*.5),f.lineTo(d*.5,u*.5),f.quadraticCurveTo(0,u*.5+.11,-d*.5,u*.5),f.closePath();const g=new H(new $n(f,12),o.c12RevealBlueGrey);g.position.set(0,0,.032),i.add(g),y(i,.11,u,.065,o.c12RevealBlueGrey,-d*.5+.055,0,.058),y(i,.11,u,.065,o.c12RevealBlueGrey,d*.5-.055,0,.058),y(i,d,.09,.065,o.c12RevealBlueGrey,0,-u*.5+.045,.058);const x=d-.18,p=u-.14;y(i,x,p,.035,o.c12DarkTimber,0,-.02,.048);const m=(x-.11)*.5,S=p-.14;if(y(i,m,S,.028,o.darkGlass,-m*.5-.018,-.02,.06),y(i,m,S,.028,o.darkGlass,m*.5+.018,-.02,.06),y(i,.04,p-.04,.042,o.c12DarkTimber,0,-.02,.068),y(i,x-.04,.04,.04,o.c12DarkTimber,0,p*.22,.068),n){const M=Math.min(.56,p*.34),v=-u*.5+.04,C=.115;y(i,d-.02,.032,.032,o.iron,0,v+M,C),y(i,d-.02,.026,.026,o.iron,0,v+.04,C);const b=Math.max(5,Math.round(d*6.5));for(let E=0;E<b;E++){const w=(E/(b-1)-.5)*(d-.14);y(i,.02,M,.02,o.iron,w,v+M*.5,C)}}}function tg(i,t,e,n){const r=t*.5,a=e*.5,l=t-.14*2,d=e-.14;y(i,.14,e-.14,.095,n.c12WhiteTrim,-r+.14*.5,-.14*.5,.055,!0),y(i,.14,e-.14,.095,n.c12WhiteTrim,r-.14*.5,-.14*.5,.055,!0);const u=new ln;u.moveTo(-r,0),u.quadraticCurveTo(0,.14,r,0),u.lineTo(r,.14+.03),u.quadraticCurveTo(0,.14+.14+.03,-r,.14+.03),u.closePath();const h=new H(new An(u,{depth:.095,bevelEnabled:!1,curveSegments:16}),n.c12WhiteTrim);h.position.set(0,a-.14,.01),h.castShadow=!0,i.add(h);const c=new ln;c.moveTo(-l*.5,-a),c.lineTo(l*.5,-a),c.lineTo(l*.5,a-.14),c.quadraticCurveTo(0,a-.14+.14,-l*.5,a-.14),c.closePath();const f=new H(new $n(c,14),n.c12RevealBlueGrey);f.position.set(0,0,.032),i.add(f),y(i,.14,d,.075,n.c12RevealBlueGrey,-l*.5+.07,-.14*.5,.06),y(i,.14,d,.075,n.c12RevealBlueGrey,l*.5-.07,-.14*.5,.06);const g=l-.24,x=d-.12;y(i,g,x,.04,n.c12DarkTimber,0,-.14*.5-.04,.048);const p=(g-.12)*.5;y(i,p,x*.62,.03,n.darkGlass,-p*.5-.018,.14,.062),y(i,p,x*.62,.03,n.darkGlass,p*.5+.018,.14,.062),y(i,.04,x,.045,n.c12DarkTimber,0,-.14*.5-.04,.07);const m=t+.14,S=.36;y(i,m,.11,S,n.c12DoorStone,0,-a-.04,S*.5+.02,!0);const M=1,v=-a+.02,C=S-.03;y(i,m-.04,.038,.038,n.iron,0,v+M,C),y(i,m-.04,.03,.03,n.iron,0,v+.09,C);const b=11;for(let E=0;E<b;E++){const P=(E/(b-1)-.5)*(m-.14);y(i,.022,M,.022,n.iron,P,v+M*.5,C)}for(const E of[-.77,m*.5-.03])y(i,.032,.038,S-.05,n.iron,E,v+M,S*.5+.01),y(i,.028,.028,S-.05,n.iron,E,v+.09,S*.5+.01)}function eg(i,t){const d=.41999999999999993,u=1.14-.16,h=new ln;h.moveTo(-1.52,-1.14),h.lineTo(-1.52,d+.04),h.bezierCurveTo(-1.52,1.14+.06,-1.52*.45,1.14+.14,0,1.14+.14),h.bezierCurveTo(1.52*.45,1.14+.14,1.52,1.14+.06,1.52,d+.04),h.lineTo(1.52,-1.14),h.lineTo(1.36,-1.14),h.lineTo(1.36,d),h.bezierCurveTo(1.36,u-.02,1.36*.44,u+.12,0,u+.12),h.bezierCurveTo(-1.36*.44,u+.12,-1.36,u-.02,-1.36,d),h.lineTo(-1.36,-1.14),h.closePath();const c=new H(new An(h,{depth:.1,bevelEnabled:!1,curveSegments:22}),t.c12WhiteTrim);c.position.set(0,0,.02),c.castShadow=!0,c.receiveShadow=!0,i.add(c);const f=new ln;f.moveTo(-1.36,-1.14),f.lineTo(1.36,-1.14),f.lineTo(1.36,d),f.bezierCurveTo(1.36,u-.02,1.36*.44,u+.12,0,u+.12),f.bezierCurveTo(-1.36*.44,u+.12,-1.36,u-.02,-1.36,d),f.closePath();const g=new $n(f,22),x=g.attributes.position,p=g.attributes.uv,m=u+.12- -1.14;for(let T=0;T<x.count;T++){const I=(x.getX(T)+1.36)/2.72,U=(x.getY(T)+1.14)/m;p.setXY(T,I,U)}p.needsUpdate=!0;const S=new H(g,t.c12LoggiaVaultMat);S.position.set(0,0,.036),i.add(S),y(i,.09,d+1.14,.12,t.c12RevealBlueGrey,-1.36+.045,(-1.14+d)*.5,.068),y(i,.09,d+1.14,.12,t.c12RevealBlueGrey,1.36-.045,(-1.14+d)*.5,.068);const M=3.14,v=.62;y(i,M,.14,v,t.c12DoorStone,0,-1.14-.05,v*.5+.02,!0),y(i,M+.06,.06,v+.04,t.c12DoorStone,0,-1.14-.02,v*.5+.02,!0);const C=7;for(let T=0;T<C;T++){const U=-1.36+T/(C-1)*2.72;y(i,.16,.16,.46,t.c12DoorStone,U,-1.14-.18,.25,!0),y(i,.14,.16,.28,t.c12DoorStone,U,-1.14-.3,.16,!0)}const b=.96,E=-1.14+.02,P=v-.05;y(i,M-.06,.042,.042,t.iron,0,E+b,P),y(i,M-.06,.032,.032,t.iron,0,E+b-.15,P),y(i,M-.06,.032,.032,t.iron,0,E+.12,P);const w=17;for(let T=0;T<w;T++){const I=T/(w-1),U=(I-.5)*(M-.16),F=Math.sin(I*Math.PI)*.065;if(y(i,.024,b,.024,t.iron,U,E+b*.5,P+F),T%2===1&&T<w-1){const W=new H(new si(.068,.012,6,12),t.iron);W.position.set(U,E+b-.075,P+F),i.add(W)}}const _=new H(new si(.22,.016,6,16),t.iron);_.position.set(0,E+b*.52,P+.075),i.add(_);for(const T of[-1.53,M*.5-.04])y(i,.038,.042,v-.06,t.iron,T,E+b,v*.5+.01),y(i,.032,.032,v-.06,t.iron,T,E+.12,v*.5+.01),y(i,.024,b,.024,t.iron,T,E+b*.5,v*.5+.01)}function El(i,t,e,n,o,s,r,a,l){const d=-t.lenV*.5+.92,u=-.35,h=u-d,c=(d+u)*.5,f=1.56,g=n+.05,x=n+1.88,p=n+Math.min(o-.55,2.78),m=x-g,S=new fe;S.position.set(t.cx+e*t.ux+c*t.vx,0,t.cz+e*t.uz+c*t.vz),S.rotation.y=l;const M=h*.5;y(S,f,m,h,s,0,g+m*.5,0,!0,!0);const v=1.24,C=1.06,b=n+1.28;y(S,v+.16,C+.16,.1,a.c12DarkTimber,0,b,M+.04,!0),y(S,v,C,.06,a.darkGlass,0,b,M+.08),y(S,.05,C,.075,a.c12DarkTimber,0,b,M+.095),y(S,v+.22,.1,.14,a.c12DarkTimber,0,b-C*.5-.05,M+.08);const E=f*.5+.04,P=new $n((()=>{const tt=new ln;return tt.moveTo(-E,x-.04),tt.lineTo(E,x-.04),tt.lineTo(0,p),tt.closePath(),tt})()),w=a.c12DarkTimber.clone();w.side=nn;const _=new H(P,w);_.position.z=M+.05,_.castShadow=!0,S.add(_);const T=_.clone();T.position.z=-h*.5,S.add(T);const I=.62,U=1.18,F=x-.12,W=M+I,k=-h*.5-.18,N=new qe,G=new Float32Array([-U,F,k,-U,F,W,0,p+.08,W,-U,F,k,0,p+.08,W,0,p+.08,k,U,F,W,U,F,k,0,p+.08,k,U,F,W,0,p+.08,k,0,p+.08,W]),q=new Float32Array([0,0,1.2,0,1.2,.7,0,0,1.2,.7,0,.7,0,0,1.2,0,1.2,.7,0,0,1.2,.7,0,.7]);N.setAttribute("position",new Le(G,3)),N.setAttribute("uv",new Le(q,2)),N.computeVertexNormals();const V=r.clone();V.side=nn;const z=new H(N,V);z.castShadow=!0,z.receiveShadow=!0,S.add(z);const $=W-k,lt=new H(new te(.075,.075,$+.14,6),a.c12DarkTimber);lt.rotation.x=Math.PI/2,lt.position.set(0,p+.12,(W+k)*.5),S.add(lt);const Y=Math.hypot(U,p+.08-F),it=Math.atan2(p+.08-F,U);for(const tt of[-1,1]){const at=new H(new ue(Y+.08,.14,.08),a.c12DarkTimber);at.position.set(tt*U*.5,(F+p+.08)*.5-.04,W+.01),at.rotation.z=-tt*it,at.castShadow=!0,S.add(at);const wt=new H(new ue(.14,.16,.58),a.c12DarkTimber);wt.position.set(tt*(f*.5+.12),x-.18,M+.28),wt.castShadow=!0,S.add(wt);const Ct=new H(new ue(.11,.42,.11),a.c12DarkTimber);Ct.position.set(tt*(f*.5+.08),x-.42,M+.18),Ct.rotation.x=-.58,S.add(Ct)}i.add(S)}function Al(i,t,e,n,o,s,r){const a=new fe;a.position.set(t,o,s),y(a,.05,.26,.05,r.iron,0,-.04,.03),y(a,.04,.04,n,r.iron,e*.06,.06,n*.5);const l=new H(new ue(.03,.24,.03),r.iron);l.position.set(e*.04,-.03,n*.36),l.rotation.x=.72,a.add(l);const d=e*.06,u=n-.04,h=new H(new en(.17,.14,4),r.iron);h.rotation.y=Math.PI/4,h.position.set(d,0,u),a.add(h);const c=new Mt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),f=new H(new ue(.16,.21,.16),c);f.position.set(d,-.15,u),a.add(f);const g=new ri(16758880,0,18,1.7);return g.position.set(d,-.19,u+.14),a.add(g),i.add(a),{glassMat:c,light:g}}function ng(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let d=-1/0;const u=t.parts.find(B=>B.id.endsWith("_part1")),h=t.parts.find(B=>B.id.endsWith("_part2")),c=t.parts.find(B=>B.id.endsWith("_part3")),f=t.parts.find(B=>B.id.endsWith("_part4"))||t.parts[0],g=t.parts.find(B=>B.id.endsWith("_part5")),x=t.parts.find(B=>B.id.endsWith("_part6")),p=new Set([f,g,x].filter(Boolean));let m=-1,S=-1;for(let B=0;B<f.exterior.length;B++){const ct=f.exterior[B],yt=f.exterior[(B+1)%f.exterior.length],_t=yt[0]-ct[0],xt=yt[1]-ct[1],Ot=Math.hypot(_t,xt);-_t/(Ot||1)>.7&&Ot>S&&(S=Ot,m=B)}const M=f.exterior[m],v=f.exterior[(m+1)%f.exterior.length],C=v[0]-M[0],b=v[1]-M[1],E=Math.hypot(C,b),P=b/E,w=-C/E,_=e(v[0],v[1]),T=e(M[0],M[1]),I=Math.max(_,T)+9.55,F=Math.min(...[...p].flatMap(B=>B.exterior.map(([ct,yt])=>e(ct,yt))))-3.6,k=(h?Math.max(...h.exterior.map(([B,ct])=>e(B,ct))):8.73)+5.75,G=(c?Math.max(...c.exterior.map(([B,ct])=>e(B,ct))):8.89)+1.55,V=(u?Math.max(...u.exterior.map(([B,ct])=>e(B,ct))):7.99)+4.9,z=new Mt({map:n.c12OchrePlaster.map,bumpMap:n.c12OchrePlaster.bumpMap,bumpScale:.055,roughness:.9,metalness:.01}),$=new Mt({map:n.c12WarmStone.map,bumpMap:n.c12WarmStone.bumpMap,bumpScale:.14,roughness:.92,metalness:.02}),lt=Yn(n.roofs[1],1,1);for(const B of t.parts){const ct=B.exterior;if(!ct||ct.length<3)continue;const yt=ct.map(([Dt,Wt])=>e(Dt,Wt)),_t=Math.min(...yt),xt=p.has(B),Ot=xt?F:_t-3.6;let Pt;xt?Pt=I:B===h?Pt=k:B===c?Pt=G:B===u?Pt=V:Pt=_t+4.5,Pt>d&&(d=Pt),Qn(s,t.id,B);for(let Dt=0;Dt<ct.length;Dt++){const Wt=ct[Dt],le=ct[(Dt+1)%ct.length],de=Math.hypot(le[0]-Wt[0],le[1]-Wt[1]);if(de<.05)continue;const me=B===f&&Dt===m,se=`${B.id}_e${Dt}`,$t=(le[1]-Wt[1])/de,Re=-(le[0]-Wt[0])/de,_e=(Wt[0]+le[0])*.5,Te=(Wt[1]+le[1])*.5,He=e(_e,Te),Oe=me?3.2:3.6,Ye=me?z:$,Ue=cn(Wt,le,Ot,Pt,Oe,!1),ke=new H(Ue,Ye);ke.castShadow=!0,ke.receiveShadow=!0,ke.userData={buildingId:t.id,wallKey:se,isMainFacade:me},i.add(ke),o.push(ke);const on=cn(Wt,le,He-.15,Pt,Oe,!0),sn=new H(on,new Mt({visible:!1}));sn.position.set($t*.04,0,Re*.04),sn.visible=!1,sn.userData={buildingId:t.id,wallKey:se,isPhotoOverlay:!0},i.add(sn);const rn=new fe;if(rn.userData={buildingId:t.id,wallKey:se,isFacadeDetail:!0,isMainDetail:me},!me&&!(B===f&&Dt===3||B===g&&(Dt===0||Dt===2)||B===x&&Dt===0||B===c&&(Dt===1||Dt===2||Dt===3)||B===h&&(Dt===4||Dt===5)||B===u&&(Dt===1||Dt===2||Dt===3))&&!(B===f&&Dt===0||B===g&&Dt===3||B===x&&Dt===3)&&!(B===h&&Dt===1)&&!(B===c&&Dt===0)&&!(B===f&&Dt===2)&&de>=3.8&&B!==c){const fn=(e(Wt[0],Wt[1])+e(le[0],le[1]))*.5;Q1(rn,Wt,le,fn,Pt,Math.min(B.floors,3),n)}i.add(rn);const dn={wallKey:se,label:me?`Fachada principal (Sur) · ${de.toFixed(1).replace(".",",")} m`:Xn($t,Re,de),mesh:ke,overlayMesh:sn,decGroup:rn,width:de,height:Pt-(He-.15),midX:_e,midZ:Te,midGroundY:He,nx:$t,nz:Re,hasPhoto:!1,photoDataUrl:null};r.set(se,dn),me&&(a=dn)}}const Y=a.decGroup,{fYaw:it,placeOnFacade:tt,groundAtS:at}=hn(M,v,P,w,e),wt=Math.min(_,T)-.55,Ct=I-.36,Tt=24,It=(Ct-wt)/Tt;for(let B=0;B<Tt;B++){const ct=B%2===0?n.c12QuoinRed:n.c12WhiteTrim,yt=wt+(B+.5)*It,_t=It*.99,xt=tt(0,yt,0);y(xt,.62,_t,.09,ct,.31,0,.04,!0),y(xt,.09,_t,.3,ct,-.02,0,-.1,!0),Y.add(xt);const Ot=tt(1,yt,0);y(Ot,.62,_t,.09,ct,-.31,0,.04,!0),y(Ot,.09,_t,.3,ct,.02,0,-.1,!0),Y.add(Ot)}const dt=I-6.32,K=I-3.22,D=tt(.5,dt,.035);y(D,E-1.2,.22,.06,n.c12ImpostaMat,0,0,0),Y.add(D);const ht=tt(.5,K,.035);y(ht,E-1.2,.22,.06,n.c12ImpostaMat,0,0,0),Y.add(ht);const nt=tt(.5,I-.14,.24);y(nt,E+.88,.16,.56,n.c12WhiteTrim,0,0,0),Y.add(nt);const gt=tt(.5,I-.42,.06),Et=new H(new In(E-.1,.3),n.c12DentilMat);gt.add(Et),Y.add(gt);const Ht=tt(.5,I-.18,.48),Lt=new H(new te(.055,.055,E+.96,8),n.c12GutterMetal);Lt.rotation.z=Math.PI/2,Ht.add(Lt),Y.add(Ht);const L=at(.946),R=I-.36,et=R-(L-.1),mt=tt(.946,(R+L-.1)*.5,.11);mt.add(new H(new te(.045,.045,et,8),n.c12GutterMetal)),Y.add(mt);const vt=tt(.946,I-.27,.29),ft=new H(new te(.042,.042,.42,8),n.c12GutterMetal);ft.rotation.x=1.12,vt.add(ft),Y.add(vt);const Xt=at(.015),zt=R-(Xt-.1),Bt=tt(.015,(R+Xt-.1)*.5,.1);Bt.add(new H(new te(.036,.036,zt,8),n.c12GutterMetal)),Y.add(Bt);const ie=I-4.76,At=I-1.78,kt=[{s:.13,gw:1.04,gh:1.46,uw:1.04,uh:1.96},{s:.265,gw:1.04,gh:1.46,uw:1.04,uh:1.96},{s:.685,gw:1.12,gh:1.48,uw:1.12,uh:1.96},{s:.84,gw:1.44,gh:1.52,uw:1.46,uh:2.02}];for(const B of kt){const ct=tt(B.s,at(B.s)+1.48,.02);Hr(ct,B.gw,B.gh,!1,n),Y.add(ct);const yt=tt(B.s,ie,.02);Hr(yt,B.uw,B.uh,!0,n),Y.add(yt);const _t=tt(B.s,At,.02);Hr(_t,B.uw,B.uh,!0,n),Y.add(_t)}const qt=.475,ee=at(qt),Ft=tt(qt,ee,.02),ot=1.22,Rt=2.34;y(Ft,.2,Rt+.14,.14,n.c12DoorStone,-ot*.5-.1,(Rt+.14)*.5-.12,.06,!0),y(Ft,.2,Rt+.14,.14,n.c12DoorStone,ot*.5+.1,(Rt+.14)*.5-.12,.06,!0),y(Ft,ot+.4,.22,.15,n.c12DoorStone,0,Rt+.02,.065,!0),y(Ft,ot,Rt,.05,n.belfryDark,0,Rt*.5-.1,.032),y(Ft,ot-.1,Rt-.08,.05,n.c12DarkTimber,0,Rt*.5-.1,.045),y(Ft,ot*.5-.12,Rt*.42,.03,n.belfryDark,-ot*.24,Rt*.65,.062),y(Ft,ot*.5-.12,Rt*.42,.03,n.belfryDark,ot*.24,Rt*.65,.062),y(Ft,ot+.46,.18,.34,n.c12DoorStone,0,.02,.14,!0),y(Ft,.36,.18,.04,n.c12Plaque11A,0,Rt+.28,.055),Y.add(Ft);const bt=tt(qt,dt+1.38,.02);tg(bt,1.46,2.46,n),Y.add(bt);const O=tt(qt,K+1.32,.02);eg(O,n),Y.add(O);const ut=(M[0]-v[0])/E,J=(M[1]-v[1])/E,Q=-P,st=-w,pt=[...p].flatMap(B=>B.exterior);let St=1/0,Zt=-1/0,Yt=1/0,Vt=-1/0;for(const[B,ct]of pt){const yt=B*ut+ct*J,_t=B*Q+ct*st;yt<St&&(St=yt),yt>Zt&&(Zt=yt),_t<Yt&&(Yt=_t),_t>Vt&&(Vt=_t)}const ae={cx:(St+Zt)*.5*ut+(Yt+Vt)*.5*Q,cz:(St+Zt)*.5*J+(Yt+Vt)*.5*st,ux:ut,uz:J,vx:Q,vz:st,lenU:Zt-St,lenV:Vt-Yt},Me=Math.min(3.5,Math.max(1.5,ae.lenV*.5*.64));xi(i,ae,I,.64,lt,$,n,-1,!1),El(i,ae,(.24-.5)*ae.lenU,I,Me,$,lt,n,it),El(i,ae,(.77-.5)*ae.lenU,I,Me,$,lt,n,it);const pe=(g&&r.get(`${g.id}_e3`)||a).decGroup,jt=[33.54,-37.32],ce=[31.21,-27.17],ge=Math.hypot(ce[0]-jt[0],ce[1]-jt[1]),Pe=(ce[1]-jt[1])/ge,Gt=-(ce[0]-jt[0])/ge,xe=hn(jt,ce,Pe,Gt,e),he=xe.groundAtS(.42),be=I+2.45,Ne=xe.placeOnFacade(.42,(be+he-.1)*.5,.1);Ne.add(new H(new te(.045,.045,be-(he-.1),8),n.c12GutterMetal)),pe.add(Ne);const Ut=.62,Jt=xe.groundAtS(Ut),Qt=xe.placeOnFacade(Ut,Jt,.03);y(Qt,1.32,.2,.16,n.c12DoorStone,0,2.18,.05,!0),y(Qt,1.04,2.12,.08,n.belfryDark,0,1.02,.03),y(Qt,.96,2.04,.05,n.c12DarkTimber,0,1,.045),pe.add(Qt);const Se=xe.groundAtS(.77),De=xe.placeOnFacade(.77,Se+1.35,.03);y(De,.4,.9,.08,n.c12DoorStone,0,0,.02),y(De,.26,.78,.08,n.belfryDark,0,0,.035),pe.add(De);const Nt=xe.placeOnFacade(Ut,ie,.03);y(Nt,1.12,.16,.14,n.c12DoorStone,0,.9,.05,!0),y(Nt,1.12,.14,.18,n.c12DoorStone,0,-.88,.06,!0),y(Nt,.88,1.66,.07,n.belfryDark,0,0,.025),y(Nt,.78,1.56,.04,n.darkGlass,0,0,.04),y(Nt,.92,.03,.03,n.iron,0,-.45,.1),pe.add(Nt);const A=xe.placeOnFacade(Ut,At-.1,.03);y(A,1.32,.18,.15,n.c12DoorStone,0,1.08,.05,!0),y(A,1.1,2.04,.07,n.belfryDark,0,0,.025),y(A,1,1.94,.04,n.c12DarkTimber,0,0,.042),y(A,1.32,.11,.4,n.c12DoorStone,0,-1.04,.2,!0),y(A,1.26,.036,.036,n.iron,0,-.06,.36),y(A,1.26,.03,.03,n.iron,0,-.92,.36);for(let B=0;B<9;B++){const ct=(B/8-.5)*1.18;y(A,.022,.94,.022,n.iron,ct,-.52,.36)}for(const B of[-.61,.61])y(A,.03,.036,.36,n.iron,B,-.06,.18);pe.add(A);const X=xe.placeOnFacade(.56,I+1.25,.03);y(X,.78,.14,.12,n.c12DoorStone,0,.55,.04),y(X,.6,.98,.07,n.belfryDark,0,0,.03),pe.add(X);const j=xe.placeOnFacade(.96,xe.groundAtS(.96)+3.45,.04);l.push(Al(j,0,1,.58,0,0,n)),pe.add(j);const rt=r.get(`${f.id}_e2`);if(rt){const B=f.exterior[2],ct=f.exterior[3],yt=Math.hypot(ct[0]-B[0],ct[1]-B[1]),_t=hn(B,ct,(ct[1]-B[1])/yt,-(ct[0]-B[0])/yt,e),xt=_t.placeOnFacade(.75,_t.groundAtS(.75)+3.85,.04);l.push(Al(xt,0,-1,.56,0,0,n)),rt.decGroup.add(xt)}if(h){const B=h.exterior[5],ct=h.exterior[0],yt=Math.hypot(ct[0]-B[0],ct[1]-B[1]),_t=(ct[0]-B[0])/yt,xt=(ct[1]-B[1])/yt,Ot=-xt,Pt=_t;let Dt=1/0,Wt=-1/0,le=1/0,de=-1/0;for(const[$t,Re]of h.exterior){const _e=$t*_t+Re*xt,Te=$t*Ot+Re*Pt;_e<Dt&&(Dt=_e),_e>Wt&&(Wt=_e),Te<le&&(le=Te),Te>de&&(de=Te)}const me={cx:(Dt+Wt)*.5*_t+(le+de)*.5*Ot,cz:(Dt+Wt)*.5*xt+(le+de)*.5*Pt,ux:_t,uz:xt,vx:Ot,vz:Pt,lenU:Wt-Dt,lenV:de-le};xi(i,me,k,.62,lt,$,n,-1,!1);const se=r.get(`${h.id}_e1`);if(se){const $t=h.exterior[1],Re=h.exterior[2],_e=Math.hypot(Re[0]-$t[0],Re[1]-$t[1]),Te=hn($t,Re,(Re[1]-$t[1])/_e,-(Re[0]-$t[0])/_e,e);for(const Ye of[.28,.72]){const Ue=Te.groundAtS(Ye),ke=Te.placeOnFacade(Ye,Ue+3.05,.03);y(ke,1.06,.16,.12,n.c12DoorStone,0,1,.04),y(ke,.94,1.85,.07,n.belfryDark,0,0,.03),y(ke,.88,1.78,.05,n.c12DarkTimber,0,0,.045),se.decGroup.add(ke);const on=Te.placeOnFacade(Ye,Ue+.9,.03);y(on,.94,1.45,.07,n.belfryDark,0,0,.03),se.decGroup.add(on)}const He=Te.placeOnFacade(.5,k+.85,.03);y(He,.28,.72,.07,n.belfryDark,0,0,.03),se.decGroup.add(He);const Oe=Te.placeOnFacade(.5,Te.groundAtS(.5)+.65,.35);y(Oe,_e*.82,.04,.04,n.iron,0,.5,0),y(Oe,_e*.82,.035,.035,n.iron,0,-.35,0);for(let Ye=0;Ye<19;Ye++){const Ue=(Ye/18-.5)*(_e*.8);y(Oe,.022,.88,.022,n.iron,Ue,.08,0)}se.decGroup.add(Oe)}}if(c){const B=new ln;c.exterior.forEach(([xt,Ot],Pt)=>{Pt===0?B.moveTo(xt,-Ot):B.lineTo(xt,-Ot)}),B.closePath();const ct=new $n(B);ct.rotateX(-Math.PI/2);const yt=new H(ct,n.c12DoorStone);yt.position.y=G+.02,yt.receiveShadow=!0,i.add(yt);const _t=r.get(`${c.id}_e0`);if(_t){const xt=c.exterior[0],Ot=c.exterior[1],Pt=Math.hypot(Ot[0]-xt[0],Ot[1]-xt[1]),Wt=hn(xt,Ot,(Ot[1]-xt[1])/Pt,-(Ot[0]-xt[0])/Pt,e).placeOnFacade(.5,G+.56,.08);y(Wt,Pt-.14,.04,.04,n.iron,0,.52,0),y(Wt,Pt-.14,.035,.035,n.iron,0,-.46,0);const le=15;for(let de=0;de<le;de++){const me=(de/(le-1)-.5)*(Pt-.24);y(Wt,.024,1.06,.024,n.iron,me,.02,0)}_t.decGroup.add(Wt)}}return u&&ns(i,u.exterior,V,lt,3.2),{walls:r,mainFacade:a,buildingMaxY:Math.max(d,I+3.4),lanternRefs:l,customFocus:{x:30.8,z:-18.5,lookX:24,lookZ:-30.5,pitch:.26},customStyleLabel:"Arquitectura real modelada en 3D (fachada ocre, esquinales rojo/blanco, galería y buhardillas)"}}function ig(i,t,e,n,o,s,r){const[a,l]=t,[d,u]=e,h=d-a,c=u-l,f=Math.hypot(h,c);if(f<3.8||s<1)return;const g=c/f,x=-h/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.8)/4.2)));for(let S=1;S<Math.min(s,3);S++){const M=n+S*2.95+.5;if(!(M+.95>o))for(let v=0;v<m;v++){const C=(v+1)/(m+1),b=new fe;b.position.set(a+h*C+g*.03,M,l+c*C+x*.03),b.rotation.y=p,y(b,1,1.32,.08,r.c13CutStone,0,0,.02),y(b,.74,1.08,.05,r.c13WoodFrame,0,0,.055),y(b,.58,.92,.04,r.darkGlass,0,0,.072),i.add(b)}}}function og(i,t,e,n){const o=new fe;y(o,.06,.34,.05,n.iron,0,-.05,.03),y(o,.04,.04,e,n.iron,t*.04,.08,e*.5);const s=new H(new ue(.028,.32,.028),n.iron);s.position.set(t*.03,-.05,e*.36),s.rotation.x=.76,o.add(s);const r=t*.04,a=e-.04,l=new H(new si(.07,.012,6,12),n.iron);l.rotation.y=Math.PI/2,l.position.set(r,-.01,e*.24),o.add(l);const d=new H(new en(.19,.16,4),n.iron);d.rotation.y=Math.PI/4,d.position.set(r,.02,a),o.add(d);const u=new Mt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),h=new H(new te(.11,.08,.26,4),u);h.rotation.y=Math.PI/4,h.position.set(r,-.15,a),o.add(h);const c=new H(new te(.085,.04,.06,4),n.iron);c.rotation.y=Math.PI/4,c.position.set(r,-.3,a),o.add(c);const f=new ri(16758880,0,20,1.65);return f.position.set(r,-.22,a+.2),o.add(f),i.add(o),{glassMat:u,light:f}}function sg(i,t,e,n,o){y(i,.16,.1,.56,o,t,e+.1,n,!0),y(i,.15,.1,.4,o,t,e,n-.08,!0),y(i,.14,.09,.24,o,t,e-.09,n-.16,!0)}function Cl(i,t,e,n,o,s,r){y(i,t,.12,e,r.c13CutStone,0,-.06,e*.5+.02,!0,!0);for(let g=0;g<s;g++){const x=s===2?g===0?-t*.31:t*.31:(g-1)*(t*.33);sg(i,x,-.26,e*.48,r.c13CutStone)}const a=o*.5;y(i,n+.22,.14,.12,r.c13CutStone,0,o+.06,.04,!0),y(i,n+.08,o+.04,.06,r.belfryDark,0,a,.025),y(i,.06,o,.07,r.c13WoodFrame,-n*.5+.03,a,.04),y(i,.06,o,.07,r.c13WoodFrame,n*.5-.03,a,.04);const l=o*.88,d=r.c13RolledShutter.clone();d.map=r.c13RolledShutter.map.clone(),d.map.repeat.set(1,1.8),d.map.needsUpdate=!0,y(i,n-.1,l,.05,d,0,o-l*.5,.045),y(i,n-.1,o-l+.04,.04,r.darkGlass,0,(o-l)*.5,.042);const u=.96,h=e-.02,c=t-.06;y(i,c,.034,.034,r.iron,0,u,h),y(i,c,.024,.024,r.iron,0,u-.16,h),y(i,c,.026,.026,r.iron,0,.19,h),y(i,c,.028,.028,r.iron,0,.04,h);const f=Math.max(9,Math.round(c*6.5));for(let g=0;g<f;g++){const x=(g/(f-1)-.5)*(c-.06);if(y(i,.018,u-.04,.018,r.iron,x,u*.5,h),g<f-1&&g%2===0){const p=x+(c-.06)/((f-1)*2),m=new H(new si(.052,.008,5,10),r.iron);m.position.set(p,.115,h),i.add(m)}}for(const g of[-c*.5+.01,c*.5-.01]){y(i,.026,.032,e-.04,r.iron,g,u,e*.5+.01),y(i,.022,.024,e-.04,r.iron,g,.19,e*.5+.01);for(let x=0;x<4;x++){const p=.14+x/3*(e-.2);y(i,.018,u-.04,.018,r.iron,g,u*.5,p)}}}function kr(i,t,e,n,o){if(y(i,t+.18,.12,.16,o.c13CutStone,0,-e*.5-.05,.06,!0),y(i,t+.18,.13,.11,o.c13CutStone,0,e*.5+.06,.035,!0),y(i,t,e,.06,o.belfryDark,0,0,.022),y(i,t-.04,.06,.06,o.c13WoodFrame,0,e*.5-.03,.045),y(i,t-.04,.06,.06,o.c13WoodFrame,0,-e*.5+.03,.045),y(i,.06,e-.06,.06,o.c13WoodFrame,-t*.5+.03,0,.045),y(i,.06,e-.06,.06,o.c13WoodFrame,t*.5-.03,0,.045),y(i,t-.14,e-.12,.03,o.darkGlass,0,0,.04),y(i,.04,e-.12,.045,o.c13WoodFrame,0,0,.056),y(i,t-.14,.036,.045,o.c13WoodFrame,0,-e*.08,.056),n>0){const s=e*n,r=o.c13RolledShutter.clone();r.map=o.c13RolledShutter.map.clone(),r.map.repeat.set(1,Math.max(.6,n*1.6)),r.map.needsUpdate=!0,y(i,t-.08,s,.045,r,0,e*.5-s*.5,.064)}}function rg(i,t,e,n,o,s){const a=t.lenU*.5+.58,l=t.lenV*.5+.58,d=Math.max(1.2,a-l),u=(Ct,Tt,It)=>[t.cx+Ct*t.ux+Tt*t.vx,It,t.cz+Ct*t.uz+Tt*t.vz],h=u(-d,0,e+n),c=u(+d,0,e+n),f=u(-a,+l,e-.14),g=u(-a,-l,e-.14),x=u(+a,+l,e-.14),p=u(+a,-l,e-.14),m=Math.hypot(l,n+.14),S=a*2/3,M=d*2/3,v=l*2/3,C=m/2.4,b=(S-M)*.5,E=new qe,P=new Float32Array([...g,...f,...h,...x,...p,...c,...f,...x,...c,...f,...c,...h,...p,...g,...h,...p,...h,...c]),w=new Float32Array([0,0,v,0,v*.5,C,0,0,v,0,v*.5,C,0,0,S,0,b+M,C,0,0,b+M,C,b,C,0,0,S,0,b+M,C,0,0,b+M,C,b,C]);E.setAttribute("position",new Le(P,3)),E.setAttribute("uv",new Le(w,2)),E.computeVertexNormals();const _=o.clone();_.side=nn;const T=new H(E,_);T.castShadow=!0,T.receiveShadow=!0,i.add(T);const I=(Ct,Tt,It,dt=s.iron)=>{const K=new Z(...Ct),D=new Z(...Tt),ht=new Z().subVectors(D,K),nt=new H(new te(It,It,ht.length()+.08,6),dt);nt.position.copy(K).add(D).multiplyScalar(.5),nt.quaternion.setFromUnitVectors(new Z(0,1,0),ht.normalize()),i.add(nt)};I(h,c,.11,s.darkTimber),I(h,g,.075,s.darkTimber),I(h,f,.075,s.darkTimber),I(c,p,.075,s.darkTimber),I(c,x,.075,s.darkTimber),I(g,f,.06,s.iron),I(f,x,.055,s.iron);const U=new fe;U.position.set(t.cx,e-.11,t.cz),U.rotation.y=Math.atan2(-t.uz,t.ux),y(U,t.lenU+.58*1.9,.12,t.lenV+.58*1.9,s.darkTimber,0,0,0,!1,!0),i.add(U);const F=-a+1.45,W=u(F,.05,e+.56),k=new fe;k.position.set(W[0],W[1],W[2]),k.rotation.y=Math.atan2(-t.ux,-t.uz);const N=1.72,G=1.24,q=1.9;y(k,N,G,q,s.c13DormerPlaster,0,G*.5,-q*.35,!0,!0);const V=q*.15;y(k,1.02,.86,.06,s.c13WoodFrame,0,G*.52,V+.01),y(k,.82,.68,.04,s.darkGlass,0,G*.52,V+.032),y(k,.035,.68,.05,s.c13WoodFrame,0,G*.52,V+.048),y(k,1.12,.09,.12,s.c13CutStone,0,G*.52-.45,V+.04);const z=N*.5+.24,$=.52;for(const Ct of[-1,1]){const Tt=Math.hypot(z,$),It=new H(new ue(Tt,.09,q+.42),_);It.position.set(Ct*z*.5,G+$*.5,-q*.32),It.rotation.z=-Ct*Math.atan2($,z),It.castShadow=!0,k.add(It)}const lt=new ln;lt.moveTo(-N*.5,0),lt.lineTo(N*.5,0),lt.lineTo(0,$-.04),lt.closePath();const Y=new H(new $n(lt),s.c13DormerPlaster);Y.position.set(0,G,V+.01),k.add(Y),i.add(k);const it=u(-d+.6,-2.55,e+1.35),tt=new H(new te(.11,.13,.9,8),s.iron);tt.position.set(it[0],it[1],it[2]),tt.castShadow=!0,i.add(tt);const at=u(.6,-l+1.2,e+2.65),wt=new H(new te(.02,.025,2.2,6),s.iron);wt.position.set(at[0],at[1],at[2]),i.add(wt);for(const[Ct,Tt]of[[.75,.9],[.45,.6]]){const It=new H(new ue(Tt,.022,.022),s.iron);It.position.set(at[0],at[1]+Ct,at[2]),i.add(It)}}function ag(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let d=-1/0;const u=t.parts.find(Gt=>Gt.id.endsWith("_part1")),h=t.parts.find(Gt=>Gt.id.endsWith("_part2")),c=t.parts.find(Gt=>Gt.id.endsWith("_part3")),f=t.parts.find(Gt=>Gt.id.endsWith("_part4")),g=new Set([u,h,f].filter(Boolean));for(const Gt of t.parts)Gt.exterior&&Gt.exterior.length>=3&&Qn(s,t.id,Gt);const x=u.exterior[3],p=h.exterior[4],m=p[0]-x[0],S=p[1]-x[1],M=Math.hypot(m,S),v=S/M,C=-m/M,b=x[0],E=x[1],P=m/M,w=S/M,_=(Gt,xe,he)=>[b+Gt*P+xe*v,he,E+Gt*w+xe*C],T=e(x[0],x[1]),I=e(p[0],p[1]),U=(T+I)*.5,F=Math.max(I,T)+7.6;d=F+3.2;const k=Math.min(...[...g].flatMap(Gt=>Gt.exterior.map(([xe,he])=>e(xe,he))))-3.6,N=19.45,G=22.35,q=-1.6,V=5.95,z=-9.6,$=Gt=>Gt>=q?G-(Gt-q)/(V-q)*(G-N):G-(q-Gt)/(q-z)*(G-N),lt=new Mt({map:n.c13Limestone.map,bumpMap:n.c13Limestone.bumpMap,bumpScale:.12,roughness:.9,metalness:.02}),Y=new Mt({map:n.c13SidePlaster.map,bumpMap:n.c13SidePlaster.bumpMap,bumpScale:.04,roughness:.92,metalness:.01}),it=new Mt({map:n.c13AshlarStair.map,bumpMap:n.c13AshlarStair.bumpMap,bumpScale:.11,roughness:.88,metalness:.02}),tt=new Mt({map:n.c13BarnPlaster.map,bumpMap:n.c13BarnPlaster.bumpMap,bumpScale:.07,roughness:.93,metalness:.01}),at=Yn(n.c13WarmRoof,1,1),wt=(Gt,xe,he,be,Ne,Ut,Jt,Qt,Se=!1)=>{const De=Math.hypot(be[0]-he[0],be[1]-he[1]),Nt=(be[1]-he[1])/De,A=-(be[0]-he[0])/De,X=(he[0]+be[0])*.5,j=(he[1]+be[1])*.5,rt=e(X,j),B=cn(he,be,Ne,Ut,Qt,!1),ct=new H(B,Jt);ct.castShadow=!0,ct.receiveShadow=!0,ct.userData={buildingId:t.id,wallKey:Gt,isMainFacade:Se},i.add(ct),o.push(ct);const yt=cn(he,be,rt-.15,Ut,Qt,!0),_t=new H(yt,new Mt({visible:!1}));_t.position.set(Nt*.04,0,A*.04),_t.visible=!1,_t.userData={buildingId:t.id,wallKey:Gt,isPhotoOverlay:!0},i.add(_t);const xt=new fe;xt.userData={buildingId:t.id,wallKey:Gt,isFacadeDetail:!0,isMainDetail:Se},i.add(xt);const Ot={wallKey:Gt,label:xe,mesh:ct,overlayMesh:_t,decGroup:xt,width:De,height:Ut-(rt-.15),midX:X,midZ:j,midGroundY:rt,nx:Nt,nz:A,hasPhoto:!1,photoDataUrl:null};return r.set(Gt,Ot),Ot};a=wt("main_front_nne",`Fachada principal (Norte) · ${M.toFixed(1).replace(".",",")} m`,x,p,k,F,lt,3.6,!0);const Ct=new Map([[u,new Set([3,4,5])],[f,new Set([1,2,3,4])],[h,new Set([2,3,4])]]);for(const Gt of[u,f,h]){const xe=Gt.exterior,he=Ct.get(Gt);for(let be=0;be<xe.length;be++){if(he.has(be))continue;const Ne=xe[be],Ut=xe[(be+1)%xe.length],Jt=Math.hypot(Ut[0]-Ne[0],Ut[1]-Ne[1]);if(Jt<.05)continue;const Qt=(Ut[1]-Ne[1])/Jt,Se=-(Ut[0]-Ne[0])/Jt,De=Gt===u&&(be===1||be===2),Nt=wt(`${Gt.id}_e${be}`,De?`Fachada lateral Oeste · ${Jt.toFixed(1).replace(".",",")} m`:Xn(Qt,Se,Jt),Ne,Ut,k,F,De?Y:lt,De?4.4:3.6,!1);if(De){const A=hn(Ne,Ut,Qt,Se,e),X=(e(Ne[0],Ne[1])+e(Ut[0],Ut[1]))*.5,j=A.placeOnFacade(.5,X+.15,.025);y(j,Jt+.04,1.3,.04,n.c13PlinthGrey,0,0,0),Nt.decGroup.add(j);const rt=Math.max(4,Math.round(Jt/.85));for(let B=0;B<rt;B++){const ct=(B+.5)/rt,yt=A.placeOnFacade(ct,F-.34,.18);y(yt,.16,.22,.38,n.c13CutStone,0,.06,0,!0),y(yt,.14,.16,.22,n.c13CutStone,0,-.09,-.08,!0),Nt.decGroup.add(yt)}if(be===2){const ct=A.groundAtS(.42);for(const Pt of[ct+2.05,ct+5.15]){const Dt=A.placeOnFacade(.42,Pt,.02);y(Dt,.92,1.38,.08,n.c13CutStone,0,0,.02),y(Dt,.72,1.18,.06,n.belfryDark,0,0,.04),y(Dt,.62,1.06,.04,n.darkGlass,0,0,.056),Nt.decGroup.add(Dt)}const yt=A.groundAtS(.06),_t=A.placeOnFacade(.06,yt+3.95,.04);l.push(og(_t,0,.62,n)),Nt.decGroup.add(_t);const xt=A.placeOnFacade(.09,yt+2.05,.03);y(xt,.34,.44,.14,n.c13MeterBox,0,0,.06,!0),Nt.decGroup.add(xt);const Ot=A.placeOnFacade(.06,yt+3.6,.04);Ot.add(new H(new te(.025,.025,7.6,6),n.iron)),Nt.decGroup.add(Ot)}}else if(Jt>=4){const A=(e(Ne[0],Ne[1])+e(Ut[0],Ut[1]))*.5;ig(Nt.decGroup,Ne,Ut,A,F,3,n)}}}const Tt=a.decGroup,It=hn(x,p,v,C,e),dt=U+3.68,K=U+1.3,D=It.placeOnFacade(.5,dt,.04);y(D,M+.12,.24,.09,n.c13CutStone,0,0,0,!0),Tt.add(D);const ht=It.placeOnFacade(.5,F-.16,.06);y(ht,M+.18,.22,.13,n.c13CutStone,0,0,0,!0),Tt.add(ht);const nt=dt+.28,gt=It.placeOnFacade(.19,nt,.01);Cl(gt,1.48,.58,1.02,2.24,2,n),Tt.add(gt);const Et=It.placeOnFacade(.49,nt+1.47,.01);kr(Et,1.04,1.54,.18,n),Tt.add(Et);const Ht=It.placeOnFacade(.78,nt,.01);Cl(Ht,2.08,.64,1.3,2.26,3,n),Tt.add(Ht);const Lt=It.placeOnFacade(.19,K+1.05,.01);kr(Lt,.84,2.1,0,n),Tt.add(Lt);const L=It.placeOnFacade(.49,K,.01);y(L,1.24,.16,.12,n.c13CutStone,0,2.22,.04,!0),y(L,1.08,2.18,.06,n.belfryDark,0,1.09,.025),y(L,.98,1.98,.045,n.c13EntranceDoor,0,.99,.045),y(L,.025,1.94,.02,n.belfryDark,0,.99,.068),y(L,.04,.14,.04,n.iron,-.34,.98,.082),y(L,.98,.22,.035,n.darkGlass,0,2.02,.045),y(L,1.18,.1,.24,n.c13CutStone,0,.02,.1,!0),Tt.add(L);const R=It.placeOnFacade(.78,K+.84,.01);kr(R,1.12,1.58,.4,n),Tt.add(R);const et=It.placeOnFacade(.91,T+1.05,.02);y(et,.42,.42,.06,n.c13CutStone,0,0,.01),y(et,.34,.34,.04,n.c13MeterBox,0,0,.035),Tt.add(et);const mt=new fe,vt=1.38,ft=Math.min(T,I)-.55,Xt=(.08-.5)*M,zt=(.34-.5)*M,Bt=(.56-.5)*M,ie=(.76-.5)*M,At=K+.56,kt=K-.88,qt=new ln;qt.moveTo(Xt,ft),qt.lineTo(ie,ft),qt.lineTo(ie,kt),qt.lineTo(Bt,At),qt.lineTo(zt,At),qt.lineTo(Xt,kt+.14),qt.closePath();const ee=new An(qt,{depth:.28,bevelEnabled:!1}),Ft=ee.attributes.position,ot=ee.attributes.uv;for(let Gt=0;Gt<Ft.count;Gt++)ot.setXY(Gt,Ft.getX(Gt)/3,Ft.getY(Gt)/2.2);ot.needsUpdate=!0;const Rt=new H(ee,it);Rt.position.z=vt-.28,Rt.castShadow=!0,Rt.receiveShadow=!0,mt.add(Rt);const bt=(Gt,xe,he,be)=>{const Ne=he-Gt,Ut=be-xe,Jt=Math.hypot(Ne,Ut),Qt=new H(new ue(Jt+.08,.11,.34),n.c13CutStone);Qt.position.set((Gt+he)*.5,(xe+be)*.5+.04,vt-.14),Qt.rotation.z=Math.atan2(Ut,Ne),Qt.castShadow=!0,Qt.receiveShadow=!0,mt.add(Qt)};bt(Xt,kt+.14,zt,At),bt(zt,At,Bt,At),bt(Bt,At,ie,kt);const O=Bt-zt;y(mt,O+.04,K-ft,vt-.26,it,(zt+Bt)*.5,(K+ft)*.5,(vt-.26)*.5,!0,!0),y(mt,O+.06,.09,vt-.24,n.c13CutStone,(zt+Bt)*.5,K-.02,(vt-.24)*.5,!1,!0);const ut=7,J=(ie-Bt)/ut,Q=(K-T)/ut;for(let Gt=0;Gt<ut;Gt++){const xe=Bt+(Gt+.5)*J,he=K-(Gt+1)*Q;y(mt,J+.04,he-ft,vt-.26,n.c13CutStone,xe,(he+ft)*.5,(vt-.26)*.5,!0,!0)}const st=6,pt=(zt-Xt)/st,St=(K-I)/st;for(let Gt=0;Gt<st;Gt++){const xe=zt-(Gt+.5)*pt,he=K-(Gt+1)*St;y(mt,pt+.04,he-ft,vt-.26,n.c13CutStone,xe,(he+ft)*.5,(vt-.26)*.5,!0,!0)}y(mt,.38,kt+.16-ft,.38,n.c13CutStone,ie+.04,(kt+.16+ft)*.5,vt-.16,!0,!0),y(mt,.44,.09,.44,n.c13CutStone,ie+.04,kt+.2,vt-.16,!0);const Zt=It.placeOnFacade(.5,0,0);Zt.add(mt),Tt.add(Zt);const Yt=-v,Vt=-C,ae=-P,Me=-w,ne=[...g].flatMap(Gt=>Gt.exterior);let pe=1/0,jt=-1/0,ce=1/0,ge=-1/0;for(const[Gt,xe]of ne){const he=Gt*Yt+xe*Vt,be=Gt*ae+xe*Me;he<pe&&(pe=he),he>jt&&(jt=he),be<ce&&(ce=be),be>ge&&(ge=be)}const Pe={cx:(pe+jt)*.5*Yt+(ce+ge)*.5*ae,cz:(pe+jt)*.5*Vt+(ce+ge)*.5*Me,ux:Yt,uz:Vt,vx:ae,vz:Me,lenU:jt-pe,lenV:ge-ce};if(rg(i,Pe,F,2.55,at,n),c){const Gt=c.exterior,he=Math.min(...Gt.map(([Ce,Xe])=>e(Ce,Xe)))-3.6;for(let Ce=0;Ce<Gt.length;Ce++){if(Ce===1)continue;const Xe=Gt[Ce],Ke=Gt[(Ce+1)%Gt.length],an=Math.hypot(Ke[0]-Xe[0],Ke[1]-Xe[1]);if(an<.05)continue;const dn=(Ke[1]-Xe[1])/an,fn=-(Ke[0]-Xe[0])/an;if(Ce===2){const pn=$(0);wt(`${c.id}_e2`,Xn(dn,fn,an),Xe,Ke,he,pn,lt,3.6);continue}if(Ce===3){const pn=$(5.32),_n=hn(Xe,Ke,dn,fn,e),kn=_n.groundAtS(.5),vn=18.02,we=wt(`${c.id}_e3`,`Pajar / cobertizo (Oeste) · ${an.toFixed(1).replace(".",",")} m`,Xe,Ke,vn,pn,tt,4),oe=1.35,Ee=[Xe[0]-dn*oe,Xe[1]-fn*oe],Ie=[Ke[0]-dn*oe,Ke[1]-fn*oe],Ae=cn(Ee,Ie,he,vn+.05,3.5,!1),yn=new H(Ae,lt);yn.receiveShadow=!0,yn.castShadow=!0,i.add(yn);for(const[T0,E0]of[[Xe,Ee],[Ie,Ke]]){const A0=cn(T0,E0,he,vn+.05,3.5,!1),nr=new H(A0,it);nr.material=it.clone(),nr.material.side=nn,i.add(nr)}const wn=_n.placeOnFacade(.5,vn,-.45);y(wn,an+.14,.24,1.55,n.darkTimber,0,-.1,0,!0,!0),y(wn,an+.18,.09,.36,at,0,.05,.62,!0),we.decGroup.add(wn);const Pn=_n.placeOnFacade(.76,vn+1.5,.02);y(Pn,2.55,3.1,.06,lt,0,0,0),we.decGroup.add(Pn);const Nn=_n.placeOnFacade(.31,vn+.88,.03);y(Nn,.88,1.76,.08,n.belfryDark,0,0,.01),y(Nn,.78,1.66,.05,n.c13BarnWood,0,0,.045,!0),y(Nn,.96,.14,.12,n.darkTimber,0,.92,.04),we.decGroup.add(Nn);const bn=_n.placeOnFacade(.72,vn+1.08,.05);y(bn,1.88,2.18,.09,n.belfryDark,0,0,.01),y(bn,.9,2.08,.05,n.c13BarnWood,-.45,0,.045);const qn=new fe;qn.position.set(.92,0,.08),qn.rotation.y=-.28,y(qn,.84,2.06,.055,n.c13GreenShutter,.42,0,0,!0),y(qn,.84,.08,.07,n.c13WoodFrame,.42,.72,.01),y(qn,.84,.08,.07,n.c13WoodFrame,.42,-.72,.01),bn.add(qn),y(bn,2.04,.16,.14,n.darkTimber,0,1.15,.04),we.decGroup.add(bn);const Uo=new Mt({color:13617332,roughness:.72}),Qs=_n.placeOnFacade(.22,kn+1.55,-oe+.04);y(Qs,.76,.84,.06,n.c13CutStone,0,0,.01),y(Qs,.56,.64,.04,Uo,0,0,.04),we.decGroup.add(Qs);const is=_n.placeOnFacade(.68,kn+1.05,-oe+.04);y(is,1.12,2.08,.07,n.c13BarnWood,0,0,.03),y(is,.58,.68,.06,n.c13CutStone,-.98,.42,.02),y(is,.42,.52,.05,Uo,-.98,.42,.045),we.decGroup.add(is);const sc=_n.placeOnFacade(.06,(vn+he)*.5,-.25);y(sc,.62,vn-he,.72,lt,0,0,0,!0,!0),we.decGroup.add(sc);const tr=[_(10.66,5.32,pn-.05),_(10.93,0,pn-.05),_(10.93,0,$(0)+.04)],os=new qe;os.setAttribute("position",new Le(new Float32Array([...tr[0],...tr[1],...tr[2]]),3)),os.setAttribute("uv",new Le(new Float32Array([0,0,1.8,0,1.8,.9]),2)),os.computeVertexNormals();const rc=lt.clone();rc.side=nn;const er=new H(os,rc);er.castShadow=!0,er.receiveShadow=!0,i.add(er);continue}const Hn=wt(`${c.id}_e${Ce}`,Xn(dn,fn,an),Xe,Ke,he,N,lt,3.6);if(Ce===4){const pn=hn(Xe,Ke,dn,fn,e),_n=N,kn=N-1.25,vn=pn.placeOnFacade(.5,(_n+kn)*.5,.025);y(vn,an+.04,_n-kn,.04,tt,0,0,0),Hn.decGroup.add(vn);for(const we of[.34,.68]){const oe=pn.groundAtS(we),Ee=pn.placeOnFacade(we,oe+1.55,.03);y(Ee,.96,.96,.08,n.c13CutStone,0,0,.01),y(Ee,.72,.72,.06,n.belfryDark,0,0,.04),Hn.decGroup.add(Ee)}}}const be=new qe,Ne=new Float32Array([..._(22.92,5.84,N),..._(23.07,-9.28,N),..._(23,q,G)]);be.setAttribute("position",new Le(Ne,3)),be.setAttribute("uv",new Le(new Float32Array([0,0,4.2,0,2.1,1]),2)),be.computeVertexNormals();const Ut=lt.clone();Ut.side=nn,i.add(new H(be,Ut));const Jt=new qe,Qt=new Float32Array([..._(9.43,0,N),..._(9.71,-9.41,N),..._(9.6,q,G)]);Jt.setAttribute("position",new Le(Qt,3)),Jt.setAttribute("uv",new Le(new Float32Array([0,0,2.6,0,1.3,1]),2)),Jt.computeVertexNormals(),i.add(new H(Jt,Ut));const Se=(Ce,Xe,Ke,an,dn,fn)=>{const Hn=_(Ce,Ke,dn),pn=_(Xe,Ke,dn),_n=_(Xe,an,fn),kn=_(Ce,an,fn),vn=new qe;vn.setAttribute("position",new Le(new Float32Array([...Hn,...pn,..._n,...Hn,..._n,...kn]),3));const we=Math.abs(Xe-Ce)/3,oe=Math.hypot(an-Ke,fn-dn)/2.4;vn.setAttribute("uv",new Le(new Float32Array([0,0,we,0,we,oe,0,0,we,oe,0,oe]),2)),vn.computeVertexNormals();const Ee=at.clone();Ee.side=nn;const Ie=new H(vn,Ee);Ie.castShadow=!0,Ie.receiveShadow=!0,i.add(Ie)};Se(10.45,23.45,V+.25,q,N-.14,G),Se(10.45,23.45,q,z-.2,G,N-.14),Se(9.35,10.65,.25,q,$(.25),G),Se(9.35,10.65,q,z-.2,G,N-.14);const De=new Z(..._(9.35,q,G+.05)),Nt=new Z(..._(23.45,q,G+.05)),A=new Z().subVectors(Nt,De),X=new H(new te(.11,.11,A.length(),6),n.darkTimber);X.position.copy(De).add(Nt).multiplyScalar(.5),X.quaternion.setFromUnitVectors(new Z(0,1,0),A.normalize()),i.add(X);const j=1.25,rt=10.66,B=9.46,ct=5.26,yt=5.32,_t=18,xt=e(..._(ct,yt,0).filter((Ce,Xe)=>Xe!==1)),Ot=Math.min(xt,e(..._(rt,yt,0).filter((Ce,Xe)=>Xe!==1)))-.6,Pt=new fe,Dt=_(ct,yt,0);Pt.position.set(Dt[0],0,Dt[2]),Pt.rotation.y=Math.atan2(-w,P);const Wt=rt-ct,le=rt-B,de=B-ct,me=new ln;me.moveTo(0,Ot),me.lineTo(Wt,Ot),me.lineTo(Wt,_t),me.lineTo(de,_t),me.lineTo(0,xt+.14),me.closePath();const se=new An(me,{depth:j,bevelEnabled:!1}),$t=se.attributes.position,Re=se.attributes.uv;for(let Ce=0;Ce<$t.count;Ce++)Re.setXY(Ce,$t.getX(Ce)/3.8,$t.getY(Ce)/3.4);Re.needsUpdate=!0;const _e=new H(se,tt);_e.castShadow=!0,_e.receiveShadow=!0,Pt.add(_e);const Te=14,He=de/Te,Oe=(_t-xt)/Te;for(let Ce=0;Ce<Te;Ce++){const Xe=xt+(Ce+1)*Oe;y(Pt,He+.04,.11,j-.04,n.c13CutStone,(Ce+.5)*He,Xe-.02,j*.5,!1,!0)}y(Pt,le+.04,.11,j+.02,n.c13CutStone,de+le*.5,_t-.02,j*.5,!0,!0);const Ye=.96,Ue=.04,ke=(Ce,Xe,Ke,an,dn=.032)=>{const fn=Ke-Ce,Hn=an-Xe,pn=new H(new ue(Math.hypot(fn,Hn)+.04,dn,dn),n.iron);pn.position.set((Ce+Ke)*.5,(Xe+an)*.5,Ue),pn.rotation.z=Math.atan2(Hn,fn),pn.castShadow=!0,Pt.add(pn)};ke(0,xt+.14+Ye,de,_t+Ye,.038),ke(0,xt+.28,de,_t+.14,.026),ke(de,_t+Ye,Wt,_t+Ye,.038),ke(de,_t+.14,Wt,_t+.14,.026);const on=24;for(let Ce=0;Ce<on;Ce++){const Xe=Ce/(on-1)*Wt,Ke=Xe<=de?xt+.14+Xe/de*(_t-xt):_t;y(Pt,.022,Ye,.022,n.iron,Xe,Ke+Ye*.5,Ue)}y(Pt,.28,1.48,.28,n.c13CutStone,-.14,xt+.38,Ue+.12,!0);const sn=j+.04,rn=1.12,ti=sn+rn*.5;y(Pt,.032,.036,rn,n.iron,-.14,xt+.98,ti),y(Pt,.032,.032,rn,n.iron,-.14,xt+.12,ti);for(let Ce=0;Ce<8;Ce++){const Xe=sn+.06+Ce/7*(rn-.12);y(Pt,.02,1.16,.02,n.iron,-.14,xt+.42,Xe)}i.add(Pt)}return{walls:r,mainFacade:a,buildingMaxY:d,lanternRefs:l,customFocus:{x:-11.4,z:28.6,lookX:-5,lookZ:42,pitch:.24},customStyleLabel:"Arquitectura real modelada en 3D (piedra caliza, doble escalinata, balcones, buhardilla y pajar con escalera exterior)"}}function cg(i,t,e,n,o,s,r){const[a,l]=t,[d,u]=e,h=d-a,c=u-l,f=Math.hypot(h,c);if(f<3.6||s<1)return;const g=c/f,x=-h/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/3.8)));for(let S=1;S<Math.min(s,3);S++){const M=n+S*2.95+.65;if(!(M+.95>o))for(let v=0;v<m;v++){const C=(v+1)/(m+1),b=new fe;b.position.set(a+h*C+g*.03,M,l+c*C+x*.03),b.rotation.y=p,y(b,1.02,1.32,.08,r.c14CutStone,0,0,.03),y(b,.78,1.06,.06,r.c14WarmSlats,0,0,.06),i.add(b)}}}function lg(i,t,e,n,o,s){const r=new fe;r.position.set(t,e,n);const a=new H(new te(.48,.72,3.2,14),o);a.position.y=1.1,a.castShadow=!0,a.receiveShadow=!0,r.add(a);const l=new H(new te(.42,.44,.44,12),s);l.position.y=2.86,r.add(l);const d=new H(new te(.56,.5,.14,14),o);d.position.y=2.64,r.add(d);for(let p=0;p<6;p++){const m=p/6*Math.PI*2,S=Math.cos(m)*.47,M=Math.sin(m)*.47;for(const v of[-.42,.42]){const C=new H(new ue(.08,.48,.08),o);C.position.set(S,2.86,M),C.rotation.y=-m,C.rotation.x=v,r.add(C)}}const u=new H(new te(.78,.84,.18,14),o);u.position.y=3.16,u.castShadow=!0,r.add(u);const h=new H(new te(.42,.78,.22,14),o);h.position.y=3.34,h.castShadow=!0,r.add(h);const c=new H(new te(.14,.18,.24,10),o);c.position.y=3.55,r.add(c);const f=new H(new te(.075,.12,.26,10),o);f.position.y=3.78,r.add(f);const g=new H(new en(.13,.36,10),o);g.position.y=4.06,r.add(g);const x=new H(new gn(.08,8,8),o);x.position.y=4.24,r.add(x),i.add(r)}function dg(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let d=-1/0;const u=t.parts.find(Nt=>Nt.id.endsWith("_part1"))||t.parts[0],h=t.parts.find(Nt=>Nt.id.endsWith("_part2")),c=t.parts.find(Nt=>Nt.id.endsWith("_part3")),f=t.parts.find(Nt=>Nt.id.endsWith("_part4")),g=t.parts.find(Nt=>Nt.id.endsWith("_part5")),x=t.parts.find(Nt=>Nt.id.endsWith("_part6")),p=t.parts.find(Nt=>Nt.id.endsWith("_part7")),m=new Set([u,h,c].filter(Boolean));let S=-1,M=-1;for(let Nt=0;Nt<u.exterior.length;Nt++){const A=u.exterior[Nt],X=u.exterior[(Nt+1)%u.exterior.length],j=X[0]-A[0],rt=X[1]-A[1],B=Math.hypot(j,rt);rt/(B||1)<-.7&&B>M&&(M=B,S=Nt)}const v=u.exterior[S],C=u.exterior[(S+1)%u.exterior.length],b=C[0]-v[0],E=C[1]-v[1],P=Math.hypot(b,E),w=E/P,_=-b/P,T=e(C[0],C[1]),I=e(v[0],v[1]),U=Math.max(T,I)+9.15,F=12.15,W=14.95,k=15.58,N=new Mt({map:n.c14Stone.map,bumpMap:n.c14Stone.bumpMap,bumpScale:.14,roughness:.92,metalness:.02}),G=Yn(n.c14DarkRoof,1,1),q=Yn(n.roofs[1],1,1);for(const Nt of t.parts){const A=Nt.exterior;if(!A||A.length<3)continue;const X=A.map(([_t,xt])=>e(_t,xt)),j=Math.min(...X),rt=Math.max(...X),B=Nt===g,ct=B?F:j-3.6;let yt;m.has(Nt)?yt=U:Nt===f||B?yt=W:Nt===x?yt=k:yt=rt+3,yt>d&&(d=yt),B||Qn(s,t.id,Nt);for(let _t=0;_t<A.length;_t++){const xt=A[_t],Ot=A[(_t+1)%A.length],Pt=Math.hypot(Ot[0]-xt[0],Ot[1]-xt[1]);if(Pt<.05||B&&(_t===1||_t===3))continue;const Dt=Nt===u&&_t===S,Wt=`${Nt.id}_e${_t}`,le=(Ot[1]-xt[1])/Pt,de=-(Ot[0]-xt[0])/Pt,me=(xt[0]+Ot[0])*.5,se=(xt[1]+Ot[1])*.5,$t=e(me,se),Re=cn(xt,Ot,ct,yt,3.6,!1),_e=new H(Re,N);_e.castShadow=!0,_e.receiveShadow=!0,_e.userData={buildingId:t.id,wallKey:Wt,isMainFacade:Dt},i.add(_e),o.push(_e);const Te=cn(xt,Ot,B?F:$t-.15,yt,3.6,!0),He=new H(Te,new Mt({visible:!1}));He.position.set(le*.04,0,de*.04),He.visible=!1,He.userData={buildingId:t.id,wallKey:Wt,isPhotoOverlay:!0},i.add(He);const Oe=new fe;if(Oe.userData={buildingId:t.id,wallKey:Wt,isFacadeDetail:!0,isMainDetail:Dt},!Dt&&!B&&Pt>=3.6&&!(Nt===u&&_t===4||Nt===h&&(_t===1||_t===3)||Nt===c&&_t===2||Nt===f&&(_t===0||_t===1||_t===3)||Nt===x&&(_t===2||_t===4||_t===5)||Nt===p&&_t===0)){const ke=(e(xt[0],xt[1])+e(Ot[0],Ot[1]))*.5;cg(Oe,xt,Ot,ke,yt,Math.min(Nt.floors,3),n)}i.add(Oe);const Ye={wallKey:Wt,label:Dt?`Fachada principal (Oeste) · ${Pt.toFixed(1).replace(".",",")} m`:Xn(le,de,Pt),mesh:_e,overlayMesh:He,decGroup:Oe,width:Pt,height:yt-(B?F:$t-.15),midX:me,midZ:se,midGroundY:$t,nx:le,nz:de,hasPhoto:!1,photoDataUrl:null};r.set(Wt,Ye),Dt&&(a=Ye)}}const V=a.decGroup,{placeOnFacade:z,groundAtS:$}=hn(v,C,w,_,e),lt=T-.3,Y=U-.35,it=13,tt=(Y-lt)/it;for(let Nt=0;Nt<it;Nt++){const A=Nt%2===0?.44:.28,X=lt+(Nt+.5)*tt,j=z(.018,X,.035);y(j,A,tt*.86,.08,n.c14CutStone,0,0,0,!0),V.add(j)}const at=Y-lt,wt=z(.015,(lt+Y)*.5,.12),Ct=new H(new te(.044,.044,at,8),n.iron);wt.add(Ct),V.add(wt);const Tt=z(.03,U-3.55,.05);y(Tt,.05,.24,.05,n.iron,0,-.04,.04),y(Tt,.04,.04,.56,n.iron,-.08,.06,.28);const It=new H(new en(.18,.14,4),n.iron);It.rotation.y=Math.PI/4,It.position.set(-.08,0,.52),Tt.add(It);const dt=new Mt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),K=new H(new ue(.16,.2,.16),dt);K.position.set(-.08,-.14,.52),Tt.add(K);const D=new ri(16758880,0,18,1.7);D.position.set(-.08,-.18,.65),Tt.add(D),V.add(Tt),l.push({glassMat:dt,light:D});for(let Nt=0;Nt<18;Nt++){const A=.04+Nt/17*.92,X=z(A,U-.28,.18);y(X,.17,.18,.44,n.c14CutStone,0,.06,.02,!0),y(X,.16,.14,.28,n.c14CutStone,0,-.08,-.05,!0),V.add(X)}const ht=U-4.7,nt=U-1.85,gt=$(.19),Et=z(.19,gt+1.15,.03);y(Et,.22,.62,.08,n.c14CutStone,0,0,.01),y(Et,.12,.5,.09,n.belfryDark,0,0,.02),V.add(Et);const Ht=z(.14,ht,.02);y(Ht,1.06,.22,.16,n.c14CutStone,0,.88,.05,!0),y(Ht,1.04,.12,.2,n.c14CutStone,0,-.84,.07,!0),y(Ht,.88,1.58,.06,n.c14WarmSlats,0,0,.03),V.add(Ht);const Lt=$(.4),L=z(.4,Lt,.03);y(L,1.52,2.24,.08,n.belfryDark,0,1.02,.02),y(L,.32,1.52,.26,n.c14CutStone,-.9,.72,.08,!0),y(L,.32,1.52,.26,n.c14CutStone,.9,.72,.08,!0),y(L,.42,.15,.32,n.c14CutStone,-.9,1.5,.09,!0),y(L,.42,.15,.32,n.c14CutStone,.9,1.5,.09,!0);const R=new ln;R.absarc(0,0,1.06,0,Math.PI,!1),R.lineTo(-.74,0),R.absarc(0,0,.74,Math.PI,0,!0),R.closePath();const et=new An(R,{depth:.26,bevelEnabled:!1,curveSegments:20}),mt=new H(et,n.c14CutStone);mt.position.set(0,1.52,-.05),mt.castShadow=!0,mt.receiveShadow=!0,L.add(mt),y(L,2.26,.18,.3,n.c14CutStone,0,2.66,.1,!0);for(const Nt of[-.9,.9]){y(L,.32,.16,.28,n.c14CutStone,Nt,2.82,.09,!0);const A=new H(new en(.18,.62,4),n.c14CutStone);A.rotation.y=Math.PI/4,A.position.set(Nt,3.2,.09),A.castShadow=!0,L.add(A);const X=new H(new gn(.055,7,7),n.c14CutStone);X.position.set(Nt,3.53,.09),L.add(X)}y(L,.34,.34,.14,n.c14CutStone,0,2.98,.08,!0),V.add(L);const vt=z(.4,ht,.02);y(vt,1.4,.22,.16,n.c14CutStone,0,.92,.05,!0),y(vt,1.4,.14,.22,n.c14CutStone,0,-.88,.07,!0),y(vt,1.22,1.66,.05,n.c01WarmWood,0,0,.025),y(vt,.48,.96,.04,n.darkGlass,-.28,-.26,.042),y(vt,.48,.96,.04,n.darkGlass,.28,-.26,.042),y(vt,.06,1.04,.06,n.c01WarmWood,0,-.26,.05),y(vt,1.2,.56,.065,n.c14SageBlind,0,.5,.06),y(vt,1.22,.032,.032,n.iron,0,-.58,.11),V.add(vt);const ft=z(.4,nt,.02),Xt=1.26,zt=1.2,Bt=.24;y(ft,Xt,Bt,.14,n.c14CutStone,0,zt*.5-Bt*.5,.05,!0),y(ft,Xt,Bt,.16,n.c14CutStone,0,-zt*.5+Bt*.5,.06,!0),y(ft,Bt,zt-Bt*2,.14,n.c14CutStone,-Xt*.5+Bt*.5,0,.05,!0),y(ft,Bt,zt-Bt*2,.14,n.c14CutStone,Xt*.5-Bt*.5,0,.05,!0),y(ft,.78,.72,.04,n.darkGlass,0,0,.03),y(ft,.05,.72,.055,n.c01WarmWood,0,0,.048),y(ft,.78,.05,.055,n.c01WarmWood,0,0,.048),y(ft,.58,.16,.09,n.c14CutStone,0,-.92,.04),V.add(ft);const ie=4,At=.5,kt=.98,qt=(kt-At)/ie*P;for(let Nt=0;Nt<ie;Nt++){const A=At+(Nt+.5)/ie*(kt-At),X=$(A),j=z(A,X,.25);y(j,qt+.06,.62,.46,N,0,.16,0,!0),y(j,qt+.08,.1,.52,n.c14CutStone,0,.5,.02,!0),V.add(j)}const ee=z(.77,ht,.02);y(ee,1.14,.22,.16,n.c14CutStone,0,.88,.05,!0),y(ee,1.12,.12,.2,n.c14CutStone,0,-.84,.07,!0),y(ee,.96,1.58,.06,n.c14WarmSlats,0,0,.03),y(ee,.98,.032,.032,n.iron,0,-.58,.11),V.add(ee);const Ft=z(.77,nt-.05,.02),ot=1.52,Rt=2.18;y(Ft,.16,Rt-.25,.14,n.c14CutStone,-ot*.5-.04,-.1,.05,!0),y(Ft,.16,Rt-.25,.14,n.c14CutStone,ot*.5+.04,-.1,.05,!0);const bt=new ln;bt.moveTo(-.88,0),bt.quadraticCurveTo(0,.34,ot*.5+.12,0),bt.lineTo(ot*.5+.12,.22),bt.quadraticCurveTo(0,.56,-.88,.22),bt.closePath();const O=new H(new An(bt,{depth:.16,bevelEnabled:!1}),n.c14CutStone);O.position.set(0,Rt*.5-.24,-.02),O.castShadow=!0,Ft.add(O),y(Ft,ot-.08,Rt-.12,.06,n.c14WarmSlats,0,-.06,.03),y(Ft,ot+.24,.12,.24,n.c14CutStone,0,-Rt*.5,.09,!0);const ut=1.02,J=-Rt*.5+.06;y(Ft,ot+.04,.04,.04,n.iron,0,J+ut,.12),y(Ft,ot+.04,.035,.035,n.iron,0,J+.08,.12);for(let Nt=0;Nt<11;Nt++){const A=(Nt/10-.5)*(ot-.08);y(Ft,.024,ut,.024,n.iron,A,J+ut*.5,.12)}V.add(Ft);const Q=(v[0]-C[0])/P,st=(v[1]-C[1])/P,pt=-w,St=-_,Zt=[...m].flatMap(Nt=>Nt.exterior);let Yt=1/0,Vt=-1/0,ae=1/0,Me=-1/0;for(const[Nt,A]of Zt){const X=Nt*Q+A*st,j=Nt*pt+A*St;X<Yt&&(Yt=X),X>Vt&&(Vt=X),j<ae&&(ae=j),j>Me&&(Me=j)}const ne={cx:(Yt+Vt)*.5*Q+(ae+Me)*.5*pt,cz:(Yt+Vt)*.5*st+(ae+Me)*.5*St,ux:Q,uz:st,vx:pt,vz:St,lenU:Vt-Yt,lenV:Me-ae};xi(i,ne,U,.44,G,N,n,-1,!1);const pe=ne.lenV*.5+.48,jt=ne.lenU*.5+.48,ce=Math.min(3.5,Math.max(1.5,ne.lenV*.5*.44)),ge=(Nt,A,X)=>[ne.cx+Nt*Q+A*pt,X,ne.cz+Nt*st+A*St],Pe=ge(0,-pe+.02,U-.14),Gt=new H(new te(.06,.06,jt*2,8),n.iron);Gt.rotation.z=Math.PI/2,Gt.rotation.y=Math.atan2(-st,Q),Gt.position.set(Pe[0],Pe[1],Pe[2]),i.add(Gt);const xe=-ne.lenU*.29,he=-ne.lenV*.24,be=ge(xe,he,U+ce*.46);lg(i,be[0],be[1],be[2],n.c14CutStone,n.belfryDark);const Ne=ne.lenU*.17,Ut=-ne.lenV*.22,Jt=ge(Ne,Ut,U+ce*.5),Qt=new fe;Qt.position.set(Jt[0],Jt[1],Jt[2]);const Se=new H(new te(.1,.1,2.85,10),n.c14SteelFlue);Se.position.y=1.1,Se.castShadow=!0,Qt.add(Se);const De=new H(new en(.22,.16,10),n.c14SteelFlue);if(De.position.y=2.66,Qt.add(De),i.add(Qt),f&&g){const Nt=r.get(`${f.id}_e0`);if(Nt){const Te=f.exterior[0],He=f.exterior[1],Oe=Math.hypot(He[0]-Te[0],He[1]-Te[1]),Ye=hn(Te,He,(He[1]-Te[1])/Oe,-(He[0]-Te[0])/Oe,e),Ue=Ye.placeOnFacade(.55,W-1.35,.03);y(Ue,.72,.76,.1,n.c14CutStone,0,0,.03),y(Ue,.54,.58,.07,n.belfryDark,0,0,.05),Nt.decGroup.add(Ue);const ke=Ye.placeOnFacade(.32,F-.12,.35);y(ke,Oe*.65,.035,.035,n.iron,0,.88,0);for(let on=0;on<12;on++)y(ke,.022,.9,.022,n.iron,(on/11-.5)*(Oe*.62),.44,0);Nt.decGroup.add(ke)}const A=g.exterior,X=A[0],j=A[1],rt=A[2],B=A[3],ct=Math.hypot(j[0]-X[0],j[1]-X[1]),yt=Math.hypot(rt[0]-j[0],rt[1]-j[1]),_t=(X[0]+j[0]+rt[0]+B[0])*.25,xt=(X[1]+j[1]+rt[1]+B[1])*.25,Ot=Math.atan2(-(X[1]-j[1]),X[0]-j[0]),Pt=new fe;Pt.position.set(_t,0,xt),Pt.rotation.y=Ot,y(Pt,ct+.2,.16,yt+.15,n.c14TimberLintel,0,F+.04,0,!0,!0);for(let Te=0;Te<5;Te++){const He=(Te/4-.5)*(yt-.45);y(Pt,ct+.22,.2,.18,n.darkTimber,0,F-.08,He,!0)}y(Pt,ct+.26,.26,.24,n.c14TimberLintel,0,F+.14,yt*.5-.06,!0),y(Pt,ct+.26,.26,.24,n.c14TimberLintel,0,F+.14,-yt*.5+.06,!0),y(Pt,ct+.4,.18,yt+1.2,n.c14CutStone,0,9,0,!1,!0),i.add(Pt);const Dt=(X[0]-j[0])/ct,Wt=(X[1]-j[1])/ct,le=-Wt,de=Dt;let me=1/0,se=-1/0,$t=1/0,Re=-1/0;for(const[Te,He]of[...f.exterior,...g.exterior]){const Oe=Te*Dt+He*Wt,Ye=Te*le+He*de;Oe<me&&(me=Oe),Oe>se&&(se=Oe),Ye<$t&&($t=Ye),Ye>Re&&(Re=Ye)}const _e={cx:(me+se)*.5*Dt+($t+Re)*.5*le,cz:(me+se)*.5*Wt+($t+Re)*.5*de,ux:Dt,uz:Wt,vx:le,vz:de,lenU:se-me+.35,lenV:Re-$t};xi(i,_e,W,.48,q,N,n,-1,!1)}if(x){const Nt=x.exterior,A=Nt[2],X=Nt[3],j=X[0]-A[0],rt=X[1]-A[1],B=Math.hypot(j,rt),ct=rt/B,yt=-j/B,_t=Math.atan2(ct,yt),xt=hn(A,X,ct,yt,e),Ot=r.get(`${x.id}_e2`).decGroup,Pt=9.52,Dt=12.02,Wt=(A[0]-X[0])/B,le=(A[1]-X[1])/B,de=-ct,me=-yt;let se=1/0,$t=-1/0,Re=1/0,_e=-1/0;for(const[we,oe]of Nt){const Ee=we*Wt+oe*le,Ie=we*de+oe*me;Ee<se&&(se=Ee),Ee>$t&&($t=Ee),Ie<Re&&(Re=Ie),Ie>_e&&(_e=Ie)}const Te={cx:(se+$t)*.5*Wt+(Re+_e)*.5*de,cz:(se+$t)*.5*le+(Re+_e)*.5*me,ux:Wt,uz:le,vx:de,vz:me,lenU:$t-se,lenV:_e-Re},He=Te.lenV*.5+.48,Oe=Math.min(3.5,Math.max(1.5,Te.lenV*.5*.58));xi(i,Te,k,.58,G,N,n,-1,!1);const Ye=[Te.cx+(-He+.03)*de,k-.16,Te.cz+(-He+.03)*me],Ue=new H(new te(.055,.055,Te.lenU+.96,8),n.iron);Ue.rotation.z=Math.PI/2,Ue.rotation.y=Math.atan2(-le,Wt),Ue.position.set(...Ye),i.add(Ue);const ke=xt.placeOnFacade(.018,(k+Pt)*.5,.12);ke.add(new H(new te(.045,.045,k-Pt,8),n.iron)),Ot.add(ke);const on=Math.atan2(Oe+.14,He),sn=[{s:.16,w:1.05,h:1.15},{s:.3,w:1.05,h:1.15},{s:.5,w:1.05,h:1.15},{s:.65,w:.66,h:.72}];for(const we of sn){const oe=(we.s-.5)*B,Ee=-He*.44,Ie=k-.14+(Oe+.14)*(1-Math.abs(Ee)/He),Ae=new fe;Ae.position.set(Te.cx+oe*Wt+Ee*de,Ie+.06,Te.cz+oe*le+Ee*me),Ae.rotation.order="YXZ",Ae.rotation.y=_t,Ae.rotation.x=on,y(Ae,we.w+.16,.1,we.h+.16,n.iron,0,0,0),y(Ae,we.w,.08,we.h,n.c14SkylightGlass,0,.04,0),i.add(Ae)}const rn=[[.015,.155],[.225,.415],[.415,.605],[.675,.975]];for(const[we,oe]of rn){const Ee=(we+oe)*.5,Ie=(oe-we)*B,Ae=xt.placeOnFacade(Ee,Dt,1.04);y(Ae,Ie,.16,2.08,n.c14CutStone,0,0,0,!0,!0),y(Ae,Ie-.04,.06,2,n.c14BlueUnderside,0,-.1,0),y(Ae,Ie+.04,.24,.16,n.c14BlueBeam,0,-.06,1.04,!0),y(Ae,Ie+.06,.08,.2,n.c14BlueBeam,0,.02,1.05,!0),Ot.add(Ae)}for(const we of[.19,.64]){const oe=xt.placeOnFacade(we,Dt,.95);y(oe,1.44,.16,1.9,n.c14CutStone,0,0,0,!0,!0),y(oe,1.44,.06,1.84,n.c14BlueUnderside,0,-.1,0),Ot.add(oe)}const ti=[.025,.155,.225,.415,.605,.675,.965],Ce=(we,oe,Ee,Ie,Ae=1,yn=n.c14FlowerMix)=>{const wn=new H(new te(.15*Ae,.11*Ae,.22*Ae,8),n.c15PotClay);wn.position.set(oe,Ee+.11*Ae,Ie),wn.castShadow=!0,we.add(wn);const Pn=new H(new qi(.18*Ae,0),n.c14CypressGreen);Pn.position.set(oe,Ee+.28*Ae,Ie),we.add(Pn);const Nn=new H(new qi(.09*Ae,0),yn);Nn.position.set(oe+.06*Ae,Ee+.36*Ae,Ie+.06*Ae),we.add(Nn)};for(let we=0;we<ti.length;we++){const oe=ti[we],Ee=xt.placeOnFacade(oe,Pt-.35,1.86),Ie=Dt+1.04-(Pt-.35);y(Ee,.46,Ie,.46,N,0,Ie*.5,0,!0,!0),y(Ee,.54,.1,.54,n.c14CutStone,0,Ie+.04,0,!0),Ce(Ee,0,Ie+.09,0,.92,we%2===0?n.c14FlowerMix:n.c14FlowerViolet),Ot.add(Ee)}const Xe=[[.025,.155],[.225,.415],[.415,.605],[.675,.965]];for(const[we,oe]of Xe){const Ee=(we+oe)*.5,Ie=(oe-we)*B-.44,Ae=xt.placeOnFacade(Ee,Dt+.08,1.9),yn=.96;y(Ae,Ie,.038,.038,n.iron,0,yn,0),y(Ae,Ie,.03,.03,n.iron,0,.08,0);const wn=Math.max(8,Math.round(Ie*4.8));for(let bn=0;bn<wn;bn++){const qn=(bn/(wn-1)-.5)*(Ie-.08);y(Ae,.02,yn,.02,n.iron,qn,yn*.5,0)}y(Ae,.62,.16,.18,n.c15PotClay,0,yn-.05,.1);for(let bn=-2;bn<=2;bn++){const qn=new H(new qi(.09,0),n.c14CypressGreen);if(qn.position.set(bn*.11,yn+.06,.1),Ae.add(qn),Math.abs(bn)<=1){const Uo=new H(new qi(.055,0),n.c14FlowerMix);Uo.position.set(bn*.14,yn+.12,.13),Ae.add(Uo)}}const Pn=new H(new te(.32,.32,.04,10),n.iron);Pn.position.set(0,.72,-.78),Ae.add(Pn);const Nn=new H(new te(.03,.04,.72,6),n.iron);Nn.position.set(0,.36,-.78),Ae.add(Nn);for(const bn of[-.55,.55])y(Ae,.38,.035,.36,n.iron,bn,.44,-.78),y(Ae,.38,.38,.035,n.iron,bn,.64,-.95);Ot.add(Ae)}for(const we of[.025,.965]){const oe=xt.placeOnFacade(we,Dt+.08,.95);y(oe,.038,.038,1.85,n.iron,0,.96,0),y(oe,.03,.03,1.85,n.iron,0,.08,0);for(let Ee=0;Ee<7;Ee++)y(oe,.02,.96,.02,n.iron,0,.48,(Ee/6-.5)*1.75);Ot.add(oe)}const Ke=Dt-Pt,an=1.48,dn=11;for(const we of[.19,.64]){const oe=xt.placeOnFacade(we,Pt,1.88);for(let Ae=0;Ae<dn;Ae++){const yn=Ae/(dn-1),wn=(dn-Ae)*(Ke/dn)-.08,Pn=yn*an;y(oe,1.24,wn+.12,an/dn+.06,N,0,(wn-.06)*.5,Pn,!0,!0),y(oe,1.28,.07,an/dn+.08,n.c14CutStone,0,wn,Pn,!0,!0)}const Ee=Math.hypot(Ke,an),Ie=Math.atan2(Ke,an);for(const Ae of[-.63,.63]){const yn=new H(new ue(.038,.038,Ee),n.iron);yn.position.set(Ae,Ke*.5+.9,an*.5),yn.rotation.x=Ie,oe.add(yn);const wn=new H(new ue(.08,.16,Ee),n.c14BlueBeam);wn.position.set(Ae,Ke*.5-.06,an*.5),wn.rotation.x=Ie,oe.add(wn);for(let Pn=0;Pn<=3;Pn++){const Nn=Pn/3;y(oe,.028,.92,.028,n.iron,Ae,Ke*(1-Nn)+.45,Nn*an)}}Ot.add(oe)}for(const we of[.145,.32,.505,.87]){const oe=xt.placeOnFacade(we,Dt,.02);y(oe,1.85,.18,.14,n.c14TimberLintel,0,2.22,.04,!0),y(oe,1.18,2.12,.06,n.c14HoneyWood,0,1.06,.03),y(oe,.46,1.56,.04,n.darkGlass,-.26,1.16,.055),y(oe,.46,1.56,.04,n.darkGlass,.26,1.16,.055),y(oe,.48,2.05,.06,n.c14HoneyWood,-.84,1.06,.065,!0),y(oe,.48,2.05,.06,n.c14HoneyWood,.84,1.06,.065,!0),Ot.add(oe)}const fn=xt.placeOnFacade(.66,Dt+1.42,.02);y(fn,1.52,.16,.14,n.c14TimberLintel,0,.68,.04,!0),y(fn,1.28,1.14,.06,n.c14HoneyWood,0,0,.03),y(fn,.5,.96,.04,n.darkGlass,-.29,0,.055),y(fn,.5,.96,.04,n.darkGlass,.29,0,.055),y(fn,1.38,.1,.16,n.c14CutStone,0,-.6,.06),Ot.add(fn);const Hn=new Mt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28});for(const we of[.06,.24,.42,.59,.76,.94]){const oe=xt.placeOnFacade(we,Dt+2.05,.04);y(oe,.05,.24,.05,n.iron,0,-.04,.03),y(oe,.04,.04,.34,n.iron,0,.06,.17);const Ee=new H(new en(.14,.12,4),n.iron);Ee.rotation.y=Math.PI/4,Ee.position.set(0,0,.32),oe.add(Ee);const Ie=new H(new ue(.13,.18,.13),Hn);Ie.position.set(0,-.13,.32),oe.add(Ie),Ot.add(oe)}for(const we of[.16,.5,.84]){const oe=new ri(16758880,0,18,1.7),Ee=xt.placeOnFacade(we,Dt+1.85,.7);Ee.add(oe),Ot.add(Ee),l.push({glassMat:Hn,light:oe})}const pn=xt.placeOnFacade(.5,Pt-.75,1.78);y(pn,B+.25,1.5,3.6,N,0,0,0,!1,!0),y(pn,B+.3,.12,3.64,n.c14CutStone,0,.72,0,!1,!0),Ot.add(pn);for(const we of[.28,.49,.77]){const oe=xt.placeOnFacade(we,Pt,.02);y(oe,1.06,2.08,.06,n.c14TimberLintel,0,1.04,.03),y(oe,.88,1.98,.05,n.c14HoneyWood,0,1,.048),Ot.add(oe)}const _n=xt.placeOnFacade(.89,Pt,.52);y(_n,.82,.62,.76,n.c14CutStone,0,.31,0,!0),y(_n,.34,.44,.08,n.belfryDark,0,.22,.38);const kn=new H(new en(.68,.36,4),n.c14DoghouseBlue);kn.rotation.y=Math.PI/4,kn.scale.set(1.12,1,1),kn.position.y=.78,_n.add(kn),Ot.add(_n);const vn=[[.015,.15],[.23,.6],[.68,.98]];for(const[we,oe]of vn){const Ee=(we+oe)*.5,Ie=(oe-we)*B,Ae=xt.placeOnFacade(Ee,Pt+.38,3.45);y(Ae,Ie,.76,.36,N,0,0,0,!0,!0),y(Ae,Ie+.08,.1,.44,n.c14CutStone,0,.42,0,!0,!0),Ce(Ae,-Ie*.25,.47,0,1.05,n.c14FlowerMix),Ce(Ae,Ie*.22,.47,0,.95,n.c14FlowerViolet),Ot.add(Ae)}for(const we of[.145,.59]){const oe=xt.placeOnFacade(we,Pt,1.15),Ee=new H(new en(.32,1.55,8),n.c14CypressGreen);Ee.position.y=.85,Ee.castShadow=!0,oe.add(Ee),Ot.add(oe)}for(const we of[.05,.44,.93]){const oe=xt.placeOnFacade(we,Pt+.95,3.45);y(oe,.1,.28,.1,n.iron,0,0,0);const Ee=new H(new ue(.16,.18,.16),Hn);Ee.position.y=.22,oe.add(Ee);const Ie=new H(new en(.18,.12,4),n.iron);Ie.rotation.y=Math.PI/4,Ie.position.y=.36,oe.add(Ie),Ot.add(oe)}}if(p){const Nt=p.exterior.map(([X,j])=>e(X,j)),A=Math.max(...Nt)+3;ns(i,p.exterior,A,G,3.4)}return{walls:r,mainFacade:a,buildingMaxY:d,lanternRefs:l,customStyleLabel:"Arquitectura real modelada en 3D (portada espantabrujas, apartamentos y pasadizo)"}}function ug(i,t,e,n,o,s,r){const[a,l]=t,[d,u]=e,h=d-a,c=u-l,f=Math.hypot(h,c);if(f<3.6||s<1)return;const g=c/f,x=-h/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/4.2)));for(let S=1;S<Math.min(s,2);S++){const M=n+S*2.85+.55;if(!(M+.9>o))for(let v=0;v<m;v++){const C=(v+1)/(m+1),b=new fe;b.position.set(a+h*C+g*.03,M,l+c*C+x*.03),b.rotation.y=p,y(b,1,1.32,.08,r.lintelStone,0,0,.03),y(b,.76,1.06,.05,r.darkTimber,0,0,.055),y(b,.6,.88,.04,r.darkGlass,0,0,.072),i.add(b)}}}function hg(i,t,e,n,o,s){const[r,a]=t,[l,d]=e,u=l-r,h=d-a,c=Math.hypot(u,h);if(c<4.5)return;const f=h/c,g=-u/c,x=Math.atan2(f,g),p=c>11?3:2;for(const m of[n+2.1,n+4.85])if(!(m+1.1>o))for(let S=0;S<p;S++){const M=(S+1)/(p+1),v=new fe;v.position.set(r+u*M+f*.03,m,a+h*M+g*.03),v.rotation.y=x,y(v,.94,1.5,.06,s.c15LightWood,0,0,.03),y(v,.76,1.32,.05,s.darkGlass,0,0,.048),y(v,.04,1.32,.06,s.c15LightWood,0,0,.06),y(v,1.08,.12,.22,s.c15SalmonPlinthMat,0,-.8,.08,!0),i.add(v)}}function Ns(i,t,e,n,o,s){const r=new fe;r.position.set(t,e,n);const a=new H(new te(.19*o,.13*o,.28*o,8),s.c15PotClay);a.position.y=.14*o,a.castShadow=!0,r.add(a);const l=[[0,.42,0,.26],[-.14,.36,.1,.19],[.15,.38,-.06,.2],[.02,.54,.06,.17]];for(const[d,u,h,c]of l){const f=new H(new Pi(c*o,0),s.c15Foliage);f.position.set(d*o,u*o,h*o),f.castShadow=!0,r.add(f)}i.add(r)}function Rl(i,t,e,n){const o=new fe;y(o,.05,.28,.05,n.iron,0,-.04,.03),y(o,.04,.04,e,n.iron,t*.08,.06,e*.5);const s=new H(new ue(.03,.26,.03),n.iron);s.position.set(t*.05,-.03,e*.38),s.rotation.x=.72,o.add(s);const r=t*.08,a=e-.04,l=new H(new en(.18,.15,4),n.iron);l.rotation.y=Math.PI/4,l.position.set(r,0,a),o.add(l);const d=new Mt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),u=new H(new ue(.17,.23,.17),d);u.position.set(r,-.16,a),o.add(u);const h=new ri(16758880,0,18,1.7);return h.position.set(r,-.2,a+.16),o.add(h),i.add(o),{glassMat:d,light:h}}function fg(i,t,e,n,o,s){const a=t.lenU*.5+.68,l=t.lenV*.5+.68,d=Math.max(.8,a-l),u=(W,k,N)=>[t.cx+W*t.ux+k*t.vx,N,t.cz+W*t.uz+k*t.vz],h=u(-d,0,e+n),c=u(+d,0,e+n),f=u(-a,-l,e-.16),g=u(+a,-l,e-.16),x=u(-a,+l,e-.16),p=u(+a,+l,e-.16),m=Math.hypot(l,n+.16),S=a*2/3.2,M=d*2/3.2,v=l*2/3.2,C=m/2.6,b=(S-M)*.5,E=new qe,P=new Float32Array([...f,...g,...c,...f,...c,...h,...p,...x,...h,...p,...h,...c,...x,...f,...h,...g,...p,...c]),w=new Float32Array([0,0,S,0,b+M,C,0,0,b+M,C,b,C,0,0,S,0,b+M,C,0,0,b+M,C,b,C,0,0,v,0,v*.5,C,0,0,v,0,v*.5,C]);E.setAttribute("position",new Le(P,3)),E.setAttribute("uv",new Le(w,2)),E.computeVertexNormals();const _=o.clone();_.side=nn;const T=new H(E,_);T.castShadow=!0,T.receiveShadow=!0,i.add(T);const I=(W,k,N)=>{const G=new Z(...W),q=new Z(...k),V=new Z().subVectors(q,G),z=V.length(),$=new H(new te(N,N,z+.08,6),s.iron);$.position.copy(G).add(q).multiplyScalar(.5),$.quaternion.setFromUnitVectors(new Z(0,1,0),V.normalize()),i.add($)};I(h,c,.11),I(h,f,.075),I(h,x,.075),I(c,g,.075),I(c,p,.075),I(f,g,.065),I(x,p,.065),I(f,x,.065),I(g,p,.065);const U=new fe;U.position.set(t.cx,0,t.cz),U.rotation.y=Math.atan2(-t.uz,t.ux),y(U,t.lenU+1.24,.14,t.lenV+1.24,s.c15EaveSoffit,0,e-.1,0,!1,!0);const F=(W,k,N,G)=>{for(let q=0;q<W;q++){const z=((q+.5)/W-.5)*(k-.5),$=new fe;N==="u"?($.position.set(z,e-.24,G*(t.lenV*.5+.26)),y($,.13,.15,.62,s.c15CorbelWood,0,.04,G*.04,!0),y($,.12,.14,.38,s.c15CorbelWood,0,-.09,-G*.08,!0)):($.position.set(G*(t.lenU*.5+.26),e-.24,z),y($,.62,.15,.13,s.c15CorbelWood,G*.04,.04,0,!0),y($,.38,.14,.12,s.c15CorbelWood,-G*.08,-.09,0,!0)),U.add($)}};F(15,t.lenU,"u",-1),F(15,t.lenU,"u",1),F(10,t.lenV,"v",-1),F(10,t.lenV,"v",1);for(const W of[-d+.25,d-.25]){const k=new fe;k.position.set(W,e+n-.25,0),y(k,.72,1.75,.62,s.darkTimber,0,.65,0,!0),y(k,.78,.28,.68,s.belfryDark,0,1.38,0);const N=new H(new en(.62,.36,4),s.iron);N.rotation.y=Math.PI/4,N.scale.set(1.15,1,.95),N.position.y=1.66,N.castShadow=!0,k.add(N),U.add(k)}i.add(U)}function po(i,t,e,n,o,s=!0){y(i,t,e,.04,o.c15LightWood,0,0,.025);const r=t-.14,a=e-.14;if(y(i,r,a,.032,o.darkGlass,0,0,.042),y(i,.04,a,.04,o.c15LightWood,0,0,.056),y(i,r,.035,.04,o.c15LightWood,0,-.05,.056),n>0){const l=a*n;y(i,r+.02,l,.045,o.c15RolledBlind,0,a*.5-l*.5,.062)}s&&y(i,t+.12,.1,.16,o.c15SalmonPlinthMat,0,-e*.5-.04,.06,!0)}function pg(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let d=-1/0;const u=t.parts.find(Ut=>Ut.id.endsWith("_part1"))||t.parts[0];t.parts.find(Ut=>Ut.id.endsWith("_part2"));const h=t.parts.find(Ut=>Ut.id.endsWith("_part3")),c=t.parts.find(Ut=>Ut.id.endsWith("_part4")),f=t.parts.find(Ut=>Ut.id.endsWith("_part5")),g=t.parts.find(Ut=>Ut.id.endsWith("_part6")),x=new Mt({map:n.c15SalmonPlinth.map,bumpMap:n.c15SalmonPlinth.bumpMap,bumpScale:.1,roughness:.9,metalness:.01}),p={...n,c15SalmonPlinthMat:x},m=new Mt({map:n.c15IvoryStucco.map,bumpMap:n.c15IvoryStucco.bumpMap,bumpScale:.04,roughness:.88,metalness:.01}),S=Yn(n.c14DarkRoof,1,1),M=n.stones[1],v=new Mt({map:M.map,bumpMap:M.bumpMap,bumpScale:.09,roughness:.92,metalness:.02}),C=Yn(n.roofs[0],1,1);let b=-1,E=-1,P=-1,w=-1;for(let Ut=0;Ut<u.exterior.length;Ut++){const Jt=u.exterior[Ut],Qt=u.exterior[(Ut+1)%u.exterior.length],Se=Qt[0]-Jt[0],De=Qt[1]-Jt[1],Nt=Math.hypot(Se,De),A=De/(Nt||1),X=-Se/(Nt||1);A>.7&&Nt>E&&(E=Nt,b=Ut),X<-.7&&Nt>w&&(w=Nt,P=Ut)}const _=u.exterior[b],T=u.exterior[(b+1)%u.exterior.length],I=(T[1]-_[1])/E,U=-(T[0]-_[0])/E,F=u.exterior[P],W=u.exterior[(P+1)%u.exterior.length],k=(W[1]-F[1])/w,N=-(W[0]-F[0])/w,G=e(T[0],T[1]),q=e(_[0],_[1]),V=Math.max(G,q)+.36,z=V+6.35,$=V+3.16,Y=Math.min(...u.exterior.map(([Ut,Jt])=>e(Ut,Jt)))-3.6;{const Ut=u.exterior;d=Math.max(d,z),Qn(s,t.id,{exterior:Ut,holes:[]});for(let Jt=0;Jt<Ut.length;Jt++){const Qt=Ut[Jt],Se=Ut[(Jt+1)%Ut.length],De=Math.hypot(Se[0]-Qt[0],Se[1]-Qt[1]);if(De<.05)continue;const Nt=Jt===b,A=Jt===P,X=`${u.id}_e${Jt}`,j=(Se[1]-Qt[1])/De,rt=-(Se[0]-Qt[0])/De,B=(Qt[0]+Se[0])*.5,ct=(Qt[1]+Se[1])*.5,yt=e(B,ct),_t=cn(Qt,Se,Y,z,3.6,!1),xt=new H(_t,m);xt.castShadow=!0,xt.receiveShadow=!0,xt.userData={buildingId:t.id,wallKey:X,isMainFacade:Nt},i.add(xt),o.push(xt);const Ot=cn(Qt,Se,yt-.15,z,3.6,!0),Pt=new H(Ot,new Mt({visible:!1}));Pt.position.set(j*.04,0,rt*.04),Pt.visible=!1,Pt.userData={buildingId:t.id,wallKey:X,isPhotoOverlay:!0},i.add(Pt);const Dt=new fe;if(Dt.userData={buildingId:t.id,wallKey:X,isFacadeDetail:!0,isMainDetail:Nt},!Nt&&!A&&De>=4.5){const le=hn(Qt,Se,j,rt,e),de=15.22,me=Math.min(e(Qt[0],Qt[1]),e(Se[0],Se[1]))-.5,se=le.placeOnFacade(.5,(de+me)*.5,.055);y(se,De+.08,de-me,.09,x,0,0,0),Dt.add(se);const $t=(e(Qt[0],Qt[1])+e(Se[0],Se[1]))*.5;hg(Dt,Qt,Se,$t,z,p)}i.add(Dt);const Wt={wallKey:X,label:Nt?`Fachada principal (Este) · ${De.toFixed(1).replace(".",",")} m`:A?`Cara Norte · ${De.toFixed(1).replace(".",",")} m`:Xn(j,rt,De),mesh:xt,overlayMesh:Pt,decGroup:Dt,width:De,height:z-(yt-.15),midX:B,midZ:ct,midGroundY:yt,nx:j,nz:rt,hasPhoto:!1,photoDataUrl:null};r.set(X,Wt),Nt&&(a=Wt)}}const it=(W[0]-F[0])/w,tt=(W[1]-F[1])/w,at=-k,wt=-N;let Ct=1/0,Tt=-1/0,It=1/0,dt=-1/0;for(const[Ut,Jt]of u.exterior){const Qt=Ut*it+Jt*tt,Se=Ut*at+Jt*wt;Qt<Ct&&(Ct=Qt),Qt>Tt&&(Tt=Qt),Se<It&&(It=Se),Se>dt&&(dt=Se)}const K={cx:(Ct+Tt)*.5*it+(It+dt)*.5*at,cz:(Ct+Tt)*.5*tt+(It+dt)*.5*wt,ux:it,uz:tt,vx:at,vz:wt,lenU:Tt-Ct,lenV:dt-It};fg(i,K,z,3.25,S,p);const D=a.decGroup,ht=hn(_,T,I,U,e),nt=E*.96,gt=1.9,Et=2.4,Ht=ht.placeOnFacade(.48,V-Et*.5,gt*.5);y(Ht,nt,Et,gt,n.c15PorchConcrete,0,0,0,!0,!0),y(Ht,nt+.08,.1,gt+.08,n.lintelStone,0,Et*.5-.04,0,!0,!0),D.add(Ht);const Lt=ht.placeOnFacade(.23,V,gt);for(let Ut=0;Ut<3;Ut++){const Jt=-(Ut+1)*.17+.08,Qt=.22+Ut*.32;y(Lt,2.05,.24,.36,n.c15PorchConcrete,0,Jt,Qt,!0,!0)}D.add(Lt);const L=ht.placeOnFacade(.925,V-.25,gt*.65);y(L,.98,.72,.98,v,0,0,0,!0,!0),Ns(L,0,.3,0,1.35,p),D.add(L);for(const[Ut,Jt,Qt]of[[.13,gt-.25,1],[.33,gt-.25,1.08],[.83,gt-.3,1.15]]){const Se=ht.placeOnFacade(Ut,V,Jt);Ns(Se,0,0,0,Qt,p),D.add(Se)}const R=ht.placeOnFacade(.59,V,.42);y(R,1.32,.06,.42,n.c15LightWood,0,.46,0,!0),y(R,1.32,.42,.05,n.c15LightWood,0,.74,-.18,!0);for(const Ut of[-.56,.56])y(R,.06,.48,.4,n.iron,Ut,.24,0,!0),y(R,.05,.38,.05,n.iron,Ut,.62,-.17);D.add(R);const et=$-.22-V,mt=.94,vt=et-mt-.22;for(const Ut of[.06,.4]){const Jt=ht.placeOnFacade(Ut,V,1.56);y(Jt,.44,mt,.44,x,0,mt*.5,0,!0,!0),y(Jt,.5,.08,.5,x,0,mt-.04,0,!0),y(Jt,.38,.08,.38,n.c15ColumnWhite,0,mt+.04,0,!0);const Qt=new H(new te(.145,.165,vt,16),n.c15ColumnWhite);Qt.position.y=mt+.08+vt*.5,Qt.castShadow=!0,Qt.receiveShadow=!0,Jt.add(Qt),y(Jt,.36,.08,.36,n.c15ColumnWhite,0,mt+.08+vt+.04,0,!0),y(Jt,.42,.09,.42,n.c15ColumnWhite,0,mt+.08+vt+.11,0,!0),D.add(Jt)}const ft=E*.94,Xt=1.72,zt=ht.placeOnFacade(.48,$-.12,Xt*.5);y(zt,ft,.24,Xt,x,0,0,0,!0,!0),y(zt,ft-.08,.05,Xt-.08,n.c15ColumnWhite,0,-.13,0);const Bt=.98,ie=.12+Bt,At=.2,kt=Xt*.5-.06;y(zt,ft-.04,.042,.042,n.iron,0,ie,kt),y(zt,ft-.04,.032,.032,n.iron,0,At,kt),y(zt,ft-.04,.025,.025,n.iron,0,ie-.14,kt);const qt=42;for(let Ut=0;Ut<qt;Ut++){const Jt=(Ut/(qt-1)-.5)*(ft-.12);y(zt,.022,Bt,.022,n.iron,Jt,.12+Bt*.5,kt)}for(const Ut of[-(ft*.5-.04),ft*.5-.04]){y(zt,.04,.042,Xt-.08,n.iron,Ut,ie,0),y(zt,.032,.032,Xt-.08,n.iron,Ut,At,0);for(let Jt=0;Jt<7;Jt++){const Qt=(Jt/6-.5)*(Xt-.14);y(zt,.022,Bt,.022,n.iron,Ut,.12+Bt*.5,Qt)}}D.add(zt);const ee=ht.placeOnFacade(.18,V+1.58,.02);po(ee,.94,1.66,0,p,!0),Ns(ee,-.22,-.82,.16,.52,p),D.add(ee);const Ft=1.22,ot=1.82,Rt=ht.placeOnFacade(.46,V,.02),bt=new ln;bt.moveTo(-Ft*.5,0),bt.lineTo(-Ft*.5,ot),bt.absarc(0,ot,Ft*.5,Math.PI,0,!0),bt.lineTo(Ft*.5,0),bt.closePath();const O=new H(new An(bt,{depth:.06,bevelEnabled:!1,curveSegments:16}),n.c15PaleDoor);O.position.z=.01,Rt.add(O);const ut=new ln;ut.moveTo(-Ft*.44,ot+.04),ut.absarc(0,ot+.04,Ft*.44,Math.PI,0,!0),ut.closePath();const J=new H(new $n(ut,14),n.darkGlass);J.position.z=.075,Rt.add(J),y(Rt,Ft+.3,.09,.24,n.lintelStone,0,.04,.1,!0),D.add(Rt);const Q=ht.placeOnFacade(.56,V+1.48,.04);y(Q,.24,.32,.12,n.iron,0,0,.05,!0),y(Q,.28,.18,.03,n.c15NumberPlaque,0,.42,.01),D.add(Q);const st=ht.placeOnFacade(.72,V+1.58,.02);po(st,1.04,1.72,0,p,!0),Ns(st,.2,-.84,.16,.54,p),D.add(st);const pt=ht.placeOnFacade(.91,V+2.22,.04);y(pt,.68,.34,.04,n.c15NamePlaque,0,0,.015),D.add(pt);const St=[{s:.19,w:1.06,h:2.16,blind:.58},{s:.45,w:1.1,h:2.16,blind:.45},{s:.75,w:1.28,h:2.22,blind:.72}];for(const Ut of St){const Jt=ht.placeOnFacade(Ut.s,$+Ut.h*.5,.02);po(Jt,Ut.w,Ut.h,Ut.blind,p,!1),D.add(Jt)}const Yt=r.get(`${u.id}_e4`).decGroup,Vt=hn(F,W,k,N,e),ae=14.08,Me=15.22,ne=Math.min(e(F[0],F[1]),e(W[0],W[1]))-.6,pe=Vt.placeOnFacade(.5,(ae+ne)*.5,.065);y(pe,w+.12,ae-ne,.13,v,0,0,0,!1,!0),Yt.add(pe);const jt=Vt.placeOnFacade(.5,(Me+ae)*.5,.035);y(jt,w+.08,Me-ae,.07,x,0,0,0,!1,!0),y(jt,w+.1,.06,.095,x,0,(Me-ae)*.5+.02,.01),Yt.add(jt);for(const Ut of[.25,.75]){const Jt=Vt.placeOnFacade(Ut,16.35,.02);po(Jt,.84,1.66,0,p,!1),Yt.add(Jt);const Qt=Vt.placeOnFacade(Ut,18.72,.02);po(Qt,1.04,2.02,.35,p,!1),y(Qt,1.26,.15,.36,x,0,-1.06,.18,!0);const Se=.96,De=-.98,Nt=.32;y(Qt,1.2,.038,.038,n.iron,0,De+Se,Nt),y(Qt,1.2,.03,.03,n.iron,0,De+.08,Nt);for(let A=0;A<9;A++){const X=(A/8-.5)*1.1;if(y(Qt,.022,Se,.022,n.iron,X,De+Se*.5,Nt),A%2===1&&A<8){const j=new H(new si(.065,.011,6,10),n.iron);j.position.set(X,De+Se*.5,Nt),Qt.add(j)}}for(const A of[-.58,.58])y(Qt,.03,.036,.32,n.iron,A,De+Se,.16),y(Qt,.028,.028,.32,n.iron,A,De+.08,.16);Yt.add(Qt)}const ce=Vt.placeOnFacade(.5,17.55,.02),ge=.66,Pe=.88,Gt=new ln;Gt.moveTo(-ge*.5,-Pe*.5),Gt.lineTo(-ge*.5,Pe*.5),Gt.absarc(0,Pe*.5,ge*.5,Math.PI,0,!0),Gt.lineTo(ge*.5,-Pe*.5),Gt.closePath();const xe=new H(new An(Gt,{depth:.06,bevelEnabled:!1,curveSegments:14}),n.darkGlass);xe.position.z=.02,ce.add(xe),y(ce,.86,.24,.3,x,0,-Pe*.5-.14,.14,!0),y(ce,.92,.06,.34,x,0,-Pe*.5-.04,.15,!0),Yt.add(ce);const he=Vt.placeOnFacade(.5,19.65,.02);po(he,.66,.86,.25,p,!1),y(he,.84,.22,.28,x,0,-.54,.13,!0),y(he,.9,.06,.32,x,0,-.44,.14,!0),Yt.add(he);const be=Vt.placeOnFacade(.025,z-2.3,.04);l.push(Rl(be,-1,.62,p)),Yt.add(be);const Ne=Vt.placeOnFacade(.97,z-2.5,.04);l.push(Rl(Ne,1,.58,p)),Yt.add(Ne);for(const Ut of[h,c,f,g].filter(Boolean)){const Jt=Ut.exterior;if(!Jt||Jt.length<3)continue;const Qt=Jt.map(([X,j])=>e(X,j)),Se=Math.min(...Qt),De=Math.max(...Qt),Nt=Se-3.6,A=De+.4+Math.max(1,Ut.floors)*2.8;A>d&&(d=A),Qn(s,t.id,Ut);for(let X=0;X<Jt.length;X++){const j=Jt[X],rt=Jt[(X+1)%Jt.length],B=Math.hypot(rt[0]-j[0],rt[1]-j[1]);if(B<.05)continue;const ct=`${Ut.id}_e${X}`,yt=(rt[1]-j[1])/B,_t=-(rt[0]-j[0])/B,xt=(j[0]+rt[0])*.5,Ot=(j[1]+rt[1])*.5,Pt=e(xt,Ot),Dt=cn(j,rt,Nt,A,3.5,!1),Wt=new H(Dt,v);Wt.castShadow=!0,Wt.receiveShadow=!0,Wt.userData={buildingId:t.id,wallKey:ct,isMainFacade:!1},i.add(Wt),o.push(Wt);const le=cn(j,rt,Pt-.15,A,3.5,!0),de=new H(le,new Mt({visible:!1}));de.position.set(yt*.035,0,_t*.035),de.visible=!1,de.userData={buildingId:t.id,wallKey:ct,isPhotoOverlay:!0},i.add(de);const me=new fe;if(me.userData={buildingId:t.id,wallKey:ct,isFacadeDetail:!0,isMainDetail:!1},Ut===c&&B>=3.8){const se=(e(j[0],j[1])+e(rt[0],rt[1]))*.5;ug(me,j,rt,se,A,Ut.floors,p)}if(Ut===g&&X===2){const se=hn(j,rt,yt,_t,e),$t=se.groundAtS(.5),Re=se.placeOnFacade(.5,$t,.03);y(Re,2.55,.24,.16,n.darkTimber,0,2.85,.05,!0),y(Re,2.25,2.85,.09,n.belfryDark,0,1.35,.03),me.add(Re)}i.add(me),r.set(ct,{wallKey:ct,label:Xn(yt,_t,B),mesh:Wt,overlayMesh:de,decGroup:me,width:B,height:A-(Pt-.15),midX:xt,midZ:Ot,midGroundY:Pt,nx:yt,nz:_t,hasPhoto:!1,photoDataUrl:null})}if(Ut===c||Ut===g){const X=Ut===c?[Jt[3],Jt[4]]:[Jt[1],Jt[2]],j=X[1][0]-X[0][0],rt=X[1][1]-X[0][1],B=Math.hypot(j,rt)||1,ct=j/B,yt=rt/B,_t=-yt,xt=ct;let Ot=1/0,Pt=-1/0,Dt=1/0,Wt=-1/0;for(const[de,me]of Jt){const se=de*ct+me*yt,$t=de*_t+me*xt;se<Ot&&(Ot=se),se>Pt&&(Pt=se),$t<Dt&&(Dt=$t),$t>Wt&&(Wt=$t)}const le={cx:(Ot+Pt)*.5*ct+(Dt+Wt)*.5*_t,cz:(Ot+Pt)*.5*yt+(Dt+Wt)*.5*xt,ux:ct,uz:yt,vx:_t,vz:xt,lenU:Pt-Ot,lenV:Wt-Dt};xi(i,le,A,.44,C,v,n,-1,!1)}else ns(i,Jt,A,C,3.2)}return{walls:r,mainFacade:a,buildingMaxY:Math.max(d,z+3.4),lanternRefs:l,customFocus:{x:-36.5,z:11.5,lookX:-50.5,lookZ:22,pitch:.14},customStyleLabel:"Arquitectura real modelada en 3D (Casa Tomás: porche con columnas, balcón corrido y cubierta a 4 aguas)"}}const b0={"C-01":k1,"C-02":q1,"C-06":j1,"C-12":ng,"C-13":ag,"C-14":dg,"C-15":pg};function mg(i){return!!(i&&b0[i.id])}function gg(i,t,e,n,o,s){return b0[t.id](i,t,e,n,o,s)}function xg(i){let t=0;for(let e=0;e<i.length;e++){const[n,o]=i[e],[s,r]=i[(e+1)%i.length];t+=n*r-s*o}return Math.abs(t)*.5}function Pl(i,t,e){let n=!1;for(let o=0,s=e.length-1;o<e.length;s=o++){const[r,a]=e[o],[l,d]=e[s];a>t!=d>t&&i<(l-r)*(t-a)/(d-a||1e-12)+r&&(n=!n)}return n}function Dl(i,t,e,n,o,s){const r=o-e,a=s-n,l=r*r+a*a;if(l<1e-9)return Math.hypot(i-e,t-n);const d=Math.max(0,Math.min(1,((i-e)*r+(t-n)*a)/l));return Math.hypot(i-(e+d*r),t-(n+d*a))}function _g(i){let t=-1,e=1,n=0;for(let g=0;g<i.length;g++){const[x,p]=i[g],[m,S]=i[(g+1)%i.length],M=m-x,v=S-p,C=Math.hypot(M,v);C>t&&(t=C,e=M/C,n=v/C)}const o=-n,s=e;let r=1/0,a=-1/0,l=1/0,d=-1/0;for(const[g,x]of i){const p=g*e+x*n,m=g*o+x*s;p<r&&(r=p),p>a&&(a=p),m<l&&(l=m),m>d&&(d=m)}const u=a-r,h=d-l,c=(r+a)*.5*e+(l+d)*.5*o,f=(r+a)*.5*n+(l+d)*.5*s;return h>u?{cx:c,cz:f,ux:o,uz:s,vx:-e,vz:-n,lenU:h,lenV:u,area:u*h}:{cx:c,cz:f,ux:e,uz:n,vx:o,vz:s,lenU:u,lenV:h,area:u*h}}function Vr(i,t,e,n,o=3.5,s=!1){const[r,a]=i,[l,d]=t,u=Math.hypot(l-r,d-a),h=n-e,c=new qe,f=new Float32Array([r,e,a,r,n,a,l,n,d,r,e,a,l,n,d,l,e,d]),g=s?1:u/o,x=s?1:h/o,p=s?new Float32Array([1,0,1,1,0,1,1,0,0,1,0,0]):new Float32Array([0,0,0,x,g,x,0,0,g,x,g,0]);return c.setAttribute("position",new Le(f,3)),c.setAttribute("uv",new Le(p,2)),c.computeVertexNormals(),c}function Il(i,t,e){let n="Norte";return Math.abs(i)>Math.abs(t)?n=i>0?"Este":"Oeste":n=t<0?"Norte":"Sur",`Cara ${n} · ${e.toFixed(1).replace(".",",")} m`}function vg(i,t,e,n,o,s,r,a){const d=t.lenU*.5+.42,u=t.lenV*.5+.42,h=Math.min(3.4,Math.max(1.25,t.lenV*.5*n)),c=(it,tt,at)=>[t.cx+it*t.ux+tt*t.vx,at,t.cz+it*t.uz+tt*t.vz],f=c(-d,0,e+h),g=c(+d,0,e+h),x=c(-d,-u,e-.16),p=c(+d,-u,e-.16),m=c(-d,+u,e-.16),S=c(+d,+u,e-.16),M=Math.hypot(u,h+.16),v=d*2/3.2,C=M/2.6,b=new qe,E=new Float32Array([...x,...p,...g,...x,...g,...f,...S,...m,...f,...S,...f,...g]),P=new Float32Array([0,0,v,0,v,C,0,0,v,C,0,C,0,0,v,0,v,C,0,0,v,C,0,C]);b.setAttribute("position",new Le(E,3)),b.setAttribute("uv",new Le(P,2)),b.computeVertexNormals();const w=new H(b,o);w.material.side=nn,w.castShadow=!0,w.receiveShadow=!0,i.add(w);const _=new te(.11,.11,d*2+.12,6);_.rotateZ(Math.PI/2);const T=new H(_,r.darkTimber);T.position.set(t.cx,e+h+.04,t.cz),T.rotation.y=Math.atan2(-t.uz,t.ux),i.add(T);const I=t.lenU*.5-.02,U=t.lenV*.5,F=c(-I,-U,e),W=c(-I,+U,e),k=c(-I,0,e+h),N=c(+I,+U,e),G=c(+I,-U,e),q=c(+I,0,e+h),V=new qe,z=new Float32Array([...W,...F,...k,...G,...N,...q]),$=new Float32Array([0,0,U*2/3.5,0,U/3.5,h/3.5,0,0,U*2/3.5,0,U/3.5,h/3.5]);V.setAttribute("position",new Le(z,3)),V.setAttribute("uv",new Le($,2)),V.computeVertexNormals();const lt=s.clone();lt.side=nn;const Y=new H(V,lt);if(Y.castShadow=!0,Y.receiveShadow=!0,i.add(Y),a){const it=c(t.lenU*.22,t.lenV*.16,e+h*.65),tt=new fe;tt.position.set(it[0],it[1],it[2]);const at=new H(new te(.42,.48,2.25,10),r.lintelStone);at.position.y=.9,at.castShadow=!0,tt.add(at);const wt=new H(new en(.62,.72,10),o);wt.position.y=2.3,wt.castShadow=!0,tt.add(wt);const Ct=new H(new gn(.11,7,7),r.lintelStone);Ct.position.y=2.7,tt.add(Ct),i.add(tt)}}function Mg(i,t,e,n,o,s){const r=new ln;t.forEach(([f,g],x)=>{x===0?r.moveTo(f,-g):r.lineTo(f,-g)}),r.closePath();for(const f of e){const g=new qs;f.forEach(([x,p],m)=>{m===0?g.moveTo(x,-p):g.lineTo(x,-p)}),g.closePath(),r.holes.push(g)}const a=new An(r,{depth:.36,bevelEnabled:!0,bevelThickness:.14,bevelSize:.28,bevelSegments:2});a.rotateX(-Math.PI/2);const l=a.attributes.position,d=a.attributes.uv;for(let f=0;f<l.count;f++)d.setXY(f,l.getX(f)/3.4,l.getZ(f)/3.4);d.needsUpdate=!0;const u=new H(a,o);u.position.y=n-.04,u.castShadow=!0,u.receiveShadow=!0,i.add(u);const h=new An(r,{depth:.16,bevelEnabled:!0,bevelThickness:.02,bevelSize:.18,bevelSegments:1});h.rotateX(-Math.PI/2);const c=new H(h,s.darkTimber);c.position.y=n-.14,i.add(c)}function Sg(i,t,e,n,o,s,r,a,l,d){const[u,h]=t,[c,f]=e,g=c-u,x=f-h,p=Math.hypot(g,x);if(p<3.4)return;const m=x/p,S=-g/p,M=Math.atan2(m,S),v=(E,P,w=.05)=>{const _=u+g*E+m*w,T=h+x*E+S*w,I=new fe;return I.position.set(_,P,T),I.rotation.y=M,I};if(r){const E=v(.5,n,.04),P=d?1.85:1.15,w=d?2.75:2.15,_=P+.44,T=new H(new ue(_,w+.18,.24),a.lintelStone);T.position.set(0,(w+.18)*.5-.15,.04),E.add(T);const I=new H(new te(_*.5,_*.5,.24,14,1,!1,0,Math.PI),a.lintelStone);I.rotation.z=Math.PI/2,I.rotation.x=Math.PI/2,I.position.set(0,w-.02,.04),E.add(I);const U=new H(new ue(P,w-.05,.08),a.oakDoor);U.position.set(0,(w-.05)*.5-.15,.15),E.add(U);const F=new H(new te(P*.5,P*.5,.08,12,1,!1,0,Math.PI),a.oakDoor);F.rotation.z=Math.PI/2,F.rotation.x=Math.PI/2,F.position.set(0,w-.16,.15),E.add(F),i.add(E)}if(d||s<1)return;const C=Math.max(1,Math.min(4,Math.floor((p-1.4)/3.4))),b=Math.min(s,4);for(let E=1;E<b;E++){const P=n+E*2.85+.55;if(!(P+.85>o))for(let w=0;w<C;w++){const _=(w+1)/(C+1),T=v(_,P,.04),I=.82,U=1.18,F=new H(new ue(I+.24,.12,.24),a.lintelStone);F.position.set(0,-U*.5-.04,.08),T.add(F);const W=new H(new ue(I+.28,.16,.2),a.lintelStone);W.position.set(0,U*.5+.06,.05),T.add(W);const k=new H(new ue(I,U,.06),a.darkGlass);k.position.set(0,0,.03),T.add(k);const N=new H(new ue(.05,U,.09),a.darkTimber);N.position.set(0,0,.05),T.add(N);const G=new H(new ue(I,.05,.09),a.darkTimber);G.position.set(0,.12,.05),T.add(G);const q=.32,V=new H(new ue(q,U-.04,.05),l);V.position.set(-I*.5-q*.5-.02,0,.07),T.add(V);const z=new H(new ue(q,U-.04,.05),l);if(z.position.set(I*.5+q*.5+.02,0,.07),T.add(z),r&&E===1&&w===Math.floor(C/2)){const $=new H(new ue(1.7,.1,.65),a.lintelStone);$.position.set(0,-U*.5-.08,.32),T.add($);const lt=new H(new ue(1.7,.05,.05),a.iron);lt.position.set(0,-U*.5+.78,.6),T.add(lt);for(let tt=-3;tt<=3;tt++){const at=new H(new ue(.035,.86,.035),a.iron);at.position.set(tt*.25,-U*.5+.35,.6),T.add(at)}const Y=new H(new ue(.04,.05,.6),a.iron);Y.position.set(-.83,-U*.5+.78,.32),T.add(Y);const it=Y.clone();it.position.x=.83,T.add(it)}i.add(T)}}}function yg(i,t,e,n){const r=t.cx-t.ux*(t.lenU*.42),a=t.cz-t.uz*(t.lenU*.42),l=new fe;l.position.set(r,e-2,a),l.rotation.y=Math.atan2(-t.uz,t.ux);const d=n.churchStone.map.clone(),u=n.churchStone.bumpMap.clone();d.repeat.set(1.3,4),u.repeat.set(1.3,4),d.needsUpdate=!0,u.needsUpdate=!0;const h=new Mt({map:d,bumpMap:u,bumpScale:.09,roughness:.9}),c=new H(new ue(4.3,13.8+2,4.3),h);c.position.y=(13.8+2)*.5,c.castShadow=!0,c.receiveShadow=!0,l.add(c);const f=new H(new ue(4.3+.32,.28,4.3+.32),n.lintelStone);f.position.y=13.8-1.15,l.add(f);const g=13.8+.25;for(let M=0;M<4;M++){const v=new fe;v.rotation.y=M*Math.PI/2;for(const C of[-.82,.82]){const b=new H(new ue(.92,1.55,.14),n.belfryDark);b.position.set(C,g,4.3*.5+.02),v.add(b);const E=new H(new te(.46,.46,.14,10,1,!1,0,Math.PI),n.belfryDark);E.rotation.z=Math.PI/2,E.rotation.x=Math.PI/2,E.position.set(C,g+.77,4.3*.5+.02),v.add(E)}l.add(v)}const x=Yn(n.roofs[0],2,2),p=new H(new en(4.3*.79,4.4,4),x);p.rotation.y=Math.PI/4,p.position.y=13.8+2+2.2-.12,p.castShadow=!0,l.add(p);const m=new H(new ue(.11,1.65,.11),n.iron);m.position.y=13.8+2+4.4+.45,l.add(m);const S=new H(new ue(.95,.11,.11),n.iron);S.position.y=13.8+2+4.4+.8,l.add(S),i.add(l)}function wg(i,t,e,n){const o=new fe;o.name="village_buildings",i.add(o);const s=new Map,r=[],a=[],l=[];for(const d of t.buildings){const u=new fe;u.name=`building_${d.id}`,u.userData={buildingId:d.id};let h=null,c=new Map,f=-1/0,g=null,x=null;if(mg(d)){const C=gg(u,d,e,n,r,a);c=C.walls,h=C.mainFacade,f=C.buildingMaxY,g=C.customStyleLabel,x=C.customFocus||null,C.lanternRef&&l.push(C.lanternRef),C.lanternRefs&&l.push(...C.lanternRefs)}else{const C=d.isChurch?n.churchStone:n.stones[d.stoneVariant%n.stones.length],b=n.roofs[d.roofVariant%n.roofs.length],E=n.shutterColors[d.stoneVariant%n.shutterColors.length],P=[...d.parts].sort((w,_)=>{if(d.isChurch)return _.area-w.area;const T=w.floors*100+w.area;return _.floors*100+_.area-T})[0];for(const w of d.parts){const _=w.exterior;if(!_||_.length<3)continue;const T=_.map(([V,z])=>e(V,z)),I=Math.min(...T),U=Math.max(...T),F=T.reduce((V,z)=>V+z,0)/T.length,W=I-3.6;let k,N=!0;if(d.isChurch)k=F+6.8;else if(w.floors===0)k=U+1.35,N=!1;else if(d.condition==="declined")k=F+Math.max(2.1,w.floors*2.05),N=!1;else{const V=d.use==="2_agriculture"||d.use==="3_industrial"?2.65:2.95;k=U+.4+w.floors*V}k>f&&(f=k),a.push({buildingId:d.id,exterior:_,holes:w.holes||[],minX:Math.min(..._.map(V=>V[0])),maxX:Math.max(..._.map(V=>V[0])),minZ:Math.min(..._.map(V=>V[1])),maxZ:Math.max(..._.map(V=>V[1]))});let G=-1;if(w===P&&w.floors>=1&&d.condition!=="declined"){if(d.entrance){let V=1/0;for(let z=0;z<_.length;z++){const $=_[z],lt=_[(z+1)%_.length];if(Math.hypot(lt[0]-$[0],lt[1]-$[1])<2.2)continue;const it=Dl(d.entrance[0],d.entrance[1],$[0],$[1],lt[0],lt[1]);it<V&&(V=it,G=z)}}if(G===-1){let V=-1;for(let z=0;z<_.length;z++){const $=_[z],lt=_[(z+1)%_.length],Y=Math.hypot(lt[0]-$[0],lt[1]-$[1]);Y>V&&(V=Y,G=z)}}}const q=new Mt({map:C.map,bumpMap:C.bumpMap,bumpScale:.08,roughness:.92,metalness:.02});for(let V=0;V<_.length;V++){const z=_[V],$=_[(V+1)%_.length],lt=Math.hypot($[0]-z[0],$[1]-z[1]);if(lt<.05)continue;const Y=V===G,it=`${w.id}_e${V}`,tt=($[1]-z[1])/lt,at=-($[0]-z[0])/lt,wt=(z[0]+$[0])*.5,Ct=(z[1]+$[1])*.5,Tt=e(wt,Ct),It=Vr(z,$,W,k,3.5,!1),dt=new H(It,q);dt.castShadow=!0,dt.receiveShadow=!0,dt.userData={buildingId:d.id,wallKey:it,isMainFacade:Y},u.add(dt),r.push(dt);const K=Vr(z,$,Tt-.15,k,3.5,!0),D=new H(K,new Mt({visible:!1}));D.position.set(tt*.035,0,at*.035),D.visible=!1,D.userData={buildingId:d.id,wallKey:it,isPhotoOverlay:!0},u.add(D);const ht=new fe;if(ht.userData={buildingId:d.id,wallKey:it,isFacadeDetail:!0,isMainDetail:Y},w.floors>=1&&d.condition!=="declined"&&lt>=3.4){const gt=(e(z[0],z[1])+e($[0],$[1]))*.5;Sg(ht,z,$,gt,k,w.floors,Y,n,E,d.isChurch)}u.add(ht);const nt={wallKey:it,label:Y?`Fachada principal · ${Il(tt,at,lt)}`:Il(tt,at,lt),mesh:dt,overlayMesh:D,decGroup:ht,width:lt,height:k-(Tt-.15),midX:wt,midZ:Ct,midGroundY:Tt,nx:tt,nz:at,hasPhoto:!1,photoDataUrl:null};c.set(it,nt),Y&&(h=nt)}for(const V of w.holes||[])for(let z=0;z<V.length;z++){const $=V[z],lt=V[(z+1)%V.length];if(Math.hypot(lt[0]-$[0],lt[1]-$[1])<.05)continue;const Y=Vr($,lt,W,k,3.5,!1),it=new H(Y,q);it.castShadow=!0,it.receiveShadow=!0,it.userData={buildingId:d.id},u.add(it),r.push(it)}if(N){const V=_g(_),z=xg(_),$=V.area>0?z/V.area:0,lt=Yn(b,1,1);if((!w.holes||w.holes.length===0)&&$>.72){const Y=d.isChurch?.62:.44,it=!d.isChurch&&w===P&&d.use==="1_residential";vg(u,V,k,Y,lt,q,n,it)}else Mg(u,_,w.holes||[],k,lt,n);d.isChurch&&w===P&&yg(u,V,F,n)}else{const V=new ln;_.forEach(([lt,Y],it)=>{it===0?V.moveTo(lt,-Y):V.lineTo(lt,-Y)}),V.closePath();const z=new $n(V);z.rotateX(-Math.PI/2);const $=new H(z,n.lintelStone);$.position.y=k+.02,$.receiveShadow=!0,u.add($)}}}const p=new Li().setFromObject(u),m=new Z,S=new Z;p.getSize(m),p.getCenter(S);const M=new cu(new ue(m.x+.65,m.y+.65,m.z+.65)),v=new qd(M,n.highlightLineMat);v.position.copy(S),v.visible=!1,i.add(v),o.add(u),s.set(d.id,{data:d,group:u,highlightMesh:v,walls:c,mainFacade:h,customStyleLabel:g,customFocus:x,centerX:S.x,centerZ:S.z,topY:f})}return{buildingsGroup:o,buildingsMap:s,clickableMeshes:r,collisionPolys:a,setLanternGlow(d){for(const u of l)u.glassMat.emissiveIntensity=.18+d*2.4,u.light.intensity=d*12},isBlocked(d,u,h=.65){for(const c of a)if(!(d<c.minX-h||d>c.maxX+h||u<c.minZ-h||u>c.maxZ+h)){if(Pl(d,u,c.exterior)){let f=!1;for(const g of c.holes)if(Pl(d,u,g)){f=!0;break}if(!f)return!0}for(let f=0;f<c.exterior.length;f++){const g=c.exterior[f],x=c.exterior[(f+1)%c.exterior.length];if(Dl(d,u,g[0],g[1],x[0],x[1])<h)return!0}}return!1}}}function Ll(i){let t=0;for(const r of i){const a=r.index?r.toNonIndexed():r;t+=a.attributes.position.count}const e=new Float32Array(t*3),n=new Float32Array(t*3);let o=0;for(const r of i){const a=r.index?r.toNonIndexed():r;a.attributes.normal||a.computeVertexNormals();const l=a.attributes.position.array,d=a.attributes.normal.array;e.set(l,o),n.set(d,o),o+=l.length}const s=new qe;return s.setAttribute("position",new Le(e,3)),s.setAttribute("normal",new Le(n,3)),s}function bg(i,t,e,n){const o=new fe;o.name="vegetation_and_props",i.add(o);const s=t.trees||[],r=s.filter(p=>p.t===0),a=s.filter(p=>p.t!==0);if(r.length>0){const p=new te(.16,.34,4.2,6);p.translate(0,2.1,0);const m=new Mt({color:6045228,roughness:.95}),S=new en(2.3,3.6,7);S.translate(0,4.2,0);const M=new en(1.85,3.3,7);M.translate(0,6.2,0);const v=new en(1.25,2.8,7);v.translate(0,8,0);const C=Ll([S,M,v]),b=new Mt({color:3099442,roughness:.9,flatShading:!0}),E=new ws(p,m,r.length),P=new ws(C,b,r.length);E.castShadow=!1,P.castShadow=!0,P.receiveShadow=!0;const w=new xn,_=new Ge;r.forEach((T,I)=>{const U=e(T.x,T.z)-.35;w.position.set(T.x,U,T.z),w.rotation.set(0,T.r||0,0),w.scale.set(T.s*.95,T.s*1.12,T.s*.95),w.updateMatrix(),E.setMatrixAt(I,w.matrix),P.setMatrixAt(I,w.matrix);const F=.85+I*37%100/300;_.setRGB(.18*F,.3*F,.19*F),P.setColorAt(I,_)}),E.instanceMatrix.needsUpdate=!0,P.instanceMatrix.needsUpdate=!0,P.instanceColor&&(P.instanceColor.needsUpdate=!0),o.add(E),o.add(P)}if(a.length>0){const p=new te(.18,.32,3,6);p.translate(0,1.5,0);const m=new Mt({color:5193262,roughness:.96}),S=new Pi(2.2,0);S.translate(0,4.2,0);const M=new Pi(1.55,0);M.translate(1.1,3.8,.4);const v=new Pi(1.45,0);v.translate(-1,3.7,-.5);const C=Ll([S,M,v]),b=new Mt({color:16777215,roughness:.92,flatShading:!0}),E=new ws(p,m,a.length),P=new ws(C,b,a.length);P.castShadow=!0,P.receiveShadow=!0;const w=new xn,_=new Ge;a.forEach((T,I)=>{const U=e(T.x,T.z)-.35;w.position.set(T.x,U,T.z),w.rotation.set(0,T.r||0,0),w.scale.set(T.s*.92,T.s*.88,T.s*.92),w.updateMatrix(),E.setMatrixAt(I,w.matrix),P.setMatrixAt(I,w.matrix);const F=I*53%100/100;_.setRGB(.27+F*.14,.38+F*.1,.18+F*.04),P.setColorAt(I,_)}),E.instanceMatrix.needsUpdate=!0,P.instanceMatrix.needsUpdate=!0,P.instanceColor&&(P.instanceColor.needsUpdate=!0),o.add(E),o.add(P)}const l=new Mt({color:2369064,roughness:.55,metalness:.7}),d=new Mt({color:16770224,emissive:16757575,emissiveIntensity:.15,roughness:.3}),u=[],h=[[-25,22],[-12,12],[2,2],[12,-14],[20,-34],[18,-56],[8,-76],[-16,40]],c=[];for(const[p,m]of h){let S=p,M=m;if(n(S,M,1.3)){let _=!1;for(let T=2;T<=12&&!_;T+=2)for(let I=0;I<8;I++){const U=I/8*Math.PI*2,F=p+Math.cos(U)*T,W=m+Math.sin(U)*T;if(!n(F,W,1.3)){S=F,M=W,_=!0;break}}if(!_)continue}const v=e(S,M),C=new fe;C.position.set(S,v,M);const b=new H(new te(.055,.085,3.6,8),l);b.position.y=1.8,b.castShadow=!0,C.add(b);const E=new H(new ue(.55,.06,.06),l);E.position.set(.25,3.55,0),C.add(E);const P=new H(new en(.24,.18,4),l);P.rotation.y=Math.PI/4,P.position.set(.48,3.5,0),C.add(P);const w=new H(new ue(.22,.28,.22),d);if(w.position.set(.48,3.28,0),C.add(w),c.length<4){const _=new ri(16758880,0,22,1.6);_.position.set(.48,3.25,0),C.add(_),u.push(_)}o.add(C),c.push([S,M])}const f=t.spawn,g=[[3,-4.5],[-3.2,-4],[3.8,3],[-3.8,3]];let x=null;for(const[p,m]of g){const S=f.x+p,M=f.z+m;if(!n(S,M,1.2)){x=[S,M];break}}if(x){const[p,m]=x,S=e(p,m),M=new fe;M.position.set(p,S,m),M.rotation.y=f.yaw+Math.PI*.12;const v=new Mt({color:4928804,roughness:.9}),C=new H(new te(.06,.075,2,8),v);C.position.y=1,C.castShadow=!0,M.add(C);const b=document.createElement("canvas");b.width=512,b.height=192;const E=b.getContext("2d");E.fillStyle="#3d2c1e",E.fillRect(0,0,b.width,b.height),E.strokeStyle="#c8a97a",E.lineWidth=8,E.strokeRect(12,12,b.width-24,b.height-24),E.fillStyle="#f5ebd6",E.font="bold 46px Georgia, serif",E.textAlign="center",E.fillText("LIGÜERRE DE ARA",256,88),E.fillStyle="#d9b578",E.font="600 26px system-ui, sans-serif",E.fillText("FISCAL · SOBRARBE · 723 m",256,138);const P=new ve(b);P.colorSpace=$e;const w=new Mt({map:P,roughness:.78}),_=new H(new ue(1.55,.58,.08),v);_.position.y=1.75,_.castShadow=!0,M.add(_);const T=new H(new In(1.5,.54),w);T.position.set(0,1.75,.045),M.add(T);const I=new H(new In(1.5,.54),w);I.position.set(0,1.75,-.045),I.rotation.y=Math.PI,M.add(I),o.add(M)}return{setLanternGlow(p){d.emissiveIntensity=.15+p*2.2;for(const m of u)m.intensity=p*14}}}const mo=1.68,Wr=1.5,Xr=4.4,Ul=2.2,Tg=9.5,Yr=-.2,Fl=.42,Nl=18,Ol=.65,Eg=.85;function Ag(i,t,e,n,o,s,r={}){const a=r.character||null,l=r.onModeChange||null,d=o.x,u=o.z,h=e(d,u),c={mode:"third",lastWalkMode:"third",pos:new Z(d,h+mo,u),groundPos:{x:d,z:u},yaw:o.yaw||0,charYaw:o.yaw||0,pitch:Yr,cameraDist:Xr,currentCamDist:Xr,camPos:new Z,bobPhase:0,pointerLocked:!1,dragging:!1,dragMoved:0,lastX:0,lastY:0,keys:new Set,transition:null};i.rotation.order="YXZ";const f=new Z(0,1,0),g={pos:new Z,safeDist:Xr};function x(z,$=c.mode){return $==="third"?Math.max(-1.15,Math.min(.55,z)):Math.max(-1.42,Math.min(1.42,z))}function p(z){return z==="walk"?c.lastWalkMode||"third":z==="third"||z==="first"||z==="drone"?z:c.lastWalkMode||"third"}function m(z,$){let lt=($-z+Math.PI)%(Math.PI*2)-Math.PI;return lt<-Math.PI&&(lt+=Math.PI*2),lt}function S(z,$,lt){const it=e(z-.35,$),tt=e(z+.35,$),at=e(z,$-.35),wt=e(z,$+.35);return lt.set(it-tt,2*.35,at-wt).normalize()}function M(z,$){const lt=Math.cos($);return{x:-Math.sin(z)*lt,y:Math.sin($),z:-Math.cos(z)*lt}}function v(z,$,lt,Y,it,tt){const at=M(Y,it);let wt=0;for(let Ct=1;Ct<=Nl;Ct++){const Tt=.08+.92*Ct/Nl,It=tt*Tt,dt=z-at.x*It,K=$-at.y*It,D=lt-at.z*It;if(n(dt,D,Fl)||K<e(dt,D)+Fl)return Math.max(Ol,wt||Ol);wt=It}return tt}function C(z,$,lt,Y,it,tt){const wt=e(z,$)+Wr,Ct=v(z,wt,$,lt,Y,it),Tt=M(lt,Y),It=z-Tt.x*Ct,dt=$-Tt.z*Ct,K=Math.max(wt-Tt.y*Ct,e(It,dt)+.35);return tt.pos.set(It,K,dt),tt.safeDist=Ct,tt}function b(z,$,lt=.85){let Y=Math.max(-460,Math.min(460,z)),it=Math.max(-460,Math.min(460,$));if(!n(Y,it,lt))return{x:Y,z:it};for(let tt=2;tt<=24;tt+=2)for(let at=0;at<12;at++){const wt=at/12*Math.PI*2,Ct=Math.max(-460,Math.min(460,Y+Math.cos(wt)*tt)),Tt=Math.max(-460,Math.min(460,it+Math.sin(wt)*tt));if(!n(Ct,Tt,lt))return{x:Ct,z:Tt}}return{x:o.x,z:o.z}}function E(){const z=document.getElementById("crosshair");z&&z.classList.toggle("hidden",!(c.pointerLocked&&c.mode==="first"))}function P(z,$,lt){if(!a)return;const Y=c.mode==="drone"?c.groundPos.x:c.pos.x,it=c.mode==="drone"?c.groundPos.z:c.pos.z,tt=e(Y,it);S(Y,it,f),a.setPose(Y,tt,it,c.charYaw,f),a.update(z,{speed:$,maxWalkSpeed:5.6,isSprinting:lt});const at=c.mode==="first"||c.mode==="third"&&c.currentCamDist<Eg;a.setVisible(!at)}function w(z){const $=p(z);if(c.mode===$)return;const lt=c.mode;if(c.mode=$,($==="third"||$==="first")&&(c.lastWalkMode=$),c.transition=null,E(),$==="drone"){const Y=lt==="drone"?c.groundPos.x:c.pos.x,it=lt==="drone"?c.groundPos.z:c.pos.z;c.groundPos.x=Y,c.groundPos.z=it;const tt=new Z(Y-45,Math.max(e(Y,it)+58,75),it+65),at=0,wt=-10,Ct=at-tt.x,Tt=wt-tt.z,It=Math.atan2(-Ct,-Tt),dt=Math.hypot(Ct,Tt),K=e(at,wt)-tt.y,D=x(Math.atan2(K,dt),"drone");c.transition={kind:"drone",fromPos:i.position.clone(),toPos:tt,fromYaw:c.yaw,toYaw:It,fromPitch:c.pitch,toPitch:D,t:0,dur:.9};return}if(lt==="drone"){const Y=Math.max(-440,Math.min(440,c.pos.x)),it=Math.max(-440,Math.min(440,c.pos.z)),tt=b(Y,it,.9),at=e(tt.x,tt.z),wt=$==="third"?Yr:-.02;c.groundPos.x=tt.x,c.groundPos.z=tt.z,c.charYaw=c.yaw;const Ct=new Z(tt.x,at+mo,tt.z),Tt=$==="third"?C(tt.x,tt.z,c.yaw,wt,c.cameraDist,g).pos.clone():Ct.clone();c.pos.copy(Ct),c.currentCamDist=$==="third"?g.safeDist:0,c.transition={kind:"cam-to-ground",fromPos:i.position.clone(),toPos:Tt,fromYaw:c.yaw,toYaw:c.yaw,fromPitch:c.pitch,toPitch:wt,t:0,dur:.75};return}if($==="third"){c.charYaw=c.yaw;const Y=c.pitch>-.08&&c.pitch<.14?Yr:x(c.pitch,"third");Math.abs(Y-c.pitch)>.01&&(c.transition={kind:"pitch",fromPitch:c.pitch,toPitch:Y,t:0,dur:.3})}else{const Y=Math.max(-.5,x(c.pitch,"first"));Math.abs(Y-c.pitch)>.01&&(c.transition={kind:"pitch",fromPitch:c.pitch,toPitch:Y,t:0,dur:.25})}}function _(z,$,lt=null,Y=null,it=!1){const tt=c.mode;it&&c.mode==="drone"&&(c.mode=c.lastWalkMode||"third",E(),l&&l(c.mode,!1));const at=Math.max(-460,Math.min(460,z)),wt=Math.max(-460,Math.min(460,$)),Ct=c.mode==="drone"?{x:at,z:wt}:b(at,wt,.85),Tt=e(Ct.x,Ct.z),It=lt!==null?lt:c.yaw;let dt=c.pitch;if(Y!==null&&(dt=c.mode==="third"?Math.max(-.65,Math.min(.25,Y-.14)):Y),dt=x(dt,c.mode),c.mode==="drone"){const ht=Math.max(Tt+28,c.pos.y);c.transition={kind:"drone",fromPos:i.position.clone(),toPos:new Z(Ct.x,ht,Ct.z),fromYaw:c.yaw,toYaw:It,fromPitch:c.pitch,toPitch:dt,t:0,dur:.6};return}c.groundPos.x=Ct.x,c.groundPos.z=Ct.z;const K=c.charYaw;lt!==null&&tt==="drone"&&(c.charYaw=It);const D=new Z(Ct.x,Tt+mo,Ct.z);if(tt==="drone"){const ht=c.mode==="third"?C(Ct.x,Ct.z,It,dt,c.cameraDist,g).pos.clone():D.clone();c.pos.copy(D),c.currentCamDist=c.mode==="third"?g.safeDist:0,c.transition={kind:"cam-to-ground",fromPos:i.position.clone(),toPos:ht,fromYaw:c.yaw,toYaw:It,fromPitch:c.pitch,toPitch:dt,t:0,dur:.65};return}c.transition={kind:"player",fromPos:c.pos.clone(),toPos:D,fromYaw:c.yaw,toYaw:It,fromCharYaw:K,toCharYaw:It,fromPitch:c.pitch,toPitch:dt,t:0,dur:.6}}function T(){if(t.requestPointerLock)try{t.requestPointerLock()}catch{}}const I=z=>{if(z.target&&(z.target.tagName==="INPUT"||z.target.tagName==="TEXTAREA"))return;if((z.code==="KeyV"||!z.ctrlKey&&!z.metaKey&&!z.altKey&&z.key&&z.key.toLowerCase()==="v")&&!z.repeat){c.mode==="drone"?w("third"):w(c.mode==="third"?"first":"third"),l&&l(c.mode,!0);return}["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(z.code)&&z.preventDefault(),c.keys.add(z.code)},U=z=>c.keys.delete(z.code);window.addEventListener("keydown",I),window.addEventListener("keyup",U),window.addEventListener("blur",()=>c.keys.clear());const F=()=>{c.pointerLocked=document.pointerLockElement===t,document.body.classList.toggle("pointer-locked",c.pointerLocked),E()};document.addEventListener("pointerlockchange",F);const W=z=>{z.button!==0&&z.pointerType==="mouse"||(c.dragging=!0,c.dragMoved=0,c.lastX=z.clientX,c.lastY=z.clientY)},k=z=>{if(c.pointerLocked){c.yaw-=z.movementX*.0024,c.pitch=x(c.pitch-z.movementY*.0024),c.transition=null;return}if(!c.dragging)return;const $=z.clientX-c.lastX,lt=z.clientY-c.lastY;c.lastX=z.clientX,c.lastY=z.clientY,c.dragMoved+=Math.hypot($,lt),c.dragMoved>3&&(c.yaw-=$*.0042,c.pitch=x(c.pitch-lt*.0042),c.transition=null)},N=z=>{const $=c.dragging&&c.dragMoved<6;c.dragging=!1,$&&s&&s(z.clientX,z.clientY)};t.addEventListener("pointerdown",W),window.addEventListener("pointermove",k),window.addEventListener("pointerup",N),t.addEventListener("dblclick",()=>T());const G=z=>{if(c.mode==="third"){z.preventDefault(),c.cameraDist=Math.max(Ul,Math.min(Tg,c.cameraDist+Math.sign(z.deltaY)*.55));return}if(c.mode!=="drone")return;z.preventDefault();const $=new Z(-Math.sin(c.yaw),0,-Math.cos(c.yaw)),lt=-Math.sign(z.deltaY)*10;c.pos.addScaledVector($,lt*.6),c.pos.y=Math.max(e(c.pos.x,c.pos.z)+4,Math.min(900,c.pos.y+Math.sign(z.deltaY)*4))};t.addEventListener("wheel",G,{passive:!1});function q(z){const $=Math.max(0,Math.min(.05,z)),lt=c.pos.x,Y=c.pos.z;let it=null;if(c.transition){c.transition.t+=$;const nt=Math.min(1,c.transition.t/c.transition.dur),gt=1-Math.pow(1-nt,3);c.transition.kind==="pitch"?c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*gt:c.transition.kind==="cam-to-ground"?(it=c.camPos.lerpVectors(c.transition.fromPos,c.transition.toPos,gt),c.yaw=c.transition.fromYaw+m(c.transition.fromYaw,c.transition.toYaw)*gt,c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*gt):(c.pos.lerpVectors(c.transition.fromPos,c.transition.toPos,gt),c.yaw=c.transition.fromYaw+m(c.transition.fromYaw,c.transition.toYaw)*gt,c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*gt,c.transition.kind==="player"&&c.transition.fromCharYaw!==void 0&&(c.charYaw=c.transition.fromCharYaw+m(c.transition.fromCharYaw,c.transition.toCharYaw)*gt)),nt>=1&&(c.transition=null)}const tt=(c.keys.has("KeyW")||c.keys.has("ArrowUp")?1:0)-(c.keys.has("KeyS")||c.keys.has("ArrowDown")?1:0),at=(c.keys.has("KeyD")||c.keys.has("ArrowRight")?1:0)-(c.keys.has("KeyA")||c.keys.has("ArrowLeft")?1:0),wt=c.keys.has("ShiftLeft")||c.keys.has("ShiftRight"),Ct=-Math.sin(c.yaw),Tt=-Math.cos(c.yaw),It=Math.cos(c.yaw),dt=-Math.sin(c.yaw),K=c.mode==="third"||c.mode==="first",D=tt!==0||at!==0;if(D){c.transition=null,it=null;const nt=Math.hypot(tt,at)||1,gt=(Ct*tt+It*at)/nt,Et=(Tt*tt+dt*at)/nt,Ht=K?wt?12.5:5.6:wt?95:38,Lt=gt*Ht*$,L=Et*Ht*$;if(K){const R=Math.max(-465,Math.min(465,c.pos.x+Lt)),et=Math.max(-465,Math.min(465,c.pos.z+L));if(n(R,et,.7)?n(R,c.pos.z,.7)?n(c.pos.x,et,.7)||(c.pos.z=et):c.pos.x=R:(c.pos.x=R,c.pos.z=et),c.groundPos.x=c.pos.x,c.groundPos.z=c.pos.z,c.bobPhase+=$*(wt?12:7.5),c.mode==="third"){const mt=Math.atan2(-gt,-Et),vt=1-Math.exp(-12*$);c.charYaw+=m(c.charYaw,mt)*vt}else c.charYaw=c.yaw}else c.pos.x=Math.max(-3200,Math.min(3200,c.pos.x+Lt)),c.pos.z=Math.max(-3200,Math.min(3200,c.pos.z+L))}let ht=0;if(K){const nt=e(c.pos.x,c.pos.z),gt=c.mode==="first"&&D?Math.sin(c.bobPhase)*.045:0;if(c.pos.y=nt+mo+gt,(!c.transition||c.transition.kind==="pitch")&&(ht=Math.hypot(c.pos.x-lt,c.pos.z-Y)/Math.max($,1e-4)),it)i.position.copy(it);else if(c.mode==="third"){const Et=nt+Wr,Ht=v(c.pos.x,Et,c.pos.z,c.yaw,c.pitch,c.cameraDist),Lt=Ht<c.currentCamDist?22:7;c.currentCamDist+=(Ht-c.currentCamDist)*(1-Math.exp(-Lt*$)),Math.abs(Ht-c.currentCamDist)<.005&&(c.currentCamDist=Ht);const L=M(c.yaw,c.pitch),R=c.pos.x-L.x*c.currentCamDist,et=c.pos.z-L.z*c.currentCamDist,mt=Math.max(Et-L.y*c.currentCamDist,e(R,et)+.35);i.position.set(R,mt,et)}else if(c.currentCamDist>.02){c.currentCamDist+=(0-c.currentCamDist)*(1-Math.exp(-16*$)),c.currentCamDist<.02&&(c.currentCamDist=0);const Et=Math.min(1,c.currentCamDist/Math.max(Ul,.1)),Ht=nt+mo+(Wr-mo)*Et,Lt=M(c.yaw,c.pitch),L=c.pos.x-Lt.x*c.currentCamDist,R=c.pos.z-Lt.z*c.currentCamDist,et=Math.max(Ht-Lt.y*c.currentCamDist,e(L,R)+.35);i.position.set(L,et,R)}else c.currentCamDist=0,i.position.copy(c.pos)}else{const nt=(c.keys.has("Space")||c.keys.has("KeyE")?1:0)-(c.keys.has("KeyQ")||c.keys.has("KeyC")?1:0);nt!==0&&(c.transition=null,c.pos.y+=nt*(wt?75:32)*$);const gt=e(c.pos.x,c.pos.z)+4;c.pos.y<gt&&(c.pos.y=gt),c.pos.y>1200&&(c.pos.y=1200),i.position.copy(c.pos)}i.rotation.y=c.yaw,i.rotation.x=c.pitch,P($,ht,wt&&ht>7)}const V=C(c.pos.x,c.pos.z,c.yaw,c.pitch,c.cameraDist,g);return c.currentCamDist=V.safeDist,i.position.copy(V.pos),i.rotation.y=c.yaw,i.rotation.x=c.pitch,P(0,0,!1),{state:c,update:q,setMode:w,teleport:_,requestPointerLock:T,setVirtualKey(z,$){$?c.keys.add(z):c.keys.delete(z)},getHeadingDegrees(){let z=-c.yaw*180/Math.PI;return z=(z%360+360)%360,Math.round(z)}}}const Cg=new Z(0,1,0);function Wo(i,t,e){return i+(t-i)*e}function Rg(i,t,e){return Math.max(t,Math.min(e,i))}function Pg(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,128*.08,128/2,128/2,128*.5);n.addColorStop(0,"rgba(18, 20, 22, 0.48)"),n.addColorStop(.55,"rgba(18, 20, 22, 0.22)"),n.addColorStop(1,"rgba(18, 20, 22, 0.0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const o=new ve(t);return o.needsUpdate=!0,o}function Fe(i){return i.castShadow=!0,i.receiveShadow=!0,i}function Dg(){const i=new fe;i.name="pyrenean_hiker";const t=new fe;t.position.set(0,.04,0);const e=new Za({map:Pg(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),n=new H(new ec(.46,20),e);n.rotation.x=-Math.PI/2,t.add(n),i.add(t);const o=new fe;o.name="hiker_body",i.add(o);const s=new Mt({color:12868150,roughness:.82,metalness:.02}),r=new Mt({color:2896952,roughness:.86,metalness:.04}),a=new Mt({color:15261387,roughness:.9}),l=new Mt({color:6055512,roughness:.88,metalness:.02}),d=new Mt({color:4739396,roughness:.92}),u=new Mt({color:3877406,roughness:.84}),h=new Mt({color:13146962,roughness:.38,metalness:.65}),c=new Mt({color:14659725,roughness:.72}),f=new Mt({color:4665635,roughness:.9}),g=new Mt({color:1972760,roughness:.35}),x=new Mt({color:5135431,roughness:.86}),p=new Mt({color:12748102,roughness:.8}),m=new Mt({color:4613707,roughness:.86}),S=new Mt({color:3691068,roughness:.88}),M=new Mt({color:13736018,roughness:.78}),v=new Mt({color:8886679,roughness:.9}),C=new Mt({color:5145512,roughness:.35,metalness:.45}),b=new Mt({color:6505003,roughness:.82}),E=new Mt({color:10054983,roughness:.84}),P=new Mt({color:2039067,roughness:.96}),w=.89,_=new fe;_.position.set(0,w,0),o.add(_);const T=Fe(new H(new te(.155,.165,.15,14),l));T.scale.set(1.16,1,.78),T.position.set(0,-.02,0),_.add(T);const I=Fe(new H(new te(.162,.162,.042,16),u));I.scale.set(1.18,1,.8),I.position.set(0,.035,0),_.add(I);const U=Fe(new H(new ue(.056,.048,.022),h));U.position.set(0,.035,-.132),_.add(U);const F=new fe;F.position.set(0,.04,0),_.add(F);const W=Fe(new H(new te(.185,.155,.44,14),s));W.scale.set(1.18,1,.72),W.position.set(0,.22,0),F.add(W);const k=Fe(new H(new te(.162,.164,.055,14),s));k.scale.set(1.18,1,.74),k.position.set(0,.015,0),F.add(k);const N=Fe(new H(new te(.182,.19,.135,14),r));N.scale.set(1.19,1,.74),N.position.set(0,.375,0),F.add(N);const G=Fe(new H(new Wi(.088,.3,6,12),r));G.rotation.z=Math.PI/2,G.scale.set(1,1,.92),G.position.set(0,.4,.004),F.add(G);const q=Fe(new H(new te(.098,.118,.08,14),r));q.position.set(0,.465,.005),F.add(q);const V=Fe(new H(new te(.082,.092,.045,14),a));V.position.set(0,.495,.002),F.add(V);const z=new H(new ue(.016,.42,.014),r);z.position.set(0,.22,-.125),z.rotation.x=.048,F.add(z);const $=new H(new ue(.075,.014,.012),u);$.position.set(.095,.295,-.13),F.add($);for(const bt of[-1,1]){const O=Fe(new H(new ue(.044,.36,.022),M));O.position.set(bt*.112,.255,-.133),O.rotation.x=.045,F.add(O);const ut=Fe(new H(new ue(.046,.026,.22),M));ut.position.set(bt*.112,.456,.01),ut.rotation.x=-.12,F.add(ut);const J=new H(new ue(.048,.024,.028),u);J.position.set(bt*.112,.155,-.131),F.add(J)}const lt=new H(new ue(.22,.02,.018),u);lt.position.set(0,.31,-.143),F.add(lt);const Y=new fe;Y.name="backpack",Y.position.set(0,.255,.205),F.add(Y);const it=Fe(new H(new ue(.3,.38,.175),m));Y.add(it);for(const bt of[-1,1]){const O=Fe(new H(new te(.084,.084,.36,10),m));O.scale.set(.42,1,1),O.position.set(bt*.138,0,0),Y.add(O)}const tt=Fe(new H(new te(.095,.095,.32,12),S));tt.rotation.z=Math.PI/2,tt.scale.set(.85,1,1.05),tt.position.set(0,.185,.006),Y.add(tt);const at=Fe(new H(new ue(.22,.19,.055),S));at.position.set(0,-.04,.102),Y.add(at);for(const bt of[-1,1]){const O=Fe(new H(new ue(.028,.29,.016),M));O.position.set(bt*.082,.06,.13),Y.add(O);const ut=new H(new ue(.036,.028,.022),h);ut.position.set(bt*.082,-.02,.134),Y.add(ut);const J=Fe(new H(new ue(.028,.018,.13),M));J.position.set(bt*.082,.242,.045),J.rotation.x=.22,Y.add(J)}const wt=Fe(new H(new te(.056,.056,.34,12),v));wt.rotation.z=Math.PI/2,wt.position.set(0,-.225,.032),Y.add(wt);for(const bt of[-1,1]){const O=Fe(new H(new te(.061,.061,.022,12),M));O.rotation.z=Math.PI/2,O.position.set(bt*.085,-.225,.032),Y.add(O)}const Ct=Fe(new H(new ue(.045,.13,.115),r));Ct.position.set(.17,-.09,.005),Y.add(Ct);const Tt=Fe(new H(new te(.036,.036,.135,12),C));Tt.position.set(.174,-.015,.005),Y.add(Tt);const It=new H(new te(.021,.024,.028,10),u);It.position.set(.174,.064,.005),Y.add(It);const dt=new H(new ue(.085,.018,.018),u);dt.position.set(0,.258,-.03),Y.add(dt);const K=new fe;K.position.set(0,.5,0),F.add(K);const D=Fe(new H(new te(.056,.064,.11,12),c));D.position.set(0,.04,0),K.add(D);const ht=Fe(new H(new gn(.125,16,14),c));ht.scale.set(.94,1.06,.98),ht.position.set(0,.16,-.005),K.add(ht);for(const bt of[-1,1]){const O=Fe(new H(new gn(.026,8,8),c));O.scale.set(.6,1.1,.85),O.position.set(bt*.114,.155,.005),K.add(O)}const nt=Fe(new H(new gn(.022,8,8),c));nt.scale.set(.85,1.05,1.2),nt.position.set(0,.152,-.122),K.add(nt);for(const bt of[-1,1]){const O=new H(new gn(.013,8,8),g);O.position.set(bt*.042,.175,-.112),K.add(O);const ut=new H(new ue(.032,.01,.012),f);ut.position.set(bt*.042,.201,-.112),ut.rotation.z=bt*-.08,K.add(ut)}const gt=new H(new ue(.038,.009,.01),new Mt({color:10775638,roughness:.78}));gt.position.set(0,.116,-.114),K.add(gt);const Et=Fe(new H(new gn(.125,14,12,0,Math.PI*2,0,Math.PI*.62),f));Et.scale.set(.96,.96,.96),Et.rotation.x=1.06,Et.position.set(0,.154,.008),K.add(Et);const Ht=Fe(new H(new gn(.138,16,12,0,Math.PI*2,0,Math.PI*.54),x));Ht.scale.set(.99,.92,1.06),Ht.position.set(0,.207,.004),Ht.rotation.x=.02,K.add(Ht);const Lt=Fe(new H(new te(.138,.139,.028,16),p));Lt.scale.set(.99,1,1.06),Lt.position.set(0,.209,.004),Lt.rotation.x=.02,K.add(Lt);const L=Fe(new H(new te(.122,.129,.016,14,1,!1,Math.PI*.58,Math.PI*.84),x));L.scale.set(1.02,1,1.48),L.position.set(0,.199,-.02),L.rotation.x=.08,K.add(L);const R=new H(new gn(.016,8,6),p);R.position.set(0,.333,.006),K.add(R);function et(bt){const O=new fe;O.position.set(bt*.235,.4,0),F.add(O);const ut=Fe(new H(new gn(.058,12,10),r));O.add(ut);const J=Fe(new H(new Wi(.056,.21,6,10),s));J.position.set(0,-.14,0),O.add(J);const Q=new fe;Q.position.set(0,-.26,0),O.add(Q);const st=Fe(new H(new gn(.054,12,10),s));Q.add(st);const pt=Fe(new H(new Wi(.05,.18,6,10),s));pt.position.set(0,-.095,0),Q.add(pt);const St=Fe(new H(new te(.05,.045,.036,10),r));St.position.set(0,-.192,0),Q.add(St);const Zt=Fe(new H(new gn(.045,10,8),c));return Zt.scale.set(.84,1.12,.94),Zt.position.set(0,-.24,-.004),Q.add(Zt),{shoulder:O,elbow:Q}}const mt=et(-1),vt=et(1);function ft(bt){const O=new fe;O.position.set(bt*.105,-.02,0),_.add(O);const ut=Fe(new H(new gn(.074,12,10),l));O.add(ut);const J=Fe(new H(new Wi(.074,.3,6,10),l));J.position.set(0,-.21,0),O.add(J);const Q=new fe;Q.position.set(0,-.41,0),O.add(Q);const st=Fe(new H(new gn(.068,12,10),l));Q.add(st);const pt=Fe(new H(new ue(.092,.08,.036),d));pt.position.set(0,.012,-.056),Q.add(pt);const St=Fe(new H(new Wi(.062,.28,6,10),l));St.position.set(0,-.16,0),Q.add(St);const Zt=Fe(new H(new te(.066,.068,.048,12),E));Zt.position.set(0,-.322,.002),Q.add(Zt);const Yt=Fe(new H(new ue(.116,.1,.145),b));Yt.position.set(0,-.378,-.008),Q.add(Yt);const Vt=Fe(new H(new gn(.064,10,8),b));Vt.scale.set(.92,.72,1.38),Vt.position.set(0,-.398,-.092),Q.add(Vt);const ae=Fe(new H(new ue(.126,.04,.248),P));return ae.position.set(0,-.44,-.05),Q.add(ae),{hip:O,knee:Q}}const Xt=ft(-1),zt=ft(1);let Bt=0,ie=0,At=0,kt=0;const qt=new Po,ee=new Z(0,1,0);function Ft(bt,O,ut,J,Q){i.position.set(bt,O,ut),o.rotation.y=J,Q?(ee.copy(Q).normalize(),qt.setFromUnitVectors(Cg,ee),t.quaternion.copy(qt)):t.quaternion.identity()}function ot(bt,{speed:O=0,maxWalkSpeed:ut=5.6,isSprinting:J=!1}={}){const Q=Math.max(0,Math.min(.1,bt)),st=1-Math.exp(-10*Q);Bt+=(O-Bt)*st;const pt=J||Bt>ut*1.15?1:0;ie+=(pt-ie)*(1-Math.exp(-8*Q));const St=Rg(Bt/1.2,0,1);At+=Bt*Q*1.48,kt+=Q;const Zt=Wo(.56,.92,ie)*St,Yt=Wo(.58,1.05,ie)*St;Xt.hip.rotation.x=Math.sin(At)*Zt,zt.hip.rotation.x=Math.sin(At+Math.PI)*Zt,Xt.knee.rotation.x=-(Math.max(0,Math.cos(At))*Yt+.06*St),zt.knee.rotation.x=-(Math.max(0,Math.cos(At+Math.PI))*Yt+.06*St);const Vt=Wo(.44,.8,ie)*St;mt.shoulder.rotation.x=Math.sin(At+Math.PI)*Vt,vt.shoulder.rotation.x=Math.sin(At)*Vt,mt.shoulder.rotation.z=-.075-.03*ie*St,vt.shoulder.rotation.z=.075+.03*ie*St;const ae=Wo(.32,.68,ie);mt.elbow.rotation.x=.14+(.14+Math.max(0,Math.sin(At+Math.PI))*ae)*St,vt.elbow.rotation.x=.14+(.14+Math.max(0,Math.sin(At))*ae)*St;const Me=(Math.abs(Math.cos(At))*.032-.018)*St,ne=Math.sin(kt*2.1)*.008*(1-St);_.position.y=w+Me,_.rotation.z=Math.cos(At)*.032*St;const pe=-Wo(.06,.16,ie)*St;F.position.y=.04+ne,F.rotation.x=pe,F.rotation.y=Math.sin(At)*.09*St;const jt=Math.sin(kt*.65)*.06*(1-St);K.rotation.x=-pe*.72+Math.sin(kt*1.1)*.015*(1-St),K.rotation.y=-F.rotation.y*.65+jt}function Rt(bt){i.visible=bt}return{group:i,setPose:Ft,update:ot,setVisible:Rt}}function Ig(i,t,e){const n=i.getContext("2d"),o=t.minimapBbox,s=new Image;let r=!1;s.onload=()=>{r=!0},s.src="./data/ortho_minimap.jpg";function a(u,h){const c=(u-o.minX)/(o.maxX-o.minX),f=(h-o.minZ)/(o.maxZ-o.minZ);return[c*i.width,f*i.height]}function l(u,h){const c=i.getBoundingClientRect(),f=u/c.width,g=h/c.height;return[o.minX+f*(o.maxX-o.minX),o.minZ+g*(o.maxZ-o.minZ)]}i.addEventListener("click",u=>{const h=i.getBoundingClientRect(),[c,f]=l(u.clientX-h.left,u.clientY-h.top);e(c,f)});function d(u,h,c,f){const g=i.width,x=i.height;n.clearRect(0,0,g,x),r?(n.drawImage(s,0,0,g,x),n.fillStyle="rgba(12, 16, 18, 0.22)",n.fillRect(0,0,g,x)):(n.fillStyle="#252c28",n.fillRect(0,0,g,x));for(const E of t.buildings){const P=E.id===f;for(const w of E.parts)!w.exterior||w.exterior.length<3||(n.beginPath(),w.exterior.forEach(([_,T],I)=>{const[U,F]=a(_,T);I===0?n.moveTo(U,F):n.lineTo(U,F)}),n.closePath(),P?(n.fillStyle="rgba(217, 155, 82, 0.78)",n.strokeStyle="#ffffff",n.lineWidth=1.5):E.isChurch?(n.fillStyle="rgba(229, 173, 106, 0.65)",n.strokeStyle="rgba(255, 245, 224, 0.9)",n.lineWidth=1):(n.fillStyle="rgba(235, 226, 210, 0.42)",n.strokeStyle="rgba(20, 22, 24, 0.6)",n.lineWidth=.7),n.fill(),n.stroke())}const[p,m]=a(u,h),S=Math.max(8,Math.min(g-8,p)),M=Math.max(8,Math.min(x-8,m)),v=-Math.sin(c),C=-Math.cos(c),b=Math.atan2(C,v);n.save(),n.translate(S,M),n.rotate(b),n.beginPath(),n.moveTo(0,0),n.arc(0,0,22,-.45,.45),n.closePath(),n.fillStyle="rgba(217, 155, 82, 0.38)",n.fill(),n.restore(),n.beginPath(),n.arc(S,M,4.6,0,Math.PI*2),n.fillStyle="#d99b52",n.fill(),n.lineWidth=1.8,n.strokeStyle="#ffffff",n.stroke()}return{render:d}}const Lg=["N","NE","E","SE","S","SO","O","NO"];function Ug(i){const t=document.getElementById("loading-overlay"),e=document.getElementById("loading-status"),n=document.getElementById("loading-bar-fill"),o=document.getElementById("hud-header"),s=document.getElementById("hud-minimap-wrap"),r=document.getElementById("hud-toolbar"),a=document.getElementById("controls-hint"),l=document.getElementById("touch-controls"),d=document.getElementById("hud-alt"),u=document.getElementById("hud-compass"),h=document.getElementById("hud-deg"),c=document.getElementById("hud-zone"),f=document.getElementById("minimap-toggle-btn"),g=document.getElementById("poi-list"),x=document.getElementById("mode-third-btn"),p=document.getElementById("mode-first-btn"),m=document.getElementById("mode-drone-btn"),S=[...document.querySelectorAll(".time-btn")],M=document.getElementById("inspect-toggle-btn"),v=document.getElementById("immersive-btn"),C=document.getElementById("house-inspector"),b=document.getElementById("insp-close-btn"),E=document.getElementById("insp-id"),P=document.getElementById("insp-id-inline"),w=document.getElementById("insp-label"),_=document.getElementById("insp-ref"),T=document.getElementById("insp-use"),I=document.getElementById("insp-floors"),U=document.getElementById("insp-year"),F=document.getElementById("insp-wall"),W=document.getElementById("insp-style"),k=document.getElementById("insp-photo-input"),N=document.getElementById("insp-reset-photo-btn"),G=document.getElementById("insp-focus-btn"),q=document.getElementById("insp-photo-preview-wrap"),V=document.getElementById("insp-photo-preview"),z=document.getElementById("toast");let $=null,lt=null,Y=null;function it(K,D=2800){z.textContent=K,z.classList.remove("hidden"),clearTimeout($),$=setTimeout(()=>z.classList.add("hidden"),D)}function tt(K,D){n.style.width=`${K}%`,D&&(e.textContent=D)}function at(K){g.innerHTML="";for(const D of K){const ht=document.createElement("button");ht.type="button",ht.className="poi-btn",ht.textContent=D.name,ht.addEventListener("click",()=>i.onTeleportPoi(D)),g.appendChild(ht)}o.classList.remove("hidden"),s.classList.remove("hidden"),r.classList.remove("hidden"),a.classList.remove("hidden"),("ontouchstart"in window||window.innerWidth<=720)&&l.classList.remove("hidden"),t.classList.add("fade-out"),setTimeout(()=>t.classList.add("hidden"),500)}function wt(K,D,ht,nt){d.textContent=`${Math.round(K)} m`;const gt=Math.round(D/45)%8;u.textContent=Lg[gt],h.textContent=`${D}°`,c.textContent=ht==="drone"?"Vista aérea":nt}function Ct(K){x.classList.toggle("active",K==="third"),p.classList.toggle("active",K==="first"),m.classList.toggle("active",K==="drone")}function Tt(K){M.setAttribute("aria-pressed",K?"true":"false")}function It(K,D=null){const ht=D||K.mainFacade;lt=K.data.id,Y=ht?ht.wallKey:null;const nt=K.data;E.textContent=nt.id,P.textContent=nt.id,w.textContent=nt.label,_.textContent=nt.ref,T.textContent=nt.useLabel,I.textContent=nt.maxFloors===0?"Patio / muro":`${nt.maxFloors} ${nt.maxFloors===1?"planta":"plantas"}`,U.textContent=nt.year?`${nt.year}`:"—",F.textContent=ht?ht.label:"Sin pared editable";const gt=!!(ht&&ht.hasPhoto);W.textContent=gt?"Foto de prueba aplicada en esta pared":K.customStyleLabel?K.customStyleLabel:nt.condition==="declined"?"Ruina de piedra tradicional":"Piedra tradicional pirenaica",N.disabled=!gt,ht&&ht.photoDataUrl?(V.src=ht.photoDataUrl,q.classList.remove("hidden")):q.classList.add("hidden"),C.classList.remove("hidden"),window.innerWidth<=900&&(s.classList.add("collapsed"),f.textContent="+")}function dt(){lt=null,Y=null,C.classList.add("hidden")}f.addEventListener("click",()=>{const K=s.classList.toggle("collapsed");f.textContent=K?"+":"−"}),x.addEventListener("click",()=>{Ct("third"),i.onModeChange("third")}),p.addEventListener("click",()=>{Ct("first"),i.onModeChange("first")}),m.addEventListener("click",()=>{Ct("drone"),i.onModeChange("drone")});for(const K of S)K.addEventListener("click",()=>{S.forEach(D=>D.classList.remove("active")),K.classList.add("active"),i.onTimeChange(K.dataset.time)});M.addEventListener("click",()=>{i.onToggleInspect()}),v.addEventListener("click",()=>{i.onRequestImmersive(),it("Modo inmersivo: mueve el ratón libremente (ESC para salir)")}),b.addEventListener("click",()=>{dt(),i.onCloseInspector()}),k.addEventListener("change",K=>{const D=K.target.files&&K.target.files[0];!D||!lt||(i.onApplyPhoto(lt,Y,D),k.value="")}),N.addEventListener("click",()=>{lt&&i.onResetPhoto(lt,Y)}),G.addEventListener("click",()=>{lt&&i.onFocusBuilding(lt)});for(const K of l.querySelectorAll(".touch-btn")){const D=K.dataset.key;K.addEventListener("pointerdown",nt=>{nt.preventDefault(),i.onVirtualKey(D,!0)});const ht=()=>i.onVirtualKey(D,!1);K.addEventListener("pointerup",ht),K.addEventListener("pointercancel",ht),K.addEventListener("pointerleave",ht)}return{setProgress:tt,finishLoading:at,updateTelemetry:wt,setModeActive:Ct,setInspectMode:Tt,openInspector:It,closeInspector:dt,showToast:it}}const Fn={dawn:{zenith:3886456,horizon:15247484,fog:14461321,fogDensity:18e-5,sunColor:16757629,sunIntensity:1.55,sunPos:[2200,480,-1400],hemiSky:14264470,hemiGround:4932152,hemiIntensity:.68,exposure:1,lantern:.8},morning:{zenith:3962547,horizon:14149618,fog:13360616,fogDensity:13e-5,sunColor:16774108,sunIntensity:2.35,sunPos:[1800,1450,950],hemiSky:13361909,hemiGround:6052680,hemiIntensity:.85,exposure:1.05,lantern:0},noon:{zenith:3108016,horizon:13492720,fog:13229032,fogDensity:11e-5,sunColor:16777215,sunIntensity:2.6,sunPos:[350,2600,900],hemiSky:14479615,hemiGround:6447698,hemiIntensity:.92,exposure:1,lantern:0},dusk:{zenith:2503772,horizon:14649439,fog:10909803,fogDensity:17e-5,sunColor:16751196,sunIntensity:1.9,sunPos:[-2100,480,650],hemiSky:11963792,hemiGround:4537139,hemiIntensity:.82,exposure:1.12,lantern:1}};function Fg(){const i=new vi({side:Ln,depthWrite:!1,uniforms:{topColor:{value:new Ge(Fn.morning.zenith)},bottomColor:{value:new Ge(Fn.morning.horizon)},sunDir:{value:new Z(.6,.5,.3).normalize()},sunColor:{value:new Ge(16773590)}},vertexShader:`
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
    `}),t=new H(new gn(9500,32,18),i);return t.name="sky_dome",{mesh:t,mat:i}}async function Ng(){const i=document.getElementById("scene-canvas");let t=null,e=null,n=null,o=null,s=!1;const r=Ug({onModeChange:N=>{t&&t.setMode(N)},onTimeChange:N=>p(N),onTeleportPoi:N=>{t&&(t.teleport(N.x,N.z,N.yaw,N.pitch,!0),r.setModeActive(t.state.mode),r.showToast(`Ubicación: ${N.name}`))},onToggleInspect:()=>{if(s=!s,r.setInspectMode(s),e)for(const[N,G]of e.buildingsMap.entries())G.highlightMesh.visible=s||N===o;r.showToast(s?"Modo casas activo: haz clic en cualquier edificio para ver su código o probar una foto":"Resaltado de casas desactivado")},onRequestImmersive:()=>{t&&t.requestPointerLock()},onCloseInspector:()=>{if(o=null,e)for(const N of e.buildingsMap.values())N.highlightMesh.visible=s},onApplyPhoto:(N,G,q)=>P(N,G,q),onResetPhoto:(N,G)=>w(N,G),onFocusBuilding:N=>_(N),onVirtualKey:(N,G)=>{t&&t.setVirtualKey(N,G)}}),a=new b1({canvas:i,antialias:!0,powerPreference:"high-performance"});a.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),a.setSize(window.innerWidth,window.innerHeight),a.shadowMap.enabled=!0,a.shadowMap.type=Bl,a.toneMapping=Hl,a.toneMappingExposure=Fn.morning.exposure;const l=new kd;l.background=new Ge(Fn.morning.horizon);const d=new Ja(Fn.morning.fog,Fn.morning.fogDensity);l.fog=d;const u=new Bn(62,window.innerWidth/window.innerHeight,.3,16e3),h=Fg();l.add(h.mesh);const c=new Fu(Fn.morning.hemiSky,Fn.morning.hemiGround,Fn.morning.hemiIntensity);l.add(c);const f=new zu(Fn.morning.sunColor,Fn.morning.sunIntensity);f.position.set(...Fn.morning.sunPos),f.castShadow=!0,f.shadow.mapSize.width=2048,f.shadow.mapSize.height=2048,f.shadow.camera.near=200,f.shadow.camera.far=6e3;const g=240;f.shadow.camera.left=-g,f.shadow.camera.right=g,f.shadow.camera.top=g,f.shadow.camera.bottom=-g,f.shadow.bias=-45e-5,l.add(f);let x=null;function p(N){const G=Fn[N]||Fn.morning;h.mat.uniforms.topColor.value.setHex(G.zenith),h.mat.uniforms.bottomColor.value.setHex(G.horizon),h.mat.uniforms.sunDir.value.set(...G.sunPos).normalize(),h.mat.uniforms.sunColor.value.setHex(G.sunColor),l.background.setHex(G.horizon),d.color.setHex(G.fog),d.density=G.fogDensity,f.color.setHex(G.sunColor),f.intensity=G.sunIntensity,f.position.set(...G.sunPos),c.color.setHex(G.hemiSky),c.groundColor.setHex(G.hemiGround),c.intensity=G.hemiIntensity,a.toneMappingExposure=G.exposure,x&&x.setLanternGlow(G.lantern),e&&e.setLanternGlow&&e.setLanternGlow(G.lantern)}r.setProgress(18,"Generando texturas de piedra y losa pirenaica…");const m=E1();r.setProgress(38,"Descargando relieve IGN (Peña Canciás y Valle del Ara)…");const S=await O1(l,m);r.setProgress(68,"Cargando huellas reales del Catastro…");const M=await fetch("./data/village.json").then(N=>N.json());r.setProgress(82,"Levantando casas tradicionales e Iglesia de la Asunción…"),e=wg(l,M,S.getElevation,m),r.setProgress(92,"Plantando pinares y quejigales reales…"),x=bg(l,M,S.getElevation,e.isBlocked),p("morning");const v=new Gu,C=new Kt;function b(N,G=null){const q=e.buildingsMap.get(N);if(!q)return;o=N;for(const[z,$]of e.buildingsMap.entries())$.highlightMesh.visible=s||z===N;const V=G&&q.walls&&q.walls.get(G)||q.mainFacade;r.openInspector(q,V)}function E(N,G){const q=i.getBoundingClientRect();C.x=(N-q.left)/q.width*2-1,C.y=-((G-q.top)/q.height)*2+1,v.setFromCamera(C,u);const V=v.intersectObjects(e.clickableMeshes,!1);if(V.length>0){const z=V[0];if(z.distance<280){const $=z.object.userData&&z.object.userData.buildingId,lt=z.object.userData&&z.object.userData.wallKey;$&&b($,lt||null)}}}function P(N,G,q){const V=e.buildingsMap.get(N),z=V&&G&&V.walls&&V.walls.get(G)||V&&V.mainFacade;if(!V||!z){r.showToast("Esta pared no admite foto de vista previa");return}const $=new FileReader;$.onload=()=>{const lt=$.result,Y=new Image;Y.onload=()=>{const it=F1(Y,z.width,z.height);z.overlayMesh.material=it,z.overlayMesh.visible=!0,z.decGroup&&(z.decGroup.visible=!1),z.hasPhoto=!0,z.photoDataUrl=lt,r.openInspector(V,z),r.showToast(`Foto aplicada en ${V.data.id} (${z.label})`)},Y.src=lt},$.readAsDataURL(q)}function w(N,G){const q=e.buildingsMap.get(N),V=q&&G&&q.walls&&q.walls.get(G)||q&&q.mainFacade;!q||!V||(V.overlayMesh.visible=!1,V.decGroup&&(V.decGroup.visible=!0),V.hasPhoto=!1,V.photoDataUrl=null,r.openInspector(q,V),r.showToast(`Restaurado acabado original en ${q.data.id}`))}function _(N){const G=e.buildingsMap.get(N);if(!(!G||!t)){if(G.customFocus){const q=G.customFocus,V=Math.atan2(-(q.lookX-q.x),-(q.lookZ-q.z));t.teleport(q.x,q.z,V,q.pitch??.16,!0)}else if(G.mainFacade){const q=G.mainFacade,V=Math.max(10,Math.min(20,q.width*1.12)),z=q.midX+q.nx*V,$=q.midZ+q.nz*V,lt=Math.atan2(-(q.midX-z),-(q.midZ-$));t.teleport(z,$,lt,.08,!0)}else t.teleport(G.centerX+12,G.centerZ+12,null,.04,!0);r.setModeActive(t.state.mode)}}const T=Dg();l.add(T.group),t=Ag(u,i,S.getElevation,e.isBlocked,M.spawn,E,{character:T,onModeChange:(N,G)=>{r.setModeActive(N),G&&r.showToast(N==="third"?"Vista: 3ª persona (tecla V)":"Vista: 1ª persona (tecla V)")}});const I=document.getElementById("minimap-canvas");n=Ig(I,M,(N,G)=>{t.teleport(N,G,null,null,!1),r.showToast("Desplazado al punto seleccionado en el mapa")}),window.addEventListener("resize",()=>{u.aspect=window.innerWidth/window.innerHeight,u.updateProjectionMatrix(),a.setSize(window.innerWidth,window.innerHeight)}),r.setProgress(100,"¡Listo para pasear!"),r.finishLoading(M.pois);function U(N,G){let q="Ligüerre de Ara",V=1/0;for(const z of M.pois){const $=Math.hypot(N-z.x,G-z.z);$<V&&(V=$,q=z.name)}return V>180?"Entorno del valle":q}window.__LIGUERRE__={villageMeta:M.meta,buildingsCount:M.buildings.length,treesCount:M.trees.length,selectBuilding(N,G=null){b(N,G)},focusBuilding(N){b(N,null),_(N)},selectFirstResidential(){const N=M.buildings.find(G=>G.use==="1_residential")||M.buildings[0];return N&&b(N.id),N?N.id:null},setMode(N){t.setMode(N),r.setModeActive(t.state.mode)},getState(){return{mode:t.state.mode,x:Math.round(t.state.pos.x*10)/10,y:Math.round((t.state.pos.y+S.originY)*10)/10,z:Math.round(t.state.pos.z*10)/10,charYaw:Math.round(t.state.charYaw*1e3)/1e3,cameraDist:Math.round(t.state.currentCamDist*100)/100,characterVisible:T.group.visible,selectedBuildingId:o}}};let F=performance.now(),W=0;function k(N){requestAnimationFrame(k);const G=Math.min(.05,(N-F)*.001);if(F=N,t.update(G),h.mesh.position.copy(u.position),W+=G,W>.08){W=0;const q=t.state.pos.x,V=t.state.pos.z,z=t.state.pos.y+S.originY;r.updateTelemetry(z,t.getHeadingDegrees(),t.state.mode,U(q,V)),n.render(q,V,t.state.yaw,o)}a.render(l,u)}requestAnimationFrame(k)}Ng().catch(i=>{console.error("Error inicializando Ligüerre de Ara 3D:",i);const t=document.getElementById("loading-status");t&&(t.textContent=`Error al cargar la escena: ${i.message}`)});
