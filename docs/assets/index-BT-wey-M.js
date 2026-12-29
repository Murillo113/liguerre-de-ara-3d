(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Za="174",N0=0,gc=1,O0=2,$l=1,ql=2,wi=3,Vi=0,Wn=1,hn=2,Bi=0,Lo=1,xc=2,_c=3,vc=4,z0=5,no=100,B0=101,G0=102,H0=103,k0=104,V0=200,W0=201,X0=202,Y0=203,oa=204,sa=205,$0=206,q0=207,Z0=208,J0=209,K0=210,j0=211,Q0=212,td=213,ed=214,ra=0,aa=1,ca=2,Fo=3,la=4,da=5,ua=6,ha=7,Zl=0,nd=1,id=2,Gi=0,od=1,sd=2,rd=3,Jl=4,ad=5,cd=6,ld=7,Kl=300,No=301,Oo=302,fa=303,pa=304,rr=306,Ei=1e3,so=1001,ma=1002,jn=1003,dd=1004,ms=1005,di=1006,ur=1007,ro=1008,Ai=1009,jl=1010,Ql=1011,rs=1012,Ja=1013,ao=1014,ui=1015,hs=1016,Ka=1017,ja=1018,zo=1020,t0=35902,e0=1021,n0=1022,ai=1023,i0=1024,o0=1025,Do=1026,Bo=1027,Qa=1028,tc=1029,s0=1030,ec=1031,nc=1033,qs=33776,Zs=33777,Js=33778,Ks=33779,ga=35840,xa=35841,_a=35842,va=35843,Ma=36196,ya=37492,Sa=37496,wa=37808,ba=37809,Ta=37810,Ea=37811,Aa=37812,Ca=37813,Ra=37814,Pa=37815,Ia=37816,La=37817,Da=37818,Ua=37819,Fa=37820,Na=37821,js=36492,Oa=36494,za=36495,r0=36283,Ba=36284,Ga=36285,Ha=36286,ud=3200,hd=3201,a0=0,fd=1,Oi="",en="srgb",Go="srgb-linear",er="linear",mn="srgb",uo=7680,Mc=519,pd=512,md=513,gd=514,c0=515,xd=516,_d=517,vd=518,Md=519,yc=35044,Sc="300 es",bi=2e3,nr=2001;class ko{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const o=n[t];if(o!==void 0){const s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const o=n.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,t);t.target=null}}}const Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qs=Math.PI/180,ka=180/Math.PI;function Vo(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]+"-"+Gn[t&255]+Gn[t>>8&255]+"-"+Gn[t>>16&15|64]+Gn[t>>24&255]+"-"+Gn[e&63|128]+Gn[e>>8&255]+"-"+Gn[e>>16&255]+Gn[e>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function sn(i,t,e){return Math.max(t,Math.min(e,i))}function yd(i,t){return(i%t+t)%t}function hr(i,t,e){return(1-e)*i+e*t}function qo(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class le{constructor(t=0,e=0){le.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6],this.y=o[1]*e+o[4]*n+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=sn(this.x,t.x,e.x),this.y=sn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=sn(this.x,t,e),this.y=sn(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),o=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*o+t.x,this.y=s*o+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ke{constructor(t,e,n,o,s,r,a,l,h){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,l,h)}set(t,e,n,o,s,r,a,l,h){const d=this.elements;return d[0]=t,d[1]=o,d[2]=a,d[3]=e,d[4]=s,d[5]=l,d[6]=n,d[7]=r,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[3],l=n[6],h=n[1],d=n[4],u=n[7],c=n[2],f=n[5],g=n[8],x=o[0],p=o[3],m=o[6],S=o[1],y=o[4],M=o[7],C=o[2],T=o[5],A=o[8];return s[0]=r*x+a*S+l*C,s[3]=r*p+a*y+l*T,s[6]=r*m+a*M+l*A,s[1]=h*x+d*S+u*C,s[4]=h*p+d*y+u*T,s[7]=h*m+d*M+u*A,s[2]=c*x+f*S+g*C,s[5]=c*p+f*y+g*T,s[8]=c*m+f*M+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],h=t[7],d=t[8];return e*r*d-e*a*h-n*s*d+n*a*l+o*s*h-o*r*l}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],h=t[7],d=t[8],u=d*r-a*h,c=a*l-d*s,f=h*s-r*l,g=e*u+n*c+o*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(o*h-d*n)*x,t[2]=(a*n-o*r)*x,t[3]=c*x,t[4]=(d*e-o*l)*x,t[5]=(o*s-a*e)*x,t[6]=f*x,t[7]=(n*l-h*e)*x,t[8]=(r*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,o,s,r,a){const l=Math.cos(s),h=Math.sin(s);return this.set(n*l,n*h,-n*(l*r+h*a)+r+t,-o*h,o*l,-o*(-h*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fr.makeScale(t,e)),this}rotate(t){return this.premultiply(fr.makeRotation(-t)),this}translate(t,e){return this.premultiply(fr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<9;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const fr=new Ke;function l0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function as(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sd(){const i=as("canvas");return i.style.display="block",i}const wc={};function Qi(i){i in wc||(wc[i]=!0,console.warn(i))}function wd(i,t,e){return new Promise(function(n,o){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function bd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Td(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const bc=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tc=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ed(){const i={enabled:!0,workingColorSpace:Go,spaces:{},convert:function(o,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===mn&&(o.r=Ti(o.r),o.g=Ti(o.g),o.b=Ti(o.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===mn&&(o.r=Uo(o.r),o.g=Uo(o.g),o.b=Uo(o.b))),o},fromWorkingColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},toWorkingColorSpace:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Oi?er:this.spaces[o].transfer},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,r){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Go]:{primaries:t,whitePoint:n,transfer:er,toXYZ:bc,fromXYZ:Tc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:mn,toXYZ:bc,fromXYZ:Tc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}const dn=Ed();function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Uo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ho;class Ad{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ho===void 0&&(ho=as("canvas")),ho.width=t.width,ho.height=t.height;const n=ho.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ho}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=as("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const o=n.getImageData(0,0,t.width,t.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=Ti(s[r]/255)*255;return n.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ti(e[n]/255)*255):e[n]=Ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Cd=0;class ic{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Vo(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(pr(o[r].image)):s.push(pr(o[r]))}else s=pr(o);n.url=s}return e||(t.images[this.uuid]=n),n}}function pr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ad.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Rd=0;class On extends ko{constructor(t=On.DEFAULT_IMAGE,e=On.DEFAULT_MAPPING,n=so,o=so,s=di,r=ro,a=ai,l=Ai,h=On.DEFAULT_ANISOTROPY,d=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Vo(),this.name="",this.source=new ic(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ei:t.x=t.x-Math.floor(t.x);break;case so:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ei:t.y=t.y-Math.floor(t.y);break;case so:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Kl;On.DEFAULT_ANISOTROPY=1;class gn{constructor(t=0,e=0,n=0,o=1){gn.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,o){return this.x=t,this.y=e,this.z=n,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*o+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*o+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*o+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*o+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,o,s;const l=t.elements,h=l[0],d=l[4],u=l[8],c=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(d-c)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+c)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(h+1)/2,M=(f+1)/2,C=(m+1)/2,T=(d+c)/4,A=(u+x)/4,R=(g+p)/4;return y>M&&y>C?y<.01?(n=0,o=.707106781,s=.707106781):(n=Math.sqrt(y),o=T/n,s=A/n):M>C?M<.01?(n=.707106781,o=0,s=.707106781):(o=Math.sqrt(M),n=T/o,s=R/o):C<.01?(n=.707106781,o=.707106781,s=0):(s=Math.sqrt(C),n=A/s,o=R/s),this.set(n,o,s,e),this}let S=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(c-d)*(c-d));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(u-x)/S,this.z=(c-d)/S,this.w=Math.acos((h+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=sn(this.x,t.x,e.x),this.y=sn(this.y,t.y,e.y),this.z=sn(this.z,t.z,e.z),this.w=sn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=sn(this.x,t,e),this.y=sn(this.y,t,e),this.z=sn(this.z,t,e),this.w=sn(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Pd extends ko{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new gn(0,0,t,e),this.scissorTest=!1,this.viewport=new gn(0,0,t,e);const o={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new On(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const o=Object.assign({},t.textures[e].image);this.textures[e].source=new ic(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class co extends Pd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class d0 extends On{constructor(t=null,e=1,n=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=jn,this.minFilter=jn,this.wrapR=so,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Id extends On{constructor(t=null,e=1,n=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=jn,this.minFilter=jn,this.wrapR=so,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wo{constructor(t=0,e=0,n=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=o}static slerpFlat(t,e,n,o,s,r,a){let l=n[o+0],h=n[o+1],d=n[o+2],u=n[o+3];const c=s[r+0],f=s[r+1],g=s[r+2],x=s[r+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=d,t[e+3]=u;return}if(a===1){t[e+0]=c,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==c||h!==f||d!==g){let p=1-a;const m=l*c+h*f+d*g+u*x,S=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const C=Math.sqrt(y),T=Math.atan2(C,m*S);p=Math.sin(p*T)/C,a=Math.sin(a*T)/C}const M=a*S;if(l=l*p+c*M,h=h*p+f*M,d=d*p+g*M,u=u*p+x*M,p===1-a){const C=1/Math.sqrt(l*l+h*h+d*d+u*u);l*=C,h*=C,d*=C,u*=C}}t[e]=l,t[e+1]=h,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,o,s,r){const a=n[o],l=n[o+1],h=n[o+2],d=n[o+3],u=s[r],c=s[r+1],f=s[r+2],g=s[r+3];return t[e]=a*g+d*u+l*f-h*c,t[e+1]=l*g+d*c+h*u-a*f,t[e+2]=h*g+d*f+a*c-l*u,t[e+3]=d*g-a*u-l*c-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,o){return this._x=t,this._y=e,this._z=n,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,o=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,h=a(n/2),d=a(o/2),u=a(s/2),c=l(n/2),f=l(o/2),g=l(s/2);switch(r){case"XYZ":this._x=c*d*u+h*f*g,this._y=h*f*u-c*d*g,this._z=h*d*g+c*f*u,this._w=h*d*u-c*f*g;break;case"YXZ":this._x=c*d*u+h*f*g,this._y=h*f*u-c*d*g,this._z=h*d*g-c*f*u,this._w=h*d*u+c*f*g;break;case"ZXY":this._x=c*d*u-h*f*g,this._y=h*f*u+c*d*g,this._z=h*d*g+c*f*u,this._w=h*d*u-c*f*g;break;case"ZYX":this._x=c*d*u-h*f*g,this._y=h*f*u+c*d*g,this._z=h*d*g-c*f*u,this._w=h*d*u+c*f*g;break;case"YZX":this._x=c*d*u+h*f*g,this._y=h*f*u+c*d*g,this._z=h*d*g-c*f*u,this._w=h*d*u-c*f*g;break;case"XZY":this._x=c*d*u-h*f*g,this._y=h*f*u-c*d*g,this._z=h*d*g+c*f*u,this._w=h*d*u+c*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,o=Math.sin(n);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],o=e[4],s=e[8],r=e[1],a=e[5],l=e[9],h=e[2],d=e[6],u=e[10],c=n+a+u;if(c>0){const f=.5/Math.sqrt(c+1);this._w=.25/f,this._x=(d-l)*f,this._y=(s-h)*f,this._z=(r-o)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(d-l)/f,this._x=.25*f,this._y=(o+r)/f,this._z=(s+h)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-h)/f,this._x=(o+r)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-o)/f,this._x=(s+h)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(sn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const o=Math.min(1,e/n);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,o=t._y,s=t._z,r=t._w,a=e._x,l=e._y,h=e._z,d=e._w;return this._x=n*d+r*a+o*h-s*l,this._y=o*d+r*l+s*a-n*h,this._z=s*d+r*h+n*l-o*a,this._w=r*d-n*a-o*l-s*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,o=this._y,s=this._z,r=this._w;let a=r*t._w+n*t._x+o*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=o,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*o+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const h=Math.sqrt(l),d=Math.atan2(h,a),u=Math.sin((1-e)*d)/h,c=Math.sin(e*d)/h;return this._w=r*u+this._w*c,this._x=n*u+this._x*c,this._y=o*u+this._y*c,this._z=s*u+this._z*c,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),o=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(t=0,e=0,n=0){Z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ec.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ec.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*o,this.y=s[1]*e+s[4]*n+s[7]*o,this.z=s[2]*e+s[5]*n+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*o+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*o+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*o+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,o=this.z,s=t.x,r=t.y,a=t.z,l=t.w,h=2*(r*o-a*n),d=2*(a*e-s*o),u=2*(s*n-r*e);return this.x=e+l*h+r*u-a*d,this.y=n+l*d+a*h-s*u,this.z=o+l*u+s*d-r*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*o,this.y=s[1]*e+s[5]*n+s[9]*o,this.z=s[2]*e+s[6]*n+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=sn(this.x,t.x,e.x),this.y=sn(this.y,t.y,e.y),this.z=sn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=sn(this.x,t,e),this.y=sn(this.y,t,e),this.z=sn(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,o=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=o*l-s*a,this.y=s*r-n*l,this.z=n*a-o*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mr.copy(this).projectOnVector(t),this.sub(mr)}reflect(t){return this.sub(mr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,o=this.z-t.z;return e*e+n*n+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const o=Math.sin(e)*t;return this.x=o*Math.sin(n),this.y=Math.cos(e)*t,this.z=o*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const mr=new Z,Ec=new Wo;class Wi{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,oi):oi.fromBufferAttribute(s,r),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gs.copy(n.boundingBox)),gs.applyMatrix4(t.matrixWorld),this.union(gs)}const o=t.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zo),xs.subVectors(this.max,Zo),fo.subVectors(t.a,Zo),po.subVectors(t.b,Zo),mo.subVectors(t.c,Zo),Pi.subVectors(po,fo),Ii.subVectors(mo,po),Xi.subVectors(fo,mo);let e=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-Xi.z,Xi.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,Xi.z,0,-Xi.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-Xi.y,Xi.x,0];return!gr(e,fo,po,mo,xs)||(e=[1,0,0,0,1,0,0,0,1],!gr(e,fo,po,mo,xs))?!1:(_s.crossVectors(Pi,Ii),e=[_s.x,_s.y,_s.z],gr(e,fo,po,mo,xs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const _i=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],oi=new Z,gs=new Wi,fo=new Z,po=new Z,mo=new Z,Pi=new Z,Ii=new Z,Xi=new Z,Zo=new Z,xs=new Z,_s=new Z,Yi=new Z;function gr(i,t,e,n,o){for(let s=0,r=i.length-3;s<=r;s+=3){Yi.fromArray(i,s);const a=o.x*Math.abs(Yi.x)+o.y*Math.abs(Yi.y)+o.z*Math.abs(Yi.z),l=t.dot(Yi),h=e.dot(Yi),d=n.dot(Yi);if(Math.max(-Math.max(l,h,d),Math.min(l,h,d))>a)return!1}return!0}const Ld=new Wi,Jo=new Z,xr=new Z;class Xo{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ld.setFromPoints(t).getCenter(n);let o=0;for(let s=0,r=t.length;s<r;s++)o=Math.max(o,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jo.subVectors(t,this.center);const e=Jo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),o=(n-this.radius)*.5;this.center.addScaledVector(Jo,o/n),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jo.copy(t.center).add(xr)),this.expandByPoint(Jo.copy(t.center).sub(xr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const vi=new Z,_r=new Z,vs=new Z,Li=new Z,vr=new Z,Ms=new Z,Mr=new Z;class oc{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,o){_r.copy(t).add(e).multiplyScalar(.5),vs.copy(e).sub(t).normalize(),Li.copy(this.origin).sub(_r);const s=t.distanceTo(e)*.5,r=-this.direction.dot(vs),a=Li.dot(this.direction),l=-Li.dot(vs),h=Li.lengthSq(),d=Math.abs(1-r*r);let u,c,f,g;if(d>0)if(u=r*l-a,c=r*a-l,g=s*d,u>=0)if(c>=-g)if(c<=g){const x=1/d;u*=x,c*=x,f=u*(u+r*c+2*a)+c*(r*u+c+2*l)+h}else c=s,u=Math.max(0,-(r*c+a)),f=-u*u+c*(c+2*l)+h;else c=-s,u=Math.max(0,-(r*c+a)),f=-u*u+c*(c+2*l)+h;else c<=-g?(u=Math.max(0,-(-r*s+a)),c=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+c*(c+2*l)+h):c<=g?(u=0,c=Math.min(Math.max(-s,-l),s),f=c*(c+2*l)+h):(u=Math.max(0,-(r*s+a)),c=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+c*(c+2*l)+h);else c=r>0?-s:s,u=Math.max(0,-(r*c+a)),f=-u*u+c*(c+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),o&&o.copy(_r).addScaledVector(vs,c),f}intersectSphere(t,e){vi.subVectors(t.center,this.origin);const n=vi.dot(this.direction),o=vi.dot(vi)-n*n,s=t.radius*t.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,o,s,r,a,l;const h=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,c=this.origin;return h>=0?(n=(t.min.x-c.x)*h,o=(t.max.x-c.x)*h):(n=(t.max.x-c.x)*h,o=(t.min.x-c.x)*h),d>=0?(s=(t.min.y-c.y)*d,r=(t.max.y-c.y)*d):(s=(t.max.y-c.y)*d,r=(t.min.y-c.y)*d),n>r||s>o||((s>n||isNaN(n))&&(n=s),(r<o||isNaN(o))&&(o=r),u>=0?(a=(t.min.z-c.z)*u,l=(t.max.z-c.z)*u):(a=(t.max.z-c.z)*u,l=(t.min.z-c.z)*u),n>l||a>o)||((a>n||n!==n)&&(n=a),(l<o||o!==o)&&(o=l),o<0)?null:this.at(n>=0?n:o,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,n,o,s){vr.subVectors(e,t),Ms.subVectors(n,t),Mr.crossVectors(vr,Ms);let r=this.direction.dot(Mr),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Li.subVectors(this.origin,t);const l=a*this.direction.dot(Ms.crossVectors(Li,Ms));if(l<0)return null;const h=a*this.direction.dot(vr.cross(Li));if(h<0||l+h>r)return null;const d=-a*Li.dot(Mr);return d<0?null:this.at(d/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fn{constructor(t,e,n,o,s,r,a,l,h,d,u,c,f,g,x,p){fn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,l,h,d,u,c,f,g,x,p)}set(t,e,n,o,s,r,a,l,h,d,u,c,f,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=o,m[1]=s,m[5]=r,m[9]=a,m[13]=l,m[2]=h,m[6]=d,m[10]=u,m[14]=c,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fn().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,o=1/go.setFromMatrixColumn(t,0).length(),s=1/go.setFromMatrixColumn(t,1).length(),r=1/go.setFromMatrixColumn(t,2).length();return e[0]=n[0]*o,e[1]=n[1]*o,e[2]=n[2]*o,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,o=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(o),h=Math.sin(o),d=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const c=r*d,f=r*u,g=a*d,x=a*u;e[0]=l*d,e[4]=-l*u,e[8]=h,e[1]=f+g*h,e[5]=c-x*h,e[9]=-a*l,e[2]=x-c*h,e[6]=g+f*h,e[10]=r*l}else if(t.order==="YXZ"){const c=l*d,f=l*u,g=h*d,x=h*u;e[0]=c+x*a,e[4]=g*a-f,e[8]=r*h,e[1]=r*u,e[5]=r*d,e[9]=-a,e[2]=f*a-g,e[6]=x+c*a,e[10]=r*l}else if(t.order==="ZXY"){const c=l*d,f=l*u,g=h*d,x=h*u;e[0]=c-x*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*d,e[9]=x-c*a,e[2]=-r*h,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const c=r*d,f=r*u,g=a*d,x=a*u;e[0]=l*d,e[4]=g*h-f,e[8]=c*h+x,e[1]=l*u,e[5]=x*h+c,e[9]=f*h-g,e[2]=-h,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const c=r*l,f=r*h,g=a*l,x=a*h;e[0]=l*d,e[4]=x-c*u,e[8]=g*u+f,e[1]=u,e[5]=r*d,e[9]=-a*d,e[2]=-h*d,e[6]=f*u+g,e[10]=c-x*u}else if(t.order==="XZY"){const c=r*l,f=r*h,g=a*l,x=a*h;e[0]=l*d,e[4]=-u,e[8]=h*d,e[1]=c*u+x,e[5]=r*d,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*d,e[10]=x*u+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dd,t,Ud)}lookAt(t,e,n){const o=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Di.crossVectors(n,Zn),Di.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Di.crossVectors(n,Zn)),Di.normalize(),ys.crossVectors(Zn,Di),o[0]=Di.x,o[4]=ys.x,o[8]=Zn.x,o[1]=Di.y,o[5]=ys.y,o[9]=Zn.y,o[2]=Di.z,o[6]=ys.z,o[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[4],l=n[8],h=n[12],d=n[1],u=n[5],c=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],S=n[3],y=n[7],M=n[11],C=n[15],T=o[0],A=o[4],R=o[8],w=o[12],_=o[1],b=o[5],D=o[9],F=o[13],U=o[2],k=o[6],W=o[10],O=o[14],B=o[3],X=o[7],et=o[11],ot=o[15];return s[0]=r*T+a*_+l*U+h*B,s[4]=r*A+a*b+l*k+h*X,s[8]=r*R+a*D+l*W+h*et,s[12]=r*w+a*F+l*O+h*ot,s[1]=d*T+u*_+c*U+f*B,s[5]=d*A+u*b+c*k+f*X,s[9]=d*R+u*D+c*W+f*et,s[13]=d*w+u*F+c*O+f*ot,s[2]=g*T+x*_+p*U+m*B,s[6]=g*A+x*b+p*k+m*X,s[10]=g*R+x*D+p*W+m*et,s[14]=g*w+x*F+p*O+m*ot,s[3]=S*T+y*_+M*U+C*B,s[7]=S*A+y*b+M*k+C*X,s[11]=S*R+y*D+M*W+C*et,s[15]=S*w+y*F+M*O+C*ot,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],o=t[8],s=t[12],r=t[1],a=t[5],l=t[9],h=t[13],d=t[2],u=t[6],c=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+s*l*u-o*h*u-s*a*c+n*h*c+o*a*f-n*l*f)+x*(+e*l*f-e*h*c+s*r*c-o*r*f+o*h*d-s*l*d)+p*(+e*h*u-e*a*f-s*r*u+n*r*f+s*a*d-n*h*d)+m*(-o*a*d-e*l*u+e*a*c+o*r*u-n*r*c+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],h=t[7],d=t[8],u=t[9],c=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],S=u*p*h-x*c*h+x*l*f-a*p*f-u*l*m+a*c*m,y=g*c*h-d*p*h-g*l*f+r*p*f+d*l*m-r*c*m,M=d*x*h-g*u*h+g*a*f-r*x*f-d*a*m+r*u*m,C=g*u*l-d*x*l-g*a*c+r*x*c+d*a*p-r*u*p,T=e*S+n*y+o*M+s*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=S*A,t[1]=(x*c*s-u*p*s-x*o*f+n*p*f+u*o*m-n*c*m)*A,t[2]=(a*p*s-x*l*s+x*o*h-n*p*h-a*o*m+n*l*m)*A,t[3]=(u*l*s-a*c*s-u*o*h+n*c*h+a*o*f-n*l*f)*A,t[4]=y*A,t[5]=(d*p*s-g*c*s+g*o*f-e*p*f-d*o*m+e*c*m)*A,t[6]=(g*l*s-r*p*s-g*o*h+e*p*h+r*o*m-e*l*m)*A,t[7]=(r*c*s-d*l*s+d*o*h-e*c*h-r*o*f+e*l*f)*A,t[8]=M*A,t[9]=(g*u*s-d*x*s-g*n*f+e*x*f+d*n*m-e*u*m)*A,t[10]=(r*x*s-g*a*s+g*n*h-e*x*h-r*n*m+e*a*m)*A,t[11]=(d*a*s-r*u*s-d*n*h+e*u*h+r*n*f-e*a*f)*A,t[12]=C*A,t[13]=(d*x*o-g*u*o+g*n*c-e*x*c-d*n*p+e*u*p)*A,t[14]=(g*a*o-r*x*o-g*n*l+e*x*l+r*n*p-e*a*p)*A,t[15]=(r*u*o-d*a*o+d*n*l-e*u*l-r*n*c+e*a*c)*A,this}scale(t){const e=this.elements,n=t.x,o=t.y,s=t.z;return e[0]*=n,e[4]*=o,e[8]*=s,e[1]*=n,e[5]*=o,e[9]*=s,e[2]*=n,e[6]*=o,e[10]*=s,e[3]*=n,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,o))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),o=Math.sin(e),s=1-n,r=t.x,a=t.y,l=t.z,h=s*r,d=s*a;return this.set(h*r+n,h*a-o*l,h*l+o*a,0,h*a+o*l,d*a+n,d*l-o*r,0,h*l-o*a,d*l+o*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,o,s,r){return this.set(1,n,s,0,t,1,r,0,e,o,1,0,0,0,0,1),this}compose(t,e,n){const o=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,h=s+s,d=r+r,u=a+a,c=s*h,f=s*d,g=s*u,x=r*d,p=r*u,m=a*u,S=l*h,y=l*d,M=l*u,C=n.x,T=n.y,A=n.z;return o[0]=(1-(x+m))*C,o[1]=(f+M)*C,o[2]=(g-y)*C,o[3]=0,o[4]=(f-M)*T,o[5]=(1-(c+m))*T,o[6]=(p+S)*T,o[7]=0,o[8]=(g+y)*A,o[9]=(p-S)*A,o[10]=(1-(c+x))*A,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,n){const o=this.elements;let s=go.set(o[0],o[1],o[2]).length();const r=go.set(o[4],o[5],o[6]).length(),a=go.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],si.copy(this);const h=1/s,d=1/r,u=1/a;return si.elements[0]*=h,si.elements[1]*=h,si.elements[2]*=h,si.elements[4]*=d,si.elements[5]*=d,si.elements[6]*=d,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,e.setFromRotationMatrix(si),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,o,s,r,a=bi){const l=this.elements,h=2*s/(e-t),d=2*s/(n-o),u=(e+t)/(e-t),c=(n+o)/(n-o);let f,g;if(a===bi)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===nr)f=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,o,s,r,a=bi){const l=this.elements,h=1/(e-t),d=1/(n-o),u=1/(r-s),c=(e+t)*h,f=(n+o)*d;let g,x;if(a===bi)g=(r+s)*u,x=-2*u;else if(a===nr)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-c,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<16;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const go=new Z,si=new fn,Dd=new Z(0,0,0),Ud=new Z(1,1,1),Di=new Z,ys=new Z,Zn=new Z,Ac=new fn,Cc=new Wo;class fi{constructor(t=0,e=0,n=0,o=fi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,o=this._order){return this._x=t,this._y=e,this._z=n,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const o=t.elements,s=o[0],r=o[4],a=o[8],l=o[1],h=o[5],d=o[9],u=o[2],c=o[6],f=o[10];switch(e){case"XYZ":this._y=Math.asin(sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(sn(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(c,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-sn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ac.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ac,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cc.setFromEuler(this),this.setFromQuaternion(Cc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fi.DEFAULT_ORDER="XYZ";class sc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Fd=0;const Rc=new Z,xo=new Wo,Mi=new fn,Ss=new Z,Ko=new Z,Nd=new Z,Od=new Wo,Pc=new Z(1,0,0),Ic=new Z(0,1,0),Lc=new Z(0,0,1),Dc={type:"added"},zd={type:"removed"},_o={type:"childadded",child:null},yr={type:"childremoved",child:null};class En extends ko{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Vo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=En.DEFAULT_UP.clone();const t=new Z,e=new fi,n=new Wo,o=new Z(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new fn},normalMatrix:{value:new Ke}}),this.matrix=new fn,this.matrixWorld=new fn,this.matrixAutoUpdate=En.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xo.setFromAxisAngle(t,e),this.quaternion.multiply(xo),this}rotateOnWorldAxis(t,e){return xo.setFromAxisAngle(t,e),this.quaternion.premultiply(xo),this}rotateX(t){return this.rotateOnAxis(Pc,t)}rotateY(t){return this.rotateOnAxis(Ic,t)}rotateZ(t){return this.rotateOnAxis(Lc,t)}translateOnAxis(t,e){return Rc.copy(t).applyQuaternion(this.quaternion),this.position.add(Rc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pc,t)}translateY(t){return this.translateOnAxis(Ic,t)}translateZ(t){return this.translateOnAxis(Lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ss.copy(t):Ss.set(t,e,n);const o=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Ko,Ss,this.up):Mi.lookAt(Ss,Ko,this.up),this.quaternion.setFromRotationMatrix(Mi),o&&(Mi.extractRotation(o.matrixWorld),xo.setFromRotationMatrix(Mi),this.quaternion.premultiply(xo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dc),_o.child=t,this.dispatchEvent(_o),_o.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zd),yr.child=t,this.dispatchEvent(yr),yr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dc),_o.child=t,this.dispatchEvent(_o),_o.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,o=this.children.length;n<o;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,t,Nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,Od,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let h=0,d=l.length;h<d;h++){const u=l[h];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(s(t.materials,this.material[l]));o.material=a}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];o.animations.push(s(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),h=r(t.textures),d=r(t.images),u=r(t.shapes),c=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),c.length>0&&(n.skeletons=c),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=o,n;function r(a){const l=[];for(const h in a){const d=a[h];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const o=t.children[n];this.add(o.clone())}return this}}En.DEFAULT_UP=new Z(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ri=new Z,yi=new Z,Sr=new Z,Si=new Z,vo=new Z,Mo=new Z,Uc=new Z,wr=new Z,br=new Z,Tr=new Z,Er=new gn,Ar=new gn,Cr=new gn;class ei{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,o){o.subVectors(n,e),ri.subVectors(t,e),o.cross(ri);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,e,n,o,s){ri.subVectors(o,e),yi.subVectors(n,e),Sr.subVectors(t,e);const r=ri.dot(ri),a=ri.dot(yi),l=ri.dot(Sr),h=yi.dot(yi),d=yi.dot(Sr),u=r*h-a*a;if(u===0)return s.set(0,0,0),null;const c=1/u,f=(h*l-a*d)*c,g=(r*d-a*l)*c;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,o){return this.getBarycoord(t,e,n,o,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,n,o,s,r,a,l){return this.getBarycoord(t,e,n,o,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Si.x),l.addScaledVector(r,Si.y),l.addScaledVector(a,Si.z),l)}static getInterpolatedAttribute(t,e,n,o,s,r){return Er.setScalar(0),Ar.setScalar(0),Cr.setScalar(0),Er.fromBufferAttribute(t,e),Ar.fromBufferAttribute(t,n),Cr.fromBufferAttribute(t,o),r.setScalar(0),r.addScaledVector(Er,s.x),r.addScaledVector(Ar,s.y),r.addScaledVector(Cr,s.z),r}static isFrontFacing(t,e,n,o){return ri.subVectors(n,e),yi.subVectors(t,e),ri.cross(yi).dot(o)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,o){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,n,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),ri.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ei.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ei.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,o,s){return ei.getInterpolation(t,this.a,this.b,this.c,e,n,o,s)}containsPoint(t){return ei.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ei.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,o=this.b,s=this.c;let r,a;vo.subVectors(o,n),Mo.subVectors(s,n),wr.subVectors(t,n);const l=vo.dot(wr),h=Mo.dot(wr);if(l<=0&&h<=0)return e.copy(n);br.subVectors(t,o);const d=vo.dot(br),u=Mo.dot(br);if(d>=0&&u<=d)return e.copy(o);const c=l*u-d*h;if(c<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(n).addScaledVector(vo,r);Tr.subVectors(t,s);const f=vo.dot(Tr),g=Mo.dot(Tr);if(g>=0&&f<=g)return e.copy(s);const x=f*h-l*g;if(x<=0&&h>=0&&g<=0)return a=h/(h-g),e.copy(n).addScaledVector(Mo,a);const p=d*g-f*u;if(p<=0&&u-d>=0&&f-g>=0)return Uc.subVectors(s,o),a=(u-d)/(u-d+(f-g)),e.copy(o).addScaledVector(Uc,a);const m=1/(p+x+c);return r=x*m,a=c*m,e.copy(n).addScaledVector(vo,r).addScaledVector(Mo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const u0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},ws={h:0,s:0,l:0};function Rr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class je{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,dn.toWorkingColorSpace(this,e),this}setRGB(t,e,n,o=dn.workingColorSpace){return this.r=t,this.g=e,this.b=n,dn.toWorkingColorSpace(this,o),this}setHSL(t,e,n,o=dn.workingColorSpace){if(t=yd(t,1),e=sn(e,0,1),n=sn(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Rr(r,s,t+1/3),this.g=Rr(r,s,t),this.b=Rr(r,s,t-1/3)}return dn.toWorkingColorSpace(this,o),this}setStyle(t,e=en){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){const n=u0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=Uo(t.r),this.g=Uo(t.g),this.b=Uo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return dn.fromWorkingColorSpace(Hn.copy(this),t),Math.round(sn(Hn.r*255,0,255))*65536+Math.round(sn(Hn.g*255,0,255))*256+Math.round(sn(Hn.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=dn.workingColorSpace){dn.fromWorkingColorSpace(Hn.copy(this),e);const n=Hn.r,o=Hn.g,s=Hn.b,r=Math.max(n,o,s),a=Math.min(n,o,s);let l,h;const d=(a+r)/2;if(a===r)l=0,h=0;else{const u=r-a;switch(h=d<=.5?u/(r+a):u/(2-r-a),r){case n:l=(o-s)/u+(o<s?6:0);break;case o:l=(s-n)/u+2;break;case s:l=(n-o)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=d,t}getRGB(t,e=dn.workingColorSpace){return dn.fromWorkingColorSpace(Hn.copy(this),e),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=en){dn.fromWorkingColorSpace(Hn.copy(this),t);const e=Hn.r,n=Hn.g,o=Hn.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(o*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(ws);const n=hr(Ui.h,ws.h,e),o=hr(Ui.s,ws.s,e),s=hr(Ui.l,ws.l,e);return this.setHSL(n,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*o,this.g=s[1]*e+s[4]*n+s[7]*o,this.b=s[2]*e+s[5]*n+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new je;je.NAMES=u0;let Bd=0;class Yo extends ko{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Vo(),this.name="",this.type="Material",this.blending=Lo,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oa,this.blendDst=sa,this.blendEquation=no,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(n):o&&o.isVector3&&n&&n.isVector3?o.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Lo&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oa&&(n.blendSrc=this.blendSrc),this.blendDst!==sa&&(n.blendDst=this.blendDst),this.blendEquation!==no&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==uo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==uo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==uo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function o(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(e){const s=o(t.textures),r=o(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const o=e.length;n=new Array(o);for(let s=0;s!==o;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class rc extends Yo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Cn=new Z,bs=new le;let Gd=0;class Ye{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yc,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=e.array[n+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bs.fromBufferAttribute(this,e),bs.applyMatrix3(t),this.setXY(e,bs.x,bs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix3(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qo(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Xn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qo(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qo(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qo(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Xn(e,this.array),n=Xn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,o){return t*=this.itemSize,this.normalized&&(e=Xn(e,this.array),n=Xn(n,this.array),o=Xn(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this}setXYZW(t,e,n,o,s){return t*=this.itemSize,this.normalized&&(e=Xn(e,this.array),n=Xn(n,this.array),o=Xn(o,this.array),s=Xn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yc&&(t.usage=this.usage),t}}class h0 extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class f0 extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class on extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Hd=0;const ti=new fn,Pr=new En,yo=new Z,Jn=new Wi,jo=new Wi,Dn=new Z;class nn extends ko{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Vo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(l0(t)?f0:h0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ke().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return Pr.lookAt(t),Pr.updateMatrix(),this.applyMatrix4(Pr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yo).negate(),this.translate(yo.x,yo.y,yo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let o=0,s=t.length;o<s;o++){const r=t[o];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new on(n,3))}else{const n=Math.min(t.length,e.count);for(let o=0;o<n;o++){const s=t[o];e.setXYZ(o,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,o=e.length;n<o;n++){const s=e[n];Jn.setFromBufferAttribute(s),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){const n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];jo.setFromBufferAttribute(a),this.morphTargetsRelative?(Dn.addVectors(Jn.min,jo.min),Jn.expandByPoint(Dn),Dn.addVectors(Jn.max,jo.max),Jn.expandByPoint(Dn)):(Jn.expandByPoint(jo.min),Jn.expandByPoint(jo.max))}Jn.getCenter(n);let o=0;for(let s=0,r=t.count;s<r;s++)Dn.fromBufferAttribute(t,s),o=Math.max(o,n.distanceToSquared(Dn));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],l=this.morphTargetsRelative;for(let h=0,d=a.count;h<d;h++)Dn.fromBufferAttribute(a,h),l&&(yo.fromBufferAttribute(t,h),Dn.add(yo)),o=Math.max(o,n.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,o=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new Z,l[R]=new Z;const h=new Z,d=new Z,u=new Z,c=new le,f=new le,g=new le,x=new Z,p=new Z;function m(R,w,_){h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,w),u.fromBufferAttribute(n,_),c.fromBufferAttribute(s,R),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,_),d.sub(h),u.sub(h),f.sub(c),g.sub(c);const b=1/(f.x*g.y-g.x*f.y);isFinite(b)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(b),p.copy(u).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(b),a[R].add(x),a[w].add(x),a[_].add(x),l[R].add(p),l[w].add(p),l[_].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,w=S.length;R<w;++R){const _=S[R],b=_.start,D=_.count;for(let F=b,U=b+D;F<U;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const y=new Z,M=new Z,C=new Z,T=new Z;function A(R){C.fromBufferAttribute(o,R),T.copy(C);const w=a[R];y.copy(w),y.sub(C.multiplyScalar(C.dot(w))).normalize(),M.crossVectors(T,w);const b=M.dot(l[R])<0?-1:1;r.setXYZW(R,y.x,y.y,y.z,b)}for(let R=0,w=S.length;R<w;++R){const _=S[R],b=_.start,D=_.count;for(let F=b,U=b+D;F<U;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let c=0,f=n.count;c<f;c++)n.setXYZ(c,0,0,0);const o=new Z,s=new Z,r=new Z,a=new Z,l=new Z,h=new Z,d=new Z,u=new Z;if(t)for(let c=0,f=t.count;c<f;c+=3){const g=t.getX(c+0),x=t.getX(c+1),p=t.getX(c+2);o.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),d.subVectors(r,s),u.subVectors(o,s),d.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,p),a.add(d),l.add(d),h.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let c=0,f=e.count;c<f;c+=3)o.fromBufferAttribute(e,c+0),s.fromBufferAttribute(e,c+1),r.fromBufferAttribute(e,c+2),d.subVectors(r,s),u.subVectors(o,s),d.cross(u),n.setXYZ(c+0,d.x,d.y,d.z),n.setXYZ(c+1,d.x,d.y,d.z),n.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Dn.fromBufferAttribute(t,e),Dn.normalize(),t.setXYZ(e,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(a,l){const h=a.array,d=a.itemSize,u=a.normalized,c=new h.constructor(l.length*d);let f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*d;for(let m=0;m<d;m++)c[g++]=h[f++]}return new Ye(c,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new nn,n=this.index.array,o=this.attributes;for(const a in o){const l=o[a],h=t(l,n);e.setAttribute(a,h)}const s=this.morphAttributes;for(const a in s){const l=[],h=s[a];for(let d=0,u=h.length;d<u;d++){const c=h[d],f=t(c,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const h=r[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const o={};let s=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],d=[];for(let u=0,c=h.length;u<c;u++){const f=h[u];d.push(f.toJSON(t.data))}d.length>0&&(o[l]=d,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const o=t.attributes;for(const h in o){const d=o[h];this.setAttribute(h,d.clone(e))}const s=t.morphAttributes;for(const h in s){const d=[],u=s[h];for(let c=0,f=u.length;c<f;c++)d.push(u[c].clone(e));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let h=0,d=r.length;h<d;h++){const u=r[h];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fc=new fn,$i=new oc,Ts=new Xo,Nc=new Z,Es=new Z,As=new Z,Cs=new Z,Ir=new Z,Rs=new Z,Oc=new Z,Ps=new Z;class z extends En{constructor(t=new nn,e=new rc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,o=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(o,t);const a=this.morphTargetInfluences;if(s&&a){Rs.set(0,0,0);for(let l=0,h=s.length;l<h;l++){const d=a[l],u=s[l];d!==0&&(Ir.fromBufferAttribute(u,t),r?Rs.addScaledVector(Ir,d):Rs.addScaledVector(Ir.sub(e),d))}e.add(Rs)}return e}raycast(t,e){const n=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ts.copy(n.boundingSphere),Ts.applyMatrix4(s),$i.copy(t.ray).recast(t.near),!(Ts.containsPoint($i.origin)===!1&&($i.intersectSphere(Ts,Nc)===null||$i.origin.distanceToSquared(Nc)>(t.far-t.near)**2))&&(Fc.copy(s).invert(),$i.copy(t.ray).applyMatrix4(Fc),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let o;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,h=s.attributes.uv,d=s.attributes.uv1,u=s.attributes.normal,c=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=c.length;g<x;g++){const p=c[g],m=r[p.materialIndex],S=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=S,C=y;M<C;M+=3){const T=a.getX(M),A=a.getX(M+1),R=a.getX(M+2);o=Is(this,m,t,n,h,d,u,T,A,R),o&&(o.faceIndex=Math.floor(M/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const S=a.getX(p),y=a.getX(p+1),M=a.getX(p+2);o=Is(this,r,t,n,h,d,u,S,y,M),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=c.length;g<x;g++){const p=c[g],m=r[p.materialIndex],S=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=S,C=y;M<C;M+=3){const T=M,A=M+1,R=M+2;o=Is(this,m,t,n,h,d,u,T,A,R),o&&(o.faceIndex=Math.floor(M/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const S=p,y=p+1,M=p+2;o=Is(this,r,t,n,h,d,u,S,y,M),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}}}function kd(i,t,e,n,o,s,r,a){let l;if(t.side===Wn?l=n.intersectTriangle(r,s,o,!0,a):l=n.intersectTriangle(o,s,r,t.side===Vi,a),l===null)return null;Ps.copy(a),Ps.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(Ps);return h<e.near||h>e.far?null:{distance:h,point:Ps.clone(),object:i}}function Is(i,t,e,n,o,s,r,a,l,h){i.getVertexPosition(a,Es),i.getVertexPosition(l,As),i.getVertexPosition(h,Cs);const d=kd(i,t,e,n,Es,As,Cs,Oc);if(d){const u=new Z;ei.getBarycoord(Oc,Es,As,Cs,u),o&&(d.uv=ei.getInterpolatedAttribute(o,a,l,h,u,new le)),s&&(d.uv1=ei.getInterpolatedAttribute(s,a,l,h,u,new le)),r&&(d.normal=ei.getInterpolatedAttribute(r,a,l,h,u,new Z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const c={a,b:l,c:h,normal:new Z,materialIndex:0};ei.getNormal(Es,As,Cs,c.normal),d.face=c,d.barycoord=u}return d}class ve extends nn{constructor(t=1,e=1,n=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const l=[],h=[],d=[],u=[];let c=0,f=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,o,r,2),g("x","z","y",1,-1,t,n,-e,o,r,3),g("x","y","z",1,-1,t,e,n,o,s,4),g("x","y","z",-1,-1,t,e,-n,o,s,5),this.setIndex(l),this.setAttribute("position",new on(h,3)),this.setAttribute("normal",new on(d,3)),this.setAttribute("uv",new on(u,2));function g(x,p,m,S,y,M,C,T,A,R,w){const _=M/A,b=C/R,D=M/2,F=C/2,U=T/2,k=A+1,W=R+1;let O=0,B=0;const X=new Z;for(let et=0;et<W;et++){const ot=et*b-F;for(let dt=0;dt<k;dt++){const K=dt*_-D;X[x]=K*S,X[p]=ot*y,X[m]=U,h.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[m]=T>0?1:-1,d.push(X.x,X.y,X.z),u.push(dt/A),u.push(1-et/R),O+=1}}for(let et=0;et<R;et++)for(let ot=0;ot<A;ot++){const dt=c+ot+k*et,K=c+ot+k*(et+1),V=c+(ot+1)+k*(et+1),lt=c+(ot+1)+k*et;l.push(dt,K,lt),l.push(K,V,lt),B+=6}a.addGroup(f,B,w),f+=B,c+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ve(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ho(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const o=i[e][n];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=o.clone():Array.isArray(o)?t[e][n]=o.slice():t[e][n]=o}}return t}function Vn(i){const t={};for(let e=0;e<i.length;e++){const n=Ho(i[e]);for(const o in n)t[o]=n[o]}return t}function Vd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function p0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:dn.workingColorSpace}const Wd={clone:Ho,merge:Vn};var Xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ci extends Yo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xd,this.fragmentShader=Yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ho(t.uniforms),this.uniformsGroups=Vd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?e.uniforms[o]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[o]={type:"m4",value:r.toArray()}:e.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const o in this.extensions)this.extensions[o]===!0&&(n[o]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class m0 extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fn,this.projectionMatrix=new fn,this.projectionMatrixInverse=new fn,this.coordinateSystem=bi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fi=new Z,zc=new le,Bc=new le;class Kn extends m0{constructor(t=50,e=1,n=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ka*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ka*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,zc,Bc),e.subVectors(Bc,zc)}setViewOffset(t,e,n,o,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Qs*.5*this.fov)/this.zoom,n=2*e,o=this.aspect*n,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,h=r.fullHeight;s+=r.offsetX*o/l,e-=r.offsetY*n/h,o*=r.width/l,n*=r.height/h}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const So=-90,wo=1;class $d extends En{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Kn(So,wo,t,e);o.layers=this.layers,this.add(o);const s=new Kn(So,wo,t,e);s.layers=this.layers,this.add(s);const r=new Kn(So,wo,t,e);r.layers=this.layers,this.add(r);const a=new Kn(So,wo,t,e);a.layers=this.layers,this.add(a);const l=new Kn(So,wo,t,e);l.layers=this.layers,this.add(l);const h=new Kn(So,wo,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,o,s,r,a,l]=e;for(const h of e)this.remove(h);if(t===bi)n.up.set(0,1,0),n.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,h,d]=this.children,u=t.getRenderTarget(),c=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,o),t.render(e,s),t.setRenderTarget(n,1,o),t.render(e,r),t.setRenderTarget(n,2,o),t.render(e,a),t.setRenderTarget(n,3,o),t.render(e,l),t.setRenderTarget(n,4,o),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,o),t.render(e,d),t.setRenderTarget(u,c,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class g0 extends On{constructor(t,e,n,o,s,r,a,l,h,d){t=t!==void 0?t:[],e=e!==void 0?e:No,super(t,e,n,o,s,r,a,l,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qd extends co{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},o=[n,n,n,n,n,n];this.texture=new g0(o,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:di}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ve(5,5,5),s=new Ci({name:"CubemapFromEquirect",uniforms:Ho(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wn,blending:Bi});s.uniforms.tEquirect.value=e;const r=new z(o,s),a=e.minFilter;return e.minFilter===ro&&(e.minFilter=di),new $d(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,o){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,o);t.setRenderTarget(s)}}class xe extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Zd={type:"move"};class Lr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let o=null,s=null,r=null;const a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){r=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),m=this._getHandJoint(h,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],c=d.position.distanceTo(u.position),f=.02,g=.005;h.inputState.pinching&&c>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&c<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(o=e.getPose(t.targetRaySpace,n),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zd)))}return a!==null&&(a.visible=o!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ac{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new je(t),this.density=e}clone(){return new ac(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Jd extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Kd extends On{constructor(t=null,e=1,n=1,o,s,r,a,l,h=jn,d=jn,u,c){super(null,r,a,l,h,d,o,s,u,c),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gc extends Ye{constructor(t,e,n,o=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const bo=new fn,Hc=new fn,Ls=[],kc=new Wi,jd=new fn,Qo=new z,ts=new Xo;class Ro extends z{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<n;o++)this.setMatrixAt(o,jd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bo),kc.copy(t.boundingBox).applyMatrix4(bo),this.boundingBox.union(kc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bo),ts.copy(t.boundingSphere).applyMatrix4(bo),this.boundingSphere.union(ts)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,o=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=o[r+a]}raycast(t,e){const n=this.matrixWorld,o=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ts.copy(this.boundingSphere),ts.applyMatrix4(n),t.ray.intersectsSphere(ts)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,bo),Hc.multiplyMatrices(n,bo),Qo.matrixWorld=Hc,Qo.raycast(t,Ls);for(let r=0,a=Ls.length;r<a;r++){const l=Ls[r];l.instanceId=s,l.object=this,e.push(l)}Ls.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,o=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kd(new Float32Array(o*this.count),o,this.count,Qa,ui));const s=this.morphTexture.source.data.data;let r=0;for(let h=0;h<n.length;h++)r+=n[h];const a=this.geometry.morphTargetsRelative?1:1-r,l=o*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Dr=new Z,Qd=new Z,tu=new Ke;class to{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,o){return this.normal.set(t,e,n),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const o=Dr.subVectors(n,e).cross(Qd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Dr),o=this.normal.dot(n);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||tu.getNormalMatrix(t),o=this.coplanarPoint(Dr).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qi=new Xo,Ds=new Z;class cc{constructor(t=new to,e=new to,n=new to,o=new to,s=new to,r=new to){this.planes=[t,e,n,o,s,r]}set(t,e,n,o,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bi){const n=this.planes,o=t.elements,s=o[0],r=o[1],a=o[2],l=o[3],h=o[4],d=o[5],u=o[6],c=o[7],f=o[8],g=o[9],x=o[10],p=o[11],m=o[12],S=o[13],y=o[14],M=o[15];if(n[0].setComponents(l-s,c-h,p-f,M-m).normalize(),n[1].setComponents(l+s,c+h,p+f,M+m).normalize(),n[2].setComponents(l+r,c+d,p+g,M+S).normalize(),n[3].setComponents(l-r,c-d,p-g,M-S).normalize(),n[4].setComponents(l-a,c-u,p-x,M-y).normalize(),e===bi)n[5].setComponents(l+a,c+u,p+x,M+y).normalize();else if(e===nr)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){return qi.center.set(0,0,0),qi.radius=.7071067811865476,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){const e=this.planes,n=t.center,o=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const o=e[n];if(Ds.x=o.normal.x>0?t.max.x:t.min.x,Ds.y=o.normal.y>0?t.max.y:t.min.y,Ds.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Ds)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class x0 extends Yo{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ir=new Z,or=new Z,Vc=new fn,es=new oc,Us=new Xo,Ur=new Z,Wc=new Z;class eu extends En{constructor(t=new nn,e=new x0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let o=1,s=e.count;o<s;o++)ir.fromBufferAttribute(e,o-1),or.fromBufferAttribute(e,o),n[o]=n[o-1],n[o]+=ir.distanceTo(or);t.setAttribute("lineDistance",new on(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,o=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Us.copy(n.boundingSphere),Us.applyMatrix4(o),Us.radius+=s,t.ray.intersectsSphere(Us)===!1)return;Vc.copy(o).invert(),es.copy(t.ray).applyMatrix4(Vc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,d=n.index,c=n.attributes.position;if(d!==null){const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let x=f,p=g-1;x<p;x+=h){const m=d.getX(x),S=d.getX(x+1),y=Fs(this,t,es,l,m,S,x);y&&e.push(y)}if(this.isLineLoop){const x=d.getX(g-1),p=d.getX(f),m=Fs(this,t,es,l,x,p,g-1);m&&e.push(m)}}else{const f=Math.max(0,r.start),g=Math.min(c.count,r.start+r.count);for(let x=f,p=g-1;x<p;x+=h){const m=Fs(this,t,es,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=Fs(this,t,es,l,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Fs(i,t,e,n,o,s,r){const a=i.geometry.attributes.position;if(ir.fromBufferAttribute(a,o),or.fromBufferAttribute(a,s),e.distanceSqToSegment(ir,or,Ur,Wc)>n)return;Ur.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(Ur);if(!(h<t.near||h>t.far))return{distance:h,point:Wc.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const Xc=new Z,Yc=new Z;class nu extends eu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let o=0,s=e.count;o<s;o+=2)Xc.fromBufferAttribute(e,o),Yc.fromBufferAttribute(e,o+1),n[o]=o===0?0:n[o-1],n[o+1]=n[o]+Xc.distanceTo(Yc);t.setAttribute("lineDistance",new on(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class de extends On{constructor(t,e,n,o,s,r,a,l,h){super(t,e,n,o,s,r,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _0 extends On{constructor(t,e,n,o,s,r,a,l,h,d=Do){if(d!==Do&&d!==Bo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Do&&(n=ao),n===void 0&&d===Bo&&(n=zo),super(null,o,s,r,a,l,d,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:jn,this.minFilter=l!==void 0?l:jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ic(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class gi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,o=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(o),e.push(s),o=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let o=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let a=0,l=s-1,h;for(;a<=l;)if(o=Math.floor(a+(l-a)/2),h=n[o]-r,h<0)a=o+1;else if(h>0)l=o-1;else{l=o;break}if(o=l,n[o]===r)return o/(s-1);const d=n[o],c=n[o+1]-d,f=(r-d)/c;return(o+f)/(s-1)}getTangent(t,e){let o=t-1e-4,s=t+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),a=this.getPoint(s),l=e||(r.isVector2?new le:new Z);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new Z,o=[],s=[],r=[],a=new Z,l=new fn;for(let f=0;f<=t;f++){const g=f/t;o[f]=this.getTangentAt(g,new Z)}s[0]=new Z,r[0]=new Z;let h=Number.MAX_VALUE;const d=Math.abs(o[0].x),u=Math.abs(o[0].y),c=Math.abs(o[0].z);d<=h&&(h=d,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),c<=h&&n.set(0,0,1),a.crossVectors(o[0],n).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(o[f-1],o[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(sn(o[f-1].dot(o[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(o[f],s[f])}if(e===!0){let f=Math.acos(sn(s[0].dot(s[t]),-1,1));f/=t,o[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(o[g],f*g)),r[g].crossVectors(o[g],s[g])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class lc extends gi{constructor(t=0,e=0,n=1,o=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new le){const n=e,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),c=l-this.aX,f=h-this.aY;l=c*d-f*u+this.aX,h=c*u+f*d+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class iu extends lc{constructor(t,e,n,o,s,r){super(t,e,n,n,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function dc(){let i=0,t=0,e=0,n=0;function o(s,r,a,l){i=s,t=a,e=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,h){o(r,a,h*(a-s),h*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,h,d,u){let c=(r-s)/h-(a-s)/(h+d)+(a-r)/d,f=(a-r)/d-(l-r)/(d+u)+(l-a)/u;c*=d,f*=d,o(r,a,c,f)},calc:function(s){const r=s*s,a=r*s;return i+t*s+e*r+n*a}}}const Ns=new Z,Fr=new dc,Nr=new dc,Or=new dc;class ou extends gi{constructor(t=[],e=!1,n="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=o}getPoint(t,e=new Z){const n=e,o=this.points,s=o.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let h,d;this.closed||a>0?h=o[(a-1)%s]:(Ns.subVectors(o[0],o[1]).add(o[0]),h=Ns);const u=o[a%s],c=o[(a+1)%s];if(this.closed||a+2<s?d=o[(a+2)%s]:(Ns.subVectors(o[s-1],o[s-2]).add(o[s-1]),d=Ns),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(h.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(c),f),p=Math.pow(c.distanceToSquared(d),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Fr.initNonuniformCatmullRom(h.x,u.x,c.x,d.x,g,x,p),Nr.initNonuniformCatmullRom(h.y,u.y,c.y,d.y,g,x,p),Or.initNonuniformCatmullRom(h.z,u.z,c.z,d.z,g,x,p)}else this.curveType==="catmullrom"&&(Fr.initCatmullRom(h.x,u.x,c.x,d.x,this.tension),Nr.initCatmullRom(h.y,u.y,c.y,d.y,this.tension),Or.initCatmullRom(h.z,u.z,c.z,d.z,this.tension));return n.set(Fr.calc(l),Nr.calc(l),Or.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new Z().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function $c(i,t,e,n,o){const s=(n-t)*.5,r=(o-e)*.5,a=i*i,l=i*a;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*a+s*i+e}function su(i,t){const e=1-i;return e*e*t}function ru(i,t){return 2*(1-i)*i*t}function au(i,t){return i*i*t}function os(i,t,e,n){return su(i,t)+ru(i,e)+au(i,n)}function cu(i,t){const e=1-i;return e*e*e*t}function lu(i,t){const e=1-i;return 3*e*e*i*t}function du(i,t){return 3*(1-i)*i*i*t}function uu(i,t){return i*i*i*t}function ss(i,t,e,n,o){return cu(i,t)+lu(i,e)+du(i,n)+uu(i,o)}class v0 extends gi{constructor(t=new le,e=new le,n=new le,o=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new le){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(ss(t,o.x,s.x,r.x,a.x),ss(t,o.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hu extends gi{constructor(t=new Z,e=new Z,n=new Z,o=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new Z){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(ss(t,o.x,s.x,r.x,a.x),ss(t,o.y,s.y,r.y,a.y),ss(t,o.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class M0 extends gi{constructor(t=new le,e=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new le){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new le){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fu extends gi{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class y0 extends gi{constructor(t=new le,e=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new le){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(os(t,o.x,s.x,r.x),os(t,o.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pu extends gi{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(os(t,o.x,s.x,r.x),os(t,o.y,s.y,r.y),os(t,o.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class S0 extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new le){const n=e,o=this.points,s=(o.length-1)*t,r=Math.floor(s),a=s-r,l=o[r===0?r:r-1],h=o[r],d=o[r>o.length-2?o.length-1:r+1],u=o[r>o.length-3?o.length-1:r+2];return n.set($c(a,l.x,h.x,d.x,u.x),$c(a,l.y,h.y,d.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new le().fromArray(o))}return this}}var Va=Object.freeze({__proto__:null,ArcCurve:iu,CatmullRomCurve3:ou,CubicBezierCurve:v0,CubicBezierCurve3:hu,EllipseCurve:lc,LineCurve:M0,LineCurve3:fu,QuadraticBezierCurve:y0,QuadraticBezierCurve3:pu,SplineCurve:S0});class mu extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Va[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=n){const r=o[s]-n,a=this.curves[s],l=a.getLength(),h=l===0?0:1-r/l;return a.getPointAt(h,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,o=this.curves.length;n<o;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let o=0,s=this.curves;o<s.length;o++){const r=s[o],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let h=0;h<l.length;h++){const d=l[h];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const o=this.curves[e];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(new Va[o.type]().fromJSON(o))}return this}}class sr extends mu{constructor(t){super(),this.type="Path",this.currentPoint=new le,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new M0(this.currentPoint.clone(),new le(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,o){const s=new y0(this.currentPoint.clone(),new le(t,e),new le(n,o));return this.curves.push(s),this.currentPoint.set(n,o),this}bezierCurveTo(t,e,n,o,s,r){const a=new v0(this.currentPoint.clone(),new le(t,e),new le(n,o),new le(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new S0(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,o,s,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,o,s,r),this}absarc(t,e,n,o,s,r){return this.absellipse(t,e,n,n,o,s,r),this}ellipse(t,e,n,o,s,r,a,l){const h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+h,e+d,n,o,s,r,a,l),this}absellipse(t,e,n,o,s,r,a,l){const h=new lc(t,e,n,o,s,r,a,l);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class uc extends nn{constructor(t=[new le(0,-.5),new le(.5,0),new le(0,.5)],e=12,n=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:o},e=Math.floor(e),o=sn(o,0,Math.PI*2);const s=[],r=[],a=[],l=[],h=[],d=1/e,u=new Z,c=new le,f=new Z,g=new Z,x=new Z;let p=0,m=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let S=0;S<=e;S++){const y=n+S*d*o,M=Math.sin(y),C=Math.cos(y);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*M,u.y=t[T].y,u.z=t[T].x*C,r.push(u.x,u.y,u.z),c.x=S/e,c.y=T/(t.length-1),a.push(c.x,c.y);const A=l[3*T+0]*M,R=l[3*T+1],w=l[3*T+0]*C;h.push(A,R,w)}}for(let S=0;S<e;S++)for(let y=0;y<t.length-1;y++){const M=y+S*t.length,C=M,T=M+t.length,A=M+t.length+1,R=M+1;s.push(C,T,R),s.push(A,R,T)}this.setIndex(s),this.setAttribute("position",new on(r,3)),this.setAttribute("uv",new on(a,2)),this.setAttribute("normal",new on(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new uc(t.points,t.segments,t.phiStart,t.phiLength)}}class io extends uc{constructor(t=1,e=1,n=4,o=8){const s=new sr;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),o),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:o}}static fromJSON(t){return new io(t.radius,t.length,t.capSegments,t.radialSegments)}}class hc extends nn{constructor(t=1,e=32,n=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:o},e=Math.max(3,e);const s=[],r=[],a=[],l=[],h=new Z,d=new le;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,c=3;u<=e;u++,c+=3){const f=n+u/e*o;h.x=t*Math.cos(f),h.y=t*Math.sin(f),r.push(h.x,h.y,h.z),a.push(0,0,1),d.x=(r[c]/t+1)/2,d.y=(r[c+1]/t+1)/2,l.push(d.x,d.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new on(r,3)),this.setAttribute("normal",new on(a,3)),this.setAttribute("uv",new on(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ee extends nn{constructor(t=1,e=1,n=1,o=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const h=this;o=Math.floor(o),s=Math.floor(s);const d=[],u=[],c=[],f=[];let g=0;const x=[],p=n/2;let m=0;S(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new on(u,3)),this.setAttribute("normal",new on(c,3)),this.setAttribute("uv",new on(f,2));function S(){const M=new Z,C=new Z;let T=0;const A=(e-t)/n;for(let R=0;R<=s;R++){const w=[],_=R/s,b=_*(e-t)+t;for(let D=0;D<=o;D++){const F=D/o,U=F*l+a,k=Math.sin(U),W=Math.cos(U);C.x=b*k,C.y=-_*n+p,C.z=b*W,u.push(C.x,C.y,C.z),M.set(k,A,W).normalize(),c.push(M.x,M.y,M.z),f.push(F,1-_),w.push(g++)}x.push(w)}for(let R=0;R<o;R++)for(let w=0;w<s;w++){const _=x[w][R],b=x[w+1][R],D=x[w+1][R+1],F=x[w][R+1];(t>0||w!==0)&&(d.push(_,b,F),T+=3),(e>0||w!==s-1)&&(d.push(b,D,F),T+=3)}h.addGroup(m,T,0),m+=T}function y(M){const C=g,T=new le,A=new Z;let R=0;const w=M===!0?t:e,_=M===!0?1:-1;for(let D=1;D<=o;D++)u.push(0,p*_,0),c.push(0,_,0),f.push(.5,.5),g++;const b=g;for(let D=0;D<=o;D++){const U=D/o*l+a,k=Math.cos(U),W=Math.sin(U);A.x=w*W,A.y=p*_,A.z=w*k,u.push(A.x,A.y,A.z),c.push(0,_,0),T.x=k*.5+.5,T.y=W*.5*_+.5,f.push(T.x,T.y),g++}for(let D=0;D<o;D++){const F=C+D,U=b+D;M===!0?d.push(U,U+1,F):d.push(U+1,U,F),R+=3}h.addGroup(m,R,M===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ee(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _n extends ee{constructor(t=1,e=1,n=32,o=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,o,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:o,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new _n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ar extends nn{constructor(t=[],e=[],n=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:o};const s=[],r=[];a(o),h(n),d(),this.setAttribute("position",new on(s,3)),this.setAttribute("normal",new on(s.slice(),3)),this.setAttribute("uv",new on(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const y=new Z,M=new Z,C=new Z;for(let T=0;T<e.length;T+=3)f(e[T+0],y),f(e[T+1],M),f(e[T+2],C),l(y,M,C,S)}function l(S,y,M,C){const T=C+1,A=[];for(let R=0;R<=T;R++){A[R]=[];const w=S.clone().lerp(M,R/T),_=y.clone().lerp(M,R/T),b=T-R;for(let D=0;D<=b;D++)D===0&&R===T?A[R][D]=w:A[R][D]=w.clone().lerp(_,D/b)}for(let R=0;R<T;R++)for(let w=0;w<2*(T-R)-1;w++){const _=Math.floor(w/2);w%2===0?(c(A[R][_+1]),c(A[R+1][_]),c(A[R][_])):(c(A[R][_+1]),c(A[R+1][_+1]),c(A[R+1][_]))}}function h(S){const y=new Z;for(let M=0;M<s.length;M+=3)y.x=s[M+0],y.y=s[M+1],y.z=s[M+2],y.normalize().multiplyScalar(S),s[M+0]=y.x,s[M+1]=y.y,s[M+2]=y.z}function d(){const S=new Z;for(let y=0;y<s.length;y+=3){S.x=s[y+0],S.y=s[y+1],S.z=s[y+2];const M=p(S)/2/Math.PI+.5,C=m(S)/Math.PI+.5;r.push(M,1-C)}g(),u()}function u(){for(let S=0;S<r.length;S+=6){const y=r[S+0],M=r[S+2],C=r[S+4],T=Math.max(y,M,C),A=Math.min(y,M,C);T>.9&&A<.1&&(y<.2&&(r[S+0]+=1),M<.2&&(r[S+2]+=1),C<.2&&(r[S+4]+=1))}}function c(S){s.push(S.x,S.y,S.z)}function f(S,y){const M=S*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function g(){const S=new Z,y=new Z,M=new Z,C=new Z,T=new le,A=new le,R=new le;for(let w=0,_=0;w<s.length;w+=9,_+=6){S.set(s[w+0],s[w+1],s[w+2]),y.set(s[w+3],s[w+4],s[w+5]),M.set(s[w+6],s[w+7],s[w+8]),T.set(r[_+0],r[_+1]),A.set(r[_+2],r[_+3]),R.set(r[_+4],r[_+5]),C.copy(S).add(y).add(M).divideScalar(3);const b=p(C);x(T,_+0,S,b),x(A,_+2,y,b),x(R,_+4,M,b)}}function x(S,y,M,C){C<0&&S.x===1&&(r[y]=S.x-1),M.x===0&&M.z===0&&(r[y]=C/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ar(t.vertices,t.indices,t.radius,t.details)}}class Hi extends ar{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,o=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-o,-n,0,-o,n,0,o,-n,0,o,n,-o,-n,0,-o,n,0,o,-n,0,o,n,0,-n,0,-o,n,0,-o,-n,0,o,n,0,o],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hi(t.radius,t.detail)}}const Os=new Z,zs=new Z,zr=new Z,Bs=new ei;class gu extends nn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const o=Math.pow(10,4),s=Math.cos(Qs*e),r=t.getIndex(),a=t.getAttribute("position"),l=r?r.count:a.count,h=[0,0,0],d=["a","b","c"],u=new Array(3),c={},f=[];for(let g=0;g<l;g+=3){r?(h[0]=r.getX(g),h[1]=r.getX(g+1),h[2]=r.getX(g+2)):(h[0]=g,h[1]=g+1,h[2]=g+2);const{a:x,b:p,c:m}=Bs;if(x.fromBufferAttribute(a,h[0]),p.fromBufferAttribute(a,h[1]),m.fromBufferAttribute(a,h[2]),Bs.getNormal(zr),u[0]=`${Math.round(x.x*o)},${Math.round(x.y*o)},${Math.round(x.z*o)}`,u[1]=`${Math.round(p.x*o)},${Math.round(p.y*o)},${Math.round(p.z*o)}`,u[2]=`${Math.round(m.x*o)},${Math.round(m.y*o)},${Math.round(m.z*o)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let S=0;S<3;S++){const y=(S+1)%3,M=u[S],C=u[y],T=Bs[d[S]],A=Bs[d[y]],R=`${M}_${C}`,w=`${C}_${M}`;w in c&&c[w]?(zr.dot(c[w].normal)<=s&&(f.push(T.x,T.y,T.z),f.push(A.x,A.y,A.z)),c[w]=null):R in c||(c[R]={index0:h[S],index1:h[y],normal:zr.clone()})}}for(const g in c)if(c[g]){const{index0:x,index1:p}=c[g];Os.fromBufferAttribute(a,x),zs.fromBufferAttribute(a,p),f.push(Os.x,Os.y,Os.z),f.push(zs.x,zs.y,zs.z)}this.setAttribute("position",new on(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class xn extends sr{constructor(t){super(t),this.uuid=Vo(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,o=this.holes.length;n<o;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const o=this.holes[e];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(new sr().fromJSON(o))}return this}}class xu{static triangulate(t,e,n=2){const o=e&&e.length,s=o?e[0]*n:t.length;let r=w0(t,0,s,n,!0);const a=[];if(!r||r.next===r.prev)return a;let l,h,d,u,c,f,g;if(o&&(r=Su(t,e,r,n)),t.length>80*n){l=d=t[0],h=u=t[1];for(let x=n;x<s;x+=n)c=t[x],f=t[x+1],c<l&&(l=c),f<h&&(h=f),c>d&&(d=c),f>u&&(u=f);g=Math.max(d-l,u-h),g=g!==0?32767/g:0}return cs(r,a,n,l,h,g,0),a}}function w0(i,t,e,n,o){let s,r;if(o===Du(i,t,e,n)>0)for(s=t;s<e;s+=n)r=qc(s,i[s],i[s+1],r);else for(s=e-n;s>=t;s-=n)r=qc(s,i[s],i[s+1],r);return r&&cr(r,r.next)&&(ds(r),r=r.next),r}function lo(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(cr(e,e.next)||Tn(e.prev,e,e.next)===0)){if(ds(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function cs(i,t,e,n,o,s,r){if(!i)return;!r&&s&&Au(i,n,o,s);let a=i,l,h;for(;i.prev!==i.next;){if(l=i.prev,h=i.next,s?vu(i,n,o,s):_u(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),ds(i),i=h.next,a=h.next;continue}if(i=h,i===a){r?r===1?(i=Mu(lo(i),t,e),cs(i,t,e,n,o,s,2)):r===2&&yu(i,t,e,n,o,s):cs(lo(i),t,e,n,o,s,1);break}}}function _u(i){const t=i.prev,e=i,n=i.next;if(Tn(t,e,n)>=0)return!1;const o=t.x,s=e.x,r=n.x,a=t.y,l=e.y,h=n.y,d=o<s?o<r?o:r:s<r?s:r,u=a<l?a<h?a:h:l<h?l:h,c=o>s?o>r?o:r:s>r?s:r,f=a>l?a>h?a:h:l>h?l:h;let g=n.next;for(;g!==t;){if(g.x>=d&&g.x<=c&&g.y>=u&&g.y<=f&&Po(o,a,s,l,r,h,g.x,g.y)&&Tn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function vu(i,t,e,n){const o=i.prev,s=i,r=i.next;if(Tn(o,s,r)>=0)return!1;const a=o.x,l=s.x,h=r.x,d=o.y,u=s.y,c=r.y,f=a<l?a<h?a:h:l<h?l:h,g=d<u?d<c?d:c:u<c?u:c,x=a>l?a>h?a:h:l>h?l:h,p=d>u?d>c?d:c:u>c?u:c,m=Wa(f,g,t,e,n),S=Wa(x,p,t,e,n);let y=i.prevZ,M=i.nextZ;for(;y&&y.z>=m&&M&&M.z<=S;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==o&&y!==r&&Po(a,d,l,u,h,c,y.x,y.y)&&Tn(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=x&&M.y>=g&&M.y<=p&&M!==o&&M!==r&&Po(a,d,l,u,h,c,M.x,M.y)&&Tn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==o&&y!==r&&Po(a,d,l,u,h,c,y.x,y.y)&&Tn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=S;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=p&&M!==o&&M!==r&&Po(a,d,l,u,h,c,M.x,M.y)&&Tn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Mu(i,t,e){let n=i;do{const o=n.prev,s=n.next.next;!cr(o,s)&&b0(o,n,n.next,s)&&ls(o,s)&&ls(s,o)&&(t.push(o.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),ds(n),ds(n.next),n=i=s),n=n.next}while(n!==i);return lo(n)}function yu(i,t,e,n,o,s){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Pu(r,a)){let l=T0(r,a);r=lo(r,r.next),l=lo(l,l.next),cs(r,t,e,n,o,s,0),cs(l,t,e,n,o,s,0);return}a=a.next}r=r.next}while(r!==i)}function Su(i,t,e,n){const o=[];let s,r,a,l,h;for(s=0,r=t.length;s<r;s++)a=t[s]*n,l=s<r-1?t[s+1]*n:i.length,h=w0(i,a,l,n,!1),h===h.next&&(h.steiner=!0),o.push(Ru(h));for(o.sort(wu),s=0;s<o.length;s++)e=bu(o[s],e);return e}function wu(i,t){return i.x-t.x}function bu(i,t){const e=Tu(i,t);if(!e)return t;const n=T0(e,i);return lo(n,n.next),lo(e,e.next)}function Tu(i,t){let e=t,n=-1/0,o;const s=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const c=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(c<=s&&c>n&&(n=c,o=e.x<e.next.x?e:e.next,c===s))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,h=o.y;let d=1/0,u;e=o;do s>=e.x&&e.x>=l&&s!==e.x&&Po(r<h?s:n,r,l,h,r<h?n:s,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(s-e.x),ls(e,i)&&(u<d||u===d&&(e.x>o.x||e.x===o.x&&Eu(o,e)))&&(o=e,d=u)),e=e.next;while(e!==a);return o}function Eu(i,t){return Tn(i.prev,i,t.prev)<0&&Tn(t.next,i,i.next)<0}function Au(i,t,e,n){let o=i;do o.z===0&&(o.z=Wa(o.x,o.y,t,e,n)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==i);o.prevZ.nextZ=null,o.prevZ=null,Cu(o)}function Cu(i){let t,e,n,o,s,r,a,l,h=1;do{for(e=i,i=null,s=null,r=0;e;){for(r++,n=e,a=0,t=0;t<h&&(a++,n=n.nextZ,!!n);t++);for(l=h;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(o=e,e=e.nextZ,a--):(o=n,n=n.nextZ,l--),s?s.nextZ=o:i=o,o.prevZ=s,s=o;e=n}s.nextZ=null,h*=2}while(r>1);return i}function Wa(i,t,e,n,o){return i=(i-e)*o|0,t=(t-n)*o|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ru(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Po(i,t,e,n,o,s,r,a){return(o-r)*(t-a)>=(i-r)*(s-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(o-r)*(n-a)}function Pu(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Iu(i,t)&&(ls(i,t)&&ls(t,i)&&Lu(i,t)&&(Tn(i.prev,i,t.prev)||Tn(i,t.prev,t))||cr(i,t)&&Tn(i.prev,i,i.next)>0&&Tn(t.prev,t,t.next)>0)}function Tn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function cr(i,t){return i.x===t.x&&i.y===t.y}function b0(i,t,e,n){const o=Hs(Tn(i,t,e)),s=Hs(Tn(i,t,n)),r=Hs(Tn(e,n,i)),a=Hs(Tn(e,n,t));return!!(o!==s&&r!==a||o===0&&Gs(i,e,t)||s===0&&Gs(i,n,t)||r===0&&Gs(e,i,n)||a===0&&Gs(e,t,n))}function Gs(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Hs(i){return i>0?1:i<0?-1:0}function Iu(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&b0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ls(i,t){return Tn(i.prev,i,i.next)<0?Tn(i,t,i.next)>=0&&Tn(i,i.prev,t)>=0:Tn(i,t,i.prev)<0||Tn(i,i.next,t)<0}function Lu(i,t){let e=i,n=!1;const o=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&o<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function T0(i,t){const e=new Xa(i.i,i.x,i.y),n=new Xa(t.i,t.x,t.y),o=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=o,o.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function qc(i,t,e,n){const o=new Xa(i,t,e);return n?(o.next=n.next,o.prev=n,n.next.prev=o,n.next=o):(o.prev=o,o.next=o),o}function ds(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xa(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Du(i,t,e,n){let o=0;for(let s=t,r=e-n;s<e;s+=n)o+=(i[r]-i[s])*(i[s+1]+i[r+1]),r=s;return o}class ki{static area(t){const e=t.length;let n=0;for(let o=e-1,s=0;s<e;o=s++)n+=t[o].x*t[s].y-t[s].x*t[o].y;return n*.5}static isClockWise(t){return ki.area(t)<0}static triangulateShape(t,e){const n=[],o=[],s=[];Zc(t),Jc(n,t);let r=t.length;e.forEach(Zc);for(let l=0;l<e.length;l++)o.push(r),r+=e[l].length,Jc(n,e[l]);const a=xu.triangulate(n,o);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Zc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Jc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Fn extends nn{constructor(t=new xn([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,o=[],s=[];for(let a=0,l=t.length;a<l;a++){const h=t[a];r(h)}this.setAttribute("position",new on(o,3)),this.setAttribute("uv",new on(s,2)),this.computeVertexNormals();function r(a){const l=[],h=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let c=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Uu;let y,M=!1,C,T,A,R;m&&(y=m.getSpacedPoints(d),M=!0,c=!1,C=m.computeFrenetFrames(d,!1),T=new Z,A=new Z,R=new Z),c||(p=0,f=0,g=0,x=0);const w=a.extractPoints(h);let _=w.shape;const b=w.holes;if(!ki.isClockWise(_)){_=_.reverse();for(let xt=0,q=b.length;xt<q;xt++){const L=b[xt];ki.isClockWise(L)&&(b[xt]=L.reverse())}}const F=ki.triangulateShape(_,b),U=_;for(let xt=0,q=b.length;xt<q;xt++){const L=b[xt];_=_.concat(L)}function k(xt,q,L){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),xt.clone().addScaledVector(q,L)}const W=_.length,O=F.length;function B(xt,q,L){let ht,ut,Tt;const Rt=xt.x-q.x,Gt=xt.y-q.y,Bt=L.x-xt.x,N=L.y-xt.y,P=Rt*Rt+Gt*Gt,it=Rt*N-Gt*Bt;if(Math.abs(it)>Number.EPSILON){const gt=Math.sqrt(P),bt=Math.sqrt(Bt*Bt+N*N),mt=q.x-Gt/gt,Jt=q.y+Rt/gt,Nt=L.x-N/bt,$t=L.y+Bt/bt,ae=((Nt-mt)*N-($t-Jt)*Bt)/(Rt*N-Gt*Bt);ht=mt+Rt*ae-xt.x,ut=Jt+Gt*ae-xt.y;const Et=ht*ht+ut*ut;if(Et<=2)return new le(ht,ut);Tt=Math.sqrt(Et/2)}else{let gt=!1;Rt>Number.EPSILON?Bt>Number.EPSILON&&(gt=!0):Rt<-Number.EPSILON?Bt<-Number.EPSILON&&(gt=!0):Math.sign(Gt)===Math.sign(N)&&(gt=!0),gt?(ht=-Gt,ut=Rt,Tt=Math.sqrt(P)):(ht=Rt,ut=Gt,Tt=Math.sqrt(P/2))}return new le(ht/Tt,ut/Tt)}const X=[];for(let xt=0,q=U.length,L=q-1,ht=xt+1;xt<q;xt++,L++,ht++)L===q&&(L=0),ht===q&&(ht=0),X[xt]=B(U[xt],U[L],U[ht]);const et=[];let ot,dt=X.concat();for(let xt=0,q=b.length;xt<q;xt++){const L=b[xt];ot=[];for(let ht=0,ut=L.length,Tt=ut-1,Rt=ht+1;ht<ut;ht++,Tt++,Rt++)Tt===ut&&(Tt=0),Rt===ut&&(Rt=0),ot[ht]=B(L[ht],L[Tt],L[Rt]);et.push(ot),dt=dt.concat(ot)}for(let xt=0;xt<p;xt++){const q=xt/p,L=f*Math.cos(q*Math.PI/2),ht=g*Math.sin(q*Math.PI/2)+x;for(let ut=0,Tt=U.length;ut<Tt;ut++){const Rt=k(U[ut],X[ut],ht);ft(Rt.x,Rt.y,-L)}for(let ut=0,Tt=b.length;ut<Tt;ut++){const Rt=b[ut];ot=et[ut];for(let Gt=0,Bt=Rt.length;Gt<Bt;Gt++){const N=k(Rt[Gt],ot[Gt],ht);ft(N.x,N.y,-L)}}}const K=g+x;for(let xt=0;xt<W;xt++){const q=c?k(_[xt],dt[xt],K):_[xt];M?(A.copy(C.normals[0]).multiplyScalar(q.x),T.copy(C.binormals[0]).multiplyScalar(q.y),R.copy(y[0]).add(A).add(T),ft(R.x,R.y,R.z)):ft(q.x,q.y,0)}for(let xt=1;xt<=d;xt++)for(let q=0;q<W;q++){const L=c?k(_[q],dt[q],K):_[q];M?(A.copy(C.normals[xt]).multiplyScalar(L.x),T.copy(C.binormals[xt]).multiplyScalar(L.y),R.copy(y[xt]).add(A).add(T),ft(R.x,R.y,R.z)):ft(L.x,L.y,u/d*xt)}for(let xt=p-1;xt>=0;xt--){const q=xt/p,L=f*Math.cos(q*Math.PI/2),ht=g*Math.sin(q*Math.PI/2)+x;for(let ut=0,Tt=U.length;ut<Tt;ut++){const Rt=k(U[ut],X[ut],ht);ft(Rt.x,Rt.y,u+L)}for(let ut=0,Tt=b.length;ut<Tt;ut++){const Rt=b[ut];ot=et[ut];for(let Gt=0,Bt=Rt.length;Gt<Bt;Gt++){const N=k(Rt[Gt],ot[Gt],ht);M?ft(N.x,N.y+y[d-1].y,y[d-1].x+L):ft(N.x,N.y,u+L)}}}V(),lt();function V(){const xt=o.length/3;if(c){let q=0,L=W*q;for(let ht=0;ht<O;ht++){const ut=F[ht];Mt(ut[2]+L,ut[1]+L,ut[0]+L)}q=d+p*2,L=W*q;for(let ht=0;ht<O;ht++){const ut=F[ht];Mt(ut[0]+L,ut[1]+L,ut[2]+L)}}else{for(let q=0;q<O;q++){const L=F[q];Mt(L[2],L[1],L[0])}for(let q=0;q<O;q++){const L=F[q];Mt(L[0]+W*d,L[1]+W*d,L[2]+W*d)}}n.addGroup(xt,o.length/3-xt,0)}function lt(){const xt=o.length/3;let q=0;j(U,q),q+=U.length;for(let L=0,ht=b.length;L<ht;L++){const ut=b[L];j(ut,q),q+=ut.length}n.addGroup(xt,o.length/3-xt,1)}function j(xt,q){let L=xt.length;for(;--L>=0;){const ht=L;let ut=L-1;ut<0&&(ut=xt.length-1);for(let Tt=0,Rt=d+p*2;Tt<Rt;Tt++){const Gt=W*Tt,Bt=W*(Tt+1),N=q+ht+Gt,P=q+ut+Gt,it=q+ut+Bt,gt=q+ht+Bt;Dt(N,P,it,gt)}}}function ft(xt,q,L){l.push(xt),l.push(q),l.push(L)}function Mt(xt,q,L){Ct(xt),Ct(q),Ct(L);const ht=o.length/3,ut=S.generateTopUV(n,o,ht-3,ht-2,ht-1);It(ut[0]),It(ut[1]),It(ut[2])}function Dt(xt,q,L,ht){Ct(xt),Ct(q),Ct(ht),Ct(q),Ct(L),Ct(ht);const ut=o.length/3,Tt=S.generateSideWallUV(n,o,ut-6,ut-3,ut-2,ut-1);It(Tt[0]),It(Tt[1]),It(Tt[3]),It(Tt[1]),It(Tt[2]),It(Tt[3])}function Ct(xt){o.push(l[xt*3+0]),o.push(l[xt*3+1]),o.push(l[xt*3+2])}function It(xt){s.push(xt.x),s.push(xt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Fu(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new Va[o.type]().fromJSON(o)),new Fn(n,t.options)}}const Uu={generateTopUV:function(i,t,e,n,o){const s=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],h=t[o*3],d=t[o*3+1];return[new le(s,r),new le(a,l),new le(h,d)]},generateSideWallUV:function(i,t,e,n,o,s){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],h=t[n*3],d=t[n*3+1],u=t[n*3+2],c=t[o*3],f=t[o*3+1],g=t[o*3+2],x=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(a-d)<Math.abs(r-h)?[new le(r,1-l),new le(h,1-u),new le(c,1-g),new le(x,1-m)]:[new le(a,1-l),new le(d,1-u),new le(f,1-g),new le(p,1-m)]}};function Fu(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,o=i.length;n<o;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class zi extends ar{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,o=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zi(t.radius,t.detail)}}class Un extends nn{constructor(t=1,e=1,n=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:o};const s=t/2,r=e/2,a=Math.floor(n),l=Math.floor(o),h=a+1,d=l+1,u=t/a,c=e/l,f=[],g=[],x=[],p=[];for(let m=0;m<d;m++){const S=m*c-r;for(let y=0;y<h;y++){const M=y*u-s;g.push(M,-S,0),x.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){const y=S+h*m,M=S+h*(m+1),C=S+1+h*(m+1),T=S+1+h*m;f.push(y,M,T),f.push(M,C,T)}this.setIndex(f),this.setAttribute("position",new on(g,3)),this.setAttribute("normal",new on(x,3)),this.setAttribute("uv",new on(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.width,t.height,t.widthSegments,t.heightSegments)}}class Qn extends nn{constructor(t=new xn([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],o=[],s=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let d=0;d<t.length;d++)h(t[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new on(o,3)),this.setAttribute("normal",new on(s,3)),this.setAttribute("uv",new on(r,2));function h(d){const u=o.length/3,c=d.extractPoints(e);let f=c.shape;const g=c.holes;ki.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const S=g[p];ki.isClockWise(S)===!0&&(g[p]=S.reverse())}const x=ki.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const S=g[p];f=f.concat(S)}for(let p=0,m=f.length;p<m;p++){const S=f[p];o.push(S.x,S.y,0),s.push(0,0,1),r.push(S.x,S.y)}for(let p=0,m=x.length;p<m;p++){const S=x[p],y=S[0]+u,M=S[1]+u,C=S[2]+u;n.push(y,M,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Nu(e,t)}static fromJSON(t,e){const n=[];for(let o=0,s=t.shapes.length;o<s;o++){const r=e[t.shapes[o]];n.push(r)}return new Qn(n,t.curveSegments)}}function Nu(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const o=i[e];t.shapes.push(o.uuid)}else t.shapes.push(i.uuid);return t}class Rn extends nn{constructor(t=1,e=32,n=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let h=0;const d=[],u=new Z,c=new Z,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const S=[],y=m/n;let M=0;m===0&&r===0?M=.5/e:m===n&&l===Math.PI&&(M=-.5/e);for(let C=0;C<=e;C++){const T=C/e;u.x=-t*Math.cos(o+T*s)*Math.sin(r+y*a),u.y=t*Math.cos(r+y*a),u.z=t*Math.sin(o+T*s)*Math.sin(r+y*a),g.push(u.x,u.y,u.z),c.copy(u).normalize(),x.push(c.x,c.y,c.z),p.push(T+M,1-y),S.push(h++)}d.push(S)}for(let m=0;m<n;m++)for(let S=0;S<e;S++){const y=d[m][S+1],M=d[m][S],C=d[m+1][S],T=d[m+1][S+1];(m!==0||r>0)&&f.push(y,M,T),(m!==n-1||l<Math.PI)&&f.push(M,C,T)}this.setIndex(f),this.setAttribute("position",new on(g,3)),this.setAttribute("normal",new on(x,3)),this.setAttribute("uv",new on(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class pi extends nn{constructor(t=1,e=.4,n=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:o,arc:s},n=Math.floor(n),o=Math.floor(o);const r=[],a=[],l=[],h=[],d=new Z,u=new Z,c=new Z;for(let f=0;f<=n;f++)for(let g=0;g<=o;g++){const x=g/o*s,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),c.subVectors(u,d).normalize(),l.push(c.x,c.y,c.z),h.push(g/o),h.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=o;g++){const x=(o+1)*f+g-1,p=(o+1)*(f-1)+g-1,m=(o+1)*(f-1)+g,S=(o+1)*f+g;r.push(x,p,S),r.push(p,m,S)}this.setIndex(r),this.setAttribute("position",new on(a,3)),this.setAttribute("normal",new on(l,3)),this.setAttribute("uv",new on(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class yt extends Yo{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=a0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ou extends Yo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class zu extends Yo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Kc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Bu{constructor(t,e,n){const o=this;let s=!1,r=0,a=0,l;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,s===!1&&o.onStart!==void 0&&o.onStart(d,r,a),s=!0},this.itemEnd=function(d){r++,o.onProgress!==void 0&&o.onProgress(d,r,a),r===a&&(s=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(d){o.onError!==void 0&&o.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return h.push(d,u),this},this.removeHandler=function(d){const u=h.indexOf(d);return u!==-1&&h.splice(u,2),this},this.getHandler=function(d){for(let u=0,c=h.length;u<c;u+=2){const f=h[u],g=h[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}}const Gu=new Bu;class fc{constructor(t){this.manager=t!==void 0?t:Gu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(o,s){n.load(t,o,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}fc.DEFAULT_MATERIAL_NAME="__DEFAULT";class Hu extends fc{constructor(t){super(t)}load(t,e,n,o){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=Kc.get(t);if(r!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0),r;const a=as("img");function l(){d(),Kc.add(t,this),e&&e(this),s.manager.itemEnd(t)}function h(u){d(),o&&o(u),s.manager.itemError(t),s.manager.itemEnd(t)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class ku extends fc{constructor(t){super(t)}load(t,e,n,o){const s=new On,r=new Hu(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,o),s}}class pc extends En{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new je(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Vu extends pc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Br=new fn,jc=new Z,Qc=new Z;class E0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new fn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cc,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new gn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;jc.setFromMatrixPosition(t.matrixWorld),e.position.copy(jc),Qc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qc),e.updateMatrixWorld(),Br.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Br),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Br)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const tl=new fn,ns=new Z,Gr=new Z;class Wu extends E0{constructor(){super(new Kn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new gn(2,1,1,1),new gn(0,1,1,1),new gn(3,1,1,1),new gn(1,1,1,1),new gn(3,0,1,1),new gn(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,o=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ns.setFromMatrixPosition(t.matrixWorld),n.position.copy(ns),Gr.copy(n.position),Gr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Gr),n.updateMatrixWorld(),o.makeTranslation(-ns.x,-ns.y,-ns.z),tl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tl)}}class mi extends pc{constructor(t,e,n=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=o,this.shadow=new Wu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class A0 extends m0{constructor(t=-1,e=1,n=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=o+e,l=o-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,r=s+h*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Xu extends E0{constructor(){super(new A0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yu extends pc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new Xu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class $u extends Kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const el=new fn;class qu{constructor(t,e,n=0,o=1/0){this.ray=new oc(t,e),this.near=n,this.far=o,this.camera=null,this.layers=new sc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return el.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(el),this}intersectObject(t,e=!0,n=[]){return Ya(t,this,n,e),n.sort(nl),n}intersectObjects(t,e=!0,n=[]){for(let o=0,s=t.length;o<s;o++)Ya(t[o],this,n,e);return n.sort(nl),n}}function nl(i,t){return i.distance-t.distance}function Ya(i,t,e,n){let o=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(o=!1),o===!0&&n===!0){const s=i.children;for(let r=0,a=s.length;r<a;r++)Ya(s[r],t,e,!0)}}function il(i,t,e,n){const o=Zu(n);switch(e){case e0:return i*t;case i0:return i*t;case o0:return i*t*2;case Qa:return i*t/o.components*o.byteLength;case tc:return i*t/o.components*o.byteLength;case s0:return i*t*2/o.components*o.byteLength;case ec:return i*t*2/o.components*o.byteLength;case n0:return i*t*3/o.components*o.byteLength;case ai:return i*t*4/o.components*o.byteLength;case nc:return i*t*4/o.components*o.byteLength;case qs:case Zs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Js:case Ks:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xa:case va:return Math.max(i,16)*Math.max(t,8)/4;case ga:case _a:return Math.max(i,8)*Math.max(t,8)/2;case Ma:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ba:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case js:case Oa:case za:return Math.ceil(i/4)*Math.ceil(t/4)*16;case r0:case Ba:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ga:case Ha:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zu(i){switch(i){case Ai:case jl:return{byteLength:1,components:1};case rs:case Ql:case hs:return{byteLength:2,components:1};case Ka:case ja:return{byteLength:2,components:4};case ao:case Ja:case ui:return{byteLength:4,components:1};case t0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Za}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Za);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function C0(){let i=null,t=!1,e=null,n=null;function o(s,r){e(s,r),n=i.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(o),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Ju(i){const t=new WeakMap;function e(a,l){const h=a.array,d=a.usage,u=h.byteLength,c=i.createBuffer();i.bindBuffer(l,c),i.bufferData(l,h,d),a.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:c,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,h){const d=l.array,u=l.updateRanges;if(i.bindBuffer(h,a),u.length===0)i.bufferSubData(h,0,d);else{u.sort((f,g)=>f.start-g.start);let c=0;for(let f=1;f<u.length;f++){const g=u[c],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++c,u[c]=x)}u.length=c+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];i.bufferSubData(h,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:o,remove:s,update:r}}var Ku=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ju=`#ifdef USE_ALPHAHASH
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
#endif`,Qu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,th=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ih=`#ifdef USE_AOMAP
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
#endif`,oh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sh=`#ifdef USE_BATCHING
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
#endif`,rh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ah=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ch=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dh=`#ifdef USE_IRIDESCENCE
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
#endif`,uh=`#ifdef USE_BUMPMAP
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
#endif`,hh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ph=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_h=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mh=`#define PI 3.141592653589793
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
} // validated`,yh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sh=`vec3 transformedNormal = objectNormal;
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
#endif`,wh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Th=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ah="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ch=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rh=`#ifdef USE_ENVMAP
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
#endif`,Ph=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ih=`#ifdef USE_ENVMAP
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
#endif`,Lh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dh=`#ifdef USE_ENVMAP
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
#endif`,Uh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Oh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zh=`#ifdef USE_GRADIENTMAP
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
}`,Bh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kh=`uniform bool receiveShadow;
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
#endif`,Vh=`#ifdef USE_ENVMAP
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
#endif`,Wh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$h=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qh=`PhysicalMaterial material;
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
#endif`,Zh=`struct PhysicalMaterial {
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
}`,Jh=`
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
#endif`,Kh=`#if defined( RE_IndirectDiffuse )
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
#endif`,jh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ef=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,of=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,af=`#if defined( USE_POINTS_UV )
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
#endif`,cf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,df=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ff=`#ifdef USE_MORPHTARGETS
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
#endif`,pf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mf=`#ifdef USE_NORMALMAP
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
#endif`,yf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ef=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Af=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,If=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Df=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ff=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nf=`float getShadowMask() {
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
}`,Of=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zf=`#ifdef USE_SKINNING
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
#endif`,Bf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gf=`#ifdef USE_SKINNING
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
#endif`,Hf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xf=`#ifdef USE_TRANSMISSION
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
#endif`,Yf=`#ifdef USE_TRANSMISSION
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
#endif`,$f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Kf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jf=`uniform sampler2D t2D;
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
}`,Qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,np=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ip=`#include <common>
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
}`,op=`#if DEPTH_PACKING == 3200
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
}`,sp=`#define DISTANCE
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
}`,rp=`#define DISTANCE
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lp=`uniform float scale;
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
}`,dp=`uniform vec3 diffuse;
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
}`,up=`#include <common>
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
}`,hp=`uniform vec3 diffuse;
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
}`,fp=`#define LAMBERT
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
}`,pp=`#define LAMBERT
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
}`,mp=`#define MATCAP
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
}`,gp=`#define MATCAP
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
}`,xp=`#define NORMAL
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
}`,_p=`#define NORMAL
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
}`,vp=`#define PHONG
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
}`,Mp=`#define PHONG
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
}`,yp=`#define STANDARD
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
}`,Sp=`#define STANDARD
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
}`,wp=`#define TOON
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
}`,bp=`#define TOON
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
}`,Tp=`uniform float size;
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Ap=`#include <common>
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
}`,Cp=`uniform vec3 color;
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
}`,Rp=`uniform float rotation;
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
}`,Pp=`uniform vec3 diffuse;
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
}`,tn={alphahash_fragment:Ku,alphahash_pars_fragment:ju,alphamap_fragment:Qu,alphamap_pars_fragment:th,alphatest_fragment:eh,alphatest_pars_fragment:nh,aomap_fragment:ih,aomap_pars_fragment:oh,batching_pars_vertex:sh,batching_vertex:rh,begin_vertex:ah,beginnormal_vertex:ch,bsdfs:lh,iridescence_fragment:dh,bumpmap_pars_fragment:uh,clipping_planes_fragment:hh,clipping_planes_pars_fragment:fh,clipping_planes_pars_vertex:ph,clipping_planes_vertex:mh,color_fragment:gh,color_pars_fragment:xh,color_pars_vertex:_h,color_vertex:vh,common:Mh,cube_uv_reflection_fragment:yh,defaultnormal_vertex:Sh,displacementmap_pars_vertex:wh,displacementmap_vertex:bh,emissivemap_fragment:Th,emissivemap_pars_fragment:Eh,colorspace_fragment:Ah,colorspace_pars_fragment:Ch,envmap_fragment:Rh,envmap_common_pars_fragment:Ph,envmap_pars_fragment:Ih,envmap_pars_vertex:Lh,envmap_physical_pars_fragment:Vh,envmap_vertex:Dh,fog_vertex:Uh,fog_pars_vertex:Fh,fog_fragment:Nh,fog_pars_fragment:Oh,gradientmap_pars_fragment:zh,lightmap_pars_fragment:Bh,lights_lambert_fragment:Gh,lights_lambert_pars_fragment:Hh,lights_pars_begin:kh,lights_toon_fragment:Wh,lights_toon_pars_fragment:Xh,lights_phong_fragment:Yh,lights_phong_pars_fragment:$h,lights_physical_fragment:qh,lights_physical_pars_fragment:Zh,lights_fragment_begin:Jh,lights_fragment_maps:Kh,lights_fragment_end:jh,logdepthbuf_fragment:Qh,logdepthbuf_pars_fragment:tf,logdepthbuf_pars_vertex:ef,logdepthbuf_vertex:nf,map_fragment:of,map_pars_fragment:sf,map_particle_fragment:rf,map_particle_pars_fragment:af,metalnessmap_fragment:cf,metalnessmap_pars_fragment:lf,morphinstance_vertex:df,morphcolor_vertex:uf,morphnormal_vertex:hf,morphtarget_pars_vertex:ff,morphtarget_vertex:pf,normal_fragment_begin:mf,normal_fragment_maps:gf,normal_pars_fragment:xf,normal_pars_vertex:_f,normal_vertex:vf,normalmap_pars_fragment:Mf,clearcoat_normal_fragment_begin:yf,clearcoat_normal_fragment_maps:Sf,clearcoat_pars_fragment:wf,iridescence_pars_fragment:bf,opaque_fragment:Tf,packing:Ef,premultiplied_alpha_fragment:Af,project_vertex:Cf,dithering_fragment:Rf,dithering_pars_fragment:Pf,roughnessmap_fragment:If,roughnessmap_pars_fragment:Lf,shadowmap_pars_fragment:Df,shadowmap_pars_vertex:Uf,shadowmap_vertex:Ff,shadowmask_pars_fragment:Nf,skinbase_vertex:Of,skinning_pars_vertex:zf,skinning_vertex:Bf,skinnormal_vertex:Gf,specularmap_fragment:Hf,specularmap_pars_fragment:kf,tonemapping_fragment:Vf,tonemapping_pars_fragment:Wf,transmission_fragment:Xf,transmission_pars_fragment:Yf,uv_pars_fragment:$f,uv_pars_vertex:qf,uv_vertex:Zf,worldpos_vertex:Jf,background_vert:Kf,background_frag:jf,backgroundCube_vert:Qf,backgroundCube_frag:tp,cube_vert:ep,cube_frag:np,depth_vert:ip,depth_frag:op,distanceRGBA_vert:sp,distanceRGBA_frag:rp,equirect_vert:ap,equirect_frag:cp,linedashed_vert:lp,linedashed_frag:dp,meshbasic_vert:up,meshbasic_frag:hp,meshlambert_vert:fp,meshlambert_frag:pp,meshmatcap_vert:mp,meshmatcap_frag:gp,meshnormal_vert:xp,meshnormal_frag:_p,meshphong_vert:vp,meshphong_frag:Mp,meshphysical_vert:yp,meshphysical_frag:Sp,meshtoon_vert:wp,meshtoon_frag:bp,points_vert:Tp,points_frag:Ep,shadow_vert:Ap,shadow_frag:Cp,sprite_vert:Rp,sprite_frag:Pp},ye={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},li={basic:{uniforms:Vn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:tn.meshbasic_vert,fragmentShader:tn.meshbasic_frag},lambert:{uniforms:Vn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new je(0)}}]),vertexShader:tn.meshlambert_vert,fragmentShader:tn.meshlambert_frag},phong:{uniforms:Vn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:tn.meshphong_vert,fragmentShader:tn.meshphong_frag},standard:{uniforms:Vn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag},toon:{uniforms:Vn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new je(0)}}]),vertexShader:tn.meshtoon_vert,fragmentShader:tn.meshtoon_frag},matcap:{uniforms:Vn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:tn.meshmatcap_vert,fragmentShader:tn.meshmatcap_frag},points:{uniforms:Vn([ye.points,ye.fog]),vertexShader:tn.points_vert,fragmentShader:tn.points_frag},dashed:{uniforms:Vn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tn.linedashed_vert,fragmentShader:tn.linedashed_frag},depth:{uniforms:Vn([ye.common,ye.displacementmap]),vertexShader:tn.depth_vert,fragmentShader:tn.depth_frag},normal:{uniforms:Vn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:tn.meshnormal_vert,fragmentShader:tn.meshnormal_frag},sprite:{uniforms:Vn([ye.sprite,ye.fog]),vertexShader:tn.sprite_vert,fragmentShader:tn.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tn.background_vert,fragmentShader:tn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:tn.backgroundCube_vert,fragmentShader:tn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tn.cube_vert,fragmentShader:tn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tn.equirect_vert,fragmentShader:tn.equirect_frag},distanceRGBA:{uniforms:Vn([ye.common,ye.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tn.distanceRGBA_vert,fragmentShader:tn.distanceRGBA_frag},shadow:{uniforms:Vn([ye.lights,ye.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:tn.shadow_vert,fragmentShader:tn.shadow_frag}};li.physical={uniforms:Vn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag};const ks={r:0,b:0,g:0},Zi=new fi,Ip=new fn;function Lp(i,t,e,n,o,s,r){const a=new je(0);let l=s===!0?0:1,h,d,u=null,c=0,f=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function x(y){let M=!1;const C=g(y);C===null?m(a,l):C&&C.isColor&&(m(C,1),M=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,M){const C=g(M);C&&(C.isCubeTexture||C.mapping===rr)?(d===void 0&&(d=new z(new ve(1,1,1),new Ci({name:"BackgroundCubeMaterial",uniforms:Ho(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(T,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(d)),Zi.copy(M.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),d.material.uniforms.envMap.value=C,d.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Ip.makeRotationFromEuler(Zi)),d.material.toneMapped=dn.getTransfer(C.colorSpace)!==mn,(u!==C||c!==C.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,u=C,c=C.version,f=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):C&&C.isTexture&&(h===void 0&&(h=new z(new Un(2,2),new Ci({name:"BackgroundMaterial",uniforms:Ho(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(h)),h.material.uniforms.t2D.value=C,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=dn.getTransfer(C.colorSpace)!==mn,C.matrixAutoUpdate===!0&&C.updateMatrix(),h.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||c!==C.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,c=C.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function m(y,M){y.getRGB(ks,p0(i)),n.buffers.color.setClear(ks.r,ks.g,ks.b,M,r)}function S(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),l=M,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:x,addToRenderList:p,dispose:S}}function Dp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},o=c(null);let s=o,r=!1;function a(_,b,D,F,U){let k=!1;const W=u(F,D,b);s!==W&&(s=W,h(s.object)),k=f(_,F,D,U),k&&g(_,F,D,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(k||r)&&(r=!1,M(_,b,D,F),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function h(_){return i.bindVertexArray(_)}function d(_){return i.deleteVertexArray(_)}function u(_,b,D){const F=D.wireframe===!0;let U=n[_.id];U===void 0&&(U={},n[_.id]=U);let k=U[b.id];k===void 0&&(k={},U[b.id]=k);let W=k[F];return W===void 0&&(W=c(l()),k[F]=W),W}function c(_){const b=[],D=[],F=[];for(let U=0;U<e;U++)b[U]=0,D[U]=0,F[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:D,attributeDivisors:F,object:_,attributes:{},index:null}}function f(_,b,D,F){const U=s.attributes,k=b.attributes;let W=0;const O=D.getAttributes();for(const B in O)if(O[B].location>=0){const et=U[B];let ot=k[B];if(ot===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(ot=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(ot=_.instanceColor)),et===void 0||et.attribute!==ot||ot&&et.data!==ot.data)return!0;W++}return s.attributesNum!==W||s.index!==F}function g(_,b,D,F){const U={},k=b.attributes;let W=0;const O=D.getAttributes();for(const B in O)if(O[B].location>=0){let et=k[B];et===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(et=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(et=_.instanceColor));const ot={};ot.attribute=et,et&&et.data&&(ot.data=et.data),U[B]=ot,W++}s.attributes=U,s.attributesNum=W,s.index=F}function x(){const _=s.newAttributes;for(let b=0,D=_.length;b<D;b++)_[b]=0}function p(_){m(_,0)}function m(_,b){const D=s.newAttributes,F=s.enabledAttributes,U=s.attributeDivisors;D[_]=1,F[_]===0&&(i.enableVertexAttribArray(_),F[_]=1),U[_]!==b&&(i.vertexAttribDivisor(_,b),U[_]=b)}function S(){const _=s.newAttributes,b=s.enabledAttributes;for(let D=0,F=b.length;D<F;D++)b[D]!==_[D]&&(i.disableVertexAttribArray(D),b[D]=0)}function y(_,b,D,F,U,k,W){W===!0?i.vertexAttribIPointer(_,b,D,U,k):i.vertexAttribPointer(_,b,D,F,U,k)}function M(_,b,D,F){x();const U=F.attributes,k=D.getAttributes(),W=b.defaultAttributeValues;for(const O in k){const B=k[O];if(B.location>=0){let X=U[O];if(X===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(X=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(X=_.instanceColor)),X!==void 0){const et=X.normalized,ot=X.itemSize,dt=t.get(X);if(dt===void 0)continue;const K=dt.buffer,V=dt.type,lt=dt.bytesPerElement,j=V===i.INT||V===i.UNSIGNED_INT||X.gpuType===Ja;if(X.isInterleavedBufferAttribute){const ft=X.data,Mt=ft.stride,Dt=X.offset;if(ft.isInstancedInterleavedBuffer){for(let Ct=0;Ct<B.locationSize;Ct++)m(B.location+Ct,ft.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Ct=0;Ct<B.locationSize;Ct++)p(B.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ct=0;Ct<B.locationSize;Ct++)y(B.location+Ct,ot/B.locationSize,V,et,Mt*lt,(Dt+ot/B.locationSize*Ct)*lt,j)}else{if(X.isInstancedBufferAttribute){for(let ft=0;ft<B.locationSize;ft++)m(B.location+ft,X.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ft=0;ft<B.locationSize;ft++)p(B.location+ft);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ft=0;ft<B.locationSize;ft++)y(B.location+ft,ot/B.locationSize,V,et,ot*lt,ot/B.locationSize*ft*lt,j)}}else if(W!==void 0){const et=W[O];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(B.location,et);break;case 3:i.vertexAttrib3fv(B.location,et);break;case 4:i.vertexAttrib4fv(B.location,et);break;default:i.vertexAttrib1fv(B.location,et)}}}}S()}function C(){R();for(const _ in n){const b=n[_];for(const D in b){const F=b[D];for(const U in F)d(F[U].object),delete F[U];delete b[D]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;const b=n[_.id];for(const D in b){const F=b[D];for(const U in F)d(F[U].object),delete F[U];delete b[D]}delete n[_.id]}function A(_){for(const b in n){const D=n[b];if(D[_.id]===void 0)continue;const F=D[_.id];for(const U in F)d(F[U].object),delete F[U];delete D[_.id]}}function R(){w(),r=!0,s!==o&&(s=o,h(s.object))}function w(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:S}}function Up(i,t,e){let n;function o(h){n=h}function s(h,d){i.drawArrays(n,h,d),e.update(d,n,1)}function r(h,d,u){u!==0&&(i.drawArraysInstanced(n,h,d,u),e.update(d,n,u))}function a(h,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,d,0,u);let f=0;for(let g=0;g<u;g++)f+=d[g];e.update(f,n,1)}function l(h,d,u,c){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)r(h[g],d[g],c[g]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,d,0,c,0,u);let g=0;for(let x=0;x<u;x++)g+=d[x]*c[x];e.update(g,n,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Fp(i,t,e,n){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");o=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(A){return!(A!==ai&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===hs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Ai&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ui&&!R)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const d=l(h);d!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);const u=e.logarithmicDepthBuffer===!0,c=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:c,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:C,maxSamples:T}}function Np(i){const t=this;let e=null,n=0,o=!1,s=!1;const r=new to,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,c){const f=u.length!==0||c||n!==0||o;return o=c,n=u.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,c){e=d(u,c,0)},this.setState=function(u,c,f){const g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!o||g===null||g.length===0||s&&!p)s?d(null):h();else{const S=s?0:n,y=S*4;let M=m.clippingState||null;l.value=M,M=d(g,c,y,f);for(let C=0;C!==y;++C)M[C]=e[C];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,c,f,g){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const m=f+x*4,S=c.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,M=f;y!==x;++y,M+=4)r.copy(u[y]).applyMatrix4(S,a),r.normal.toArray(p,M),p[M+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Op(i){let t=new WeakMap;function e(r,a){return a===fa?r.mapping=No:a===pa&&(r.mapping=Oo),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===fa||a===pa)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const h=new qd(l.height);return h.fromEquirectangularTexture(i,r),t.set(r,h),r.addEventListener("dispose",o),e(h.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Io=4,ol=[.125,.215,.35,.446,.526,.582],oo=20,Hr=new A0,sl=new je;let kr=null,Vr=0,Wr=0,Xr=!1;const eo=(1+Math.sqrt(5))/2,To=1/eo,rl=[new Z(-eo,To,0),new Z(eo,To,0),new Z(-To,0,eo),new Z(To,0,eo),new Z(0,eo,-To),new Z(0,eo,To),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],zp=new Z;class al{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,o=100,s={}){const{size:r=256,position:a=zp}=s;kr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Wr=this._renderer.getActiveMipmapLevel(),Xr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,o,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ll(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kr,Vr,Wr),this._renderer.xr.enabled=Xr,t.scissorTest=!1,Vs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===No||t.mapping===Oo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Wr=this._renderer.getActiveMipmapLevel(),Xr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:di,minFilter:di,generateMipmaps:!1,type:hs,format:ai,colorSpace:Go,depthBuffer:!1},o=cl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cl(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bp(s)),this._blurMaterial=Gp(s,t,e)}return o}_compileMaterial(t){const e=new z(this._lodPlanes[0],t);this._renderer.compile(e,Hr)}_sceneToCubeUV(t,e,n,o,s){const l=new Kn(90,1,e,n),h=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,c=u.autoClear,f=u.toneMapping;u.getClearColor(sl),u.toneMapping=Gi,u.autoClear=!1;const g=new rc({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),x=new z(new ve,g);let p=!1;const m=t.background;m?m.isColor&&(g.color.copy(m),t.background=null,p=!0):(g.color.copy(sl),p=!0);for(let S=0;S<6;S++){const y=S%3;y===0?(l.up.set(0,h[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[S],s.y,s.z)):y===1?(l.up.set(0,0,h[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[S],s.z)):(l.up.set(0,h[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[S]));const M=this._cubeSize;Vs(o,y*M,S>2?M:0,M,M),u.setRenderTarget(o),p&&u.render(x,l),u.render(t,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=c,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,o=t.mapping===No||t.mapping===Oo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=dl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ll());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new z(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Vs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Hr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=rl[(o-s-1)%rl.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,o,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,o,"latitudinal",s),this._halfBlur(r,t,n,n,o,"longitudinal",s)}_halfBlur(t,e,n,o,s,r,a){const l=this._renderer,h=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new z(this._lodPlanes[o],h),c=h.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*oo-1),x=s/g,p=isFinite(s)?1+Math.floor(d*x):oo;p>oo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${oo}`);const m=[];let S=0;for(let A=0;A<oo;++A){const R=A/x,w=Math.exp(-R*R/2);m.push(w),A===0?S+=w:A<p&&(S+=2*w)}for(let A=0;A<m.length;A++)m[A]=m[A]/S;c.envMap.value=t.texture,c.samples.value=p,c.weights.value=m,c.latitudinal.value=r==="latitudinal",a&&(c.poleAxis.value=a);const{_lodMax:y}=this;c.dTheta.value=g,c.mipInt.value=y-n;const M=this._sizeLods[o],C=3*M*(o>y-Io?o-y+Io:0),T=4*(this._cubeSize-M);Vs(e,C,T,3*M,2*M),l.setRenderTarget(e),l.render(u,Hr)}}function Bp(i){const t=[],e=[],n=[];let o=i;const s=i-Io+1+ol.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);e.push(a);let l=1/a;r>i-Io?l=ol[r-i+Io-1]:r===0&&(l=0),n.push(l);const h=1/(a-2),d=-h,u=1+h,c=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,g=6,x=3,p=2,m=1,S=new Float32Array(x*g*f),y=new Float32Array(p*g*f),M=new Float32Array(m*g*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,R=T>2?0:-1,w=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];S.set(w,x*g*T),y.set(c,p*g*T);const _=[T,T,T,T,T,T];M.set(_,m*g*T)}const C=new nn;C.setAttribute("position",new Ye(S,x)),C.setAttribute("uv",new Ye(y,p)),C.setAttribute("faceIndex",new Ye(M,m)),t.push(C),o>Io&&o--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function cl(i,t,e){const n=new co(i,t,e);return n.texture.mapping=rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vs(i,t,e,n,o){i.viewport.set(t,e,n,o),i.scissor.set(t,e,n,o)}function Gp(i,t,e){const n=new Float32Array(oo),o=new Z(0,1,0);return new Ci({name:"SphericalGaussianBlur",defines:{n:oo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:mc(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function ll(){return new Ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mc(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function dl(){return new Ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function mc(){return`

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
	`}function Hp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,h=l===fa||l===pa,d=l===No||l===Oo;if(h||d){let u=t.get(a);const c=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==c)return e===null&&(e=new al(i)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return h&&f&&f.height>0||d&&f&&o(f)?(e===null&&(e=new al(i)),u=h?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function o(a){let l=0;const h=6;for(let d=0;d<h;d++)a[d]!==void 0&&l++;return l===h}function s(a){const l=a.target;l.removeEventListener("dispose",s);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function kp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let o;switch(n){case"WEBGL_depth_texture":o=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=i.getExtension(n)}return t[n]=o,o}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const o=e(n);return o===null&&Qi("THREE.WebGLRenderer: "+n+" extension not supported."),o}}}function Vp(i,t,e,n){const o={},s=new WeakMap;function r(u){const c=u.target;c.index!==null&&t.remove(c.index);for(const g in c.attributes)t.remove(c.attributes[g]);c.removeEventListener("dispose",r),delete o[c.id];const f=s.get(c);f&&(t.remove(f),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function a(u,c){return o[c.id]===!0||(c.addEventListener("dispose",r),o[c.id]=!0,e.memory.geometries++),c}function l(u){const c=u.attributes;for(const f in c)t.update(c[f],i.ARRAY_BUFFER)}function h(u){const c=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const S=f.array;x=f.version;for(let y=0,M=S.length;y<M;y+=3){const C=S[y+0],T=S[y+1],A=S[y+2];c.push(C,T,T,A,A,C)}}else if(g!==void 0){const S=g.array;x=g.version;for(let y=0,M=S.length/3-1;y<M;y+=3){const C=y+0,T=y+1,A=y+2;c.push(C,T,T,A,A,C)}}else return;const p=new(l0(c)?f0:h0)(c,1);p.version=x;const m=s.get(u);m&&t.remove(m),s.set(u,p)}function d(u){const c=s.get(u);if(c){const f=u.index;f!==null&&c.version<f.version&&h(u)}else h(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:d}}function Wp(i,t,e){let n;function o(c){n=c}let s,r;function a(c){s=c.type,r=c.bytesPerElement}function l(c,f){i.drawElements(n,f,s,c*r),e.update(f,n,1)}function h(c,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,c*r,g),e.update(f,n,g))}function d(c,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,c,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function u(c,f,g,x){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)h(c[m]/r,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,c,0,x,0,g);let m=0;for(let S=0;S<g;S++)m+=f[S]*x[S];e.update(m,n,1)}}this.setMode=o,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function Xp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:n}}function Yp(i,t,e){const n=new WeakMap,o=new gn;function s(r,a,l){const h=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0;let c=n.get(a);if(c===void 0||c.count!==u){let _=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",_)};var f=_;c!==void 0&&c.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),x===!0&&(M=2),p===!0&&(M=3);let C=a.attributes.position.count*M,T=1;C>t.maxTextureSize&&(T=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const A=new Float32Array(C*T*4*u),R=new d0(A,C,T,u);R.type=ui,R.needsUpdate=!0;const w=M*4;for(let b=0;b<u;b++){const D=m[b],F=S[b],U=y[b],k=C*T*4*b;for(let W=0;W<D.count;W++){const O=W*w;g===!0&&(o.fromBufferAttribute(D,W),A[k+O+0]=o.x,A[k+O+1]=o.y,A[k+O+2]=o.z,A[k+O+3]=0),x===!0&&(o.fromBufferAttribute(F,W),A[k+O+4]=o.x,A[k+O+5]=o.y,A[k+O+6]=o.z,A[k+O+7]=0),p===!0&&(o.fromBufferAttribute(U,W),A[k+O+8]=o.x,A[k+O+9]=o.y,A[k+O+10]=o.z,A[k+O+11]=U.itemSize===4?o.w:1)}}c={count:u,texture:R,size:new le(C,T)},n.set(a,c),a.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<h.length;p++)g+=h[p];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:s}}function $p(i,t,e,n){let o=new WeakMap;function s(l){const h=n.render.frame,d=l.geometry,u=t.get(l,d);if(o.get(u)!==h&&(t.update(u),o.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),o.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),o.set(l,h))),l.isSkinnedMesh){const c=l.skeleton;o.get(c)!==h&&(c.update(),o.set(c,h))}return u}function r(){o=new WeakMap}function a(l){const h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:s,dispose:r}}const R0=new On,ul=new _0(1,1),P0=new d0,I0=new Id,L0=new g0,hl=[],fl=[],pl=new Float32Array(16),ml=new Float32Array(9),gl=new Float32Array(4);function $o(i,t,e){const n=i[0];if(n<=0||n>0)return i;const o=t*e;let s=hl[o];if(s===void 0&&(s=new Float32Array(o),hl[o]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(s,a)}return s}function In(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function lr(i,t){let e=fl[t];e===void 0&&(e=new Int32Array(t),fl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2fv(this.addr,t),Ln(e,t)}}function Jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(In(e,t))return;i.uniform3fv(this.addr,t),Ln(e,t)}}function Kp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4fv(this.addr,t),Ln(e,t)}}function jp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,n))return;gl.set(n),i.uniformMatrix2fv(this.addr,!1,gl),Ln(e,n)}}function Qp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,n))return;ml.set(n),i.uniformMatrix3fv(this.addr,!1,ml),Ln(e,n)}}function tm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,n))return;pl.set(n),i.uniformMatrix4fv(this.addr,!1,pl),Ln(e,n)}}function em(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2iv(this.addr,t),Ln(e,t)}}function im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;i.uniform3iv(this.addr,t),Ln(e,t)}}function om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4iv(this.addr,t),Ln(e,t)}}function sm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2uiv(this.addr,t),Ln(e,t)}}function am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;i.uniform3uiv(this.addr,t),Ln(e,t)}}function cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4uiv(this.addr,t),Ln(e,t)}}function lm(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o);let s;this.type===i.SAMPLER_2D_SHADOW?(ul.compareFunction=c0,s=ul):s=R0,e.setTexture2D(t||s,o)}function dm(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture3D(t||I0,o)}function um(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTextureCube(t||L0,o)}function hm(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture2DArray(t||P0,o)}function fm(i){switch(i){case 5126:return qp;case 35664:return Zp;case 35665:return Jp;case 35666:return Kp;case 35674:return jp;case 35675:return Qp;case 35676:return tm;case 5124:case 35670:return em;case 35667:case 35671:return nm;case 35668:case 35672:return im;case 35669:case 35673:return om;case 5125:return sm;case 36294:return rm;case 36295:return am;case 36296:return cm;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return dm;case 35680:case 36300:case 36308:case 36293:return um;case 36289:case 36303:case 36311:case 36292:return hm}}function pm(i,t){i.uniform1fv(this.addr,t)}function mm(i,t){const e=$o(t,this.size,2);i.uniform2fv(this.addr,e)}function gm(i,t){const e=$o(t,this.size,3);i.uniform3fv(this.addr,e)}function xm(i,t){const e=$o(t,this.size,4);i.uniform4fv(this.addr,e)}function _m(i,t){const e=$o(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function vm(i,t){const e=$o(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Mm(i,t){const e=$o(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ym(i,t){i.uniform1iv(this.addr,t)}function Sm(i,t){i.uniform2iv(this.addr,t)}function wm(i,t){i.uniform3iv(this.addr,t)}function bm(i,t){i.uniform4iv(this.addr,t)}function Tm(i,t){i.uniform1uiv(this.addr,t)}function Em(i,t){i.uniform2uiv(this.addr,t)}function Am(i,t){i.uniform3uiv(this.addr,t)}function Cm(i,t){i.uniform4uiv(this.addr,t)}function Rm(i,t,e){const n=this.cache,o=t.length,s=lr(e,o);In(n,s)||(i.uniform1iv(this.addr,s),Ln(n,s));for(let r=0;r!==o;++r)e.setTexture2D(t[r]||R0,s[r])}function Pm(i,t,e){const n=this.cache,o=t.length,s=lr(e,o);In(n,s)||(i.uniform1iv(this.addr,s),Ln(n,s));for(let r=0;r!==o;++r)e.setTexture3D(t[r]||I0,s[r])}function Im(i,t,e){const n=this.cache,o=t.length,s=lr(e,o);In(n,s)||(i.uniform1iv(this.addr,s),Ln(n,s));for(let r=0;r!==o;++r)e.setTextureCube(t[r]||L0,s[r])}function Lm(i,t,e){const n=this.cache,o=t.length,s=lr(e,o);In(n,s)||(i.uniform1iv(this.addr,s),Ln(n,s));for(let r=0;r!==o;++r)e.setTexture2DArray(t[r]||P0,s[r])}function Dm(i){switch(i){case 5126:return pm;case 35664:return mm;case 35665:return gm;case 35666:return xm;case 35674:return _m;case 35675:return vm;case 35676:return Mm;case 5124:case 35670:return ym;case 35667:case 35671:return Sm;case 35668:case 35672:return wm;case 35669:case 35673:return bm;case 5125:return Tm;case 36294:return Em;case 36295:return Am;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Rm;case 35679:case 36299:case 36307:return Pm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Lm}}class Um{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fm(e.type)}}class Fm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dm(e.type)}}class Nm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(t,e[a.id],n)}}}const Yr=/(\w+)(\])?(\[|\.)?/g;function xl(i,t){i.seq.push(t),i.map[t.id]=t}function Om(i,t,e){const n=i.name,o=n.length;for(Yr.lastIndex=0;;){const s=Yr.exec(n),r=Yr.lastIndex;let a=s[1];const l=s[2]==="]",h=s[3];if(l&&(a=a|0),h===void 0||h==="["&&r+2===o){xl(e,h===void 0?new Um(a,i,t):new Fm(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Nm(a),xl(e,u)),e=u}}}class tr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const s=t.getActiveUniform(e,o),r=t.getUniformLocation(e,s.name);Om(s,r,this)}}setValue(t,e,n,o){const s=this.map[e];s!==void 0&&s.setValue(t,n,o)}setOptional(t,e,n){const o=e[n];o!==void 0&&this.setValue(t,n,o)}static upload(t,e,n,o){for(let s=0,r=e.length;s!==r;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,o)}}static seqWithValue(t,e){const n=[];for(let o=0,s=t.length;o!==s;++o){const r=t[o];r.id in e&&n.push(r)}return n}}function _l(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const zm=37297;let Bm=0;function Gm(i,t){const e=i.split(`
`),n=[],o=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=o;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const vl=new Ke;function Hm(i){dn._getMatrix(vl,dn.workingColorSpace,i);const t=`mat3( ${vl.elements.map(e=>e.toFixed(4))} )`;switch(dn.getTransfer(i)){case er:return[t,"LinearTransferOETF"];case mn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ml(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=i.getShaderInfoLog(t).trim();if(n&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+o+`

`+Gm(i.getShaderSource(t),r)}else return o}function km(i,t){const e=Hm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Vm(i,t){let e;switch(t){case od:e="Linear";break;case sd:e="Reinhard";break;case rd:e="Cineon";break;case Jl:e="ACESFilmic";break;case cd:e="AgX";break;case ld:e="Neutral";break;case ad:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ws=new Z;function Wm(){dn.getLuminanceCoefficients(Ws);const i=Ws.x.toFixed(4),t=Ws.y.toFixed(4),e=Ws.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(is).join(`
`)}function Ym(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $m(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let o=0;o<n;o++){const s=i.getActiveAttrib(t,o),r=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function is(i){return i!==""}function yl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qm=/^[ \t]*#include +<([\w\d./]+)>/gm;function $a(i){return i.replace(qm,Jm)}const Zm=new Map;function Jm(i,t){let e=tn[t];if(e===void 0){const n=Zm.get(t);if(n!==void 0)e=tn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $a(e)}const Km=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wl(i){return i.replace(Km,jm)}function jm(i,t,e,n){let o="";for(let s=parseInt(t);s<parseInt(e);s++)o+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function bl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Qm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$l?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ql?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function t1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case No:case Oo:t="ENVMAP_TYPE_CUBE";break;case rr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function e1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Oo:t="ENVMAP_MODE_REFRACTION";break}return t}function n1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zl:t="ENVMAP_BLENDING_MULTIPLY";break;case nd:t="ENVMAP_BLENDING_MIX";break;case id:t="ENVMAP_BLENDING_ADD";break}return t}function i1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function o1(i,t,e,n){const o=i.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=Qm(e),h=t1(e),d=e1(e),u=n1(e),c=i1(e),f=Xm(e),g=Ym(s),x=o.createProgram();let p,m,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(is).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(is).join(`
`),m.length>0&&(m+=`
`)):(p=[bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(is).join(`
`),m=[bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gi?"#define TONE_MAPPING":"",e.toneMapping!==Gi?tn.tonemapping_pars_fragment:"",e.toneMapping!==Gi?Vm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",tn.colorspace_pars_fragment,km("linearToOutputTexel",e.outputColorSpace),Wm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(is).join(`
`)),r=$a(r),r=yl(r,e),r=Sl(r,e),a=$a(a),a=yl(a,e),a=Sl(a,e),r=wl(r),a=wl(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=S+p+r,M=S+m+a,C=_l(o,o.VERTEX_SHADER,y),T=_l(o,o.FRAGMENT_SHADER,M);o.attachShader(x,C),o.attachShader(x,T),e.index0AttributeName!==void 0?o.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(x,0,"position"),o.linkProgram(x);function A(b){if(i.debug.checkShaderErrors){const D=o.getProgramInfoLog(x).trim(),F=o.getShaderInfoLog(C).trim(),U=o.getShaderInfoLog(T).trim();let k=!0,W=!0;if(o.getProgramParameter(x,o.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,x,C,T);else{const O=Ml(o,C,"vertex"),B=Ml(o,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(x,o.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+D+`
`+O+`
`+B)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(F===""||U==="")&&(W=!1);W&&(b.diagnostics={runnable:k,programLog:D,vertexShader:{log:F,prefix:p},fragmentShader:{log:U,prefix:m}})}o.deleteShader(C),o.deleteShader(T),R=new tr(o,x),w=$m(o,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=o.getProgramParameter(x,zm)),_},this.destroy=function(){n.releaseStatesOfProgram(this),o.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=T,this}let s1=0;class r1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,o=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new a1(t),e.set(t,n)),n}}class a1{constructor(t){this.id=s1++,this.code=t,this.usedTimes=0}}function c1(i,t,e,n,o,s,r){const a=new sc,l=new r1,h=new Set,d=[],u=o.logarithmicDepthBuffer,c=o.vertexTextures;let f=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return h.add(w),w===0?"uv":`uv${w}`}function p(w,_,b,D,F){const U=D.fog,k=F.geometry,W=w.isMeshStandardMaterial?D.environment:null,O=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),B=O&&O.mapping===rr?O.image.height:null,X=g[w.type];w.precision!==null&&(f=o.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const et=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ot=et!==void 0?et.length:0;let dt=0;k.morphAttributes.position!==void 0&&(dt=1),k.morphAttributes.normal!==void 0&&(dt=2),k.morphAttributes.color!==void 0&&(dt=3);let K,V,lt,j;if(X){const jt=li[X];K=jt.vertexShader,V=jt.fragmentShader}else K=w.vertexShader,V=w.fragmentShader,l.update(w),lt=l.getVertexShaderID(w),j=l.getFragmentShaderID(w);const ft=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Dt=F.isInstancedMesh===!0,Ct=F.isBatchedMesh===!0,It=!!w.map,xt=!!w.matcap,q=!!O,L=!!w.aoMap,ht=!!w.lightMap,ut=!!w.bumpMap,Tt=!!w.normalMap,Rt=!!w.displacementMap,Gt=!!w.emissiveMap,Bt=!!w.metalnessMap,N=!!w.roughnessMap,P=w.anisotropy>0,it=w.clearcoat>0,gt=w.dispersion>0,bt=w.iridescence>0,mt=w.sheen>0,Jt=w.transmission>0,Nt=P&&!!w.anisotropyMap,$t=it&&!!w.clearcoatMap,ae=it&&!!w.clearcoatNormalMap,Et=it&&!!w.clearcoatRoughnessMap,Wt=bt&&!!w.iridescenceMap,Xt=bt&&!!w.iridescenceThicknessMap,se=mt&&!!w.sheenColorMap,Vt=mt&&!!w.sheenRoughnessMap,pt=!!w.specularMap,Ot=!!w.specularColorMap,Ht=!!w.specularIntensityMap,G=Jt&&!!w.transmissionMap,st=Jt&&!!w.thicknessMap,J=!!w.gradientMap,rt=!!w.alphaMap,nt=w.alphaTest>0,vt=!!w.alphaHash,Pt=!!w.extensions;let ne=Gi;w.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(ne=i.toneMapping);const Kt={shaderID:X,shaderType:w.type,shaderName:w.name,vertexShader:K,fragmentShader:V,defines:w.defines,customVertexShaderID:lt,customFragmentShaderID:j,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ct,batchingColor:Ct&&F._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&F.instanceColor!==null,instancingMorph:Dt&&F.morphTexture!==null,supportsVertexTextures:c,outputColorSpace:ft===null?i.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Go,alphaToCoverage:!!w.alphaToCoverage,map:It,matcap:xt,envMap:q,envMapMode:q&&O.mapping,envMapCubeUVHeight:B,aoMap:L,lightMap:ht,bumpMap:ut,normalMap:Tt,displacementMap:c&&Rt,emissiveMap:Gt,normalMapObjectSpace:Tt&&w.normalMapType===fd,normalMapTangentSpace:Tt&&w.normalMapType===a0,metalnessMap:Bt,roughnessMap:N,anisotropy:P,anisotropyMap:Nt,clearcoat:it,clearcoatMap:$t,clearcoatNormalMap:ae,clearcoatRoughnessMap:Et,dispersion:gt,iridescence:bt,iridescenceMap:Wt,iridescenceThicknessMap:Xt,sheen:mt,sheenColorMap:se,sheenRoughnessMap:Vt,specularMap:pt,specularColorMap:Ot,specularIntensityMap:Ht,transmission:Jt,transmissionMap:G,thicknessMap:st,gradientMap:J,opaque:w.transparent===!1&&w.blending===Lo&&w.alphaToCoverage===!1,alphaMap:rt,alphaTest:nt,alphaHash:vt,combine:w.combine,mapUv:It&&x(w.map.channel),aoMapUv:L&&x(w.aoMap.channel),lightMapUv:ht&&x(w.lightMap.channel),bumpMapUv:ut&&x(w.bumpMap.channel),normalMapUv:Tt&&x(w.normalMap.channel),displacementMapUv:Rt&&x(w.displacementMap.channel),emissiveMapUv:Gt&&x(w.emissiveMap.channel),metalnessMapUv:Bt&&x(w.metalnessMap.channel),roughnessMapUv:N&&x(w.roughnessMap.channel),anisotropyMapUv:Nt&&x(w.anisotropyMap.channel),clearcoatMapUv:$t&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:se&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(w.sheenRoughnessMap.channel),specularMapUv:pt&&x(w.specularMap.channel),specularColorMapUv:Ot&&x(w.specularColorMap.channel),specularIntensityMapUv:Ht&&x(w.specularIntensityMap.channel),transmissionMapUv:G&&x(w.transmissionMap.channel),thicknessMapUv:st&&x(w.thicknessMap.channel),alphaMapUv:rt&&x(w.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Tt||P),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(It||rt),fog:!!U,useFog:w.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Mt,skinning:F.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:dt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:It&&w.map.isVideoTexture===!0&&dn.getTransfer(w.map.colorSpace)===mn,decodeVideoTextureEmissive:Gt&&w.emissiveMap.isVideoTexture===!0&&dn.getTransfer(w.emissiveMap.colorSpace)===mn,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===hn,flipSided:w.side===Wn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Pt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&w.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Kt.vertexUv1s=h.has(1),Kt.vertexUv2s=h.has(2),Kt.vertexUv3s=h.has(3),h.clear(),Kt}function m(w){const _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(const b in w.defines)_.push(b),_.push(w.defines[b]);return w.isRawShaderMaterial===!1&&(S(_,w),y(_,w),_.push(i.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function S(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function y(w,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),w.push(a.mask)}function M(w){const _=g[w.type];let b;if(_){const D=li[_];b=Wd.clone(D.uniforms)}else b=w.uniforms;return b}function C(w,_){let b;for(let D=0,F=d.length;D<F;D++){const U=d[D];if(U.cacheKey===_){b=U,++b.usedTimes;break}}return b===void 0&&(b=new o1(i,_,w,s),d.push(b)),b}function T(w){if(--w.usedTimes===0){const _=d.indexOf(w);d[_]=d[d.length-1],d.pop(),w.destroy()}}function A(w){l.remove(w)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:M,acquireProgram:C,releaseProgram:T,releaseShaderCache:A,programs:d,dispose:R}}function l1(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function o(r,a,l){i.get(r)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:o,dispose:s}}function d1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Tl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function El(){const i=[];let t=0;const e=[],n=[],o=[];function s(){t=0,e.length=0,n.length=0,o.length=0}function r(u,c,f,g,x,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:c,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=c,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function a(u,c,f,g,x,p){const m=r(u,c,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?o.push(m):e.push(m)}function l(u,c,f,g,x,p){const m=r(u,c,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?o.unshift(m):e.unshift(m)}function h(u,c){e.length>1&&e.sort(u||d1),n.length>1&&n.sort(c||Tl),o.length>1&&o.sort(c||Tl)}function d(){for(let u=t,c=i.length;u<c;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:o,init:s,push:a,unshift:l,finish:d,sort:h}}function u1(){let i=new WeakMap;function t(n,o){const s=i.get(n);let r;return s===void 0?(r=new El,i.set(n,[r])):o>=s.length?(r=new El,s.push(r)):r=s[o],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function h1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Z,color:new je};break;case"SpotLight":e={position:new Z,direction:new Z,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new je,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new je,groundColor:new je};break;case"RectAreaLight":e={color:new je,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function f1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let p1=0;function m1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function g1(i){const t=new h1,e=f1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new Z);const o=new Z,s=new fn,r=new fn;function a(h){let d=0,u=0,c=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,S=0,y=0,M=0,C=0,T=0,A=0;h.sort(m1);for(let w=0,_=h.length;w<_;w++){const b=h[w],D=b.color,F=b.intensity,U=b.distance,k=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)d+=D.r*F,u+=D.g*F,c+=D.b*F;else if(b.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(b.sh.coefficients[W],F);A++}else if(b.isDirectionalLight){const W=t.get(b);if(W.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const O=b.shadow,B=e.get(b);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=b.shadow.matrix,S++}n.directional[f]=W,f++}else if(b.isSpotLight){const W=t.get(b);W.position.setFromMatrixPosition(b.matrixWorld),W.color.copy(D).multiplyScalar(F),W.distance=U,W.coneCos=Math.cos(b.angle),W.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),W.decay=b.decay,n.spot[x]=W;const O=b.shadow;if(b.map&&(n.spotLightMap[C]=b.map,C++,O.updateMatrices(b),b.castShadow&&T++),n.spotLightMatrix[x]=O.matrix,b.castShadow){const B=e.get(b);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=k,M++}x++}else if(b.isRectAreaLight){const W=t.get(b);W.color.copy(D).multiplyScalar(F),W.halfWidth.set(b.width*.5,0,0),W.halfHeight.set(0,b.height*.5,0),n.rectArea[p]=W,p++}else if(b.isPointLight){const W=t.get(b);if(W.color.copy(b.color).multiplyScalar(b.intensity),W.distance=b.distance,W.decay=b.decay,b.castShadow){const O=b.shadow,B=e.get(b);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,B.shadowCameraNear=O.camera.near,B.shadowCameraFar=O.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=b.shadow.matrix,y++}n.point[g]=W,g++}else if(b.isHemisphereLight){const W=t.get(b);W.skyColor.copy(b.color).multiplyScalar(F),W.groundColor.copy(b.groundColor).multiplyScalar(F),n.hemi[m]=W,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=c;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==S||R.numPointShadows!==y||R.numSpotShadows!==M||R.numSpotMaps!==C||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=S,R.numPointShadows=y,R.numSpotShadows=M,R.numSpotMaps=C,R.numLightProbes=A,n.version=p1++)}function l(h,d){let u=0,c=0,f=0,g=0,x=0;const p=d.matrixWorldInverse;for(let m=0,S=h.length;m<S;m++){const y=h[m];if(y.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),o.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(o),M.direction.transformDirection(p),u++}else if(y.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(y.matrixWorld),o.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(o),M.direction.transformDirection(p),f++}else if(y.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),r.identity(),s.copy(y.matrixWorld),s.premultiply(p),r.extractRotation(s),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){const M=n.point[c];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),c++}else if(y.isHemisphereLight){const M=n.hemi[x];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function Al(i){const t=new g1(i),e=[],n=[];function o(d){h.camera=d,e.length=0,n.length=0}function s(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:h,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function x1(i){let t=new WeakMap;function e(o,s=0){const r=t.get(o);let a;return r===void 0?(a=new Al(i),t.set(o,[a])):s>=r.length?(a=new Al(i),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const _1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v1=`uniform sampler2D shadow_pass;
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
}`;function M1(i,t,e){let n=new cc;const o=new le,s=new le,r=new gn,a=new Ou({depthPacking:hd}),l=new zu,h={},d=e.maxTextureSize,u={[Vi]:Wn,[Wn]:Vi,[hn]:hn},c=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:_1,fragmentShader:v1}),f=c.clone();f.defines.HORIZONTAL_PASS=1;const g=new nn;g.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new z(g,c),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let m=this.type;this.render=function(T,A,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const w=i.getRenderTarget(),_=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Bi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const F=m!==wi&&this.type===wi,U=m===wi&&this.type!==wi;for(let k=0,W=T.length;k<W;k++){const O=T[k],B=O.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;o.copy(B.mapSize);const X=B.getFrameExtents();if(o.multiply(X),s.copy(B.mapSize),(o.x>d||o.y>d)&&(o.x>d&&(s.x=Math.floor(d/X.x),o.x=s.x*X.x,B.mapSize.x=s.x),o.y>d&&(s.y=Math.floor(d/X.y),o.y=s.y*X.y,B.mapSize.y=s.y)),B.map===null||F===!0||U===!0){const ot=this.type!==wi?{minFilter:jn,magFilter:jn}:{};B.map!==null&&B.map.dispose(),B.map=new co(o.x,o.y,ot),B.map.texture.name=O.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const et=B.getViewportCount();for(let ot=0;ot<et;ot++){const dt=B.getViewport(ot);r.set(s.x*dt.x,s.y*dt.y,s.x*dt.z,s.y*dt.w),D.viewport(r),B.updateMatrices(O,ot),n=B.getFrustum(),M(A,R,B.camera,O,this.type)}B.isPointLightShadow!==!0&&this.type===wi&&S(B,R),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(w,_,b)};function S(T,A){const R=t.update(x);c.defines.VSM_SAMPLES!==T.blurSamples&&(c.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,c.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new co(o.x,o.y)),c.uniforms.shadow_pass.value=T.map.texture,c.uniforms.resolution.value=T.mapSize,c.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,R,c,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,R,f,x,null)}function y(T,A,R,w){let _=null;const b=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(b!==void 0)_=b;else if(_=R.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const D=_.uuid,F=A.uuid;let U=h[D];U===void 0&&(U={},h[D]=U);let k=U[F];k===void 0&&(k=_.clone(),U[F]=k,A.addEventListener("dispose",C)),_=k}if(_.visible=A.visible,_.wireframe=A.wireframe,w===wi?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:u[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const D=i.properties.get(_);D.light=R}return _}function M(T,A,R,w,_){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===wi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const F=t.update(T),U=T.material;if(Array.isArray(U)){const k=F.groups;for(let W=0,O=k.length;W<O;W++){const B=k[W],X=U[B.materialIndex];if(X&&X.visible){const et=y(T,X,w,_);T.onBeforeShadow(i,T,A,R,F,et,B),i.renderBufferDirect(R,null,F,et,T,B),T.onAfterShadow(i,T,A,R,F,et,B)}}}else if(U.visible){const k=y(T,U,w,_);T.onBeforeShadow(i,T,A,R,F,k,null),i.renderBufferDirect(R,null,F,k,T,null),T.onAfterShadow(i,T,A,R,F,k,null)}}const D=T.children;for(let F=0,U=D.length;F<U;F++)M(D[F],A,R,w,_)}function C(T){T.target.removeEventListener("dispose",C);for(const R in h){const w=h[R],_=T.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}const y1={[ra]:aa,[ca]:ua,[la]:ha,[Fo]:da,[aa]:ra,[ua]:ca,[ha]:la,[da]:Fo};function S1(i,t){function e(){let G=!1;const st=new gn;let J=null;const rt=new gn(0,0,0,0);return{setMask:function(nt){J!==nt&&!G&&(i.colorMask(nt,nt,nt,nt),J=nt)},setLocked:function(nt){G=nt},setClear:function(nt,vt,Pt,ne,Kt){Kt===!0&&(nt*=ne,vt*=ne,Pt*=ne),st.set(nt,vt,Pt,ne),rt.equals(st)===!1&&(i.clearColor(nt,vt,Pt,ne),rt.copy(st))},reset:function(){G=!1,J=null,rt.set(-1,0,0,0)}}}function n(){let G=!1,st=!1,J=null,rt=null,nt=null;return{setReversed:function(vt){if(st!==vt){const Pt=t.get("EXT_clip_control");st?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT);const ne=nt;nt=null,this.setClear(ne)}st=vt},getReversed:function(){return st},setTest:function(vt){vt?ft(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(vt){J!==vt&&!G&&(i.depthMask(vt),J=vt)},setFunc:function(vt){if(st&&(vt=y1[vt]),rt!==vt){switch(vt){case ra:i.depthFunc(i.NEVER);break;case aa:i.depthFunc(i.ALWAYS);break;case ca:i.depthFunc(i.LESS);break;case Fo:i.depthFunc(i.LEQUAL);break;case la:i.depthFunc(i.EQUAL);break;case da:i.depthFunc(i.GEQUAL);break;case ua:i.depthFunc(i.GREATER);break;case ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=vt}},setLocked:function(vt){G=vt},setClear:function(vt){nt!==vt&&(st&&(vt=1-vt),i.clearDepth(vt),nt=vt)},reset:function(){G=!1,J=null,rt=null,nt=null,st=!1}}}function o(){let G=!1,st=null,J=null,rt=null,nt=null,vt=null,Pt=null,ne=null,Kt=null;return{setTest:function(jt){G||(jt?ft(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(jt){st!==jt&&!G&&(i.stencilMask(jt),st=jt)},setFunc:function(jt,_e,Qt){(J!==jt||rt!==_e||nt!==Qt)&&(i.stencilFunc(jt,_e,Qt),J=jt,rt=_e,nt=Qt)},setOp:function(jt,_e,Qt){(vt!==jt||Pt!==_e||ne!==Qt)&&(i.stencilOp(jt,_e,Qt),vt=jt,Pt=_e,ne=Qt)},setLocked:function(jt){G=jt},setClear:function(jt){Kt!==jt&&(i.clearStencil(jt),Kt=jt)},reset:function(){G=!1,st=null,J=null,rt=null,nt=null,vt=null,Pt=null,ne=null,Kt=null}}}const s=new e,r=new n,a=new o,l=new WeakMap,h=new WeakMap;let d={},u={},c=new WeakMap,f=[],g=null,x=!1,p=null,m=null,S=null,y=null,M=null,C=null,T=null,A=new je(0,0,0),R=0,w=!1,_=null,b=null,D=null,F=null,U=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,O=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(B)[1]),W=O>=1):B.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),W=O>=2);let X=null,et={};const ot=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),K=new gn().fromArray(ot),V=new gn().fromArray(dt);function lt(G,st,J,rt){const nt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(G,vt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<J;Pt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D(st+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return vt}const j={};j[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ft(i.DEPTH_TEST),r.setFunc(Fo),ut(!1),Tt(gc),ft(i.CULL_FACE),L(Bi);function ft(G){d[G]!==!0&&(i.enable(G),d[G]=!0)}function Mt(G){d[G]!==!1&&(i.disable(G),d[G]=!1)}function Dt(G,st){return u[G]!==st?(i.bindFramebuffer(G,st),u[G]=st,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=st),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=st),!0):!1}function Ct(G,st){let J=f,rt=!1;if(G){J=c.get(st),J===void 0&&(J=[],c.set(st,J));const nt=G.textures;if(J.length!==nt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Pt=nt.length;vt<Pt;vt++)J[vt]=i.COLOR_ATTACHMENT0+vt;J.length=nt.length,rt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,rt=!0);rt&&i.drawBuffers(J)}function It(G){return g!==G?(i.useProgram(G),g=G,!0):!1}const xt={[no]:i.FUNC_ADD,[B0]:i.FUNC_SUBTRACT,[G0]:i.FUNC_REVERSE_SUBTRACT};xt[H0]=i.MIN,xt[k0]=i.MAX;const q={[V0]:i.ZERO,[W0]:i.ONE,[X0]:i.SRC_COLOR,[oa]:i.SRC_ALPHA,[K0]:i.SRC_ALPHA_SATURATE,[Z0]:i.DST_COLOR,[$0]:i.DST_ALPHA,[Y0]:i.ONE_MINUS_SRC_COLOR,[sa]:i.ONE_MINUS_SRC_ALPHA,[J0]:i.ONE_MINUS_DST_COLOR,[q0]:i.ONE_MINUS_DST_ALPHA,[j0]:i.CONSTANT_COLOR,[Q0]:i.ONE_MINUS_CONSTANT_COLOR,[td]:i.CONSTANT_ALPHA,[ed]:i.ONE_MINUS_CONSTANT_ALPHA};function L(G,st,J,rt,nt,vt,Pt,ne,Kt,jt){if(G===Bi){x===!0&&(Mt(i.BLEND),x=!1);return}if(x===!1&&(ft(i.BLEND),x=!0),G!==z0){if(G!==p||jt!==w){if((m!==no||M!==no)&&(i.blendEquation(i.FUNC_ADD),m=no,M=no),jt)switch(G){case Lo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xc:i.blendFunc(i.ONE,i.ONE);break;case _c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}S=null,y=null,C=null,T=null,A.set(0,0,0),R=0,p=G,w=jt}return}nt=nt||st,vt=vt||J,Pt=Pt||rt,(st!==m||nt!==M)&&(i.blendEquationSeparate(xt[st],xt[nt]),m=st,M=nt),(J!==S||rt!==y||vt!==C||Pt!==T)&&(i.blendFuncSeparate(q[J],q[rt],q[vt],q[Pt]),S=J,y=rt,C=vt,T=Pt),(ne.equals(A)===!1||Kt!==R)&&(i.blendColor(ne.r,ne.g,ne.b,Kt),A.copy(ne),R=Kt),p=G,w=!1}function ht(G,st){G.side===hn?Mt(i.CULL_FACE):ft(i.CULL_FACE);let J=G.side===Wn;st&&(J=!J),ut(J),G.blending===Lo&&G.transparent===!1?L(Bi):L(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),r.setFunc(G.depthFunc),r.setTest(G.depthTest),r.setMask(G.depthWrite),s.setMask(G.colorWrite);const rt=G.stencilWrite;a.setTest(rt),rt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Gt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(G){_!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),_=G)}function Tt(G){G!==N0?(ft(i.CULL_FACE),G!==b&&(G===gc?i.cullFace(i.BACK):G===O0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),b=G}function Rt(G){G!==D&&(W&&i.lineWidth(G),D=G)}function Gt(G,st,J){G?(ft(i.POLYGON_OFFSET_FILL),(F!==st||U!==J)&&(i.polygonOffset(st,J),F=st,U=J)):Mt(i.POLYGON_OFFSET_FILL)}function Bt(G){G?ft(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function N(G){G===void 0&&(G=i.TEXTURE0+k-1),X!==G&&(i.activeTexture(G),X=G)}function P(G,st,J){J===void 0&&(X===null?J=i.TEXTURE0+k-1:J=X);let rt=et[J];rt===void 0&&(rt={type:void 0,texture:void 0},et[J]=rt),(rt.type!==G||rt.texture!==st)&&(X!==J&&(i.activeTexture(J),X=J),i.bindTexture(G,st||j[G]),rt.type=G,rt.texture=st)}function it(){const G=et[X];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function bt(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function mt(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Jt(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ae(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Et(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Wt(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Xt(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function se(G){K.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),K.copy(G))}function Vt(G){V.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),V.copy(G))}function pt(G,st){let J=h.get(st);J===void 0&&(J=new WeakMap,h.set(st,J));let rt=J.get(G);rt===void 0&&(rt=i.getUniformBlockIndex(st,G.name),J.set(G,rt))}function Ot(G,st){const rt=h.get(st).get(G);l.get(st)!==rt&&(i.uniformBlockBinding(st,rt,G.__bindingPointIndex),l.set(st,rt))}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},X=null,et={},u={},c=new WeakMap,f=[],g=null,x=!1,p=null,m=null,S=null,y=null,M=null,C=null,T=null,A=new je(0,0,0),R=0,w=!1,_=null,b=null,D=null,F=null,U=null,K.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:ft,disable:Mt,bindFramebuffer:Dt,drawBuffers:Ct,useProgram:It,setBlending:L,setMaterial:ht,setFlipSided:ut,setCullFace:Tt,setLineWidth:Rt,setPolygonOffset:Gt,setScissorTest:Bt,activeTexture:N,bindTexture:P,unbindTexture:it,compressedTexImage2D:gt,compressedTexImage3D:bt,texImage2D:Wt,texImage3D:Xt,updateUBOMapping:pt,uniformBlockBinding:Ot,texStorage2D:ae,texStorage3D:Et,texSubImage2D:mt,texSubImage3D:Jt,compressedTexSubImage2D:Nt,compressedTexSubImage3D:$t,scissor:se,viewport:Vt,reset:Ht}}function w1(i,t,e,n,o,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new le,d=new WeakMap;let u;const c=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,P){return f?new OffscreenCanvas(N,P):as("canvas")}function x(N,P,it){let gt=1;const bt=Bt(N);if((bt.width>it||bt.height>it)&&(gt=it/Math.max(bt.width,bt.height)),gt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const mt=Math.floor(gt*bt.width),Jt=Math.floor(gt*bt.height);u===void 0&&(u=g(mt,Jt));const Nt=P?g(mt,Jt):u;return Nt.width=mt,Nt.height=Jt,Nt.getContext("2d").drawImage(N,0,0,mt,Jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+mt+"x"+Jt+")."),Nt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),N;return N}function p(N){return N.generateMipmaps}function m(N){i.generateMipmap(N)}function S(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(N,P,it,gt,bt=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let mt=P;if(P===i.RED&&(it===i.FLOAT&&(mt=i.R32F),it===i.HALF_FLOAT&&(mt=i.R16F),it===i.UNSIGNED_BYTE&&(mt=i.R8)),P===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&(mt=i.R8UI),it===i.UNSIGNED_SHORT&&(mt=i.R16UI),it===i.UNSIGNED_INT&&(mt=i.R32UI),it===i.BYTE&&(mt=i.R8I),it===i.SHORT&&(mt=i.R16I),it===i.INT&&(mt=i.R32I)),P===i.RG&&(it===i.FLOAT&&(mt=i.RG32F),it===i.HALF_FLOAT&&(mt=i.RG16F),it===i.UNSIGNED_BYTE&&(mt=i.RG8)),P===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&(mt=i.RG8UI),it===i.UNSIGNED_SHORT&&(mt=i.RG16UI),it===i.UNSIGNED_INT&&(mt=i.RG32UI),it===i.BYTE&&(mt=i.RG8I),it===i.SHORT&&(mt=i.RG16I),it===i.INT&&(mt=i.RG32I)),P===i.RGB_INTEGER&&(it===i.UNSIGNED_BYTE&&(mt=i.RGB8UI),it===i.UNSIGNED_SHORT&&(mt=i.RGB16UI),it===i.UNSIGNED_INT&&(mt=i.RGB32UI),it===i.BYTE&&(mt=i.RGB8I),it===i.SHORT&&(mt=i.RGB16I),it===i.INT&&(mt=i.RGB32I)),P===i.RGBA_INTEGER&&(it===i.UNSIGNED_BYTE&&(mt=i.RGBA8UI),it===i.UNSIGNED_SHORT&&(mt=i.RGBA16UI),it===i.UNSIGNED_INT&&(mt=i.RGBA32UI),it===i.BYTE&&(mt=i.RGBA8I),it===i.SHORT&&(mt=i.RGBA16I),it===i.INT&&(mt=i.RGBA32I)),P===i.RGB&&it===i.UNSIGNED_INT_5_9_9_9_REV&&(mt=i.RGB9_E5),P===i.RGBA){const Jt=bt?er:dn.getTransfer(gt);it===i.FLOAT&&(mt=i.RGBA32F),it===i.HALF_FLOAT&&(mt=i.RGBA16F),it===i.UNSIGNED_BYTE&&(mt=Jt===mn?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT_4_4_4_4&&(mt=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&(mt=i.RGB5_A1)}return(mt===i.R16F||mt===i.R32F||mt===i.RG16F||mt===i.RG32F||mt===i.RGBA16F||mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function M(N,P){let it;return N?P===null||P===ao||P===zo?it=i.DEPTH24_STENCIL8:P===ui?it=i.DEPTH32F_STENCIL8:P===rs&&(it=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ao||P===zo?it=i.DEPTH_COMPONENT24:P===ui?it=i.DEPTH_COMPONENT32F:P===rs&&(it=i.DEPTH_COMPONENT16),it}function C(N,P){return p(N)===!0||N.isFramebufferTexture&&N.minFilter!==jn&&N.minFilter!==di?Math.log2(Math.max(P.width,P.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?P.mipmaps.length:1}function T(N){const P=N.target;P.removeEventListener("dispose",T),R(P),P.isVideoTexture&&d.delete(P)}function A(N){const P=N.target;P.removeEventListener("dispose",A),_(P)}function R(N){const P=n.get(N);if(P.__webglInit===void 0)return;const it=N.source,gt=c.get(it);if(gt){const bt=gt[P.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&w(N),Object.keys(gt).length===0&&c.delete(it)}n.remove(N)}function w(N){const P=n.get(N);i.deleteTexture(P.__webglTexture);const it=N.source,gt=c.get(it);delete gt[P.__cacheKey],r.memory.textures--}function _(N){const P=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(P.__webglFramebuffer[gt]))for(let bt=0;bt<P.__webglFramebuffer[gt].length;bt++)i.deleteFramebuffer(P.__webglFramebuffer[gt][bt]);else i.deleteFramebuffer(P.__webglFramebuffer[gt]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[gt])}else{if(Array.isArray(P.__webglFramebuffer))for(let gt=0;gt<P.__webglFramebuffer.length;gt++)i.deleteFramebuffer(P.__webglFramebuffer[gt]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let gt=0;gt<P.__webglColorRenderbuffer.length;gt++)P.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[gt]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const it=N.textures;for(let gt=0,bt=it.length;gt<bt;gt++){const mt=n.get(it[gt]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),r.memory.textures--),n.remove(it[gt])}n.remove(N)}let b=0;function D(){b=0}function F(){const N=b;return N>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+o.maxTextures),b+=1,N}function U(N){const P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()}function k(N,P){const it=n.get(N);if(N.isVideoTexture&&Rt(N),N.isRenderTargetTexture===!1&&N.version>0&&it.__version!==N.version){const gt=N.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(it,N,P);return}}e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+P)}function W(N,P){const it=n.get(N);if(N.version>0&&it.__version!==N.version){V(it,N,P);return}e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+P)}function O(N,P){const it=n.get(N);if(N.version>0&&it.__version!==N.version){V(it,N,P);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+P)}function B(N,P){const it=n.get(N);if(N.version>0&&it.__version!==N.version){lt(it,N,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+P)}const X={[Ei]:i.REPEAT,[so]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},et={[jn]:i.NEAREST,[dd]:i.NEAREST_MIPMAP_NEAREST,[ms]:i.NEAREST_MIPMAP_LINEAR,[di]:i.LINEAR,[ur]:i.LINEAR_MIPMAP_NEAREST,[ro]:i.LINEAR_MIPMAP_LINEAR},ot={[pd]:i.NEVER,[Md]:i.ALWAYS,[md]:i.LESS,[c0]:i.LEQUAL,[gd]:i.EQUAL,[vd]:i.GEQUAL,[xd]:i.GREATER,[_d]:i.NOTEQUAL};function dt(N,P){if(P.type===ui&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===di||P.magFilter===ur||P.magFilter===ms||P.magFilter===ro||P.minFilter===di||P.minFilter===ur||P.minFilter===ms||P.minFilter===ro)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,X[P.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,X[P.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,X[P.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,et[P.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,et[P.minFilter]),P.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,ot[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===jn||P.minFilter!==ms&&P.minFilter!==ro||P.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,o.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function K(N,P){let it=!1;N.__webglInit===void 0&&(N.__webglInit=!0,P.addEventListener("dispose",T));const gt=P.source;let bt=c.get(gt);bt===void 0&&(bt={},c.set(gt,bt));const mt=U(P);if(mt!==N.__cacheKey){bt[mt]===void 0&&(bt[mt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,it=!0),bt[mt].usedTimes++;const Jt=bt[N.__cacheKey];Jt!==void 0&&(bt[N.__cacheKey].usedTimes--,Jt.usedTimes===0&&w(P)),N.__cacheKey=mt,N.__webglTexture=bt[mt].texture}return it}function V(N,P,it){let gt=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(gt=i.TEXTURE_3D);const bt=K(N,P),mt=P.source;e.bindTexture(gt,N.__webglTexture,i.TEXTURE0+it);const Jt=n.get(mt);if(mt.version!==Jt.__version||bt===!0){e.activeTexture(i.TEXTURE0+it);const Nt=dn.getPrimaries(dn.workingColorSpace),$t=P.colorSpace===Oi?null:dn.getPrimaries(P.colorSpace),ae=P.colorSpace===Oi||Nt===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Et=x(P.image,!1,o.maxTextureSize);Et=Gt(P,Et);const Wt=s.convert(P.format,P.colorSpace),Xt=s.convert(P.type);let se=y(P.internalFormat,Wt,Xt,P.colorSpace,P.isVideoTexture);dt(gt,P);let Vt;const pt=P.mipmaps,Ot=P.isVideoTexture!==!0,Ht=Jt.__version===void 0||bt===!0,G=mt.dataReady,st=C(P,Et);if(P.isDepthTexture)se=M(P.format===Bo,P.type),Ht&&(Ot?e.texStorage2D(i.TEXTURE_2D,1,se,Et.width,Et.height):e.texImage2D(i.TEXTURE_2D,0,se,Et.width,Et.height,0,Wt,Xt,null));else if(P.isDataTexture)if(pt.length>0){Ot&&Ht&&e.texStorage2D(i.TEXTURE_2D,st,se,pt[0].width,pt[0].height);for(let J=0,rt=pt.length;J<rt;J++)Vt=pt[J],Ot?G&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Vt.width,Vt.height,Wt,Xt,Vt.data):e.texImage2D(i.TEXTURE_2D,J,se,Vt.width,Vt.height,0,Wt,Xt,Vt.data);P.generateMipmaps=!1}else Ot?(Ht&&e.texStorage2D(i.TEXTURE_2D,st,se,Et.width,Et.height),G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et.width,Et.height,Wt,Xt,Et.data)):e.texImage2D(i.TEXTURE_2D,0,se,Et.width,Et.height,0,Wt,Xt,Et.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Ot&&Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,st,se,pt[0].width,pt[0].height,Et.depth);for(let J=0,rt=pt.length;J<rt;J++)if(Vt=pt[J],P.format!==ai)if(Wt!==null)if(Ot){if(G)if(P.layerUpdates.size>0){const nt=il(Vt.width,Vt.height,P.format,P.type);for(const vt of P.layerUpdates){const Pt=Vt.data.subarray(vt*nt/Vt.data.BYTES_PER_ELEMENT,(vt+1)*nt/Vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,vt,Vt.width,Vt.height,1,Wt,Pt)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Vt.width,Vt.height,Et.depth,Wt,Vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,se,Vt.width,Vt.height,Et.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?G&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Vt.width,Vt.height,Et.depth,Wt,Xt,Vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,se,Vt.width,Vt.height,Et.depth,0,Wt,Xt,Vt.data)}else{Ot&&Ht&&e.texStorage2D(i.TEXTURE_2D,st,se,pt[0].width,pt[0].height);for(let J=0,rt=pt.length;J<rt;J++)Vt=pt[J],P.format!==ai?Wt!==null?Ot?G&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Vt.width,Vt.height,Wt,Vt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,se,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?G&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Vt.width,Vt.height,Wt,Xt,Vt.data):e.texImage2D(i.TEXTURE_2D,J,se,Vt.width,Vt.height,0,Wt,Xt,Vt.data)}else if(P.isDataArrayTexture)if(Ot){if(Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,st,se,Et.width,Et.height,Et.depth),G)if(P.layerUpdates.size>0){const J=il(Et.width,Et.height,P.format,P.type);for(const rt of P.layerUpdates){const nt=Et.data.subarray(rt*J/Et.data.BYTES_PER_ELEMENT,(rt+1)*J/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,Et.width,Et.height,1,Wt,Xt,nt)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Wt,Xt,Et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,se,Et.width,Et.height,Et.depth,0,Wt,Xt,Et.data);else if(P.isData3DTexture)Ot?(Ht&&e.texStorage3D(i.TEXTURE_3D,st,se,Et.width,Et.height,Et.depth),G&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Wt,Xt,Et.data)):e.texImage3D(i.TEXTURE_3D,0,se,Et.width,Et.height,Et.depth,0,Wt,Xt,Et.data);else if(P.isFramebufferTexture){if(Ht)if(Ot)e.texStorage2D(i.TEXTURE_2D,st,se,Et.width,Et.height);else{let J=Et.width,rt=Et.height;for(let nt=0;nt<st;nt++)e.texImage2D(i.TEXTURE_2D,nt,se,J,rt,0,Wt,Xt,null),J>>=1,rt>>=1}}else if(pt.length>0){if(Ot&&Ht){const J=Bt(pt[0]);e.texStorage2D(i.TEXTURE_2D,st,se,J.width,J.height)}for(let J=0,rt=pt.length;J<rt;J++)Vt=pt[J],Ot?G&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Wt,Xt,Vt):e.texImage2D(i.TEXTURE_2D,J,se,Wt,Xt,Vt);P.generateMipmaps=!1}else if(Ot){if(Ht){const J=Bt(Et);e.texStorage2D(i.TEXTURE_2D,st,se,J.width,J.height)}G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Wt,Xt,Et)}else e.texImage2D(i.TEXTURE_2D,0,se,Wt,Xt,Et);p(P)&&m(gt),Jt.__version=mt.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function lt(N,P,it){if(P.image.length!==6)return;const gt=K(N,P),bt=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+it);const mt=n.get(bt);if(bt.version!==mt.__version||gt===!0){e.activeTexture(i.TEXTURE0+it);const Jt=dn.getPrimaries(dn.workingColorSpace),Nt=P.colorSpace===Oi?null:dn.getPrimaries(P.colorSpace),$t=P.colorSpace===Oi||Jt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);const ae=P.isCompressedTexture||P.image[0].isCompressedTexture,Et=P.image[0]&&P.image[0].isDataTexture,Wt=[];for(let rt=0;rt<6;rt++)!ae&&!Et?Wt[rt]=x(P.image[rt],!0,o.maxCubemapSize):Wt[rt]=Et?P.image[rt].image:P.image[rt],Wt[rt]=Gt(P,Wt[rt]);const Xt=Wt[0],se=s.convert(P.format,P.colorSpace),Vt=s.convert(P.type),pt=y(P.internalFormat,se,Vt,P.colorSpace),Ot=P.isVideoTexture!==!0,Ht=mt.__version===void 0||gt===!0,G=bt.dataReady;let st=C(P,Xt);dt(i.TEXTURE_CUBE_MAP,P);let J;if(ae){Ot&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,st,pt,Xt.width,Xt.height);for(let rt=0;rt<6;rt++){J=Wt[rt].mipmaps;for(let nt=0;nt<J.length;nt++){const vt=J[nt];P.format!==ai?se!==null?Ot?G&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,nt,0,0,vt.width,vt.height,se,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,nt,pt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,nt,0,0,vt.width,vt.height,se,Vt,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,nt,pt,vt.width,vt.height,0,se,Vt,vt.data)}}}else{if(J=P.mipmaps,Ot&&Ht){J.length>0&&st++;const rt=Bt(Wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,st,pt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(Et){Ot?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Wt[rt].width,Wt[rt].height,se,Vt,Wt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,pt,Wt[rt].width,Wt[rt].height,0,se,Vt,Wt[rt].data);for(let nt=0;nt<J.length;nt++){const Pt=J[nt].image[rt].image;Ot?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,nt+1,0,0,Pt.width,Pt.height,se,Vt,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,nt+1,pt,Pt.width,Pt.height,0,se,Vt,Pt.data)}}else{Ot?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,se,Vt,Wt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,pt,se,Vt,Wt[rt]);for(let nt=0;nt<J.length;nt++){const vt=J[nt];Ot?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,nt+1,0,0,se,Vt,vt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,nt+1,pt,se,Vt,vt.image[rt])}}}p(P)&&m(i.TEXTURE_CUBE_MAP),mt.__version=bt.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function j(N,P,it,gt,bt,mt){const Jt=s.convert(it.format,it.colorSpace),Nt=s.convert(it.type),$t=y(it.internalFormat,Jt,Nt,it.colorSpace),ae=n.get(P),Et=n.get(it);if(Et.__renderTarget=P,!ae.__hasExternalTextures){const Wt=Math.max(1,P.width>>mt),Xt=Math.max(1,P.height>>mt);bt===i.TEXTURE_3D||bt===i.TEXTURE_2D_ARRAY?e.texImage3D(bt,mt,$t,Wt,Xt,P.depth,0,Jt,Nt,null):e.texImage2D(bt,mt,$t,Wt,Xt,0,Jt,Nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Tt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,bt,Et.__webglTexture,0,ut(P)):(bt===i.TEXTURE_2D||bt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,bt,Et.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(N,P,it){if(i.bindRenderbuffer(i.RENDERBUFFER,N),P.depthBuffer){const gt=P.depthTexture,bt=gt&&gt.isDepthTexture?gt.type:null,mt=M(P.stencilBuffer,bt),Jt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=ut(P);Tt(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt,mt,P.width,P.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,mt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,mt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Jt,i.RENDERBUFFER,N)}else{const gt=P.textures;for(let bt=0;bt<gt.length;bt++){const mt=gt[bt],Jt=s.convert(mt.format,mt.colorSpace),Nt=s.convert(mt.type),$t=y(mt.internalFormat,Jt,Nt,mt.colorSpace),ae=ut(P);it&&Tt(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,$t,P.width,P.height):Tt(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,$t,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,$t,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(N,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=n.get(P.depthTexture);gt.__renderTarget=P,(!gt.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),k(P.depthTexture,0);const bt=gt.__webglTexture,mt=ut(P);if(P.depthTexture.format===Do)Tt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,bt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,bt,0);else if(P.depthTexture.format===Bo)Tt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,bt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,bt,0);else throw new Error("Unknown depthTexture format")}function Dt(N){const P=n.get(N),it=N.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==N.depthTexture){const gt=N.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),gt){const bt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,gt.removeEventListener("dispose",bt)};gt.addEventListener("dispose",bt),P.__depthDisposeCallback=bt}P.__boundDepthTexture=gt}if(N.depthTexture&&!P.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");Mt(P.__webglFramebuffer,N)}else if(it){P.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[gt]),P.__webglDepthbuffer[gt]===void 0)P.__webglDepthbuffer[gt]=i.createRenderbuffer(),ft(P.__webglDepthbuffer[gt],N,!1);else{const bt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=P.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,mt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),ft(P.__webglDepthbuffer,N,!1);else{const gt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(N,P,it){const gt=n.get(N);P!==void 0&&j(gt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&Dt(N)}function It(N){const P=N.texture,it=n.get(N),gt=n.get(P);N.addEventListener("dispose",A);const bt=N.textures,mt=N.isWebGLCubeRenderTarget===!0,Jt=bt.length>1;if(Jt||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=P.version,r.memory.textures++),mt){it.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(P.mipmaps&&P.mipmaps.length>0){it.__webglFramebuffer[Nt]=[];for(let $t=0;$t<P.mipmaps.length;$t++)it.__webglFramebuffer[Nt][$t]=i.createFramebuffer()}else it.__webglFramebuffer[Nt]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){it.__webglFramebuffer=[];for(let Nt=0;Nt<P.mipmaps.length;Nt++)it.__webglFramebuffer[Nt]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if(Jt)for(let Nt=0,$t=bt.length;Nt<$t;Nt++){const ae=n.get(bt[Nt]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),r.memory.textures++)}if(N.samples>0&&Tt(N)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Nt=0;Nt<bt.length;Nt++){const $t=bt[Nt];it.__webglColorRenderbuffer[Nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[Nt]);const ae=s.convert($t.format,$t.colorSpace),Et=s.convert($t.type),Wt=y($t.internalFormat,ae,Et,$t.colorSpace,N.isXRRenderTarget===!0),Xt=ut(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Wt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,it.__webglColorRenderbuffer[Nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(it.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),dt(i.TEXTURE_CUBE_MAP,P);for(let Nt=0;Nt<6;Nt++)if(P.mipmaps&&P.mipmaps.length>0)for(let $t=0;$t<P.mipmaps.length;$t++)j(it.__webglFramebuffer[Nt][$t],N,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,$t);else j(it.__webglFramebuffer[Nt],N,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);p(P)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Jt){for(let Nt=0,$t=bt.length;Nt<$t;Nt++){const ae=bt[Nt],Et=n.get(ae);e.bindTexture(i.TEXTURE_2D,Et.__webglTexture),dt(i.TEXTURE_2D,ae),j(it.__webglFramebuffer,N,ae,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,0),p(ae)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Nt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Nt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Nt,gt.__webglTexture),dt(Nt,P),P.mipmaps&&P.mipmaps.length>0)for(let $t=0;$t<P.mipmaps.length;$t++)j(it.__webglFramebuffer[$t],N,P,i.COLOR_ATTACHMENT0,Nt,$t);else j(it.__webglFramebuffer,N,P,i.COLOR_ATTACHMENT0,Nt,0);p(P)&&m(Nt),e.unbindTexture()}N.depthBuffer&&Dt(N)}function xt(N){const P=N.textures;for(let it=0,gt=P.length;it<gt;it++){const bt=P[it];if(p(bt)){const mt=S(N),Jt=n.get(bt).__webglTexture;e.bindTexture(mt,Jt),m(mt),e.unbindTexture()}}}const q=[],L=[];function ht(N){if(N.samples>0){if(Tt(N)===!1){const P=N.textures,it=N.width,gt=N.height;let bt=i.COLOR_BUFFER_BIT;const mt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Jt=n.get(N),Nt=P.length>1;if(Nt)for(let $t=0;$t<P.length;$t++)e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let $t=0;$t<P.length;$t++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(bt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(bt|=i.STENCIL_BUFFER_BIT)),Nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Jt.__webglColorRenderbuffer[$t]);const ae=n.get(P[$t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,it,gt,0,0,it,gt,bt,i.NEAREST),l===!0&&(q.length=0,L.length=0,q.push(i.COLOR_ATTACHMENT0+$t),N.depthBuffer&&N.resolveDepthBuffer===!1&&(q.push(mt),L.push(mt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Nt)for(let $t=0;$t<P.length;$t++){e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.RENDERBUFFER,Jt.__webglColorRenderbuffer[$t]);const ae=n.get(P[$t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.TEXTURE_2D,ae,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){const P=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function ut(N){return Math.min(o.maxSamples,N.samples)}function Tt(N){const P=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Rt(N){const P=r.render.frame;d.get(N)!==P&&(d.set(N,P),N.update())}function Gt(N,P){const it=N.colorSpace,gt=N.format,bt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||it!==Go&&it!==Oi&&(dn.getTransfer(it)===mn?(gt!==ai||bt!==Ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),P}function Bt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(h.width=N.naturalWidth||N.width,h.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(h.width=N.displayWidth,h.height=N.displayHeight):(h.width=N.width,h.height=N.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=k,this.setTexture2DArray=W,this.setTexture3D=O,this.setTextureCube=B,this.rebindTextures=Ct,this.setupRenderTarget=It,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Tt}function b1(i,t){function e(n,o=Oi){let s;const r=dn.getTransfer(o);if(n===Ai)return i.UNSIGNED_BYTE;if(n===Ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===t0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jl)return i.BYTE;if(n===Ql)return i.SHORT;if(n===rs)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===ao)return i.UNSIGNED_INT;if(n===ui)return i.FLOAT;if(n===hs)return i.HALF_FLOAT;if(n===e0)return i.ALPHA;if(n===n0)return i.RGB;if(n===ai)return i.RGBA;if(n===i0)return i.LUMINANCE;if(n===o0)return i.LUMINANCE_ALPHA;if(n===Do)return i.DEPTH_COMPONENT;if(n===Bo)return i.DEPTH_STENCIL;if(n===Qa)return i.RED;if(n===tc)return i.RED_INTEGER;if(n===s0)return i.RG;if(n===ec)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===qs||n===Zs||n===Js||n===Ks)if(r===mn)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===qs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Js)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===qs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Js)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ks)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ga||n===xa||n===_a||n===va)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ga)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_a)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===va)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ma||n===ya||n===Sa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ma||n===ya)return r===mn?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Sa)return r===mn?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wa||n===ba||n===Ta||n===Ea||n===Aa||n===Ca||n===Ra||n===Pa||n===Ia||n===La||n===Da||n===Ua||n===Fa||n===Na)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===wa)return r===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ba)return r===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ta)return r===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ea)return r===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Aa)return r===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ca)return r===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ra)return r===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pa)return r===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ia)return r===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return r===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Da)return r===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ua)return r===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fa)return r===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Na)return r===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===js||n===Oa||n===za)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===js)return r===mn?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===za)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===r0||n===Ba||n===Ga||n===Ha)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===js)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ba)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ga)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ha)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const T1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E1=`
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

}`;class A1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const o=new On,s=t.properties.get(o);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ci({vertexShader:T1,fragmentShader:E1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new z(new Un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class C1 extends ko{constructor(t,e){super();const n=this;let o=null,s=1,r=null,a="local-floor",l=1,h=null,d=null,u=null,c=null,f=null,g=null;const x=new A1,p=e.getContextAttributes();let m=null,S=null;const y=[],M=[],C=new le;let T=null;const A=new Kn;A.viewport=new gn;const R=new Kn;R.viewport=new gn;const w=[A,R],_=new $u;let b=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let lt=y[V];return lt===void 0&&(lt=new Lr,y[V]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(V){let lt=y[V];return lt===void 0&&(lt=new Lr,y[V]=lt),lt.getGripSpace()},this.getHand=function(V){let lt=y[V];return lt===void 0&&(lt=new Lr,y[V]=lt),lt.getHandSpace()};function F(V){const lt=M.indexOf(V.inputSource);if(lt===-1)return;const j=y[lt];j!==void 0&&(j.update(V.inputSource,V.frame,h||r),j.dispatchEvent({type:V.type,data:V.inputSource}))}function U(){o.removeEventListener("select",F),o.removeEventListener("selectstart",F),o.removeEventListener("selectend",F),o.removeEventListener("squeeze",F),o.removeEventListener("squeezestart",F),o.removeEventListener("squeezeend",F),o.removeEventListener("end",U),o.removeEventListener("inputsourceschange",k);for(let V=0;V<y.length;V++){const lt=M[V];lt!==null&&(M[V]=null,y[V].disconnect(lt))}b=null,D=null,x.reset(),t.setRenderTarget(m),f=null,c=null,u=null,o=null,S=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(V){h=V},this.getBaseLayer=function(){return c!==null?c:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(V){if(o=V,o!==null){if(m=t.getRenderTarget(),o.addEventListener("select",F),o.addEventListener("selectstart",F),o.addEventListener("selectend",F),o.addEventListener("squeeze",F),o.addEventListener("squeezestart",F),o.addEventListener("squeezeend",F),o.addEventListener("end",U),o.addEventListener("inputsourceschange",k),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,ft=null,Mt=null;p.depth&&(Mt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=p.stencil?Bo:Do,ft=p.stencil?zo:ao);const Dt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:s};u=new XRWebGLBinding(o,e),c=u.createProjectionLayer(Dt),o.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),S=new co(c.textureWidth,c.textureHeight,{format:ai,type:Ai,depthTexture:new _0(c.textureWidth,c.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{const j={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(o,e,j),o.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new co(f.framebufferWidth,f.framebufferHeight,{format:ai,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),h=null,r=await o.requestReferenceSpace(a),K.setContext(o),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(V){for(let lt=0;lt<V.removed.length;lt++){const j=V.removed[lt],ft=M.indexOf(j);ft>=0&&(M[ft]=null,y[ft].disconnect(j))}for(let lt=0;lt<V.added.length;lt++){const j=V.added[lt];let ft=M.indexOf(j);if(ft===-1){for(let Dt=0;Dt<y.length;Dt++)if(Dt>=M.length){M.push(j),ft=Dt;break}else if(M[Dt]===null){M[Dt]=j,ft=Dt;break}if(ft===-1)break}const Mt=y[ft];Mt&&Mt.connect(j)}}const W=new Z,O=new Z;function B(V,lt,j){W.setFromMatrixPosition(lt.matrixWorld),O.setFromMatrixPosition(j.matrixWorld);const ft=W.distanceTo(O),Mt=lt.projectionMatrix.elements,Dt=j.projectionMatrix.elements,Ct=Mt[14]/(Mt[10]-1),It=Mt[14]/(Mt[10]+1),xt=(Mt[9]+1)/Mt[5],q=(Mt[9]-1)/Mt[5],L=(Mt[8]-1)/Mt[0],ht=(Dt[8]+1)/Dt[0],ut=Ct*L,Tt=Ct*ht,Rt=ft/(-L+ht),Gt=Rt*-L;if(lt.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Gt),V.translateZ(Rt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Mt[10]===-1)V.projectionMatrix.copy(lt.projectionMatrix),V.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const Bt=Ct+Rt,N=It+Rt,P=ut-Gt,it=Tt+(ft-Gt),gt=xt*It/N*Bt,bt=q*It/N*Bt;V.projectionMatrix.makePerspective(P,it,gt,bt,Bt,N),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function X(V,lt){lt===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(lt.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(o===null)return;let lt=V.near,j=V.far;x.texture!==null&&(x.depthNear>0&&(lt=x.depthNear),x.depthFar>0&&(j=x.depthFar)),_.near=R.near=A.near=lt,_.far=R.far=A.far=j,(b!==_.near||D!==_.far)&&(o.updateRenderState({depthNear:_.near,depthFar:_.far}),b=_.near,D=_.far),A.layers.mask=V.layers.mask|2,R.layers.mask=V.layers.mask|4,_.layers.mask=A.layers.mask|R.layers.mask;const ft=V.parent,Mt=_.cameras;X(_,ft);for(let Dt=0;Dt<Mt.length;Dt++)X(Mt[Dt],ft);Mt.length===2?B(_,A,R):_.projectionMatrix.copy(A.projectionMatrix),et(V,_,ft)};function et(V,lt,j){j===null?V.matrix.copy(lt.matrixWorld):(V.matrix.copy(j.matrixWorld),V.matrix.invert(),V.matrix.multiply(lt.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(lt.projectionMatrix),V.projectionMatrixInverse.copy(lt.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=ka*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(c===null&&f===null))return l},this.setFoveation=function(V){l=V,c!==null&&(c.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let ot=null;function dt(V,lt){if(d=lt.getViewerPose(h||r),g=lt,d!==null){const j=d.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let ft=!1;j.length!==_.cameras.length&&(_.cameras.length=0,ft=!0);for(let Ct=0;Ct<j.length;Ct++){const It=j[Ct];let xt=null;if(f!==null)xt=f.getViewport(It);else{const L=u.getViewSubImage(c,It);xt=L.viewport,Ct===0&&(t.setRenderTargetTextures(S,L.colorTexture,c.ignoreDepthValues?void 0:L.depthStencilTexture),t.setRenderTarget(S))}let q=w[Ct];q===void 0&&(q=new Kn,q.layers.enable(Ct),q.viewport=new gn,w[Ct]=q),q.matrix.fromArray(It.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(It.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(xt.x,xt.y,xt.width,xt.height),Ct===0&&(_.matrix.copy(q.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ft===!0&&_.cameras.push(q)}const Mt=o.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&u){const Ct=u.getDepthInformation(j[0]);Ct&&Ct.isValid&&Ct.texture&&x.init(t,Ct,o.renderState)}}for(let j=0;j<y.length;j++){const ft=M[j],Mt=y[j];ft!==null&&Mt!==void 0&&Mt.update(ft,lt,h||r)}ot&&ot(V,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}const K=new C0;K.setAnimationLoop(dt),this.setAnimationLoop=function(V){ot=V},this.dispose=function(){}}}const Ji=new fi,R1=new fn;function P1(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,p0(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function o(p,m,S,y,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),d(p,m)):m.isMeshStandardMaterial?(s(p,m),c(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,S,y):m.isSpriteMaterial?h(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Wn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Wn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const S=t.get(m),y=S.envMap,M=S.envMapRotation;y&&(p.envMap.value=y,Ji.copy(M),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),p.envMapRotation.value.setFromMatrix4(R1.makeRotationFromEuler(Ji)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function c(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,S){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const S=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:o}}function I1(i,t,e,n){let o={},s={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){const M=y.program;n.uniformBlockBinding(S,M)}function h(S,y){let M=o[S.id];M===void 0&&(g(S),M=d(S),o[S.id]=M,S.addEventListener("dispose",p));const C=y.program;n.updateUBOMapping(S,C);const T=t.render.frame;s[S.id]!==T&&(c(S),s[S.id]=T)}function d(S){const y=u();S.__bindingPointIndex=y;const M=i.createBuffer(),C=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function u(){for(let S=0;S<a;S++)if(r.indexOf(S)===-1)return r.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(S){const y=o[S.id],M=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,A=M.length;T<A;T++){const R=Array.isArray(M[T])?M[T]:[M[T]];for(let w=0,_=R.length;w<_;w++){const b=R[w];if(f(b,T,w,C)===!0){const D=b.__offset,F=Array.isArray(b.value)?b.value:[b.value];let U=0;for(let k=0;k<F.length;k++){const W=F[k],O=x(W);typeof W=="number"||typeof W=="boolean"?(b.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,D+U,b.__data)):W.isMatrix3?(b.__data[0]=W.elements[0],b.__data[1]=W.elements[1],b.__data[2]=W.elements[2],b.__data[3]=0,b.__data[4]=W.elements[3],b.__data[5]=W.elements[4],b.__data[6]=W.elements[5],b.__data[7]=0,b.__data[8]=W.elements[6],b.__data[9]=W.elements[7],b.__data[10]=W.elements[8],b.__data[11]=0):(W.toArray(b.__data,U),U+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,y,M,C){const T=S.value,A=y+"_"+M;if(C[A]===void 0)return typeof T=="number"||typeof T=="boolean"?C[A]=T:C[A]=T.clone(),!0;{const R=C[A];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return C[A]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(S){const y=S.uniforms;let M=0;const C=16;for(let A=0,R=y.length;A<R;A++){const w=Array.isArray(y[A])?y[A]:[y[A]];for(let _=0,b=w.length;_<b;_++){const D=w[_],F=Array.isArray(D.value)?D.value:[D.value];for(let U=0,k=F.length;U<k;U++){const W=F[U],O=x(W),B=M%C,X=B%O.boundary,et=B+X;M+=X,et!==0&&C-et<O.storage&&(M+=C-et),D.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=O.storage}}}const T=M%C;return T>0&&(M+=C-T),S.__size=M,S.__cache={},this}function x(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function p(S){const y=S.target;y.removeEventListener("dispose",p);const M=r.indexOf(y.__bindingPointIndex);r.splice(M,1),i.deleteBuffer(o[y.id]),delete o[y.id],delete s[y.id]}function m(){for(const S in o)i.deleteBuffer(o[S]);r=[],o={},s={}}return{bind:l,update:h,dispose:m}}class L1{constructor(t={}){const{canvas:e=Sd(),context:n=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:c=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=Gi,this.toneMappingExposure=1;const M=this;let C=!1,T=0,A=0,R=null,w=-1,_=null;const b=new gn,D=new gn;let F=null;const U=new je(0);let k=0,W=e.width,O=e.height,B=1,X=null,et=null;const ot=new gn(0,0,W,O),dt=new gn(0,0,W,O);let K=!1;const V=new cc;let lt=!1,j=!1;this.transmissionResolutionScale=1;const ft=new fn,Mt=new fn,Dt=new Z,Ct=new gn,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let xt=!1;function q(){return R===null?B:1}let L=n;function ht(I,tt){return e.getContext(I,tt)}try{const I={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Za}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",nt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),L===null){const tt="webgl2";if(L=ht(tt,I),L===null)throw ht(tt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ut,Tt,Rt,Gt,Bt,N,P,it,gt,bt,mt,Jt,Nt,$t,ae,Et,Wt,Xt,se,Vt,pt,Ot,Ht,G;function st(){ut=new kp(L),ut.init(),Ot=new b1(L,ut),Tt=new Fp(L,ut,t,Ot),Rt=new S1(L,ut),Tt.reverseDepthBuffer&&c&&Rt.buffers.depth.setReversed(!0),Gt=new Xp(L),Bt=new l1,N=new w1(L,ut,Rt,Bt,Tt,Ot,Gt),P=new Op(M),it=new Hp(M),gt=new Ju(L),Ht=new Dp(L,gt),bt=new Vp(L,gt,Gt,Ht),mt=new $p(L,bt,gt,Gt),se=new Yp(L,Tt,N),Et=new Np(Bt),Jt=new c1(M,P,it,ut,Tt,Ht,Et),Nt=new P1(M,Bt),$t=new u1,ae=new x1(ut),Xt=new Lp(M,P,it,Rt,mt,f,l),Wt=new M1(M,mt,Tt),G=new I1(L,Gt,Tt,Rt),Vt=new Up(L,ut,Gt),pt=new Wp(L,ut,Gt),Gt.programs=Jt.programs,M.capabilities=Tt,M.extensions=ut,M.properties=Bt,M.renderLists=$t,M.shadowMap=Wt,M.state=Rt,M.info=Gt}st();const J=new C1(M,L);this.xr=J,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const I=ut.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=ut.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(I){I!==void 0&&(B=I,this.setSize(W,O,!1))},this.getSize=function(I){return I.set(W,O)},this.setSize=function(I,tt,ct=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=I,O=tt,e.width=Math.floor(I*B),e.height=Math.floor(tt*B),ct===!0&&(e.style.width=I+"px",e.style.height=tt+"px"),this.setViewport(0,0,I,tt)},this.getDrawingBufferSize=function(I){return I.set(W*B,O*B).floor()},this.setDrawingBufferSize=function(I,tt,ct){W=I,O=tt,B=ct,e.width=Math.floor(I*ct),e.height=Math.floor(tt*ct),this.setViewport(0,0,I,tt)},this.getCurrentViewport=function(I){return I.copy(b)},this.getViewport=function(I){return I.copy(ot)},this.setViewport=function(I,tt,ct,Y){I.isVector4?ot.set(I.x,I.y,I.z,I.w):ot.set(I,tt,ct,Y),Rt.viewport(b.copy(ot).multiplyScalar(B).round())},this.getScissor=function(I){return I.copy(dt)},this.setScissor=function(I,tt,ct,Y){I.isVector4?dt.set(I.x,I.y,I.z,I.w):dt.set(I,tt,ct,Y),Rt.scissor(D.copy(dt).multiplyScalar(B).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(I){Rt.setScissorTest(K=I)},this.setOpaqueSort=function(I){X=I},this.setTransparentSort=function(I){et=I},this.getClearColor=function(I){return I.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(I=!0,tt=!0,ct=!0){let Y=0;if(I){let E=!1;if(R!==null){const H=R.texture.format;E=H===nc||H===ec||H===tc}if(E){const H=R.texture.type,$=H===Ai||H===ao||H===rs||H===zo||H===Ka||H===ja,Q=Xt.getClearColor(),at=Xt.getClearAlpha(),St=Q.r,_t=Q.g,wt=Q.b;$?(g[0]=St,g[1]=_t,g[2]=wt,g[3]=at,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=St,x[1]=_t,x[2]=wt,x[3]=at,L.clearBufferiv(L.COLOR,0,x))}else Y|=L.COLOR_BUFFER_BIT}tt&&(Y|=L.DEPTH_BUFFER_BIT),ct&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",nt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Xt.dispose(),$t.dispose(),ae.dispose(),Bt.dispose(),P.dispose(),it.dispose(),mt.dispose(),Ht.dispose(),G.dispose(),Jt.dispose(),J.dispose(),J.removeEventListener("sessionstart",he),J.removeEventListener("sessionend",ge),ie.stop()};function rt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function nt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const I=Gt.autoReset,tt=Wt.enabled,ct=Wt.autoUpdate,Y=Wt.needsUpdate,E=Wt.type;st(),Gt.autoReset=I,Wt.enabled=tt,Wt.autoUpdate=ct,Wt.needsUpdate=Y,Wt.type=E}function vt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Pt(I){const tt=I.target;tt.removeEventListener("dispose",Pt),ne(tt)}function ne(I){Kt(I),Bt.remove(I)}function Kt(I){const tt=Bt.get(I).programs;tt!==void 0&&(tt.forEach(function(ct){Jt.releaseProgram(ct)}),I.isShaderMaterial&&Jt.releaseShaderCache(I))}this.renderBufferDirect=function(I,tt,ct,Y,E,H){tt===null&&(tt=It);const $=E.isMesh&&E.matrixWorld.determinant()<0,Q=At(I,tt,ct,Y,E);Rt.setMaterial(Y,$);let at=ct.index,St=1;if(Y.wireframe===!0){if(at=bt.getWireframeAttribute(ct),at===void 0)return;St=2}const _t=ct.drawRange,wt=ct.attributes.position;let Ut=_t.start*St,Lt=(_t.start+_t.count)*St;H!==null&&(Ut=Math.max(Ut,H.start*St),Lt=Math.min(Lt,(H.start+H.count)*St)),at!==null?(Ut=Math.max(Ut,0),Lt=Math.min(Lt,at.count)):wt!=null&&(Ut=Math.max(Ut,0),Lt=Math.min(Lt,wt.count));const kt=Lt-Ut;if(kt<0||kt===1/0)return;Ht.setup(E,Y,Q,ct,at);let Ft,Zt=Vt;if(at!==null&&(Ft=gt.get(at),Zt=pt,Zt.setIndex(Ft)),E.isMesh)Y.wireframe===!0?(Rt.setLineWidth(Y.wireframeLinewidth*q()),Zt.setMode(L.LINES)):Zt.setMode(L.TRIANGLES);else if(E.isLine){let qt=Y.linewidth;qt===void 0&&(qt=1),Rt.setLineWidth(qt*q()),E.isLineSegments?Zt.setMode(L.LINES):E.isLineLoop?Zt.setMode(L.LINE_LOOP):Zt.setMode(L.LINE_STRIP)}else E.isPoints?Zt.setMode(L.POINTS):E.isSprite&&Zt.setMode(L.TRIANGLES);if(E.isBatchedMesh)if(E._multiDrawInstances!==null)Qi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Zt.renderMultiDrawInstances(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount,E._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))Zt.renderMultiDraw(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount);else{const qt=E._multiDrawStarts,fe=E._multiDrawCounts,oe=E._multiDrawCount,Ee=at?gt.get(at).bytesPerElement:1,Le=Bt.get(Y).currentProgram.getUniforms();for(let Xe=0;Xe<oe;Xe++)Le.setValue(L,"_gl_DrawID",Xe),Zt.render(qt[Xe]/Ee,fe[Xe])}else if(E.isInstancedMesh)Zt.renderInstances(Ut,kt,E.count);else if(ct.isInstancedBufferGeometry){const qt=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,fe=Math.min(ct.instanceCount,qt);Zt.renderInstances(Ut,kt,fe)}else Zt.render(Ut,kt)};function jt(I,tt,ct){I.transparent===!0&&I.side===hn&&I.forceSinglePass===!1?(I.side=Wn,I.needsUpdate=!0,Me(I,tt,ct),I.side=Vi,I.needsUpdate=!0,Me(I,tt,ct),I.side=hn):Me(I,tt,ct)}this.compile=function(I,tt,ct=null){ct===null&&(ct=I),m=ae.get(ct),m.init(tt),y.push(m),ct.traverseVisible(function(E){E.isLight&&E.layers.test(tt.layers)&&(m.pushLight(E),E.castShadow&&m.pushShadow(E))}),I!==ct&&I.traverseVisible(function(E){E.isLight&&E.layers.test(tt.layers)&&(m.pushLight(E),E.castShadow&&m.pushShadow(E))}),m.setupLights();const Y=new Set;return I.traverse(function(E){if(!(E.isMesh||E.isPoints||E.isLine||E.isSprite))return;const H=E.material;if(H)if(Array.isArray(H))for(let $=0;$<H.length;$++){const Q=H[$];jt(Q,ct,E),Y.add(Q)}else jt(H,ct,E),Y.add(H)}),m=y.pop(),Y},this.compileAsync=function(I,tt,ct=null){const Y=this.compile(I,tt,ct);return new Promise(E=>{function H(){if(Y.forEach(function($){Bt.get($).currentProgram.isReady()&&Y.delete($)}),Y.size===0){E(I);return}setTimeout(H,10)}ut.get("KHR_parallel_shader_compile")!==null?H():setTimeout(H,10)})};let _e=null;function Qt(I){_e&&_e(I)}function he(){ie.stop()}function ge(){ie.start()}const ie=new C0;ie.setAnimationLoop(Qt),typeof self<"u"&&ie.setContext(self),this.setAnimationLoop=function(I){_e=I,J.setAnimationLoop(I),I===null?ie.stop():ie.start()},J.addEventListener("sessionstart",he),J.addEventListener("sessionend",ge),this.render=function(I,tt){if(tt!==void 0&&tt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(tt),tt=J.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,tt,R),m=ae.get(I,y.length),m.init(tt),y.push(m),Mt.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),V.setFromProjectionMatrix(Mt),j=this.localClippingEnabled,lt=Et.init(this.clippingPlanes,j),p=$t.get(I,S.length),p.init(),S.push(p),J.enabled===!0&&J.isPresenting===!0){const H=M.xr.getDepthSensingMesh();H!==null&&re(H,tt,-1/0,M.sortObjects)}re(I,tt,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(X,et),xt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,xt&&Xt.addToRenderList(p,I),this.info.render.frame++,lt===!0&&Et.beginShadows();const ct=m.state.shadowsArray;Wt.render(ct,I,tt),lt===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=p.opaque,E=p.transmissive;if(m.setupLights(),tt.isArrayCamera){const H=tt.cameras;if(E.length>0)for(let $=0,Q=H.length;$<Q;$++){const at=H[$];Ce(Y,E,I,at)}xt&&Xt.render(I);for(let $=0,Q=H.length;$<Q;$++){const at=H[$];Se(p,I,at,at.viewport)}}else E.length>0&&Ce(Y,E,I,tt),xt&&Xt.render(I),Se(p,I,tt);R!==null&&A===0&&(N.updateMultisampleRenderTarget(R),N.updateRenderTargetMipmap(R)),I.isScene===!0&&I.onAfterRender(M,I,tt),Ht.resetDefaultState(),w=-1,_=null,y.pop(),y.length>0?(m=y[y.length-1],lt===!0&&Et.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?p=S[S.length-1]:p=null};function re(I,tt,ct,Y){if(I.visible===!1)return;if(I.layers.test(tt.layers)){if(I.isGroup)ct=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(tt);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||V.intersectsSprite(I)){Y&&Ct.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Mt);const $=mt.update(I),Q=I.material;Q.visible&&p.push(I,$,Q,ct,Ct.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||V.intersectsObject(I))){const $=mt.update(I),Q=I.material;if(Y&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ct.copy(I.boundingSphere.center)):($.boundingSphere===null&&$.computeBoundingSphere(),Ct.copy($.boundingSphere.center)),Ct.applyMatrix4(I.matrixWorld).applyMatrix4(Mt)),Array.isArray(Q)){const at=$.groups;for(let St=0,_t=at.length;St<_t;St++){const wt=at[St],Ut=Q[wt.materialIndex];Ut&&Ut.visible&&p.push(I,$,Ut,ct,Ct.z,wt)}}else Q.visible&&p.push(I,$,Q,ct,Ct.z,null)}}const H=I.children;for(let $=0,Q=H.length;$<Q;$++)re(H[$],tt,ct,Y)}function Se(I,tt,ct,Y){const E=I.opaque,H=I.transmissive,$=I.transparent;m.setupLightsView(ct),lt===!0&&Et.setGlobalState(M.clippingPlanes,ct),Y&&Rt.viewport(b.copy(Y)),E.length>0&&Yt(E,tt,ct),H.length>0&&Yt(H,tt,ct),$.length>0&&Yt($,tt,ct),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Ce(I,tt,ct,Y){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new co(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?hs:Ai,minFilter:ro,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dn.workingColorSpace}));const H=m.state.transmissionRenderTarget[Y.id],$=Y.viewport||b;H.setSize($.z*M.transmissionResolutionScale,$.w*M.transmissionResolutionScale);const Q=M.getRenderTarget();M.setRenderTarget(H),M.getClearColor(U),k=M.getClearAlpha(),k<1&&M.setClearColor(16777215,.5),M.clear(),xt&&Xt.render(ct);const at=M.toneMapping;M.toneMapping=Gi;const St=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),lt===!0&&Et.setGlobalState(M.clippingPlanes,Y),Yt(I,ct,Y),N.updateMultisampleRenderTarget(H),N.updateRenderTargetMipmap(H),ut.has("WEBGL_multisampled_render_to_texture")===!1){let _t=!1;for(let wt=0,Ut=tt.length;wt<Ut;wt++){const Lt=tt[wt],kt=Lt.object,Ft=Lt.geometry,Zt=Lt.material,qt=Lt.group;if(Zt.side===hn&&kt.layers.test(Y.layers)){const fe=Zt.side;Zt.side=Wn,Zt.needsUpdate=!0,be(kt,ct,Y,Ft,Zt,qt),Zt.side=fe,Zt.needsUpdate=!0,_t=!0}}_t===!0&&(N.updateMultisampleRenderTarget(H),N.updateRenderTargetMipmap(H))}M.setRenderTarget(Q),M.setClearColor(U,k),St!==void 0&&(Y.viewport=St),M.toneMapping=at}function Yt(I,tt,ct){const Y=tt.isScene===!0?tt.overrideMaterial:null;for(let E=0,H=I.length;E<H;E++){const $=I[E],Q=$.object,at=$.geometry,St=Y===null?$.material:Y,_t=$.group;Q.layers.test(ct.layers)&&be(Q,tt,ct,at,St,_t)}}function be(I,tt,ct,Y,E,H){I.onBeforeRender(M,tt,ct,Y,E,H),I.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),E.onBeforeRender(M,tt,ct,Y,I,H),E.transparent===!0&&E.side===hn&&E.forceSinglePass===!1?(E.side=Wn,E.needsUpdate=!0,M.renderBufferDirect(ct,tt,Y,E,I,H),E.side=Vi,E.needsUpdate=!0,M.renderBufferDirect(ct,tt,Y,E,I,H),E.side=hn):M.renderBufferDirect(ct,tt,Y,E,I,H),I.onAfterRender(M,tt,ct,Y,E,H)}function Me(I,tt,ct){tt.isScene!==!0&&(tt=It);const Y=Bt.get(I),E=m.state.lights,H=m.state.shadowsArray,$=E.state.version,Q=Jt.getParameters(I,E.state,H,tt,ct),at=Jt.getProgramCacheKey(Q);let St=Y.programs;Y.environment=I.isMeshStandardMaterial?tt.environment:null,Y.fog=tt.fog,Y.envMap=(I.isMeshStandardMaterial?it:P).get(I.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&I.envMap===null?tt.environmentRotation:I.envMapRotation,St===void 0&&(I.addEventListener("dispose",Pt),St=new Map,Y.programs=St);let _t=St.get(at);if(_t!==void 0){if(Y.currentProgram===_t&&Y.lightsStateVersion===$)return We(I,Q),_t}else Q.uniforms=Jt.getUniforms(I),I.onBeforeCompile(Q,M),_t=Jt.acquireProgram(Q,at),St.set(at,_t),Y.uniforms=Q.uniforms;const wt=Y.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(wt.clippingPlanes=Et.uniform),We(I,Q),Y.needsLights=ce(I),Y.lightsStateVersion=$,Y.needsLights&&(wt.ambientLightColor.value=E.state.ambient,wt.lightProbe.value=E.state.probe,wt.directionalLights.value=E.state.directional,wt.directionalLightShadows.value=E.state.directionalShadow,wt.spotLights.value=E.state.spot,wt.spotLightShadows.value=E.state.spotShadow,wt.rectAreaLights.value=E.state.rectArea,wt.ltc_1.value=E.state.rectAreaLTC1,wt.ltc_2.value=E.state.rectAreaLTC2,wt.pointLights.value=E.state.point,wt.pointLightShadows.value=E.state.pointShadow,wt.hemisphereLights.value=E.state.hemi,wt.directionalShadowMap.value=E.state.directionalShadowMap,wt.directionalShadowMatrix.value=E.state.directionalShadowMatrix,wt.spotShadowMap.value=E.state.spotShadowMap,wt.spotLightMatrix.value=E.state.spotLightMatrix,wt.spotLightMap.value=E.state.spotLightMap,wt.pointShadowMap.value=E.state.pointShadowMap,wt.pointShadowMatrix.value=E.state.pointShadowMatrix),Y.currentProgram=_t,Y.uniformsList=null,_t}function Re(I){if(I.uniformsList===null){const tt=I.currentProgram.getUniforms();I.uniformsList=tr.seqWithValue(tt.seq,I.uniforms)}return I.uniformsList}function We(I,tt){const ct=Bt.get(I);ct.outputColorSpace=tt.outputColorSpace,ct.batching=tt.batching,ct.batchingColor=tt.batchingColor,ct.instancing=tt.instancing,ct.instancingColor=tt.instancingColor,ct.instancingMorph=tt.instancingMorph,ct.skinning=tt.skinning,ct.morphTargets=tt.morphTargets,ct.morphNormals=tt.morphNormals,ct.morphColors=tt.morphColors,ct.morphTargetsCount=tt.morphTargetsCount,ct.numClippingPlanes=tt.numClippingPlanes,ct.numIntersection=tt.numClipIntersection,ct.vertexAlphas=tt.vertexAlphas,ct.vertexTangents=tt.vertexTangents,ct.toneMapping=tt.toneMapping}function At(I,tt,ct,Y,E){tt.isScene!==!0&&(tt=It),N.resetTextureUnits();const H=tt.fog,$=Y.isMeshStandardMaterial?tt.environment:null,Q=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Go,at=(Y.isMeshStandardMaterial?it:P).get(Y.envMap||$),St=Y.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,_t=!!ct.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),wt=!!ct.morphAttributes.position,Ut=!!ct.morphAttributes.normal,Lt=!!ct.morphAttributes.color;let kt=Gi;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(kt=M.toneMapping);const Ft=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Zt=Ft!==void 0?Ft.length:0,qt=Bt.get(Y),fe=m.state.lights;if(lt===!0&&(j===!0||I!==_)){const Be=I===_&&Y.id===w;Et.setState(Y,I,Be)}let oe=!1;Y.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==fe.state.version||qt.outputColorSpace!==Q||E.isBatchedMesh&&qt.batching===!1||!E.isBatchedMesh&&qt.batching===!0||E.isBatchedMesh&&qt.batchingColor===!0&&E.colorTexture===null||E.isBatchedMesh&&qt.batchingColor===!1&&E.colorTexture!==null||E.isInstancedMesh&&qt.instancing===!1||!E.isInstancedMesh&&qt.instancing===!0||E.isSkinnedMesh&&qt.skinning===!1||!E.isSkinnedMesh&&qt.skinning===!0||E.isInstancedMesh&&qt.instancingColor===!0&&E.instanceColor===null||E.isInstancedMesh&&qt.instancingColor===!1&&E.instanceColor!==null||E.isInstancedMesh&&qt.instancingMorph===!0&&E.morphTexture===null||E.isInstancedMesh&&qt.instancingMorph===!1&&E.morphTexture!==null||qt.envMap!==at||Y.fog===!0&&qt.fog!==H||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==Et.numPlanes||qt.numIntersection!==Et.numIntersection)||qt.vertexAlphas!==St||qt.vertexTangents!==_t||qt.morphTargets!==wt||qt.morphNormals!==Ut||qt.morphColors!==Lt||qt.toneMapping!==kt||qt.morphTargetsCount!==Zt)&&(oe=!0):(oe=!0,qt.__version=Y.version);let Ee=qt.currentProgram;oe===!0&&(Ee=Me(Y,tt,E));let Le=!1,Xe=!1,He=!1;const Ue=Ee.getUniforms(),we=qt.uniforms;if(Rt.useProgram(Ee.program)&&(Le=!0,Xe=!0,He=!0),Y.id!==w&&(w=Y.id,Xe=!0),Le||_!==I){Rt.buffers.depth.getReversed()?(ft.copy(I.projectionMatrix),bd(ft),Td(ft),Ue.setValue(L,"projectionMatrix",ft)):Ue.setValue(L,"projectionMatrix",I.projectionMatrix),Ue.setValue(L,"viewMatrix",I.matrixWorldInverse);const Oe=Ue.map.cameraPosition;Oe!==void 0&&Oe.setValue(L,Dt.setFromMatrixPosition(I.matrixWorld)),Tt.logarithmicDepthBuffer&&Ue.setValue(L,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ue.setValue(L,"isOrthographic",I.isOrthographicCamera===!0),_!==I&&(_=I,Xe=!0,He=!0)}if(E.isSkinnedMesh){Ue.setOptional(L,E,"bindMatrix"),Ue.setOptional(L,E,"bindMatrixInverse");const Be=E.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),Ue.setValue(L,"boneTexture",Be.boneTexture,N))}E.isBatchedMesh&&(Ue.setOptional(L,E,"batchingTexture"),Ue.setValue(L,"batchingTexture",E._matricesTexture,N),Ue.setOptional(L,E,"batchingIdTexture"),Ue.setValue(L,"batchingIdTexture",E._indirectTexture,N),Ue.setOptional(L,E,"batchingColorTexture"),E._colorsTexture!==null&&Ue.setValue(L,"batchingColorTexture",E._colorsTexture,N));const ke=ct.morphAttributes;if((ke.position!==void 0||ke.normal!==void 0||ke.color!==void 0)&&se.update(E,ct,Ee),(Xe||qt.receiveShadow!==E.receiveShadow)&&(qt.receiveShadow=E.receiveShadow,Ue.setValue(L,"receiveShadow",E.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(we.envMap.value=at,we.flipEnvMap.value=at.isCubeTexture&&at.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&tt.environment!==null&&(we.envMapIntensity.value=tt.environmentIntensity),Xe&&(Ue.setValue(L,"toneMappingExposure",M.toneMappingExposure),qt.needsLights&&te(we,He),H&&Y.fog===!0&&Nt.refreshFogUniforms(we,H),Nt.refreshMaterialUniforms(we,Y,B,O,m.state.transmissionRenderTarget[I.id]),tr.upload(L,Re(qt),we,N)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(tr.upload(L,Re(qt),we,N),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ue.setValue(L,"center",E.center),Ue.setValue(L,"modelViewMatrix",E.modelViewMatrix),Ue.setValue(L,"normalMatrix",E.normalMatrix),Ue.setValue(L,"modelMatrix",E.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Be=Y.uniformsGroups;for(let Oe=0,pn=Be.length;Oe<pn;Oe++){const me=Be[Oe];G.update(me,Ee),G.bind(me,Ee)}}return Ee}function te(I,tt){I.ambientLightColor.needsUpdate=tt,I.lightProbe.needsUpdate=tt,I.directionalLights.needsUpdate=tt,I.directionalLightShadows.needsUpdate=tt,I.pointLights.needsUpdate=tt,I.pointLightShadows.needsUpdate=tt,I.spotLights.needsUpdate=tt,I.spotLightShadows.needsUpdate=tt,I.rectAreaLights.needsUpdate=tt,I.hemisphereLights.needsUpdate=tt}function ce(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(I,tt,ct){Bt.get(I.texture).__webglTexture=tt,Bt.get(I.depthTexture).__webglTexture=ct;const Y=Bt.get(I);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=ct===void 0,Y.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,tt){const ct=Bt.get(I);ct.__webglFramebuffer=tt,ct.__useDefaultFramebuffer=tt===void 0};const Te=L.createFramebuffer();this.setRenderTarget=function(I,tt=0,ct=0){R=I,T=tt,A=ct;let Y=!0,E=null,H=!1,$=!1;if(I){const at=Bt.get(I);if(at.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(at.__webglFramebuffer===void 0)N.setupRenderTarget(I);else if(at.__hasExternalTextures)N.rebindTextures(I,Bt.get(I.texture).__webglTexture,Bt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const wt=I.depthTexture;if(at.__boundDepthTexture!==wt){if(wt!==null&&Bt.has(wt)&&(I.width!==wt.image.width||I.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(I)}}const St=I.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&($=!0);const _t=Bt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(_t[tt])?E=_t[tt][ct]:E=_t[tt],H=!0):I.samples>0&&N.useMultisampledRTT(I)===!1?E=Bt.get(I).__webglMultisampledFramebuffer:Array.isArray(_t)?E=_t[ct]:E=_t,b.copy(I.viewport),D.copy(I.scissor),F=I.scissorTest}else b.copy(ot).multiplyScalar(B).floor(),D.copy(dt).multiplyScalar(B).floor(),F=K;if(ct!==0&&(E=Te),Rt.bindFramebuffer(L.FRAMEBUFFER,E)&&Y&&Rt.drawBuffers(I,E),Rt.viewport(b),Rt.scissor(D),Rt.setScissorTest(F),H){const at=Bt.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+tt,at.__webglTexture,ct)}else if($){const at=Bt.get(I.texture),St=tt;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,at.__webglTexture,ct,St)}else if(I!==null&&ct!==0){const at=Bt.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,at.__webglTexture,ct)}w=-1},this.readRenderTargetPixels=function(I,tt,ct,Y,E,H,$){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Q=Bt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&$!==void 0&&(Q=Q[$]),Q){Rt.bindFramebuffer(L.FRAMEBUFFER,Q);try{const at=I.texture,St=at.format,_t=at.type;if(!Tt.textureFormatReadable(St)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(_t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=I.width-Y&&ct>=0&&ct<=I.height-E&&L.readPixels(tt,ct,Y,E,Ot.convert(St),Ot.convert(_t),H)}finally{const at=R!==null?Bt.get(R).__webglFramebuffer:null;Rt.bindFramebuffer(L.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(I,tt,ct,Y,E,H,$){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Q=Bt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&$!==void 0&&(Q=Q[$]),Q){const at=I.texture,St=at.format,_t=at.type;if(!Tt.textureFormatReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(_t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(tt>=0&&tt<=I.width-Y&&ct>=0&&ct<=I.height-E){Rt.bindFramebuffer(L.FRAMEBUFFER,Q);const wt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,wt),L.bufferData(L.PIXEL_PACK_BUFFER,H.byteLength,L.STREAM_READ),L.readPixels(tt,ct,Y,E,Ot.convert(St),Ot.convert(_t),0);const Ut=R!==null?Bt.get(R).__webglFramebuffer:null;Rt.bindFramebuffer(L.FRAMEBUFFER,Ut);const Lt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await wd(L,Lt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,wt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,H),L.deleteBuffer(wt),L.deleteSync(Lt),H}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,tt=null,ct=0){I.isTexture!==!0&&(Qi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),tt=arguments[0]||null,I=arguments[1]);const Y=Math.pow(2,-ct),E=Math.floor(I.image.width*Y),H=Math.floor(I.image.height*Y),$=tt!==null?tt.x:0,Q=tt!==null?tt.y:0;N.setTexture2D(I,0),L.copyTexSubImage2D(L.TEXTURE_2D,ct,0,0,$,Q,E,H),Rt.unbindTexture()};const ze=L.createFramebuffer(),Ne=L.createFramebuffer();this.copyTextureToTexture=function(I,tt,ct=null,Y=null,E=0,H=null){I.isTexture!==!0&&(Qi("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,I=arguments[1],tt=arguments[2],H=arguments[3]||0,ct=null),H===null&&(E!==0?(Qi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),H=E,E=0):H=0);let $,Q,at,St,_t,wt,Ut,Lt,kt;const Ft=I.isCompressedTexture?I.mipmaps[H]:I.image;if(ct!==null)$=ct.max.x-ct.min.x,Q=ct.max.y-ct.min.y,at=ct.isBox3?ct.max.z-ct.min.z:1,St=ct.min.x,_t=ct.min.y,wt=ct.isBox3?ct.min.z:0;else{const ke=Math.pow(2,-E);$=Math.floor(Ft.width*ke),Q=Math.floor(Ft.height*ke),I.isDataArrayTexture?at=Ft.depth:I.isData3DTexture?at=Math.floor(Ft.depth*ke):at=1,St=0,_t=0,wt=0}Y!==null?(Ut=Y.x,Lt=Y.y,kt=Y.z):(Ut=0,Lt=0,kt=0);const Zt=Ot.convert(tt.format),qt=Ot.convert(tt.type);let fe;tt.isData3DTexture?(N.setTexture3D(tt,0),fe=L.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(N.setTexture2DArray(tt,0),fe=L.TEXTURE_2D_ARRAY):(N.setTexture2D(tt,0),fe=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,tt.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,tt.unpackAlignment);const oe=L.getParameter(L.UNPACK_ROW_LENGTH),Ee=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Le=L.getParameter(L.UNPACK_SKIP_PIXELS),Xe=L.getParameter(L.UNPACK_SKIP_ROWS),He=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ft.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ft.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,St),L.pixelStorei(L.UNPACK_SKIP_ROWS,_t),L.pixelStorei(L.UNPACK_SKIP_IMAGES,wt);const Ue=I.isDataArrayTexture||I.isData3DTexture,we=tt.isDataArrayTexture||tt.isData3DTexture;if(I.isDepthTexture){const ke=Bt.get(I),Be=Bt.get(tt),Oe=Bt.get(ke.__renderTarget),pn=Bt.get(Be.__renderTarget);Rt.bindFramebuffer(L.READ_FRAMEBUFFER,Oe.__webglFramebuffer),Rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,pn.__webglFramebuffer);for(let me=0;me<at;me++)Ue&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Bt.get(I).__webglTexture,E,wt+me),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Bt.get(tt).__webglTexture,H,kt+me)),L.blitFramebuffer(St,_t,$,Q,Ut,Lt,$,Q,L.DEPTH_BUFFER_BIT,L.NEAREST);Rt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(E!==0||I.isRenderTargetTexture||Bt.has(I)){const ke=Bt.get(I),Be=Bt.get(tt);Rt.bindFramebuffer(L.READ_FRAMEBUFFER,ze),Rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ne);for(let Oe=0;Oe<at;Oe++)Ue?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ke.__webglTexture,E,wt+Oe):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ke.__webglTexture,E),we?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Be.__webglTexture,H,kt+Oe):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Be.__webglTexture,H),E!==0?L.blitFramebuffer(St,_t,$,Q,Ut,Lt,$,Q,L.COLOR_BUFFER_BIT,L.NEAREST):we?L.copyTexSubImage3D(fe,H,Ut,Lt,kt+Oe,St,_t,$,Q):L.copyTexSubImage2D(fe,H,Ut,Lt,St,_t,$,Q);Rt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else we?I.isDataTexture||I.isData3DTexture?L.texSubImage3D(fe,H,Ut,Lt,kt,$,Q,at,Zt,qt,Ft.data):tt.isCompressedArrayTexture?L.compressedTexSubImage3D(fe,H,Ut,Lt,kt,$,Q,at,Zt,Ft.data):L.texSubImage3D(fe,H,Ut,Lt,kt,$,Q,at,Zt,qt,Ft):I.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,H,Ut,Lt,$,Q,Zt,qt,Ft.data):I.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,H,Ut,Lt,Ft.width,Ft.height,Zt,Ft.data):L.texSubImage2D(L.TEXTURE_2D,H,Ut,Lt,$,Q,Zt,qt,Ft);L.pixelStorei(L.UNPACK_ROW_LENGTH,oe),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ee),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Le),L.pixelStorei(L.UNPACK_SKIP_ROWS,Xe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,He),H===0&&tt.generateMipmaps&&L.generateMipmap(fe),Rt.unbindTexture()},this.copyTextureToTexture3D=function(I,tt,ct=null,Y=null,E=0){return I.isTexture!==!0&&(Qi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ct=arguments[0]||null,Y=arguments[1]||null,I=arguments[2],tt=arguments[3],E=arguments[4]||0),Qi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,tt,ct,Y,E)},this.initRenderTarget=function(I){Bt.get(I).__webglFramebuffer===void 0&&N.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?N.setTextureCube(I,0):I.isData3DTexture?N.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?N.setTexture2DArray(I,0):N.setTexture2D(I,0),Rt.unbindTexture()},this.resetState=function(){T=0,A=0,R=null,Rt.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=dn._getDrawingBufferColorSpace(t),e.unpackColorSpace=dn._getUnpackColorSpace()}}function xi(i){let t=i>>>0;return function(){t+=1831565813;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}function ue(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function Ge(i,t=!0){return i.wrapS=Ei,i.wrapT=Ei,i.anisotropy=8,t&&(i.colorSpace=en),i.needsUpdate=!0,i}function us(i,t,e={}){const o=xi(i),s=ue(512,512),r=ue(512,512),a=s.getContext("2d"),l=r.getContext("2d");a.fillStyle=t.mortar,a.fillRect(0,0,512,512),l.fillStyle="#383838",l.fillRect(0,0,512,512);const h=e.rows||14,d=512/h,u=e.gap||3.5;for(let c=0;c<h;c++){const f=c*d,g=d-u;let x=-o()*48;for(;x<560;){const p=e.ashlar?58+o()*54:38+o()*64,m=p-u,S=e.ashlar?(o()-.5)*1.6:(o()-.5)*4.5,y=e.ashlar?(o()-.5)*1.5:(o()-.5)*5,M=t.stones[Math.floor(o()*t.stones.length)],C=.86+o()*.28,T=Math.min(255,Math.max(0,Math.round(M[0]*C))),A=Math.min(255,Math.max(0,Math.round(M[1]*C))),R=Math.min(255,Math.max(0,Math.round(M[2]*C))),w=_=>{const b=x+_,D=f+S+u*.5,F=Math.max(8,g+y),U=e.ashlar?2.5:5.5;a.beginPath(),a.roundRect(b,D,m,F,U),a.fillStyle=`rgb(${T},${A},${R})`,a.fill();const k=a.createLinearGradient(b,D,b,D+F);k.addColorStop(0,"rgba(255,248,236,0.12)"),k.addColorStop(.75,"rgba(0,0,0,0)"),k.addColorStop(1,"rgba(0,0,0,0.22)"),a.fillStyle=k,a.fill();for(let O=0;O<5;O++){const B=b+o()*m,X=D+o()*F,et=1+o()*3;a.fillStyle=o()>.5?"rgba(255,250,240,0.06)":"rgba(30,28,22,0.09)",a.fillRect(B,X,et,et)}const W=Math.round(145+o()*90);l.beginPath(),l.roundRect(b,D,m,F,U),l.fillStyle=`rgb(${W},${W},${W})`,l.fill()};w(0),x<0&&w(512),x+m>512&&w(-512),x+=p}}for(let c=0;c<3600;c++){const f=o()*512,g=o()*512,x=.04+o()*.07;a.fillStyle=o()>.5?`rgba(255,248,230,${x})`:`rgba(25,22,18,${x})`,a.fillRect(f,g,1.5,1.5)}return{map:Ge(new de(s),!0),bumpMap:Ge(new de(r),!1)}}function qa(i,t="slate"){const n=xi(i),o=ue(512,512),s=ue(512,512),r=o.getContext("2d"),a=s.getContext("2d");if(t==="slate"){r.fillStyle="#2d3135",r.fillRect(0,0,512,512),a.fillStyle="#303030",a.fillRect(0,0,512,512);const l=18,h=512/l;for(let d=0;d<l;d++){const u=d*h;let c=-30+d%2*18;for(;c<542;){const f=34+n()*26,g=h-2,x=66+Math.floor(n()*34),p=Math.floor(n()*10),m=Math.floor(n()*12),S=x+p,y=x+3+Math.floor(p*.5),M=x+m;r.fillStyle=`rgb(${S},${y},${M})`,r.fillRect(c,u,f-2,g),n()>.86&&(r.fillStyle=`rgba(116, 128, 72, ${.18+n()*.22})`,r.fillRect(c+n()*6,u+n()*6,f*.45,g*.45)),r.fillStyle="rgba(10, 12, 14, 0.45)",r.fillRect(c,u+g-3,f-2,3);const C=Math.round(130+n()*90);a.fillStyle=`rgb(${C},${C},${C})`,a.fillRect(c,u,f-2,g-2),c+=f}}}else{r.fillStyle="#5a3a29",r.fillRect(0,0,512,512),a.fillStyle="#404040",a.fillRect(0,0,512,512);const l=16,h=10,d=512/l,u=512/h;for(let c=0;c<h;c++)for(let f=0;f<l;f++){const g=f*d,x=c*u,p=n(),m=Math.round(145+p*38),S=Math.round(86+p*26),y=Math.round(56+p*18),M=r.createLinearGradient(g,x,g+d,x);M.addColorStop(0,`rgb(${m-32},${S-20},${y-14})`),M.addColorStop(.45,`rgb(${m+12},${S+8},${y+5})`),M.addColorStop(1,`rgb(${m-40},${S-26},${y-18})`),r.fillStyle=M,r.fillRect(g,x,d,u-2),r.fillStyle="rgba(20,10,5,0.4)",r.fillRect(g,x+u-4,d,4);const C=a.createLinearGradient(g,x,g+d,x);C.addColorStop(0,"#3a3a3a"),C.addColorStop(.5,"#eaeaea"),C.addColorStop(1,"#3a3a3a"),a.fillStyle=C,a.fillRect(g,x,d,u-2)}}return{map:Ge(new de(o),!0),bumpMap:Ge(new de(s),!1)}}function D1(){const t=xi(99123),e=ue(256,256),n=e.getContext("2d");n.fillStyle="#808080",n.fillRect(0,0,256,256);for(let s=0;s<6e3;s++){const r=Math.round(90+t()*80);n.fillStyle=`rgb(${r},${r},${r})`;const a=1+t()*3;n.fillRect(t()*256,t()*256,a,a)}const o=Ge(new de(e),!1);return o.repeat.set(90,90),o}function U1(){const t=[{mortar:"#8f8574",stones:[[176,162,141],[163,148,127],[184,173,152],[149,136,118]],opts:{rows:14,ashlar:!0,gap:3}},{mortar:"#77746d",stones:[[145,142,134],[130,127,120],[158,154,145],[120,118,112]],opts:{rows:15,ashlar:!1,gap:3.5}},{mortar:"#b2a896",stones:[[192,181,163],[176,165,148],[162,153,138],[200,190,174]],opts:{rows:13,ashlar:!1,gap:4.5}},{mortar:"#696054",stones:[[126,114,99],[112,102,89],[140,126,109],[104,94,82]],opts:{rows:16,ashlar:!1,gap:3.5}}].map((r,a)=>{const{map:l,bumpMap:h}=us(1e3+a*137,r,r.opts);return{map:l,bumpMap:h,createMaterial(d=1,u=1){const c=l.clone(),f=h.clone();return c.repeat.set(d,u),f.repeat.set(d,u),c.needsUpdate=!0,f.needsUpdate=!0,new yt({map:c,bumpMap:f,bumpScale:.08,roughness:.92,metalness:.02})}}}),e=qa(3001,"slate"),n=qa(3009,"tile"),o=[e,n],s=us(777,{mortar:"#887f70",stones:[[168,157,139],[154,144,127],[179,169,151],[146,137,121]]},{rows:18,ashlar:!0,gap:2.5});return{stones:t,roofs:o,churchStone:s,groundDetailBump:D1(),darkTimber:new yt({color:4928805,roughness:.88,metalness:.02}),oakDoor:new yt({color:3876376,roughness:.85,metalness:.05}),lintelStone:new yt({color:10787465,roughness:.9,metalness:.02}),darkGlass:new yt({color:1778730,roughness:.25,metalness:.35}),iron:new yt({color:2500650,roughness:.55,metalness:.72}),shutterColors:[new yt({color:3492666,roughness:.82}),new yt({color:6044712,roughness:.82}),new yt({color:3819862,roughness:.82})],belfryDark:new yt({color:1381394,roughness:.95}),highlightLineMat:new x0({color:15052138,transparent:!0,opacity:.9}),...F1(),...O1(),...z1(),...B1(),...G1(),...H1(),...k1()}}function F1(){const i=xi(220194),t=512,e=ue(t,t),n=ue(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#904847",o.fillRect(0,0,t,t),s.fillStyle="#808080",s.fillRect(0,0,t,t);for(let _=0;_<65;_++){const b=i()*t,D=i()*t,F=36+i()*68,U=o.createRadialGradient(b,D,4,b,D,F),k=i()>.45;U.addColorStop(0,k?"rgba(164, 86, 80, 0.16)":"rgba(104, 48, 48, 0.18)"),U.addColorStop(1,"rgba(144, 72, 71, 0)"),o.fillStyle=U,o.fillRect(b-F,D-F,F*2,F*2)}for(let _=0;_<18e3;_++){const b=i()*t,D=i()*t,F=1.2+i()*3.1,U=i();U>.62?(o.fillStyle=`rgba(176, 98, 92, ${.22+i()*.25})`,s.fillStyle=`rgb(${200+Math.floor(i()*55)},${200+Math.floor(i()*55)},${200+Math.floor(i()*55)})`):U<.34?(o.fillStyle=`rgba(92, 42, 42, ${.25+i()*.28})`,s.fillStyle=`rgb(${40+Math.floor(i()*55)},${40+Math.floor(i()*55)},${40+Math.floor(i()*55)})`):(o.fillStyle=`rgba(146, 74, 72, ${.18+i()*.2})`,s.fillStyle=`rgb(${120+Math.floor(i()*45)},${120+Math.floor(i()*45)},${120+Math.floor(i()*45)})`),o.fillRect(b,D,F,F),s.fillRect(b,D,F,F)}const r=Ge(new de(e),!0),a=Ge(new de(n),!1),l=ue(512,64),h=l.getContext("2d");h.fillStyle="#eee9dd",h.fillRect(0,0,512,64),h.fillStyle="#b9b09e",h.fillRect(0,0,512,5),h.fillRect(0,59,512,5);for(let _=16;_<512;_+=32)h.fillStyle="#6f645d",h.beginPath(),h.arc(_,32,6.5,0,Math.PI*2),h.fill(),h.fillStyle="#dfd8ca",h.beginPath(),h.arc(_,32,2.8,0,Math.PI*2),h.fill(),h.fillStyle="#7e736b",h.beginPath(),h.moveTo(_+16,22),h.lineTo(_+21,32),h.lineTo(_+16,42),h.lineTo(_+11,32),h.closePath(),h.fill();const d=Ge(new de(l),!0);d.repeat.set(9,1);const u=ue(256,64),c=u.getContext("2d");c.clearRect(0,0,256,64),c.fillStyle="#efeae0",c.fillRect(0,0,256,36),c.fillStyle="#cfc7b7",c.fillRect(0,32,256,5),c.fillStyle="#efeae0";for(let _=0;_<256;_+=16)c.fillRect(_+2,36,9,19);const f=Ge(new de(u),!0);f.repeat.set(16,1);const g=ue(512,384),x=ue(512,384),p=g.getContext("2d"),m=x.getContext("2d");p.fillStyle="#6f472c",p.fillRect(0,0,512,384),m.fillStyle="#707070",m.fillRect(0,0,512,384);const S=32,y=512/S;for(let _=0;_<S;_++){const b=_*y,D=.88+i()*.24,F=Math.min(255,Math.round(126*D)),U=Math.min(255,Math.round(82*D)),k=Math.min(255,Math.round(52*D));p.fillStyle=`rgb(${F},${U},${k})`,p.fillRect(b+1,0,y-2.5,384),p.fillStyle="rgba(28, 16, 8, 0.55)",p.fillRect(b+y-2,0,2,384),m.fillStyle="#c8c8c8",m.fillRect(b+1,0,y-2.5,384),m.fillStyle="#242424",m.fillRect(b+y-2,0,2,384)}p.fillStyle="#26170d",p.fillRect(253,0,6,384);const M=p.createLinearGradient(0,310,0,384);M.addColorStop(0,"rgba(0,0,0,0)"),M.addColorStop(1,"rgba(20,14,10,0.38)"),p.fillStyle=M,p.fillRect(0,310,512,74),p.fillStyle="#737679";for(const _ of[76,300])p.fillRect(0,_,130,12),p.fillRect(382,_,130,12),p.fillStyle="#404244",p.fillRect(0,_+10,130,3),p.fillRect(382,_+10,130,3),p.fillStyle="#737679";const C=new de(g);C.colorSpace=en,C.anisotropy=8;const T=new de(x),A=ue(256,160),R=A.getContext("2d");R.clearRect(0,0,256,160),R.fillStyle="#9b9a94",R.beginPath(),R.moveTo(18,160),R.lineTo(14,108),R.quadraticCurveTo(40,74,82,82),R.quadraticCurveTo(118,52,162,66),R.quadraticCurveTo(212,58,224,106),R.quadraticCurveTo(240,132,236,160),R.closePath(),R.fill();for(let _=0;_<900;_++){const b=20+i()*210,D=65+i()*94;R.fillStyle=i()>.5?"rgba(215,212,202,0.12)":"rgba(65,64,60,0.16)",R.fillRect(b,D,2.5,2.5)}const w=new de(A);return w.colorSpace=en,{c01Stucco:{map:r,bumpMap:a},c01FriezeMat:new yt({map:d,roughness:.88,metalness:0}),c01DentilMat:new yt({map:f,transparent:!0,alphaTest:.25,roughness:.85,metalness:0}),c01CreamPlaster:new yt({color:15525852,roughness:.85,metalness:.01}),c01WarmWood:new yt({color:8080170,roughness:.72,metalness:.04}),c01BlueTrim:new yt({color:2506598,roughness:.8,metalness:.05}),c01GarageGateMat:new yt({map:C,bumpMap:T,bumpScale:.06,roughness:.78,metalness:.06}),c01WeatheredPatchMat:new yt({map:w,transparent:!0,depthWrite:!1,roughness:.96,metalness:0}),c01PlaqueMat:N1()}}function N1(){const i=ue(128,84),t=i.getContext("2d");t.fillStyle="#f2ead8",t.fillRect(0,0,128,84),t.strokeStyle="#3d5875",t.lineWidth=6,t.strokeRect(5,5,118,74),t.fillStyle="#2d455e",t.font="bold 28px Georgia, serif",t.textAlign="center",t.fillText("Nº 22",64,52);const e=new de(i);return e.colorSpace=en,new yt({map:e,roughness:.55,metalness:.05})}function O1(){const i=xi(2101894),t=512,e=ue(t,t),n=ue(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#aba69a",o.fillRect(0,0,t,t),s.fillStyle="#3c3c3c",s.fillRect(0,0,t,t);const r=[[140,144,148],[154,152,144],[168,159,142],[176,158,128],[130,134,138],[162,160,152]];let a=0;for(;a<t;){const Y=18+Math.floor(i()*19),E=2.6+i()*1.4;let H=-i()*44;for(;H<t+44;){const $=22+i()*54,Q=(i()-.5)*4.5,at=(i()-.5)*2.5,St=r[Math.floor(i()*r.length)],_t=.88+i()*.22,wt=Math.min(255,Math.max(0,Math.round(St[0]*_t))),Ut=Math.min(255,Math.max(0,Math.round(St[1]*_t))),Lt=Math.min(255,Math.max(0,Math.round(St[2]*_t))),kt=Math.round(148+i()*92),Ft=Zt=>{const qt=H+Zt+E*.5,fe=a+at+E*.5,oe=Math.max(10,$-E),Ee=Math.max(10,Y-E+Q),Le=2.5+i()*3.5;o.beginPath(),o.roundRect(qt,fe,oe,Ee,Le),o.fillStyle=`rgb(${wt},${Ut},${Lt})`,o.fill();const Xe=o.createLinearGradient(qt,fe,qt,fe+Ee);Xe.addColorStop(0,"rgba(255,252,242,0.14)"),Xe.addColorStop(.68,"rgba(0,0,0,0)"),Xe.addColorStop(1,"rgba(22,22,20,0.24)"),o.fillStyle=Xe,o.fill(),s.beginPath(),s.roundRect(qt,fe,oe,Ee,Le),s.fillStyle=`rgb(${kt},${kt},${kt})`,s.fill()};Ft(0),H<0&&Ft(t),H+$>t&&Ft(-t),H+=$}a+=Y}for(let Y=0;Y<4200;Y++){const E=i()*t,H=i()*t,$=.04+i()*.07;o.fillStyle=i()>.5?`rgba(255,250,238,${$})`:`rgba(26,26,24,${$})`,o.fillRect(E,H,1.6,1.6)}const l=Ge(new de(e),!0),h=Ge(new de(n),!1),d=ue(512,512),u=ue(512,512),c=d.getContext("2d"),f=u.getContext("2d");c.fillStyle="#363f47",c.fillRect(0,0,512,512),f.fillStyle="#404040",f.fillRect(0,0,512,512);const g=20,x=14,p=512/g,m=512/x;for(let Y=0;Y<x;Y++)for(let E=0;E<g;E++){const H=E*p,$=Y*m,Q=.88+i()*.24,at=Math.round(62*Q),St=Math.round(72*Q),_t=Math.round(80*Q),wt=c.createLinearGradient(H,$,H+p,$);wt.addColorStop(0,`rgb(${at-14},${St-15},${_t-16})`),wt.addColorStop(.5,`rgb(${at+12},${St+14},${_t+16})`),wt.addColorStop(1,`rgb(${at-16},${St-17},${_t-18})`),c.fillStyle=wt,c.fillRect(H,$,p,m-1.5),c.fillStyle="rgba(12,16,20,0.48)",c.fillRect(H,$+m-3,p,3);const Ut=f.createLinearGradient(H,$,H+p,$);Ut.addColorStop(0,"#363636"),Ut.addColorStop(.5,"#e8e8e8"),Ut.addColorStop(1,"#363636"),f.fillStyle=Ut,f.fillRect(H,$,p,m-2)}const S=Ge(new de(d),!0),y=Ge(new de(u),!1),M=ue(256,256),C=ue(256,256),T=M.getContext("2d"),A=C.getContext("2d");T.fillStyle="#703d24",T.fillRect(0,0,256,256),A.fillStyle="#404040",A.fillRect(0,0,256,256);const R=28,w=256/R;for(let Y=0;Y<R;Y++){const E=Y*w,H=.9+i()*.2;T.fillStyle=`rgb(${Math.round(145*H)},${Math.round(82*H)},${Math.round(52*H)})`,T.fillRect(0,E+1,256,w-2.2),T.fillStyle="rgba(32,14,8,0.55)",T.fillRect(0,E+w-1.8,256,1.8),A.fillStyle="#d4d4d4",A.fillRect(0,E+1,256,w-2.2)}const _=new de(M);_.colorSpace=en;const b=new de(C),D=ue(256,128),F=D.getContext("2d");F.fillStyle="#788e71",F.fillRect(0,0,256,128);for(let Y=0;Y<20;Y++){const E=Y*6.4,H=.92+i()*.16;F.fillStyle=`rgb(${Math.round(142*H)},${Math.round(166*H)},${Math.round(134*H)})`,F.fillRect(0,E+.8,256,4.4),F.fillStyle="rgba(42,56,38,0.45)",F.fillRect(0,E+5.2,256,1.2)}F.fillStyle="#5c6b56",F.fillRect(52,0,5,128),F.fillRect(199,0,5,128);const U=new de(D);U.colorSpace=en;const k=ue(256,256),W=k.getContext("2d");W.fillStyle="#c97324",W.fillRect(0,0,256,256);const O=12,B=256/O;for(let Y=0;Y<O;Y++){const E=.9+i()*.2;W.fillStyle=`rgb(${Math.min(255,Math.round(201*E))},${Math.min(255,Math.round(115*E))},${Math.min(255,Math.round(36*E))})`,W.fillRect(Y*B+1,0,B-2.2,256),W.fillStyle="rgba(72, 34, 10, 0.42)",W.fillRect(Y*B+B-2.2,0,2.2,256)}const X=new de(k);X.colorSpace=en,X.wrapS=Ei,X.wrapT=Ei;const et=ue(512,512),ot=ue(512,512),dt=et.getContext("2d"),K=ot.getContext("2d");dt.fillStyle="#9fa19e",dt.fillRect(0,0,512,512),K.fillStyle="#808080",K.fillRect(0,0,512,512);for(let Y=0;Y<85;Y++){const E=i()*512,H=i()*512,$=32+i()*88,Q=dt.createRadialGradient(E,H,4,E,H,$),at=i()>.5?"rgba(195,197,192,0.14)":i()>.35?"rgba(118,120,115,0.16)":"rgba(92,102,80,0.10)";Q.addColorStop(0,at),Q.addColorStop(1,"rgba(0,0,0,0)"),dt.fillStyle=Q,dt.fillRect(E-$,H-$,$*2,$*2)}for(let Y=0;Y<42;Y++){const E=i()*512,H=2+i()*9,$=90+i()*280,Q=i()*(512-$*.3),at=dt.createLinearGradient(E,Q,E,Q+$);at.addColorStop(0,"rgba(72,74,70,0.16)"),at.addColorStop(.7,"rgba(72,74,70,0.06)"),at.addColorStop(1,"rgba(0,0,0,0)"),dt.fillStyle=at,dt.fillRect(E,Q,H,$)}for(let Y=0;Y<4600;Y++){const E=i()*512,H=i()*512,$=.04+i()*.07;dt.fillStyle=i()>.5?`rgba(232,232,228,${$})`:`rgba(54,55,52,${$})`,dt.fillRect(E,H,1.8,1.8);const Q=Math.round(108+i()*44);K.fillStyle=`rgb(${Q},${Q},${Q})`,K.fillRect(E,H,1.8,1.8)}const V=Ge(new de(et),!0),lt=Ge(new de(ot),!1),j=ue(512,512),ft=ue(512,512),Mt=j.getContext("2d"),Dt=ft.getContext("2d");Mt.fillStyle="#9b9992",Mt.fillRect(0,0,512,512),Dt.fillStyle="#808080",Dt.fillRect(0,0,512,512);for(let Y=0;Y<70;Y++){const E=i()*512,H=i()*512,$=28+i()*76,Q=Mt.createRadialGradient(E,H,4,E,H,$);Q.addColorStop(0,i()>.5?"rgba(182,178,168,0.16)":"rgba(98,96,88,0.15)"),Q.addColorStop(1,"rgba(0,0,0,0)"),Mt.fillStyle=Q,Mt.fillRect(E-$,H-$,$*2,$*2)}for(let Y=0;Y<5200;Y++){const E=i()*512,H=i()*512,$=.04+i()*.06;Mt.fillStyle=i()>.5?`rgba(220,218,210,${$})`:`rgba(52,50,46,${$})`,Mt.fillRect(E,H,2,2);const Q=Math.round(104+i()*52);Dt.fillStyle=`rgb(${Q},${Q},${Q})`,Dt.fillRect(E,H,2,2)}const Ct=Ge(new de(j),!0),It=Ge(new de(ft),!1),xt=ue(256,256),q=xt.getContext("2d");q.fillStyle="#5e493e",q.fillRect(0,0,256,256);const L=4,ht=256/L;for(let Y=0;Y<L;Y++)for(let E=0;E<L;E++){const H=.91+i()*.16,$=Math.min(255,Math.round(200*H)),Q=Math.min(255,Math.round(122*H)),at=Math.min(255,Math.round(82*H));q.fillStyle=`rgb(${$},${Q},${at})`,q.fillRect(E*ht+3,Y*ht+3,ht-6,ht-6),q.fillStyle="rgba(255,220,190,0.08)",q.fillRect(E*ht+4,Y*ht+4,ht-8,8)}const ut=Ge(new de(xt),!0);ut.repeat.set(3.5,2.2);const Tt=ue(512,512),Rt=ue(512,512),Gt=Tt.getContext("2d"),Bt=Rt.getContext("2d");Gt.fillStyle="#564f47",Gt.fillRect(0,0,512,512),Bt.fillStyle="#383838",Bt.fillRect(0,0,512,512);const N=16,P=11,it=512/N,gt=512/P;for(let Y=0;Y<P;Y++)for(let E=0;E<N;E++){const H=E*it,$=Y*gt,Q=.88+i()*.24,at=Math.round(132*Q),St=Math.round(122*Q),_t=Math.round(112*Q),wt=Gt.createLinearGradient(H,$,H+it,$);wt.addColorStop(0,`rgb(${at-24},${St-22},${_t-20})`),wt.addColorStop(.48,`rgb(${at+16},${St+14},${_t+12})`),wt.addColorStop(1,`rgb(${at-26},${St-24},${_t-22})`),Gt.fillStyle=wt,Gt.fillRect(H,$,it-1,gt-2),i()>.78&&(Gt.fillStyle=`rgba(98,108,68,${.12+i()*.16})`,Gt.fillRect(H+3,$+2,it*.55,gt*.5)),Gt.fillStyle="rgba(22,18,15,0.52)",Gt.fillRect(H,$+gt-3.5,it,3.5);const Ut=Bt.createLinearGradient(H,$,H+it,$);Ut.addColorStop(0,"#444444"),Ut.addColorStop(.5,"#e8e8e8"),Ut.addColorStop(1,"#444444"),Bt.fillStyle=Ut,Bt.fillRect(H,$,it-1,gt-2)}const bt=Ge(new de(Tt),!0),mt=Ge(new de(Rt),!1),Jt=ue(256,256),Nt=Jt.getContext("2d");Nt.fillStyle="#382a20",Nt.fillRect(0,0,256,256),Nt.fillStyle="#dcdad2",Nt.fillRect(14,14,228,228);for(const Y of[14,134]){const H=Nt.createLinearGradient(Y,0,Y+108,0);H.addColorStop(0,"#bebcb4"),H.addColorStop(.18,"#eceae3"),H.addColorStop(.36,"#cbcac2"),H.addColorStop(.54,"#f0eee8"),H.addColorStop(.72,"#c8c6be"),H.addColorStop(.88,"#e8e6de"),H.addColorStop(1,"#b6b4ac"),Nt.fillStyle=H,Nt.fillRect(Y,14,108,228);const $=Nt.createLinearGradient(0,14,0,74);$.addColorStop(0,"rgba(60,64,70,0.22)"),$.addColorStop(1,"rgba(60,64,70,0)"),Nt.fillStyle=$,Nt.fillRect(Y,14,108,60)}Nt.fillStyle="#3a2b20",Nt.fillRect(122,10,12,236);const $t=new de(Jt);$t.colorSpace=en;const ae=ue(512,512),Et=ue(512,512),Wt=ae.getContext("2d"),Xt=Et.getContext("2d");Wt.fillStyle="#7b7466",Wt.fillRect(0,0,512,512),Xt.fillStyle="#383838",Xt.fillRect(0,0,512,512);const se=[[168,162,148],[182,174,158],[152,146,134],[175,166,148],[142,138,126]];let Vt=0;for(;Vt<512;){const Y=48+Math.floor(i()*34);let E=-i()*48;for(;E<560;){const H=52+i()*68,$=se[Math.floor(i()*se.length)],Q=.9+i()*.18,at=St=>{const _t=E+St+3,wt=Vt+3,Ut=Math.max(20,H-6),Lt=Math.max(20,Y-6);Wt.beginPath(),Wt.moveTo(_t+i()*6,wt+i()*5),Wt.lineTo(_t+Ut-i()*6,wt+i()*5),Wt.lineTo(_t+Ut-i()*5,wt+Lt-i()*6),Wt.lineTo(_t+i()*5,wt+Lt-i()*6),Wt.closePath(),Wt.fillStyle=`rgb(${Math.round($[0]*Q)},${Math.round($[1]*Q)},${Math.round($[2]*Q)})`,Wt.fill(),Xt.beginPath(),Xt.roundRect(_t,wt,Ut,Lt,6);const kt=Math.round(150+i()*70);Xt.fillStyle=`rgb(${kt},${kt},${kt})`,Xt.fill()};at(0),E<0&&at(512),E+H>512&&at(-512),E+=H}Vt+=Y}const pt=Ge(new de(ae),!0),Ot=Ge(new de(Et),!1),Ht=ue(512,512),G=Ht.getContext("2d");G.fillStyle="#5a8e36",G.fillRect(0,0,512,512);for(let Y=0;Y<8;Y++)G.fillStyle=Y%2===0?"rgba(116,166,64,0.16)":"rgba(54,96,30,0.14)",G.fillRect(Y*64,0,64,512);for(let Y=0;Y<45;Y++){const E=i()*512,H=i()*512,$=35+i()*75,Q=G.createRadialGradient(E,H,4,E,H,$);Q.addColorStop(0,i()>.5?"rgba(128,176,66,0.14)":"rgba(48,88,28,0.14)"),Q.addColorStop(1,"rgba(0,0,0,0)"),G.fillStyle=Q,G.fillRect(E-$,H-$,$*2,$*2)}for(let Y=0;Y<6e3;Y++){const E=i()*512,H=i()*512;G.fillStyle=i()>.48?"rgba(148,198,82,0.22)":"rgba(38,72,22,0.24)",G.fillRect(E,H,1.5+i()*2,2.5+i()*4.5)}const st=Ge(new de(Ht),!0),J=ue(512,512),rt=ue(512,512),nt=J.getContext("2d"),vt=rt.getContext("2d");nt.fillStyle="#243a1a",nt.fillRect(0,0,512,512),vt.fillStyle="#404040",vt.fillRect(0,0,512,512);const Pt=["#1e3d14","#2d591e","#3e7326","#579231","#6fa83d"];for(let Y=0;Y<2400;Y++){const E=i()*512,H=i()*512,$=7+i()*14,Q=(at,St)=>{nt.save(),nt.translate(E+at,H+St),nt.rotate(i()*Math.PI*2),nt.fillStyle=Pt[Math.floor(i()*Pt.length)],nt.beginPath(),nt.moveTo(0,-$),nt.bezierCurveTo($*.9,-$*.35,$*.85,$*.72,0,$*.95),nt.bezierCurveTo(-$*.85,$*.72,-$*.9,-$*.35,0,-$),nt.fill(),nt.restore();const _t=130+Math.floor(i()*115);vt.fillStyle=`rgb(${_t},${_t},${_t})`,vt.beginPath(),vt.arc(E+at,H+St,$*.65,0,Math.PI*2),vt.fill()};Q(0,0),E<20&&Q(512,0),E>492&&Q(-512,0),H<20&&Q(0,512),H>492&&Q(0,-512)}const ne=Ge(new de(J),!0),Kt=Ge(new de(rt),!1),jt=ue(512,512),_e=ue(512,512),Qt=jt.getContext("2d"),he=_e.getContext("2d");Qt.clearRect(0,0,512,512),he.fillStyle="#404040",he.fillRect(0,0,512,512);for(let Y=0;Y<1800;Y++){const E=i()*Math.PI*2,H=Math.pow(i(),.68)*198,$=256+Math.cos(E)*H*(1+.12*Math.sin(E*3)),Q=256+Math.sin(E)*H*(.94+.1*Math.cos(E*2));if($<26||$>486||Q<26||Q>486)continue;const at=9+i()*16,St=Pt[Math.floor(i()*Pt.length)];Qt.save(),Qt.translate($,Q),Qt.rotate(i()*Math.PI*2),Qt.fillStyle=St,Qt.beginPath(),Qt.moveTo(0,-at),Qt.lineTo(at*.42,-at*.25),Qt.lineTo(at*.95,-at*.05),Qt.lineTo(at*.52,at*.45),Qt.lineTo(0,at*.92),Qt.lineTo(-at*.52,at*.45),Qt.lineTo(-at*.95,-at*.05),Qt.lineTo(-at*.42,-at*.25),Qt.closePath(),Qt.fill(),Qt.restore();const _t=135+Math.floor(i()*110);he.fillStyle=`rgb(${_t},${_t},${_t})`,he.beginPath(),he.arc($,Q,at*.6,0,Math.PI*2),he.fill()}const ge=new de(jt);ge.colorSpace=en,ge.anisotropy=8;const ie=new de(_e),re=ue(512,512),Se=ue(512,512),Ce=re.getContext("2d"),Yt=Se.getContext("2d");Ce.fillStyle="#574b3f",Ce.fillRect(0,0,512,512),Yt.fillStyle="#888888",Yt.fillRect(0,0,512,512);for(let Y=0;Y<160;Y++){const E=i()*512,H=3+i()*11,$=i()>.35;Ce.fillStyle=$?`rgba(38,31,24,${.32+i()*.36})`:`rgba(116,104,88,${.18+i()*.25})`,Yt.fillStyle=$?"rgb(42,42,42)":"rgb(185,185,185)";let Q=E;for(let at=0;at<512;at+=22)Q+=(i()-.5)*6,Ce.fillRect(Q,at,H,24),Yt.fillRect(Q,at,H,24)}const be=Ge(new de(re),!0),Me=Ge(new de(Se),!1),Re=ue(512,512),We=ue(512,512),At=Re.getContext("2d"),te=We.getContext("2d");At.clearRect(0,0,512,512),te.fillStyle="#404040",te.fillRect(0,0,512,512),At.strokeStyle="rgba(58,44,30,0.65)",At.lineWidth=5;for(let Y=0;Y<8;Y++){const E=Y/8*Math.PI*2+i()*.4;At.beginPath(),At.moveTo(256,256),At.quadraticCurveTo(256+Math.cos(E+.2)*90,256+Math.sin(E+.2)*90,256+Math.cos(E)*180,256+Math.sin(E)*180),At.stroke()}const ce=["#2f5a18","#467b21","#5f9a2b","#79b437","#90c447"];for(let Y=0;Y<650;Y++){const E=i()*Math.PI*2,H=Math.pow(i(),.58)*234,$=256+Math.cos(E)*H*(1+.14*Math.cos(E*4)),Q=256+Math.sin(E)*H*(1+.12*Math.sin(E*3));if($<12||$>500||Q<12||Q>500)continue;const at=13+i()*17,St=7+i()*10,_t=ce[Math.floor(i()*ce.length)];At.save(),At.translate($,Q),At.rotate(i()*Math.PI*2),At.fillStyle=_t,At.beginPath(),At.ellipse(0,0,at,St,0,0,Math.PI*2),At.fill(),At.strokeStyle="rgba(28,50,14,0.22)",At.lineWidth=1.2,At.beginPath(),At.moveTo(-at*.85,0),At.lineTo(at*.85,0),At.stroke(),At.restore();const wt=140+Math.floor(i()*105);te.fillStyle=`rgb(${wt},${wt},${wt})`,te.beginPath(),te.arc($,Q,at*.6,0,Math.PI*2),te.fill()}const Te=new de(Re);Te.colorSpace=en,Te.anisotropy=8;const ze=new de(We),Ne=ue(256,256),I=Ne.getContext("2d");I.clearRect(0,0,256,256);for(let Y=0;Y<180;Y++){const E=i()*Math.PI*2,H=Math.pow(i(),.7)*108,$=128+Math.cos(E)*H,Q=128+Math.sin(E)*H;I.fillStyle=Pt[Math.floor(i()*3)],I.beginPath(),I.ellipse($,Q,8+i()*6,6+i()*4,i()*Math.PI,0,Math.PI*2),I.fill()}const tt=["#8f62a8","#a97ec2","#c29ed6"];for(let Y=0;Y<240;Y++){const E=i()*Math.PI*2,H=Math.pow(i(),.65)*98,$=128+Math.cos(E)*H,Q=120+Math.sin(E)*H*.92;I.fillStyle=tt[Math.floor(i()*tt.length)],I.beginPath(),I.arc($,Q,4+i()*5.5,0,Math.PI*2),I.fill()}const ct=new de(Ne);return ct.colorSpace=en,ct.anisotropy=4,{c14Stone:{map:l,bumpMap:h},c14DarkRoof:{map:S,bumpMap:y},c14GreyPlaster:{map:V,bumpMap:lt},c14BridgeTileRoof:{map:bt,bumpMap:mt},c14CutStone:new yt({color:11249046,roughness:.87,metalness:.02}),c14ConcreteRamp:new yt({map:Ct,bumpMap:It,bumpScale:.06,roughness:.92,metalness:.01}),c14TerracottaTile:new yt({map:ut,roughness:.8,metalness:.02}),c14CurtainWindow:new yt({map:$t,roughness:.48,metalness:.08}),c14Flagstone:new yt({map:pt,bumpMap:Ot,bumpScale:.07,roughness:.94,metalness:.01}),c14GardenGrass:new yt({map:st,roughness:.94,metalness:0}),c14IvyWallMat:new yt({map:ne,bumpMap:Kt,bumpScale:.1,roughness:.9,metalness:0}),c14GardenIvyCard:new yt({map:ge,bumpMap:ie,bumpScale:.08,alphaTest:.25,transparent:!1,side:hn,roughness:.86,metalness:0}),c14TreeBark:new yt({map:be,bumpMap:Me,bumpScale:.14,roughness:.95,metalness:0}),c14TreeLeafCard:new yt({map:Te,bumpMap:ze,bumpScale:.07,alphaTest:.3,transparent:!1,side:hn,roughness:.84,metalness:0}),c14LilacBloomCard:new yt({map:ct,alphaTest:.25,transparent:!1,side:hn,roughness:.82,metalness:0}),c14RusticRailWood:new yt({color:5388583,roughness:.9,metalness:.02}),c14WarmSlats:new yt({map:_,bumpMap:b,bumpScale:.05,roughness:.78,metalness:.02}),c14SageBlind:new yt({map:U,roughness:.84,metalness:0}),c14SteelFlue:new yt({color:14476266,metalness:.85,roughness:.22}),c14BlueBeam:new yt({color:6782144,roughness:.72,metalness:.04}),c14BlueUnderside:new yt({color:9017796,roughness:.86,metalness:.01}),c14HoneyWood:new yt({map:X,roughness:.68,metalness:.04}),c14TimberLintel:new yt({color:8147762,roughness:.86,metalness:.02}),c14SkylightGlass:new yt({color:7308700,roughness:.16,metalness:.55}),c14CypressGreen:new yt({color:3496232,roughness:.88,metalness:0}),c14FlowerMix:new yt({color:13383730,roughness:.82,metalness:0}),c14FlowerViolet:new yt({color:9063308,roughness:.82,metalness:0}),c14DoghouseBlue:new yt({color:2779573,roughness:.7,metalness:.04})}}function z1(){const i=xi(1101894),t=512,e=ue(t,t),n=ue(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#dec18d",o.fillRect(0,0,t,t),s.fillStyle="#808080",s.fillRect(0,0,t,t);for(let W=0;W<60;W++){const O=i()*t,B=i()*t,X=42+i()*78,et=o.createRadialGradient(O,B,4,O,B,X),ot=i()>.45;et.addColorStop(0,ot?"rgba(232, 208, 162, 0.14)":"rgba(196, 162, 110, 0.14)"),et.addColorStop(1,"rgba(222, 193, 141, 0)"),o.fillStyle=et,o.fillRect(O-X,B-X,X*2,X*2)}for(let W=0;W<6e3;W++){const O=i()*t,B=i()*t,X=1+i()*1.8,et=.04+i()*.07;o.fillStyle=i()>.5?`rgba(244, 228, 192, ${et})`:`rgba(176, 144, 96, ${et})`,o.fillRect(O,B,X,X);const ot=i()>.5?138+Math.floor(i()*24):108+Math.floor(i()*20);s.fillStyle=`rgb(${ot},${ot},${ot})`,s.fillRect(O,B,X,X)}const r=Ge(new de(e),!0),a=Ge(new de(n),!1),l=512,h=ue(l,l),d=ue(l,l),u=h.getContext("2d"),c=d.getContext("2d");u.fillStyle="#9f8f74",u.fillRect(0,0,l,l),c.fillStyle="#3c3c3c",c.fillRect(0,0,l,l);const f=[[176,151,112],[194,168,125],[160,138,104],[184,158,116],[145,126,97],[202,179,138]];let g=0;for(;g<l;){const W=17+Math.floor(i()*19),O=2.4+i()*1.4;let B=-i()*44;for(;B<l+44;){const X=20+i()*52,et=(i()-.5)*4.2,ot=(i()-.5)*2.4,dt=f[Math.floor(i()*f.length)],K=.88+i()*.22,V=Math.min(255,Math.max(0,Math.round(dt[0]*K))),lt=Math.min(255,Math.max(0,Math.round(dt[1]*K))),j=Math.min(255,Math.max(0,Math.round(dt[2]*K))),ft=Math.round(145+i()*95),Mt=Dt=>{const Ct=B+Dt+O*.5,It=g+ot+O*.5,xt=Math.max(10,X-O),q=Math.max(10,W-O+et),L=2.2+i()*3.2;u.beginPath(),u.roundRect(Ct,It,xt,q,L),u.fillStyle=`rgb(${V},${lt},${j})`,u.fill();const ht=u.createLinearGradient(Ct,It,Ct,It+q);ht.addColorStop(0,"rgba(255,248,228,0.16)"),ht.addColorStop(.68,"rgba(0,0,0,0)"),ht.addColorStop(1,"rgba(38,28,16,0.24)"),u.fillStyle=ht,u.fill(),c.beginPath(),c.roundRect(Ct,It,xt,q,L),c.fillStyle=`rgb(${ft},${ft},${ft})`,c.fill()};Mt(0),B<0&&Mt(l),B+X>l&&Mt(-l),B+=X}g+=W}for(let W=0;W<4200;W++){const O=i()*l,B=i()*l,X=.04+i()*.07;u.fillStyle=i()>.5?`rgba(255,248,228,${X})`:`rgba(42,32,18,${X})`,u.fillRect(O,B,1.6,1.6)}const x=Ge(new de(h),!0),p=Ge(new de(d),!1),m=ue(512,64),S=m.getContext("2d");S.fillStyle="#f1eee6",S.fillRect(0,0,512,64),S.fillStyle="#cbc5b8",S.fillRect(0,0,512,5),S.fillRect(0,59,512,5);for(let W=0;W<512;W+=32)S.fillStyle="#d5cfc2",S.beginPath(),S.moveTo(W+16,14),S.lineTo(W+28,32),S.lineTo(W+16,50),S.lineTo(W+4,32),S.closePath(),S.fill(),S.fillStyle="#f1eee6",S.beginPath(),S.arc(W+16,32,5,0,Math.PI*2),S.fill();const y=Ge(new de(m),!0);y.repeat.set(10,1);const M=ue(256,64),C=M.getContext("2d");C.clearRect(0,0,256,64),C.fillStyle="#f1eee6",C.fillRect(0,0,256,30),C.fillStyle="#cbc5b8",C.fillRect(0,26,256,4);for(let W=0;W<256;W+=14)C.fillStyle="#f1eee6",C.fillRect(W+2,30,8,24),C.fillStyle="#b9b2a4",C.fillRect(W+2,52,8,4);const T=Ge(new de(M),!0);T.repeat.set(20,1);const A=ue(512,384),R=A.getContext("2d"),w=R.createLinearGradient(0,0,0,384);w.addColorStop(0,"#475662"),w.addColorStop(.28,"#627380"),w.addColorStop(.65,"#8495a1"),w.addColorStop(1,"#7a8b96"),R.fillStyle=w,R.fillRect(0,0,512,384);const _=R.createLinearGradient(0,0,88,0);_.addColorStop(0,"#8c9da9"),_.addColorStop(1,"rgba(71, 86, 98, 0)"),R.fillStyle=_,R.fillRect(0,0,88,384);const b=R.createLinearGradient(512,0,424,0);b.addColorStop(0,"#8c9da9"),b.addColorStop(1,"rgba(71, 86, 98, 0)"),R.fillStyle=b,R.fillRect(424,0,88,384),R.fillStyle="rgba(22, 30, 36, 0.35)",R.fillRect(72,118,368,266);for(const W of[104,294]){R.fillStyle="#2a1d15",R.fillRect(W,128,114,256),R.fillStyle="#172028",R.fillRect(W+12,146,41,148),R.fillRect(W+61,146,41,148);const O=R.createLinearGradient(W+12,146,W+53,294);O.addColorStop(0,"rgba(160,185,205,0.16)"),O.addColorStop(.5,"rgba(255,255,255,0.03)"),O.addColorStop(1,"rgba(10,16,22,0)"),R.fillStyle=O,R.fillRect(W+12,146,41,148),R.fillRect(W+61,146,41,148),R.fillStyle="#2a1d15",R.fillRect(W+12,222,90,6),R.fillStyle="#221710",R.fillRect(W+14,308,86,62)}R.fillStyle="#53626d",R.fillRect(218,118,76,266);const D=new de(A);D.colorSpace=en,D.anisotropy=8;const F=ue(128,64),U=F.getContext("2d");U.fillStyle="#e2d7c2",U.fillRect(0,0,128,64),U.strokeStyle="#9c9282",U.lineWidth=4,U.strokeRect(3,3,122,58),U.fillStyle="#2c241d",U.font="bold 38px Georgia, serif",U.textAlign="center",U.textBaseline="middle",U.fillText("11A",64,34);const k=new de(F);return k.colorSpace=en,{c12OchrePlaster:{map:r,bumpMap:a},c12WarmStone:{map:x,bumpMap:p},c12WhiteTrim:new yt({color:15855334,roughness:.84,metalness:.01}),c12QuoinRed:new yt({color:11025192,roughness:.86,metalness:.01}),c12RevealBlueGrey:new yt({color:9281194,roughness:.88,metalness:.01}),c12ImpostaMat:new yt({map:y,roughness:.84,metalness:.01}),c12DentilMat:new yt({map:T,transparent:!0,alphaTest:.25,roughness:.84,metalness:0}),c12LoggiaVaultMat:new yt({map:D,roughness:.78,metalness:.04}),c12Plaque11A:new yt({map:k,roughness:.65,metalness:.02}),c12GutterMetal:new yt({color:11975614,roughness:.42,metalness:.55}),c12DarkTimber:new yt({color:4927519,roughness:.82,metalness:.03}),c12DoorStone:new yt({color:11314326,roughness:.88,metalness:.02})}}function B1(){const i=xi(401894),t=512,e=ue(t,t),n=ue(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#f1ede1",o.fillRect(0,0,t,t),s.fillStyle="#808080",s.fillRect(0,0,t,t);for(let U=0;U<55;U++){const k=i()*t,W=i()*t,O=44+i()*82,B=o.createRadialGradient(k,W,4,k,W,O),X=i()>.45;B.addColorStop(0,X?"rgba(255, 252, 244, 0.16)":"rgba(220, 213, 198, 0.16)"),B.addColorStop(1,"rgba(241, 237, 225, 0)"),o.fillStyle=B,o.fillRect(k-O,W-O,O*2,O*2)}for(let U=0;U<4500;U++){const k=i()*t,W=i()*t,O=1+i()*1.6,B=.03+i()*.05;o.fillStyle=i()>.5?`rgba(255,253,248,${B})`:`rgba(196,188,172,${B})`,o.fillRect(k,W,O,O);const X=i()>.5?136+Math.floor(i()*18):112+Math.floor(i()*16);s.fillStyle=`rgb(${X},${X},${X})`,s.fillRect(k,W,O,O)}const r=Ge(new de(e),!0),a=Ge(new de(n),!1),l=ue(t,t),h=ue(t,t),d=l.getContext("2d"),u=h.getContext("2d");d.fillStyle="#b77c69",d.fillRect(0,0,t,t),u.fillStyle="#808080",u.fillRect(0,0,t,t);for(let U=0;U<70;U++){const k=i()*t,W=i()*t,O=32+i()*64,B=d.createRadialGradient(k,W,4,k,W,O),X=i()>.45;B.addColorStop(0,X?"rgba(202, 146, 126, 0.2)":"rgba(150, 96, 80, 0.2)"),B.addColorStop(1,"rgba(183, 124, 105, 0)"),d.fillStyle=B,d.fillRect(k-O,W-O,O*2,O*2)}for(let U=0;U<14e3;U++){const k=i()*t,W=i()*t,O=1.2+i()*2.8,B=i();B>.62?(d.fillStyle=`rgba(216, 166, 146, ${.18+i()*.22})`,u.fillStyle=`rgb(${195+Math.floor(i()*50)},${195+Math.floor(i()*50)},${195+Math.floor(i()*50)})`):B<.35?(d.fillStyle=`rgba(128, 78, 66, ${.2+i()*.22})`,u.fillStyle=`rgb(${48+Math.floor(i()*48)},${48+Math.floor(i()*48)},${48+Math.floor(i()*48)})`):(d.fillStyle=`rgba(176, 118, 100, ${.16+i()*.16})`,u.fillStyle=`rgb(${120+Math.floor(i()*35)},${120+Math.floor(i()*35)},${120+Math.floor(i()*35)})`),d.fillRect(k,W,O,O),u.fillRect(k,W,O,O)}const c=Ge(new de(l),!0),f=Ge(new de(h),!1),g=ue(256,256),x=g.getContext("2d");x.fillStyle="#8b684d",x.fillRect(0,0,256,256);const p=26,m=256/p;for(let U=0;U<p;U++){const k=U*m,W=.92+i()*.16;x.fillStyle=`rgb(${Math.round(150*W)},${Math.round(115*W)},${Math.round(88*W)})`,x.fillRect(0,k+1,256,m-2.2),x.fillStyle="rgba(42, 26, 16, 0.45)",x.fillRect(0,k+m-1.6,256,1.6)}const S=new de(g);S.colorSpace=en;const y=ue(256,384),M=y.getContext("2d");M.fillStyle="#cfc8bc",M.fillRect(0,0,256,384);const C=8,T=256/C;for(let U=0;U<C;U++){const k=.95+i()*.1;M.fillStyle=`rgb(${Math.round(207*k)},${Math.round(200*k)},${Math.round(188*k)})`,M.fillRect(U*T+1,0,T-2,384),M.fillStyle="rgba(85, 78, 68, 0.35)",M.fillRect(U*T+T-2,0,2,384)}M.fillStyle="rgba(55, 48, 40, 0.55)",M.fillRect(126,0,4,384),M.fillStyle="#33302d",M.fillRect(108,188,10,32),M.fillRect(138,188,10,32);const A=new de(y);A.colorSpace=en;const R=ue(256,128),w=R.getContext("2d");w.fillStyle="#efe6d4",w.fillRect(0,0,256,128),w.strokeStyle="#8a5f42",w.lineWidth=10,w.strokeRect(5,5,246,118),w.strokeStyle="#b98f6d",w.lineWidth=3,w.strokeRect(14,14,228,100),w.fillStyle="#5b3a24",w.font="italic bold 36px Georgia, serif",w.textAlign="center",w.textBaseline="middle",w.fillText("Casa",128,46),w.font="italic bold 42px Georgia, serif",w.fillText("Tomás",128,86);const _=new de(R);_.colorSpace=en;const b=ue(96,64),D=b.getContext("2d");D.fillStyle="#2d2a26",D.fillRect(0,0,96,64),D.strokeStyle="#dfd8ca",D.lineWidth=4,D.strokeRect(4,4,88,56),D.fillStyle="#f5f0e6",D.font="bold 40px Georgia, serif",D.textAlign="center",D.textBaseline="middle",D.fillText("4",48,34);const F=new de(b);return F.colorSpace=en,{c15IvoryStucco:{map:r,bumpMap:a},c15SalmonPlinth:{map:c,bumpMap:f},c15EaveSoffit:new yt({color:11893592,roughness:.86,metalness:.01}),c15CorbelWood:new yt({color:6964784,roughness:.84,metalness:.02}),c15ColumnWhite:new yt({color:16052712,roughness:.68,metalness:.02}),c15PorchConcrete:new yt({color:11512220,roughness:.92,metalness:.02}),c15LightWood:new yt({color:10187855,roughness:.78,metalness:.02}),c15RolledBlind:new yt({map:S,roughness:.82,metalness:.02}),c15PaleDoor:new yt({map:A,roughness:.76,metalness:.02}),c15NamePlaque:new yt({map:_,roughness:.52,metalness:.04}),c15NumberPlaque:new yt({map:F,roughness:.6,metalness:.08}),c15Foliage:new yt({color:4548918,roughness:.88,metalness:0}),c15PotClay:new yt({color:11556924,roughness:.85,metalness:.01})}}function G1(){const i=xi(701894),t=512,e=ue(t,t),n=ue(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#8f887b",o.fillRect(0,0,t,t),s.fillStyle="#3c3c3c",s.fillRect(0,0,t,t);const r=[[148,144,132],[162,155,138],[134,132,124],[170,158,136],[122,120,114],[156,152,140]];let a=0;for(;a<t;){const L=18+Math.floor(i()*18),ht=2.5+i()*1.4;let ut=-i()*42;for(;ut<t+42;){const Tt=22+i()*50,Rt=(i()-.5)*4,Gt=(i()-.5)*2.2,Bt=r[Math.floor(i()*r.length)],N=.88+i()*.22,P=Math.min(255,Math.max(0,Math.round(Bt[0]*N))),it=Math.min(255,Math.max(0,Math.round(Bt[1]*N))),gt=Math.min(255,Math.max(0,Math.round(Bt[2]*N))),bt=Math.round(145+i()*92),mt=Jt=>{const Nt=ut+Jt+ht*.5,$t=a+Gt+ht*.5,ae=Math.max(10,Tt-ht),Et=Math.max(10,L-ht+Rt),Wt=2.5+i()*3.2;o.beginPath(),o.roundRect(Nt,$t,ae,Et,Wt),o.fillStyle=`rgb(${P},${it},${gt})`,o.fill();const Xt=o.createLinearGradient(Nt,$t,Nt,$t+Et);Xt.addColorStop(0,"rgba(255,252,240,0.14)"),Xt.addColorStop(.68,"rgba(0,0,0,0)"),Xt.addColorStop(1,"rgba(22,22,18,0.24)"),o.fillStyle=Xt,o.fill(),s.beginPath(),s.roundRect(Nt,$t,ae,Et,Wt),s.fillStyle=`rgb(${bt},${bt},${bt})`,s.fill()};mt(0),ut<0&&mt(t),ut+Tt>t&&mt(-t),ut+=Tt}a+=L}for(let L=0;L<4e3;L++){const ht=i()*t,ut=i()*t,Tt=.04+i()*.07;o.fillStyle=i()>.5?`rgba(255,250,238,${Tt})`:`rgba(26,24,20,${Tt})`,o.fillRect(ht,ut,1.6,1.6)}const l=Ge(new de(e),!0),h=Ge(new de(n),!1),d=ue(512,512),u=ue(512,512),c=d.getContext("2d"),f=u.getContext("2d");c.fillStyle="#5e6a73",c.fillRect(0,0,512,512),f.fillStyle="#808080",f.fillRect(0,0,512,512);for(let L=0;L<60;L++){const ht=i()*512,ut=i()*512,Tt=36+i()*72,Rt=c.createRadialGradient(ht,ut,4,ht,ut,Tt);Rt.addColorStop(0,i()>.5?"rgba(116, 130, 140, 0.16)":"rgba(66, 76, 84, 0.18)"),Rt.addColorStop(1,"rgba(94, 106, 115, 0)"),c.fillStyle=Rt,c.fillRect(ht-Tt,ut-Tt,Tt*2,Tt*2)}for(let L=0;L<8e3;L++){const ht=i()*512,ut=i()*512,Tt=1+i()*2.2;c.fillStyle=i()>.5?"rgba(155,168,176,0.06)":"rgba(42,48,54,0.08)",c.fillRect(ht,ut,Tt,Tt);const Rt=i()>.5?145:108;f.fillStyle=`rgb(${Rt},${Rt},${Rt})`,f.fillRect(ht,ut,Tt,Tt)}const g=Ge(new de(d),!0),x=Ge(new de(u),!1),p=ue(512,512),m=ue(512,512),S=p.getContext("2d"),y=m.getContext("2d");S.fillStyle="#d79944",S.fillRect(0,0,512,512),y.fillStyle="#808080",y.fillRect(0,0,512,512);for(let L=0;L<65;L++){const ht=i()*512,ut=i()*512,Tt=40+i()*80,Rt=S.createRadialGradient(ht,ut,4,ht,ut,Tt);Rt.addColorStop(0,i()>.45?"rgba(232, 174, 88, 0.18)":"rgba(182, 122, 46, 0.18)"),Rt.addColorStop(1,"rgba(215, 153, 68, 0)"),S.fillStyle=Rt,S.fillRect(ht-Tt,ut-Tt,Tt*2,Tt*2)}for(let L=0;L<6e3;L++){const ht=i()*512,ut=i()*512;S.fillStyle=i()>.5?"rgba(248, 214, 150, 0.06)":"rgba(148, 96, 30, 0.07)",S.fillRect(ht,ut,1.6,1.6);const Tt=i()>.5?140:112;y.fillStyle=`rgb(${Tt},${Tt},${Tt})`,y.fillRect(ht,ut,1.6,1.6)}const M=Ge(new de(p),!0),C=Ge(new de(m),!1),T=ue(512,512),A=ue(512,512),R=T.getContext("2d"),w=A.getContext("2d");R.fillStyle="#9e8874",R.fillRect(0,0,512,512),w.fillStyle="#404040",w.fillRect(0,0,512,512);const _=22,b=12,D=512/_,F=512/b;for(let L=0;L<b;L++)for(let ht=0;ht<_;ht++){const ut=ht*D,Tt=L*F,Rt=.88+i()*.24,Gt=Math.min(255,Math.round(158*Rt)),Bt=Math.min(255,Math.round(136*Rt)),N=Math.min(255,Math.round(116*Rt)),P=R.createLinearGradient(ut,Tt,ut+D,Tt);P.addColorStop(0,`rgb(${Gt-28},${Bt-24},${N-22})`),P.addColorStop(.5,`rgb(${Math.min(255,Gt+18)},${Math.min(255,Bt+16)},${Math.min(255,N+14)})`),P.addColorStop(1,`rgb(${Gt-32},${Bt-28},${N-25})`),R.fillStyle=P,R.fillRect(ut,Tt,D,F-1.8),R.fillStyle="rgba(42,32,22,0.52)",R.fillRect(ut,Tt+F-3.2,D,3.2);const it=w.createLinearGradient(ut,Tt,ut+D,Tt);it.addColorStop(0,"#2e2e2e"),it.addColorStop(.5,"#f0f0f0"),it.addColorStop(1,"#2e2e2e"),w.fillStyle=it,w.fillRect(ut,Tt,D,F-2.2)}const U=Ge(new de(T),!0),k=Ge(new de(A),!1),W=ue(256,64),O=W.getContext("2d");O.fillStyle="#33261e",O.fillRect(0,0,256,64),O.fillStyle="#8d4124",O.fillRect(8,8,240,48),O.strokeStyle="#c97848",O.lineWidth=3,O.strokeRect(14,14,228,36);const B=new de(W);B.colorSpace=en;const X=ue(256,256),et=X.getContext("2d");et.fillStyle="#8b7b69",et.fillRect(0,0,256,256);const ot=12,dt=256/ot;for(let L=0;L<ot;L++){const ht=.85+i()*.28;et.fillStyle=`rgb(${Math.round(138*ht)},${Math.round(122*ht)},${Math.round(104*ht)})`,et.fillRect(L*dt+1,0,dt-2.2,256),et.fillStyle="rgba(38,30,22,0.58)",et.fillRect(L*dt+dt-2.2,0,2.2,256)}et.fillStyle="rgba(26,20,16,0.72)",et.fillRect(126,0,4,256),et.fillStyle="#6f6152",et.fillRect(0,48,256,16),et.fillRect(0,196,256,16);const K=new de(X);K.colorSpace=en;const V=ue(512,512),lt=ue(512,512),j=V.getContext("2d"),ft=lt.getContext("2d");j.clearRect(0,0,512,512),ft.fillStyle="#404040",ft.fillRect(0,0,512,512);const Mt=["#1f3d16","#2d5420","#3f7029","#568c32","#6fa33d"];for(let L=0;L<2400;L++){const ht=i(),ut=i(),Tt=(ht-.52)/(.48-(1-ut)*.14+Math.sin(ut*9)*.05),Rt=ut<.08+Math.sin(ht*14)*.04;if(Math.abs(Tt)>1&&i()>.15||Rt&&i()>.25||ht<.24&&ut<.35&&i()>.35)continue;const Gt=ht*512,Bt=ut*512,N=7+i()*14,P=Mt[Math.floor(i()*Mt.length)];j.save(),j.translate(Gt,Bt),j.rotate(i()*Math.PI*2),j.fillStyle=P,j.beginPath(),j.moveTo(0,-N),j.bezierCurveTo(N*.9,-N*.4,N*.85,N*.7,0,N*.9),j.bezierCurveTo(-N*.85,N*.7,-N*.9,-N*.4,0,-N),j.fill(),j.restore();const it=135+Math.floor(i()*110);ft.fillStyle=`rgb(${it},${it},${it})`,ft.beginPath(),ft.arc(Gt,Bt,N*.7,0,Math.PI*2),ft.fill()}const Dt=new de(V);Dt.colorSpace=en,Dt.anisotropy=8;const Ct=new de(lt),It=ue(256,144),xt=It.getContext("2d");xt.fillStyle="#8b5d3b",xt.fillRect(0,0,256,144),xt.strokeStyle="#52341e",xt.lineWidth=10,xt.strokeRect(5,5,246,134),xt.strokeStyle="#c89e72",xt.lineWidth=3,xt.strokeRect(16,16,224,112),xt.fillStyle="#efe4ce",xt.font="italic bold 30px Georgia, serif",xt.textAlign="center",xt.textBaseline="middle",xt.fillText("Casa Rural",128,54),xt.font="bold 26px Georgia, serif",xt.fillText("C/ Única, 7",128,96);const q=new de(It);return q.colorSpace=en,{c02Stone:{map:l,bumpMap:h},c02SlatePlaster:{map:g,bumpMap:x},c02EastOchre:{map:M,bumpMap:C},c02TileRoof:{map:U,bumpMap:k},c02GalleryCream:new yt({color:15591386,roughness:.88,metalness:.01}),c02SpandrelPlaque:new yt({map:B,roughness:.72,metalness:.04}),c02BarnDoor:new yt({map:K,roughness:.9,metalness:.01}),c02IvyMat:new yt({map:Dt,bumpMap:Ct,bumpScale:.08,alphaTest:.25,transparent:!1,side:hn,roughness:.86,metalness:0}),c02IvyClusterMat:new yt({color:3894055,roughness:.88,metalness:0}),c02IvyBrightMat:new yt({color:5474353,roughness:.86,metalness:0}),c02TrumpetRedMat:new yt({color:13912100,roughness:.78,metalness:0}),c02GeraniumRedMat:new yt({color:13118251,roughness:.8,metalness:0}),c02VineWoodMat:new yt({color:5259314,roughness:.92,metalness:0}),c02WelcomeSign:new yt({map:q,roughness:.76,metalness:.02}),c02DarkWood:new yt({color:4139292,roughness:.78,metalness:.04})}}function H1(){const i=xi(130016),t=us(1301,{mortar:"#c8c1b4",stones:[[224,216,202],[214,204,186],[202,193,176],[232,226,212],[184,176,162]]},{rows:20,gap:2.8,ashlar:!1}),e=512,n=ue(e,e),o=ue(e,e),s=n.getContext("2d"),r=o.getContext("2d");s.fillStyle="#ded7c8",s.fillRect(0,0,e,e),r.fillStyle="#808080",r.fillRect(0,0,e,e);for(let _=0;_<65;_++){const b=i()*e,D=i()*e,F=40+i()*95,U=i()>.45,k=s.createRadialGradient(b,D,4,b,D,F);k.addColorStop(0,U?"rgba(244,238,226,0.11)":"rgba(150,140,122,0.10)"),k.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=k,s.fillRect(b-F,D-F,F*2,F*2)}for(let _=0;_<2400;_++){const b=i()*e,D=i()*e,F=.03+i()*.05;s.fillStyle=i()>.5?`rgba(255,250,240,${F})`:`rgba(110,102,88,${F})`,s.fillRect(b,D,2,2);const U=Math.round(118+i()*20);r.fillStyle=`rgb(${U},${U},${U})`,r.fillRect(b,D,2,2)}const a={map:Ge(new de(n),!0),bumpMap:Ge(new de(o),!1)},l=us(1304,{mortar:"#6b665d",stones:[[166,160,149],[152,146,135],[180,173,161],[138,132,122]]},{rows:10,gap:3,ashlar:!0}),h=ue(e,e),d=ue(e,e),u=h.getContext("2d"),c=d.getContext("2d");u.fillStyle="#9c9890",u.fillRect(0,0,e,e),c.fillStyle="#808080",c.fillRect(0,0,e,e);for(let _=0;_<80;_++){const b=i()*e,D=i()*e,F=35+i()*90,U=u.createRadialGradient(b,D,4,b,D,F),k=i()>.5?"rgba(122,118,108,0.16)":i()>.4?"rgba(182,178,168,0.13)":"rgba(104,108,82,0.11)";U.addColorStop(0,k),U.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=U,u.fillRect(b-F,D-F,F*2,F*2)}for(let _=0;_<48;_++){const b=i()*e,D=2+i()*8,F=120+i()*340,U=i()*(e-F*.4),k=u.createLinearGradient(b,U,b,U+F);k.addColorStop(0,"rgba(72,68,62,0.14)"),k.addColorStop(.65,"rgba(72,68,62,0.06)"),k.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=k,u.fillRect(b,U,D,F)}for(let _=0;_<2800;_++){const b=i()*e,D=i()*e,F=.04+i()*.06;u.fillStyle=i()>.5?`rgba(220,216,206,${F})`:`rgba(60,58,52,${F})`,u.fillRect(b,D,2,2);const U=Math.round(110+i()*40);c.fillStyle=`rgb(${U},${U},${U})`,c.fillRect(b,D,2,2)}const f={map:Ge(new de(h),!0),bumpMap:Ge(new de(d),!1)},g=ue(e,e),x=ue(e,e),p=g.getContext("2d"),m=x.getContext("2d");p.fillStyle="#4f463d",p.fillRect(0,0,e,e),m.fillStyle="#3c3c3c",m.fillRect(0,0,e,e);const S=16,y=12,M=e/S,C=e/y;for(let _=0;_<y;_++)for(let b=0;b<S;b++){const D=b*M,F=_*C,U=i(),k=Math.round(114+U*34),W=Math.round(92+U*26),O=Math.round(78+U*22),B=p.createLinearGradient(D,F,D+M,F);B.addColorStop(0,`rgb(${k-24},${W-20},${O-16})`),B.addColorStop(.45,`rgb(${k+10},${W+8},${O+6})`),B.addColorStop(1,`rgb(${k-26},${W-22},${O-18})`),p.fillStyle=B,p.fillRect(D,F,M-1,C-2),i()>.82&&(p.fillStyle=`rgba(116, 118, 76, ${.14+i()*.16})`,p.fillRect(D+2,F+2,M*.55,C*.55)),p.fillStyle="rgba(20,16,14,0.42)",p.fillRect(D,F+C-3,M,3);const X=m.createLinearGradient(D,F,D+M,F);X.addColorStop(0,"#505050"),X.addColorStop(.5,"#d8d8d8"),X.addColorStop(1,"#484848"),m.fillStyle=X,m.fillRect(D,F,M,C-2)}const T={map:Ge(new de(g),!0),bumpMap:Ge(new de(x),!1)},A=ue(256,256),R=A.getContext("2d");R.fillStyle="#9a6f50",R.fillRect(0,0,256,256);for(let _=0;_<256;_+=8){const b=.92+i()*.14;R.fillStyle=`rgb(${Math.round(154*b)},${Math.round(111*b)},${Math.round(80*b)})`,R.fillRect(0,_,256,6),R.fillStyle="rgba(42, 26, 18, 0.52)",R.fillRect(0,_+6,256,2)}const w=Ge(new de(A),!0);return{c13Limestone:t,c13SidePlaster:a,c13AshlarStair:l,c13BarnPlaster:f,c13WarmRoof:T,c13RolledShutter:new yt({map:w,roughness:.84,metalness:.02}),c13CutStone:new yt({color:14341318,roughness:.86,metalness:.02}),c13DormerPlaster:new yt({color:12745314,roughness:.88,metalness:.01}),c13WoodFrame:new yt({color:10250306,roughness:.78,metalness:.02}),c13EntranceDoor:new yt({color:9866880,roughness:.84,metalness:.03}),c13GreenShutter:new yt({color:8823662,roughness:.84,metalness:.02}),c13BarnWood:new yt({color:8217936,roughness:.9,metalness:.02}),c13PlinthGrey:new yt({color:10920344,roughness:.9,metalness:.02}),c13MeterBox:new yt({color:14210510,roughness:.75,metalness:.08})}}function k1(){const i=xi(600009),t=us(601,{mortar:"#a9a296",stones:[[172,167,156],[156,152,144],[184,173,154],[140,141,138],[194,185,168]]},{rows:17,gap:3,ashlar:!1}),e=ue(256,384),n=e.getContext("2d");n.fillStyle="#7e5336",n.fillRect(0,0,256,384);const o=10,s=256/o;for(let g=0;g<o;g++){const x=.9+i()*.18;n.fillStyle=`rgb(${Math.round(126*x)},${Math.round(83*x)},${Math.round(54*x)})`,n.fillRect(g*s+1,0,s-2,384);for(let p=0;p<6;p++){const m=g*s+2+i()*(s-4);n.fillStyle=i()>.5?"rgba(255,224,190,0.06)":"rgba(30,18,10,0.12)",n.fillRect(m,0,1.5,384)}n.fillStyle="rgba(34, 20, 12, 0.45)",n.fillRect(g*s+s-2,0,2,384)}n.fillStyle="rgba(24, 14, 8, 0.65)",n.fillRect(126,0,4,384),n.fillStyle="rgba(32, 18, 10, 0.22)",n.fillRect(0,56,256,4),n.fillRect(0,322,256,4);const r=new de(e);r.colorSpace=en,r.anisotropy=8;const a=ue(256,256),l=a.getContext("2d");l.fillStyle="#67b34e",l.fillRect(0,0,256,256),l.strokeStyle="#f4f8f2",l.lineWidth=10,l.strokeRect(14,14,228,228),l.fillStyle="#ffffff",l.font='bold 116px "Instrument Sans", Arial, sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText("CR",128,114),l.font='bold 26px "Instrument Sans", Arial, sans-serif',l.fillText("CASA RURAL",128,186);const h=new de(a);h.colorSpace=en,h.anisotropy=8;const d=ue(384,180),u=d.getContext("2d");u.fillStyle="#e5dfd0",u.fillRect(0,0,384,180);for(let g=0;g<650;g++){const x=i()*384,p=i()*180,m=.03+i()*.06;u.fillStyle=i()>.5?`rgba(255,252,244,${m})`:`rgba(128,120,104,${m})`,u.fillRect(x,p,2,2)}u.strokeStyle="rgba(138,130,114,0.45)",u.lineWidth=8,u.strokeRect(6,6,372,168),u.fillStyle="rgba(118,110,98,0.34)",u.fillRect(68,56,248,8),u.fillRect(92,84,200,6),u.fillRect(116,110,152,6);const c=new de(d);c.colorSpace=en;const f=qa(609,"slate");return{c06RubbleStone:t,c06RoofSlate:f,c06WoodShutter:new yt({map:r,roughness:.82,metalness:.02}),c06CRPlaque:new yt({map:h,roughness:.42,metalness:.08}),c06WallPlaque:new yt({map:c,roughness:.85,metalness:.02}),c06CutStone:new yt({color:13222580,roughness:.86,metalness:.02}),c06BenchTop:new yt({color:12762288,roughness:.88,metalness:.02}),c06DoorWood:new yt({color:7227181,roughness:.82,metalness:.02}),c06Kickplate:new yt({color:2435116,roughness:.42,metalness:.55}),c06WhiteBox:new yt({color:15460318,roughness:.72,metalness:.04}),c06RailTop:new yt({color:12101773,roughness:.5,metalness:.45})}}function V1(i,t,e){const o=Math.max(256,Math.min(1024,Math.round(e/Math.max(t,1)*1024))),s=ue(1024,o),r=s.getContext("2d");r.fillStyle="#5c554c",r.fillRect(0,0,1024,o);const a=i.naturalWidth/Math.max(i.naturalHeight,1),l=1024/o;let h=0,d=0,u=i.naturalWidth,c=i.naturalHeight;a>l?(u=i.naturalHeight*l,h=(i.naturalWidth-u)*.5):(c=i.naturalWidth/l,d=(i.naturalHeight-c)*.5),r.drawImage(i,h,d,u,c,0,0,1024,o);const f=r.createLinearGradient(0,o*.82,0,o);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(1,"rgba(0,0,0,0.22)"),r.fillStyle=f,r.fillRect(0,o*.82,1024,o*.18);const g=new de(s);return g.colorSpace=en,g.anisotropy=8,g.needsUpdate=!0,new yt({map:g,roughness:.88,metalness:.02})}function ii(i,t,e){const n=i.map.clone(),o=i.bumpMap.clone();return n.repeat.set(t,e),o.repeat.set(t,e),n.needsUpdate=!0,o.needsUpdate=!0,new yt({map:n,bumpMap:o,bumpScale:.09,roughness:.86,metalness:.04})}function W1(i){const t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return new Uint16Array(e.buffer)}function Cl(i){const t=W1(i.data),e=new Float32Array(t.length),{minY:n,scale:o,cols:s,rows:r,originY:a}=i;for(let c=0;c<t.length;c++)e[c]=n+t[c]*o-a;const{minX:l,maxX:h,minZ:d,maxZ:u}=i.bboxLocal;return{cols:s,rows:r,minX:l,maxX:h,minZ:d,maxZ:u,width:h-l,depth:u-d,minY:i.minY,maxY:i.maxY,originY:a,heights:e,sample(c,f){const g=(c-l)/(h-l)*(s-1),x=(f-d)/(u-d)*(r-1),p=Math.max(0,Math.min(s-1.0001,g)),m=Math.max(0,Math.min(r-1.0001,x)),S=Math.floor(p),y=Math.floor(m),M=Math.min(s-1,S+1),C=Math.min(r-1,y+1),T=p-S,A=m-y,R=e[y*s+S],w=e[y*s+M],_=e[C*s+S],b=e[C*s+M],D=R+(w-R)*T,F=_+(b-_)*T;return D+(F-D)*A}}}function Rl(i,t){return new Promise((e,n)=>{i.load(t,o=>{o.colorSpace=en,o.anisotropy=8,e(o)},void 0,n)})}function Pl(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}async function X1(i,t){const[e,n]=await Promise.all([fetch("./data/elev_inner.json").then(T=>T.json()),fetch("./data/elev_outer.json").then(T=>T.json())]),o=Cl(e),s=Cl(n),r=new ku,[a,l]=await Promise.all([Rl(r,"./data/ortho_inner.jpg"),Rl(r,"./data/ortho_outer.jpg")]),h=o.width*.5,d=o.depth*.5,u=Math.min(h,d)-35,c=Math.min(h,d);function f(T,A){const R=Math.max(Math.abs(T),Math.abs(A));if(R<=u)return o.sample(T,A);if(R>=c)return s.sample(T,A);const w=Pl(u,c,R),_=o.sample(T,A),b=s.sample(T,A);return _+(b-_)*w}const g=new Un(o.width,o.depth,o.cols-1,o.rows-1);g.rotateX(-Math.PI/2);const x=g.attributes.position;for(let T=0;T<x.count;T++){const A=x.getX(T),R=x.getZ(T);x.setY(T,f(A,R))}g.computeVertexNormals();const p=new yt({map:a,bumpMap:t.groundDetailBump,bumpScale:.08,roughness:.96,metalness:0}),m=new z(g,p);m.receiveShadow=!0,m.name="terrain_inner",i.add(m);const S=new Un(s.width,s.depth,s.cols-1,s.rows-1);S.rotateX(-Math.PI/2);const y=S.attributes.position;for(let T=0;T<y.count;T++){const A=y.getX(T),R=y.getZ(T);let w=s.sample(A,R);const _=Math.max(Math.abs(A),Math.abs(R));if(_<c+20){const b=(1-Pl(u-20,c+20,_))*4;w-=b}y.setY(T,w)}S.computeVertexNormals();const M=new yt({map:l,roughness:.98,metalness:0}),C=new z(S,M);return C.receiveShadow=!1,C.name="terrain_outer",i.add(C),{originY:e.originY,innerBounds:e.bboxLocal,outerBounds:n.bboxLocal,getElevation:f,innerMesh:m,outerMesh:C}}function v(i,t,e,n,o,s,r,a,l=!1,h=!0){const d=new z(new ve(t,e,n),o);return d.position.set(s,r,a),d.castShadow=l,d.receiveShadow=h,i.add(d),d}function vn(i,t,e,n,o=3.5,s=!1){const[r,a]=i,[l,h]=t,d=Math.hypot(l-r,h-a),u=n-e,c=new nn,f=new Float32Array([r,e,a,r,n,a,l,n,h,r,e,a,l,n,h,l,e,h]),g=s?1:d/o,x=s?1:u/o,p=s?new Float32Array([1,0,1,1,0,1,1,0,0,1,0,0]):new Float32Array([0,0,0,x,g,x,0,0,g,x,g,0]);return c.setAttribute("position",new Ye(f,3)),c.setAttribute("uv",new Ye(p,2)),c.computeVertexNormals(),c}function ni(i,t,e){let n="Norte";return Math.abs(i)>Math.abs(t)?n=i>0?"Este":"Oeste":n=t<0?"Norte":"Sur",`Cara ${n} · ${e.toFixed(1).replace(".",",")} m`}function $n(i,t,e){const n=e.exterior;i.push({buildingId:t,exterior:n,holes:e.holes||[],minX:Math.min(...n.map(o=>o[0])),maxX:Math.max(...n.map(o=>o[0])),minZ:Math.min(...n.map(o=>o[1])),maxZ:Math.max(...n.map(o=>o[1]))})}function Sn(i,t,e,n,o){const s=Math.hypot(t[0]-i[0],t[1]-i[1]),r=Math.atan2(e,n);return{fYaw:r,flen:s,placeOnFacade:(h,d,u=0)=>{const c=t[0]+(i[0]-t[0])*h+e*u,f=t[1]+(i[1]-t[1])*h+n*u,g=new xe;return g.position.set(c,d,f),g.rotation.y=r,g},groundAtS:h=>{const d=t[0]+(i[0]-t[0])*h,u=t[1]+(i[1]-t[1])*h;return o(d,u)}}}function hi(i,t,e,n,o,s,r,a,l=!1){const d=t.lenU*.5+.48,u=t.lenV*.5+.48,c=Math.min(3.5,Math.max(1.5,t.lenV*.5*n)),f=(ft,Mt,Dt)=>[t.cx+ft*t.ux+Mt*t.vx,Dt,t.cz+ft*t.uz+Mt*t.vz],g=f(-d,0,e+c),x=f(+d,0,e+c),p=f(-d,-u,e-.14),m=f(+d,-u,e-.14),S=f(-d,+u,e-.14),y=f(+d,+u,e-.14),M=Math.hypot(u,c+.14),C=d*2/3.2,T=M/2.5,A=new nn,R=new Float32Array([...p,...m,...x,...p,...x,...g,...y,...S,...g,...y,...g,...x]),w=new Float32Array([0,0,C,0,C,T,0,0,C,T,0,T,0,0,C,0,C,T,0,0,C,T,0,T]);A.setAttribute("position",new Ye(R,3)),A.setAttribute("uv",new Ye(w,2)),A.computeVertexNormals();const _=o.clone();_.side=hn;const b=new z(A,_);b.castShadow=!0,b.receiveShadow=!0,i.add(b);const D=new ee(.12,.12,d*2+.1,6);D.rotateZ(Math.PI/2);const F=new z(D,r.darkTimber);F.position.set(t.cx,e+c+.05,t.cz),F.rotation.y=Math.atan2(-t.uz,t.ux),i.add(F);const U=t.lenU*.5-.03,k=t.lenV*.5,W=f(-U,-k,e),O=f(-U,+k,e),B=f(-U,0,e+c),X=f(+U,+k,e),et=f(+U,-k,e),ot=f(+U,0,e+c),dt=new nn,K=new Float32Array([...O,...W,...B,...et,...X,...ot]),V=new Float32Array([0,0,k*2/3.5,0,k/3.5,c/3.5,0,0,k*2/3.5,0,k/3.5,c/3.5]);dt.setAttribute("position",new Ye(K,3)),dt.setAttribute("uv",new Ye(V,2)),dt.computeVertexNormals();const lt=s.clone();lt.side=hn;const j=new z(dt,lt);if(j.castShadow=!0,j.receiveShadow=!0,i.add(j),l){const ft=f(0,a*(u-.02),e-.16),Mt=new z(new ee(.06,.06,d*2,8),r.iron);Mt.rotation.z=Math.PI/2,Mt.position.set(ft[0],ft[1],ft[2]),Mt.rotation.y=Math.atan2(-t.uz,t.ux),i.add(Mt);const Dt=f(t.lenU*.34,a*.85,e+c*.72),Ct=new xe;Ct.position.set(Dt[0],Dt[1],Dt[2]);const It=new z(new ee(.38,.44,2,10),r.c01CreamPlaster);It.position.y=.85,It.castShadow=!0,Ct.add(It);const xt=new z(new _n(.56,.65,10),_);xt.position.y=2.05,xt.castShadow=!0,Ct.add(xt);const q=new z(new Rn(.09,7,7),r.lintelStone);q.position.y=2.4,Ct.add(q),i.add(Ct)}}function fs(i,t,e,n,o=3.2){const s=new xn;t.forEach(([d,u],c)=>{c===0?s.moveTo(d,-u):s.lineTo(d,-u)}),s.closePath();const r=new Fn(s,{depth:.32,bevelEnabled:!0,bevelThickness:.12,bevelSize:.24,bevelSegments:2});r.rotateX(-Math.PI/2);const a=r.attributes.position,l=r.attributes.uv;for(let d=0;d<a.count;d++)l.setXY(d,a.getX(d)/o,a.getZ(d)/o);l.needsUpdate=!0;const h=new z(r,n);h.position.y=e-.04,h.castShadow=!0,h.receiveShadow=!0,i.add(h)}function Y1(i,t){v(i,1.24,.16,.1,t.c01CreamPlaster,0,1.76*.5-.16*.5,.05,!0),v(i,1.24,.16,.12,t.c01CreamPlaster,0,-1.76*.5+.16*.5,.06,!0),v(i,.16,1.76-.16*2,.1,t.c01CreamPlaster,-1.24*.5+.16*.5,0,.05,!0),v(i,.16,1.76-.16*2,.1,t.c01CreamPlaster,1.24*.5-.16*.5,0,.05,!0),v(i,.2,.18,.13,t.c01CreamPlaster,0,1.76*.5-.04,.065);const s=1.24-.16*2,r=1.76-.16*2;v(i,s,r,.04,t.c01WarmWood,0,0,.025);const a=(s-.14)*.5,l=r-.24;v(i,a,l,.03,t.darkGlass,-a*.5-.025,-.02,.042),v(i,a,l,.03,t.darkGlass,a*.5+.025,-.02,.042),v(i,s-.04,.06,.05,t.c01WarmWood,0,.26,.05),v(i,.055,r-.06,.05,t.c01WarmWood,0,0,.05),v(i,s,.14,.06,t.c01WarmWood,0,r*.5-.07,.045);const h=-r*.5+.44;v(i,s+.08,.04,.04,t.iron,0,h,.11),v(i,s+.08,.03,.03,t.iron,0,-r*.5+.04,.11);for(let d=-2;d<=2;d++)v(i,.024,.42,.024,t.iron,d*.18,-r*.5+.24,.11)}function $1(i,t){v(i,1.24,.16,.1,t.c01CreamPlaster,0,1.88*.5-.16*.5,.05,!0),v(i,1.24,.16,.12,t.c01CreamPlaster,0,-1.88*.5+.16*.5,.06,!0),v(i,.16,1.88-.16*2,.1,t.c01CreamPlaster,-1.24*.5+.16*.5,0,.05,!0),v(i,.16,1.88-.16*2,.1,t.c01CreamPlaster,1.24*.5-.16*.5,0,.05,!0),v(i,.2,.18,.13,t.c01CreamPlaster,0,1.88*.5-.04,.065);const s=1.24-.16*2,r=1.88-.16*2;v(i,s,r*.52,.035,t.c01CreamPlaster,0,-r*.24,.025);const a=r*.44,l=r*.28;v(i,s,a,.045,t.c01WarmWood,0,l,.03),v(i,s-.16,a-.18,.035,t.darkGlass,0,l,.046),v(i,s+.04,.08,.09,t.c01WarmWood,0,l-a*.5,.055)}function q1(i,t){v(i,1.98,.18,.1,t.c01CreamPlaster,0,2.18*.5-.18*.5,.05,!0),v(i,.18,2.18-.18,.1,t.c01CreamPlaster,-1.98*.5+.18*.5,-.18*.5,.05,!0),v(i,.18,2.18-.18,.1,t.c01CreamPlaster,1.98*.5-.18*.5,-.18*.5,.05,!0);const r=1.98-.18*2,a=2.18-.18,l=.08;v(i,r,a,.04,t.c01CreamPlaster,0,-.18*.5,.02),v(i,l,a,.42,t.c01CreamPlaster,-r*.5+l*.5,-.18*.5,.42*.5,!0),v(i,l,a,.42,t.c01CreamPlaster,r*.5-l*.5,-.18*.5,.42*.5,!0),v(i,r,l,.42,t.c01CreamPlaster,0,2.18*.5-.18-l*.5,.42*.5,!0);const h=1.12,d=a-.12;v(i,h,d,.05,t.c01WarmWood,0,-.18*.5-.04,.05);const u=(h-.16)*.5,c=d*.56;v(i,u,c,.04,t.darkGlass,-u*.5-.025,.16,.068),v(i,u,c,.04,t.darkGlass,u*.5+.025,.16,.068),v(i,h-.04,.06,.06,t.c01WarmWood,0,.16,.072),v(i,.055,d,.06,t.c01WarmWood,0,-.18*.5-.04,.072);const f=1.98+.16,g=.68;v(i,f,.14,g,t.lintelStone,0,-2.18*.5-.05,g*.5,!0);const x=.94,p=-2.18*.5+.02,m=g-.07;v(i,f-.06,.045,.045,t.iron,0,p+x,m),v(i,f-.06,.04,.04,t.iron,0,p+.12,m),v(i,f-.06,.04,.04,t.iron,0,p+x-.14,m);const S=11;for(let y=0;y<S;y++){const M=y/(S-1),C=(M-.5)*(f-.16),T=Math.sin(M*Math.PI)*.06,A=new z(new ve(.026,x,.026),t.iron);A.position.set(C,p+x*.5,m+T),i.add(A)}for(const y of[-1.03,f*.5-.04])v(i,.04,.045,g-.06,t.iron,y,p+x,g*.5),v(i,.035,.035,g-.06,t.iron,y,p+.12,g*.5),v(i,.026,x,.026,t.iron,y,p+x*.5,g*.5)}function Z1(i,t,e,n,o,s,r){const[a,l]=t,[h,d]=e,u=h-a,c=d-l,f=Math.hypot(u,c);if(f<3.6||s<1)return;const g=c/f,x=-u/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/3.8)));for(let S=1;S<Math.min(s,3);S++){const y=n+S*2.95+.7;if(!(y+1>o))for(let M=0;M<m;M++){const C=(M+1)/(m+1),T=new xe;T.position.set(a+u*C+g*.03,y,l+c*C+x*.03),T.rotation.y=p,v(T,1.05,1.38,.08,r.c01CreamPlaster,0,0,.03),v(T,.78,1.08,.05,r.c01WarmWood,0,0,.06),v(T,.62,.9,.04,r.darkGlass,0,0,.075),i.add(T)}}}function J1(i,t,e,n,o,s){const r=new Map;let a=null,l=null,h=-1/0;const d=t.parts.find(nt=>nt.id.endsWith("_part2"))||t.parts[0],u=t.parts.find(nt=>nt.id.endsWith("_part4"));let c=-1,f=-1;for(let nt=0;nt<d.exterior.length;nt++){const vt=d.exterior[nt],Pt=d.exterior[(nt+1)%d.exterior.length],ne=Pt[0]-vt[0],Kt=Pt[1]-vt[1],jt=Math.hypot(ne,Kt);-ne/(jt||1)<-.7&&jt>f&&(f=jt,c=nt)}const g=d.exterior[c],x=d.exterior[(c+1)%d.exterior.length],p=x[0]-g[0],m=x[1]-g[1],S=Math.hypot(p,m),y=m/S,M=-p/S,C=e(x[0],x[1]),T=e(g[0],g[1]),A=Math.max(C,T)+9.45,R=new yt({map:n.c01Stucco.map,bumpMap:n.c01Stucco.bumpMap,bumpScale:.14,roughness:.94,metalness:.01}),w=ii(n.roofs[1],1,1);for(const nt of t.parts){const vt=nt.exterior;if(!vt||vt.length<3)continue;const Pt=vt.map(([Qt,he])=>e(Qt,he)),ne=Math.min(...Pt),Kt=Math.max(...Pt),jt=ne-3.6;let _e;nt===d||nt===u?_e=A:nt.floors<=2?_e=Math.min(A-.6,Kt+.35+nt.floors*2.8):_e=Math.min(A-.15,Kt+.35+nt.floors*2.85),_e>h&&(h=_e),$n(s,t.id,nt);for(let Qt=0;Qt<vt.length;Qt++){const he=vt[Qt],ge=vt[(Qt+1)%vt.length],ie=Math.hypot(ge[0]-he[0],ge[1]-he[1]);if(ie<.05)continue;const re=nt===d&&Qt===c,Se=`${nt.id}_e${Qt}`,Ce=(ge[1]-he[1])/ie,Yt=-(ge[0]-he[0])/ie,be=(he[0]+ge[0])*.5,Me=(he[1]+ge[1])*.5,Re=e(be,Me),We=vn(he,ge,jt,_e,3.2,!1),At=new z(We,R);At.castShadow=!0,At.receiveShadow=!0,At.userData={buildingId:t.id,wallKey:Se,isMainFacade:re},i.add(At),o.push(At);const te=vn(he,ge,Re-.15,_e,3.2,!0),ce=new z(te,new yt({visible:!1}));ce.position.set(Ce*.04,0,Yt*.04),ce.visible=!1,ce.userData={buildingId:t.id,wallKey:Se,isPhotoOverlay:!0},i.add(ce);const Te=new xe;if(Te.userData={buildingId:t.id,wallKey:Se,isFacadeDetail:!0,isMainDetail:re},!re&&ie>=3.6&&!(nt===d&&Qt===1||nt===u&&Qt===2)){const I=(e(he[0],he[1])+e(ge[0],ge[1]))*.5;Z1(Te,he,ge,I,_e,Math.min(nt.floors,3),n)}i.add(Te);const ze={wallKey:Se,label:re?`Fachada principal (Norte) · ${ie.toFixed(1).replace(".",",")} m`:ni(Ce,Yt,ie),mesh:At,overlayMesh:ce,decGroup:Te,width:ie,height:_e-(Re-.15),midX:be,midZ:Me,midGroundY:Re,nx:Ce,nz:Yt,hasPhoto:!1,photoDataUrl:null};r.set(Se,ze),re&&(a=ze)}}const _=a.decGroup,{placeOnFacade:b,groundAtS:D}=Sn(g,x,y,M,e),F=(A+Math.min(C,T)-1.2)*.5,U=A-(Math.min(C,T)-1.2),k=b(.013,F,.04);v(k,.44,U,.1,n.c01CreamPlaster,0,0,0,!0),_.add(k);const W=b(.987,F,.04);v(W,.44,U,.1,n.c01CreamPlaster,0,0,0,!0),_.add(W);const O=b(.026,F,.11),B=new z(new ee(.042,.042,U,8),n.lintelStone);O.add(B),_.add(O);const X=b(.5,A-.24,.05);v(X,S+.06,.48,.12,n.c01CreamPlaster,0,0,0),_.add(X);const et=b(.5,A-.56,.055),ot=new z(new Un(S-.1,.26),n.c01DentilMat);et.add(ot),_.add(et);const dt=b(.5,A-3.3,.055);v(dt,S-.2,.22,.06,n.c01FriezeMat,0,0,0),_.add(dt);const K=D(.11),V=b(.11,K+.72,.045),lt=new z(new Un(2.35,1.45),n.c01WeatheredPatchMat);V.add(lt),_.add(V);const j=A-4.72,ft=A-1.92,Mt=[{s:.095,kind:"std"},{s:.245,kind:"balcony"},{s:.42,kind:"std"},{s:.525,kind:"half"},{s:.7,kind:"std"},{s:.855,kind:"balcony"}];for(const nt of Mt)for(const vt of[j,ft]){const Pt=b(nt.s,vt,.02);nt.kind==="std"?Y1(Pt,n):nt.kind==="half"?$1(Pt,n):q1(Pt,n),_.add(Pt)}const Dt=b(.34,A-4.45,.04);v(Dt,.05,.28,.05,n.iron,0,-.05,.04),v(Dt,.045,.045,.42,n.iron,0,.04,.23);const Ct=new z(new _n(.16,.14,4),n.iron);Ct.rotation.y=Math.PI/4,Ct.position.set(0,-.02,.42),Dt.add(Ct);const It=new yt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),xt=new z(new ve(.16,.22,.16),It);xt.position.set(0,-.18,.42),Dt.add(xt);const q=new mi(16758880,0,18,1.7);q.position.set(0,-.22,.55),Dt.add(q),_.add(Dt),l={glassMat:It,light:q};const L=D(.23),ht=b(.23,L+1.48,.03);v(ht,.36,.44,.06,n.belfryDark,0,0,.01),_.add(ht);const ut=D(.32),Tt=b(.32,ut+1.24,.06);v(Tt,.24,.34,.14,n.iron,0,0,.06,!0),_.add(Tt);const Rt=D(.425),Gt=1.38,Bt=2.22,N=b(.425,Rt,.03);v(N,Gt+.46,Bt+.14,.2,n.lintelStone,0,(Bt+.14)*.5-.14,.04,!0);const P=(Gt+.46)*.5,it=new xn;it.moveTo(-P,0),it.quadraticCurveTo(0,.42,P,0),it.closePath();const gt=new z(new Fn(it,{depth:.2,bevelEnabled:!1}),n.lintelStone);gt.position.set(0,Bt-.02,-.06),gt.castShadow=!0,N.add(gt),v(N,.18,.24,.23,n.lintelStone,0,Bt+.14,.045),v(N,Gt+.08,Bt-.04,.08,n.c01BlueTrim,0,(Bt-.04)*.5-.1,.13),v(N,Gt-.12,Bt-.12,.08,n.oakDoor,0,(Bt-.12)*.5-.1,.16),v(N,Gt+.55,.22,.48,n.lintelStone,0,.04,.22,!0),_.add(N);const bt=D(.505),mt=b(.505,bt+2.28,.05);v(mt,.44,.3,.04,n.c01PlaqueMat,0,0,.01),_.add(mt);const Jt=D(.555),Nt=b(.555,Jt,.26);v(Nt,2.05,.54,.42,n.lintelStone,0,.2,0,!0),v(Nt,2.18,.11,.52,n.c01CreamPlaster,0,.5,.04,!0),_.add(Nt);const $t=D(.725),ae=3.25,Et=2.38,Wt=b(.725,$t,.04);v(Wt,ae+.18,Et+.12,.14,n.lintelStone,0,Et*.5-.12,.01),v(Wt,ae,Et,.08,n.c01GarageGateMat,0,Et*.5-.14,.06,!0),_.add(Wt);const Xt=(g[0]-x[0])/S,se=(g[1]-x[1])/S,Vt=-y,pt=-M,Ot=[...d.exterior,...u?u.exterior:[]];let Ht=1/0,G=-1/0,st=1/0,J=-1/0;for(const[nt,vt]of Ot){const Pt=nt*Xt+vt*se,ne=nt*Vt+vt*pt;Pt<Ht&&(Ht=Pt),Pt>G&&(G=Pt),ne<st&&(st=ne),ne>J&&(J=ne)}const rt={cx:(Ht+G)*.5*Xt+(st+J)*.5*Vt,cz:(Ht+G)*.5*se+(st+J)*.5*pt,ux:Xt,uz:se,vx:Vt,vz:pt,lenU:G-Ht,lenV:J-st};hi(i,rt,A,.42,w,R,n,-1,!0);for(const nt of t.parts){if(nt===d||nt===u)continue;const vt=nt.exterior.map(([Kt,jt])=>e(Kt,jt)),Pt=Math.max(...vt),ne=nt.floors<=2?Math.min(A-.6,Pt+.35+nt.floors*2.8):Math.min(A-.15,Pt+.35+nt.floors*2.85);fs(i,nt.exterior,ne,w,3.2)}return{walls:r,mainFacade:a,buildingMaxY:h,lanternRef:l,customStyleLabel:"Arquitectura real modelada en 3D (revoco teja y balcones)"}}function $r(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function K1(i,t,e,n,o,s,r){const[a,l]=t,[h,d]=e,u=h-a,c=d-l,f=Math.hypot(u,c);if(f<4.5)return;const g=c/f,x=-u/f,p=Math.atan2(g,x),m=f>12?4:Math.max(1,Math.floor((f-1.5)/4.2));for(let S=1;S<Math.min(s,2);S++){const y=n+S*3.05+.55;if(!(y+.9>o))for(let M=0;M<m;M++){const C=(M+1)/(m+1),T=new xe;T.position.set(a+u*C+g*.03,y,l+c*C+x*.03),T.rotation.y=p,v(T,1,1.38,.08,r.lintelStone,0,0,.03),v(T,.76,1.12,.05,r.c02DarkWood,0,0,.055),v(T,.6,.94,.04,r.darkGlass,0,0,.072),i.add(T)}}}function Il(i,t,e,n,o,s,r,a,l){const h=t*.5,d=new xn;d.moveTo(-h,0),d.quadraticCurveTo(0,e*2,h,0),d.lineTo(h,n),d.lineTo(-h,n),d.closePath();const u=new Fn(d,{depth:o,bevelEnabled:!1,curveSegments:16}),c=new z(u,s);return c.position.set(r,a,l-o*.5),c.castShadow=!0,c.receiveShadow=!0,i.add(c),c}function j1(i,t,e,n,o,s,r,a,l){const h=-t.lenV*.5+1.05,d=-.5,u=d-h,c=(h+d)*.5,f=1.48,g=n+.05,x=n+1.72,p=n+Math.min(o-.52,2.48),m=x-g,S=new xe;S.position.set(t.cx+e*t.ux+c*t.vx,0,t.cz+e*t.uz+c*t.vz),S.rotation.y=l;const y=u*.5;v(S,f,m,u,r,0,g+m*.5,0,!0,!0);const M=.96,C=.92,T=n+1.12;v(S,M+.14,C+.14,.08,a.c02DarkWood,0,T,y+.03),v(S,M,C,.06,a.darkGlass,0,T,y+.06),v(S,M,.18,.07,a.c02DarkWood,0,T+C*.5-.09,y+.072);const A=new xn;A.moveTo(-f*.5-.02,x-.03),A.lineTo(f*.5+.02,x-.03),A.lineTo(0,p),A.closePath();const R=r.clone();R.side=hn;const w=new z(new Qn(A),R);w.position.z=y+.04,w.castShadow=!0,S.add(w);const _=f*.5+.28,b=y+.34,D=-u*.5-.12,F=x-.08,U=new nn,k=new Float32Array([-_,F,D,-_,F,b,0,p+.06,b,-_,F,D,0,p+.06,b,0,p+.06,D,_,F,b,_,F,D,0,p+.06,D,_,F,b,0,p+.06,D,0,p+.06,b]),W=new Float32Array([0,0,1,0,1,.55,0,0,1,.55,0,.55,0,0,1,0,1,.55,0,0,1,.55,0,.55]);U.setAttribute("position",new Ye(k,3)),U.setAttribute("uv",new Ye(W,2)),U.computeVertexNormals();const O=s.clone();O.side=hn;const B=new z(U,O);B.castShadow=!0,B.receiveShadow=!0,S.add(B);const X=new z(new ee(.06,.06,b-D+.08,6),a.iron);X.rotation.x=Math.PI/2,X.position.set(0,p+.09,(b+D)*.5),S.add(X),i.add(S)}function Q1(i,t,e,n,o,s,r,a){const h=t.lenU*.5+.55,d=t.lenV*.5+.55,u=(dt,K,V)=>[t.cx+dt*t.ux+K*t.vx,V,t.cz+dt*t.uz+K*t.vz],c=u(-h,0,e+n),f=u(+h,0,e+n),g=u(-h,-d,e-.14),x=u(+h,-d,e-.14),p=u(-h,+d,e-.14),m=u(+h,+d,e-.14),S=Math.hypot(d,n+.14),y=h*2/3,M=S/2.4,C=new nn,T=new Float32Array([...g,...x,...f,...g,...f,...c,...m,...p,...c,...m,...c,...f]),A=new Float32Array([0,0,y,0,y,M,0,0,y,M,0,M,0,0,y,0,y,M,0,0,y,M,0,M]);C.setAttribute("position",new Ye(T,3)),C.setAttribute("uv",new Ye(A,2)),C.computeVertexNormals();const R=o.clone();R.side=hn;const w=new z(C,R);w.castShadow=!0,w.receiveShadow=!0,i.add(w);const _=new ee(.11,.11,h*2+.12,6);_.rotateZ(Math.PI/2);const b=new z(_,a.c02DarkWood);b.position.set(t.cx,e+n+.05,t.cz),b.rotation.y=Math.atan2(-t.uz,t.ux),i.add(b);const D=t.lenU*.5-.02,F=t.lenV*.5,U=new nn;U.setAttribute("position",new Ye(new Float32Array([...u(-D,+F,e),...u(-D,-F,e),...u(-D,0,e+n)]),3)),U.setAttribute("uv",new Ye(new Float32Array([0,0,F*2/3.5,0,F/3.5,n/3.5]),2)),U.computeVertexNormals();const k=r.clone();k.side=hn;const W=new z(U,k);W.castShadow=!0,W.receiveShadow=!0,i.add(W);const O=new nn;O.setAttribute("position",new Ye(new Float32Array([...u(+D,-F,e),...u(+D,+F,e),...u(+D,0,e+n)]),3)),O.setAttribute("uv",new Ye(new Float32Array([0,0,F*2/3.5,0,F/3.5,n/3.5]),2)),O.computeVertexNormals();const B=s.clone();B.side=hn;const X=new z(O,B);X.castShadow=!0,X.receiveShadow=!0,i.add(X);const et=u(0,-(d-.04),e-.16),ot=new z(new ee(.055,.055,h*2,8),a.iron);ot.rotation.z=Math.PI/2,ot.rotation.y=Math.atan2(-t.uz,t.ux),ot.position.set(...et),i.add(ot)}function tg(i,t,e){const n=new xe;v(n,.05,.28,.05,e.iron,0,-.04,.03),v(n,.04,.04,t,e.iron,0,.06,t*.5);const o=new z(new ve(.03,.24,.03),e.iron);o.position.set(0,-.03,t*.36),o.rotation.x=.72,n.add(o);const s=t-.04,r=new z(new _n(.18,.15,4),e.iron);r.rotation.y=Math.PI/4,r.position.set(0,0,s),n.add(r);const a=new yt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),l=new z(new ve(.17,.23,.17),a);l.position.set(0,-.16,s),n.add(l);const h=new mi(16758880,0,18,1.7);return h.position.set(0,-.2,s+.16),n.add(h),i.add(n),{glassMat:a,light:h}}function eg(i,t,e,n,o){const s=new xe;s.position.set(t,e,n);const r=new z(new ee(.14,.2,.65,8),o.iron);r.position.y=.32,r.castShadow=!0,s.add(r);const a=new z(new ee(.06,.08,3.05,8),o.iron);a.position.y=2.15,a.castShadow=!0,s.add(a);const l=new yt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),h=new z(new ee(.2,.14,.34,4),l);h.rotation.y=Math.PI/4,h.position.y=3.82,s.add(h);const d=new z(new _n(.26,.18,4),o.iron);d.rotation.y=Math.PI/4,d.position.y=4.08,s.add(d);const u=new mi(16758880,0,20,1.7);return u.position.set(0,3.72,0),s.add(u),i.add(s),{glassMat:l,light:u}}function Ll(i,t,e,n,o,s){const r=new xe;r.position.set(t,e,n),r.rotation.y=o,v(r,.42,.035,.4,s,0,.44,0),v(r,.42,.38,.035,s,0,.65,-.18);for(const a of[-.18,.18])for(const l of[-.17,.17])v(r,.03,.44,.03,s,a,.22,l);i.add(r)}function ng(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let h=-1/0;const d=t.parts.find(pt=>pt.id.endsWith("_part1")),u=t.parts.find(pt=>pt.id.endsWith("_part2")),c=t.parts.find(pt=>pt.id.endsWith("_part3")),f=t.parts.find(pt=>pt.id.endsWith("_part4")),g=t.parts.find(pt=>pt.id.endsWith("_part5")),x=t.parts.find(pt=>pt.id.endsWith("_part6"))||t.parts[0],p=t.parts.find(pt=>pt.id.endsWith("_part7")),m=new yt({map:n.c02Stone.map,bumpMap:n.c02Stone.bumpMap,bumpScale:.12,roughness:.92,metalness:.02}),S=new yt({map:n.c02SlatePlaster.map,bumpMap:n.c02SlatePlaster.bumpMap,bumpScale:.06,roughness:.88,metalness:.02}),y=new yt({map:n.c02EastOchre.map,bumpMap:n.c02EastOchre.bumpMap,bumpScale:.05,roughness:.88,metalness:.01}),M=ii(n.c02TileRoof,1,1),C=ii(n.roofs[0],1,1);let T=-1,A=-1;for(let pt=0;pt<x.exterior.length;pt++){const Ot=x.exterior[pt],Ht=x.exterior[(pt+1)%x.exterior.length],G=Ht[0]-Ot[0],st=Ht[1]-Ot[1],J=Math.hypot(G,st);-G/(J||1)>.7&&J>A&&(A=J,T=pt)}const R=x.exterior[T],w=x.exterior[(T+1)%x.exterior.length],_=(w[1]-R[1])/A,b=-(w[0]-R[0])/A,D=10.58,F=13.78,U=17.28,W=Math.min(...[g,x].filter(Boolean).flatMap(pt=>pt.exterior.map(([Ot,Ht])=>e(Ot,Ht))))-3.6;h=Math.max(h,U);for(const pt of[g,x,p].filter(Boolean))$n(s,t.id,pt);for(const pt of[x,g].filter(Boolean)){const Ot=pt.exterior;for(let Ht=0;Ht<Ot.length;Ht++){const G=Ot[Ht],st=Ot[(Ht+1)%Ot.length],J=Math.hypot(st[0]-G[0],st[1]-G[1]);if(J<.05)continue;const rt=pt===x&&Ht===T,nt=pt===x&&(Ht===3||Ht===4)||pt===g&&Ht===3,vt=pt===x&&Ht===2||pt===g&&Ht===0,Pt=`${pt.id}_e${Ht}`,ne=(st[1]-G[1])/J,Kt=-(st[0]-G[0])/J,jt=(G[0]+st[0])*.5,_e=(G[1]+st[1])*.5,Qt=e(jt,_e);let he;if(rt){const Ce=vn(G,st,W,F,3.4,!1);he=new z(Ce,m),he.castShadow=!0,he.receiveShadow=!0,he.userData={buildingId:t.id,wallKey:Pt,isMainFacade:!0},i.add(he),o.push(he);const Yt=vn(G,st,F,U,3.4,!1),be=new z(Yt,n.c02GalleryCream);be.castShadow=!0,be.receiveShadow=!0,be.userData={buildingId:t.id,wallKey:Pt,isMainFacade:!0},i.add(be),o.push(be)}else{const Ce=nt?y:m,Yt=vn(G,st,W,U,3.5,!1);he=new z(Yt,Ce),he.castShadow=!0,he.receiveShadow=!0,he.userData={buildingId:t.id,wallKey:Pt,isMainFacade:!1},i.add(he),o.push(he)}const ge=vn(G,st,Qt-.15,U,3.5,!0),ie=new z(ge,new yt({visible:!1}));ie.position.set(ne*.04,0,Kt*.04),ie.visible=!1,ie.userData={buildingId:t.id,wallKey:Pt,isPhotoOverlay:!0},i.add(ie);const re=new xe;if(re.userData={buildingId:t.id,wallKey:Pt,isFacadeDetail:!0,isMainDetail:rt},!rt&&!nt&&!vt&&J>=4.5){const Ce=(e(G[0],G[1])+e(st[0],st[1]))*.5;K1(re,G,st,Ce,U,2,n)}i.add(re);const Se={wallKey:Pt,label:rt?`Fachada principal (Sur) · ${J.toFixed(1).replace(".",",")} m`:ni(ne,Kt,J),mesh:he,overlayMesh:ie,decGroup:re,width:J,height:U-(Qt-.15),midX:jt,midZ:_e,midGroundY:Qt,nx:ne,nz:Kt,hasPhoto:!1,photoDataUrl:null};r.set(Pt,Se),rt&&(a=Se)}}const O=a.decGroup,{fYaw:B,placeOnFacade:X}=Sn(R,w,_,b,e),et=[.205,.4,.6,.795],ot=[.115,.302,.5,.698,.885],dt=1.18,K=X(.5,D-.75,.68);v(K,A+.12,1.5,1.48,n.lintelStone,0,0,0,!1,!0),O.add(K);const V=X(.5,F,.68);v(V,A+.16,.24,1.48,m,0,0,0,!0,!0),O.add(V);const lt=X(.5,U-.12,.68);v(lt,A+.16,.14,1.46,n.c02GalleryCream,0,0,0),O.add(lt);const j=X(.025,(D+F)*.5,dt*.5+.08);v(j,.92,F-D+.1,dt+.18,m,0,0,0,!0,!0),O.add(j);const ft=X(.025,(F+U)*.5,dt*.5+.08);v(ft,.88,U-F,.42,S,0,0,dt*.5-.08,!0,!0),O.add(ft);const Mt=X(.972,(D+U-1.35)*.5,dt*.5+.1);v(Mt,1.08,U-1.35-D,dt+.2,m,0,0,0,!0,!0),v(Mt,1.08,1.35,.34,S,0,(U-D-1.35)*.5,dt*.5-.04,!0);const Dt=new z(new ee(.045,.045,U-D,8),n.iron);Dt.position.set(.42,.68,dt*.5+.14),Mt.add(Dt),O.add(Mt);for(let pt=0;pt<et.length;pt++){const Ot=et[pt],Ht=X(Ot,D,dt);v(Ht,.52,.18,.52,n.lintelStone,0,.09,0,!0);const G=new z(new ee(.2,.22,2.02,12),m);G.position.y=1.19,G.castShadow=!0,G.receiveShadow=!0,Ht.add(G),v(Ht,.5,.16,.5,n.lintelStone,0,2.28,0,!0),(pt===1||pt===2)&&v(Ht,.26,.28,.06,n.c02GalleryCream,0,2.95,.19),O.add(Ht);const st=X(Ot,F+.12,dt),J=new z(new ee(.085,.095,1.98,10),n.c02DarkWood);J.position.y=.99,J.castShadow=!0,st.add(J),v(st,.34,.14,.22,n.c02DarkWood,0,1.98,0,!0),O.add(st)}const Ct=[.045,...et,.955];for(let pt=0;pt<5;pt++){const Ot=Ct[pt],Ht=Ct[pt+1],G=(Ot+Ht)*.5,st=(Ht-Ot)*A+.08,J=X(G,D+2.34,dt);Il(J,st,.22,.86,.34,m,0,0,0),O.add(J);const rt=X(G,F+2.02,dt);Il(rt,st+.02,.28,1.48,.28,S,0,0,0),v(rt,1.12,.24,.05,n.c02SpandrelPlaque,0,1.06,.155),O.add(rt);const nt=X(G,F+.12,dt+.02),vt=st-.16,Pt=.96;v(nt,vt,.038,.038,n.iron,0,Pt,0),v(nt,vt,.03,.03,n.iron,0,.1,0);const ne=Math.max(9,Math.round(vt*4.5));for(let Kt=0;Kt<ne;Kt++){const jt=(Kt/(ne-1)-.5)*(vt-.08);if(v(nt,.02,Pt,.02,n.iron,jt,Pt*.5,0),Kt%2===1&&Kt<ne-1){const _e=new z(new pi(.065,.011,6,10),n.iron);_e.position.set(jt,.24,0),nt.add(_e)}}if(pt<4)for(const Kt of[-vt*.24,vt*.24]){v(nt,.58,.16,.18,n.c15PotClay,Kt,Pt-.06,.08);for(let jt=-2;jt<=2;jt++){const _e=new z(new Hi(.085,0),n.c02IvyClusterMat);if(_e.position.set(Kt+jt*.1,Pt+.06,.09),nt.add(_e),Math.abs(jt)<=1){const Qt=new z(new Hi(.048,0),n.c02GeraniumRedMat);Qt.position.set(Kt+jt*.13,Pt+.12,.12),nt.add(Qt)}}}pt>=3&&Ll(nt,.25,0,-.45,-.35,n.c02GalleryCream),O.add(nt)}for(let pt=0;pt<ot.length;pt++){const Ot=ot[pt],Ht=X(Ot,F+1.28,.02);v(Ht,1.38,2.28,.06,n.c02DarkWood,0,0,.03),v(Ht,.56,1.68,.04,n.darkGlass,-.32,.14,.055),v(Ht,.56,1.68,.04,n.darkGlass,.32,.14,.055),v(Ht,1.32,.04,.05,n.c02DarkWood,0,.2,.072),v(Ht,.05,2.2,.055,n.c02DarkWood,0,0,.072),O.add(Ht);const G=X(Ot,D,.02);if(pt===2){const st=new xn;st.moveTo(-.68,0),st.lineTo(-.68,1.65),st.absarc(0,1.65,.68,Math.PI,0,!0),st.lineTo(.68,0),st.closePath();const J=new z(new Fn(st,{depth:.08,bevelEnabled:!1,curveSegments:14}),n.c02DarkWood);J.position.z=.01,G.add(J),v(G,1,.45,.03,n.c02GalleryCream,0,1.85,.095)}else if(pt===0)v(G,1.08,1.98,.06,n.belfryDark,0,1.02,.03);else{v(G,1.02,1.56,.08,n.c02DarkWood,0,1.48,.035),v(G,.84,1.38,.04,n.darkGlass,0,1.48,.065);for(let st=-2;st<=2;st++)v(G,.02,1.42,.02,n.iron,st*.17,1.48,.1);Ll(G,.72,0,.46,.25,n.iron)}O.add(G)}const It=X(.96,D,dt+.26),xt=new z(new ee(.62,.65,.36,12,1,!1,-Math.PI*.5,Math.PI),m);xt.position.y=.16,xt.castShadow=!0,It.add(xt);const q=$r(20207),L=(pt,Ot,Ht,G,st,J,rt=0)=>{const nt=new z(new Un(st,st*.92),J);nt.position.set(Ot,Ht,G),nt.rotation.set((q()-.5)*.35,(q()-.5)*.55,rt),nt.castShadow=!0,pt.add(nt);const vt=new z(new Un(st*.85,st*.85),J);vt.position.set(Ot,Ht,G+.05),vt.rotation.set(.32+(q()-.5)*.35,.72+(q()-.5)*.5,rt+.6),pt.add(vt)},ht=new z(new ee(.055,.09,3.35,7),n.c02VineWoodMat);ht.position.set(.12,1.78,.04),ht.rotation.z=.12,It.add(ht);const ut=new z(new ee(.038,.055,4.8,6),n.c02VineWoodMat);ut.position.set(-2.05,3.62,.06),ut.rotation.z=Math.PI*.5-.06,It.add(ut);for(let pt=0;pt<28;pt++){const Ot=-.55-pt*.21+(q()-.5)*.28,Ht=3.55+Math.sin(pt*.7)*.36+(pt<5?-pt*.18:0),G=.08+(q()-.5)*.14;L(It,Ot,Ht,G,.78+q()*.42,n.c02IvyMat,q()*Math.PI)}for(let pt=0;pt<18;pt++){const Ot=.55+pt*.2,Ht=.2+(q()-.5)*.4;L(It,Ht,Ot,.1+(q()-.5)*.1,.65+q()*.38,n.c02IvyMat,q()*Math.PI)}const Tt=X(.98,D+3.52,dt+.32);l.push(tg(Tt,.62,n)),O.add(Tt),O.add(It);const Rt=(R[0]-w[0])/A,Gt=(R[1]-w[1])/A,Bt=-_,N=-b,P=[g,x,p].filter(Boolean).flatMap(pt=>pt.exterior);let it=1/0,gt=-1/0,bt=1/0,mt=-1/0;for(const[pt,Ot]of P){const Ht=pt*Rt+Ot*Gt,G=pt*Bt+Ot*N;Ht<it&&(it=Ht),Ht>gt&&(gt=Ht),G<bt&&(bt=G),G>mt&&(mt=G)}const Jt={cx:(it+gt)*.5*Rt+(bt+mt)*.5*Bt,cz:(it+gt)*.5*Gt+(bt+mt)*.5*N,ux:Rt,uz:Gt,vx:Bt,vz:N,lenU:gt-it,lenV:mt-bt},Nt=3.45;Q1(i,Jt,U,Nt,M,y,m,n);for(const pt of ot)j1(i,Jt,(pt-.5)*A,U,Nt,M,S,n,B);const ae=(r.get(`${x.id}_e4`)||a).decGroup,Et=[13.53,-24.11],Wt=[10.98,-13.51],Xt=Math.hypot(Wt[0]-Et[0],Wt[1]-Et[1]),se=Sn(Et,Wt,(Wt[1]-Et[1])/Xt,-(Wt[0]-Et[0])/Xt,e);for(let pt=0;pt<14;pt++){const Ot=se.placeOnFacade(.025,D+.3+pt*.48,.04);v(Ot,pt%2===0?.5:.32,.42,.08,m,0,0,0,!0),ae.add(Ot)}for(const[pt,Ot]of[[.28,!1],[.56,!0]]){const Ht=se.placeOnFacade(pt,D+1.55,.03);v(Ht,1.06,1.62,.09,m,0,0,.03),v(Ht,.82,1.38,.05,n.darkGlass,0,0,.06);for(let J=-2;J<=2;J++)v(Ht,.02,1.38,.02,n.iron,J*.16,0,.095);ae.add(Ht);const G=se.placeOnFacade(pt,F+1.48,.03);v(G,1.08,1.88,.09,m,0,0,.03),v(G,.84,1.64,.05,n.darkGlass,0,0,.06),v(G,1.06,.04,.04,n.iron,0,-.35,.1);for(let J=-2;J<=2;J++)v(G,.02,.5,.02,n.iron,J*.18,-.6,.1);ae.add(G);const st=se.placeOnFacade(Ot?.52:.34,U+1.35,.03);if(!Ot)v(st,.72,1.02,.08,m,0,0,.03),v(st,.52,.84,.05,n.darkGlass,0,0,.055);else{v(st,1.08,1.72,.08,m,0,0,.03),v(st,.86,1.5,.05,n.c02DarkWood,0,0,.055),v(st,1.24,.12,.44,n.lintelStone,0,-.88,.2,!0),v(st,1.2,.035,.035,n.iron,0,-.02,.38);for(let J=-4;J<=4;J++)v(st,.02,.88,.02,n.iron,J*.13,-.45,.38)}ae.add(st)}for(let pt=0;pt<18;pt++){const Ot=.02+pt%6*.055,Ht=D+3.1+Math.floor(pt/6)*.52+(q()-.5)*.26,G=se.placeOnFacade(Ot,Ht,.12);L(G,0,0,0,.72+q()*.36,n.c02IvyMat,q()*Math.PI),ae.add(G)}const Vt=se.placeOnFacade(-.14,D+.65,1.55);Vt.rotation.y+=Math.PI*.5,v(Vt,3,.04,.04,n.iron,0,.5,0),v(Vt,3,.035,.035,n.iron,0,-.45,0);for(let pt=0;pt<15;pt++)v(Vt,.022,1,.022,n.iron,(pt/14-.5)*2.85,.02,0);for(let pt=0;pt<14;pt++)L(Vt,(pt/13-.5)*2.75,.16+(q()-.5)*.28,(q()-.5)*.12,.72+q()*.3,n.c02IvyMat,q()*Math.PI);if(ae.add(Vt),c){const pt=c.exterior,Ot=Math.min(...pt.map(([he,ge])=>e(he,ge))),Ht=12.6;$n(s,t.id,c);for(let he=0;he<pt.length;he++){const ge=pt[he],ie=pt[(he+1)%pt.length],re=Math.hypot(ie[0]-ge[0],ie[1]-ge[1]);if(re<.05)continue;const Se=`${c.id}_e${he}`,Ce=vn(ge,ie,Ot-2.6,Ht,3,!1),Yt=new z(Ce,m);Yt.castShadow=!0,Yt.receiveShadow=!0,Yt.userData={buildingId:t.id,wallKey:Se,isMainFacade:!1},i.add(Yt),o.push(Yt);const be=vn(ge,ie,Ot,Ht,3,!0),Me=new z(be,new yt({visible:!1}));Me.visible=!1,Me.userData={buildingId:t.id,wallKey:Se,isPhotoOverlay:!0},i.add(Me);const Re=(ie[1]-ge[1])/re,We=-(ie[0]-ge[0])/re;r.set(Se,{wallKey:Se,label:ni(Re,We,re),mesh:Yt,overlayMesh:Me,decGroup:new xe,width:re,height:Ht-Ot,midX:(ge[0]+ie[0])*.5,midZ:(ge[1]+ie[1])*.5,midGroundY:e((ge[0]+ie[0])*.5,(ge[1]+ie[1])*.5),nx:Re,nz:We,hasPhoto:!1,photoDataUrl:null})}const G=new xn;pt.forEach(([he,ge],ie)=>{ie===0?G.moveTo(he,-ge):G.lineTo(he,-ge)}),G.closePath();const st=new z(new Qn(G),n.c02IvyClusterMat);st.rotation.x=-Math.PI/2,st.position.y=Ht+.04,st.receiveShadow=!0,i.add(st);const J=$r(33007);for(let he=0;he<54;he++){const ge=he<34?3:0,ie=pt[ge],re=pt[(ge+1)%pt.length],Se=J(),Ce=ie[0]+(re[0]-ie[0])*Se+(J()-.5)*.28,Yt=ie[1]+(re[1]-ie[1])*Se+(J()-.5)*.28,be=Ht-.06+J()*.42;L(i,Ce,be,Yt,.68+J()*.46,n.c02IvyMat,J()*Math.PI)}for(let he=0;he<16;he++){const ge=1.65+(J()-.5)*1.3,ie=-7.8+(J()-.5)*1.7,re=Ht+.35+J()*1.05;L(i,ge,re,ie,.66+J()*.34,n.c02IvyMat,J()*Math.PI);const Se=new z(new zi(.08+J()*.04,1),n.c02TrumpetRedMat);Se.position.set(ge+.14,re+.08,ie+.12),i.add(Se)}const rt=new xe;rt.position.set(2.35,Ht-.1,-6.2),rt.rotation.y=.36,v(rt,.08,1.85,.08,n.c02DarkWood,-.52,.5,0,!0),v(rt,.08,1.85,.08,n.c02DarkWood,.52,.5,0,!0),v(rt,1.32,.74,.06,n.c02WelcomeSign,0,1.25,.04,!0),i.add(rt);const nt=e(2.8,-3.5);l.push(eg(i,2.8,nt-.15,-3.5,n));const vt=[-3.62,-2.53],Pt=[-10,-3.6],ne=Math.hypot(Pt[0]-vt[0],Pt[1]-vt[1]),Kt=new xe,jt=(vt[0]+Pt[0])*.5,_e=(vt[1]+Pt[1])*.5,Qt=e(jt,_e);Kt.position.set(jt,Qt+.55,_e),Kt.rotation.y=Math.atan2(1.0700000000000003,Pt[0]-vt[0]),v(Kt,ne,.04,.04,n.iron,0,.45,0),v(Kt,ne,.035,.035,n.iron,0,-.35,0);for(let he=0;he<24;he++)v(Kt,.022,.96,.022,n.iron,(he/23-.5)*ne,.02,0);for(const he of[-ne*.5,0,ne*.5])v(Kt,.09,1.25,.09,n.c02DarkWood,he,-.05,0,!0);i.add(Kt)}if(f){const pt=f.exterior,Ot=Math.min(...pt.map(([ie,re])=>e(ie,re))),G=Math.max(...pt.map(([ie,re])=>e(ie,re)))+4.25;h=Math.max(h,G),$n(s,t.id,f);for(let ie=0;ie<pt.length;ie++){const re=pt[ie],Se=pt[(ie+1)%pt.length],Ce=Math.hypot(Se[0]-re[0],Se[1]-re[1]);if(Ce<.05)continue;const Yt=`${f.id}_e${ie}`,be=vn(re,Se,Ot-3.6,G,3.3,!1),Me=new z(be,m);Me.castShadow=!0,Me.receiveShadow=!0,Me.userData={buildingId:t.id,wallKey:Yt,isMainFacade:!1},i.add(Me),o.push(Me);const Re=vn(re,Se,Ot,G,3.3,!0),We=new z(Re,new yt({visible:!1}));We.visible=!1,We.userData={buildingId:t.id,wallKey:Yt,isPhotoOverlay:!0},i.add(We);const At=new xe;At.userData={buildingId:t.id,wallKey:Yt,isFacadeDetail:!0,isMainDetail:!1},i.add(At);const te=(Se[1]-re[1])/Ce,ce=-(Se[0]-re[0])/Ce;r.set(Yt,{wallKey:Yt,label:ni(te,ce,Ce),mesh:Me,overlayMesh:We,decGroup:At,width:Ce,height:G-Ot,midX:(re[0]+Se[0])*.5,midZ:(re[1]+Se[1])*.5,midGroundY:e((re[0]+Se[0])*.5,(re[1]+Se[1])*.5),nx:te,nz:ce,hasPhoto:!1,photoDataUrl:null})}const st=pt[5],J=pt[0],rt=Math.hypot(J[0]-st[0],J[1]-st[1]),nt=(J[0]-st[0])/rt,vt=(J[1]-st[1])/rt,Pt=-vt,ne=nt;let Kt=1/0,jt=-1/0,_e=1/0,Qt=-1/0;for(const[ie,re]of pt){const Se=ie*nt+re*vt,Ce=ie*Pt+re*ne;Se<Kt&&(Kt=Se),Se>jt&&(jt=Se),Ce<_e&&(_e=Ce),Ce>Qt&&(Qt=Ce)}const he={cx:(Kt+jt)*.5*nt+(_e+Qt)*.5*Pt,cz:(Kt+jt)*.5*vt+(_e+Qt)*.5*ne,ux:nt,uz:vt,vx:Pt,vz:ne,lenU:jt-Kt,lenV:Qt-_e};hi(i,he,G,.56,C,m,n,-1,!1);const ge=r.get(`${f.id}_e5`);if(ge){const ie=ge.decGroup,re=Sn(st,J,(J[1]-st[1])/rt,-(J[0]-st[0])/rt,e),Se=re.groundAtS(.14),Ce=re.placeOnFacade(.14,Se,.03);v(Ce,2.32,.24,.14,n.c02DarkWood,0,2.52,.04,!0),v(Ce,2.05,2.48,.07,n.c02BarnDoor,0,1.22,.03,!0),ie.add(Ce);const Yt=re.groundAtS(.4),be=G-(Yt-.15),Me=rt*.5,Re=re.placeOnFacade(.4,Yt-.1+be*.5,.065),We=new z(new Un(Me,be+.15),n.c02IvyMat);We.receiveShadow=!0,Re.add(We),ie.add(Re);const At=$r(44007);for(let ce=0;ce<28;ce++){const Te=.18+At()*.44,ze=re.groundAtS(Te),Ne=.1+At()*.85;if(Te<.27&&Ne<.52&&At()>.35)continue;const I=ze+Ne*(G-ze),tt=re.placeOnFacade(Te,I,.09+At()*.11),ct=new z(new Un(.95+At()*.45,.9+At()*.45),n.c02IvyMat);ct.rotation.set((At()-.5)*.24,(At()-.5)*.38,At()*Math.PI),ct.castShadow=!0,ct.receiveShadow=!0,tt.add(ct),ie.add(tt)}const te=re.placeOnFacade(.84,G-1.15,.03);v(te,.78,.14,.12,n.lintelStone,0,.38,.04),v(te,.6,.66,.07,n.belfryDark,0,0,.03),ie.add(te)}}for(const pt of[d,u].filter(Boolean)){const Ot=pt.exterior,Ht=Ot.map(([rt,nt])=>e(rt,nt)),G=Math.min(...Ht),J=Math.max(...Ht)+2.85;$n(s,t.id,pt);for(let rt=0;rt<Ot.length;rt++){const nt=Ot[rt],vt=Ot[(rt+1)%Ot.length],Pt=Math.hypot(vt[0]-nt[0],vt[1]-nt[1]);if(Pt<.05)continue;const ne=`${pt.id}_e${rt}`,Kt=vn(nt,vt,G-3,J,3.4,!1),jt=new z(Kt,m);jt.castShadow=!0,jt.receiveShadow=!0,jt.userData={buildingId:t.id,wallKey:ne,isMainFacade:!1},i.add(jt),o.push(jt);const _e=vn(nt,vt,G,J,3.4,!0),Qt=new z(_e,new yt({visible:!1}));Qt.visible=!1,Qt.userData={buildingId:t.id,wallKey:ne,isPhotoOverlay:!0},i.add(Qt);const he=(vt[1]-nt[1])/Pt,ge=-(vt[0]-nt[0])/Pt;r.set(ne,{wallKey:ne,label:ni(he,ge,Pt),mesh:jt,overlayMesh:Qt,decGroup:new xe,width:Pt,height:J-G,midX:(nt[0]+vt[0])*.5,midZ:(nt[1]+vt[1])*.5,midGroundY:e((nt[0]+vt[0])*.5,(nt[1]+vt[1])*.5),nx:he,nz:ge,hasPhoto:!1,photoDataUrl:null})}fs(i,Ot,J,C,3.2)}return{walls:r,mainFacade:a,buildingMaxY:Math.max(h,U+3.6),lanternRefs:l,customFocus:{x:8.5,z:1.5,lookX:-2.5,lookZ:-14,pitch:.13},customStyleLabel:"Arquitectura real modelada en 3D (galería de 5 arcos, 5 buhardillas, fachada Este ocre y borda con hiedra)"}}function Ni(i,t,e,n,o,s,r,a,l){const[h,d]=t,[u,c]=e,f=u-h,g=c-d,x=Math.hypot(f,g),p=g/x,m=-f/x,y=Sn(t,e,p,m,l).placeOnFacade(n,o,.02);v(y,s+.22,.14,.12,a.c06CutStone,0,r*.5+.06,.04,!0),v(y,s+.22,.12,.16,a.c06CutStone,0,-r*.5-.05,.06,!0),v(y,s,r,.06,a.belfryDark,0,0,.02),v(y,s-.12,r-.1,.04,a.c06WoodShutter,0,0,.042),i.add(y)}function ig(i,t,e){const n=new xe;v(n,.06,.34,.05,e.iron,0,-.05,.03),v(n,.04,.04,t,e.iron,0,.08,t*.5);const o=new z(new ve(.028,.32,.028),e.iron);o.position.set(0,-.05,t*.36),o.rotation.x=.76,n.add(o);const s=new z(new pi(.07,.012,6,12),e.iron);s.rotation.y=Math.PI/2,s.position.set(0,-.01,t*.24),n.add(s);const r=t-.04,a=new z(new _n(.19,.16,4),e.iron);a.rotation.y=Math.PI/4,a.position.set(0,.02,r),n.add(a);const l=new yt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),h=new z(new ee(.115,.08,.27,4),l);h.rotation.y=Math.PI/4,h.position.set(0,-.15,r),n.add(h);const d=new z(new ee(.085,.04,.06,4),e.iron);d.rotation.y=Math.PI/4,d.position.set(0,-.31,r),n.add(d);const u=new mi(16758880,0,20,1.65);return u.position.set(0,-.22,r+.22),n.add(u),i.add(n),{glassMat:l,light:u}}function og(i,t,e,n,o){v(i,.17,.1,.54,o,t,e+.1,n,!0),v(i,.15,.1,.39,o,t,e,n-.075,!0),v(i,.14,.09,.24,o,t,e-.09,n-.15,!0)}function Dl(i,t,e,n,o,s,r="z"){const l=[[0,0,.24,.08075],[.24,.08075,.54,.095],[.54,.095,.82,.04275],[.82,.04275,1,0]];for(const[h,d,u,c]of l){const f=e+h*n,g=e+u*n,x=g-f,p=c-d,m=Math.hypot(x,p),S=new z(new ve(.018,m+.008,.018),s),y=(f+g)*.5,M=(d+c)*.5;r==="z"?(S.position.set(t,y,o+M),S.rotation.x=Math.atan2(p,x)):(S.position.set(t+(r==="x+"?M:-M),y,o),S.rotation.z=(r==="x+"?-1:1)*Math.atan2(p,x)),i.add(S)}}function Ul(i,t,e,n,o,s=!1){v(i,t,.12,e,o.c06CutStone,0,-.06,e*.5+.02,!0,!0);for(let u=0;u<n;u++){const f=((n===1?.5:u/(n-1))-.5)*(t-.42);og(i,f,-.26,e*.46,o.c06CutStone)}const r=.96,a=e-.04,l=t-.08,h=s?o.c06RailTop:o.iron;v(i,l,.036,.036,h,0,r,a),v(i,l,.022,.022,o.iron,0,r-.16,a+.038),v(i,l,.026,.026,o.iron,0,.24,a+.08),v(i,l,.03,.03,o.iron,0,.04,a);const d=Math.max(10,Math.round(l*6.8));for(let u=0;u<d;u++){const c=(u/(d-1)-.5)*(l-.06);if(Dl(i,c,.02,r-.02,a,o.iron,"z"),u<d-1&&u%2===0){const f=c+(l-.06)/((d-1)*2),g=new z(new pi(.048,.008,5,10),o.iron);g.position.set(f,.13,a+.048),i.add(g)}}for(const u of[-1,1]){const c=u*(l*.5-.01),f=u>0?"x+":"x-";v(i,.03,.034,e-.06,h,c,r,e*.5+.01),v(i,.026,.026,e-.06,o.iron,c,.04,e*.5+.01);for(let g=0;g<4;g++){const x=.14+g/3*(e-.2);Dl(i,c,.02,r-.02,x,o.iron,f)}}}function qr(i,t,e,n,o,s=.34,r=.22){v(i,t+s,r,.14,o.c06CutStone,0,e*.5+r*.45,.04,!0),n&&v(i,t+.24,.11,.18,o.c06CutStone,0,-e*.5-.05,.06,!0),v(i,t+.08,e+.04,.06,o.belfryDark,0,0,.022),v(i,t,e,.045,o.c06WoodShutter,0,0,.046),v(i,.022,e-.06,.02,o.belfryDark,0,0,.066)}function sg(i,t,e,n,o){const s=new xe;s.position.set(t,e,n);const r=new z(new ee(.24,.3,3,12),o.c06CutStone);r.position.y=.7,r.castShadow=!0,r.receiveShadow=!0,s.add(r);const a=new z(new ee(.36,.32,.11,12),o.c06CutStone);a.position.y=2.02,a.castShadow=!0,s.add(a);const l=new z(new ee(.22,.23,.28,12),o.belfryDark);l.position.y=2.21,s.add(l);const h=new z(new ee(.38,.35,.11,12),o.c06CutStone);h.position.y=2.4,h.castShadow=!0,s.add(h);for(let c=0;c<4;c++){const f=c/4*Math.PI*2,g=new z(new ve(.06,.3,.06),o.c06CutStone);g.position.set(Math.cos(f)*.23,2.21,Math.sin(f)*.23),s.add(g)}const d=new z(new _n(.42,.42,12),o.c06CutStone);d.position.y=2.66,d.castShadow=!0,s.add(d);const u=new z(new _n(.11,.44,10),o.c06CutStone);u.position.y=3.04,u.castShadow=!0,s.add(u),i.add(s)}function rg(i,t,e,n,o,s){const r=new Map;let a=null;const l=[],h=t.parts[0];$n(s,t.id,h);const d=[14.35,-11.4],u=[22.35,-9.35],c=[17.25,-22.74],f=[25.33,-20.74],g=e(d[0],d[1]),x=e(u[0],u[1]),p=(g+x)*.5,m=Math.min(g,x,e(c[0],c[1]),e(f[0],f[1])),S=m-3.6,y=g+7.35,M=y+4.4,C=new yt({map:n.c06RubbleStone.map,bumpMap:n.c06RubbleStone.bumpMap,bumpScale:.13,roughness:.91,metalness:.02}),T=ii(n.c06RoofSlate,1,1),A=(rt,nt,vt,Pt,ne,Kt=!1)=>{const jt=Math.hypot(Pt[0]-vt[0],Pt[1]-vt[1]),_e=(Pt[1]-vt[1])/jt,Qt=-(Pt[0]-vt[0])/jt,he=(vt[0]+Pt[0])*.5,ge=(vt[1]+Pt[1])*.5,ie=e(he,ge),re=vn(vt,Pt,S,y,ne,!1),Se=new z(re,C);Se.castShadow=!0,Se.receiveShadow=!0,Se.userData={buildingId:t.id,wallKey:rt,isMainFacade:Kt},i.add(Se),o.push(Se);const Ce=vn(vt,Pt,ie-.15,y,ne,!0),Yt=new z(Ce,new yt({visible:!1}));Yt.position.set(_e*.04,0,Qt*.04),Yt.visible=!1,Yt.userData={buildingId:t.id,wallKey:rt,isPhotoOverlay:!0},i.add(Yt);const be=new xe;be.userData={buildingId:t.id,wallKey:rt,isFacadeDetail:!0,isMainDetail:Kt},i.add(be);const Me={wallKey:rt,label:nt,mesh:Se,overlayMesh:Yt,decGroup:be,width:jt,height:y-(ie-.15),midX:he,midZ:ge,midGroundY:ie,nx:_e,nz:Qt,hasPhoto:!1,photoDataUrl:null};return r.set(rt,Me),Me},R=Math.hypot(d[0]-u[0],d[1]-u[1]);a=A("main_front_south",`Fachada principal (Sur) · ${R.toFixed(1).replace(".",",")} m`,u,d,3.6,!0);const w=A("side_west","Fachada lateral Oeste · 11,7 m",d,c,3.6),_=A("rear_north","Fachada trasera (Norte) · 8,3 m",c,f,3.6),b=A("side_east","Fachada lateral Este · 11,8 m",f,u,3.6);Ni(w.decGroup,d,c,.25,p+3.85,.86,1.12,n,e),Ni(w.decGroup,d,c,.25,p+6.05,.84,1.04,n,e),Ni(_.decGroup,c,f,.3,p+3.85,.9,1.18,n,e),Ni(_.decGroup,c,f,.7,p+3.85,.9,1.18,n,e),Ni(_.decGroup,c,f,.3,p+6.1,.86,1.1,n,e),Ni(_.decGroup,c,f,.7,p+6.1,.86,1.1,n,e),Ni(b.decGroup,f,u,.62,p+3.85,.86,1.12,n,e),Ni(b.decGroup,f,u,.62,p+6.05,.84,1.06,n,e);const D=Math.hypot(u[0]-f[0],u[1]-f[1]),U=Sn(f,u,(u[1]-f[1])/D,-(u[0]-f[0])/D,e).placeOnFacade(.055,x+3.96,.04);l.push(ig(U,.68,n)),b.decGroup.add(U);const k=a.decGroup,W=d[0]-u[0],B=(d[1]-u[1])/R,X=-W/R,et=Sn(u,d,B,X,e),ot=Math.floor((y-m)/.48);for(let rt=0;rt<ot;rt++){const nt=m+.24+rt*.48;if(nt>y-.15)continue;const Pt=rt%2===0?.46:.28,ne=et.placeOnFacade(0,nt,.02);v(ne,Pt,.38,.06,n.c06CutStone,Pt*.5-.02,0,.01),k.add(ne);const Kt=et.placeOnFacade(1,nt,.02);v(Kt,Pt,.38,.06,n.c06CutStone,-Pt*.5+.02,0,.01),k.add(Kt)}const dt=et.placeOnFacade(.012,(y+g)*.5,.1);dt.add(new z(new ee(.04,.04,y-g+.2,8),n.iron)),k.add(dt);const K=et.groundAtS(.27),V=et.placeOnFacade(.27,K,.02),lt=1.12,j=2.08;for(const rt of[-1,1])v(V,.22,j+.06,.16,n.c06CutStone,rt*(lt*.5+.11),j*.5,.05,!0),v(V,.28,.24,.22,n.c06CutStone,rt*(lt*.5+.11),.1,.07,!0);v(V,1.68,.28,.18,n.c06CutStone,0,j+.14,.06,!0),v(V,lt+.04,j+.02,.06,n.belfryDark,0,j*.5,.01),v(V,lt,j,.045,n.c06DoorWood,0,j*.5,.032);const ft=j*.38;v(V,lt,ft,.03,n.c06Kickplate,0,ft*.5,.055),v(V,.26,.84,.025,n.darkGlass,0,ft+.62,.058),v(V,.04,.16,.04,n.iron,.36,.96,.072),v(V,1.62,.08,.92,n.c06BenchTop,0,-.02,.46,!1,!0),k.add(V);const Mt=et.groundAtS(.095),Dt=et.placeOnFacade(.095,Mt+1.82,.02);v(Dt,.42,.42,.04,n.c06CRPlaque,0,0,.02),k.add(Dt);const Ct=et.placeOnFacade(.095,Mt+1.24,.02);v(Ct,.3,.3,.06,n.iron,0,0,.008),v(Ct,.26,.26,.05,n.c06BenchTop,0,0,.022),k.add(Ct);const It=et.placeOnFacade(.085,Mt+3.25,.03);v(It,.34,.46,.14,n.c06WhiteBox,0,0,.06,!0),v(It,.025,1.38,.025,n.iron,.05,.9,.02),v(It,.72,.025,.025,n.iron,-.3,1.58,.02),v(It,.025,.56,.025,n.iron,-.14,-.34,.02),v(It,.22,.025,.025,n.iron,-.04,-.6,.02),k.add(It);const xt=et.placeOnFacade(.405,K+1.42,.03);v(xt,.24,.32,.12,n.iron,0,0,.06,!0),k.add(xt);const q=.66,L=et.groundAtS(q),ht=3.55,ut=L+.56,Tt=et.placeOnFacade(q,0,.3);v(Tt,ht,.13,.48,n.c06BenchTop,0,ut,0,!0,!0);for(const rt of[-1.36,0,1.36]){const nt=ut-.06,vt=m-.25;v(Tt,.24,nt-vt,.38,n.c06CutStone,rt,(nt+vt)*.5,0,!0,!0)}k.add(Tt);const Rt=et.placeOnFacade(.28,p+3.92,.02);v(Rt,1.06,.5,.05,n.c06WallPlaque,0,0,.02),k.add(Rt);const Gt=p+2.86,Bt=et.placeOnFacade(.585,Gt,.01);Ul(Bt,3.68,.58,5,n,!0),k.add(Bt);for(const rt of[.46,.7]){const nt=et.placeOnFacade(rt,Gt+1.01,.01);qr(nt,.98,2.02,!1,n,.34,.22),k.add(nt)}const N=p+5.28,P=et.placeOnFacade(.46,N,.01);Ul(P,1.74,.54,3,n,!1),k.add(P);const it=et.placeOnFacade(.46,N+.99,.01);qr(it,.98,1.98,!1,n,.44,.22),k.add(it);const gt=1.16,bt=et.placeOnFacade(.7,N+1.98-gt*.5,.01);qr(bt,.92,gt,!0,n,.34,.2),k.add(bt);const mt=-B,Jt=-X,Nt=-Jt,$t=mt,ae=[d,u,c,f];let Et=1/0,Wt=-1/0,Xt=1/0,se=-1/0;for(const[rt,nt]of ae){const vt=rt*mt+nt*Jt,Pt=rt*Nt+nt*$t;vt<Et&&(Et=vt),vt>Wt&&(Wt=vt),Pt<Xt&&(Xt=Pt),Pt>se&&(se=Pt)}const Vt={cx:(Et+Wt)*.5*mt+(Xt+se)*.5*Nt,cz:(Et+Wt)*.5*Jt+(Xt+se)*.5*$t,ux:mt,uz:Jt,vx:Nt,vz:$t,lenU:Wt-Et,lenV:se-Xt};hi(i,Vt,y,.51,T,C,n,-1,!1);const pt=Math.min(3.5,Math.max(1.5,Vt.lenV*.5*.51)),Ot=(rt,nt,vt)=>[Vt.cx+rt*Vt.ux+nt*Vt.vx,vt,Vt.cz+rt*Vt.uz+nt*Vt.vz],Ht=-Vt.lenU*.5-.44,G=Vt.lenV*.5+.48,st=Ot(Ht,0,y+pt+.04);for(const rt of[-1,1]){const nt=Ot(Ht,rt*G,y-.14),vt=new Z(...nt),Pt=new Z(...st),ne=new Z().subVectors(Pt,vt),Kt=new z(new ve(.18,ne.length()+.1,.24),n.darkTimber);Kt.position.copy(vt).add(Pt).multiplyScalar(.5),Kt.quaternion.setFromUnitVectors(new Z(0,1,0),ne.normalize()),i.add(Kt)}const J=Ot(-Vt.lenU*.5+1.85,2.78,y+pt*.62);return sg(i,J[0],J[1],J[2],n),{walls:r,mainFacade:a,buildingMaxY:M,lanternRefs:l,customFocus:{x:14.2,z:.2,lookX:18.35,lookZ:-10.38,pitch:.22},customStyleLabel:"Arquitectura real modelada en 3D (Casa Rural nº 9: piedra del Sobrarbe, balcones de forja panzuda, banco corrido y chimenea espantabrujas)"}}function ag(i,t,e,n,o,s,r){const[a,l]=t,[h,d]=e,u=h-a,c=d-l,f=Math.hypot(u,c);if(f<3.6||s<1)return;const g=c/f,x=-u/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/4.2)));for(let S=1;S<Math.min(s,3);S++){const y=n+S*2.95+.6;if(!(y+.95>o))for(let M=0;M<m;M++){const C=(M+1)/(m+1),T=new xe;T.position.set(a+u*C+g*.03,y,l+c*C+x*.03),T.rotation.y=p,v(T,1,1.38,.08,r.c12DoorStone,0,0,.03),v(T,.74,1.12,.05,r.c12DarkTimber,0,0,.06),v(T,.58,.92,.04,r.darkGlass,0,0,.078),i.add(T)}}}function Zr(i,t,e,n,o){const a=t*.5,l=e*.5,h=t-.14*2,d=e-.14*2;v(i,.14,e-.14,.09,o.c12WhiteTrim,-a+.14*.5,-.14*.5,.055,!0),v(i,.14,e-.14,.09,o.c12WhiteTrim,a-.14*.5,-.14*.5,.055,!0),v(i,t+.04,.14,.11,o.c12WhiteTrim,0,-l+.14*.5,.065,!0);const u=new xn;u.moveTo(-a,0),u.quadraticCurveTo(0,.11,a,0),u.lineTo(a,.14+.02),u.quadraticCurveTo(0,.11+.14+.02,-a,.14+.02),u.closePath();const c=new z(new Fn(u,{depth:.09,bevelEnabled:!1,curveSegments:14}),o.c12WhiteTrim);c.position.set(0,l-.14,.01),c.castShadow=!0,i.add(c);const f=new xn;f.moveTo(-h*.5,-d*.5),f.lineTo(h*.5,-d*.5),f.lineTo(h*.5,d*.5),f.quadraticCurveTo(0,d*.5+.11,-h*.5,d*.5),f.closePath();const g=new z(new Qn(f,12),o.c12RevealBlueGrey);g.position.set(0,0,.032),i.add(g),v(i,.11,d,.065,o.c12RevealBlueGrey,-h*.5+.055,0,.058),v(i,.11,d,.065,o.c12RevealBlueGrey,h*.5-.055,0,.058),v(i,h,.09,.065,o.c12RevealBlueGrey,0,-d*.5+.045,.058);const x=h-.18,p=d-.14;v(i,x,p,.035,o.c12DarkTimber,0,-.02,.048);const m=(x-.11)*.5,S=p-.14;if(v(i,m,S,.028,o.darkGlass,-m*.5-.018,-.02,.06),v(i,m,S,.028,o.darkGlass,m*.5+.018,-.02,.06),v(i,.04,p-.04,.042,o.c12DarkTimber,0,-.02,.068),v(i,x-.04,.04,.04,o.c12DarkTimber,0,p*.22,.068),n){const y=Math.min(.56,p*.34),M=-d*.5+.04,C=.115;v(i,h-.02,.032,.032,o.iron,0,M+y,C),v(i,h-.02,.026,.026,o.iron,0,M+.04,C);const T=Math.max(5,Math.round(h*6.5));for(let A=0;A<T;A++){const w=(A/(T-1)-.5)*(h-.14);v(i,.02,y,.02,o.iron,w,M+y*.5,C)}}}function cg(i,t,e,n){const r=t*.5,a=e*.5,l=t-.14*2,h=e-.14;v(i,.14,e-.14,.095,n.c12WhiteTrim,-r+.14*.5,-.14*.5,.055,!0),v(i,.14,e-.14,.095,n.c12WhiteTrim,r-.14*.5,-.14*.5,.055,!0);const d=new xn;d.moveTo(-r,0),d.quadraticCurveTo(0,.14,r,0),d.lineTo(r,.14+.03),d.quadraticCurveTo(0,.14+.14+.03,-r,.14+.03),d.closePath();const u=new z(new Fn(d,{depth:.095,bevelEnabled:!1,curveSegments:16}),n.c12WhiteTrim);u.position.set(0,a-.14,.01),u.castShadow=!0,i.add(u);const c=new xn;c.moveTo(-l*.5,-a),c.lineTo(l*.5,-a),c.lineTo(l*.5,a-.14),c.quadraticCurveTo(0,a-.14+.14,-l*.5,a-.14),c.closePath();const f=new z(new Qn(c,14),n.c12RevealBlueGrey);f.position.set(0,0,.032),i.add(f),v(i,.14,h,.075,n.c12RevealBlueGrey,-l*.5+.07,-.14*.5,.06),v(i,.14,h,.075,n.c12RevealBlueGrey,l*.5-.07,-.14*.5,.06);const g=l-.24,x=h-.12;v(i,g,x,.04,n.c12DarkTimber,0,-.14*.5-.04,.048);const p=(g-.12)*.5;v(i,p,x*.62,.03,n.darkGlass,-p*.5-.018,.14,.062),v(i,p,x*.62,.03,n.darkGlass,p*.5+.018,.14,.062),v(i,.04,x,.045,n.c12DarkTimber,0,-.14*.5-.04,.07);const m=t+.14,S=.36;v(i,m,.11,S,n.c12DoorStone,0,-a-.04,S*.5+.02,!0);const y=1,M=-a+.02,C=S-.03;v(i,m-.04,.038,.038,n.iron,0,M+y,C),v(i,m-.04,.03,.03,n.iron,0,M+.09,C);const T=11;for(let A=0;A<T;A++){const R=(A/(T-1)-.5)*(m-.14);v(i,.022,y,.022,n.iron,R,M+y*.5,C)}for(const A of[-.77,m*.5-.03])v(i,.032,.038,S-.05,n.iron,A,M+y,S*.5+.01),v(i,.028,.028,S-.05,n.iron,A,M+.09,S*.5+.01)}function lg(i,t){const h=.41999999999999993,d=1.14-.16,u=new xn;u.moveTo(-1.52,-1.14),u.lineTo(-1.52,h+.04),u.bezierCurveTo(-1.52,1.14+.06,-1.52*.45,1.14+.14,0,1.14+.14),u.bezierCurveTo(1.52*.45,1.14+.14,1.52,1.14+.06,1.52,h+.04),u.lineTo(1.52,-1.14),u.lineTo(1.36,-1.14),u.lineTo(1.36,h),u.bezierCurveTo(1.36,d-.02,1.36*.44,d+.12,0,d+.12),u.bezierCurveTo(-1.36*.44,d+.12,-1.36,d-.02,-1.36,h),u.lineTo(-1.36,-1.14),u.closePath();const c=new z(new Fn(u,{depth:.1,bevelEnabled:!1,curveSegments:22}),t.c12WhiteTrim);c.position.set(0,0,.02),c.castShadow=!0,c.receiveShadow=!0,i.add(c);const f=new xn;f.moveTo(-1.36,-1.14),f.lineTo(1.36,-1.14),f.lineTo(1.36,h),f.bezierCurveTo(1.36,d-.02,1.36*.44,d+.12,0,d+.12),f.bezierCurveTo(-1.36*.44,d+.12,-1.36,d-.02,-1.36,h),f.closePath();const g=new Qn(f,22),x=g.attributes.position,p=g.attributes.uv,m=d+.12- -1.14;for(let b=0;b<x.count;b++){const D=(x.getX(b)+1.36)/2.72,F=(x.getY(b)+1.14)/m;p.setXY(b,D,F)}p.needsUpdate=!0;const S=new z(g,t.c12LoggiaVaultMat);S.position.set(0,0,.036),i.add(S),v(i,.09,h+1.14,.12,t.c12RevealBlueGrey,-1.36+.045,(-1.14+h)*.5,.068),v(i,.09,h+1.14,.12,t.c12RevealBlueGrey,1.36-.045,(-1.14+h)*.5,.068);const y=3.14,M=.62;v(i,y,.14,M,t.c12DoorStone,0,-1.14-.05,M*.5+.02,!0),v(i,y+.06,.06,M+.04,t.c12DoorStone,0,-1.14-.02,M*.5+.02,!0);const C=7;for(let b=0;b<C;b++){const F=-1.36+b/(C-1)*2.72;v(i,.16,.16,.46,t.c12DoorStone,F,-1.14-.18,.25,!0),v(i,.14,.16,.28,t.c12DoorStone,F,-1.14-.3,.16,!0)}const T=.96,A=-1.14+.02,R=M-.05;v(i,y-.06,.042,.042,t.iron,0,A+T,R),v(i,y-.06,.032,.032,t.iron,0,A+T-.15,R),v(i,y-.06,.032,.032,t.iron,0,A+.12,R);const w=17;for(let b=0;b<w;b++){const D=b/(w-1),F=(D-.5)*(y-.16),U=Math.sin(D*Math.PI)*.065;if(v(i,.024,T,.024,t.iron,F,A+T*.5,R+U),b%2===1&&b<w-1){const k=new z(new pi(.068,.012,6,12),t.iron);k.position.set(F,A+T-.075,R+U),i.add(k)}}const _=new z(new pi(.22,.016,6,16),t.iron);_.position.set(0,A+T*.52,R+.075),i.add(_);for(const b of[-1.53,y*.5-.04])v(i,.038,.042,M-.06,t.iron,b,A+T,M*.5+.01),v(i,.032,.032,M-.06,t.iron,b,A+.12,M*.5+.01),v(i,.024,T,.024,t.iron,b,A+T*.5,M*.5+.01)}function Fl(i,t,e,n,o,s,r,a,l){const h=-t.lenV*.5+.92,d=-.35,u=d-h,c=(h+d)*.5,f=1.56,g=n+.05,x=n+1.88,p=n+Math.min(o-.55,2.78),m=x-g,S=new xe;S.position.set(t.cx+e*t.ux+c*t.vx,0,t.cz+e*t.uz+c*t.vz),S.rotation.y=l;const y=u*.5;v(S,f,m,u,s,0,g+m*.5,0,!0,!0);const M=1.24,C=1.06,T=n+1.28;v(S,M+.16,C+.16,.1,a.c12DarkTimber,0,T,y+.04,!0),v(S,M,C,.06,a.darkGlass,0,T,y+.08),v(S,.05,C,.075,a.c12DarkTimber,0,T,y+.095),v(S,M+.22,.1,.14,a.c12DarkTimber,0,T-C*.5-.05,y+.08);const A=f*.5+.04,R=new Qn((()=>{const j=new xn;return j.moveTo(-A,x-.04),j.lineTo(A,x-.04),j.lineTo(0,p),j.closePath(),j})()),w=a.c12DarkTimber.clone();w.side=hn;const _=new z(R,w);_.position.z=y+.05,_.castShadow=!0,S.add(_);const b=_.clone();b.position.z=-u*.5,S.add(b);const D=.62,F=1.18,U=x-.12,k=y+D,W=-u*.5-.18,O=new nn,B=new Float32Array([-F,U,W,-F,U,k,0,p+.08,k,-F,U,W,0,p+.08,k,0,p+.08,W,F,U,k,F,U,W,0,p+.08,W,F,U,k,0,p+.08,W,0,p+.08,k]),X=new Float32Array([0,0,1.2,0,1.2,.7,0,0,1.2,.7,0,.7,0,0,1.2,0,1.2,.7,0,0,1.2,.7,0,.7]);O.setAttribute("position",new Ye(B,3)),O.setAttribute("uv",new Ye(X,2)),O.computeVertexNormals();const et=r.clone();et.side=hn;const ot=new z(O,et);ot.castShadow=!0,ot.receiveShadow=!0,S.add(ot);const dt=k-W,K=new z(new ee(.075,.075,dt+.14,6),a.c12DarkTimber);K.rotation.x=Math.PI/2,K.position.set(0,p+.12,(k+W)*.5),S.add(K);const V=Math.hypot(F,p+.08-U),lt=Math.atan2(p+.08-U,F);for(const j of[-1,1]){const ft=new z(new ve(V+.08,.14,.08),a.c12DarkTimber);ft.position.set(j*F*.5,(U+p+.08)*.5-.04,k+.01),ft.rotation.z=-j*lt,ft.castShadow=!0,S.add(ft);const Mt=new z(new ve(.14,.16,.58),a.c12DarkTimber);Mt.position.set(j*(f*.5+.12),x-.18,y+.28),Mt.castShadow=!0,S.add(Mt);const Dt=new z(new ve(.11,.42,.11),a.c12DarkTimber);Dt.position.set(j*(f*.5+.08),x-.42,y+.18),Dt.rotation.x=-.58,S.add(Dt)}i.add(S)}function Nl(i,t,e,n,o,s,r){const a=new xe;a.position.set(t,o,s),v(a,.05,.26,.05,r.iron,0,-.04,.03),v(a,.04,.04,n,r.iron,e*.06,.06,n*.5);const l=new z(new ve(.03,.24,.03),r.iron);l.position.set(e*.04,-.03,n*.36),l.rotation.x=.72,a.add(l);const h=e*.06,d=n-.04,u=new z(new _n(.17,.14,4),r.iron);u.rotation.y=Math.PI/4,u.position.set(h,0,d),a.add(u);const c=new yt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),f=new z(new ve(.16,.21,.16),c);f.position.set(h,-.15,d),a.add(f);const g=new mi(16758880,0,18,1.7);return g.position.set(h,-.19,d+.14),a.add(g),i.add(a),{glassMat:c,light:g}}function dg(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let h=-1/0;const d=t.parts.find(E=>E.id.endsWith("_part1")),u=t.parts.find(E=>E.id.endsWith("_part2")),c=t.parts.find(E=>E.id.endsWith("_part3")),f=t.parts.find(E=>E.id.endsWith("_part4"))||t.parts[0],g=t.parts.find(E=>E.id.endsWith("_part5")),x=t.parts.find(E=>E.id.endsWith("_part6")),p=new Set([f,g,x].filter(Boolean));let m=-1,S=-1;for(let E=0;E<f.exterior.length;E++){const H=f.exterior[E],$=f.exterior[(E+1)%f.exterior.length],Q=$[0]-H[0],at=$[1]-H[1],St=Math.hypot(Q,at);-Q/(St||1)>.7&&St>S&&(S=St,m=E)}const y=f.exterior[m],M=f.exterior[(m+1)%f.exterior.length],C=M[0]-y[0],T=M[1]-y[1],A=Math.hypot(C,T),R=T/A,w=-C/A,_=e(M[0],M[1]),b=e(y[0],y[1]),D=Math.max(_,b)+9.55,U=Math.min(...[...p].flatMap(E=>E.exterior.map(([H,$])=>e(H,$))))-3.6,W=(u?Math.max(...u.exterior.map(([E,H])=>e(E,H))):8.73)+5.75,B=(c?Math.max(...c.exterior.map(([E,H])=>e(E,H))):8.89)+1.55,et=(d?Math.max(...d.exterior.map(([E,H])=>e(E,H))):7.99)+4.9,ot=new yt({map:n.c12OchrePlaster.map,bumpMap:n.c12OchrePlaster.bumpMap,bumpScale:.055,roughness:.9,metalness:.01}),dt=new yt({map:n.c12WarmStone.map,bumpMap:n.c12WarmStone.bumpMap,bumpScale:.14,roughness:.92,metalness:.02}),K=ii(n.roofs[1],1,1);for(const E of t.parts){const H=E.exterior;if(!H||H.length<3)continue;const $=H.map(([wt,Ut])=>e(wt,Ut)),Q=Math.min(...$),at=p.has(E),St=at?U:Q-3.6;let _t;at?_t=D:E===u?_t=W:E===c?_t=B:E===d?_t=et:_t=Q+4.5,_t>h&&(h=_t),$n(s,t.id,E);for(let wt=0;wt<H.length;wt++){const Ut=H[wt],Lt=H[(wt+1)%H.length],kt=Math.hypot(Lt[0]-Ut[0],Lt[1]-Ut[1]);if(kt<.05)continue;const Ft=E===f&&wt===m,Zt=`${E.id}_e${wt}`,qt=(Lt[1]-Ut[1])/kt,fe=-(Lt[0]-Ut[0])/kt,oe=(Ut[0]+Lt[0])*.5,Ee=(Ut[1]+Lt[1])*.5,Le=e(oe,Ee),Xe=Ft?3.2:3.6,He=Ft?ot:dt,Ue=vn(Ut,Lt,St,_t,Xe,!1),we=new z(Ue,He);we.castShadow=!0,we.receiveShadow=!0,we.userData={buildingId:t.id,wallKey:Zt,isMainFacade:Ft},i.add(we),o.push(we);const ke=vn(Ut,Lt,Le-.15,_t,Xe,!0),Be=new z(ke,new yt({visible:!1}));Be.position.set(qt*.04,0,fe*.04),Be.visible=!1,Be.userData={buildingId:t.id,wallKey:Zt,isPhotoOverlay:!0},i.add(Be);const Oe=new xe;if(Oe.userData={buildingId:t.id,wallKey:Zt,isFacadeDetail:!0,isMainDetail:Ft},!Ft&&!(E===f&&wt===3||E===g&&(wt===0||wt===2)||E===x&&wt===0||E===c&&(wt===1||wt===2||wt===3)||E===u&&(wt===4||wt===5)||E===d&&(wt===1||wt===2||wt===3))&&!(E===f&&wt===0||E===g&&wt===3||E===x&&wt===3)&&!(E===u&&wt===1)&&!(E===c&&wt===0)&&!(E===f&&wt===2)&&kt>=3.8&&E!==c){const un=(e(Ut[0],Ut[1])+e(Lt[0],Lt[1]))*.5;ag(Oe,Ut,Lt,un,_t,Math.min(E.floors,3),n)}i.add(Oe);const Ze={wallKey:Zt,label:Ft?`Fachada principal (Sur) · ${kt.toFixed(1).replace(".",",")} m`:ni(qt,fe,kt),mesh:we,overlayMesh:Be,decGroup:Oe,width:kt,height:_t-(Le-.15),midX:oe,midZ:Ee,midGroundY:Le,nx:qt,nz:fe,hasPhoto:!1,photoDataUrl:null};r.set(Zt,Ze),Ft&&(a=Ze)}}const V=a.decGroup,{fYaw:lt,placeOnFacade:j,groundAtS:ft}=Sn(y,M,R,w,e),Mt=Math.min(_,b)-.55,Dt=D-.36,Ct=24,It=(Dt-Mt)/Ct;for(let E=0;E<Ct;E++){const H=E%2===0?n.c12QuoinRed:n.c12WhiteTrim,$=Mt+(E+.5)*It,Q=It*.99,at=j(0,$,0);v(at,.62,Q,.09,H,.31,0,.04,!0),v(at,.09,Q,.3,H,-.02,0,-.1,!0),V.add(at);const St=j(1,$,0);v(St,.62,Q,.09,H,-.31,0,.04,!0),v(St,.09,Q,.3,H,.02,0,-.1,!0),V.add(St)}const xt=D-6.32,q=D-3.22,L=j(.5,xt,.035);v(L,A-1.2,.22,.06,n.c12ImpostaMat,0,0,0),V.add(L);const ht=j(.5,q,.035);v(ht,A-1.2,.22,.06,n.c12ImpostaMat,0,0,0),V.add(ht);const ut=j(.5,D-.14,.24);v(ut,A+.88,.16,.56,n.c12WhiteTrim,0,0,0),V.add(ut);const Tt=j(.5,D-.42,.06),Rt=new z(new Un(A-.1,.3),n.c12DentilMat);Tt.add(Rt),V.add(Tt);const Gt=j(.5,D-.18,.48),Bt=new z(new ee(.055,.055,A+.96,8),n.c12GutterMetal);Bt.rotation.z=Math.PI/2,Gt.add(Bt),V.add(Gt);const N=ft(.946),P=D-.36,it=P-(N-.1),gt=j(.946,(P+N-.1)*.5,.11);gt.add(new z(new ee(.045,.045,it,8),n.c12GutterMetal)),V.add(gt);const bt=j(.946,D-.27,.29),mt=new z(new ee(.042,.042,.42,8),n.c12GutterMetal);mt.rotation.x=1.12,bt.add(mt),V.add(bt);const Jt=ft(.015),Nt=P-(Jt-.1),$t=j(.015,(P+Jt-.1)*.5,.1);$t.add(new z(new ee(.036,.036,Nt,8),n.c12GutterMetal)),V.add($t);const ae=D-4.76,Et=D-1.78,Wt=[{s:.13,gw:1.04,gh:1.46,uw:1.04,uh:1.96},{s:.265,gw:1.04,gh:1.46,uw:1.04,uh:1.96},{s:.685,gw:1.12,gh:1.48,uw:1.12,uh:1.96},{s:.84,gw:1.44,gh:1.52,uw:1.46,uh:2.02}];for(const E of Wt){const H=j(E.s,ft(E.s)+1.48,.02);Zr(H,E.gw,E.gh,!1,n),V.add(H);const $=j(E.s,ae,.02);Zr($,E.uw,E.uh,!0,n),V.add($);const Q=j(E.s,Et,.02);Zr(Q,E.uw,E.uh,!0,n),V.add(Q)}const Xt=.475,se=ft(Xt),Vt=j(Xt,se,.02),pt=1.22,Ot=2.34;v(Vt,.2,Ot+.14,.14,n.c12DoorStone,-pt*.5-.1,(Ot+.14)*.5-.12,.06,!0),v(Vt,.2,Ot+.14,.14,n.c12DoorStone,pt*.5+.1,(Ot+.14)*.5-.12,.06,!0),v(Vt,pt+.4,.22,.15,n.c12DoorStone,0,Ot+.02,.065,!0),v(Vt,pt,Ot,.05,n.belfryDark,0,Ot*.5-.1,.032),v(Vt,pt-.1,Ot-.08,.05,n.c12DarkTimber,0,Ot*.5-.1,.045),v(Vt,pt*.5-.12,Ot*.42,.03,n.belfryDark,-pt*.24,Ot*.65,.062),v(Vt,pt*.5-.12,Ot*.42,.03,n.belfryDark,pt*.24,Ot*.65,.062),v(Vt,pt+.46,.18,.34,n.c12DoorStone,0,.02,.14,!0),v(Vt,.36,.18,.04,n.c12Plaque11A,0,Ot+.28,.055),V.add(Vt);const Ht=j(Xt,xt+1.38,.02);cg(Ht,1.46,2.46,n),V.add(Ht);const G=j(Xt,q+1.32,.02);lg(G,n),V.add(G);const st=(y[0]-M[0])/A,J=(y[1]-M[1])/A,rt=-R,nt=-w,vt=[...p].flatMap(E=>E.exterior);let Pt=1/0,ne=-1/0,Kt=1/0,jt=-1/0;for(const[E,H]of vt){const $=E*st+H*J,Q=E*rt+H*nt;$<Pt&&(Pt=$),$>ne&&(ne=$),Q<Kt&&(Kt=Q),Q>jt&&(jt=Q)}const _e={cx:(Pt+ne)*.5*st+(Kt+jt)*.5*rt,cz:(Pt+ne)*.5*J+(Kt+jt)*.5*nt,ux:st,uz:J,vx:rt,vz:nt,lenU:ne-Pt,lenV:jt-Kt},Qt=Math.min(3.5,Math.max(1.5,_e.lenV*.5*.64));hi(i,_e,D,.64,K,dt,n,-1,!1),Fl(i,_e,(.24-.5)*_e.lenU,D,Qt,dt,K,n,lt),Fl(i,_e,(.77-.5)*_e.lenU,D,Qt,dt,K,n,lt);const ge=(g&&r.get(`${g.id}_e3`)||a).decGroup,ie=[33.54,-37.32],re=[31.21,-27.17],Se=Math.hypot(re[0]-ie[0],re[1]-ie[1]),Ce=(re[1]-ie[1])/Se,Yt=-(re[0]-ie[0])/Se,be=Sn(ie,re,Ce,Yt,e),Me=be.groundAtS(.42),Re=D+2.45,We=be.placeOnFacade(.42,(Re+Me-.1)*.5,.1);We.add(new z(new ee(.045,.045,Re-(Me-.1),8),n.c12GutterMetal)),ge.add(We);const At=.62,te=be.groundAtS(At),ce=be.placeOnFacade(At,te,.03);v(ce,1.32,.2,.16,n.c12DoorStone,0,2.18,.05,!0),v(ce,1.04,2.12,.08,n.belfryDark,0,1.02,.03),v(ce,.96,2.04,.05,n.c12DarkTimber,0,1,.045),ge.add(ce);const Te=be.groundAtS(.77),ze=be.placeOnFacade(.77,Te+1.35,.03);v(ze,.4,.9,.08,n.c12DoorStone,0,0,.02),v(ze,.26,.78,.08,n.belfryDark,0,0,.035),ge.add(ze);const Ne=be.placeOnFacade(At,ae,.03);v(Ne,1.12,.16,.14,n.c12DoorStone,0,.9,.05,!0),v(Ne,1.12,.14,.18,n.c12DoorStone,0,-.88,.06,!0),v(Ne,.88,1.66,.07,n.belfryDark,0,0,.025),v(Ne,.78,1.56,.04,n.darkGlass,0,0,.04),v(Ne,.92,.03,.03,n.iron,0,-.45,.1),ge.add(Ne);const I=be.placeOnFacade(At,Et-.1,.03);v(I,1.32,.18,.15,n.c12DoorStone,0,1.08,.05,!0),v(I,1.1,2.04,.07,n.belfryDark,0,0,.025),v(I,1,1.94,.04,n.c12DarkTimber,0,0,.042),v(I,1.32,.11,.4,n.c12DoorStone,0,-1.04,.2,!0),v(I,1.26,.036,.036,n.iron,0,-.06,.36),v(I,1.26,.03,.03,n.iron,0,-.92,.36);for(let E=0;E<9;E++){const H=(E/8-.5)*1.18;v(I,.022,.94,.022,n.iron,H,-.52,.36)}for(const E of[-.61,.61])v(I,.03,.036,.36,n.iron,E,-.06,.18);ge.add(I);const tt=be.placeOnFacade(.56,D+1.25,.03);v(tt,.78,.14,.12,n.c12DoorStone,0,.55,.04),v(tt,.6,.98,.07,n.belfryDark,0,0,.03),ge.add(tt);const ct=be.placeOnFacade(.96,be.groundAtS(.96)+3.45,.04);l.push(Nl(ct,0,1,.58,0,0,n)),ge.add(ct);const Y=r.get(`${f.id}_e2`);if(Y){const E=f.exterior[2],H=f.exterior[3],$=Math.hypot(H[0]-E[0],H[1]-E[1]),Q=Sn(E,H,(H[1]-E[1])/$,-(H[0]-E[0])/$,e),at=Q.placeOnFacade(.75,Q.groundAtS(.75)+3.85,.04);l.push(Nl(at,0,-1,.56,0,0,n)),Y.decGroup.add(at)}if(u){const E=u.exterior[5],H=u.exterior[0],$=Math.hypot(H[0]-E[0],H[1]-E[1]),Q=(H[0]-E[0])/$,at=(H[1]-E[1])/$,St=-at,_t=Q;let wt=1/0,Ut=-1/0,Lt=1/0,kt=-1/0;for(const[qt,fe]of u.exterior){const oe=qt*Q+fe*at,Ee=qt*St+fe*_t;oe<wt&&(wt=oe),oe>Ut&&(Ut=oe),Ee<Lt&&(Lt=Ee),Ee>kt&&(kt=Ee)}const Ft={cx:(wt+Ut)*.5*Q+(Lt+kt)*.5*St,cz:(wt+Ut)*.5*at+(Lt+kt)*.5*_t,ux:Q,uz:at,vx:St,vz:_t,lenU:Ut-wt,lenV:kt-Lt};hi(i,Ft,W,.62,K,dt,n,-1,!1);const Zt=r.get(`${u.id}_e1`);if(Zt){const qt=u.exterior[1],fe=u.exterior[2],oe=Math.hypot(fe[0]-qt[0],fe[1]-qt[1]),Ee=Sn(qt,fe,(fe[1]-qt[1])/oe,-(fe[0]-qt[0])/oe,e);for(const He of[.28,.72]){const Ue=Ee.groundAtS(He),we=Ee.placeOnFacade(He,Ue+3.05,.03);v(we,1.06,.16,.12,n.c12DoorStone,0,1,.04),v(we,.94,1.85,.07,n.belfryDark,0,0,.03),v(we,.88,1.78,.05,n.c12DarkTimber,0,0,.045),Zt.decGroup.add(we);const ke=Ee.placeOnFacade(He,Ue+.9,.03);v(ke,.94,1.45,.07,n.belfryDark,0,0,.03),Zt.decGroup.add(ke)}const Le=Ee.placeOnFacade(.5,W+.85,.03);v(Le,.28,.72,.07,n.belfryDark,0,0,.03),Zt.decGroup.add(Le);const Xe=Ee.placeOnFacade(.5,Ee.groundAtS(.5)+.65,.35);v(Xe,oe*.82,.04,.04,n.iron,0,.5,0),v(Xe,oe*.82,.035,.035,n.iron,0,-.35,0);for(let He=0;He<19;He++){const Ue=(He/18-.5)*(oe*.8);v(Xe,.022,.88,.022,n.iron,Ue,.08,0)}Zt.decGroup.add(Xe)}}if(c){const E=new xn;c.exterior.forEach(([at,St],_t)=>{_t===0?E.moveTo(at,-St):E.lineTo(at,-St)}),E.closePath();const H=new Qn(E);H.rotateX(-Math.PI/2);const $=new z(H,n.c12DoorStone);$.position.y=B+.02,$.receiveShadow=!0,i.add($);const Q=r.get(`${c.id}_e0`);if(Q){const at=c.exterior[0],St=c.exterior[1],_t=Math.hypot(St[0]-at[0],St[1]-at[1]),Ut=Sn(at,St,(St[1]-at[1])/_t,-(St[0]-at[0])/_t,e).placeOnFacade(.5,B+.56,.08);v(Ut,_t-.14,.04,.04,n.iron,0,.52,0),v(Ut,_t-.14,.035,.035,n.iron,0,-.46,0);const Lt=15;for(let kt=0;kt<Lt;kt++){const Ft=(kt/(Lt-1)-.5)*(_t-.24);v(Ut,.024,1.06,.024,n.iron,Ft,.02,0)}Q.decGroup.add(Ut)}}return d&&fs(i,d.exterior,et,K,3.2),{walls:r,mainFacade:a,buildingMaxY:Math.max(h,D+3.4),lanternRefs:l,customFocus:{x:30.8,z:-18.5,lookX:24,lookZ:-30.5,pitch:.26},customStyleLabel:"Arquitectura real modelada en 3D (fachada ocre, esquinales rojo/blanco, galería y buhardillas)"}}function ug(i,t,e,n,o,s,r){const[a,l]=t,[h,d]=e,u=h-a,c=d-l,f=Math.hypot(u,c);if(f<3.8||s<1)return;const g=c/f,x=-u/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.8)/4.2)));for(let S=1;S<Math.min(s,3);S++){const y=n+S*2.95+.5;if(!(y+.95>o))for(let M=0;M<m;M++){const C=(M+1)/(m+1),T=new xe;T.position.set(a+u*C+g*.03,y,l+c*C+x*.03),T.rotation.y=p,v(T,1,1.32,.08,r.c13CutStone,0,0,.02),v(T,.74,1.08,.05,r.c13WoodFrame,0,0,.055),v(T,.58,.92,.04,r.darkGlass,0,0,.072),i.add(T)}}}function hg(i,t,e,n){const o=new xe;v(o,.06,.34,.05,n.iron,0,-.05,.03),v(o,.04,.04,e,n.iron,t*.04,.08,e*.5);const s=new z(new ve(.028,.32,.028),n.iron);s.position.set(t*.03,-.05,e*.36),s.rotation.x=.76,o.add(s);const r=t*.04,a=e-.04,l=new z(new pi(.07,.012,6,12),n.iron);l.rotation.y=Math.PI/2,l.position.set(r,-.01,e*.24),o.add(l);const h=new z(new _n(.19,.16,4),n.iron);h.rotation.y=Math.PI/4,h.position.set(r,.02,a),o.add(h);const d=new yt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),u=new z(new ee(.11,.08,.26,4),d);u.rotation.y=Math.PI/4,u.position.set(r,-.15,a),o.add(u);const c=new z(new ee(.085,.04,.06,4),n.iron);c.rotation.y=Math.PI/4,c.position.set(r,-.3,a),o.add(c);const f=new mi(16758880,0,20,1.65);return f.position.set(r,-.22,a+.2),o.add(f),i.add(o),{glassMat:d,light:f}}function fg(i,t,e,n,o){v(i,.16,.1,.56,o,t,e+.1,n,!0),v(i,.15,.1,.4,o,t,e,n-.08,!0),v(i,.14,.09,.24,o,t,e-.09,n-.16,!0)}function Ol(i,t,e,n,o,s,r){v(i,t,.12,e,r.c13CutStone,0,-.06,e*.5+.02,!0,!0);for(let g=0;g<s;g++){const x=s===2?g===0?-t*.31:t*.31:(g-1)*(t*.33);fg(i,x,-.26,e*.48,r.c13CutStone)}const a=o*.5;v(i,n+.22,.14,.12,r.c13CutStone,0,o+.06,.04,!0),v(i,n+.08,o+.04,.06,r.belfryDark,0,a,.025),v(i,.06,o,.07,r.c13WoodFrame,-n*.5+.03,a,.04),v(i,.06,o,.07,r.c13WoodFrame,n*.5-.03,a,.04);const l=o*.88,h=r.c13RolledShutter.clone();h.map=r.c13RolledShutter.map.clone(),h.map.repeat.set(1,1.8),h.map.needsUpdate=!0,v(i,n-.1,l,.05,h,0,o-l*.5,.045),v(i,n-.1,o-l+.04,.04,r.darkGlass,0,(o-l)*.5,.042);const d=.96,u=e-.02,c=t-.06;v(i,c,.034,.034,r.iron,0,d,u),v(i,c,.024,.024,r.iron,0,d-.16,u),v(i,c,.026,.026,r.iron,0,.19,u),v(i,c,.028,.028,r.iron,0,.04,u);const f=Math.max(9,Math.round(c*6.5));for(let g=0;g<f;g++){const x=(g/(f-1)-.5)*(c-.06);if(v(i,.018,d-.04,.018,r.iron,x,d*.5,u),g<f-1&&g%2===0){const p=x+(c-.06)/((f-1)*2),m=new z(new pi(.052,.008,5,10),r.iron);m.position.set(p,.115,u),i.add(m)}}for(const g of[-c*.5+.01,c*.5-.01]){v(i,.026,.032,e-.04,r.iron,g,d,e*.5+.01),v(i,.022,.024,e-.04,r.iron,g,.19,e*.5+.01);for(let x=0;x<4;x++){const p=.14+x/3*(e-.2);v(i,.018,d-.04,.018,r.iron,g,d*.5,p)}}}function Jr(i,t,e,n,o){if(v(i,t+.18,.12,.16,o.c13CutStone,0,-e*.5-.05,.06,!0),v(i,t+.18,.13,.11,o.c13CutStone,0,e*.5+.06,.035,!0),v(i,t,e,.06,o.belfryDark,0,0,.022),v(i,t-.04,.06,.06,o.c13WoodFrame,0,e*.5-.03,.045),v(i,t-.04,.06,.06,o.c13WoodFrame,0,-e*.5+.03,.045),v(i,.06,e-.06,.06,o.c13WoodFrame,-t*.5+.03,0,.045),v(i,.06,e-.06,.06,o.c13WoodFrame,t*.5-.03,0,.045),v(i,t-.14,e-.12,.03,o.darkGlass,0,0,.04),v(i,.04,e-.12,.045,o.c13WoodFrame,0,0,.056),v(i,t-.14,.036,.045,o.c13WoodFrame,0,-e*.08,.056),n>0){const s=e*n,r=o.c13RolledShutter.clone();r.map=o.c13RolledShutter.map.clone(),r.map.repeat.set(1,Math.max(.6,n*1.6)),r.map.needsUpdate=!0,v(i,t-.08,s,.045,r,0,e*.5-s*.5,.064)}}function pg(i,t,e,n,o,s){const a=t.lenU*.5+.58,l=t.lenV*.5+.58,h=Math.max(1.2,a-l),d=(Dt,Ct,It)=>[t.cx+Dt*t.ux+Ct*t.vx,It,t.cz+Dt*t.uz+Ct*t.vz],u=d(-h,0,e+n),c=d(+h,0,e+n),f=d(-a,+l,e-.14),g=d(-a,-l,e-.14),x=d(+a,+l,e-.14),p=d(+a,-l,e-.14),m=Math.hypot(l,n+.14),S=a*2/3,y=h*2/3,M=l*2/3,C=m/2.4,T=(S-y)*.5,A=new nn,R=new Float32Array([...g,...f,...u,...x,...p,...c,...f,...x,...c,...f,...c,...u,...p,...g,...u,...p,...u,...c]),w=new Float32Array([0,0,M,0,M*.5,C,0,0,M,0,M*.5,C,0,0,S,0,T+y,C,0,0,T+y,C,T,C,0,0,S,0,T+y,C,0,0,T+y,C,T,C]);A.setAttribute("position",new Ye(R,3)),A.setAttribute("uv",new Ye(w,2)),A.computeVertexNormals();const _=o.clone();_.side=hn;const b=new z(A,_);b.castShadow=!0,b.receiveShadow=!0,i.add(b);const D=(Dt,Ct,It,xt=s.iron)=>{const q=new Z(...Dt),L=new Z(...Ct),ht=new Z().subVectors(L,q),ut=new z(new ee(It,It,ht.length()+.08,6),xt);ut.position.copy(q).add(L).multiplyScalar(.5),ut.quaternion.setFromUnitVectors(new Z(0,1,0),ht.normalize()),i.add(ut)};D(u,c,.11,s.darkTimber),D(u,g,.075,s.darkTimber),D(u,f,.075,s.darkTimber),D(c,p,.075,s.darkTimber),D(c,x,.075,s.darkTimber),D(g,f,.06,s.iron),D(f,x,.055,s.iron);const F=new xe;F.position.set(t.cx,e-.11,t.cz),F.rotation.y=Math.atan2(-t.uz,t.ux),v(F,t.lenU+.58*1.9,.12,t.lenV+.58*1.9,s.darkTimber,0,0,0,!1,!0),i.add(F);const U=-a+1.45,k=d(U,.05,e+.56),W=new xe;W.position.set(k[0],k[1],k[2]),W.rotation.y=Math.atan2(-t.ux,-t.uz);const O=1.72,B=1.24,X=1.9;v(W,O,B,X,s.c13DormerPlaster,0,B*.5,-X*.35,!0,!0);const et=X*.15;v(W,1.02,.86,.06,s.c13WoodFrame,0,B*.52,et+.01),v(W,.82,.68,.04,s.darkGlass,0,B*.52,et+.032),v(W,.035,.68,.05,s.c13WoodFrame,0,B*.52,et+.048),v(W,1.12,.09,.12,s.c13CutStone,0,B*.52-.45,et+.04);const ot=O*.5+.24,dt=.52;for(const Dt of[-1,1]){const Ct=Math.hypot(ot,dt),It=new z(new ve(Ct,.09,X+.42),_);It.position.set(Dt*ot*.5,B+dt*.5,-X*.32),It.rotation.z=-Dt*Math.atan2(dt,ot),It.castShadow=!0,W.add(It)}const K=new xn;K.moveTo(-O*.5,0),K.lineTo(O*.5,0),K.lineTo(0,dt-.04),K.closePath();const V=new z(new Qn(K),s.c13DormerPlaster);V.position.set(0,B,et+.01),W.add(V),i.add(W);const lt=d(-h+.6,-2.55,e+1.35),j=new z(new ee(.11,.13,.9,8),s.iron);j.position.set(lt[0],lt[1],lt[2]),j.castShadow=!0,i.add(j);const ft=d(.6,-l+1.2,e+2.65),Mt=new z(new ee(.02,.025,2.2,6),s.iron);Mt.position.set(ft[0],ft[1],ft[2]),i.add(Mt);for(const[Dt,Ct]of[[.75,.9],[.45,.6]]){const It=new z(new ve(Ct,.022,.022),s.iron);It.position.set(ft[0],ft[1]+Dt,ft[2]),i.add(It)}}function mg(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let h=-1/0;const d=t.parts.find(Yt=>Yt.id.endsWith("_part1")),u=t.parts.find(Yt=>Yt.id.endsWith("_part2")),c=t.parts.find(Yt=>Yt.id.endsWith("_part3")),f=t.parts.find(Yt=>Yt.id.endsWith("_part4")),g=new Set([d,u,f].filter(Boolean));for(const Yt of t.parts)Yt.exterior&&Yt.exterior.length>=3&&$n(s,t.id,Yt);const x=d.exterior[3],p=u.exterior[4],m=p[0]-x[0],S=p[1]-x[1],y=Math.hypot(m,S),M=S/y,C=-m/y,T=x[0],A=x[1],R=m/y,w=S/y,_=(Yt,be,Me)=>[T+Yt*R+be*M,Me,A+Yt*w+be*C],b=e(x[0],x[1]),D=e(p[0],p[1]),F=(b+D)*.5,U=Math.max(D,b)+7.6;h=U+3.2;const W=Math.min(...[...g].flatMap(Yt=>Yt.exterior.map(([be,Me])=>e(be,Me))))-3.6,O=19.45,B=22.35,X=-1.6,et=5.95,ot=-9.6,dt=Yt=>Yt>=X?B-(Yt-X)/(et-X)*(B-O):B-(X-Yt)/(X-ot)*(B-O),K=new yt({map:n.c13Limestone.map,bumpMap:n.c13Limestone.bumpMap,bumpScale:.12,roughness:.9,metalness:.02}),V=new yt({map:n.c13SidePlaster.map,bumpMap:n.c13SidePlaster.bumpMap,bumpScale:.04,roughness:.92,metalness:.01}),lt=new yt({map:n.c13AshlarStair.map,bumpMap:n.c13AshlarStair.bumpMap,bumpScale:.11,roughness:.88,metalness:.02}),j=new yt({map:n.c13BarnPlaster.map,bumpMap:n.c13BarnPlaster.bumpMap,bumpScale:.07,roughness:.93,metalness:.01}),ft=ii(n.c13WarmRoof,1,1),Mt=(Yt,be,Me,Re,We,At,te,ce,Te=!1)=>{const ze=Math.hypot(Re[0]-Me[0],Re[1]-Me[1]),Ne=(Re[1]-Me[1])/ze,I=-(Re[0]-Me[0])/ze,tt=(Me[0]+Re[0])*.5,ct=(Me[1]+Re[1])*.5,Y=e(tt,ct),E=vn(Me,Re,We,At,ce,!1),H=new z(E,te);H.castShadow=!0,H.receiveShadow=!0,H.userData={buildingId:t.id,wallKey:Yt,isMainFacade:Te},i.add(H),o.push(H);const $=vn(Me,Re,Y-.15,At,ce,!0),Q=new z($,new yt({visible:!1}));Q.position.set(Ne*.04,0,I*.04),Q.visible=!1,Q.userData={buildingId:t.id,wallKey:Yt,isPhotoOverlay:!0},i.add(Q);const at=new xe;at.userData={buildingId:t.id,wallKey:Yt,isFacadeDetail:!0,isMainDetail:Te},i.add(at);const St={wallKey:Yt,label:be,mesh:H,overlayMesh:Q,decGroup:at,width:ze,height:At-(Y-.15),midX:tt,midZ:ct,midGroundY:Y,nx:Ne,nz:I,hasPhoto:!1,photoDataUrl:null};return r.set(Yt,St),St};a=Mt("main_front_nne",`Fachada principal (Norte) · ${y.toFixed(1).replace(".",",")} m`,x,p,W,U,K,3.6,!0);const Dt=new Map([[d,new Set([3,4,5])],[f,new Set([1,2,3,4])],[u,new Set([2,3,4])]]);for(const Yt of[d,f,u]){const be=Yt.exterior,Me=Dt.get(Yt);for(let Re=0;Re<be.length;Re++){if(Me.has(Re))continue;const We=be[Re],At=be[(Re+1)%be.length],te=Math.hypot(At[0]-We[0],At[1]-We[1]);if(te<.05)continue;const ce=(At[1]-We[1])/te,Te=-(At[0]-We[0])/te,ze=Yt===d&&(Re===1||Re===2),Ne=Mt(`${Yt.id}_e${Re}`,ze?`Fachada lateral Oeste · ${te.toFixed(1).replace(".",",")} m`:ni(ce,Te,te),We,At,W,U,ze?V:K,ze?4.4:3.6,!1);if(ze){const I=Sn(We,At,ce,Te,e),tt=(e(We[0],We[1])+e(At[0],At[1]))*.5,ct=I.placeOnFacade(.5,tt+.15,.025);v(ct,te+.04,1.3,.04,n.c13PlinthGrey,0,0,0),Ne.decGroup.add(ct);const Y=Math.max(4,Math.round(te/.85));for(let E=0;E<Y;E++){const H=(E+.5)/Y,$=I.placeOnFacade(H,U-.34,.18);v($,.16,.22,.38,n.c13CutStone,0,.06,0,!0),v($,.14,.16,.22,n.c13CutStone,0,-.09,-.08,!0),Ne.decGroup.add($)}if(Re===2){const H=I.groundAtS(.42);for(const _t of[H+2.05,H+5.15]){const wt=I.placeOnFacade(.42,_t,.02);v(wt,.92,1.38,.08,n.c13CutStone,0,0,.02),v(wt,.72,1.18,.06,n.belfryDark,0,0,.04),v(wt,.62,1.06,.04,n.darkGlass,0,0,.056),Ne.decGroup.add(wt)}const $=I.groundAtS(.06),Q=I.placeOnFacade(.06,$+3.95,.04);l.push(hg(Q,0,.62,n)),Ne.decGroup.add(Q);const at=I.placeOnFacade(.09,$+2.05,.03);v(at,.34,.44,.14,n.c13MeterBox,0,0,.06,!0),Ne.decGroup.add(at);const St=I.placeOnFacade(.06,$+3.6,.04);St.add(new z(new ee(.025,.025,7.6,6),n.iron)),Ne.decGroup.add(St)}}else if(te>=4){const I=(e(We[0],We[1])+e(At[0],At[1]))*.5;ug(Ne.decGroup,We,At,I,U,3,n)}}}const Ct=a.decGroup,It=Sn(x,p,M,C,e),xt=F+3.68,q=F+1.3,L=It.placeOnFacade(.5,xt,.04);v(L,y+.12,.24,.09,n.c13CutStone,0,0,0,!0),Ct.add(L);const ht=It.placeOnFacade(.5,U-.16,.06);v(ht,y+.18,.22,.13,n.c13CutStone,0,0,0,!0),Ct.add(ht);const ut=xt+.28,Tt=It.placeOnFacade(.19,ut,.01);Ol(Tt,1.48,.58,1.02,2.24,2,n),Ct.add(Tt);const Rt=It.placeOnFacade(.49,ut+1.47,.01);Jr(Rt,1.04,1.54,.18,n),Ct.add(Rt);const Gt=It.placeOnFacade(.78,ut,.01);Ol(Gt,2.08,.64,1.3,2.26,3,n),Ct.add(Gt);const Bt=It.placeOnFacade(.19,q+1.05,.01);Jr(Bt,.84,2.1,0,n),Ct.add(Bt);const N=It.placeOnFacade(.49,q,.01);v(N,1.24,.16,.12,n.c13CutStone,0,2.22,.04,!0),v(N,1.08,2.18,.06,n.belfryDark,0,1.09,.025),v(N,.98,1.98,.045,n.c13EntranceDoor,0,.99,.045),v(N,.025,1.94,.02,n.belfryDark,0,.99,.068),v(N,.04,.14,.04,n.iron,-.34,.98,.082),v(N,.98,.22,.035,n.darkGlass,0,2.02,.045),v(N,1.18,.1,.24,n.c13CutStone,0,.02,.1,!0),Ct.add(N);const P=It.placeOnFacade(.78,q+.84,.01);Jr(P,1.12,1.58,.4,n),Ct.add(P);const it=It.placeOnFacade(.91,b+1.05,.02);v(it,.42,.42,.06,n.c13CutStone,0,0,.01),v(it,.34,.34,.04,n.c13MeterBox,0,0,.035),Ct.add(it);const gt=new xe,bt=1.38,mt=Math.min(b,D)-.55,Jt=(.08-.5)*y,Nt=(.34-.5)*y,$t=(.56-.5)*y,ae=(.76-.5)*y,Et=q+.56,Wt=q-.88,Xt=new xn;Xt.moveTo(Jt,mt),Xt.lineTo(ae,mt),Xt.lineTo(ae,Wt),Xt.lineTo($t,Et),Xt.lineTo(Nt,Et),Xt.lineTo(Jt,Wt+.14),Xt.closePath();const se=new Fn(Xt,{depth:.28,bevelEnabled:!1}),Vt=se.attributes.position,pt=se.attributes.uv;for(let Yt=0;Yt<Vt.count;Yt++)pt.setXY(Yt,Vt.getX(Yt)/3,Vt.getY(Yt)/2.2);pt.needsUpdate=!0;const Ot=new z(se,lt);Ot.position.z=bt-.28,Ot.castShadow=!0,Ot.receiveShadow=!0,gt.add(Ot);const Ht=(Yt,be,Me,Re)=>{const We=Me-Yt,At=Re-be,te=Math.hypot(We,At),ce=new z(new ve(te+.08,.11,.34),n.c13CutStone);ce.position.set((Yt+Me)*.5,(be+Re)*.5+.04,bt-.14),ce.rotation.z=Math.atan2(At,We),ce.castShadow=!0,ce.receiveShadow=!0,gt.add(ce)};Ht(Jt,Wt+.14,Nt,Et),Ht(Nt,Et,$t,Et),Ht($t,Et,ae,Wt);const G=$t-Nt;v(gt,G+.04,q-mt,bt-.26,lt,(Nt+$t)*.5,(q+mt)*.5,(bt-.26)*.5,!0,!0),v(gt,G+.06,.09,bt-.24,n.c13CutStone,(Nt+$t)*.5,q-.02,(bt-.24)*.5,!1,!0);const st=7,J=(ae-$t)/st,rt=(q-b)/st;for(let Yt=0;Yt<st;Yt++){const be=$t+(Yt+.5)*J,Me=q-(Yt+1)*rt;v(gt,J+.04,Me-mt,bt-.26,n.c13CutStone,be,(Me+mt)*.5,(bt-.26)*.5,!0,!0)}const nt=6,vt=(Nt-Jt)/nt,Pt=(q-D)/nt;for(let Yt=0;Yt<nt;Yt++){const be=Nt-(Yt+.5)*vt,Me=q-(Yt+1)*Pt;v(gt,vt+.04,Me-mt,bt-.26,n.c13CutStone,be,(Me+mt)*.5,(bt-.26)*.5,!0,!0)}v(gt,.38,Wt+.16-mt,.38,n.c13CutStone,ae+.04,(Wt+.16+mt)*.5,bt-.16,!0,!0),v(gt,.44,.09,.44,n.c13CutStone,ae+.04,Wt+.2,bt-.16,!0);const ne=It.placeOnFacade(.5,0,0);ne.add(gt),Ct.add(ne);const Kt=-M,jt=-C,_e=-R,Qt=-w,he=[...g].flatMap(Yt=>Yt.exterior);let ge=1/0,ie=-1/0,re=1/0,Se=-1/0;for(const[Yt,be]of he){const Me=Yt*Kt+be*jt,Re=Yt*_e+be*Qt;Me<ge&&(ge=Me),Me>ie&&(ie=Me),Re<re&&(re=Re),Re>Se&&(Se=Re)}const Ce={cx:(ge+ie)*.5*Kt+(re+Se)*.5*_e,cz:(ge+ie)*.5*jt+(re+Se)*.5*Qt,ux:Kt,uz:jt,vx:_e,vz:Qt,lenU:ie-ge,lenV:Se-re};if(pg(i,Ce,U,2.55,ft,n),c){const Yt=c.exterior,Me=Math.min(...Yt.map(([me,zt])=>e(me,zt)))-3.6;for(let me=0;me<Yt.length;me++){if(me===1)continue;const zt=Yt[me],Ae=Yt[(me+1)%Yt.length],Je=Math.hypot(Ae[0]-zt[0],Ae[1]-zt[1]);if(Je<.05)continue;const Ze=(Ae[1]-zt[1])/Je,un=-(Ae[0]-zt[0])/Je;if(me===2){const cn=dt(0);Mt(`${c.id}_e2`,ni(Ze,un,Je),zt,Ae,Me,cn,K,3.6);continue}if(me===3){const cn=dt(5.32),rn=Sn(zt,Ae,Ze,un,e),ln=rn.groundAtS(.5),an=18.02,wn=Mt(`${c.id}_e3`,`Pajar / cobertizo (Oeste) · ${Je.toFixed(1).replace(".",",")} m`,zt,Ae,an,cn,j,4),De=1.35,$e=[zt[0]-Ze*De,zt[1]-un*De],Qe=[Ae[0]-Ze*De,Ae[1]-un*De],bn=vn($e,Qe,Me,an+.05,3.5,!1),An=new z(bn,K);An.receiveShadow=!0,An.castShadow=!0,i.add(An);for(const[ps,U0]of[[zt,$e],[Qe,Ae]]){const F0=vn(ps,U0,Me,an+.05,3.5,!1),dr=new z(F0,lt);dr.material=lt.clone(),dr.material.side=hn,i.add(dr)}const zn=rn.placeOnFacade(.5,an,-.45);v(zn,Je+.14,.24,1.55,n.darkTimber,0,-.1,0,!0,!0),v(zn,Je+.18,.09,.36,ft,0,.05,.62,!0),wn.decGroup.add(zn);const ci=rn.placeOnFacade(.76,an+1.5,.02);v(ci,2.55,3.1,.06,K,0,0,0),wn.decGroup.add(ci);const Pe=rn.placeOnFacade(.31,an+.88,.03);v(Pe,.88,1.76,.08,n.belfryDark,0,0,.01),v(Pe,.78,1.66,.05,n.c13BarnWood,0,0,.045,!0),v(Pe,.96,.14,.12,n.darkTimber,0,.92,.04),wn.decGroup.add(Pe);const pe=rn.placeOnFacade(.72,an+1.08,.05);v(pe,1.88,2.18,.09,n.belfryDark,0,0,.01),v(pe,.9,2.08,.05,n.c13BarnWood,-.45,0,.045);const Ie=new xe;Ie.position.set(.92,0,.08),Ie.rotation.y=-.28,v(Ie,.84,2.06,.055,n.c13GreenShutter,.42,0,0,!0),v(Ie,.84,.08,.07,n.c13WoodFrame,.42,.72,.01),v(Ie,.84,.08,.07,n.c13WoodFrame,.42,-.72,.01),pe.add(Ie),v(pe,2.04,.16,.14,n.darkTimber,0,1.15,.04),wn.decGroup.add(pe);const Ve=new yt({color:13617332,roughness:.72}),Fe=rn.placeOnFacade(.22,ln+1.55,-De+.04);v(Fe,.76,.84,.06,n.c13CutStone,0,0,.01),v(Fe,.56,.64,.04,Ve,0,0,.04),wn.decGroup.add(Fe);const Pn=rn.placeOnFacade(.68,ln+1.05,-De+.04);v(Pn,1.12,2.08,.07,n.c13BarnWood,0,0,.03),v(Pn,.58,.68,.06,n.c13CutStone,-.98,.42,.02),v(Pn,.42,.52,.05,Ve,-.98,.42,.045),wn.decGroup.add(Pn);const Nn=rn.placeOnFacade(.06,(an+Me)*.5,-.25);v(Nn,.62,an-Me,.72,K,0,0,0,!0,!0),wn.decGroup.add(Nn);const Bn=[_(10.66,5.32,cn-.05),_(10.93,0,cn-.05),_(10.93,0,dt(0)+.04)],qn=new nn;qn.setAttribute("position",new Ye(new Float32Array([...Bn[0],...Bn[1],...Bn[2]]),3)),qn.setAttribute("uv",new Ye(new Float32Array([0,0,1.8,0,1.8,.9]),2)),qn.computeVertexNormals();const kn=K.clone();kn.side=hn;const Ri=new z(qn,kn);Ri.castShadow=!0,Ri.receiveShadow=!0,i.add(Ri);continue}const Mn=Mt(`${c.id}_e${me}`,ni(Ze,un,Je),zt,Ae,Me,O,K,3.6);if(me===4){const cn=Sn(zt,Ae,Ze,un,e),rn=O,ln=O-1.25,an=cn.placeOnFacade(.5,(rn+ln)*.5,.025);v(an,Je+.04,rn-ln,.04,j,0,0,0),Mn.decGroup.add(an);for(const wn of[.34,.68]){const De=cn.groundAtS(wn),$e=cn.placeOnFacade(wn,De+1.55,.03);v($e,.96,.96,.08,n.c13CutStone,0,0,.01),v($e,.72,.72,.06,n.belfryDark,0,0,.04),Mn.decGroup.add($e)}}}const Re=new nn,We=new Float32Array([..._(22.92,5.84,O),..._(23.07,-9.28,O),..._(23,X,B)]);Re.setAttribute("position",new Ye(We,3)),Re.setAttribute("uv",new Ye(new Float32Array([0,0,4.2,0,2.1,1]),2)),Re.computeVertexNormals();const At=K.clone();At.side=hn,i.add(new z(Re,At));const te=new nn,ce=new Float32Array([..._(9.43,0,O),..._(9.71,-9.41,O),..._(9.6,X,B)]);te.setAttribute("position",new Ye(ce,3)),te.setAttribute("uv",new Ye(new Float32Array([0,0,2.6,0,1.3,1]),2)),te.computeVertexNormals(),i.add(new z(te,At));const Te=(me,zt,Ae,Je,Ze,un)=>{const Mn=_(me,Ae,Ze),cn=_(zt,Ae,Ze),rn=_(zt,Je,un),ln=_(me,Je,un),an=new nn;an.setAttribute("position",new Ye(new Float32Array([...Mn,...cn,...rn,...Mn,...rn,...ln]),3));const wn=Math.abs(zt-me)/3,De=Math.hypot(Je-Ae,un-Ze)/2.4;an.setAttribute("uv",new Ye(new Float32Array([0,0,wn,0,wn,De,0,0,wn,De,0,De]),2)),an.computeVertexNormals();const $e=ft.clone();$e.side=hn;const Qe=new z(an,$e);Qe.castShadow=!0,Qe.receiveShadow=!0,i.add(Qe)};Te(10.45,23.45,et+.25,X,O-.14,B),Te(10.45,23.45,X,ot-.2,B,O-.14),Te(9.35,10.65,.25,X,dt(.25),B),Te(9.35,10.65,X,ot-.2,B,O-.14);const ze=new Z(..._(9.35,X,B+.05)),Ne=new Z(..._(23.45,X,B+.05)),I=new Z().subVectors(Ne,ze),tt=new z(new ee(.11,.11,I.length(),6),n.darkTimber);tt.position.copy(ze).add(Ne).multiplyScalar(.5),tt.quaternion.setFromUnitVectors(new Z(0,1,0),I.normalize()),i.add(tt);const ct=1.25,Y=10.66,E=9.46,H=5.26,$=5.32,Q=18,at=e(..._(H,$,0).filter((me,zt)=>zt!==1)),St=Math.min(at,e(..._(Y,$,0).filter((me,zt)=>zt!==1)))-.6,_t=new xe,wt=_(H,$,0);_t.position.set(wt[0],0,wt[2]),_t.rotation.y=Math.atan2(-w,R);const Ut=Y-H,Lt=Y-E,kt=E-H,Ft=new xn;Ft.moveTo(0,St),Ft.lineTo(Ut,St),Ft.lineTo(Ut,Q),Ft.lineTo(kt,Q),Ft.lineTo(0,at+.14),Ft.closePath();const Zt=new Fn(Ft,{depth:ct,bevelEnabled:!1}),qt=Zt.attributes.position,fe=Zt.attributes.uv;for(let me=0;me<qt.count;me++)fe.setXY(me,qt.getX(me)/3.8,qt.getY(me)/3.4);fe.needsUpdate=!0;const oe=new z(Zt,j);oe.castShadow=!0,oe.receiveShadow=!0,_t.add(oe);const Ee=14,Le=kt/Ee,Xe=(Q-at)/Ee;for(let me=0;me<Ee;me++){const zt=at+(me+1)*Xe;v(_t,Le+.04,.11,ct-.04,n.c13CutStone,(me+.5)*Le,zt-.02,ct*.5,!1,!0)}v(_t,Lt+.04,.11,ct+.02,n.c13CutStone,kt+Lt*.5,Q-.02,ct*.5,!0,!0);const He=.96,Ue=.04,we=(me,zt,Ae,Je,Ze=.032)=>{const un=Ae-me,Mn=Je-zt,cn=new z(new ve(Math.hypot(un,Mn)+.04,Ze,Ze),n.iron);cn.position.set((me+Ae)*.5,(zt+Je)*.5,Ue),cn.rotation.z=Math.atan2(Mn,un),cn.castShadow=!0,_t.add(cn)};we(0,at+.14+He,kt,Q+He,.038),we(0,at+.28,kt,Q+.14,.026),we(kt,Q+He,Ut,Q+He,.038),we(kt,Q+.14,Ut,Q+.14,.026);const ke=24;for(let me=0;me<ke;me++){const zt=me/(ke-1)*Ut,Ae=zt<=kt?at+.14+zt/kt*(Q-at):Q;v(_t,.022,He,.022,n.iron,zt,Ae+He*.5,Ue)}v(_t,.28,1.48,.28,n.c13CutStone,-.14,at+.38,Ue+.12,!0);const Be=ct+.04,Oe=1.12,pn=Be+Oe*.5;v(_t,.032,.036,Oe,n.iron,-.14,at+.98,pn),v(_t,.032,.032,Oe,n.iron,-.14,at+.12,pn);for(let me=0;me<8;me++){const zt=Be+.06+me/7*(Oe-.12);v(_t,.02,1.16,.02,n.iron,-.14,at+.42,zt)}i.add(_t)}return{walls:r,mainFacade:a,buildingMaxY:h,lanternRefs:l,customFocus:{x:-11.4,z:28.6,lookX:-5,lookZ:42,pitch:.24},customStyleLabel:"Arquitectura real modelada en 3D (piedra caliza, doble escalinata, balcones, buhardilla y pajar con escalera exterior)"}}function Xs(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ys(i,t){const e=Math.max(0,Math.min(1,t));if(i.length===1)return[i[0][0],i[0][1]];const n=[];let o=0;for(let a=0;a<i.length-1;a++){const l=Math.hypot(i[a+1][0]-i[a][0],i[a+1][1]-i[a][1]);n.push(l),o+=l}const s=e*o;let r=0;for(let a=0;a<n.length;a++){if(r+n[a]>=s||a===n.length-1){const l=n[a]>1e-6?(s-r)/n[a]:0;return[i[a][0]+(i[a+1][0]-i[a][0])*l,i[a][1]+(i[a+1][1]-i[a][1])*l]}r+=n[a]}return[i[i.length-1][0],i[i.length-1][1]]}function Kr(i,t,e,n,o,s,r,a,l,h){const d=i[0],u=i[i.length-1],c=t[0],f=t[t.length-1],g=[],x=[],p=[];for(let M=0;M<=s;M++){const C=M/s,T=Ys(e,C),A=Ys(n,C);for(let R=0;R<=o;R++){const w=R/o,_=Ys(i,w),b=Ys(t,w),D=(1-C)*_[0]+C*b[0]+(1-w)*T[0]+w*A[0]-((1-w)*(1-C)*d[0]+w*(1-C)*u[0]+(1-w)*C*c[0]+w*C*f[0]),F=(1-C)*_[1]+C*b[1]+(1-w)*T[1]+w*A[1]-((1-w)*(1-C)*d[1]+w*(1-C)*u[1]+(1-w)*C*c[1]+w*C*f[1]),U=typeof r=="function"?r(D,F):r,k=a(D,F)+U;g.push(D,k,F),x.push(D/h,F/h)}}const m=o+1;for(let M=0;M<s;M++)for(let C=0;C<o;C++){const T=M*m+C,A=T+1,R=T+m,w=R+1;p.push(T,R,w,T,w,A)}const S=new nn;S.setAttribute("position",new on(g,3)),S.setAttribute("uv",new on(x,2)),S.setIndex(p),S.computeVertexNormals();const y=new z(S,l);return y.receiveShadow=!0,y.castShadow=!1,y}function gg(i,t,e,n,o,s,r,a,l,h,d,u=2.8){const c=e[0]-t[0],f=e[1]-t[1],g=Math.hypot(c,f);if(g<.1)return;const x=-f/g,p=c/g,m=s*.5,S=Math.max(2,Math.ceil(g/1.9)),y=[],M=[],C=(F,U,k,W,O,B,X,et)=>{y.push(...F,...U,...k,...F,...k,...W),M.push(O,B,X,B,X,et,O,B,X,et,O,et)},T=[];for(let F=0;F<=S;F++){const U=F/S,k=t[0]+c*U,W=t[1]+f*U,O=l(k,W),B=O+n+(o-n)*U,X=O-r;T.push({t:U,u:U*g/u,topY:B,botY:X,fX:k+x*m,fZ:W+p*m,bX:k-x*m,bZ:W-p*m})}for(let F=0;F<S;F++){const U=T[F],k=T[F+1],W=(U.topY-U.botY)/u,O=(k.topY-k.botY)/u;C([U.fX,U.botY,U.fZ],[k.fX,k.botY,k.fZ],[k.fX,k.topY,k.fZ],[U.fX,U.topY,U.fZ],U.u,0,k.u,O),C([k.bX,k.botY,k.bZ],[U.bX,U.botY,U.bZ],[U.bX,U.topY,U.bZ],[k.bX,k.topY,k.bZ],k.u,0,U.u,W),C([U.fX,U.topY,U.fZ],[k.fX,k.topY,k.fZ],[k.bX,k.topY,k.bZ],[U.bX,U.topY,U.bZ],U.u,0,k.u,s/u)}const A=T[0],R=T[S];C([A.bX,A.botY,A.bZ],[A.fX,A.botY,A.fZ],[A.fX,A.topY,A.fZ],[A.bX,A.topY,A.bZ],0,0,s/u,(A.topY-A.botY)/u),C([R.fX,R.botY,R.fZ],[R.bX,R.botY,R.bZ],[R.bX,R.topY,R.bZ],[R.fX,R.topY,R.fZ],0,0,s/u,(R.topY-R.botY)/u);const w=new nn;w.setAttribute("position",new on(y,3)),w.setAttribute("uv",new on(M,2)),w.computeVertexNormals();const _=new z(w,a);_.castShadow=!0,_.receiveShadow=!0,i.add(_);const b=m+.04,D=[[t[0]+x*b,t[1]+p*b],[e[0]+x*b,e[1]+p*b],[e[0]-x*b,e[1]-p*b],[t[0]-x*b,t[1]-p*b]];$n(h,d,{exterior:D,holes:[]})}function Eo(i=!0){const t=[],e=new Un(1,1);t.push(e);const n=new Un(1,1);if(n.rotateY(Math.PI*.44),t.push(n),i){const u=new Un(.95,.95);u.rotateX(Math.PI*.36),u.rotateY(Math.PI*.22),t.push(u)}let o=0;for(const u of t)o+=u.toNonIndexed().attributes.position.count;const s=new Float32Array(o*3),r=new Float32Array(o*3),a=new Float32Array(o*2);let l=0,h=0;for(const u of t){const c=u.toNonIndexed();s.set(c.attributes.position.array,l),r.set(c.attributes.normal.array,l),a.set(c.attributes.uv.array,h),l+=c.attributes.position.array.length,h+=c.attributes.uv.array.length}const d=new nn;return d.setAttribute("position",new Ye(s,3)),d.setAttribute("normal",new Ye(r,3)),d.setAttribute("uv",new Ye(a,2)),d}function Ki(i,t,e,n,o,s){const r=new Z(...t),l=new Z(...e).clone().sub(r),h=l.length();if(h<.05)return;const d=new ee(o,n,h,7),u=new z(d,s);u.position.copy(r).addScaledVector(l,.5),u.quaternion.setFromUnitVectors(new Z(0,1,0),l.normalize()),u.castShadow=!0,u.receiveShadow=!0,i.add(u)}function jr(i,t){return{ring:i,minX:Math.min(...i.map(e=>e[0])),maxX:Math.max(...i.map(e=>e[0])),minZ:Math.min(...i.map(e=>e[1])),maxZ:Math.max(...i.map(e=>e[1])),heightAt:t}}function xg(i,t,e,n,o,s,r){const[a,l]=t,[h,d]=e,u=h-a,c=d-l,f=Math.hypot(u,c);if(f<3.6||s<1)return;const g=c/f,x=-u/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/3.8)));for(let S=1;S<Math.min(s,3);S++){const y=n+S*2.95+.65;if(!(y+.95>o))for(let M=0;M<m;M++){const C=(M+1)/(m+1),T=new xe;T.position.set(a+u*C+g*.03,y,l+c*C+x*.03),T.rotation.y=p,v(T,1.02,1.32,.08,r.c14CutStone,0,0,.03),v(T,.78,1.06,.06,r.c14WarmSlats,0,0,.06),i.add(T)}}}function _g(i,t,e,n,o,s){const r=new xe;r.position.set(t,e,n);const a=new z(new ee(.48,.72,3.2,14),o);a.position.y=1.1,a.castShadow=!0,a.receiveShadow=!0,r.add(a);const l=new z(new ee(.42,.44,.44,12),s);l.position.y=2.86,r.add(l);const h=new z(new ee(.56,.5,.14,14),o);h.position.y=2.64,r.add(h);for(let p=0;p<6;p++){const m=p/6*Math.PI*2,S=Math.cos(m)*.47,y=Math.sin(m)*.47;for(const M of[-.42,.42]){const C=new z(new ve(.08,.48,.08),o);C.position.set(S,2.86,y),C.rotation.y=-m,C.rotation.x=M,r.add(C)}}const d=new z(new ee(.78,.84,.18,14),o);d.position.y=3.16,d.castShadow=!0,r.add(d);const u=new z(new ee(.42,.78,.22,14),o);u.position.y=3.34,u.castShadow=!0,r.add(u);const c=new z(new ee(.14,.18,.24,10),o);c.position.y=3.55,r.add(c);const f=new z(new ee(.075,.12,.26,10),o);f.position.y=3.78,r.add(f);const g=new z(new _n(.13,.36,10),o);g.position.y=4.06,r.add(g);const x=new z(new Rn(.08,8,8),o);x.position.y=4.24,r.add(x),i.add(r)}function vg(i,t,e,n,o,s){const r=new Map;let a=null;const l=[],h=[];let d=-1/0;const u=t.parts.find(E=>E.id.endsWith("_part1"))||t.parts[0],c=t.parts.find(E=>E.id.endsWith("_part2")),f=t.parts.find(E=>E.id.endsWith("_part3")),g=t.parts.find(E=>E.id.endsWith("_part4")),x=t.parts.find(E=>E.id.endsWith("_part5")),p=t.parts.find(E=>E.id.endsWith("_part6")),m=t.parts.find(E=>E.id.endsWith("_part7")),S=new Set([u,c,f].filter(Boolean));let y=-1,M=-1;for(let E=0;E<u.exterior.length;E++){const H=u.exterior[E],$=u.exterior[(E+1)%u.exterior.length],Q=$[0]-H[0],at=$[1]-H[1],St=Math.hypot(Q,at);at/(St||1)<-.7&&St>M&&(M=St,y=E)}const C=u.exterior[y],T=u.exterior[(y+1)%u.exterior.length],A=T[0]-C[0],R=T[1]-C[1],w=Math.hypot(A,R),_=R/w,b=-A/w,D=e(T[0],T[1]),F=e(C[0],C[1]),U=Math.max(D,F)+9.15,k=12.15,W=14.98,O=14.52,B=15.58,X=new yt({map:n.c14Stone.map,bumpMap:n.c14Stone.bumpMap,bumpScale:.14,roughness:.92,metalness:.02}),et=new yt({map:n.c14GreyPlaster.map,bumpMap:n.c14GreyPlaster.bumpMap,bumpScale:.08,roughness:.9,metalness:.02}),ot=n.c14HoneyWood.clone(),dt=n.c14HoneyWood.map.clone();dt.wrapS=Ei,dt.wrapT=Ei,dt.needsUpdate=!0,ot.map=dt;const K=ii(n.c14DarkRoof,1,1),V=ii(n.c14BridgeTileRoof,1,1);for(const E of t.parts){const H=E.exterior;if(!H||H.length<3)continue;const $=H.map(([Ut,Lt])=>e(Ut,Lt)),Q=Math.min(...$),at=Math.max(...$),St=E===x,_t=St?k:Q-3.6;let wt;S.has(E)?wt=U:E===g?wt=W:St?wt=O:E===p?wt=B:wt=at+3,wt>d&&(d=wt),St||$n(s,t.id,E);for(let Ut=0;Ut<H.length;Ut++){const Lt=H[Ut],kt=H[(Ut+1)%H.length],Ft=Math.hypot(kt[0]-Lt[0],kt[1]-Lt[1]);if(Ft<.05||St&&(Ut===1||Ut===3))continue;const Zt=E===u&&Ut===y,qt=St&&Ut===0,fe=`${E.id}_e${Ut}`,oe=(kt[1]-Lt[1])/Ft,Ee=-(kt[0]-Lt[0])/Ft,Le=(Lt[0]+kt[0])*.5,Xe=(Lt[1]+kt[1])*.5,He=e(Le,Xe),Ue=vn(Lt,kt,_t,wt,3.6,!1),we=new z(Ue,qt?ot:X);we.castShadow=!0,we.receiveShadow=!0,we.userData={buildingId:t.id,wallKey:fe,isMainFacade:Zt},i.add(we),o.push(we);const ke=vn(Lt,kt,St?k:He-.15,wt,3.6,!0),Be=new z(ke,new yt({visible:!1}));Be.position.set(oe*.04,0,Ee*.04),Be.visible=!1,Be.userData={buildingId:t.id,wallKey:fe,isPhotoOverlay:!0},i.add(Be);const Oe=new xe;if(Oe.userData={buildingId:t.id,wallKey:fe,isFacadeDetail:!0,isMainDetail:Zt},!Zt&&!St&&Ft>=3.6&&!(E===u&&Ut===4||E===c&&(Ut===1||Ut===3)||E===f&&(Ut===0||Ut===2||Ut===6)||E===g&&(Ut===0||Ut===1||Ut===3)||E===p&&(Ut===2||Ut===4||Ut===5)||E===m&&Ut===0)){const zt=(e(Lt[0],Lt[1])+e(kt[0],kt[1]))*.5;xg(Oe,Lt,kt,zt,wt,Math.min(E.floors,3),n)}i.add(Oe);const pn={wallKey:fe,label:Zt?`Fachada principal (Oeste) · ${Ft.toFixed(1).replace(".",",")} m`:ni(oe,Ee,Ft),mesh:we,overlayMesh:Be,decGroup:Oe,width:Ft,height:wt-(St?k:He-.15),midX:Le,midZ:Xe,midGroundY:He,nx:oe,nz:Ee,hasPhoto:!1,photoDataUrl:null};r.set(fe,pn),Zt&&(a=pn)}}const lt=a.decGroup,{placeOnFacade:j,groundAtS:ft}=Sn(C,T,_,b,e),Mt=D-.3,Dt=U-.35,Ct=13,It=(Dt-Mt)/Ct;for(let E=0;E<Ct;E++){const H=E%2===0?.44:.28,$=Mt+(E+.5)*It,Q=j(.018,$,.035);v(Q,H,It*.86,.08,n.c14CutStone,0,0,0,!0),lt.add(Q)}const xt=Dt-Mt,q=j(.015,(Mt+Dt)*.5,.12),L=new z(new ee(.044,.044,xt,8),n.iron);q.add(L),lt.add(q);const ht=j(.03,U-3.55,.05);v(ht,.05,.24,.05,n.iron,0,-.04,.04),v(ht,.04,.04,.56,n.iron,-.08,.06,.28);const ut=new z(new _n(.18,.14,4),n.iron);ut.rotation.y=Math.PI/4,ut.position.set(-.08,0,.52),ht.add(ut);const Tt=new yt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),Rt=new z(new ve(.16,.2,.16),Tt);Rt.position.set(-.08,-.14,.52),ht.add(Rt);const Gt=new mi(16758880,0,18,1.7);Gt.position.set(-.08,-.18,.65),ht.add(Gt),lt.add(ht),l.push({glassMat:Tt,light:Gt});for(let E=0;E<18;E++){const H=.04+E/17*.92,$=j(H,U-.28,.18);v($,.17,.18,.44,n.c14CutStone,0,.06,.02,!0),v($,.16,.14,.28,n.c14CutStone,0,-.08,-.05,!0),lt.add($)}const Bt=U-4.7,N=U-1.85,P=ft(.19),it=j(.19,P+1.15,.03);v(it,.22,.62,.08,n.c14CutStone,0,0,.01),v(it,.12,.5,.09,n.belfryDark,0,0,.02),lt.add(it);const gt=j(.14,Bt,.02);v(gt,1.06,.22,.16,n.c14CutStone,0,.88,.05,!0),v(gt,1.04,.12,.2,n.c14CutStone,0,-.84,.07,!0),v(gt,.88,1.58,.06,n.c14WarmSlats,0,0,.03),lt.add(gt);const bt=ft(.4),mt=j(.4,bt,.03);v(mt,1.52,2.24,.08,n.belfryDark,0,1.02,.02),v(mt,.32,1.52,.26,n.c14CutStone,-.9,.72,.08,!0),v(mt,.32,1.52,.26,n.c14CutStone,.9,.72,.08,!0),v(mt,.42,.15,.32,n.c14CutStone,-.9,1.5,.09,!0),v(mt,.42,.15,.32,n.c14CutStone,.9,1.5,.09,!0);const Jt=new xn;Jt.absarc(0,0,1.06,0,Math.PI,!1),Jt.lineTo(-.74,0),Jt.absarc(0,0,.74,Math.PI,0,!0),Jt.closePath();const Nt=new Fn(Jt,{depth:.26,bevelEnabled:!1,curveSegments:20}),$t=new z(Nt,n.c14CutStone);$t.position.set(0,1.52,-.05),$t.castShadow=!0,$t.receiveShadow=!0,mt.add($t),v(mt,2.26,.18,.3,n.c14CutStone,0,2.66,.1,!0);for(const E of[-.9,.9]){v(mt,.32,.16,.28,n.c14CutStone,E,2.82,.09,!0);const H=new z(new _n(.18,.62,4),n.c14CutStone);H.rotation.y=Math.PI/4,H.position.set(E,3.2,.09),H.castShadow=!0,mt.add(H);const $=new z(new Rn(.055,7,7),n.c14CutStone);$.position.set(E,3.53,.09),mt.add($)}v(mt,.34,.34,.14,n.c14CutStone,0,2.98,.08,!0),lt.add(mt);const ae=j(.4,Bt,.02);v(ae,1.4,.22,.16,n.c14CutStone,0,.92,.05,!0),v(ae,1.4,.14,.22,n.c14CutStone,0,-.88,.07,!0),v(ae,1.22,1.66,.05,n.c01WarmWood,0,0,.025),v(ae,.48,.96,.04,n.darkGlass,-.28,-.26,.042),v(ae,.48,.96,.04,n.darkGlass,.28,-.26,.042),v(ae,.06,1.04,.06,n.c01WarmWood,0,-.26,.05),v(ae,1.2,.56,.065,n.c14SageBlind,0,.5,.06),v(ae,1.22,.032,.032,n.iron,0,-.58,.11),lt.add(ae);const Et=j(.4,N,.02),Wt=1.26,Xt=1.2,se=.24;v(Et,Wt,se,.14,n.c14CutStone,0,Xt*.5-se*.5,.05,!0),v(Et,Wt,se,.16,n.c14CutStone,0,-Xt*.5+se*.5,.06,!0),v(Et,se,Xt-se*2,.14,n.c14CutStone,-Wt*.5+se*.5,0,.05,!0),v(Et,se,Xt-se*2,.14,n.c14CutStone,Wt*.5-se*.5,0,.05,!0),v(Et,.78,.72,.04,n.darkGlass,0,0,.03),v(Et,.05,.72,.055,n.c01WarmWood,0,0,.048),v(Et,.78,.05,.055,n.c01WarmWood,0,0,.048),v(Et,.58,.16,.09,n.c14CutStone,0,-.92,.04),lt.add(Et);const Vt=4,pt=.5,Ot=.98,Ht=(Ot-pt)/Vt*w;for(let E=0;E<Vt;E++){const H=pt+(E+.5)/Vt*(Ot-pt),$=ft(H),Q=j(H,$,.25);v(Q,Ht+.06,.62,.46,X,0,.16,0,!0),v(Q,Ht+.08,.1,.52,n.c14CutStone,0,.5,.02,!0),lt.add(Q)}const G=j(.77,Bt,.02);v(G,1.14,.22,.16,n.c14CutStone,0,.88,.05,!0),v(G,1.12,.12,.2,n.c14CutStone,0,-.84,.07,!0),v(G,.96,1.58,.06,n.c14WarmSlats,0,0,.03),v(G,.98,.032,.032,n.iron,0,-.58,.11),lt.add(G);const st=j(.77,N-.05,.02),J=1.52,rt=2.18;v(st,.16,rt-.25,.14,n.c14CutStone,-J*.5-.04,-.1,.05,!0),v(st,.16,rt-.25,.14,n.c14CutStone,J*.5+.04,-.1,.05,!0);const nt=new xn;nt.moveTo(-.88,0),nt.quadraticCurveTo(0,.34,J*.5+.12,0),nt.lineTo(J*.5+.12,.22),nt.quadraticCurveTo(0,.56,-.88,.22),nt.closePath();const vt=new z(new Fn(nt,{depth:.16,bevelEnabled:!1}),n.c14CutStone);vt.position.set(0,rt*.5-.24,-.02),vt.castShadow=!0,st.add(vt),v(st,J-.08,rt-.12,.06,n.c14WarmSlats,0,-.06,.03),v(st,J+.24,.12,.24,n.c14CutStone,0,-rt*.5,.09,!0);const Pt=1.02,ne=-rt*.5+.06;v(st,J+.04,.04,.04,n.iron,0,ne+Pt,.12),v(st,J+.04,.035,.035,n.iron,0,ne+.08,.12);for(let E=0;E<11;E++){const H=(E/10-.5)*(J-.08);v(st,.024,Pt,.024,n.iron,H,ne+Pt*.5,.12)}lt.add(st);const Kt=(C[0]-T[0])/w,jt=(C[1]-T[1])/w,_e=-_,Qt=-b,he=[...S].flatMap(E=>E.exterior);let ge=1/0,ie=-1/0,re=1/0,Se=-1/0;for(const[E,H]of he){const $=E*Kt+H*jt,Q=E*_e+H*Qt;$<ge&&(ge=$),$>ie&&(ie=$),Q<re&&(re=Q),Q>Se&&(Se=Q)}const Ce={cx:(ge+ie)*.5*Kt+(re+Se)*.5*_e,cz:(ge+ie)*.5*jt+(re+Se)*.5*Qt,ux:Kt,uz:jt,vx:_e,vz:Qt,lenU:ie-ge,lenV:Se-re};hi(i,Ce,U,.44,K,X,n,-1,!1);const Yt=Ce.lenV*.5+.48,be=Ce.lenU*.5+.48,Me=Math.min(3.5,Math.max(1.5,Ce.lenV*.5*.44)),Re=(E,H,$)=>[Ce.cx+E*Kt+H*_e,$,Ce.cz+E*jt+H*Qt],We=Re(0,-Yt+.02,U-.14),At=new z(new ee(.06,.06,be*2,8),n.iron);At.rotation.z=Math.PI/2,At.rotation.y=Math.atan2(-jt,Kt),At.position.set(We[0],We[1],We[2]),i.add(At);const te=-Ce.lenU*.29,ce=-Ce.lenV*.24,Te=Re(te,ce,U+Me*.46);_g(i,Te[0],Te[1],Te[2],n.c14CutStone,n.belfryDark);const ze=Ce.lenU*.17,Ne=-Ce.lenV*.22,I=Re(ze,Ne,U+Me*.5),tt=new xe;tt.position.set(I[0],I[1],I[2]);const ct=new z(new ee(.1,.1,2.85,10),n.c14SteelFlue);ct.position.y=1.1,ct.castShadow=!0,tt.add(ct);const Y=new z(new _n(.22,.16,10),n.c14SteelFlue);if(Y.position.y=2.66,tt.add(Y),i.add(tt),g&&x){const E=g.exterior[0],H=g.exterior[1],$=Math.hypot(H[0]-E[0],H[1]-E[1]),Q=r.get(`${g.id}_e0`);if(Q){const we=Sn(E,H,(H[1]-E[1])/$,-(H[0]-E[0])/$,e),ke=we.placeOnFacade(.34,W-1.38,.03);v(ke,.72,.78,.1,n.c14CutStone,0,0,.03,!0),v(ke,.54,.6,.07,n.belfryDark,0,0,.05),v(ke,.84,.09,.18,n.c14CutStone,0,-.43,.08,!0),Q.decGroup.add(ke);const Be=we.groundAtS(.8),Oe=we.placeOnFacade(.8,Be+.65,.03);v(Oe,1.12,.16,.14,n.c14TimberLintel,0,.68,.04,!0),v(Oe,.94,1.24,.07,n.c14TimberLintel,0,0,.03),v(Oe,.34,.44,.05,n.belfryDark,-.2,.22,.06),v(Oe,.34,.44,.05,n.belfryDark,.2,.22,.06),Q.decGroup.add(Oe);const pn=we.groundAtS(.62),me=we.placeOnFacade(.62,pn+.36,.34);v(me,1.28,.72,.62,n.c14CutStone,0,0,0,!0,!0),v(me,1.04,.18,.4,n.belfryDark,0,.32,0),Q.decGroup.add(me);const zt=we.groundAtS(.985),Ae=we.placeOnFacade(.985,(O+zt)*.5,.12);Ae.add(new z(new ee(.048,.048,O-zt+.2,8),n.iron)),Q.decGroup.add(Ae)}const at=x.exterior,St=at[0],_t=at[1],wt=at[2],Ut=at[3],Lt=Math.hypot(_t[0]-St[0],_t[1]-St[1]),kt=Math.hypot(wt[0]-_t[0],wt[1]-_t[1]),Ft=(St[0]+_t[0]+wt[0]+Ut[0])*.25,Zt=(St[1]+_t[1]+wt[1]+Ut[1])*.25,qt=Math.atan2(-(St[1]-_t[1]),St[0]-_t[0]),fe=r.get(`${x.id}_e0`);if(fe){const we=Sn(St,_t,(_t[1]-St[1])/Lt,-(_t[0]-St[0])/Lt,e),ke=we.placeOnFacade(.5,13.55,.03);v(ke,.92,.96,.08,n.c14TimberLintel,0,0,.02,!0),v(ke,.78,.82,.07,ot,0,0,.055,!0),v(ke,.14,.04,.04,n.iron,.32,.24,.095),v(ke,.14,.04,.04,n.iron,.32,-.24,.095),fe.decGroup.add(ke);const Be=we.placeOnFacade(.5,O-.14,.28),Oe=new z(new ee(.05,.05,Lt+.65,8),n.iron);Oe.rotation.z=Math.PI/2,Be.add(Oe),fe.decGroup.add(Be)}const oe=new xe;oe.position.set(Ft,0,Zt),oe.rotation.y=qt,v(oe,Lt+.2,.16,kt+.15,n.c14TimberLintel,0,k+.04,0,!0,!0);for(let we=0;we<5;we++){const ke=(we/4-.5)*(kt-.45);v(oe,Lt+.22,.2,.18,n.darkTimber,0,k-.08,ke,!0)}v(oe,Lt+.26,.26,.24,n.c14TimberLintel,0,k+.14,kt*.5-.06,!0),v(oe,Lt+.26,.26,.24,n.c14TimberLintel,0,k+.14,-kt*.5+.06,!0),i.add(oe);const Ee=(St[0]-_t[0])/Lt,Le=(St[1]-_t[1])/Lt,Xe=-Le,He=Ee,Ue=(we,ke=0)=>{let Be=1/0,Oe=-1/0,pn=1/0,me=-1/0;for(const[zt,Ae]of we){const Je=zt*Ee+Ae*Le,Ze=zt*Xe+Ae*He;Je<Be&&(Be=Je),Je>Oe&&(Oe=Je),Ze<pn&&(pn=Ze),Ze>me&&(me=Ze)}return{cx:(Be+Oe)*.5*Ee+(pn+me)*.5*Xe,cz:(Be+Oe)*.5*Le+(pn+me)*.5*He,ux:Ee,uz:Le,vx:Xe,vz:He,lenU:Oe-Be+ke,lenV:me-pn}};hi(i,Ue(g.exterior,.15),W,.46,V,X,n,-1,!1),hi(i,Ue(x.exterior,.35),O,.46,V,X,n,-1,!1)}if(f&&g){const E=g.exterior[1],H=g.exterior[0],$=Math.hypot(H[0]-E[0],H[1]-E[1]),Q=(H[0]-E[0])/$,at=(H[1]-E[1])/$,St=-at,_t=Q,wt=42.15,Ut=-20.53,Lt=(De,$e)=>[wt+De*Q+$e*St,Ut+De*at+$e*_t],kt=(De,$e)=>{const Qe=De-wt,bn=$e-Ut;return[Qe*Q+bn*at,Qe*St+bn*_t]},Ft=new xe;Ft.position.set(wt,0,Ut),Ft.rotation.y=Math.atan2(-at,Q),i.add(Ft);const Zt=11.45,qt=Lt(2.28,7.8),fe=e(qt[0],qt[1])+.04;v(Ft,1.71,1.82,2.86,X,.6,9.51,5.48,!0,!0),v(Ft,1.92,.14,3.04,n.c14ConcreteRamp,.68,10.55,5.48,!0,!0),v(Ft,1.87,2.43,2.95,et,.685,11.835,5.48,!0,!0),v(Ft,.1,1.48,1.52,n.c14TimberLintel,1.62,11.88,5.48,!0),v(Ft,.08,1.36,1.38,n.c14CurtainWindow,1.645,11.88,5.48),v(Ft,.2,.1,1.58,n.c14TerracottaTile,1.68,11.12,5.48,!0);const oe=new xn;oe.moveTo(-6.955,13.03),oe.lineTo(-4.005,13.03),oe.lineTo(-5.48,13.86),oe.closePath();const Ee=new z(new Qn(oe),et);Ee.rotation.y=Math.PI/2,Ee.position.x=1.622,Ee.castShadow=!0,Ee.receiveShadow=!0,Ft.add(Ee);const Le=[[-.25,13.02,3.72],[1.94,13.02,3.72],[1.94,13.88,5.48],[-.25,13.88,5.48],[1.94,13.02,7.23],[-.25,13.02,7.23],[-.25,13.88,5.48],[1.94,13.88,5.48]],Xe=new nn;Xe.setAttribute("position",new on([...Le[0],...Le[1],...Le[2],...Le[0],...Le[2],...Le[3],...Le[4],...Le[5],...Le[6],...Le[4],...Le[6],...Le[7]],3)),Xe.setAttribute("uv",new on([0,0,1.1,0,1.1,.9,0,0,1.1,.9,0,.9,0,0,1.1,0,1.1,.9,0,0,1.1,.9,0,.9],2)),Xe.computeVertexNormals();const He=V.clone();He.side=hn;const Ue=new z(Xe,He);Ue.castShadow=!0,Ue.receiveShadow=!0,Ft.add(Ue);const we=new z(new ee(.065,.065,2.24,6),n.darkTimber);we.rotation.z=Math.PI/2,we.position.set(.845,13.9,5.48),Ft.add(we),$n(s,t.id,{exterior:[Lt(-.25,4.15),Lt(1.42,4.15),Lt(1.42,6.8),Lt(-.25,6.8)],holes:[]}),v(Ft,4.78,.22,2.6,n.c14ConcreteRamp,2.29,Zt-.11,1.2,!0,!0),v(Ft,4.7,.02,2.52,n.c14TerracottaTile,2.28,Zt+.01,1.2,!1,!0),v(Ft,3.05,.22,1.2,n.c14ConcreteRamp,1.425,Zt-.11,3.08,!0,!0),v(Ft,2.98,.02,1.16,n.c14TerracottaTile,1.42,Zt+.01,3.08,!1,!0),v(Ft,4.6,.12,2.4,n.darkTimber,2.25,Zt-.26,1.18,!0),v(Ft,.48,Zt-8.5,.48,X,1.65,(Zt+8.5)*.5,2.42,!0,!0),v(Ft,1.36,1.28,.18,et,2.29,11.87,3.24,!0,!0),v(Ft,1.4,.07,.24,n.c14ConcreteRamp,2.29,12.52,3.24,!0),v(Ft,.18,1.28,1.3,et,2.92,11.87,3.08,!0,!0),v(Ft,.24,.07,1.34,n.c14ConcreteRamp,2.92,12.52,3.08,!0);const ke=(De,$e,Qe,bn)=>{const An=new xe;An.position.set(De,Zt+.02,$e),bn||(An.rotation.y=Math.PI/2),v(An,Qe,.04,.04,n.iron,0,1,0),v(An,Qe,.035,.035,n.iron,0,.1,0),v(An,Qe,.025,.025,n.iron,0,.42,0),v(An,Qe,.025,.025,n.iron,0,.68,0);const zn=Math.max(6,Math.round(Qe/.14));for(let ci=0;ci<=zn;ci++){const Pe=(ci/zn-.5)*Qe;if(v(An,.02,1,.02,n.iron,Pe,.5,0),ci<zn&&ci%2===0){const pe=new z(new ve(.14,.14,.02),n.iron);pe.position.set(Pe+Qe/zn/2,.55,0),pe.rotation.z=Math.PI/4,An.add(pe)}}Ft.add(An)};ke(3.8,2.46,1.76,!0),ke(4.66,1.23,2.46,!1),v(Ft,.12,2.15,1.08,n.c14TimberLintel,.08,Zt+1.08,1.85),v(Ft,.08,2.02,.9,n.darkTimber,.12,Zt+1.01,1.85),v(Ft,.05,.95,.34,n.darkGlass,.15,Zt+1.32,1.85);const Be=new z(new ee(.044,.044,6.2,8),n.iron);Be.position.set(.12,Zt+2.8,.12),Ft.add(Be);for(const[De,$e]of[[2.2,.14],[5.4,.28]])v(Ft,.1,1.36,1.02,n.c14CutStone,$e,14.35,De),v(Ft,.08,1.14,.82,n.c14HoneyWood,$e+.03,14.35,De),v(Ft,.05,.94,.62,n.darkGlass,$e+.06,14.35,De);const Oe=new z(new ee(.36,.36,.04,10),n.iron);Oe.position.set(3.2,Zt+.72,1.25),Ft.add(Oe);const pn=new z(new ee(.03,.04,.72,6),n.iron);pn.position.set(3.2,Zt+.36,1.25),Ft.add(pn);for(const[De,$e,Qe]of[[2.62,1.2,1.5],[3.75,1.15,-1.5],[3.2,.65,0]]){const bn=new xe;bn.position.set(De,Zt+.02,$e),bn.rotation.y=Qe,v(bn,.42,.04,.4,n.iron,0,.44,0),v(bn,.42,.44,.04,n.iron,0,.66,-.18),Ft.add(bn)}const me=new xn;me.moveTo(-7.8,8.4),me.lineTo(-3.55,8.4),me.lineTo(-3.55,Zt),me.lineTo(-7.8,fe),me.closePath();const zt=new Fn(me,{depth:1.33,bevelEnabled:!1});zt.rotateY(Math.PI/2);const Ae=zt.attributes.position,Je=zt.attributes.uv;for(let De=0;De<Ae.count;De++)Je.setXY(De,(Ae.getX(De)+Ae.getZ(De))*.35,Ae.getY(De)*.35);Je.needsUpdate=!0;const Ze=new z(zt,n.c14ConcreteRamp);Ze.position.set(1.62,0,0),Ze.castShadow=!0,Ze.receiveShadow=!0,Ft.add(Ze);const un=7.8-3.65,Mn=Zt-fe,cn=Math.hypot(un,Mn),rn=Math.atan2(Mn,un);for(let De=0;De<5;De++){const $e=De/4,Qe=7.8-$e*un,bn=fe+$e*Mn;v(Ft,.1,.96,.1,n.c14RusticRailWood,2.9,bn+.48,Qe,!0)}for(const De of[.46,.88]){const $e=new z(new ve(.065,.09,cn),n.c14RusticRailWood);$e.position.set(2.9,(fe+Zt)*.5+De,(7.8+3.65)*.5),$e.rotation.x=rn,$e.castShadow=!0,Ft.add($e)}v(Ft,.78,1.98,4.3,X,3.34,9.56,5.7,!0,!0),v(Ft,.86,.1,4.38,n.c14CutStone,3.34,10.58,5.7,!0,!0);const ln=Xs(14088),an=Eo(!1);for(let De=0;De<14;De++){const $e=3.85+ln()*3.7,Qe=new z(an,n.c14GardenIvyCard),bn=.62+ln()*.36;if(Qe.scale.set(bn,bn*.9,bn),Qe.position.set(3.22+(ln()-.5)*.32,10.76+ln()*.25,$e),Qe.rotation.y=ln()*Math.PI,Ft.add(Qe),De%3===0){const An=new z(new zi(.11+ln()*.05,0),De%6===0?n.c14FlowerMix:n.c14FlowerViolet);An.position.set(3.24+(ln()-.5)*.24,10.86+ln()*.18,$e),Ft.add(An)}}for(const De of[4.25,5.6,7.1]){const $e=new z(new ee(.16,.11,.24,8),n.c15PotClay);$e.position.set(3.52,10.75,De),$e.castShadow=!0,Ft.add($e);const Qe=new z(an,n.c14GardenIvyCard);Qe.scale.set(.42,.36,.42),Qe.position.set(3.52,10.97,De),Qe.rotation.y=De*1.3,Ft.add(Qe)}const wn=De=>Math.max(0,Math.min(1,(7.85-De)/(7.85-3.55)));h.push(jr([Lt(1.55,3.4),Lt(3.05,3.4),Lt(3.05,8.05),Lt(1.55,8.05)],(De,$e)=>fe+(Zt-fe)*wn(kt(De,$e)[1])),jr([Lt(-.15,2.35),Lt(2.98,2.35),Lt(2.98,3.75),Lt(-.15,3.75)],()=>Zt),jr([Lt(-.15,-.15),Lt(4.72,-.15),Lt(4.72,2.55),Lt(-.15,2.55)],()=>Zt))}{const E=new xe;E.name="c14_garden_and_courtyard",i.add(E),E.add(Kr([[42.2,-20.4],[50.25,-17.95]],[[42.2,-9.2],[48.75,-11.97]],[[42.2,-20.4],[42.2,-9.2]],[[50.25,-17.95],[49.69,-15.29],[48.75,-11.97]],8,10,.045,e,n.c14Flagstone,3.2)),x&&E.add(Kr([[48.95,-24.55],[51.6,-23.7]],[[47.65,-18.78],[50.29,-17.94]],[[48.95,-24.55],[47.65,-18.78]],[[51.6,-23.7],[50.29,-17.94]],4,7,.045,e,n.c14Flagstone,3.2));const H=[[42.3,-9.2],[40.6,-2],[39.5,4.8],[39.4,9.8]];E.add(Kr([[42.3,-9.2],[48.75,-11.97],[67.66,-6.61]],[[39.4,9.8],[45.2,10.2],[55.5,10.9],[62.2,11.2]],H,[[67.66,-6.61],[68.6,-6.2],[68.2,-1.2],[66,5.2],[62.2,11.2]],20,18,(zt,Ae)=>.11+.24*Math.exp(-((zt-60.5)**2+(Ae-10.2)**2)/14),e,n.c14GardenGrass,6.5));const $=[{a:[42.3,-9.2],b:[40.6,-2],hA:2.05,hB:2.05,ivy:!0},{a:[40.6,-2],b:[39.5,4.8],hA:2.05,hB:1.95,ivy:!0},{a:[39.5,4.8],b:[39.4,9.8],hA:1.95,hB:1.75,ivy:!0},{a:[39.4,9.8],b:[45.2,10.2],hA:1.7,hB:1.65,ivy:!0},{a:[45.2,10.2],b:[48,10.4],hA:1.68,hB:1.68,ivy:!1},{a:[48,10.4],b:[55.5,10.9],hA:1.65,hB:1.65,ivy:!0},{a:[55.5,10.9],b:[62.2,11.2],hA:1.65,hB:1.65,ivy:!0},{a:[62.2,11.2],b:[66,5.2],hA:1.65,hB:1.65,ivy:!0},{a:[66,5.2],b:[68.2,-1.2],hA:1.65,hB:1.65,ivy:!0},{a:[68.2,-1.2],b:[68.6,-6.2],hA:1.65,hB:1.6,ivy:!0}];for(const zt of $)gg(E,zt.a,zt.b,zt.hA,zt.hB,.58,1.1,zt.ivy?n.c14IvyWallMat:X,e,s,t.id,2.8);const Q=e(46.6,11),at=new xe;at.position.set(46.6,Q,11.35),at.rotation.y=-.07,v(at,2.7,2.15,1.8,X,0,1,0,!0,!0);const St=new z(new ve(3.05,.12,2.25),V);St.position.set(0,2.22,-.06),St.rotation.x=.28,St.castShadow=!0,at.add(St),E.add(at);const _t=Xs(14772),wt=[];for(const zt of $){if(!zt.ivy)continue;const Ae=zt.b[0]-zt.a[0],Je=zt.b[1]-zt.a[1],Ze=Math.hypot(Ae,Je),un=-Je/Ze,Mn=Ae/Ze,cn=Math.max(10,Math.round(Ze*4.4));for(let rn=0;rn<cn;rn++){const ln=(rn+_t()*.85)/cn,an=zt.a[0]+Ae*ln,wn=zt.a[1]+Je*ln,De=e(an,wn),$e=zt.hA+(zt.hB-zt.hA)*ln,Qe=rn%3,bn=Qe===0?(_t()-.5)*.34:Qe===1?-.34-_t()*.16:.32+_t()*.16,An=Qe===0?.86+_t()*.2:.32+_t()*.56;wt.push({x:an+un*bn,y:De+$e*An,z:wn+Mn*bn,sx:1.2+_t()*.72,sy:.76+_t()*.42,ry:_t()*Math.PI*2,rx:(_t()-.5)*.22,shade:.9+_t()*.38})}}const Ut=Eo(!0),Lt=new Ro(Ut,n.c14GardenIvyCard,wt.length);Lt.castShadow=!0,Lt.receiveShadow=!0;const kt=new En,Ft=new je;wt.forEach((zt,Ae)=>{kt.position.set(zt.x,zt.y,zt.z),kt.rotation.set(zt.rx,zt.ry,0),kt.scale.set(zt.sx,zt.sy,zt.sx),kt.updateMatrix(),Lt.setMatrixAt(Ae,kt.matrix),Ft.setRGB(zt.shade*.98,zt.shade*1.08,zt.shade*.88),Lt.setColorAt(Ae,Ft)}),Lt.instanceMatrix.needsUpdate=!0,Lt.instanceColor&&(Lt.instanceColor.needsUpdate=!0),E.add(Lt);const Zt=Eo(!0);for(const[zt,Ae,Je]of[[47.3,9.6,1.45],[61.5,10.4,1.7]]){const Ze=e(zt,Ae),un=7;for(let Mn=0;Mn<un;Mn++){const cn=Mn/un*Math.PI*2,rn=.25+_t()*.45,ln=new z(Mn%2===0?Zt:Ut,Mn%2===0?n.c14LilacBloomCard:n.c14GardenIvyCard),an=Je*(.7+_t()*.45);ln.scale.set(an,an*1.05,an),ln.position.set(zt+Math.cos(cn)*rn,Ze+.95+_t()*1.15,Ae+Math.sin(cn)*rn),ln.rotation.y=_t()*Math.PI,ln.castShadow=!0,E.add(ln)}}const qt=Xs(14991),fe=71.4,oe=1.6,Ee=e(fe,oe),Le=new xe;Le.position.set(fe,Ee,oe),E.add(Le),Ki(Le,[0,-.8,0],[.15,4.4,-.1],.82,.5,n.c14TreeBark);for(let zt=0;zt<3;zt++){const Ae=zt/3*Math.PI*2+.4;Ki(Le,[Math.cos(Ae)*1.1,-.35,Math.sin(Ae)*1.1],[Math.cos(Ae)*.25,1.5,Math.sin(Ae)*.25],.38,.24,n.c14TreeBark)}const Xe=[{end:[-5.8,7.6,1.2],r0:.36,r1:.14},{end:[-3.9,9.8,-3.8],r0:.34,r1:.14},{end:[-2.4,11.4,2.8],r0:.32,r1:.12},{end:[1.8,12.2,-1.6],r0:.35,r1:.14},{end:[4.6,9.4,2.5],r0:.32,r1:.13},{end:[4,8.8,-3.9],r0:.3,r1:.12}],He=[];for(const zt of Xe){const Ae=[zt.end[0]*.48,4.1+(zt.end[1]-4.1)*.52,zt.end[2]*.48];Ki(Le,[.15,4.1,-.1],Ae,zt.r0,(zt.r0+zt.r1)*.52,n.c14TreeBark),Ki(Le,Ae,zt.end,(zt.r0+zt.r1)*.52,zt.r1,n.c14TreeBark),He.push({x:fe+zt.end[0],y:Ee+zt.end[1],z:oe+zt.end[2],rad:3.1});for(let Je=0;Je<2;Je++){const Ze=[zt.end[0]+(qt()-.5)*3.8,zt.end[1]+.8+qt()*2.2,zt.end[2]+(qt()-.5)*3.8];Ki(Le,Ae,Ze,zt.r1*1.1,.08,n.c14TreeBark),He.push({x:fe+Ze[0],y:Ee+Ze[1],z:oe+Ze[2],rad:2.8})}}He.push({x:fe-.5,y:Ee+12.6,z:oe+.2,rad:3.6}),He.push({x:fe-2.8,y:Ee+10.6,z:oe+.4,rad:3.4}),He.push({x:fe+1.8,y:Ee+10.8,z:oe+.8,rad:3.3}),He.push({x:fe-.2,y:Ee+8.6,z:oe-2.4,rad:3.2}),$n(s,t.id,{exterior:[[fe-.65,oe-.65],[fe+.65,oe-.65],[fe+.65,oe+.65],[fe-.65,oe+.65]],holes:[]});const Ue=71.8,we=10.6,ke=e(Ue,we),Be=new xe;Be.position.set(Ue,ke,we),Ki(Be,[0,-.5,0],[0,3.2,0],.34,.2,n.c14TreeBark);for(const[zt,Ae,Je]of[[-2,5.4,1.2],[1.8,5.6,-1],[-.4,6.2,-1.6],[1.2,5.2,1.8]])Ki(Be,[0,2.8,0],[zt,Ae,Je],.16,.06,n.c14TreeBark),He.push({x:Ue+zt,y:ke+Ae,z:we+Je,rad:2.2});E.add(Be),He.push({x:71.5,y:e(71.5,-5)+2.8,z:-5,rad:2.6});const Oe=[];for(const zt of He){const Ae=zt.rad>=3?8:5;for(let Je=0;Je<Ae;Je++){const Ze=qt()*Math.PI*2,un=Math.pow(qt(),.6)*zt.rad,Mn=(qt()-.42)*zt.rad*.9,cn=2+qt()*1.45,rn=Mn>.2?1.08+qt()*.22:.84+qt()*.24;Oe.push({x:zt.x+Math.cos(Ze)*un,y:zt.y+Mn,z:zt.z+Math.sin(Ze)*un,s:cn,rx:(qt()-.5)*.5,ry:qt()*Math.PI*2,rz:(qt()-.5)*.35,shade:rn})}}const pn=Eo(!0),me=new Ro(pn,n.c14TreeLeafCard,Oe.length);me.castShadow=!0,me.receiveShadow=!0,Oe.forEach((zt,Ae)=>{kt.position.set(zt.x,zt.y,zt.z),kt.rotation.set(zt.rx,zt.ry,zt.rz),kt.scale.set(zt.s,zt.s*.92,zt.s),kt.updateMatrix(),me.setMatrixAt(Ae,kt.matrix),Ft.setRGB(zt.shade*.98,zt.shade*1.08,zt.shade*.85),me.setColorAt(Ae,Ft)}),me.instanceMatrix.needsUpdate=!0,me.instanceColor&&(me.instanceColor.needsUpdate=!0),E.add(me)}if(p){const E=p.exterior,H=E[2],$=E[3],Q=$[0]-H[0],at=$[1]-H[1],St=Math.hypot(Q,at),_t=at/St,wt=-Q/St,Ut=Math.atan2(_t,wt),Lt=Sn(H,$,_t,wt,e),kt=r.get(`${p.id}_e2`).decGroup,Ft=9.52,Zt=12.02,qt=(H[0]-$[0])/St,fe=(H[1]-$[1])/St,oe=-_t,Ee=-wt;let Le=1/0,Xe=-1/0,He=1/0,Ue=-1/0;for(const[Pe,pe]of E){const Ie=Pe*qt+pe*fe,Ve=Pe*oe+pe*Ee;Ie<Le&&(Le=Ie),Ie>Xe&&(Xe=Ie),Ve<He&&(He=Ve),Ve>Ue&&(Ue=Ve)}const we={cx:(Le+Xe)*.5*qt+(He+Ue)*.5*oe,cz:(Le+Xe)*.5*fe+(He+Ue)*.5*Ee,ux:qt,uz:fe,vx:oe,vz:Ee,lenU:Xe-Le,lenV:Ue-He},ke=we.lenV*.5+.48,Be=Math.min(3.5,Math.max(1.5,we.lenV*.5*.58));hi(i,we,B,.58,K,X,n,-1,!1);const Oe=[we.cx+(-ke+.03)*oe,B-.16,we.cz+(-ke+.03)*Ee],pn=new z(new ee(.055,.055,we.lenU+.96,8),n.iron);pn.rotation.z=Math.PI/2,pn.rotation.y=Math.atan2(-fe,qt),pn.position.set(...Oe),i.add(pn);const me=Lt.placeOnFacade(.018,(B+Ft)*.5,.12);me.add(new z(new ee(.045,.045,B-Ft,8),n.iron)),kt.add(me);const zt=Math.atan2(Be+.14,ke),Ae=[{s:.16,w:1.05,h:1.15},{s:.3,w:1.05,h:1.15},{s:.5,w:1.05,h:1.15},{s:.65,w:.66,h:.72}];for(const Pe of Ae){const pe=(Pe.s-.5)*St,Ie=-ke*.44,Ve=B-.14+(Be+.14)*(1-Math.abs(Ie)/ke),Fe=new xe;Fe.position.set(we.cx+pe*qt+Ie*oe,Ve+.06,we.cz+pe*fe+Ie*Ee),Fe.rotation.order="YXZ",Fe.rotation.y=Ut,Fe.rotation.x=zt,v(Fe,Pe.w+.16,.1,Pe.h+.16,n.iron,0,0,0),v(Fe,Pe.w,.08,Pe.h,n.c14SkylightGlass,0,.04,0),i.add(Fe)}const Je=[[.015,.155],[.225,.415],[.415,.605],[.675,.975]];for(const[Pe,pe]of Je){const Ie=(Pe+pe)*.5,Ve=(pe-Pe)*St,Fe=Lt.placeOnFacade(Ie,Zt,1.04);v(Fe,Ve,.16,2.08,n.c14CutStone,0,0,0,!0,!0),v(Fe,Ve-.04,.06,2,n.c14BlueUnderside,0,-.1,0),v(Fe,Ve+.04,.24,.16,n.c14BlueBeam,0,-.06,1.04,!0),v(Fe,Ve+.06,.08,.2,n.c14BlueBeam,0,.02,1.05,!0),kt.add(Fe)}for(const Pe of[.19,.64]){const pe=Lt.placeOnFacade(Pe,Zt,.95);v(pe,1.44,.16,1.9,n.c14CutStone,0,0,0,!0,!0),v(pe,1.44,.06,1.84,n.c14BlueUnderside,0,-.1,0),kt.add(pe)}const Ze=[.025,.155,.225,.415,.605,.675,.965],un=(Pe,pe,Ie,Ve,Fe=1,Pn=n.c14FlowerMix)=>{const Nn=new z(new ee(.15*Fe,.11*Fe,.22*Fe,8),n.c15PotClay);Nn.position.set(pe,Ie+.11*Fe,Ve),Nn.castShadow=!0,Pe.add(Nn);const Bn=new z(new zi(.18*Fe,0),n.c14CypressGreen);Bn.position.set(pe,Ie+.28*Fe,Ve),Pe.add(Bn);const qn=new z(new zi(.09*Fe,0),Pn);qn.position.set(pe+.06*Fe,Ie+.36*Fe,Ve+.06*Fe),Pe.add(qn)};for(let Pe=0;Pe<Ze.length;Pe++){const pe=Ze[Pe],Ie=Lt.placeOnFacade(pe,Ft-.35,1.86),Ve=Zt+1.04-(Ft-.35);v(Ie,.46,Ve,.46,X,0,Ve*.5,0,!0,!0),v(Ie,.54,.1,.54,n.c14CutStone,0,Ve+.04,0,!0),un(Ie,0,Ve+.09,0,.92,Pe%2===0?n.c14FlowerMix:n.c14FlowerViolet),kt.add(Ie)}const Mn=[[.025,.155],[.225,.415],[.415,.605],[.675,.965]];for(const[Pe,pe]of Mn){const Ie=(Pe+pe)*.5,Ve=(pe-Pe)*St-.44,Fe=Lt.placeOnFacade(Ie,Zt+.08,1.9),Pn=.96;v(Fe,Ve,.038,.038,n.iron,0,Pn,0),v(Fe,Ve,.03,.03,n.iron,0,.08,0);const Nn=Math.max(8,Math.round(Ve*4.8));for(let kn=0;kn<Nn;kn++){const Ri=(kn/(Nn-1)-.5)*(Ve-.08);v(Fe,.02,Pn,.02,n.iron,Ri,Pn*.5,0)}v(Fe,.62,.16,.18,n.c15PotClay,0,Pn-.05,.1);for(let kn=-2;kn<=2;kn++){const Ri=new z(new zi(.09,0),n.c14CypressGreen);if(Ri.position.set(kn*.11,Pn+.06,.1),Fe.add(Ri),Math.abs(kn)<=1){const ps=new z(new zi(.055,0),n.c14FlowerMix);ps.position.set(kn*.14,Pn+.12,.13),Fe.add(ps)}}const Bn=new z(new ee(.32,.32,.04,10),n.iron);Bn.position.set(0,.72,-.78),Fe.add(Bn);const qn=new z(new ee(.03,.04,.72,6),n.iron);qn.position.set(0,.36,-.78),Fe.add(qn);for(const kn of[-.55,.55])v(Fe,.38,.035,.36,n.iron,kn,.44,-.78),v(Fe,.38,.38,.035,n.iron,kn,.64,-.95);kt.add(Fe)}for(const Pe of[.025,.965]){const pe=Lt.placeOnFacade(Pe,Zt+.08,.95);v(pe,.038,.038,1.85,n.iron,0,.96,0),v(pe,.03,.03,1.85,n.iron,0,.08,0);for(let Ie=0;Ie<7;Ie++)v(pe,.02,.96,.02,n.iron,0,.48,(Ie/6-.5)*1.75);kt.add(pe)}const cn=Zt-Ft,rn=1.48,ln=11;for(const Pe of[.19,.64]){const pe=Lt.placeOnFacade(Pe,Ft,1.88);for(let Fe=0;Fe<ln;Fe++){const Pn=Fe/(ln-1),Nn=(ln-Fe)*(cn/ln)-.08,Bn=Pn*rn;v(pe,1.24,Nn+.12,rn/ln+.06,X,0,(Nn-.06)*.5,Bn,!0,!0),v(pe,1.28,.07,rn/ln+.08,n.c14CutStone,0,Nn,Bn,!0,!0)}const Ie=Math.hypot(cn,rn),Ve=Math.atan2(cn,rn);for(const Fe of[-.63,.63]){const Pn=new z(new ve(.038,.038,Ie),n.iron);Pn.position.set(Fe,cn*.5+.9,rn*.5),Pn.rotation.x=Ve,pe.add(Pn);const Nn=new z(new ve(.08,.16,Ie),n.c14BlueBeam);Nn.position.set(Fe,cn*.5-.06,rn*.5),Nn.rotation.x=Ve,pe.add(Nn);for(let Bn=0;Bn<=3;Bn++){const qn=Bn/3;v(pe,.028,.92,.028,n.iron,Fe,cn*(1-qn)+.45,qn*rn)}}kt.add(pe)}for(const Pe of[.145,.32,.505,.87]){const pe=Lt.placeOnFacade(Pe,Zt,.02);v(pe,1.85,.18,.14,n.c14TimberLintel,0,2.22,.04,!0),v(pe,1.18,2.12,.06,n.c14HoneyWood,0,1.06,.03),v(pe,.46,1.56,.04,n.darkGlass,-.26,1.16,.055),v(pe,.46,1.56,.04,n.darkGlass,.26,1.16,.055),v(pe,.48,2.05,.06,n.c14HoneyWood,-.84,1.06,.065,!0),v(pe,.48,2.05,.06,n.c14HoneyWood,.84,1.06,.065,!0),kt.add(pe)}const an=Lt.placeOnFacade(.66,Zt+1.42,.02);v(an,1.52,.16,.14,n.c14TimberLintel,0,.68,.04,!0),v(an,1.28,1.14,.06,n.c14HoneyWood,0,0,.03),v(an,.5,.96,.04,n.darkGlass,-.29,0,.055),v(an,.5,.96,.04,n.darkGlass,.29,0,.055),v(an,1.38,.1,.16,n.c14CutStone,0,-.6,.06),kt.add(an);const wn=new yt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28});for(const Pe of[.06,.24,.42,.59,.76,.94]){const pe=Lt.placeOnFacade(Pe,Zt+2.05,.04);v(pe,.05,.24,.05,n.iron,0,-.04,.03),v(pe,.04,.04,.34,n.iron,0,.06,.17);const Ie=new z(new _n(.14,.12,4),n.iron);Ie.rotation.y=Math.PI/4,Ie.position.set(0,0,.32),pe.add(Ie);const Ve=new z(new ve(.13,.18,.13),wn);Ve.position.set(0,-.13,.32),pe.add(Ve),kt.add(pe)}for(const Pe of[.16,.5,.84]){const pe=new mi(16758880,0,18,1.7),Ie=Lt.placeOnFacade(Pe,Zt+1.85,.7);Ie.add(pe),kt.add(Ie),l.push({glassMat:wn,light:pe})}const De=Lt.placeOnFacade(.5,Ft-.75,1.78);v(De,St+.25,1.5,3.6,X,0,0,0,!1,!0),v(De,St+.3,.12,3.64,n.c14CutStone,0,.72,0,!1,!0),kt.add(De);for(const Pe of[.28,.49,.77]){const pe=Lt.placeOnFacade(Pe,Ft,.02);v(pe,1.06,2.08,.06,n.c14TimberLintel,0,1.04,.03),v(pe,.88,1.98,.05,n.c14HoneyWood,0,1,.048),kt.add(pe)}const $e=Lt.placeOnFacade(.89,Ft,.52);v($e,.82,.62,.76,n.c14CutStone,0,.31,0,!0),v($e,.34,.44,.08,n.belfryDark,0,.22,.38);const Qe=new z(new _n(.68,.36,4),n.c14DoghouseBlue);Qe.rotation.y=Math.PI/4,Qe.scale.set(1.12,1,1),Qe.position.y=.78,$e.add(Qe),kt.add($e);const bn=[[.015,.15],[.23,.6],[.68,.98]];for(const[Pe,pe]of bn){const Ie=(Pe+pe)*.5,Ve=(pe-Pe)*St,Fe=Lt.placeOnFacade(Ie,Ft+.14,3.45);v(Fe,Ve,1.25,.36,X,0,0,0,!0,!0),v(Fe,Ve+.08,.1,.44,n.c14CutStone,0,.66,0,!0,!0),un(Fe,-Ve*.25,.71,0,1.05,n.c14FlowerMix),un(Fe,Ve*.22,.71,0,.95,n.c14FlowerViolet),kt.add(Fe)}const An=Eo(!0),zn=Xs(14025);for(let Pe=0;Pe<8;Pe++){const pe=Lt.placeOnFacade(.025+(zn()-.5)*.04,Ft+.35+Pe/7*1.45,2.08+zn()*.24),Ie=new z(An,n.c14GardenIvyCard),Ve=.52+zn()*.3;Ie.scale.set(Ve,Ve*.92,Ve),Ie.rotation.set((zn()-.5)*.35,zn()*Math.PI*2,(zn()-.5)*.25),pe.add(Ie),kt.add(pe)}const ci=Eo(!1);for(const Pe of[.06,.11,.29,.36,.49,.55,.74,.85]){const pe=Lt.groundAtS(Pe),Ie=Lt.placeOnFacade(Pe,pe+.45,3.92),Ve=new z(ci,n.c14LilacBloomCard);Ve.scale.set(.62,.72,.62),Ve.rotation.y=zn()*Math.PI,Ie.add(Ve),kt.add(Ie)}for(const Pe of[.145,.59]){const pe=Lt.placeOnFacade(Pe,Ft,1.15),Ie=new z(new _n(.32,1.55,8),n.c14CypressGreen);Ie.position.y=.85,Ie.castShadow=!0,pe.add(Ie),kt.add(pe)}for(const Pe of[.05,.44,.93]){const pe=Lt.placeOnFacade(Pe,Ft+.95,3.45);v(pe,.1,.28,.1,n.iron,0,0,0);const Ie=new z(new ve(.16,.18,.16),wn);Ie.position.y=.22,pe.add(Ie);const Ve=new z(new _n(.18,.12,4),n.iron);Ve.rotation.y=Math.PI/4,Ve.position.y=.36,pe.add(Ve),kt.add(pe)}}if(m){const E=m.exterior.map(([$,Q])=>e($,Q)),H=Math.max(...E)+3;fs(i,m.exterior,H,K,3.4)}return{walls:r,mainFacade:a,buildingMaxY:d,lanternRefs:l,walkSurfaces:h,customStyleLabel:"Arquitectura real modelada en 3D (portada espantabrujas, balcón con rampa, puente de madera, apartamentos, jardín con muro de hiedra y gran árbol)"}}function Mg(i,t,e,n,o,s,r){const[a,l]=t,[h,d]=e,u=h-a,c=d-l,f=Math.hypot(u,c);if(f<3.6||s<1)return;const g=c/f,x=-u/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/4.2)));for(let S=1;S<Math.min(s,2);S++){const y=n+S*2.85+.55;if(!(y+.9>o))for(let M=0;M<m;M++){const C=(M+1)/(m+1),T=new xe;T.position.set(a+u*C+g*.03,y,l+c*C+x*.03),T.rotation.y=p,v(T,1,1.32,.08,r.lintelStone,0,0,.03),v(T,.76,1.06,.05,r.darkTimber,0,0,.055),v(T,.6,.88,.04,r.darkGlass,0,0,.072),i.add(T)}}}function yg(i,t,e,n,o,s){const[r,a]=t,[l,h]=e,d=l-r,u=h-a,c=Math.hypot(d,u);if(c<4.5)return;const f=u/c,g=-d/c,x=Math.atan2(f,g),p=c>11?3:2;for(const m of[n+2.1,n+4.85])if(!(m+1.1>o))for(let S=0;S<p;S++){const y=(S+1)/(p+1),M=new xe;M.position.set(r+d*y+f*.03,m,a+u*y+g*.03),M.rotation.y=x,v(M,.94,1.5,.06,s.c15LightWood,0,0,.03),v(M,.76,1.32,.05,s.darkGlass,0,0,.048),v(M,.04,1.32,.06,s.c15LightWood,0,0,.06),v(M,1.08,.12,.22,s.c15SalmonPlinthMat,0,-.8,.08,!0),i.add(M)}}function $s(i,t,e,n,o,s){const r=new xe;r.position.set(t,e,n);const a=new z(new ee(.19*o,.13*o,.28*o,8),s.c15PotClay);a.position.y=.14*o,a.castShadow=!0,r.add(a);const l=[[0,.42,0,.26],[-.14,.36,.1,.19],[.15,.38,-.06,.2],[.02,.54,.06,.17]];for(const[h,d,u,c]of l){const f=new z(new Hi(c*o,0),s.c15Foliage);f.position.set(h*o,d*o,u*o),f.castShadow=!0,r.add(f)}i.add(r)}function zl(i,t,e,n){const o=new xe;v(o,.05,.28,.05,n.iron,0,-.04,.03),v(o,.04,.04,e,n.iron,t*.08,.06,e*.5);const s=new z(new ve(.03,.26,.03),n.iron);s.position.set(t*.05,-.03,e*.38),s.rotation.x=.72,o.add(s);const r=t*.08,a=e-.04,l=new z(new _n(.18,.15,4),n.iron);l.rotation.y=Math.PI/4,l.position.set(r,0,a),o.add(l);const h=new yt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),d=new z(new ve(.17,.23,.17),h);d.position.set(r,-.16,a),o.add(d);const u=new mi(16758880,0,18,1.7);return u.position.set(r,-.2,a+.16),o.add(u),i.add(o),{glassMat:h,light:u}}function Sg(i,t,e,n,o,s){const a=t.lenU*.5+.68,l=t.lenV*.5+.68,h=Math.max(.8,a-l),d=(k,W,O)=>[t.cx+k*t.ux+W*t.vx,O,t.cz+k*t.uz+W*t.vz],u=d(-h,0,e+n),c=d(+h,0,e+n),f=d(-a,-l,e-.16),g=d(+a,-l,e-.16),x=d(-a,+l,e-.16),p=d(+a,+l,e-.16),m=Math.hypot(l,n+.16),S=a*2/3.2,y=h*2/3.2,M=l*2/3.2,C=m/2.6,T=(S-y)*.5,A=new nn,R=new Float32Array([...f,...g,...c,...f,...c,...u,...p,...x,...u,...p,...u,...c,...x,...f,...u,...g,...p,...c]),w=new Float32Array([0,0,S,0,T+y,C,0,0,T+y,C,T,C,0,0,S,0,T+y,C,0,0,T+y,C,T,C,0,0,M,0,M*.5,C,0,0,M,0,M*.5,C]);A.setAttribute("position",new Ye(R,3)),A.setAttribute("uv",new Ye(w,2)),A.computeVertexNormals();const _=o.clone();_.side=hn;const b=new z(A,_);b.castShadow=!0,b.receiveShadow=!0,i.add(b);const D=(k,W,O)=>{const B=new Z(...k),X=new Z(...W),et=new Z().subVectors(X,B),ot=et.length(),dt=new z(new ee(O,O,ot+.08,6),s.iron);dt.position.copy(B).add(X).multiplyScalar(.5),dt.quaternion.setFromUnitVectors(new Z(0,1,0),et.normalize()),i.add(dt)};D(u,c,.11),D(u,f,.075),D(u,x,.075),D(c,g,.075),D(c,p,.075),D(f,g,.065),D(x,p,.065),D(f,x,.065),D(g,p,.065);const F=new xe;F.position.set(t.cx,0,t.cz),F.rotation.y=Math.atan2(-t.uz,t.ux),v(F,t.lenU+1.24,.14,t.lenV+1.24,s.c15EaveSoffit,0,e-.1,0,!1,!0);const U=(k,W,O,B)=>{for(let X=0;X<k;X++){const ot=((X+.5)/k-.5)*(W-.5),dt=new xe;O==="u"?(dt.position.set(ot,e-.24,B*(t.lenV*.5+.26)),v(dt,.13,.15,.62,s.c15CorbelWood,0,.04,B*.04,!0),v(dt,.12,.14,.38,s.c15CorbelWood,0,-.09,-B*.08,!0)):(dt.position.set(B*(t.lenU*.5+.26),e-.24,ot),v(dt,.62,.15,.13,s.c15CorbelWood,B*.04,.04,0,!0),v(dt,.38,.14,.12,s.c15CorbelWood,-B*.08,-.09,0,!0)),F.add(dt)}};U(15,t.lenU,"u",-1),U(15,t.lenU,"u",1),U(10,t.lenV,"v",-1),U(10,t.lenV,"v",1);for(const k of[-h+.25,h-.25]){const W=new xe;W.position.set(k,e+n-.25,0),v(W,.72,1.75,.62,s.darkTimber,0,.65,0,!0),v(W,.78,.28,.68,s.belfryDark,0,1.38,0);const O=new z(new _n(.62,.36,4),s.iron);O.rotation.y=Math.PI/4,O.scale.set(1.15,1,.95),O.position.y=1.66,O.castShadow=!0,W.add(O),F.add(W)}i.add(F)}function Ao(i,t,e,n,o,s=!0){v(i,t,e,.04,o.c15LightWood,0,0,.025);const r=t-.14,a=e-.14;if(v(i,r,a,.032,o.darkGlass,0,0,.042),v(i,.04,a,.04,o.c15LightWood,0,0,.056),v(i,r,.035,.04,o.c15LightWood,0,-.05,.056),n>0){const l=a*n;v(i,r+.02,l,.045,o.c15RolledBlind,0,a*.5-l*.5,.062)}s&&v(i,t+.12,.1,.16,o.c15SalmonPlinthMat,0,-e*.5-.04,.06,!0)}function wg(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let h=-1/0;const d=t.parts.find(At=>At.id.endsWith("_part1"))||t.parts[0];t.parts.find(At=>At.id.endsWith("_part2"));const u=t.parts.find(At=>At.id.endsWith("_part3")),c=t.parts.find(At=>At.id.endsWith("_part4")),f=t.parts.find(At=>At.id.endsWith("_part5")),g=t.parts.find(At=>At.id.endsWith("_part6")),x=new yt({map:n.c15SalmonPlinth.map,bumpMap:n.c15SalmonPlinth.bumpMap,bumpScale:.1,roughness:.9,metalness:.01}),p={...n,c15SalmonPlinthMat:x},m=new yt({map:n.c15IvoryStucco.map,bumpMap:n.c15IvoryStucco.bumpMap,bumpScale:.04,roughness:.88,metalness:.01}),S=ii(n.c14DarkRoof,1,1),y=n.stones[1],M=new yt({map:y.map,bumpMap:y.bumpMap,bumpScale:.09,roughness:.92,metalness:.02}),C=ii(n.roofs[0],1,1);let T=-1,A=-1,R=-1,w=-1;for(let At=0;At<d.exterior.length;At++){const te=d.exterior[At],ce=d.exterior[(At+1)%d.exterior.length],Te=ce[0]-te[0],ze=ce[1]-te[1],Ne=Math.hypot(Te,ze),I=ze/(Ne||1),tt=-Te/(Ne||1);I>.7&&Ne>A&&(A=Ne,T=At),tt<-.7&&Ne>w&&(w=Ne,R=At)}const _=d.exterior[T],b=d.exterior[(T+1)%d.exterior.length],D=(b[1]-_[1])/A,F=-(b[0]-_[0])/A,U=d.exterior[R],k=d.exterior[(R+1)%d.exterior.length],W=(k[1]-U[1])/w,O=-(k[0]-U[0])/w,B=e(b[0],b[1]),X=e(_[0],_[1]),et=Math.max(B,X)+.36,ot=et+6.35,dt=et+3.16,V=Math.min(...d.exterior.map(([At,te])=>e(At,te)))-3.6;{const At=d.exterior;h=Math.max(h,ot),$n(s,t.id,{exterior:At,holes:[]});for(let te=0;te<At.length;te++){const ce=At[te],Te=At[(te+1)%At.length],ze=Math.hypot(Te[0]-ce[0],Te[1]-ce[1]);if(ze<.05)continue;const Ne=te===T,I=te===R,tt=`${d.id}_e${te}`,ct=(Te[1]-ce[1])/ze,Y=-(Te[0]-ce[0])/ze,E=(ce[0]+Te[0])*.5,H=(ce[1]+Te[1])*.5,$=e(E,H),Q=vn(ce,Te,V,ot,3.6,!1),at=new z(Q,m);at.castShadow=!0,at.receiveShadow=!0,at.userData={buildingId:t.id,wallKey:tt,isMainFacade:Ne},i.add(at),o.push(at);const St=vn(ce,Te,$-.15,ot,3.6,!0),_t=new z(St,new yt({visible:!1}));_t.position.set(ct*.04,0,Y*.04),_t.visible=!1,_t.userData={buildingId:t.id,wallKey:tt,isPhotoOverlay:!0},i.add(_t);const wt=new xe;if(wt.userData={buildingId:t.id,wallKey:tt,isFacadeDetail:!0,isMainDetail:Ne},!Ne&&!I&&ze>=4.5){const Lt=Sn(ce,Te,ct,Y,e),kt=15.22,Ft=Math.min(e(ce[0],ce[1]),e(Te[0],Te[1]))-.5,Zt=Lt.placeOnFacade(.5,(kt+Ft)*.5,.055);v(Zt,ze+.08,kt-Ft,.09,x,0,0,0),wt.add(Zt);const qt=(e(ce[0],ce[1])+e(Te[0],Te[1]))*.5;yg(wt,ce,Te,qt,ot,p)}i.add(wt);const Ut={wallKey:tt,label:Ne?`Fachada principal (Este) · ${ze.toFixed(1).replace(".",",")} m`:I?`Cara Norte · ${ze.toFixed(1).replace(".",",")} m`:ni(ct,Y,ze),mesh:at,overlayMesh:_t,decGroup:wt,width:ze,height:ot-($-.15),midX:E,midZ:H,midGroundY:$,nx:ct,nz:Y,hasPhoto:!1,photoDataUrl:null};r.set(tt,Ut),Ne&&(a=Ut)}}const lt=(k[0]-U[0])/w,j=(k[1]-U[1])/w,ft=-W,Mt=-O;let Dt=1/0,Ct=-1/0,It=1/0,xt=-1/0;for(const[At,te]of d.exterior){const ce=At*lt+te*j,Te=At*ft+te*Mt;ce<Dt&&(Dt=ce),ce>Ct&&(Ct=ce),Te<It&&(It=Te),Te>xt&&(xt=Te)}const q={cx:(Dt+Ct)*.5*lt+(It+xt)*.5*ft,cz:(Dt+Ct)*.5*j+(It+xt)*.5*Mt,ux:lt,uz:j,vx:ft,vz:Mt,lenU:Ct-Dt,lenV:xt-It};Sg(i,q,ot,3.25,S,p);const L=a.decGroup,ht=Sn(_,b,D,F,e),ut=A*.96,Tt=1.9,Rt=2.4,Gt=ht.placeOnFacade(.48,et-Rt*.5,Tt*.5);v(Gt,ut,Rt,Tt,n.c15PorchConcrete,0,0,0,!0,!0),v(Gt,ut+.08,.1,Tt+.08,n.lintelStone,0,Rt*.5-.04,0,!0,!0),L.add(Gt);const Bt=ht.placeOnFacade(.23,et,Tt);for(let At=0;At<3;At++){const te=-(At+1)*.17+.08,ce=.22+At*.32;v(Bt,2.05,.24,.36,n.c15PorchConcrete,0,te,ce,!0,!0)}L.add(Bt);const N=ht.placeOnFacade(.925,et-.25,Tt*.65);v(N,.98,.72,.98,M,0,0,0,!0,!0),$s(N,0,.3,0,1.35,p),L.add(N);for(const[At,te,ce]of[[.13,Tt-.25,1],[.33,Tt-.25,1.08],[.83,Tt-.3,1.15]]){const Te=ht.placeOnFacade(At,et,te);$s(Te,0,0,0,ce,p),L.add(Te)}const P=ht.placeOnFacade(.59,et,.42);v(P,1.32,.06,.42,n.c15LightWood,0,.46,0,!0),v(P,1.32,.42,.05,n.c15LightWood,0,.74,-.18,!0);for(const At of[-.56,.56])v(P,.06,.48,.4,n.iron,At,.24,0,!0),v(P,.05,.38,.05,n.iron,At,.62,-.17);L.add(P);const it=dt-.22-et,gt=.94,bt=it-gt-.22;for(const At of[.06,.4]){const te=ht.placeOnFacade(At,et,1.56);v(te,.44,gt,.44,x,0,gt*.5,0,!0,!0),v(te,.5,.08,.5,x,0,gt-.04,0,!0),v(te,.38,.08,.38,n.c15ColumnWhite,0,gt+.04,0,!0);const ce=new z(new ee(.145,.165,bt,16),n.c15ColumnWhite);ce.position.y=gt+.08+bt*.5,ce.castShadow=!0,ce.receiveShadow=!0,te.add(ce),v(te,.36,.08,.36,n.c15ColumnWhite,0,gt+.08+bt+.04,0,!0),v(te,.42,.09,.42,n.c15ColumnWhite,0,gt+.08+bt+.11,0,!0),L.add(te)}const mt=A*.94,Jt=1.72,Nt=ht.placeOnFacade(.48,dt-.12,Jt*.5);v(Nt,mt,.24,Jt,x,0,0,0,!0,!0),v(Nt,mt-.08,.05,Jt-.08,n.c15ColumnWhite,0,-.13,0);const $t=.98,ae=.12+$t,Et=.2,Wt=Jt*.5-.06;v(Nt,mt-.04,.042,.042,n.iron,0,ae,Wt),v(Nt,mt-.04,.032,.032,n.iron,0,Et,Wt),v(Nt,mt-.04,.025,.025,n.iron,0,ae-.14,Wt);const Xt=42;for(let At=0;At<Xt;At++){const te=(At/(Xt-1)-.5)*(mt-.12);v(Nt,.022,$t,.022,n.iron,te,.12+$t*.5,Wt)}for(const At of[-(mt*.5-.04),mt*.5-.04]){v(Nt,.04,.042,Jt-.08,n.iron,At,ae,0),v(Nt,.032,.032,Jt-.08,n.iron,At,Et,0);for(let te=0;te<7;te++){const ce=(te/6-.5)*(Jt-.14);v(Nt,.022,$t,.022,n.iron,At,.12+$t*.5,ce)}}L.add(Nt);const se=ht.placeOnFacade(.18,et+1.58,.02);Ao(se,.94,1.66,0,p,!0),$s(se,-.22,-.82,.16,.52,p),L.add(se);const Vt=1.22,pt=1.82,Ot=ht.placeOnFacade(.46,et,.02),Ht=new xn;Ht.moveTo(-Vt*.5,0),Ht.lineTo(-Vt*.5,pt),Ht.absarc(0,pt,Vt*.5,Math.PI,0,!0),Ht.lineTo(Vt*.5,0),Ht.closePath();const G=new z(new Fn(Ht,{depth:.06,bevelEnabled:!1,curveSegments:16}),n.c15PaleDoor);G.position.z=.01,Ot.add(G);const st=new xn;st.moveTo(-Vt*.44,pt+.04),st.absarc(0,pt+.04,Vt*.44,Math.PI,0,!0),st.closePath();const J=new z(new Qn(st,14),n.darkGlass);J.position.z=.075,Ot.add(J),v(Ot,Vt+.3,.09,.24,n.lintelStone,0,.04,.1,!0),L.add(Ot);const rt=ht.placeOnFacade(.56,et+1.48,.04);v(rt,.24,.32,.12,n.iron,0,0,.05,!0),v(rt,.28,.18,.03,n.c15NumberPlaque,0,.42,.01),L.add(rt);const nt=ht.placeOnFacade(.72,et+1.58,.02);Ao(nt,1.04,1.72,0,p,!0),$s(nt,.2,-.84,.16,.54,p),L.add(nt);const vt=ht.placeOnFacade(.91,et+2.22,.04);v(vt,.68,.34,.04,n.c15NamePlaque,0,0,.015),L.add(vt);const Pt=[{s:.19,w:1.06,h:2.16,blind:.58},{s:.45,w:1.1,h:2.16,blind:.45},{s:.75,w:1.28,h:2.22,blind:.72}];for(const At of Pt){const te=ht.placeOnFacade(At.s,dt+At.h*.5,.02);Ao(te,At.w,At.h,At.blind,p,!1),L.add(te)}const Kt=r.get(`${d.id}_e4`).decGroup,jt=Sn(U,k,W,O,e),_e=14.08,Qt=15.22,he=Math.min(e(U[0],U[1]),e(k[0],k[1]))-.6,ge=jt.placeOnFacade(.5,(_e+he)*.5,.065);v(ge,w+.12,_e-he,.13,M,0,0,0,!1,!0),Kt.add(ge);const ie=jt.placeOnFacade(.5,(Qt+_e)*.5,.035);v(ie,w+.08,Qt-_e,.07,x,0,0,0,!1,!0),v(ie,w+.1,.06,.095,x,0,(Qt-_e)*.5+.02,.01),Kt.add(ie);for(const At of[.25,.75]){const te=jt.placeOnFacade(At,16.35,.02);Ao(te,.84,1.66,0,p,!1),Kt.add(te);const ce=jt.placeOnFacade(At,18.72,.02);Ao(ce,1.04,2.02,.35,p,!1),v(ce,1.26,.15,.36,x,0,-1.06,.18,!0);const Te=.96,ze=-.98,Ne=.32;v(ce,1.2,.038,.038,n.iron,0,ze+Te,Ne),v(ce,1.2,.03,.03,n.iron,0,ze+.08,Ne);for(let I=0;I<9;I++){const tt=(I/8-.5)*1.1;if(v(ce,.022,Te,.022,n.iron,tt,ze+Te*.5,Ne),I%2===1&&I<8){const ct=new z(new pi(.065,.011,6,10),n.iron);ct.position.set(tt,ze+Te*.5,Ne),ce.add(ct)}}for(const I of[-.58,.58])v(ce,.03,.036,.32,n.iron,I,ze+Te,.16),v(ce,.028,.028,.32,n.iron,I,ze+.08,.16);Kt.add(ce)}const re=jt.placeOnFacade(.5,17.55,.02),Se=.66,Ce=.88,Yt=new xn;Yt.moveTo(-Se*.5,-Ce*.5),Yt.lineTo(-Se*.5,Ce*.5),Yt.absarc(0,Ce*.5,Se*.5,Math.PI,0,!0),Yt.lineTo(Se*.5,-Ce*.5),Yt.closePath();const be=new z(new Fn(Yt,{depth:.06,bevelEnabled:!1,curveSegments:14}),n.darkGlass);be.position.z=.02,re.add(be),v(re,.86,.24,.3,x,0,-Ce*.5-.14,.14,!0),v(re,.92,.06,.34,x,0,-Ce*.5-.04,.15,!0),Kt.add(re);const Me=jt.placeOnFacade(.5,19.65,.02);Ao(Me,.66,.86,.25,p,!1),v(Me,.84,.22,.28,x,0,-.54,.13,!0),v(Me,.9,.06,.32,x,0,-.44,.14,!0),Kt.add(Me);const Re=jt.placeOnFacade(.025,ot-2.3,.04);l.push(zl(Re,-1,.62,p)),Kt.add(Re);const We=jt.placeOnFacade(.97,ot-2.5,.04);l.push(zl(We,1,.58,p)),Kt.add(We);for(const At of[u,c,f,g].filter(Boolean)){const te=At.exterior;if(!te||te.length<3)continue;const ce=te.map(([tt,ct])=>e(tt,ct)),Te=Math.min(...ce),ze=Math.max(...ce),Ne=Te-3.6,I=ze+.4+Math.max(1,At.floors)*2.8;I>h&&(h=I),$n(s,t.id,At);for(let tt=0;tt<te.length;tt++){const ct=te[tt],Y=te[(tt+1)%te.length],E=Math.hypot(Y[0]-ct[0],Y[1]-ct[1]);if(E<.05)continue;const H=`${At.id}_e${tt}`,$=(Y[1]-ct[1])/E,Q=-(Y[0]-ct[0])/E,at=(ct[0]+Y[0])*.5,St=(ct[1]+Y[1])*.5,_t=e(at,St),wt=vn(ct,Y,Ne,I,3.5,!1),Ut=new z(wt,M);Ut.castShadow=!0,Ut.receiveShadow=!0,Ut.userData={buildingId:t.id,wallKey:H,isMainFacade:!1},i.add(Ut),o.push(Ut);const Lt=vn(ct,Y,_t-.15,I,3.5,!0),kt=new z(Lt,new yt({visible:!1}));kt.position.set($*.035,0,Q*.035),kt.visible=!1,kt.userData={buildingId:t.id,wallKey:H,isPhotoOverlay:!0},i.add(kt);const Ft=new xe;if(Ft.userData={buildingId:t.id,wallKey:H,isFacadeDetail:!0,isMainDetail:!1},At===c&&E>=3.8){const Zt=(e(ct[0],ct[1])+e(Y[0],Y[1]))*.5;Mg(Ft,ct,Y,Zt,I,At.floors,p)}if(At===g&&tt===2){const Zt=Sn(ct,Y,$,Q,e),qt=Zt.groundAtS(.5),fe=Zt.placeOnFacade(.5,qt,.03);v(fe,2.55,.24,.16,n.darkTimber,0,2.85,.05,!0),v(fe,2.25,2.85,.09,n.belfryDark,0,1.35,.03),Ft.add(fe)}i.add(Ft),r.set(H,{wallKey:H,label:ni($,Q,E),mesh:Ut,overlayMesh:kt,decGroup:Ft,width:E,height:I-(_t-.15),midX:at,midZ:St,midGroundY:_t,nx:$,nz:Q,hasPhoto:!1,photoDataUrl:null})}if(At===c||At===g){const tt=At===c?[te[3],te[4]]:[te[1],te[2]],ct=tt[1][0]-tt[0][0],Y=tt[1][1]-tt[0][1],E=Math.hypot(ct,Y)||1,H=ct/E,$=Y/E,Q=-$,at=H;let St=1/0,_t=-1/0,wt=1/0,Ut=-1/0;for(const[kt,Ft]of te){const Zt=kt*H+Ft*$,qt=kt*Q+Ft*at;Zt<St&&(St=Zt),Zt>_t&&(_t=Zt),qt<wt&&(wt=qt),qt>Ut&&(Ut=qt)}const Lt={cx:(St+_t)*.5*H+(wt+Ut)*.5*Q,cz:(St+_t)*.5*$+(wt+Ut)*.5*at,ux:H,uz:$,vx:Q,vz:at,lenU:_t-St,lenV:Ut-wt};hi(i,Lt,I,.44,C,M,n,-1,!1)}else fs(i,te,I,C,3.2)}return{walls:r,mainFacade:a,buildingMaxY:Math.max(h,ot+3.4),lanternRefs:l,customFocus:{x:-36.5,z:11.5,lookX:-50.5,lookZ:22,pitch:.14},customStyleLabel:"Arquitectura real modelada en 3D (Casa Tomás: porche con columnas, balcón corrido y cubierta a 4 aguas)"}}const D0={"C-01":J1,"C-02":ng,"C-06":rg,"C-12":dg,"C-13":mg,"C-14":vg,"C-15":wg};function bg(i){return!!(i&&D0[i.id])}function Tg(i,t,e,n,o,s){return D0[t.id](i,t,e,n,o,s)}function Eg(i){let t=0;for(let e=0;e<i.length;e++){const[n,o]=i[e],[s,r]=i[(e+1)%i.length];t+=n*r-s*o}return Math.abs(t)*.5}function Qr(i,t,e){let n=!1;for(let o=0,s=e.length-1;o<e.length;s=o++){const[r,a]=e[o],[l,h]=e[s];a>t!=h>t&&i<(l-r)*(t-a)/(h-a||1e-12)+r&&(n=!n)}return n}function Bl(i,t,e,n,o,s){const r=o-e,a=s-n,l=r*r+a*a;if(l<1e-9)return Math.hypot(i-e,t-n);const h=Math.max(0,Math.min(1,((i-e)*r+(t-n)*a)/l));return Math.hypot(i-(e+h*r),t-(n+h*a))}function Ag(i){let t=-1,e=1,n=0;for(let g=0;g<i.length;g++){const[x,p]=i[g],[m,S]=i[(g+1)%i.length],y=m-x,M=S-p,C=Math.hypot(y,M);C>t&&(t=C,e=y/C,n=M/C)}const o=-n,s=e;let r=1/0,a=-1/0,l=1/0,h=-1/0;for(const[g,x]of i){const p=g*e+x*n,m=g*o+x*s;p<r&&(r=p),p>a&&(a=p),m<l&&(l=m),m>h&&(h=m)}const d=a-r,u=h-l,c=(r+a)*.5*e+(l+h)*.5*o,f=(r+a)*.5*n+(l+h)*.5*s;return u>d?{cx:c,cz:f,ux:o,uz:s,vx:-e,vz:-n,lenU:u,lenV:d,area:d*u}:{cx:c,cz:f,ux:e,uz:n,vx:o,vz:s,lenU:d,lenV:u,area:d*u}}function ta(i,t,e,n,o=3.5,s=!1){const[r,a]=i,[l,h]=t,d=Math.hypot(l-r,h-a),u=n-e,c=new nn,f=new Float32Array([r,e,a,r,n,a,l,n,h,r,e,a,l,n,h,l,e,h]),g=s?1:d/o,x=s?1:u/o,p=s?new Float32Array([1,0,1,1,0,1,1,0,0,1,0,0]):new Float32Array([0,0,0,x,g,x,0,0,g,x,g,0]);return c.setAttribute("position",new Ye(f,3)),c.setAttribute("uv",new Ye(p,2)),c.computeVertexNormals(),c}function Gl(i,t,e){let n="Norte";return Math.abs(i)>Math.abs(t)?n=i>0?"Este":"Oeste":n=t<0?"Norte":"Sur",`Cara ${n} · ${e.toFixed(1).replace(".",",")} m`}function Cg(i,t,e,n,o,s,r,a){const h=t.lenU*.5+.42,d=t.lenV*.5+.42,u=Math.min(3.4,Math.max(1.25,t.lenV*.5*n)),c=(lt,j,ft)=>[t.cx+lt*t.ux+j*t.vx,ft,t.cz+lt*t.uz+j*t.vz],f=c(-h,0,e+u),g=c(+h,0,e+u),x=c(-h,-d,e-.16),p=c(+h,-d,e-.16),m=c(-h,+d,e-.16),S=c(+h,+d,e-.16),y=Math.hypot(d,u+.16),M=h*2/3.2,C=y/2.6,T=new nn,A=new Float32Array([...x,...p,...g,...x,...g,...f,...S,...m,...f,...S,...f,...g]),R=new Float32Array([0,0,M,0,M,C,0,0,M,C,0,C,0,0,M,0,M,C,0,0,M,C,0,C]);T.setAttribute("position",new Ye(A,3)),T.setAttribute("uv",new Ye(R,2)),T.computeVertexNormals();const w=new z(T,o);w.material.side=hn,w.castShadow=!0,w.receiveShadow=!0,i.add(w);const _=new ee(.11,.11,h*2+.12,6);_.rotateZ(Math.PI/2);const b=new z(_,r.darkTimber);b.position.set(t.cx,e+u+.04,t.cz),b.rotation.y=Math.atan2(-t.uz,t.ux),i.add(b);const D=t.lenU*.5-.02,F=t.lenV*.5,U=c(-D,-F,e),k=c(-D,+F,e),W=c(-D,0,e+u),O=c(+D,+F,e),B=c(+D,-F,e),X=c(+D,0,e+u),et=new nn,ot=new Float32Array([...k,...U,...W,...B,...O,...X]),dt=new Float32Array([0,0,F*2/3.5,0,F/3.5,u/3.5,0,0,F*2/3.5,0,F/3.5,u/3.5]);et.setAttribute("position",new Ye(ot,3)),et.setAttribute("uv",new Ye(dt,2)),et.computeVertexNormals();const K=s.clone();K.side=hn;const V=new z(et,K);if(V.castShadow=!0,V.receiveShadow=!0,i.add(V),a){const lt=c(t.lenU*.22,t.lenV*.16,e+u*.65),j=new xe;j.position.set(lt[0],lt[1],lt[2]);const ft=new z(new ee(.42,.48,2.25,10),r.lintelStone);ft.position.y=.9,ft.castShadow=!0,j.add(ft);const Mt=new z(new _n(.62,.72,10),o);Mt.position.y=2.3,Mt.castShadow=!0,j.add(Mt);const Dt=new z(new Rn(.11,7,7),r.lintelStone);Dt.position.y=2.7,j.add(Dt),i.add(j)}}function Rg(i,t,e,n,o,s){const r=new xn;t.forEach(([f,g],x)=>{x===0?r.moveTo(f,-g):r.lineTo(f,-g)}),r.closePath();for(const f of e){const g=new sr;f.forEach(([x,p],m)=>{m===0?g.moveTo(x,-p):g.lineTo(x,-p)}),g.closePath(),r.holes.push(g)}const a=new Fn(r,{depth:.36,bevelEnabled:!0,bevelThickness:.14,bevelSize:.28,bevelSegments:2});a.rotateX(-Math.PI/2);const l=a.attributes.position,h=a.attributes.uv;for(let f=0;f<l.count;f++)h.setXY(f,l.getX(f)/3.4,l.getZ(f)/3.4);h.needsUpdate=!0;const d=new z(a,o);d.position.y=n-.04,d.castShadow=!0,d.receiveShadow=!0,i.add(d);const u=new Fn(r,{depth:.16,bevelEnabled:!0,bevelThickness:.02,bevelSize:.18,bevelSegments:1});u.rotateX(-Math.PI/2);const c=new z(u,s.darkTimber);c.position.y=n-.14,i.add(c)}function Pg(i,t,e,n,o,s,r,a,l,h){const[d,u]=t,[c,f]=e,g=c-d,x=f-u,p=Math.hypot(g,x);if(p<3.4)return;const m=x/p,S=-g/p,y=Math.atan2(m,S),M=(A,R,w=.05)=>{const _=d+g*A+m*w,b=u+x*A+S*w,D=new xe;return D.position.set(_,R,b),D.rotation.y=y,D};if(r){const A=M(.5,n,.04),R=h?1.85:1.15,w=h?2.75:2.15,_=R+.44,b=new z(new ve(_,w+.18,.24),a.lintelStone);b.position.set(0,(w+.18)*.5-.15,.04),A.add(b);const D=new z(new ee(_*.5,_*.5,.24,14,1,!1,0,Math.PI),a.lintelStone);D.rotation.z=Math.PI/2,D.rotation.x=Math.PI/2,D.position.set(0,w-.02,.04),A.add(D);const F=new z(new ve(R,w-.05,.08),a.oakDoor);F.position.set(0,(w-.05)*.5-.15,.15),A.add(F);const U=new z(new ee(R*.5,R*.5,.08,12,1,!1,0,Math.PI),a.oakDoor);U.rotation.z=Math.PI/2,U.rotation.x=Math.PI/2,U.position.set(0,w-.16,.15),A.add(U),i.add(A)}if(h||s<1)return;const C=Math.max(1,Math.min(4,Math.floor((p-1.4)/3.4))),T=Math.min(s,4);for(let A=1;A<T;A++){const R=n+A*2.85+.55;if(!(R+.85>o))for(let w=0;w<C;w++){const _=(w+1)/(C+1),b=M(_,R,.04),D=.82,F=1.18,U=new z(new ve(D+.24,.12,.24),a.lintelStone);U.position.set(0,-F*.5-.04,.08),b.add(U);const k=new z(new ve(D+.28,.16,.2),a.lintelStone);k.position.set(0,F*.5+.06,.05),b.add(k);const W=new z(new ve(D,F,.06),a.darkGlass);W.position.set(0,0,.03),b.add(W);const O=new z(new ve(.05,F,.09),a.darkTimber);O.position.set(0,0,.05),b.add(O);const B=new z(new ve(D,.05,.09),a.darkTimber);B.position.set(0,.12,.05),b.add(B);const X=.32,et=new z(new ve(X,F-.04,.05),l);et.position.set(-D*.5-X*.5-.02,0,.07),b.add(et);const ot=new z(new ve(X,F-.04,.05),l);if(ot.position.set(D*.5+X*.5+.02,0,.07),b.add(ot),r&&A===1&&w===Math.floor(C/2)){const dt=new z(new ve(1.7,.1,.65),a.lintelStone);dt.position.set(0,-F*.5-.08,.32),b.add(dt);const K=new z(new ve(1.7,.05,.05),a.iron);K.position.set(0,-F*.5+.78,.6),b.add(K);for(let j=-3;j<=3;j++){const ft=new z(new ve(.035,.86,.035),a.iron);ft.position.set(j*.25,-F*.5+.35,.6),b.add(ft)}const V=new z(new ve(.04,.05,.6),a.iron);V.position.set(-.83,-F*.5+.78,.32),b.add(V);const lt=V.clone();lt.position.x=.83,b.add(lt)}i.add(b)}}}function Ig(i,t,e,n){const r=t.cx-t.ux*(t.lenU*.42),a=t.cz-t.uz*(t.lenU*.42),l=new xe;l.position.set(r,e-2,a),l.rotation.y=Math.atan2(-t.uz,t.ux);const h=n.churchStone.map.clone(),d=n.churchStone.bumpMap.clone();h.repeat.set(1.3,4),d.repeat.set(1.3,4),h.needsUpdate=!0,d.needsUpdate=!0;const u=new yt({map:h,bumpMap:d,bumpScale:.09,roughness:.9}),c=new z(new ve(4.3,13.8+2,4.3),u);c.position.y=(13.8+2)*.5,c.castShadow=!0,c.receiveShadow=!0,l.add(c);const f=new z(new ve(4.3+.32,.28,4.3+.32),n.lintelStone);f.position.y=13.8-1.15,l.add(f);const g=13.8+.25;for(let y=0;y<4;y++){const M=new xe;M.rotation.y=y*Math.PI/2;for(const C of[-.82,.82]){const T=new z(new ve(.92,1.55,.14),n.belfryDark);T.position.set(C,g,4.3*.5+.02),M.add(T);const A=new z(new ee(.46,.46,.14,10,1,!1,0,Math.PI),n.belfryDark);A.rotation.z=Math.PI/2,A.rotation.x=Math.PI/2,A.position.set(C,g+.77,4.3*.5+.02),M.add(A)}l.add(M)}const x=ii(n.roofs[0],2,2),p=new z(new _n(4.3*.79,4.4,4),x);p.rotation.y=Math.PI/4,p.position.y=13.8+2+2.2-.12,p.castShadow=!0,l.add(p);const m=new z(new ve(.11,1.65,.11),n.iron);m.position.y=13.8+2+4.4+.45,l.add(m);const S=new z(new ve(.95,.11,.11),n.iron);S.position.y=13.8+2+4.4+.8,l.add(S),i.add(l)}function Lg(i,t,e,n){const o=new xe;o.name="village_buildings",i.add(o);const s=new Map,r=[],a=[],l=[],h=[];for(const d of t.buildings){const u=new xe;u.name=`building_${d.id}`,u.userData={buildingId:d.id};let c=null,f=new Map,g=-1/0,x=null,p=null;if(bg(d)){const T=Tg(u,d,e,n,r,a);f=T.walls,c=T.mainFacade,g=T.buildingMaxY,x=T.customStyleLabel,p=T.customFocus||null,T.lanternRef&&h.push(T.lanternRef),T.lanternRefs&&h.push(...T.lanternRefs),T.walkSurfaces&&l.push(...T.walkSurfaces)}else{const T=d.isChurch?n.churchStone:n.stones[d.stoneVariant%n.stones.length],A=n.roofs[d.roofVariant%n.roofs.length],R=n.shutterColors[d.stoneVariant%n.shutterColors.length],w=[...d.parts].sort((_,b)=>{if(d.isChurch)return b.area-_.area;const D=_.floors*100+_.area;return b.floors*100+b.area-D})[0];for(const _ of d.parts){const b=_.exterior;if(!b||b.length<3)continue;const D=b.map(([ot,dt])=>e(ot,dt)),F=Math.min(...D),U=Math.max(...D),k=D.reduce((ot,dt)=>ot+dt,0)/D.length,W=F-3.6;let O,B=!0;if(d.isChurch)O=k+6.8;else if(_.floors===0)O=U+1.35,B=!1;else if(d.condition==="declined")O=k+Math.max(2.1,_.floors*2.05),B=!1;else{const ot=d.use==="2_agriculture"||d.use==="3_industrial"?2.65:2.95;O=U+.4+_.floors*ot}O>g&&(g=O),a.push({buildingId:d.id,exterior:b,holes:_.holes||[],minX:Math.min(...b.map(ot=>ot[0])),maxX:Math.max(...b.map(ot=>ot[0])),minZ:Math.min(...b.map(ot=>ot[1])),maxZ:Math.max(...b.map(ot=>ot[1]))});let X=-1;if(_===w&&_.floors>=1&&d.condition!=="declined"){if(d.entrance){let ot=1/0;for(let dt=0;dt<b.length;dt++){const K=b[dt],V=b[(dt+1)%b.length];if(Math.hypot(V[0]-K[0],V[1]-K[1])<2.2)continue;const j=Bl(d.entrance[0],d.entrance[1],K[0],K[1],V[0],V[1]);j<ot&&(ot=j,X=dt)}}if(X===-1){let ot=-1;for(let dt=0;dt<b.length;dt++){const K=b[dt],V=b[(dt+1)%b.length],lt=Math.hypot(V[0]-K[0],V[1]-K[1]);lt>ot&&(ot=lt,X=dt)}}}const et=new yt({map:T.map,bumpMap:T.bumpMap,bumpScale:.08,roughness:.92,metalness:.02});for(let ot=0;ot<b.length;ot++){const dt=b[ot],K=b[(ot+1)%b.length],V=Math.hypot(K[0]-dt[0],K[1]-dt[1]);if(V<.05)continue;const lt=ot===X,j=`${_.id}_e${ot}`,ft=(K[1]-dt[1])/V,Mt=-(K[0]-dt[0])/V,Dt=(dt[0]+K[0])*.5,Ct=(dt[1]+K[1])*.5,It=e(Dt,Ct),xt=ta(dt,K,W,O,3.5,!1),q=new z(xt,et);q.castShadow=!0,q.receiveShadow=!0,q.userData={buildingId:d.id,wallKey:j,isMainFacade:lt},u.add(q),r.push(q);const L=ta(dt,K,It-.15,O,3.5,!0),ht=new z(L,new yt({visible:!1}));ht.position.set(ft*.035,0,Mt*.035),ht.visible=!1,ht.userData={buildingId:d.id,wallKey:j,isPhotoOverlay:!0},u.add(ht);const ut=new xe;if(ut.userData={buildingId:d.id,wallKey:j,isFacadeDetail:!0,isMainDetail:lt},_.floors>=1&&d.condition!=="declined"&&V>=3.4){const Rt=(e(dt[0],dt[1])+e(K[0],K[1]))*.5;Pg(ut,dt,K,Rt,O,_.floors,lt,n,R,d.isChurch)}u.add(ut);const Tt={wallKey:j,label:lt?`Fachada principal · ${Gl(ft,Mt,V)}`:Gl(ft,Mt,V),mesh:q,overlayMesh:ht,decGroup:ut,width:V,height:O-(It-.15),midX:Dt,midZ:Ct,midGroundY:It,nx:ft,nz:Mt,hasPhoto:!1,photoDataUrl:null};f.set(j,Tt),lt&&(c=Tt)}for(const ot of _.holes||[])for(let dt=0;dt<ot.length;dt++){const K=ot[dt],V=ot[(dt+1)%ot.length];if(Math.hypot(V[0]-K[0],V[1]-K[1])<.05)continue;const lt=ta(K,V,W,O,3.5,!1),j=new z(lt,et);j.castShadow=!0,j.receiveShadow=!0,j.userData={buildingId:d.id},u.add(j),r.push(j)}if(B){const ot=Ag(b),dt=Eg(b),K=ot.area>0?dt/ot.area:0,V=ii(A,1,1);if((!_.holes||_.holes.length===0)&&K>.72){const lt=d.isChurch?.62:.44,j=!d.isChurch&&_===w&&d.use==="1_residential";Cg(u,ot,O,lt,V,et,n,j)}else Rg(u,b,_.holes||[],O,V,n);d.isChurch&&_===w&&Ig(u,ot,k,n)}else{const ot=new xn;b.forEach(([V,lt],j)=>{j===0?ot.moveTo(V,-lt):ot.lineTo(V,-lt)}),ot.closePath();const dt=new Qn(ot);dt.rotateX(-Math.PI/2);const K=new z(dt,n.lintelStone);K.position.y=O+.02,K.receiveShadow=!0,u.add(K)}}}const m=new Wi().setFromObject(u),S=new Z,y=new Z;m.getSize(S),m.getCenter(y);const M=new gu(new ve(S.x+.65,S.y+.65,S.z+.65)),C=new nu(M,n.highlightLineMat);C.position.copy(y),C.visible=!1,i.add(C),o.add(u),s.set(d.id,{data:d,group:u,highlightMesh:C,walls:f,mainFacade:c,customStyleLabel:x,customFocus:p,centerX:y.x,centerZ:y.z,topY:g})}return{buildingsGroup:o,buildingsMap:s,clickableMeshes:r,collisionPolys:a,getSurfaceElevation(d,u,c=null){const f=e(d,u);if(c===null||l.length===0)return f;let g=f;for(const x of l){if(d<x.minX||d>x.maxX||u<x.minZ||u>x.maxZ||!Qr(d,u,x.ring))continue;const p=x.heightAt(d,u);p<=c+.78&&p>g&&(g=p)}return g},setLanternGlow(d){for(const u of h)u.glassMat.emissiveIntensity=.18+d*2.4,u.light.intensity=d*12},isBlocked(d,u,c=.65){for(const f of a)if(!(d<f.minX-c||d>f.maxX+c||u<f.minZ-c||u>f.maxZ+c)){if(Qr(d,u,f.exterior)){let g=!1;for(const x of f.holes)if(Qr(d,u,x)){g=!0;break}if(!g)return!0}for(let g=0;g<f.exterior.length;g++){const x=f.exterior[g],p=f.exterior[(g+1)%f.exterior.length];if(Bl(d,u,x[0],x[1],p[0],p[1])<c)return!0}}return!1}}}function Hl(i){let t=0;for(const r of i){const a=r.index?r.toNonIndexed():r;t+=a.attributes.position.count}const e=new Float32Array(t*3),n=new Float32Array(t*3);let o=0;for(const r of i){const a=r.index?r.toNonIndexed():r;a.attributes.normal||a.computeVertexNormals();const l=a.attributes.position.array,h=a.attributes.normal.array;e.set(l,o),n.set(h,o),o+=l.length}const s=new nn;return s.setAttribute("position",new Ye(e,3)),s.setAttribute("normal",new Ye(n,3)),s}function Dg(i,t,e,n){const o=new xe;o.name="vegetation_and_props",i.add(o);const s=(t.trees||[]).filter(p=>Math.hypot(p.x-71.5,p.z-3.5)>=10.5),r=s.filter(p=>p.t===0),a=s.filter(p=>p.t!==0);if(r.length>0){const p=new ee(.16,.34,4.2,6);p.translate(0,2.1,0);const m=new yt({color:6045228,roughness:.95}),S=new _n(2.3,3.6,7);S.translate(0,4.2,0);const y=new _n(1.85,3.3,7);y.translate(0,6.2,0);const M=new _n(1.25,2.8,7);M.translate(0,8,0);const C=Hl([S,y,M]),T=new yt({color:3099442,roughness:.9,flatShading:!0}),A=new Ro(p,m,r.length),R=new Ro(C,T,r.length);A.castShadow=!1,R.castShadow=!0,R.receiveShadow=!0;const w=new En,_=new je;r.forEach((b,D)=>{const F=e(b.x,b.z)-.35;w.position.set(b.x,F,b.z),w.rotation.set(0,b.r||0,0),w.scale.set(b.s*.95,b.s*1.12,b.s*.95),w.updateMatrix(),A.setMatrixAt(D,w.matrix),R.setMatrixAt(D,w.matrix);const U=.85+D*37%100/300;_.setRGB(.18*U,.3*U,.19*U),R.setColorAt(D,_)}),A.instanceMatrix.needsUpdate=!0,R.instanceMatrix.needsUpdate=!0,R.instanceColor&&(R.instanceColor.needsUpdate=!0),o.add(A),o.add(R)}if(a.length>0){const p=new ee(.18,.32,3,6);p.translate(0,1.5,0);const m=new yt({color:5193262,roughness:.96}),S=new Hi(2.2,0);S.translate(0,4.2,0);const y=new Hi(1.55,0);y.translate(1.1,3.8,.4);const M=new Hi(1.45,0);M.translate(-1,3.7,-.5);const C=Hl([S,y,M]),T=new yt({color:16777215,roughness:.92,flatShading:!0}),A=new Ro(p,m,a.length),R=new Ro(C,T,a.length);R.castShadow=!0,R.receiveShadow=!0;const w=new En,_=new je;a.forEach((b,D)=>{const F=e(b.x,b.z)-.35;w.position.set(b.x,F,b.z),w.rotation.set(0,b.r||0,0),w.scale.set(b.s*.92,b.s*.88,b.s*.92),w.updateMatrix(),A.setMatrixAt(D,w.matrix),R.setMatrixAt(D,w.matrix);const U=D*53%100/100;_.setRGB(.27+U*.14,.38+U*.1,.18+U*.04),R.setColorAt(D,_)}),A.instanceMatrix.needsUpdate=!0,R.instanceMatrix.needsUpdate=!0,R.instanceColor&&(R.instanceColor.needsUpdate=!0),o.add(A),o.add(R)}const l=new yt({color:2369064,roughness:.55,metalness:.7}),h=new yt({color:16770224,emissive:16757575,emissiveIntensity:.15,roughness:.3}),d=[],u=[[-25,22],[-12,12],[2,2],[12,-14],[20,-34],[18,-56],[8,-76],[-16,40]],c=[];for(const[p,m]of u){let S=p,y=m;if(n(S,y,1.3)){let _=!1;for(let b=2;b<=12&&!_;b+=2)for(let D=0;D<8;D++){const F=D/8*Math.PI*2,U=p+Math.cos(F)*b,k=m+Math.sin(F)*b;if(!n(U,k,1.3)){S=U,y=k,_=!0;break}}if(!_)continue}const M=e(S,y),C=new xe;C.position.set(S,M,y);const T=new z(new ee(.055,.085,3.6,8),l);T.position.y=1.8,T.castShadow=!0,C.add(T);const A=new z(new ve(.55,.06,.06),l);A.position.set(.25,3.55,0),C.add(A);const R=new z(new _n(.24,.18,4),l);R.rotation.y=Math.PI/4,R.position.set(.48,3.5,0),C.add(R);const w=new z(new ve(.22,.28,.22),h);if(w.position.set(.48,3.28,0),C.add(w),c.length<4){const _=new mi(16758880,0,22,1.6);_.position.set(.48,3.25,0),C.add(_),d.push(_)}o.add(C),c.push([S,y])}const f=t.spawn,g=[[3,-4.5],[-3.2,-4],[3.8,3],[-3.8,3]];let x=null;for(const[p,m]of g){const S=f.x+p,y=f.z+m;if(!n(S,y,1.2)){x=[S,y];break}}if(x){const[p,m]=x,S=e(p,m),y=new xe;y.position.set(p,S,m),y.rotation.y=f.yaw+Math.PI*.12;const M=new yt({color:4928804,roughness:.9}),C=new z(new ee(.06,.075,2,8),M);C.position.y=1,C.castShadow=!0,y.add(C);const T=document.createElement("canvas");T.width=512,T.height=192;const A=T.getContext("2d");A.fillStyle="#3d2c1e",A.fillRect(0,0,T.width,T.height),A.strokeStyle="#c8a97a",A.lineWidth=8,A.strokeRect(12,12,T.width-24,T.height-24),A.fillStyle="#f5ebd6",A.font="bold 46px Georgia, serif",A.textAlign="center",A.fillText("LIGÜERRE DE ARA",256,88),A.fillStyle="#d9b578",A.font="600 26px system-ui, sans-serif",A.fillText("FISCAL · SOBRARBE · 723 m",256,138);const R=new de(T);R.colorSpace=en;const w=new yt({map:R,roughness:.78}),_=new z(new ve(1.55,.58,.08),M);_.position.y=1.75,_.castShadow=!0,y.add(_);const b=new z(new Un(1.5,.54),w);b.position.set(0,1.75,.045),y.add(b);const D=new z(new Un(1.5,.54),w);D.position.set(0,1.75,-.045),D.rotation.y=Math.PI,y.add(D),o.add(y)}return{setLanternGlow(p){h.emissiveIntensity=.15+p*2.2;for(const m of d)m.intensity=p*14}}}const Co=1.68,ea=1.5,na=4.4,kl=2.2,Ug=9.5,ia=-.2,Vl=.42,Wl=18,Xl=.65,Fg=.85,Ng=6.95,Yl=21,Og=.12;function zg(i,t,e,n,o,s,r={}){const a=r.character||null,l=r.onModeChange||null,h=o.x,d=o.z,u=e(h,d),c={mode:"third",lastWalkMode:"third",pos:new Z(h,u+Co,d),currentGroundY:u,groundPos:{x:h,z:d},footY:u,velY:0,isGrounded:!0,jumpOffset:0,jumpBuffer:0,landImpact:0,yaw:o.yaw||0,charYaw:o.yaw||0,pitch:ia,cameraDist:na,currentCamDist:na,camPos:new Z,bobPhase:0,pointerLocked:!1,dragging:!1,dragMoved:0,lastX:0,lastY:0,keys:new Set,transition:null};i.rotation.order="YXZ";const f=new Z(0,1,0),g={pos:new Z,safeDist:na};function x(K,V=c.mode){return V==="third"?Math.max(-1.15,Math.min(.55,K)):Math.max(-1.42,Math.min(1.42,K))}function p(K){return K==="walk"?c.lastWalkMode||"third":K==="third"||K==="first"||K==="drone"?K:c.lastWalkMode||"third"}function m(K,V){let lt=(V-K+Math.PI)%(Math.PI*2)-Math.PI;return lt<-Math.PI&&(lt+=Math.PI*2),lt}function S(K,V,lt,j=null){const Mt=e(K-.35,V,j),Dt=e(K+.35,V,j),Ct=e(K,V-.35,j),It=e(K,V+.35,j);return lt.set(Mt-Dt,2*.35,Ct-It).normalize()}function y(K,V){const lt=Math.cos(V);return{x:-Math.sin(K)*lt,y:Math.sin(V),z:-Math.cos(K)*lt}}function M(K,V,lt,j,ft,Mt){const Dt=y(j,ft);let Ct=0;for(let It=1;It<=Wl;It++){const xt=.08+.92*It/Wl,q=Mt*xt,L=K-Dt.x*q,ht=V-Dt.y*q,ut=lt-Dt.z*q;if(n(L,ut,Vl)||ht<e(L,ut,null)+Vl)return Math.max(Xl,Ct||Xl);Ct=q}return Mt}function C(K,V,lt,j,ft,Mt,Dt=null){const It=e(K,V,Dt)+ea,xt=M(K,It,V,lt,j,ft),q=y(lt,j),L=K-q.x*xt,ht=V-q.z*xt,ut=Math.max(It-q.y*xt,e(L,ht,null)+.35);return Mt.pos.set(L,ut,ht),Mt.safeDist=xt,Mt}function T(K,V,lt=.85){let j=Math.max(-460,Math.min(460,K)),ft=Math.max(-460,Math.min(460,V));if(!n(j,ft,lt))return{x:j,z:ft};for(let Mt=2;Mt<=24;Mt+=2)for(let Dt=0;Dt<12;Dt++){const Ct=Dt/12*Math.PI*2,It=Math.max(-460,Math.min(460,j+Math.cos(Ct)*Mt)),xt=Math.max(-460,Math.min(460,ft+Math.sin(Ct)*Mt));if(!n(It,xt,lt))return{x:It,z:xt}}return{x:o.x,z:o.z}}function A(){const K=document.getElementById("crosshair");K&&K.classList.toggle("hidden",!(c.pointerLocked&&c.mode==="first"))}function R(K){c.footY=K,c.velY=0,c.isGrounded=!0,c.jumpOffset=0,c.jumpBuffer=0,c.landImpact=0}function w(){(c.mode==="third"||c.mode==="first")&&(c.jumpBuffer=Og)}function _(K,V,lt){if(!a)return;const j=c.mode==="drone",ft=j?c.groundPos.x:c.pos.x,Mt=j?c.groundPos.z:c.pos.z,Dt=j?null:c.currentGroundY,Ct=j?e(ft,Mt,null):c.currentGroundY;S(ft,Mt,f,Dt),a.setPose(ft,Ct,Mt,c.charYaw,f),a.update(K,{speed:V,maxWalkSpeed:5.6,isSprinting:lt,jumpOffset:j?0:c.jumpOffset,jumpVel:j?0:c.velY,isGrounded:j?!0:c.isGrounded,landImpact:j?0:c.landImpact});const It=c.mode==="first"||c.mode==="third"&&c.currentCamDist<Fg;a.setVisible(!It)}function b(K){const V=p(K);if(c.mode===V)return;const lt=c.mode;if(c.mode=V,(V==="third"||V==="first")&&(c.lastWalkMode=V),c.transition=null,A(),V==="drone"){const j=lt==="drone"?c.groundPos.x:c.pos.x,ft=lt==="drone"?c.groundPos.z:c.pos.z;c.groundPos.x=j,c.groundPos.z=ft,R(e(j,ft,null));const Mt=new Z(j-45,Math.max(e(j,ft,null)+58,75),ft+65),Dt=0,Ct=-10,It=Dt-Mt.x,xt=Ct-Mt.z,q=Math.atan2(-It,-xt),L=Math.hypot(It,xt),ht=e(Dt,Ct,null)-Mt.y,ut=x(Math.atan2(ht,L),"drone");c.transition={kind:"drone",fromPos:i.position.clone(),toPos:Mt,fromYaw:c.yaw,toYaw:q,fromPitch:c.pitch,toPitch:ut,t:0,dur:.9};return}if(lt==="drone"){const j=Math.max(-440,Math.min(440,c.pos.x)),ft=Math.max(-440,Math.min(440,c.pos.z)),Mt=T(j,ft,.9),Dt=e(Mt.x,Mt.z,null);c.currentGroundY=Dt;const Ct=V==="third"?ia:-.02;c.groundPos.x=Mt.x,c.groundPos.z=Mt.z,R(Dt),c.charYaw=c.yaw;const It=new Z(Mt.x,Dt+Co,Mt.z),xt=V==="third"?C(Mt.x,Mt.z,c.yaw,Ct,c.cameraDist,g,Dt).pos.clone():It.clone();c.pos.copy(It),c.currentCamDist=V==="third"?g.safeDist:0,c.transition={kind:"cam-to-ground",fromPos:i.position.clone(),toPos:xt,fromYaw:c.yaw,toYaw:c.yaw,fromPitch:c.pitch,toPitch:Ct,t:0,dur:.75};return}if(V==="third"){c.charYaw=c.yaw;const j=c.pitch>-.08&&c.pitch<.14?ia:x(c.pitch,"third");Math.abs(j-c.pitch)>.01&&(c.transition={kind:"pitch",fromPitch:c.pitch,toPitch:j,t:0,dur:.3})}else{const j=Math.max(-.5,x(c.pitch,"first"));Math.abs(j-c.pitch)>.01&&(c.transition={kind:"pitch",fromPitch:c.pitch,toPitch:j,t:0,dur:.25})}}function D(K,V,lt=null,j=null,ft=!1){const Mt=c.mode;ft&&c.mode==="drone"&&(c.mode=c.lastWalkMode||"third",A(),l&&l(c.mode,!1));const Dt=Math.max(-460,Math.min(460,K)),Ct=Math.max(-460,Math.min(460,V)),It=c.mode==="drone"?{x:Dt,z:Ct}:T(Dt,Ct,.85),xt=e(It.x,It.z,null);c.mode!=="drone"&&(c.currentGroundY=xt);const q=lt!==null?lt:c.yaw;let L=c.pitch;if(j!==null&&(L=c.mode==="third"?Math.max(-.65,Math.min(.25,j-.14)):j),L=x(L,c.mode),c.mode==="drone"){const Tt=Math.max(xt+28,c.pos.y);c.transition={kind:"drone",fromPos:i.position.clone(),toPos:new Z(It.x,Tt,It.z),fromYaw:c.yaw,toYaw:q,fromPitch:c.pitch,toPitch:L,t:0,dur:.6};return}c.groundPos.x=It.x,c.groundPos.z=It.z,R(xt);const ht=c.charYaw;lt!==null&&Mt==="drone"&&(c.charYaw=q);const ut=new Z(It.x,xt+Co,It.z);if(Mt==="drone"){const Tt=c.mode==="third"?C(It.x,It.z,q,L,c.cameraDist,g,xt).pos.clone():ut.clone();c.pos.copy(ut),c.currentCamDist=c.mode==="third"?g.safeDist:0,c.transition={kind:"cam-to-ground",fromPos:i.position.clone(),toPos:Tt,fromYaw:c.yaw,toYaw:q,fromPitch:c.pitch,toPitch:L,t:0,dur:.65};return}c.transition={kind:"player",fromPos:c.pos.clone(),toPos:ut,fromYaw:c.yaw,toYaw:q,fromCharYaw:ht,toCharYaw:q,fromPitch:c.pitch,toPitch:L,t:0,dur:.6}}function F(){if(t.requestPointerLock)try{t.requestPointerLock()}catch{}}const U=K=>{if(K.target&&(K.target.tagName==="INPUT"||K.target.tagName==="TEXTAREA"))return;if(K.code==="Space"){K.preventDefault(),K.target&&K.target.tagName==="BUTTON"&&K.target.blur(),K.repeat||w(),c.keys.add(K.code);return}if((K.code==="KeyV"||!K.ctrlKey&&!K.metaKey&&!K.altKey&&K.key&&K.key.toLowerCase()==="v")&&!K.repeat){c.mode==="drone"?b("third"):b(c.mode==="third"?"first":"third"),l&&l(c.mode,!0);return}["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(K.code)&&K.preventDefault(),c.keys.add(K.code)},k=K=>c.keys.delete(K.code);window.addEventListener("keydown",U),window.addEventListener("keyup",k),window.addEventListener("blur",()=>{c.keys.clear(),c.jumpBuffer=0});const W=()=>{c.pointerLocked=document.pointerLockElement===t,document.body.classList.toggle("pointer-locked",c.pointerLocked),A()};document.addEventListener("pointerlockchange",W);const O=K=>{K.button!==0&&K.pointerType==="mouse"||(c.dragging=!0,c.dragMoved=0,c.lastX=K.clientX,c.lastY=K.clientY)},B=K=>{if(c.pointerLocked){c.yaw-=K.movementX*.0024,c.pitch=x(c.pitch-K.movementY*.0024),c.transition=null;return}if(!c.dragging)return;const V=K.clientX-c.lastX,lt=K.clientY-c.lastY;c.lastX=K.clientX,c.lastY=K.clientY,c.dragMoved+=Math.hypot(V,lt),c.dragMoved>3&&(c.yaw-=V*.0042,c.pitch=x(c.pitch-lt*.0042),c.transition=null)},X=K=>{const V=c.dragging&&c.dragMoved<6;c.dragging=!1,V&&s&&s(K.clientX,K.clientY)};t.addEventListener("pointerdown",O),window.addEventListener("pointermove",B),window.addEventListener("pointerup",X),t.addEventListener("dblclick",()=>F());const et=K=>{if(c.mode==="third"){K.preventDefault(),c.cameraDist=Math.max(kl,Math.min(Ug,c.cameraDist+Math.sign(K.deltaY)*.55));return}if(c.mode!=="drone")return;K.preventDefault();const V=new Z(-Math.sin(c.yaw),0,-Math.cos(c.yaw)),lt=-Math.sign(K.deltaY)*10;c.pos.addScaledVector(V,lt*.6),c.pos.y=Math.max(e(c.pos.x,c.pos.z,null)+4,Math.min(900,c.pos.y+Math.sign(K.deltaY)*4))};t.addEventListener("wheel",et,{passive:!1});function ot(K){const V=Math.max(0,Math.min(.05,K)),lt=c.pos.x,j=c.pos.z;let ft=null;if(c.transition){c.transition.t+=V;const Rt=Math.min(1,c.transition.t/c.transition.dur),Gt=1-Math.pow(1-Rt,3);c.transition.kind==="pitch"?c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*Gt:c.transition.kind==="cam-to-ground"?(ft=c.camPos.lerpVectors(c.transition.fromPos,c.transition.toPos,Gt),c.yaw=c.transition.fromYaw+m(c.transition.fromYaw,c.transition.toYaw)*Gt,c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*Gt):(c.pos.lerpVectors(c.transition.fromPos,c.transition.toPos,Gt),c.yaw=c.transition.fromYaw+m(c.transition.fromYaw,c.transition.toYaw)*Gt,c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*Gt,c.transition.kind==="player"&&c.transition.fromCharYaw!==void 0&&(c.charYaw=c.transition.fromCharYaw+m(c.transition.fromCharYaw,c.transition.toCharYaw)*Gt)),Rt>=1&&(c.transition=null)}const Mt=(c.keys.has("KeyW")||c.keys.has("ArrowUp")?1:0)-(c.keys.has("KeyS")||c.keys.has("ArrowDown")?1:0),Dt=(c.keys.has("KeyD")||c.keys.has("ArrowRight")?1:0)-(c.keys.has("KeyA")||c.keys.has("ArrowLeft")?1:0),Ct=c.keys.has("ShiftLeft")||c.keys.has("ShiftRight"),It=-Math.sin(c.yaw),xt=-Math.cos(c.yaw),q=Math.cos(c.yaw),L=-Math.sin(c.yaw),ht=c.mode==="third"||c.mode==="first",ut=Mt!==0||Dt!==0;if(ut){c.transition=null,ft=null;const Rt=Math.hypot(Mt,Dt)||1,Gt=(It*Mt+q*Dt)/Rt,Bt=(xt*Mt+L*Dt)/Rt,N=ht?Ct?12.5:5.6:Ct?95:38,P=Gt*N*V,it=Bt*N*V;if(ht){const gt=Math.max(-465,Math.min(465,c.pos.x+P)),bt=Math.max(-465,Math.min(465,c.pos.z+it));if(n(gt,bt,.7)?n(gt,c.pos.z,.7)?n(c.pos.x,bt,.7)||(c.pos.z=bt):c.pos.x=gt:(c.pos.x=gt,c.pos.z=bt),c.groundPos.x=c.pos.x,c.groundPos.z=c.pos.z,c.isGrounded&&(c.bobPhase+=V*(Ct?12:7.5)),c.mode==="third"){const mt=Math.atan2(-Gt,-Bt),Jt=1-Math.exp(-12*V);c.charYaw+=m(c.charYaw,mt)*Jt}else c.charYaw=c.yaw}else c.pos.x=Math.max(-3200,Math.min(3200,c.pos.x+P)),c.pos.z=Math.max(-3200,Math.min(3200,c.pos.z+it))}let Tt=0;if(ht){const Rt=Math.max(c.currentGroundY,c.footY),Gt=e(c.pos.x,c.pos.z,Rt);if(c.currentGroundY=Gt,c.landImpact=Math.max(0,c.landImpact-V*5.2),c.transition&&c.transition.kind!=="pitch"&&(c.jumpBuffer>0?(c.transition=null,ft=null):R(Gt)),(!c.transition||c.transition.kind==="pitch")&&(c.isGrounded&&(c.footY=Gt,c.velY=0,c.jumpBuffer>0&&(c.isGrounded=!1,c.velY=Ng,c.jumpBuffer=0,c.landImpact=0)),!c.isGrounded&&(c.footY+=c.velY*V-.5*Yl*V*V,c.velY-=Yl*V,c.footY<Gt&&c.velY>0&&(c.footY=Gt),c.footY<=Gt&&c.velY<=0))){const P=-c.velY;c.footY=Gt,c.velY=0,c.isGrounded=!0,c.landImpact=Math.min(1,Math.max(.32,P/9.5))}c.jumpBuffer=Math.max(0,c.jumpBuffer-V),c.jumpOffset=Math.max(0,c.footY-Gt);const Bt=c.mode==="first"&&ut&&c.isGrounded?Math.sin(c.bobPhase)*.045:0,N=c.mode==="first"?-c.landImpact*.075:0;if(c.pos.y=c.footY+Co+Bt+N,(!c.transition||c.transition.kind==="pitch")&&(Tt=Math.hypot(c.pos.x-lt,c.pos.z-j)/Math.max(V,1e-4)),ft)i.position.copy(ft);else if(c.mode==="third"){const P=Gt+c.jumpOffset*.75+ea,it=M(c.pos.x,P,c.pos.z,c.yaw,c.pitch,c.cameraDist),gt=it<c.currentCamDist?22:7;c.currentCamDist+=(it-c.currentCamDist)*(1-Math.exp(-gt*V)),Math.abs(it-c.currentCamDist)<.005&&(c.currentCamDist=it);const bt=y(c.yaw,c.pitch),mt=c.pos.x-bt.x*c.currentCamDist,Jt=c.pos.z-bt.z*c.currentCamDist,Nt=Math.max(P-bt.y*c.currentCamDist,e(mt,Jt,null)+.35);i.position.set(mt,Nt,Jt)}else if(c.currentCamDist>.02){c.currentCamDist+=(0-c.currentCamDist)*(1-Math.exp(-16*V)),c.currentCamDist<.02&&(c.currentCamDist=0);const P=Math.min(1,c.currentCamDist/Math.max(kl,.1)),it=c.footY+Co+(ea-Co)*P,gt=y(c.yaw,c.pitch),bt=c.pos.x-gt.x*c.currentCamDist,mt=c.pos.z-gt.z*c.currentCamDist,Jt=Math.max(it-gt.y*c.currentCamDist,e(bt,mt,null)+.35);i.position.set(bt,Jt,mt)}else c.currentCamDist=0,i.position.copy(c.pos)}else{const Rt=(c.keys.has("Space")||c.keys.has("KeyE")?1:0)-(c.keys.has("KeyQ")||c.keys.has("KeyC")?1:0);Rt!==0&&(c.transition=null,c.pos.y+=Rt*(Ct?75:32)*V);const Gt=e(c.pos.x,c.pos.z,null)+4;c.pos.y<Gt&&(c.pos.y=Gt),c.pos.y>1200&&(c.pos.y=1200),i.position.copy(c.pos)}i.rotation.y=c.yaw,i.rotation.x=c.pitch,_(V,Tt,Ct&&Tt>7)}const dt=C(c.pos.x,c.pos.z,c.yaw,c.pitch,c.cameraDist,g,c.currentGroundY);return c.currentCamDist=dt.safeDist,i.position.copy(dt.pos),i.rotation.y=c.yaw,i.rotation.x=c.pitch,_(0,0,!1),{state:c,update:ot,setMode:b,teleport:D,requestPointerLock:F,setVirtualKey(K,V){K==="Space"&&V&&!c.keys.has("Space")&&w(),V?c.keys.add(K):c.keys.delete(K)},getHeadingDegrees(){let K=-c.yaw*180/Math.PI;return K=(K%360+360)%360,Math.round(K)}}}const Bg=new Z(0,1,0);function yn(i,t,e){return i+(t-i)*e}function ji(i,t,e){return Math.max(t,Math.min(e,i))}function Gg(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,128*.08,128/2,128/2,128*.5);n.addColorStop(0,"rgba(18, 20, 22, 0.48)"),n.addColorStop(.55,"rgba(18, 20, 22, 0.22)"),n.addColorStop(1,"rgba(18, 20, 22, 0.0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const o=new de(t);return o.needsUpdate=!0,o}function qe(i){return i.castShadow=!0,i.receiveShadow=!0,i}function Hg(){const i=new xe;i.name="pyrenean_hiker";const t=new xe;t.position.set(0,.04,0);const e=new rc({map:Gg(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),n=new z(new hc(.46,20),e);n.rotation.x=-Math.PI/2,t.add(n),i.add(t);const o=new xe;o.name="hiker_body",i.add(o);const s=new yt({color:12868150,roughness:.82,metalness:.02}),r=new yt({color:2896952,roughness:.86,metalness:.04}),a=new yt({color:15261387,roughness:.9}),l=new yt({color:6055512,roughness:.88,metalness:.02}),h=new yt({color:4739396,roughness:.92}),d=new yt({color:3877406,roughness:.84}),u=new yt({color:13146962,roughness:.38,metalness:.65}),c=new yt({color:14659725,roughness:.72}),f=new yt({color:4665635,roughness:.9}),g=new yt({color:1972760,roughness:.35}),x=new yt({color:5135431,roughness:.86}),p=new yt({color:12748102,roughness:.8}),m=new yt({color:4613707,roughness:.86}),S=new yt({color:3691068,roughness:.88}),y=new yt({color:13736018,roughness:.78}),M=new yt({color:8886679,roughness:.9}),C=new yt({color:5145512,roughness:.35,metalness:.45}),T=new yt({color:6505003,roughness:.82}),A=new yt({color:10054983,roughness:.84}),R=new yt({color:2039067,roughness:.96}),w=.89,_=new xe;_.position.set(0,w,0),o.add(_);const b=qe(new z(new ee(.155,.165,.15,14),l));b.scale.set(1.16,1,.78),b.position.set(0,-.02,0),_.add(b);const D=qe(new z(new ee(.162,.162,.042,16),d));D.scale.set(1.18,1,.8),D.position.set(0,.035,0),_.add(D);const F=qe(new z(new ve(.056,.048,.022),u));F.position.set(0,.035,-.132),_.add(F);const U=new xe;U.position.set(0,.04,0),_.add(U);const k=qe(new z(new ee(.185,.155,.44,14),s));k.scale.set(1.18,1,.72),k.position.set(0,.22,0),U.add(k);const W=qe(new z(new ee(.162,.164,.055,14),s));W.scale.set(1.18,1,.74),W.position.set(0,.015,0),U.add(W);const O=qe(new z(new ee(.182,.19,.135,14),r));O.scale.set(1.19,1,.74),O.position.set(0,.375,0),U.add(O);const B=qe(new z(new io(.088,.3,6,12),r));B.rotation.z=Math.PI/2,B.scale.set(1,1,.92),B.position.set(0,.4,.004),U.add(B);const X=qe(new z(new ee(.098,.118,.08,14),r));X.position.set(0,.465,.005),U.add(X);const et=qe(new z(new ee(.082,.092,.045,14),a));et.position.set(0,.495,.002),U.add(et);const ot=new z(new ve(.016,.42,.014),r);ot.position.set(0,.22,-.125),ot.rotation.x=.048,U.add(ot);const dt=new z(new ve(.075,.014,.012),d);dt.position.set(.095,.295,-.13),U.add(dt);for(const G of[-1,1]){const st=qe(new z(new ve(.044,.36,.022),y));st.position.set(G*.112,.255,-.133),st.rotation.x=.045,U.add(st);const J=qe(new z(new ve(.046,.026,.22),y));J.position.set(G*.112,.456,.01),J.rotation.x=-.12,U.add(J);const rt=new z(new ve(.048,.024,.028),d);rt.position.set(G*.112,.155,-.131),U.add(rt)}const K=new z(new ve(.22,.02,.018),d);K.position.set(0,.31,-.143),U.add(K);const V=new xe;V.name="backpack",V.position.set(0,.255,.205),U.add(V);const lt=qe(new z(new ve(.3,.38,.175),m));V.add(lt);for(const G of[-1,1]){const st=qe(new z(new ee(.084,.084,.36,10),m));st.scale.set(.42,1,1),st.position.set(G*.138,0,0),V.add(st)}const j=qe(new z(new ee(.095,.095,.32,12),S));j.rotation.z=Math.PI/2,j.scale.set(.85,1,1.05),j.position.set(0,.185,.006),V.add(j);const ft=qe(new z(new ve(.22,.19,.055),S));ft.position.set(0,-.04,.102),V.add(ft);for(const G of[-1,1]){const st=qe(new z(new ve(.028,.29,.016),y));st.position.set(G*.082,.06,.13),V.add(st);const J=new z(new ve(.036,.028,.022),u);J.position.set(G*.082,-.02,.134),V.add(J);const rt=qe(new z(new ve(.028,.018,.13),y));rt.position.set(G*.082,.242,.045),rt.rotation.x=.22,V.add(rt)}const Mt=qe(new z(new ee(.056,.056,.34,12),M));Mt.rotation.z=Math.PI/2,Mt.position.set(0,-.225,.032),V.add(Mt);for(const G of[-1,1]){const st=qe(new z(new ee(.061,.061,.022,12),y));st.rotation.z=Math.PI/2,st.position.set(G*.085,-.225,.032),V.add(st)}const Dt=qe(new z(new ve(.045,.13,.115),r));Dt.position.set(.17,-.09,.005),V.add(Dt);const Ct=qe(new z(new ee(.036,.036,.135,12),C));Ct.position.set(.174,-.015,.005),V.add(Ct);const It=new z(new ee(.021,.024,.028,10),d);It.position.set(.174,.064,.005),V.add(It);const xt=new z(new ve(.085,.018,.018),d);xt.position.set(0,.258,-.03),V.add(xt);const q=new xe;q.position.set(0,.5,0),U.add(q);const L=qe(new z(new ee(.056,.064,.11,12),c));L.position.set(0,.04,0),q.add(L);const ht=qe(new z(new Rn(.125,16,14),c));ht.scale.set(.94,1.06,.98),ht.position.set(0,.16,-.005),q.add(ht);for(const G of[-1,1]){const st=qe(new z(new Rn(.026,8,8),c));st.scale.set(.6,1.1,.85),st.position.set(G*.114,.155,.005),q.add(st)}const ut=qe(new z(new Rn(.022,8,8),c));ut.scale.set(.85,1.05,1.2),ut.position.set(0,.152,-.122),q.add(ut);for(const G of[-1,1]){const st=new z(new Rn(.013,8,8),g);st.position.set(G*.042,.175,-.112),q.add(st);const J=new z(new ve(.032,.01,.012),f);J.position.set(G*.042,.201,-.112),J.rotation.z=G*-.08,q.add(J)}const Tt=new z(new ve(.038,.009,.01),new yt({color:10775638,roughness:.78}));Tt.position.set(0,.116,-.114),q.add(Tt);const Rt=qe(new z(new Rn(.125,14,12,0,Math.PI*2,0,Math.PI*.62),f));Rt.scale.set(.96,.96,.96),Rt.rotation.x=1.06,Rt.position.set(0,.154,.008),q.add(Rt);const Gt=qe(new z(new Rn(.138,16,12,0,Math.PI*2,0,Math.PI*.54),x));Gt.scale.set(.99,.92,1.06),Gt.position.set(0,.207,.004),Gt.rotation.x=.02,q.add(Gt);const Bt=qe(new z(new ee(.138,.139,.028,16),p));Bt.scale.set(.99,1,1.06),Bt.position.set(0,.209,.004),Bt.rotation.x=.02,q.add(Bt);const N=qe(new z(new ee(.122,.129,.016,14,1,!1,Math.PI*.58,Math.PI*.84),x));N.scale.set(1.02,1,1.48),N.position.set(0,.199,-.02),N.rotation.x=.08,q.add(N);const P=new z(new Rn(.016,8,6),p);P.position.set(0,.333,.006),q.add(P);function it(G){const st=new xe;st.position.set(G*.235,.4,0),U.add(st);const J=qe(new z(new Rn(.058,12,10),r));st.add(J);const rt=qe(new z(new io(.056,.21,6,10),s));rt.position.set(0,-.14,0),st.add(rt);const nt=new xe;nt.position.set(0,-.26,0),st.add(nt);const vt=qe(new z(new Rn(.054,12,10),s));nt.add(vt);const Pt=qe(new z(new io(.05,.18,6,10),s));Pt.position.set(0,-.095,0),nt.add(Pt);const ne=qe(new z(new ee(.05,.045,.036,10),r));ne.position.set(0,-.192,0),nt.add(ne);const Kt=qe(new z(new Rn(.045,10,8),c));return Kt.scale.set(.84,1.12,.94),Kt.position.set(0,-.24,-.004),nt.add(Kt),{shoulder:st,elbow:nt}}const gt=it(-1),bt=it(1);function mt(G){const st=new xe;st.position.set(G*.105,-.02,0),_.add(st);const J=qe(new z(new Rn(.074,12,10),l));st.add(J);const rt=qe(new z(new io(.074,.3,6,10),l));rt.position.set(0,-.21,0),st.add(rt);const nt=new xe;nt.position.set(0,-.41,0),st.add(nt);const vt=qe(new z(new Rn(.068,12,10),l));nt.add(vt);const Pt=qe(new z(new ve(.092,.08,.036),h));Pt.position.set(0,.012,-.056),nt.add(Pt);const ne=qe(new z(new io(.062,.28,6,10),l));ne.position.set(0,-.16,0),nt.add(ne);const Kt=qe(new z(new ee(.066,.068,.048,12),A));Kt.position.set(0,-.322,.002),nt.add(Kt);const jt=qe(new z(new ve(.116,.1,.145),T));jt.position.set(0,-.378,-.008),nt.add(jt);const _e=qe(new z(new Rn(.064,10,8),T));_e.scale.set(.92,.72,1.38),_e.position.set(0,-.398,-.092),nt.add(_e);const Qt=qe(new z(new ve(.126,.04,.248),R));return Qt.position.set(0,-.44,-.05),nt.add(Qt),{hip:st,knee:nt}}const Jt=mt(-1),Nt=mt(1);let $t=0,ae=0,Et=0,Wt=0,Xt=0;const se=new Wo,Vt=new Z(0,1,0);function pt(G,st,J,rt,nt){i.position.set(G,st,J),o.rotation.y=rt,nt?(Vt.copy(nt).normalize(),se.setFromUnitVectors(Bg,Vt),t.quaternion.copy(se)):t.quaternion.identity()}function Ot(G,{speed:st=0,maxWalkSpeed:J=5.6,isSprinting:rt=!1,jumpOffset:nt=0,jumpVel:vt=0,isGrounded:Pt=!0,landImpact:ne=0}={}){const Kt=Math.max(0,Math.min(.1,G)),jt=1-Math.exp(-10*Kt);$t+=(st-$t)*jt;const _e=rt||$t>J*1.15?1:0;ae+=(_e-ae)*(1-Math.exp(-8*Kt));const Qt=ji($t/1.2,0,1),he=Math.max(0,nt);o.position.y=he;const ge=ji(he/1.35,0,1);n.scale.setScalar(yn(1,.7,ge)),e.opacity=yn(1,.32,ge);const ie=Pt?14:18;Xt+=((Pt?0:1)-Xt)*(1-Math.exp(-ie*Kt)),Et+=$t*Kt*1.48*(1-Xt),Wt+=Kt;const re=ji(ne,0,1)*(1-Xt),Se=yn(.56,.92,ae)*Qt,Ce=yn(.58,1.05,ae)*Qt,Yt=Math.sin(Et)*Se+.42*re,be=Math.sin(Et+Math.PI)*Se+.42*re,Me=-(Math.max(0,Math.cos(Et))*Ce+.06*Qt)-.84*re,Re=-(Math.max(0,Math.cos(Et+Math.PI))*Ce+.06*Qt)-.84*re,We=yn(.44,.8,ae)*Qt,At=Math.sin(Et+Math.PI)*We,te=Math.sin(Et)*We,ce=-.075-.03*ae*Qt-.1*re,Te=.075+.03*ae*Qt+.1*re,ze=yn(.32,.68,ae),Ne=.14+(.14+Math.max(0,Math.sin(Et+Math.PI))*ze)*Qt,I=.14+(.14+Math.max(0,Math.sin(Et))*ze)*Qt,tt=(Math.abs(Math.cos(Et))*.032-.018)*Qt,ct=Math.sin(Wt*2.1)*.008*(1-Qt),Y=w+tt-.076*re,E=Math.cos(Et)*.032*Qt,H=-yn(.06,.16,ae)*Qt-.12*re,$=Math.sin(Et)*.09*Qt,Q=ji(vt/6.95,-1,1),at=ji((Q+.5)/1.5,0,1),St=ji($t/3,0,1),_t=Math.sin(Et)>=0?1:-1,wt=yn(.32,.62,at),Ut=wt+_t*.24*St,Lt=wt-_t*.24*St,kt=yn(-.48,-1.06,at),Ft=kt-(_t>0?.14:0)*St,Zt=kt-(_t<0?.14:0)*St,qt=yn(.45,.92,ji((Q+.6)/1.6,0,1)),fe=qt-_t*.24*St,oe=qt+_t*.24*St,Ee=.34+.14*Math.max(0,Q),Le=yn(.55,.88,at),Xe=w+.03*Math.max(0,Q),He=_t*.03*St,Ue=-.13-.08*St,we=_t*.08*St;Jt.hip.rotation.x=yn(Yt,Ut,Xt),Nt.hip.rotation.x=yn(be,Lt,Xt),Jt.knee.rotation.x=yn(Me,Ft,Xt),Nt.knee.rotation.x=yn(Re,Zt,Xt),gt.shoulder.rotation.x=yn(At,fe,Xt),bt.shoulder.rotation.x=yn(te,oe,Xt),gt.shoulder.rotation.z=yn(ce,-Ee,Xt),bt.shoulder.rotation.z=yn(Te,Ee,Xt),gt.elbow.rotation.x=yn(Ne,Le,Xt),bt.elbow.rotation.x=yn(I,Le,Xt),_.position.y=yn(Y,Xe,Xt),_.rotation.z=yn(E,He,Xt),U.position.y=.04+ct*(1-Xt),U.rotation.x=yn(H,Ue,Xt),U.rotation.y=yn($,we,Xt);const ke=Math.sin(Wt*.65)*.06*(1-Qt);q.rotation.x=-U.rotation.x*.72+Math.sin(Wt*1.1)*.015*(1-Qt)*(1-Xt),q.rotation.y=-U.rotation.y*.65+ke*(1-Xt)}function Ht(G){i.visible=G}return{group:i,setPose:pt,update:Ot,setVisible:Ht}}function kg(i,t,e){const n=i.getContext("2d"),o=t.minimapBbox,s=new Image;let r=!1;s.onload=()=>{r=!0},s.src="./data/ortho_minimap.jpg";function a(d,u){const c=(d-o.minX)/(o.maxX-o.minX),f=(u-o.minZ)/(o.maxZ-o.minZ);return[c*i.width,f*i.height]}function l(d,u){const c=i.getBoundingClientRect(),f=d/c.width,g=u/c.height;return[o.minX+f*(o.maxX-o.minX),o.minZ+g*(o.maxZ-o.minZ)]}i.addEventListener("click",d=>{const u=i.getBoundingClientRect(),[c,f]=l(d.clientX-u.left,d.clientY-u.top);e(c,f)});function h(d,u,c,f){const g=i.width,x=i.height;n.clearRect(0,0,g,x),r?(n.drawImage(s,0,0,g,x),n.fillStyle="rgba(12, 16, 18, 0.22)",n.fillRect(0,0,g,x)):(n.fillStyle="#252c28",n.fillRect(0,0,g,x));for(const A of t.buildings){const R=A.id===f;for(const w of A.parts)!w.exterior||w.exterior.length<3||(n.beginPath(),w.exterior.forEach(([_,b],D)=>{const[F,U]=a(_,b);D===0?n.moveTo(F,U):n.lineTo(F,U)}),n.closePath(),R?(n.fillStyle="rgba(217, 155, 82, 0.78)",n.strokeStyle="#ffffff",n.lineWidth=1.5):A.isChurch?(n.fillStyle="rgba(229, 173, 106, 0.65)",n.strokeStyle="rgba(255, 245, 224, 0.9)",n.lineWidth=1):(n.fillStyle="rgba(235, 226, 210, 0.42)",n.strokeStyle="rgba(20, 22, 24, 0.6)",n.lineWidth=.7),n.fill(),n.stroke())}const[p,m]=a(d,u),S=Math.max(8,Math.min(g-8,p)),y=Math.max(8,Math.min(x-8,m)),M=-Math.sin(c),C=-Math.cos(c),T=Math.atan2(C,M);n.save(),n.translate(S,y),n.rotate(T),n.beginPath(),n.moveTo(0,0),n.arc(0,0,22,-.45,.45),n.closePath(),n.fillStyle="rgba(217, 155, 82, 0.38)",n.fill(),n.restore(),n.beginPath(),n.arc(S,y,4.6,0,Math.PI*2),n.fillStyle="#d99b52",n.fill(),n.lineWidth=1.8,n.strokeStyle="#ffffff",n.stroke()}return{render:h}}const Vg=["N","NE","E","SE","S","SO","O","NO"];function Wg(i){const t=document.getElementById("loading-overlay"),e=document.getElementById("loading-status"),n=document.getElementById("loading-bar-fill"),o=document.getElementById("hud-header"),s=document.getElementById("hud-minimap-wrap"),r=document.getElementById("hud-toolbar"),a=document.getElementById("controls-hint"),l=document.getElementById("touch-controls"),h=document.getElementById("hud-alt"),d=document.getElementById("hud-compass"),u=document.getElementById("hud-deg"),c=document.getElementById("hud-zone"),f=document.getElementById("minimap-toggle-btn"),g=document.getElementById("poi-list"),x=document.getElementById("mode-third-btn"),p=document.getElementById("mode-first-btn"),m=document.getElementById("mode-drone-btn"),S=[...document.querySelectorAll(".time-btn")],y=document.getElementById("inspect-toggle-btn"),M=document.getElementById("immersive-btn"),C=document.getElementById("house-inspector"),T=document.getElementById("insp-close-btn"),A=document.getElementById("insp-id"),R=document.getElementById("insp-id-inline"),w=document.getElementById("insp-label"),_=document.getElementById("insp-ref"),b=document.getElementById("insp-use"),D=document.getElementById("insp-floors"),F=document.getElementById("insp-year"),U=document.getElementById("insp-wall"),k=document.getElementById("insp-style"),W=document.getElementById("insp-photo-input"),O=document.getElementById("insp-reset-photo-btn"),B=document.getElementById("insp-focus-btn"),X=document.getElementById("insp-photo-preview-wrap"),et=document.getElementById("insp-photo-preview"),ot=document.getElementById("toast");let dt=null,K=null,V=null;function lt(q,L=2800){ot.textContent=q,ot.classList.remove("hidden"),clearTimeout(dt),dt=setTimeout(()=>ot.classList.add("hidden"),L)}function j(q,L){n.style.width=`${q}%`,L&&(e.textContent=L)}function ft(q){g.innerHTML="";for(const L of q){const ht=document.createElement("button");ht.type="button",ht.className="poi-btn",ht.textContent=L.name,ht.addEventListener("click",()=>i.onTeleportPoi(L)),g.appendChild(ht)}o.classList.remove("hidden"),s.classList.remove("hidden"),r.classList.remove("hidden"),a.classList.remove("hidden"),("ontouchstart"in window||window.innerWidth<=720)&&l.classList.remove("hidden"),t.classList.add("fade-out"),setTimeout(()=>t.classList.add("hidden"),500)}function Mt(q,L,ht,ut){h.textContent=`${Math.round(q)} m`;const Tt=Math.round(L/45)%8;d.textContent=Vg[Tt],u.textContent=`${L}°`,c.textContent=ht==="drone"?"Vista aérea":ut}function Dt(q){x.classList.toggle("active",q==="third"),p.classList.toggle("active",q==="first"),m.classList.toggle("active",q==="drone")}function Ct(q){y.setAttribute("aria-pressed",q?"true":"false")}function It(q,L=null){const ht=L||q.mainFacade;K=q.data.id,V=ht?ht.wallKey:null;const ut=q.data;A.textContent=ut.id,R.textContent=ut.id,w.textContent=ut.label,_.textContent=ut.ref,b.textContent=ut.useLabel,D.textContent=ut.maxFloors===0?"Patio / muro":`${ut.maxFloors} ${ut.maxFloors===1?"planta":"plantas"}`,F.textContent=ut.year?`${ut.year}`:"—",U.textContent=ht?ht.label:"Sin pared editable";const Tt=!!(ht&&ht.hasPhoto);k.textContent=Tt?"Foto de prueba aplicada en esta pared":q.customStyleLabel?q.customStyleLabel:ut.condition==="declined"?"Ruina de piedra tradicional":"Piedra tradicional pirenaica",O.disabled=!Tt,ht&&ht.photoDataUrl?(et.src=ht.photoDataUrl,X.classList.remove("hidden")):X.classList.add("hidden"),C.classList.remove("hidden"),window.innerWidth<=900&&(s.classList.add("collapsed"),f.textContent="+")}function xt(){K=null,V=null,C.classList.add("hidden")}f.addEventListener("click",()=>{const q=s.classList.toggle("collapsed");f.textContent=q?"+":"−"}),x.addEventListener("click",()=>{Dt("third"),i.onModeChange("third")}),p.addEventListener("click",()=>{Dt("first"),i.onModeChange("first")}),m.addEventListener("click",()=>{Dt("drone"),i.onModeChange("drone")});for(const q of S)q.addEventListener("click",()=>{S.forEach(L=>L.classList.remove("active")),q.classList.add("active"),i.onTimeChange(q.dataset.time)});y.addEventListener("click",()=>{i.onToggleInspect()}),M.addEventListener("click",()=>{i.onRequestImmersive(),lt("Modo inmersivo: mueve el ratón libremente (ESC para salir)")}),T.addEventListener("click",()=>{xt(),i.onCloseInspector()}),W.addEventListener("change",q=>{const L=q.target.files&&q.target.files[0];!L||!K||(i.onApplyPhoto(K,V,L),W.value="")}),O.addEventListener("click",()=>{K&&i.onResetPhoto(K,V)}),B.addEventListener("click",()=>{K&&i.onFocusBuilding(K)});for(const q of l.querySelectorAll(".touch-btn")){const L=q.dataset.key;q.addEventListener("pointerdown",ut=>{ut.preventDefault(),i.onVirtualKey(L,!0)});const ht=()=>i.onVirtualKey(L,!1);q.addEventListener("pointerup",ht),q.addEventListener("pointercancel",ht),q.addEventListener("pointerleave",ht)}return{setProgress:j,finishLoading:ft,updateTelemetry:Mt,setModeActive:Dt,setInspectMode:Ct,openInspector:It,closeInspector:xt,showToast:lt}}const Yn={dawn:{zenith:3886456,horizon:15247484,fog:14461321,fogDensity:18e-5,sunColor:16757629,sunIntensity:1.55,sunPos:[2200,480,-1400],hemiSky:14264470,hemiGround:4932152,hemiIntensity:.68,exposure:1,lantern:.8},morning:{zenith:3962547,horizon:14149618,fog:13360616,fogDensity:13e-5,sunColor:16774108,sunIntensity:2.35,sunPos:[1800,1450,950],hemiSky:13361909,hemiGround:6052680,hemiIntensity:.85,exposure:1.05,lantern:0},noon:{zenith:3108016,horizon:13492720,fog:13229032,fogDensity:11e-5,sunColor:16777215,sunIntensity:2.6,sunPos:[350,2600,900],hemiSky:14479615,hemiGround:6447698,hemiIntensity:.92,exposure:1,lantern:0},dusk:{zenith:2503772,horizon:14649439,fog:10909803,fogDensity:17e-5,sunColor:16751196,sunIntensity:1.9,sunPos:[-2100,480,650],hemiSky:11963792,hemiGround:4537139,hemiIntensity:.82,exposure:1.12,lantern:1}};function Xg(){const i=new Ci({side:Wn,depthWrite:!1,uniforms:{topColor:{value:new je(Yn.morning.zenith)},bottomColor:{value:new je(Yn.morning.horizon)},sunDir:{value:new Z(.6,.5,.3).normalize()},sunColor:{value:new je(16773590)}},vertexShader:`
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
    `}),t=new z(new Rn(9500,32,18),i);return t.name="sky_dome",{mesh:t,mat:i}}async function Yg(){const i=document.getElementById("scene-canvas");let t=null,e=null,n=null,o=null,s=!1;const r=Wg({onModeChange:O=>{t&&t.setMode(O)},onTimeChange:O=>p(O),onTeleportPoi:O=>{t&&(t.teleport(O.x,O.z,O.yaw,O.pitch,!0),r.setModeActive(t.state.mode),r.showToast(`Ubicación: ${O.name}`))},onToggleInspect:()=>{if(s=!s,r.setInspectMode(s),e)for(const[O,B]of e.buildingsMap.entries())B.highlightMesh.visible=s||O===o;r.showToast(s?"Modo casas activo: haz clic en cualquier edificio para ver su código o probar una foto":"Resaltado de casas desactivado")},onRequestImmersive:()=>{t&&t.requestPointerLock()},onCloseInspector:()=>{if(o=null,e)for(const O of e.buildingsMap.values())O.highlightMesh.visible=s},onApplyPhoto:(O,B,X)=>R(O,B,X),onResetPhoto:(O,B)=>w(O,B),onFocusBuilding:O=>_(O),onVirtualKey:(O,B)=>{t&&t.setVirtualKey(O,B)}}),a=new L1({canvas:i,antialias:!0,powerPreference:"high-performance"});a.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),a.setSize(window.innerWidth,window.innerHeight),a.shadowMap.enabled=!0,a.shadowMap.type=ql,a.toneMapping=Jl,a.toneMappingExposure=Yn.morning.exposure;const l=new Jd;l.background=new je(Yn.morning.horizon);const h=new ac(Yn.morning.fog,Yn.morning.fogDensity);l.fog=h;const d=new Kn(62,window.innerWidth/window.innerHeight,.3,16e3),u=Xg();l.add(u.mesh);const c=new Vu(Yn.morning.hemiSky,Yn.morning.hemiGround,Yn.morning.hemiIntensity);l.add(c);const f=new Yu(Yn.morning.sunColor,Yn.morning.sunIntensity);f.position.set(...Yn.morning.sunPos),f.castShadow=!0,f.shadow.mapSize.width=2048,f.shadow.mapSize.height=2048,f.shadow.camera.near=200,f.shadow.camera.far=6e3;const g=240;f.shadow.camera.left=-g,f.shadow.camera.right=g,f.shadow.camera.top=g,f.shadow.camera.bottom=-g,f.shadow.bias=-45e-5,l.add(f);let x=null;function p(O){const B=Yn[O]||Yn.morning;u.mat.uniforms.topColor.value.setHex(B.zenith),u.mat.uniforms.bottomColor.value.setHex(B.horizon),u.mat.uniforms.sunDir.value.set(...B.sunPos).normalize(),u.mat.uniforms.sunColor.value.setHex(B.sunColor),l.background.setHex(B.horizon),h.color.setHex(B.fog),h.density=B.fogDensity,f.color.setHex(B.sunColor),f.intensity=B.sunIntensity,f.position.set(...B.sunPos),c.color.setHex(B.hemiSky),c.groundColor.setHex(B.hemiGround),c.intensity=B.hemiIntensity,a.toneMappingExposure=B.exposure,x&&x.setLanternGlow(B.lantern),e&&e.setLanternGlow&&e.setLanternGlow(B.lantern)}r.setProgress(18,"Generando texturas de piedra y losa pirenaica…");const m=U1();r.setProgress(38,"Descargando relieve IGN (Peña Canciás y Valle del Ara)…");const S=await X1(l,m);r.setProgress(68,"Cargando huellas reales del Catastro…");const y=await fetch("./data/village.json").then(O=>O.json());r.setProgress(82,"Levantando casas tradicionales e Iglesia de la Asunción…"),e=Lg(l,y,S.getElevation,m),r.setProgress(92,"Plantando pinares y quejigales reales…"),x=Dg(l,y,S.getElevation,e.isBlocked),p("morning");const M=new qu,C=new le;function T(O,B=null){const X=e.buildingsMap.get(O);if(!X)return;o=O;for(const[ot,dt]of e.buildingsMap.entries())dt.highlightMesh.visible=s||ot===O;const et=B&&X.walls&&X.walls.get(B)||X.mainFacade;r.openInspector(X,et)}function A(O,B){const X=i.getBoundingClientRect();C.x=(O-X.left)/X.width*2-1,C.y=-((B-X.top)/X.height)*2+1,M.setFromCamera(C,d);const et=M.intersectObjects(e.clickableMeshes,!1);if(et.length>0){const ot=et[0];if(ot.distance<280){const dt=ot.object.userData&&ot.object.userData.buildingId,K=ot.object.userData&&ot.object.userData.wallKey;dt&&T(dt,K||null)}}}function R(O,B,X){const et=e.buildingsMap.get(O),ot=et&&B&&et.walls&&et.walls.get(B)||et&&et.mainFacade;if(!et||!ot){r.showToast("Esta pared no admite foto de vista previa");return}const dt=new FileReader;dt.onload=()=>{const K=dt.result,V=new Image;V.onload=()=>{const lt=V1(V,ot.width,ot.height);ot.overlayMesh.material=lt,ot.overlayMesh.visible=!0,ot.decGroup&&(ot.decGroup.visible=!1),ot.hasPhoto=!0,ot.photoDataUrl=K,r.openInspector(et,ot),r.showToast(`Foto aplicada en ${et.data.id} (${ot.label})`)},V.src=K},dt.readAsDataURL(X)}function w(O,B){const X=e.buildingsMap.get(O),et=X&&B&&X.walls&&X.walls.get(B)||X&&X.mainFacade;!X||!et||(et.overlayMesh.visible=!1,et.decGroup&&(et.decGroup.visible=!0),et.hasPhoto=!1,et.photoDataUrl=null,r.openInspector(X,et),r.showToast(`Restaurado acabado original en ${X.data.id}`))}function _(O){const B=e.buildingsMap.get(O);if(!(!B||!t)){if(B.customFocus){const X=B.customFocus,et=Math.atan2(-(X.lookX-X.x),-(X.lookZ-X.z));t.teleport(X.x,X.z,et,X.pitch??.16,!0)}else if(B.mainFacade){const X=B.mainFacade,et=Math.max(10,Math.min(20,X.width*1.12)),ot=X.midX+X.nx*et,dt=X.midZ+X.nz*et,K=Math.atan2(-(X.midX-ot),-(X.midZ-dt));t.teleport(ot,dt,K,.08,!0)}else t.teleport(B.centerX+12,B.centerZ+12,null,.04,!0);r.setModeActive(t.state.mode)}}const b=Hg();l.add(b.group),t=zg(d,i,e.getSurfaceElevation,e.isBlocked,y.spawn,A,{character:b,onModeChange:(O,B)=>{r.setModeActive(O),B&&r.showToast(O==="third"?"Vista: 3ª persona (tecla V)":"Vista: 1ª persona (tecla V)")}});const D=document.getElementById("minimap-canvas");n=kg(D,y,(O,B)=>{t.teleport(O,B,null,null,!1),r.showToast("Desplazado al punto seleccionado en el mapa")}),window.addEventListener("resize",()=>{d.aspect=window.innerWidth/window.innerHeight,d.updateProjectionMatrix(),a.setSize(window.innerWidth,window.innerHeight)}),r.setProgress(100,"¡Listo para pasear!"),r.finishLoading(y.pois);function F(O,B){let X="Ligüerre de Ara",et=1/0;for(const ot of y.pois){const dt=Math.hypot(O-ot.x,B-ot.z);dt<et&&(et=dt,X=ot.name)}return et>180?"Entorno del valle":X}window.__LIGUERRE__={villageMeta:y.meta,buildingsCount:y.buildings.length,treesCount:y.trees.length,selectBuilding(O,B=null){T(O,B)},focusBuilding(O){T(O,null),_(O)},selectFirstResidential(){const O=y.buildings.find(B=>B.use==="1_residential")||y.buildings[0];return O&&T(O.id),O?O.id:null},setMode(O){t.setMode(O),r.setModeActive(t.state.mode)},getState(){return{mode:t.state.mode,x:Math.round(t.state.pos.x*10)/10,y:Math.round((t.state.pos.y+S.originY)*10)/10,z:Math.round(t.state.pos.z*10)/10,charYaw:Math.round(t.state.charYaw*1e3)/1e3,cameraDist:Math.round(t.state.currentCamDist*100)/100,jumpOffset:Math.round(t.state.jumpOffset*100)/100,isGrounded:t.state.isGrounded,characterVisible:b.group.visible,selectedBuildingId:o}}};let U=performance.now(),k=0;function W(O){requestAnimationFrame(W);const B=Math.min(.05,(O-U)*.001);if(U=O,t.update(B),u.mesh.position.copy(d.position),k+=B,k>.08){k=0;const X=t.state.pos.x,et=t.state.pos.z,ot=t.state.pos.y+S.originY;r.updateTelemetry(ot,t.getHeadingDegrees(),t.state.mode,F(X,et)),n.render(X,et,t.state.yaw,o)}a.render(l,d)}requestAnimationFrame(W)}Yg().catch(i=>{console.error("Error inicializando Ligüerre de Ara 3D:",i);const t=document.getElementById("loading-status");t&&(t.textContent=`Error al cargar la escena: ${i.message}`)});
