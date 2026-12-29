(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fa="174",b0=0,oc=1,T0=2,Ul=1,Fl=2,di=3,Pi=0,Ln=1,en=2,Ti=0,xo=1,sc=2,rc=3,ac=4,E0=5,ki=100,A0=101,C0=102,R0=103,P0=104,D0=200,I0=201,L0=202,U0=203,Xr=204,Yr=205,F0=206,N0=207,O0=208,z0=209,B0=210,G0=211,H0=212,k0=213,V0=214,$r=0,qr=1,Zr=2,Mo=3,Jr=4,Kr=5,jr=6,Qr=7,Nl=0,W0=1,X0=2,Ei=0,Y0=1,$0=2,q0=3,Ol=4,Z0=5,J0=6,K0=7,zl=300,yo=301,So=302,ta=303,ea=304,qs=306,$o=1e3,Xi=1001,na=1002,Gn=1003,j0=1004,is=1005,ei=1006,nr=1007,Yi=1008,pi=1009,Bl=1010,Gl=1011,qo=1012,Na=1013,qi=1014,ni=1015,Qo=1016,Oa=1017,za=1018,wo=1020,Hl=35902,kl=1021,Vl=1022,Kn=1023,Wl=1024,Xl=1025,_o=1026,bo=1027,Ba=1028,Ga=1029,Yl=1030,Ha=1031,ka=1033,Fs=33776,Ns=33777,Os=33778,zs=33779,ia=35840,oa=35841,sa=35842,ra=35843,aa=36196,ca=37492,la=37496,ua=37808,da=37809,ha=37810,fa=37811,pa=37812,ma=37813,ga=37814,xa=37815,_a=37816,va=37817,Ma=37818,ya=37819,Sa=37820,wa=37821,Bs=36492,ba=36494,Ta=36495,$l=36283,Ea=36284,Aa=36285,Ca=36286,Q0=3200,tu=3201,ql=0,eu=1,bi="",Je="srgb",To="srgb-linear",ks="linear",Qe="srgb",Ki=7680,cc=519,nu=512,iu=513,ou=514,Zl=515,su=516,ru=517,au=518,cu=519,lc=35044,uc="300 es",hi=2e3,Vs=2001;class Ao{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const o=n[t];if(o!==void 0){const s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const o=n.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,t);t.target=null}}}const Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gs=Math.PI/180,Ra=180/Math.PI;function Co(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function Ve(i,t,e){return Math.max(t,Math.min(e,i))}function lu(i,t){return(i%t+t)%t}function ir(i,t,e){return(1-e)*i+e*t}function Uo(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class qt{constructor(t=0,e=0){qt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6],this.y=o[1]*e+o[4]*n+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ve(this.x,t.x,e.x),this.y=Ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ve(this.x,t,e),this.y=Ve(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),o=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*o+t.x,this.y=s*o+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ze{constructor(t,e,n,o,s,r,a,l,u){ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,l,u)}set(t,e,n,o,s,r,a,l,u){const d=this.elements;return d[0]=t,d[1]=o,d[2]=a,d[3]=e,d[4]=s,d[5]=l,d[6]=n,d[7]=r,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[3],l=n[6],u=n[1],d=n[4],h=n[7],c=n[2],f=n[5],g=n[8],x=o[0],m=o[3],p=o[6],y=o[1],M=o[4],v=o[7],C=o[2],b=o[5],E=o[8];return s[0]=r*x+a*y+l*C,s[3]=r*m+a*M+l*b,s[6]=r*p+a*v+l*E,s[1]=u*x+d*y+h*C,s[4]=u*m+d*M+h*b,s[7]=u*p+d*v+h*E,s[2]=c*x+f*y+g*C,s[5]=c*m+f*M+g*b,s[8]=c*p+f*v+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],u=t[7],d=t[8];return e*r*d-e*a*u-n*s*d+n*a*l+o*s*u-o*r*l}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],u=t[7],d=t[8],h=d*r-a*u,c=a*l-d*s,f=u*s-r*l,g=e*h+n*c+o*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=h*x,t[1]=(o*u-d*n)*x,t[2]=(a*n-o*r)*x,t[3]=c*x,t[4]=(d*e-o*l)*x,t[5]=(o*s-a*e)*x,t[6]=f*x,t[7]=(n*l-u*e)*x,t[8]=(r*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,o,s,r,a){const l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*r+u*a)+r+t,-o*u,o*l,-o*(-u*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(or.makeScale(t,e)),this}rotate(t){return this.premultiply(or.makeRotation(-t)),this}translate(t,e){return this.premultiply(or.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<9;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const or=new ze;function Jl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Zo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uu(){const i=Zo("canvas");return i.style.display="block",i}const dc={};function Bi(i){i in dc||(dc[i]=!0,console.warn(i))}function du(i,t,e){return new Promise(function(n,o){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function hu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function fu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const hc=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fc=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pu(){const i={enabled:!0,workingColorSpace:To,spaces:{},convert:function(o,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Qe&&(o.r=fi(o.r),o.g=fi(o.g),o.b=fi(o.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Qe&&(o.r=vo(o.r),o.g=vo(o.g),o.b=vo(o.b))),o},fromWorkingColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},toWorkingColorSpace:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===bi?ks:this.spaces[o].transfer},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,r){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[To]:{primaries:t,whitePoint:n,transfer:ks,toXYZ:hc,fromXYZ:fc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:Qe,toXYZ:hc,fromXYZ:fc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}const Ze=pu();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ji;class mu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ji===void 0&&(ji=Zo("canvas")),ji.width=t.width,ji.height=t.height;const n=ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ji}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Zo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const o=n.getImageData(0,0,t.width,t.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=fi(s[r]/255)*255;return n.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gu=0;class Va{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=Co(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(sr(o[r].image)):s.push(sr(o[r]))}else s=sr(o);n.url=s}return e||(t.images[this.uuid]=n),n}}function sr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xu=0;class En extends Ao{constructor(t=En.DEFAULT_IMAGE,e=En.DEFAULT_MAPPING,n=Xi,o=Xi,s=ei,r=Yi,a=Kn,l=pi,u=En.DEFAULT_ANISOTROPY,d=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=Co(),this.name="",this.source=new Va(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $o:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $o:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=zl;En.DEFAULT_ANISOTROPY=1;class tn{constructor(t=0,e=0,n=0,o=1){tn.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,o){return this.x=t,this.y=e,this.z=n,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*o+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*o+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*o+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*o+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,o,s;const l=t.elements,u=l[0],d=l[4],h=l[8],c=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(d-c)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+c)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(u+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(u+1)/2,v=(f+1)/2,C=(p+1)/2,b=(d+c)/4,E=(h+x)/4,P=(g+m)/4;return M>v&&M>C?M<.01?(n=0,o=.707106781,s=.707106781):(n=Math.sqrt(M),o=b/n,s=E/n):v>C?v<.01?(n=.707106781,o=0,s=.707106781):(o=Math.sqrt(v),n=b/o,s=P/o):C<.01?(n=.707106781,o=.707106781,s=0):(s=Math.sqrt(C),n=E/s,o=P/s),this.set(n,o,s,e),this}let y=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(c-d)*(c-d));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-x)/y,this.z=(c-d)/y,this.w=Math.acos((u+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ve(this.x,t.x,e.x),this.y=Ve(this.y,t.y,e.y),this.z=Ve(this.z,t.z,e.z),this.w=Ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ve(this.x,t,e),this.y=Ve(this.y,t,e),this.z=Ve(this.z,t,e),this.w=Ve(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _u extends Ao{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e);const o={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new En(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const o=Object.assign({},t.textures[e].image);this.textures[e].source=new Va(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zi extends _u{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Kl extends En{constructor(t=null,e=1,n=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class vu extends En{constructor(t=null,e=1,n=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ro{constructor(t=0,e=0,n=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=o}static slerpFlat(t,e,n,o,s,r,a){let l=n[o+0],u=n[o+1],d=n[o+2],h=n[o+3];const c=s[r+0],f=s[r+1],g=s[r+2],x=s[r+3];if(a===0){t[e+0]=l,t[e+1]=u,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=c,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==c||u!==f||d!==g){let m=1-a;const p=l*c+u*f+d*g+h*x,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const C=Math.sqrt(M),b=Math.atan2(C,p*y);m=Math.sin(m*b)/C,a=Math.sin(a*b)/C}const v=a*y;if(l=l*m+c*v,u=u*m+f*v,d=d*m+g*v,h=h*m+x*v,m===1-a){const C=1/Math.sqrt(l*l+u*u+d*d+h*h);l*=C,u*=C,d*=C,h*=C}}t[e]=l,t[e+1]=u,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,o,s,r){const a=n[o],l=n[o+1],u=n[o+2],d=n[o+3],h=s[r],c=s[r+1],f=s[r+2],g=s[r+3];return t[e]=a*g+d*h+l*f-u*c,t[e+1]=l*g+d*c+u*h-a*f,t[e+2]=u*g+d*f+a*c-l*h,t[e+3]=d*g-a*h-l*c-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,o){return this._x=t,this._y=e,this._z=n,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,o=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,u=a(n/2),d=a(o/2),h=a(s/2),c=l(n/2),f=l(o/2),g=l(s/2);switch(r){case"XYZ":this._x=c*d*h+u*f*g,this._y=u*f*h-c*d*g,this._z=u*d*g+c*f*h,this._w=u*d*h-c*f*g;break;case"YXZ":this._x=c*d*h+u*f*g,this._y=u*f*h-c*d*g,this._z=u*d*g-c*f*h,this._w=u*d*h+c*f*g;break;case"ZXY":this._x=c*d*h-u*f*g,this._y=u*f*h+c*d*g,this._z=u*d*g+c*f*h,this._w=u*d*h-c*f*g;break;case"ZYX":this._x=c*d*h-u*f*g,this._y=u*f*h+c*d*g,this._z=u*d*g-c*f*h,this._w=u*d*h+c*f*g;break;case"YZX":this._x=c*d*h+u*f*g,this._y=u*f*h+c*d*g,this._z=u*d*g-c*f*h,this._w=u*d*h-c*f*g;break;case"XZY":this._x=c*d*h-u*f*g,this._y=u*f*h-c*d*g,this._z=u*d*g+c*f*h,this._w=u*d*h+c*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,o=Math.sin(n);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],o=e[4],s=e[8],r=e[1],a=e[5],l=e[9],u=e[2],d=e[6],h=e[10],c=n+a+h;if(c>0){const f=.5/Math.sqrt(c+1);this._w=.25/f,this._x=(d-l)*f,this._y=(s-u)*f,this._z=(r-o)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(d-l)/f,this._x=.25*f,this._y=(o+r)/f,this._z=(s+u)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(s-u)/f,this._x=(o+r)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(r-o)/f,this._x=(s+u)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const o=Math.min(1,e/n);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,o=t._y,s=t._z,r=t._w,a=e._x,l=e._y,u=e._z,d=e._w;return this._x=n*d+r*a+o*u-s*l,this._y=o*d+r*l+s*a-n*u,this._z=s*d+r*u+n*l-o*a,this._w=r*d-n*a-o*l-s*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,o=this._y,s=this._z,r=this._w;let a=r*t._w+n*t._x+o*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=o,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*o+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const u=Math.sqrt(l),d=Math.atan2(u,a),h=Math.sin((1-e)*d)/u,c=Math.sin(e*d)/u;return this._w=r*h+this._w*c,this._x=n*h+this._x*c,this._y=o*h+this._y*c,this._z=s*h+this._z*c,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),o=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(t=0,e=0,n=0){Z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*o,this.y=s[1]*e+s[4]*n+s[7]*o,this.z=s[2]*e+s[5]*n+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*o+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*o+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*o+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,o=this.z,s=t.x,r=t.y,a=t.z,l=t.w,u=2*(r*o-a*n),d=2*(a*e-s*o),h=2*(s*n-r*e);return this.x=e+l*u+r*h-a*d,this.y=n+l*d+a*u-s*h,this.z=o+l*h+s*d-r*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*o,this.y=s[1]*e+s[5]*n+s[9]*o,this.z=s[2]*e+s[6]*n+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ve(this.x,t.x,e.x),this.y=Ve(this.y,t.y,e.y),this.z=Ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ve(this.x,t,e),this.y=Ve(this.y,t,e),this.z=Ve(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,o=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=o*l-s*a,this.y=s*r-n*l,this.z=n*a-o*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rr.copy(this).projectOnVector(t),this.sub(rr)}reflect(t){return this.sub(rr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,o=this.z-t.z;return e*e+n*n+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const o=Math.sin(e)*t;return this.x=o*Math.sin(n),this.y=Math.cos(e)*t,this.z=o*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const rr=new Z,pc=new Ro;class Ii{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,qn):qn.fromBufferAttribute(s,r),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),os.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),os.copy(n.boundingBox)),os.applyMatrix4(t.matrixWorld),this.union(os)}const o=t.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fo),ss.subVectors(this.max,Fo),Qi.subVectors(t.a,Fo),to.subVectors(t.b,Fo),eo.subVectors(t.c,Fo),_i.subVectors(to,Qi),vi.subVectors(eo,to),Li.subVectors(Qi,eo);let e=[0,-_i.z,_i.y,0,-vi.z,vi.y,0,-Li.z,Li.y,_i.z,0,-_i.x,vi.z,0,-vi.x,Li.z,0,-Li.x,-_i.y,_i.x,0,-vi.y,vi.x,0,-Li.y,Li.x,0];return!ar(e,Qi,to,eo,ss)||(e=[1,0,0,0,1,0,0,0,1],!ar(e,Qi,to,eo,ss))?!1:(rs.crossVectors(_i,vi),e=[rs.x,rs.y,rs.z],ar(e,Qi,to,eo,ss))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ri=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],qn=new Z,os=new Ii,Qi=new Z,to=new Z,eo=new Z,_i=new Z,vi=new Z,Li=new Z,Fo=new Z,ss=new Z,rs=new Z,Ui=new Z;function ar(i,t,e,n,o){for(let s=0,r=i.length-3;s<=r;s+=3){Ui.fromArray(i,s);const a=o.x*Math.abs(Ui.x)+o.y*Math.abs(Ui.y)+o.z*Math.abs(Ui.z),l=t.dot(Ui),u=e.dot(Ui),d=n.dot(Ui);if(Math.max(-Math.max(l,u,d),Math.min(l,u,d))>a)return!1}return!0}const Mu=new Ii,No=new Z,cr=new Z;class Po{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Mu.setFromPoints(t).getCenter(n);let o=0;for(let s=0,r=t.length;s<r;s++)o=Math.max(o,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;No.subVectors(t,this.center);const e=No.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),o=(n-this.radius)*.5;this.center.addScaledVector(No,o/n),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(No.copy(t.center).add(cr)),this.expandByPoint(No.copy(t.center).sub(cr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ai=new Z,lr=new Z,as=new Z,Mi=new Z,ur=new Z,cs=new Z,dr=new Z;class Wa{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,o){lr.copy(t).add(e).multiplyScalar(.5),as.copy(e).sub(t).normalize(),Mi.copy(this.origin).sub(lr);const s=t.distanceTo(e)*.5,r=-this.direction.dot(as),a=Mi.dot(this.direction),l=-Mi.dot(as),u=Mi.lengthSq(),d=Math.abs(1-r*r);let h,c,f,g;if(d>0)if(h=r*l-a,c=r*a-l,g=s*d,h>=0)if(c>=-g)if(c<=g){const x=1/d;h*=x,c*=x,f=h*(h+r*c+2*a)+c*(r*h+c+2*l)+u}else c=s,h=Math.max(0,-(r*c+a)),f=-h*h+c*(c+2*l)+u;else c=-s,h=Math.max(0,-(r*c+a)),f=-h*h+c*(c+2*l)+u;else c<=-g?(h=Math.max(0,-(-r*s+a)),c=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+c*(c+2*l)+u):c<=g?(h=0,c=Math.min(Math.max(-s,-l),s),f=c*(c+2*l)+u):(h=Math.max(0,-(r*s+a)),c=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+c*(c+2*l)+u);else c=r>0?-s:s,h=Math.max(0,-(r*c+a)),f=-h*h+c*(c+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),o&&o.copy(lr).addScaledVector(as,c),f}intersectSphere(t,e){ai.subVectors(t.center,this.origin);const n=ai.dot(this.direction),o=ai.dot(ai)-n*n,s=t.radius*t.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,o,s,r,a,l;const u=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,c=this.origin;return u>=0?(n=(t.min.x-c.x)*u,o=(t.max.x-c.x)*u):(n=(t.max.x-c.x)*u,o=(t.min.x-c.x)*u),d>=0?(s=(t.min.y-c.y)*d,r=(t.max.y-c.y)*d):(s=(t.max.y-c.y)*d,r=(t.min.y-c.y)*d),n>r||s>o||((s>n||isNaN(n))&&(n=s),(r<o||isNaN(o))&&(o=r),h>=0?(a=(t.min.z-c.z)*h,l=(t.max.z-c.z)*h):(a=(t.max.z-c.z)*h,l=(t.min.z-c.z)*h),n>l||a>o)||((a>n||n!==n)&&(n=a),(l<o||o!==o)&&(o=l),o<0)?null:this.at(n>=0?n:o,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,o,s){ur.subVectors(e,t),cs.subVectors(n,t),dr.crossVectors(ur,cs);let r=this.direction.dot(dr),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Mi.subVectors(this.origin,t);const l=a*this.direction.dot(cs.crossVectors(Mi,cs));if(l<0)return null;const u=a*this.direction.dot(ur.cross(Mi));if(u<0||l+u>r)return null;const d=-a*Mi.dot(dr);return d<0?null:this.at(d/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class je{constructor(t,e,n,o,s,r,a,l,u,d,h,c,f,g,x,m){je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,l,u,d,h,c,f,g,x,m)}set(t,e,n,o,s,r,a,l,u,d,h,c,f,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=o,p[1]=s,p[5]=r,p[9]=a,p[13]=l,p[2]=u,p[6]=d,p[10]=h,p[14]=c,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new je().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,o=1/no.setFromMatrixColumn(t,0).length(),s=1/no.setFromMatrixColumn(t,1).length(),r=1/no.setFromMatrixColumn(t,2).length();return e[0]=n[0]*o,e[1]=n[1]*o,e[2]=n[2]*o,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,o=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(o),u=Math.sin(o),d=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const c=r*d,f=r*h,g=a*d,x=a*h;e[0]=l*d,e[4]=-l*h,e[8]=u,e[1]=f+g*u,e[5]=c-x*u,e[9]=-a*l,e[2]=x-c*u,e[6]=g+f*u,e[10]=r*l}else if(t.order==="YXZ"){const c=l*d,f=l*h,g=u*d,x=u*h;e[0]=c+x*a,e[4]=g*a-f,e[8]=r*u,e[1]=r*h,e[5]=r*d,e[9]=-a,e[2]=f*a-g,e[6]=x+c*a,e[10]=r*l}else if(t.order==="ZXY"){const c=l*d,f=l*h,g=u*d,x=u*h;e[0]=c-x*a,e[4]=-r*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*d,e[9]=x-c*a,e[2]=-r*u,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const c=r*d,f=r*h,g=a*d,x=a*h;e[0]=l*d,e[4]=g*u-f,e[8]=c*u+x,e[1]=l*h,e[5]=x*u+c,e[9]=f*u-g,e[2]=-u,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const c=r*l,f=r*u,g=a*l,x=a*u;e[0]=l*d,e[4]=x-c*h,e[8]=g*h+f,e[1]=h,e[5]=r*d,e[9]=-a*d,e[2]=-u*d,e[6]=f*h+g,e[10]=c-x*h}else if(t.order==="XZY"){const c=r*l,f=r*u,g=a*l,x=a*u;e[0]=l*d,e[4]=-h,e[8]=u*d,e[1]=c*h+x,e[5]=r*d,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*d,e[10]=x*h+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yu,t,Su)}lookAt(t,e,n){const o=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),yi.crossVectors(n,On),yi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),yi.crossVectors(n,On)),yi.normalize(),ls.crossVectors(On,yi),o[0]=yi.x,o[4]=ls.x,o[8]=On.x,o[1]=yi.y,o[5]=ls.y,o[9]=On.y,o[2]=yi.z,o[6]=ls.z,o[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[4],l=n[8],u=n[12],d=n[1],h=n[5],c=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],M=n[7],v=n[11],C=n[15],b=o[0],E=o[4],P=o[8],w=o[12],_=o[1],T=o[5],I=o[9],U=o[13],F=o[2],Y=o[6],H=o[10],N=o[14],G=o[3],q=o[7],V=o[11],B=o[15];return s[0]=r*b+a*_+l*F+u*G,s[4]=r*E+a*T+l*Y+u*q,s[8]=r*P+a*I+l*H+u*V,s[12]=r*w+a*U+l*N+u*B,s[1]=d*b+h*_+c*F+f*G,s[5]=d*E+h*T+c*Y+f*q,s[9]=d*P+h*I+c*H+f*V,s[13]=d*w+h*U+c*N+f*B,s[2]=g*b+x*_+m*F+p*G,s[6]=g*E+x*T+m*Y+p*q,s[10]=g*P+x*I+m*H+p*V,s[14]=g*w+x*U+m*N+p*B,s[3]=y*b+M*_+v*F+C*G,s[7]=y*E+M*T+v*Y+C*q,s[11]=y*P+M*I+v*H+C*V,s[15]=y*w+M*U+v*N+C*B,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],o=t[8],s=t[12],r=t[1],a=t[5],l=t[9],u=t[13],d=t[2],h=t[6],c=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*l*h-o*u*h-s*a*c+n*u*c+o*a*f-n*l*f)+x*(+e*l*f-e*u*c+s*r*c-o*r*f+o*u*d-s*l*d)+m*(+e*u*h-e*a*f-s*r*h+n*r*f+s*a*d-n*u*d)+p*(-o*a*d-e*l*h+e*a*c+o*r*h-n*r*c+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],u=t[7],d=t[8],h=t[9],c=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=h*m*u-x*c*u+x*l*f-a*m*f-h*l*p+a*c*p,M=g*c*u-d*m*u-g*l*f+r*m*f+d*l*p-r*c*p,v=d*x*u-g*h*u+g*a*f-r*x*f-d*a*p+r*h*p,C=g*h*l-d*x*l-g*a*c+r*x*c+d*a*m-r*h*m,b=e*y+n*M+o*v+s*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return t[0]=y*E,t[1]=(x*c*s-h*m*s-x*o*f+n*m*f+h*o*p-n*c*p)*E,t[2]=(a*m*s-x*l*s+x*o*u-n*m*u-a*o*p+n*l*p)*E,t[3]=(h*l*s-a*c*s-h*o*u+n*c*u+a*o*f-n*l*f)*E,t[4]=M*E,t[5]=(d*m*s-g*c*s+g*o*f-e*m*f-d*o*p+e*c*p)*E,t[6]=(g*l*s-r*m*s-g*o*u+e*m*u+r*o*p-e*l*p)*E,t[7]=(r*c*s-d*l*s+d*o*u-e*c*u-r*o*f+e*l*f)*E,t[8]=v*E,t[9]=(g*h*s-d*x*s-g*n*f+e*x*f+d*n*p-e*h*p)*E,t[10]=(r*x*s-g*a*s+g*n*u-e*x*u-r*n*p+e*a*p)*E,t[11]=(d*a*s-r*h*s-d*n*u+e*h*u+r*n*f-e*a*f)*E,t[12]=C*E,t[13]=(d*x*o-g*h*o+g*n*c-e*x*c-d*n*m+e*h*m)*E,t[14]=(g*a*o-r*x*o-g*n*l+e*x*l+r*n*m-e*a*m)*E,t[15]=(r*h*o-d*a*o+d*n*l-e*h*l-r*n*c+e*a*c)*E,this}scale(t){const e=this.elements,n=t.x,o=t.y,s=t.z;return e[0]*=n,e[4]*=o,e[8]*=s,e[1]*=n,e[5]*=o,e[9]*=s,e[2]*=n,e[6]*=o,e[10]*=s,e[3]*=n,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,o))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),o=Math.sin(e),s=1-n,r=t.x,a=t.y,l=t.z,u=s*r,d=s*a;return this.set(u*r+n,u*a-o*l,u*l+o*a,0,u*a+o*l,d*a+n,d*l-o*r,0,u*l-o*a,d*l+o*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,o,s,r){return this.set(1,n,s,0,t,1,r,0,e,o,1,0,0,0,0,1),this}compose(t,e,n){const o=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,u=s+s,d=r+r,h=a+a,c=s*u,f=s*d,g=s*h,x=r*d,m=r*h,p=a*h,y=l*u,M=l*d,v=l*h,C=n.x,b=n.y,E=n.z;return o[0]=(1-(x+p))*C,o[1]=(f+v)*C,o[2]=(g-M)*C,o[3]=0,o[4]=(f-v)*b,o[5]=(1-(c+p))*b,o[6]=(m+y)*b,o[7]=0,o[8]=(g+M)*E,o[9]=(m-y)*E,o[10]=(1-(c+x))*E,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,n){const o=this.elements;let s=no.set(o[0],o[1],o[2]).length();const r=no.set(o[4],o[5],o[6]).length(),a=no.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],Zn.copy(this);const u=1/s,d=1/r,h=1/a;return Zn.elements[0]*=u,Zn.elements[1]*=u,Zn.elements[2]*=u,Zn.elements[4]*=d,Zn.elements[5]*=d,Zn.elements[6]*=d,Zn.elements[8]*=h,Zn.elements[9]*=h,Zn.elements[10]*=h,e.setFromRotationMatrix(Zn),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,o,s,r,a=hi){const l=this.elements,u=2*s/(e-t),d=2*s/(n-o),h=(e+t)/(e-t),c=(n+o)/(n-o);let f,g;if(a===hi)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===Vs)f=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,o,s,r,a=hi){const l=this.elements,u=1/(e-t),d=1/(n-o),h=1/(r-s),c=(e+t)*u,f=(n+o)*d;let g,x;if(a===hi)g=(r+s)*h,x=-2*h;else if(a===Vs)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-c,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<16;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const no=new Z,Zn=new je,yu=new Z(0,0,0),Su=new Z(1,1,1),yi=new Z,ls=new Z,On=new Z,mc=new je,gc=new Ro;class oi{constructor(t=0,e=0,n=0,o=oi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,o=this._order){return this._x=t,this._y=e,this._z=n,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const o=t.elements,s=o[0],r=o[4],a=o[8],l=o[1],u=o[5],d=o[9],h=o[2],c=o[6],f=o[10];switch(e){case"XYZ":this._y=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(c,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ve(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gc.setFromEuler(this),this.setFromQuaternion(gc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oi.DEFAULT_ORDER="XYZ";class Xa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wu=0;const xc=new Z,io=new Ro,ci=new je,us=new Z,Oo=new Z,bu=new Z,Tu=new Ro,_c=new Z(1,0,0),vc=new Z(0,1,0),Mc=new Z(0,0,1),yc={type:"added"},Eu={type:"removed"},oo={type:"childadded",child:null},hr={type:"childremoved",child:null};class xn extends Ao{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=Co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();const t=new Z,e=new oi,n=new Ro,o=new Z(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new je},normalMatrix:{value:new ze}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return io.setFromAxisAngle(t,e),this.quaternion.multiply(io),this}rotateOnWorldAxis(t,e){return io.setFromAxisAngle(t,e),this.quaternion.premultiply(io),this}rotateX(t){return this.rotateOnAxis(_c,t)}rotateY(t){return this.rotateOnAxis(vc,t)}rotateZ(t){return this.rotateOnAxis(Mc,t)}translateOnAxis(t,e){return xc.copy(t).applyQuaternion(this.quaternion),this.position.add(xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_c,t)}translateY(t){return this.translateOnAxis(vc,t)}translateZ(t){return this.translateOnAxis(Mc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?us.copy(t):us.set(t,e,n);const o=this.parent;this.updateWorldMatrix(!0,!1),Oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Oo,us,this.up):ci.lookAt(us,Oo,this.up),this.quaternion.setFromRotationMatrix(ci),o&&(ci.extractRotation(o.matrixWorld),io.setFromRotationMatrix(ci),this.quaternion.premultiply(io.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yc),oo.child=t,this.dispatchEvent(oo),oo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Eu),hr.child=t,this.dispatchEvent(hr),hr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yc),oo.child=t,this.dispatchEvent(oo),oo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,o=this.children.length;n<o;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,t,bu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,Tu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,d=l.length;u<d;u++){const h=l[u];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(t.materials,this.material[l]));o.material=a}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];o.animations.push(s(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),u=r(t.textures),d=r(t.images),h=r(t.shapes),c=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),c.length>0&&(n.skeletons=c),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=o,n;function r(a){const l=[];for(const u in a){const d=a[u];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const o=t.children[n];this.add(o.clone())}return this}}xn.DEFAULT_UP=new Z(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new Z,li=new Z,fr=new Z,ui=new Z,so=new Z,ro=new Z,Sc=new Z,pr=new Z,mr=new Z,gr=new Z,xr=new tn,_r=new tn,vr=new tn;class Wn{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,o){o.subVectors(n,e),Jn.subVectors(t,e),o.cross(Jn);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,e,n,o,s){Jn.subVectors(o,e),li.subVectors(n,e),fr.subVectors(t,e);const r=Jn.dot(Jn),a=Jn.dot(li),l=Jn.dot(fr),u=li.dot(li),d=li.dot(fr),h=r*u-a*a;if(h===0)return s.set(0,0,0),null;const c=1/h,f=(u*l-a*d)*c,g=(r*d-a*l)*c;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,o){return this.getBarycoord(t,e,n,o,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,o,s,r,a,l){return this.getBarycoord(t,e,n,o,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ui.x),l.addScaledVector(r,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(t,e,n,o,s,r){return xr.setScalar(0),_r.setScalar(0),vr.setScalar(0),xr.fromBufferAttribute(t,e),_r.fromBufferAttribute(t,n),vr.fromBufferAttribute(t,o),r.setScalar(0),r.addScaledVector(xr,s.x),r.addScaledVector(_r,s.y),r.addScaledVector(vr,s.z),r}static isFrontFacing(t,e,n,o){return Jn.subVectors(n,e),li.subVectors(t,e),Jn.cross(li).dot(o)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,o){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,n,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Jn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Wn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,o,s){return Wn.getInterpolation(t,this.a,this.b,this.c,e,n,o,s)}containsPoint(t){return Wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,o=this.b,s=this.c;let r,a;so.subVectors(o,n),ro.subVectors(s,n),pr.subVectors(t,n);const l=so.dot(pr),u=ro.dot(pr);if(l<=0&&u<=0)return e.copy(n);mr.subVectors(t,o);const d=so.dot(mr),h=ro.dot(mr);if(d>=0&&h<=d)return e.copy(o);const c=l*h-d*u;if(c<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(n).addScaledVector(so,r);gr.subVectors(t,s);const f=so.dot(gr),g=ro.dot(gr);if(g>=0&&f<=g)return e.copy(s);const x=f*u-l*g;if(x<=0&&u>=0&&g<=0)return a=u/(u-g),e.copy(n).addScaledVector(ro,a);const m=d*g-f*h;if(m<=0&&h-d>=0&&f-g>=0)return Sc.subVectors(s,o),a=(h-d)/(h-d+(f-g)),e.copy(o).addScaledVector(Sc,a);const p=1/(m+x+c);return r=x*p,a=c*p,e.copy(n).addScaledVector(so,r).addScaledVector(ro,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const jl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},ds={h:0,s:0,l:0};function Mr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ge{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ze.toWorkingColorSpace(this,e),this}setRGB(t,e,n,o=Ze.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ze.toWorkingColorSpace(this,o),this}setHSL(t,e,n,o=Ze.workingColorSpace){if(t=lu(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Mr(r,s,t+1/3),this.g=Mr(r,s,t),this.b=Mr(r,s,t-1/3)}return Ze.toWorkingColorSpace(this,o),this}setStyle(t,e=Je){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){const n=jl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=vo(t.r),this.g=vo(t.g),this.b=vo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return Ze.fromWorkingColorSpace(Rn.copy(this),t),Math.round(Ve(Rn.r*255,0,255))*65536+Math.round(Ve(Rn.g*255,0,255))*256+Math.round(Ve(Rn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ze.workingColorSpace){Ze.fromWorkingColorSpace(Rn.copy(this),e);const n=Rn.r,o=Rn.g,s=Rn.b,r=Math.max(n,o,s),a=Math.min(n,o,s);let l,u;const d=(a+r)/2;if(a===r)l=0,u=0;else{const h=r-a;switch(u=d<=.5?h/(r+a):h/(2-r-a),r){case n:l=(o-s)/h+(o<s?6:0);break;case o:l=(s-n)/h+2;break;case s:l=(n-o)/h+4;break}l/=6}return t.h=l,t.s=u,t.l=d,t}getRGB(t,e=Ze.workingColorSpace){return Ze.fromWorkingColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=Je){Ze.fromWorkingColorSpace(Rn.copy(this),t);const e=Rn.r,n=Rn.g,o=Rn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(o*255)})`}offsetHSL(t,e,n){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(ds);const n=ir(Si.h,ds.h,e),o=ir(Si.s,ds.s,e),s=ir(Si.l,ds.l,e);return this.setHSL(n,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*o,this.g=s[1]*e+s[4]*n+s[7]*o,this.b=s[2]*e+s[5]*n+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new Ge;Ge.NAMES=jl;let Au=0;class Do extends Ao{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=Co(),this.name="",this.type="Material",this.blending=xo,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xr,this.blendDst=Yr,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(n):o&&o.isVector3&&n&&n.isVector3?o.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xo&&(n.blending=this.blending),this.side!==Pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xr&&(n.blendSrc=this.blendSrc),this.blendDst!==Yr&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Mo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function o(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(e){const s=o(t.textures),r=o(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const o=e.length;n=new Array(o);for(let s=0;s!==o;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ya extends Do{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const pn=new Z,hs=new qt;let Cu=0;class Ie{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=lc,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=e.array[n+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)hs.fromBufferAttribute(this,e),hs.applyMatrix3(t),this.setXY(e,hs.x,hs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Uo(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Un(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Uo(e,this.array)),e}setX(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Uo(e,this.array)),e}setY(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Uo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Uo(e,this.array)),e}setW(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,o){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array),o=Un(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this}setXYZW(t,e,n,o,s){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array),o=Un(o,this.array),s=Un(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==lc&&(t.usage=this.usage),t}}class Ql extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class t0 extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class qe extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ru=0;const Vn=new je,yr=new xn,ao=new Z,zn=new Ii,zo=new Ii,Tn=new Z;class $e extends Ao{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=Co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jl(t)?t0:Ql)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ze().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return yr.lookAt(t),yr.updateMatrix(),this.applyMatrix4(yr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ao).negate(),this.translate(ao.x,ao.y,ao.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let o=0,s=t.length;o<s;o++){const r=t[o];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new qe(n,3))}else{const n=Math.min(t.length,e.count);for(let o=0;o<n;o++){const s=t[o];e.setXYZ(o,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,o=e.length;n<o;n++){const s=e[n];zn.setFromBufferAttribute(s),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Po);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){const n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];zo.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(zn.min,zo.min),zn.expandByPoint(Tn),Tn.addVectors(zn.max,zo.max),zn.expandByPoint(Tn)):(zn.expandByPoint(zo.min),zn.expandByPoint(zo.max))}zn.getCenter(n);let o=0;for(let s=0,r=t.count;s<r;s++)Tn.fromBufferAttribute(t,s),o=Math.max(o,n.distanceToSquared(Tn));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],l=this.morphTargetsRelative;for(let u=0,d=a.count;u<d;u++)Tn.fromBufferAttribute(a,u),l&&(ao.fromBufferAttribute(t,u),Tn.add(ao)),o=Math.max(o,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,o=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new Z,l[P]=new Z;const u=new Z,d=new Z,h=new Z,c=new qt,f=new qt,g=new qt,x=new Z,m=new Z;function p(P,w,_){u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,w),h.fromBufferAttribute(n,_),c.fromBufferAttribute(s,P),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,_),d.sub(u),h.sub(u),f.sub(c),g.sub(c);const T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(T),m.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(T),a[P].add(x),a[w].add(x),a[_].add(x),l[P].add(m),l[w].add(m),l[_].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,w=y.length;P<w;++P){const _=y[P],T=_.start,I=_.count;for(let U=T,F=T+I;U<F;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const M=new Z,v=new Z,C=new Z,b=new Z;function E(P){C.fromBufferAttribute(o,P),b.copy(C);const w=a[P];M.copy(w),M.sub(C.multiplyScalar(C.dot(w))).normalize(),v.crossVectors(b,w);const T=v.dot(l[P])<0?-1:1;r.setXYZW(P,M.x,M.y,M.z,T)}for(let P=0,w=y.length;P<w;++P){const _=y[P],T=_.start,I=_.count;for(let U=T,F=T+I;U<F;U+=3)E(t.getX(U+0)),E(t.getX(U+1)),E(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let c=0,f=n.count;c<f;c++)n.setXYZ(c,0,0,0);const o=new Z,s=new Z,r=new Z,a=new Z,l=new Z,u=new Z,d=new Z,h=new Z;if(t)for(let c=0,f=t.count;c<f;c+=3){const g=t.getX(c+0),x=t.getX(c+1),m=t.getX(c+2);o.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),d.subVectors(r,s),h.subVectors(o,s),d.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),u.fromBufferAttribute(n,m),a.add(d),l.add(d),u.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let c=0,f=e.count;c<f;c+=3)o.fromBufferAttribute(e,c+0),s.fromBufferAttribute(e,c+1),r.fromBufferAttribute(e,c+2),d.subVectors(r,s),h.subVectors(o,s),d.cross(h),n.setXYZ(c+0,d.x,d.y,d.z),n.setXYZ(c+1,d.x,d.y,d.z),n.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(a,l){const u=a.array,d=a.itemSize,h=a.normalized,c=new u.constructor(l.length*d);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*d;for(let p=0;p<d;p++)c[g++]=u[f++]}return new Ie(c,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new $e,n=this.index.array,o=this.attributes;for(const a in o){const l=o[a],u=t(l,n);e.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let d=0,h=u.length;d<h;d++){const c=u[d],f=t(c,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const u=r[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const u=n[l];t.data.attributes[l]=u.toJSON(t.data)}const o={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],d=[];for(let h=0,c=u.length;h<c;h++){const f=u[h];d.push(f.toJSON(t.data))}d.length>0&&(o[l]=d,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const o=t.attributes;for(const u in o){const d=o[u];this.setAttribute(u,d.clone(e))}const s=t.morphAttributes;for(const u in s){const d=[],h=s[u];for(let c=0,f=h.length;c<f;c++)d.push(h[c].clone(e));this.morphAttributes[u]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let u=0,d=r.length;u<d;u++){const h=r[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wc=new je,Fi=new Wa,fs=new Po,bc=new Z,ps=new Z,ms=new Z,gs=new Z,Sr=new Z,xs=new Z,Tc=new Z,_s=new Z;class k extends xn{constructor(t=new $e,e=new Ya){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,o=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(o,t);const a=this.morphTargetInfluences;if(s&&a){xs.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const d=a[l],h=s[l];d!==0&&(Sr.fromBufferAttribute(h,t),r?xs.addScaledVector(Sr,d):xs.addScaledVector(Sr.sub(e),d))}e.add(xs)}return e}raycast(t,e){const n=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere),fs.applyMatrix4(s),Fi.copy(t.ray).recast(t.near),!(fs.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(fs,bc)===null||Fi.origin.distanceToSquared(bc)>(t.far-t.near)**2))&&(wc.copy(s).invert(),Fi.copy(t.ray).applyMatrix4(wc),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,n){let o;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,c=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=c.length;g<x;g++){const m=c[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,C=M;v<C;v+=3){const b=a.getX(v),E=a.getX(v+1),P=a.getX(v+2);o=vs(this,p,t,n,u,d,h,b,E,P),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=m.materialIndex,e.push(o))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const y=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);o=vs(this,r,t,n,u,d,h,y,M,v),o&&(o.faceIndex=Math.floor(m/3),e.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=c.length;g<x;g++){const m=c[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,C=M;v<C;v+=3){const b=v,E=v+1,P=v+2;o=vs(this,p,t,n,u,d,h,b,E,P),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=m.materialIndex,e.push(o))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const y=m,M=m+1,v=m+2;o=vs(this,r,t,n,u,d,h,y,M,v),o&&(o.faceIndex=Math.floor(m/3),e.push(o))}}}}function Pu(i,t,e,n,o,s,r,a){let l;if(t.side===Ln?l=n.intersectTriangle(r,s,o,!0,a):l=n.intersectTriangle(o,s,r,t.side===Pi,a),l===null)return null;_s.copy(a),_s.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(_s);return u<e.near||u>e.far?null:{distance:u,point:_s.clone(),object:i}}function vs(i,t,e,n,o,s,r,a,l,u){i.getVertexPosition(a,ps),i.getVertexPosition(l,ms),i.getVertexPosition(u,gs);const d=Pu(i,t,e,n,ps,ms,gs,Tc);if(d){const h=new Z;Wn.getBarycoord(Tc,ps,ms,gs,h),o&&(d.uv=Wn.getInterpolatedAttribute(o,a,l,u,h,new qt)),s&&(d.uv1=Wn.getInterpolatedAttribute(s,a,l,u,h,new qt)),r&&(d.normal=Wn.getInterpolatedAttribute(r,a,l,u,h,new Z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const c={a,b:l,c:u,normal:new Z,materialIndex:0};Wn.getNormal(ps,ms,gs,c.normal),d.face=c,d.barycoord=h}return d}class he extends $e{constructor(t=1,e=1,n=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const l=[],u=[],d=[],h=[];let c=0,f=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,o,r,2),g("x","z","y",1,-1,t,n,-e,o,r,3),g("x","y","z",1,-1,t,e,n,o,s,4),g("x","y","z",-1,-1,t,e,-n,o,s,5),this.setIndex(l),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(h,2));function g(x,m,p,y,M,v,C,b,E,P,w){const _=v/E,T=C/P,I=v/2,U=C/2,F=b/2,Y=E+1,H=P+1;let N=0,G=0;const q=new Z;for(let V=0;V<H;V++){const B=V*T-U;for(let X=0;X<Y;X++){const ct=X*_-I;q[x]=ct*y,q[m]=B*M,q[p]=F,u.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[p]=b>0?1:-1,d.push(q.x,q.y,q.z),h.push(X/E),h.push(1-V/P),N+=1}}for(let V=0;V<P;V++)for(let B=0;B<E;B++){const X=c+B+Y*V,ct=c+B+Y*(V+1),$=c+(B+1)+Y*(V+1),st=c+(B+1)+Y*V;l.push(X,ct,st),l.push(ct,$,st),G+=6}a.addGroup(f,G,w),f+=G,c+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new he(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Eo(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const o=i[e][n];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=o.clone():Array.isArray(o)?t[e][n]=o.slice():t[e][n]=o}}return t}function Dn(i){const t={};for(let e=0;e<i.length;e++){const n=Eo(i[e]);for(const o in n)t[o]=n[o]}return t}function Du(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function e0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ze.workingColorSpace}const Iu={clone:Eo,merge:Dn};var Lu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mi extends Do{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lu,this.fragmentShader=Uu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Eo(t.uniforms),this.uniformsGroups=Du(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?e.uniforms[o]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[o]={type:"m4",value:r.toArray()}:e.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const o in this.extensions)this.extensions[o]===!0&&(n[o]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class n0 extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=hi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const wi=new Z,Ec=new qt,Ac=new qt;class Bn extends n0{constructor(t=50,e=1,n=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ra*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,Ec,Ac),e.subVectors(Ac,Ec)}setViewOffset(t,e,n,o,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Gs*.5*this.fov)/this.zoom,n=2*e,o=this.aspect*n,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,u=r.fullHeight;s+=r.offsetX*o/l,e-=r.offsetY*n/u,o*=r.width/l,n*=r.height/u}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const co=-90,lo=1;class Fu extends xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Bn(co,lo,t,e);o.layers=this.layers,this.add(o);const s=new Bn(co,lo,t,e);s.layers=this.layers,this.add(s);const r=new Bn(co,lo,t,e);r.layers=this.layers,this.add(r);const a=new Bn(co,lo,t,e);a.layers=this.layers,this.add(a);const l=new Bn(co,lo,t,e);l.layers=this.layers,this.add(l);const u=new Bn(co,lo,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,o,s,r,a,l]=e;for(const u of e)this.remove(u);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,u,d]=this.children,h=t.getRenderTarget(),c=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,o),t.render(e,s),t.setRenderTarget(n,1,o),t.render(e,r),t.setRenderTarget(n,2,o),t.render(e,a),t.setRenderTarget(n,3,o),t.render(e,l),t.setRenderTarget(n,4,o),t.render(e,u),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,o),t.render(e,d),t.setRenderTarget(h,c,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class i0 extends En{constructor(t,e,n,o,s,r,a,l,u,d){t=t!==void 0?t:[],e=e!==void 0?e:yo,super(t,e,n,o,s,r,a,l,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Nu extends Zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},o=[n,n,n,n,n,n];this.texture=new i0(o,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ei}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new he(5,5,5),s=new mi({name:"CubemapFromEquirect",uniforms:Eo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:Ti});s.uniforms.tEquirect.value=e;const r=new k(o,s),a=e.minFilter;return e.minFilter===Yi&&(e.minFilter=ei),new Fu(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,o){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,o);t.setRenderTarget(s)}}class pe extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ou={type:"move"};class wr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let o=null,s=null,r=null;const a=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(u,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],c=d.position.distanceTo(h.position),f=.02,g=.005;u.inputState.pinching&&c>f+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&c<=f-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(o=e.getPose(t.targetRaySpace,n),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ou)))}return a!==null&&(a.visible=o!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class $a{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(t),this.density=e}clone(){return new $a(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class zu extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Bu extends En{constructor(t=null,e=1,n=1,o,s,r,a,l,u=Gn,d=Gn,h,c){super(null,r,a,l,u,d,o,s,h,c),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cc extends Ie{constructor(t,e,n,o=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const uo=new je,Rc=new je,Ms=[],Pc=new Ii,Gu=new je,Bo=new k,Go=new Po;class ys extends k{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<n;o++)this.setMatrixAt(o,Gu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,uo),Pc.copy(t.boundingBox).applyMatrix4(uo),this.boundingBox.union(Pc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Po),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,uo),Go.copy(t.boundingSphere).applyMatrix4(uo),this.boundingSphere.union(Go)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,o=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=o[r+a]}raycast(t,e){const n=this.matrixWorld,o=this.count;if(Bo.geometry=this.geometry,Bo.material=this.material,Bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Go.copy(this.boundingSphere),Go.applyMatrix4(n),t.ray.intersectsSphere(Go)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,uo),Rc.multiplyMatrices(n,uo),Bo.matrixWorld=Rc,Bo.raycast(t,Ms);for(let r=0,a=Ms.length;r<a;r++){const l=Ms[r];l.instanceId=s,l.object=this,e.push(l)}Ms.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,o=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bu(new Float32Array(o*this.count),o,this.count,Ba,ni));const s=this.morphTexture.source.data.data;let r=0;for(let u=0;u<n.length;u++)r+=n[u];const a=this.geometry.morphTargetsRelative?1:1-r,l=o*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const br=new Z,Hu=new Z,ku=new ze;class Gi{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,o){return this.normal.set(t,e,n),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const o=br.subVectors(n,e).cross(Hu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(br),o=this.normal.dot(n);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ku.getNormalMatrix(t),o=this.coplanarPoint(br).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ni=new Po,Ss=new Z;class qa{constructor(t=new Gi,e=new Gi,n=new Gi,o=new Gi,s=new Gi,r=new Gi){this.planes=[t,e,n,o,s,r]}set(t,e,n,o,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi){const n=this.planes,o=t.elements,s=o[0],r=o[1],a=o[2],l=o[3],u=o[4],d=o[5],h=o[6],c=o[7],f=o[8],g=o[9],x=o[10],m=o[11],p=o[12],y=o[13],M=o[14],v=o[15];if(n[0].setComponents(l-s,c-u,m-f,v-p).normalize(),n[1].setComponents(l+s,c+u,m+f,v+p).normalize(),n[2].setComponents(l+r,c+d,m+g,v+y).normalize(),n[3].setComponents(l-r,c-d,m-g,v-y).normalize(),n[4].setComponents(l-a,c-h,m-x,v-M).normalize(),e===hi)n[5].setComponents(l+a,c+h,m+x,v+M).normalize();else if(e===Vs)n[5].setComponents(a,h,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(t){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476,Ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(t){const e=this.planes,n=t.center,o=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const o=e[n];if(Ss.x=o.normal.x>0?t.max.x:t.min.x,Ss.y=o.normal.y>0?t.max.y:t.min.y,Ss.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Ss)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class o0 extends Do{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ws=new Z,Xs=new Z,Dc=new je,Ho=new Wa,ws=new Po,Tr=new Z,Ic=new Z;class Vu extends xn{constructor(t=new $e,e=new o0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let o=1,s=e.count;o<s;o++)Ws.fromBufferAttribute(e,o-1),Xs.fromBufferAttribute(e,o),n[o]=n[o-1],n[o]+=Ws.distanceTo(Xs);t.setAttribute("lineDistance",new qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,o=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ws.copy(n.boundingSphere),ws.applyMatrix4(o),ws.radius+=s,t.ray.intersectsSphere(ws)===!1)return;Dc.copy(o).invert(),Ho.copy(t.ray).applyMatrix4(Dc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,d=n.index,c=n.attributes.position;if(d!==null){const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let x=f,m=g-1;x<m;x+=u){const p=d.getX(x),y=d.getX(x+1),M=bs(this,t,Ho,l,p,y,x);M&&e.push(M)}if(this.isLineLoop){const x=d.getX(g-1),m=d.getX(f),p=bs(this,t,Ho,l,x,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(c.count,r.start+r.count);for(let x=f,m=g-1;x<m;x+=u){const p=bs(this,t,Ho,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=bs(this,t,Ho,l,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function bs(i,t,e,n,o,s,r){const a=i.geometry.attributes.position;if(Ws.fromBufferAttribute(a,o),Xs.fromBufferAttribute(a,s),e.distanceSqToSegment(Ws,Xs,Tr,Ic)>n)return;Tr.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(Tr);if(!(u<t.near||u>t.far))return{distance:u,point:Ic.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const Lc=new Z,Uc=new Z;class Wu extends Vu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let o=0,s=e.count;o<s;o+=2)Lc.fromBufferAttribute(e,o),Uc.fromBufferAttribute(e,o+1),n[o]=o===0?0:n[o-1],n[o+1]=n[o]+Lc.distanceTo(Uc);t.setAttribute("lineDistance",new qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ve extends En{constructor(t,e,n,o,s,r,a,l,u){super(t,e,n,o,s,r,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class s0 extends En{constructor(t,e,n,o,s,r,a,l,u,d=_o){if(d!==_o&&d!==bo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===_o&&(n=qi),n===void 0&&d===bo&&(n=wo),super(null,o,s,r,a,l,d,n,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Gn,this.minFilter=l!==void 0?l:Gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Va(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class si{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,o=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(o),e.push(s),o=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let o=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let a=0,l=s-1,u;for(;a<=l;)if(o=Math.floor(a+(l-a)/2),u=n[o]-r,u<0)a=o+1;else if(u>0)l=o-1;else{l=o;break}if(o=l,n[o]===r)return o/(s-1);const d=n[o],c=n[o+1]-d,f=(r-d)/c;return(o+f)/(s-1)}getTangent(t,e){let o=t-1e-4,s=t+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),a=this.getPoint(s),l=e||(r.isVector2?new qt:new Z);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new Z,o=[],s=[],r=[],a=new Z,l=new je;for(let f=0;f<=t;f++){const g=f/t;o[f]=this.getTangentAt(g,new Z)}s[0]=new Z,r[0]=new Z;let u=Number.MAX_VALUE;const d=Math.abs(o[0].x),h=Math.abs(o[0].y),c=Math.abs(o[0].z);d<=u&&(u=d,n.set(1,0,0)),h<=u&&(u=h,n.set(0,1,0)),c<=u&&n.set(0,0,1),a.crossVectors(o[0],n).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(o[f-1],o[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ve(o[f-1].dot(o[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(o[f],s[f])}if(e===!0){let f=Math.acos(Ve(s[0].dot(s[t]),-1,1));f/=t,o[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(o[g],f*g)),r[g].crossVectors(o[g],s[g])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Za extends si{constructor(t=0,e=0,n=1,o=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new qt){const n=e,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),c=l-this.aX,f=u-this.aY;l=c*d-f*h+this.aX,u=c*h+f*d+this.aY}return n.set(l,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Xu extends Za{constructor(t,e,n,o,s,r){super(t,e,n,n,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Ja(){let i=0,t=0,e=0,n=0;function o(s,r,a,l){i=s,t=a,e=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,u){o(r,a,u*(a-s),u*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,u,d,h){let c=(r-s)/u-(a-s)/(u+d)+(a-r)/d,f=(a-r)/d-(l-r)/(d+h)+(l-a)/h;c*=d,f*=d,o(r,a,c,f)},calc:function(s){const r=s*s,a=r*s;return i+t*s+e*r+n*a}}}const Ts=new Z,Er=new Ja,Ar=new Ja,Cr=new Ja;class Yu extends si{constructor(t=[],e=!1,n="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=o}getPoint(t,e=new Z){const n=e,o=this.points,s=o.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,d;this.closed||a>0?u=o[(a-1)%s]:(Ts.subVectors(o[0],o[1]).add(o[0]),u=Ts);const h=o[a%s],c=o[(a+1)%s];if(this.closed||a+2<s?d=o[(a+2)%s]:(Ts.subVectors(o[s-1],o[s-2]).add(o[s-1]),d=Ts),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(c),f),m=Math.pow(c.distanceToSquared(d),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Er.initNonuniformCatmullRom(u.x,h.x,c.x,d.x,g,x,m),Ar.initNonuniformCatmullRom(u.y,h.y,c.y,d.y,g,x,m),Cr.initNonuniformCatmullRom(u.z,h.z,c.z,d.z,g,x,m)}else this.curveType==="catmullrom"&&(Er.initCatmullRom(u.x,h.x,c.x,d.x,this.tension),Ar.initCatmullRom(u.y,h.y,c.y,d.y,this.tension),Cr.initCatmullRom(u.z,h.z,c.z,d.z,this.tension));return n.set(Er.calc(l),Ar.calc(l),Cr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new Z().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Fc(i,t,e,n,o){const s=(n-t)*.5,r=(o-e)*.5,a=i*i,l=i*a;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*a+s*i+e}function $u(i,t){const e=1-i;return e*e*t}function qu(i,t){return 2*(1-i)*i*t}function Zu(i,t){return i*i*t}function Xo(i,t,e,n){return $u(i,t)+qu(i,e)+Zu(i,n)}function Ju(i,t){const e=1-i;return e*e*e*t}function Ku(i,t){const e=1-i;return 3*e*e*i*t}function ju(i,t){return 3*(1-i)*i*i*t}function Qu(i,t){return i*i*i*t}function Yo(i,t,e,n,o){return Ju(i,t)+Ku(i,e)+ju(i,n)+Qu(i,o)}class r0 extends si{constructor(t=new qt,e=new qt,n=new qt,o=new qt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new qt){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Yo(t,o.x,s.x,r.x,a.x),Yo(t,o.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class td extends si{constructor(t=new Z,e=new Z,n=new Z,o=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new Z){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Yo(t,o.x,s.x,r.x,a.x),Yo(t,o.y,s.y,r.y,a.y),Yo(t,o.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class a0 extends si{constructor(t=new qt,e=new qt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new qt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new qt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ed extends si{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class c0 extends si{constructor(t=new qt,e=new qt,n=new qt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new qt){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(Xo(t,o.x,s.x,r.x),Xo(t,o.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nd extends si{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(Xo(t,o.x,s.x,r.x),Xo(t,o.y,s.y,r.y),Xo(t,o.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class l0 extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new qt){const n=e,o=this.points,s=(o.length-1)*t,r=Math.floor(s),a=s-r,l=o[r===0?r:r-1],u=o[r],d=o[r>o.length-2?o.length-1:r+1],h=o[r>o.length-3?o.length-1:r+2];return n.set(Fc(a,l.x,u.x,d.x,h.x),Fc(a,l.y,u.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new qt().fromArray(o))}return this}}var Pa=Object.freeze({__proto__:null,ArcCurve:Xu,CatmullRomCurve3:Yu,CubicBezierCurve:r0,CubicBezierCurve3:td,EllipseCurve:Za,LineCurve:a0,LineCurve3:ed,QuadraticBezierCurve:c0,QuadraticBezierCurve3:nd,SplineCurve:l0});class id extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=n){const r=o[s]-n,a=this.curves[s],l=a.getLength(),u=l===0?0:1-r/l;return a.getPointAt(u,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,o=this.curves.length;n<o;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let o=0,s=this.curves;o<s.length;o++){const r=s[o],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let u=0;u<l.length;u++){const d=l[u];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const o=this.curves[e];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(new Pa[o.type]().fromJSON(o))}return this}}class Ys extends id{constructor(t){super(),this.type="Path",this.currentPoint=new qt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new a0(this.currentPoint.clone(),new qt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,o){const s=new c0(this.currentPoint.clone(),new qt(t,e),new qt(n,o));return this.curves.push(s),this.currentPoint.set(n,o),this}bezierCurveTo(t,e,n,o,s,r){const a=new r0(this.currentPoint.clone(),new qt(t,e),new qt(n,o),new qt(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new l0(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,o,s,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,o,s,r),this}absarc(t,e,n,o,s,r){return this.absellipse(t,e,n,n,o,s,r),this}ellipse(t,e,n,o,s,r,a,l){const u=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+u,e+d,n,o,s,r,a,l),this}absellipse(t,e,n,o,s,r,a,l){const u=new Za(t,e,n,o,s,r,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const d=u.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ka extends $e{constructor(t=[new qt(0,-.5),new qt(.5,0),new qt(0,.5)],e=12,n=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:o},e=Math.floor(e),o=Ve(o,0,Math.PI*2);const s=[],r=[],a=[],l=[],u=[],d=1/e,h=new Z,c=new qt,f=new Z,g=new Z,x=new Z;let m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let y=0;y<=e;y++){const M=n+y*d*o,v=Math.sin(M),C=Math.cos(M);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*v,h.y=t[b].y,h.z=t[b].x*C,r.push(h.x,h.y,h.z),c.x=y/e,c.y=b/(t.length-1),a.push(c.x,c.y);const E=l[3*b+0]*v,P=l[3*b+1],w=l[3*b+0]*C;u.push(E,P,w)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){const v=M+y*t.length,C=v,b=v+t.length,E=v+t.length+1,P=v+1;s.push(C,b,P),s.push(E,P,b)}this.setIndex(s),this.setAttribute("position",new qe(r,3)),this.setAttribute("uv",new qe(a,2)),this.setAttribute("normal",new qe(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ka(t.points,t.segments,t.phiStart,t.phiLength)}}class Vi extends Ka{constructor(t=1,e=1,n=4,o=8){const s=new Ys;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),o),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:o}}static fromJSON(t){return new Vi(t.radius,t.length,t.capSegments,t.radialSegments)}}class ja extends $e{constructor(t=1,e=32,n=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:o},e=Math.max(3,e);const s=[],r=[],a=[],l=[],u=new Z,d=new qt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,c=3;h<=e;h++,c+=3){const f=n+h/e*o;u.x=t*Math.cos(f),u.y=t*Math.sin(f),r.push(u.x,u.y,u.z),a.push(0,0,1),d.x=(r[c]/t+1)/2,d.y=(r[c+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(a,3)),this.setAttribute("uv",new qe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ja(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ie extends $e{constructor(t=1,e=1,n=1,o=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const u=this;o=Math.floor(o),s=Math.floor(s);const d=[],h=[],c=[],f=[];let g=0;const x=[],m=n/2;let p=0;y(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(f,2));function y(){const v=new Z,C=new Z;let b=0;const E=(e-t)/n;for(let P=0;P<=s;P++){const w=[],_=P/s,T=_*(e-t)+t;for(let I=0;I<=o;I++){const U=I/o,F=U*l+a,Y=Math.sin(F),H=Math.cos(F);C.x=T*Y,C.y=-_*n+m,C.z=T*H,h.push(C.x,C.y,C.z),v.set(Y,E,H).normalize(),c.push(v.x,v.y,v.z),f.push(U,1-_),w.push(g++)}x.push(w)}for(let P=0;P<o;P++)for(let w=0;w<s;w++){const _=x[w][P],T=x[w+1][P],I=x[w+1][P+1],U=x[w][P+1];(t>0||w!==0)&&(d.push(_,T,U),b+=3),(e>0||w!==s-1)&&(d.push(T,I,U),b+=3)}u.addGroup(p,b,0),p+=b}function M(v){const C=g,b=new qt,E=new Z;let P=0;const w=v===!0?t:e,_=v===!0?1:-1;for(let I=1;I<=o;I++)h.push(0,m*_,0),c.push(0,_,0),f.push(.5,.5),g++;const T=g;for(let I=0;I<=o;I++){const F=I/o*l+a,Y=Math.cos(F),H=Math.sin(F);E.x=w*H,E.y=m*_,E.z=w*Y,h.push(E.x,E.y,E.z),c.push(0,_,0),b.x=Y*.5+.5,b.y=H*.5*_+.5,f.push(b.x,b.y),g++}for(let I=0;I<o;I++){const U=C+I,F=T+I;v===!0?d.push(F,F+1,U):d.push(F+1,F,U),P+=3}u.addGroup(p,P,v===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ie(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ln extends ie{constructor(t=1,e=1,n=32,o=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,o,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:o,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new ln(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zs extends $e{constructor(t=[],e=[],n=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:o};const s=[],r=[];a(o),u(n),d(),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(s.slice(),3)),this.setAttribute("uv",new qe(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const M=new Z,v=new Z,C=new Z;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],v),f(e[b+2],C),l(M,v,C,y)}function l(y,M,v,C){const b=C+1,E=[];for(let P=0;P<=b;P++){E[P]=[];const w=y.clone().lerp(v,P/b),_=M.clone().lerp(v,P/b),T=b-P;for(let I=0;I<=T;I++)I===0&&P===b?E[P][I]=w:E[P][I]=w.clone().lerp(_,I/T)}for(let P=0;P<b;P++)for(let w=0;w<2*(b-P)-1;w++){const _=Math.floor(w/2);w%2===0?(c(E[P][_+1]),c(E[P+1][_]),c(E[P][_])):(c(E[P][_+1]),c(E[P+1][_+1]),c(E[P+1][_]))}}function u(y){const M=new Z;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(y),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function d(){const y=new Z;for(let M=0;M<s.length;M+=3){y.x=s[M+0],y.y=s[M+1],y.z=s[M+2];const v=m(y)/2/Math.PI+.5,C=p(y)/Math.PI+.5;r.push(v,1-C)}g(),h()}function h(){for(let y=0;y<r.length;y+=6){const M=r[y+0],v=r[y+2],C=r[y+4],b=Math.max(M,v,C),E=Math.min(M,v,C);b>.9&&E<.1&&(M<.2&&(r[y+0]+=1),v<.2&&(r[y+2]+=1),C<.2&&(r[y+4]+=1))}}function c(y){s.push(y.x,y.y,y.z)}function f(y,M){const v=y*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const y=new Z,M=new Z,v=new Z,C=new Z,b=new qt,E=new qt,P=new qt;for(let w=0,_=0;w<s.length;w+=9,_+=6){y.set(s[w+0],s[w+1],s[w+2]),M.set(s[w+3],s[w+4],s[w+5]),v.set(s[w+6],s[w+7],s[w+8]),b.set(r[_+0],r[_+1]),E.set(r[_+2],r[_+3]),P.set(r[_+4],r[_+5]),C.copy(y).add(M).add(v).divideScalar(3);const T=m(C);x(b,_+0,y,T),x(E,_+2,M,T),x(P,_+4,v,T)}}function x(y,M,v,C){C<0&&y.x===1&&(r[M]=y.x-1),v.x===0&&v.z===0&&(r[M]=C/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zs(t.vertices,t.indices,t.radius,t.details)}}class Ai extends Zs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,o=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-o,-n,0,-o,n,0,o,-n,0,o,n,-o,-n,0,-o,n,0,o,-n,0,o,n,0,-n,0,-o,n,0,-o,-n,0,o,n,0,o],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ai(t.radius,t.detail)}}const Es=new Z,As=new Z,Rr=new Z,Cs=new Wn;class od extends $e{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const o=Math.pow(10,4),s=Math.cos(Gs*e),r=t.getIndex(),a=t.getAttribute("position"),l=r?r.count:a.count,u=[0,0,0],d=["a","b","c"],h=new Array(3),c={},f=[];for(let g=0;g<l;g+=3){r?(u[0]=r.getX(g),u[1]=r.getX(g+1),u[2]=r.getX(g+2)):(u[0]=g,u[1]=g+1,u[2]=g+2);const{a:x,b:m,c:p}=Cs;if(x.fromBufferAttribute(a,u[0]),m.fromBufferAttribute(a,u[1]),p.fromBufferAttribute(a,u[2]),Cs.getNormal(Rr),h[0]=`${Math.round(x.x*o)},${Math.round(x.y*o)},${Math.round(x.z*o)}`,h[1]=`${Math.round(m.x*o)},${Math.round(m.y*o)},${Math.round(m.z*o)}`,h[2]=`${Math.round(p.x*o)},${Math.round(p.y*o)},${Math.round(p.z*o)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let y=0;y<3;y++){const M=(y+1)%3,v=h[y],C=h[M],b=Cs[d[y]],E=Cs[d[M]],P=`${v}_${C}`,w=`${C}_${v}`;w in c&&c[w]?(Rr.dot(c[w].normal)<=s&&(f.push(b.x,b.y,b.z),f.push(E.x,E.y,E.z)),c[w]=null):P in c||(c[P]={index0:u[y],index1:u[M],normal:Rr.clone()})}}for(const g in c)if(c[g]){const{index0:x,index1:m}=c[g];Es.fromBufferAttribute(a,x),As.fromBufferAttribute(a,m),f.push(Es.x,Es.y,Es.z),f.push(As.x,As.y,As.z)}this.setAttribute("position",new qe(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class an extends Ys{constructor(t){super(t),this.uuid=Co(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,o=this.holes.length;n<o;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const o=this.holes[e];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(new Ys().fromJSON(o))}return this}}class sd{static triangulate(t,e,n=2){const o=e&&e.length,s=o?e[0]*n:t.length;let r=u0(t,0,s,n,!0);const a=[];if(!r||r.next===r.prev)return a;let l,u,d,h,c,f,g;if(o&&(r=ud(t,e,r,n)),t.length>80*n){l=d=t[0],u=h=t[1];for(let x=n;x<s;x+=n)c=t[x],f=t[x+1],c<l&&(l=c),f<u&&(u=f),c>d&&(d=c),f>h&&(h=f);g=Math.max(d-l,h-u),g=g!==0?32767/g:0}return Jo(r,a,n,l,u,g,0),a}}function u0(i,t,e,n,o){let s,r;if(o===yd(i,t,e,n)>0)for(s=t;s<e;s+=n)r=Nc(s,i[s],i[s+1],r);else for(s=e-n;s>=t;s-=n)r=Nc(s,i[s],i[s+1],r);return r&&Js(r,r.next)&&(jo(r),r=r.next),r}function Ji(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Js(e,e.next)||dn(e.prev,e,e.next)===0)){if(jo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Jo(i,t,e,n,o,s,r){if(!i)return;!r&&s&&md(i,n,o,s);let a=i,l,u;for(;i.prev!==i.next;){if(l=i.prev,u=i.next,s?ad(i,n,o,s):rd(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(u.i/e|0),jo(i),i=u.next,a=u.next;continue}if(i=u,i===a){r?r===1?(i=cd(Ji(i),t,e),Jo(i,t,e,n,o,s,2)):r===2&&ld(i,t,e,n,o,s):Jo(Ji(i),t,e,n,o,s,1);break}}}function rd(i){const t=i.prev,e=i,n=i.next;if(dn(t,e,n)>=0)return!1;const o=t.x,s=e.x,r=n.x,a=t.y,l=e.y,u=n.y,d=o<s?o<r?o:r:s<r?s:r,h=a<l?a<u?a:u:l<u?l:u,c=o>s?o>r?o:r:s>r?s:r,f=a>l?a>u?a:u:l>u?l:u;let g=n.next;for(;g!==t;){if(g.x>=d&&g.x<=c&&g.y>=h&&g.y<=f&&mo(o,a,s,l,r,u,g.x,g.y)&&dn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ad(i,t,e,n){const o=i.prev,s=i,r=i.next;if(dn(o,s,r)>=0)return!1;const a=o.x,l=s.x,u=r.x,d=o.y,h=s.y,c=r.y,f=a<l?a<u?a:u:l<u?l:u,g=d<h?d<c?d:c:h<c?h:c,x=a>l?a>u?a:u:l>u?l:u,m=d>h?d>c?d:c:h>c?h:c,p=Da(f,g,t,e,n),y=Da(x,m,t,e,n);let M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==o&&M!==r&&mo(a,d,l,h,u,c,M.x,M.y)&&dn(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==o&&v!==r&&mo(a,d,l,h,u,c,v.x,v.y)&&dn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==o&&M!==r&&mo(a,d,l,h,u,c,M.x,M.y)&&dn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==o&&v!==r&&mo(a,d,l,h,u,c,v.x,v.y)&&dn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function cd(i,t,e){let n=i;do{const o=n.prev,s=n.next.next;!Js(o,s)&&d0(o,n,n.next,s)&&Ko(o,s)&&Ko(s,o)&&(t.push(o.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),jo(n),jo(n.next),n=i=s),n=n.next}while(n!==i);return Ji(n)}function ld(i,t,e,n,o,s){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&_d(r,a)){let l=h0(r,a);r=Ji(r,r.next),l=Ji(l,l.next),Jo(r,t,e,n,o,s,0),Jo(l,t,e,n,o,s,0);return}a=a.next}r=r.next}while(r!==i)}function ud(i,t,e,n){const o=[];let s,r,a,l,u;for(s=0,r=t.length;s<r;s++)a=t[s]*n,l=s<r-1?t[s+1]*n:i.length,u=u0(i,a,l,n,!1),u===u.next&&(u.steiner=!0),o.push(xd(u));for(o.sort(dd),s=0;s<o.length;s++)e=hd(o[s],e);return e}function dd(i,t){return i.x-t.x}function hd(i,t){const e=fd(i,t);if(!e)return t;const n=h0(e,i);return Ji(n,n.next),Ji(e,e.next)}function fd(i,t){let e=t,n=-1/0,o;const s=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const c=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(c<=s&&c>n&&(n=c,o=e.x<e.next.x?e:e.next,c===s))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,u=o.y;let d=1/0,h;e=o;do s>=e.x&&e.x>=l&&s!==e.x&&mo(r<u?s:n,r,l,u,r<u?n:s,r,e.x,e.y)&&(h=Math.abs(r-e.y)/(s-e.x),Ko(e,i)&&(h<d||h===d&&(e.x>o.x||e.x===o.x&&pd(o,e)))&&(o=e,d=h)),e=e.next;while(e!==a);return o}function pd(i,t){return dn(i.prev,i,t.prev)<0&&dn(t.next,i,i.next)<0}function md(i,t,e,n){let o=i;do o.z===0&&(o.z=Da(o.x,o.y,t,e,n)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==i);o.prevZ.nextZ=null,o.prevZ=null,gd(o)}function gd(i){let t,e,n,o,s,r,a,l,u=1;do{for(e=i,i=null,s=null,r=0;e;){for(r++,n=e,a=0,t=0;t<u&&(a++,n=n.nextZ,!!n);t++);for(l=u;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(o=e,e=e.nextZ,a--):(o=n,n=n.nextZ,l--),s?s.nextZ=o:i=o,o.prevZ=s,s=o;e=n}s.nextZ=null,u*=2}while(r>1);return i}function Da(i,t,e,n,o){return i=(i-e)*o|0,t=(t-n)*o|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function xd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function mo(i,t,e,n,o,s,r,a){return(o-r)*(t-a)>=(i-r)*(s-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(o-r)*(n-a)}function _d(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!vd(i,t)&&(Ko(i,t)&&Ko(t,i)&&Md(i,t)&&(dn(i.prev,i,t.prev)||dn(i,t.prev,t))||Js(i,t)&&dn(i.prev,i,i.next)>0&&dn(t.prev,t,t.next)>0)}function dn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Js(i,t){return i.x===t.x&&i.y===t.y}function d0(i,t,e,n){const o=Ps(dn(i,t,e)),s=Ps(dn(i,t,n)),r=Ps(dn(e,n,i)),a=Ps(dn(e,n,t));return!!(o!==s&&r!==a||o===0&&Rs(i,e,t)||s===0&&Rs(i,n,t)||r===0&&Rs(e,i,n)||a===0&&Rs(e,t,n))}function Rs(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ps(i){return i>0?1:i<0?-1:0}function vd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&d0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ko(i,t){return dn(i.prev,i,i.next)<0?dn(i,t,i.next)>=0&&dn(i,i.prev,t)>=0:dn(i,t,i.prev)<0||dn(i,i.next,t)<0}function Md(i,t){let e=i,n=!1;const o=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&o<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function h0(i,t){const e=new Ia(i.i,i.x,i.y),n=new Ia(t.i,t.x,t.y),o=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=o,o.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Nc(i,t,e,n){const o=new Ia(i,t,e);return n?(o.next=n.next,o.prev=n,n.next.prev=o,n.next=o):(o.prev=o,o.next=o),o}function jo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ia(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function yd(i,t,e,n){let o=0;for(let s=t,r=e-n;s<e;s+=n)o+=(i[r]-i[s])*(i[s+1]+i[r+1]),r=s;return o}class Ci{static area(t){const e=t.length;let n=0;for(let o=e-1,s=0;s<e;o=s++)n+=t[o].x*t[s].y-t[s].x*t[o].y;return n*.5}static isClockWise(t){return Ci.area(t)<0}static triangulateShape(t,e){const n=[],o=[],s=[];Oc(t),zc(n,t);let r=t.length;e.forEach(Oc);for(let l=0;l<e.length;l++)o.push(r),r+=e[l].length,zc(n,e[l]);const a=sd.triangulate(n,o);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Oc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class An extends $e{constructor(t=new an([new qt(.5,.5),new qt(-.5,.5),new qt(-.5,-.5),new qt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,o=[],s=[];for(let a=0,l=t.length;a<l;a++){const u=t[a];r(u)}this.setAttribute("position",new qe(o,3)),this.setAttribute("uv",new qe(s,2)),this.computeVertexNormals();function r(a){const l=[],u=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let c=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Sd;let M,v=!1,C,b,E,P;p&&(M=p.getSpacedPoints(d),v=!0,c=!1,C=p.computeFrenetFrames(d,!1),b=new Z,E=new Z,P=new Z),c||(m=0,f=0,g=0,x=0);const w=a.extractPoints(u);let _=w.shape;const T=w.holes;if(!Ci.isClockWise(_)){_=_.reverse();for(let ut=0,K=T.length;ut<K;ut++){const D=T[ut];Ci.isClockWise(D)&&(T[ut]=D.reverse())}}const U=Ci.triangulateShape(_,T),F=_;for(let ut=0,K=T.length;ut<K;ut++){const D=T[ut];_=_.concat(D)}function Y(ut,K,D){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(K,D)}const H=_.length,N=U.length;function G(ut,K,D){let dt,et,mt;const Tt=ut.x-K.x,Ht=ut.y-K.y,Nt=D.x-ut.x,L=D.y-ut.y,R=Tt*Tt+Ht*Ht,tt=Tt*L-Ht*Nt;if(Math.abs(tt)>Number.EPSILON){const pt=Math.sqrt(R),_t=Math.sqrt(Nt*Nt+L*L),ft=K.x-Ht/pt,Yt=K.y+Tt/pt,Ot=D.x-L/_t,zt=D.y+Nt/_t,ne=((Ot-ft)*L-(zt-Yt)*Nt)/(Tt*L-Ht*Nt);dt=ft+Tt*ne-ut.x,et=Yt+Ht*ne-ut.y;const Et=dt*dt+et*et;if(Et<=2)return new qt(dt,et);mt=Math.sqrt(Et/2)}else{let pt=!1;Tt>Number.EPSILON?Nt>Number.EPSILON&&(pt=!0):Tt<-Number.EPSILON?Nt<-Number.EPSILON&&(pt=!0):Math.sign(Ht)===Math.sign(L)&&(pt=!0),pt?(dt=-Ht,et=Tt,mt=Math.sqrt(R)):(dt=Tt,et=Ht,mt=Math.sqrt(R/2))}return new qt(dt/mt,et/mt)}const q=[];for(let ut=0,K=F.length,D=K-1,dt=ut+1;ut<K;ut++,D++,dt++)D===K&&(D=0),dt===K&&(dt=0),q[ut]=G(F[ut],F[D],F[dt]);const V=[];let B,X=q.concat();for(let ut=0,K=T.length;ut<K;ut++){const D=T[ut];B=[];for(let dt=0,et=D.length,mt=et-1,Tt=dt+1;dt<et;dt++,mt++,Tt++)mt===et&&(mt=0),Tt===et&&(Tt=0),B[dt]=G(D[dt],D[mt],D[Tt]);V.push(B),X=X.concat(B)}for(let ut=0;ut<m;ut++){const K=ut/m,D=f*Math.cos(K*Math.PI/2),dt=g*Math.sin(K*Math.PI/2)+x;for(let et=0,mt=F.length;et<mt;et++){const Tt=Y(F[et],q[et],dt);rt(Tt.x,Tt.y,-D)}for(let et=0,mt=T.length;et<mt;et++){const Tt=T[et];B=V[et];for(let Ht=0,Nt=Tt.length;Ht<Nt;Ht++){const L=Y(Tt[Ht],B[Ht],dt);rt(L.x,L.y,-D)}}}const ct=g+x;for(let ut=0;ut<H;ut++){const K=c?Y(_[ut],X[ut],ct):_[ut];v?(E.copy(C.normals[0]).multiplyScalar(K.x),b.copy(C.binormals[0]).multiplyScalar(K.y),P.copy(M[0]).add(E).add(b),rt(P.x,P.y,P.z)):rt(K.x,K.y,0)}for(let ut=1;ut<=d;ut++)for(let K=0;K<H;K++){const D=c?Y(_[K],X[K],ct):_[K];v?(E.copy(C.normals[ut]).multiplyScalar(D.x),b.copy(C.binormals[ut]).multiplyScalar(D.y),P.copy(M[ut]).add(E).add(b),rt(P.x,P.y,P.z)):rt(D.x,D.y,h/d*ut)}for(let ut=m-1;ut>=0;ut--){const K=ut/m,D=f*Math.cos(K*Math.PI/2),dt=g*Math.sin(K*Math.PI/2)+x;for(let et=0,mt=F.length;et<mt;et++){const Tt=Y(F[et],q[et],dt);rt(Tt.x,Tt.y,h+D)}for(let et=0,mt=T.length;et<mt;et++){const Tt=T[et];B=V[et];for(let Ht=0,Nt=Tt.length;Ht<Nt;Ht++){const L=Y(Tt[Ht],B[Ht],dt);v?rt(L.x,L.y+M[d-1].y,M[d-1].x+D):rt(L.x,L.y,h+D)}}}$(),st();function $(){const ut=o.length/3;if(c){let K=0,D=H*K;for(let dt=0;dt<N;dt++){const et=U[dt];yt(et[2]+D,et[1]+D,et[0]+D)}K=d+m*2,D=H*K;for(let dt=0;dt<N;dt++){const et=U[dt];yt(et[0]+D,et[1]+D,et[2]+D)}}else{for(let K=0;K<N;K++){const D=U[K];yt(D[2],D[1],D[0])}for(let K=0;K<N;K++){const D=U[K];yt(D[0]+H*d,D[1]+H*d,D[2]+H*d)}}n.addGroup(ut,o.length/3-ut,0)}function st(){const ut=o.length/3;let K=0;Q(F,K),K+=F.length;for(let D=0,dt=T.length;D<dt;D++){const et=T[D];Q(et,K),K+=et.length}n.addGroup(ut,o.length/3-ut,1)}function Q(ut,K){let D=ut.length;for(;--D>=0;){const dt=D;let et=D-1;et<0&&(et=ut.length-1);for(let mt=0,Tt=d+m*2;mt<Tt;mt++){const Ht=H*mt,Nt=H*(mt+1),L=K+dt+Ht,R=K+et+Ht,tt=K+et+Nt,pt=K+dt+Nt;At(L,R,tt,pt)}}}function rt(ut,K,D){l.push(ut),l.push(K),l.push(D)}function yt(ut,K,D){wt(ut),wt(K),wt(D);const dt=o.length/3,et=y.generateTopUV(n,o,dt-3,dt-2,dt-1);Ut(et[0]),Ut(et[1]),Ut(et[2])}function At(ut,K,D,dt){wt(ut),wt(K),wt(dt),wt(K),wt(D),wt(dt);const et=o.length/3,mt=y.generateSideWallUV(n,o,et-6,et-3,et-2,et-1);Ut(mt[0]),Ut(mt[1]),Ut(mt[3]),Ut(mt[1]),Ut(mt[2]),Ut(mt[3])}function wt(ut){o.push(l[ut*3+0]),o.push(l[ut*3+1]),o.push(l[ut*3+2])}function Ut(ut){s.push(ut.x),s.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return wd(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new Pa[o.type]().fromJSON(o)),new An(n,t.options)}}const Sd={generateTopUV:function(i,t,e,n,o){const s=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],u=t[o*3],d=t[o*3+1];return[new qt(s,r),new qt(a,l),new qt(u,d)]},generateSideWallUV:function(i,t,e,n,o,s){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],u=t[n*3],d=t[n*3+1],h=t[n*3+2],c=t[o*3],f=t[o*3+1],g=t[o*3+2],x=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-d)<Math.abs(r-u)?[new qt(r,1-l),new qt(u,1-h),new qt(c,1-g),new qt(x,1-p)]:[new qt(a,1-l),new qt(d,1-h),new qt(f,1-g),new qt(m,1-p)]}};function wd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,o=i.length;n<o;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class $i extends Zs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,o=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $i(t.radius,t.detail)}}class In extends $e{constructor(t=1,e=1,n=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:o};const s=t/2,r=e/2,a=Math.floor(n),l=Math.floor(o),u=a+1,d=l+1,h=t/a,c=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<d;p++){const y=p*c-r;for(let M=0;M<u;M++){const v=M*h-s;g.push(v,-y,0),x.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const M=y+u*p,v=y+u*(p+1),C=y+1+u*(p+1),b=y+1+u*p;f.push(M,v,b),f.push(v,C,b)}this.setIndex(f),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(x,3)),this.setAttribute("uv",new qe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.width,t.height,t.widthSegments,t.heightSegments)}}class Yn extends $e{constructor(t=new an([new qt(0,.5),new qt(-.5,-.5),new qt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],o=[],s=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)u(t);else for(let d=0;d<t.length;d++)u(t[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(s,3)),this.setAttribute("uv",new qe(r,2));function u(d){const h=o.length/3,c=d.extractPoints(e);let f=c.shape;const g=c.holes;Ci.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];Ci.isClockWise(y)===!0&&(g[m]=y.reverse())}const x=Ci.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){const y=f[m];o.push(y.x,y.y,0),s.push(0,0,1),r.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){const y=x[m],M=y[0]+h,v=y[1]+h,C=y[2]+h;n.push(M,v,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return bd(e,t)}static fromJSON(t,e){const n=[];for(let o=0,s=t.shapes.length;o<s;o++){const r=e[t.shapes[o]];n.push(r)}return new Yn(n,t.curveSegments)}}function bd(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const o=i[e];t.shapes.push(o.uuid)}else t.shapes.push(i.uuid);return t}class mn extends $e{constructor(t=1,e=32,n=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let u=0;const d=[],h=new Z,c=new Z,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const y=[],M=p/n;let v=0;p===0&&r===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){const b=C/e;h.x=-t*Math.cos(o+b*s)*Math.sin(r+M*a),h.y=t*Math.cos(r+M*a),h.z=t*Math.sin(o+b*s)*Math.sin(r+M*a),g.push(h.x,h.y,h.z),c.copy(h).normalize(),x.push(c.x,c.y,c.z),m.push(b+v,1-M),y.push(u++)}d.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const M=d[p][y+1],v=d[p][y],C=d[p+1][y],b=d[p+1][y+1];(p!==0||r>0)&&f.push(M,v,b),(p!==n-1||l<Math.PI)&&f.push(v,C,b)}this.setIndex(f),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(x,3)),this.setAttribute("uv",new qe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Di extends $e{constructor(t=1,e=.4,n=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:o,arc:s},n=Math.floor(n),o=Math.floor(o);const r=[],a=[],l=[],u=[],d=new Z,h=new Z,c=new Z;for(let f=0;f<=n;f++)for(let g=0;g<=o;g++){const x=g/o*s,m=f/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(x),h.y=(t+e*Math.cos(m))*Math.sin(x),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),c.subVectors(h,d).normalize(),l.push(c.x,c.y,c.z),u.push(g/o),u.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=o;g++){const x=(o+1)*f+g-1,m=(o+1)*(f-1)+g-1,p=(o+1)*(f-1)+g,y=(o+1)*f+g;r.push(x,m,y),r.push(m,p,y)}this.setIndex(r),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Di(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class bt extends Do{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Td extends Do{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Q0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ed extends Do{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Bc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Ad{constructor(t,e,n){const o=this;let s=!1,r=0,a=0,l;const u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,s===!1&&o.onStart!==void 0&&o.onStart(d,r,a),s=!0},this.itemEnd=function(d){r++,o.onProgress!==void 0&&o.onProgress(d,r,a),r===a&&(s=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(d){o.onError!==void 0&&o.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return u.push(d,h),this},this.removeHandler=function(d){const h=u.indexOf(d);return h!==-1&&u.splice(h,2),this},this.getHandler=function(d){for(let h=0,c=u.length;h<c;h+=2){const f=u[h],g=u[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}}const Cd=new Ad;class Qa{constructor(t){this.manager=t!==void 0?t:Cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(o,s){n.load(t,o,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Qa.DEFAULT_MATERIAL_NAME="__DEFAULT";class Rd extends Qa{constructor(t){super(t)}load(t,e,n,o){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=Bc.get(t);if(r!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0),r;const a=Zo("img");function l(){d(),Bc.add(t,this),e&&e(this),s.manager.itemEnd(t)}function u(h){d(),o&&o(h),s.manager.itemError(t),s.manager.itemEnd(t)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class Pd extends Qa{constructor(t){super(t)}load(t,e,n,o){const s=new En,r=new Rd(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,o),s}}class tc extends xn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Dd extends tc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Pr=new je,Gc=new Z,Hc=new Z;class f0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qa,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Gc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gc),Hc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hc),e.updateMatrixWorld(),Pr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const kc=new je,ko=new Z,Dr=new Z;class Id extends f0{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qt(4,2),this._viewportCount=6,this._viewports=[new tn(2,1,1,1),new tn(0,1,1,1),new tn(3,1,1,1),new tn(1,1,1,1),new tn(3,0,1,1),new tn(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,o=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ko.setFromMatrixPosition(t.matrixWorld),n.position.copy(ko),Dr.copy(n.position),Dr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Dr),n.updateMatrixWorld(),o.makeTranslation(-ko.x,-ko.y,-ko.z),kc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kc)}}class gi extends tc{constructor(t,e,n=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=o,this.shadow=new Id}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class p0 extends n0{constructor(t=-1,e=1,n=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=o+e,l=o-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ld extends f0{constructor(){super(new p0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ud extends tc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new Ld}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Fd extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const Vc=new je;class Nd{constructor(t,e,n=0,o=1/0){this.ray=new Wa(t,e),this.near=n,this.far=o,this.camera=null,this.layers=new Xa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vc),this}intersectObject(t,e=!0,n=[]){return La(t,this,n,e),n.sort(Wc),n}intersectObjects(t,e=!0,n=[]){for(let o=0,s=t.length;o<s;o++)La(t[o],this,n,e);return n.sort(Wc),n}}function Wc(i,t){return i.distance-t.distance}function La(i,t,e,n){let o=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(o=!1),o===!0&&n===!0){const s=i.children;for(let r=0,a=s.length;r<a;r++)La(s[r],t,e,!0)}}function Xc(i,t,e,n){const o=Od(n);switch(e){case kl:return i*t;case Wl:return i*t;case Xl:return i*t*2;case Ba:return i*t/o.components*o.byteLength;case Ga:return i*t/o.components*o.byteLength;case Yl:return i*t*2/o.components*o.byteLength;case Ha:return i*t*2/o.components*o.byteLength;case Vl:return i*t*3/o.components*o.byteLength;case Kn:return i*t*4/o.components*o.byteLength;case ka:return i*t*4/o.components*o.byteLength;case Fs:case Ns:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Os:case zs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oa:case ra:return Math.max(i,16)*Math.max(t,8)/4;case ia:case sa:return Math.max(i,8)*Math.max(t,8)/2;case aa:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case da:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ha:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ma:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ga:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _a:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case va:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ya:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bs:case ba:case Ta:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $l:case Ea:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Aa:case Ca:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Od(i){switch(i){case pi:case Bl:return{byteLength:1,components:1};case qo:case Gl:case Qo:return{byteLength:2,components:1};case Oa:case za:return{byteLength:2,components:4};case qi:case Na:case ni:return{byteLength:4,components:1};case Hl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fa);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function m0(){let i=null,t=!1,e=null,n=null;function o(s,r){e(s,r),n=i.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(o),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function zd(i){const t=new WeakMap;function e(a,l){const u=a.array,d=a.usage,h=u.byteLength,c=i.createBuffer();i.bindBuffer(l,c),i.bufferData(l,u,d),a.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,u){const d=l.array,h=l.updateRanges;if(i.bindBuffer(u,a),h.length===0)i.bufferSubData(u,0,d);else{h.sort((f,g)=>f.start-g.start);let c=0;for(let f=1;f<h.length;f++){const g=h[c],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++c,h[c]=x)}h.length=c+1;for(let f=0,g=h.length;f<g;f++){const x=h[f];i.bufferSubData(u,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=t.get(a);if(u===void 0)t.set(a,e(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,l),u.version=a.version}}return{get:o,remove:s,update:r}}var Bd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gd=`#ifdef USE_ALPHAHASH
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
#endif`,Hd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xd=`#ifdef USE_AOMAP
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
#endif`,Yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$d=`#ifdef USE_BATCHING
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
#endif`,qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jd=`#ifdef USE_IRIDESCENCE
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
#endif`,Qd=`#ifdef USE_BUMPMAP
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
#endif`,th=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ih=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,oh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ah=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ch=`#define PI 3.141592653589793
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
} // validated`,lh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,uh=`vec3 transformedNormal = objectNormal;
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
#endif`,dh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ph=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mh="gl_FragColor = linearToOutputTexel( gl_FragColor );",gh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xh=`#ifdef USE_ENVMAP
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
#endif`,_h=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vh=`#ifdef USE_ENVMAP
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
#endif`,Mh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yh=`#ifdef USE_ENVMAP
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
#endif`,Sh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Th=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eh=`#ifdef USE_GRADIENTMAP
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
}`,Ah=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ch=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ph=`uniform bool receiveShadow;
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
#endif`,Dh=`#ifdef USE_ENVMAP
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
#endif`,Ih=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nh=`PhysicalMaterial material;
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
#endif`,Oh=`struct PhysicalMaterial {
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
}`,zh=`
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
#endif`,Bh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$h=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qh=`#if defined( USE_POINTS_UV )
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
#endif`,Zh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tf=`#ifdef USE_MORPHTARGETS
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
#endif`,ef=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,of=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,af=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cf=`#ifdef USE_NORMALMAP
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
#endif`,lf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,df=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ff=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_f=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bf=`float getShadowMask() {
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
}`,Tf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ef=`#ifdef USE_SKINNING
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
#endif`,Af=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cf=`#ifdef USE_SKINNING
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
#endif`,Rf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Df=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,If=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lf=`#ifdef USE_TRANSMISSION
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
#endif`,Uf=`#ifdef USE_TRANSMISSION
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
#endif`,Ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gf=`uniform sampler2D t2D;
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
}`,Hf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xf=`#include <common>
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
}`,Yf=`#if DEPTH_PACKING == 3200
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
}`,$f=`#define DISTANCE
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
}`,qf=`#define DISTANCE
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
}`,Zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kf=`uniform float scale;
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
}`,jf=`uniform vec3 diffuse;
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
}`,Qf=`#include <common>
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
}`,tp=`uniform vec3 diffuse;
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
}`,ep=`#define LAMBERT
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
}`,np=`#define LAMBERT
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
}`,ip=`#define MATCAP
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
}`,op=`#define MATCAP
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
}`,sp=`#define NORMAL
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
}`,rp=`#define NORMAL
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
}`,ap=`#define PHONG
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
}`,cp=`#define PHONG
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
}`,lp=`#define STANDARD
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
}`,up=`#define STANDARD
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
}`,dp=`#define TOON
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
}`,hp=`#define TOON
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
}`,fp=`uniform float size;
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
}`,pp=`uniform vec3 diffuse;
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
}`,mp=`#include <common>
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
}`,gp=`uniform vec3 color;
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
}`,xp=`uniform float rotation;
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
}`,_p=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:Bd,alphahash_pars_fragment:Gd,alphamap_fragment:Hd,alphamap_pars_fragment:kd,alphatest_fragment:Vd,alphatest_pars_fragment:Wd,aomap_fragment:Xd,aomap_pars_fragment:Yd,batching_pars_vertex:$d,batching_vertex:qd,begin_vertex:Zd,beginnormal_vertex:Jd,bsdfs:Kd,iridescence_fragment:jd,bumpmap_pars_fragment:Qd,clipping_planes_fragment:th,clipping_planes_pars_fragment:eh,clipping_planes_pars_vertex:nh,clipping_planes_vertex:ih,color_fragment:oh,color_pars_fragment:sh,color_pars_vertex:rh,color_vertex:ah,common:ch,cube_uv_reflection_fragment:lh,defaultnormal_vertex:uh,displacementmap_pars_vertex:dh,displacementmap_vertex:hh,emissivemap_fragment:fh,emissivemap_pars_fragment:ph,colorspace_fragment:mh,colorspace_pars_fragment:gh,envmap_fragment:xh,envmap_common_pars_fragment:_h,envmap_pars_fragment:vh,envmap_pars_vertex:Mh,envmap_physical_pars_fragment:Dh,envmap_vertex:yh,fog_vertex:Sh,fog_pars_vertex:wh,fog_fragment:bh,fog_pars_fragment:Th,gradientmap_pars_fragment:Eh,lightmap_pars_fragment:Ah,lights_lambert_fragment:Ch,lights_lambert_pars_fragment:Rh,lights_pars_begin:Ph,lights_toon_fragment:Ih,lights_toon_pars_fragment:Lh,lights_phong_fragment:Uh,lights_phong_pars_fragment:Fh,lights_physical_fragment:Nh,lights_physical_pars_fragment:Oh,lights_fragment_begin:zh,lights_fragment_maps:Bh,lights_fragment_end:Gh,logdepthbuf_fragment:Hh,logdepthbuf_pars_fragment:kh,logdepthbuf_pars_vertex:Vh,logdepthbuf_vertex:Wh,map_fragment:Xh,map_pars_fragment:Yh,map_particle_fragment:$h,map_particle_pars_fragment:qh,metalnessmap_fragment:Zh,metalnessmap_pars_fragment:Jh,morphinstance_vertex:Kh,morphcolor_vertex:jh,morphnormal_vertex:Qh,morphtarget_pars_vertex:tf,morphtarget_vertex:ef,normal_fragment_begin:nf,normal_fragment_maps:of,normal_pars_fragment:sf,normal_pars_vertex:rf,normal_vertex:af,normalmap_pars_fragment:cf,clearcoat_normal_fragment_begin:lf,clearcoat_normal_fragment_maps:uf,clearcoat_pars_fragment:df,iridescence_pars_fragment:hf,opaque_fragment:ff,packing:pf,premultiplied_alpha_fragment:mf,project_vertex:gf,dithering_fragment:xf,dithering_pars_fragment:_f,roughnessmap_fragment:vf,roughnessmap_pars_fragment:Mf,shadowmap_pars_fragment:yf,shadowmap_pars_vertex:Sf,shadowmap_vertex:wf,shadowmask_pars_fragment:bf,skinbase_vertex:Tf,skinning_pars_vertex:Ef,skinning_vertex:Af,skinnormal_vertex:Cf,specularmap_fragment:Rf,specularmap_pars_fragment:Pf,tonemapping_fragment:Df,tonemapping_pars_fragment:If,transmission_fragment:Lf,transmission_pars_fragment:Uf,uv_pars_fragment:Ff,uv_pars_vertex:Nf,uv_vertex:Of,worldpos_vertex:zf,background_vert:Bf,background_frag:Gf,backgroundCube_vert:Hf,backgroundCube_frag:kf,cube_vert:Vf,cube_frag:Wf,depth_vert:Xf,depth_frag:Yf,distanceRGBA_vert:$f,distanceRGBA_frag:qf,equirect_vert:Zf,equirect_frag:Jf,linedashed_vert:Kf,linedashed_frag:jf,meshbasic_vert:Qf,meshbasic_frag:tp,meshlambert_vert:ep,meshlambert_frag:np,meshmatcap_vert:ip,meshmatcap_frag:op,meshnormal_vert:sp,meshnormal_frag:rp,meshphong_vert:ap,meshphong_frag:cp,meshphysical_vert:lp,meshphysical_frag:up,meshtoon_vert:dp,meshtoon_frag:hp,points_vert:fp,points_frag:pp,shadow_vert:mp,shadow_frag:gp,sprite_vert:xp,sprite_frag:_p},re={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},ti={basic:{uniforms:Dn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Dn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Dn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Dn([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Dn([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Dn([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Dn([re.points,re.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Dn([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Dn([re.common,re.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Dn([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Dn([re.sprite,re.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:Dn([re.common,re.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:Dn([re.lights,re.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};ti.physical={uniforms:Dn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};const Ds={r:0,b:0,g:0},Oi=new oi,vp=new je;function Mp(i,t,e,n,o,s,r){const a=new Ge(0);let l=s===!0?0:1,u,d,h=null,c=0,f=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1;const C=g(M);C===null?p(a,l):C&&C.isColor&&(p(C,1),v=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){const C=g(v);C&&(C.isCubeTexture||C.mapping===qs)?(d===void 0&&(d=new k(new he(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:Eo(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(b,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(d)),Oi.copy(v.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),d.material.uniforms.envMap.value=C,d.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(vp.makeRotationFromEuler(Oi)),d.material.toneMapped=Ze.getTransfer(C.colorSpace)!==Qe,(h!==C||c!==C.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=C,c=C.version,f=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):C&&C.isTexture&&(u===void 0&&(u=new k(new In(2,2),new mi({name:"BackgroundMaterial",uniforms:Eo(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(u)),u.material.uniforms.t2D.value=C,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.toneMapped=Ze.getTransfer(C.colorSpace)!==Qe,C.matrixAutoUpdate===!0&&C.updateMatrix(),u.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||c!==C.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=C,c=C.version,f=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null))}function p(M,v){M.getRGB(Ds,e0(i)),n.buffers.color.setClear(Ds.r,Ds.g,Ds.b,v,r)}function y(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:x,addToRenderList:m,dispose:y}}function yp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},o=c(null);let s=o,r=!1;function a(_,T,I,U,F){let Y=!1;const H=h(U,I,T);s!==H&&(s=H,u(s.object)),Y=f(_,U,I,F),Y&&g(_,U,I,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,v(_,T,I,U),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function u(_){return i.bindVertexArray(_)}function d(_){return i.deleteVertexArray(_)}function h(_,T,I){const U=I.wireframe===!0;let F=n[_.id];F===void 0&&(F={},n[_.id]=F);let Y=F[T.id];Y===void 0&&(Y={},F[T.id]=Y);let H=Y[U];return H===void 0&&(H=c(l()),Y[U]=H),H}function c(_){const T=[],I=[],U=[];for(let F=0;F<e;F++)T[F]=0,I[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:I,attributeDivisors:U,object:_,attributes:{},index:null}}function f(_,T,I,U){const F=s.attributes,Y=T.attributes;let H=0;const N=I.getAttributes();for(const G in N)if(N[G].location>=0){const V=F[G];let B=Y[G];if(B===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(B=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(B=_.instanceColor)),V===void 0||V.attribute!==B||B&&V.data!==B.data)return!0;H++}return s.attributesNum!==H||s.index!==U}function g(_,T,I,U){const F={},Y=T.attributes;let H=0;const N=I.getAttributes();for(const G in N)if(N[G].location>=0){let V=Y[G];V===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(V=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(V=_.instanceColor));const B={};B.attribute=V,V&&V.data&&(B.data=V.data),F[G]=B,H++}s.attributes=F,s.attributesNum=H,s.index=U}function x(){const _=s.newAttributes;for(let T=0,I=_.length;T<I;T++)_[T]=0}function m(_){p(_,0)}function p(_,T){const I=s.newAttributes,U=s.enabledAttributes,F=s.attributeDivisors;I[_]=1,U[_]===0&&(i.enableVertexAttribArray(_),U[_]=1),F[_]!==T&&(i.vertexAttribDivisor(_,T),F[_]=T)}function y(){const _=s.newAttributes,T=s.enabledAttributes;for(let I=0,U=T.length;I<U;I++)T[I]!==_[I]&&(i.disableVertexAttribArray(I),T[I]=0)}function M(_,T,I,U,F,Y,H){H===!0?i.vertexAttribIPointer(_,T,I,F,Y):i.vertexAttribPointer(_,T,I,U,F,Y)}function v(_,T,I,U){x();const F=U.attributes,Y=I.getAttributes(),H=T.defaultAttributeValues;for(const N in Y){const G=Y[N];if(G.location>=0){let q=F[N];if(q===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(q=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(q=_.instanceColor)),q!==void 0){const V=q.normalized,B=q.itemSize,X=t.get(q);if(X===void 0)continue;const ct=X.buffer,$=X.type,st=X.bytesPerElement,Q=$===i.INT||$===i.UNSIGNED_INT||q.gpuType===Na;if(q.isInterleavedBufferAttribute){const rt=q.data,yt=rt.stride,At=q.offset;if(rt.isInstancedInterleavedBuffer){for(let wt=0;wt<G.locationSize;wt++)p(G.location+wt,rt.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let wt=0;wt<G.locationSize;wt++)m(G.location+wt);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let wt=0;wt<G.locationSize;wt++)M(G.location+wt,B/G.locationSize,$,V,yt*st,(At+B/G.locationSize*wt)*st,Q)}else{if(q.isInstancedBufferAttribute){for(let rt=0;rt<G.locationSize;rt++)p(G.location+rt,q.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let rt=0;rt<G.locationSize;rt++)m(G.location+rt);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let rt=0;rt<G.locationSize;rt++)M(G.location+rt,B/G.locationSize,$,V,B*st,B/G.locationSize*rt*st,Q)}}else if(H!==void 0){const V=H[N];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(G.location,V);break;case 3:i.vertexAttrib3fv(G.location,V);break;case 4:i.vertexAttrib4fv(G.location,V);break;default:i.vertexAttrib1fv(G.location,V)}}}}y()}function C(){P();for(const _ in n){const T=n[_];for(const I in T){const U=T[I];for(const F in U)d(U[F].object),delete U[F];delete T[I]}delete n[_]}}function b(_){if(n[_.id]===void 0)return;const T=n[_.id];for(const I in T){const U=T[I];for(const F in U)d(U[F].object),delete U[F];delete T[I]}delete n[_.id]}function E(_){for(const T in n){const I=n[T];if(I[_.id]===void 0)continue;const U=I[_.id];for(const F in U)d(U[F].object),delete U[F];delete I[_.id]}}function P(){w(),r=!0,s!==o&&(s=o,u(s.object))}function w(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Sp(i,t,e){let n;function o(u){n=u}function s(u,d){i.drawArrays(n,u,d),e.update(d,n,1)}function r(u,d,h){h!==0&&(i.drawArraysInstanced(n,u,d,h),e.update(d,n,h))}function a(u,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,d,0,h);let f=0;for(let g=0;g<h;g++)f+=d[g];e.update(f,n,1)}function l(u,d,h,c){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u.length;g++)r(u[g],d[g],c[g]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,d,0,c,0,h);let g=0;for(let x=0;x<h;x++)g+=d[x]*c[x];e.update(g,n,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function wp(i,t,e,n){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");o=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(E){return!(E!==Kn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const P=E===Qo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==pi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ni&&!P)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const d=l(u);d!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);const h=e.logarithmicDepthBuffer===!0,c=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reverseDepthBuffer:c,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:C,maxSamples:b}}function bp(i){const t=this;let e=null,n=0,o=!1,s=!1;const r=new Gi,a=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,c){const f=h.length!==0||c||n!==0||o;return o=c,n=h.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,c){e=d(h,c,0)},this.setState=function(h,c,f){const g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!o||g===null||g.length===0||s&&!m)s?d(null):u();else{const y=s?0:n,M=y*4;let v=p.clippingState||null;l.value=v,v=d(g,c,M,f);for(let C=0;C!==M;++C)v[C]=e[C];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,c,f,g){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=f+x*4,y=c.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=f;M!==x;++M,v+=4)r.copy(h[M]).applyMatrix4(y,a),r.normal.toArray(m,v),m[v+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Tp(i){let t=new WeakMap;function e(r,a){return a===ta?r.mapping=yo:a===ea&&(r.mapping=So),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===ta||a===ea)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const u=new Nu(l.height);return u.fromEquirectangularTexture(i,r),t.set(r,u),r.addEventListener("dispose",o),e(u.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const go=4,Yc=[.125,.215,.35,.446,.526,.582],Wi=20,Ir=new p0,$c=new Ge;let Lr=null,Ur=0,Fr=0,Nr=!1;const Hi=(1+Math.sqrt(5))/2,ho=1/Hi,qc=[new Z(-Hi,ho,0),new Z(Hi,ho,0),new Z(-ho,0,Hi),new Z(ho,0,Hi),new Z(0,Hi,-ho),new Z(0,Hi,ho),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],Ep=new Z;class Zc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,o=100,s={}){const{size:r=256,position:a=Ep}=s;Lr=this._renderer.getRenderTarget(),Ur=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel(),Nr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,o,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Lr,Ur,Fr),this._renderer.xr.enabled=Nr,t.scissorTest=!1,Is(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===yo||t.mapping===So?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lr=this._renderer.getRenderTarget(),Ur=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel(),Nr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:Qo,format:Kn,colorSpace:To,depthBuffer:!1},o=Jc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ap(s)),this._blurMaterial=Cp(s,t,e)}return o}_compileMaterial(t){const e=new k(this._lodPlanes[0],t);this._renderer.compile(e,Ir)}_sceneToCubeUV(t,e,n,o,s){const l=new Bn(90,1,e,n),u=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,c=h.autoClear,f=h.toneMapping;h.getClearColor($c),h.toneMapping=Ei,h.autoClear=!1;const g=new Ya({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),x=new k(new he,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy($c),m=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(l.up.set(0,u[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[y],s.y,s.z)):M===1?(l.up.set(0,0,u[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[y],s.z)):(l.up.set(0,u[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[y]));const v=this._cubeSize;Is(o,M*v,y>2?v:0,v,v),h.setRenderTarget(o),m&&h.render(x,l),h.render(t,l)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=c,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,o=t.mapping===yo||t.mapping===So;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=jc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kc());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new k(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Is(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Ir)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=qc[(o-s-1)%qc.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,o,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,o,"latitudinal",s),this._halfBlur(r,t,n,n,o,"longitudinal",s)}_halfBlur(t,e,n,o,s,r,a){const l=this._renderer,u=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new k(this._lodPlanes[o],u),c=u.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Wi-1),x=s/g,m=isFinite(s)?1+Math.floor(d*x):Wi;m>Wi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Wi}`);const p=[];let y=0;for(let E=0;E<Wi;++E){const P=E/x,w=Math.exp(-P*P/2);p.push(w),E===0?y+=w:E<m&&(y+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;c.envMap.value=t.texture,c.samples.value=m,c.weights.value=p,c.latitudinal.value=r==="latitudinal",a&&(c.poleAxis.value=a);const{_lodMax:M}=this;c.dTheta.value=g,c.mipInt.value=M-n;const v=this._sizeLods[o],C=3*v*(o>M-go?o-M+go:0),b=4*(this._cubeSize-v);Is(e,C,b,3*v,2*v),l.setRenderTarget(e),l.render(h,Ir)}}function Ap(i){const t=[],e=[],n=[];let o=i;const s=i-go+1+Yc.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);e.push(a);let l=1/a;r>i-go?l=Yc[r-i+go-1]:r===0&&(l=0),n.push(l);const u=1/(a-2),d=-u,h=1+u,c=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),M=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let b=0;b<f;b++){const E=b%3*2/3-1,P=b>2?0:-1,w=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];y.set(w,x*g*b),M.set(c,m*g*b);const _=[b,b,b,b,b,b];v.set(_,p*g*b)}const C=new $e;C.setAttribute("position",new Ie(y,x)),C.setAttribute("uv",new Ie(M,m)),C.setAttribute("faceIndex",new Ie(v,p)),t.push(C),o>go&&o--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jc(i,t,e){const n=new Zi(i,t,e);return n.texture.mapping=qs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Is(i,t,e,n,o){i.viewport.set(t,e,n,o),i.scissor.set(t,e,n,o)}function Cp(i,t,e){const n=new Float32Array(Wi),o=new Z(0,1,0);return new mi({name:"SphericalGaussianBlur",defines:{n:Wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:ec(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Kc(){return new mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ec(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function jc(){return new mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function ec(){return`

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
	`}function Rp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,u=l===ta||l===ea,d=l===yo||l===So;if(u||d){let h=t.get(a);const c=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==c)return e===null&&(e=new Zc(i)),h=u?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return u&&f&&f.height>0||d&&f&&o(f)?(e===null&&(e=new Zc(i)),h=u?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function o(a){let l=0;const u=6;for(let d=0;d<u;d++)a[d]!==void 0&&l++;return l===u}function s(a){const l=a.target;l.removeEventListener("dispose",s);const u=t.get(l);u!==void 0&&(t.delete(l),u.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Pp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let o;switch(n){case"WEBGL_depth_texture":o=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=i.getExtension(n)}return t[n]=o,o}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const o=e(n);return o===null&&Bi("THREE.WebGLRenderer: "+n+" extension not supported."),o}}}function Dp(i,t,e,n){const o={},s=new WeakMap;function r(h){const c=h.target;c.index!==null&&t.remove(c.index);for(const g in c.attributes)t.remove(c.attributes[g]);c.removeEventListener("dispose",r),delete o[c.id];const f=s.get(c);f&&(t.remove(f),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function a(h,c){return o[c.id]===!0||(c.addEventListener("dispose",r),o[c.id]=!0,e.memory.geometries++),c}function l(h){const c=h.attributes;for(const f in c)t.update(c[f],i.ARRAY_BUFFER)}function u(h){const c=[],f=h.index,g=h.attributes.position;let x=0;if(f!==null){const y=f.array;x=f.version;for(let M=0,v=y.length;M<v;M+=3){const C=y[M+0],b=y[M+1],E=y[M+2];c.push(C,b,b,E,E,C)}}else if(g!==void 0){const y=g.array;x=g.version;for(let M=0,v=y.length/3-1;M<v;M+=3){const C=M+0,b=M+1,E=M+2;c.push(C,b,b,E,E,C)}}else return;const m=new(Jl(c)?t0:Ql)(c,1);m.version=x;const p=s.get(h);p&&t.remove(p),s.set(h,m)}function d(h){const c=s.get(h);if(c){const f=h.index;f!==null&&c.version<f.version&&u(h)}else u(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function Ip(i,t,e){let n;function o(c){n=c}let s,r;function a(c){s=c.type,r=c.bytesPerElement}function l(c,f){i.drawElements(n,f,s,c*r),e.update(f,n,1)}function u(c,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,c*r,g),e.update(f,n,g))}function d(c,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,c,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(c,f,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<c.length;p++)u(c[p]/r,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,c,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*x[y];e.update(p,n,1)}}this.setMode=o,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Lp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:n}}function Up(i,t,e){const n=new WeakMap,o=new tn;function s(r,a,l){const u=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let c=n.get(a);if(c===void 0||c.count!==h){let _=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",_)};var f=_;c!==void 0&&c.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),x===!0&&(v=2),m===!0&&(v=3);let C=a.attributes.position.count*v,b=1;C>t.maxTextureSize&&(b=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const E=new Float32Array(C*b*4*h),P=new Kl(E,C,b,h);P.type=ni,P.needsUpdate=!0;const w=v*4;for(let T=0;T<h;T++){const I=p[T],U=y[T],F=M[T],Y=C*b*4*T;for(let H=0;H<I.count;H++){const N=H*w;g===!0&&(o.fromBufferAttribute(I,H),E[Y+N+0]=o.x,E[Y+N+1]=o.y,E[Y+N+2]=o.z,E[Y+N+3]=0),x===!0&&(o.fromBufferAttribute(U,H),E[Y+N+4]=o.x,E[Y+N+5]=o.y,E[Y+N+6]=o.z,E[Y+N+7]=0),m===!0&&(o.fromBufferAttribute(F,H),E[Y+N+8]=o.x,E[Y+N+9]=o.y,E[Y+N+10]=o.z,E[Y+N+11]=F.itemSize===4?o.w:1)}}c={count:h,texture:P,size:new qt(C,b)},n.set(a,c),a.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<u.length;m++)g+=u[m];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:s}}function Fp(i,t,e,n){let o=new WeakMap;function s(l){const u=n.render.frame,d=l.geometry,h=t.get(l,d);if(o.get(h)!==u&&(t.update(h),o.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),o.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),o.set(l,u))),l.isSkinnedMesh){const c=l.skeleton;o.get(c)!==u&&(c.update(),o.set(c,u))}return h}function r(){o=new WeakMap}function a(l){const u=l.target;u.removeEventListener("dispose",a),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:s,dispose:r}}const g0=new En,Qc=new s0(1,1),x0=new Kl,_0=new vu,v0=new i0,tl=[],el=[],nl=new Float32Array(16),il=new Float32Array(9),ol=new Float32Array(4);function Io(i,t,e){const n=i[0];if(n<=0||n>0)return i;const o=t*e;let s=tl[o];if(s===void 0&&(s=new Float32Array(o),tl[o]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(s,a)}return s}function Mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function yn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ks(i,t){let e=el[t];e===void 0&&(e=new Int32Array(t),el[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Np(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Op(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2fv(this.addr,t),yn(e,t)}}function zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;i.uniform3fv(this.addr,t),yn(e,t)}}function Bp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4fv(this.addr,t),yn(e,t)}}function Gp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(Mn(e,n))return;ol.set(n),i.uniformMatrix2fv(this.addr,!1,ol),yn(e,n)}}function Hp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(Mn(e,n))return;il.set(n),i.uniformMatrix3fv(this.addr,!1,il),yn(e,n)}}function kp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(Mn(e,n))return;nl.set(n),i.uniformMatrix4fv(this.addr,!1,nl),yn(e,n)}}function Vp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Wp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2iv(this.addr,t),yn(e,t)}}function Xp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3iv(this.addr,t),yn(e,t)}}function Yp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4iv(this.addr,t),yn(e,t)}}function $p(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function qp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2uiv(this.addr,t),yn(e,t)}}function Zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3uiv(this.addr,t),yn(e,t)}}function Jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4uiv(this.addr,t),yn(e,t)}}function Kp(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o);let s;this.type===i.SAMPLER_2D_SHADOW?(Qc.compareFunction=Zl,s=Qc):s=g0,e.setTexture2D(t||s,o)}function jp(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture3D(t||_0,o)}function Qp(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTextureCube(t||v0,o)}function tm(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture2DArray(t||x0,o)}function em(i){switch(i){case 5126:return Np;case 35664:return Op;case 35665:return zp;case 35666:return Bp;case 35674:return Gp;case 35675:return Hp;case 35676:return kp;case 5124:case 35670:return Vp;case 35667:case 35671:return Wp;case 35668:case 35672:return Xp;case 35669:case 35673:return Yp;case 5125:return $p;case 36294:return qp;case 36295:return Zp;case 36296:return Jp;case 35678:case 36198:case 36298:case 36306:case 35682:return Kp;case 35679:case 36299:case 36307:return jp;case 35680:case 36300:case 36308:case 36293:return Qp;case 36289:case 36303:case 36311:case 36292:return tm}}function nm(i,t){i.uniform1fv(this.addr,t)}function im(i,t){const e=Io(t,this.size,2);i.uniform2fv(this.addr,e)}function om(i,t){const e=Io(t,this.size,3);i.uniform3fv(this.addr,e)}function sm(i,t){const e=Io(t,this.size,4);i.uniform4fv(this.addr,e)}function rm(i,t){const e=Io(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function am(i,t){const e=Io(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cm(i,t){const e=Io(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function lm(i,t){i.uniform1iv(this.addr,t)}function um(i,t){i.uniform2iv(this.addr,t)}function dm(i,t){i.uniform3iv(this.addr,t)}function hm(i,t){i.uniform4iv(this.addr,t)}function fm(i,t){i.uniform1uiv(this.addr,t)}function pm(i,t){i.uniform2uiv(this.addr,t)}function mm(i,t){i.uniform3uiv(this.addr,t)}function gm(i,t){i.uniform4uiv(this.addr,t)}function xm(i,t,e){const n=this.cache,o=t.length,s=Ks(e,o);Mn(n,s)||(i.uniform1iv(this.addr,s),yn(n,s));for(let r=0;r!==o;++r)e.setTexture2D(t[r]||g0,s[r])}function _m(i,t,e){const n=this.cache,o=t.length,s=Ks(e,o);Mn(n,s)||(i.uniform1iv(this.addr,s),yn(n,s));for(let r=0;r!==o;++r)e.setTexture3D(t[r]||_0,s[r])}function vm(i,t,e){const n=this.cache,o=t.length,s=Ks(e,o);Mn(n,s)||(i.uniform1iv(this.addr,s),yn(n,s));for(let r=0;r!==o;++r)e.setTextureCube(t[r]||v0,s[r])}function Mm(i,t,e){const n=this.cache,o=t.length,s=Ks(e,o);Mn(n,s)||(i.uniform1iv(this.addr,s),yn(n,s));for(let r=0;r!==o;++r)e.setTexture2DArray(t[r]||x0,s[r])}function ym(i){switch(i){case 5126:return nm;case 35664:return im;case 35665:return om;case 35666:return sm;case 35674:return rm;case 35675:return am;case 35676:return cm;case 5124:case 35670:return lm;case 35667:case 35671:return um;case 35668:case 35672:return dm;case 35669:case 35673:return hm;case 5125:return fm;case 36294:return pm;case 36295:return mm;case 36296:return gm;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return _m;case 35680:case 36300:case 36308:case 36293:return vm;case 36289:case 36303:case 36311:case 36292:return Mm}}class Sm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=em(e.type)}}class wm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ym(e.type)}}class bm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(t,e[a.id],n)}}}const Or=/(\w+)(\])?(\[|\.)?/g;function sl(i,t){i.seq.push(t),i.map[t.id]=t}function Tm(i,t,e){const n=i.name,o=n.length;for(Or.lastIndex=0;;){const s=Or.exec(n),r=Or.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&r+2===o){sl(e,u===void 0?new Sm(a,i,t):new wm(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new bm(a),sl(e,h)),e=h}}}class Hs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const s=t.getActiveUniform(e,o),r=t.getUniformLocation(e,s.name);Tm(s,r,this)}}setValue(t,e,n,o){const s=this.map[e];s!==void 0&&s.setValue(t,n,o)}setOptional(t,e,n){const o=e[n];o!==void 0&&this.setValue(t,n,o)}static upload(t,e,n,o){for(let s=0,r=e.length;s!==r;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,o)}}static seqWithValue(t,e){const n=[];for(let o=0,s=t.length;o!==s;++o){const r=t[o];r.id in e&&n.push(r)}return n}}function rl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Em=37297;let Am=0;function Cm(i,t){const e=i.split(`
`),n=[],o=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=o;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const al=new ze;function Rm(i){Ze._getMatrix(al,Ze.workingColorSpace,i);const t=`mat3( ${al.elements.map(e=>e.toFixed(4))} )`;switch(Ze.getTransfer(i)){case ks:return[t,"LinearTransferOETF"];case Qe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=i.getShaderInfoLog(t).trim();if(n&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+o+`

`+Cm(i.getShaderSource(t),r)}else return o}function Pm(i,t){const e=Rm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Dm(i,t){let e;switch(t){case Y0:e="Linear";break;case $0:e="Reinhard";break;case q0:e="Cineon";break;case Ol:e="ACESFilmic";break;case J0:e="AgX";break;case K0:e="Neutral";break;case Z0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ls=new Z;function Im(){Ze.getLuminanceCoefficients(Ls);const i=Ls.x.toFixed(4),t=Ls.y.toFixed(4),e=Ls.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function Um(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let o=0;o<n;o++){const s=i.getActiveAttrib(t,o),r=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Wo(i){return i!==""}function ll(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ul(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Nm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ua(i){return i.replace(Nm,zm)}const Om=new Map;function zm(i,t){let e=Be[t];if(e===void 0){const n=Om.get(t);if(n!==void 0)e=Be[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ua(e)}const Bm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dl(i){return i.replace(Bm,Gm)}function Gm(i,t,e,n){let o="";for(let s=parseInt(t);s<parseInt(e);s++)o+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function hl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Hm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ul?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function km(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case yo:case So:t="ENVMAP_TYPE_CUBE";break;case qs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case So:t="ENVMAP_MODE_REFRACTION";break}return t}function Wm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Nl:t="ENVMAP_BLENDING_MULTIPLY";break;case W0:t="ENVMAP_BLENDING_MIX";break;case X0:t="ENVMAP_BLENDING_ADD";break}return t}function Xm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ym(i,t,e,n){const o=i.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=Hm(e),u=km(e),d=Vm(e),h=Wm(e),c=Xm(e),f=Lm(e),g=Um(s),x=o.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wo).join(`
`),p.length>0&&(p+=`
`)):(m=[hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),p=[hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?Be.tonemapping_pars_fragment:"",e.toneMapping!==Ei?Dm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,Pm("linearToOutputTexel",e.outputColorSpace),Im(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wo).join(`
`)),r=Ua(r),r=ll(r,e),r=ul(r,e),a=Ua(a),a=ll(a,e),a=ul(a,e),r=dl(r),a=dl(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+m+r,v=y+p+a,C=rl(o,o.VERTEX_SHADER,M),b=rl(o,o.FRAGMENT_SHADER,v);o.attachShader(x,C),o.attachShader(x,b),e.index0AttributeName!==void 0?o.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(x,0,"position"),o.linkProgram(x);function E(T){if(i.debug.checkShaderErrors){const I=o.getProgramInfoLog(x).trim(),U=o.getShaderInfoLog(C).trim(),F=o.getShaderInfoLog(b).trim();let Y=!0,H=!0;if(o.getProgramParameter(x,o.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,x,C,b);else{const N=cl(o,C,"vertex"),G=cl(o,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(x,o.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+N+`
`+G)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||F==="")&&(H=!1);H&&(T.diagnostics={runnable:Y,programLog:I,vertexShader:{log:U,prefix:m},fragmentShader:{log:F,prefix:p}})}o.deleteShader(C),o.deleteShader(b),P=new Hs(o,x),w=Fm(o,x)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=o.getProgramParameter(x,Em)),_},this.destroy=function(){n.releaseStatesOfProgram(this),o.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Am++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=b,this}let $m=0;class qm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,o=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Zm(t),e.set(t,n)),n}}class Zm{constructor(t){this.id=$m++,this.code=t,this.usedTimes=0}}function Jm(i,t,e,n,o,s,r){const a=new Xa,l=new qm,u=new Set,d=[],h=o.logarithmicDepthBuffer,c=o.vertexTextures;let f=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return u.add(w),w===0?"uv":`uv${w}`}function m(w,_,T,I,U){const F=I.fog,Y=U.geometry,H=w.isMeshStandardMaterial?I.environment:null,N=(w.isMeshStandardMaterial?e:t).get(w.envMap||H),G=N&&N.mapping===qs?N.image.height:null,q=g[w.type];w.precision!==null&&(f=o.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const V=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,B=V!==void 0?V.length:0;let X=0;Y.morphAttributes.position!==void 0&&(X=1),Y.morphAttributes.normal!==void 0&&(X=2),Y.morphAttributes.color!==void 0&&(X=3);let ct,$,st,Q;if(q){const Vt=ti[q];ct=Vt.vertexShader,$=Vt.fragmentShader}else ct=w.vertexShader,$=w.fragmentShader,l.update(w),st=l.getVertexShaderID(w),Q=l.getFragmentShaderID(w);const rt=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),At=U.isInstancedMesh===!0,wt=U.isBatchedMesh===!0,Ut=!!w.map,ut=!!w.matcap,K=!!N,D=!!w.aoMap,dt=!!w.lightMap,et=!!w.bumpMap,mt=!!w.normalMap,Tt=!!w.displacementMap,Ht=!!w.emissiveMap,Nt=!!w.metalnessMap,L=!!w.roughnessMap,R=w.anisotropy>0,tt=w.clearcoat>0,pt=w.dispersion>0,_t=w.iridescence>0,ft=w.sheen>0,Yt=w.transmission>0,Ot=R&&!!w.anisotropyMap,zt=tt&&!!w.clearcoatMap,ne=tt&&!!w.clearcoatNormalMap,Et=tt&&!!w.clearcoatRoughnessMap,kt=_t&&!!w.iridescenceMap,Kt=_t&&!!w.iridescenceThicknessMap,se=ft&&!!w.sheenColorMap,Bt=ft&&!!w.sheenRoughnessMap,it=!!w.specularMap,Dt=!!w.specularColorMap,Mt=!!w.specularIntensityMap,O=Yt&&!!w.transmissionMap,lt=Yt&&!!w.thicknessMap,J=!!w.gradientMap,ot=!!w.alphaMap,ht=w.alphaTest>0,St=!!w.alphaHash,Pt=!!w.extensions;let Qt=Ei;w.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Qt=i.toneMapping);const Zt={shaderID:q,shaderType:w.type,shaderName:w.name,vertexShader:ct,fragmentShader:$,defines:w.defines,customVertexShaderID:st,customFragmentShaderID:Q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:wt,batchingColor:wt&&U._colorsTexture!==null,instancing:At,instancingColor:At&&U.instanceColor!==null,instancingMorph:At&&U.morphTexture!==null,supportsVertexTextures:c,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:To,alphaToCoverage:!!w.alphaToCoverage,map:Ut,matcap:ut,envMap:K,envMapMode:K&&N.mapping,envMapCubeUVHeight:G,aoMap:D,lightMap:dt,bumpMap:et,normalMap:mt,displacementMap:c&&Tt,emissiveMap:Ht,normalMapObjectSpace:mt&&w.normalMapType===eu,normalMapTangentSpace:mt&&w.normalMapType===ql,metalnessMap:Nt,roughnessMap:L,anisotropy:R,anisotropyMap:Ot,clearcoat:tt,clearcoatMap:zt,clearcoatNormalMap:ne,clearcoatRoughnessMap:Et,dispersion:pt,iridescence:_t,iridescenceMap:kt,iridescenceThicknessMap:Kt,sheen:ft,sheenColorMap:se,sheenRoughnessMap:Bt,specularMap:it,specularColorMap:Dt,specularIntensityMap:Mt,transmission:Yt,transmissionMap:O,thicknessMap:lt,gradientMap:J,opaque:w.transparent===!1&&w.blending===xo&&w.alphaToCoverage===!1,alphaMap:ot,alphaTest:ht,alphaHash:St,combine:w.combine,mapUv:Ut&&x(w.map.channel),aoMapUv:D&&x(w.aoMap.channel),lightMapUv:dt&&x(w.lightMap.channel),bumpMapUv:et&&x(w.bumpMap.channel),normalMapUv:mt&&x(w.normalMap.channel),displacementMapUv:Tt&&x(w.displacementMap.channel),emissiveMapUv:Ht&&x(w.emissiveMap.channel),metalnessMapUv:Nt&&x(w.metalnessMap.channel),roughnessMapUv:L&&x(w.roughnessMap.channel),anisotropyMapUv:Ot&&x(w.anisotropyMap.channel),clearcoatMapUv:zt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ne&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Kt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:se&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&x(w.sheenRoughnessMap.channel),specularMapUv:it&&x(w.specularMap.channel),specularColorMapUv:Dt&&x(w.specularColorMap.channel),specularIntensityMapUv:Mt&&x(w.specularIntensityMap.channel),transmissionMapUv:O&&x(w.transmissionMap.channel),thicknessMapUv:lt&&x(w.thicknessMap.channel),alphaMapUv:ot&&x(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(mt||R),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!Y.attributes.uv&&(Ut||ot),fog:!!F,useFog:w.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:yt,skinning:U.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:X,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qt,decodeVideoTexture:Ut&&w.map.isVideoTexture===!0&&Ze.getTransfer(w.map.colorSpace)===Qe,decodeVideoTextureEmissive:Ht&&w.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(w.emissiveMap.colorSpace)===Qe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===en,flipSided:w.side===Ln,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Pt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&w.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Zt.vertexUv1s=u.has(1),Zt.vertexUv2s=u.has(2),Zt.vertexUv3s=u.has(3),u.clear(),Zt}function p(w){const _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(const T in w.defines)_.push(T),_.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(y(_,w),M(_,w),_.push(i.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function y(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function M(w,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){const _=g[w.type];let T;if(_){const I=ti[_];T=Iu.clone(I.uniforms)}else T=w.uniforms;return T}function C(w,_){let T;for(let I=0,U=d.length;I<U;I++){const F=d[I];if(F.cacheKey===_){T=F,++T.usedTimes;break}}return T===void 0&&(T=new Ym(i,_,w,s),d.push(T)),T}function b(w){if(--w.usedTimes===0){const _=d.indexOf(w);d[_]=d[d.length-1],d.pop(),w.destroy()}}function E(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:b,releaseShaderCache:E,programs:d,dispose:P}}function Km(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function o(r,a,l){i.get(r)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:o,dispose:s}}function jm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function fl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function pl(){const i=[];let t=0;const e=[],n=[],o=[];function s(){t=0,e.length=0,n.length=0,o.length=0}function r(h,c,f,g,x,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:c,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=c,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),t++,p}function a(h,c,f,g,x,m){const p=r(h,c,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?o.push(p):e.push(p)}function l(h,c,f,g,x,m){const p=r(h,c,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?o.unshift(p):e.unshift(p)}function u(h,c){e.length>1&&e.sort(h||jm),n.length>1&&n.sort(c||fl),o.length>1&&o.sort(c||fl)}function d(){for(let h=t,c=i.length;h<c;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:o,init:s,push:a,unshift:l,finish:d,sort:u}}function Qm(){let i=new WeakMap;function t(n,o){const s=i.get(n);let r;return s===void 0?(r=new pl,i.set(n,[r])):o>=s.length?(r=new pl,s.push(r)):r=s[o],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function tg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Z,color:new Ge};break;case"SpotLight":e={position:new Z,direction:new Z,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":e={color:new Ge,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function eg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let ng=0;function ig(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function og(i){const t=new tg,e=eg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new Z);const o=new Z,s=new je,r=new je;function a(u){let d=0,h=0,c=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,M=0,v=0,C=0,b=0,E=0;u.sort(ig);for(let w=0,_=u.length;w<_;w++){const T=u[w],I=T.color,U=T.intensity,F=T.distance,Y=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)d+=I.r*U,h+=I.g*U,c+=I.b*U;else if(T.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(T.sh.coefficients[H],U);E++}else if(T.isDirectionalLight){const H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const N=T.shadow,G=e.get(T);G.shadowIntensity=N.intensity,G.shadowBias=N.bias,G.shadowNormalBias=N.normalBias,G.shadowRadius=N.radius,G.shadowMapSize=N.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=T.shadow.matrix,y++}n.directional[f]=H,f++}else if(T.isSpotLight){const H=t.get(T);H.position.setFromMatrixPosition(T.matrixWorld),H.color.copy(I).multiplyScalar(U),H.distance=F,H.coneCos=Math.cos(T.angle),H.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),H.decay=T.decay,n.spot[x]=H;const N=T.shadow;if(T.map&&(n.spotLightMap[C]=T.map,C++,N.updateMatrices(T),T.castShadow&&b++),n.spotLightMatrix[x]=N.matrix,T.castShadow){const G=e.get(T);G.shadowIntensity=N.intensity,G.shadowBias=N.bias,G.shadowNormalBias=N.normalBias,G.shadowRadius=N.radius,G.shadowMapSize=N.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=Y,v++}x++}else if(T.isRectAreaLight){const H=t.get(T);H.color.copy(I).multiplyScalar(U),H.halfWidth.set(T.width*.5,0,0),H.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=H,m++}else if(T.isPointLight){const H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),H.distance=T.distance,H.decay=T.decay,T.castShadow){const N=T.shadow,G=e.get(T);G.shadowIntensity=N.intensity,G.shadowBias=N.bias,G.shadowNormalBias=N.normalBias,G.shadowRadius=N.radius,G.shadowMapSize=N.mapSize,G.shadowCameraNear=N.camera.near,G.shadowCameraFar=N.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=T.shadow.matrix,M++}n.point[g]=H,g++}else if(T.isHemisphereLight){const H=t.get(T);H.skyColor.copy(T.color).multiplyScalar(U),H.groundColor.copy(T.groundColor).multiplyScalar(U),n.hemi[p]=H,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=c;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==y||P.numPointShadows!==M||P.numSpotShadows!==v||P.numSpotMaps!==C||P.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+C-b,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,P.directionalLength=f,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=y,P.numPointShadows=M,P.numSpotShadows=v,P.numSpotMaps=C,P.numLightProbes=E,n.version=ng++)}function l(u,d){let h=0,c=0,f=0,g=0,x=0;const m=d.matrixWorldInverse;for(let p=0,y=u.length;p<y;p++){const M=u[p];if(M.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),o.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(m),h++}else if(M.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),o.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),r.identity(),s.copy(M.matrixWorld),s.premultiply(m),r.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const v=n.point[c];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),c++}else if(M.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function ml(i){const t=new og(i),e=[],n=[];function o(d){u.camera=d,e.length=0,n.length=0}function s(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const u={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:u,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function sg(i){let t=new WeakMap;function e(o,s=0){const r=t.get(o);let a;return r===void 0?(a=new ml(i),t.set(o,[a])):s>=r.length?(a=new ml(i),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const rg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ag=`uniform sampler2D shadow_pass;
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
}`;function cg(i,t,e){let n=new qa;const o=new qt,s=new qt,r=new tn,a=new Td({depthPacking:tu}),l=new Ed,u={},d=e.maxTextureSize,h={[Pi]:Ln,[Ln]:Pi,[en]:en},c=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:rg,fragmentShader:ag}),f=c.clone();f.defines.HORIZONTAL_PASS=1;const g=new $e;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new k(g,c),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ul;let p=this.type;this.render=function(b,E,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const w=i.getRenderTarget(),_=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ti),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=p!==di&&this.type===di,F=p===di&&this.type!==di;for(let Y=0,H=b.length;Y<H;Y++){const N=b[Y],G=N.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;o.copy(G.mapSize);const q=G.getFrameExtents();if(o.multiply(q),s.copy(G.mapSize),(o.x>d||o.y>d)&&(o.x>d&&(s.x=Math.floor(d/q.x),o.x=s.x*q.x,G.mapSize.x=s.x),o.y>d&&(s.y=Math.floor(d/q.y),o.y=s.y*q.y,G.mapSize.y=s.y)),G.map===null||U===!0||F===!0){const B=this.type!==di?{minFilter:Gn,magFilter:Gn}:{};G.map!==null&&G.map.dispose(),G.map=new Zi(o.x,o.y,B),G.map.texture.name=N.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const V=G.getViewportCount();for(let B=0;B<V;B++){const X=G.getViewport(B);r.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),I.viewport(r),G.updateMatrices(N,B),n=G.getFrustum(),v(E,P,G.camera,N,this.type)}G.isPointLightShadow!==!0&&this.type===di&&y(G,P),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,_,T)};function y(b,E){const P=t.update(x);c.defines.VSM_SAMPLES!==b.blurSamples&&(c.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,c.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Zi(o.x,o.y)),c.uniforms.shadow_pass.value=b.map.texture,c.uniforms.resolution.value=b.mapSize,c.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,P,c,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,P,f,x,null)}function M(b,E,P,w){let _=null;const T=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(T!==void 0)_=T;else if(_=P.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const I=_.uuid,U=E.uuid;let F=u[I];F===void 0&&(F={},u[I]=F);let Y=F[U];Y===void 0&&(Y=_.clone(),F[U]=Y,E.addEventListener("dispose",C)),_=Y}if(_.visible=E.visible,_.wireframe=E.wireframe,w===di?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:h[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const I=i.properties.get(_);I.light=P}return _}function v(b,E,P,w,_){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&_===di)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);const U=t.update(b),F=b.material;if(Array.isArray(F)){const Y=U.groups;for(let H=0,N=Y.length;H<N;H++){const G=Y[H],q=F[G.materialIndex];if(q&&q.visible){const V=M(b,q,w,_);b.onBeforeShadow(i,b,E,P,U,V,G),i.renderBufferDirect(P,null,U,V,b,G),b.onAfterShadow(i,b,E,P,U,V,G)}}}else if(F.visible){const Y=M(b,F,w,_);b.onBeforeShadow(i,b,E,P,U,Y,null),i.renderBufferDirect(P,null,U,Y,b,null),b.onAfterShadow(i,b,E,P,U,Y,null)}}const I=b.children;for(let U=0,F=I.length;U<F;U++)v(I[U],E,P,w,_)}function C(b){b.target.removeEventListener("dispose",C);for(const P in u){const w=u[P],_=b.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}const lg={[$r]:qr,[Zr]:jr,[Jr]:Qr,[Mo]:Kr,[qr]:$r,[jr]:Zr,[Qr]:Jr,[Kr]:Mo};function ug(i,t){function e(){let O=!1;const lt=new tn;let J=null;const ot=new tn(0,0,0,0);return{setMask:function(ht){J!==ht&&!O&&(i.colorMask(ht,ht,ht,ht),J=ht)},setLocked:function(ht){O=ht},setClear:function(ht,St,Pt,Qt,Zt){Zt===!0&&(ht*=Qt,St*=Qt,Pt*=Qt),lt.set(ht,St,Pt,Qt),ot.equals(lt)===!1&&(i.clearColor(ht,St,Pt,Qt),ot.copy(lt))},reset:function(){O=!1,J=null,ot.set(-1,0,0,0)}}}function n(){let O=!1,lt=!1,J=null,ot=null,ht=null;return{setReversed:function(St){if(lt!==St){const Pt=t.get("EXT_clip_control");lt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT);const Qt=ht;ht=null,this.setClear(Qt)}lt=St},getReversed:function(){return lt},setTest:function(St){St?rt(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(St){J!==St&&!O&&(i.depthMask(St),J=St)},setFunc:function(St){if(lt&&(St=lg[St]),ot!==St){switch(St){case $r:i.depthFunc(i.NEVER);break;case qr:i.depthFunc(i.ALWAYS);break;case Zr:i.depthFunc(i.LESS);break;case Mo:i.depthFunc(i.LEQUAL);break;case Jr:i.depthFunc(i.EQUAL);break;case Kr:i.depthFunc(i.GEQUAL);break;case jr:i.depthFunc(i.GREATER);break;case Qr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=St}},setLocked:function(St){O=St},setClear:function(St){ht!==St&&(lt&&(St=1-St),i.clearDepth(St),ht=St)},reset:function(){O=!1,J=null,ot=null,ht=null,lt=!1}}}function o(){let O=!1,lt=null,J=null,ot=null,ht=null,St=null,Pt=null,Qt=null,Zt=null;return{setTest:function(Vt){O||(Vt?rt(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(Vt){lt!==Vt&&!O&&(i.stencilMask(Vt),lt=Vt)},setFunc:function(Vt,ue,Me){(J!==Vt||ot!==ue||ht!==Me)&&(i.stencilFunc(Vt,ue,Me),J=Vt,ot=ue,ht=Me)},setOp:function(Vt,ue,Me){(St!==Vt||Pt!==ue||Qt!==Me)&&(i.stencilOp(Vt,ue,Me),St=Vt,Pt=ue,Qt=Me)},setLocked:function(Vt){O=Vt},setClear:function(Vt){Zt!==Vt&&(i.clearStencil(Vt),Zt=Vt)},reset:function(){O=!1,lt=null,J=null,ot=null,ht=null,St=null,Pt=null,Qt=null,Zt=null}}}const s=new e,r=new n,a=new o,l=new WeakMap,u=new WeakMap;let d={},h={},c=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,M=null,v=null,C=null,b=null,E=new Ge(0,0,0),P=0,w=!1,_=null,T=null,I=null,U=null,F=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,N=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=N>=1):G.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=N>=2);let q=null,V={};const B=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),ct=new tn().fromArray(B),$=new tn().fromArray(X);function st(O,lt,J,ot){const ht=new Uint8Array(4),St=i.createTexture();i.bindTexture(O,St),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<J;Pt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(lt+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return St}const Q={};Q[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),r.setFunc(Mo),et(!1),mt(oc),rt(i.CULL_FACE),D(Ti);function rt(O){d[O]!==!0&&(i.enable(O),d[O]=!0)}function yt(O){d[O]!==!1&&(i.disable(O),d[O]=!1)}function At(O,lt){return h[O]!==lt?(i.bindFramebuffer(O,lt),h[O]=lt,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=lt),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function wt(O,lt){let J=f,ot=!1;if(O){J=c.get(lt),J===void 0&&(J=[],c.set(lt,J));const ht=O.textures;if(J.length!==ht.length||J[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Pt=ht.length;St<Pt;St++)J[St]=i.COLOR_ATTACHMENT0+St;J.length=ht.length,ot=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,ot=!0);ot&&i.drawBuffers(J)}function Ut(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const ut={[ki]:i.FUNC_ADD,[A0]:i.FUNC_SUBTRACT,[C0]:i.FUNC_REVERSE_SUBTRACT};ut[R0]=i.MIN,ut[P0]=i.MAX;const K={[D0]:i.ZERO,[I0]:i.ONE,[L0]:i.SRC_COLOR,[Xr]:i.SRC_ALPHA,[B0]:i.SRC_ALPHA_SATURATE,[O0]:i.DST_COLOR,[F0]:i.DST_ALPHA,[U0]:i.ONE_MINUS_SRC_COLOR,[Yr]:i.ONE_MINUS_SRC_ALPHA,[z0]:i.ONE_MINUS_DST_COLOR,[N0]:i.ONE_MINUS_DST_ALPHA,[G0]:i.CONSTANT_COLOR,[H0]:i.ONE_MINUS_CONSTANT_COLOR,[k0]:i.CONSTANT_ALPHA,[V0]:i.ONE_MINUS_CONSTANT_ALPHA};function D(O,lt,J,ot,ht,St,Pt,Qt,Zt,Vt){if(O===Ti){x===!0&&(yt(i.BLEND),x=!1);return}if(x===!1&&(rt(i.BLEND),x=!0),O!==E0){if(O!==m||Vt!==w){if((p!==ki||v!==ki)&&(i.blendEquation(i.FUNC_ADD),p=ki,v=ki),Vt)switch(O){case xo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sc:i.blendFunc(i.ONE,i.ONE);break;case rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case xo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ac:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,M=null,C=null,b=null,E.set(0,0,0),P=0,m=O,w=Vt}return}ht=ht||lt,St=St||J,Pt=Pt||ot,(lt!==p||ht!==v)&&(i.blendEquationSeparate(ut[lt],ut[ht]),p=lt,v=ht),(J!==y||ot!==M||St!==C||Pt!==b)&&(i.blendFuncSeparate(K[J],K[ot],K[St],K[Pt]),y=J,M=ot,C=St,b=Pt),(Qt.equals(E)===!1||Zt!==P)&&(i.blendColor(Qt.r,Qt.g,Qt.b,Zt),E.copy(Qt),P=Zt),m=O,w=!1}function dt(O,lt){O.side===en?yt(i.CULL_FACE):rt(i.CULL_FACE);let J=O.side===Ln;lt&&(J=!J),et(J),O.blending===xo&&O.transparent===!1?D(Ti):D(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),s.setMask(O.colorWrite);const ot=O.stencilWrite;a.setTest(ot),ot&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ht(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(O){_!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),_=O)}function mt(O){O!==b0?(rt(i.CULL_FACE),O!==T&&(O===oc?i.cullFace(i.BACK):O===T0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),T=O}function Tt(O){O!==I&&(H&&i.lineWidth(O),I=O)}function Ht(O,lt,J){O?(rt(i.POLYGON_OFFSET_FILL),(U!==lt||F!==J)&&(i.polygonOffset(lt,J),U=lt,F=J)):yt(i.POLYGON_OFFSET_FILL)}function Nt(O){O?rt(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function L(O){O===void 0&&(O=i.TEXTURE0+Y-1),q!==O&&(i.activeTexture(O),q=O)}function R(O,lt,J){J===void 0&&(q===null?J=i.TEXTURE0+Y-1:J=q);let ot=V[J];ot===void 0&&(ot={type:void 0,texture:void 0},V[J]=ot),(ot.type!==O||ot.texture!==lt)&&(q!==J&&(i.activeTexture(J),q=J),i.bindTexture(O,lt||Q[O]),ot.type=O,ot.texture=lt)}function tt(){const O=V[q];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _t(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Yt(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ne(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Et(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function kt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Kt(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(O){ct.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ct.copy(O))}function Bt(O){$.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),$.copy(O))}function it(O,lt){let J=u.get(lt);J===void 0&&(J=new WeakMap,u.set(lt,J));let ot=J.get(O);ot===void 0&&(ot=i.getUniformBlockIndex(lt,O.name),J.set(O,ot))}function Dt(O,lt){const ot=u.get(lt).get(O);l.get(lt)!==ot&&(i.uniformBlockBinding(lt,ot,O.__bindingPointIndex),l.set(lt,ot))}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},q=null,V={},h={},c=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,M=null,v=null,C=null,b=null,E=new Ge(0,0,0),P=0,w=!1,_=null,T=null,I=null,U=null,F=null,ct.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:rt,disable:yt,bindFramebuffer:At,drawBuffers:wt,useProgram:Ut,setBlending:D,setMaterial:dt,setFlipSided:et,setCullFace:mt,setLineWidth:Tt,setPolygonOffset:Ht,setScissorTest:Nt,activeTexture:L,bindTexture:R,unbindTexture:tt,compressedTexImage2D:pt,compressedTexImage3D:_t,texImage2D:kt,texImage3D:Kt,updateUBOMapping:it,uniformBlockBinding:Dt,texStorage2D:ne,texStorage3D:Et,texSubImage2D:ft,texSubImage3D:Yt,compressedTexSubImage2D:Ot,compressedTexSubImage3D:zt,scissor:se,viewport:Bt,reset:Mt}}function dg(i,t,e,n,o,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new qt,d=new WeakMap;let h;const c=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,R){return f?new OffscreenCanvas(L,R):Zo("canvas")}function x(L,R,tt){let pt=1;const _t=Nt(L);if((_t.width>tt||_t.height>tt)&&(pt=tt/Math.max(_t.width,_t.height)),pt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ft=Math.floor(pt*_t.width),Yt=Math.floor(pt*_t.height);h===void 0&&(h=g(ft,Yt));const Ot=R?g(ft,Yt):h;return Ot.width=ft,Ot.height=Yt,Ot.getContext("2d").drawImage(L,0,0,ft,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+ft+"x"+Yt+")."),Ot}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(L,R,tt,pt,_t=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ft=R;if(R===i.RED&&(tt===i.FLOAT&&(ft=i.R32F),tt===i.HALF_FLOAT&&(ft=i.R16F),tt===i.UNSIGNED_BYTE&&(ft=i.R8)),R===i.RED_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ft=i.R8UI),tt===i.UNSIGNED_SHORT&&(ft=i.R16UI),tt===i.UNSIGNED_INT&&(ft=i.R32UI),tt===i.BYTE&&(ft=i.R8I),tt===i.SHORT&&(ft=i.R16I),tt===i.INT&&(ft=i.R32I)),R===i.RG&&(tt===i.FLOAT&&(ft=i.RG32F),tt===i.HALF_FLOAT&&(ft=i.RG16F),tt===i.UNSIGNED_BYTE&&(ft=i.RG8)),R===i.RG_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ft=i.RG8UI),tt===i.UNSIGNED_SHORT&&(ft=i.RG16UI),tt===i.UNSIGNED_INT&&(ft=i.RG32UI),tt===i.BYTE&&(ft=i.RG8I),tt===i.SHORT&&(ft=i.RG16I),tt===i.INT&&(ft=i.RG32I)),R===i.RGB_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),tt===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),tt===i.UNSIGNED_INT&&(ft=i.RGB32UI),tt===i.BYTE&&(ft=i.RGB8I),tt===i.SHORT&&(ft=i.RGB16I),tt===i.INT&&(ft=i.RGB32I)),R===i.RGBA_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),tt===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),tt===i.UNSIGNED_INT&&(ft=i.RGBA32UI),tt===i.BYTE&&(ft=i.RGBA8I),tt===i.SHORT&&(ft=i.RGBA16I),tt===i.INT&&(ft=i.RGBA32I)),R===i.RGB&&tt===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),R===i.RGBA){const Yt=_t?ks:Ze.getTransfer(pt);tt===i.FLOAT&&(ft=i.RGBA32F),tt===i.HALF_FLOAT&&(ft=i.RGBA16F),tt===i.UNSIGNED_BYTE&&(ft=Yt===Qe?i.SRGB8_ALPHA8:i.RGBA8),tt===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),tt===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function v(L,R){let tt;return L?R===null||R===qi||R===wo?tt=i.DEPTH24_STENCIL8:R===ni?tt=i.DEPTH32F_STENCIL8:R===qo&&(tt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===qi||R===wo?tt=i.DEPTH_COMPONENT24:R===ni?tt=i.DEPTH_COMPONENT32F:R===qo&&(tt=i.DEPTH_COMPONENT16),tt}function C(L,R){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Gn&&L.minFilter!==ei?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function b(L){const R=L.target;R.removeEventListener("dispose",b),P(R),R.isVideoTexture&&d.delete(R)}function E(L){const R=L.target;R.removeEventListener("dispose",E),_(R)}function P(L){const R=n.get(L);if(R.__webglInit===void 0)return;const tt=L.source,pt=c.get(tt);if(pt){const _t=pt[R.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&w(L),Object.keys(pt).length===0&&c.delete(tt)}n.remove(L)}function w(L){const R=n.get(L);i.deleteTexture(R.__webglTexture);const tt=L.source,pt=c.get(tt);delete pt[R.__cacheKey],r.memory.textures--}function _(L){const R=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(R.__webglFramebuffer[pt]))for(let _t=0;_t<R.__webglFramebuffer[pt].length;_t++)i.deleteFramebuffer(R.__webglFramebuffer[pt][_t]);else i.deleteFramebuffer(R.__webglFramebuffer[pt]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[pt])}else{if(Array.isArray(R.__webglFramebuffer))for(let pt=0;pt<R.__webglFramebuffer.length;pt++)i.deleteFramebuffer(R.__webglFramebuffer[pt]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let pt=0;pt<R.__webglColorRenderbuffer.length;pt++)R.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[pt]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const tt=L.textures;for(let pt=0,_t=tt.length;pt<_t;pt++){const ft=n.get(tt[pt]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),r.memory.textures--),n.remove(tt[pt])}n.remove(L)}let T=0;function I(){T=0}function U(){const L=T;return L>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+o.maxTextures),T+=1,L}function F(L){const R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function Y(L,R){const tt=n.get(L);if(L.isVideoTexture&&Tt(L),L.isRenderTargetTexture===!1&&L.version>0&&tt.__version!==L.version){const pt=L.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(tt,L,R);return}}e.bindTexture(i.TEXTURE_2D,tt.__webglTexture,i.TEXTURE0+R)}function H(L,R){const tt=n.get(L);if(L.version>0&&tt.__version!==L.version){$(tt,L,R);return}e.bindTexture(i.TEXTURE_2D_ARRAY,tt.__webglTexture,i.TEXTURE0+R)}function N(L,R){const tt=n.get(L);if(L.version>0&&tt.__version!==L.version){$(tt,L,R);return}e.bindTexture(i.TEXTURE_3D,tt.__webglTexture,i.TEXTURE0+R)}function G(L,R){const tt=n.get(L);if(L.version>0&&tt.__version!==L.version){st(tt,L,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture,i.TEXTURE0+R)}const q={[$o]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[na]:i.MIRRORED_REPEAT},V={[Gn]:i.NEAREST,[j0]:i.NEAREST_MIPMAP_NEAREST,[is]:i.NEAREST_MIPMAP_LINEAR,[ei]:i.LINEAR,[nr]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},B={[nu]:i.NEVER,[cu]:i.ALWAYS,[iu]:i.LESS,[Zl]:i.LEQUAL,[ou]:i.EQUAL,[au]:i.GEQUAL,[su]:i.GREATER,[ru]:i.NOTEQUAL};function X(L,R){if(R.type===ni&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===ei||R.magFilter===nr||R.magFilter===is||R.magFilter===Yi||R.minFilter===ei||R.minFilter===nr||R.minFilter===is||R.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,q[R.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,q[R.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,q[R.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,V[R.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,V[R.minFilter]),R.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,B[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Gn||R.minFilter!==is&&R.minFilter!==Yi||R.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,o.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function ct(L,R){let tt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",b));const pt=R.source;let _t=c.get(pt);_t===void 0&&(_t={},c.set(pt,_t));const ft=F(R);if(ft!==L.__cacheKey){_t[ft]===void 0&&(_t[ft]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,tt=!0),_t[ft].usedTimes++;const Yt=_t[L.__cacheKey];Yt!==void 0&&(_t[L.__cacheKey].usedTimes--,Yt.usedTimes===0&&w(R)),L.__cacheKey=ft,L.__webglTexture=_t[ft].texture}return tt}function $(L,R,tt){let pt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(pt=i.TEXTURE_3D);const _t=ct(L,R),ft=R.source;e.bindTexture(pt,L.__webglTexture,i.TEXTURE0+tt);const Yt=n.get(ft);if(ft.version!==Yt.__version||_t===!0){e.activeTexture(i.TEXTURE0+tt);const Ot=Ze.getPrimaries(Ze.workingColorSpace),zt=R.colorSpace===bi?null:Ze.getPrimaries(R.colorSpace),ne=R.colorSpace===bi||Ot===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let Et=x(R.image,!1,o.maxTextureSize);Et=Ht(R,Et);const kt=s.convert(R.format,R.colorSpace),Kt=s.convert(R.type);let se=M(R.internalFormat,kt,Kt,R.colorSpace,R.isVideoTexture);X(pt,R);let Bt;const it=R.mipmaps,Dt=R.isVideoTexture!==!0,Mt=Yt.__version===void 0||_t===!0,O=ft.dataReady,lt=C(R,Et);if(R.isDepthTexture)se=v(R.format===bo,R.type),Mt&&(Dt?e.texStorage2D(i.TEXTURE_2D,1,se,Et.width,Et.height):e.texImage2D(i.TEXTURE_2D,0,se,Et.width,Et.height,0,kt,Kt,null));else if(R.isDataTexture)if(it.length>0){Dt&&Mt&&e.texStorage2D(i.TEXTURE_2D,lt,se,it[0].width,it[0].height);for(let J=0,ot=it.length;J<ot;J++)Bt=it[J],Dt?O&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Bt.width,Bt.height,kt,Kt,Bt.data):e.texImage2D(i.TEXTURE_2D,J,se,Bt.width,Bt.height,0,kt,Kt,Bt.data);R.generateMipmaps=!1}else Dt?(Mt&&e.texStorage2D(i.TEXTURE_2D,lt,se,Et.width,Et.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et.width,Et.height,kt,Kt,Et.data)):e.texImage2D(i.TEXTURE_2D,0,se,Et.width,Et.height,0,kt,Kt,Et.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Dt&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,se,it[0].width,it[0].height,Et.depth);for(let J=0,ot=it.length;J<ot;J++)if(Bt=it[J],R.format!==Kn)if(kt!==null)if(Dt){if(O)if(R.layerUpdates.size>0){const ht=Xc(Bt.width,Bt.height,R.format,R.type);for(const St of R.layerUpdates){const Pt=Bt.data.subarray(St*ht/Bt.data.BYTES_PER_ELEMENT,(St+1)*ht/Bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,St,Bt.width,Bt.height,1,kt,Pt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Bt.width,Bt.height,Et.depth,kt,Bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,se,Bt.width,Bt.height,Et.depth,0,Bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Bt.width,Bt.height,Et.depth,kt,Kt,Bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,se,Bt.width,Bt.height,Et.depth,0,kt,Kt,Bt.data)}else{Dt&&Mt&&e.texStorage2D(i.TEXTURE_2D,lt,se,it[0].width,it[0].height);for(let J=0,ot=it.length;J<ot;J++)Bt=it[J],R.format!==Kn?kt!==null?Dt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Bt.width,Bt.height,kt,Bt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,se,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?O&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Bt.width,Bt.height,kt,Kt,Bt.data):e.texImage2D(i.TEXTURE_2D,J,se,Bt.width,Bt.height,0,kt,Kt,Bt.data)}else if(R.isDataArrayTexture)if(Dt){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,se,Et.width,Et.height,Et.depth),O)if(R.layerUpdates.size>0){const J=Xc(Et.width,Et.height,R.format,R.type);for(const ot of R.layerUpdates){const ht=Et.data.subarray(ot*J/Et.data.BYTES_PER_ELEMENT,(ot+1)*J/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,Et.width,Et.height,1,kt,Kt,ht)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,kt,Kt,Et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,se,Et.width,Et.height,Et.depth,0,kt,Kt,Et.data);else if(R.isData3DTexture)Dt?(Mt&&e.texStorage3D(i.TEXTURE_3D,lt,se,Et.width,Et.height,Et.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,kt,Kt,Et.data)):e.texImage3D(i.TEXTURE_3D,0,se,Et.width,Et.height,Et.depth,0,kt,Kt,Et.data);else if(R.isFramebufferTexture){if(Mt)if(Dt)e.texStorage2D(i.TEXTURE_2D,lt,se,Et.width,Et.height);else{let J=Et.width,ot=Et.height;for(let ht=0;ht<lt;ht++)e.texImage2D(i.TEXTURE_2D,ht,se,J,ot,0,kt,Kt,null),J>>=1,ot>>=1}}else if(it.length>0){if(Dt&&Mt){const J=Nt(it[0]);e.texStorage2D(i.TEXTURE_2D,lt,se,J.width,J.height)}for(let J=0,ot=it.length;J<ot;J++)Bt=it[J],Dt?O&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,kt,Kt,Bt):e.texImage2D(i.TEXTURE_2D,J,se,kt,Kt,Bt);R.generateMipmaps=!1}else if(Dt){if(Mt){const J=Nt(Et);e.texStorage2D(i.TEXTURE_2D,lt,se,J.width,J.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,kt,Kt,Et)}else e.texImage2D(i.TEXTURE_2D,0,se,kt,Kt,Et);m(R)&&p(pt),Yt.__version=ft.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function st(L,R,tt){if(R.image.length!==6)return;const pt=ct(L,R),_t=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+tt);const ft=n.get(_t);if(_t.version!==ft.__version||pt===!0){e.activeTexture(i.TEXTURE0+tt);const Yt=Ze.getPrimaries(Ze.workingColorSpace),Ot=R.colorSpace===bi?null:Ze.getPrimaries(R.colorSpace),zt=R.colorSpace===bi||Yt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const ne=R.isCompressedTexture||R.image[0].isCompressedTexture,Et=R.image[0]&&R.image[0].isDataTexture,kt=[];for(let ot=0;ot<6;ot++)!ne&&!Et?kt[ot]=x(R.image[ot],!0,o.maxCubemapSize):kt[ot]=Et?R.image[ot].image:R.image[ot],kt[ot]=Ht(R,kt[ot]);const Kt=kt[0],se=s.convert(R.format,R.colorSpace),Bt=s.convert(R.type),it=M(R.internalFormat,se,Bt,R.colorSpace),Dt=R.isVideoTexture!==!0,Mt=ft.__version===void 0||pt===!0,O=_t.dataReady;let lt=C(R,Kt);X(i.TEXTURE_CUBE_MAP,R);let J;if(ne){Dt&&Mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,it,Kt.width,Kt.height);for(let ot=0;ot<6;ot++){J=kt[ot].mipmaps;for(let ht=0;ht<J.length;ht++){const St=J[ht];R.format!==Kn?se!==null?Dt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ht,0,0,St.width,St.height,se,St.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ht,it,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ht,0,0,St.width,St.height,se,Bt,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ht,it,St.width,St.height,0,se,Bt,St.data)}}}else{if(J=R.mipmaps,Dt&&Mt){J.length>0&&lt++;const ot=Nt(kt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,it,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(Et){Dt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,kt[ot].width,kt[ot].height,se,Bt,kt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,it,kt[ot].width,kt[ot].height,0,se,Bt,kt[ot].data);for(let ht=0;ht<J.length;ht++){const Pt=J[ht].image[ot].image;Dt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ht+1,0,0,Pt.width,Pt.height,se,Bt,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ht+1,it,Pt.width,Pt.height,0,se,Bt,Pt.data)}}else{Dt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,se,Bt,kt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,it,se,Bt,kt[ot]);for(let ht=0;ht<J.length;ht++){const St=J[ht];Dt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ht+1,0,0,se,Bt,St.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ht+1,it,se,Bt,St.image[ot])}}}m(R)&&p(i.TEXTURE_CUBE_MAP),ft.__version=_t.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function Q(L,R,tt,pt,_t,ft){const Yt=s.convert(tt.format,tt.colorSpace),Ot=s.convert(tt.type),zt=M(tt.internalFormat,Yt,Ot,tt.colorSpace),ne=n.get(R),Et=n.get(tt);if(Et.__renderTarget=R,!ne.__hasExternalTextures){const kt=Math.max(1,R.width>>ft),Kt=Math.max(1,R.height>>ft);_t===i.TEXTURE_3D||_t===i.TEXTURE_2D_ARRAY?e.texImage3D(_t,ft,zt,kt,Kt,R.depth,0,Yt,Ot,null):e.texImage2D(_t,ft,zt,kt,Kt,0,Yt,Ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),mt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,_t,Et.__webglTexture,0,et(R)):(_t===i.TEXTURE_2D||_t>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,_t,Et.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(L,R,tt){if(i.bindRenderbuffer(i.RENDERBUFFER,L),R.depthBuffer){const pt=R.depthTexture,_t=pt&&pt.isDepthTexture?pt.type:null,ft=v(R.stencilBuffer,_t),Yt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=et(R);mt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,ft,R.width,R.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,ft,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ft,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Yt,i.RENDERBUFFER,L)}else{const pt=R.textures;for(let _t=0;_t<pt.length;_t++){const ft=pt[_t],Yt=s.convert(ft.format,ft.colorSpace),Ot=s.convert(ft.type),zt=M(ft.internalFormat,Yt,Ot,ft.colorSpace),ne=et(R);tt&&mt(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,zt,R.width,R.height):mt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,zt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,zt,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pt=n.get(R.depthTexture);pt.__renderTarget=R,(!pt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),Y(R.depthTexture,0);const _t=pt.__webglTexture,ft=et(R);if(R.depthTexture.format===_o)mt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_t,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_t,0);else if(R.depthTexture.format===bo)mt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_t,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_t,0);else throw new Error("Unknown depthTexture format")}function At(L){const R=n.get(L),tt=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){const pt=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),pt){const _t=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,pt.removeEventListener("dispose",_t)};pt.addEventListener("dispose",_t),R.__depthDisposeCallback=_t}R.__boundDepthTexture=pt}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");yt(R.__webglFramebuffer,L)}else if(tt){R.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[pt]),R.__webglDepthbuffer[pt]===void 0)R.__webglDepthbuffer[pt]=i.createRenderbuffer(),rt(R.__webglDepthbuffer[pt],L,!1);else{const _t=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=R.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,ft)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),rt(R.__webglDepthbuffer,L,!1);else{const pt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,_t)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(L,R,tt){const pt=n.get(L);R!==void 0&&Q(pt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),tt!==void 0&&At(L)}function Ut(L){const R=L.texture,tt=n.get(L),pt=n.get(R);L.addEventListener("dispose",E);const _t=L.textures,ft=L.isWebGLCubeRenderTarget===!0,Yt=_t.length>1;if(Yt||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=R.version,r.memory.textures++),ft){tt.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(R.mipmaps&&R.mipmaps.length>0){tt.__webglFramebuffer[Ot]=[];for(let zt=0;zt<R.mipmaps.length;zt++)tt.__webglFramebuffer[Ot][zt]=i.createFramebuffer()}else tt.__webglFramebuffer[Ot]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){tt.__webglFramebuffer=[];for(let Ot=0;Ot<R.mipmaps.length;Ot++)tt.__webglFramebuffer[Ot]=i.createFramebuffer()}else tt.__webglFramebuffer=i.createFramebuffer();if(Yt)for(let Ot=0,zt=_t.length;Ot<zt;Ot++){const ne=n.get(_t[Ot]);ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture(),r.memory.textures++)}if(L.samples>0&&mt(L)===!1){tt.__webglMultisampledFramebuffer=i.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let Ot=0;Ot<_t.length;Ot++){const zt=_t[Ot];tt.__webglColorRenderbuffer[Ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,tt.__webglColorRenderbuffer[Ot]);const ne=s.convert(zt.format,zt.colorSpace),Et=s.convert(zt.type),kt=M(zt.internalFormat,ne,Et,zt.colorSpace,L.isXRRenderTarget===!0),Kt=et(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,kt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,tt.__webglColorRenderbuffer[Ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(tt.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(tt.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),X(i.TEXTURE_CUBE_MAP,R);for(let Ot=0;Ot<6;Ot++)if(R.mipmaps&&R.mipmaps.length>0)for(let zt=0;zt<R.mipmaps.length;zt++)Q(tt.__webglFramebuffer[Ot][zt],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,zt);else Q(tt.__webglFramebuffer[Ot],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);m(R)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Yt){for(let Ot=0,zt=_t.length;Ot<zt;Ot++){const ne=_t[Ot],Et=n.get(ne);e.bindTexture(i.TEXTURE_2D,Et.__webglTexture),X(i.TEXTURE_2D,ne),Q(tt.__webglFramebuffer,L,ne,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,0),m(ne)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Ot=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ot=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ot,pt.__webglTexture),X(Ot,R),R.mipmaps&&R.mipmaps.length>0)for(let zt=0;zt<R.mipmaps.length;zt++)Q(tt.__webglFramebuffer[zt],L,R,i.COLOR_ATTACHMENT0,Ot,zt);else Q(tt.__webglFramebuffer,L,R,i.COLOR_ATTACHMENT0,Ot,0);m(R)&&p(Ot),e.unbindTexture()}L.depthBuffer&&At(L)}function ut(L){const R=L.textures;for(let tt=0,pt=R.length;tt<pt;tt++){const _t=R[tt];if(m(_t)){const ft=y(L),Yt=n.get(_t).__webglTexture;e.bindTexture(ft,Yt),p(ft),e.unbindTexture()}}}const K=[],D=[];function dt(L){if(L.samples>0){if(mt(L)===!1){const R=L.textures,tt=L.width,pt=L.height;let _t=i.COLOR_BUFFER_BIT;const ft=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Yt=n.get(L),Ot=R.length>1;if(Ot)for(let zt=0;zt<R.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let zt=0;zt<R.length;zt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(_t|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(_t|=i.STENCIL_BUFFER_BIT)),Ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Yt.__webglColorRenderbuffer[zt]);const ne=n.get(R[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,tt,pt,0,0,tt,pt,_t,i.NEAREST),l===!0&&(K.length=0,D.length=0,K.push(i.COLOR_ATTACHMENT0+zt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(K.push(ft),D.push(ft),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ot)for(let zt=0;zt<R.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,Yt.__webglColorRenderbuffer[zt]);const ne=n.get(R[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,ne,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const R=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function et(L){return Math.min(o.maxSamples,L.samples)}function mt(L){const R=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Tt(L){const R=r.render.frame;d.get(L)!==R&&(d.set(L,R),L.update())}function Ht(L,R){const tt=L.colorSpace,pt=L.format,_t=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||tt!==To&&tt!==bi&&(Ze.getTransfer(tt)===Qe?(pt!==Kn||_t!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),R}function Nt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=Y,this.setTexture2DArray=H,this.setTexture3D=N,this.setTextureCube=G,this.rebindTextures=wt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=mt}function hg(i,t){function e(n,o=bi){let s;const r=Ze.getTransfer(o);if(n===pi)return i.UNSIGNED_BYTE;if(n===Oa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bl)return i.BYTE;if(n===Gl)return i.SHORT;if(n===qo)return i.UNSIGNED_SHORT;if(n===Na)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===Qo)return i.HALF_FLOAT;if(n===kl)return i.ALPHA;if(n===Vl)return i.RGB;if(n===Kn)return i.RGBA;if(n===Wl)return i.LUMINANCE;if(n===Xl)return i.LUMINANCE_ALPHA;if(n===_o)return i.DEPTH_COMPONENT;if(n===bo)return i.DEPTH_STENCIL;if(n===Ba)return i.RED;if(n===Ga)return i.RED_INTEGER;if(n===Yl)return i.RG;if(n===Ha)return i.RG_INTEGER;if(n===ka)return i.RGBA_INTEGER;if(n===Fs||n===Ns||n===Os||n===zs)if(r===Qe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Fs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ns)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Os)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Fs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ns)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Os)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ia||n===oa||n===sa||n===ra)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ia)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ra)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===aa||n===ca||n===la)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===aa||n===ca)return r===Qe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===la)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ua||n===da||n===ha||n===fa||n===pa||n===ma||n===ga||n===xa||n===_a||n===va||n===Ma||n===ya||n===Sa||n===wa)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ua)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===da)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ha)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fa)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pa)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ma)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ga)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xa)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_a)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===va)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ma)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ya)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sa)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wa)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bs||n===ba||n===Ta)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Bs)return r===Qe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ba)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ta)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===Ea||n===Aa||n===Ca)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Bs)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ea)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Aa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ca)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const fg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pg=`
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

}`;class mg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const o=new En,s=t.properties.get(o);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new mi({vertexShader:fg,fragmentShader:pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new k(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gg extends Ao{constructor(t,e){super();const n=this;let o=null,s=1,r=null,a="local-floor",l=1,u=null,d=null,h=null,c=null,f=null,g=null;const x=new mg,m=e.getContextAttributes();let p=null,y=null;const M=[],v=[],C=new qt;let b=null;const E=new Bn;E.viewport=new tn;const P=new Bn;P.viewport=new tn;const w=[E,P],_=new Fd;let T=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let st=M[$];return st===void 0&&(st=new wr,M[$]=st),st.getTargetRaySpace()},this.getControllerGrip=function($){let st=M[$];return st===void 0&&(st=new wr,M[$]=st),st.getGripSpace()},this.getHand=function($){let st=M[$];return st===void 0&&(st=new wr,M[$]=st),st.getHandSpace()};function U($){const st=v.indexOf($.inputSource);if(st===-1)return;const Q=M[st];Q!==void 0&&(Q.update($.inputSource,$.frame,u||r),Q.dispatchEvent({type:$.type,data:$.inputSource}))}function F(){o.removeEventListener("select",U),o.removeEventListener("selectstart",U),o.removeEventListener("selectend",U),o.removeEventListener("squeeze",U),o.removeEventListener("squeezestart",U),o.removeEventListener("squeezeend",U),o.removeEventListener("end",F),o.removeEventListener("inputsourceschange",Y);for(let $=0;$<M.length;$++){const st=v[$];st!==null&&(v[$]=null,M[$].disconnect(st))}T=null,I=null,x.reset(),t.setRenderTarget(p),f=null,c=null,h=null,o=null,y=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function($){u=$},this.getBaseLayer=function(){return c!==null?c:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function($){if(o=$,o!==null){if(p=t.getRenderTarget(),o.addEventListener("select",U),o.addEventListener("selectstart",U),o.addEventListener("selectend",U),o.addEventListener("squeeze",U),o.addEventListener("squeezestart",U),o.addEventListener("squeezeend",U),o.addEventListener("end",F),o.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,rt=null,yt=null;m.depth&&(yt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?bo:_o,rt=m.stencil?wo:qi);const At={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:s};h=new XRWebGLBinding(o,e),c=h.createProjectionLayer(At),o.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),y=new Zi(c.textureWidth,c.textureHeight,{format:Kn,type:pi,depthTexture:new s0(c.textureWidth,c.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{const Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(o,e,Q),o.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Zi(f.framebufferWidth,f.framebufferHeight,{format:Kn,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await o.requestReferenceSpace(a),ct.setContext(o),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y($){for(let st=0;st<$.removed.length;st++){const Q=$.removed[st],rt=v.indexOf(Q);rt>=0&&(v[rt]=null,M[rt].disconnect(Q))}for(let st=0;st<$.added.length;st++){const Q=$.added[st];let rt=v.indexOf(Q);if(rt===-1){for(let At=0;At<M.length;At++)if(At>=v.length){v.push(Q),rt=At;break}else if(v[At]===null){v[At]=Q,rt=At;break}if(rt===-1)break}const yt=M[rt];yt&&yt.connect(Q)}}const H=new Z,N=new Z;function G($,st,Q){H.setFromMatrixPosition(st.matrixWorld),N.setFromMatrixPosition(Q.matrixWorld);const rt=H.distanceTo(N),yt=st.projectionMatrix.elements,At=Q.projectionMatrix.elements,wt=yt[14]/(yt[10]-1),Ut=yt[14]/(yt[10]+1),ut=(yt[9]+1)/yt[5],K=(yt[9]-1)/yt[5],D=(yt[8]-1)/yt[0],dt=(At[8]+1)/At[0],et=wt*D,mt=wt*dt,Tt=rt/(-D+dt),Ht=Tt*-D;if(st.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ht),$.translateZ(Tt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),yt[10]===-1)$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Nt=wt+Tt,L=Ut+Tt,R=et-Ht,tt=mt+(rt-Ht),pt=ut*Ut/L*Nt,_t=K*Ut/L*Nt;$.projectionMatrix.makePerspective(R,tt,pt,_t,Nt,L),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function q($,st){st===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(st.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(o===null)return;let st=$.near,Q=$.far;x.texture!==null&&(x.depthNear>0&&(st=x.depthNear),x.depthFar>0&&(Q=x.depthFar)),_.near=P.near=E.near=st,_.far=P.far=E.far=Q,(T!==_.near||I!==_.far)&&(o.updateRenderState({depthNear:_.near,depthFar:_.far}),T=_.near,I=_.far),E.layers.mask=$.layers.mask|2,P.layers.mask=$.layers.mask|4,_.layers.mask=E.layers.mask|P.layers.mask;const rt=$.parent,yt=_.cameras;q(_,rt);for(let At=0;At<yt.length;At++)q(yt[At],rt);yt.length===2?G(_,E,P):_.projectionMatrix.copy(E.projectionMatrix),V($,_,rt)};function V($,st,Q){Q===null?$.matrix.copy(st.matrixWorld):($.matrix.copy(Q.matrixWorld),$.matrix.invert(),$.matrix.multiply(st.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ra*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(c===null&&f===null))return l},this.setFoveation=function($){l=$,c!==null&&(c.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let B=null;function X($,st){if(d=st.getViewerPose(u||r),g=st,d!==null){const Q=d.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let rt=!1;Q.length!==_.cameras.length&&(_.cameras.length=0,rt=!0);for(let wt=0;wt<Q.length;wt++){const Ut=Q[wt];let ut=null;if(f!==null)ut=f.getViewport(Ut);else{const D=h.getViewSubImage(c,Ut);ut=D.viewport,wt===0&&(t.setRenderTargetTextures(y,D.colorTexture,c.ignoreDepthValues?void 0:D.depthStencilTexture),t.setRenderTarget(y))}let K=w[wt];K===void 0&&(K=new Bn,K.layers.enable(wt),K.viewport=new tn,w[wt]=K),K.matrix.fromArray(Ut.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Ut.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(ut.x,ut.y,ut.width,ut.height),wt===0&&(_.matrix.copy(K.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),rt===!0&&_.cameras.push(K)}const yt=o.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&h){const wt=h.getDepthInformation(Q[0]);wt&&wt.isValid&&wt.texture&&x.init(t,wt,o.renderState)}}for(let Q=0;Q<M.length;Q++){const rt=v[Q],yt=M[Q];rt!==null&&yt!==void 0&&yt.update(rt,st,u||r)}B&&B($,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const ct=new m0;ct.setAnimationLoop(X),this.setAnimationLoop=function($){B=$},this.dispose=function(){}}}const zi=new oi,xg=new je;function _g(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,e0(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function o(m,p,y,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),d(m,p)):p.isMeshStandardMaterial?(s(m,p),c(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,M):p.isSpriteMaterial?u(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),M=y.envMap,v=y.envMapRotation;M&&(m.envMap.value=M,zi.copy(v),zi.x*=-1,zi.y*=-1,zi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),m.envMapRotation.value.setFromMatrix4(xg.makeRotationFromEuler(zi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function c(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ln&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:o}}function vg(i,t,e,n){let o={},s={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const v=M.program;n.uniformBlockBinding(y,v)}function u(y,M){let v=o[y.id];v===void 0&&(g(y),v=d(y),o[y.id]=v,y.addEventListener("dispose",m));const C=M.program;n.updateUBOMapping(y,C);const b=t.render.frame;s[y.id]!==b&&(c(y),s[y.id]=b)}function d(y){const M=h();y.__bindingPointIndex=M;const v=i.createBuffer(),C=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function h(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(y){const M=o[y.id],v=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,E=v.length;b<E;b++){const P=Array.isArray(v[b])?v[b]:[v[b]];for(let w=0,_=P.length;w<_;w++){const T=P[w];if(f(T,b,w,C)===!0){const I=T.__offset,U=Array.isArray(T.value)?T.value:[T.value];let F=0;for(let Y=0;Y<U.length;Y++){const H=U[Y],N=x(H);typeof H=="number"||typeof H=="boolean"?(T.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,I+F,T.__data)):H.isMatrix3?(T.__data[0]=H.elements[0],T.__data[1]=H.elements[1],T.__data[2]=H.elements[2],T.__data[3]=0,T.__data[4]=H.elements[3],T.__data[5]=H.elements[4],T.__data[6]=H.elements[5],T.__data[7]=0,T.__data[8]=H.elements[6],T.__data[9]=H.elements[7],T.__data[10]=H.elements[8],T.__data[11]=0):(H.toArray(T.__data,F),F+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,M,v,C){const b=y.value,E=M+"_"+v;if(C[E]===void 0)return typeof b=="number"||typeof b=="boolean"?C[E]=b:C[E]=b.clone(),!0;{const P=C[E];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return C[E]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function g(y){const M=y.uniforms;let v=0;const C=16;for(let E=0,P=M.length;E<P;E++){const w=Array.isArray(M[E])?M[E]:[M[E]];for(let _=0,T=w.length;_<T;_++){const I=w[_],U=Array.isArray(I.value)?I.value:[I.value];for(let F=0,Y=U.length;F<Y;F++){const H=U[F],N=x(H),G=v%C,q=G%N.boundary,V=G+q;v+=q,V!==0&&C-V<N.storage&&(v+=C-V),I.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=N.storage}}}const b=v%C;return b>0&&(v+=C-b),y.__size=v,y.__cache={},this}function x(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){const M=y.target;M.removeEventListener("dispose",m);const v=r.indexOf(M.__bindingPointIndex);r.splice(v,1),i.deleteBuffer(o[M.id]),delete o[M.id],delete s[M.id]}function p(){for(const y in o)i.deleteBuffer(o[y]);r=[],o={},s={}}return{bind:l,update:u,dispose:p}}class Mg{constructor(t={}){const{canvas:e=uu(),context:n=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:c=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this.toneMapping=Ei,this.toneMappingExposure=1;const v=this;let C=!1,b=0,E=0,P=null,w=-1,_=null;const T=new tn,I=new tn;let U=null;const F=new Ge(0);let Y=0,H=e.width,N=e.height,G=1,q=null,V=null;const B=new tn(0,0,H,N),X=new tn(0,0,H,N);let ct=!1;const $=new qa;let st=!1,Q=!1;this.transmissionResolutionScale=1;const rt=new je,yt=new je,At=new Z,wt=new tn,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function K(){return P===null?G:1}let D=n;function dt(A,W){return e.getContext(A,W)}try{const A={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fa}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",St,!1),D===null){const W="webgl2";if(D=dt(W,A),D===null)throw dt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let et,mt,Tt,Ht,Nt,L,R,tt,pt,_t,ft,Yt,Ot,zt,ne,Et,kt,Kt,se,Bt,it,Dt,Mt,O;function lt(){et=new Pp(D),et.init(),Dt=new hg(D,et),mt=new wp(D,et,t,Dt),Tt=new ug(D,et),mt.reverseDepthBuffer&&c&&Tt.buffers.depth.setReversed(!0),Ht=new Lp(D),Nt=new Km,L=new dg(D,et,Tt,Nt,mt,Dt,Ht),R=new Tp(v),tt=new Rp(v),pt=new zd(D),Mt=new yp(D,pt),_t=new Dp(D,pt,Ht,Mt),ft=new Fp(D,_t,pt,Ht),se=new Up(D,mt,L),Et=new bp(Nt),Yt=new Jm(v,R,tt,et,mt,Mt,Et),Ot=new _g(v,Nt),zt=new Qm,ne=new sg(et),Kt=new Mp(v,R,tt,Tt,ft,f,l),kt=new cg(v,ft,mt),O=new vg(D,Ht,mt,Tt),Bt=new Sp(D,et,Ht),it=new Ip(D,et,Ht),Ht.programs=Yt.programs,v.capabilities=mt,v.extensions=et,v.properties=Nt,v.renderLists=zt,v.shadowMap=kt,v.state=Tt,v.info=Ht}lt();const J=new gg(v,D);this.xr=J,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=et.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=et.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(A){A!==void 0&&(G=A,this.setSize(H,N,!1))},this.getSize=function(A){return A.set(H,N)},this.setSize=function(A,W,j=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=A,N=W,e.width=Math.floor(A*G),e.height=Math.floor(W*G),j===!0&&(e.style.width=A+"px",e.style.height=W+"px"),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(H*G,N*G).floor()},this.setDrawingBufferSize=function(A,W,j){H=A,N=W,G=j,e.width=Math.floor(A*j),e.height=Math.floor(W*j),this.setViewport(0,0,A,W)},this.getCurrentViewport=function(A){return A.copy(T)},this.getViewport=function(A){return A.copy(B)},this.setViewport=function(A,W,j,nt){A.isVector4?B.set(A.x,A.y,A.z,A.w):B.set(A,W,j,nt),Tt.viewport(T.copy(B).multiplyScalar(G).round())},this.getScissor=function(A){return A.copy(X)},this.setScissor=function(A,W,j,nt){A.isVector4?X.set(A.x,A.y,A.z,A.w):X.set(A,W,j,nt),Tt.scissor(I.copy(X).multiplyScalar(G).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(A){Tt.setScissorTest(ct=A)},this.setOpaqueSort=function(A){q=A},this.setTransparentSort=function(A){V=A},this.getClearColor=function(A){return A.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor(...arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,j=!0){let nt=0;if(A){let z=!1;if(P!==null){const at=P.texture.format;z=at===ka||at===Ha||at===Ga}if(z){const at=P.texture.type,vt=at===pi||at===qi||at===qo||at===wo||at===Oa||at===za,xt=Kt.getClearColor(),gt=Kt.getClearAlpha(),Ft=xt.r,Ct=xt.g,Rt=xt.b;vt?(g[0]=Ft,g[1]=Ct,g[2]=Rt,g[3]=gt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Ft,x[1]=Ct,x[2]=Rt,x[3]=gt,D.clearBufferiv(D.COLOR,0,x))}else nt|=D.COLOR_BUFFER_BIT}W&&(nt|=D.DEPTH_BUFFER_BIT),j&&(nt|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Kt.dispose(),zt.dispose(),ne.dispose(),Nt.dispose(),R.dispose(),tt.dispose(),ft.dispose(),Mt.dispose(),O.dispose(),Yt.dispose(),J.dispose(),J.removeEventListener("sessionstart",te),J.removeEventListener("sessionend",me),jt.stop()};function ot(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const A=Ht.autoReset,W=kt.enabled,j=kt.autoUpdate,nt=kt.needsUpdate,z=kt.type;lt(),Ht.autoReset=A,kt.enabled=W,kt.autoUpdate=j,kt.needsUpdate=nt,kt.type=z}function St(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Pt(A){const W=A.target;W.removeEventListener("dispose",Pt),Qt(W)}function Qt(A){Zt(A),Nt.remove(A)}function Zt(A){const W=Nt.get(A).programs;W!==void 0&&(W.forEach(function(j){Yt.releaseProgram(j)}),A.isShaderMaterial&&Yt.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,j,nt,z,at){W===null&&(W=Ut);const vt=z.isMesh&&z.matrixWorld.determinant()<0,xt=It(A,W,j,nt,z);Tt.setMaterial(nt,vt);let gt=j.index,Ft=1;if(nt.wireframe===!0){if(gt=_t.getWireframeAttribute(j),gt===void 0)return;Ft=2}const Ct=j.drawRange,Rt=j.attributes.position;let Wt=Ct.start*Ft,ae=(Ct.start+Ct.count)*Ft;at!==null&&(Wt=Math.max(Wt,at.start*Ft),ae=Math.min(ae,(at.start+at.count)*Ft)),gt!==null?(Wt=Math.max(Wt,0),ae=Math.min(ae,gt.count)):Rt!=null&&(Wt=Math.max(Wt,0),ae=Math.min(ae,Rt.count));const ce=ae-Wt;if(ce<0||ce===1/0)return;Mt.setup(z,nt,xt,j,gt);let de,oe=Bt;if(gt!==null&&(de=pt.get(gt),oe=it,oe.setIndex(de)),z.isMesh)nt.wireframe===!0?(Tt.setLineWidth(nt.wireframeLinewidth*K()),oe.setMode(D.LINES)):oe.setMode(D.TRIANGLES);else if(z.isLine){let Xt=nt.linewidth;Xt===void 0&&(Xt=1),Tt.setLineWidth(Xt*K()),z.isLineSegments?oe.setMode(D.LINES):z.isLineLoop?oe.setMode(D.LINE_LOOP):oe.setMode(D.LINE_STRIP)}else z.isPoints?oe.setMode(D.POINTS):z.isSprite&&oe.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Bi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))oe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Xt=z._multiDrawStarts,Re=z._multiDrawCounts,ge=z._multiDrawCount,Te=gt?pt.get(gt).bytesPerElement:1,He=Nt.get(nt).currentProgram.getUniforms();for(let Oe=0;Oe<ge;Oe++)He.setValue(D,"_gl_DrawID",Oe),oe.render(Xt[Oe]/Te,Re[Oe])}else if(z.isInstancedMesh)oe.renderInstances(Wt,ce,z.count);else if(j.isInstancedBufferGeometry){const Xt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Re=Math.min(j.instanceCount,Xt);oe.renderInstances(Wt,ce,Re)}else oe.render(Wt,ce)};function Vt(A,W,j){A.transparent===!0&&A.side===en&&A.forceSinglePass===!1?(A.side=Ln,A.needsUpdate=!0,fe(A,W,j),A.side=Pi,A.needsUpdate=!0,fe(A,W,j),A.side=en):fe(A,W,j)}this.compile=function(A,W,j=null){j===null&&(j=A),p=ne.get(j),p.init(W),M.push(p),j.traverseVisible(function(z){z.isLight&&z.layers.test(W.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),A!==j&&A.traverseVisible(function(z){z.isLight&&z.layers.test(W.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const nt=new Set;return A.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const at=z.material;if(at)if(Array.isArray(at))for(let vt=0;vt<at.length;vt++){const xt=at[vt];Vt(xt,j,z),nt.add(xt)}else Vt(at,j,z),nt.add(at)}),p=M.pop(),nt},this.compileAsync=function(A,W,j=null){const nt=this.compile(A,W,j);return new Promise(z=>{function at(){if(nt.forEach(function(vt){Nt.get(vt).currentProgram.isReady()&&nt.delete(vt)}),nt.size===0){z(A);return}setTimeout(at,10)}et.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let ue=null;function Me(A){ue&&ue(A)}function te(){jt.stop()}function me(){jt.start()}const jt=new m0;jt.setAnimationLoop(Me),typeof self<"u"&&jt.setContext(self),this.setAnimationLoop=function(A){ue=A,J.setAnimationLoop(A),A===null?jt.stop():jt.start()},J.addEventListener("sessionstart",te),J.addEventListener("sessionend",me),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(W),W=J.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,W,P),p=ne.get(A,M.length),p.init(W),M.push(p),yt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),$.setFromProjectionMatrix(yt),Q=this.localClippingEnabled,st=Et.init(this.clippingPlanes,Q),m=zt.get(A,y.length),m.init(),y.push(m),J.enabled===!0&&J.isPresenting===!0){const at=v.xr.getDepthSensingMesh();at!==null&&le(at,W,-1/0,v.sortObjects)}le(A,W,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(q,V),ut=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,ut&&Kt.addToRenderList(m,A),this.info.render.frame++,st===!0&&Et.beginShadows();const j=p.state.shadowsArray;kt.render(j,A,W),st===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();const nt=m.opaque,z=m.transmissive;if(p.setupLights(),W.isArrayCamera){const at=W.cameras;if(z.length>0)for(let vt=0,xt=at.length;vt<xt;vt++){const gt=at[vt];Le(nt,z,A,gt)}ut&&Kt.render(A);for(let vt=0,xt=at.length;vt<xt;vt++){const gt=at[vt];Se(m,A,gt,gt.viewport)}}else z.length>0&&Le(nt,z,A,W),ut&&Kt.render(A),Se(m,A,W);P!==null&&E===0&&(L.updateMultisampleRenderTarget(P),L.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(v,A,W),Mt.resetDefaultState(),w=-1,_=null,M.pop(),M.length>0?(p=M[M.length-1],st===!0&&Et.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function le(A,W,j,nt){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||$.intersectsSprite(A)){nt&&wt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(yt);const vt=ft.update(A),xt=A.material;xt.visible&&m.push(A,vt,xt,j,wt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||$.intersectsObject(A))){const vt=ft.update(A),xt=A.material;if(nt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),wt.copy(A.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),wt.copy(vt.boundingSphere.center)),wt.applyMatrix4(A.matrixWorld).applyMatrix4(yt)),Array.isArray(xt)){const gt=vt.groups;for(let Ft=0,Ct=gt.length;Ft<Ct;Ft++){const Rt=gt[Ft],Wt=xt[Rt.materialIndex];Wt&&Wt.visible&&m.push(A,vt,Wt,j,wt.z,Rt)}}else xt.visible&&m.push(A,vt,xt,j,wt.z,null)}}const at=A.children;for(let vt=0,xt=at.length;vt<xt;vt++)le(at[vt],W,j,nt)}function Se(A,W,j,nt){const z=A.opaque,at=A.transmissive,vt=A.transparent;p.setupLightsView(j),st===!0&&Et.setGlobalState(v.clippingPlanes,j),nt&&Tt.viewport(T.copy(nt)),z.length>0&&Gt(z,W,j),at.length>0&&Gt(at,W,j),vt.length>0&&Gt(vt,W,j),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Le(A,W,j,nt){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[nt.id]===void 0&&(p.state.transmissionRenderTarget[nt.id]=new Zi(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Qo:pi,minFilter:Yi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));const at=p.state.transmissionRenderTarget[nt.id],vt=nt.viewport||T;at.setSize(vt.z*v.transmissionResolutionScale,vt.w*v.transmissionResolutionScale);const xt=v.getRenderTarget();v.setRenderTarget(at),v.getClearColor(F),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),ut&&Kt.render(j);const gt=v.toneMapping;v.toneMapping=Ei;const Ft=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),p.setupLightsView(nt),st===!0&&Et.setGlobalState(v.clippingPlanes,nt),Gt(A,j,nt),L.updateMultisampleRenderTarget(at),L.updateRenderTargetMipmap(at),et.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let Rt=0,Wt=W.length;Rt<Wt;Rt++){const ae=W[Rt],ce=ae.object,de=ae.geometry,oe=ae.material,Xt=ae.group;if(oe.side===en&&ce.layers.test(nt.layers)){const Re=oe.side;oe.side=Ln,oe.needsUpdate=!0,_e(ce,j,nt,de,oe,Xt),oe.side=Re,oe.needsUpdate=!0,Ct=!0}}Ct===!0&&(L.updateMultisampleRenderTarget(at),L.updateRenderTargetMipmap(at))}v.setRenderTarget(xt),v.setClearColor(F,Y),Ft!==void 0&&(nt.viewport=Ft),v.toneMapping=gt}function Gt(A,W,j){const nt=W.isScene===!0?W.overrideMaterial:null;for(let z=0,at=A.length;z<at;z++){const vt=A[z],xt=vt.object,gt=vt.geometry,Ft=nt===null?vt.material:nt,Ct=vt.group;xt.layers.test(j.layers)&&_e(xt,W,j,gt,Ft,Ct)}}function _e(A,W,j,nt,z,at){A.onBeforeRender(v,W,j,nt,z,at),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),z.onBeforeRender(v,W,j,nt,A,at),z.transparent===!0&&z.side===en&&z.forceSinglePass===!1?(z.side=Ln,z.needsUpdate=!0,v.renderBufferDirect(j,W,nt,z,A,at),z.side=Pi,z.needsUpdate=!0,v.renderBufferDirect(j,W,nt,z,A,at),z.side=en):v.renderBufferDirect(j,W,nt,z,A,at),A.onAfterRender(v,W,j,nt,z,at)}function fe(A,W,j){W.isScene!==!0&&(W=Ut);const nt=Nt.get(A),z=p.state.lights,at=p.state.shadowsArray,vt=z.state.version,xt=Yt.getParameters(A,z.state,at,W,j),gt=Yt.getProgramCacheKey(xt);let Ft=nt.programs;nt.environment=A.isMeshStandardMaterial?W.environment:null,nt.fog=W.fog,nt.envMap=(A.isMeshStandardMaterial?tt:R).get(A.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,Ft===void 0&&(A.addEventListener("dispose",Pt),Ft=new Map,nt.programs=Ft);let Ct=Ft.get(gt);if(Ct!==void 0){if(nt.currentProgram===Ct&&nt.lightsStateVersion===vt)return Ne(A,xt),Ct}else xt.uniforms=Yt.getUniforms(A),A.onBeforeCompile(xt,v),Ct=Yt.acquireProgram(xt,gt),Ft.set(gt,Ct),nt.uniforms=xt.uniforms;const Rt=nt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Rt.clippingPlanes=Et.uniform),Ne(A,xt),nt.needsLights=Jt(A),nt.lightsStateVersion=vt,nt.needsLights&&(Rt.ambientLightColor.value=z.state.ambient,Rt.lightProbe.value=z.state.probe,Rt.directionalLights.value=z.state.directional,Rt.directionalLightShadows.value=z.state.directionalShadow,Rt.spotLights.value=z.state.spot,Rt.spotLightShadows.value=z.state.spotShadow,Rt.rectAreaLights.value=z.state.rectArea,Rt.ltc_1.value=z.state.rectAreaLTC1,Rt.ltc_2.value=z.state.rectAreaLTC2,Rt.pointLights.value=z.state.point,Rt.pointLightShadows.value=z.state.pointShadow,Rt.hemisphereLights.value=z.state.hemi,Rt.directionalShadowMap.value=z.state.directionalShadowMap,Rt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Rt.spotShadowMap.value=z.state.spotShadowMap,Rt.spotLightMatrix.value=z.state.spotLightMatrix,Rt.spotLightMap.value=z.state.spotLightMap,Rt.pointShadowMap.value=z.state.pointShadowMap,Rt.pointShadowMatrix.value=z.state.pointShadowMatrix),nt.currentProgram=Ct,nt.uniformsList=null,Ct}function be(A){if(A.uniformsList===null){const W=A.currentProgram.getUniforms();A.uniformsList=Hs.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function Ne(A,W){const j=Nt.get(A);j.outputColorSpace=W.outputColorSpace,j.batching=W.batching,j.batchingColor=W.batchingColor,j.instancing=W.instancing,j.instancingColor=W.instancingColor,j.instancingMorph=W.instancingMorph,j.skinning=W.skinning,j.morphTargets=W.morphTargets,j.morphNormals=W.morphNormals,j.morphColors=W.morphColors,j.morphTargetsCount=W.morphTargetsCount,j.numClippingPlanes=W.numClippingPlanes,j.numIntersection=W.numClipIntersection,j.vertexAlphas=W.vertexAlphas,j.vertexTangents=W.vertexTangents,j.toneMapping=W.toneMapping}function It(A,W,j,nt,z){W.isScene!==!0&&(W=Ut),L.resetTextureUnits();const at=W.fog,vt=nt.isMeshStandardMaterial?W.environment:null,xt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:To,gt=(nt.isMeshStandardMaterial?tt:R).get(nt.envMap||vt),Ft=nt.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ct=!!j.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Rt=!!j.morphAttributes.position,Wt=!!j.morphAttributes.normal,ae=!!j.morphAttributes.color;let ce=Ei;nt.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ce=v.toneMapping);const de=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,oe=de!==void 0?de.length:0,Xt=Nt.get(nt),Re=p.state.lights;if(st===!0&&(Q===!0||A!==_)){const on=A===_&&nt.id===w;Et.setState(nt,A,on)}let ge=!1;nt.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Re.state.version||Xt.outputColorSpace!==xt||z.isBatchedMesh&&Xt.batching===!1||!z.isBatchedMesh&&Xt.batching===!0||z.isBatchedMesh&&Xt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Xt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Xt.instancing===!1||!z.isInstancedMesh&&Xt.instancing===!0||z.isSkinnedMesh&&Xt.skinning===!1||!z.isSkinnedMesh&&Xt.skinning===!0||z.isInstancedMesh&&Xt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Xt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Xt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Xt.instancingMorph===!1&&z.morphTexture!==null||Xt.envMap!==gt||nt.fog===!0&&Xt.fog!==at||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==Et.numPlanes||Xt.numIntersection!==Et.numIntersection)||Xt.vertexAlphas!==Ft||Xt.vertexTangents!==Ct||Xt.morphTargets!==Rt||Xt.morphNormals!==Wt||Xt.morphColors!==ae||Xt.toneMapping!==ce||Xt.morphTargetsCount!==oe)&&(ge=!0):(ge=!0,Xt.__version=nt.version);let Te=Xt.currentProgram;ge===!0&&(Te=fe(nt,W,z));let He=!1,Oe=!1,Ye=!1;const Ue=Te.getUniforms(),ke=Xt.uniforms;if(Tt.useProgram(Te.program)&&(He=!0,Oe=!0,Ye=!0),nt.id!==w&&(w=nt.id,Oe=!0),He||_!==A){Tt.buffers.depth.getReversed()?(rt.copy(A.projectionMatrix),hu(rt),fu(rt),Ue.setValue(D,"projectionMatrix",rt)):Ue.setValue(D,"projectionMatrix",A.projectionMatrix),Ue.setValue(D,"viewMatrix",A.matrixWorldInverse);const sn=Ue.map.cameraPosition;sn!==void 0&&sn.setValue(D,At.setFromMatrixPosition(A.matrixWorld)),mt.logarithmicDepthBuffer&&Ue.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Ue.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,Oe=!0,Ye=!0)}if(z.isSkinnedMesh){Ue.setOptional(D,z,"bindMatrix"),Ue.setOptional(D,z,"bindMatrixInverse");const on=z.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Ue.setValue(D,"boneTexture",on.boneTexture,L))}z.isBatchedMesh&&(Ue.setOptional(D,z,"batchingTexture"),Ue.setValue(D,"batchingTexture",z._matricesTexture,L),Ue.setOptional(D,z,"batchingIdTexture"),Ue.setValue(D,"batchingIdTexture",z._indirectTexture,L),Ue.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&Ue.setValue(D,"batchingColorTexture",z._colorsTexture,L));const nn=j.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&se.update(z,j,Te),(Oe||Xt.receiveShadow!==z.receiveShadow)&&(Xt.receiveShadow=z.receiveShadow,Ue.setValue(D,"receiveShadow",z.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(ke.envMap.value=gt,ke.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&W.environment!==null&&(ke.envMapIntensity.value=W.environmentIntensity),Oe&&(Ue.setValue(D,"toneMappingExposure",v.toneMappingExposure),Xt.needsLights&&$t(ke,Ye),at&&nt.fog===!0&&Ot.refreshFogUniforms(ke,at),Ot.refreshMaterialUniforms(ke,nt,G,N,p.state.transmissionRenderTarget[A.id]),Hs.upload(D,be(Xt),ke,L)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Hs.upload(D,be(Xt),ke,L),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Ue.setValue(D,"center",z.center),Ue.setValue(D,"modelViewMatrix",z.modelViewMatrix),Ue.setValue(D,"normalMatrix",z.normalMatrix),Ue.setValue(D,"modelMatrix",z.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){const on=nt.uniformsGroups;for(let sn=0,Qn=on.length;sn<Qn;sn++){const Ce=on[sn];O.update(Ce,Te),O.bind(Ce,Te)}}return Te}function $t(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function Jt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,W,j){Nt.get(A.texture).__webglTexture=W,Nt.get(A.depthTexture).__webglTexture=j;const nt=Nt.get(A);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=j===void 0,nt.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,W){const j=Nt.get(A);j.__webglFramebuffer=W,j.__useDefaultFramebuffer=W===void 0};const xe=D.createFramebuffer();this.setRenderTarget=function(A,W=0,j=0){P=A,b=W,E=j;let nt=!0,z=null,at=!1,vt=!1;if(A){const gt=Nt.get(A);if(gt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(D.FRAMEBUFFER,null),nt=!1;else if(gt.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(gt.__hasExternalTextures)L.rebindTextures(A,Nt.get(A.texture).__webglTexture,Nt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Rt=A.depthTexture;if(gt.__boundDepthTexture!==Rt){if(Rt!==null&&Nt.has(Rt)&&(A.width!==Rt.image.width||A.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}const Ft=A.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(vt=!0);const Ct=Nt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ct[W])?z=Ct[W][j]:z=Ct[W],at=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?z=Nt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ct)?z=Ct[j]:z=Ct,T.copy(A.viewport),I.copy(A.scissor),U=A.scissorTest}else T.copy(B).multiplyScalar(G).floor(),I.copy(X).multiplyScalar(G).floor(),U=ct;if(j!==0&&(z=xe),Tt.bindFramebuffer(D.FRAMEBUFFER,z)&&nt&&Tt.drawBuffers(A,z),Tt.viewport(T),Tt.scissor(I),Tt.setScissorTest(U),at){const gt=Nt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+W,gt.__webglTexture,j)}else if(vt){const gt=Nt.get(A.texture),Ft=W;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,gt.__webglTexture,j,Ft)}else if(A!==null&&j!==0){const gt=Nt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,gt.__webglTexture,j)}w=-1},this.readRenderTargetPixels=function(A,W,j,nt,z,at,vt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&vt!==void 0&&(xt=xt[vt]),xt){Tt.bindFramebuffer(D.FRAMEBUFFER,xt);try{const gt=A.texture,Ft=gt.format,Ct=gt.type;if(!mt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-nt&&j>=0&&j<=A.height-z&&D.readPixels(W,j,nt,z,Dt.convert(Ft),Dt.convert(Ct),at)}finally{const gt=P!==null?Nt.get(P).__webglFramebuffer:null;Tt.bindFramebuffer(D.FRAMEBUFFER,gt)}}},this.readRenderTargetPixelsAsync=async function(A,W,j,nt,z,at,vt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&vt!==void 0&&(xt=xt[vt]),xt){const gt=A.texture,Ft=gt.format,Ct=gt.type;if(!mt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=A.width-nt&&j>=0&&j<=A.height-z){Tt.bindFramebuffer(D.FRAMEBUFFER,xt);const Rt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Rt),D.bufferData(D.PIXEL_PACK_BUFFER,at.byteLength,D.STREAM_READ),D.readPixels(W,j,nt,z,Dt.convert(Ft),Dt.convert(Ct),0);const Wt=P!==null?Nt.get(P).__webglFramebuffer:null;Tt.bindFramebuffer(D.FRAMEBUFFER,Wt);const ae=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await du(D,ae,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Rt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,at),D.deleteBuffer(Rt),D.deleteSync(ae),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,W=null,j=0){A.isTexture!==!0&&(Bi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,A=arguments[1]);const nt=Math.pow(2,-j),z=Math.floor(A.image.width*nt),at=Math.floor(A.image.height*nt),vt=W!==null?W.x:0,xt=W!==null?W.y:0;L.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,vt,xt,z,at),Tt.unbindTexture()};const Pe=D.createFramebuffer(),Lt=D.createFramebuffer();this.copyTextureToTexture=function(A,W,j=null,nt=null,z=0,at=null){A.isTexture!==!0&&(Bi("WebGLRenderer: copyTextureToTexture function signature has changed."),nt=arguments[0]||null,A=arguments[1],W=arguments[2],at=arguments[3]||0,j=null),at===null&&(z!==0?(Bi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=z,z=0):at=0);let vt,xt,gt,Ft,Ct,Rt,Wt,ae,ce;const de=A.isCompressedTexture?A.mipmaps[at]:A.image;if(j!==null)vt=j.max.x-j.min.x,xt=j.max.y-j.min.y,gt=j.isBox3?j.max.z-j.min.z:1,Ft=j.min.x,Ct=j.min.y,Rt=j.isBox3?j.min.z:0;else{const nn=Math.pow(2,-z);vt=Math.floor(de.width*nn),xt=Math.floor(de.height*nn),A.isDataArrayTexture?gt=de.depth:A.isData3DTexture?gt=Math.floor(de.depth*nn):gt=1,Ft=0,Ct=0,Rt=0}nt!==null?(Wt=nt.x,ae=nt.y,ce=nt.z):(Wt=0,ae=0,ce=0);const oe=Dt.convert(W.format),Xt=Dt.convert(W.type);let Re;W.isData3DTexture?(L.setTexture3D(W,0),Re=D.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(L.setTexture2DArray(W,0),Re=D.TEXTURE_2D_ARRAY):(L.setTexture2D(W,0),Re=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,W.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,W.unpackAlignment);const ge=D.getParameter(D.UNPACK_ROW_LENGTH),Te=D.getParameter(D.UNPACK_IMAGE_HEIGHT),He=D.getParameter(D.UNPACK_SKIP_PIXELS),Oe=D.getParameter(D.UNPACK_SKIP_ROWS),Ye=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,de.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,de.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ft),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ct),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Rt);const Ue=A.isDataArrayTexture||A.isData3DTexture,ke=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){const nn=Nt.get(A),on=Nt.get(W),sn=Nt.get(nn.__renderTarget),Qn=Nt.get(on.__renderTarget);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,sn.__webglFramebuffer),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let Ce=0;Ce<gt;Ce++)Ue&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nt.get(A).__webglTexture,z,Rt+Ce),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nt.get(W).__webglTexture,at,ce+Ce)),D.blitFramebuffer(Ft,Ct,vt,xt,Wt,ae,vt,xt,D.DEPTH_BUFFER_BIT,D.NEAREST);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||A.isRenderTargetTexture||Nt.has(A)){const nn=Nt.get(A),on=Nt.get(W);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,Pe),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Lt);for(let sn=0;sn<gt;sn++)Ue?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,nn.__webglTexture,z,Rt+sn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,nn.__webglTexture,z),ke?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,on.__webglTexture,at,ce+sn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,on.__webglTexture,at),z!==0?D.blitFramebuffer(Ft,Ct,vt,xt,Wt,ae,vt,xt,D.COLOR_BUFFER_BIT,D.NEAREST):ke?D.copyTexSubImage3D(Re,at,Wt,ae,ce+sn,Ft,Ct,vt,xt):D.copyTexSubImage2D(Re,at,Wt,ae,Ft,Ct,vt,xt);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ke?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Re,at,Wt,ae,ce,vt,xt,gt,oe,Xt,de.data):W.isCompressedArrayTexture?D.compressedTexSubImage3D(Re,at,Wt,ae,ce,vt,xt,gt,oe,de.data):D.texSubImage3D(Re,at,Wt,ae,ce,vt,xt,gt,oe,Xt,de):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,at,Wt,ae,vt,xt,oe,Xt,de.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,at,Wt,ae,de.width,de.height,oe,de.data):D.texSubImage2D(D.TEXTURE_2D,at,Wt,ae,vt,xt,oe,Xt,de);D.pixelStorei(D.UNPACK_ROW_LENGTH,ge),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Te),D.pixelStorei(D.UNPACK_SKIP_PIXELS,He),D.pixelStorei(D.UNPACK_SKIP_ROWS,Oe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ye),at===0&&W.generateMipmaps&&D.generateMipmap(Re),Tt.unbindTexture()},this.copyTextureToTexture3D=function(A,W,j=null,nt=null,z=0){return A.isTexture!==!0&&(Bi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,nt=arguments[1]||null,A=arguments[2],W=arguments[3],z=arguments[4]||0),Bi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,W,j,nt,z)},this.initRenderTarget=function(A){Nt.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),Tt.unbindTexture()},this.resetState=function(){b=0,E=0,P=null,Tt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ze._getUnpackColorSpace()}}function xi(i){let t=i>>>0;return function(){t+=1831565813;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}function we(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function We(i,t=!0){return i.wrapS=$o,i.wrapT=$o,i.anisotropy=8,t&&(i.colorSpace=Je),i.needsUpdate=!0,i}function $s(i,t,e={}){const o=xi(i),s=we(512,512),r=we(512,512),a=s.getContext("2d"),l=r.getContext("2d");a.fillStyle=t.mortar,a.fillRect(0,0,512,512),l.fillStyle="#383838",l.fillRect(0,0,512,512);const u=e.rows||14,d=512/u,h=e.gap||3.5;for(let c=0;c<u;c++){const f=c*d,g=d-h;let x=-o()*48;for(;x<560;){const m=e.ashlar?58+o()*54:38+o()*64,p=m-h,y=e.ashlar?(o()-.5)*1.6:(o()-.5)*4.5,M=e.ashlar?(o()-.5)*1.5:(o()-.5)*5,v=t.stones[Math.floor(o()*t.stones.length)],C=.86+o()*.28,b=Math.min(255,Math.max(0,Math.round(v[0]*C))),E=Math.min(255,Math.max(0,Math.round(v[1]*C))),P=Math.min(255,Math.max(0,Math.round(v[2]*C))),w=_=>{const T=x+_,I=f+y+h*.5,U=Math.max(8,g+M),F=e.ashlar?2.5:5.5;a.beginPath(),a.roundRect(T,I,p,U,F),a.fillStyle=`rgb(${b},${E},${P})`,a.fill();const Y=a.createLinearGradient(T,I,T,I+U);Y.addColorStop(0,"rgba(255,248,236,0.12)"),Y.addColorStop(.75,"rgba(0,0,0,0)"),Y.addColorStop(1,"rgba(0,0,0,0.22)"),a.fillStyle=Y,a.fill();for(let N=0;N<5;N++){const G=T+o()*p,q=I+o()*U,V=1+o()*3;a.fillStyle=o()>.5?"rgba(255,250,240,0.06)":"rgba(30,28,22,0.09)",a.fillRect(G,q,V,V)}const H=Math.round(145+o()*90);l.beginPath(),l.roundRect(T,I,p,U,F),l.fillStyle=`rgb(${H},${H},${H})`,l.fill()};w(0),x<0&&w(512),x+p>512&&w(-512),x+=m}}for(let c=0;c<3600;c++){const f=o()*512,g=o()*512,x=.04+o()*.07;a.fillStyle=o()>.5?`rgba(255,248,230,${x})`:`rgba(25,22,18,${x})`,a.fillRect(f,g,1.5,1.5)}return{map:We(new ve(s),!0),bumpMap:We(new ve(r),!1)}}function gl(i,t="slate"){const n=xi(i),o=we(512,512),s=we(512,512),r=o.getContext("2d"),a=s.getContext("2d");if(t==="slate"){r.fillStyle="#2d3135",r.fillRect(0,0,512,512),a.fillStyle="#303030",a.fillRect(0,0,512,512);const l=18,u=512/l;for(let d=0;d<l;d++){const h=d*u;let c=-30+d%2*18;for(;c<542;){const f=34+n()*26,g=u-2,x=66+Math.floor(n()*34),m=Math.floor(n()*10),p=Math.floor(n()*12),y=x+m,M=x+3+Math.floor(m*.5),v=x+p;r.fillStyle=`rgb(${y},${M},${v})`,r.fillRect(c,h,f-2,g),n()>.86&&(r.fillStyle=`rgba(116, 128, 72, ${.18+n()*.22})`,r.fillRect(c+n()*6,h+n()*6,f*.45,g*.45)),r.fillStyle="rgba(10, 12, 14, 0.45)",r.fillRect(c,h+g-3,f-2,3);const C=Math.round(130+n()*90);a.fillStyle=`rgb(${C},${C},${C})`,a.fillRect(c,h,f-2,g-2),c+=f}}}else{r.fillStyle="#5a3a29",r.fillRect(0,0,512,512),a.fillStyle="#404040",a.fillRect(0,0,512,512);const l=16,u=10,d=512/l,h=512/u;for(let c=0;c<u;c++)for(let f=0;f<l;f++){const g=f*d,x=c*h,m=n(),p=Math.round(145+m*38),y=Math.round(86+m*26),M=Math.round(56+m*18),v=r.createLinearGradient(g,x,g+d,x);v.addColorStop(0,`rgb(${p-32},${y-20},${M-14})`),v.addColorStop(.45,`rgb(${p+12},${y+8},${M+5})`),v.addColorStop(1,`rgb(${p-40},${y-26},${M-18})`),r.fillStyle=v,r.fillRect(g,x,d,h-2),r.fillStyle="rgba(20,10,5,0.4)",r.fillRect(g,x+h-4,d,4);const C=a.createLinearGradient(g,x,g+d,x);C.addColorStop(0,"#3a3a3a"),C.addColorStop(.5,"#eaeaea"),C.addColorStop(1,"#3a3a3a"),a.fillStyle=C,a.fillRect(g,x,d,h-2)}}return{map:We(new ve(o),!0),bumpMap:We(new ve(s),!1)}}function yg(){const t=xi(99123),e=we(256,256),n=e.getContext("2d");n.fillStyle="#808080",n.fillRect(0,0,256,256);for(let s=0;s<6e3;s++){const r=Math.round(90+t()*80);n.fillStyle=`rgb(${r},${r},${r})`;const a=1+t()*3;n.fillRect(t()*256,t()*256,a,a)}const o=We(new ve(e),!1);return o.repeat.set(90,90),o}function Sg(){const t=[{mortar:"#8f8574",stones:[[176,162,141],[163,148,127],[184,173,152],[149,136,118]],opts:{rows:14,ashlar:!0,gap:3}},{mortar:"#77746d",stones:[[145,142,134],[130,127,120],[158,154,145],[120,118,112]],opts:{rows:15,ashlar:!1,gap:3.5}},{mortar:"#b2a896",stones:[[192,181,163],[176,165,148],[162,153,138],[200,190,174]],opts:{rows:13,ashlar:!1,gap:4.5}},{mortar:"#696054",stones:[[126,114,99],[112,102,89],[140,126,109],[104,94,82]],opts:{rows:16,ashlar:!1,gap:3.5}}].map((r,a)=>{const{map:l,bumpMap:u}=$s(1e3+a*137,r,r.opts);return{map:l,bumpMap:u,createMaterial(d=1,h=1){const c=l.clone(),f=u.clone();return c.repeat.set(d,h),f.repeat.set(d,h),c.needsUpdate=!0,f.needsUpdate=!0,new bt({map:c,bumpMap:f,bumpScale:.08,roughness:.92,metalness:.02})}}}),e=gl(3001,"slate"),n=gl(3009,"tile"),o=[e,n],s=$s(777,{mortar:"#887f70",stones:[[168,157,139],[154,144,127],[179,169,151],[146,137,121]]},{rows:18,ashlar:!0,gap:2.5});return{stones:t,roofs:o,churchStone:s,groundDetailBump:yg(),darkTimber:new bt({color:4928805,roughness:.88,metalness:.02}),oakDoor:new bt({color:3876376,roughness:.85,metalness:.05}),lintelStone:new bt({color:10787465,roughness:.9,metalness:.02}),darkGlass:new bt({color:1778730,roughness:.25,metalness:.35}),iron:new bt({color:2500650,roughness:.55,metalness:.72}),shutterColors:[new bt({color:3492666,roughness:.82}),new bt({color:6044712,roughness:.82}),new bt({color:3819862,roughness:.82})],belfryDark:new bt({color:1381394,roughness:.95}),highlightLineMat:new o0({color:15052138,transparent:!0,opacity:.9}),...wg(),...Tg(),...Eg(),...Ag(),...Cg(),...Rg()}}function wg(){const i=xi(220194),t=512,e=we(t,t),n=we(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#904847",o.fillRect(0,0,t,t),s.fillStyle="#808080",s.fillRect(0,0,t,t);for(let _=0;_<65;_++){const T=i()*t,I=i()*t,U=36+i()*68,F=o.createRadialGradient(T,I,4,T,I,U),Y=i()>.45;F.addColorStop(0,Y?"rgba(164, 86, 80, 0.16)":"rgba(104, 48, 48, 0.18)"),F.addColorStop(1,"rgba(144, 72, 71, 0)"),o.fillStyle=F,o.fillRect(T-U,I-U,U*2,U*2)}for(let _=0;_<18e3;_++){const T=i()*t,I=i()*t,U=1.2+i()*3.1,F=i();F>.62?(o.fillStyle=`rgba(176, 98, 92, ${.22+i()*.25})`,s.fillStyle=`rgb(${200+Math.floor(i()*55)},${200+Math.floor(i()*55)},${200+Math.floor(i()*55)})`):F<.34?(o.fillStyle=`rgba(92, 42, 42, ${.25+i()*.28})`,s.fillStyle=`rgb(${40+Math.floor(i()*55)},${40+Math.floor(i()*55)},${40+Math.floor(i()*55)})`):(o.fillStyle=`rgba(146, 74, 72, ${.18+i()*.2})`,s.fillStyle=`rgb(${120+Math.floor(i()*45)},${120+Math.floor(i()*45)},${120+Math.floor(i()*45)})`),o.fillRect(T,I,U,U),s.fillRect(T,I,U,U)}const r=We(new ve(e),!0),a=We(new ve(n),!1),l=we(512,64),u=l.getContext("2d");u.fillStyle="#eee9dd",u.fillRect(0,0,512,64),u.fillStyle="#b9b09e",u.fillRect(0,0,512,5),u.fillRect(0,59,512,5);for(let _=16;_<512;_+=32)u.fillStyle="#6f645d",u.beginPath(),u.arc(_,32,6.5,0,Math.PI*2),u.fill(),u.fillStyle="#dfd8ca",u.beginPath(),u.arc(_,32,2.8,0,Math.PI*2),u.fill(),u.fillStyle="#7e736b",u.beginPath(),u.moveTo(_+16,22),u.lineTo(_+21,32),u.lineTo(_+16,42),u.lineTo(_+11,32),u.closePath(),u.fill();const d=We(new ve(l),!0);d.repeat.set(9,1);const h=we(256,64),c=h.getContext("2d");c.clearRect(0,0,256,64),c.fillStyle="#efeae0",c.fillRect(0,0,256,36),c.fillStyle="#cfc7b7",c.fillRect(0,32,256,5),c.fillStyle="#efeae0";for(let _=0;_<256;_+=16)c.fillRect(_+2,36,9,19);const f=We(new ve(h),!0);f.repeat.set(16,1);const g=we(512,384),x=we(512,384),m=g.getContext("2d"),p=x.getContext("2d");m.fillStyle="#6f472c",m.fillRect(0,0,512,384),p.fillStyle="#707070",p.fillRect(0,0,512,384);const y=32,M=512/y;for(let _=0;_<y;_++){const T=_*M,I=.88+i()*.24,U=Math.min(255,Math.round(126*I)),F=Math.min(255,Math.round(82*I)),Y=Math.min(255,Math.round(52*I));m.fillStyle=`rgb(${U},${F},${Y})`,m.fillRect(T+1,0,M-2.5,384),m.fillStyle="rgba(28, 16, 8, 0.55)",m.fillRect(T+M-2,0,2,384),p.fillStyle="#c8c8c8",p.fillRect(T+1,0,M-2.5,384),p.fillStyle="#242424",p.fillRect(T+M-2,0,2,384)}m.fillStyle="#26170d",m.fillRect(253,0,6,384);const v=m.createLinearGradient(0,310,0,384);v.addColorStop(0,"rgba(0,0,0,0)"),v.addColorStop(1,"rgba(20,14,10,0.38)"),m.fillStyle=v,m.fillRect(0,310,512,74),m.fillStyle="#737679";for(const _ of[76,300])m.fillRect(0,_,130,12),m.fillRect(382,_,130,12),m.fillStyle="#404244",m.fillRect(0,_+10,130,3),m.fillRect(382,_+10,130,3),m.fillStyle="#737679";const C=new ve(g);C.colorSpace=Je,C.anisotropy=8;const b=new ve(x),E=we(256,160),P=E.getContext("2d");P.clearRect(0,0,256,160),P.fillStyle="#9b9a94",P.beginPath(),P.moveTo(18,160),P.lineTo(14,108),P.quadraticCurveTo(40,74,82,82),P.quadraticCurveTo(118,52,162,66),P.quadraticCurveTo(212,58,224,106),P.quadraticCurveTo(240,132,236,160),P.closePath(),P.fill();for(let _=0;_<900;_++){const T=20+i()*210,I=65+i()*94;P.fillStyle=i()>.5?"rgba(215,212,202,0.12)":"rgba(65,64,60,0.16)",P.fillRect(T,I,2.5,2.5)}const w=new ve(E);return w.colorSpace=Je,{c01Stucco:{map:r,bumpMap:a},c01FriezeMat:new bt({map:d,roughness:.88,metalness:0}),c01DentilMat:new bt({map:f,transparent:!0,alphaTest:.25,roughness:.85,metalness:0}),c01CreamPlaster:new bt({color:15525852,roughness:.85,metalness:.01}),c01WarmWood:new bt({color:8080170,roughness:.72,metalness:.04}),c01BlueTrim:new bt({color:2506598,roughness:.8,metalness:.05}),c01GarageGateMat:new bt({map:C,bumpMap:b,bumpScale:.06,roughness:.78,metalness:.06}),c01WeatheredPatchMat:new bt({map:w,transparent:!0,depthWrite:!1,roughness:.96,metalness:0}),c01PlaqueMat:bg()}}function bg(){const i=we(128,84),t=i.getContext("2d");t.fillStyle="#f2ead8",t.fillRect(0,0,128,84),t.strokeStyle="#3d5875",t.lineWidth=6,t.strokeRect(5,5,118,74),t.fillStyle="#2d455e",t.font="bold 28px Georgia, serif",t.textAlign="center",t.fillText("Nº 22",64,52);const e=new ve(i);return e.colorSpace=Je,new bt({map:e,roughness:.55,metalness:.05})}function Tg(){const i=xi(2101894),t=512,e=we(t,t),n=we(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#aba69a",o.fillRect(0,0,t,t),s.fillStyle="#3c3c3c",s.fillRect(0,0,t,t);const r=[[140,144,148],[154,152,144],[168,159,142],[176,158,128],[130,134,138],[162,160,152]];let a=0;for(;a<t;){const V=18+Math.floor(i()*19),B=2.6+i()*1.4;let X=-i()*44;for(;X<t+44;){const ct=22+i()*54,$=(i()-.5)*4.5,st=(i()-.5)*2.5,Q=r[Math.floor(i()*r.length)],rt=.88+i()*.22,yt=Math.min(255,Math.max(0,Math.round(Q[0]*rt))),At=Math.min(255,Math.max(0,Math.round(Q[1]*rt))),wt=Math.min(255,Math.max(0,Math.round(Q[2]*rt))),Ut=Math.round(148+i()*92),ut=K=>{const D=X+K+B*.5,dt=a+st+B*.5,et=Math.max(10,ct-B),mt=Math.max(10,V-B+$),Tt=2.5+i()*3.5;o.beginPath(),o.roundRect(D,dt,et,mt,Tt),o.fillStyle=`rgb(${yt},${At},${wt})`,o.fill();const Ht=o.createLinearGradient(D,dt,D,dt+mt);Ht.addColorStop(0,"rgba(255,252,242,0.14)"),Ht.addColorStop(.68,"rgba(0,0,0,0)"),Ht.addColorStop(1,"rgba(22,22,20,0.24)"),o.fillStyle=Ht,o.fill(),s.beginPath(),s.roundRect(D,dt,et,mt,Tt),s.fillStyle=`rgb(${Ut},${Ut},${Ut})`,s.fill()};ut(0),X<0&&ut(t),X+ct>t&&ut(-t),X+=ct}a+=V}for(let V=0;V<4200;V++){const B=i()*t,X=i()*t,ct=.04+i()*.07;o.fillStyle=i()>.5?`rgba(255,250,238,${ct})`:`rgba(26,26,24,${ct})`,o.fillRect(B,X,1.6,1.6)}const l=We(new ve(e),!0),u=We(new ve(n),!1),d=we(512,512),h=we(512,512),c=d.getContext("2d"),f=h.getContext("2d");c.fillStyle="#363f47",c.fillRect(0,0,512,512),f.fillStyle="#404040",f.fillRect(0,0,512,512);const g=20,x=14,m=512/g,p=512/x;for(let V=0;V<x;V++)for(let B=0;B<g;B++){const X=B*m,ct=V*p,$=.88+i()*.24,st=Math.round(62*$),Q=Math.round(72*$),rt=Math.round(80*$),yt=c.createLinearGradient(X,ct,X+m,ct);yt.addColorStop(0,`rgb(${st-14},${Q-15},${rt-16})`),yt.addColorStop(.5,`rgb(${st+12},${Q+14},${rt+16})`),yt.addColorStop(1,`rgb(${st-16},${Q-17},${rt-18})`),c.fillStyle=yt,c.fillRect(X,ct,m,p-1.5),c.fillStyle="rgba(12,16,20,0.48)",c.fillRect(X,ct+p-3,m,3);const At=f.createLinearGradient(X,ct,X+m,ct);At.addColorStop(0,"#363636"),At.addColorStop(.5,"#e8e8e8"),At.addColorStop(1,"#363636"),f.fillStyle=At,f.fillRect(X,ct,m,p-2)}const y=We(new ve(d),!0),M=We(new ve(h),!1),v=we(256,256),C=we(256,256),b=v.getContext("2d"),E=C.getContext("2d");b.fillStyle="#703d24",b.fillRect(0,0,256,256),E.fillStyle="#404040",E.fillRect(0,0,256,256);const P=28,w=256/P;for(let V=0;V<P;V++){const B=V*w,X=.9+i()*.2;b.fillStyle=`rgb(${Math.round(145*X)},${Math.round(82*X)},${Math.round(52*X)})`,b.fillRect(0,B+1,256,w-2.2),b.fillStyle="rgba(32,14,8,0.55)",b.fillRect(0,B+w-1.8,256,1.8),E.fillStyle="#d4d4d4",E.fillRect(0,B+1,256,w-2.2)}const _=new ve(v);_.colorSpace=Je;const T=new ve(C),I=we(256,128),U=I.getContext("2d");U.fillStyle="#788e71",U.fillRect(0,0,256,128);for(let V=0;V<20;V++){const B=V*6.4,X=.92+i()*.16;U.fillStyle=`rgb(${Math.round(142*X)},${Math.round(166*X)},${Math.round(134*X)})`,U.fillRect(0,B+.8,256,4.4),U.fillStyle="rgba(42,56,38,0.45)",U.fillRect(0,B+5.2,256,1.2)}U.fillStyle="#5c6b56",U.fillRect(52,0,5,128),U.fillRect(199,0,5,128);const F=new ve(I);F.colorSpace=Je;const Y=we(256,256),H=Y.getContext("2d");H.fillStyle="#c97324",H.fillRect(0,0,256,256);const N=12,G=256/N;for(let V=0;V<N;V++){const B=.9+i()*.2;H.fillStyle=`rgb(${Math.min(255,Math.round(201*B))},${Math.min(255,Math.round(115*B))},${Math.min(255,Math.round(36*B))})`,H.fillRect(V*G+1,0,G-2.2,256),H.fillStyle="rgba(72, 34, 10, 0.42)",H.fillRect(V*G+G-2.2,0,2.2,256)}const q=new ve(Y);return q.colorSpace=Je,{c14Stone:{map:l,bumpMap:u},c14DarkRoof:{map:y,bumpMap:M},c14CutStone:new bt({color:11249046,roughness:.87,metalness:.02}),c14WarmSlats:new bt({map:_,bumpMap:T,bumpScale:.05,roughness:.78,metalness:.02}),c14SageBlind:new bt({map:F,roughness:.84,metalness:0}),c14SteelFlue:new bt({color:14476266,metalness:.85,roughness:.22}),c14BlueBeam:new bt({color:6782144,roughness:.72,metalness:.04}),c14BlueUnderside:new bt({color:9017796,roughness:.86,metalness:.01}),c14HoneyWood:new bt({map:q,roughness:.68,metalness:.04}),c14TimberLintel:new bt({color:8147762,roughness:.86,metalness:.02}),c14SkylightGlass:new bt({color:7308700,roughness:.16,metalness:.55}),c14CypressGreen:new bt({color:3496232,roughness:.88,metalness:0}),c14FlowerMix:new bt({color:13383730,roughness:.82,metalness:0}),c14FlowerViolet:new bt({color:9063308,roughness:.82,metalness:0}),c14DoghouseBlue:new bt({color:2779573,roughness:.7,metalness:.04})}}function Eg(){const i=xi(1101894),t=512,e=we(t,t),n=we(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#dec18d",o.fillRect(0,0,t,t),s.fillStyle="#808080",s.fillRect(0,0,t,t);for(let H=0;H<60;H++){const N=i()*t,G=i()*t,q=42+i()*78,V=o.createRadialGradient(N,G,4,N,G,q),B=i()>.45;V.addColorStop(0,B?"rgba(232, 208, 162, 0.14)":"rgba(196, 162, 110, 0.14)"),V.addColorStop(1,"rgba(222, 193, 141, 0)"),o.fillStyle=V,o.fillRect(N-q,G-q,q*2,q*2)}for(let H=0;H<6e3;H++){const N=i()*t,G=i()*t,q=1+i()*1.8,V=.04+i()*.07;o.fillStyle=i()>.5?`rgba(244, 228, 192, ${V})`:`rgba(176, 144, 96, ${V})`,o.fillRect(N,G,q,q);const B=i()>.5?138+Math.floor(i()*24):108+Math.floor(i()*20);s.fillStyle=`rgb(${B},${B},${B})`,s.fillRect(N,G,q,q)}const r=We(new ve(e),!0),a=We(new ve(n),!1),l=512,u=we(l,l),d=we(l,l),h=u.getContext("2d"),c=d.getContext("2d");h.fillStyle="#9f8f74",h.fillRect(0,0,l,l),c.fillStyle="#3c3c3c",c.fillRect(0,0,l,l);const f=[[176,151,112],[194,168,125],[160,138,104],[184,158,116],[145,126,97],[202,179,138]];let g=0;for(;g<l;){const H=17+Math.floor(i()*19),N=2.4+i()*1.4;let G=-i()*44;for(;G<l+44;){const q=20+i()*52,V=(i()-.5)*4.2,B=(i()-.5)*2.4,X=f[Math.floor(i()*f.length)],ct=.88+i()*.22,$=Math.min(255,Math.max(0,Math.round(X[0]*ct))),st=Math.min(255,Math.max(0,Math.round(X[1]*ct))),Q=Math.min(255,Math.max(0,Math.round(X[2]*ct))),rt=Math.round(145+i()*95),yt=At=>{const wt=G+At+N*.5,Ut=g+B+N*.5,ut=Math.max(10,q-N),K=Math.max(10,H-N+V),D=2.2+i()*3.2;h.beginPath(),h.roundRect(wt,Ut,ut,K,D),h.fillStyle=`rgb(${$},${st},${Q})`,h.fill();const dt=h.createLinearGradient(wt,Ut,wt,Ut+K);dt.addColorStop(0,"rgba(255,248,228,0.16)"),dt.addColorStop(.68,"rgba(0,0,0,0)"),dt.addColorStop(1,"rgba(38,28,16,0.24)"),h.fillStyle=dt,h.fill(),c.beginPath(),c.roundRect(wt,Ut,ut,K,D),c.fillStyle=`rgb(${rt},${rt},${rt})`,c.fill()};yt(0),G<0&&yt(l),G+q>l&&yt(-l),G+=q}g+=H}for(let H=0;H<4200;H++){const N=i()*l,G=i()*l,q=.04+i()*.07;h.fillStyle=i()>.5?`rgba(255,248,228,${q})`:`rgba(42,32,18,${q})`,h.fillRect(N,G,1.6,1.6)}const x=We(new ve(u),!0),m=We(new ve(d),!1),p=we(512,64),y=p.getContext("2d");y.fillStyle="#f1eee6",y.fillRect(0,0,512,64),y.fillStyle="#cbc5b8",y.fillRect(0,0,512,5),y.fillRect(0,59,512,5);for(let H=0;H<512;H+=32)y.fillStyle="#d5cfc2",y.beginPath(),y.moveTo(H+16,14),y.lineTo(H+28,32),y.lineTo(H+16,50),y.lineTo(H+4,32),y.closePath(),y.fill(),y.fillStyle="#f1eee6",y.beginPath(),y.arc(H+16,32,5,0,Math.PI*2),y.fill();const M=We(new ve(p),!0);M.repeat.set(10,1);const v=we(256,64),C=v.getContext("2d");C.clearRect(0,0,256,64),C.fillStyle="#f1eee6",C.fillRect(0,0,256,30),C.fillStyle="#cbc5b8",C.fillRect(0,26,256,4);for(let H=0;H<256;H+=14)C.fillStyle="#f1eee6",C.fillRect(H+2,30,8,24),C.fillStyle="#b9b2a4",C.fillRect(H+2,52,8,4);const b=We(new ve(v),!0);b.repeat.set(20,1);const E=we(512,384),P=E.getContext("2d"),w=P.createLinearGradient(0,0,0,384);w.addColorStop(0,"#475662"),w.addColorStop(.28,"#627380"),w.addColorStop(.65,"#8495a1"),w.addColorStop(1,"#7a8b96"),P.fillStyle=w,P.fillRect(0,0,512,384);const _=P.createLinearGradient(0,0,88,0);_.addColorStop(0,"#8c9da9"),_.addColorStop(1,"rgba(71, 86, 98, 0)"),P.fillStyle=_,P.fillRect(0,0,88,384);const T=P.createLinearGradient(512,0,424,0);T.addColorStop(0,"#8c9da9"),T.addColorStop(1,"rgba(71, 86, 98, 0)"),P.fillStyle=T,P.fillRect(424,0,88,384),P.fillStyle="rgba(22, 30, 36, 0.35)",P.fillRect(72,118,368,266);for(const H of[104,294]){P.fillStyle="#2a1d15",P.fillRect(H,128,114,256),P.fillStyle="#172028",P.fillRect(H+12,146,41,148),P.fillRect(H+61,146,41,148);const N=P.createLinearGradient(H+12,146,H+53,294);N.addColorStop(0,"rgba(160,185,205,0.16)"),N.addColorStop(.5,"rgba(255,255,255,0.03)"),N.addColorStop(1,"rgba(10,16,22,0)"),P.fillStyle=N,P.fillRect(H+12,146,41,148),P.fillRect(H+61,146,41,148),P.fillStyle="#2a1d15",P.fillRect(H+12,222,90,6),P.fillStyle="#221710",P.fillRect(H+14,308,86,62)}P.fillStyle="#53626d",P.fillRect(218,118,76,266);const I=new ve(E);I.colorSpace=Je,I.anisotropy=8;const U=we(128,64),F=U.getContext("2d");F.fillStyle="#e2d7c2",F.fillRect(0,0,128,64),F.strokeStyle="#9c9282",F.lineWidth=4,F.strokeRect(3,3,122,58),F.fillStyle="#2c241d",F.font="bold 38px Georgia, serif",F.textAlign="center",F.textBaseline="middle",F.fillText("11A",64,34);const Y=new ve(U);return Y.colorSpace=Je,{c12OchrePlaster:{map:r,bumpMap:a},c12WarmStone:{map:x,bumpMap:m},c12WhiteTrim:new bt({color:15855334,roughness:.84,metalness:.01}),c12QuoinRed:new bt({color:11025192,roughness:.86,metalness:.01}),c12RevealBlueGrey:new bt({color:9281194,roughness:.88,metalness:.01}),c12ImpostaMat:new bt({map:M,roughness:.84,metalness:.01}),c12DentilMat:new bt({map:b,transparent:!0,alphaTest:.25,roughness:.84,metalness:0}),c12LoggiaVaultMat:new bt({map:I,roughness:.78,metalness:.04}),c12Plaque11A:new bt({map:Y,roughness:.65,metalness:.02}),c12GutterMetal:new bt({color:11975614,roughness:.42,metalness:.55}),c12DarkTimber:new bt({color:4927519,roughness:.82,metalness:.03}),c12DoorStone:new bt({color:11314326,roughness:.88,metalness:.02})}}function Ag(){const i=xi(401894),t=512,e=we(t,t),n=we(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#f1ede1",o.fillRect(0,0,t,t),s.fillStyle="#808080",s.fillRect(0,0,t,t);for(let F=0;F<55;F++){const Y=i()*t,H=i()*t,N=44+i()*82,G=o.createRadialGradient(Y,H,4,Y,H,N),q=i()>.45;G.addColorStop(0,q?"rgba(255, 252, 244, 0.16)":"rgba(220, 213, 198, 0.16)"),G.addColorStop(1,"rgba(241, 237, 225, 0)"),o.fillStyle=G,o.fillRect(Y-N,H-N,N*2,N*2)}for(let F=0;F<4500;F++){const Y=i()*t,H=i()*t,N=1+i()*1.6,G=.03+i()*.05;o.fillStyle=i()>.5?`rgba(255,253,248,${G})`:`rgba(196,188,172,${G})`,o.fillRect(Y,H,N,N);const q=i()>.5?136+Math.floor(i()*18):112+Math.floor(i()*16);s.fillStyle=`rgb(${q},${q},${q})`,s.fillRect(Y,H,N,N)}const r=We(new ve(e),!0),a=We(new ve(n),!1),l=we(t,t),u=we(t,t),d=l.getContext("2d"),h=u.getContext("2d");d.fillStyle="#b77c69",d.fillRect(0,0,t,t),h.fillStyle="#808080",h.fillRect(0,0,t,t);for(let F=0;F<70;F++){const Y=i()*t,H=i()*t,N=32+i()*64,G=d.createRadialGradient(Y,H,4,Y,H,N),q=i()>.45;G.addColorStop(0,q?"rgba(202, 146, 126, 0.2)":"rgba(150, 96, 80, 0.2)"),G.addColorStop(1,"rgba(183, 124, 105, 0)"),d.fillStyle=G,d.fillRect(Y-N,H-N,N*2,N*2)}for(let F=0;F<14e3;F++){const Y=i()*t,H=i()*t,N=1.2+i()*2.8,G=i();G>.62?(d.fillStyle=`rgba(216, 166, 146, ${.18+i()*.22})`,h.fillStyle=`rgb(${195+Math.floor(i()*50)},${195+Math.floor(i()*50)},${195+Math.floor(i()*50)})`):G<.35?(d.fillStyle=`rgba(128, 78, 66, ${.2+i()*.22})`,h.fillStyle=`rgb(${48+Math.floor(i()*48)},${48+Math.floor(i()*48)},${48+Math.floor(i()*48)})`):(d.fillStyle=`rgba(176, 118, 100, ${.16+i()*.16})`,h.fillStyle=`rgb(${120+Math.floor(i()*35)},${120+Math.floor(i()*35)},${120+Math.floor(i()*35)})`),d.fillRect(Y,H,N,N),h.fillRect(Y,H,N,N)}const c=We(new ve(l),!0),f=We(new ve(u),!1),g=we(256,256),x=g.getContext("2d");x.fillStyle="#8b684d",x.fillRect(0,0,256,256);const m=26,p=256/m;for(let F=0;F<m;F++){const Y=F*p,H=.92+i()*.16;x.fillStyle=`rgb(${Math.round(150*H)},${Math.round(115*H)},${Math.round(88*H)})`,x.fillRect(0,Y+1,256,p-2.2),x.fillStyle="rgba(42, 26, 16, 0.45)",x.fillRect(0,Y+p-1.6,256,1.6)}const y=new ve(g);y.colorSpace=Je;const M=we(256,384),v=M.getContext("2d");v.fillStyle="#cfc8bc",v.fillRect(0,0,256,384);const C=8,b=256/C;for(let F=0;F<C;F++){const Y=.95+i()*.1;v.fillStyle=`rgb(${Math.round(207*Y)},${Math.round(200*Y)},${Math.round(188*Y)})`,v.fillRect(F*b+1,0,b-2,384),v.fillStyle="rgba(85, 78, 68, 0.35)",v.fillRect(F*b+b-2,0,2,384)}v.fillStyle="rgba(55, 48, 40, 0.55)",v.fillRect(126,0,4,384),v.fillStyle="#33302d",v.fillRect(108,188,10,32),v.fillRect(138,188,10,32);const E=new ve(M);E.colorSpace=Je;const P=we(256,128),w=P.getContext("2d");w.fillStyle="#efe6d4",w.fillRect(0,0,256,128),w.strokeStyle="#8a5f42",w.lineWidth=10,w.strokeRect(5,5,246,118),w.strokeStyle="#b98f6d",w.lineWidth=3,w.strokeRect(14,14,228,100),w.fillStyle="#5b3a24",w.font="italic bold 36px Georgia, serif",w.textAlign="center",w.textBaseline="middle",w.fillText("Casa",128,46),w.font="italic bold 42px Georgia, serif",w.fillText("Tomás",128,86);const _=new ve(P);_.colorSpace=Je;const T=we(96,64),I=T.getContext("2d");I.fillStyle="#2d2a26",I.fillRect(0,0,96,64),I.strokeStyle="#dfd8ca",I.lineWidth=4,I.strokeRect(4,4,88,56),I.fillStyle="#f5f0e6",I.font="bold 40px Georgia, serif",I.textAlign="center",I.textBaseline="middle",I.fillText("4",48,34);const U=new ve(T);return U.colorSpace=Je,{c15IvoryStucco:{map:r,bumpMap:a},c15SalmonPlinth:{map:c,bumpMap:f},c15EaveSoffit:new bt({color:11893592,roughness:.86,metalness:.01}),c15CorbelWood:new bt({color:6964784,roughness:.84,metalness:.02}),c15ColumnWhite:new bt({color:16052712,roughness:.68,metalness:.02}),c15PorchConcrete:new bt({color:11512220,roughness:.92,metalness:.02}),c15LightWood:new bt({color:10187855,roughness:.78,metalness:.02}),c15RolledBlind:new bt({map:y,roughness:.82,metalness:.02}),c15PaleDoor:new bt({map:E,roughness:.76,metalness:.02}),c15NamePlaque:new bt({map:_,roughness:.52,metalness:.04}),c15NumberPlaque:new bt({map:U,roughness:.6,metalness:.08}),c15Foliage:new bt({color:4548918,roughness:.88,metalness:0}),c15PotClay:new bt({color:11556924,roughness:.85,metalness:.01})}}function Cg(){const i=xi(701894),t=512,e=we(t,t),n=we(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#8f887b",o.fillRect(0,0,t,t),s.fillStyle="#3c3c3c",s.fillRect(0,0,t,t);const r=[[148,144,132],[162,155,138],[134,132,124],[170,158,136],[122,120,114],[156,152,140]];let a=0;for(;a<t;){const D=18+Math.floor(i()*18),dt=2.5+i()*1.4;let et=-i()*42;for(;et<t+42;){const mt=22+i()*50,Tt=(i()-.5)*4,Ht=(i()-.5)*2.2,Nt=r[Math.floor(i()*r.length)],L=.88+i()*.22,R=Math.min(255,Math.max(0,Math.round(Nt[0]*L))),tt=Math.min(255,Math.max(0,Math.round(Nt[1]*L))),pt=Math.min(255,Math.max(0,Math.round(Nt[2]*L))),_t=Math.round(145+i()*92),ft=Yt=>{const Ot=et+Yt+dt*.5,zt=a+Ht+dt*.5,ne=Math.max(10,mt-dt),Et=Math.max(10,D-dt+Tt),kt=2.5+i()*3.2;o.beginPath(),o.roundRect(Ot,zt,ne,Et,kt),o.fillStyle=`rgb(${R},${tt},${pt})`,o.fill();const Kt=o.createLinearGradient(Ot,zt,Ot,zt+Et);Kt.addColorStop(0,"rgba(255,252,240,0.14)"),Kt.addColorStop(.68,"rgba(0,0,0,0)"),Kt.addColorStop(1,"rgba(22,22,18,0.24)"),o.fillStyle=Kt,o.fill(),s.beginPath(),s.roundRect(Ot,zt,ne,Et,kt),s.fillStyle=`rgb(${_t},${_t},${_t})`,s.fill()};ft(0),et<0&&ft(t),et+mt>t&&ft(-t),et+=mt}a+=D}for(let D=0;D<4e3;D++){const dt=i()*t,et=i()*t,mt=.04+i()*.07;o.fillStyle=i()>.5?`rgba(255,250,238,${mt})`:`rgba(26,24,20,${mt})`,o.fillRect(dt,et,1.6,1.6)}const l=We(new ve(e),!0),u=We(new ve(n),!1),d=we(512,512),h=we(512,512),c=d.getContext("2d"),f=h.getContext("2d");c.fillStyle="#5e6a73",c.fillRect(0,0,512,512),f.fillStyle="#808080",f.fillRect(0,0,512,512);for(let D=0;D<60;D++){const dt=i()*512,et=i()*512,mt=36+i()*72,Tt=c.createRadialGradient(dt,et,4,dt,et,mt);Tt.addColorStop(0,i()>.5?"rgba(116, 130, 140, 0.16)":"rgba(66, 76, 84, 0.18)"),Tt.addColorStop(1,"rgba(94, 106, 115, 0)"),c.fillStyle=Tt,c.fillRect(dt-mt,et-mt,mt*2,mt*2)}for(let D=0;D<8e3;D++){const dt=i()*512,et=i()*512,mt=1+i()*2.2;c.fillStyle=i()>.5?"rgba(155,168,176,0.06)":"rgba(42,48,54,0.08)",c.fillRect(dt,et,mt,mt);const Tt=i()>.5?145:108;f.fillStyle=`rgb(${Tt},${Tt},${Tt})`,f.fillRect(dt,et,mt,mt)}const g=We(new ve(d),!0),x=We(new ve(h),!1),m=we(512,512),p=we(512,512),y=m.getContext("2d"),M=p.getContext("2d");y.fillStyle="#d79944",y.fillRect(0,0,512,512),M.fillStyle="#808080",M.fillRect(0,0,512,512);for(let D=0;D<65;D++){const dt=i()*512,et=i()*512,mt=40+i()*80,Tt=y.createRadialGradient(dt,et,4,dt,et,mt);Tt.addColorStop(0,i()>.45?"rgba(232, 174, 88, 0.18)":"rgba(182, 122, 46, 0.18)"),Tt.addColorStop(1,"rgba(215, 153, 68, 0)"),y.fillStyle=Tt,y.fillRect(dt-mt,et-mt,mt*2,mt*2)}for(let D=0;D<6e3;D++){const dt=i()*512,et=i()*512;y.fillStyle=i()>.5?"rgba(248, 214, 150, 0.06)":"rgba(148, 96, 30, 0.07)",y.fillRect(dt,et,1.6,1.6);const mt=i()>.5?140:112;M.fillStyle=`rgb(${mt},${mt},${mt})`,M.fillRect(dt,et,1.6,1.6)}const v=We(new ve(m),!0),C=We(new ve(p),!1),b=we(512,512),E=we(512,512),P=b.getContext("2d"),w=E.getContext("2d");P.fillStyle="#9e8874",P.fillRect(0,0,512,512),w.fillStyle="#404040",w.fillRect(0,0,512,512);const _=22,T=12,I=512/_,U=512/T;for(let D=0;D<T;D++)for(let dt=0;dt<_;dt++){const et=dt*I,mt=D*U,Tt=.88+i()*.24,Ht=Math.min(255,Math.round(158*Tt)),Nt=Math.min(255,Math.round(136*Tt)),L=Math.min(255,Math.round(116*Tt)),R=P.createLinearGradient(et,mt,et+I,mt);R.addColorStop(0,`rgb(${Ht-28},${Nt-24},${L-22})`),R.addColorStop(.5,`rgb(${Math.min(255,Ht+18)},${Math.min(255,Nt+16)},${Math.min(255,L+14)})`),R.addColorStop(1,`rgb(${Ht-32},${Nt-28},${L-25})`),P.fillStyle=R,P.fillRect(et,mt,I,U-1.8),P.fillStyle="rgba(42,32,22,0.52)",P.fillRect(et,mt+U-3.2,I,3.2);const tt=w.createLinearGradient(et,mt,et+I,mt);tt.addColorStop(0,"#2e2e2e"),tt.addColorStop(.5,"#f0f0f0"),tt.addColorStop(1,"#2e2e2e"),w.fillStyle=tt,w.fillRect(et,mt,I,U-2.2)}const F=We(new ve(b),!0),Y=We(new ve(E),!1),H=we(256,64),N=H.getContext("2d");N.fillStyle="#33261e",N.fillRect(0,0,256,64),N.fillStyle="#8d4124",N.fillRect(8,8,240,48),N.strokeStyle="#c97848",N.lineWidth=3,N.strokeRect(14,14,228,36);const G=new ve(H);G.colorSpace=Je;const q=we(256,256),V=q.getContext("2d");V.fillStyle="#8b7b69",V.fillRect(0,0,256,256);const B=12,X=256/B;for(let D=0;D<B;D++){const dt=.85+i()*.28;V.fillStyle=`rgb(${Math.round(138*dt)},${Math.round(122*dt)},${Math.round(104*dt)})`,V.fillRect(D*X+1,0,X-2.2,256),V.fillStyle="rgba(38,30,22,0.58)",V.fillRect(D*X+X-2.2,0,2.2,256)}V.fillStyle="rgba(26,20,16,0.72)",V.fillRect(126,0,4,256),V.fillStyle="#6f6152",V.fillRect(0,48,256,16),V.fillRect(0,196,256,16);const ct=new ve(q);ct.colorSpace=Je;const $=we(512,512),st=we(512,512),Q=$.getContext("2d"),rt=st.getContext("2d");Q.clearRect(0,0,512,512),rt.fillStyle="#404040",rt.fillRect(0,0,512,512);const yt=["#1f3d16","#2d5420","#3f7029","#568c32","#6fa33d"];for(let D=0;D<2400;D++){const dt=i(),et=i(),mt=(dt-.52)/(.48-(1-et)*.14+Math.sin(et*9)*.05),Tt=et<.08+Math.sin(dt*14)*.04;if(Math.abs(mt)>1&&i()>.15||Tt&&i()>.25||dt<.24&&et<.35&&i()>.35)continue;const Ht=dt*512,Nt=et*512,L=7+i()*14,R=yt[Math.floor(i()*yt.length)];Q.save(),Q.translate(Ht,Nt),Q.rotate(i()*Math.PI*2),Q.fillStyle=R,Q.beginPath(),Q.moveTo(0,-L),Q.bezierCurveTo(L*.9,-L*.4,L*.85,L*.7,0,L*.9),Q.bezierCurveTo(-L*.85,L*.7,-L*.9,-L*.4,0,-L),Q.fill(),Q.restore();const tt=135+Math.floor(i()*110);rt.fillStyle=`rgb(${tt},${tt},${tt})`,rt.beginPath(),rt.arc(Ht,Nt,L*.7,0,Math.PI*2),rt.fill()}const At=new ve($);At.colorSpace=Je,At.anisotropy=8;const wt=new ve(st),Ut=we(256,144),ut=Ut.getContext("2d");ut.fillStyle="#8b5d3b",ut.fillRect(0,0,256,144),ut.strokeStyle="#52341e",ut.lineWidth=10,ut.strokeRect(5,5,246,134),ut.strokeStyle="#c89e72",ut.lineWidth=3,ut.strokeRect(16,16,224,112),ut.fillStyle="#efe4ce",ut.font="italic bold 30px Georgia, serif",ut.textAlign="center",ut.textBaseline="middle",ut.fillText("Casa Rural",128,54),ut.font="bold 26px Georgia, serif",ut.fillText("C/ Única, 7",128,96);const K=new ve(Ut);return K.colorSpace=Je,{c02Stone:{map:l,bumpMap:u},c02SlatePlaster:{map:g,bumpMap:x},c02EastOchre:{map:v,bumpMap:C},c02TileRoof:{map:F,bumpMap:Y},c02GalleryCream:new bt({color:15591386,roughness:.88,metalness:.01}),c02SpandrelPlaque:new bt({map:G,roughness:.72,metalness:.04}),c02BarnDoor:new bt({map:ct,roughness:.9,metalness:.01}),c02IvyMat:new bt({map:At,bumpMap:wt,bumpScale:.08,alphaTest:.25,transparent:!1,side:en,roughness:.86,metalness:0}),c02IvyClusterMat:new bt({color:3894055,roughness:.88,metalness:0}),c02IvyBrightMat:new bt({color:5474353,roughness:.86,metalness:0}),c02TrumpetRedMat:new bt({color:13912100,roughness:.78,metalness:0}),c02GeraniumRedMat:new bt({color:13118251,roughness:.8,metalness:0}),c02VineWoodMat:new bt({color:5259314,roughness:.92,metalness:0}),c02WelcomeSign:new bt({map:K,roughness:.76,metalness:.02}),c02DarkWood:new bt({color:4139292,roughness:.78,metalness:.04})}}function Rg(){const i=xi(130016),t=$s(1301,{mortar:"#c8c1b4",stones:[[224,216,202],[214,204,186],[202,193,176],[232,226,212],[184,176,162]]},{rows:20,gap:2.8,ashlar:!1}),e=512,n=we(e,e),o=we(e,e),s=n.getContext("2d"),r=o.getContext("2d");s.fillStyle="#ded7c8",s.fillRect(0,0,e,e),r.fillStyle="#808080",r.fillRect(0,0,e,e);for(let _=0;_<65;_++){const T=i()*e,I=i()*e,U=40+i()*95,F=i()>.45,Y=s.createRadialGradient(T,I,4,T,I,U);Y.addColorStop(0,F?"rgba(244,238,226,0.11)":"rgba(150,140,122,0.10)"),Y.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=Y,s.fillRect(T-U,I-U,U*2,U*2)}for(let _=0;_<2400;_++){const T=i()*e,I=i()*e,U=.03+i()*.05;s.fillStyle=i()>.5?`rgba(255,250,240,${U})`:`rgba(110,102,88,${U})`,s.fillRect(T,I,2,2);const F=Math.round(118+i()*20);r.fillStyle=`rgb(${F},${F},${F})`,r.fillRect(T,I,2,2)}const a={map:We(new ve(n),!0),bumpMap:We(new ve(o),!1)},l=$s(1304,{mortar:"#6b665d",stones:[[166,160,149],[152,146,135],[180,173,161],[138,132,122]]},{rows:10,gap:3,ashlar:!0}),u=we(e,e),d=we(e,e),h=u.getContext("2d"),c=d.getContext("2d");h.fillStyle="#9c9890",h.fillRect(0,0,e,e),c.fillStyle="#808080",c.fillRect(0,0,e,e);for(let _=0;_<80;_++){const T=i()*e,I=i()*e,U=35+i()*90,F=h.createRadialGradient(T,I,4,T,I,U),Y=i()>.5?"rgba(122,118,108,0.16)":i()>.4?"rgba(182,178,168,0.13)":"rgba(104,108,82,0.11)";F.addColorStop(0,Y),F.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=F,h.fillRect(T-U,I-U,U*2,U*2)}for(let _=0;_<48;_++){const T=i()*e,I=2+i()*8,U=120+i()*340,F=i()*(e-U*.4),Y=h.createLinearGradient(T,F,T,F+U);Y.addColorStop(0,"rgba(72,68,62,0.14)"),Y.addColorStop(.65,"rgba(72,68,62,0.06)"),Y.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=Y,h.fillRect(T,F,I,U)}for(let _=0;_<2800;_++){const T=i()*e,I=i()*e,U=.04+i()*.06;h.fillStyle=i()>.5?`rgba(220,216,206,${U})`:`rgba(60,58,52,${U})`,h.fillRect(T,I,2,2);const F=Math.round(110+i()*40);c.fillStyle=`rgb(${F},${F},${F})`,c.fillRect(T,I,2,2)}const f={map:We(new ve(u),!0),bumpMap:We(new ve(d),!1)},g=we(e,e),x=we(e,e),m=g.getContext("2d"),p=x.getContext("2d");m.fillStyle="#4f463d",m.fillRect(0,0,e,e),p.fillStyle="#3c3c3c",p.fillRect(0,0,e,e);const y=16,M=12,v=e/y,C=e/M;for(let _=0;_<M;_++)for(let T=0;T<y;T++){const I=T*v,U=_*C,F=i(),Y=Math.round(114+F*34),H=Math.round(92+F*26),N=Math.round(78+F*22),G=m.createLinearGradient(I,U,I+v,U);G.addColorStop(0,`rgb(${Y-24},${H-20},${N-16})`),G.addColorStop(.45,`rgb(${Y+10},${H+8},${N+6})`),G.addColorStop(1,`rgb(${Y-26},${H-22},${N-18})`),m.fillStyle=G,m.fillRect(I,U,v-1,C-2),i()>.82&&(m.fillStyle=`rgba(116, 118, 76, ${.14+i()*.16})`,m.fillRect(I+2,U+2,v*.55,C*.55)),m.fillStyle="rgba(20,16,14,0.42)",m.fillRect(I,U+C-3,v,3);const q=p.createLinearGradient(I,U,I+v,U);q.addColorStop(0,"#505050"),q.addColorStop(.5,"#d8d8d8"),q.addColorStop(1,"#484848"),p.fillStyle=q,p.fillRect(I,U,v,C-2)}const b={map:We(new ve(g),!0),bumpMap:We(new ve(x),!1)},E=we(256,256),P=E.getContext("2d");P.fillStyle="#9a6f50",P.fillRect(0,0,256,256);for(let _=0;_<256;_+=8){const T=.92+i()*.14;P.fillStyle=`rgb(${Math.round(154*T)},${Math.round(111*T)},${Math.round(80*T)})`,P.fillRect(0,_,256,6),P.fillStyle="rgba(42, 26, 18, 0.52)",P.fillRect(0,_+6,256,2)}const w=We(new ve(E),!0);return{c13Limestone:t,c13SidePlaster:a,c13AshlarStair:l,c13BarnPlaster:f,c13WarmRoof:b,c13RolledShutter:new bt({map:w,roughness:.84,metalness:.02}),c13CutStone:new bt({color:14341318,roughness:.86,metalness:.02}),c13DormerPlaster:new bt({color:12745314,roughness:.88,metalness:.01}),c13WoodFrame:new bt({color:10250306,roughness:.78,metalness:.02}),c13EntranceDoor:new bt({color:9866880,roughness:.84,metalness:.03}),c13GreenShutter:new bt({color:8823662,roughness:.84,metalness:.02}),c13BarnWood:new bt({color:8217936,roughness:.9,metalness:.02}),c13PlinthGrey:new bt({color:10920344,roughness:.9,metalness:.02}),c13MeterBox:new bt({color:14210510,roughness:.75,metalness:.08})}}function Pg(i,t,e){const o=Math.max(256,Math.min(1024,Math.round(e/Math.max(t,1)*1024))),s=we(1024,o),r=s.getContext("2d");r.fillStyle="#5c554c",r.fillRect(0,0,1024,o);const a=i.naturalWidth/Math.max(i.naturalHeight,1),l=1024/o;let u=0,d=0,h=i.naturalWidth,c=i.naturalHeight;a>l?(h=i.naturalHeight*l,u=(i.naturalWidth-h)*.5):(c=i.naturalWidth/l,d=(i.naturalHeight-c)*.5),r.drawImage(i,u,d,h,c,0,0,1024,o);const f=r.createLinearGradient(0,o*.82,0,o);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(1,"rgba(0,0,0,0.22)"),r.fillStyle=f,r.fillRect(0,o*.82,1024,o*.18);const g=new ve(s);return g.colorSpace=Je,g.anisotropy=8,g.needsUpdate=!0,new bt({map:g,roughness:.88,metalness:.02})}function jn(i,t,e){const n=i.map.clone(),o=i.bumpMap.clone();return n.repeat.set(t,e),o.repeat.set(t,e),n.needsUpdate=!0,o.needsUpdate=!0,new bt({map:n,bumpMap:o,bumpScale:.09,roughness:.86,metalness:.04})}function Dg(i){const t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return new Uint16Array(e.buffer)}function xl(i){const t=Dg(i.data),e=new Float32Array(t.length),{minY:n,scale:o,cols:s,rows:r,originY:a}=i;for(let c=0;c<t.length;c++)e[c]=n+t[c]*o-a;const{minX:l,maxX:u,minZ:d,maxZ:h}=i.bboxLocal;return{cols:s,rows:r,minX:l,maxX:u,minZ:d,maxZ:h,width:u-l,depth:h-d,minY:i.minY,maxY:i.maxY,originY:a,heights:e,sample(c,f){const g=(c-l)/(u-l)*(s-1),x=(f-d)/(h-d)*(r-1),m=Math.max(0,Math.min(s-1.0001,g)),p=Math.max(0,Math.min(r-1.0001,x)),y=Math.floor(m),M=Math.floor(p),v=Math.min(s-1,y+1),C=Math.min(r-1,M+1),b=m-y,E=p-M,P=e[M*s+y],w=e[M*s+v],_=e[C*s+y],T=e[C*s+v],I=P+(w-P)*b,U=_+(T-_)*b;return I+(U-I)*E}}}function _l(i,t){return new Promise((e,n)=>{i.load(t,o=>{o.colorSpace=Je,o.anisotropy=8,e(o)},void 0,n)})}function vl(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}async function Ig(i,t){const[e,n]=await Promise.all([fetch("./data/elev_inner.json").then(b=>b.json()),fetch("./data/elev_outer.json").then(b=>b.json())]),o=xl(e),s=xl(n),r=new Pd,[a,l]=await Promise.all([_l(r,"./data/ortho_inner.jpg"),_l(r,"./data/ortho_outer.jpg")]),u=o.width*.5,d=o.depth*.5,h=Math.min(u,d)-35,c=Math.min(u,d);function f(b,E){const P=Math.max(Math.abs(b),Math.abs(E));if(P<=h)return o.sample(b,E);if(P>=c)return s.sample(b,E);const w=vl(h,c,P),_=o.sample(b,E),T=s.sample(b,E);return _+(T-_)*w}const g=new In(o.width,o.depth,o.cols-1,o.rows-1);g.rotateX(-Math.PI/2);const x=g.attributes.position;for(let b=0;b<x.count;b++){const E=x.getX(b),P=x.getZ(b);x.setY(b,f(E,P))}g.computeVertexNormals();const m=new bt({map:a,bumpMap:t.groundDetailBump,bumpScale:.08,roughness:.96,metalness:0}),p=new k(g,m);p.receiveShadow=!0,p.name="terrain_inner",i.add(p);const y=new In(s.width,s.depth,s.cols-1,s.rows-1);y.rotateX(-Math.PI/2);const M=y.attributes.position;for(let b=0;b<M.count;b++){const E=M.getX(b),P=M.getZ(b);let w=s.sample(E,P);const _=Math.max(Math.abs(E),Math.abs(P));if(_<c+20){const T=(1-vl(h-20,c+20,_))*4;w-=T}M.setY(b,w)}y.computeVertexNormals();const v=new bt({map:l,roughness:.98,metalness:0}),C=new k(y,v);return C.receiveShadow=!1,C.name="terrain_outer",i.add(C),{originY:e.originY,innerBounds:e.bboxLocal,outerBounds:n.bboxLocal,getElevation:f,innerMesh:p,outerMesh:C}}function S(i,t,e,n,o,s,r,a,l=!1,u=!0){const d=new k(new he(t,e,n),o);return d.position.set(s,r,a),d.castShadow=l,d.receiveShadow=u,i.add(d),d}function cn(i,t,e,n,o=3.5,s=!1){const[r,a]=i,[l,u]=t,d=Math.hypot(l-r,u-a),h=n-e,c=new $e,f=new Float32Array([r,e,a,r,n,a,l,n,u,r,e,a,l,n,u,l,e,u]),g=s?1:d/o,x=s?1:h/o,m=s?new Float32Array([1,0,1,1,0,1,1,0,0,1,0,0]):new Float32Array([0,0,0,x,g,x,0,0,g,x,g,0]);return c.setAttribute("position",new Ie(f,3)),c.setAttribute("uv",new Ie(m,2)),c.computeVertexNormals(),c}function Xn(i,t,e){let n="Norte";return Math.abs(i)>Math.abs(t)?n=i>0?"Este":"Oeste":n=t<0?"Norte":"Sur",`Cara ${n} · ${e.toFixed(1).replace(".",",")} m`}function ii(i,t,e){const n=e.exterior;i.push({buildingId:t,exterior:n,holes:e.holes||[],minX:Math.min(...n.map(o=>o[0])),maxX:Math.max(...n.map(o=>o[0])),minZ:Math.min(...n.map(o=>o[1])),maxZ:Math.max(...n.map(o=>o[1]))})}function gn(i,t,e,n,o){const s=Math.hypot(t[0]-i[0],t[1]-i[1]),r=Math.atan2(e,n);return{fYaw:r,flen:s,placeOnFacade:(u,d,h=0)=>{const c=t[0]+(i[0]-t[0])*u+e*h,f=t[1]+(i[1]-t[1])*u+n*h,g=new pe;return g.position.set(c,d,f),g.rotation.y=r,g},groundAtS:u=>{const d=t[0]+(i[0]-t[0])*u,h=t[1]+(i[1]-t[1])*u;return o(d,h)}}}function Ri(i,t,e,n,o,s,r,a,l=!1){const d=t.lenU*.5+.48,h=t.lenV*.5+.48,c=Math.min(3.5,Math.max(1.5,t.lenV*.5*n)),f=(rt,yt,At)=>[t.cx+rt*t.ux+yt*t.vx,At,t.cz+rt*t.uz+yt*t.vz],g=f(-d,0,e+c),x=f(+d,0,e+c),m=f(-d,-h,e-.14),p=f(+d,-h,e-.14),y=f(-d,+h,e-.14),M=f(+d,+h,e-.14),v=Math.hypot(h,c+.14),C=d*2/3.2,b=v/2.5,E=new $e,P=new Float32Array([...m,...p,...x,...m,...x,...g,...M,...y,...g,...M,...g,...x]),w=new Float32Array([0,0,C,0,C,b,0,0,C,b,0,b,0,0,C,0,C,b,0,0,C,b,0,b]);E.setAttribute("position",new Ie(P,3)),E.setAttribute("uv",new Ie(w,2)),E.computeVertexNormals();const _=o.clone();_.side=en;const T=new k(E,_);T.castShadow=!0,T.receiveShadow=!0,i.add(T);const I=new ie(.12,.12,d*2+.1,6);I.rotateZ(Math.PI/2);const U=new k(I,r.darkTimber);U.position.set(t.cx,e+c+.05,t.cz),U.rotation.y=Math.atan2(-t.uz,t.ux),i.add(U);const F=t.lenU*.5-.03,Y=t.lenV*.5,H=f(-F,-Y,e),N=f(-F,+Y,e),G=f(-F,0,e+c),q=f(+F,+Y,e),V=f(+F,-Y,e),B=f(+F,0,e+c),X=new $e,ct=new Float32Array([...N,...H,...G,...V,...q,...B]),$=new Float32Array([0,0,Y*2/3.5,0,Y/3.5,c/3.5,0,0,Y*2/3.5,0,Y/3.5,c/3.5]);X.setAttribute("position",new Ie(ct,3)),X.setAttribute("uv",new Ie($,2)),X.computeVertexNormals();const st=s.clone();st.side=en;const Q=new k(X,st);if(Q.castShadow=!0,Q.receiveShadow=!0,i.add(Q),l){const rt=f(0,a*(h-.02),e-.16),yt=new k(new ie(.06,.06,d*2,8),r.iron);yt.rotation.z=Math.PI/2,yt.position.set(rt[0],rt[1],rt[2]),yt.rotation.y=Math.atan2(-t.uz,t.ux),i.add(yt);const At=f(t.lenU*.34,a*.85,e+c*.72),wt=new pe;wt.position.set(At[0],At[1],At[2]);const Ut=new k(new ie(.38,.44,2,10),r.c01CreamPlaster);Ut.position.y=.85,Ut.castShadow=!0,wt.add(Ut);const ut=new k(new ln(.56,.65,10),_);ut.position.y=2.05,ut.castShadow=!0,wt.add(ut);const K=new k(new mn(.09,7,7),r.lintelStone);K.position.y=2.4,wt.add(K),i.add(wt)}}function ts(i,t,e,n,o=3.2){const s=new an;t.forEach(([d,h],c)=>{c===0?s.moveTo(d,-h):s.lineTo(d,-h)}),s.closePath();const r=new An(s,{depth:.32,bevelEnabled:!0,bevelThickness:.12,bevelSize:.24,bevelSegments:2});r.rotateX(-Math.PI/2);const a=r.attributes.position,l=r.attributes.uv;for(let d=0;d<a.count;d++)l.setXY(d,a.getX(d)/o,a.getZ(d)/o);l.needsUpdate=!0;const u=new k(r,n);u.position.y=e-.04,u.castShadow=!0,u.receiveShadow=!0,i.add(u)}function Lg(i,t){S(i,1.24,.16,.1,t.c01CreamPlaster,0,1.76*.5-.16*.5,.05,!0),S(i,1.24,.16,.12,t.c01CreamPlaster,0,-1.76*.5+.16*.5,.06,!0),S(i,.16,1.76-.16*2,.1,t.c01CreamPlaster,-1.24*.5+.16*.5,0,.05,!0),S(i,.16,1.76-.16*2,.1,t.c01CreamPlaster,1.24*.5-.16*.5,0,.05,!0),S(i,.2,.18,.13,t.c01CreamPlaster,0,1.76*.5-.04,.065);const s=1.24-.16*2,r=1.76-.16*2;S(i,s,r,.04,t.c01WarmWood,0,0,.025);const a=(s-.14)*.5,l=r-.24;S(i,a,l,.03,t.darkGlass,-a*.5-.025,-.02,.042),S(i,a,l,.03,t.darkGlass,a*.5+.025,-.02,.042),S(i,s-.04,.06,.05,t.c01WarmWood,0,.26,.05),S(i,.055,r-.06,.05,t.c01WarmWood,0,0,.05),S(i,s,.14,.06,t.c01WarmWood,0,r*.5-.07,.045);const u=-r*.5+.44;S(i,s+.08,.04,.04,t.iron,0,u,.11),S(i,s+.08,.03,.03,t.iron,0,-r*.5+.04,.11);for(let d=-2;d<=2;d++)S(i,.024,.42,.024,t.iron,d*.18,-r*.5+.24,.11)}function Ug(i,t){S(i,1.24,.16,.1,t.c01CreamPlaster,0,1.88*.5-.16*.5,.05,!0),S(i,1.24,.16,.12,t.c01CreamPlaster,0,-1.88*.5+.16*.5,.06,!0),S(i,.16,1.88-.16*2,.1,t.c01CreamPlaster,-1.24*.5+.16*.5,0,.05,!0),S(i,.16,1.88-.16*2,.1,t.c01CreamPlaster,1.24*.5-.16*.5,0,.05,!0),S(i,.2,.18,.13,t.c01CreamPlaster,0,1.88*.5-.04,.065);const s=1.24-.16*2,r=1.88-.16*2;S(i,s,r*.52,.035,t.c01CreamPlaster,0,-r*.24,.025);const a=r*.44,l=r*.28;S(i,s,a,.045,t.c01WarmWood,0,l,.03),S(i,s-.16,a-.18,.035,t.darkGlass,0,l,.046),S(i,s+.04,.08,.09,t.c01WarmWood,0,l-a*.5,.055)}function Fg(i,t){S(i,1.98,.18,.1,t.c01CreamPlaster,0,2.18*.5-.18*.5,.05,!0),S(i,.18,2.18-.18,.1,t.c01CreamPlaster,-1.98*.5+.18*.5,-.18*.5,.05,!0),S(i,.18,2.18-.18,.1,t.c01CreamPlaster,1.98*.5-.18*.5,-.18*.5,.05,!0);const r=1.98-.18*2,a=2.18-.18,l=.08;S(i,r,a,.04,t.c01CreamPlaster,0,-.18*.5,.02),S(i,l,a,.42,t.c01CreamPlaster,-r*.5+l*.5,-.18*.5,.42*.5,!0),S(i,l,a,.42,t.c01CreamPlaster,r*.5-l*.5,-.18*.5,.42*.5,!0),S(i,r,l,.42,t.c01CreamPlaster,0,2.18*.5-.18-l*.5,.42*.5,!0);const u=1.12,d=a-.12;S(i,u,d,.05,t.c01WarmWood,0,-.18*.5-.04,.05);const h=(u-.16)*.5,c=d*.56;S(i,h,c,.04,t.darkGlass,-h*.5-.025,.16,.068),S(i,h,c,.04,t.darkGlass,h*.5+.025,.16,.068),S(i,u-.04,.06,.06,t.c01WarmWood,0,.16,.072),S(i,.055,d,.06,t.c01WarmWood,0,-.18*.5-.04,.072);const f=1.98+.16,g=.68;S(i,f,.14,g,t.lintelStone,0,-2.18*.5-.05,g*.5,!0);const x=.94,m=-2.18*.5+.02,p=g-.07;S(i,f-.06,.045,.045,t.iron,0,m+x,p),S(i,f-.06,.04,.04,t.iron,0,m+.12,p),S(i,f-.06,.04,.04,t.iron,0,m+x-.14,p);const y=11;for(let M=0;M<y;M++){const v=M/(y-1),C=(v-.5)*(f-.16),b=Math.sin(v*Math.PI)*.06,E=new k(new he(.026,x,.026),t.iron);E.position.set(C,m+x*.5,p+b),i.add(E)}for(const M of[-1.03,f*.5-.04])S(i,.04,.045,g-.06,t.iron,M,m+x,g*.5),S(i,.035,.035,g-.06,t.iron,M,m+.12,g*.5),S(i,.026,x,.026,t.iron,M,m+x*.5,g*.5)}function Ng(i,t,e,n,o,s,r){const[a,l]=t,[u,d]=e,h=u-a,c=d-l,f=Math.hypot(h,c);if(f<3.6||s<1)return;const g=c/f,x=-h/f,m=Math.atan2(g,x),p=Math.max(1,Math.min(3,Math.floor((f-1.6)/3.8)));for(let y=1;y<Math.min(s,3);y++){const M=n+y*2.95+.7;if(!(M+1>o))for(let v=0;v<p;v++){const C=(v+1)/(p+1),b=new pe;b.position.set(a+h*C+g*.03,M,l+c*C+x*.03),b.rotation.y=m,S(b,1.05,1.38,.08,r.c01CreamPlaster,0,0,.03),S(b,.78,1.08,.05,r.c01WarmWood,0,0,.06),S(b,.62,.9,.04,r.darkGlass,0,0,.075),i.add(b)}}}function Og(i,t,e,n,o,s){const r=new Map;let a=null,l=null,u=-1/0;const d=t.parts.find(ht=>ht.id.endsWith("_part2"))||t.parts[0],h=t.parts.find(ht=>ht.id.endsWith("_part4"));let c=-1,f=-1;for(let ht=0;ht<d.exterior.length;ht++){const St=d.exterior[ht],Pt=d.exterior[(ht+1)%d.exterior.length],Qt=Pt[0]-St[0],Zt=Pt[1]-St[1],Vt=Math.hypot(Qt,Zt);-Qt/(Vt||1)<-.7&&Vt>f&&(f=Vt,c=ht)}const g=d.exterior[c],x=d.exterior[(c+1)%d.exterior.length],m=x[0]-g[0],p=x[1]-g[1],y=Math.hypot(m,p),M=p/y,v=-m/y,C=e(x[0],x[1]),b=e(g[0],g[1]),E=Math.max(C,b)+9.45,P=new bt({map:n.c01Stucco.map,bumpMap:n.c01Stucco.bumpMap,bumpScale:.14,roughness:.94,metalness:.01}),w=jn(n.roofs[1],1,1);for(const ht of t.parts){const St=ht.exterior;if(!St||St.length<3)continue;const Pt=St.map(([Me,te])=>e(Me,te)),Qt=Math.min(...Pt),Zt=Math.max(...Pt),Vt=Qt-3.6;let ue;ht===d||ht===h?ue=E:ht.floors<=2?ue=Math.min(E-.6,Zt+.35+ht.floors*2.8):ue=Math.min(E-.15,Zt+.35+ht.floors*2.85),ue>u&&(u=ue),ii(s,t.id,ht);for(let Me=0;Me<St.length;Me++){const te=St[Me],me=St[(Me+1)%St.length],jt=Math.hypot(me[0]-te[0],me[1]-te[1]);if(jt<.05)continue;const le=ht===d&&Me===c,Se=`${ht.id}_e${Me}`,Le=(me[1]-te[1])/jt,Gt=-(me[0]-te[0])/jt,_e=(te[0]+me[0])*.5,fe=(te[1]+me[1])*.5,be=e(_e,fe),Ne=cn(te,me,Vt,ue,3.2,!1),It=new k(Ne,P);It.castShadow=!0,It.receiveShadow=!0,It.userData={buildingId:t.id,wallKey:Se,isMainFacade:le},i.add(It),o.push(It);const $t=cn(te,me,be-.15,ue,3.2,!0),Jt=new k($t,new bt({visible:!1}));Jt.position.set(Le*.04,0,Gt*.04),Jt.visible=!1,Jt.userData={buildingId:t.id,wallKey:Se,isPhotoOverlay:!0},i.add(Jt);const xe=new pe;if(xe.userData={buildingId:t.id,wallKey:Se,isFacadeDetail:!0,isMainDetail:le},!le&&jt>=3.6&&!(ht===d&&Me===1||ht===h&&Me===2)){const A=(e(te[0],te[1])+e(me[0],me[1]))*.5;Ng(xe,te,me,A,ue,Math.min(ht.floors,3),n)}i.add(xe);const Pe={wallKey:Se,label:le?`Fachada principal (Norte) · ${jt.toFixed(1).replace(".",",")} m`:Xn(Le,Gt,jt),mesh:It,overlayMesh:Jt,decGroup:xe,width:jt,height:ue-(be-.15),midX:_e,midZ:fe,midGroundY:be,nx:Le,nz:Gt,hasPhoto:!1,photoDataUrl:null};r.set(Se,Pe),le&&(a=Pe)}}const _=a.decGroup,{placeOnFacade:T,groundAtS:I}=gn(g,x,M,v,e),U=(E+Math.min(C,b)-1.2)*.5,F=E-(Math.min(C,b)-1.2),Y=T(.013,U,.04);S(Y,.44,F,.1,n.c01CreamPlaster,0,0,0,!0),_.add(Y);const H=T(.987,U,.04);S(H,.44,F,.1,n.c01CreamPlaster,0,0,0,!0),_.add(H);const N=T(.026,U,.11),G=new k(new ie(.042,.042,F,8),n.lintelStone);N.add(G),_.add(N);const q=T(.5,E-.24,.05);S(q,y+.06,.48,.12,n.c01CreamPlaster,0,0,0),_.add(q);const V=T(.5,E-.56,.055),B=new k(new In(y-.1,.26),n.c01DentilMat);V.add(B),_.add(V);const X=T(.5,E-3.3,.055);S(X,y-.2,.22,.06,n.c01FriezeMat,0,0,0),_.add(X);const ct=I(.11),$=T(.11,ct+.72,.045),st=new k(new In(2.35,1.45),n.c01WeatheredPatchMat);$.add(st),_.add($);const Q=E-4.72,rt=E-1.92,yt=[{s:.095,kind:"std"},{s:.245,kind:"balcony"},{s:.42,kind:"std"},{s:.525,kind:"half"},{s:.7,kind:"std"},{s:.855,kind:"balcony"}];for(const ht of yt)for(const St of[Q,rt]){const Pt=T(ht.s,St,.02);ht.kind==="std"?Lg(Pt,n):ht.kind==="half"?Ug(Pt,n):Fg(Pt,n),_.add(Pt)}const At=T(.34,E-4.45,.04);S(At,.05,.28,.05,n.iron,0,-.05,.04),S(At,.045,.045,.42,n.iron,0,.04,.23);const wt=new k(new ln(.16,.14,4),n.iron);wt.rotation.y=Math.PI/4,wt.position.set(0,-.02,.42),At.add(wt);const Ut=new bt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),ut=new k(new he(.16,.22,.16),Ut);ut.position.set(0,-.18,.42),At.add(ut);const K=new gi(16758880,0,18,1.7);K.position.set(0,-.22,.55),At.add(K),_.add(At),l={glassMat:Ut,light:K};const D=I(.23),dt=T(.23,D+1.48,.03);S(dt,.36,.44,.06,n.belfryDark,0,0,.01),_.add(dt);const et=I(.32),mt=T(.32,et+1.24,.06);S(mt,.24,.34,.14,n.iron,0,0,.06,!0),_.add(mt);const Tt=I(.425),Ht=1.38,Nt=2.22,L=T(.425,Tt,.03);S(L,Ht+.46,Nt+.14,.2,n.lintelStone,0,(Nt+.14)*.5-.14,.04,!0);const R=(Ht+.46)*.5,tt=new an;tt.moveTo(-R,0),tt.quadraticCurveTo(0,.42,R,0),tt.closePath();const pt=new k(new An(tt,{depth:.2,bevelEnabled:!1}),n.lintelStone);pt.position.set(0,Nt-.02,-.06),pt.castShadow=!0,L.add(pt),S(L,.18,.24,.23,n.lintelStone,0,Nt+.14,.045),S(L,Ht+.08,Nt-.04,.08,n.c01BlueTrim,0,(Nt-.04)*.5-.1,.13),S(L,Ht-.12,Nt-.12,.08,n.oakDoor,0,(Nt-.12)*.5-.1,.16),S(L,Ht+.55,.22,.48,n.lintelStone,0,.04,.22,!0),_.add(L);const _t=I(.505),ft=T(.505,_t+2.28,.05);S(ft,.44,.3,.04,n.c01PlaqueMat,0,0,.01),_.add(ft);const Yt=I(.555),Ot=T(.555,Yt,.26);S(Ot,2.05,.54,.42,n.lintelStone,0,.2,0,!0),S(Ot,2.18,.11,.52,n.c01CreamPlaster,0,.5,.04,!0),_.add(Ot);const zt=I(.725),ne=3.25,Et=2.38,kt=T(.725,zt,.04);S(kt,ne+.18,Et+.12,.14,n.lintelStone,0,Et*.5-.12,.01),S(kt,ne,Et,.08,n.c01GarageGateMat,0,Et*.5-.14,.06,!0),_.add(kt);const Kt=(g[0]-x[0])/y,se=(g[1]-x[1])/y,Bt=-M,it=-v,Dt=[...d.exterior,...h?h.exterior:[]];let Mt=1/0,O=-1/0,lt=1/0,J=-1/0;for(const[ht,St]of Dt){const Pt=ht*Kt+St*se,Qt=ht*Bt+St*it;Pt<Mt&&(Mt=Pt),Pt>O&&(O=Pt),Qt<lt&&(lt=Qt),Qt>J&&(J=Qt)}const ot={cx:(Mt+O)*.5*Kt+(lt+J)*.5*Bt,cz:(Mt+O)*.5*se+(lt+J)*.5*it,ux:Kt,uz:se,vx:Bt,vz:it,lenU:O-Mt,lenV:J-lt};Ri(i,ot,E,.42,w,P,n,-1,!0);for(const ht of t.parts){if(ht===d||ht===h)continue;const St=ht.exterior.map(([Zt,Vt])=>e(Zt,Vt)),Pt=Math.max(...St),Qt=ht.floors<=2?Math.min(E-.6,Pt+.35+ht.floors*2.8):Math.min(E-.15,Pt+.35+ht.floors*2.85);ts(i,ht.exterior,Qt,w,3.2)}return{walls:r,mainFacade:a,buildingMaxY:u,lanternRef:l,customStyleLabel:"Arquitectura real modelada en 3D (revoco teja y balcones)"}}function zr(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function zg(i,t,e,n,o,s,r){const[a,l]=t,[u,d]=e,h=u-a,c=d-l,f=Math.hypot(h,c);if(f<4.5)return;const g=c/f,x=-h/f,m=Math.atan2(g,x),p=f>12?4:Math.max(1,Math.floor((f-1.5)/4.2));for(let y=1;y<Math.min(s,2);y++){const M=n+y*3.05+.55;if(!(M+.9>o))for(let v=0;v<p;v++){const C=(v+1)/(p+1),b=new pe;b.position.set(a+h*C+g*.03,M,l+c*C+x*.03),b.rotation.y=m,S(b,1,1.38,.08,r.lintelStone,0,0,.03),S(b,.76,1.12,.05,r.c02DarkWood,0,0,.055),S(b,.6,.94,.04,r.darkGlass,0,0,.072),i.add(b)}}}function Ml(i,t,e,n,o,s,r,a,l){const u=t*.5,d=new an;d.moveTo(-u,0),d.quadraticCurveTo(0,e*2,u,0),d.lineTo(u,n),d.lineTo(-u,n),d.closePath();const h=new An(d,{depth:o,bevelEnabled:!1,curveSegments:16}),c=new k(h,s);return c.position.set(r,a,l-o*.5),c.castShadow=!0,c.receiveShadow=!0,i.add(c),c}function Bg(i,t,e,n,o,s,r,a,l){const u=-t.lenV*.5+1.05,d=-.5,h=d-u,c=(u+d)*.5,f=1.48,g=n+.05,x=n+1.72,m=n+Math.min(o-.52,2.48),p=x-g,y=new pe;y.position.set(t.cx+e*t.ux+c*t.vx,0,t.cz+e*t.uz+c*t.vz),y.rotation.y=l;const M=h*.5;S(y,f,p,h,r,0,g+p*.5,0,!0,!0);const v=.96,C=.92,b=n+1.12;S(y,v+.14,C+.14,.08,a.c02DarkWood,0,b,M+.03),S(y,v,C,.06,a.darkGlass,0,b,M+.06),S(y,v,.18,.07,a.c02DarkWood,0,b+C*.5-.09,M+.072);const E=new an;E.moveTo(-f*.5-.02,x-.03),E.lineTo(f*.5+.02,x-.03),E.lineTo(0,m),E.closePath();const P=r.clone();P.side=en;const w=new k(new Yn(E),P);w.position.z=M+.04,w.castShadow=!0,y.add(w);const _=f*.5+.28,T=M+.34,I=-h*.5-.12,U=x-.08,F=new $e,Y=new Float32Array([-_,U,I,-_,U,T,0,m+.06,T,-_,U,I,0,m+.06,T,0,m+.06,I,_,U,T,_,U,I,0,m+.06,I,_,U,T,0,m+.06,I,0,m+.06,T]),H=new Float32Array([0,0,1,0,1,.55,0,0,1,.55,0,.55,0,0,1,0,1,.55,0,0,1,.55,0,.55]);F.setAttribute("position",new Ie(Y,3)),F.setAttribute("uv",new Ie(H,2)),F.computeVertexNormals();const N=s.clone();N.side=en;const G=new k(F,N);G.castShadow=!0,G.receiveShadow=!0,y.add(G);const q=new k(new ie(.06,.06,T-I+.08,6),a.iron);q.rotation.x=Math.PI/2,q.position.set(0,m+.09,(T+I)*.5),y.add(q),i.add(y)}function Gg(i,t,e,n,o,s,r,a){const u=t.lenU*.5+.55,d=t.lenV*.5+.55,h=(X,ct,$)=>[t.cx+X*t.ux+ct*t.vx,$,t.cz+X*t.uz+ct*t.vz],c=h(-u,0,e+n),f=h(+u,0,e+n),g=h(-u,-d,e-.14),x=h(+u,-d,e-.14),m=h(-u,+d,e-.14),p=h(+u,+d,e-.14),y=Math.hypot(d,n+.14),M=u*2/3,v=y/2.4,C=new $e,b=new Float32Array([...g,...x,...f,...g,...f,...c,...p,...m,...c,...p,...c,...f]),E=new Float32Array([0,0,M,0,M,v,0,0,M,v,0,v,0,0,M,0,M,v,0,0,M,v,0,v]);C.setAttribute("position",new Ie(b,3)),C.setAttribute("uv",new Ie(E,2)),C.computeVertexNormals();const P=o.clone();P.side=en;const w=new k(C,P);w.castShadow=!0,w.receiveShadow=!0,i.add(w);const _=new ie(.11,.11,u*2+.12,6);_.rotateZ(Math.PI/2);const T=new k(_,a.c02DarkWood);T.position.set(t.cx,e+n+.05,t.cz),T.rotation.y=Math.atan2(-t.uz,t.ux),i.add(T);const I=t.lenU*.5-.02,U=t.lenV*.5,F=new $e;F.setAttribute("position",new Ie(new Float32Array([...h(-I,+U,e),...h(-I,-U,e),...h(-I,0,e+n)]),3)),F.setAttribute("uv",new Ie(new Float32Array([0,0,U*2/3.5,0,U/3.5,n/3.5]),2)),F.computeVertexNormals();const Y=r.clone();Y.side=en;const H=new k(F,Y);H.castShadow=!0,H.receiveShadow=!0,i.add(H);const N=new $e;N.setAttribute("position",new Ie(new Float32Array([...h(+I,-U,e),...h(+I,+U,e),...h(+I,0,e+n)]),3)),N.setAttribute("uv",new Ie(new Float32Array([0,0,U*2/3.5,0,U/3.5,n/3.5]),2)),N.computeVertexNormals();const G=s.clone();G.side=en;const q=new k(N,G);q.castShadow=!0,q.receiveShadow=!0,i.add(q);const V=h(0,-(d-.04),e-.16),B=new k(new ie(.055,.055,u*2,8),a.iron);B.rotation.z=Math.PI/2,B.rotation.y=Math.atan2(-t.uz,t.ux),B.position.set(...V),i.add(B)}function Hg(i,t,e){const n=new pe;S(n,.05,.28,.05,e.iron,0,-.04,.03),S(n,.04,.04,t,e.iron,0,.06,t*.5);const o=new k(new he(.03,.24,.03),e.iron);o.position.set(0,-.03,t*.36),o.rotation.x=.72,n.add(o);const s=t-.04,r=new k(new ln(.18,.15,4),e.iron);r.rotation.y=Math.PI/4,r.position.set(0,0,s),n.add(r);const a=new bt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),l=new k(new he(.17,.23,.17),a);l.position.set(0,-.16,s),n.add(l);const u=new gi(16758880,0,18,1.7);return u.position.set(0,-.2,s+.16),n.add(u),i.add(n),{glassMat:a,light:u}}function kg(i,t,e,n,o){const s=new pe;s.position.set(t,e,n);const r=new k(new ie(.14,.2,.65,8),o.iron);r.position.y=.32,r.castShadow=!0,s.add(r);const a=new k(new ie(.06,.08,3.05,8),o.iron);a.position.y=2.15,a.castShadow=!0,s.add(a);const l=new bt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),u=new k(new ie(.2,.14,.34,4),l);u.rotation.y=Math.PI/4,u.position.y=3.82,s.add(u);const d=new k(new ln(.26,.18,4),o.iron);d.rotation.y=Math.PI/4,d.position.y=4.08,s.add(d);const h=new gi(16758880,0,20,1.7);return h.position.set(0,3.72,0),s.add(h),i.add(s),{glassMat:l,light:h}}function yl(i,t,e,n,o,s){const r=new pe;r.position.set(t,e,n),r.rotation.y=o,S(r,.42,.035,.4,s,0,.44,0),S(r,.42,.38,.035,s,0,.65,-.18);for(const a of[-.18,.18])for(const l of[-.17,.17])S(r,.03,.44,.03,s,a,.22,l);i.add(r)}function Vg(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let u=-1/0;const d=t.parts.find(it=>it.id.endsWith("_part1")),h=t.parts.find(it=>it.id.endsWith("_part2")),c=t.parts.find(it=>it.id.endsWith("_part3")),f=t.parts.find(it=>it.id.endsWith("_part4")),g=t.parts.find(it=>it.id.endsWith("_part5")),x=t.parts.find(it=>it.id.endsWith("_part6"))||t.parts[0],m=t.parts.find(it=>it.id.endsWith("_part7")),p=new bt({map:n.c02Stone.map,bumpMap:n.c02Stone.bumpMap,bumpScale:.12,roughness:.92,metalness:.02}),y=new bt({map:n.c02SlatePlaster.map,bumpMap:n.c02SlatePlaster.bumpMap,bumpScale:.06,roughness:.88,metalness:.02}),M=new bt({map:n.c02EastOchre.map,bumpMap:n.c02EastOchre.bumpMap,bumpScale:.05,roughness:.88,metalness:.01}),v=jn(n.c02TileRoof,1,1),C=jn(n.roofs[0],1,1);let b=-1,E=-1;for(let it=0;it<x.exterior.length;it++){const Dt=x.exterior[it],Mt=x.exterior[(it+1)%x.exterior.length],O=Mt[0]-Dt[0],lt=Mt[1]-Dt[1],J=Math.hypot(O,lt);-O/(J||1)>.7&&J>E&&(E=J,b=it)}const P=x.exterior[b],w=x.exterior[(b+1)%x.exterior.length],_=(w[1]-P[1])/E,T=-(w[0]-P[0])/E,I=10.58,U=13.78,F=17.28,H=Math.min(...[g,x].filter(Boolean).flatMap(it=>it.exterior.map(([Dt,Mt])=>e(Dt,Mt))))-3.6;u=Math.max(u,F);for(const it of[g,x,m].filter(Boolean))ii(s,t.id,it);for(const it of[x,g].filter(Boolean)){const Dt=it.exterior;for(let Mt=0;Mt<Dt.length;Mt++){const O=Dt[Mt],lt=Dt[(Mt+1)%Dt.length],J=Math.hypot(lt[0]-O[0],lt[1]-O[1]);if(J<.05)continue;const ot=it===x&&Mt===b,ht=it===x&&(Mt===3||Mt===4)||it===g&&Mt===3,St=it===x&&Mt===2||it===g&&Mt===0,Pt=`${it.id}_e${Mt}`,Qt=(lt[1]-O[1])/J,Zt=-(lt[0]-O[0])/J,Vt=(O[0]+lt[0])*.5,ue=(O[1]+lt[1])*.5,Me=e(Vt,ue);let te;if(ot){const Le=cn(O,lt,H,U,3.4,!1);te=new k(Le,p),te.castShadow=!0,te.receiveShadow=!0,te.userData={buildingId:t.id,wallKey:Pt,isMainFacade:!0},i.add(te),o.push(te);const Gt=cn(O,lt,U,F,3.4,!1),_e=new k(Gt,n.c02GalleryCream);_e.castShadow=!0,_e.receiveShadow=!0,_e.userData={buildingId:t.id,wallKey:Pt,isMainFacade:!0},i.add(_e),o.push(_e)}else{const Le=ht?M:p,Gt=cn(O,lt,H,F,3.5,!1);te=new k(Gt,Le),te.castShadow=!0,te.receiveShadow=!0,te.userData={buildingId:t.id,wallKey:Pt,isMainFacade:!1},i.add(te),o.push(te)}const me=cn(O,lt,Me-.15,F,3.5,!0),jt=new k(me,new bt({visible:!1}));jt.position.set(Qt*.04,0,Zt*.04),jt.visible=!1,jt.userData={buildingId:t.id,wallKey:Pt,isPhotoOverlay:!0},i.add(jt);const le=new pe;if(le.userData={buildingId:t.id,wallKey:Pt,isFacadeDetail:!0,isMainDetail:ot},!ot&&!ht&&!St&&J>=4.5){const Le=(e(O[0],O[1])+e(lt[0],lt[1]))*.5;zg(le,O,lt,Le,F,2,n)}i.add(le);const Se={wallKey:Pt,label:ot?`Fachada principal (Sur) · ${J.toFixed(1).replace(".",",")} m`:Xn(Qt,Zt,J),mesh:te,overlayMesh:jt,decGroup:le,width:J,height:F-(Me-.15),midX:Vt,midZ:ue,midGroundY:Me,nx:Qt,nz:Zt,hasPhoto:!1,photoDataUrl:null};r.set(Pt,Se),ot&&(a=Se)}}const N=a.decGroup,{fYaw:G,placeOnFacade:q}=gn(P,w,_,T,e),V=[.205,.4,.6,.795],B=[.115,.302,.5,.698,.885],X=1.18,ct=q(.5,I-.75,.68);S(ct,E+.12,1.5,1.48,n.lintelStone,0,0,0,!1,!0),N.add(ct);const $=q(.5,U,.68);S($,E+.16,.24,1.48,p,0,0,0,!0,!0),N.add($);const st=q(.5,F-.12,.68);S(st,E+.16,.14,1.46,n.c02GalleryCream,0,0,0),N.add(st);const Q=q(.025,(I+U)*.5,X*.5+.08);S(Q,.92,U-I+.1,X+.18,p,0,0,0,!0,!0),N.add(Q);const rt=q(.025,(U+F)*.5,X*.5+.08);S(rt,.88,F-U,.42,y,0,0,X*.5-.08,!0,!0),N.add(rt);const yt=q(.972,(I+F-1.35)*.5,X*.5+.1);S(yt,1.08,F-1.35-I,X+.2,p,0,0,0,!0,!0),S(yt,1.08,1.35,.34,y,0,(F-I-1.35)*.5,X*.5-.04,!0);const At=new k(new ie(.045,.045,F-I,8),n.iron);At.position.set(.42,.68,X*.5+.14),yt.add(At),N.add(yt);for(let it=0;it<V.length;it++){const Dt=V[it],Mt=q(Dt,I,X);S(Mt,.52,.18,.52,n.lintelStone,0,.09,0,!0);const O=new k(new ie(.2,.22,2.02,12),p);O.position.y=1.19,O.castShadow=!0,O.receiveShadow=!0,Mt.add(O),S(Mt,.5,.16,.5,n.lintelStone,0,2.28,0,!0),(it===1||it===2)&&S(Mt,.26,.28,.06,n.c02GalleryCream,0,2.95,.19),N.add(Mt);const lt=q(Dt,U+.12,X),J=new k(new ie(.085,.095,1.98,10),n.c02DarkWood);J.position.y=.99,J.castShadow=!0,lt.add(J),S(lt,.34,.14,.22,n.c02DarkWood,0,1.98,0,!0),N.add(lt)}const wt=[.045,...V,.955];for(let it=0;it<5;it++){const Dt=wt[it],Mt=wt[it+1],O=(Dt+Mt)*.5,lt=(Mt-Dt)*E+.08,J=q(O,I+2.34,X);Ml(J,lt,.22,.86,.34,p,0,0,0),N.add(J);const ot=q(O,U+2.02,X);Ml(ot,lt+.02,.28,1.48,.28,y,0,0,0),S(ot,1.12,.24,.05,n.c02SpandrelPlaque,0,1.06,.155),N.add(ot);const ht=q(O,U+.12,X+.02),St=lt-.16,Pt=.96;S(ht,St,.038,.038,n.iron,0,Pt,0),S(ht,St,.03,.03,n.iron,0,.1,0);const Qt=Math.max(9,Math.round(St*4.5));for(let Zt=0;Zt<Qt;Zt++){const Vt=(Zt/(Qt-1)-.5)*(St-.08);if(S(ht,.02,Pt,.02,n.iron,Vt,Pt*.5,0),Zt%2===1&&Zt<Qt-1){const ue=new k(new Di(.065,.011,6,10),n.iron);ue.position.set(Vt,.24,0),ht.add(ue)}}if(it<4)for(const Zt of[-St*.24,St*.24]){S(ht,.58,.16,.18,n.c15PotClay,Zt,Pt-.06,.08);for(let Vt=-2;Vt<=2;Vt++){const ue=new k(new Ai(.085,0),n.c02IvyClusterMat);if(ue.position.set(Zt+Vt*.1,Pt+.06,.09),ht.add(ue),Math.abs(Vt)<=1){const Me=new k(new Ai(.048,0),n.c02GeraniumRedMat);Me.position.set(Zt+Vt*.13,Pt+.12,.12),ht.add(Me)}}}it>=3&&yl(ht,.25,0,-.45,-.35,n.c02GalleryCream),N.add(ht)}for(let it=0;it<B.length;it++){const Dt=B[it],Mt=q(Dt,U+1.28,.02);S(Mt,1.38,2.28,.06,n.c02DarkWood,0,0,.03),S(Mt,.56,1.68,.04,n.darkGlass,-.32,.14,.055),S(Mt,.56,1.68,.04,n.darkGlass,.32,.14,.055),S(Mt,1.32,.04,.05,n.c02DarkWood,0,.2,.072),S(Mt,.05,2.2,.055,n.c02DarkWood,0,0,.072),N.add(Mt);const O=q(Dt,I,.02);if(it===2){const lt=new an;lt.moveTo(-.68,0),lt.lineTo(-.68,1.65),lt.absarc(0,1.65,.68,Math.PI,0,!0),lt.lineTo(.68,0),lt.closePath();const J=new k(new An(lt,{depth:.08,bevelEnabled:!1,curveSegments:14}),n.c02DarkWood);J.position.z=.01,O.add(J),S(O,1,.45,.03,n.c02GalleryCream,0,1.85,.095)}else if(it===0)S(O,1.08,1.98,.06,n.belfryDark,0,1.02,.03);else{S(O,1.02,1.56,.08,n.c02DarkWood,0,1.48,.035),S(O,.84,1.38,.04,n.darkGlass,0,1.48,.065);for(let lt=-2;lt<=2;lt++)S(O,.02,1.42,.02,n.iron,lt*.17,1.48,.1);yl(O,.72,0,.46,.25,n.iron)}N.add(O)}const Ut=q(.96,I,X+.26),ut=new k(new ie(.62,.65,.36,12,1,!1,-Math.PI*.5,Math.PI),p);ut.position.y=.16,ut.castShadow=!0,Ut.add(ut);const K=zr(20207),D=(it,Dt,Mt,O,lt,J,ot=0)=>{const ht=new k(new In(lt,lt*.92),J);ht.position.set(Dt,Mt,O),ht.rotation.set((K()-.5)*.35,(K()-.5)*.55,ot),ht.castShadow=!0,it.add(ht);const St=new k(new In(lt*.85,lt*.85),J);St.position.set(Dt,Mt,O+.05),St.rotation.set(.32+(K()-.5)*.35,.72+(K()-.5)*.5,ot+.6),it.add(St)},dt=new k(new ie(.055,.09,3.35,7),n.c02VineWoodMat);dt.position.set(.12,1.78,.04),dt.rotation.z=.12,Ut.add(dt);const et=new k(new ie(.038,.055,4.8,6),n.c02VineWoodMat);et.position.set(-2.05,3.62,.06),et.rotation.z=Math.PI*.5-.06,Ut.add(et);for(let it=0;it<28;it++){const Dt=-.55-it*.21+(K()-.5)*.28,Mt=3.55+Math.sin(it*.7)*.36+(it<5?-it*.18:0),O=.08+(K()-.5)*.14;D(Ut,Dt,Mt,O,.78+K()*.42,n.c02IvyMat,K()*Math.PI)}for(let it=0;it<18;it++){const Dt=.55+it*.2,Mt=.2+(K()-.5)*.4;D(Ut,Mt,Dt,.1+(K()-.5)*.1,.65+K()*.38,n.c02IvyMat,K()*Math.PI)}const mt=q(.98,I+3.52,X+.32);l.push(Hg(mt,.62,n)),N.add(mt),N.add(Ut);const Tt=(P[0]-w[0])/E,Ht=(P[1]-w[1])/E,Nt=-_,L=-T,R=[g,x,m].filter(Boolean).flatMap(it=>it.exterior);let tt=1/0,pt=-1/0,_t=1/0,ft=-1/0;for(const[it,Dt]of R){const Mt=it*Tt+Dt*Ht,O=it*Nt+Dt*L;Mt<tt&&(tt=Mt),Mt>pt&&(pt=Mt),O<_t&&(_t=O),O>ft&&(ft=O)}const Yt={cx:(tt+pt)*.5*Tt+(_t+ft)*.5*Nt,cz:(tt+pt)*.5*Ht+(_t+ft)*.5*L,ux:Tt,uz:Ht,vx:Nt,vz:L,lenU:pt-tt,lenV:ft-_t},Ot=3.45;Gg(i,Yt,F,Ot,v,M,p,n);for(const it of B)Bg(i,Yt,(it-.5)*E,F,Ot,v,y,n,G);const ne=(r.get(`${x.id}_e4`)||a).decGroup,Et=[13.53,-24.11],kt=[10.98,-13.51],Kt=Math.hypot(kt[0]-Et[0],kt[1]-Et[1]),se=gn(Et,kt,(kt[1]-Et[1])/Kt,-(kt[0]-Et[0])/Kt,e);for(let it=0;it<14;it++){const Dt=se.placeOnFacade(.025,I+.3+it*.48,.04);S(Dt,it%2===0?.5:.32,.42,.08,p,0,0,0,!0),ne.add(Dt)}for(const[it,Dt]of[[.28,!1],[.56,!0]]){const Mt=se.placeOnFacade(it,I+1.55,.03);S(Mt,1.06,1.62,.09,p,0,0,.03),S(Mt,.82,1.38,.05,n.darkGlass,0,0,.06);for(let J=-2;J<=2;J++)S(Mt,.02,1.38,.02,n.iron,J*.16,0,.095);ne.add(Mt);const O=se.placeOnFacade(it,U+1.48,.03);S(O,1.08,1.88,.09,p,0,0,.03),S(O,.84,1.64,.05,n.darkGlass,0,0,.06),S(O,1.06,.04,.04,n.iron,0,-.35,.1);for(let J=-2;J<=2;J++)S(O,.02,.5,.02,n.iron,J*.18,-.6,.1);ne.add(O);const lt=se.placeOnFacade(Dt?.52:.34,F+1.35,.03);if(!Dt)S(lt,.72,1.02,.08,p,0,0,.03),S(lt,.52,.84,.05,n.darkGlass,0,0,.055);else{S(lt,1.08,1.72,.08,p,0,0,.03),S(lt,.86,1.5,.05,n.c02DarkWood,0,0,.055),S(lt,1.24,.12,.44,n.lintelStone,0,-.88,.2,!0),S(lt,1.2,.035,.035,n.iron,0,-.02,.38);for(let J=-4;J<=4;J++)S(lt,.02,.88,.02,n.iron,J*.13,-.45,.38)}ne.add(lt)}for(let it=0;it<18;it++){const Dt=.02+it%6*.055,Mt=I+3.1+Math.floor(it/6)*.52+(K()-.5)*.26,O=se.placeOnFacade(Dt,Mt,.12);D(O,0,0,0,.72+K()*.36,n.c02IvyMat,K()*Math.PI),ne.add(O)}const Bt=se.placeOnFacade(-.14,I+.65,1.55);Bt.rotation.y+=Math.PI*.5,S(Bt,3,.04,.04,n.iron,0,.5,0),S(Bt,3,.035,.035,n.iron,0,-.45,0);for(let it=0;it<15;it++)S(Bt,.022,1,.022,n.iron,(it/14-.5)*2.85,.02,0);for(let it=0;it<14;it++)D(Bt,(it/13-.5)*2.75,.16+(K()-.5)*.28,(K()-.5)*.12,.72+K()*.3,n.c02IvyMat,K()*Math.PI);if(ne.add(Bt),c){const it=c.exterior,Dt=Math.min(...it.map(([te,me])=>e(te,me))),Mt=12.6;ii(s,t.id,c);for(let te=0;te<it.length;te++){const me=it[te],jt=it[(te+1)%it.length],le=Math.hypot(jt[0]-me[0],jt[1]-me[1]);if(le<.05)continue;const Se=`${c.id}_e${te}`,Le=cn(me,jt,Dt-2.6,Mt,3,!1),Gt=new k(Le,p);Gt.castShadow=!0,Gt.receiveShadow=!0,Gt.userData={buildingId:t.id,wallKey:Se,isMainFacade:!1},i.add(Gt),o.push(Gt);const _e=cn(me,jt,Dt,Mt,3,!0),fe=new k(_e,new bt({visible:!1}));fe.visible=!1,fe.userData={buildingId:t.id,wallKey:Se,isPhotoOverlay:!0},i.add(fe);const be=(jt[1]-me[1])/le,Ne=-(jt[0]-me[0])/le;r.set(Se,{wallKey:Se,label:Xn(be,Ne,le),mesh:Gt,overlayMesh:fe,decGroup:new pe,width:le,height:Mt-Dt,midX:(me[0]+jt[0])*.5,midZ:(me[1]+jt[1])*.5,midGroundY:e((me[0]+jt[0])*.5,(me[1]+jt[1])*.5),nx:be,nz:Ne,hasPhoto:!1,photoDataUrl:null})}const O=new an;it.forEach(([te,me],jt)=>{jt===0?O.moveTo(te,-me):O.lineTo(te,-me)}),O.closePath();const lt=new k(new Yn(O),n.c02IvyClusterMat);lt.rotation.x=-Math.PI/2,lt.position.y=Mt+.04,lt.receiveShadow=!0,i.add(lt);const J=zr(33007);for(let te=0;te<54;te++){const me=te<34?3:0,jt=it[me],le=it[(me+1)%it.length],Se=J(),Le=jt[0]+(le[0]-jt[0])*Se+(J()-.5)*.28,Gt=jt[1]+(le[1]-jt[1])*Se+(J()-.5)*.28,_e=Mt-.06+J()*.42;D(i,Le,_e,Gt,.68+J()*.46,n.c02IvyMat,J()*Math.PI)}for(let te=0;te<16;te++){const me=1.65+(J()-.5)*1.3,jt=-7.8+(J()-.5)*1.7,le=Mt+.35+J()*1.05;D(i,me,le,jt,.66+J()*.34,n.c02IvyMat,J()*Math.PI);const Se=new k(new $i(.08+J()*.04,1),n.c02TrumpetRedMat);Se.position.set(me+.14,le+.08,jt+.12),i.add(Se)}const ot=new pe;ot.position.set(2.35,Mt-.1,-6.2),ot.rotation.y=.36,S(ot,.08,1.85,.08,n.c02DarkWood,-.52,.5,0,!0),S(ot,.08,1.85,.08,n.c02DarkWood,.52,.5,0,!0),S(ot,1.32,.74,.06,n.c02WelcomeSign,0,1.25,.04,!0),i.add(ot);const ht=e(2.8,-3.5);l.push(kg(i,2.8,ht-.15,-3.5,n));const St=[-3.62,-2.53],Pt=[-10,-3.6],Qt=Math.hypot(Pt[0]-St[0],Pt[1]-St[1]),Zt=new pe,Vt=(St[0]+Pt[0])*.5,ue=(St[1]+Pt[1])*.5,Me=e(Vt,ue);Zt.position.set(Vt,Me+.55,ue),Zt.rotation.y=Math.atan2(1.0700000000000003,Pt[0]-St[0]),S(Zt,Qt,.04,.04,n.iron,0,.45,0),S(Zt,Qt,.035,.035,n.iron,0,-.35,0);for(let te=0;te<24;te++)S(Zt,.022,.96,.022,n.iron,(te/23-.5)*Qt,.02,0);for(const te of[-Qt*.5,0,Qt*.5])S(Zt,.09,1.25,.09,n.c02DarkWood,te,-.05,0,!0);i.add(Zt)}if(f){const it=f.exterior,Dt=Math.min(...it.map(([jt,le])=>e(jt,le))),O=Math.max(...it.map(([jt,le])=>e(jt,le)))+4.25;u=Math.max(u,O),ii(s,t.id,f);for(let jt=0;jt<it.length;jt++){const le=it[jt],Se=it[(jt+1)%it.length],Le=Math.hypot(Se[0]-le[0],Se[1]-le[1]);if(Le<.05)continue;const Gt=`${f.id}_e${jt}`,_e=cn(le,Se,Dt-3.6,O,3.3,!1),fe=new k(_e,p);fe.castShadow=!0,fe.receiveShadow=!0,fe.userData={buildingId:t.id,wallKey:Gt,isMainFacade:!1},i.add(fe),o.push(fe);const be=cn(le,Se,Dt,O,3.3,!0),Ne=new k(be,new bt({visible:!1}));Ne.visible=!1,Ne.userData={buildingId:t.id,wallKey:Gt,isPhotoOverlay:!0},i.add(Ne);const It=new pe;It.userData={buildingId:t.id,wallKey:Gt,isFacadeDetail:!0,isMainDetail:!1},i.add(It);const $t=(Se[1]-le[1])/Le,Jt=-(Se[0]-le[0])/Le;r.set(Gt,{wallKey:Gt,label:Xn($t,Jt,Le),mesh:fe,overlayMesh:Ne,decGroup:It,width:Le,height:O-Dt,midX:(le[0]+Se[0])*.5,midZ:(le[1]+Se[1])*.5,midGroundY:e((le[0]+Se[0])*.5,(le[1]+Se[1])*.5),nx:$t,nz:Jt,hasPhoto:!1,photoDataUrl:null})}const lt=it[5],J=it[0],ot=Math.hypot(J[0]-lt[0],J[1]-lt[1]),ht=(J[0]-lt[0])/ot,St=(J[1]-lt[1])/ot,Pt=-St,Qt=ht;let Zt=1/0,Vt=-1/0,ue=1/0,Me=-1/0;for(const[jt,le]of it){const Se=jt*ht+le*St,Le=jt*Pt+le*Qt;Se<Zt&&(Zt=Se),Se>Vt&&(Vt=Se),Le<ue&&(ue=Le),Le>Me&&(Me=Le)}const te={cx:(Zt+Vt)*.5*ht+(ue+Me)*.5*Pt,cz:(Zt+Vt)*.5*St+(ue+Me)*.5*Qt,ux:ht,uz:St,vx:Pt,vz:Qt,lenU:Vt-Zt,lenV:Me-ue};Ri(i,te,O,.56,C,p,n,-1,!1);const me=r.get(`${f.id}_e5`);if(me){const jt=me.decGroup,le=gn(lt,J,(J[1]-lt[1])/ot,-(J[0]-lt[0])/ot,e),Se=le.groundAtS(.14),Le=le.placeOnFacade(.14,Se,.03);S(Le,2.32,.24,.14,n.c02DarkWood,0,2.52,.04,!0),S(Le,2.05,2.48,.07,n.c02BarnDoor,0,1.22,.03,!0),jt.add(Le);const Gt=le.groundAtS(.4),_e=O-(Gt-.15),fe=ot*.5,be=le.placeOnFacade(.4,Gt-.1+_e*.5,.065),Ne=new k(new In(fe,_e+.15),n.c02IvyMat);Ne.receiveShadow=!0,be.add(Ne),jt.add(be);const It=zr(44007);for(let Jt=0;Jt<28;Jt++){const xe=.18+It()*.44,Pe=le.groundAtS(xe),Lt=.1+It()*.85;if(xe<.27&&Lt<.52&&It()>.35)continue;const A=Pe+Lt*(O-Pe),W=le.placeOnFacade(xe,A,.09+It()*.11),j=new k(new In(.95+It()*.45,.9+It()*.45),n.c02IvyMat);j.rotation.set((It()-.5)*.24,(It()-.5)*.38,It()*Math.PI),j.castShadow=!0,j.receiveShadow=!0,W.add(j),jt.add(W)}const $t=le.placeOnFacade(.84,O-1.15,.03);S($t,.78,.14,.12,n.lintelStone,0,.38,.04),S($t,.6,.66,.07,n.belfryDark,0,0,.03),jt.add($t)}}for(const it of[d,h].filter(Boolean)){const Dt=it.exterior,Mt=Dt.map(([ot,ht])=>e(ot,ht)),O=Math.min(...Mt),J=Math.max(...Mt)+2.85;ii(s,t.id,it);for(let ot=0;ot<Dt.length;ot++){const ht=Dt[ot],St=Dt[(ot+1)%Dt.length],Pt=Math.hypot(St[0]-ht[0],St[1]-ht[1]);if(Pt<.05)continue;const Qt=`${it.id}_e${ot}`,Zt=cn(ht,St,O-3,J,3.4,!1),Vt=new k(Zt,p);Vt.castShadow=!0,Vt.receiveShadow=!0,Vt.userData={buildingId:t.id,wallKey:Qt,isMainFacade:!1},i.add(Vt),o.push(Vt);const ue=cn(ht,St,O,J,3.4,!0),Me=new k(ue,new bt({visible:!1}));Me.visible=!1,Me.userData={buildingId:t.id,wallKey:Qt,isPhotoOverlay:!0},i.add(Me);const te=(St[1]-ht[1])/Pt,me=-(St[0]-ht[0])/Pt;r.set(Qt,{wallKey:Qt,label:Xn(te,me,Pt),mesh:Vt,overlayMesh:Me,decGroup:new pe,width:Pt,height:J-O,midX:(ht[0]+St[0])*.5,midZ:(ht[1]+St[1])*.5,midGroundY:e((ht[0]+St[0])*.5,(ht[1]+St[1])*.5),nx:te,nz:me,hasPhoto:!1,photoDataUrl:null})}ts(i,Dt,J,C,3.2)}return{walls:r,mainFacade:a,buildingMaxY:Math.max(u,F+3.6),lanternRefs:l,customFocus:{x:8.5,z:1.5,lookX:-2.5,lookZ:-14,pitch:.13},customStyleLabel:"Arquitectura real modelada en 3D (galería de 5 arcos, 5 buhardillas, fachada Este ocre y borda con hiedra)"}}function Wg(i,t,e,n,o,s,r){const[a,l]=t,[u,d]=e,h=u-a,c=d-l,f=Math.hypot(h,c);if(f<3.6||s<1)return;const g=c/f,x=-h/f,m=Math.atan2(g,x),p=Math.max(1,Math.min(3,Math.floor((f-1.6)/4.2)));for(let y=1;y<Math.min(s,3);y++){const M=n+y*2.95+.6;if(!(M+.95>o))for(let v=0;v<p;v++){const C=(v+1)/(p+1),b=new pe;b.position.set(a+h*C+g*.03,M,l+c*C+x*.03),b.rotation.y=m,S(b,1,1.38,.08,r.c12DoorStone,0,0,.03),S(b,.74,1.12,.05,r.c12DarkTimber,0,0,.06),S(b,.58,.92,.04,r.darkGlass,0,0,.078),i.add(b)}}}function Br(i,t,e,n,o){const a=t*.5,l=e*.5,u=t-.14*2,d=e-.14*2;S(i,.14,e-.14,.09,o.c12WhiteTrim,-a+.14*.5,-.14*.5,.055,!0),S(i,.14,e-.14,.09,o.c12WhiteTrim,a-.14*.5,-.14*.5,.055,!0),S(i,t+.04,.14,.11,o.c12WhiteTrim,0,-l+.14*.5,.065,!0);const h=new an;h.moveTo(-a,0),h.quadraticCurveTo(0,.11,a,0),h.lineTo(a,.14+.02),h.quadraticCurveTo(0,.11+.14+.02,-a,.14+.02),h.closePath();const c=new k(new An(h,{depth:.09,bevelEnabled:!1,curveSegments:14}),o.c12WhiteTrim);c.position.set(0,l-.14,.01),c.castShadow=!0,i.add(c);const f=new an;f.moveTo(-u*.5,-d*.5),f.lineTo(u*.5,-d*.5),f.lineTo(u*.5,d*.5),f.quadraticCurveTo(0,d*.5+.11,-u*.5,d*.5),f.closePath();const g=new k(new Yn(f,12),o.c12RevealBlueGrey);g.position.set(0,0,.032),i.add(g),S(i,.11,d,.065,o.c12RevealBlueGrey,-u*.5+.055,0,.058),S(i,.11,d,.065,o.c12RevealBlueGrey,u*.5-.055,0,.058),S(i,u,.09,.065,o.c12RevealBlueGrey,0,-d*.5+.045,.058);const x=u-.18,m=d-.14;S(i,x,m,.035,o.c12DarkTimber,0,-.02,.048);const p=(x-.11)*.5,y=m-.14;if(S(i,p,y,.028,o.darkGlass,-p*.5-.018,-.02,.06),S(i,p,y,.028,o.darkGlass,p*.5+.018,-.02,.06),S(i,.04,m-.04,.042,o.c12DarkTimber,0,-.02,.068),S(i,x-.04,.04,.04,o.c12DarkTimber,0,m*.22,.068),n){const M=Math.min(.56,m*.34),v=-d*.5+.04,C=.115;S(i,u-.02,.032,.032,o.iron,0,v+M,C),S(i,u-.02,.026,.026,o.iron,0,v+.04,C);const b=Math.max(5,Math.round(u*6.5));for(let E=0;E<b;E++){const w=(E/(b-1)-.5)*(u-.14);S(i,.02,M,.02,o.iron,w,v+M*.5,C)}}}function Xg(i,t,e,n){const r=t*.5,a=e*.5,l=t-.14*2,u=e-.14;S(i,.14,e-.14,.095,n.c12WhiteTrim,-r+.14*.5,-.14*.5,.055,!0),S(i,.14,e-.14,.095,n.c12WhiteTrim,r-.14*.5,-.14*.5,.055,!0);const d=new an;d.moveTo(-r,0),d.quadraticCurveTo(0,.14,r,0),d.lineTo(r,.14+.03),d.quadraticCurveTo(0,.14+.14+.03,-r,.14+.03),d.closePath();const h=new k(new An(d,{depth:.095,bevelEnabled:!1,curveSegments:16}),n.c12WhiteTrim);h.position.set(0,a-.14,.01),h.castShadow=!0,i.add(h);const c=new an;c.moveTo(-l*.5,-a),c.lineTo(l*.5,-a),c.lineTo(l*.5,a-.14),c.quadraticCurveTo(0,a-.14+.14,-l*.5,a-.14),c.closePath();const f=new k(new Yn(c,14),n.c12RevealBlueGrey);f.position.set(0,0,.032),i.add(f),S(i,.14,u,.075,n.c12RevealBlueGrey,-l*.5+.07,-.14*.5,.06),S(i,.14,u,.075,n.c12RevealBlueGrey,l*.5-.07,-.14*.5,.06);const g=l-.24,x=u-.12;S(i,g,x,.04,n.c12DarkTimber,0,-.14*.5-.04,.048);const m=(g-.12)*.5;S(i,m,x*.62,.03,n.darkGlass,-m*.5-.018,.14,.062),S(i,m,x*.62,.03,n.darkGlass,m*.5+.018,.14,.062),S(i,.04,x,.045,n.c12DarkTimber,0,-.14*.5-.04,.07);const p=t+.14,y=.36;S(i,p,.11,y,n.c12DoorStone,0,-a-.04,y*.5+.02,!0);const M=1,v=-a+.02,C=y-.03;S(i,p-.04,.038,.038,n.iron,0,v+M,C),S(i,p-.04,.03,.03,n.iron,0,v+.09,C);const b=11;for(let E=0;E<b;E++){const P=(E/(b-1)-.5)*(p-.14);S(i,.022,M,.022,n.iron,P,v+M*.5,C)}for(const E of[-.77,p*.5-.03])S(i,.032,.038,y-.05,n.iron,E,v+M,y*.5+.01),S(i,.028,.028,y-.05,n.iron,E,v+.09,y*.5+.01)}function Yg(i,t){const u=.41999999999999993,d=1.14-.16,h=new an;h.moveTo(-1.52,-1.14),h.lineTo(-1.52,u+.04),h.bezierCurveTo(-1.52,1.14+.06,-1.52*.45,1.14+.14,0,1.14+.14),h.bezierCurveTo(1.52*.45,1.14+.14,1.52,1.14+.06,1.52,u+.04),h.lineTo(1.52,-1.14),h.lineTo(1.36,-1.14),h.lineTo(1.36,u),h.bezierCurveTo(1.36,d-.02,1.36*.44,d+.12,0,d+.12),h.bezierCurveTo(-1.36*.44,d+.12,-1.36,d-.02,-1.36,u),h.lineTo(-1.36,-1.14),h.closePath();const c=new k(new An(h,{depth:.1,bevelEnabled:!1,curveSegments:22}),t.c12WhiteTrim);c.position.set(0,0,.02),c.castShadow=!0,c.receiveShadow=!0,i.add(c);const f=new an;f.moveTo(-1.36,-1.14),f.lineTo(1.36,-1.14),f.lineTo(1.36,u),f.bezierCurveTo(1.36,d-.02,1.36*.44,d+.12,0,d+.12),f.bezierCurveTo(-1.36*.44,d+.12,-1.36,d-.02,-1.36,u),f.closePath();const g=new Yn(f,22),x=g.attributes.position,m=g.attributes.uv,p=d+.12- -1.14;for(let T=0;T<x.count;T++){const I=(x.getX(T)+1.36)/2.72,U=(x.getY(T)+1.14)/p;m.setXY(T,I,U)}m.needsUpdate=!0;const y=new k(g,t.c12LoggiaVaultMat);y.position.set(0,0,.036),i.add(y),S(i,.09,u+1.14,.12,t.c12RevealBlueGrey,-1.36+.045,(-1.14+u)*.5,.068),S(i,.09,u+1.14,.12,t.c12RevealBlueGrey,1.36-.045,(-1.14+u)*.5,.068);const M=3.14,v=.62;S(i,M,.14,v,t.c12DoorStone,0,-1.14-.05,v*.5+.02,!0),S(i,M+.06,.06,v+.04,t.c12DoorStone,0,-1.14-.02,v*.5+.02,!0);const C=7;for(let T=0;T<C;T++){const U=-1.36+T/(C-1)*2.72;S(i,.16,.16,.46,t.c12DoorStone,U,-1.14-.18,.25,!0),S(i,.14,.16,.28,t.c12DoorStone,U,-1.14-.3,.16,!0)}const b=.96,E=-1.14+.02,P=v-.05;S(i,M-.06,.042,.042,t.iron,0,E+b,P),S(i,M-.06,.032,.032,t.iron,0,E+b-.15,P),S(i,M-.06,.032,.032,t.iron,0,E+.12,P);const w=17;for(let T=0;T<w;T++){const I=T/(w-1),U=(I-.5)*(M-.16),F=Math.sin(I*Math.PI)*.065;if(S(i,.024,b,.024,t.iron,U,E+b*.5,P+F),T%2===1&&T<w-1){const Y=new k(new Di(.068,.012,6,12),t.iron);Y.position.set(U,E+b-.075,P+F),i.add(Y)}}const _=new k(new Di(.22,.016,6,16),t.iron);_.position.set(0,E+b*.52,P+.075),i.add(_);for(const T of[-1.53,M*.5-.04])S(i,.038,.042,v-.06,t.iron,T,E+b,v*.5+.01),S(i,.032,.032,v-.06,t.iron,T,E+.12,v*.5+.01),S(i,.024,b,.024,t.iron,T,E+b*.5,v*.5+.01)}function Sl(i,t,e,n,o,s,r,a,l){const u=-t.lenV*.5+.92,d=-.35,h=d-u,c=(u+d)*.5,f=1.56,g=n+.05,x=n+1.88,m=n+Math.min(o-.55,2.78),p=x-g,y=new pe;y.position.set(t.cx+e*t.ux+c*t.vx,0,t.cz+e*t.uz+c*t.vz),y.rotation.y=l;const M=h*.5;S(y,f,p,h,s,0,g+p*.5,0,!0,!0);const v=1.24,C=1.06,b=n+1.28;S(y,v+.16,C+.16,.1,a.c12DarkTimber,0,b,M+.04,!0),S(y,v,C,.06,a.darkGlass,0,b,M+.08),S(y,.05,C,.075,a.c12DarkTimber,0,b,M+.095),S(y,v+.22,.1,.14,a.c12DarkTimber,0,b-C*.5-.05,M+.08);const E=f*.5+.04,P=new Yn((()=>{const Q=new an;return Q.moveTo(-E,x-.04),Q.lineTo(E,x-.04),Q.lineTo(0,m),Q.closePath(),Q})()),w=a.c12DarkTimber.clone();w.side=en;const _=new k(P,w);_.position.z=M+.05,_.castShadow=!0,y.add(_);const T=_.clone();T.position.z=-h*.5,y.add(T);const I=.62,U=1.18,F=x-.12,Y=M+I,H=-h*.5-.18,N=new $e,G=new Float32Array([-U,F,H,-U,F,Y,0,m+.08,Y,-U,F,H,0,m+.08,Y,0,m+.08,H,U,F,Y,U,F,H,0,m+.08,H,U,F,Y,0,m+.08,H,0,m+.08,Y]),q=new Float32Array([0,0,1.2,0,1.2,.7,0,0,1.2,.7,0,.7,0,0,1.2,0,1.2,.7,0,0,1.2,.7,0,.7]);N.setAttribute("position",new Ie(G,3)),N.setAttribute("uv",new Ie(q,2)),N.computeVertexNormals();const V=r.clone();V.side=en;const B=new k(N,V);B.castShadow=!0,B.receiveShadow=!0,y.add(B);const X=Y-H,ct=new k(new ie(.075,.075,X+.14,6),a.c12DarkTimber);ct.rotation.x=Math.PI/2,ct.position.set(0,m+.12,(Y+H)*.5),y.add(ct);const $=Math.hypot(U,m+.08-F),st=Math.atan2(m+.08-F,U);for(const Q of[-1,1]){const rt=new k(new he($+.08,.14,.08),a.c12DarkTimber);rt.position.set(Q*U*.5,(F+m+.08)*.5-.04,Y+.01),rt.rotation.z=-Q*st,rt.castShadow=!0,y.add(rt);const yt=new k(new he(.14,.16,.58),a.c12DarkTimber);yt.position.set(Q*(f*.5+.12),x-.18,M+.28),yt.castShadow=!0,y.add(yt);const At=new k(new he(.11,.42,.11),a.c12DarkTimber);At.position.set(Q*(f*.5+.08),x-.42,M+.18),At.rotation.x=-.58,y.add(At)}i.add(y)}function wl(i,t,e,n,o,s,r){const a=new pe;a.position.set(t,o,s),S(a,.05,.26,.05,r.iron,0,-.04,.03),S(a,.04,.04,n,r.iron,e*.06,.06,n*.5);const l=new k(new he(.03,.24,.03),r.iron);l.position.set(e*.04,-.03,n*.36),l.rotation.x=.72,a.add(l);const u=e*.06,d=n-.04,h=new k(new ln(.17,.14,4),r.iron);h.rotation.y=Math.PI/4,h.position.set(u,0,d),a.add(h);const c=new bt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),f=new k(new he(.16,.21,.16),c);f.position.set(u,-.15,d),a.add(f);const g=new gi(16758880,0,18,1.7);return g.position.set(u,-.19,d+.14),a.add(g),i.add(a),{glassMat:c,light:g}}function $g(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let u=-1/0;const d=t.parts.find(z=>z.id.endsWith("_part1")),h=t.parts.find(z=>z.id.endsWith("_part2")),c=t.parts.find(z=>z.id.endsWith("_part3")),f=t.parts.find(z=>z.id.endsWith("_part4"))||t.parts[0],g=t.parts.find(z=>z.id.endsWith("_part5")),x=t.parts.find(z=>z.id.endsWith("_part6")),m=new Set([f,g,x].filter(Boolean));let p=-1,y=-1;for(let z=0;z<f.exterior.length;z++){const at=f.exterior[z],vt=f.exterior[(z+1)%f.exterior.length],xt=vt[0]-at[0],gt=vt[1]-at[1],Ft=Math.hypot(xt,gt);-xt/(Ft||1)>.7&&Ft>y&&(y=Ft,p=z)}const M=f.exterior[p],v=f.exterior[(p+1)%f.exterior.length],C=v[0]-M[0],b=v[1]-M[1],E=Math.hypot(C,b),P=b/E,w=-C/E,_=e(v[0],v[1]),T=e(M[0],M[1]),I=Math.max(_,T)+9.55,F=Math.min(...[...m].flatMap(z=>z.exterior.map(([at,vt])=>e(at,vt))))-3.6,H=(h?Math.max(...h.exterior.map(([z,at])=>e(z,at))):8.73)+5.75,G=(c?Math.max(...c.exterior.map(([z,at])=>e(z,at))):8.89)+1.55,V=(d?Math.max(...d.exterior.map(([z,at])=>e(z,at))):7.99)+4.9,B=new bt({map:n.c12OchrePlaster.map,bumpMap:n.c12OchrePlaster.bumpMap,bumpScale:.055,roughness:.9,metalness:.01}),X=new bt({map:n.c12WarmStone.map,bumpMap:n.c12WarmStone.bumpMap,bumpScale:.14,roughness:.92,metalness:.02}),ct=jn(n.roofs[1],1,1);for(const z of t.parts){const at=z.exterior;if(!at||at.length<3)continue;const vt=at.map(([Rt,Wt])=>e(Rt,Wt)),xt=Math.min(...vt),gt=m.has(z),Ft=gt?F:xt-3.6;let Ct;gt?Ct=I:z===h?Ct=H:z===c?Ct=G:z===d?Ct=V:Ct=xt+4.5,Ct>u&&(u=Ct),ii(s,t.id,z);for(let Rt=0;Rt<at.length;Rt++){const Wt=at[Rt],ae=at[(Rt+1)%at.length],ce=Math.hypot(ae[0]-Wt[0],ae[1]-Wt[1]);if(ce<.05)continue;const de=z===f&&Rt===p,oe=`${z.id}_e${Rt}`,Xt=(ae[1]-Wt[1])/ce,Re=-(ae[0]-Wt[0])/ce,ge=(Wt[0]+ae[0])*.5,Te=(Wt[1]+ae[1])*.5,He=e(ge,Te),Oe=de?3.2:3.6,Ye=de?B:X,Ue=cn(Wt,ae,Ft,Ct,Oe,!1),ke=new k(Ue,Ye);ke.castShadow=!0,ke.receiveShadow=!0,ke.userData={buildingId:t.id,wallKey:oe,isMainFacade:de},i.add(ke),o.push(ke);const nn=cn(Wt,ae,He-.15,Ct,Oe,!0),on=new k(nn,new bt({visible:!1}));on.position.set(Xt*.04,0,Re*.04),on.visible=!1,on.userData={buildingId:t.id,wallKey:oe,isPhotoOverlay:!0},i.add(on);const sn=new pe;if(sn.userData={buildingId:t.id,wallKey:oe,isFacadeDetail:!0,isMainDetail:de},!de&&!(z===f&&Rt===3||z===g&&(Rt===0||Rt===2)||z===x&&Rt===0||z===c&&(Rt===1||Rt===2||Rt===3)||z===h&&(Rt===4||Rt===5)||z===d&&(Rt===1||Rt===2||Rt===3))&&!(z===f&&Rt===0||z===g&&Rt===3||z===x&&Rt===3)&&!(z===h&&Rt===1)&&!(z===c&&Rt===0)&&!(z===f&&Rt===2)&&ce>=3.8&&z!==c){const hn=(e(Wt[0],Wt[1])+e(ae[0],ae[1]))*.5;Wg(sn,Wt,ae,hn,Ct,Math.min(z.floors,3),n)}i.add(sn);const un={wallKey:oe,label:de?`Fachada principal (Sur) · ${ce.toFixed(1).replace(".",",")} m`:Xn(Xt,Re,ce),mesh:ke,overlayMesh:on,decGroup:sn,width:ce,height:Ct-(He-.15),midX:ge,midZ:Te,midGroundY:He,nx:Xt,nz:Re,hasPhoto:!1,photoDataUrl:null};r.set(oe,un),de&&(a=un)}}const $=a.decGroup,{fYaw:st,placeOnFacade:Q,groundAtS:rt}=gn(M,v,P,w,e),yt=Math.min(_,T)-.55,At=I-.36,wt=24,Ut=(At-yt)/wt;for(let z=0;z<wt;z++){const at=z%2===0?n.c12QuoinRed:n.c12WhiteTrim,vt=yt+(z+.5)*Ut,xt=Ut*.99,gt=Q(0,vt,0);S(gt,.62,xt,.09,at,.31,0,.04,!0),S(gt,.09,xt,.3,at,-.02,0,-.1,!0),$.add(gt);const Ft=Q(1,vt,0);S(Ft,.62,xt,.09,at,-.31,0,.04,!0),S(Ft,.09,xt,.3,at,.02,0,-.1,!0),$.add(Ft)}const ut=I-6.32,K=I-3.22,D=Q(.5,ut,.035);S(D,E-1.2,.22,.06,n.c12ImpostaMat,0,0,0),$.add(D);const dt=Q(.5,K,.035);S(dt,E-1.2,.22,.06,n.c12ImpostaMat,0,0,0),$.add(dt);const et=Q(.5,I-.14,.24);S(et,E+.88,.16,.56,n.c12WhiteTrim,0,0,0),$.add(et);const mt=Q(.5,I-.42,.06),Tt=new k(new In(E-.1,.3),n.c12DentilMat);mt.add(Tt),$.add(mt);const Ht=Q(.5,I-.18,.48),Nt=new k(new ie(.055,.055,E+.96,8),n.c12GutterMetal);Nt.rotation.z=Math.PI/2,Ht.add(Nt),$.add(Ht);const L=rt(.946),R=I-.36,tt=R-(L-.1),pt=Q(.946,(R+L-.1)*.5,.11);pt.add(new k(new ie(.045,.045,tt,8),n.c12GutterMetal)),$.add(pt);const _t=Q(.946,I-.27,.29),ft=new k(new ie(.042,.042,.42,8),n.c12GutterMetal);ft.rotation.x=1.12,_t.add(ft),$.add(_t);const Yt=rt(.015),Ot=R-(Yt-.1),zt=Q(.015,(R+Yt-.1)*.5,.1);zt.add(new k(new ie(.036,.036,Ot,8),n.c12GutterMetal)),$.add(zt);const ne=I-4.76,Et=I-1.78,kt=[{s:.13,gw:1.04,gh:1.46,uw:1.04,uh:1.96},{s:.265,gw:1.04,gh:1.46,uw:1.04,uh:1.96},{s:.685,gw:1.12,gh:1.48,uw:1.12,uh:1.96},{s:.84,gw:1.44,gh:1.52,uw:1.46,uh:2.02}];for(const z of kt){const at=Q(z.s,rt(z.s)+1.48,.02);Br(at,z.gw,z.gh,!1,n),$.add(at);const vt=Q(z.s,ne,.02);Br(vt,z.uw,z.uh,!0,n),$.add(vt);const xt=Q(z.s,Et,.02);Br(xt,z.uw,z.uh,!0,n),$.add(xt)}const Kt=.475,se=rt(Kt),Bt=Q(Kt,se,.02),it=1.22,Dt=2.34;S(Bt,.2,Dt+.14,.14,n.c12DoorStone,-it*.5-.1,(Dt+.14)*.5-.12,.06,!0),S(Bt,.2,Dt+.14,.14,n.c12DoorStone,it*.5+.1,(Dt+.14)*.5-.12,.06,!0),S(Bt,it+.4,.22,.15,n.c12DoorStone,0,Dt+.02,.065,!0),S(Bt,it,Dt,.05,n.belfryDark,0,Dt*.5-.1,.032),S(Bt,it-.1,Dt-.08,.05,n.c12DarkTimber,0,Dt*.5-.1,.045),S(Bt,it*.5-.12,Dt*.42,.03,n.belfryDark,-it*.24,Dt*.65,.062),S(Bt,it*.5-.12,Dt*.42,.03,n.belfryDark,it*.24,Dt*.65,.062),S(Bt,it+.46,.18,.34,n.c12DoorStone,0,.02,.14,!0),S(Bt,.36,.18,.04,n.c12Plaque11A,0,Dt+.28,.055),$.add(Bt);const Mt=Q(Kt,ut+1.38,.02);Xg(Mt,1.46,2.46,n),$.add(Mt);const O=Q(Kt,K+1.32,.02);Yg(O,n),$.add(O);const lt=(M[0]-v[0])/E,J=(M[1]-v[1])/E,ot=-P,ht=-w,St=[...m].flatMap(z=>z.exterior);let Pt=1/0,Qt=-1/0,Zt=1/0,Vt=-1/0;for(const[z,at]of St){const vt=z*lt+at*J,xt=z*ot+at*ht;vt<Pt&&(Pt=vt),vt>Qt&&(Qt=vt),xt<Zt&&(Zt=xt),xt>Vt&&(Vt=xt)}const ue={cx:(Pt+Qt)*.5*lt+(Zt+Vt)*.5*ot,cz:(Pt+Qt)*.5*J+(Zt+Vt)*.5*ht,ux:lt,uz:J,vx:ot,vz:ht,lenU:Qt-Pt,lenV:Vt-Zt},Me=Math.min(3.5,Math.max(1.5,ue.lenV*.5*.64));Ri(i,ue,I,.64,ct,X,n,-1,!1),Sl(i,ue,(.24-.5)*ue.lenU,I,Me,X,ct,n,st),Sl(i,ue,(.77-.5)*ue.lenU,I,Me,X,ct,n,st);const me=(g&&r.get(`${g.id}_e3`)||a).decGroup,jt=[33.54,-37.32],le=[31.21,-27.17],Se=Math.hypot(le[0]-jt[0],le[1]-jt[1]),Le=(le[1]-jt[1])/Se,Gt=-(le[0]-jt[0])/Se,_e=gn(jt,le,Le,Gt,e),fe=_e.groundAtS(.42),be=I+2.45,Ne=_e.placeOnFacade(.42,(be+fe-.1)*.5,.1);Ne.add(new k(new ie(.045,.045,be-(fe-.1),8),n.c12GutterMetal)),me.add(Ne);const It=.62,$t=_e.groundAtS(It),Jt=_e.placeOnFacade(It,$t,.03);S(Jt,1.32,.2,.16,n.c12DoorStone,0,2.18,.05,!0),S(Jt,1.04,2.12,.08,n.belfryDark,0,1.02,.03),S(Jt,.96,2.04,.05,n.c12DarkTimber,0,1,.045),me.add(Jt);const xe=_e.groundAtS(.77),Pe=_e.placeOnFacade(.77,xe+1.35,.03);S(Pe,.4,.9,.08,n.c12DoorStone,0,0,.02),S(Pe,.26,.78,.08,n.belfryDark,0,0,.035),me.add(Pe);const Lt=_e.placeOnFacade(It,ne,.03);S(Lt,1.12,.16,.14,n.c12DoorStone,0,.9,.05,!0),S(Lt,1.12,.14,.18,n.c12DoorStone,0,-.88,.06,!0),S(Lt,.88,1.66,.07,n.belfryDark,0,0,.025),S(Lt,.78,1.56,.04,n.darkGlass,0,0,.04),S(Lt,.92,.03,.03,n.iron,0,-.45,.1),me.add(Lt);const A=_e.placeOnFacade(It,Et-.1,.03);S(A,1.32,.18,.15,n.c12DoorStone,0,1.08,.05,!0),S(A,1.1,2.04,.07,n.belfryDark,0,0,.025),S(A,1,1.94,.04,n.c12DarkTimber,0,0,.042),S(A,1.32,.11,.4,n.c12DoorStone,0,-1.04,.2,!0),S(A,1.26,.036,.036,n.iron,0,-.06,.36),S(A,1.26,.03,.03,n.iron,0,-.92,.36);for(let z=0;z<9;z++){const at=(z/8-.5)*1.18;S(A,.022,.94,.022,n.iron,at,-.52,.36)}for(const z of[-.61,.61])S(A,.03,.036,.36,n.iron,z,-.06,.18);me.add(A);const W=_e.placeOnFacade(.56,I+1.25,.03);S(W,.78,.14,.12,n.c12DoorStone,0,.55,.04),S(W,.6,.98,.07,n.belfryDark,0,0,.03),me.add(W);const j=_e.placeOnFacade(.96,_e.groundAtS(.96)+3.45,.04);l.push(wl(j,0,1,.58,0,0,n)),me.add(j);const nt=r.get(`${f.id}_e2`);if(nt){const z=f.exterior[2],at=f.exterior[3],vt=Math.hypot(at[0]-z[0],at[1]-z[1]),xt=gn(z,at,(at[1]-z[1])/vt,-(at[0]-z[0])/vt,e),gt=xt.placeOnFacade(.75,xt.groundAtS(.75)+3.85,.04);l.push(wl(gt,0,-1,.56,0,0,n)),nt.decGroup.add(gt)}if(h){const z=h.exterior[5],at=h.exterior[0],vt=Math.hypot(at[0]-z[0],at[1]-z[1]),xt=(at[0]-z[0])/vt,gt=(at[1]-z[1])/vt,Ft=-gt,Ct=xt;let Rt=1/0,Wt=-1/0,ae=1/0,ce=-1/0;for(const[Xt,Re]of h.exterior){const ge=Xt*xt+Re*gt,Te=Xt*Ft+Re*Ct;ge<Rt&&(Rt=ge),ge>Wt&&(Wt=ge),Te<ae&&(ae=Te),Te>ce&&(ce=Te)}const de={cx:(Rt+Wt)*.5*xt+(ae+ce)*.5*Ft,cz:(Rt+Wt)*.5*gt+(ae+ce)*.5*Ct,ux:xt,uz:gt,vx:Ft,vz:Ct,lenU:Wt-Rt,lenV:ce-ae};Ri(i,de,H,.62,ct,X,n,-1,!1);const oe=r.get(`${h.id}_e1`);if(oe){const Xt=h.exterior[1],Re=h.exterior[2],ge=Math.hypot(Re[0]-Xt[0],Re[1]-Xt[1]),Te=gn(Xt,Re,(Re[1]-Xt[1])/ge,-(Re[0]-Xt[0])/ge,e);for(const Ye of[.28,.72]){const Ue=Te.groundAtS(Ye),ke=Te.placeOnFacade(Ye,Ue+3.05,.03);S(ke,1.06,.16,.12,n.c12DoorStone,0,1,.04),S(ke,.94,1.85,.07,n.belfryDark,0,0,.03),S(ke,.88,1.78,.05,n.c12DarkTimber,0,0,.045),oe.decGroup.add(ke);const nn=Te.placeOnFacade(Ye,Ue+.9,.03);S(nn,.94,1.45,.07,n.belfryDark,0,0,.03),oe.decGroup.add(nn)}const He=Te.placeOnFacade(.5,H+.85,.03);S(He,.28,.72,.07,n.belfryDark,0,0,.03),oe.decGroup.add(He);const Oe=Te.placeOnFacade(.5,Te.groundAtS(.5)+.65,.35);S(Oe,ge*.82,.04,.04,n.iron,0,.5,0),S(Oe,ge*.82,.035,.035,n.iron,0,-.35,0);for(let Ye=0;Ye<19;Ye++){const Ue=(Ye/18-.5)*(ge*.8);S(Oe,.022,.88,.022,n.iron,Ue,.08,0)}oe.decGroup.add(Oe)}}if(c){const z=new an;c.exterior.forEach(([gt,Ft],Ct)=>{Ct===0?z.moveTo(gt,-Ft):z.lineTo(gt,-Ft)}),z.closePath();const at=new Yn(z);at.rotateX(-Math.PI/2);const vt=new k(at,n.c12DoorStone);vt.position.y=G+.02,vt.receiveShadow=!0,i.add(vt);const xt=r.get(`${c.id}_e0`);if(xt){const gt=c.exterior[0],Ft=c.exterior[1],Ct=Math.hypot(Ft[0]-gt[0],Ft[1]-gt[1]),Wt=gn(gt,Ft,(Ft[1]-gt[1])/Ct,-(Ft[0]-gt[0])/Ct,e).placeOnFacade(.5,G+.56,.08);S(Wt,Ct-.14,.04,.04,n.iron,0,.52,0),S(Wt,Ct-.14,.035,.035,n.iron,0,-.46,0);const ae=15;for(let ce=0;ce<ae;ce++){const de=(ce/(ae-1)-.5)*(Ct-.24);S(Wt,.024,1.06,.024,n.iron,de,.02,0)}xt.decGroup.add(Wt)}}return d&&ts(i,d.exterior,V,ct,3.2),{walls:r,mainFacade:a,buildingMaxY:Math.max(u,I+3.4),lanternRefs:l,customFocus:{x:30.8,z:-18.5,lookX:24,lookZ:-30.5,pitch:.26},customStyleLabel:"Arquitectura real modelada en 3D (fachada ocre, esquinales rojo/blanco, galería y buhardillas)"}}function qg(i,t,e,n,o,s,r){const[a,l]=t,[u,d]=e,h=u-a,c=d-l,f=Math.hypot(h,c);if(f<3.8||s<1)return;const g=c/f,x=-h/f,m=Math.atan2(g,x),p=Math.max(1,Math.min(3,Math.floor((f-1.8)/4.2)));for(let y=1;y<Math.min(s,3);y++){const M=n+y*2.95+.5;if(!(M+.95>o))for(let v=0;v<p;v++){const C=(v+1)/(p+1),b=new pe;b.position.set(a+h*C+g*.03,M,l+c*C+x*.03),b.rotation.y=m,S(b,1,1.32,.08,r.c13CutStone,0,0,.02),S(b,.74,1.08,.05,r.c13WoodFrame,0,0,.055),S(b,.58,.92,.04,r.darkGlass,0,0,.072),i.add(b)}}}function Zg(i,t,e,n){const o=new pe;S(o,.06,.34,.05,n.iron,0,-.05,.03),S(o,.04,.04,e,n.iron,t*.04,.08,e*.5);const s=new k(new he(.028,.32,.028),n.iron);s.position.set(t*.03,-.05,e*.36),s.rotation.x=.76,o.add(s);const r=t*.04,a=e-.04,l=new k(new Di(.07,.012,6,12),n.iron);l.rotation.y=Math.PI/2,l.position.set(r,-.01,e*.24),o.add(l);const u=new k(new ln(.19,.16,4),n.iron);u.rotation.y=Math.PI/4,u.position.set(r,.02,a),o.add(u);const d=new bt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),h=new k(new ie(.11,.08,.26,4),d);h.rotation.y=Math.PI/4,h.position.set(r,-.15,a),o.add(h);const c=new k(new ie(.085,.04,.06,4),n.iron);c.rotation.y=Math.PI/4,c.position.set(r,-.3,a),o.add(c);const f=new gi(16758880,0,20,1.65);return f.position.set(r,-.22,a+.2),o.add(f),i.add(o),{glassMat:d,light:f}}function Jg(i,t,e,n,o){S(i,.16,.1,.56,o,t,e+.1,n,!0),S(i,.15,.1,.4,o,t,e,n-.08,!0),S(i,.14,.09,.24,o,t,e-.09,n-.16,!0)}function bl(i,t,e,n,o,s,r){S(i,t,.12,e,r.c13CutStone,0,-.06,e*.5+.02,!0,!0);for(let g=0;g<s;g++){const x=s===2?g===0?-t*.31:t*.31:(g-1)*(t*.33);Jg(i,x,-.26,e*.48,r.c13CutStone)}const a=o*.5;S(i,n+.22,.14,.12,r.c13CutStone,0,o+.06,.04,!0),S(i,n+.08,o+.04,.06,r.belfryDark,0,a,.025),S(i,.06,o,.07,r.c13WoodFrame,-n*.5+.03,a,.04),S(i,.06,o,.07,r.c13WoodFrame,n*.5-.03,a,.04);const l=o*.88,u=r.c13RolledShutter.clone();u.map=r.c13RolledShutter.map.clone(),u.map.repeat.set(1,1.8),u.map.needsUpdate=!0,S(i,n-.1,l,.05,u,0,o-l*.5,.045),S(i,n-.1,o-l+.04,.04,r.darkGlass,0,(o-l)*.5,.042);const d=.96,h=e-.02,c=t-.06;S(i,c,.034,.034,r.iron,0,d,h),S(i,c,.024,.024,r.iron,0,d-.16,h),S(i,c,.026,.026,r.iron,0,.19,h),S(i,c,.028,.028,r.iron,0,.04,h);const f=Math.max(9,Math.round(c*6.5));for(let g=0;g<f;g++){const x=(g/(f-1)-.5)*(c-.06);if(S(i,.018,d-.04,.018,r.iron,x,d*.5,h),g<f-1&&g%2===0){const m=x+(c-.06)/((f-1)*2),p=new k(new Di(.052,.008,5,10),r.iron);p.position.set(m,.115,h),i.add(p)}}for(const g of[-c*.5+.01,c*.5-.01]){S(i,.026,.032,e-.04,r.iron,g,d,e*.5+.01),S(i,.022,.024,e-.04,r.iron,g,.19,e*.5+.01);for(let x=0;x<4;x++){const m=.14+x/3*(e-.2);S(i,.018,d-.04,.018,r.iron,g,d*.5,m)}}}function Gr(i,t,e,n,o){if(S(i,t+.18,.12,.16,o.c13CutStone,0,-e*.5-.05,.06,!0),S(i,t+.18,.13,.11,o.c13CutStone,0,e*.5+.06,.035,!0),S(i,t,e,.06,o.belfryDark,0,0,.022),S(i,t-.04,.06,.06,o.c13WoodFrame,0,e*.5-.03,.045),S(i,t-.04,.06,.06,o.c13WoodFrame,0,-e*.5+.03,.045),S(i,.06,e-.06,.06,o.c13WoodFrame,-t*.5+.03,0,.045),S(i,.06,e-.06,.06,o.c13WoodFrame,t*.5-.03,0,.045),S(i,t-.14,e-.12,.03,o.darkGlass,0,0,.04),S(i,.04,e-.12,.045,o.c13WoodFrame,0,0,.056),S(i,t-.14,.036,.045,o.c13WoodFrame,0,-e*.08,.056),n>0){const s=e*n,r=o.c13RolledShutter.clone();r.map=o.c13RolledShutter.map.clone(),r.map.repeat.set(1,Math.max(.6,n*1.6)),r.map.needsUpdate=!0,S(i,t-.08,s,.045,r,0,e*.5-s*.5,.064)}}function Kg(i,t,e,n,o,s){const a=t.lenU*.5+.58,l=t.lenV*.5+.58,u=Math.max(1.2,a-l),d=(At,wt,Ut)=>[t.cx+At*t.ux+wt*t.vx,Ut,t.cz+At*t.uz+wt*t.vz],h=d(-u,0,e+n),c=d(+u,0,e+n),f=d(-a,+l,e-.14),g=d(-a,-l,e-.14),x=d(+a,+l,e-.14),m=d(+a,-l,e-.14),p=Math.hypot(l,n+.14),y=a*2/3,M=u*2/3,v=l*2/3,C=p/2.4,b=(y-M)*.5,E=new $e,P=new Float32Array([...g,...f,...h,...x,...m,...c,...f,...x,...c,...f,...c,...h,...m,...g,...h,...m,...h,...c]),w=new Float32Array([0,0,v,0,v*.5,C,0,0,v,0,v*.5,C,0,0,y,0,b+M,C,0,0,b+M,C,b,C,0,0,y,0,b+M,C,0,0,b+M,C,b,C]);E.setAttribute("position",new Ie(P,3)),E.setAttribute("uv",new Ie(w,2)),E.computeVertexNormals();const _=o.clone();_.side=en;const T=new k(E,_);T.castShadow=!0,T.receiveShadow=!0,i.add(T);const I=(At,wt,Ut,ut=s.iron)=>{const K=new Z(...At),D=new Z(...wt),dt=new Z().subVectors(D,K),et=new k(new ie(Ut,Ut,dt.length()+.08,6),ut);et.position.copy(K).add(D).multiplyScalar(.5),et.quaternion.setFromUnitVectors(new Z(0,1,0),dt.normalize()),i.add(et)};I(h,c,.11,s.darkTimber),I(h,g,.075,s.darkTimber),I(h,f,.075,s.darkTimber),I(c,m,.075,s.darkTimber),I(c,x,.075,s.darkTimber),I(g,f,.06,s.iron),I(f,x,.055,s.iron);const U=new pe;U.position.set(t.cx,e-.11,t.cz),U.rotation.y=Math.atan2(-t.uz,t.ux),S(U,t.lenU+.58*1.9,.12,t.lenV+.58*1.9,s.darkTimber,0,0,0,!1,!0),i.add(U);const F=-a+1.45,Y=d(F,.05,e+.56),H=new pe;H.position.set(Y[0],Y[1],Y[2]),H.rotation.y=Math.atan2(-t.ux,-t.uz);const N=1.72,G=1.24,q=1.9;S(H,N,G,q,s.c13DormerPlaster,0,G*.5,-q*.35,!0,!0);const V=q*.15;S(H,1.02,.86,.06,s.c13WoodFrame,0,G*.52,V+.01),S(H,.82,.68,.04,s.darkGlass,0,G*.52,V+.032),S(H,.035,.68,.05,s.c13WoodFrame,0,G*.52,V+.048),S(H,1.12,.09,.12,s.c13CutStone,0,G*.52-.45,V+.04);const B=N*.5+.24,X=.52;for(const At of[-1,1]){const wt=Math.hypot(B,X),Ut=new k(new he(wt,.09,q+.42),_);Ut.position.set(At*B*.5,G+X*.5,-q*.32),Ut.rotation.z=-At*Math.atan2(X,B),Ut.castShadow=!0,H.add(Ut)}const ct=new an;ct.moveTo(-N*.5,0),ct.lineTo(N*.5,0),ct.lineTo(0,X-.04),ct.closePath();const $=new k(new Yn(ct),s.c13DormerPlaster);$.position.set(0,G,V+.01),H.add($),i.add(H);const st=d(-u+.6,-2.55,e+1.35),Q=new k(new ie(.11,.13,.9,8),s.iron);Q.position.set(st[0],st[1],st[2]),Q.castShadow=!0,i.add(Q);const rt=d(.6,-l+1.2,e+2.65),yt=new k(new ie(.02,.025,2.2,6),s.iron);yt.position.set(rt[0],rt[1],rt[2]),i.add(yt);for(const[At,wt]of[[.75,.9],[.45,.6]]){const Ut=new k(new he(wt,.022,.022),s.iron);Ut.position.set(rt[0],rt[1]+At,rt[2]),i.add(Ut)}}function jg(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let u=-1/0;const d=t.parts.find(Gt=>Gt.id.endsWith("_part1")),h=t.parts.find(Gt=>Gt.id.endsWith("_part2")),c=t.parts.find(Gt=>Gt.id.endsWith("_part3")),f=t.parts.find(Gt=>Gt.id.endsWith("_part4")),g=new Set([d,h,f].filter(Boolean));for(const Gt of t.parts)Gt.exterior&&Gt.exterior.length>=3&&ii(s,t.id,Gt);const x=d.exterior[3],m=h.exterior[4],p=m[0]-x[0],y=m[1]-x[1],M=Math.hypot(p,y),v=y/M,C=-p/M,b=x[0],E=x[1],P=p/M,w=y/M,_=(Gt,_e,fe)=>[b+Gt*P+_e*v,fe,E+Gt*w+_e*C],T=e(x[0],x[1]),I=e(m[0],m[1]),U=(T+I)*.5,F=Math.max(I,T)+7.6;u=F+3.2;const H=Math.min(...[...g].flatMap(Gt=>Gt.exterior.map(([_e,fe])=>e(_e,fe))))-3.6,N=19.45,G=22.35,q=-1.6,V=5.95,B=-9.6,X=Gt=>Gt>=q?G-(Gt-q)/(V-q)*(G-N):G-(q-Gt)/(q-B)*(G-N),ct=new bt({map:n.c13Limestone.map,bumpMap:n.c13Limestone.bumpMap,bumpScale:.12,roughness:.9,metalness:.02}),$=new bt({map:n.c13SidePlaster.map,bumpMap:n.c13SidePlaster.bumpMap,bumpScale:.04,roughness:.92,metalness:.01}),st=new bt({map:n.c13AshlarStair.map,bumpMap:n.c13AshlarStair.bumpMap,bumpScale:.11,roughness:.88,metalness:.02}),Q=new bt({map:n.c13BarnPlaster.map,bumpMap:n.c13BarnPlaster.bumpMap,bumpScale:.07,roughness:.93,metalness:.01}),rt=jn(n.c13WarmRoof,1,1),yt=(Gt,_e,fe,be,Ne,It,$t,Jt,xe=!1)=>{const Pe=Math.hypot(be[0]-fe[0],be[1]-fe[1]),Lt=(be[1]-fe[1])/Pe,A=-(be[0]-fe[0])/Pe,W=(fe[0]+be[0])*.5,j=(fe[1]+be[1])*.5,nt=e(W,j),z=cn(fe,be,Ne,It,Jt,!1),at=new k(z,$t);at.castShadow=!0,at.receiveShadow=!0,at.userData={buildingId:t.id,wallKey:Gt,isMainFacade:xe},i.add(at),o.push(at);const vt=cn(fe,be,nt-.15,It,Jt,!0),xt=new k(vt,new bt({visible:!1}));xt.position.set(Lt*.04,0,A*.04),xt.visible=!1,xt.userData={buildingId:t.id,wallKey:Gt,isPhotoOverlay:!0},i.add(xt);const gt=new pe;gt.userData={buildingId:t.id,wallKey:Gt,isFacadeDetail:!0,isMainDetail:xe},i.add(gt);const Ft={wallKey:Gt,label:_e,mesh:at,overlayMesh:xt,decGroup:gt,width:Pe,height:It-(nt-.15),midX:W,midZ:j,midGroundY:nt,nx:Lt,nz:A,hasPhoto:!1,photoDataUrl:null};return r.set(Gt,Ft),Ft};a=yt("main_front_nne",`Fachada principal (Norte) · ${M.toFixed(1).replace(".",",")} m`,x,m,H,F,ct,3.6,!0);const At=new Map([[d,new Set([3,4,5])],[f,new Set([1,2,3,4])],[h,new Set([2,3,4])]]);for(const Gt of[d,f,h]){const _e=Gt.exterior,fe=At.get(Gt);for(let be=0;be<_e.length;be++){if(fe.has(be))continue;const Ne=_e[be],It=_e[(be+1)%_e.length],$t=Math.hypot(It[0]-Ne[0],It[1]-Ne[1]);if($t<.05)continue;const Jt=(It[1]-Ne[1])/$t,xe=-(It[0]-Ne[0])/$t,Pe=Gt===d&&(be===1||be===2),Lt=yt(`${Gt.id}_e${be}`,Pe?`Fachada lateral Oeste · ${$t.toFixed(1).replace(".",",")} m`:Xn(Jt,xe,$t),Ne,It,H,F,Pe?$:ct,Pe?4.4:3.6,!1);if(Pe){const A=gn(Ne,It,Jt,xe,e),W=(e(Ne[0],Ne[1])+e(It[0],It[1]))*.5,j=A.placeOnFacade(.5,W+.15,.025);S(j,$t+.04,1.3,.04,n.c13PlinthGrey,0,0,0),Lt.decGroup.add(j);const nt=Math.max(4,Math.round($t/.85));for(let z=0;z<nt;z++){const at=(z+.5)/nt,vt=A.placeOnFacade(at,F-.34,.18);S(vt,.16,.22,.38,n.c13CutStone,0,.06,0,!0),S(vt,.14,.16,.22,n.c13CutStone,0,-.09,-.08,!0),Lt.decGroup.add(vt)}if(be===2){const at=A.groundAtS(.42);for(const Ct of[at+2.05,at+5.15]){const Rt=A.placeOnFacade(.42,Ct,.02);S(Rt,.92,1.38,.08,n.c13CutStone,0,0,.02),S(Rt,.72,1.18,.06,n.belfryDark,0,0,.04),S(Rt,.62,1.06,.04,n.darkGlass,0,0,.056),Lt.decGroup.add(Rt)}const vt=A.groundAtS(.06),xt=A.placeOnFacade(.06,vt+3.95,.04);l.push(Zg(xt,0,.62,n)),Lt.decGroup.add(xt);const gt=A.placeOnFacade(.09,vt+2.05,.03);S(gt,.34,.44,.14,n.c13MeterBox,0,0,.06,!0),Lt.decGroup.add(gt);const Ft=A.placeOnFacade(.06,vt+3.6,.04);Ft.add(new k(new ie(.025,.025,7.6,6),n.iron)),Lt.decGroup.add(Ft)}}else if($t>=4){const A=(e(Ne[0],Ne[1])+e(It[0],It[1]))*.5;qg(Lt.decGroup,Ne,It,A,F,3,n)}}}const wt=a.decGroup,Ut=gn(x,m,v,C,e),ut=U+3.68,K=U+1.3,D=Ut.placeOnFacade(.5,ut,.04);S(D,M+.12,.24,.09,n.c13CutStone,0,0,0,!0),wt.add(D);const dt=Ut.placeOnFacade(.5,F-.16,.06);S(dt,M+.18,.22,.13,n.c13CutStone,0,0,0,!0),wt.add(dt);const et=ut+.28,mt=Ut.placeOnFacade(.19,et,.01);bl(mt,1.48,.58,1.02,2.24,2,n),wt.add(mt);const Tt=Ut.placeOnFacade(.49,et+1.47,.01);Gr(Tt,1.04,1.54,.18,n),wt.add(Tt);const Ht=Ut.placeOnFacade(.78,et,.01);bl(Ht,2.08,.64,1.3,2.26,3,n),wt.add(Ht);const Nt=Ut.placeOnFacade(.19,K+1.05,.01);Gr(Nt,.84,2.1,0,n),wt.add(Nt);const L=Ut.placeOnFacade(.49,K,.01);S(L,1.24,.16,.12,n.c13CutStone,0,2.22,.04,!0),S(L,1.08,2.18,.06,n.belfryDark,0,1.09,.025),S(L,.98,1.98,.045,n.c13EntranceDoor,0,.99,.045),S(L,.025,1.94,.02,n.belfryDark,0,.99,.068),S(L,.04,.14,.04,n.iron,-.34,.98,.082),S(L,.98,.22,.035,n.darkGlass,0,2.02,.045),S(L,1.18,.1,.24,n.c13CutStone,0,.02,.1,!0),wt.add(L);const R=Ut.placeOnFacade(.78,K+.84,.01);Gr(R,1.12,1.58,.4,n),wt.add(R);const tt=Ut.placeOnFacade(.91,T+1.05,.02);S(tt,.42,.42,.06,n.c13CutStone,0,0,.01),S(tt,.34,.34,.04,n.c13MeterBox,0,0,.035),wt.add(tt);const pt=new pe,_t=1.38,ft=Math.min(T,I)-.55,Yt=(.08-.5)*M,Ot=(.34-.5)*M,zt=(.56-.5)*M,ne=(.76-.5)*M,Et=K+.56,kt=K-.88,Kt=new an;Kt.moveTo(Yt,ft),Kt.lineTo(ne,ft),Kt.lineTo(ne,kt),Kt.lineTo(zt,Et),Kt.lineTo(Ot,Et),Kt.lineTo(Yt,kt+.14),Kt.closePath();const se=new An(Kt,{depth:.28,bevelEnabled:!1}),Bt=se.attributes.position,it=se.attributes.uv;for(let Gt=0;Gt<Bt.count;Gt++)it.setXY(Gt,Bt.getX(Gt)/3,Bt.getY(Gt)/2.2);it.needsUpdate=!0;const Dt=new k(se,st);Dt.position.z=_t-.28,Dt.castShadow=!0,Dt.receiveShadow=!0,pt.add(Dt);const Mt=(Gt,_e,fe,be)=>{const Ne=fe-Gt,It=be-_e,$t=Math.hypot(Ne,It),Jt=new k(new he($t+.08,.11,.34),n.c13CutStone);Jt.position.set((Gt+fe)*.5,(_e+be)*.5+.04,_t-.14),Jt.rotation.z=Math.atan2(It,Ne),Jt.castShadow=!0,Jt.receiveShadow=!0,pt.add(Jt)};Mt(Yt,kt+.14,Ot,Et),Mt(Ot,Et,zt,Et),Mt(zt,Et,ne,kt);const O=zt-Ot;S(pt,O+.04,K-ft,_t-.26,st,(Ot+zt)*.5,(K+ft)*.5,(_t-.26)*.5,!0,!0),S(pt,O+.06,.09,_t-.24,n.c13CutStone,(Ot+zt)*.5,K-.02,(_t-.24)*.5,!1,!0);const lt=7,J=(ne-zt)/lt,ot=(K-T)/lt;for(let Gt=0;Gt<lt;Gt++){const _e=zt+(Gt+.5)*J,fe=K-(Gt+1)*ot;S(pt,J+.04,fe-ft,_t-.26,n.c13CutStone,_e,(fe+ft)*.5,(_t-.26)*.5,!0,!0)}const ht=6,St=(Ot-Yt)/ht,Pt=(K-I)/ht;for(let Gt=0;Gt<ht;Gt++){const _e=Ot-(Gt+.5)*St,fe=K-(Gt+1)*Pt;S(pt,St+.04,fe-ft,_t-.26,n.c13CutStone,_e,(fe+ft)*.5,(_t-.26)*.5,!0,!0)}S(pt,.38,kt+.16-ft,.38,n.c13CutStone,ne+.04,(kt+.16+ft)*.5,_t-.16,!0,!0),S(pt,.44,.09,.44,n.c13CutStone,ne+.04,kt+.2,_t-.16,!0);const Qt=Ut.placeOnFacade(.5,0,0);Qt.add(pt),wt.add(Qt);const Zt=-v,Vt=-C,ue=-P,Me=-w,te=[...g].flatMap(Gt=>Gt.exterior);let me=1/0,jt=-1/0,le=1/0,Se=-1/0;for(const[Gt,_e]of te){const fe=Gt*Zt+_e*Vt,be=Gt*ue+_e*Me;fe<me&&(me=fe),fe>jt&&(jt=fe),be<le&&(le=be),be>Se&&(Se=be)}const Le={cx:(me+jt)*.5*Zt+(le+Se)*.5*ue,cz:(me+jt)*.5*Vt+(le+Se)*.5*Me,ux:Zt,uz:Vt,vx:ue,vz:Me,lenU:jt-me,lenV:Se-le};if(Kg(i,Le,F,2.55,rt,n),c){const Gt=c.exterior,fe=Math.min(...Gt.map(([Ce,Xe])=>e(Ce,Xe)))-3.6;for(let Ce=0;Ce<Gt.length;Ce++){if(Ce===1)continue;const Xe=Gt[Ce],Ke=Gt[(Ce+1)%Gt.length],rn=Math.hypot(Ke[0]-Xe[0],Ke[1]-Xe[1]);if(rn<.05)continue;const un=(Ke[1]-Xe[1])/rn,hn=-(Ke[0]-Xe[0])/rn;if(Ce===2){const fn=X(0);yt(`${c.id}_e2`,Xn(un,hn,rn),Xe,Ke,fe,fn,ct,3.6);continue}if(Ce===3){const fn=X(5.32),_n=gn(Xe,Ke,un,hn,e),kn=_n.groundAtS(.5),vn=18.02,ye=yt(`${c.id}_e3`,`Pajar / cobertizo (Oeste) · ${rn.toFixed(1).replace(".",",")} m`,Xe,Ke,vn,fn,Q,4),ee=1.35,Ee=[Xe[0]-un*ee,Xe[1]-hn*ee],De=[Ke[0]-un*ee,Ke[1]-hn*ee],Ae=cn(Ee,De,fe,vn+.05,3.5,!1),Sn=new k(Ae,ct);Sn.receiveShadow=!0,Sn.castShadow=!0,i.add(Sn);for(const[y0,S0]of[[Xe,Ee],[De,Ke]]){const w0=cn(y0,S0,fe,vn+.05,3.5,!1),er=new k(w0,st);er.material=st.clone(),er.material.side=en,i.add(er)}const wn=_n.placeOnFacade(.5,vn,-.45);S(wn,rn+.14,.24,1.55,n.darkTimber,0,-.1,0,!0,!0),S(wn,rn+.18,.09,.36,rt,0,.05,.62,!0),ye.decGroup.add(wn);const Pn=_n.placeOnFacade(.76,vn+1.5,.02);S(Pn,2.55,3.1,.06,ct,0,0,0),ye.decGroup.add(Pn);const Nn=_n.placeOnFacade(.31,vn+.88,.03);S(Nn,.88,1.76,.08,n.belfryDark,0,0,.01),S(Nn,.78,1.66,.05,n.c13BarnWood,0,0,.045,!0),S(Nn,.96,.14,.12,n.darkTimber,0,.92,.04),ye.decGroup.add(Nn);const bn=_n.placeOnFacade(.72,vn+1.08,.05);S(bn,1.88,2.18,.09,n.belfryDark,0,0,.01),S(bn,.9,2.08,.05,n.c13BarnWood,-.45,0,.045);const $n=new pe;$n.position.set(.92,0,.08),$n.rotation.y=-.28,S($n,.84,2.06,.055,n.c13GreenShutter,.42,0,0,!0),S($n,.84,.08,.07,n.c13WoodFrame,.42,.72,.01),S($n,.84,.08,.07,n.c13WoodFrame,.42,-.72,.01),bn.add($n),S(bn,2.04,.16,.14,n.darkTimber,0,1.15,.04),ye.decGroup.add(bn);const Lo=new bt({color:13617332,roughness:.72}),js=_n.placeOnFacade(.22,kn+1.55,-ee+.04);S(js,.76,.84,.06,n.c13CutStone,0,0,.01),S(js,.56,.64,.04,Lo,0,0,.04),ye.decGroup.add(js);const es=_n.placeOnFacade(.68,kn+1.05,-ee+.04);S(es,1.12,2.08,.07,n.c13BarnWood,0,0,.03),S(es,.58,.68,.06,n.c13CutStone,-.98,.42,.02),S(es,.42,.52,.05,Lo,-.98,.42,.045),ye.decGroup.add(es);const nc=_n.placeOnFacade(.06,(vn+fe)*.5,-.25);S(nc,.62,vn-fe,.72,ct,0,0,0,!0,!0),ye.decGroup.add(nc);const Qs=[_(10.66,5.32,fn-.05),_(10.93,0,fn-.05),_(10.93,0,X(0)+.04)],ns=new $e;ns.setAttribute("position",new Ie(new Float32Array([...Qs[0],...Qs[1],...Qs[2]]),3)),ns.setAttribute("uv",new Ie(new Float32Array([0,0,1.8,0,1.8,.9]),2)),ns.computeVertexNormals();const ic=ct.clone();ic.side=en;const tr=new k(ns,ic);tr.castShadow=!0,tr.receiveShadow=!0,i.add(tr);continue}const Hn=yt(`${c.id}_e${Ce}`,Xn(un,hn,rn),Xe,Ke,fe,N,ct,3.6);if(Ce===4){const fn=gn(Xe,Ke,un,hn,e),_n=N,kn=N-1.25,vn=fn.placeOnFacade(.5,(_n+kn)*.5,.025);S(vn,rn+.04,_n-kn,.04,Q,0,0,0),Hn.decGroup.add(vn);for(const ye of[.34,.68]){const ee=fn.groundAtS(ye),Ee=fn.placeOnFacade(ye,ee+1.55,.03);S(Ee,.96,.96,.08,n.c13CutStone,0,0,.01),S(Ee,.72,.72,.06,n.belfryDark,0,0,.04),Hn.decGroup.add(Ee)}}}const be=new $e,Ne=new Float32Array([..._(22.92,5.84,N),..._(23.07,-9.28,N),..._(23,q,G)]);be.setAttribute("position",new Ie(Ne,3)),be.setAttribute("uv",new Ie(new Float32Array([0,0,4.2,0,2.1,1]),2)),be.computeVertexNormals();const It=ct.clone();It.side=en,i.add(new k(be,It));const $t=new $e,Jt=new Float32Array([..._(9.43,0,N),..._(9.71,-9.41,N),..._(9.6,q,G)]);$t.setAttribute("position",new Ie(Jt,3)),$t.setAttribute("uv",new Ie(new Float32Array([0,0,2.6,0,1.3,1]),2)),$t.computeVertexNormals(),i.add(new k($t,It));const xe=(Ce,Xe,Ke,rn,un,hn)=>{const Hn=_(Ce,Ke,un),fn=_(Xe,Ke,un),_n=_(Xe,rn,hn),kn=_(Ce,rn,hn),vn=new $e;vn.setAttribute("position",new Ie(new Float32Array([...Hn,...fn,..._n,...Hn,..._n,...kn]),3));const ye=Math.abs(Xe-Ce)/3,ee=Math.hypot(rn-Ke,hn-un)/2.4;vn.setAttribute("uv",new Ie(new Float32Array([0,0,ye,0,ye,ee,0,0,ye,ee,0,ee]),2)),vn.computeVertexNormals();const Ee=rt.clone();Ee.side=en;const De=new k(vn,Ee);De.castShadow=!0,De.receiveShadow=!0,i.add(De)};xe(10.45,23.45,V+.25,q,N-.14,G),xe(10.45,23.45,q,B-.2,G,N-.14),xe(9.35,10.65,.25,q,X(.25),G),xe(9.35,10.65,q,B-.2,G,N-.14);const Pe=new Z(..._(9.35,q,G+.05)),Lt=new Z(..._(23.45,q,G+.05)),A=new Z().subVectors(Lt,Pe),W=new k(new ie(.11,.11,A.length(),6),n.darkTimber);W.position.copy(Pe).add(Lt).multiplyScalar(.5),W.quaternion.setFromUnitVectors(new Z(0,1,0),A.normalize()),i.add(W);const j=1.25,nt=10.66,z=9.46,at=5.26,vt=5.32,xt=18,gt=e(..._(at,vt,0).filter((Ce,Xe)=>Xe!==1)),Ft=Math.min(gt,e(..._(nt,vt,0).filter((Ce,Xe)=>Xe!==1)))-.6,Ct=new pe,Rt=_(at,vt,0);Ct.position.set(Rt[0],0,Rt[2]),Ct.rotation.y=Math.atan2(-w,P);const Wt=nt-at,ae=nt-z,ce=z-at,de=new an;de.moveTo(0,Ft),de.lineTo(Wt,Ft),de.lineTo(Wt,xt),de.lineTo(ce,xt),de.lineTo(0,gt+.14),de.closePath();const oe=new An(de,{depth:j,bevelEnabled:!1}),Xt=oe.attributes.position,Re=oe.attributes.uv;for(let Ce=0;Ce<Xt.count;Ce++)Re.setXY(Ce,Xt.getX(Ce)/3.8,Xt.getY(Ce)/3.4);Re.needsUpdate=!0;const ge=new k(oe,Q);ge.castShadow=!0,ge.receiveShadow=!0,Ct.add(ge);const Te=14,He=ce/Te,Oe=(xt-gt)/Te;for(let Ce=0;Ce<Te;Ce++){const Xe=gt+(Ce+1)*Oe;S(Ct,He+.04,.11,j-.04,n.c13CutStone,(Ce+.5)*He,Xe-.02,j*.5,!1,!0)}S(Ct,ae+.04,.11,j+.02,n.c13CutStone,ce+ae*.5,xt-.02,j*.5,!0,!0);const Ye=.96,Ue=.04,ke=(Ce,Xe,Ke,rn,un=.032)=>{const hn=Ke-Ce,Hn=rn-Xe,fn=new k(new he(Math.hypot(hn,Hn)+.04,un,un),n.iron);fn.position.set((Ce+Ke)*.5,(Xe+rn)*.5,Ue),fn.rotation.z=Math.atan2(Hn,hn),fn.castShadow=!0,Ct.add(fn)};ke(0,gt+.14+Ye,ce,xt+Ye,.038),ke(0,gt+.28,ce,xt+.14,.026),ke(ce,xt+Ye,Wt,xt+Ye,.038),ke(ce,xt+.14,Wt,xt+.14,.026);const nn=24;for(let Ce=0;Ce<nn;Ce++){const Xe=Ce/(nn-1)*Wt,Ke=Xe<=ce?gt+.14+Xe/ce*(xt-gt):xt;S(Ct,.022,Ye,.022,n.iron,Xe,Ke+Ye*.5,Ue)}S(Ct,.28,1.48,.28,n.c13CutStone,-.14,gt+.38,Ue+.12,!0);const on=j+.04,sn=1.12,Qn=on+sn*.5;S(Ct,.032,.036,sn,n.iron,-.14,gt+.98,Qn),S(Ct,.032,.032,sn,n.iron,-.14,gt+.12,Qn);for(let Ce=0;Ce<8;Ce++){const Xe=on+.06+Ce/7*(sn-.12);S(Ct,.02,1.16,.02,n.iron,-.14,gt+.42,Xe)}i.add(Ct)}return{walls:r,mainFacade:a,buildingMaxY:u,lanternRefs:l,customFocus:{x:-11.4,z:28.6,lookX:-5,lookZ:42,pitch:.24},customStyleLabel:"Arquitectura real modelada en 3D (piedra caliza, doble escalinata, balcones, buhardilla y pajar con escalera exterior)"}}function Qg(i,t,e,n,o,s,r){const[a,l]=t,[u,d]=e,h=u-a,c=d-l,f=Math.hypot(h,c);if(f<3.6||s<1)return;const g=c/f,x=-h/f,m=Math.atan2(g,x),p=Math.max(1,Math.min(3,Math.floor((f-1.6)/3.8)));for(let y=1;y<Math.min(s,3);y++){const M=n+y*2.95+.65;if(!(M+.95>o))for(let v=0;v<p;v++){const C=(v+1)/(p+1),b=new pe;b.position.set(a+h*C+g*.03,M,l+c*C+x*.03),b.rotation.y=m,S(b,1.02,1.32,.08,r.c14CutStone,0,0,.03),S(b,.78,1.06,.06,r.c14WarmSlats,0,0,.06),i.add(b)}}}function t1(i,t,e,n,o,s){const r=new pe;r.position.set(t,e,n);const a=new k(new ie(.48,.72,3.2,14),o);a.position.y=1.1,a.castShadow=!0,a.receiveShadow=!0,r.add(a);const l=new k(new ie(.42,.44,.44,12),s);l.position.y=2.86,r.add(l);const u=new k(new ie(.56,.5,.14,14),o);u.position.y=2.64,r.add(u);for(let m=0;m<6;m++){const p=m/6*Math.PI*2,y=Math.cos(p)*.47,M=Math.sin(p)*.47;for(const v of[-.42,.42]){const C=new k(new he(.08,.48,.08),o);C.position.set(y,2.86,M),C.rotation.y=-p,C.rotation.x=v,r.add(C)}}const d=new k(new ie(.78,.84,.18,14),o);d.position.y=3.16,d.castShadow=!0,r.add(d);const h=new k(new ie(.42,.78,.22,14),o);h.position.y=3.34,h.castShadow=!0,r.add(h);const c=new k(new ie(.14,.18,.24,10),o);c.position.y=3.55,r.add(c);const f=new k(new ie(.075,.12,.26,10),o);f.position.y=3.78,r.add(f);const g=new k(new ln(.13,.36,10),o);g.position.y=4.06,r.add(g);const x=new k(new mn(.08,8,8),o);x.position.y=4.24,r.add(x),i.add(r)}function e1(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let u=-1/0;const d=t.parts.find(Lt=>Lt.id.endsWith("_part1"))||t.parts[0],h=t.parts.find(Lt=>Lt.id.endsWith("_part2")),c=t.parts.find(Lt=>Lt.id.endsWith("_part3")),f=t.parts.find(Lt=>Lt.id.endsWith("_part4")),g=t.parts.find(Lt=>Lt.id.endsWith("_part5")),x=t.parts.find(Lt=>Lt.id.endsWith("_part6")),m=t.parts.find(Lt=>Lt.id.endsWith("_part7")),p=new Set([d,h,c].filter(Boolean));let y=-1,M=-1;for(let Lt=0;Lt<d.exterior.length;Lt++){const A=d.exterior[Lt],W=d.exterior[(Lt+1)%d.exterior.length],j=W[0]-A[0],nt=W[1]-A[1],z=Math.hypot(j,nt);nt/(z||1)<-.7&&z>M&&(M=z,y=Lt)}const v=d.exterior[y],C=d.exterior[(y+1)%d.exterior.length],b=C[0]-v[0],E=C[1]-v[1],P=Math.hypot(b,E),w=E/P,_=-b/P,T=e(C[0],C[1]),I=e(v[0],v[1]),U=Math.max(T,I)+9.15,F=12.15,Y=14.95,H=15.58,N=new bt({map:n.c14Stone.map,bumpMap:n.c14Stone.bumpMap,bumpScale:.14,roughness:.92,metalness:.02}),G=jn(n.c14DarkRoof,1,1),q=jn(n.roofs[1],1,1);for(const Lt of t.parts){const A=Lt.exterior;if(!A||A.length<3)continue;const W=A.map(([xt,gt])=>e(xt,gt)),j=Math.min(...W),nt=Math.max(...W),z=Lt===g,at=z?F:j-3.6;let vt;p.has(Lt)?vt=U:Lt===f||z?vt=Y:Lt===x?vt=H:vt=nt+3,vt>u&&(u=vt),z||ii(s,t.id,Lt);for(let xt=0;xt<A.length;xt++){const gt=A[xt],Ft=A[(xt+1)%A.length],Ct=Math.hypot(Ft[0]-gt[0],Ft[1]-gt[1]);if(Ct<.05||z&&(xt===1||xt===3))continue;const Rt=Lt===d&&xt===y,Wt=`${Lt.id}_e${xt}`,ae=(Ft[1]-gt[1])/Ct,ce=-(Ft[0]-gt[0])/Ct,de=(gt[0]+Ft[0])*.5,oe=(gt[1]+Ft[1])*.5,Xt=e(de,oe),Re=cn(gt,Ft,at,vt,3.6,!1),ge=new k(Re,N);ge.castShadow=!0,ge.receiveShadow=!0,ge.userData={buildingId:t.id,wallKey:Wt,isMainFacade:Rt},i.add(ge),o.push(ge);const Te=cn(gt,Ft,z?F:Xt-.15,vt,3.6,!0),He=new k(Te,new bt({visible:!1}));He.position.set(ae*.04,0,ce*.04),He.visible=!1,He.userData={buildingId:t.id,wallKey:Wt,isPhotoOverlay:!0},i.add(He);const Oe=new pe;if(Oe.userData={buildingId:t.id,wallKey:Wt,isFacadeDetail:!0,isMainDetail:Rt},!Rt&&!z&&Ct>=3.6&&!(Lt===d&&xt===4||Lt===h&&(xt===1||xt===3)||Lt===c&&xt===2||Lt===f&&(xt===0||xt===1||xt===3)||Lt===x&&(xt===2||xt===4||xt===5)||Lt===m&&xt===0)){const ke=(e(gt[0],gt[1])+e(Ft[0],Ft[1]))*.5;Qg(Oe,gt,Ft,ke,vt,Math.min(Lt.floors,3),n)}i.add(Oe);const Ye={wallKey:Wt,label:Rt?`Fachada principal (Oeste) · ${Ct.toFixed(1).replace(".",",")} m`:Xn(ae,ce,Ct),mesh:ge,overlayMesh:He,decGroup:Oe,width:Ct,height:vt-(z?F:Xt-.15),midX:de,midZ:oe,midGroundY:Xt,nx:ae,nz:ce,hasPhoto:!1,photoDataUrl:null};r.set(Wt,Ye),Rt&&(a=Ye)}}const V=a.decGroup,{placeOnFacade:B,groundAtS:X}=gn(v,C,w,_,e),ct=T-.3,$=U-.35,st=13,Q=($-ct)/st;for(let Lt=0;Lt<st;Lt++){const A=Lt%2===0?.44:.28,W=ct+(Lt+.5)*Q,j=B(.018,W,.035);S(j,A,Q*.86,.08,n.c14CutStone,0,0,0,!0),V.add(j)}const rt=$-ct,yt=B(.015,(ct+$)*.5,.12),At=new k(new ie(.044,.044,rt,8),n.iron);yt.add(At),V.add(yt);const wt=B(.03,U-3.55,.05);S(wt,.05,.24,.05,n.iron,0,-.04,.04),S(wt,.04,.04,.56,n.iron,-.08,.06,.28);const Ut=new k(new ln(.18,.14,4),n.iron);Ut.rotation.y=Math.PI/4,Ut.position.set(-.08,0,.52),wt.add(Ut);const ut=new bt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),K=new k(new he(.16,.2,.16),ut);K.position.set(-.08,-.14,.52),wt.add(K);const D=new gi(16758880,0,18,1.7);D.position.set(-.08,-.18,.65),wt.add(D),V.add(wt),l.push({glassMat:ut,light:D});for(let Lt=0;Lt<18;Lt++){const A=.04+Lt/17*.92,W=B(A,U-.28,.18);S(W,.17,.18,.44,n.c14CutStone,0,.06,.02,!0),S(W,.16,.14,.28,n.c14CutStone,0,-.08,-.05,!0),V.add(W)}const dt=U-4.7,et=U-1.85,mt=X(.19),Tt=B(.19,mt+1.15,.03);S(Tt,.22,.62,.08,n.c14CutStone,0,0,.01),S(Tt,.12,.5,.09,n.belfryDark,0,0,.02),V.add(Tt);const Ht=B(.14,dt,.02);S(Ht,1.06,.22,.16,n.c14CutStone,0,.88,.05,!0),S(Ht,1.04,.12,.2,n.c14CutStone,0,-.84,.07,!0),S(Ht,.88,1.58,.06,n.c14WarmSlats,0,0,.03),V.add(Ht);const Nt=X(.4),L=B(.4,Nt,.03);S(L,1.52,2.24,.08,n.belfryDark,0,1.02,.02),S(L,.32,1.52,.26,n.c14CutStone,-.9,.72,.08,!0),S(L,.32,1.52,.26,n.c14CutStone,.9,.72,.08,!0),S(L,.42,.15,.32,n.c14CutStone,-.9,1.5,.09,!0),S(L,.42,.15,.32,n.c14CutStone,.9,1.5,.09,!0);const R=new an;R.absarc(0,0,1.06,0,Math.PI,!1),R.lineTo(-.74,0),R.absarc(0,0,.74,Math.PI,0,!0),R.closePath();const tt=new An(R,{depth:.26,bevelEnabled:!1,curveSegments:20}),pt=new k(tt,n.c14CutStone);pt.position.set(0,1.52,-.05),pt.castShadow=!0,pt.receiveShadow=!0,L.add(pt),S(L,2.26,.18,.3,n.c14CutStone,0,2.66,.1,!0);for(const Lt of[-.9,.9]){S(L,.32,.16,.28,n.c14CutStone,Lt,2.82,.09,!0);const A=new k(new ln(.18,.62,4),n.c14CutStone);A.rotation.y=Math.PI/4,A.position.set(Lt,3.2,.09),A.castShadow=!0,L.add(A);const W=new k(new mn(.055,7,7),n.c14CutStone);W.position.set(Lt,3.53,.09),L.add(W)}S(L,.34,.34,.14,n.c14CutStone,0,2.98,.08,!0),V.add(L);const _t=B(.4,dt,.02);S(_t,1.4,.22,.16,n.c14CutStone,0,.92,.05,!0),S(_t,1.4,.14,.22,n.c14CutStone,0,-.88,.07,!0),S(_t,1.22,1.66,.05,n.c01WarmWood,0,0,.025),S(_t,.48,.96,.04,n.darkGlass,-.28,-.26,.042),S(_t,.48,.96,.04,n.darkGlass,.28,-.26,.042),S(_t,.06,1.04,.06,n.c01WarmWood,0,-.26,.05),S(_t,1.2,.56,.065,n.c14SageBlind,0,.5,.06),S(_t,1.22,.032,.032,n.iron,0,-.58,.11),V.add(_t);const ft=B(.4,et,.02),Yt=1.26,Ot=1.2,zt=.24;S(ft,Yt,zt,.14,n.c14CutStone,0,Ot*.5-zt*.5,.05,!0),S(ft,Yt,zt,.16,n.c14CutStone,0,-Ot*.5+zt*.5,.06,!0),S(ft,zt,Ot-zt*2,.14,n.c14CutStone,-Yt*.5+zt*.5,0,.05,!0),S(ft,zt,Ot-zt*2,.14,n.c14CutStone,Yt*.5-zt*.5,0,.05,!0),S(ft,.78,.72,.04,n.darkGlass,0,0,.03),S(ft,.05,.72,.055,n.c01WarmWood,0,0,.048),S(ft,.78,.05,.055,n.c01WarmWood,0,0,.048),S(ft,.58,.16,.09,n.c14CutStone,0,-.92,.04),V.add(ft);const ne=4,Et=.5,kt=.98,Kt=(kt-Et)/ne*P;for(let Lt=0;Lt<ne;Lt++){const A=Et+(Lt+.5)/ne*(kt-Et),W=X(A),j=B(A,W,.25);S(j,Kt+.06,.62,.46,N,0,.16,0,!0),S(j,Kt+.08,.1,.52,n.c14CutStone,0,.5,.02,!0),V.add(j)}const se=B(.77,dt,.02);S(se,1.14,.22,.16,n.c14CutStone,0,.88,.05,!0),S(se,1.12,.12,.2,n.c14CutStone,0,-.84,.07,!0),S(se,.96,1.58,.06,n.c14WarmSlats,0,0,.03),S(se,.98,.032,.032,n.iron,0,-.58,.11),V.add(se);const Bt=B(.77,et-.05,.02),it=1.52,Dt=2.18;S(Bt,.16,Dt-.25,.14,n.c14CutStone,-it*.5-.04,-.1,.05,!0),S(Bt,.16,Dt-.25,.14,n.c14CutStone,it*.5+.04,-.1,.05,!0);const Mt=new an;Mt.moveTo(-.88,0),Mt.quadraticCurveTo(0,.34,it*.5+.12,0),Mt.lineTo(it*.5+.12,.22),Mt.quadraticCurveTo(0,.56,-.88,.22),Mt.closePath();const O=new k(new An(Mt,{depth:.16,bevelEnabled:!1}),n.c14CutStone);O.position.set(0,Dt*.5-.24,-.02),O.castShadow=!0,Bt.add(O),S(Bt,it-.08,Dt-.12,.06,n.c14WarmSlats,0,-.06,.03),S(Bt,it+.24,.12,.24,n.c14CutStone,0,-Dt*.5,.09,!0);const lt=1.02,J=-Dt*.5+.06;S(Bt,it+.04,.04,.04,n.iron,0,J+lt,.12),S(Bt,it+.04,.035,.035,n.iron,0,J+.08,.12);for(let Lt=0;Lt<11;Lt++){const A=(Lt/10-.5)*(it-.08);S(Bt,.024,lt,.024,n.iron,A,J+lt*.5,.12)}V.add(Bt);const ot=(v[0]-C[0])/P,ht=(v[1]-C[1])/P,St=-w,Pt=-_,Qt=[...p].flatMap(Lt=>Lt.exterior);let Zt=1/0,Vt=-1/0,ue=1/0,Me=-1/0;for(const[Lt,A]of Qt){const W=Lt*ot+A*ht,j=Lt*St+A*Pt;W<Zt&&(Zt=W),W>Vt&&(Vt=W),j<ue&&(ue=j),j>Me&&(Me=j)}const te={cx:(Zt+Vt)*.5*ot+(ue+Me)*.5*St,cz:(Zt+Vt)*.5*ht+(ue+Me)*.5*Pt,ux:ot,uz:ht,vx:St,vz:Pt,lenU:Vt-Zt,lenV:Me-ue};Ri(i,te,U,.44,G,N,n,-1,!1);const me=te.lenV*.5+.48,jt=te.lenU*.5+.48,le=Math.min(3.5,Math.max(1.5,te.lenV*.5*.44)),Se=(Lt,A,W)=>[te.cx+Lt*ot+A*St,W,te.cz+Lt*ht+A*Pt],Le=Se(0,-me+.02,U-.14),Gt=new k(new ie(.06,.06,jt*2,8),n.iron);Gt.rotation.z=Math.PI/2,Gt.rotation.y=Math.atan2(-ht,ot),Gt.position.set(Le[0],Le[1],Le[2]),i.add(Gt);const _e=-te.lenU*.29,fe=-te.lenV*.24,be=Se(_e,fe,U+le*.46);t1(i,be[0],be[1],be[2],n.c14CutStone,n.belfryDark);const Ne=te.lenU*.17,It=-te.lenV*.22,$t=Se(Ne,It,U+le*.5),Jt=new pe;Jt.position.set($t[0],$t[1],$t[2]);const xe=new k(new ie(.1,.1,2.85,10),n.c14SteelFlue);xe.position.y=1.1,xe.castShadow=!0,Jt.add(xe);const Pe=new k(new ln(.22,.16,10),n.c14SteelFlue);if(Pe.position.y=2.66,Jt.add(Pe),i.add(Jt),f&&g){const Lt=r.get(`${f.id}_e0`);if(Lt){const Te=f.exterior[0],He=f.exterior[1],Oe=Math.hypot(He[0]-Te[0],He[1]-Te[1]),Ye=gn(Te,He,(He[1]-Te[1])/Oe,-(He[0]-Te[0])/Oe,e),Ue=Ye.placeOnFacade(.55,Y-1.35,.03);S(Ue,.72,.76,.1,n.c14CutStone,0,0,.03),S(Ue,.54,.58,.07,n.belfryDark,0,0,.05),Lt.decGroup.add(Ue);const ke=Ye.placeOnFacade(.32,F-.12,.35);S(ke,Oe*.65,.035,.035,n.iron,0,.88,0);for(let nn=0;nn<12;nn++)S(ke,.022,.9,.022,n.iron,(nn/11-.5)*(Oe*.62),.44,0);Lt.decGroup.add(ke)}const A=g.exterior,W=A[0],j=A[1],nt=A[2],z=A[3],at=Math.hypot(j[0]-W[0],j[1]-W[1]),vt=Math.hypot(nt[0]-j[0],nt[1]-j[1]),xt=(W[0]+j[0]+nt[0]+z[0])*.25,gt=(W[1]+j[1]+nt[1]+z[1])*.25,Ft=Math.atan2(-(W[1]-j[1]),W[0]-j[0]),Ct=new pe;Ct.position.set(xt,0,gt),Ct.rotation.y=Ft,S(Ct,at+.2,.16,vt+.15,n.c14TimberLintel,0,F+.04,0,!0,!0);for(let Te=0;Te<5;Te++){const He=(Te/4-.5)*(vt-.45);S(Ct,at+.22,.2,.18,n.darkTimber,0,F-.08,He,!0)}S(Ct,at+.26,.26,.24,n.c14TimberLintel,0,F+.14,vt*.5-.06,!0),S(Ct,at+.26,.26,.24,n.c14TimberLintel,0,F+.14,-vt*.5+.06,!0),S(Ct,at+.4,.18,vt+1.2,n.c14CutStone,0,9,0,!1,!0),i.add(Ct);const Rt=(W[0]-j[0])/at,Wt=(W[1]-j[1])/at,ae=-Wt,ce=Rt;let de=1/0,oe=-1/0,Xt=1/0,Re=-1/0;for(const[Te,He]of[...f.exterior,...g.exterior]){const Oe=Te*Rt+He*Wt,Ye=Te*ae+He*ce;Oe<de&&(de=Oe),Oe>oe&&(oe=Oe),Ye<Xt&&(Xt=Ye),Ye>Re&&(Re=Ye)}const ge={cx:(de+oe)*.5*Rt+(Xt+Re)*.5*ae,cz:(de+oe)*.5*Wt+(Xt+Re)*.5*ce,ux:Rt,uz:Wt,vx:ae,vz:ce,lenU:oe-de+.35,lenV:Re-Xt};Ri(i,ge,Y,.48,q,N,n,-1,!1)}if(x){const Lt=x.exterior,A=Lt[2],W=Lt[3],j=W[0]-A[0],nt=W[1]-A[1],z=Math.hypot(j,nt),at=nt/z,vt=-j/z,xt=Math.atan2(at,vt),gt=gn(A,W,at,vt,e),Ft=r.get(`${x.id}_e2`).decGroup,Ct=9.52,Rt=12.02,Wt=(A[0]-W[0])/z,ae=(A[1]-W[1])/z,ce=-at,de=-vt;let oe=1/0,Xt=-1/0,Re=1/0,ge=-1/0;for(const[ye,ee]of Lt){const Ee=ye*Wt+ee*ae,De=ye*ce+ee*de;Ee<oe&&(oe=Ee),Ee>Xt&&(Xt=Ee),De<Re&&(Re=De),De>ge&&(ge=De)}const Te={cx:(oe+Xt)*.5*Wt+(Re+ge)*.5*ce,cz:(oe+Xt)*.5*ae+(Re+ge)*.5*de,ux:Wt,uz:ae,vx:ce,vz:de,lenU:Xt-oe,lenV:ge-Re},He=Te.lenV*.5+.48,Oe=Math.min(3.5,Math.max(1.5,Te.lenV*.5*.58));Ri(i,Te,H,.58,G,N,n,-1,!1);const Ye=[Te.cx+(-He+.03)*ce,H-.16,Te.cz+(-He+.03)*de],Ue=new k(new ie(.055,.055,Te.lenU+.96,8),n.iron);Ue.rotation.z=Math.PI/2,Ue.rotation.y=Math.atan2(-ae,Wt),Ue.position.set(...Ye),i.add(Ue);const ke=gt.placeOnFacade(.018,(H+Ct)*.5,.12);ke.add(new k(new ie(.045,.045,H-Ct,8),n.iron)),Ft.add(ke);const nn=Math.atan2(Oe+.14,He),on=[{s:.16,w:1.05,h:1.15},{s:.3,w:1.05,h:1.15},{s:.5,w:1.05,h:1.15},{s:.65,w:.66,h:.72}];for(const ye of on){const ee=(ye.s-.5)*z,Ee=-He*.44,De=H-.14+(Oe+.14)*(1-Math.abs(Ee)/He),Ae=new pe;Ae.position.set(Te.cx+ee*Wt+Ee*ce,De+.06,Te.cz+ee*ae+Ee*de),Ae.rotation.order="YXZ",Ae.rotation.y=xt,Ae.rotation.x=nn,S(Ae,ye.w+.16,.1,ye.h+.16,n.iron,0,0,0),S(Ae,ye.w,.08,ye.h,n.c14SkylightGlass,0,.04,0),i.add(Ae)}const sn=[[.015,.155],[.225,.415],[.415,.605],[.675,.975]];for(const[ye,ee]of sn){const Ee=(ye+ee)*.5,De=(ee-ye)*z,Ae=gt.placeOnFacade(Ee,Rt,1.04);S(Ae,De,.16,2.08,n.c14CutStone,0,0,0,!0,!0),S(Ae,De-.04,.06,2,n.c14BlueUnderside,0,-.1,0),S(Ae,De+.04,.24,.16,n.c14BlueBeam,0,-.06,1.04,!0),S(Ae,De+.06,.08,.2,n.c14BlueBeam,0,.02,1.05,!0),Ft.add(Ae)}for(const ye of[.19,.64]){const ee=gt.placeOnFacade(ye,Rt,.95);S(ee,1.44,.16,1.9,n.c14CutStone,0,0,0,!0,!0),S(ee,1.44,.06,1.84,n.c14BlueUnderside,0,-.1,0),Ft.add(ee)}const Qn=[.025,.155,.225,.415,.605,.675,.965],Ce=(ye,ee,Ee,De,Ae=1,Sn=n.c14FlowerMix)=>{const wn=new k(new ie(.15*Ae,.11*Ae,.22*Ae,8),n.c15PotClay);wn.position.set(ee,Ee+.11*Ae,De),wn.castShadow=!0,ye.add(wn);const Pn=new k(new $i(.18*Ae,0),n.c14CypressGreen);Pn.position.set(ee,Ee+.28*Ae,De),ye.add(Pn);const Nn=new k(new $i(.09*Ae,0),Sn);Nn.position.set(ee+.06*Ae,Ee+.36*Ae,De+.06*Ae),ye.add(Nn)};for(let ye=0;ye<Qn.length;ye++){const ee=Qn[ye],Ee=gt.placeOnFacade(ee,Ct-.35,1.86),De=Rt+1.04-(Ct-.35);S(Ee,.46,De,.46,N,0,De*.5,0,!0,!0),S(Ee,.54,.1,.54,n.c14CutStone,0,De+.04,0,!0),Ce(Ee,0,De+.09,0,.92,ye%2===0?n.c14FlowerMix:n.c14FlowerViolet),Ft.add(Ee)}const Xe=[[.025,.155],[.225,.415],[.415,.605],[.675,.965]];for(const[ye,ee]of Xe){const Ee=(ye+ee)*.5,De=(ee-ye)*z-.44,Ae=gt.placeOnFacade(Ee,Rt+.08,1.9),Sn=.96;S(Ae,De,.038,.038,n.iron,0,Sn,0),S(Ae,De,.03,.03,n.iron,0,.08,0);const wn=Math.max(8,Math.round(De*4.8));for(let bn=0;bn<wn;bn++){const $n=(bn/(wn-1)-.5)*(De-.08);S(Ae,.02,Sn,.02,n.iron,$n,Sn*.5,0)}S(Ae,.62,.16,.18,n.c15PotClay,0,Sn-.05,.1);for(let bn=-2;bn<=2;bn++){const $n=new k(new $i(.09,0),n.c14CypressGreen);if($n.position.set(bn*.11,Sn+.06,.1),Ae.add($n),Math.abs(bn)<=1){const Lo=new k(new $i(.055,0),n.c14FlowerMix);Lo.position.set(bn*.14,Sn+.12,.13),Ae.add(Lo)}}const Pn=new k(new ie(.32,.32,.04,10),n.iron);Pn.position.set(0,.72,-.78),Ae.add(Pn);const Nn=new k(new ie(.03,.04,.72,6),n.iron);Nn.position.set(0,.36,-.78),Ae.add(Nn);for(const bn of[-.55,.55])S(Ae,.38,.035,.36,n.iron,bn,.44,-.78),S(Ae,.38,.38,.035,n.iron,bn,.64,-.95);Ft.add(Ae)}for(const ye of[.025,.965]){const ee=gt.placeOnFacade(ye,Rt+.08,.95);S(ee,.038,.038,1.85,n.iron,0,.96,0),S(ee,.03,.03,1.85,n.iron,0,.08,0);for(let Ee=0;Ee<7;Ee++)S(ee,.02,.96,.02,n.iron,0,.48,(Ee/6-.5)*1.75);Ft.add(ee)}const Ke=Rt-Ct,rn=1.48,un=11;for(const ye of[.19,.64]){const ee=gt.placeOnFacade(ye,Ct,1.88);for(let Ae=0;Ae<un;Ae++){const Sn=Ae/(un-1),wn=(un-Ae)*(Ke/un)-.08,Pn=Sn*rn;S(ee,1.24,wn+.12,rn/un+.06,N,0,(wn-.06)*.5,Pn,!0,!0),S(ee,1.28,.07,rn/un+.08,n.c14CutStone,0,wn,Pn,!0,!0)}const Ee=Math.hypot(Ke,rn),De=Math.atan2(Ke,rn);for(const Ae of[-.63,.63]){const Sn=new k(new he(.038,.038,Ee),n.iron);Sn.position.set(Ae,Ke*.5+.9,rn*.5),Sn.rotation.x=De,ee.add(Sn);const wn=new k(new he(.08,.16,Ee),n.c14BlueBeam);wn.position.set(Ae,Ke*.5-.06,rn*.5),wn.rotation.x=De,ee.add(wn);for(let Pn=0;Pn<=3;Pn++){const Nn=Pn/3;S(ee,.028,.92,.028,n.iron,Ae,Ke*(1-Nn)+.45,Nn*rn)}}Ft.add(ee)}for(const ye of[.145,.32,.505,.87]){const ee=gt.placeOnFacade(ye,Rt,.02);S(ee,1.85,.18,.14,n.c14TimberLintel,0,2.22,.04,!0),S(ee,1.18,2.12,.06,n.c14HoneyWood,0,1.06,.03),S(ee,.46,1.56,.04,n.darkGlass,-.26,1.16,.055),S(ee,.46,1.56,.04,n.darkGlass,.26,1.16,.055),S(ee,.48,2.05,.06,n.c14HoneyWood,-.84,1.06,.065,!0),S(ee,.48,2.05,.06,n.c14HoneyWood,.84,1.06,.065,!0),Ft.add(ee)}const hn=gt.placeOnFacade(.66,Rt+1.42,.02);S(hn,1.52,.16,.14,n.c14TimberLintel,0,.68,.04,!0),S(hn,1.28,1.14,.06,n.c14HoneyWood,0,0,.03),S(hn,.5,.96,.04,n.darkGlass,-.29,0,.055),S(hn,.5,.96,.04,n.darkGlass,.29,0,.055),S(hn,1.38,.1,.16,n.c14CutStone,0,-.6,.06),Ft.add(hn);const Hn=new bt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28});for(const ye of[.06,.24,.42,.59,.76,.94]){const ee=gt.placeOnFacade(ye,Rt+2.05,.04);S(ee,.05,.24,.05,n.iron,0,-.04,.03),S(ee,.04,.04,.34,n.iron,0,.06,.17);const Ee=new k(new ln(.14,.12,4),n.iron);Ee.rotation.y=Math.PI/4,Ee.position.set(0,0,.32),ee.add(Ee);const De=new k(new he(.13,.18,.13),Hn);De.position.set(0,-.13,.32),ee.add(De),Ft.add(ee)}for(const ye of[.16,.5,.84]){const ee=new gi(16758880,0,18,1.7),Ee=gt.placeOnFacade(ye,Rt+1.85,.7);Ee.add(ee),Ft.add(Ee),l.push({glassMat:Hn,light:ee})}const fn=gt.placeOnFacade(.5,Ct-.75,1.78);S(fn,z+.25,1.5,3.6,N,0,0,0,!1,!0),S(fn,z+.3,.12,3.64,n.c14CutStone,0,.72,0,!1,!0),Ft.add(fn);for(const ye of[.28,.49,.77]){const ee=gt.placeOnFacade(ye,Ct,.02);S(ee,1.06,2.08,.06,n.c14TimberLintel,0,1.04,.03),S(ee,.88,1.98,.05,n.c14HoneyWood,0,1,.048),Ft.add(ee)}const _n=gt.placeOnFacade(.89,Ct,.52);S(_n,.82,.62,.76,n.c14CutStone,0,.31,0,!0),S(_n,.34,.44,.08,n.belfryDark,0,.22,.38);const kn=new k(new ln(.68,.36,4),n.c14DoghouseBlue);kn.rotation.y=Math.PI/4,kn.scale.set(1.12,1,1),kn.position.y=.78,_n.add(kn),Ft.add(_n);const vn=[[.015,.15],[.23,.6],[.68,.98]];for(const[ye,ee]of vn){const Ee=(ye+ee)*.5,De=(ee-ye)*z,Ae=gt.placeOnFacade(Ee,Ct+.38,3.45);S(Ae,De,.76,.36,N,0,0,0,!0,!0),S(Ae,De+.08,.1,.44,n.c14CutStone,0,.42,0,!0,!0),Ce(Ae,-De*.25,.47,0,1.05,n.c14FlowerMix),Ce(Ae,De*.22,.47,0,.95,n.c14FlowerViolet),Ft.add(Ae)}for(const ye of[.145,.59]){const ee=gt.placeOnFacade(ye,Ct,1.15),Ee=new k(new ln(.32,1.55,8),n.c14CypressGreen);Ee.position.y=.85,Ee.castShadow=!0,ee.add(Ee),Ft.add(ee)}for(const ye of[.05,.44,.93]){const ee=gt.placeOnFacade(ye,Ct+.95,3.45);S(ee,.1,.28,.1,n.iron,0,0,0);const Ee=new k(new he(.16,.18,.16),Hn);Ee.position.y=.22,ee.add(Ee);const De=new k(new ln(.18,.12,4),n.iron);De.rotation.y=Math.PI/4,De.position.y=.36,ee.add(De),Ft.add(ee)}}if(m){const Lt=m.exterior.map(([W,j])=>e(W,j)),A=Math.max(...Lt)+3;ts(i,m.exterior,A,G,3.4)}return{walls:r,mainFacade:a,buildingMaxY:u,lanternRefs:l,customStyleLabel:"Arquitectura real modelada en 3D (portada espantabrujas, apartamentos y pasadizo)"}}function n1(i,t,e,n,o,s,r){const[a,l]=t,[u,d]=e,h=u-a,c=d-l,f=Math.hypot(h,c);if(f<3.6||s<1)return;const g=c/f,x=-h/f,m=Math.atan2(g,x),p=Math.max(1,Math.min(3,Math.floor((f-1.6)/4.2)));for(let y=1;y<Math.min(s,2);y++){const M=n+y*2.85+.55;if(!(M+.9>o))for(let v=0;v<p;v++){const C=(v+1)/(p+1),b=new pe;b.position.set(a+h*C+g*.03,M,l+c*C+x*.03),b.rotation.y=m,S(b,1,1.32,.08,r.lintelStone,0,0,.03),S(b,.76,1.06,.05,r.darkTimber,0,0,.055),S(b,.6,.88,.04,r.darkGlass,0,0,.072),i.add(b)}}}function i1(i,t,e,n,o,s){const[r,a]=t,[l,u]=e,d=l-r,h=u-a,c=Math.hypot(d,h);if(c<4.5)return;const f=h/c,g=-d/c,x=Math.atan2(f,g),m=c>11?3:2;for(const p of[n+2.1,n+4.85])if(!(p+1.1>o))for(let y=0;y<m;y++){const M=(y+1)/(m+1),v=new pe;v.position.set(r+d*M+f*.03,p,a+h*M+g*.03),v.rotation.y=x,S(v,.94,1.5,.06,s.c15LightWood,0,0,.03),S(v,.76,1.32,.05,s.darkGlass,0,0,.048),S(v,.04,1.32,.06,s.c15LightWood,0,0,.06),S(v,1.08,.12,.22,s.c15SalmonPlinthMat,0,-.8,.08,!0),i.add(v)}}function Us(i,t,e,n,o,s){const r=new pe;r.position.set(t,e,n);const a=new k(new ie(.19*o,.13*o,.28*o,8),s.c15PotClay);a.position.y=.14*o,a.castShadow=!0,r.add(a);const l=[[0,.42,0,.26],[-.14,.36,.1,.19],[.15,.38,-.06,.2],[.02,.54,.06,.17]];for(const[u,d,h,c]of l){const f=new k(new Ai(c*o,0),s.c15Foliage);f.position.set(u*o,d*o,h*o),f.castShadow=!0,r.add(f)}i.add(r)}function Tl(i,t,e,n){const o=new pe;S(o,.05,.28,.05,n.iron,0,-.04,.03),S(o,.04,.04,e,n.iron,t*.08,.06,e*.5);const s=new k(new he(.03,.26,.03),n.iron);s.position.set(t*.05,-.03,e*.38),s.rotation.x=.72,o.add(s);const r=t*.08,a=e-.04,l=new k(new ln(.18,.15,4),n.iron);l.rotation.y=Math.PI/4,l.position.set(r,0,a),o.add(l);const u=new bt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),d=new k(new he(.17,.23,.17),u);d.position.set(r,-.16,a),o.add(d);const h=new gi(16758880,0,18,1.7);return h.position.set(r,-.2,a+.16),o.add(h),i.add(o),{glassMat:u,light:h}}function o1(i,t,e,n,o,s){const a=t.lenU*.5+.68,l=t.lenV*.5+.68,u=Math.max(.8,a-l),d=(Y,H,N)=>[t.cx+Y*t.ux+H*t.vx,N,t.cz+Y*t.uz+H*t.vz],h=d(-u,0,e+n),c=d(+u,0,e+n),f=d(-a,-l,e-.16),g=d(+a,-l,e-.16),x=d(-a,+l,e-.16),m=d(+a,+l,e-.16),p=Math.hypot(l,n+.16),y=a*2/3.2,M=u*2/3.2,v=l*2/3.2,C=p/2.6,b=(y-M)*.5,E=new $e,P=new Float32Array([...f,...g,...c,...f,...c,...h,...m,...x,...h,...m,...h,...c,...x,...f,...h,...g,...m,...c]),w=new Float32Array([0,0,y,0,b+M,C,0,0,b+M,C,b,C,0,0,y,0,b+M,C,0,0,b+M,C,b,C,0,0,v,0,v*.5,C,0,0,v,0,v*.5,C]);E.setAttribute("position",new Ie(P,3)),E.setAttribute("uv",new Ie(w,2)),E.computeVertexNormals();const _=o.clone();_.side=en;const T=new k(E,_);T.castShadow=!0,T.receiveShadow=!0,i.add(T);const I=(Y,H,N)=>{const G=new Z(...Y),q=new Z(...H),V=new Z().subVectors(q,G),B=V.length(),X=new k(new ie(N,N,B+.08,6),s.iron);X.position.copy(G).add(q).multiplyScalar(.5),X.quaternion.setFromUnitVectors(new Z(0,1,0),V.normalize()),i.add(X)};I(h,c,.11),I(h,f,.075),I(h,x,.075),I(c,g,.075),I(c,m,.075),I(f,g,.065),I(x,m,.065),I(f,x,.065),I(g,m,.065);const U=new pe;U.position.set(t.cx,0,t.cz),U.rotation.y=Math.atan2(-t.uz,t.ux),S(U,t.lenU+1.24,.14,t.lenV+1.24,s.c15EaveSoffit,0,e-.1,0,!1,!0);const F=(Y,H,N,G)=>{for(let q=0;q<Y;q++){const B=((q+.5)/Y-.5)*(H-.5),X=new pe;N==="u"?(X.position.set(B,e-.24,G*(t.lenV*.5+.26)),S(X,.13,.15,.62,s.c15CorbelWood,0,.04,G*.04,!0),S(X,.12,.14,.38,s.c15CorbelWood,0,-.09,-G*.08,!0)):(X.position.set(G*(t.lenU*.5+.26),e-.24,B),S(X,.62,.15,.13,s.c15CorbelWood,G*.04,.04,0,!0),S(X,.38,.14,.12,s.c15CorbelWood,-G*.08,-.09,0,!0)),U.add(X)}};F(15,t.lenU,"u",-1),F(15,t.lenU,"u",1),F(10,t.lenV,"v",-1),F(10,t.lenV,"v",1);for(const Y of[-u+.25,u-.25]){const H=new pe;H.position.set(Y,e+n-.25,0),S(H,.72,1.75,.62,s.darkTimber,0,.65,0,!0),S(H,.78,.28,.68,s.belfryDark,0,1.38,0);const N=new k(new ln(.62,.36,4),s.iron);N.rotation.y=Math.PI/4,N.scale.set(1.15,1,.95),N.position.y=1.66,N.castShadow=!0,H.add(N),U.add(H)}i.add(U)}function fo(i,t,e,n,o,s=!0){S(i,t,e,.04,o.c15LightWood,0,0,.025);const r=t-.14,a=e-.14;if(S(i,r,a,.032,o.darkGlass,0,0,.042),S(i,.04,a,.04,o.c15LightWood,0,0,.056),S(i,r,.035,.04,o.c15LightWood,0,-.05,.056),n>0){const l=a*n;S(i,r+.02,l,.045,o.c15RolledBlind,0,a*.5-l*.5,.062)}s&&S(i,t+.12,.1,.16,o.c15SalmonPlinthMat,0,-e*.5-.04,.06,!0)}function s1(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let u=-1/0;const d=t.parts.find(It=>It.id.endsWith("_part1"))||t.parts[0];t.parts.find(It=>It.id.endsWith("_part2"));const h=t.parts.find(It=>It.id.endsWith("_part3")),c=t.parts.find(It=>It.id.endsWith("_part4")),f=t.parts.find(It=>It.id.endsWith("_part5")),g=t.parts.find(It=>It.id.endsWith("_part6")),x=new bt({map:n.c15SalmonPlinth.map,bumpMap:n.c15SalmonPlinth.bumpMap,bumpScale:.1,roughness:.9,metalness:.01}),m={...n,c15SalmonPlinthMat:x},p=new bt({map:n.c15IvoryStucco.map,bumpMap:n.c15IvoryStucco.bumpMap,bumpScale:.04,roughness:.88,metalness:.01}),y=jn(n.c14DarkRoof,1,1),M=n.stones[1],v=new bt({map:M.map,bumpMap:M.bumpMap,bumpScale:.09,roughness:.92,metalness:.02}),C=jn(n.roofs[0],1,1);let b=-1,E=-1,P=-1,w=-1;for(let It=0;It<d.exterior.length;It++){const $t=d.exterior[It],Jt=d.exterior[(It+1)%d.exterior.length],xe=Jt[0]-$t[0],Pe=Jt[1]-$t[1],Lt=Math.hypot(xe,Pe),A=Pe/(Lt||1),W=-xe/(Lt||1);A>.7&&Lt>E&&(E=Lt,b=It),W<-.7&&Lt>w&&(w=Lt,P=It)}const _=d.exterior[b],T=d.exterior[(b+1)%d.exterior.length],I=(T[1]-_[1])/E,U=-(T[0]-_[0])/E,F=d.exterior[P],Y=d.exterior[(P+1)%d.exterior.length],H=(Y[1]-F[1])/w,N=-(Y[0]-F[0])/w,G=e(T[0],T[1]),q=e(_[0],_[1]),V=Math.max(G,q)+.36,B=V+6.35,X=V+3.16,$=Math.min(...d.exterior.map(([It,$t])=>e(It,$t)))-3.6;{const It=d.exterior;u=Math.max(u,B),ii(s,t.id,{exterior:It,holes:[]});for(let $t=0;$t<It.length;$t++){const Jt=It[$t],xe=It[($t+1)%It.length],Pe=Math.hypot(xe[0]-Jt[0],xe[1]-Jt[1]);if(Pe<.05)continue;const Lt=$t===b,A=$t===P,W=`${d.id}_e${$t}`,j=(xe[1]-Jt[1])/Pe,nt=-(xe[0]-Jt[0])/Pe,z=(Jt[0]+xe[0])*.5,at=(Jt[1]+xe[1])*.5,vt=e(z,at),xt=cn(Jt,xe,$,B,3.6,!1),gt=new k(xt,p);gt.castShadow=!0,gt.receiveShadow=!0,gt.userData={buildingId:t.id,wallKey:W,isMainFacade:Lt},i.add(gt),o.push(gt);const Ft=cn(Jt,xe,vt-.15,B,3.6,!0),Ct=new k(Ft,new bt({visible:!1}));Ct.position.set(j*.04,0,nt*.04),Ct.visible=!1,Ct.userData={buildingId:t.id,wallKey:W,isPhotoOverlay:!0},i.add(Ct);const Rt=new pe;if(Rt.userData={buildingId:t.id,wallKey:W,isFacadeDetail:!0,isMainDetail:Lt},!Lt&&!A&&Pe>=4.5){const ae=gn(Jt,xe,j,nt,e),ce=15.22,de=Math.min(e(Jt[0],Jt[1]),e(xe[0],xe[1]))-.5,oe=ae.placeOnFacade(.5,(ce+de)*.5,.055);S(oe,Pe+.08,ce-de,.09,x,0,0,0),Rt.add(oe);const Xt=(e(Jt[0],Jt[1])+e(xe[0],xe[1]))*.5;i1(Rt,Jt,xe,Xt,B,m)}i.add(Rt);const Wt={wallKey:W,label:Lt?`Fachada principal (Este) · ${Pe.toFixed(1).replace(".",",")} m`:A?`Cara Norte · ${Pe.toFixed(1).replace(".",",")} m`:Xn(j,nt,Pe),mesh:gt,overlayMesh:Ct,decGroup:Rt,width:Pe,height:B-(vt-.15),midX:z,midZ:at,midGroundY:vt,nx:j,nz:nt,hasPhoto:!1,photoDataUrl:null};r.set(W,Wt),Lt&&(a=Wt)}}const st=(Y[0]-F[0])/w,Q=(Y[1]-F[1])/w,rt=-H,yt=-N;let At=1/0,wt=-1/0,Ut=1/0,ut=-1/0;for(const[It,$t]of d.exterior){const Jt=It*st+$t*Q,xe=It*rt+$t*yt;Jt<At&&(At=Jt),Jt>wt&&(wt=Jt),xe<Ut&&(Ut=xe),xe>ut&&(ut=xe)}const K={cx:(At+wt)*.5*st+(Ut+ut)*.5*rt,cz:(At+wt)*.5*Q+(Ut+ut)*.5*yt,ux:st,uz:Q,vx:rt,vz:yt,lenU:wt-At,lenV:ut-Ut};o1(i,K,B,3.25,y,m);const D=a.decGroup,dt=gn(_,T,I,U,e),et=E*.96,mt=1.9,Tt=2.4,Ht=dt.placeOnFacade(.48,V-Tt*.5,mt*.5);S(Ht,et,Tt,mt,n.c15PorchConcrete,0,0,0,!0,!0),S(Ht,et+.08,.1,mt+.08,n.lintelStone,0,Tt*.5-.04,0,!0,!0),D.add(Ht);const Nt=dt.placeOnFacade(.23,V,mt);for(let It=0;It<3;It++){const $t=-(It+1)*.17+.08,Jt=.22+It*.32;S(Nt,2.05,.24,.36,n.c15PorchConcrete,0,$t,Jt,!0,!0)}D.add(Nt);const L=dt.placeOnFacade(.925,V-.25,mt*.65);S(L,.98,.72,.98,v,0,0,0,!0,!0),Us(L,0,.3,0,1.35,m),D.add(L);for(const[It,$t,Jt]of[[.13,mt-.25,1],[.33,mt-.25,1.08],[.83,mt-.3,1.15]]){const xe=dt.placeOnFacade(It,V,$t);Us(xe,0,0,0,Jt,m),D.add(xe)}const R=dt.placeOnFacade(.59,V,.42);S(R,1.32,.06,.42,n.c15LightWood,0,.46,0,!0),S(R,1.32,.42,.05,n.c15LightWood,0,.74,-.18,!0);for(const It of[-.56,.56])S(R,.06,.48,.4,n.iron,It,.24,0,!0),S(R,.05,.38,.05,n.iron,It,.62,-.17);D.add(R);const tt=X-.22-V,pt=.94,_t=tt-pt-.22;for(const It of[.06,.4]){const $t=dt.placeOnFacade(It,V,1.56);S($t,.44,pt,.44,x,0,pt*.5,0,!0,!0),S($t,.5,.08,.5,x,0,pt-.04,0,!0),S($t,.38,.08,.38,n.c15ColumnWhite,0,pt+.04,0,!0);const Jt=new k(new ie(.145,.165,_t,16),n.c15ColumnWhite);Jt.position.y=pt+.08+_t*.5,Jt.castShadow=!0,Jt.receiveShadow=!0,$t.add(Jt),S($t,.36,.08,.36,n.c15ColumnWhite,0,pt+.08+_t+.04,0,!0),S($t,.42,.09,.42,n.c15ColumnWhite,0,pt+.08+_t+.11,0,!0),D.add($t)}const ft=E*.94,Yt=1.72,Ot=dt.placeOnFacade(.48,X-.12,Yt*.5);S(Ot,ft,.24,Yt,x,0,0,0,!0,!0),S(Ot,ft-.08,.05,Yt-.08,n.c15ColumnWhite,0,-.13,0);const zt=.98,ne=.12+zt,Et=.2,kt=Yt*.5-.06;S(Ot,ft-.04,.042,.042,n.iron,0,ne,kt),S(Ot,ft-.04,.032,.032,n.iron,0,Et,kt),S(Ot,ft-.04,.025,.025,n.iron,0,ne-.14,kt);const Kt=42;for(let It=0;It<Kt;It++){const $t=(It/(Kt-1)-.5)*(ft-.12);S(Ot,.022,zt,.022,n.iron,$t,.12+zt*.5,kt)}for(const It of[-(ft*.5-.04),ft*.5-.04]){S(Ot,.04,.042,Yt-.08,n.iron,It,ne,0),S(Ot,.032,.032,Yt-.08,n.iron,It,Et,0);for(let $t=0;$t<7;$t++){const Jt=($t/6-.5)*(Yt-.14);S(Ot,.022,zt,.022,n.iron,It,.12+zt*.5,Jt)}}D.add(Ot);const se=dt.placeOnFacade(.18,V+1.58,.02);fo(se,.94,1.66,0,m,!0),Us(se,-.22,-.82,.16,.52,m),D.add(se);const Bt=1.22,it=1.82,Dt=dt.placeOnFacade(.46,V,.02),Mt=new an;Mt.moveTo(-Bt*.5,0),Mt.lineTo(-Bt*.5,it),Mt.absarc(0,it,Bt*.5,Math.PI,0,!0),Mt.lineTo(Bt*.5,0),Mt.closePath();const O=new k(new An(Mt,{depth:.06,bevelEnabled:!1,curveSegments:16}),n.c15PaleDoor);O.position.z=.01,Dt.add(O);const lt=new an;lt.moveTo(-Bt*.44,it+.04),lt.absarc(0,it+.04,Bt*.44,Math.PI,0,!0),lt.closePath();const J=new k(new Yn(lt,14),n.darkGlass);J.position.z=.075,Dt.add(J),S(Dt,Bt+.3,.09,.24,n.lintelStone,0,.04,.1,!0),D.add(Dt);const ot=dt.placeOnFacade(.56,V+1.48,.04);S(ot,.24,.32,.12,n.iron,0,0,.05,!0),S(ot,.28,.18,.03,n.c15NumberPlaque,0,.42,.01),D.add(ot);const ht=dt.placeOnFacade(.72,V+1.58,.02);fo(ht,1.04,1.72,0,m,!0),Us(ht,.2,-.84,.16,.54,m),D.add(ht);const St=dt.placeOnFacade(.91,V+2.22,.04);S(St,.68,.34,.04,n.c15NamePlaque,0,0,.015),D.add(St);const Pt=[{s:.19,w:1.06,h:2.16,blind:.58},{s:.45,w:1.1,h:2.16,blind:.45},{s:.75,w:1.28,h:2.22,blind:.72}];for(const It of Pt){const $t=dt.placeOnFacade(It.s,X+It.h*.5,.02);fo($t,It.w,It.h,It.blind,m,!1),D.add($t)}const Zt=r.get(`${d.id}_e4`).decGroup,Vt=gn(F,Y,H,N,e),ue=14.08,Me=15.22,te=Math.min(e(F[0],F[1]),e(Y[0],Y[1]))-.6,me=Vt.placeOnFacade(.5,(ue+te)*.5,.065);S(me,w+.12,ue-te,.13,v,0,0,0,!1,!0),Zt.add(me);const jt=Vt.placeOnFacade(.5,(Me+ue)*.5,.035);S(jt,w+.08,Me-ue,.07,x,0,0,0,!1,!0),S(jt,w+.1,.06,.095,x,0,(Me-ue)*.5+.02,.01),Zt.add(jt);for(const It of[.25,.75]){const $t=Vt.placeOnFacade(It,16.35,.02);fo($t,.84,1.66,0,m,!1),Zt.add($t);const Jt=Vt.placeOnFacade(It,18.72,.02);fo(Jt,1.04,2.02,.35,m,!1),S(Jt,1.26,.15,.36,x,0,-1.06,.18,!0);const xe=.96,Pe=-.98,Lt=.32;S(Jt,1.2,.038,.038,n.iron,0,Pe+xe,Lt),S(Jt,1.2,.03,.03,n.iron,0,Pe+.08,Lt);for(let A=0;A<9;A++){const W=(A/8-.5)*1.1;if(S(Jt,.022,xe,.022,n.iron,W,Pe+xe*.5,Lt),A%2===1&&A<8){const j=new k(new Di(.065,.011,6,10),n.iron);j.position.set(W,Pe+xe*.5,Lt),Jt.add(j)}}for(const A of[-.58,.58])S(Jt,.03,.036,.32,n.iron,A,Pe+xe,.16),S(Jt,.028,.028,.32,n.iron,A,Pe+.08,.16);Zt.add(Jt)}const le=Vt.placeOnFacade(.5,17.55,.02),Se=.66,Le=.88,Gt=new an;Gt.moveTo(-Se*.5,-Le*.5),Gt.lineTo(-Se*.5,Le*.5),Gt.absarc(0,Le*.5,Se*.5,Math.PI,0,!0),Gt.lineTo(Se*.5,-Le*.5),Gt.closePath();const _e=new k(new An(Gt,{depth:.06,bevelEnabled:!1,curveSegments:14}),n.darkGlass);_e.position.z=.02,le.add(_e),S(le,.86,.24,.3,x,0,-Le*.5-.14,.14,!0),S(le,.92,.06,.34,x,0,-Le*.5-.04,.15,!0),Zt.add(le);const fe=Vt.placeOnFacade(.5,19.65,.02);fo(fe,.66,.86,.25,m,!1),S(fe,.84,.22,.28,x,0,-.54,.13,!0),S(fe,.9,.06,.32,x,0,-.44,.14,!0),Zt.add(fe);const be=Vt.placeOnFacade(.025,B-2.3,.04);l.push(Tl(be,-1,.62,m)),Zt.add(be);const Ne=Vt.placeOnFacade(.97,B-2.5,.04);l.push(Tl(Ne,1,.58,m)),Zt.add(Ne);for(const It of[h,c,f,g].filter(Boolean)){const $t=It.exterior;if(!$t||$t.length<3)continue;const Jt=$t.map(([W,j])=>e(W,j)),xe=Math.min(...Jt),Pe=Math.max(...Jt),Lt=xe-3.6,A=Pe+.4+Math.max(1,It.floors)*2.8;A>u&&(u=A),ii(s,t.id,It);for(let W=0;W<$t.length;W++){const j=$t[W],nt=$t[(W+1)%$t.length],z=Math.hypot(nt[0]-j[0],nt[1]-j[1]);if(z<.05)continue;const at=`${It.id}_e${W}`,vt=(nt[1]-j[1])/z,xt=-(nt[0]-j[0])/z,gt=(j[0]+nt[0])*.5,Ft=(j[1]+nt[1])*.5,Ct=e(gt,Ft),Rt=cn(j,nt,Lt,A,3.5,!1),Wt=new k(Rt,v);Wt.castShadow=!0,Wt.receiveShadow=!0,Wt.userData={buildingId:t.id,wallKey:at,isMainFacade:!1},i.add(Wt),o.push(Wt);const ae=cn(j,nt,Ct-.15,A,3.5,!0),ce=new k(ae,new bt({visible:!1}));ce.position.set(vt*.035,0,xt*.035),ce.visible=!1,ce.userData={buildingId:t.id,wallKey:at,isPhotoOverlay:!0},i.add(ce);const de=new pe;if(de.userData={buildingId:t.id,wallKey:at,isFacadeDetail:!0,isMainDetail:!1},It===c&&z>=3.8){const oe=(e(j[0],j[1])+e(nt[0],nt[1]))*.5;n1(de,j,nt,oe,A,It.floors,m)}if(It===g&&W===2){const oe=gn(j,nt,vt,xt,e),Xt=oe.groundAtS(.5),Re=oe.placeOnFacade(.5,Xt,.03);S(Re,2.55,.24,.16,n.darkTimber,0,2.85,.05,!0),S(Re,2.25,2.85,.09,n.belfryDark,0,1.35,.03),de.add(Re)}i.add(de),r.set(at,{wallKey:at,label:Xn(vt,xt,z),mesh:Wt,overlayMesh:ce,decGroup:de,width:z,height:A-(Ct-.15),midX:gt,midZ:Ft,midGroundY:Ct,nx:vt,nz:xt,hasPhoto:!1,photoDataUrl:null})}if(It===c||It===g){const W=It===c?[$t[3],$t[4]]:[$t[1],$t[2]],j=W[1][0]-W[0][0],nt=W[1][1]-W[0][1],z=Math.hypot(j,nt)||1,at=j/z,vt=nt/z,xt=-vt,gt=at;let Ft=1/0,Ct=-1/0,Rt=1/0,Wt=-1/0;for(const[ce,de]of $t){const oe=ce*at+de*vt,Xt=ce*xt+de*gt;oe<Ft&&(Ft=oe),oe>Ct&&(Ct=oe),Xt<Rt&&(Rt=Xt),Xt>Wt&&(Wt=Xt)}const ae={cx:(Ft+Ct)*.5*at+(Rt+Wt)*.5*xt,cz:(Ft+Ct)*.5*vt+(Rt+Wt)*.5*gt,ux:at,uz:vt,vx:xt,vz:gt,lenU:Ct-Ft,lenV:Wt-Rt};Ri(i,ae,A,.44,C,v,n,-1,!1)}else ts(i,$t,A,C,3.2)}return{walls:r,mainFacade:a,buildingMaxY:Math.max(u,B+3.4),lanternRefs:l,customFocus:{x:-36.5,z:11.5,lookX:-50.5,lookZ:22,pitch:.14},customStyleLabel:"Arquitectura real modelada en 3D (Casa Tomás: porche con columnas, balcón corrido y cubierta a 4 aguas)"}}const M0={"C-01":Og,"C-02":Vg,"C-12":$g,"C-13":jg,"C-14":e1,"C-15":s1};function r1(i){return!!(i&&M0[i.id])}function a1(i,t,e,n,o,s){return M0[t.id](i,t,e,n,o,s)}function c1(i){let t=0;for(let e=0;e<i.length;e++){const[n,o]=i[e],[s,r]=i[(e+1)%i.length];t+=n*r-s*o}return Math.abs(t)*.5}function El(i,t,e){let n=!1;for(let o=0,s=e.length-1;o<e.length;s=o++){const[r,a]=e[o],[l,u]=e[s];a>t!=u>t&&i<(l-r)*(t-a)/(u-a||1e-12)+r&&(n=!n)}return n}function Al(i,t,e,n,o,s){const r=o-e,a=s-n,l=r*r+a*a;if(l<1e-9)return Math.hypot(i-e,t-n);const u=Math.max(0,Math.min(1,((i-e)*r+(t-n)*a)/l));return Math.hypot(i-(e+u*r),t-(n+u*a))}function l1(i){let t=-1,e=1,n=0;for(let g=0;g<i.length;g++){const[x,m]=i[g],[p,y]=i[(g+1)%i.length],M=p-x,v=y-m,C=Math.hypot(M,v);C>t&&(t=C,e=M/C,n=v/C)}const o=-n,s=e;let r=1/0,a=-1/0,l=1/0,u=-1/0;for(const[g,x]of i){const m=g*e+x*n,p=g*o+x*s;m<r&&(r=m),m>a&&(a=m),p<l&&(l=p),p>u&&(u=p)}const d=a-r,h=u-l,c=(r+a)*.5*e+(l+u)*.5*o,f=(r+a)*.5*n+(l+u)*.5*s;return h>d?{cx:c,cz:f,ux:o,uz:s,vx:-e,vz:-n,lenU:h,lenV:d,area:d*h}:{cx:c,cz:f,ux:e,uz:n,vx:o,vz:s,lenU:d,lenV:h,area:d*h}}function Hr(i,t,e,n,o=3.5,s=!1){const[r,a]=i,[l,u]=t,d=Math.hypot(l-r,u-a),h=n-e,c=new $e,f=new Float32Array([r,e,a,r,n,a,l,n,u,r,e,a,l,n,u,l,e,u]),g=s?1:d/o,x=s?1:h/o,m=s?new Float32Array([1,0,1,1,0,1,1,0,0,1,0,0]):new Float32Array([0,0,0,x,g,x,0,0,g,x,g,0]);return c.setAttribute("position",new Ie(f,3)),c.setAttribute("uv",new Ie(m,2)),c.computeVertexNormals(),c}function Cl(i,t,e){let n="Norte";return Math.abs(i)>Math.abs(t)?n=i>0?"Este":"Oeste":n=t<0?"Norte":"Sur",`Cara ${n} · ${e.toFixed(1).replace(".",",")} m`}function u1(i,t,e,n,o,s,r,a){const u=t.lenU*.5+.42,d=t.lenV*.5+.42,h=Math.min(3.4,Math.max(1.25,t.lenV*.5*n)),c=(st,Q,rt)=>[t.cx+st*t.ux+Q*t.vx,rt,t.cz+st*t.uz+Q*t.vz],f=c(-u,0,e+h),g=c(+u,0,e+h),x=c(-u,-d,e-.16),m=c(+u,-d,e-.16),p=c(-u,+d,e-.16),y=c(+u,+d,e-.16),M=Math.hypot(d,h+.16),v=u*2/3.2,C=M/2.6,b=new $e,E=new Float32Array([...x,...m,...g,...x,...g,...f,...y,...p,...f,...y,...f,...g]),P=new Float32Array([0,0,v,0,v,C,0,0,v,C,0,C,0,0,v,0,v,C,0,0,v,C,0,C]);b.setAttribute("position",new Ie(E,3)),b.setAttribute("uv",new Ie(P,2)),b.computeVertexNormals();const w=new k(b,o);w.material.side=en,w.castShadow=!0,w.receiveShadow=!0,i.add(w);const _=new ie(.11,.11,u*2+.12,6);_.rotateZ(Math.PI/2);const T=new k(_,r.darkTimber);T.position.set(t.cx,e+h+.04,t.cz),T.rotation.y=Math.atan2(-t.uz,t.ux),i.add(T);const I=t.lenU*.5-.02,U=t.lenV*.5,F=c(-I,-U,e),Y=c(-I,+U,e),H=c(-I,0,e+h),N=c(+I,+U,e),G=c(+I,-U,e),q=c(+I,0,e+h),V=new $e,B=new Float32Array([...Y,...F,...H,...G,...N,...q]),X=new Float32Array([0,0,U*2/3.5,0,U/3.5,h/3.5,0,0,U*2/3.5,0,U/3.5,h/3.5]);V.setAttribute("position",new Ie(B,3)),V.setAttribute("uv",new Ie(X,2)),V.computeVertexNormals();const ct=s.clone();ct.side=en;const $=new k(V,ct);if($.castShadow=!0,$.receiveShadow=!0,i.add($),a){const st=c(t.lenU*.22,t.lenV*.16,e+h*.65),Q=new pe;Q.position.set(st[0],st[1],st[2]);const rt=new k(new ie(.42,.48,2.25,10),r.lintelStone);rt.position.y=.9,rt.castShadow=!0,Q.add(rt);const yt=new k(new ln(.62,.72,10),o);yt.position.y=2.3,yt.castShadow=!0,Q.add(yt);const At=new k(new mn(.11,7,7),r.lintelStone);At.position.y=2.7,Q.add(At),i.add(Q)}}function d1(i,t,e,n,o,s){const r=new an;t.forEach(([f,g],x)=>{x===0?r.moveTo(f,-g):r.lineTo(f,-g)}),r.closePath();for(const f of e){const g=new Ys;f.forEach(([x,m],p)=>{p===0?g.moveTo(x,-m):g.lineTo(x,-m)}),g.closePath(),r.holes.push(g)}const a=new An(r,{depth:.36,bevelEnabled:!0,bevelThickness:.14,bevelSize:.28,bevelSegments:2});a.rotateX(-Math.PI/2);const l=a.attributes.position,u=a.attributes.uv;for(let f=0;f<l.count;f++)u.setXY(f,l.getX(f)/3.4,l.getZ(f)/3.4);u.needsUpdate=!0;const d=new k(a,o);d.position.y=n-.04,d.castShadow=!0,d.receiveShadow=!0,i.add(d);const h=new An(r,{depth:.16,bevelEnabled:!0,bevelThickness:.02,bevelSize:.18,bevelSegments:1});h.rotateX(-Math.PI/2);const c=new k(h,s.darkTimber);c.position.y=n-.14,i.add(c)}function h1(i,t,e,n,o,s,r,a,l,u){const[d,h]=t,[c,f]=e,g=c-d,x=f-h,m=Math.hypot(g,x);if(m<3.4)return;const p=x/m,y=-g/m,M=Math.atan2(p,y),v=(E,P,w=.05)=>{const _=d+g*E+p*w,T=h+x*E+y*w,I=new pe;return I.position.set(_,P,T),I.rotation.y=M,I};if(r){const E=v(.5,n,.04),P=u?1.85:1.15,w=u?2.75:2.15,_=P+.44,T=new k(new he(_,w+.18,.24),a.lintelStone);T.position.set(0,(w+.18)*.5-.15,.04),E.add(T);const I=new k(new ie(_*.5,_*.5,.24,14,1,!1,0,Math.PI),a.lintelStone);I.rotation.z=Math.PI/2,I.rotation.x=Math.PI/2,I.position.set(0,w-.02,.04),E.add(I);const U=new k(new he(P,w-.05,.08),a.oakDoor);U.position.set(0,(w-.05)*.5-.15,.15),E.add(U);const F=new k(new ie(P*.5,P*.5,.08,12,1,!1,0,Math.PI),a.oakDoor);F.rotation.z=Math.PI/2,F.rotation.x=Math.PI/2,F.position.set(0,w-.16,.15),E.add(F),i.add(E)}if(u||s<1)return;const C=Math.max(1,Math.min(4,Math.floor((m-1.4)/3.4))),b=Math.min(s,4);for(let E=1;E<b;E++){const P=n+E*2.85+.55;if(!(P+.85>o))for(let w=0;w<C;w++){const _=(w+1)/(C+1),T=v(_,P,.04),I=.82,U=1.18,F=new k(new he(I+.24,.12,.24),a.lintelStone);F.position.set(0,-U*.5-.04,.08),T.add(F);const Y=new k(new he(I+.28,.16,.2),a.lintelStone);Y.position.set(0,U*.5+.06,.05),T.add(Y);const H=new k(new he(I,U,.06),a.darkGlass);H.position.set(0,0,.03),T.add(H);const N=new k(new he(.05,U,.09),a.darkTimber);N.position.set(0,0,.05),T.add(N);const G=new k(new he(I,.05,.09),a.darkTimber);G.position.set(0,.12,.05),T.add(G);const q=.32,V=new k(new he(q,U-.04,.05),l);V.position.set(-I*.5-q*.5-.02,0,.07),T.add(V);const B=new k(new he(q,U-.04,.05),l);if(B.position.set(I*.5+q*.5+.02,0,.07),T.add(B),r&&E===1&&w===Math.floor(C/2)){const X=new k(new he(1.7,.1,.65),a.lintelStone);X.position.set(0,-U*.5-.08,.32),T.add(X);const ct=new k(new he(1.7,.05,.05),a.iron);ct.position.set(0,-U*.5+.78,.6),T.add(ct);for(let Q=-3;Q<=3;Q++){const rt=new k(new he(.035,.86,.035),a.iron);rt.position.set(Q*.25,-U*.5+.35,.6),T.add(rt)}const $=new k(new he(.04,.05,.6),a.iron);$.position.set(-.83,-U*.5+.78,.32),T.add($);const st=$.clone();st.position.x=.83,T.add(st)}i.add(T)}}}function f1(i,t,e,n){const r=t.cx-t.ux*(t.lenU*.42),a=t.cz-t.uz*(t.lenU*.42),l=new pe;l.position.set(r,e-2,a),l.rotation.y=Math.atan2(-t.uz,t.ux);const u=n.churchStone.map.clone(),d=n.churchStone.bumpMap.clone();u.repeat.set(1.3,4),d.repeat.set(1.3,4),u.needsUpdate=!0,d.needsUpdate=!0;const h=new bt({map:u,bumpMap:d,bumpScale:.09,roughness:.9}),c=new k(new he(4.3,13.8+2,4.3),h);c.position.y=(13.8+2)*.5,c.castShadow=!0,c.receiveShadow=!0,l.add(c);const f=new k(new he(4.3+.32,.28,4.3+.32),n.lintelStone);f.position.y=13.8-1.15,l.add(f);const g=13.8+.25;for(let M=0;M<4;M++){const v=new pe;v.rotation.y=M*Math.PI/2;for(const C of[-.82,.82]){const b=new k(new he(.92,1.55,.14),n.belfryDark);b.position.set(C,g,4.3*.5+.02),v.add(b);const E=new k(new ie(.46,.46,.14,10,1,!1,0,Math.PI),n.belfryDark);E.rotation.z=Math.PI/2,E.rotation.x=Math.PI/2,E.position.set(C,g+.77,4.3*.5+.02),v.add(E)}l.add(v)}const x=jn(n.roofs[0],2,2),m=new k(new ln(4.3*.79,4.4,4),x);m.rotation.y=Math.PI/4,m.position.y=13.8+2+2.2-.12,m.castShadow=!0,l.add(m);const p=new k(new he(.11,1.65,.11),n.iron);p.position.y=13.8+2+4.4+.45,l.add(p);const y=new k(new he(.95,.11,.11),n.iron);y.position.y=13.8+2+4.4+.8,l.add(y),i.add(l)}function p1(i,t,e,n){const o=new pe;o.name="village_buildings",i.add(o);const s=new Map,r=[],a=[],l=[];for(const u of t.buildings){const d=new pe;d.name=`building_${u.id}`,d.userData={buildingId:u.id};let h=null,c=new Map,f=-1/0,g=null,x=null;if(r1(u)){const C=a1(d,u,e,n,r,a);c=C.walls,h=C.mainFacade,f=C.buildingMaxY,g=C.customStyleLabel,x=C.customFocus||null,C.lanternRef&&l.push(C.lanternRef),C.lanternRefs&&l.push(...C.lanternRefs)}else{const C=u.isChurch?n.churchStone:n.stones[u.stoneVariant%n.stones.length],b=n.roofs[u.roofVariant%n.roofs.length],E=n.shutterColors[u.stoneVariant%n.shutterColors.length],P=[...u.parts].sort((w,_)=>{if(u.isChurch)return _.area-w.area;const T=w.floors*100+w.area;return _.floors*100+_.area-T})[0];for(const w of u.parts){const _=w.exterior;if(!_||_.length<3)continue;const T=_.map(([V,B])=>e(V,B)),I=Math.min(...T),U=Math.max(...T),F=T.reduce((V,B)=>V+B,0)/T.length,Y=I-3.6;let H,N=!0;if(u.isChurch)H=F+6.8;else if(w.floors===0)H=U+1.35,N=!1;else if(u.condition==="declined")H=F+Math.max(2.1,w.floors*2.05),N=!1;else{const V=u.use==="2_agriculture"||u.use==="3_industrial"?2.65:2.95;H=U+.4+w.floors*V}H>f&&(f=H),a.push({buildingId:u.id,exterior:_,holes:w.holes||[],minX:Math.min(..._.map(V=>V[0])),maxX:Math.max(..._.map(V=>V[0])),minZ:Math.min(..._.map(V=>V[1])),maxZ:Math.max(..._.map(V=>V[1]))});let G=-1;if(w===P&&w.floors>=1&&u.condition!=="declined"){if(u.entrance){let V=1/0;for(let B=0;B<_.length;B++){const X=_[B],ct=_[(B+1)%_.length];if(Math.hypot(ct[0]-X[0],ct[1]-X[1])<2.2)continue;const st=Al(u.entrance[0],u.entrance[1],X[0],X[1],ct[0],ct[1]);st<V&&(V=st,G=B)}}if(G===-1){let V=-1;for(let B=0;B<_.length;B++){const X=_[B],ct=_[(B+1)%_.length],$=Math.hypot(ct[0]-X[0],ct[1]-X[1]);$>V&&(V=$,G=B)}}}const q=new bt({map:C.map,bumpMap:C.bumpMap,bumpScale:.08,roughness:.92,metalness:.02});for(let V=0;V<_.length;V++){const B=_[V],X=_[(V+1)%_.length],ct=Math.hypot(X[0]-B[0],X[1]-B[1]);if(ct<.05)continue;const $=V===G,st=`${w.id}_e${V}`,Q=(X[1]-B[1])/ct,rt=-(X[0]-B[0])/ct,yt=(B[0]+X[0])*.5,At=(B[1]+X[1])*.5,wt=e(yt,At),Ut=Hr(B,X,Y,H,3.5,!1),ut=new k(Ut,q);ut.castShadow=!0,ut.receiveShadow=!0,ut.userData={buildingId:u.id,wallKey:st,isMainFacade:$},d.add(ut),r.push(ut);const K=Hr(B,X,wt-.15,H,3.5,!0),D=new k(K,new bt({visible:!1}));D.position.set(Q*.035,0,rt*.035),D.visible=!1,D.userData={buildingId:u.id,wallKey:st,isPhotoOverlay:!0},d.add(D);const dt=new pe;if(dt.userData={buildingId:u.id,wallKey:st,isFacadeDetail:!0,isMainDetail:$},w.floors>=1&&u.condition!=="declined"&&ct>=3.4){const mt=(e(B[0],B[1])+e(X[0],X[1]))*.5;h1(dt,B,X,mt,H,w.floors,$,n,E,u.isChurch)}d.add(dt);const et={wallKey:st,label:$?`Fachada principal · ${Cl(Q,rt,ct)}`:Cl(Q,rt,ct),mesh:ut,overlayMesh:D,decGroup:dt,width:ct,height:H-(wt-.15),midX:yt,midZ:At,midGroundY:wt,nx:Q,nz:rt,hasPhoto:!1,photoDataUrl:null};c.set(st,et),$&&(h=et)}for(const V of w.holes||[])for(let B=0;B<V.length;B++){const X=V[B],ct=V[(B+1)%V.length];if(Math.hypot(ct[0]-X[0],ct[1]-X[1])<.05)continue;const $=Hr(X,ct,Y,H,3.5,!1),st=new k($,q);st.castShadow=!0,st.receiveShadow=!0,st.userData={buildingId:u.id},d.add(st),r.push(st)}if(N){const V=l1(_),B=c1(_),X=V.area>0?B/V.area:0,ct=jn(b,1,1);if((!w.holes||w.holes.length===0)&&X>.72){const $=u.isChurch?.62:.44,st=!u.isChurch&&w===P&&u.use==="1_residential";u1(d,V,H,$,ct,q,n,st)}else d1(d,_,w.holes||[],H,ct,n);u.isChurch&&w===P&&f1(d,V,F,n)}else{const V=new an;_.forEach(([ct,$],st)=>{st===0?V.moveTo(ct,-$):V.lineTo(ct,-$)}),V.closePath();const B=new Yn(V);B.rotateX(-Math.PI/2);const X=new k(B,n.lintelStone);X.position.y=H+.02,X.receiveShadow=!0,d.add(X)}}}const m=new Ii().setFromObject(d),p=new Z,y=new Z;m.getSize(p),m.getCenter(y);const M=new od(new he(p.x+.65,p.y+.65,p.z+.65)),v=new Wu(M,n.highlightLineMat);v.position.copy(y),v.visible=!1,i.add(v),o.add(d),s.set(u.id,{data:u,group:d,highlightMesh:v,walls:c,mainFacade:h,customStyleLabel:g,customFocus:x,centerX:y.x,centerZ:y.z,topY:f})}return{buildingsGroup:o,buildingsMap:s,clickableMeshes:r,collisionPolys:a,setLanternGlow(u){for(const d of l)d.glassMat.emissiveIntensity=.18+u*2.4,d.light.intensity=u*12},isBlocked(u,d,h=.65){for(const c of a)if(!(u<c.minX-h||u>c.maxX+h||d<c.minZ-h||d>c.maxZ+h)){if(El(u,d,c.exterior)){let f=!1;for(const g of c.holes)if(El(u,d,g)){f=!0;break}if(!f)return!0}for(let f=0;f<c.exterior.length;f++){const g=c.exterior[f],x=c.exterior[(f+1)%c.exterior.length];if(Al(u,d,g[0],g[1],x[0],x[1])<h)return!0}}return!1}}}function Rl(i){let t=0;for(const r of i){const a=r.index?r.toNonIndexed():r;t+=a.attributes.position.count}const e=new Float32Array(t*3),n=new Float32Array(t*3);let o=0;for(const r of i){const a=r.index?r.toNonIndexed():r;a.attributes.normal||a.computeVertexNormals();const l=a.attributes.position.array,u=a.attributes.normal.array;e.set(l,o),n.set(u,o),o+=l.length}const s=new $e;return s.setAttribute("position",new Ie(e,3)),s.setAttribute("normal",new Ie(n,3)),s}function m1(i,t,e,n){const o=new pe;o.name="vegetation_and_props",i.add(o);const s=t.trees||[],r=s.filter(m=>m.t===0),a=s.filter(m=>m.t!==0);if(r.length>0){const m=new ie(.16,.34,4.2,6);m.translate(0,2.1,0);const p=new bt({color:6045228,roughness:.95}),y=new ln(2.3,3.6,7);y.translate(0,4.2,0);const M=new ln(1.85,3.3,7);M.translate(0,6.2,0);const v=new ln(1.25,2.8,7);v.translate(0,8,0);const C=Rl([y,M,v]),b=new bt({color:3099442,roughness:.9,flatShading:!0}),E=new ys(m,p,r.length),P=new ys(C,b,r.length);E.castShadow=!1,P.castShadow=!0,P.receiveShadow=!0;const w=new xn,_=new Ge;r.forEach((T,I)=>{const U=e(T.x,T.z)-.35;w.position.set(T.x,U,T.z),w.rotation.set(0,T.r||0,0),w.scale.set(T.s*.95,T.s*1.12,T.s*.95),w.updateMatrix(),E.setMatrixAt(I,w.matrix),P.setMatrixAt(I,w.matrix);const F=.85+I*37%100/300;_.setRGB(.18*F,.3*F,.19*F),P.setColorAt(I,_)}),E.instanceMatrix.needsUpdate=!0,P.instanceMatrix.needsUpdate=!0,P.instanceColor&&(P.instanceColor.needsUpdate=!0),o.add(E),o.add(P)}if(a.length>0){const m=new ie(.18,.32,3,6);m.translate(0,1.5,0);const p=new bt({color:5193262,roughness:.96}),y=new Ai(2.2,0);y.translate(0,4.2,0);const M=new Ai(1.55,0);M.translate(1.1,3.8,.4);const v=new Ai(1.45,0);v.translate(-1,3.7,-.5);const C=Rl([y,M,v]),b=new bt({color:16777215,roughness:.92,flatShading:!0}),E=new ys(m,p,a.length),P=new ys(C,b,a.length);P.castShadow=!0,P.receiveShadow=!0;const w=new xn,_=new Ge;a.forEach((T,I)=>{const U=e(T.x,T.z)-.35;w.position.set(T.x,U,T.z),w.rotation.set(0,T.r||0,0),w.scale.set(T.s*.92,T.s*.88,T.s*.92),w.updateMatrix(),E.setMatrixAt(I,w.matrix),P.setMatrixAt(I,w.matrix);const F=I*53%100/100;_.setRGB(.27+F*.14,.38+F*.1,.18+F*.04),P.setColorAt(I,_)}),E.instanceMatrix.needsUpdate=!0,P.instanceMatrix.needsUpdate=!0,P.instanceColor&&(P.instanceColor.needsUpdate=!0),o.add(E),o.add(P)}const l=new bt({color:2369064,roughness:.55,metalness:.7}),u=new bt({color:16770224,emissive:16757575,emissiveIntensity:.15,roughness:.3}),d=[],h=[[-25,22],[-12,12],[2,2],[12,-14],[20,-34],[18,-56],[8,-76],[-16,40]],c=[];for(const[m,p]of h){let y=m,M=p;if(n(y,M,1.3)){let _=!1;for(let T=2;T<=12&&!_;T+=2)for(let I=0;I<8;I++){const U=I/8*Math.PI*2,F=m+Math.cos(U)*T,Y=p+Math.sin(U)*T;if(!n(F,Y,1.3)){y=F,M=Y,_=!0;break}}if(!_)continue}const v=e(y,M),C=new pe;C.position.set(y,v,M);const b=new k(new ie(.055,.085,3.6,8),l);b.position.y=1.8,b.castShadow=!0,C.add(b);const E=new k(new he(.55,.06,.06),l);E.position.set(.25,3.55,0),C.add(E);const P=new k(new ln(.24,.18,4),l);P.rotation.y=Math.PI/4,P.position.set(.48,3.5,0),C.add(P);const w=new k(new he(.22,.28,.22),u);if(w.position.set(.48,3.28,0),C.add(w),c.length<4){const _=new gi(16758880,0,22,1.6);_.position.set(.48,3.25,0),C.add(_),d.push(_)}o.add(C),c.push([y,M])}const f=t.spawn,g=[[3,-4.5],[-3.2,-4],[3.8,3],[-3.8,3]];let x=null;for(const[m,p]of g){const y=f.x+m,M=f.z+p;if(!n(y,M,1.2)){x=[y,M];break}}if(x){const[m,p]=x,y=e(m,p),M=new pe;M.position.set(m,y,p),M.rotation.y=f.yaw+Math.PI*.12;const v=new bt({color:4928804,roughness:.9}),C=new k(new ie(.06,.075,2,8),v);C.position.y=1,C.castShadow=!0,M.add(C);const b=document.createElement("canvas");b.width=512,b.height=192;const E=b.getContext("2d");E.fillStyle="#3d2c1e",E.fillRect(0,0,b.width,b.height),E.strokeStyle="#c8a97a",E.lineWidth=8,E.strokeRect(12,12,b.width-24,b.height-24),E.fillStyle="#f5ebd6",E.font="bold 46px Georgia, serif",E.textAlign="center",E.fillText("LIGÜERRE DE ARA",256,88),E.fillStyle="#d9b578",E.font="600 26px system-ui, sans-serif",E.fillText("FISCAL · SOBRARBE · 723 m",256,138);const P=new ve(b);P.colorSpace=Je;const w=new bt({map:P,roughness:.78}),_=new k(new he(1.55,.58,.08),v);_.position.y=1.75,_.castShadow=!0,M.add(_);const T=new k(new In(1.5,.54),w);T.position.set(0,1.75,.045),M.add(T);const I=new k(new In(1.5,.54),w);I.position.set(0,1.75,-.045),I.rotation.y=Math.PI,M.add(I),o.add(M)}return{setLanternGlow(m){u.emissiveIntensity=.15+m*2.2;for(const p of d)p.intensity=m*14}}}const po=1.68,kr=1.5,Vr=4.4,Pl=2.2,g1=9.5,Wr=-.2,Dl=.42,Il=18,Ll=.65,x1=.85;function _1(i,t,e,n,o,s,r={}){const a=r.character||null,l=r.onModeChange||null,u=o.x,d=o.z,h=e(u,d),c={mode:"third",lastWalkMode:"third",pos:new Z(u,h+po,d),groundPos:{x:u,z:d},yaw:o.yaw||0,charYaw:o.yaw||0,pitch:Wr,cameraDist:Vr,currentCamDist:Vr,camPos:new Z,bobPhase:0,pointerLocked:!1,dragging:!1,dragMoved:0,lastX:0,lastY:0,keys:new Set,transition:null};i.rotation.order="YXZ";const f=new Z(0,1,0),g={pos:new Z,safeDist:Vr};function x(B,X=c.mode){return X==="third"?Math.max(-1.15,Math.min(.55,B)):Math.max(-1.42,Math.min(1.42,B))}function m(B){return B==="walk"?c.lastWalkMode||"third":B==="third"||B==="first"||B==="drone"?B:c.lastWalkMode||"third"}function p(B,X){let ct=(X-B+Math.PI)%(Math.PI*2)-Math.PI;return ct<-Math.PI&&(ct+=Math.PI*2),ct}function y(B,X,ct){const st=e(B-.35,X),Q=e(B+.35,X),rt=e(B,X-.35),yt=e(B,X+.35);return ct.set(st-Q,2*.35,rt-yt).normalize()}function M(B,X){const ct=Math.cos(X);return{x:-Math.sin(B)*ct,y:Math.sin(X),z:-Math.cos(B)*ct}}function v(B,X,ct,$,st,Q){const rt=M($,st);let yt=0;for(let At=1;At<=Il;At++){const wt=.08+.92*At/Il,Ut=Q*wt,ut=B-rt.x*Ut,K=X-rt.y*Ut,D=ct-rt.z*Ut;if(n(ut,D,Dl)||K<e(ut,D)+Dl)return Math.max(Ll,yt||Ll);yt=Ut}return Q}function C(B,X,ct,$,st,Q){const yt=e(B,X)+kr,At=v(B,yt,X,ct,$,st),wt=M(ct,$),Ut=B-wt.x*At,ut=X-wt.z*At,K=Math.max(yt-wt.y*At,e(Ut,ut)+.35);return Q.pos.set(Ut,K,ut),Q.safeDist=At,Q}function b(B,X,ct=.85){let $=Math.max(-460,Math.min(460,B)),st=Math.max(-460,Math.min(460,X));if(!n($,st,ct))return{x:$,z:st};for(let Q=2;Q<=24;Q+=2)for(let rt=0;rt<12;rt++){const yt=rt/12*Math.PI*2,At=Math.max(-460,Math.min(460,$+Math.cos(yt)*Q)),wt=Math.max(-460,Math.min(460,st+Math.sin(yt)*Q));if(!n(At,wt,ct))return{x:At,z:wt}}return{x:o.x,z:o.z}}function E(){const B=document.getElementById("crosshair");B&&B.classList.toggle("hidden",!(c.pointerLocked&&c.mode==="first"))}function P(B,X,ct){if(!a)return;const $=c.mode==="drone"?c.groundPos.x:c.pos.x,st=c.mode==="drone"?c.groundPos.z:c.pos.z,Q=e($,st);y($,st,f),a.setPose($,Q,st,c.charYaw,f),a.update(B,{speed:X,maxWalkSpeed:5.6,isSprinting:ct});const rt=c.mode==="first"||c.mode==="third"&&c.currentCamDist<x1;a.setVisible(!rt)}function w(B){const X=m(B);if(c.mode===X)return;const ct=c.mode;if(c.mode=X,(X==="third"||X==="first")&&(c.lastWalkMode=X),c.transition=null,E(),X==="drone"){const $=ct==="drone"?c.groundPos.x:c.pos.x,st=ct==="drone"?c.groundPos.z:c.pos.z;c.groundPos.x=$,c.groundPos.z=st;const Q=new Z($-45,Math.max(e($,st)+58,75),st+65),rt=0,yt=-10,At=rt-Q.x,wt=yt-Q.z,Ut=Math.atan2(-At,-wt),ut=Math.hypot(At,wt),K=e(rt,yt)-Q.y,D=x(Math.atan2(K,ut),"drone");c.transition={kind:"drone",fromPos:i.position.clone(),toPos:Q,fromYaw:c.yaw,toYaw:Ut,fromPitch:c.pitch,toPitch:D,t:0,dur:.9};return}if(ct==="drone"){const $=Math.max(-440,Math.min(440,c.pos.x)),st=Math.max(-440,Math.min(440,c.pos.z)),Q=b($,st,.9),rt=e(Q.x,Q.z),yt=X==="third"?Wr:-.02;c.groundPos.x=Q.x,c.groundPos.z=Q.z,c.charYaw=c.yaw;const At=new Z(Q.x,rt+po,Q.z),wt=X==="third"?C(Q.x,Q.z,c.yaw,yt,c.cameraDist,g).pos.clone():At.clone();c.pos.copy(At),c.currentCamDist=X==="third"?g.safeDist:0,c.transition={kind:"cam-to-ground",fromPos:i.position.clone(),toPos:wt,fromYaw:c.yaw,toYaw:c.yaw,fromPitch:c.pitch,toPitch:yt,t:0,dur:.75};return}if(X==="third"){c.charYaw=c.yaw;const $=c.pitch>-.08&&c.pitch<.14?Wr:x(c.pitch,"third");Math.abs($-c.pitch)>.01&&(c.transition={kind:"pitch",fromPitch:c.pitch,toPitch:$,t:0,dur:.3})}else{const $=Math.max(-.5,x(c.pitch,"first"));Math.abs($-c.pitch)>.01&&(c.transition={kind:"pitch",fromPitch:c.pitch,toPitch:$,t:0,dur:.25})}}function _(B,X,ct=null,$=null,st=!1){const Q=c.mode;st&&c.mode==="drone"&&(c.mode=c.lastWalkMode||"third",E(),l&&l(c.mode,!1));const rt=Math.max(-460,Math.min(460,B)),yt=Math.max(-460,Math.min(460,X)),At=c.mode==="drone"?{x:rt,z:yt}:b(rt,yt,.85),wt=e(At.x,At.z),Ut=ct!==null?ct:c.yaw;let ut=c.pitch;if($!==null&&(ut=c.mode==="third"?Math.max(-.65,Math.min(.25,$-.14)):$),ut=x(ut,c.mode),c.mode==="drone"){const dt=Math.max(wt+28,c.pos.y);c.transition={kind:"drone",fromPos:i.position.clone(),toPos:new Z(At.x,dt,At.z),fromYaw:c.yaw,toYaw:Ut,fromPitch:c.pitch,toPitch:ut,t:0,dur:.6};return}c.groundPos.x=At.x,c.groundPos.z=At.z;const K=c.charYaw;ct!==null&&Q==="drone"&&(c.charYaw=Ut);const D=new Z(At.x,wt+po,At.z);if(Q==="drone"){const dt=c.mode==="third"?C(At.x,At.z,Ut,ut,c.cameraDist,g).pos.clone():D.clone();c.pos.copy(D),c.currentCamDist=c.mode==="third"?g.safeDist:0,c.transition={kind:"cam-to-ground",fromPos:i.position.clone(),toPos:dt,fromYaw:c.yaw,toYaw:Ut,fromPitch:c.pitch,toPitch:ut,t:0,dur:.65};return}c.transition={kind:"player",fromPos:c.pos.clone(),toPos:D,fromYaw:c.yaw,toYaw:Ut,fromCharYaw:K,toCharYaw:Ut,fromPitch:c.pitch,toPitch:ut,t:0,dur:.6}}function T(){if(t.requestPointerLock)try{t.requestPointerLock()}catch{}}const I=B=>{if(B.target&&(B.target.tagName==="INPUT"||B.target.tagName==="TEXTAREA"))return;if((B.code==="KeyV"||!B.ctrlKey&&!B.metaKey&&!B.altKey&&B.key&&B.key.toLowerCase()==="v")&&!B.repeat){c.mode==="drone"?w("third"):w(c.mode==="third"?"first":"third"),l&&l(c.mode,!0);return}["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(B.code)&&B.preventDefault(),c.keys.add(B.code)},U=B=>c.keys.delete(B.code);window.addEventListener("keydown",I),window.addEventListener("keyup",U),window.addEventListener("blur",()=>c.keys.clear());const F=()=>{c.pointerLocked=document.pointerLockElement===t,document.body.classList.toggle("pointer-locked",c.pointerLocked),E()};document.addEventListener("pointerlockchange",F);const Y=B=>{B.button!==0&&B.pointerType==="mouse"||(c.dragging=!0,c.dragMoved=0,c.lastX=B.clientX,c.lastY=B.clientY)},H=B=>{if(c.pointerLocked){c.yaw-=B.movementX*.0024,c.pitch=x(c.pitch-B.movementY*.0024),c.transition=null;return}if(!c.dragging)return;const X=B.clientX-c.lastX,ct=B.clientY-c.lastY;c.lastX=B.clientX,c.lastY=B.clientY,c.dragMoved+=Math.hypot(X,ct),c.dragMoved>3&&(c.yaw-=X*.0042,c.pitch=x(c.pitch-ct*.0042),c.transition=null)},N=B=>{const X=c.dragging&&c.dragMoved<6;c.dragging=!1,X&&s&&s(B.clientX,B.clientY)};t.addEventListener("pointerdown",Y),window.addEventListener("pointermove",H),window.addEventListener("pointerup",N),t.addEventListener("dblclick",()=>T());const G=B=>{if(c.mode==="third"){B.preventDefault(),c.cameraDist=Math.max(Pl,Math.min(g1,c.cameraDist+Math.sign(B.deltaY)*.55));return}if(c.mode!=="drone")return;B.preventDefault();const X=new Z(-Math.sin(c.yaw),0,-Math.cos(c.yaw)),ct=-Math.sign(B.deltaY)*10;c.pos.addScaledVector(X,ct*.6),c.pos.y=Math.max(e(c.pos.x,c.pos.z)+4,Math.min(900,c.pos.y+Math.sign(B.deltaY)*4))};t.addEventListener("wheel",G,{passive:!1});function q(B){const X=Math.max(0,Math.min(.05,B)),ct=c.pos.x,$=c.pos.z;let st=null;if(c.transition){c.transition.t+=X;const et=Math.min(1,c.transition.t/c.transition.dur),mt=1-Math.pow(1-et,3);c.transition.kind==="pitch"?c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*mt:c.transition.kind==="cam-to-ground"?(st=c.camPos.lerpVectors(c.transition.fromPos,c.transition.toPos,mt),c.yaw=c.transition.fromYaw+p(c.transition.fromYaw,c.transition.toYaw)*mt,c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*mt):(c.pos.lerpVectors(c.transition.fromPos,c.transition.toPos,mt),c.yaw=c.transition.fromYaw+p(c.transition.fromYaw,c.transition.toYaw)*mt,c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*mt,c.transition.kind==="player"&&c.transition.fromCharYaw!==void 0&&(c.charYaw=c.transition.fromCharYaw+p(c.transition.fromCharYaw,c.transition.toCharYaw)*mt)),et>=1&&(c.transition=null)}const Q=(c.keys.has("KeyW")||c.keys.has("ArrowUp")?1:0)-(c.keys.has("KeyS")||c.keys.has("ArrowDown")?1:0),rt=(c.keys.has("KeyD")||c.keys.has("ArrowRight")?1:0)-(c.keys.has("KeyA")||c.keys.has("ArrowLeft")?1:0),yt=c.keys.has("ShiftLeft")||c.keys.has("ShiftRight"),At=-Math.sin(c.yaw),wt=-Math.cos(c.yaw),Ut=Math.cos(c.yaw),ut=-Math.sin(c.yaw),K=c.mode==="third"||c.mode==="first",D=Q!==0||rt!==0;if(D){c.transition=null,st=null;const et=Math.hypot(Q,rt)||1,mt=(At*Q+Ut*rt)/et,Tt=(wt*Q+ut*rt)/et,Ht=K?yt?12.5:5.6:yt?95:38,Nt=mt*Ht*X,L=Tt*Ht*X;if(K){const R=Math.max(-465,Math.min(465,c.pos.x+Nt)),tt=Math.max(-465,Math.min(465,c.pos.z+L));if(n(R,tt,.7)?n(R,c.pos.z,.7)?n(c.pos.x,tt,.7)||(c.pos.z=tt):c.pos.x=R:(c.pos.x=R,c.pos.z=tt),c.groundPos.x=c.pos.x,c.groundPos.z=c.pos.z,c.bobPhase+=X*(yt?12:7.5),c.mode==="third"){const pt=Math.atan2(-mt,-Tt),_t=1-Math.exp(-12*X);c.charYaw+=p(c.charYaw,pt)*_t}else c.charYaw=c.yaw}else c.pos.x=Math.max(-3200,Math.min(3200,c.pos.x+Nt)),c.pos.z=Math.max(-3200,Math.min(3200,c.pos.z+L))}let dt=0;if(K){const et=e(c.pos.x,c.pos.z),mt=c.mode==="first"&&D?Math.sin(c.bobPhase)*.045:0;if(c.pos.y=et+po+mt,(!c.transition||c.transition.kind==="pitch")&&(dt=Math.hypot(c.pos.x-ct,c.pos.z-$)/Math.max(X,1e-4)),st)i.position.copy(st);else if(c.mode==="third"){const Tt=et+kr,Ht=v(c.pos.x,Tt,c.pos.z,c.yaw,c.pitch,c.cameraDist),Nt=Ht<c.currentCamDist?22:7;c.currentCamDist+=(Ht-c.currentCamDist)*(1-Math.exp(-Nt*X)),Math.abs(Ht-c.currentCamDist)<.005&&(c.currentCamDist=Ht);const L=M(c.yaw,c.pitch),R=c.pos.x-L.x*c.currentCamDist,tt=c.pos.z-L.z*c.currentCamDist,pt=Math.max(Tt-L.y*c.currentCamDist,e(R,tt)+.35);i.position.set(R,pt,tt)}else if(c.currentCamDist>.02){c.currentCamDist+=(0-c.currentCamDist)*(1-Math.exp(-16*X)),c.currentCamDist<.02&&(c.currentCamDist=0);const Tt=Math.min(1,c.currentCamDist/Math.max(Pl,.1)),Ht=et+po+(kr-po)*Tt,Nt=M(c.yaw,c.pitch),L=c.pos.x-Nt.x*c.currentCamDist,R=c.pos.z-Nt.z*c.currentCamDist,tt=Math.max(Ht-Nt.y*c.currentCamDist,e(L,R)+.35);i.position.set(L,tt,R)}else c.currentCamDist=0,i.position.copy(c.pos)}else{const et=(c.keys.has("Space")||c.keys.has("KeyE")?1:0)-(c.keys.has("KeyQ")||c.keys.has("KeyC")?1:0);et!==0&&(c.transition=null,c.pos.y+=et*(yt?75:32)*X);const mt=e(c.pos.x,c.pos.z)+4;c.pos.y<mt&&(c.pos.y=mt),c.pos.y>1200&&(c.pos.y=1200),i.position.copy(c.pos)}i.rotation.y=c.yaw,i.rotation.x=c.pitch,P(X,dt,yt&&dt>7)}const V=C(c.pos.x,c.pos.z,c.yaw,c.pitch,c.cameraDist,g);return c.currentCamDist=V.safeDist,i.position.copy(V.pos),i.rotation.y=c.yaw,i.rotation.x=c.pitch,P(0,0,!1),{state:c,update:q,setMode:w,teleport:_,requestPointerLock:T,setVirtualKey(B,X){X?c.keys.add(B):c.keys.delete(B)},getHeadingDegrees(){let B=-c.yaw*180/Math.PI;return B=(B%360+360)%360,Math.round(B)}}}const v1=new Z(0,1,0);function Vo(i,t,e){return i+(t-i)*e}function M1(i,t,e){return Math.max(t,Math.min(e,i))}function y1(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,128*.08,128/2,128/2,128*.5);n.addColorStop(0,"rgba(18, 20, 22, 0.48)"),n.addColorStop(.55,"rgba(18, 20, 22, 0.22)"),n.addColorStop(1,"rgba(18, 20, 22, 0.0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const o=new ve(t);return o.needsUpdate=!0,o}function Fe(i){return i.castShadow=!0,i.receiveShadow=!0,i}function S1(){const i=new pe;i.name="pyrenean_hiker";const t=new pe;t.position.set(0,.04,0);const e=new Ya({map:y1(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),n=new k(new ja(.46,20),e);n.rotation.x=-Math.PI/2,t.add(n),i.add(t);const o=new pe;o.name="hiker_body",i.add(o);const s=new bt({color:12868150,roughness:.82,metalness:.02}),r=new bt({color:2896952,roughness:.86,metalness:.04}),a=new bt({color:15261387,roughness:.9}),l=new bt({color:6055512,roughness:.88,metalness:.02}),u=new bt({color:4739396,roughness:.92}),d=new bt({color:3877406,roughness:.84}),h=new bt({color:13146962,roughness:.38,metalness:.65}),c=new bt({color:14659725,roughness:.72}),f=new bt({color:4665635,roughness:.9}),g=new bt({color:1972760,roughness:.35}),x=new bt({color:5135431,roughness:.86}),m=new bt({color:12748102,roughness:.8}),p=new bt({color:4613707,roughness:.86}),y=new bt({color:3691068,roughness:.88}),M=new bt({color:13736018,roughness:.78}),v=new bt({color:8886679,roughness:.9}),C=new bt({color:5145512,roughness:.35,metalness:.45}),b=new bt({color:6505003,roughness:.82}),E=new bt({color:10054983,roughness:.84}),P=new bt({color:2039067,roughness:.96}),w=.89,_=new pe;_.position.set(0,w,0),o.add(_);const T=Fe(new k(new ie(.155,.165,.15,14),l));T.scale.set(1.16,1,.78),T.position.set(0,-.02,0),_.add(T);const I=Fe(new k(new ie(.162,.162,.042,16),d));I.scale.set(1.18,1,.8),I.position.set(0,.035,0),_.add(I);const U=Fe(new k(new he(.056,.048,.022),h));U.position.set(0,.035,-.132),_.add(U);const F=new pe;F.position.set(0,.04,0),_.add(F);const Y=Fe(new k(new ie(.185,.155,.44,14),s));Y.scale.set(1.18,1,.72),Y.position.set(0,.22,0),F.add(Y);const H=Fe(new k(new ie(.162,.164,.055,14),s));H.scale.set(1.18,1,.74),H.position.set(0,.015,0),F.add(H);const N=Fe(new k(new ie(.182,.19,.135,14),r));N.scale.set(1.19,1,.74),N.position.set(0,.375,0),F.add(N);const G=Fe(new k(new Vi(.088,.3,6,12),r));G.rotation.z=Math.PI/2,G.scale.set(1,1,.92),G.position.set(0,.4,.004),F.add(G);const q=Fe(new k(new ie(.098,.118,.08,14),r));q.position.set(0,.465,.005),F.add(q);const V=Fe(new k(new ie(.082,.092,.045,14),a));V.position.set(0,.495,.002),F.add(V);const B=new k(new he(.016,.42,.014),r);B.position.set(0,.22,-.125),B.rotation.x=.048,F.add(B);const X=new k(new he(.075,.014,.012),d);X.position.set(.095,.295,-.13),F.add(X);for(const Mt of[-1,1]){const O=Fe(new k(new he(.044,.36,.022),M));O.position.set(Mt*.112,.255,-.133),O.rotation.x=.045,F.add(O);const lt=Fe(new k(new he(.046,.026,.22),M));lt.position.set(Mt*.112,.456,.01),lt.rotation.x=-.12,F.add(lt);const J=new k(new he(.048,.024,.028),d);J.position.set(Mt*.112,.155,-.131),F.add(J)}const ct=new k(new he(.22,.02,.018),d);ct.position.set(0,.31,-.143),F.add(ct);const $=new pe;$.name="backpack",$.position.set(0,.255,.205),F.add($);const st=Fe(new k(new he(.3,.38,.175),p));$.add(st);for(const Mt of[-1,1]){const O=Fe(new k(new ie(.084,.084,.36,10),p));O.scale.set(.42,1,1),O.position.set(Mt*.138,0,0),$.add(O)}const Q=Fe(new k(new ie(.095,.095,.32,12),y));Q.rotation.z=Math.PI/2,Q.scale.set(.85,1,1.05),Q.position.set(0,.185,.006),$.add(Q);const rt=Fe(new k(new he(.22,.19,.055),y));rt.position.set(0,-.04,.102),$.add(rt);for(const Mt of[-1,1]){const O=Fe(new k(new he(.028,.29,.016),M));O.position.set(Mt*.082,.06,.13),$.add(O);const lt=new k(new he(.036,.028,.022),h);lt.position.set(Mt*.082,-.02,.134),$.add(lt);const J=Fe(new k(new he(.028,.018,.13),M));J.position.set(Mt*.082,.242,.045),J.rotation.x=.22,$.add(J)}const yt=Fe(new k(new ie(.056,.056,.34,12),v));yt.rotation.z=Math.PI/2,yt.position.set(0,-.225,.032),$.add(yt);for(const Mt of[-1,1]){const O=Fe(new k(new ie(.061,.061,.022,12),M));O.rotation.z=Math.PI/2,O.position.set(Mt*.085,-.225,.032),$.add(O)}const At=Fe(new k(new he(.045,.13,.115),r));At.position.set(.17,-.09,.005),$.add(At);const wt=Fe(new k(new ie(.036,.036,.135,12),C));wt.position.set(.174,-.015,.005),$.add(wt);const Ut=new k(new ie(.021,.024,.028,10),d);Ut.position.set(.174,.064,.005),$.add(Ut);const ut=new k(new he(.085,.018,.018),d);ut.position.set(0,.258,-.03),$.add(ut);const K=new pe;K.position.set(0,.5,0),F.add(K);const D=Fe(new k(new ie(.056,.064,.11,12),c));D.position.set(0,.04,0),K.add(D);const dt=Fe(new k(new mn(.125,16,14),c));dt.scale.set(.94,1.06,.98),dt.position.set(0,.16,-.005),K.add(dt);for(const Mt of[-1,1]){const O=Fe(new k(new mn(.026,8,8),c));O.scale.set(.6,1.1,.85),O.position.set(Mt*.114,.155,.005),K.add(O)}const et=Fe(new k(new mn(.022,8,8),c));et.scale.set(.85,1.05,1.2),et.position.set(0,.152,-.122),K.add(et);for(const Mt of[-1,1]){const O=new k(new mn(.013,8,8),g);O.position.set(Mt*.042,.175,-.112),K.add(O);const lt=new k(new he(.032,.01,.012),f);lt.position.set(Mt*.042,.201,-.112),lt.rotation.z=Mt*-.08,K.add(lt)}const mt=new k(new he(.038,.009,.01),new bt({color:10775638,roughness:.78}));mt.position.set(0,.116,-.114),K.add(mt);const Tt=Fe(new k(new mn(.125,14,12,0,Math.PI*2,0,Math.PI*.62),f));Tt.scale.set(.96,.96,.96),Tt.rotation.x=1.06,Tt.position.set(0,.154,.008),K.add(Tt);const Ht=Fe(new k(new mn(.138,16,12,0,Math.PI*2,0,Math.PI*.54),x));Ht.scale.set(.99,.92,1.06),Ht.position.set(0,.207,.004),Ht.rotation.x=.02,K.add(Ht);const Nt=Fe(new k(new ie(.138,.139,.028,16),m));Nt.scale.set(.99,1,1.06),Nt.position.set(0,.209,.004),Nt.rotation.x=.02,K.add(Nt);const L=Fe(new k(new ie(.122,.129,.016,14,1,!1,Math.PI*.58,Math.PI*.84),x));L.scale.set(1.02,1,1.48),L.position.set(0,.199,-.02),L.rotation.x=.08,K.add(L);const R=new k(new mn(.016,8,6),m);R.position.set(0,.333,.006),K.add(R);function tt(Mt){const O=new pe;O.position.set(Mt*.235,.4,0),F.add(O);const lt=Fe(new k(new mn(.058,12,10),r));O.add(lt);const J=Fe(new k(new Vi(.056,.21,6,10),s));J.position.set(0,-.14,0),O.add(J);const ot=new pe;ot.position.set(0,-.26,0),O.add(ot);const ht=Fe(new k(new mn(.054,12,10),s));ot.add(ht);const St=Fe(new k(new Vi(.05,.18,6,10),s));St.position.set(0,-.095,0),ot.add(St);const Pt=Fe(new k(new ie(.05,.045,.036,10),r));Pt.position.set(0,-.192,0),ot.add(Pt);const Qt=Fe(new k(new mn(.045,10,8),c));return Qt.scale.set(.84,1.12,.94),Qt.position.set(0,-.24,-.004),ot.add(Qt),{shoulder:O,elbow:ot}}const pt=tt(-1),_t=tt(1);function ft(Mt){const O=new pe;O.position.set(Mt*.105,-.02,0),_.add(O);const lt=Fe(new k(new mn(.074,12,10),l));O.add(lt);const J=Fe(new k(new Vi(.074,.3,6,10),l));J.position.set(0,-.21,0),O.add(J);const ot=new pe;ot.position.set(0,-.41,0),O.add(ot);const ht=Fe(new k(new mn(.068,12,10),l));ot.add(ht);const St=Fe(new k(new he(.092,.08,.036),u));St.position.set(0,.012,-.056),ot.add(St);const Pt=Fe(new k(new Vi(.062,.28,6,10),l));Pt.position.set(0,-.16,0),ot.add(Pt);const Qt=Fe(new k(new ie(.066,.068,.048,12),E));Qt.position.set(0,-.322,.002),ot.add(Qt);const Zt=Fe(new k(new he(.116,.1,.145),b));Zt.position.set(0,-.378,-.008),ot.add(Zt);const Vt=Fe(new k(new mn(.064,10,8),b));Vt.scale.set(.92,.72,1.38),Vt.position.set(0,-.398,-.092),ot.add(Vt);const ue=Fe(new k(new he(.126,.04,.248),P));return ue.position.set(0,-.44,-.05),ot.add(ue),{hip:O,knee:ot}}const Yt=ft(-1),Ot=ft(1);let zt=0,ne=0,Et=0,kt=0;const Kt=new Ro,se=new Z(0,1,0);function Bt(Mt,O,lt,J,ot){i.position.set(Mt,O,lt),o.rotation.y=J,ot?(se.copy(ot).normalize(),Kt.setFromUnitVectors(v1,se),t.quaternion.copy(Kt)):t.quaternion.identity()}function it(Mt,{speed:O=0,maxWalkSpeed:lt=5.6,isSprinting:J=!1}={}){const ot=Math.max(0,Math.min(.1,Mt)),ht=1-Math.exp(-10*ot);zt+=(O-zt)*ht;const St=J||zt>lt*1.15?1:0;ne+=(St-ne)*(1-Math.exp(-8*ot));const Pt=M1(zt/1.2,0,1);Et+=zt*ot*1.48,kt+=ot;const Qt=Vo(.56,.92,ne)*Pt,Zt=Vo(.58,1.05,ne)*Pt;Yt.hip.rotation.x=Math.sin(Et)*Qt,Ot.hip.rotation.x=Math.sin(Et+Math.PI)*Qt,Yt.knee.rotation.x=-(Math.max(0,Math.cos(Et))*Zt+.06*Pt),Ot.knee.rotation.x=-(Math.max(0,Math.cos(Et+Math.PI))*Zt+.06*Pt);const Vt=Vo(.44,.8,ne)*Pt;pt.shoulder.rotation.x=Math.sin(Et+Math.PI)*Vt,_t.shoulder.rotation.x=Math.sin(Et)*Vt,pt.shoulder.rotation.z=-.075-.03*ne*Pt,_t.shoulder.rotation.z=.075+.03*ne*Pt;const ue=Vo(.32,.68,ne);pt.elbow.rotation.x=.14+(.14+Math.max(0,Math.sin(Et+Math.PI))*ue)*Pt,_t.elbow.rotation.x=.14+(.14+Math.max(0,Math.sin(Et))*ue)*Pt;const Me=(Math.abs(Math.cos(Et))*.032-.018)*Pt,te=Math.sin(kt*2.1)*.008*(1-Pt);_.position.y=w+Me,_.rotation.z=Math.cos(Et)*.032*Pt;const me=-Vo(.06,.16,ne)*Pt;F.position.y=.04+te,F.rotation.x=me,F.rotation.y=Math.sin(Et)*.09*Pt;const jt=Math.sin(kt*.65)*.06*(1-Pt);K.rotation.x=-me*.72+Math.sin(kt*1.1)*.015*(1-Pt),K.rotation.y=-F.rotation.y*.65+jt}function Dt(Mt){i.visible=Mt}return{group:i,setPose:Bt,update:it,setVisible:Dt}}function w1(i,t,e){const n=i.getContext("2d"),o=t.minimapBbox,s=new Image;let r=!1;s.onload=()=>{r=!0},s.src="./data/ortho_minimap.jpg";function a(d,h){const c=(d-o.minX)/(o.maxX-o.minX),f=(h-o.minZ)/(o.maxZ-o.minZ);return[c*i.width,f*i.height]}function l(d,h){const c=i.getBoundingClientRect(),f=d/c.width,g=h/c.height;return[o.minX+f*(o.maxX-o.minX),o.minZ+g*(o.maxZ-o.minZ)]}i.addEventListener("click",d=>{const h=i.getBoundingClientRect(),[c,f]=l(d.clientX-h.left,d.clientY-h.top);e(c,f)});function u(d,h,c,f){const g=i.width,x=i.height;n.clearRect(0,0,g,x),r?(n.drawImage(s,0,0,g,x),n.fillStyle="rgba(12, 16, 18, 0.22)",n.fillRect(0,0,g,x)):(n.fillStyle="#252c28",n.fillRect(0,0,g,x));for(const E of t.buildings){const P=E.id===f;for(const w of E.parts)!w.exterior||w.exterior.length<3||(n.beginPath(),w.exterior.forEach(([_,T],I)=>{const[U,F]=a(_,T);I===0?n.moveTo(U,F):n.lineTo(U,F)}),n.closePath(),P?(n.fillStyle="rgba(217, 155, 82, 0.78)",n.strokeStyle="#ffffff",n.lineWidth=1.5):E.isChurch?(n.fillStyle="rgba(229, 173, 106, 0.65)",n.strokeStyle="rgba(255, 245, 224, 0.9)",n.lineWidth=1):(n.fillStyle="rgba(235, 226, 210, 0.42)",n.strokeStyle="rgba(20, 22, 24, 0.6)",n.lineWidth=.7),n.fill(),n.stroke())}const[m,p]=a(d,h),y=Math.max(8,Math.min(g-8,m)),M=Math.max(8,Math.min(x-8,p)),v=-Math.sin(c),C=-Math.cos(c),b=Math.atan2(C,v);n.save(),n.translate(y,M),n.rotate(b),n.beginPath(),n.moveTo(0,0),n.arc(0,0,22,-.45,.45),n.closePath(),n.fillStyle="rgba(217, 155, 82, 0.38)",n.fill(),n.restore(),n.beginPath(),n.arc(y,M,4.6,0,Math.PI*2),n.fillStyle="#d99b52",n.fill(),n.lineWidth=1.8,n.strokeStyle="#ffffff",n.stroke()}return{render:u}}const b1=["N","NE","E","SE","S","SO","O","NO"];function T1(i){const t=document.getElementById("loading-overlay"),e=document.getElementById("loading-status"),n=document.getElementById("loading-bar-fill"),o=document.getElementById("hud-header"),s=document.getElementById("hud-minimap-wrap"),r=document.getElementById("hud-toolbar"),a=document.getElementById("controls-hint"),l=document.getElementById("touch-controls"),u=document.getElementById("hud-alt"),d=document.getElementById("hud-compass"),h=document.getElementById("hud-deg"),c=document.getElementById("hud-zone"),f=document.getElementById("minimap-toggle-btn"),g=document.getElementById("poi-list"),x=document.getElementById("mode-third-btn"),m=document.getElementById("mode-first-btn"),p=document.getElementById("mode-drone-btn"),y=[...document.querySelectorAll(".time-btn")],M=document.getElementById("inspect-toggle-btn"),v=document.getElementById("immersive-btn"),C=document.getElementById("house-inspector"),b=document.getElementById("insp-close-btn"),E=document.getElementById("insp-id"),P=document.getElementById("insp-id-inline"),w=document.getElementById("insp-label"),_=document.getElementById("insp-ref"),T=document.getElementById("insp-use"),I=document.getElementById("insp-floors"),U=document.getElementById("insp-year"),F=document.getElementById("insp-wall"),Y=document.getElementById("insp-style"),H=document.getElementById("insp-photo-input"),N=document.getElementById("insp-reset-photo-btn"),G=document.getElementById("insp-focus-btn"),q=document.getElementById("insp-photo-preview-wrap"),V=document.getElementById("insp-photo-preview"),B=document.getElementById("toast");let X=null,ct=null,$=null;function st(K,D=2800){B.textContent=K,B.classList.remove("hidden"),clearTimeout(X),X=setTimeout(()=>B.classList.add("hidden"),D)}function Q(K,D){n.style.width=`${K}%`,D&&(e.textContent=D)}function rt(K){g.innerHTML="";for(const D of K){const dt=document.createElement("button");dt.type="button",dt.className="poi-btn",dt.textContent=D.name,dt.addEventListener("click",()=>i.onTeleportPoi(D)),g.appendChild(dt)}o.classList.remove("hidden"),s.classList.remove("hidden"),r.classList.remove("hidden"),a.classList.remove("hidden"),("ontouchstart"in window||window.innerWidth<=720)&&l.classList.remove("hidden"),t.classList.add("fade-out"),setTimeout(()=>t.classList.add("hidden"),500)}function yt(K,D,dt,et){u.textContent=`${Math.round(K)} m`;const mt=Math.round(D/45)%8;d.textContent=b1[mt],h.textContent=`${D}°`,c.textContent=dt==="drone"?"Vista aérea":et}function At(K){x.classList.toggle("active",K==="third"),m.classList.toggle("active",K==="first"),p.classList.toggle("active",K==="drone")}function wt(K){M.setAttribute("aria-pressed",K?"true":"false")}function Ut(K,D=null){const dt=D||K.mainFacade;ct=K.data.id,$=dt?dt.wallKey:null;const et=K.data;E.textContent=et.id,P.textContent=et.id,w.textContent=et.label,_.textContent=et.ref,T.textContent=et.useLabel,I.textContent=et.maxFloors===0?"Patio / muro":`${et.maxFloors} ${et.maxFloors===1?"planta":"plantas"}`,U.textContent=et.year?`${et.year}`:"—",F.textContent=dt?dt.label:"Sin pared editable";const mt=!!(dt&&dt.hasPhoto);Y.textContent=mt?"Foto de prueba aplicada en esta pared":K.customStyleLabel?K.customStyleLabel:et.condition==="declined"?"Ruina de piedra tradicional":"Piedra tradicional pirenaica",N.disabled=!mt,dt&&dt.photoDataUrl?(V.src=dt.photoDataUrl,q.classList.remove("hidden")):q.classList.add("hidden"),C.classList.remove("hidden"),window.innerWidth<=900&&(s.classList.add("collapsed"),f.textContent="+")}function ut(){ct=null,$=null,C.classList.add("hidden")}f.addEventListener("click",()=>{const K=s.classList.toggle("collapsed");f.textContent=K?"+":"−"}),x.addEventListener("click",()=>{At("third"),i.onModeChange("third")}),m.addEventListener("click",()=>{At("first"),i.onModeChange("first")}),p.addEventListener("click",()=>{At("drone"),i.onModeChange("drone")});for(const K of y)K.addEventListener("click",()=>{y.forEach(D=>D.classList.remove("active")),K.classList.add("active"),i.onTimeChange(K.dataset.time)});M.addEventListener("click",()=>{i.onToggleInspect()}),v.addEventListener("click",()=>{i.onRequestImmersive(),st("Modo inmersivo: mueve el ratón libremente (ESC para salir)")}),b.addEventListener("click",()=>{ut(),i.onCloseInspector()}),H.addEventListener("change",K=>{const D=K.target.files&&K.target.files[0];!D||!ct||(i.onApplyPhoto(ct,$,D),H.value="")}),N.addEventListener("click",()=>{ct&&i.onResetPhoto(ct,$)}),G.addEventListener("click",()=>{ct&&i.onFocusBuilding(ct)});for(const K of l.querySelectorAll(".touch-btn")){const D=K.dataset.key;K.addEventListener("pointerdown",et=>{et.preventDefault(),i.onVirtualKey(D,!0)});const dt=()=>i.onVirtualKey(D,!1);K.addEventListener("pointerup",dt),K.addEventListener("pointercancel",dt),K.addEventListener("pointerleave",dt)}return{setProgress:Q,finishLoading:rt,updateTelemetry:yt,setModeActive:At,setInspectMode:wt,openInspector:Ut,closeInspector:ut,showToast:st}}const Fn={dawn:{zenith:3886456,horizon:15247484,fog:14461321,fogDensity:18e-5,sunColor:16757629,sunIntensity:1.55,sunPos:[2200,480,-1400],hemiSky:14264470,hemiGround:4932152,hemiIntensity:.68,exposure:1,lantern:.8},morning:{zenith:3962547,horizon:14149618,fog:13360616,fogDensity:13e-5,sunColor:16774108,sunIntensity:2.35,sunPos:[1800,1450,950],hemiSky:13361909,hemiGround:6052680,hemiIntensity:.85,exposure:1.05,lantern:0},noon:{zenith:3108016,horizon:13492720,fog:13229032,fogDensity:11e-5,sunColor:16777215,sunIntensity:2.6,sunPos:[350,2600,900],hemiSky:14479615,hemiGround:6447698,hemiIntensity:.92,exposure:1,lantern:0},dusk:{zenith:2503772,horizon:14649439,fog:10909803,fogDensity:17e-5,sunColor:16751196,sunIntensity:1.9,sunPos:[-2100,480,650],hemiSky:11963792,hemiGround:4537139,hemiIntensity:.82,exposure:1.12,lantern:1}};function E1(){const i=new mi({side:Ln,depthWrite:!1,uniforms:{topColor:{value:new Ge(Fn.morning.zenith)},bottomColor:{value:new Ge(Fn.morning.horizon)},sunDir:{value:new Z(.6,.5,.3).normalize()},sunColor:{value:new Ge(16773590)}},vertexShader:`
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
    `}),t=new k(new mn(9500,32,18),i);return t.name="sky_dome",{mesh:t,mat:i}}async function A1(){const i=document.getElementById("scene-canvas");let t=null,e=null,n=null,o=null,s=!1;const r=T1({onModeChange:N=>{t&&t.setMode(N)},onTimeChange:N=>m(N),onTeleportPoi:N=>{t&&(t.teleport(N.x,N.z,N.yaw,N.pitch,!0),r.setModeActive(t.state.mode),r.showToast(`Ubicación: ${N.name}`))},onToggleInspect:()=>{if(s=!s,r.setInspectMode(s),e)for(const[N,G]of e.buildingsMap.entries())G.highlightMesh.visible=s||N===o;r.showToast(s?"Modo casas activo: haz clic en cualquier edificio para ver su código o probar una foto":"Resaltado de casas desactivado")},onRequestImmersive:()=>{t&&t.requestPointerLock()},onCloseInspector:()=>{if(o=null,e)for(const N of e.buildingsMap.values())N.highlightMesh.visible=s},onApplyPhoto:(N,G,q)=>P(N,G,q),onResetPhoto:(N,G)=>w(N,G),onFocusBuilding:N=>_(N),onVirtualKey:(N,G)=>{t&&t.setVirtualKey(N,G)}}),a=new Mg({canvas:i,antialias:!0,powerPreference:"high-performance"});a.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),a.setSize(window.innerWidth,window.innerHeight),a.shadowMap.enabled=!0,a.shadowMap.type=Fl,a.toneMapping=Ol,a.toneMappingExposure=Fn.morning.exposure;const l=new zu;l.background=new Ge(Fn.morning.horizon);const u=new $a(Fn.morning.fog,Fn.morning.fogDensity);l.fog=u;const d=new Bn(62,window.innerWidth/window.innerHeight,.3,16e3),h=E1();l.add(h.mesh);const c=new Dd(Fn.morning.hemiSky,Fn.morning.hemiGround,Fn.morning.hemiIntensity);l.add(c);const f=new Ud(Fn.morning.sunColor,Fn.morning.sunIntensity);f.position.set(...Fn.morning.sunPos),f.castShadow=!0,f.shadow.mapSize.width=2048,f.shadow.mapSize.height=2048,f.shadow.camera.near=200,f.shadow.camera.far=6e3;const g=240;f.shadow.camera.left=-g,f.shadow.camera.right=g,f.shadow.camera.top=g,f.shadow.camera.bottom=-g,f.shadow.bias=-45e-5,l.add(f);let x=null;function m(N){const G=Fn[N]||Fn.morning;h.mat.uniforms.topColor.value.setHex(G.zenith),h.mat.uniforms.bottomColor.value.setHex(G.horizon),h.mat.uniforms.sunDir.value.set(...G.sunPos).normalize(),h.mat.uniforms.sunColor.value.setHex(G.sunColor),l.background.setHex(G.horizon),u.color.setHex(G.fog),u.density=G.fogDensity,f.color.setHex(G.sunColor),f.intensity=G.sunIntensity,f.position.set(...G.sunPos),c.color.setHex(G.hemiSky),c.groundColor.setHex(G.hemiGround),c.intensity=G.hemiIntensity,a.toneMappingExposure=G.exposure,x&&x.setLanternGlow(G.lantern),e&&e.setLanternGlow&&e.setLanternGlow(G.lantern)}r.setProgress(18,"Generando texturas de piedra y losa pirenaica…");const p=Sg();r.setProgress(38,"Descargando relieve IGN (Peña Canciás y Valle del Ara)…");const y=await Ig(l,p);r.setProgress(68,"Cargando huellas reales del Catastro…");const M=await fetch("./data/village.json").then(N=>N.json());r.setProgress(82,"Levantando casas tradicionales e Iglesia de la Asunción…"),e=p1(l,M,y.getElevation,p),r.setProgress(92,"Plantando pinares y quejigales reales…"),x=m1(l,M,y.getElevation,e.isBlocked),m("morning");const v=new Nd,C=new qt;function b(N,G=null){const q=e.buildingsMap.get(N);if(!q)return;o=N;for(const[B,X]of e.buildingsMap.entries())X.highlightMesh.visible=s||B===N;const V=G&&q.walls&&q.walls.get(G)||q.mainFacade;r.openInspector(q,V)}function E(N,G){const q=i.getBoundingClientRect();C.x=(N-q.left)/q.width*2-1,C.y=-((G-q.top)/q.height)*2+1,v.setFromCamera(C,d);const V=v.intersectObjects(e.clickableMeshes,!1);if(V.length>0){const B=V[0];if(B.distance<280){const X=B.object.userData&&B.object.userData.buildingId,ct=B.object.userData&&B.object.userData.wallKey;X&&b(X,ct||null)}}}function P(N,G,q){const V=e.buildingsMap.get(N),B=V&&G&&V.walls&&V.walls.get(G)||V&&V.mainFacade;if(!V||!B){r.showToast("Esta pared no admite foto de vista previa");return}const X=new FileReader;X.onload=()=>{const ct=X.result,$=new Image;$.onload=()=>{const st=Pg($,B.width,B.height);B.overlayMesh.material=st,B.overlayMesh.visible=!0,B.decGroup&&(B.decGroup.visible=!1),B.hasPhoto=!0,B.photoDataUrl=ct,r.openInspector(V,B),r.showToast(`Foto aplicada en ${V.data.id} (${B.label})`)},$.src=ct},X.readAsDataURL(q)}function w(N,G){const q=e.buildingsMap.get(N),V=q&&G&&q.walls&&q.walls.get(G)||q&&q.mainFacade;!q||!V||(V.overlayMesh.visible=!1,V.decGroup&&(V.decGroup.visible=!0),V.hasPhoto=!1,V.photoDataUrl=null,r.openInspector(q,V),r.showToast(`Restaurado acabado original en ${q.data.id}`))}function _(N){const G=e.buildingsMap.get(N);if(!(!G||!t)){if(G.customFocus){const q=G.customFocus,V=Math.atan2(-(q.lookX-q.x),-(q.lookZ-q.z));t.teleport(q.x,q.z,V,q.pitch??.16,!0)}else if(G.mainFacade){const q=G.mainFacade,V=Math.max(10,Math.min(20,q.width*1.12)),B=q.midX+q.nx*V,X=q.midZ+q.nz*V,ct=Math.atan2(-(q.midX-B),-(q.midZ-X));t.teleport(B,X,ct,.08,!0)}else t.teleport(G.centerX+12,G.centerZ+12,null,.04,!0);r.setModeActive(t.state.mode)}}const T=S1();l.add(T.group),t=_1(d,i,y.getElevation,e.isBlocked,M.spawn,E,{character:T,onModeChange:(N,G)=>{r.setModeActive(N),G&&r.showToast(N==="third"?"Vista: 3ª persona (tecla V)":"Vista: 1ª persona (tecla V)")}});const I=document.getElementById("minimap-canvas");n=w1(I,M,(N,G)=>{t.teleport(N,G,null,null,!1),r.showToast("Desplazado al punto seleccionado en el mapa")}),window.addEventListener("resize",()=>{d.aspect=window.innerWidth/window.innerHeight,d.updateProjectionMatrix(),a.setSize(window.innerWidth,window.innerHeight)}),r.setProgress(100,"¡Listo para pasear!"),r.finishLoading(M.pois);function U(N,G){let q="Ligüerre de Ara",V=1/0;for(const B of M.pois){const X=Math.hypot(N-B.x,G-B.z);X<V&&(V=X,q=B.name)}return V>180?"Entorno del valle":q}window.__LIGUERRE__={villageMeta:M.meta,buildingsCount:M.buildings.length,treesCount:M.trees.length,selectBuilding(N,G=null){b(N,G)},focusBuilding(N){b(N,null),_(N)},selectFirstResidential(){const N=M.buildings.find(G=>G.use==="1_residential")||M.buildings[0];return N&&b(N.id),N?N.id:null},setMode(N){t.setMode(N),r.setModeActive(t.state.mode)},getState(){return{mode:t.state.mode,x:Math.round(t.state.pos.x*10)/10,y:Math.round((t.state.pos.y+y.originY)*10)/10,z:Math.round(t.state.pos.z*10)/10,charYaw:Math.round(t.state.charYaw*1e3)/1e3,cameraDist:Math.round(t.state.currentCamDist*100)/100,characterVisible:T.group.visible,selectedBuildingId:o}}};let F=performance.now(),Y=0;function H(N){requestAnimationFrame(H);const G=Math.min(.05,(N-F)*.001);if(F=N,t.update(G),h.mesh.position.copy(d.position),Y+=G,Y>.08){Y=0;const q=t.state.pos.x,V=t.state.pos.z,B=t.state.pos.y+y.originY;r.updateTelemetry(B,t.getHeadingDegrees(),t.state.mode,U(q,V)),n.render(q,V,t.state.yaw,o)}a.render(l,d)}requestAnimationFrame(H)}A1().catch(i=>{console.error("Error inicializando Ligüerre de Ara 3D:",i);const t=document.getElementById("loading-status");t&&(t.textContent=`Error al cargar la escena: ${i.message}`)});
