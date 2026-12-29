(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sa="174",Xl=0,Aa=1,Yl=2,il=1,sl=2,Bn=3,oi=0,dn=1,Ye=2,ei=0,Xi=1,Ca=2,Ra=3,Pa=4,ql=5,xi=100,$l=101,Zl=102,Jl=103,Kl=104,jl=200,Ql=201,tu=202,eu=203,pr=204,mr=205,nu=206,iu=207,su=208,ou=209,ru=210,au=211,cu=212,lu=213,uu=214,gr=0,xr=1,_r=2,$i=3,vr=4,Mr=5,yr=6,Sr=7,ol=0,hu=1,du=2,ni=0,fu=1,pu=2,mu=3,rl=4,gu=5,xu=6,_u=7,al=300,Zi=301,Ji=302,wr=303,br=304,So=306,Ss=1e3,Mi=1001,Er=1002,yn=1003,vu=1004,Ds=1005,Pn=1006,To=1007,yi=1008,Wn=1009,cl=1010,ll=1011,ws=1012,oa=1013,Si=1014,Dn=1015,Cs=1016,ra=1017,aa=1018,Ki=1020,ul=35902,hl=1021,dl=1022,An=1023,fl=1024,pl=1025,Yi=1026,ji=1027,ca=1028,la=1029,ml=1030,ua=1031,ha=1033,lo=33776,uo=33777,ho=33778,fo=33779,Tr=35840,Ar=35841,Cr=35842,Rr=35843,Pr=36196,Dr=37492,Ir=37496,Lr=37808,Ur=37809,Fr=37810,Nr=37811,Or=37812,zr=37813,Br=37814,Gr=37815,Hr=37816,kr=37817,Vr=37818,Wr=37819,Xr=37820,Yr=37821,po=36492,qr=36494,$r=36495,gl=36283,Zr=36284,Jr=36285,Kr=36286,Mu=3200,yu=3201,xl=0,Su=1,ti="",Oe="srgb",Qi="srgb-linear",xo="linear",Ge="srgb",Ti=7680,Da=519,wu=512,bu=513,Eu=514,_l=515,Tu=516,Au=517,Cu=518,Ru=519,Ia=35044,La="300 es",Gn=2e3,_o=2001;class is{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mo=Math.PI/180,jr=180/Math.PI;function ss(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function Pe(i,t,e){return Math.max(t,Math.min(e,i))}function Pu(i,t){return(i%t+t)%t}function Ao(i,t,e){return(1-e)*i+e*t}function ls(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Vt{constructor(t=0,e=0){Vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Te{constructor(t,e,n,s,o,r,a,l,u){Te.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,u)}set(t,e,n,s,o,r,a,l,u){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],u=n[1],h=n[4],d=n[7],c=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],M=s[4],_=s[7],T=s[2],w=s[5],b=s[8];return o[0]=r*x+a*y+l*T,o[3]=r*m+a*M+l*w,o[6]=r*p+a*_+l*b,o[1]=u*x+h*y+d*T,o[4]=u*m+h*M+d*w,o[7]=u*p+h*_+d*b,o[2]=c*x+f*y+g*T,o[5]=c*m+f*M+g*w,o[8]=c*p+f*_+g*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],u=t[7],h=t[8];return e*r*h-e*a*u-n*o*h+n*a*l+s*o*u-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],u=t[7],h=t[8],d=h*r-a*u,c=a*l-h*o,f=u*o-r*l,g=e*d+n*c+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=d*x,t[1]=(s*u-h*n)*x,t[2]=(a*n-s*r)*x,t[3]=c*x,t[4]=(h*e-s*l)*x,t[5]=(s*o-a*e)*x,t[6]=f*x,t[7]=(n*l-u*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const l=Math.cos(o),u=Math.sin(o);return this.set(n*l,n*u,-n*(l*r+u*a)+r+t,-s*u,s*l,-s*(-u*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Co.makeScale(t,e)),this}rotate(t){return this.premultiply(Co.makeRotation(-t)),this}translate(t,e){return this.premultiply(Co.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Co=new Te;function vl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Du(){const i=bs("canvas");return i.style.display="block",i}const Ua={};function pi(i){i in Ua||(Ua[i]=!0,console.warn(i))}function Iu(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Lu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Uu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Fa=new Te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Na=new Te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fu(){const i={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Ge&&(s.r=Vn(s.r),s.g=Vn(s.g),s.b=Vn(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ge&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ti?xo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qi]:{primaries:t,whitePoint:n,transfer:xo,toXYZ:Fa,fromXYZ:Na,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:Ge,toXYZ:Fa,fromXYZ:Na,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}const Ue=Fu();function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ai;class Nu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ai===void 0&&(Ai=bs("canvas")),Ai.width=t.width,Ai.height=t.height;const n=Ai.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ai}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=bs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Vn(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vn(e[n]/255)*255):e[n]=Vn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ou=0;class da{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Ro(s[r].image)):o.push(Ro(s[r]))}else o=Ro(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zu=0;class rn extends is{constructor(t=rn.DEFAULT_IMAGE,e=rn.DEFAULT_MAPPING,n=Mi,s=Mi,o=Pn,r=yi,a=An,l=Wn,u=rn.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=ss(),this.name="",this.source=new da(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==al)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ss:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case Er:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ss:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case Er:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=al;rn.DEFAULT_ANISOTROPY=1;class He{constructor(t=0,e=0,n=0,s=1){He.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,u=l[0],h=l[4],d=l[8],c=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-c)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+c)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(u+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(u+1)/2,_=(f+1)/2,T=(p+1)/2,w=(h+c)/4,b=(d+x)/4,R=(g+m)/4;return M>_&&M>T?M<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(M),s=w/n,o=b/n):_>T?_<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(_),n=w/s,o=R/s):T<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(T),n=b/o,s=R/o),this.set(n,s,o,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(c-h)*(c-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-x)/y,this.z=(c-h)/y,this.w=Math.acos((u+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this.w=Pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this.w=Pe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bu extends is{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new rn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new da(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wi extends Bu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ml extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gu extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class os{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let l=n[s+0],u=n[s+1],h=n[s+2],d=n[s+3];const c=o[r+0],f=o[r+1],g=o[r+2],x=o[r+3];if(a===0){t[e+0]=l,t[e+1]=u,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=c,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(d!==x||l!==c||u!==f||h!==g){let m=1-a;const p=l*c+u*f+h*g+d*x,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const T=Math.sqrt(M),w=Math.atan2(T,p*y);m=Math.sin(m*w)/T,a=Math.sin(a*w)/T}const _=a*y;if(l=l*m+c*_,u=u*m+f*_,h=h*m+g*_,d=d*m+x*_,m===1-a){const T=1/Math.sqrt(l*l+u*u+h*h+d*d);l*=T,u*=T,h*=T,d*=T}}t[e]=l,t[e+1]=u,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],l=n[s+1],u=n[s+2],h=n[s+3],d=o[r],c=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+h*d+l*f-u*c,t[e+1]=l*g+h*c+u*d-a*f,t[e+2]=u*g+h*f+a*c-l*d,t[e+3]=h*g-a*d-l*c-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,u=a(n/2),h=a(s/2),d=a(o/2),c=l(n/2),f=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=c*h*d+u*f*g,this._y=u*f*d-c*h*g,this._z=u*h*g+c*f*d,this._w=u*h*d-c*f*g;break;case"YXZ":this._x=c*h*d+u*f*g,this._y=u*f*d-c*h*g,this._z=u*h*g-c*f*d,this._w=u*h*d+c*f*g;break;case"ZXY":this._x=c*h*d-u*f*g,this._y=u*f*d+c*h*g,this._z=u*h*g+c*f*d,this._w=u*h*d-c*f*g;break;case"ZYX":this._x=c*h*d-u*f*g,this._y=u*f*d+c*h*g,this._z=u*h*g-c*f*d,this._w=u*h*d+c*f*g;break;case"YZX":this._x=c*h*d+u*f*g,this._y=u*f*d+c*h*g,this._z=u*h*g-c*f*d,this._w=u*h*d-c*f*g;break;case"XZY":this._x=c*h*d-u*f*g,this._y=u*f*d-c*h*g,this._z=u*h*g+c*f*d,this._w=u*h*d+c*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],u=e[2],h=e[6],d=e[10],c=n+a+d;if(c>0){const f=.5/Math.sqrt(c+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-u)*f,this._z=(r-s)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+u)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(o-u)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(r-s)/f,this._x=(o+u)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,u=e._z,h=e._w;return this._x=n*h+r*a+s*u-o*l,this._y=s*h+r*l+o*a-n*u,this._z=o*h+r*u+n*l-s*a,this._w=r*h-n*a-s*l-o*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const u=Math.sqrt(l),h=Math.atan2(u,a),d=Math.sin((1-e)*h)/u,c=Math.sin(e*h)/u;return this._w=r*d+this._w*c,this._x=n*d+this._x*c,this._y=s*d+this._y*c,this._z=o*d+this._z*c,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(t=0,e=0,n=0){q.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oa.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,u=2*(r*s-a*n),h=2*(a*e-o*s),d=2*(o*n-r*e);return this.x=e+l*u+r*d-a*h,this.y=n+l*h+a*u-o*d,this.z=s+l*d+o*h-r*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Po.copy(this).projectOnVector(t),this.sub(Po)}reflect(t){return this.sub(Po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Po=new q,Oa=new os;class ri{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,bn):bn.fromBufferAttribute(o,r),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Is.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Is.copy(n.boundingBox)),Is.applyMatrix4(t.matrixWorld),this.union(Is)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(us),Ls.subVectors(this.max,us),Ci.subVectors(t.a,us),Ri.subVectors(t.b,us),Pi.subVectors(t.c,us),$n.subVectors(Ri,Ci),Zn.subVectors(Pi,Ri),ci.subVectors(Ci,Pi);let e=[0,-$n.z,$n.y,0,-Zn.z,Zn.y,0,-ci.z,ci.y,$n.z,0,-$n.x,Zn.z,0,-Zn.x,ci.z,0,-ci.x,-$n.y,$n.x,0,-Zn.y,Zn.x,0,-ci.y,ci.x,0];return!Do(e,Ci,Ri,Pi,Ls)||(e=[1,0,0,0,1,0,0,0,1],!Do(e,Ci,Ri,Pi,Ls))?!1:(Us.crossVectors($n,Zn),e=[Us.x,Us.y,Us.z],Do(e,Ci,Ri,Pi,Ls))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Un=[new q,new q,new q,new q,new q,new q,new q,new q],bn=new q,Is=new ri,Ci=new q,Ri=new q,Pi=new q,$n=new q,Zn=new q,ci=new q,us=new q,Ls=new q,Us=new q,li=new q;function Do(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){li.fromArray(i,o);const a=s.x*Math.abs(li.x)+s.y*Math.abs(li.y)+s.z*Math.abs(li.z),l=t.dot(li),u=e.dot(li),h=n.dot(li);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>a)return!1}return!0}const Hu=new ri,hs=new q,Io=new q;class rs{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Hu.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hs.subVectors(t,this.center);const e=hs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hs.copy(t.center).add(Io)),this.expandByPoint(hs.copy(t.center).sub(Io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Fn=new q,Lo=new q,Fs=new q,Jn=new q,Uo=new q,Ns=new q,Fo=new q;class fa{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lo.copy(t).add(e).multiplyScalar(.5),Fs.copy(e).sub(t).normalize(),Jn.copy(this.origin).sub(Lo);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Fs),a=Jn.dot(this.direction),l=-Jn.dot(Fs),u=Jn.lengthSq(),h=Math.abs(1-r*r);let d,c,f,g;if(h>0)if(d=r*l-a,c=r*a-l,g=o*h,d>=0)if(c>=-g)if(c<=g){const x=1/h;d*=x,c*=x,f=d*(d+r*c+2*a)+c*(r*d+c+2*l)+u}else c=o,d=Math.max(0,-(r*c+a)),f=-d*d+c*(c+2*l)+u;else c=-o,d=Math.max(0,-(r*c+a)),f=-d*d+c*(c+2*l)+u;else c<=-g?(d=Math.max(0,-(-r*o+a)),c=d>0?-o:Math.min(Math.max(-o,-l),o),f=-d*d+c*(c+2*l)+u):c<=g?(d=0,c=Math.min(Math.max(-o,-l),o),f=c*(c+2*l)+u):(d=Math.max(0,-(r*o+a)),c=d>0?o:Math.min(Math.max(-o,-l),o),f=-d*d+c*(c+2*l)+u);else c=r>0?-o:o,d=Math.max(0,-(r*c+a)),f=-d*d+c*(c+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Lo).addScaledVector(Fs,c),f}intersectSphere(t,e){Fn.subVectors(t.center,this.origin);const n=Fn.dot(this.direction),s=Fn.dot(Fn)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,l;const u=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,c=this.origin;return u>=0?(n=(t.min.x-c.x)*u,s=(t.max.x-c.x)*u):(n=(t.max.x-c.x)*u,s=(t.min.x-c.x)*u),h>=0?(o=(t.min.y-c.y)*h,r=(t.max.y-c.y)*h):(o=(t.max.y-c.y)*h,r=(t.min.y-c.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-c.z)*d,l=(t.max.z-c.z)*d):(a=(t.max.z-c.z)*d,l=(t.min.z-c.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,n,s,o){Uo.subVectors(e,t),Ns.subVectors(n,t),Fo.crossVectors(Uo,Ns);let r=this.direction.dot(Fo),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Jn.subVectors(this.origin,t);const l=a*this.direction.dot(Ns.crossVectors(Jn,Ns));if(l<0)return null;const u=a*this.direction.dot(Uo.cross(Jn));if(u<0||l+u>r)return null;const h=-a*Jn.dot(Fo);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Be{constructor(t,e,n,s,o,r,a,l,u,h,d,c,f,g,x,m){Be.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,u,h,d,c,f,g,x,m)}set(t,e,n,s,o,r,a,l,u,h,d,c,f,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=l,p[2]=u,p[6]=h,p[10]=d,p[14]=c,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Be().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Di.setFromMatrixColumn(t,0).length(),o=1/Di.setFromMatrixColumn(t,1).length(),r=1/Di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),u=Math.sin(s),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const c=r*h,f=r*d,g=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=u,e[1]=f+g*u,e[5]=c-x*u,e[9]=-a*l,e[2]=x-c*u,e[6]=g+f*u,e[10]=r*l}else if(t.order==="YXZ"){const c=l*h,f=l*d,g=u*h,x=u*d;e[0]=c+x*a,e[4]=g*a-f,e[8]=r*u,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=x+c*a,e[10]=r*l}else if(t.order==="ZXY"){const c=l*h,f=l*d,g=u*h,x=u*d;e[0]=c-x*a,e[4]=-r*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=x-c*a,e[2]=-r*u,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const c=r*h,f=r*d,g=a*h,x=a*d;e[0]=l*h,e[4]=g*u-f,e[8]=c*u+x,e[1]=l*d,e[5]=x*u+c,e[9]=f*u-g,e[2]=-u,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const c=r*l,f=r*u,g=a*l,x=a*u;e[0]=l*h,e[4]=x-c*d,e[8]=g*d+f,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-u*h,e[6]=f*d+g,e[10]=c-x*d}else if(t.order==="XZY"){const c=r*l,f=r*u,g=a*l,x=a*u;e[0]=l*h,e[4]=-d,e[8]=u*h,e[1]=c*d+x,e[5]=r*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=x*d+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ku,t,Vu)}lookAt(t,e,n){const s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Kn.crossVectors(n,_n),Kn.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Kn.crossVectors(n,_n)),Kn.normalize(),Os.crossVectors(_n,Kn),s[0]=Kn.x,s[4]=Os.x,s[8]=_n.x,s[1]=Kn.y,s[5]=Os.y,s[9]=_n.y,s[2]=Kn.z,s[6]=Os.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],u=n[12],h=n[1],d=n[5],c=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],M=n[7],_=n[11],T=n[15],w=s[0],b=s[4],R=s[8],S=s[12],v=s[1],E=s[5],L=s[9],F=s[13],O=s[2],k=s[6],B=s[10],N=s[14],z=s[3],Z=s[7],X=s[11],H=s[15];return o[0]=r*w+a*v+l*O+u*z,o[4]=r*b+a*E+l*k+u*Z,o[8]=r*R+a*L+l*B+u*X,o[12]=r*S+a*F+l*N+u*H,o[1]=h*w+d*v+c*O+f*z,o[5]=h*b+d*E+c*k+f*Z,o[9]=h*R+d*L+c*B+f*X,o[13]=h*S+d*F+c*N+f*H,o[2]=g*w+x*v+m*O+p*z,o[6]=g*b+x*E+m*k+p*Z,o[10]=g*R+x*L+m*B+p*X,o[14]=g*S+x*F+m*N+p*H,o[3]=y*w+M*v+_*O+T*z,o[7]=y*b+M*E+_*k+T*Z,o[11]=y*R+M*L+_*B+T*X,o[15]=y*S+M*F+_*N+T*H,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],u=t[13],h=t[2],d=t[6],c=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+o*l*d-s*u*d-o*a*c+n*u*c+s*a*f-n*l*f)+x*(+e*l*f-e*u*c+o*r*c-s*r*f+s*u*h-o*l*h)+m*(+e*u*d-e*a*f-o*r*d+n*r*f+o*a*h-n*u*h)+p*(-s*a*h-e*l*d+e*a*c+s*r*d-n*r*c+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],u=t[7],h=t[8],d=t[9],c=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=d*m*u-x*c*u+x*l*f-a*m*f-d*l*p+a*c*p,M=g*c*u-h*m*u-g*l*f+r*m*f+h*l*p-r*c*p,_=h*x*u-g*d*u+g*a*f-r*x*f-h*a*p+r*d*p,T=g*d*l-h*x*l-g*a*c+r*x*c+h*a*m-r*d*m,w=e*y+n*M+s*_+o*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/w;return t[0]=y*b,t[1]=(x*c*o-d*m*o-x*s*f+n*m*f+d*s*p-n*c*p)*b,t[2]=(a*m*o-x*l*o+x*s*u-n*m*u-a*s*p+n*l*p)*b,t[3]=(d*l*o-a*c*o-d*s*u+n*c*u+a*s*f-n*l*f)*b,t[4]=M*b,t[5]=(h*m*o-g*c*o+g*s*f-e*m*f-h*s*p+e*c*p)*b,t[6]=(g*l*o-r*m*o-g*s*u+e*m*u+r*s*p-e*l*p)*b,t[7]=(r*c*o-h*l*o+h*s*u-e*c*u-r*s*f+e*l*f)*b,t[8]=_*b,t[9]=(g*d*o-h*x*o-g*n*f+e*x*f+h*n*p-e*d*p)*b,t[10]=(r*x*o-g*a*o+g*n*u-e*x*u-r*n*p+e*a*p)*b,t[11]=(h*a*o-r*d*o-h*n*u+e*d*u+r*n*f-e*a*f)*b,t[12]=T*b,t[13]=(h*x*s-g*d*s+g*n*c-e*x*c-h*n*m+e*d*m)*b,t[14]=(g*a*s-r*x*s-g*n*l+e*x*l+r*n*m-e*a*m)*b,t[15]=(r*d*s-h*a*s+h*n*l-e*d*l-r*n*c+e*a*c)*b,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,u=o*r,h=o*a;return this.set(u*r+n,u*a-s*l,u*l+s*a,0,u*a+s*l,h*a+n,h*l-s*r,0,u*l-s*a,h*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,u=o+o,h=r+r,d=a+a,c=o*u,f=o*h,g=o*d,x=r*h,m=r*d,p=a*d,y=l*u,M=l*h,_=l*d,T=n.x,w=n.y,b=n.z;return s[0]=(1-(x+p))*T,s[1]=(f+_)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(c+p))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+M)*b,s[9]=(m-y)*b,s[10]=(1-(c+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Di.set(s[0],s[1],s[2]).length();const r=Di.set(s[4],s[5],s[6]).length(),a=Di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],En.copy(this);const u=1/o,h=1/r,d=1/a;return En.elements[0]*=u,En.elements[1]*=u,En.elements[2]*=u,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=d,En.elements[9]*=d,En.elements[10]*=d,e.setFromRotationMatrix(En),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Gn){const l=this.elements,u=2*o/(e-t),h=2*o/(n-s),d=(e+t)/(e-t),c=(n+s)/(n-s);let f,g;if(a===Gn)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===_o)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Gn){const l=this.elements,u=1/(e-t),h=1/(n-s),d=1/(r-o),c=(e+t)*u,f=(n+s)*h;let g,x;if(a===Gn)g=(r+o)*d,x=-2*d;else if(a===_o)g=o*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-c,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Di=new q,En=new Be,ku=new q(0,0,0),Vu=new q(1,1,1),Kn=new q,Os=new q,_n=new q,za=new Be,Ba=new os;class In{constructor(t=0,e=0,n=0,s=In.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],u=s[5],h=s[9],d=s[2],c=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Pe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(c,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Pe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return za.makeRotationFromQuaternion(t),this.setFromRotationMatrix(za,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ba.setFromEuler(this),this.setFromQuaternion(Ba,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class pa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Wu=0;const Ga=new q,Ii=new os,Nn=new Be,zs=new q,ds=new q,Xu=new q,Yu=new os,Ha=new q(1,0,0),ka=new q(0,1,0),Va=new q(0,0,1),Wa={type:"added"},qu={type:"removed"},Li={type:"childadded",child:null},No={type:"childremoved",child:null};class je extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=je.DEFAULT_UP.clone();const t=new q,e=new In,n=new os,s=new q(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Te}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=je.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.premultiply(Ii),this}rotateX(t){return this.rotateOnAxis(Ha,t)}rotateY(t){return this.rotateOnAxis(ka,t)}rotateZ(t){return this.rotateOnAxis(Va,t)}translateOnAxis(t,e){return Ga.copy(t).applyQuaternion(this.quaternion),this.position.add(Ga.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ha,t)}translateY(t){return this.translateOnAxis(ka,t)}translateZ(t){return this.translateOnAxis(Va,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zs.copy(t):zs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(ds,zs,this.up):Nn.lookAt(zs,ds,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Ii.setFromRotationMatrix(Nn),this.quaternion.premultiply(Ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wa),Li.child=t,this.dispatchEvent(Li),Li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qu),No.child=t,this.dispatchEvent(No),No.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wa),Li.child=t,this.dispatchEvent(Li),Li.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,t,Xu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,Yu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){const d=l[u];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),u=r(t.textures),h=r(t.images),d=r(t.shapes),c=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),c.length>0&&(n.skeletons=c),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const l=[];for(const u in a){const h=a[u];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}je.DEFAULT_UP=new q(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new q,On=new q,Oo=new q,zn=new q,Ui=new q,Fi=new q,Xa=new q,zo=new q,Bo=new q,Go=new q,Ho=new He,ko=new He,Vo=new He;class wn{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Tn.subVectors(t,e),s.cross(Tn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Tn.subVectors(s,e),On.subVectors(n,e),Oo.subVectors(t,e);const r=Tn.dot(Tn),a=Tn.dot(On),l=Tn.dot(Oo),u=On.dot(On),h=On.dot(Oo),d=r*u-a*a;if(d===0)return o.set(0,0,0),null;const c=1/d,f=(u*l-a*h)*c,g=(r*h-a*l)*c;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(t,e,n,s,o,r,a,l){return this.getBarycoord(t,e,n,s,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,zn.x),l.addScaledVector(r,zn.y),l.addScaledVector(a,zn.z),l)}static getInterpolatedAttribute(t,e,n,s,o,r){return Ho.setScalar(0),ko.setScalar(0),Vo.setScalar(0),Ho.fromBufferAttribute(t,e),ko.fromBufferAttribute(t,n),Vo.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Ho,o.x),r.addScaledVector(ko,o.y),r.addScaledVector(Vo,o.z),r}static isFrontFacing(t,e,n,s){return Tn.subVectors(n,e),On.subVectors(t,e),Tn.cross(On).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),Tn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return wn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return wn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;Ui.subVectors(s,n),Fi.subVectors(o,n),zo.subVectors(t,n);const l=Ui.dot(zo),u=Fi.dot(zo);if(l<=0&&u<=0)return e.copy(n);Bo.subVectors(t,s);const h=Ui.dot(Bo),d=Fi.dot(Bo);if(h>=0&&d<=h)return e.copy(s);const c=l*d-h*u;if(c<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Ui,r);Go.subVectors(t,o);const f=Ui.dot(Go),g=Fi.dot(Go);if(g>=0&&f<=g)return e.copy(o);const x=f*u-l*g;if(x<=0&&u>=0&&g<=0)return a=u/(u-g),e.copy(n).addScaledVector(Fi,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Xa.subVectors(o,s),a=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(Xa,a);const p=1/(m+x+c);return r=x*p,a=c*p,e.copy(n).addScaledVector(Ui,r).addScaledVector(Fi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const yl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function Wo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ce{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ue.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ue.workingColorSpace){if(t=Pu(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Wo(r,o,t+1/3),this.g=Wo(r,o,t),this.b=Wo(r,o,t-1/3)}return Ue.toWorkingColorSpace(this,s),this}setStyle(t,e=Oe){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){const n=yl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vn(t.r),this.g=Vn(t.g),this.b=Vn(t.b),this}copyLinearToSRGB(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return Ue.fromWorkingColorSpace(cn.copy(this),t),Math.round(Pe(cn.r*255,0,255))*65536+Math.round(Pe(cn.g*255,0,255))*256+Math.round(Pe(cn.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.fromWorkingColorSpace(cn.copy(this),e);const n=cn.r,s=cn.g,o=cn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,u;const h=(a+r)/2;if(a===r)l=0,u=0;else{const d=r-a;switch(u=h<=.5?d/(r+a):d/(2-r-a),r){case n:l=(s-o)/d+(s<o?6:0);break;case s:l=(o-n)/d+2;break;case o:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=u,t.l=h,t}getRGB(t,e=Ue.workingColorSpace){return Ue.fromWorkingColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=Oe){Ue.fromWorkingColorSpace(cn.copy(this),t);const e=cn.r,n=cn.g,s=cn.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(Bs);const n=Ao(jn.h,Bs.h,e),s=Ao(jn.s,Bs.s,e),o=Ao(jn.l,Bs.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new Ce;Ce.NAMES=yl;let $u=0;class as extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=Xi,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pr,this.blendDst=mr,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Da,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xi&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pr&&(n.blendSrc=this.blendSrc),this.blendDst!==mr&&(n.blendDst=this.blendDst),this.blendEquation!==xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Da&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ma extends as{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ze=new q,Gs=new Vt;let Zu=0;class De{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ia,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gs.fromBufferAttribute(this,e),Gs.applyMatrix3(t),this.setXY(e,Gs.x,Gs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ls(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ls(e,this.array)),e}setX(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ls(e,this.array)),e}setY(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ls(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ls(e,this.array)),e}setW(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array),s=pn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array),s=pn(s,this.array),o=pn(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ia&&(t.usage=this.usage),t}}class Sl extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class wl extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Le extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ju=0;const Sn=new Be,Xo=new je,Ni=new q,vn=new ri,fs=new ri,sn=new q;class ze extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vl(t)?wl:Sl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Te().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return Xo.lookAt(t),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Le(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];vn.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];fs.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(vn.min,fs.min),vn.expandByPoint(sn),sn.addVectors(vn.max,fs.max),vn.expandByPoint(sn)):(vn.expandByPoint(fs.min),vn.expandByPoint(fs.max))}vn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)sn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(sn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let u=0,h=a.count;u<h;u++)sn.fromBufferAttribute(a,u),l&&(Ni.fromBufferAttribute(t,u),sn.add(Ni)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new q,l[R]=new q;const u=new q,h=new q,d=new q,c=new Vt,f=new Vt,g=new Vt,x=new q,m=new q;function p(R,S,v){u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,v),c.fromBufferAttribute(o,R),f.fromBufferAttribute(o,S),g.fromBufferAttribute(o,v),h.sub(u),d.sub(u),f.sub(c),g.sub(c);const E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(E),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(E),a[R].add(x),a[S].add(x),a[v].add(x),l[R].add(m),l[S].add(m),l[v].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,S=y.length;R<S;++R){const v=y[R],E=v.start,L=v.count;for(let F=E,O=E+L;F<O;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const M=new q,_=new q,T=new q,w=new q;function b(R){T.fromBufferAttribute(s,R),w.copy(T);const S=a[R];M.copy(S),M.sub(T.multiplyScalar(T.dot(S))).normalize(),_.crossVectors(w,S);const E=_.dot(l[R])<0?-1:1;r.setXYZW(R,M.x,M.y,M.z,E)}for(let R=0,S=y.length;R<S;++R){const v=y[R],E=v.start,L=v.count;for(let F=E,O=E+L;F<O;F+=3)b(t.getX(F+0)),b(t.getX(F+1)),b(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let c=0,f=n.count;c<f;c++)n.setXYZ(c,0,0,0);const s=new q,o=new q,r=new q,a=new q,l=new q,u=new q,h=new q,d=new q;if(t)for(let c=0,f=t.count;c<f;c+=3){const g=t.getX(c+0),x=t.getX(c+1),m=t.getX(c+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),u.fromBufferAttribute(n,m),a.add(h),l.add(h),u.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let c=0,f=e.count;c<f;c+=3)s.fromBufferAttribute(e,c+0),o.fromBufferAttribute(e,c+1),r.fromBufferAttribute(e,c+2),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),n.setXYZ(c+0,h.x,h.y,h.z),n.setXYZ(c+1,h.x,h.y,h.z),n.setXYZ(c+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,l){const u=a.array,h=a.itemSize,d=a.normalized,c=new u.constructor(l.length*h);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)c[g++]=u[f++]}return new De(c,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ze,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],u=t(l,n);e.setAttribute(a,u)}const o=this.morphAttributes;for(const a in o){const l=[],u=o[a];for(let h=0,d=u.length;h<d;h++){const c=u[h],f=t(c,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const u=r[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const u=n[l];t.data.attributes[l]=u.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],h=[];for(let d=0,c=u.length;d<c;d++){const f=u[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const u in s){const h=s[u];this.setAttribute(u,h.clone(e))}const o=t.morphAttributes;for(const u in o){const h=[],d=o[u];for(let c=0,f=d.length;c<f;c++)h.push(d[c].clone(e));this.morphAttributes[u]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let u=0,h=r.length;u<h;u++){const d=r[u];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ya=new Be,ui=new fa,Hs=new rs,qa=new q,ks=new q,Vs=new q,Ws=new q,Yo=new q,Xs=new q,$a=new q,Ys=new q;class W extends je{constructor(t=new ze,e=new ma){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Xs.set(0,0,0);for(let l=0,u=o.length;l<u;l++){const h=a[l],d=o[l];h!==0&&(Yo.fromBufferAttribute(d,t),r?Xs.addScaledVector(Yo,h):Xs.addScaledVector(Yo.sub(e),h))}e.add(Xs)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hs.copy(n.boundingSphere),Hs.applyMatrix4(o),ui.copy(t.ray).recast(t.near),!(Hs.containsPoint(ui.origin)===!1&&(ui.intersectSphere(Hs,qa)===null||ui.origin.distanceToSquared(qa)>(t.far-t.near)**2))&&(Ya.copy(o).invert(),ui.copy(t.ray).applyMatrix4(Ya),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ui)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,u=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,c=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=c.length;g<x;g++){const m=c[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,T=M;_<T;_+=3){const w=a.getX(_),b=a.getX(_+1),R=a.getX(_+2);s=qs(this,p,t,n,u,h,d,w,b,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const y=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=qs(this,r,t,n,u,h,d,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=c.length;g<x;g++){const m=c[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,T=M;_<T;_+=3){const w=_,b=_+1,R=_+2;s=qs(this,p,t,n,u,h,d,w,b,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const y=m,M=m+1,_=m+2;s=qs(this,r,t,n,u,h,d,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Ku(i,t,e,n,s,o,r,a){let l;if(t.side===dn?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,t.side===oi,a),l===null)return null;Ys.copy(a),Ys.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(Ys);return u<e.near||u>e.far?null:{distance:u,point:Ys.clone(),object:i}}function qs(i,t,e,n,s,o,r,a,l,u){i.getVertexPosition(a,ks),i.getVertexPosition(l,Vs),i.getVertexPosition(u,Ws);const h=Ku(i,t,e,n,ks,Vs,Ws,$a);if(h){const d=new q;wn.getBarycoord($a,ks,Vs,Ws,d),s&&(h.uv=wn.getInterpolatedAttribute(s,a,l,u,d,new Vt)),o&&(h.uv1=wn.getInterpolatedAttribute(o,a,l,u,d,new Vt)),r&&(h.normal=wn.getInterpolatedAttribute(r,a,l,u,d,new q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const c={a,b:l,c:u,normal:new q,materialIndex:0};wn.getNormal(ks,Vs,Ws,c.normal),h.face=c,h.barycoord=d}return h}class ce extends ze{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],u=[],h=[],d=[];let c=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new Le(u,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(d,2));function g(x,m,p,y,M,_,T,w,b,R,S){const v=_/b,E=T/R,L=_/2,F=T/2,O=w/2,k=b+1,B=R+1;let N=0,z=0;const Z=new q;for(let X=0;X<B;X++){const H=X*E-F;for(let Y=0;Y<k;Y++){const ft=Y*v-L;Z[x]=ft*y,Z[m]=H*M,Z[p]=O,u.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[p]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(Y/b),d.push(1-X/R),N+=1}}for(let X=0;X<R;X++)for(let H=0;H<b;H++){const Y=c+H+k*X,ft=c+H+k*(X+1),V=c+(H+1)+k*(X+1),ot=c+(H+1)+k*X;l.push(Y,ft,ot),l.push(ft,V,ot),z+=6}a.addGroup(f,z,S),f+=z,c+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ce(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ts(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function un(i){const t={};for(let e=0;e<i.length;e++){const n=ts(i[e]);for(const s in n)t[s]=n[s]}return t}function ju(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}const Qu={clone:ts,merge:un};var th=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xn extends as{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=th,this.fragmentShader=eh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=ju(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class El extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qn=new q,Za=new Vt,Ja=new Vt;class Mn extends El{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jr*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,Za,Ja),e.subVectors(Ja,Za)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(mo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,u=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*n/u,s*=r.width/l,n*=r.height/u}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Oi=-90,zi=1;class nh extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(Oi,zi,t,e);s.layers=this.layers,this.add(s);const o=new Mn(Oi,zi,t,e);o.layers=this.layers,this.add(o);const r=new Mn(Oi,zi,t,e);r.layers=this.layers,this.add(r);const a=new Mn(Oi,zi,t,e);a.layers=this.layers,this.add(a);const l=new Mn(Oi,zi,t,e);l.layers=this.layers,this.add(l);const u=new Mn(Oi,zi,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,l]=e;for(const u of e)this.remove(u);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_o)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,u,h]=this.children,d=t.getRenderTarget(),c=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,u),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,c,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Tl extends rn{constructor(t,e,n,s,o,r,a,l,u,h){t=t!==void 0?t:[],e=e!==void 0?e:Zi,super(t,e,n,s,o,r,a,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ih extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Tl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ce(5,5,5),o=new Xn({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:ei});o.uniforms.tEquirect.value=e;const r=new W(s,o),a=e.minFilter;return e.minFilter===yi&&(e.minFilter=Pn),new nh(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}class ue extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sh={type:"move"};class qo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(u,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],c=h.position.distanceTo(d.position),f=.02,g=.005;u.inputState.pinching&&c>f+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&c<=f-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sh)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ga{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ce(t),this.density=e}clone(){return new ga(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class oh extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class rh extends rn{constructor(t=null,e=1,n=1,s,o,r,a,l,u=yn,h=yn,d,c){super(null,r,a,l,u,h,s,o,d,c),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ka extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Bi=new Be,ja=new Be,$s=[],Qa=new ri,ah=new Be,ps=new W,ms=new rs;class Zs extends W{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ka(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ah)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),Qa.copy(t.boundingBox).applyMatrix4(Bi),this.boundingBox.union(Qa)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),ms.copy(t.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ps.geometry=this.geometry,ps.material=this.material,ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ms.copy(this.boundingSphere),ms.applyMatrix4(n),t.ray.intersectsSphere(ms)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Bi),ja.multiplyMatrices(n,Bi),ps.matrixWorld=ja,ps.raycast(t,$s);for(let r=0,a=$s.length;r<a;r++){const l=$s[r];l.instanceId=o,l.object=this,e.push(l)}$s.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ka(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rh(new Float32Array(s*this.count),s,this.count,ca,Dn));const o=this.morphTexture.source.data.data;let r=0;for(let u=0;u<n.length;u++)r+=n[u];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const $o=new q,ch=new q,lh=new Te;class mi{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=$o.subVectors(n,e).cross(ch.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta($o),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||lh.getNormalMatrix(t),s=this.coplanarPoint($o).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hi=new rs,Js=new q;class xa{constructor(t=new mi,e=new mi,n=new mi,s=new mi,o=new mi,r=new mi){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],u=s[4],h=s[5],d=s[6],c=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],y=s[13],M=s[14],_=s[15];if(n[0].setComponents(l-o,c-u,m-f,_-p).normalize(),n[1].setComponents(l+o,c+u,m+f,_+p).normalize(),n[2].setComponents(l+r,c+h,m+g,_+y).normalize(),n[3].setComponents(l-r,c-h,m-g,_-y).normalize(),n[4].setComponents(l-a,c-d,m-x,_-M).normalize(),e===Gn)n[5].setComponents(l+a,c+d,m+x,_+M).normalize();else if(e===_o)n[5].setComponents(a,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(t){return hi.center.set(0,0,0),hi.radius=.7071067811865476,hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Js.x=s.normal.x>0?t.max.x:t.min.x,Js.y=s.normal.y>0?t.max.y:t.min.y,Js.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Js)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Al extends as{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const vo=new q,Mo=new q,tc=new Be,gs=new fa,Ks=new rs,Zo=new q,ec=new q;class uh extends je{constructor(t=new ze,e=new Al){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)vo.fromBufferAttribute(e,s-1),Mo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=vo.distanceTo(Mo);t.setAttribute("lineDistance",new Le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(s),Ks.radius+=o,t.ray.intersectsSphere(Ks)===!1)return;tc.copy(s).invert(),gs.copy(t.ray).applyMatrix4(tc);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,h=n.index,c=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let x=f,m=g-1;x<m;x+=u){const p=h.getX(x),y=h.getX(x+1),M=js(this,t,gs,l,p,y,x);M&&e.push(M)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(f),p=js(this,t,gs,l,x,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(c.count,r.start+r.count);for(let x=f,m=g-1;x<m;x+=u){const p=js(this,t,gs,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=js(this,t,gs,l,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function js(i,t,e,n,s,o,r){const a=i.geometry.attributes.position;if(vo.fromBufferAttribute(a,s),Mo.fromBufferAttribute(a,o),e.distanceSqToSegment(vo,Mo,Zo,ec)>n)return;Zo.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(Zo);if(!(u<t.near||u>t.far))return{distance:u,point:ec.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const nc=new q,ic=new q;class hh extends uh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,o=e.count;s<o;s+=2)nc.fromBufferAttribute(e,s),ic.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+nc.distanceTo(ic);t.setAttribute("lineDistance",new Le(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class me extends rn{constructor(t,e,n,s,o,r,a,l,u){super(t,e,n,s,o,r,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cl extends rn{constructor(t,e,n,s,o,r,a,l,u,h=Yi){if(h!==Yi&&h!==ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Yi&&(n=Si),n===void 0&&h===ji&&(n=Ki),super(null,s,o,r,a,l,h,n,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:yn,this.minFilter=l!==void 0?l:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new da(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ln{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,u;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),u=n[s]-r,u<0)a=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);const h=n[s],c=n[s+1]-h,f=(r-h)/c;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new Vt:new q);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new q,s=[],o=[],r=[],a=new q,l=new Be;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new q)}o[0]=new q,r[0]=new q;let u=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),c=Math.abs(s[0].z);h<=u&&(u=h,n.set(1,0,0)),d<=u&&(u=d,n.set(0,1,0)),c<=u&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Pe(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(Pe(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class _a extends Ln{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Vt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),c=l-this.aX,f=u-this.aY;l=c*h-f*d+this.aX,u=c*d+f*h+this.aY}return n.set(l,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class dh extends _a{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function va(){let i=0,t=0,e=0,n=0;function s(o,r,a,l){i=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,u){s(r,a,u*(a-o),u*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,u,h,d){let c=(r-o)/u-(a-o)/(u+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+d)+(l-a)/d;c*=h,f*=h,s(r,a,c,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Qs=new q,Jo=new va,Ko=new va,jo=new va;class fh extends Ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new q){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let u,h;this.closed||a>0?u=s[(a-1)%o]:(Qs.subVectors(s[0],s[1]).add(s[0]),u=Qs);const d=s[a%o],c=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Qs.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Qs),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(c),f),m=Math.pow(c.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Jo.initNonuniformCatmullRom(u.x,d.x,c.x,h.x,g,x,m),Ko.initNonuniformCatmullRom(u.y,d.y,c.y,h.y,g,x,m),jo.initNonuniformCatmullRom(u.z,d.z,c.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Jo.initCatmullRom(u.x,d.x,c.x,h.x,this.tension),Ko.initCatmullRom(u.y,d.y,c.y,h.y,this.tension),jo.initCatmullRom(u.z,d.z,c.z,h.z,this.tension));return n.set(Jo.calc(l),Ko.calc(l),jo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function sc(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*i+e}function ph(i,t){const e=1-i;return e*e*t}function mh(i,t){return 2*(1-i)*i*t}function gh(i,t){return i*i*t}function Ms(i,t,e,n){return ph(i,t)+mh(i,e)+gh(i,n)}function xh(i,t){const e=1-i;return e*e*e*t}function _h(i,t){const e=1-i;return 3*e*e*i*t}function vh(i,t){return 3*(1-i)*i*i*t}function Mh(i,t){return i*i*i*t}function ys(i,t,e,n,s){return xh(i,t)+_h(i,e)+vh(i,n)+Mh(i,s)}class Rl extends Ln{constructor(t=new Vt,e=new Vt,n=new Vt,s=new Vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Vt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ys(t,s.x,o.x,r.x,a.x),ys(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yh extends Ln{constructor(t=new q,e=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new q){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ys(t,s.x,o.x,r.x,a.x),ys(t,s.y,o.y,r.y,a.y),ys(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Pl extends Ln{constructor(t=new Vt,e=new Vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Vt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sh extends Ln{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dl extends Ln{constructor(t=new Vt,e=new Vt,n=new Vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Vt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Ms(t,s.x,o.x,r.x),Ms(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wh extends Ln{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Ms(t,s.x,o.x,r.x),Ms(t,s.y,o.y,r.y),Ms(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Il extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Vt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],u=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return n.set(sc(a,l.x,u.x,h.x,d.x),sc(a,l.y,u.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Vt().fromArray(s))}return this}}var Qr=Object.freeze({__proto__:null,ArcCurve:dh,CatmullRomCurve3:fh,CubicBezierCurve:Rl,CubicBezierCurve3:yh,EllipseCurve:_a,LineCurve:Pl,LineCurve3:Sh,QuadraticBezierCurve:Dl,QuadraticBezierCurve3:wh,SplineCurve:Il});class bh extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],l=a.getLength(),u=l===0?0:1-r/l;return a.getPointAt(u,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let u=0;u<l.length;u++){const h=l[u];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Qr[s.type]().fromJSON(s))}return this}}class yo extends bh{constructor(t){super(),this.type="Path",this.currentPoint=new Vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Pl(this.currentPoint.clone(),new Vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new Dl(this.currentPoint.clone(),new Vt(t,e),new Vt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new Rl(this.currentPoint.clone(),new Vt(t,e),new Vt(n,s),new Vt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Il(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,l){const u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+u,e+h,n,s,o,r,a,l),this}absellipse(t,e,n,s,o,r,a,l){const u=new _a(t,e,n,s,o,r,a,l);if(this.curves.length>0){const d=u.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(u);const h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ma extends ze{constructor(t=[new Vt(0,-.5),new Vt(.5,0),new Vt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Pe(s,0,Math.PI*2);const o=[],r=[],a=[],l=[],u=[],h=1/e,d=new q,c=new Vt,f=new q,g=new q,x=new q;let m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let y=0;y<=e;y++){const M=n+y*h*s,_=Math.sin(M),T=Math.cos(M);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*_,d.y=t[w].y,d.z=t[w].x*T,r.push(d.x,d.y,d.z),c.x=y/e,c.y=w/(t.length-1),a.push(c.x,c.y);const b=l[3*w+0]*_,R=l[3*w+1],S=l[3*w+0]*T;u.push(b,R,S)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){const _=M+y*t.length,T=_,w=_+t.length,b=_+t.length+1,R=_+1;o.push(T,w,R),o.push(b,R,w)}this.setIndex(o),this.setAttribute("position",new Le(r,3)),this.setAttribute("uv",new Le(a,2)),this.setAttribute("normal",new Le(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ma(t.points,t.segments,t.phiStart,t.phiLength)}}class _i extends Ma{constructor(t=1,e=1,n=4,s=8){const o=new yo;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new _i(t.radius,t.length,t.capSegments,t.radialSegments)}}class ya extends ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],u=new q,h=new Vt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,c=3;d<=e;d++,c+=3){const f=n+d/e*s;u.x=t*Math.cos(f),u.y=t*Math.sin(f),r.push(u.x,u.y,u.z),a.push(0,0,1),h.x=(r[c]/t+1)/2,h.y=(r[c+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new Le(r,3)),this.setAttribute("normal",new Le(a,3)),this.setAttribute("uv",new Le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ya(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class oe extends ze{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const u=this;s=Math.floor(s),o=Math.floor(o);const h=[],d=[],c=[],f=[];let g=0;const x=[],m=n/2;let p=0;y(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Le(d,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(f,2));function y(){const _=new q,T=new q;let w=0;const b=(e-t)/n;for(let R=0;R<=o;R++){const S=[],v=R/o,E=v*(e-t)+t;for(let L=0;L<=s;L++){const F=L/s,O=F*l+a,k=Math.sin(O),B=Math.cos(O);T.x=E*k,T.y=-v*n+m,T.z=E*B,d.push(T.x,T.y,T.z),_.set(k,b,B).normalize(),c.push(_.x,_.y,_.z),f.push(F,1-v),S.push(g++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<o;S++){const v=x[S][R],E=x[S+1][R],L=x[S+1][R+1],F=x[S][R+1];(t>0||S!==0)&&(h.push(v,E,F),w+=3),(e>0||S!==o-1)&&(h.push(E,L,F),w+=3)}u.addGroup(p,w,0),p+=w}function M(_){const T=g,w=new Vt,b=new q;let R=0;const S=_===!0?t:e,v=_===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,m*v,0),c.push(0,v,0),f.push(.5,.5),g++;const E=g;for(let L=0;L<=s;L++){const O=L/s*l+a,k=Math.cos(O),B=Math.sin(O);b.x=S*B,b.y=m*v,b.z=S*k,d.push(b.x,b.y,b.z),c.push(0,v,0),w.x=k*.5+.5,w.y=B*.5*v+.5,f.push(w.x,w.y),g++}for(let L=0;L<s;L++){const F=T+L,O=E+L;_===!0?h.push(O,O+1,F):h.push(O+1,O,F),R+=3}u.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tn extends oe{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new tn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wo extends ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),u(n),h(),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(o.slice(),3)),this.setAttribute("uv",new Le(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const M=new q,_=new q,T=new q;for(let w=0;w<e.length;w+=3)f(e[w+0],M),f(e[w+1],_),f(e[w+2],T),l(M,_,T,y)}function l(y,M,_,T){const w=T+1,b=[];for(let R=0;R<=w;R++){b[R]=[];const S=y.clone().lerp(_,R/w),v=M.clone().lerp(_,R/w),E=w-R;for(let L=0;L<=E;L++)L===0&&R===w?b[R][L]=S:b[R][L]=S.clone().lerp(v,L/E)}for(let R=0;R<w;R++)for(let S=0;S<2*(w-R)-1;S++){const v=Math.floor(S/2);S%2===0?(c(b[R][v+1]),c(b[R+1][v]),c(b[R][v])):(c(b[R][v+1]),c(b[R+1][v+1]),c(b[R+1][v]))}}function u(y){const M=new q;for(let _=0;_<o.length;_+=3)M.x=o[_+0],M.y=o[_+1],M.z=o[_+2],M.normalize().multiplyScalar(y),o[_+0]=M.x,o[_+1]=M.y,o[_+2]=M.z}function h(){const y=new q;for(let M=0;M<o.length;M+=3){y.x=o[M+0],y.y=o[M+1],y.z=o[M+2];const _=m(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;r.push(_,1-T)}g(),d()}function d(){for(let y=0;y<r.length;y+=6){const M=r[y+0],_=r[y+2],T=r[y+4],w=Math.max(M,_,T),b=Math.min(M,_,T);w>.9&&b<.1&&(M<.2&&(r[y+0]+=1),_<.2&&(r[y+2]+=1),T<.2&&(r[y+4]+=1))}}function c(y){o.push(y.x,y.y,y.z)}function f(y,M){const _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const y=new q,M=new q,_=new q,T=new q,w=new Vt,b=new Vt,R=new Vt;for(let S=0,v=0;S<o.length;S+=9,v+=6){y.set(o[S+0],o[S+1],o[S+2]),M.set(o[S+3],o[S+4],o[S+5]),_.set(o[S+6],o[S+7],o[S+8]),w.set(r[v+0],r[v+1]),b.set(r[v+2],r[v+3]),R.set(r[v+4],r[v+5]),T.copy(y).add(M).add(_).divideScalar(3);const E=m(T);x(w,v+0,y,E),x(b,v+2,M,E),x(R,v+4,_,E)}}function x(y,M,_,T){T<0&&y.x===1&&(r[M]=y.x-1),_.x===0&&_.z===0&&(r[M]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wo(t.vertices,t.indices,t.radius,t.details)}}class ii extends wo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ii(t.radius,t.detail)}}const to=new q,eo=new q,Qo=new q,no=new wn;class Eh extends ze{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),o=Math.cos(mo*e),r=t.getIndex(),a=t.getAttribute("position"),l=r?r.count:a.count,u=[0,0,0],h=["a","b","c"],d=new Array(3),c={},f=[];for(let g=0;g<l;g+=3){r?(u[0]=r.getX(g),u[1]=r.getX(g+1),u[2]=r.getX(g+2)):(u[0]=g,u[1]=g+1,u[2]=g+2);const{a:x,b:m,c:p}=no;if(x.fromBufferAttribute(a,u[0]),m.fromBufferAttribute(a,u[1]),p.fromBufferAttribute(a,u[2]),no.getNormal(Qo),d[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let y=0;y<3;y++){const M=(y+1)%3,_=d[y],T=d[M],w=no[h[y]],b=no[h[M]],R=`${_}_${T}`,S=`${T}_${_}`;S in c&&c[S]?(Qo.dot(c[S].normal)<=o&&(f.push(w.x,w.y,w.z),f.push(b.x,b.y,b.z)),c[S]=null):R in c||(c[R]={index0:u[y],index1:u[M],normal:Qo.clone()})}}for(const g in c)if(c[g]){const{index0:x,index1:m}=c[g];to.fromBufferAttribute(a,x),eo.fromBufferAttribute(a,m),f.push(to.x,to.y,to.z),f.push(eo.x,eo.y,eo.z)}this.setAttribute("position",new Le(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Xe extends yo{constructor(t){super(t),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new yo().fromJSON(s))}return this}}class Th{static triangulate(t,e,n=2){const s=e&&e.length,o=s?e[0]*n:t.length;let r=Ll(t,0,o,n,!0);const a=[];if(!r||r.next===r.prev)return a;let l,u,h,d,c,f,g;if(s&&(r=Dh(t,e,r,n)),t.length>80*n){l=h=t[0],u=d=t[1];for(let x=n;x<o;x+=n)c=t[x],f=t[x+1],c<l&&(l=c),f<u&&(u=f),c>h&&(h=c),f>d&&(d=f);g=Math.max(h-l,d-u),g=g!==0?32767/g:0}return Es(r,a,n,l,u,g,0),a}}function Ll(i,t,e,n,s){let o,r;if(s===kh(i,t,e,n)>0)for(o=t;o<e;o+=n)r=oc(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=oc(o,i[o],i[o+1],r);return r&&bo(r,r.next)&&(As(r),r=r.next),r}function bi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(bo(e,e.next)||We(e.prev,e,e.next)===0)){if(As(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Es(i,t,e,n,s,o,r){if(!i)return;!r&&o&&Nh(i,n,s,o);let a=i,l,u;for(;i.prev!==i.next;){if(l=i.prev,u=i.next,o?Ch(i,n,s,o):Ah(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(u.i/e|0),As(i),i=u.next,a=u.next;continue}if(i=u,i===a){r?r===1?(i=Rh(bi(i),t,e),Es(i,t,e,n,s,o,2)):r===2&&Ph(i,t,e,n,s,o):Es(bi(i),t,e,n,s,o,1);break}}}function Ah(i){const t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,l=e.y,u=n.y,h=s<o?s<r?s:r:o<r?o:r,d=a<l?a<u?a:u:l<u?l:u,c=s>o?s>r?s:r:o>r?o:r,f=a>l?a>u?a:u:l>u?l:u;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=c&&g.y>=d&&g.y<=f&&Vi(s,a,o,l,r,u,g.x,g.y)&&We(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ch(i,t,e,n){const s=i.prev,o=i,r=i.next;if(We(s,o,r)>=0)return!1;const a=s.x,l=o.x,u=r.x,h=s.y,d=o.y,c=r.y,f=a<l?a<u?a:u:l<u?l:u,g=h<d?h<c?h:c:d<c?d:c,x=a>l?a>u?a:u:l>u?l:u,m=h>d?h>c?h:c:d>c?d:c,p=ta(f,g,t,e,n),y=ta(x,m,t,e,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=p&&_&&_.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&Vi(a,h,l,d,u,c,M.x,M.y)&&We(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&Vi(a,h,l,d,u,c,_.x,_.y)&&We(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&Vi(a,h,l,d,u,c,M.x,M.y)&&We(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&Vi(a,h,l,d,u,c,_.x,_.y)&&We(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Rh(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!bo(s,o)&&Ul(s,n,n.next,o)&&Ts(s,o)&&Ts(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),As(n),As(n.next),n=i=o),n=n.next}while(n!==i);return bi(n)}function Ph(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Bh(r,a)){let l=Fl(r,a);r=bi(r,r.next),l=bi(l,l.next),Es(r,t,e,n,s,o,0),Es(l,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Dh(i,t,e,n){const s=[];let o,r,a,l,u;for(o=0,r=t.length;o<r;o++)a=t[o]*n,l=o<r-1?t[o+1]*n:i.length,u=Ll(i,a,l,n,!1),u===u.next&&(u.steiner=!0),s.push(zh(u));for(s.sort(Ih),o=0;o<s.length;o++)e=Lh(s[o],e);return e}function Ih(i,t){return i.x-t.x}function Lh(i,t){const e=Uh(i,t);if(!e)return t;const n=Fl(e,i);return bi(n,n.next),bi(e,e.next)}function Uh(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const c=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(c<=o&&c>n&&(n=c,s=e.x<e.next.x?e:e.next,c===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,u=s.y;let h=1/0,d;e=s;do o>=e.x&&e.x>=l&&o!==e.x&&Vi(r<u?o:n,r,l,u,r<u?n:o,r,e.x,e.y)&&(d=Math.abs(r-e.y)/(o-e.x),Ts(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Fh(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function Fh(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function Nh(i,t,e,n){let s=i;do s.z===0&&(s.z=ta(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Oh(s)}function Oh(i){let t,e,n,s,o,r,a,l,u=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<u&&(a++,n=n.nextZ,!!n);t++);for(l=u;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,u*=2}while(r>1);return i}function ta(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function zh(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Vi(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function Bh(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Gh(i,t)&&(Ts(i,t)&&Ts(t,i)&&Hh(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||bo(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function bo(i,t){return i.x===t.x&&i.y===t.y}function Ul(i,t,e,n){const s=so(We(i,t,e)),o=so(We(i,t,n)),r=so(We(e,n,i)),a=so(We(e,n,t));return!!(s!==o&&r!==a||s===0&&io(i,e,t)||o===0&&io(i,n,t)||r===0&&io(e,i,n)||a===0&&io(e,t,n))}function io(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function so(i){return i>0?1:i<0?-1:0}function Gh(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ul(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ts(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function Hh(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Fl(i,t){const e=new ea(i.i,i.x,i.y),n=new ea(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function oc(i,t,e,n){const s=new ea(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function As(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ea(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function kh(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class si{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return si.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];rc(t),ac(n,t);let r=t.length;e.forEach(rc);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,ac(n,e[l]);const a=Th.triangulate(n,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function rc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ac(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class fn extends ze{constructor(t=new Xe([new Vt(.5,.5),new Vt(-.5,.5),new Vt(-.5,-.5),new Vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,l=t.length;a<l;a++){const u=t[a];r(u)}this.setAttribute("position",new Le(s,3)),this.setAttribute("uv",new Le(o,2)),this.computeVertexNormals();function r(a){const l=[],u=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let c=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Vh;let M,_=!1,T,w,b,R;p&&(M=p.getSpacedPoints(h),_=!0,c=!1,T=p.computeFrenetFrames(h,!1),w=new q,b=new q,R=new q),c||(m=0,f=0,g=0,x=0);const S=a.extractPoints(u);let v=S.shape;const E=S.holes;if(!si.isClockWise(v)){v=v.reverse();for(let ct=0,J=E.length;ct<J;ct++){const C=E[ct];si.isClockWise(C)&&(E[ct]=C.reverse())}}const F=si.triangulateShape(v,E),O=v;for(let ct=0,J=E.length;ct<J;ct++){const C=E[ct];v=v.concat(C)}function k(ct,J,C){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(J,C)}const B=v.length,N=F.length;function z(ct,J,C){let ut,nt,ht;const gt=ct.x-J.x,Ot=ct.y-J.y,Tt=C.x-ct.x,D=C.y-ct.y,A=gt*gt+Ot*Ot,j=gt*D-Ot*Tt;if(Math.abs(j)>Number.EPSILON){const pt=Math.sqrt(A),Mt=Math.sqrt(Tt*Tt+D*D),mt=J.x-Ot/pt,Ht=J.y+gt/pt,Pt=C.x-D/Mt,Nt=C.y+Tt/Mt,Kt=((Pt-mt)*D-(Nt-Ht)*Tt)/(gt*D-Ot*Tt);ut=mt+gt*Kt-ct.x,nt=Ht+Ot*Kt-ct.y;const yt=ut*ut+nt*nt;if(yt<=2)return new Vt(ut,nt);ht=Math.sqrt(yt/2)}else{let pt=!1;gt>Number.EPSILON?Tt>Number.EPSILON&&(pt=!0):gt<-Number.EPSILON?Tt<-Number.EPSILON&&(pt=!0):Math.sign(Ot)===Math.sign(D)&&(pt=!0),pt?(ut=-Ot,nt=gt,ht=Math.sqrt(A)):(ut=gt,nt=Ot,ht=Math.sqrt(A/2))}return new Vt(ut/ht,nt/ht)}const Z=[];for(let ct=0,J=O.length,C=J-1,ut=ct+1;ct<J;ct++,C++,ut++)C===J&&(C=0),ut===J&&(ut=0),Z[ct]=z(O[ct],O[C],O[ut]);const X=[];let H,Y=Z.concat();for(let ct=0,J=E.length;ct<J;ct++){const C=E[ct];H=[];for(let ut=0,nt=C.length,ht=nt-1,gt=ut+1;ut<nt;ut++,ht++,gt++)ht===nt&&(ht=0),gt===nt&&(gt=0),H[ut]=z(C[ut],C[ht],C[gt]);X.push(H),Y=Y.concat(H)}for(let ct=0;ct<m;ct++){const J=ct/m,C=f*Math.cos(J*Math.PI/2),ut=g*Math.sin(J*Math.PI/2)+x;for(let nt=0,ht=O.length;nt<ht;nt++){const gt=k(O[nt],Z[nt],ut);rt(gt.x,gt.y,-C)}for(let nt=0,ht=E.length;nt<ht;nt++){const gt=E[nt];H=X[nt];for(let Ot=0,Tt=gt.length;Ot<Tt;Ot++){const D=k(gt[Ot],H[Ot],ut);rt(D.x,D.y,-C)}}}const ft=g+x;for(let ct=0;ct<B;ct++){const J=c?k(v[ct],Y[ct],ft):v[ct];_?(b.copy(T.normals[0]).multiplyScalar(J.x),w.copy(T.binormals[0]).multiplyScalar(J.y),R.copy(M[0]).add(b).add(w),rt(R.x,R.y,R.z)):rt(J.x,J.y,0)}for(let ct=1;ct<=h;ct++)for(let J=0;J<B;J++){const C=c?k(v[J],Y[J],ft):v[J];_?(b.copy(T.normals[ct]).multiplyScalar(C.x),w.copy(T.binormals[ct]).multiplyScalar(C.y),R.copy(M[ct]).add(b).add(w),rt(R.x,R.y,R.z)):rt(C.x,C.y,d/h*ct)}for(let ct=m-1;ct>=0;ct--){const J=ct/m,C=f*Math.cos(J*Math.PI/2),ut=g*Math.sin(J*Math.PI/2)+x;for(let nt=0,ht=O.length;nt<ht;nt++){const gt=k(O[nt],Z[nt],ut);rt(gt.x,gt.y,d+C)}for(let nt=0,ht=E.length;nt<ht;nt++){const gt=E[nt];H=X[nt];for(let Ot=0,Tt=gt.length;Ot<Tt;Ot++){const D=k(gt[Ot],H[Ot],ut);_?rt(D.x,D.y+M[h-1].y,M[h-1].x+C):rt(D.x,D.y,d+C)}}}V(),ot();function V(){const ct=s.length/3;if(c){let J=0,C=B*J;for(let ut=0;ut<N;ut++){const nt=F[ut];vt(nt[2]+C,nt[1]+C,nt[0]+C)}J=h+m*2,C=B*J;for(let ut=0;ut<N;ut++){const nt=F[ut];vt(nt[0]+C,nt[1]+C,nt[2]+C)}}else{for(let J=0;J<N;J++){const C=F[J];vt(C[2],C[1],C[0])}for(let J=0;J<N;J++){const C=F[J];vt(C[0]+B*h,C[1]+B*h,C[2]+B*h)}}n.addGroup(ct,s.length/3-ct,0)}function ot(){const ct=s.length/3;let J=0;Q(O,J),J+=O.length;for(let C=0,ut=E.length;C<ut;C++){const nt=E[C];Q(nt,J),J+=nt.length}n.addGroup(ct,s.length/3-ct,1)}function Q(ct,J){let C=ct.length;for(;--C>=0;){const ut=C;let nt=C-1;nt<0&&(nt=ct.length-1);for(let ht=0,gt=h+m*2;ht<gt;ht++){const Ot=B*ht,Tt=B*(ht+1),D=J+ut+Ot,A=J+nt+Ot,j=J+nt+Tt,pt=J+ut+Tt;Et(D,A,j,pt)}}}function rt(ct,J,C){l.push(ct),l.push(J),l.push(C)}function vt(ct,J,C){wt(ct),wt(J),wt(C);const ut=s.length/3,nt=y.generateTopUV(n,s,ut-3,ut-2,ut-1);Ft(nt[0]),Ft(nt[1]),Ft(nt[2])}function Et(ct,J,C,ut){wt(ct),wt(J),wt(ut),wt(J),wt(C),wt(ut);const nt=s.length/3,ht=y.generateSideWallUV(n,s,nt-6,nt-3,nt-2,nt-1);Ft(ht[0]),Ft(ht[1]),Ft(ht[3]),Ft(ht[1]),Ft(ht[2]),Ft(ht[3])}function wt(ct){s.push(l[ct*3+0]),s.push(l[ct*3+1]),s.push(l[ct*3+2])}function Ft(ct){o.push(ct.x),o.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Wh(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Qr[s.type]().fromJSON(s)),new fn(n,t.options)}}const Vh={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],u=t[s*3],h=t[s*3+1];return[new Vt(o,r),new Vt(a,l),new Vt(u,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],u=t[n*3],h=t[n*3+1],d=t[n*3+2],c=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[o*3],m=t[o*3+1],p=t[o*3+2];return Math.abs(a-h)<Math.abs(r-u)?[new Vt(r,1-l),new Vt(u,1-d),new Vt(c,1-g),new Vt(x,1-p)]:[new Vt(a,1-l),new Vt(h,1-d),new Vt(f,1-g),new Vt(m,1-p)]}};function Wh(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Sa extends wo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Sa(t.radius,t.detail)}}class hn extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(s),u=a+1,h=l+1,d=t/a,c=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const y=p*c-r;for(let M=0;M<u;M++){const _=M*d-o;g.push(_,-y,0),x.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const M=y+u*p,_=y+u*(p+1),T=y+1+u*(p+1),w=y+1+u*p;f.push(M,_,w),f.push(_,T,w)}this.setIndex(f),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(x,3)),this.setAttribute("uv",new Le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Cn extends ze{constructor(t=new Xe([new Vt(0,.5),new Vt(-.5,-.5),new Vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],o=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)u(t);else for(let h=0;h<t.length;h++)u(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Le(s,3)),this.setAttribute("normal",new Le(o,3)),this.setAttribute("uv",new Le(r,2));function u(h){const d=s.length/3,c=h.extractPoints(e);let f=c.shape;const g=c.holes;si.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];si.isClockWise(y)===!0&&(g[m]=y.reverse())}const x=si.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){const y=f[m];s.push(y.x,y.y,0),o.push(0,0,1),r.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){const y=x[m],M=y[0]+d,_=y[1]+d,T=y[2]+d;n.push(M,_,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Xh(e,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}return new Cn(n,t.curveSegments)}}function Xh(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Je extends ze{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let u=0;const h=[],d=new q,c=new q,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const y=[],M=p/n;let _=0;p===0&&r===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){const w=T/e;d.x=-t*Math.cos(s+w*o)*Math.sin(r+M*a),d.y=t*Math.cos(r+M*a),d.z=t*Math.sin(s+w*o)*Math.sin(r+M*a),g.push(d.x,d.y,d.z),c.copy(d).normalize(),x.push(c.x,c.y,c.z),m.push(w+_,1-M),y.push(u++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const M=h[p][y+1],_=h[p][y],T=h[p+1][y],w=h[p+1][y+1];(p!==0||r>0)&&f.push(M,_,w),(p!==n-1||l<Math.PI)&&f.push(_,T,w)}this.setIndex(f),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(x,3)),this.setAttribute("uv",new Le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Je(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class es extends ze{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],l=[],u=[],h=new q,d=new q,c=new q;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const x=g/s*o,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),c.subVectors(d,h).normalize(),l.push(c.x,c.y,c.z),u.push(g/s),u.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;r.push(x,m,y),r.push(m,p,y)}this.setIndex(r),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new es(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Rt extends as{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Yh extends as{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class qh extends as{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const cc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class $h{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,l;const u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return u.push(h,d),this},this.removeHandler=function(h){const d=u.indexOf(h);return d!==-1&&u.splice(d,2),this},this.getHandler=function(h){for(let d=0,c=u.length;d<c;d+=2){const f=u[d],g=u[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const Zh=new $h;class wa{constructor(t){this.manager=t!==void 0?t:Zh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}wa.DEFAULT_MATERIAL_NAME="__DEFAULT";class Jh extends wa{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=cc.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=bs("img");function l(){h(),cc.add(t,this),e&&e(this),o.manager.itemEnd(t)}function u(d){h(),s&&s(d),o.manager.itemError(t),o.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class Kh extends wa{constructor(t){super(t)}load(t,e,n,s){const o=new rn,r=new Jh(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class ba extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class jh extends ba{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const tr=new Be,lc=new q,uc=new q;class Nl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xa,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;lc.setFromMatrixPosition(t.matrixWorld),e.position.copy(lc),uc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uc),e.updateMatrixWorld(),tr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const hc=new Be,xs=new q,er=new q;class Qh extends Nl{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Vt(4,2),this._viewportCount=6,this._viewports=[new He(2,1,1,1),new He(0,1,1,1),new He(3,1,1,1),new He(1,1,1,1),new He(3,0,1,1),new He(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),xs.setFromMatrixPosition(t.matrixWorld),n.position.copy(xs),er.copy(n.position),er.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(er),n.updateMatrixWorld(),s.makeTranslation(-xs.x,-xs.y,-xs.z),hc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hc)}}class Ei extends ba{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ol extends El{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=u*this.view.offsetX,r=o+u*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class td extends Nl{constructor(){super(new Ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ed extends ba{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new td}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class nd extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const dc=new Be;class id{constructor(t,e,n=0,s=1/0){this.ray=new fa(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new pa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return dc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dc),this}intersectObject(t,e=!0,n=[]){return na(t,this,n,e),n.sort(fc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)na(t[s],this,n,e);return n.sort(fc),n}}function fc(i,t){return i.distance-t.distance}function na(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)na(o[r],t,e,!0)}}function pc(i,t,e,n){const s=sd(n);switch(e){case hl:return i*t;case fl:return i*t;case pl:return i*t*2;case ca:return i*t/s.components*s.byteLength;case la:return i*t/s.components*s.byteLength;case ml:return i*t*2/s.components*s.byteLength;case ua:return i*t*2/s.components*s.byteLength;case dl:return i*t*3/s.components*s.byteLength;case An:return i*t*4/s.components*s.byteLength;case ha:return i*t*4/s.components*s.byteLength;case lo:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ho:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ar:case Rr:return Math.max(i,16)*Math.max(t,8)/4;case Tr:case Cr:return Math.max(i,8)*Math.max(t,8)/2;case Pr:case Dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ur:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Nr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Or:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Br:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gr:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yr:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case po:case qr:case $r:return Math.ceil(i/4)*Math.ceil(t/4)*16;case gl:case Zr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jr:case Kr:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sd(i){switch(i){case Wn:case cl:return{byteLength:1,components:1};case ws:case ll:case Cs:return{byteLength:2,components:1};case ra:case aa:return{byteLength:2,components:4};case Si:case oa:case Dn:return{byteLength:4,components:1};case ul:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sa);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zl(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function od(i){const t=new WeakMap;function e(a,l){const u=a.array,h=a.usage,d=u.byteLength,c=i.createBuffer();i.bindBuffer(l,c),i.bufferData(l,u,h),a.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,u){const h=l.array,d=l.updateRanges;if(i.bindBuffer(u,a),d.length===0)i.bufferSubData(u,0,h);else{d.sort((f,g)=>f.start-g.start);let c=0;for(let f=1;f<d.length;f++){const g=d[c],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++c,d[c]=x)}d.length=c+1;for(let f=0,g=d.length;f<g;f++){const x=d[f];i.bufferSubData(u,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=t.get(a);if(u===void 0)t.set(a,e(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,l),u.version=a.version}}return{get:s,remove:o,update:r}}var rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ad=`#ifdef USE_ALPHAHASH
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
#endif`,cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dd=`#ifdef USE_AOMAP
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
#endif`,fd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pd=`#ifdef USE_BATCHING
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
#endif`,md=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_d=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vd=`#ifdef USE_IRIDESCENCE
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
#endif`,Md=`#ifdef USE_BUMPMAP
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
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rd=`#define PI 3.141592653589793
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
} // validated`,Pd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dd=`vec3 transformedNormal = objectNormal;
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
#endif`,Id=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ld=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Od=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zd=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qd=`#ifdef USE_GRADIENTMAP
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
}`,$d=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kd=`uniform bool receiveShadow;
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
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ef=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sf=`PhysicalMaterial material;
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
#endif`,of=`struct PhysicalMaterial {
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
}`,rf=`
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
#endif`,af=`#if defined( RE_IndirectDiffuse )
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
#endif`,cf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,df=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ff=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gf=`#if defined( USE_POINTS_UV )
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
#endif`,xf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_f=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sf=`#ifdef USE_MORPHTARGETS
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
#endif`,wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ef=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rf=`#ifdef USE_NORMALMAP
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
#endif`,Pf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Df=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,If=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ff=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Of=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xf=`float getShadowMask() {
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
}`,Yf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qf=`#ifdef USE_SKINNING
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
#endif`,$f=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zf=`#ifdef USE_SKINNING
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
#endif`,Jf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t0=`#ifdef USE_TRANSMISSION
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
#endif`,e0=`#ifdef USE_TRANSMISSION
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const r0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a0=`uniform sampler2D t2D;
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`#include <common>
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
}`,f0=`#if DEPTH_PACKING == 3200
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
}`,p0=`#define DISTANCE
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
}`,m0=`#define DISTANCE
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`uniform float scale;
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
}`,v0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,y0=`uniform vec3 diffuse;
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
}`,S0=`#define LAMBERT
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
}`,w0=`#define LAMBERT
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
}`,b0=`#define MATCAP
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
}`,E0=`#define MATCAP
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
}`,T0=`#define NORMAL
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
}`,A0=`#define NORMAL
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
}`,C0=`#define PHONG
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
}`,R0=`#define PHONG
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
}`,P0=`#define STANDARD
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
}`,D0=`#define STANDARD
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
}`,I0=`#define TOON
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
}`,L0=`#define TOON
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
}`,U0=`uniform float size;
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
}`,F0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,O0=`uniform vec3 color;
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
}`,z0=`uniform float rotation;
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
}`,B0=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:rd,alphahash_pars_fragment:ad,alphamap_fragment:cd,alphamap_pars_fragment:ld,alphatest_fragment:ud,alphatest_pars_fragment:hd,aomap_fragment:dd,aomap_pars_fragment:fd,batching_pars_vertex:pd,batching_vertex:md,begin_vertex:gd,beginnormal_vertex:xd,bsdfs:_d,iridescence_fragment:vd,bumpmap_pars_fragment:Md,clipping_planes_fragment:yd,clipping_planes_pars_fragment:Sd,clipping_planes_pars_vertex:wd,clipping_planes_vertex:bd,color_fragment:Ed,color_pars_fragment:Td,color_pars_vertex:Ad,color_vertex:Cd,common:Rd,cube_uv_reflection_fragment:Pd,defaultnormal_vertex:Dd,displacementmap_pars_vertex:Id,displacementmap_vertex:Ld,emissivemap_fragment:Ud,emissivemap_pars_fragment:Fd,colorspace_fragment:Nd,colorspace_pars_fragment:Od,envmap_fragment:zd,envmap_common_pars_fragment:Bd,envmap_pars_fragment:Gd,envmap_pars_vertex:Hd,envmap_physical_pars_fragment:jd,envmap_vertex:kd,fog_vertex:Vd,fog_pars_vertex:Wd,fog_fragment:Xd,fog_pars_fragment:Yd,gradientmap_pars_fragment:qd,lightmap_pars_fragment:$d,lights_lambert_fragment:Zd,lights_lambert_pars_fragment:Jd,lights_pars_begin:Kd,lights_toon_fragment:Qd,lights_toon_pars_fragment:tf,lights_phong_fragment:ef,lights_phong_pars_fragment:nf,lights_physical_fragment:sf,lights_physical_pars_fragment:of,lights_fragment_begin:rf,lights_fragment_maps:af,lights_fragment_end:cf,logdepthbuf_fragment:lf,logdepthbuf_pars_fragment:uf,logdepthbuf_pars_vertex:hf,logdepthbuf_vertex:df,map_fragment:ff,map_pars_fragment:pf,map_particle_fragment:mf,map_particle_pars_fragment:gf,metalnessmap_fragment:xf,metalnessmap_pars_fragment:_f,morphinstance_vertex:vf,morphcolor_vertex:Mf,morphnormal_vertex:yf,morphtarget_pars_vertex:Sf,morphtarget_vertex:wf,normal_fragment_begin:bf,normal_fragment_maps:Ef,normal_pars_fragment:Tf,normal_pars_vertex:Af,normal_vertex:Cf,normalmap_pars_fragment:Rf,clearcoat_normal_fragment_begin:Pf,clearcoat_normal_fragment_maps:Df,clearcoat_pars_fragment:If,iridescence_pars_fragment:Lf,opaque_fragment:Uf,packing:Ff,premultiplied_alpha_fragment:Nf,project_vertex:Of,dithering_fragment:zf,dithering_pars_fragment:Bf,roughnessmap_fragment:Gf,roughnessmap_pars_fragment:Hf,shadowmap_pars_fragment:kf,shadowmap_pars_vertex:Vf,shadowmap_vertex:Wf,shadowmask_pars_fragment:Xf,skinbase_vertex:Yf,skinning_pars_vertex:qf,skinning_vertex:$f,skinnormal_vertex:Zf,specularmap_fragment:Jf,specularmap_pars_fragment:Kf,tonemapping_fragment:jf,tonemapping_pars_fragment:Qf,transmission_fragment:t0,transmission_pars_fragment:e0,uv_pars_fragment:n0,uv_pars_vertex:i0,uv_vertex:s0,worldpos_vertex:o0,background_vert:r0,background_frag:a0,backgroundCube_vert:c0,backgroundCube_frag:l0,cube_vert:u0,cube_frag:h0,depth_vert:d0,depth_frag:f0,distanceRGBA_vert:p0,distanceRGBA_frag:m0,equirect_vert:g0,equirect_frag:x0,linedashed_vert:_0,linedashed_frag:v0,meshbasic_vert:M0,meshbasic_frag:y0,meshlambert_vert:S0,meshlambert_frag:w0,meshmatcap_vert:b0,meshmatcap_frag:E0,meshnormal_vert:T0,meshnormal_frag:A0,meshphong_vert:C0,meshphong_frag:R0,meshphysical_vert:P0,meshphysical_frag:D0,meshtoon_vert:I0,meshtoon_frag:L0,points_vert:U0,points_frag:F0,shadow_vert:N0,shadow_frag:O0,sprite_vert:z0,sprite_frag:B0},$t={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Te}},envmap:{envMap:{value:null},envMapRotation:{value:new Te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Te},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0},uvTransform:{value:new Te}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}}},Rn={basic:{uniforms:un([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:un([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:un([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:un([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:un([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:un([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:un([$t.points,$t.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:un([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:un([$t.common,$t.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:un([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:un([$t.sprite,$t.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Te}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distanceRGBA:{uniforms:un([$t.common,$t.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distanceRGBA_vert,fragmentShader:Ae.distanceRGBA_frag},shadow:{uniforms:un([$t.lights,$t.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};Rn.physical={uniforms:un([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Te},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Te},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Te},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Te},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Te},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Te}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};const oo={r:0,b:0,g:0},di=new In,G0=new Be;function H0(i,t,e,n,s,o,r){const a=new Ce(0);let l=o===!0?0:1,u,h,d=null,c=0,f=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function x(M){let _=!1;const T=g(M);T===null?p(a,l):T&&T.isColor&&(p(T,1),_=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,_){const T=g(_);T&&(T.isCubeTexture||T.mapping===So)?(h===void 0&&(h=new W(new ce(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:ts(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),di.copy(_.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(G0.makeRotationFromEuler(di)),h.material.toneMapped=Ue.getTransfer(T.colorSpace)!==Ge,(d!==T||c!==T.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=T,c=T.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(u===void 0&&(u=new W(new hn(2,2),new Xn({name:"BackgroundMaterial",uniforms:ts(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=T,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.toneMapped=Ue.getTransfer(T.colorSpace)!==Ge,T.matrixAutoUpdate===!0&&T.updateMatrix(),u.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||c!==T.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=T,c=T.version,f=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null))}function p(M,_){M.getRGB(oo,bl(i)),n.buffers.color.setClear(oo.r,oo.g,oo.b,_,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:x,addToRenderList:m,dispose:y}}function k0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null);let o=s,r=!1;function a(v,E,L,F,O){let k=!1;const B=d(F,L,E);o!==B&&(o=B,u(o.object)),k=f(v,F,L,O),k&&g(v,F,L,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(k||r)&&(r=!1,_(v,E,L,F),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function u(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,E,L){const F=L.wireframe===!0;let O=n[v.id];O===void 0&&(O={},n[v.id]=O);let k=O[E.id];k===void 0&&(k={},O[E.id]=k);let B=k[F];return B===void 0&&(B=c(l()),k[F]=B),B}function c(v){const E=[],L=[],F=[];for(let O=0;O<e;O++)E[O]=0,L[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:L,attributeDivisors:F,object:v,attributes:{},index:null}}function f(v,E,L,F){const O=o.attributes,k=E.attributes;let B=0;const N=L.getAttributes();for(const z in N)if(N[z].location>=0){const X=O[z];let H=k[z];if(H===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(H=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(H=v.instanceColor)),X===void 0||X.attribute!==H||H&&X.data!==H.data)return!0;B++}return o.attributesNum!==B||o.index!==F}function g(v,E,L,F){const O={},k=E.attributes;let B=0;const N=L.getAttributes();for(const z in N)if(N[z].location>=0){let X=k[z];X===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(X=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(X=v.instanceColor));const H={};H.attribute=X,X&&X.data&&(H.data=X.data),O[z]=H,B++}o.attributes=O,o.attributesNum=B,o.index=F}function x(){const v=o.newAttributes;for(let E=0,L=v.length;E<L;E++)v[E]=0}function m(v){p(v,0)}function p(v,E){const L=o.newAttributes,F=o.enabledAttributes,O=o.attributeDivisors;L[v]=1,F[v]===0&&(i.enableVertexAttribArray(v),F[v]=1),O[v]!==E&&(i.vertexAttribDivisor(v,E),O[v]=E)}function y(){const v=o.newAttributes,E=o.enabledAttributes;for(let L=0,F=E.length;L<F;L++)E[L]!==v[L]&&(i.disableVertexAttribArray(L),E[L]=0)}function M(v,E,L,F,O,k,B){B===!0?i.vertexAttribIPointer(v,E,L,O,k):i.vertexAttribPointer(v,E,L,F,O,k)}function _(v,E,L,F){x();const O=F.attributes,k=L.getAttributes(),B=E.defaultAttributeValues;for(const N in k){const z=k[N];if(z.location>=0){let Z=O[N];if(Z===void 0&&(N==="instanceMatrix"&&v.instanceMatrix&&(Z=v.instanceMatrix),N==="instanceColor"&&v.instanceColor&&(Z=v.instanceColor)),Z!==void 0){const X=Z.normalized,H=Z.itemSize,Y=t.get(Z);if(Y===void 0)continue;const ft=Y.buffer,V=Y.type,ot=Y.bytesPerElement,Q=V===i.INT||V===i.UNSIGNED_INT||Z.gpuType===oa;if(Z.isInterleavedBufferAttribute){const rt=Z.data,vt=rt.stride,Et=Z.offset;if(rt.isInstancedInterleavedBuffer){for(let wt=0;wt<z.locationSize;wt++)p(z.location+wt,rt.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let wt=0;wt<z.locationSize;wt++)m(z.location+wt);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let wt=0;wt<z.locationSize;wt++)M(z.location+wt,H/z.locationSize,V,X,vt*ot,(Et+H/z.locationSize*wt)*ot,Q)}else{if(Z.isInstancedBufferAttribute){for(let rt=0;rt<z.locationSize;rt++)p(z.location+rt,Z.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let rt=0;rt<z.locationSize;rt++)m(z.location+rt);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let rt=0;rt<z.locationSize;rt++)M(z.location+rt,H/z.locationSize,V,X,H*ot,H/z.locationSize*rt*ot,Q)}}else if(B!==void 0){const X=B[N];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(z.location,X);break;case 3:i.vertexAttrib3fv(z.location,X);break;case 4:i.vertexAttrib4fv(z.location,X);break;default:i.vertexAttrib1fv(z.location,X)}}}}y()}function T(){R();for(const v in n){const E=n[v];for(const L in E){const F=E[L];for(const O in F)h(F[O].object),delete F[O];delete E[L]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;const E=n[v.id];for(const L in E){const F=E[L];for(const O in F)h(F[O].object),delete F[O];delete E[L]}delete n[v.id]}function b(v){for(const E in n){const L=n[E];if(L[v.id]===void 0)continue;const F=L[v.id];for(const O in F)h(F[O].object),delete F[O];delete L[v.id]}}function R(){S(),r=!0,o!==s&&(o=s,u(o.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function V0(i,t,e){let n;function s(u){n=u}function o(u,h){i.drawArrays(n,u,h),e.update(h,n,1)}function r(u,h,d){d!==0&&(i.drawArraysInstanced(n,u,h,d),e.update(h,n,d))}function a(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function l(u,h,d,c){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u.length;g++)r(u[g],h[g],c[g]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,h,0,c,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*c[x];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function W0(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(b){return!(b!==An&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const R=b===Cs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Wn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Dn&&!R)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);const d=e.logarithmicDepthBuffer===!0,c=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reverseDepthBuffer:c,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:T,maxSamples:w}}function X0(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new mi,a=new Te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,c){const f=d.length!==0||c||n!==0||s;return s=c,n=d.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,c){e=h(d,c,0)},this.setState=function(d,c,f){const g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||o&&!m)o?h(null):u();else{const y=o?0:n,M=y*4;let _=p.clippingState||null;l.value=_,_=h(g,c,M,f);for(let T=0;T!==M;++T)_[T]=e[T];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,c,f,g){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=f+x*4,y=c.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=f;M!==x;++M,_+=4)r.copy(d[M]).applyMatrix4(y,a),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Y0(i){let t=new WeakMap;function e(r,a){return a===wr?r.mapping=Zi:a===br&&(r.mapping=Ji),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===wr||a===br)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const u=new ih(l.height);return u.fromEquirectangularTexture(i,r),t.set(r,u),r.addEventListener("dispose",s),e(u.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Wi=4,mc=[.125,.215,.35,.446,.526,.582],vi=20,nr=new Ol,gc=new Ce;let ir=null,sr=0,or=0,rr=!1;const gi=(1+Math.sqrt(5))/2,Gi=1/gi,xc=[new q(-gi,Gi,0),new q(gi,Gi,0),new q(-Gi,0,gi),new q(Gi,0,gi),new q(0,gi,-Gi),new q(0,gi,Gi),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],q0=new q;class _c{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:a=q0}=o;ir=this._renderer.getRenderTarget(),sr=this._renderer.getActiveCubeFace(),or=this._renderer.getActiveMipmapLevel(),rr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ir,sr,or),this._renderer.xr.enabled=rr,t.scissorTest=!1,ro(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zi||t.mapping===Ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ir=this._renderer.getRenderTarget(),sr=this._renderer.getActiveCubeFace(),or=this._renderer.getActiveMipmapLevel(),rr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:Cs,format:An,colorSpace:Qi,depthBuffer:!1},s=vc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vc(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$0(o)),this._blurMaterial=Z0(o,t,e)}return s}_compileMaterial(t){const e=new W(this._lodPlanes[0],t);this._renderer.compile(e,nr)}_sceneToCubeUV(t,e,n,s,o){const l=new Mn(90,1,e,n),u=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,c=d.autoClear,f=d.toneMapping;d.getClearColor(gc),d.toneMapping=ni,d.autoClear=!1;const g=new ma({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),x=new W(new ce,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(gc),m=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(l.up.set(0,u[y],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+h[y],o.y,o.z)):M===1?(l.up.set(0,0,u[y]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+h[y],o.z)):(l.up.set(0,u[y],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+h[y]));const _=this._cubeSize;ro(s,M*_,y>2?_:0,_,_),d.setRenderTarget(s),m&&d.render(x,l),d.render(t,l)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=f,d.autoClear=c,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Zi||t.mapping===Ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mc());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new W(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;ro(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,nr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=xc[(s-o-1)%xc.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const l=this._renderer,u=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new W(this._lodPlanes[s],u),c=u.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*vi-1),x=o/g,m=isFinite(o)?1+Math.floor(h*x):vi;m>vi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vi}`);const p=[];let y=0;for(let b=0;b<vi;++b){const R=b/x,S=Math.exp(-R*R/2);p.push(S),b===0?y+=S:b<m&&(y+=2*S)}for(let b=0;b<p.length;b++)p[b]=p[b]/y;c.envMap.value=t.texture,c.samples.value=m,c.weights.value=p,c.latitudinal.value=r==="latitudinal",a&&(c.poleAxis.value=a);const{_lodMax:M}=this;c.dTheta.value=g,c.mipInt.value=M-n;const _=this._sizeLods[s],T=3*_*(s>M-Wi?s-M+Wi:0),w=4*(this._cubeSize-_);ro(e,T,w,3*_,2*_),l.setRenderTarget(e),l.render(d,nr)}}function $0(i){const t=[],e=[],n=[];let s=i;const o=i-Wi+1+mc.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>i-Wi?l=mc[r-i+Wi-1]:r===0&&(l=0),n.push(l);const u=1/(a-2),h=-u,d=1+u,c=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),M=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let w=0;w<f;w++){const b=w%3*2/3-1,R=w>2?0:-1,S=[b,R,0,b+2/3,R,0,b+2/3,R+1,0,b,R,0,b+2/3,R+1,0,b,R+1,0];y.set(S,x*g*w),M.set(c,m*g*w);const v=[w,w,w,w,w,w];_.set(v,p*g*w)}const T=new ze;T.setAttribute("position",new De(y,x)),T.setAttribute("uv",new De(M,m)),T.setAttribute("faceIndex",new De(_,p)),t.push(T),s>Wi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function vc(i,t,e){const n=new wi(i,t,e);return n.texture.mapping=So,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ro(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Z0(i,t,e){const n=new Float32Array(vi),s=new q(0,1,0);return new Xn({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ea(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Mc(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ea(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function yc(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ea(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Ea(){return`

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
	`}function J0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,u=l===wr||l===br,h=l===Zi||l===Ji;if(u||h){let d=t.get(a);const c=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==c)return e===null&&(e=new _c(i)),d=u?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return u&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new _c(i)),d=u?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let l=0;const u=6;for(let h=0;h<u;h++)a[h]!==void 0&&l++;return l===u}function o(a){const l=a.target;l.removeEventListener("dispose",o);const u=t.get(l);u!==void 0&&(t.delete(l),u.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function K0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&pi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function j0(i,t,e,n){const s={},o=new WeakMap;function r(d){const c=d.target;c.index!==null&&t.remove(c.index);for(const g in c.attributes)t.remove(c.attributes[g]);c.removeEventListener("dispose",r),delete s[c.id];const f=o.get(c);f&&(t.remove(f),o.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function a(d,c){return s[c.id]===!0||(c.addEventListener("dispose",r),s[c.id]=!0,e.memory.geometries++),c}function l(d){const c=d.attributes;for(const f in c)t.update(c[f],i.ARRAY_BUFFER)}function u(d){const c=[],f=d.index,g=d.attributes.position;let x=0;if(f!==null){const y=f.array;x=f.version;for(let M=0,_=y.length;M<_;M+=3){const T=y[M+0],w=y[M+1],b=y[M+2];c.push(T,w,w,b,b,T)}}else if(g!==void 0){const y=g.array;x=g.version;for(let M=0,_=y.length/3-1;M<_;M+=3){const T=M+0,w=M+1,b=M+2;c.push(T,w,w,b,b,T)}}else return;const m=new(vl(c)?wl:Sl)(c,1);m.version=x;const p=o.get(d);p&&t.remove(p),o.set(d,m)}function h(d){const c=o.get(d);if(c){const f=d.index;f!==null&&c.version<f.version&&u(d)}else u(d);return o.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Q0(i,t,e){let n;function s(c){n=c}let o,r;function a(c){o=c.type,r=c.bytesPerElement}function l(c,f){i.drawElements(n,f,o,c*r),e.update(f,n,1)}function u(c,f,g){g!==0&&(i.drawElementsInstanced(n,f,o,c*r,g),e.update(f,n,g))}function h(c,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,c,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(c,f,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<c.length;p++)u(c[p]/r,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,o,c,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function tp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ep(i,t,e){const n=new WeakMap,s=new He;function o(r,a,l){const u=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let c=n.get(a);if(c===void 0||c.count!==d){let v=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var f=v;c!==void 0&&c.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let T=a.attributes.position.count*_,w=1;T>t.maxTextureSize&&(w=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const b=new Float32Array(T*w*4*d),R=new Ml(b,T,w,d);R.type=Dn,R.needsUpdate=!0;const S=_*4;for(let E=0;E<d;E++){const L=p[E],F=y[E],O=M[E],k=T*w*4*E;for(let B=0;B<L.count;B++){const N=B*S;g===!0&&(s.fromBufferAttribute(L,B),b[k+N+0]=s.x,b[k+N+1]=s.y,b[k+N+2]=s.z,b[k+N+3]=0),x===!0&&(s.fromBufferAttribute(F,B),b[k+N+4]=s.x,b[k+N+5]=s.y,b[k+N+6]=s.z,b[k+N+7]=0),m===!0&&(s.fromBufferAttribute(O,B),b[k+N+8]=s.x,b[k+N+9]=s.y,b[k+N+10]=s.z,b[k+N+11]=O.itemSize===4?s.w:1)}}c={count:d,texture:R,size:new Vt(T,w)},n.set(a,c),a.addEventListener("dispose",v)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<u.length;m++)g+=u[m];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:o}}function np(i,t,e,n){let s=new WeakMap;function o(l){const u=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==u&&(t.update(d),s.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){const c=l.skeleton;s.get(c)!==u&&(c.update(),s.set(c,u))}return d}function r(){s=new WeakMap}function a(l){const u=l.target;u.removeEventListener("dispose",a),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:r}}const Bl=new rn,Sc=new Cl(1,1),Gl=new Ml,Hl=new Gu,kl=new Tl,wc=[],bc=[],Ec=new Float32Array(16),Tc=new Float32Array(9),Ac=new Float32Array(4);function cs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=wc[s];if(o===void 0&&(o=new Float32Array(s),wc[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Eo(i,t){let e=bc[t];e===void 0&&(e=new Int32Array(t),bc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ip(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function sp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function op(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function rp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function ap(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Ac.set(n),i.uniformMatrix2fv(this.addr,!1,Ac),nn(e,n)}}function cp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Tc.set(n),i.uniformMatrix3fv(this.addr,!1,Tc),nn(e,n)}}function lp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Ec.set(n),i.uniformMatrix4fv(this.addr,!1,Ec),nn(e,n)}}function up(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function hp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function dp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function fp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function pp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function mp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function gp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function xp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function _p(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Sc.compareFunction=_l,o=Sc):o=Bl,e.setTexture2D(t||o,s)}function vp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hl,s)}function Mp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||kl,s)}function yp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gl,s)}function Sp(i){switch(i){case 5126:return ip;case 35664:return sp;case 35665:return op;case 35666:return rp;case 35674:return ap;case 35675:return cp;case 35676:return lp;case 5124:case 35670:return up;case 35667:case 35671:return hp;case 35668:case 35672:return dp;case 35669:case 35673:return fp;case 5125:return pp;case 36294:return mp;case 36295:return gp;case 36296:return xp;case 35678:case 36198:case 36298:case 36306:case 35682:return _p;case 35679:case 36299:case 36307:return vp;case 35680:case 36300:case 36308:case 36293:return Mp;case 36289:case 36303:case 36311:case 36292:return yp}}function wp(i,t){i.uniform1fv(this.addr,t)}function bp(i,t){const e=cs(t,this.size,2);i.uniform2fv(this.addr,e)}function Ep(i,t){const e=cs(t,this.size,3);i.uniform3fv(this.addr,e)}function Tp(i,t){const e=cs(t,this.size,4);i.uniform4fv(this.addr,e)}function Ap(i,t){const e=cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Cp(i,t){const e=cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Rp(i,t){const e=cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Pp(i,t){i.uniform1iv(this.addr,t)}function Dp(i,t){i.uniform2iv(this.addr,t)}function Ip(i,t){i.uniform3iv(this.addr,t)}function Lp(i,t){i.uniform4iv(this.addr,t)}function Up(i,t){i.uniform1uiv(this.addr,t)}function Fp(i,t){i.uniform2uiv(this.addr,t)}function Np(i,t){i.uniform3uiv(this.addr,t)}function Op(i,t){i.uniform4uiv(this.addr,t)}function zp(i,t,e){const n=this.cache,s=t.length,o=Eo(e,s);en(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Bl,o[r])}function Bp(i,t,e){const n=this.cache,s=t.length,o=Eo(e,s);en(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Hl,o[r])}function Gp(i,t,e){const n=this.cache,s=t.length,o=Eo(e,s);en(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||kl,o[r])}function Hp(i,t,e){const n=this.cache,s=t.length,o=Eo(e,s);en(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Gl,o[r])}function kp(i){switch(i){case 5126:return wp;case 35664:return bp;case 35665:return Ep;case 35666:return Tp;case 35674:return Ap;case 35675:return Cp;case 35676:return Rp;case 5124:case 35670:return Pp;case 35667:case 35671:return Dp;case 35668:case 35672:return Ip;case 35669:case 35673:return Lp;case 5125:return Up;case 36294:return Fp;case 36295:return Np;case 36296:return Op;case 35678:case 36198:case 36298:case 36306:case 35682:return zp;case 35679:case 36299:case 36307:return Bp;case 35680:case 36300:case 36308:case 36293:return Gp;case 36289:case 36303:case 36311:case 36292:return Hp}}class Vp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sp(e.type)}}class Wp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kp(e.type)}}class Xp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const ar=/(\w+)(\])?(\[|\.)?/g;function Cc(i,t){i.seq.push(t),i.map[t.id]=t}function Yp(i,t,e){const n=i.name,s=n.length;for(ar.lastIndex=0;;){const o=ar.exec(n),r=ar.lastIndex;let a=o[1];const l=o[2]==="]",u=o[3];if(l&&(a=a|0),u===void 0||u==="["&&r+2===s){Cc(e,u===void 0?new Vp(a,i,t):new Wp(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Xp(a),Cc(e,d)),e=d}}}class go{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Yp(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Rc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const qp=37297;let $p=0;function Zp(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Pc=new Te;function Jp(i){Ue._getMatrix(Pc,Ue.workingColorSpace,i);const t=`mat3( ${Pc.elements.map(e=>e.toFixed(4))} )`;switch(Ue.getTransfer(i)){case xo:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Dc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Zp(i.getShaderSource(t),r)}else return s}function Kp(i,t){const e=Jp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function jp(i,t){let e;switch(t){case fu:e="Linear";break;case pu:e="Reinhard";break;case mu:e="Cineon";break;case rl:e="ACESFilmic";break;case xu:e="AgX";break;case _u:e="Neutral";break;case gu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ao=new q;function Qp(){Ue.getLuminanceCoefficients(ao);const i=ao.x.toFixed(4),t=ao.y.toFixed(4),e=ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function em(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function nm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function vs(i){return i!==""}function Ic(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const im=/^[ \t]*#include +<([\w\d./]+)>/gm;function ia(i){return i.replace(im,om)}const sm=new Map;function om(i,t){let e=Ae[t];if(e===void 0){const n=sm.get(t);if(n!==void 0)e=Ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ia(e)}const rm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uc(i){return i.replace(rm,am)}function am(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Fc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function cm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===il?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===sl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bn&&(t="SHADOWMAP_TYPE_VSM"),t}function lm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Zi:case Ji:t="ENVMAP_TYPE_CUBE";break;case So:t="ENVMAP_TYPE_CUBE_UV";break}return t}function um(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ji:t="ENVMAP_MODE_REFRACTION";break}return t}function hm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ol:t="ENVMAP_BLENDING_MULTIPLY";break;case hu:t="ENVMAP_BLENDING_MIX";break;case du:t="ENVMAP_BLENDING_ADD";break}return t}function dm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function fm(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=cm(e),u=lm(e),h=um(e),d=hm(e),c=dm(e),f=tm(e),g=em(o),x=s.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vs).join(`
`),p.length>0&&(p+=`
`)):(m=[Fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),p=[Fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?Ae.tonemapping_pars_fragment:"",e.toneMapping!==ni?jp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,Kp("linearToOutputTexel",e.outputColorSpace),Qp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vs).join(`
`)),r=ia(r),r=Ic(r,e),r=Lc(r,e),a=ia(a),a=Ic(a,e),a=Lc(a,e),r=Uc(r),a=Uc(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===La?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===La?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+m+r,_=y+p+a,T=Rc(s,s.VERTEX_SHADER,M),w=Rc(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(E){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(x).trim(),F=s.getShaderInfoLog(T).trim(),O=s.getShaderInfoLog(w).trim();let k=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,w);else{const N=Dc(s,T,"vertex"),z=Dc(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+N+`
`+z)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(F===""||O==="")&&(B=!1);B&&(E.diagnostics={runnable:k,programLog:L,vertexShader:{log:F,prefix:m},fragmentShader:{log:O,prefix:p}})}s.deleteShader(T),s.deleteShader(w),R=new go(s,x),S=nm(s,x)}let R;this.getUniforms=function(){return R===void 0&&b(this),R};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,qp)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$p++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=w,this}let pm=0;class mm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new gm(t),e.set(t,n)),n}}class gm{constructor(t){this.id=pm++,this.code=t,this.usedTimes=0}}function xm(i,t,e,n,s,o,r){const a=new pa,l=new mm,u=new Set,h=[],d=s.logarithmicDepthBuffer,c=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return u.add(S),S===0?"uv":`uv${S}`}function m(S,v,E,L,F){const O=L.fog,k=F.geometry,B=S.isMeshStandardMaterial?L.environment:null,N=(S.isMeshStandardMaterial?e:t).get(S.envMap||B),z=N&&N.mapping===So?N.image.height:null,Z=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const X=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,H=X!==void 0?X.length:0;let Y=0;k.morphAttributes.position!==void 0&&(Y=1),k.morphAttributes.normal!==void 0&&(Y=2),k.morphAttributes.color!==void 0&&(Y=3);let ft,V,ot,Q;if(Z){const Gt=Rn[Z];ft=Gt.vertexShader,V=Gt.fragmentShader}else ft=S.vertexShader,V=S.fragmentShader,l.update(S),ot=l.getVertexShaderID(S),Q=l.getFragmentShaderID(S);const rt=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Et=F.isInstancedMesh===!0,wt=F.isBatchedMesh===!0,Ft=!!S.map,ct=!!S.matcap,J=!!N,C=!!S.aoMap,ut=!!S.lightMap,nt=!!S.bumpMap,ht=!!S.normalMap,gt=!!S.displacementMap,Ot=!!S.emissiveMap,Tt=!!S.metalnessMap,D=!!S.roughnessMap,A=S.anisotropy>0,j=S.clearcoat>0,pt=S.dispersion>0,Mt=S.iridescence>0,mt=S.sheen>0,Ht=S.transmission>0,Pt=A&&!!S.anisotropyMap,Nt=j&&!!S.clearcoatMap,Kt=j&&!!S.clearcoatNormalMap,yt=j&&!!S.clearcoatRoughnessMap,zt=Mt&&!!S.iridescenceMap,Zt=Mt&&!!S.iridescenceThicknessMap,ee=mt&&!!S.sheenColorMap,Ut=mt&&!!S.sheenRoughnessMap,it=!!S.specularMap,bt=!!S.specularColorMap,_t=!!S.specularIntensityMap,U=Ht&&!!S.transmissionMap,st=Ht&&!!S.thicknessMap,$=!!S.gradientMap,et=!!S.alphaMap,lt=S.alphaTest>0,xt=!!S.alphaHash,St=!!S.extensions;let qt=ni;S.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(qt=i.toneMapping);const Yt={shaderID:Z,shaderType:S.type,shaderName:S.name,vertexShader:ft,fragmentShader:V,defines:S.defines,customVertexShaderID:ot,customFragmentShaderID:Q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:wt,batchingColor:wt&&F._colorsTexture!==null,instancing:Et,instancingColor:Et&&F.instanceColor!==null,instancingMorph:Et&&F.morphTexture!==null,supportsVertexTextures:c,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Qi,alphaToCoverage:!!S.alphaToCoverage,map:Ft,matcap:ct,envMap:J,envMapMode:J&&N.mapping,envMapCubeUVHeight:z,aoMap:C,lightMap:ut,bumpMap:nt,normalMap:ht,displacementMap:c&&gt,emissiveMap:Ot,normalMapObjectSpace:ht&&S.normalMapType===Su,normalMapTangentSpace:ht&&S.normalMapType===xl,metalnessMap:Tt,roughnessMap:D,anisotropy:A,anisotropyMap:Pt,clearcoat:j,clearcoatMap:Nt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:yt,dispersion:pt,iridescence:Mt,iridescenceMap:zt,iridescenceThicknessMap:Zt,sheen:mt,sheenColorMap:ee,sheenRoughnessMap:Ut,specularMap:it,specularColorMap:bt,specularIntensityMap:_t,transmission:Ht,transmissionMap:U,thicknessMap:st,gradientMap:$,opaque:S.transparent===!1&&S.blending===Xi&&S.alphaToCoverage===!1,alphaMap:et,alphaTest:lt,alphaHash:xt,combine:S.combine,mapUv:Ft&&x(S.map.channel),aoMapUv:C&&x(S.aoMap.channel),lightMapUv:ut&&x(S.lightMap.channel),bumpMapUv:nt&&x(S.bumpMap.channel),normalMapUv:ht&&x(S.normalMap.channel),displacementMapUv:gt&&x(S.displacementMap.channel),emissiveMapUv:Ot&&x(S.emissiveMap.channel),metalnessMapUv:Tt&&x(S.metalnessMap.channel),roughnessMapUv:D&&x(S.roughnessMap.channel),anisotropyMapUv:Pt&&x(S.anisotropyMap.channel),clearcoatMapUv:Nt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&x(S.sheenRoughnessMap.channel),specularMapUv:it&&x(S.specularMap.channel),specularColorMapUv:bt&&x(S.specularColorMap.channel),specularIntensityMapUv:_t&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:st&&x(S.thicknessMap.channel),alphaMapUv:et&&x(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ht||A),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(Ft||et),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:vt,skinning:F.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:Y,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:qt,decodeVideoTexture:Ft&&S.map.isVideoTexture===!0&&Ue.getTransfer(S.map.colorSpace)===Ge,decodeVideoTextureEmissive:Ot&&S.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(S.emissiveMap.colorSpace)===Ge,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ye,flipSided:S.side===dn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:St&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&S.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Yt.vertexUv1s=u.has(1),Yt.vertexUv2s=u.has(2),Yt.vertexUv3s=u.has(3),u.clear(),Yt}function p(S){const v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(const E in S.defines)v.push(E),v.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(y(v,S),M(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function y(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function M(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const v=g[S.type];let E;if(v){const L=Rn[v];E=Qu.clone(L.uniforms)}else E=S.uniforms;return E}function T(S,v){let E;for(let L=0,F=h.length;L<F;L++){const O=h[L];if(O.cacheKey===v){E=O,++E.usedTimes;break}}return E===void 0&&(E=new fm(i,v,S,o),h.push(E)),E}function w(S){if(--S.usedTimes===0){const v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function b(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:w,releaseShaderCache:b,programs:h,dispose:R}}function _m(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function vm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Nc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Oc(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(d,c,f,g,x,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:c,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=c,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),t++,p}function a(d,c,f,g,x,m){const p=r(d,c,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,c,f,g,x,m){const p=r(d,c,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function u(d,c){e.length>1&&e.sort(d||vm),n.length>1&&n.sort(c||Nc),s.length>1&&s.sort(c||Nc)}function h(){for(let d=t,c=i.length;d<c;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:h,sort:u}}function Mm(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Oc,i.set(n,[r])):s>=o.length?(r=new Oc,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function ym(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new Ce};break;case"SpotLight":e={position:new q,direction:new q,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":e={color:new Ce,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function Sm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let wm=0;function bm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Em(i){const t=new ym,e=Sm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new q);const s=new q,o=new Be,r=new Be;function a(u){let h=0,d=0,c=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,M=0,_=0,T=0,w=0,b=0;u.sort(bm);for(let S=0,v=u.length;S<v;S++){const E=u[S],L=E.color,F=E.intensity,O=E.distance,k=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=L.r*F,d+=L.g*F,c+=L.b*F;else if(E.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(E.sh.coefficients[B],F);b++}else if(E.isDirectionalLight){const B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const N=E.shadow,z=e.get(E);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=E.shadow.matrix,y++}n.directional[f]=B,f++}else if(E.isSpotLight){const B=t.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(L).multiplyScalar(F),B.distance=O,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[x]=B;const N=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,N.updateMatrices(E),E.castShadow&&w++),n.spotLightMatrix[x]=N.matrix,E.castShadow){const z=e.get(E);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=k,_++}x++}else if(E.isRectAreaLight){const B=t.get(E);B.color.copy(L).multiplyScalar(F),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=B,m++}else if(E.isPointLight){const B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){const N=E.shadow,z=e.get(E);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,z.shadowCameraNear=N.camera.near,z.shadowCameraFar=N.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=E.shadow.matrix,M++}n.point[g]=B,g++}else if(E.isHemisphereLight){const B=t.get(E);B.skyColor.copy(E.color).multiplyScalar(F),B.groundColor.copy(E.groundColor).multiplyScalar(F),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$t.LTC_FLOAT_1,n.rectAreaLTC2=$t.LTC_FLOAT_2):(n.rectAreaLTC1=$t.LTC_HALF_1,n.rectAreaLTC2=$t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=c;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==T||R.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=b,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=T,R.numLightProbes=b,n.version=wm++)}function l(u,h){let d=0,c=0,f=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,y=u.length;p<y;p++){const M=u[p];if(M.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(M.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),r.identity(),o.copy(M.matrixWorld),o.premultiply(m),r.extractRotation(o),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const _=n.point[c];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),c++}else if(M.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function zc(i){const t=new Em(i),e=[],n=[];function s(h){u.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const u={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function Tm(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new zc(i),t.set(s,[a])):o>=r.length?(a=new zc(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Am=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cm=`uniform sampler2D shadow_pass;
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
}`;function Rm(i,t,e){let n=new xa;const s=new Vt,o=new Vt,r=new He,a=new Yh({depthPacking:yu}),l=new qh,u={},h=e.maxTextureSize,d={[oi]:dn,[dn]:oi,[Ye]:Ye},c=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:Am,fragmentShader:Cm}),f=c.clone();f.defines.HORIZONTAL_PASS=1;const g=new ze;g.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new W(g,c),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=il;let p=this.type;this.render=function(w,b,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=i.getRenderTarget(),v=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ei),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const F=p!==Bn&&this.type===Bn,O=p===Bn&&this.type!==Bn;for(let k=0,B=w.length;k<B;k++){const N=w[k],z=N.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const Z=z.getFrameExtents();if(s.multiply(Z),o.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/Z.x),s.x=o.x*Z.x,z.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/Z.y),s.y=o.y*Z.y,z.mapSize.y=o.y)),z.map===null||F===!0||O===!0){const H=this.type!==Bn?{minFilter:yn,magFilter:yn}:{};z.map!==null&&z.map.dispose(),z.map=new wi(s.x,s.y,H),z.map.texture.name=N.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const X=z.getViewportCount();for(let H=0;H<X;H++){const Y=z.getViewport(H);r.set(o.x*Y.x,o.y*Y.y,o.x*Y.z,o.y*Y.w),L.viewport(r),z.updateMatrices(N,H),n=z.getFrustum(),_(b,R,z.camera,N,this.type)}z.isPointLightShadow!==!0&&this.type===Bn&&y(z,R),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,v,E)};function y(w,b){const R=t.update(x);c.defines.VSM_SAMPLES!==w.blurSamples&&(c.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,c.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new wi(s.x,s.y)),c.uniforms.shadow_pass.value=w.map.texture,c.uniforms.resolution.value=w.mapSize,c.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(b,null,R,c,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(b,null,R,f,x,null)}function M(w,b,R,S){let v=null;const E=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)v=E;else if(v=R.isPointLight===!0?l:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const L=v.uuid,F=b.uuid;let O=u[L];O===void 0&&(O={},u[L]=O);let k=O[F];k===void 0&&(k=v.clone(),O[F]=k,b.addEventListener("dispose",T)),v=k}if(v.visible=b.visible,v.wireframe=b.wireframe,S===Bn?v.side=b.shadowSide!==null?b.shadowSide:b.side:v.side=b.shadowSide!==null?b.shadowSide:d[b.side],v.alphaMap=b.alphaMap,v.alphaTest=b.alphaTest,v.map=b.map,v.clipShadows=b.clipShadows,v.clippingPlanes=b.clippingPlanes,v.clipIntersection=b.clipIntersection,v.displacementMap=b.displacementMap,v.displacementScale=b.displacementScale,v.displacementBias=b.displacementBias,v.wireframeLinewidth=b.wireframeLinewidth,v.linewidth=b.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const L=i.properties.get(v);L.light=R}return v}function _(w,b,R,S,v){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===Bn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const F=t.update(w),O=w.material;if(Array.isArray(O)){const k=F.groups;for(let B=0,N=k.length;B<N;B++){const z=k[B],Z=O[z.materialIndex];if(Z&&Z.visible){const X=M(w,Z,S,v);w.onBeforeShadow(i,w,b,R,F,X,z),i.renderBufferDirect(R,null,F,X,w,z),w.onAfterShadow(i,w,b,R,F,X,z)}}}else if(O.visible){const k=M(w,O,S,v);w.onBeforeShadow(i,w,b,R,F,k,null),i.renderBufferDirect(R,null,F,k,w,null),w.onAfterShadow(i,w,b,R,F,k,null)}}const L=w.children;for(let F=0,O=L.length;F<O;F++)_(L[F],b,R,S,v)}function T(w){w.target.removeEventListener("dispose",T);for(const R in u){const S=u[R],v=w.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}const Pm={[gr]:xr,[_r]:yr,[vr]:Sr,[$i]:Mr,[xr]:gr,[yr]:_r,[Sr]:vr,[Mr]:$i};function Dm(i,t){function e(){let U=!1;const st=new He;let $=null;const et=new He(0,0,0,0);return{setMask:function(lt){$!==lt&&!U&&(i.colorMask(lt,lt,lt,lt),$=lt)},setLocked:function(lt){U=lt},setClear:function(lt,xt,St,qt,Yt){Yt===!0&&(lt*=qt,xt*=qt,St*=qt),st.set(lt,xt,St,qt),et.equals(st)===!1&&(i.clearColor(lt,xt,St,qt),et.copy(st))},reset:function(){U=!1,$=null,et.set(-1,0,0,0)}}}function n(){let U=!1,st=!1,$=null,et=null,lt=null;return{setReversed:function(xt){if(st!==xt){const St=t.get("EXT_clip_control");st?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT);const qt=lt;lt=null,this.setClear(qt)}st=xt},getReversed:function(){return st},setTest:function(xt){xt?rt(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(xt){$!==xt&&!U&&(i.depthMask(xt),$=xt)},setFunc:function(xt){if(st&&(xt=Pm[xt]),et!==xt){switch(xt){case gr:i.depthFunc(i.NEVER);break;case xr:i.depthFunc(i.ALWAYS);break;case _r:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case vr:i.depthFunc(i.EQUAL);break;case Mr:i.depthFunc(i.GEQUAL);break;case yr:i.depthFunc(i.GREATER);break;case Sr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=xt}},setLocked:function(xt){U=xt},setClear:function(xt){lt!==xt&&(st&&(xt=1-xt),i.clearDepth(xt),lt=xt)},reset:function(){U=!1,$=null,et=null,lt=null,st=!1}}}function s(){let U=!1,st=null,$=null,et=null,lt=null,xt=null,St=null,qt=null,Yt=null;return{setTest:function(Gt){U||(Gt?rt(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(Gt){st!==Gt&&!U&&(i.stencilMask(Gt),st=Gt)},setFunc:function(Gt,ie,ge){($!==Gt||et!==ie||lt!==ge)&&(i.stencilFunc(Gt,ie,ge),$=Gt,et=ie,lt=ge)},setOp:function(Gt,ie,ge){(xt!==Gt||St!==ie||qt!==ge)&&(i.stencilOp(Gt,ie,ge),xt=Gt,St=ie,qt=ge)},setLocked:function(Gt){U=Gt},setClear:function(Gt){Yt!==Gt&&(i.clearStencil(Gt),Yt=Gt)},reset:function(){U=!1,st=null,$=null,et=null,lt=null,xt=null,St=null,qt=null,Yt=null}}}const o=new e,r=new n,a=new s,l=new WeakMap,u=new WeakMap;let h={},d={},c=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,M=null,_=null,T=null,w=null,b=new Ce(0,0,0),R=0,S=!1,v=null,E=null,L=null,F=null,O=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,N=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=N>=1):z.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=N>=2);let Z=null,X={};const H=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),ft=new He().fromArray(H),V=new He().fromArray(Y);function ot(U,st,$,et){const lt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(U,xt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let St=0;St<$;St++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(st+St,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return xt}const Q={};Q[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),r.setFunc($i),nt(!1),ht(Aa),rt(i.CULL_FACE),C(ei);function rt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function vt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Et(U,st){return d[U]!==st?(i.bindFramebuffer(U,st),d[U]=st,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=st),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=st),!0):!1}function wt(U,st){let $=f,et=!1;if(U){$=c.get(st),$===void 0&&($=[],c.set(st,$));const lt=U.textures;if($.length!==lt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,St=lt.length;xt<St;xt++)$[xt]=i.COLOR_ATTACHMENT0+xt;$.length=lt.length,et=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,et=!0);et&&i.drawBuffers($)}function Ft(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const ct={[xi]:i.FUNC_ADD,[$l]:i.FUNC_SUBTRACT,[Zl]:i.FUNC_REVERSE_SUBTRACT};ct[Jl]=i.MIN,ct[Kl]=i.MAX;const J={[jl]:i.ZERO,[Ql]:i.ONE,[tu]:i.SRC_COLOR,[pr]:i.SRC_ALPHA,[ru]:i.SRC_ALPHA_SATURATE,[su]:i.DST_COLOR,[nu]:i.DST_ALPHA,[eu]:i.ONE_MINUS_SRC_COLOR,[mr]:i.ONE_MINUS_SRC_ALPHA,[ou]:i.ONE_MINUS_DST_COLOR,[iu]:i.ONE_MINUS_DST_ALPHA,[au]:i.CONSTANT_COLOR,[cu]:i.ONE_MINUS_CONSTANT_COLOR,[lu]:i.CONSTANT_ALPHA,[uu]:i.ONE_MINUS_CONSTANT_ALPHA};function C(U,st,$,et,lt,xt,St,qt,Yt,Gt){if(U===ei){x===!0&&(vt(i.BLEND),x=!1);return}if(x===!1&&(rt(i.BLEND),x=!0),U!==ql){if(U!==m||Gt!==S){if((p!==xi||_!==xi)&&(i.blendEquation(i.FUNC_ADD),p=xi,_=xi),Gt)switch(U){case Xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ca:i.blendFunc(i.ONE,i.ONE);break;case Ra:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pa:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ca:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ra:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pa:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,M=null,T=null,w=null,b.set(0,0,0),R=0,m=U,S=Gt}return}lt=lt||st,xt=xt||$,St=St||et,(st!==p||lt!==_)&&(i.blendEquationSeparate(ct[st],ct[lt]),p=st,_=lt),($!==y||et!==M||xt!==T||St!==w)&&(i.blendFuncSeparate(J[$],J[et],J[xt],J[St]),y=$,M=et,T=xt,w=St),(qt.equals(b)===!1||Yt!==R)&&(i.blendColor(qt.r,qt.g,qt.b,Yt),b.copy(qt),R=Yt),m=U,S=!1}function ut(U,st){U.side===Ye?vt(i.CULL_FACE):rt(i.CULL_FACE);let $=U.side===dn;st&&($=!$),nt($),U.blending===Xi&&U.transparent===!1?C(ei):C(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),o.setMask(U.colorWrite);const et=U.stencilWrite;a.setTest(et),et&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ot(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(U){v!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),v=U)}function ht(U){U!==Xl?(rt(i.CULL_FACE),U!==E&&(U===Aa?i.cullFace(i.BACK):U===Yl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),E=U}function gt(U){U!==L&&(B&&i.lineWidth(U),L=U)}function Ot(U,st,$){U?(rt(i.POLYGON_OFFSET_FILL),(F!==st||O!==$)&&(i.polygonOffset(st,$),F=st,O=$)):vt(i.POLYGON_OFFSET_FILL)}function Tt(U){U?rt(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function D(U){U===void 0&&(U=i.TEXTURE0+k-1),Z!==U&&(i.activeTexture(U),Z=U)}function A(U,st,$){$===void 0&&(Z===null?$=i.TEXTURE0+k-1:$=Z);let et=X[$];et===void 0&&(et={type:void 0,texture:void 0},X[$]=et),(et.type!==U||et.texture!==st)&&(Z!==$&&(i.activeTexture($),Z=$),i.bindTexture(U,st||Q[U]),et.type=U,et.texture=st)}function j(){const U=X[Z];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ht(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Kt(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function zt(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Zt(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(U){ft.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ft.copy(U))}function Ut(U){V.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),V.copy(U))}function it(U,st){let $=u.get(st);$===void 0&&($=new WeakMap,u.set(st,$));let et=$.get(U);et===void 0&&(et=i.getUniformBlockIndex(st,U.name),$.set(U,et))}function bt(U,st){const et=u.get(st).get(U);l.get(st)!==et&&(i.uniformBlockBinding(st,et,U.__bindingPointIndex),l.set(st,et))}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Z=null,X={},d={},c=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,M=null,_=null,T=null,w=null,b=new Ce(0,0,0),R=0,S=!1,v=null,E=null,L=null,F=null,O=null,ft.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:rt,disable:vt,bindFramebuffer:Et,drawBuffers:wt,useProgram:Ft,setBlending:C,setMaterial:ut,setFlipSided:nt,setCullFace:ht,setLineWidth:gt,setPolygonOffset:Ot,setScissorTest:Tt,activeTexture:D,bindTexture:A,unbindTexture:j,compressedTexImage2D:pt,compressedTexImage3D:Mt,texImage2D:zt,texImage3D:Zt,updateUBOMapping:it,uniformBlockBinding:bt,texStorage2D:Kt,texStorage3D:yt,texSubImage2D:mt,texSubImage3D:Ht,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Nt,scissor:ee,viewport:Ut,reset:_t}}function Im(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Vt,h=new WeakMap;let d;const c=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,A){return f?new OffscreenCanvas(D,A):bs("canvas")}function x(D,A,j){let pt=1;const Mt=Tt(D);if((Mt.width>j||Mt.height>j)&&(pt=j/Math.max(Mt.width,Mt.height)),pt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const mt=Math.floor(pt*Mt.width),Ht=Math.floor(pt*Mt.height);d===void 0&&(d=g(mt,Ht));const Pt=A?g(mt,Ht):d;return Pt.width=mt,Pt.height=Ht,Pt.getContext("2d").drawImage(D,0,0,mt,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+mt+"x"+Ht+")."),Pt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(D,A,j,pt,Mt=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let mt=A;if(A===i.RED&&(j===i.FLOAT&&(mt=i.R32F),j===i.HALF_FLOAT&&(mt=i.R16F),j===i.UNSIGNED_BYTE&&(mt=i.R8)),A===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(mt=i.R8UI),j===i.UNSIGNED_SHORT&&(mt=i.R16UI),j===i.UNSIGNED_INT&&(mt=i.R32UI),j===i.BYTE&&(mt=i.R8I),j===i.SHORT&&(mt=i.R16I),j===i.INT&&(mt=i.R32I)),A===i.RG&&(j===i.FLOAT&&(mt=i.RG32F),j===i.HALF_FLOAT&&(mt=i.RG16F),j===i.UNSIGNED_BYTE&&(mt=i.RG8)),A===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(mt=i.RG8UI),j===i.UNSIGNED_SHORT&&(mt=i.RG16UI),j===i.UNSIGNED_INT&&(mt=i.RG32UI),j===i.BYTE&&(mt=i.RG8I),j===i.SHORT&&(mt=i.RG16I),j===i.INT&&(mt=i.RG32I)),A===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(mt=i.RGB8UI),j===i.UNSIGNED_SHORT&&(mt=i.RGB16UI),j===i.UNSIGNED_INT&&(mt=i.RGB32UI),j===i.BYTE&&(mt=i.RGB8I),j===i.SHORT&&(mt=i.RGB16I),j===i.INT&&(mt=i.RGB32I)),A===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(mt=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(mt=i.RGBA16UI),j===i.UNSIGNED_INT&&(mt=i.RGBA32UI),j===i.BYTE&&(mt=i.RGBA8I),j===i.SHORT&&(mt=i.RGBA16I),j===i.INT&&(mt=i.RGBA32I)),A===i.RGB&&j===i.UNSIGNED_INT_5_9_9_9_REV&&(mt=i.RGB9_E5),A===i.RGBA){const Ht=Mt?xo:Ue.getTransfer(pt);j===i.FLOAT&&(mt=i.RGBA32F),j===i.HALF_FLOAT&&(mt=i.RGBA16F),j===i.UNSIGNED_BYTE&&(mt=Ht===Ge?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(mt=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(mt=i.RGB5_A1)}return(mt===i.R16F||mt===i.R32F||mt===i.RG16F||mt===i.RG32F||mt===i.RGBA16F||mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function _(D,A){let j;return D?A===null||A===Si||A===Ki?j=i.DEPTH24_STENCIL8:A===Dn?j=i.DEPTH32F_STENCIL8:A===ws&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Si||A===Ki?j=i.DEPTH_COMPONENT24:A===Dn?j=i.DEPTH_COMPONENT32F:A===ws&&(j=i.DEPTH_COMPONENT16),j}function T(D,A){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==yn&&D.minFilter!==Pn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function w(D){const A=D.target;A.removeEventListener("dispose",w),R(A),A.isVideoTexture&&h.delete(A)}function b(D){const A=D.target;A.removeEventListener("dispose",b),v(A)}function R(D){const A=n.get(D);if(A.__webglInit===void 0)return;const j=D.source,pt=c.get(j);if(pt){const Mt=pt[A.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&S(D),Object.keys(pt).length===0&&c.delete(j)}n.remove(D)}function S(D){const A=n.get(D);i.deleteTexture(A.__webglTexture);const j=D.source,pt=c.get(j);delete pt[A.__cacheKey],r.memory.textures--}function v(D){const A=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(A.__webglFramebuffer[pt]))for(let Mt=0;Mt<A.__webglFramebuffer[pt].length;Mt++)i.deleteFramebuffer(A.__webglFramebuffer[pt][Mt]);else i.deleteFramebuffer(A.__webglFramebuffer[pt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[pt])}else{if(Array.isArray(A.__webglFramebuffer))for(let pt=0;pt<A.__webglFramebuffer.length;pt++)i.deleteFramebuffer(A.__webglFramebuffer[pt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let pt=0;pt<A.__webglColorRenderbuffer.length;pt++)A.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[pt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const j=D.textures;for(let pt=0,Mt=j.length;pt<Mt;pt++){const mt=n.get(j[pt]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),r.memory.textures--),n.remove(j[pt])}n.remove(D)}let E=0;function L(){E=0}function F(){const D=E;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),E+=1,D}function O(D){const A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function k(D,A){const j=n.get(D);if(D.isVideoTexture&&gt(D),D.isRenderTargetTexture===!1&&D.version>0&&j.__version!==D.version){const pt=D.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(j,D,A);return}}e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+A)}function B(D,A){const j=n.get(D);if(D.version>0&&j.__version!==D.version){V(j,D,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+A)}function N(D,A){const j=n.get(D);if(D.version>0&&j.__version!==D.version){V(j,D,A);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+A)}function z(D,A){const j=n.get(D);if(D.version>0&&j.__version!==D.version){ot(j,D,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+A)}const Z={[Ss]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[Er]:i.MIRRORED_REPEAT},X={[yn]:i.NEAREST,[vu]:i.NEAREST_MIPMAP_NEAREST,[Ds]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[To]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},H={[wu]:i.NEVER,[Ru]:i.ALWAYS,[bu]:i.LESS,[_l]:i.LEQUAL,[Eu]:i.EQUAL,[Cu]:i.GEQUAL,[Tu]:i.GREATER,[Au]:i.NOTEQUAL};function Y(D,A){if(A.type===Dn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Pn||A.magFilter===To||A.magFilter===Ds||A.magFilter===yi||A.minFilter===Pn||A.minFilter===To||A.minFilter===Ds||A.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Z[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Z[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Z[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,X[A.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,X[A.minFilter]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,H[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===yn||A.minFilter!==Ds&&A.minFilter!==yi||A.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ft(D,A){let j=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",w));const pt=A.source;let Mt=c.get(pt);Mt===void 0&&(Mt={},c.set(pt,Mt));const mt=O(A);if(mt!==D.__cacheKey){Mt[mt]===void 0&&(Mt[mt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,j=!0),Mt[mt].usedTimes++;const Ht=Mt[D.__cacheKey];Ht!==void 0&&(Mt[D.__cacheKey].usedTimes--,Ht.usedTimes===0&&S(A)),D.__cacheKey=mt,D.__webglTexture=Mt[mt].texture}return j}function V(D,A,j){let pt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(pt=i.TEXTURE_3D);const Mt=ft(D,A),mt=A.source;e.bindTexture(pt,D.__webglTexture,i.TEXTURE0+j);const Ht=n.get(mt);if(mt.version!==Ht.__version||Mt===!0){e.activeTexture(i.TEXTURE0+j);const Pt=Ue.getPrimaries(Ue.workingColorSpace),Nt=A.colorSpace===ti?null:Ue.getPrimaries(A.colorSpace),Kt=A.colorSpace===ti||Pt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let yt=x(A.image,!1,s.maxTextureSize);yt=Ot(A,yt);const zt=o.convert(A.format,A.colorSpace),Zt=o.convert(A.type);let ee=M(A.internalFormat,zt,Zt,A.colorSpace,A.isVideoTexture);Y(pt,A);let Ut;const it=A.mipmaps,bt=A.isVideoTexture!==!0,_t=Ht.__version===void 0||Mt===!0,U=mt.dataReady,st=T(A,yt);if(A.isDepthTexture)ee=_(A.format===ji,A.type),_t&&(bt?e.texStorage2D(i.TEXTURE_2D,1,ee,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,ee,yt.width,yt.height,0,zt,Zt,null));else if(A.isDataTexture)if(it.length>0){bt&&_t&&e.texStorage2D(i.TEXTURE_2D,st,ee,it[0].width,it[0].height);for(let $=0,et=it.length;$<et;$++)Ut=it[$],bt?U&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Ut.width,Ut.height,zt,Zt,Ut.data):e.texImage2D(i.TEXTURE_2D,$,ee,Ut.width,Ut.height,0,zt,Zt,Ut.data);A.generateMipmaps=!1}else bt?(_t&&e.texStorage2D(i.TEXTURE_2D,st,ee,yt.width,yt.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt.width,yt.height,zt,Zt,yt.data)):e.texImage2D(i.TEXTURE_2D,0,ee,yt.width,yt.height,0,zt,Zt,yt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){bt&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,st,ee,it[0].width,it[0].height,yt.depth);for(let $=0,et=it.length;$<et;$++)if(Ut=it[$],A.format!==An)if(zt!==null)if(bt){if(U)if(A.layerUpdates.size>0){const lt=pc(Ut.width,Ut.height,A.format,A.type);for(const xt of A.layerUpdates){const St=Ut.data.subarray(xt*lt/Ut.data.BYTES_PER_ELEMENT,(xt+1)*lt/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,xt,Ut.width,Ut.height,1,zt,St)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Ut.width,Ut.height,yt.depth,zt,Ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,ee,Ut.width,Ut.height,yt.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Ut.width,Ut.height,yt.depth,zt,Zt,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,ee,Ut.width,Ut.height,yt.depth,0,zt,Zt,Ut.data)}else{bt&&_t&&e.texStorage2D(i.TEXTURE_2D,st,ee,it[0].width,it[0].height);for(let $=0,et=it.length;$<et;$++)Ut=it[$],A.format!==An?zt!==null?bt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Ut.width,Ut.height,zt,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,$,ee,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?U&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Ut.width,Ut.height,zt,Zt,Ut.data):e.texImage2D(i.TEXTURE_2D,$,ee,Ut.width,Ut.height,0,zt,Zt,Ut.data)}else if(A.isDataArrayTexture)if(bt){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,st,ee,yt.width,yt.height,yt.depth),U)if(A.layerUpdates.size>0){const $=pc(yt.width,yt.height,A.format,A.type);for(const et of A.layerUpdates){const lt=yt.data.subarray(et*$/yt.data.BYTES_PER_ELEMENT,(et+1)*$/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,yt.width,yt.height,1,zt,Zt,lt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,zt,Zt,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,yt.width,yt.height,yt.depth,0,zt,Zt,yt.data);else if(A.isData3DTexture)bt?(_t&&e.texStorage3D(i.TEXTURE_3D,st,ee,yt.width,yt.height,yt.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,zt,Zt,yt.data)):e.texImage3D(i.TEXTURE_3D,0,ee,yt.width,yt.height,yt.depth,0,zt,Zt,yt.data);else if(A.isFramebufferTexture){if(_t)if(bt)e.texStorage2D(i.TEXTURE_2D,st,ee,yt.width,yt.height);else{let $=yt.width,et=yt.height;for(let lt=0;lt<st;lt++)e.texImage2D(i.TEXTURE_2D,lt,ee,$,et,0,zt,Zt,null),$>>=1,et>>=1}}else if(it.length>0){if(bt&&_t){const $=Tt(it[0]);e.texStorage2D(i.TEXTURE_2D,st,ee,$.width,$.height)}for(let $=0,et=it.length;$<et;$++)Ut=it[$],bt?U&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,zt,Zt,Ut):e.texImage2D(i.TEXTURE_2D,$,ee,zt,Zt,Ut);A.generateMipmaps=!1}else if(bt){if(_t){const $=Tt(yt);e.texStorage2D(i.TEXTURE_2D,st,ee,$.width,$.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,zt,Zt,yt)}else e.texImage2D(i.TEXTURE_2D,0,ee,zt,Zt,yt);m(A)&&p(pt),Ht.__version=mt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function ot(D,A,j){if(A.image.length!==6)return;const pt=ft(D,A),Mt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+j);const mt=n.get(Mt);if(Mt.version!==mt.__version||pt===!0){e.activeTexture(i.TEXTURE0+j);const Ht=Ue.getPrimaries(Ue.workingColorSpace),Pt=A.colorSpace===ti?null:Ue.getPrimaries(A.colorSpace),Nt=A.colorSpace===ti||Ht===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);const Kt=A.isCompressedTexture||A.image[0].isCompressedTexture,yt=A.image[0]&&A.image[0].isDataTexture,zt=[];for(let et=0;et<6;et++)!Kt&&!yt?zt[et]=x(A.image[et],!0,s.maxCubemapSize):zt[et]=yt?A.image[et].image:A.image[et],zt[et]=Ot(A,zt[et]);const Zt=zt[0],ee=o.convert(A.format,A.colorSpace),Ut=o.convert(A.type),it=M(A.internalFormat,ee,Ut,A.colorSpace),bt=A.isVideoTexture!==!0,_t=mt.__version===void 0||pt===!0,U=Mt.dataReady;let st=T(A,Zt);Y(i.TEXTURE_CUBE_MAP,A);let $;if(Kt){bt&&_t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,st,it,Zt.width,Zt.height);for(let et=0;et<6;et++){$=zt[et].mipmaps;for(let lt=0;lt<$.length;lt++){const xt=$[lt];A.format!==An?ee!==null?bt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,lt,0,0,xt.width,xt.height,ee,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,lt,it,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,lt,0,0,xt.width,xt.height,ee,Ut,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,lt,it,xt.width,xt.height,0,ee,Ut,xt.data)}}}else{if($=A.mipmaps,bt&&_t){$.length>0&&st++;const et=Tt(zt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,st,it,et.width,et.height)}for(let et=0;et<6;et++)if(yt){bt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,zt[et].width,zt[et].height,ee,Ut,zt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,it,zt[et].width,zt[et].height,0,ee,Ut,zt[et].data);for(let lt=0;lt<$.length;lt++){const St=$[lt].image[et].image;bt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,lt+1,0,0,St.width,St.height,ee,Ut,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,lt+1,it,St.width,St.height,0,ee,Ut,St.data)}}else{bt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,ee,Ut,zt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,it,ee,Ut,zt[et]);for(let lt=0;lt<$.length;lt++){const xt=$[lt];bt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,lt+1,0,0,ee,Ut,xt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,lt+1,it,ee,Ut,xt.image[et])}}}m(A)&&p(i.TEXTURE_CUBE_MAP),mt.__version=Mt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Q(D,A,j,pt,Mt,mt){const Ht=o.convert(j.format,j.colorSpace),Pt=o.convert(j.type),Nt=M(j.internalFormat,Ht,Pt,j.colorSpace),Kt=n.get(A),yt=n.get(j);if(yt.__renderTarget=A,!Kt.__hasExternalTextures){const zt=Math.max(1,A.width>>mt),Zt=Math.max(1,A.height>>mt);Mt===i.TEXTURE_3D||Mt===i.TEXTURE_2D_ARRAY?e.texImage3D(Mt,mt,Nt,zt,Zt,A.depth,0,Ht,Pt,null):e.texImage2D(Mt,mt,Nt,zt,Zt,0,Ht,Pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),ht(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,Mt,yt.__webglTexture,0,nt(A)):(Mt===i.TEXTURE_2D||Mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,Mt,yt.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(D,A,j){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){const pt=A.depthTexture,Mt=pt&&pt.isDepthTexture?pt.type:null,mt=_(A.stencilBuffer,Mt),Ht=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=nt(A);ht(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,mt,A.width,A.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,mt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,mt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ht,i.RENDERBUFFER,D)}else{const pt=A.textures;for(let Mt=0;Mt<pt.length;Mt++){const mt=pt[Mt],Ht=o.convert(mt.format,mt.colorSpace),Pt=o.convert(mt.type),Nt=M(mt.internalFormat,Ht,Pt,mt.colorSpace),Kt=nt(A);j&&ht(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Nt,A.width,A.height):ht(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,Nt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pt=n.get(A.depthTexture);pt.__renderTarget=A,(!pt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),k(A.depthTexture,0);const Mt=pt.__webglTexture,mt=nt(A);if(A.depthTexture.format===Yi)ht(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Mt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Mt,0);else if(A.depthTexture.format===ji)ht(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Mt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Et(D){const A=n.get(D),j=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){const pt=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),pt){const Mt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,pt.removeEventListener("dispose",Mt)};pt.addEventListener("dispose",Mt),A.__depthDisposeCallback=Mt}A.__boundDepthTexture=pt}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");vt(A.__webglFramebuffer,D)}else if(j){A.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[pt]),A.__webglDepthbuffer[pt]===void 0)A.__webglDepthbuffer[pt]=i.createRenderbuffer(),rt(A.__webglDepthbuffer[pt],D,!1);else{const Mt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=A.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,mt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),rt(A.__webglDepthbuffer,D,!1);else{const pt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(D,A,j){const pt=n.get(D);A!==void 0&&Q(pt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Et(D)}function Ft(D){const A=D.texture,j=n.get(D),pt=n.get(A);D.addEventListener("dispose",b);const Mt=D.textures,mt=D.isWebGLCubeRenderTarget===!0,Ht=Mt.length>1;if(Ht||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=A.version,r.memory.textures++),mt){j.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(A.mipmaps&&A.mipmaps.length>0){j.__webglFramebuffer[Pt]=[];for(let Nt=0;Nt<A.mipmaps.length;Nt++)j.__webglFramebuffer[Pt][Nt]=i.createFramebuffer()}else j.__webglFramebuffer[Pt]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){j.__webglFramebuffer=[];for(let Pt=0;Pt<A.mipmaps.length;Pt++)j.__webglFramebuffer[Pt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Ht)for(let Pt=0,Nt=Mt.length;Pt<Nt;Pt++){const Kt=n.get(Mt[Pt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),r.memory.textures++)}if(D.samples>0&&ht(D)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Pt=0;Pt<Mt.length;Pt++){const Nt=Mt[Pt];j.__webglColorRenderbuffer[Pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[Pt]);const Kt=o.convert(Nt.format,Nt.colorSpace),yt=o.convert(Nt.type),zt=M(Nt.internalFormat,Kt,yt,Nt.colorSpace,D.isXRRenderTarget===!0),Zt=nt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,zt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,j.__webglColorRenderbuffer[Pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(j.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),Y(i.TEXTURE_CUBE_MAP,A);for(let Pt=0;Pt<6;Pt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Nt=0;Nt<A.mipmaps.length;Nt++)Q(j.__webglFramebuffer[Pt][Nt],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Nt);else Q(j.__webglFramebuffer[Pt],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);m(A)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let Pt=0,Nt=Mt.length;Pt<Nt;Pt++){const Kt=Mt[Pt],yt=n.get(Kt);e.bindTexture(i.TEXTURE_2D,yt.__webglTexture),Y(i.TEXTURE_2D,Kt),Q(j.__webglFramebuffer,D,Kt,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,0),m(Kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Pt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Pt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Pt,pt.__webglTexture),Y(Pt,A),A.mipmaps&&A.mipmaps.length>0)for(let Nt=0;Nt<A.mipmaps.length;Nt++)Q(j.__webglFramebuffer[Nt],D,A,i.COLOR_ATTACHMENT0,Pt,Nt);else Q(j.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,Pt,0);m(A)&&p(Pt),e.unbindTexture()}D.depthBuffer&&Et(D)}function ct(D){const A=D.textures;for(let j=0,pt=A.length;j<pt;j++){const Mt=A[j];if(m(Mt)){const mt=y(D),Ht=n.get(Mt).__webglTexture;e.bindTexture(mt,Ht),p(mt),e.unbindTexture()}}}const J=[],C=[];function ut(D){if(D.samples>0){if(ht(D)===!1){const A=D.textures,j=D.width,pt=D.height;let Mt=i.COLOR_BUFFER_BIT;const mt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ht=n.get(D),Pt=A.length>1;if(Pt)for(let Nt=0;Nt<A.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Nt=0;Nt<A.length;Nt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Mt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Mt|=i.STENCIL_BUFFER_BIT)),Pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[Nt]);const Kt=n.get(A[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,j,pt,0,0,j,pt,Mt,i.NEAREST),l===!0&&(J.length=0,C.length=0,J.push(i.COLOR_ATTACHMENT0+Nt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(J.push(mt),C.push(mt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Pt)for(let Nt=0;Nt<A.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[Nt]);const Kt=n.get(A[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function nt(D){return Math.min(s.maxSamples,D.samples)}function ht(D){const A=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function gt(D){const A=r.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function Ot(D,A){const j=D.colorSpace,pt=D.format,Mt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||j!==Qi&&j!==ti&&(Ue.getTransfer(j)===Ge?(pt!==An||Mt!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),A}function Tt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(u.width=D.naturalWidth||D.width,u.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(u.width=D.displayWidth,u.height=D.displayHeight):(u.width=D.width,u.height=D.height),u}this.allocateTextureUnit=F,this.resetTextureUnits=L,this.setTexture2D=k,this.setTexture2DArray=B,this.setTexture3D=N,this.setTextureCube=z,this.rebindTextures=wt,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=ht}function Lm(i,t){function e(n,s=ti){let o;const r=Ue.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===ra)return i.UNSIGNED_SHORT_4_4_4_4;if(n===aa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cl)return i.BYTE;if(n===ll)return i.SHORT;if(n===ws)return i.UNSIGNED_SHORT;if(n===oa)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===Cs)return i.HALF_FLOAT;if(n===hl)return i.ALPHA;if(n===dl)return i.RGB;if(n===An)return i.RGBA;if(n===fl)return i.LUMINANCE;if(n===pl)return i.LUMINANCE_ALPHA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===ca)return i.RED;if(n===la)return i.RED_INTEGER;if(n===ml)return i.RG;if(n===ua)return i.RG_INTEGER;if(n===ha)return i.RGBA_INTEGER;if(n===lo||n===uo||n===ho||n===fo)if(r===Ge)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===lo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===lo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tr||n===Ar||n===Cr||n===Rr)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Tr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ar)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pr||n===Dr||n===Ir)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Pr||n===Dr)return r===Ge?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Ir)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lr||n===Ur||n===Fr||n===Nr||n===Or||n===zr||n===Br||n===Gr||n===Hr||n===kr||n===Vr||n===Wr||n===Xr||n===Yr)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Lr)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ur)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fr)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nr)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Or)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zr)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Br)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gr)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hr)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kr)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vr)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wr)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xr)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yr)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===po||n===qr||n===$r)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===po)return r===Ge?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qr)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$r)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===Zr||n===Jr||n===Kr)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===po)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Zr)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kr)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Um=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fm=`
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

}`;class Nm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new rn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Xn({vertexShader:Um,fragmentShader:Fm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new W(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Om extends is{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,u=null,h=null,d=null,c=null,f=null,g=null;const x=new Nm,m=e.getContextAttributes();let p=null,y=null;const M=[],_=[],T=new Vt;let w=null;const b=new Mn;b.viewport=new He;const R=new Mn;R.viewport=new He;const S=[b,R],v=new nd;let E=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ot=M[V];return ot===void 0&&(ot=new qo,M[V]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(V){let ot=M[V];return ot===void 0&&(ot=new qo,M[V]=ot),ot.getGripSpace()},this.getHand=function(V){let ot=M[V];return ot===void 0&&(ot=new qo,M[V]=ot),ot.getHandSpace()};function F(V){const ot=_.indexOf(V.inputSource);if(ot===-1)return;const Q=M[ot];Q!==void 0&&(Q.update(V.inputSource,V.frame,u||r),Q.dispatchEvent({type:V.type,data:V.inputSource}))}function O(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",k);for(let V=0;V<M.length;V++){const ot=_[V];ot!==null&&(_[V]=null,M[V].disconnect(ot))}E=null,L=null,x.reset(),t.setRenderTarget(p),f=null,c=null,d=null,s=null,y=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(V){u=V},this.getBaseLayer=function(){return c!==null?c:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",O),s.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,rt=null,vt=null;m.depth&&(vt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?ji:Yi,rt=m.stencil?Ki:Si);const Et={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:o};d=new XRWebGLBinding(s,e),c=d.createProjectionLayer(Et),s.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),y=new wi(c.textureWidth,c.textureHeight,{format:An,type:Wn,depthTexture:new Cl(c.textureWidth,c.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{const Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new wi(f.framebufferWidth,f.framebufferHeight,{format:An,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await s.requestReferenceSpace(a),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(V){for(let ot=0;ot<V.removed.length;ot++){const Q=V.removed[ot],rt=_.indexOf(Q);rt>=0&&(_[rt]=null,M[rt].disconnect(Q))}for(let ot=0;ot<V.added.length;ot++){const Q=V.added[ot];let rt=_.indexOf(Q);if(rt===-1){for(let Et=0;Et<M.length;Et++)if(Et>=_.length){_.push(Q),rt=Et;break}else if(_[Et]===null){_[Et]=Q,rt=Et;break}if(rt===-1)break}const vt=M[rt];vt&&vt.connect(Q)}}const B=new q,N=new q;function z(V,ot,Q){B.setFromMatrixPosition(ot.matrixWorld),N.setFromMatrixPosition(Q.matrixWorld);const rt=B.distanceTo(N),vt=ot.projectionMatrix.elements,Et=Q.projectionMatrix.elements,wt=vt[14]/(vt[10]-1),Ft=vt[14]/(vt[10]+1),ct=(vt[9]+1)/vt[5],J=(vt[9]-1)/vt[5],C=(vt[8]-1)/vt[0],ut=(Et[8]+1)/Et[0],nt=wt*C,ht=wt*ut,gt=rt/(-C+ut),Ot=gt*-C;if(ot.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Ot),V.translateZ(gt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),vt[10]===-1)V.projectionMatrix.copy(ot.projectionMatrix),V.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const Tt=wt+gt,D=Ft+gt,A=nt-Ot,j=ht+(rt-Ot),pt=ct*Ft/D*Tt,Mt=J*Ft/D*Tt;V.projectionMatrix.makePerspective(A,j,pt,Mt,Tt,D),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function Z(V,ot){ot===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ot.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let ot=V.near,Q=V.far;x.texture!==null&&(x.depthNear>0&&(ot=x.depthNear),x.depthFar>0&&(Q=x.depthFar)),v.near=R.near=b.near=ot,v.far=R.far=b.far=Q,(E!==v.near||L!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),E=v.near,L=v.far),b.layers.mask=V.layers.mask|2,R.layers.mask=V.layers.mask|4,v.layers.mask=b.layers.mask|R.layers.mask;const rt=V.parent,vt=v.cameras;Z(v,rt);for(let Et=0;Et<vt.length;Et++)Z(vt[Et],rt);vt.length===2?z(v,b,R):v.projectionMatrix.copy(b.projectionMatrix),X(V,v,rt)};function X(V,ot,Q){Q===null?V.matrix.copy(ot.matrixWorld):(V.matrix.copy(Q.matrixWorld),V.matrix.invert(),V.matrix.multiply(ot.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ot.projectionMatrix),V.projectionMatrixInverse.copy(ot.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=jr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(c===null&&f===null))return l},this.setFoveation=function(V){l=V,c!==null&&(c.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let H=null;function Y(V,ot){if(h=ot.getViewerPose(u||r),g=ot,h!==null){const Q=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let rt=!1;Q.length!==v.cameras.length&&(v.cameras.length=0,rt=!0);for(let wt=0;wt<Q.length;wt++){const Ft=Q[wt];let ct=null;if(f!==null)ct=f.getViewport(Ft);else{const C=d.getViewSubImage(c,Ft);ct=C.viewport,wt===0&&(t.setRenderTargetTextures(y,C.colorTexture,c.ignoreDepthValues?void 0:C.depthStencilTexture),t.setRenderTarget(y))}let J=S[wt];J===void 0&&(J=new Mn,J.layers.enable(wt),J.viewport=new He,S[wt]=J),J.matrix.fromArray(Ft.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Ft.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(ct.x,ct.y,ct.width,ct.height),wt===0&&(v.matrix.copy(J.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),rt===!0&&v.cameras.push(J)}const vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const wt=d.getDepthInformation(Q[0]);wt&&wt.isValid&&wt.texture&&x.init(t,wt,s.renderState)}}for(let Q=0;Q<M.length;Q++){const rt=_[Q],vt=M[Q];rt!==null&&vt!==void 0&&vt.update(rt,ot,u||r)}H&&H(V,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}const ft=new zl;ft.setAnimationLoop(Y),this.setAnimationLoop=function(V){H=V},this.dispose=function(){}}}const fi=new In,zm=new Be;function Bm(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,bl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),d(m,p)):p.isMeshPhongMaterial?(o(m,p),h(m,p)):p.isMeshStandardMaterial?(o(m,p),c(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),x(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,M):p.isSpriteMaterial?u(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===dn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===dn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,fi.copy(_),fi.x*=-1,fi.y*=-1,fi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),m.envMapRotation.value.setFromMatrix4(zm.makeRotationFromEuler(fi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function c(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gm(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const _=M.program;n.uniformBlockBinding(y,_)}function u(y,M){let _=s[y.id];_===void 0&&(g(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));const T=M.program;n.updateUBOMapping(y,T);const w=t.render.frame;o[y.id]!==w&&(c(y),o[y.id]=w)}function h(y){const M=d();y.__bindingPointIndex=M;const _=i.createBuffer(),T=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function d(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(y){const M=s[y.id],_=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,b=_.length;w<b;w++){const R=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,v=R.length;S<v;S++){const E=R[S];if(f(E,w,S,T)===!0){const L=E.__offset,F=Array.isArray(E.value)?E.value:[E.value];let O=0;for(let k=0;k<F.length;k++){const B=F[k],N=x(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,L+O,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,O),O+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,M,_,T){const w=y.value,b=M+"_"+_;if(T[b]===void 0)return typeof w=="number"||typeof w=="boolean"?T[b]=w:T[b]=w.clone(),!0;{const R=T[b];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return T[b]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(y){const M=y.uniforms;let _=0;const T=16;for(let b=0,R=M.length;b<R;b++){const S=Array.isArray(M[b])?M[b]:[M[b]];for(let v=0,E=S.length;v<E;v++){const L=S[v],F=Array.isArray(L.value)?L.value:[L.value];for(let O=0,k=F.length;O<k;O++){const B=F[O],N=x(B),z=_%T,Z=z%N.boundary,X=z+Z;_+=Z,X!==0&&T-X<N.storage&&(_+=T-X),L.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=N.storage}}}const w=_%T;return w>0&&(_+=T-w),y.__size=_,y.__cache={},this}function x(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){const M=y.target;M.removeEventListener("dispose",m);const _=r.indexOf(M.__bindingPointIndex);r.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:l,update:u,dispose:p}}class Hm{constructor(t={}){const{canvas:e=Du(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:c=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Oe,this.toneMapping=ni,this.toneMappingExposure=1;const _=this;let T=!1,w=0,b=0,R=null,S=-1,v=null;const E=new He,L=new He;let F=null;const O=new Ce(0);let k=0,B=e.width,N=e.height,z=1,Z=null,X=null;const H=new He(0,0,B,N),Y=new He(0,0,B,N);let ft=!1;const V=new xa;let ot=!1,Q=!1;this.transmissionResolutionScale=1;const rt=new Be,vt=new Be,Et=new q,wt=new He,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function J(){return R===null?z:1}let C=n;function ut(P,K){return e.getContext(P,K)}try{const P={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${sa}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),C===null){const K="webgl2";if(C=ut(K,P),C===null)throw ut(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let nt,ht,gt,Ot,Tt,D,A,j,pt,Mt,mt,Ht,Pt,Nt,Kt,yt,zt,Zt,ee,Ut,it,bt,_t,U;function st(){nt=new K0(C),nt.init(),bt=new Lm(C,nt),ht=new W0(C,nt,t,bt),gt=new Dm(C,nt),ht.reverseDepthBuffer&&c&&gt.buffers.depth.setReversed(!0),Ot=new tp(C),Tt=new _m,D=new Im(C,nt,gt,Tt,ht,bt,Ot),A=new Y0(_),j=new J0(_),pt=new od(C),_t=new k0(C,pt),Mt=new j0(C,pt,Ot,_t),mt=new np(C,Mt,pt,Ot),ee=new ep(C,ht,D),yt=new X0(Tt),Ht=new xm(_,A,j,nt,ht,_t,yt),Pt=new Bm(_,Tt),Nt=new Mm,Kt=new Tm(nt),Zt=new H0(_,A,j,gt,mt,f,l),zt=new Rm(_,mt,ht),U=new Gm(C,Ot,ht,gt),Ut=new V0(C,nt,Ot),it=new Q0(C,nt,Ot),Ot.programs=Ht.programs,_.capabilities=ht,_.extensions=nt,_.properties=Tt,_.renderLists=Nt,_.shadowMap=zt,_.state=gt,_.info=Ot}st();const $=new Om(_,C);this.xr=$,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const P=nt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=nt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(P){P!==void 0&&(z=P,this.setSize(B,N,!1))},this.getSize=function(P){return P.set(B,N)},this.setSize=function(P,K,tt=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=P,N=K,e.width=Math.floor(P*z),e.height=Math.floor(K*z),tt===!0&&(e.style.width=P+"px",e.style.height=K+"px"),this.setViewport(0,0,P,K)},this.getDrawingBufferSize=function(P){return P.set(B*z,N*z).floor()},this.setDrawingBufferSize=function(P,K,tt){B=P,N=K,z=tt,e.width=Math.floor(P*tt),e.height=Math.floor(K*tt),this.setViewport(0,0,P,K)},this.getCurrentViewport=function(P){return P.copy(E)},this.getViewport=function(P){return P.copy(H)},this.setViewport=function(P,K,tt,at){P.isVector4?H.set(P.x,P.y,P.z,P.w):H.set(P,K,tt,at),gt.viewport(E.copy(H).multiplyScalar(z).round())},this.getScissor=function(P){return P.copy(Y)},this.setScissor=function(P,K,tt,at){P.isVector4?Y.set(P.x,P.y,P.z,P.w):Y.set(P,K,tt,at),gt.scissor(L.copy(Y).multiplyScalar(z).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(P){gt.setScissorTest(ft=P)},this.setOpaqueSort=function(P){Z=P},this.setTransparentSort=function(P){X=P},this.getClearColor=function(P){return P.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(P=!0,K=!0,tt=!0){let at=0;if(P){let G=!1;if(R!==null){const dt=R.texture.format;G=dt===ha||dt===ua||dt===la}if(G){const dt=R.texture.type,At=dt===Wn||dt===Si||dt===ws||dt===Ki||dt===ra||dt===aa,Dt=Zt.getClearColor(),It=Zt.getClearAlpha(),Wt=Dt.r,Bt=Dt.g,Lt=Dt.b;At?(g[0]=Wt,g[1]=Bt,g[2]=Lt,g[3]=It,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=Wt,x[1]=Bt,x[2]=Lt,x[3]=It,C.clearBufferiv(C.COLOR,0,x))}else at|=C.COLOR_BUFFER_BIT}K&&(at|=C.DEPTH_BUFFER_BIT),tt&&(at|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Zt.dispose(),Nt.dispose(),Kt.dispose(),Tt.dispose(),A.dispose(),j.dispose(),mt.dispose(),_t.dispose(),U.dispose(),Ht.dispose(),$.dispose(),$.removeEventListener("sessionstart",ne),$.removeEventListener("sessionend",re),Jt.stop()};function et(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const P=Ot.autoReset,K=zt.enabled,tt=zt.autoUpdate,at=zt.needsUpdate,G=zt.type;st(),Ot.autoReset=P,zt.enabled=K,zt.autoUpdate=tt,zt.needsUpdate=at,zt.type=G}function xt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function St(P){const K=P.target;K.removeEventListener("dispose",St),qt(K)}function qt(P){Yt(P),Tt.remove(P)}function Yt(P){const K=Tt.get(P).programs;K!==void 0&&(K.forEach(function(tt){Ht.releaseProgram(tt)}),P.isShaderMaterial&&Ht.releaseShaderCache(P))}this.renderBufferDirect=function(P,K,tt,at,G,dt){K===null&&(K=Ft);const At=G.isMesh&&G.matrixWorld.determinant()<0,Dt=Ct(P,K,tt,at,G);gt.setMaterial(at,At);let It=tt.index,Wt=1;if(at.wireframe===!0){if(It=Mt.getWireframeAttribute(tt),It===void 0)return;Wt=2}const Bt=tt.drawRange,Lt=tt.attributes.position;let Xt=Bt.start*Wt,ae=(Bt.start+Bt.count)*Wt;dt!==null&&(Xt=Math.max(Xt,dt.start*Wt),ae=Math.min(ae,(dt.start+dt.count)*Wt)),It!==null?(Xt=Math.max(Xt,0),ae=Math.min(ae,It.count)):Lt!=null&&(Xt=Math.max(Xt,0),ae=Math.min(ae,Lt.count));const fe=ae-Xt;if(fe<0||fe===1/0)return;_t.setup(G,at,Dt,tt,It);let ve,le=Ut;if(It!==null&&(ve=pt.get(It),le=it,le.setIndex(ve)),G.isMesh)at.wireframe===!0?(gt.setLineWidth(at.wireframeLinewidth*J()),le.setMode(C.LINES)):le.setMode(C.TRIANGLES);else if(G.isLine){let te=at.linewidth;te===void 0&&(te=1),gt.setLineWidth(te*J()),G.isLineSegments?le.setMode(C.LINES):G.isLineLoop?le.setMode(C.LINE_LOOP):le.setMode(C.LINE_STRIP)}else G.isPoints?le.setMode(C.POINTS):G.isSprite&&le.setMode(C.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)pi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),le.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))le.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const te=G._multiDrawStarts,Ie=G._multiDrawCounts,we=G._multiDrawCount,ke=It?pt.get(It).bytesPerElement:1,xn=Tt.get(at).currentProgram.getUniforms();for(let qe=0;qe<we;qe++)xn.setValue(C,"_gl_DrawID",qe),le.render(te[qe]/ke,Ie[qe])}else if(G.isInstancedMesh)le.renderInstances(Xt,fe,G.count);else if(tt.isInstancedBufferGeometry){const te=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Ie=Math.min(tt.instanceCount,te);le.renderInstances(Xt,fe,Ie)}else le.render(Xt,fe)};function Gt(P,K,tt){P.transparent===!0&&P.side===Ye&&P.forceSinglePass===!1?(P.side=dn,P.needsUpdate=!0,kt(P,K,tt),P.side=oi,P.needsUpdate=!0,kt(P,K,tt),P.side=Ye):kt(P,K,tt)}this.compile=function(P,K,tt=null){tt===null&&(tt=P),p=Kt.get(tt),p.init(K),M.push(p),tt.traverseVisible(function(G){G.isLight&&G.layers.test(K.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),P!==tt&&P.traverseVisible(function(G){G.isLight&&G.layers.test(K.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const at=new Set;return P.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const dt=G.material;if(dt)if(Array.isArray(dt))for(let At=0;At<dt.length;At++){const Dt=dt[At];Gt(Dt,tt,G),at.add(Dt)}else Gt(dt,tt,G),at.add(dt)}),p=M.pop(),at},this.compileAsync=function(P,K,tt=null){const at=this.compile(P,K,tt);return new Promise(G=>{function dt(){if(at.forEach(function(At){Tt.get(At).currentProgram.isReady()&&at.delete(At)}),at.size===0){G(P);return}setTimeout(dt,10)}nt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let ie=null;function ge(P){ie&&ie(P)}function ne(){Jt.stop()}function re(){Jt.start()}const Jt=new zl;Jt.setAnimationLoop(ge),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(P){ie=P,$.setAnimationLoop(P),P===null?Jt.stop():Jt.start()},$.addEventListener("sessionstart",ne),$.addEventListener("sessionend",re),this.render=function(P,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(K),K=$.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,K,R),p=Kt.get(P,M.length),p.init(K),M.push(p),vt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),V.setFromProjectionMatrix(vt),Q=this.localClippingEnabled,ot=yt.init(this.clippingPlanes,Q),m=Nt.get(P,y.length),m.init(),y.push(m),$.enabled===!0&&$.isPresenting===!0){const dt=_.xr.getDepthSensingMesh();dt!==null&&se(dt,K,-1/0,_.sortObjects)}se(P,K,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Z,X),ct=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,ct&&Zt.addToRenderList(m,P),this.info.render.frame++,ot===!0&&yt.beginShadows();const tt=p.state.shadowsArray;zt.render(tt,P,K),ot===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();const at=m.opaque,G=m.transmissive;if(p.setupLights(),K.isArrayCamera){const dt=K.cameras;if(G.length>0)for(let At=0,Dt=dt.length;At<Dt;At++){const It=dt[At];Se(at,G,P,It)}ct&&Zt.render(P);for(let At=0,Dt=dt.length;At<Dt;At++){const It=dt[At];pe(m,P,It,It.viewport)}}else G.length>0&&Se(at,G,P,K),ct&&Zt.render(P),pe(m,P,K);R!==null&&b===0&&(D.updateMultisampleRenderTarget(R),D.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(_,P,K),_t.resetDefaultState(),S=-1,v=null,M.pop(),M.length>0?(p=M[M.length-1],ot===!0&&yt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function se(P,K,tt,at){if(P.visible===!1)return;if(P.layers.test(K.layers)){if(P.isGroup)tt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(K);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||V.intersectsSprite(P)){at&&wt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(vt);const At=mt.update(P),Dt=P.material;Dt.visible&&m.push(P,At,Dt,tt,wt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||V.intersectsObject(P))){const At=mt.update(P),Dt=P.material;if(at&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),wt.copy(P.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),wt.copy(At.boundingSphere.center)),wt.applyMatrix4(P.matrixWorld).applyMatrix4(vt)),Array.isArray(Dt)){const It=At.groups;for(let Wt=0,Bt=It.length;Wt<Bt;Wt++){const Lt=It[Wt],Xt=Dt[Lt.materialIndex];Xt&&Xt.visible&&m.push(P,At,Xt,tt,wt.z,Lt)}}else Dt.visible&&m.push(P,At,Dt,tt,wt.z,null)}}const dt=P.children;for(let At=0,Dt=dt.length;At<Dt;At++)se(dt[At],K,tt,at)}function pe(P,K,tt,at){const G=P.opaque,dt=P.transmissive,At=P.transparent;p.setupLightsView(tt),ot===!0&&yt.setGlobalState(_.clippingPlanes,tt),at&&gt.viewport(E.copy(at)),G.length>0&&Ee(G,K,tt),dt.length>0&&Ee(dt,K,tt),At.length>0&&Ee(At,K,tt),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Se(P,K,tt,at){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[at.id]===void 0&&(p.state.transmissionRenderTarget[at.id]=new wi(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?Cs:Wn,minFilter:yi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));const dt=p.state.transmissionRenderTarget[at.id],At=at.viewport||E;dt.setSize(At.z*_.transmissionResolutionScale,At.w*_.transmissionResolutionScale);const Dt=_.getRenderTarget();_.setRenderTarget(dt),_.getClearColor(O),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),ct&&Zt.render(tt);const It=_.toneMapping;_.toneMapping=ni;const Wt=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),p.setupLightsView(at),ot===!0&&yt.setGlobalState(_.clippingPlanes,at),Ee(P,tt,at),D.updateMultisampleRenderTarget(dt),D.updateRenderTargetMipmap(dt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Lt=0,Xt=K.length;Lt<Xt;Lt++){const ae=K[Lt],fe=ae.object,ve=ae.geometry,le=ae.material,te=ae.group;if(le.side===Ye&&fe.layers.test(at.layers)){const Ie=le.side;le.side=dn,le.needsUpdate=!0,Re(fe,tt,at,ve,le,te),le.side=Ie,le.needsUpdate=!0,Bt=!0}}Bt===!0&&(D.updateMultisampleRenderTarget(dt),D.updateRenderTargetMipmap(dt))}_.setRenderTarget(Dt),_.setClearColor(O,k),Wt!==void 0&&(at.viewport=Wt),_.toneMapping=It}function Ee(P,K,tt){const at=K.isScene===!0?K.overrideMaterial:null;for(let G=0,dt=P.length;G<dt;G++){const At=P[G],Dt=At.object,It=At.geometry,Wt=at===null?At.material:at,Bt=At.group;Dt.layers.test(tt.layers)&&Re(Dt,K,tt,It,Wt,Bt)}}function Re(P,K,tt,at,G,dt){P.onBeforeRender(_,K,tt,at,G,dt),P.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),G.onBeforeRender(_,K,tt,at,P,dt),G.transparent===!0&&G.side===Ye&&G.forceSinglePass===!1?(G.side=dn,G.needsUpdate=!0,_.renderBufferDirect(tt,K,at,G,P,dt),G.side=oi,G.needsUpdate=!0,_.renderBufferDirect(tt,K,at,G,P,dt),G.side=Ye):_.renderBufferDirect(tt,K,at,G,P,dt),P.onAfterRender(_,K,tt,at,G,dt)}function kt(P,K,tt){K.isScene!==!0&&(K=Ft);const at=Tt.get(P),G=p.state.lights,dt=p.state.shadowsArray,At=G.state.version,Dt=Ht.getParameters(P,G.state,dt,K,tt),It=Ht.getProgramCacheKey(Dt);let Wt=at.programs;at.environment=P.isMeshStandardMaterial?K.environment:null,at.fog=K.fog,at.envMap=(P.isMeshStandardMaterial?j:A).get(P.envMap||at.environment),at.envMapRotation=at.environment!==null&&P.envMap===null?K.environmentRotation:P.envMapRotation,Wt===void 0&&(P.addEventListener("dispose",St),Wt=new Map,at.programs=Wt);let Bt=Wt.get(It);if(Bt!==void 0){if(at.currentProgram===Bt&&at.lightsStateVersion===At)return _e(P,Dt),Bt}else Dt.uniforms=Ht.getUniforms(P),P.onBeforeCompile(Dt,_),Bt=Ht.acquireProgram(Dt,It),Wt.set(It,Bt),at.uniforms=Dt.uniforms;const Lt=at.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Lt.clippingPlanes=yt.uniform),_e(P,Dt),at.needsLights=Qt(P),at.lightsStateVersion=At,at.needsLights&&(Lt.ambientLightColor.value=G.state.ambient,Lt.lightProbe.value=G.state.probe,Lt.directionalLights.value=G.state.directional,Lt.directionalLightShadows.value=G.state.directionalShadow,Lt.spotLights.value=G.state.spot,Lt.spotLightShadows.value=G.state.spotShadow,Lt.rectAreaLights.value=G.state.rectArea,Lt.ltc_1.value=G.state.rectAreaLTC1,Lt.ltc_2.value=G.state.rectAreaLTC2,Lt.pointLights.value=G.state.point,Lt.pointLightShadows.value=G.state.pointShadow,Lt.hemisphereLights.value=G.state.hemi,Lt.directionalShadowMap.value=G.state.directionalShadowMap,Lt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Lt.spotShadowMap.value=G.state.spotShadowMap,Lt.spotLightMatrix.value=G.state.spotLightMatrix,Lt.spotLightMap.value=G.state.spotLightMap,Lt.pointShadowMap.value=G.state.pointShadowMap,Lt.pointShadowMatrix.value=G.state.pointShadowMatrix),at.currentProgram=Bt,at.uniformsList=null,Bt}function de(P){if(P.uniformsList===null){const K=P.currentProgram.getUniforms();P.uniformsList=go.seqWithValue(K.seq,P.uniforms)}return P.uniformsList}function _e(P,K){const tt=Tt.get(P);tt.outputColorSpace=K.outputColorSpace,tt.batching=K.batching,tt.batchingColor=K.batchingColor,tt.instancing=K.instancing,tt.instancingColor=K.instancingColor,tt.instancingMorph=K.instancingMorph,tt.skinning=K.skinning,tt.morphTargets=K.morphTargets,tt.morphNormals=K.morphNormals,tt.morphColors=K.morphColors,tt.morphTargetsCount=K.morphTargetsCount,tt.numClippingPlanes=K.numClippingPlanes,tt.numIntersection=K.numClipIntersection,tt.vertexAlphas=K.vertexAlphas,tt.vertexTangents=K.vertexTangents,tt.toneMapping=K.toneMapping}function Ct(P,K,tt,at,G){K.isScene!==!0&&(K=Ft),D.resetTextureUnits();const dt=K.fog,At=at.isMeshStandardMaterial?K.environment:null,Dt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Qi,It=(at.isMeshStandardMaterial?j:A).get(at.envMap||At),Wt=at.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Bt=!!tt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Lt=!!tt.morphAttributes.position,Xt=!!tt.morphAttributes.normal,ae=!!tt.morphAttributes.color;let fe=ni;at.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(fe=_.toneMapping);const ve=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,le=ve!==void 0?ve.length:0,te=Tt.get(at),Ie=p.state.lights;if(ot===!0&&(Q===!0||P!==v)){const $e=P===v&&at.id===S;yt.setState(at,P,$e)}let we=!1;at.version===te.__version?(te.needsLights&&te.lightsStateVersion!==Ie.state.version||te.outputColorSpace!==Dt||G.isBatchedMesh&&te.batching===!1||!G.isBatchedMesh&&te.batching===!0||G.isBatchedMesh&&te.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&te.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&te.instancing===!1||!G.isInstancedMesh&&te.instancing===!0||G.isSkinnedMesh&&te.skinning===!1||!G.isSkinnedMesh&&te.skinning===!0||G.isInstancedMesh&&te.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&te.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&te.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&te.instancingMorph===!1&&G.morphTexture!==null||te.envMap!==It||at.fog===!0&&te.fog!==dt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==yt.numPlanes||te.numIntersection!==yt.numIntersection)||te.vertexAlphas!==Wt||te.vertexTangents!==Bt||te.morphTargets!==Lt||te.morphNormals!==Xt||te.morphColors!==ae||te.toneMapping!==fe||te.morphTargetsCount!==le)&&(we=!0):(we=!0,te.__version=at.version);let ke=te.currentProgram;we===!0&&(ke=kt(at,K,G));let xn=!1,qe=!1,ln=!1;const Fe=ke.getUniforms(),Ve=te.uniforms;if(gt.useProgram(ke.program)&&(xn=!0,qe=!0,ln=!0),at.id!==S&&(S=at.id,qe=!0),xn||v!==P){gt.buffers.depth.getReversed()?(rt.copy(P.projectionMatrix),Lu(rt),Uu(rt),Fe.setValue(C,"projectionMatrix",rt)):Fe.setValue(C,"projectionMatrix",P.projectionMatrix),Fe.setValue(C,"viewMatrix",P.matrixWorldInverse);const Qe=Fe.map.cameraPosition;Qe!==void 0&&Qe.setValue(C,Et.setFromMatrixPosition(P.matrixWorld)),ht.logarithmicDepthBuffer&&Fe.setValue(C,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Fe.setValue(C,"isOrthographic",P.isOrthographicCamera===!0),v!==P&&(v=P,qe=!0,ln=!0)}if(G.isSkinnedMesh){Fe.setOptional(C,G,"bindMatrix"),Fe.setOptional(C,G,"bindMatrixInverse");const $e=G.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Fe.setValue(C,"boneTexture",$e.boneTexture,D))}G.isBatchedMesh&&(Fe.setOptional(C,G,"batchingTexture"),Fe.setValue(C,"batchingTexture",G._matricesTexture,D),Fe.setOptional(C,G,"batchingIdTexture"),Fe.setValue(C,"batchingIdTexture",G._indirectTexture,D),Fe.setOptional(C,G,"batchingColorTexture"),G._colorsTexture!==null&&Fe.setValue(C,"batchingColorTexture",G._colorsTexture,D));const on=tt.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&ee.update(G,tt,ke),(qe||te.receiveShadow!==G.receiveShadow)&&(te.receiveShadow=G.receiveShadow,Fe.setValue(C,"receiveShadow",G.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(Ve.envMap.value=It,Ve.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&K.environment!==null&&(Ve.envMapIntensity.value=K.environmentIntensity),qe&&(Fe.setValue(C,"toneMappingExposure",_.toneMappingExposure),te.needsLights&&jt(Ve,ln),dt&&at.fog===!0&&Pt.refreshFogUniforms(Ve,dt),Pt.refreshMaterialUniforms(Ve,at,z,N,p.state.transmissionRenderTarget[P.id]),go.upload(C,de(te),Ve,D)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(go.upload(C,de(te),Ve,D),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Fe.setValue(C,"center",G.center),Fe.setValue(C,"modelViewMatrix",G.modelViewMatrix),Fe.setValue(C,"normalMatrix",G.normalMatrix),Fe.setValue(C,"modelMatrix",G.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){const $e=at.uniformsGroups;for(let Qe=0,Ps=$e.length;Qe<Ps;Qe++){const qn=$e[Qe];U.update(qn,ke),U.bind(qn,ke)}}return ke}function jt(P,K){P.ambientLightColor.needsUpdate=K,P.lightProbe.needsUpdate=K,P.directionalLights.needsUpdate=K,P.directionalLightShadows.needsUpdate=K,P.pointLights.needsUpdate=K,P.pointLightShadows.needsUpdate=K,P.spotLights.needsUpdate=K,P.spotLightShadows.needsUpdate=K,P.rectAreaLights.needsUpdate=K,P.hemisphereLights.needsUpdate=K}function Qt(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,K,tt){Tt.get(P.texture).__webglTexture=K,Tt.get(P.depthTexture).__webglTexture=tt;const at=Tt.get(P);at.__hasExternalTextures=!0,at.__autoAllocateDepthBuffer=tt===void 0,at.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),at.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,K){const tt=Tt.get(P);tt.__webglFramebuffer=K,tt.__useDefaultFramebuffer=K===void 0};const he=C.createFramebuffer();this.setRenderTarget=function(P,K=0,tt=0){R=P,w=K,b=tt;let at=!0,G=null,dt=!1,At=!1;if(P){const It=Tt.get(P);if(It.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(C.FRAMEBUFFER,null),at=!1;else if(It.__webglFramebuffer===void 0)D.setupRenderTarget(P);else if(It.__hasExternalTextures)D.rebindTextures(P,Tt.get(P.texture).__webglTexture,Tt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Lt=P.depthTexture;if(It.__boundDepthTexture!==Lt){if(Lt!==null&&Tt.has(Lt)&&(P.width!==Lt.image.width||P.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(P)}}const Wt=P.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(At=!0);const Bt=Tt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Bt[K])?G=Bt[K][tt]:G=Bt[K],dt=!0):P.samples>0&&D.useMultisampledRTT(P)===!1?G=Tt.get(P).__webglMultisampledFramebuffer:Array.isArray(Bt)?G=Bt[tt]:G=Bt,E.copy(P.viewport),L.copy(P.scissor),F=P.scissorTest}else E.copy(H).multiplyScalar(z).floor(),L.copy(Y).multiplyScalar(z).floor(),F=ft;if(tt!==0&&(G=he),gt.bindFramebuffer(C.FRAMEBUFFER,G)&&at&&gt.drawBuffers(P,G),gt.viewport(E),gt.scissor(L),gt.setScissorTest(F),dt){const It=Tt.get(P.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+K,It.__webglTexture,tt)}else if(At){const It=Tt.get(P.texture),Wt=K;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,It.__webglTexture,tt,Wt)}else if(P!==null&&tt!==0){const It=Tt.get(P.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,It.__webglTexture,tt)}S=-1},this.readRenderTargetPixels=function(P,K,tt,at,G,dt,At){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Tt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&At!==void 0&&(Dt=Dt[At]),Dt){gt.bindFramebuffer(C.FRAMEBUFFER,Dt);try{const It=P.texture,Wt=It.format,Bt=It.type;if(!ht.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=P.width-at&&tt>=0&&tt<=P.height-G&&C.readPixels(K,tt,at,G,bt.convert(Wt),bt.convert(Bt),dt)}finally{const It=R!==null?Tt.get(R).__webglFramebuffer:null;gt.bindFramebuffer(C.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(P,K,tt,at,G,dt,At){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Tt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&At!==void 0&&(Dt=Dt[At]),Dt){const It=P.texture,Wt=It.format,Bt=It.type;if(!ht.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=P.width-at&&tt>=0&&tt<=P.height-G){gt.bindFramebuffer(C.FRAMEBUFFER,Dt);const Lt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Lt),C.bufferData(C.PIXEL_PACK_BUFFER,dt.byteLength,C.STREAM_READ),C.readPixels(K,tt,at,G,bt.convert(Wt),bt.convert(Bt),0);const Xt=R!==null?Tt.get(R).__webglFramebuffer:null;gt.bindFramebuffer(C.FRAMEBUFFER,Xt);const ae=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Iu(C,ae,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Lt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,dt),C.deleteBuffer(Lt),C.deleteSync(ae),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,K=null,tt=0){P.isTexture!==!0&&(pi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,P=arguments[1]);const at=Math.pow(2,-tt),G=Math.floor(P.image.width*at),dt=Math.floor(P.image.height*at),At=K!==null?K.x:0,Dt=K!==null?K.y:0;D.setTexture2D(P,0),C.copyTexSubImage2D(C.TEXTURE_2D,tt,0,0,At,Dt,G,dt),gt.unbindTexture()};const Me=C.createFramebuffer(),ye=C.createFramebuffer();this.copyTextureToTexture=function(P,K,tt=null,at=null,G=0,dt=null){P.isTexture!==!0&&(pi("WebGLRenderer: copyTextureToTexture function signature has changed."),at=arguments[0]||null,P=arguments[1],K=arguments[2],dt=arguments[3]||0,tt=null),dt===null&&(G!==0?(pi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),dt=G,G=0):dt=0);let At,Dt,It,Wt,Bt,Lt,Xt,ae,fe;const ve=P.isCompressedTexture?P.mipmaps[dt]:P.image;if(tt!==null)At=tt.max.x-tt.min.x,Dt=tt.max.y-tt.min.y,It=tt.isBox3?tt.max.z-tt.min.z:1,Wt=tt.min.x,Bt=tt.min.y,Lt=tt.isBox3?tt.min.z:0;else{const on=Math.pow(2,-G);At=Math.floor(ve.width*on),Dt=Math.floor(ve.height*on),P.isDataArrayTexture?It=ve.depth:P.isData3DTexture?It=Math.floor(ve.depth*on):It=1,Wt=0,Bt=0,Lt=0}at!==null?(Xt=at.x,ae=at.y,fe=at.z):(Xt=0,ae=0,fe=0);const le=bt.convert(K.format),te=bt.convert(K.type);let Ie;K.isData3DTexture?(D.setTexture3D(K,0),Ie=C.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(D.setTexture2DArray(K,0),Ie=C.TEXTURE_2D_ARRAY):(D.setTexture2D(K,0),Ie=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,K.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,K.unpackAlignment);const we=C.getParameter(C.UNPACK_ROW_LENGTH),ke=C.getParameter(C.UNPACK_IMAGE_HEIGHT),xn=C.getParameter(C.UNPACK_SKIP_PIXELS),qe=C.getParameter(C.UNPACK_SKIP_ROWS),ln=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ve.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ve.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Wt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Bt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Lt);const Fe=P.isDataArrayTexture||P.isData3DTexture,Ve=K.isDataArrayTexture||K.isData3DTexture;if(P.isDepthTexture){const on=Tt.get(P),$e=Tt.get(K),Qe=Tt.get(on.__renderTarget),Ps=Tt.get($e.__renderTarget);gt.bindFramebuffer(C.READ_FRAMEBUFFER,Qe.__webglFramebuffer),gt.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ps.__webglFramebuffer);for(let qn=0;qn<It;qn++)Fe&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Tt.get(P).__webglTexture,G,Lt+qn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Tt.get(K).__webglTexture,dt,fe+qn)),C.blitFramebuffer(Wt,Bt,At,Dt,Xt,ae,At,Dt,C.DEPTH_BUFFER_BIT,C.NEAREST);gt.bindFramebuffer(C.READ_FRAMEBUFFER,null),gt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(G!==0||P.isRenderTargetTexture||Tt.has(P)){const on=Tt.get(P),$e=Tt.get(K);gt.bindFramebuffer(C.READ_FRAMEBUFFER,Me),gt.bindFramebuffer(C.DRAW_FRAMEBUFFER,ye);for(let Qe=0;Qe<It;Qe++)Fe?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,on.__webglTexture,G,Lt+Qe):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,on.__webglTexture,G),Ve?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,$e.__webglTexture,dt,fe+Qe):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,$e.__webglTexture,dt),G!==0?C.blitFramebuffer(Wt,Bt,At,Dt,Xt,ae,At,Dt,C.COLOR_BUFFER_BIT,C.NEAREST):Ve?C.copyTexSubImage3D(Ie,dt,Xt,ae,fe+Qe,Wt,Bt,At,Dt):C.copyTexSubImage2D(Ie,dt,Xt,ae,Wt,Bt,At,Dt);gt.bindFramebuffer(C.READ_FRAMEBUFFER,null),gt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Ve?P.isDataTexture||P.isData3DTexture?C.texSubImage3D(Ie,dt,Xt,ae,fe,At,Dt,It,le,te,ve.data):K.isCompressedArrayTexture?C.compressedTexSubImage3D(Ie,dt,Xt,ae,fe,At,Dt,It,le,ve.data):C.texSubImage3D(Ie,dt,Xt,ae,fe,At,Dt,It,le,te,ve):P.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,dt,Xt,ae,At,Dt,le,te,ve.data):P.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,dt,Xt,ae,ve.width,ve.height,le,ve.data):C.texSubImage2D(C.TEXTURE_2D,dt,Xt,ae,At,Dt,le,te,ve);C.pixelStorei(C.UNPACK_ROW_LENGTH,we),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ke),C.pixelStorei(C.UNPACK_SKIP_PIXELS,xn),C.pixelStorei(C.UNPACK_SKIP_ROWS,qe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ln),dt===0&&K.generateMipmaps&&C.generateMipmap(Ie),gt.unbindTexture()},this.copyTextureToTexture3D=function(P,K,tt=null,at=null,G=0){return P.isTexture!==!0&&(pi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),tt=arguments[0]||null,at=arguments[1]||null,P=arguments[2],K=arguments[3],G=arguments[4]||0),pi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,K,tt,at,G)},this.initRenderTarget=function(P){Tt.get(P).__webglFramebuffer===void 0&&D.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?D.setTextureCube(P,0):P.isData3DTexture?D.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?D.setTexture2DArray(P,0):D.setTexture2D(P,0),gt.unbindTexture()},this.resetState=function(){w=0,b=0,R=null,gt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ue._getUnpackColorSpace()}}function ai(i){let t=i>>>0;return function(){t+=1831565813;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}function xe(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function Ne(i,t=!0){return i.wrapS=Ss,i.wrapT=Ss,i.anisotropy=8,t&&(i.colorSpace=Oe),i.needsUpdate=!0,i}function Bc(i,t,e={}){const s=ai(i),o=xe(512,512),r=xe(512,512),a=o.getContext("2d"),l=r.getContext("2d");a.fillStyle=t.mortar,a.fillRect(0,0,512,512),l.fillStyle="#383838",l.fillRect(0,0,512,512);const u=e.rows||14,h=512/u,d=e.gap||3.5;for(let c=0;c<u;c++){const f=c*h,g=h-d;let x=-s()*48;for(;x<560;){const m=e.ashlar?58+s()*54:38+s()*64,p=m-d,y=e.ashlar?(s()-.5)*1.6:(s()-.5)*4.5,M=e.ashlar?(s()-.5)*1.5:(s()-.5)*5,_=t.stones[Math.floor(s()*t.stones.length)],T=.86+s()*.28,w=Math.min(255,Math.max(0,Math.round(_[0]*T))),b=Math.min(255,Math.max(0,Math.round(_[1]*T))),R=Math.min(255,Math.max(0,Math.round(_[2]*T))),S=v=>{const E=x+v,L=f+y+d*.5,F=Math.max(8,g+M),O=e.ashlar?2.5:5.5;a.beginPath(),a.roundRect(E,L,p,F,O),a.fillStyle=`rgb(${w},${b},${R})`,a.fill();const k=a.createLinearGradient(E,L,E,L+F);k.addColorStop(0,"rgba(255,248,236,0.12)"),k.addColorStop(.75,"rgba(0,0,0,0)"),k.addColorStop(1,"rgba(0,0,0,0.22)"),a.fillStyle=k,a.fill();for(let N=0;N<5;N++){const z=E+s()*p,Z=L+s()*F,X=1+s()*3;a.fillStyle=s()>.5?"rgba(255,250,240,0.06)":"rgba(30,28,22,0.09)",a.fillRect(z,Z,X,X)}const B=Math.round(145+s()*90);l.beginPath(),l.roundRect(E,L,p,F,O),l.fillStyle=`rgb(${B},${B},${B})`,l.fill()};S(0),x<0&&S(512),x+p>512&&S(-512),x+=m}}for(let c=0;c<3600;c++){const f=s()*512,g=s()*512,x=.04+s()*.07;a.fillStyle=s()>.5?`rgba(255,248,230,${x})`:`rgba(25,22,18,${x})`,a.fillRect(f,g,1.5,1.5)}return{map:Ne(new me(o),!0),bumpMap:Ne(new me(r),!1)}}function Gc(i,t="slate"){const n=ai(i),s=xe(512,512),o=xe(512,512),r=s.getContext("2d"),a=o.getContext("2d");if(t==="slate"){r.fillStyle="#2d3135",r.fillRect(0,0,512,512),a.fillStyle="#303030",a.fillRect(0,0,512,512);const l=18,u=512/l;for(let h=0;h<l;h++){const d=h*u;let c=-30+h%2*18;for(;c<542;){const f=34+n()*26,g=u-2,x=66+Math.floor(n()*34),m=Math.floor(n()*10),p=Math.floor(n()*12),y=x+m,M=x+3+Math.floor(m*.5),_=x+p;r.fillStyle=`rgb(${y},${M},${_})`,r.fillRect(c,d,f-2,g),n()>.86&&(r.fillStyle=`rgba(116, 128, 72, ${.18+n()*.22})`,r.fillRect(c+n()*6,d+n()*6,f*.45,g*.45)),r.fillStyle="rgba(10, 12, 14, 0.45)",r.fillRect(c,d+g-3,f-2,3);const T=Math.round(130+n()*90);a.fillStyle=`rgb(${T},${T},${T})`,a.fillRect(c,d,f-2,g-2),c+=f}}}else{r.fillStyle="#5a3a29",r.fillRect(0,0,512,512),a.fillStyle="#404040",a.fillRect(0,0,512,512);const l=16,u=10,h=512/l,d=512/u;for(let c=0;c<u;c++)for(let f=0;f<l;f++){const g=f*h,x=c*d,m=n(),p=Math.round(145+m*38),y=Math.round(86+m*26),M=Math.round(56+m*18),_=r.createLinearGradient(g,x,g+h,x);_.addColorStop(0,`rgb(${p-32},${y-20},${M-14})`),_.addColorStop(.45,`rgb(${p+12},${y+8},${M+5})`),_.addColorStop(1,`rgb(${p-40},${y-26},${M-18})`),r.fillStyle=_,r.fillRect(g,x,h,d-2),r.fillStyle="rgba(20,10,5,0.4)",r.fillRect(g,x+d-4,h,4);const T=a.createLinearGradient(g,x,g+h,x);T.addColorStop(0,"#3a3a3a"),T.addColorStop(.5,"#eaeaea"),T.addColorStop(1,"#3a3a3a"),a.fillStyle=T,a.fillRect(g,x,h,d-2)}}return{map:Ne(new me(s),!0),bumpMap:Ne(new me(o),!1)}}function km(){const t=ai(99123),e=xe(256,256),n=e.getContext("2d");n.fillStyle="#808080",n.fillRect(0,0,256,256);for(let o=0;o<6e3;o++){const r=Math.round(90+t()*80);n.fillStyle=`rgb(${r},${r},${r})`;const a=1+t()*3;n.fillRect(t()*256,t()*256,a,a)}const s=Ne(new me(e),!1);return s.repeat.set(90,90),s}function Vm(){const t=[{mortar:"#8f8574",stones:[[176,162,141],[163,148,127],[184,173,152],[149,136,118]],opts:{rows:14,ashlar:!0,gap:3}},{mortar:"#77746d",stones:[[145,142,134],[130,127,120],[158,154,145],[120,118,112]],opts:{rows:15,ashlar:!1,gap:3.5}},{mortar:"#b2a896",stones:[[192,181,163],[176,165,148],[162,153,138],[200,190,174]],opts:{rows:13,ashlar:!1,gap:4.5}},{mortar:"#696054",stones:[[126,114,99],[112,102,89],[140,126,109],[104,94,82]],opts:{rows:16,ashlar:!1,gap:3.5}}].map((r,a)=>{const{map:l,bumpMap:u}=Bc(1e3+a*137,r,r.opts);return{map:l,bumpMap:u,createMaterial(h=1,d=1){const c=l.clone(),f=u.clone();return c.repeat.set(h,d),f.repeat.set(h,d),c.needsUpdate=!0,f.needsUpdate=!0,new Rt({map:c,bumpMap:f,bumpScale:.08,roughness:.92,metalness:.02})}}}),e=Gc(3001,"slate"),n=Gc(3009,"tile"),s=[e,n],o=Bc(777,{mortar:"#887f70",stones:[[168,157,139],[154,144,127],[179,169,151],[146,137,121]]},{rows:18,ashlar:!0,gap:2.5});return{stones:t,roofs:s,churchStone:o,groundDetailBump:km(),darkTimber:new Rt({color:4928805,roughness:.88,metalness:.02}),oakDoor:new Rt({color:3876376,roughness:.85,metalness:.05}),lintelStone:new Rt({color:10787465,roughness:.9,metalness:.02}),darkGlass:new Rt({color:1778730,roughness:.25,metalness:.35}),iron:new Rt({color:2500650,roughness:.55,metalness:.72}),shutterColors:[new Rt({color:3492666,roughness:.82}),new Rt({color:6044712,roughness:.82}),new Rt({color:3819862,roughness:.82})],belfryDark:new Rt({color:1381394,roughness:.95}),highlightLineMat:new Al({color:15052138,transparent:!0,opacity:.9}),...Wm(),...Ym(),...qm(),...$m(),...Zm()}}function Wm(){const i=ai(220194),t=512,e=xe(t,t),n=xe(t,t),s=e.getContext("2d"),o=n.getContext("2d");s.fillStyle="#904847",s.fillRect(0,0,t,t),o.fillStyle="#808080",o.fillRect(0,0,t,t);for(let v=0;v<65;v++){const E=i()*t,L=i()*t,F=36+i()*68,O=s.createRadialGradient(E,L,4,E,L,F),k=i()>.45;O.addColorStop(0,k?"rgba(164, 86, 80, 0.16)":"rgba(104, 48, 48, 0.18)"),O.addColorStop(1,"rgba(144, 72, 71, 0)"),s.fillStyle=O,s.fillRect(E-F,L-F,F*2,F*2)}for(let v=0;v<18e3;v++){const E=i()*t,L=i()*t,F=1.2+i()*3.1,O=i();O>.62?(s.fillStyle=`rgba(176, 98, 92, ${.22+i()*.25})`,o.fillStyle=`rgb(${200+Math.floor(i()*55)},${200+Math.floor(i()*55)},${200+Math.floor(i()*55)})`):O<.34?(s.fillStyle=`rgba(92, 42, 42, ${.25+i()*.28})`,o.fillStyle=`rgb(${40+Math.floor(i()*55)},${40+Math.floor(i()*55)},${40+Math.floor(i()*55)})`):(s.fillStyle=`rgba(146, 74, 72, ${.18+i()*.2})`,o.fillStyle=`rgb(${120+Math.floor(i()*45)},${120+Math.floor(i()*45)},${120+Math.floor(i()*45)})`),s.fillRect(E,L,F,F),o.fillRect(E,L,F,F)}const r=Ne(new me(e),!0),a=Ne(new me(n),!1),l=xe(512,64),u=l.getContext("2d");u.fillStyle="#eee9dd",u.fillRect(0,0,512,64),u.fillStyle="#b9b09e",u.fillRect(0,0,512,5),u.fillRect(0,59,512,5);for(let v=16;v<512;v+=32)u.fillStyle="#6f645d",u.beginPath(),u.arc(v,32,6.5,0,Math.PI*2),u.fill(),u.fillStyle="#dfd8ca",u.beginPath(),u.arc(v,32,2.8,0,Math.PI*2),u.fill(),u.fillStyle="#7e736b",u.beginPath(),u.moveTo(v+16,22),u.lineTo(v+21,32),u.lineTo(v+16,42),u.lineTo(v+11,32),u.closePath(),u.fill();const h=Ne(new me(l),!0);h.repeat.set(9,1);const d=xe(256,64),c=d.getContext("2d");c.clearRect(0,0,256,64),c.fillStyle="#efeae0",c.fillRect(0,0,256,36),c.fillStyle="#cfc7b7",c.fillRect(0,32,256,5),c.fillStyle="#efeae0";for(let v=0;v<256;v+=16)c.fillRect(v+2,36,9,19);const f=Ne(new me(d),!0);f.repeat.set(16,1);const g=xe(512,384),x=xe(512,384),m=g.getContext("2d"),p=x.getContext("2d");m.fillStyle="#6f472c",m.fillRect(0,0,512,384),p.fillStyle="#707070",p.fillRect(0,0,512,384);const y=32,M=512/y;for(let v=0;v<y;v++){const E=v*M,L=.88+i()*.24,F=Math.min(255,Math.round(126*L)),O=Math.min(255,Math.round(82*L)),k=Math.min(255,Math.round(52*L));m.fillStyle=`rgb(${F},${O},${k})`,m.fillRect(E+1,0,M-2.5,384),m.fillStyle="rgba(28, 16, 8, 0.55)",m.fillRect(E+M-2,0,2,384),p.fillStyle="#c8c8c8",p.fillRect(E+1,0,M-2.5,384),p.fillStyle="#242424",p.fillRect(E+M-2,0,2,384)}m.fillStyle="#26170d",m.fillRect(253,0,6,384);const _=m.createLinearGradient(0,310,0,384);_.addColorStop(0,"rgba(0,0,0,0)"),_.addColorStop(1,"rgba(20,14,10,0.38)"),m.fillStyle=_,m.fillRect(0,310,512,74),m.fillStyle="#737679";for(const v of[76,300])m.fillRect(0,v,130,12),m.fillRect(382,v,130,12),m.fillStyle="#404244",m.fillRect(0,v+10,130,3),m.fillRect(382,v+10,130,3),m.fillStyle="#737679";const T=new me(g);T.colorSpace=Oe,T.anisotropy=8;const w=new me(x),b=xe(256,160),R=b.getContext("2d");R.clearRect(0,0,256,160),R.fillStyle="#9b9a94",R.beginPath(),R.moveTo(18,160),R.lineTo(14,108),R.quadraticCurveTo(40,74,82,82),R.quadraticCurveTo(118,52,162,66),R.quadraticCurveTo(212,58,224,106),R.quadraticCurveTo(240,132,236,160),R.closePath(),R.fill();for(let v=0;v<900;v++){const E=20+i()*210,L=65+i()*94;R.fillStyle=i()>.5?"rgba(215,212,202,0.12)":"rgba(65,64,60,0.16)",R.fillRect(E,L,2.5,2.5)}const S=new me(b);return S.colorSpace=Oe,{c01Stucco:{map:r,bumpMap:a},c01FriezeMat:new Rt({map:h,roughness:.88,metalness:0}),c01DentilMat:new Rt({map:f,transparent:!0,alphaTest:.25,roughness:.85,metalness:0}),c01CreamPlaster:new Rt({color:15525852,roughness:.85,metalness:.01}),c01WarmWood:new Rt({color:8080170,roughness:.72,metalness:.04}),c01BlueTrim:new Rt({color:2506598,roughness:.8,metalness:.05}),c01GarageGateMat:new Rt({map:T,bumpMap:w,bumpScale:.06,roughness:.78,metalness:.06}),c01WeatheredPatchMat:new Rt({map:S,transparent:!0,depthWrite:!1,roughness:.96,metalness:0}),c01PlaqueMat:Xm()}}function Xm(){const i=xe(128,84),t=i.getContext("2d");t.fillStyle="#f2ead8",t.fillRect(0,0,128,84),t.strokeStyle="#3d5875",t.lineWidth=6,t.strokeRect(5,5,118,74),t.fillStyle="#2d455e",t.font="bold 28px Georgia, serif",t.textAlign="center",t.fillText("Nº 22",64,52);const e=new me(i);return e.colorSpace=Oe,new Rt({map:e,roughness:.55,metalness:.05})}function Ym(){const i=ai(2101894),t=512,e=xe(t,t),n=xe(t,t),s=e.getContext("2d"),o=n.getContext("2d");s.fillStyle="#aba69a",s.fillRect(0,0,t,t),o.fillStyle="#3c3c3c",o.fillRect(0,0,t,t);const r=[[140,144,148],[154,152,144],[168,159,142],[176,158,128],[130,134,138],[162,160,152]];let a=0;for(;a<t;){const k=18+Math.floor(i()*19),B=2.6+i()*1.4;let N=-i()*44;for(;N<t+44;){const z=22+i()*54,Z=(i()-.5)*4.5,X=(i()-.5)*2.5,H=r[Math.floor(i()*r.length)],Y=.88+i()*.22,ft=Math.min(255,Math.max(0,Math.round(H[0]*Y))),V=Math.min(255,Math.max(0,Math.round(H[1]*Y))),ot=Math.min(255,Math.max(0,Math.round(H[2]*Y))),Q=Math.round(148+i()*92),rt=vt=>{const Et=N+vt+B*.5,wt=a+X+B*.5,Ft=Math.max(10,z-B),ct=Math.max(10,k-B+Z),J=2.5+i()*3.5;s.beginPath(),s.roundRect(Et,wt,Ft,ct,J),s.fillStyle=`rgb(${ft},${V},${ot})`,s.fill();const C=s.createLinearGradient(Et,wt,Et,wt+ct);C.addColorStop(0,"rgba(255,252,242,0.14)"),C.addColorStop(.68,"rgba(0,0,0,0)"),C.addColorStop(1,"rgba(22,22,20,0.24)"),s.fillStyle=C,s.fill(),o.beginPath(),o.roundRect(Et,wt,Ft,ct,J),o.fillStyle=`rgb(${Q},${Q},${Q})`,o.fill()};rt(0),N<0&&rt(t),N+z>t&&rt(-t),N+=z}a+=k}for(let k=0;k<4200;k++){const B=i()*t,N=i()*t,z=.04+i()*.07;s.fillStyle=i()>.5?`rgba(255,250,238,${z})`:`rgba(26,26,24,${z})`,s.fillRect(B,N,1.6,1.6)}const l=Ne(new me(e),!0),u=Ne(new me(n),!1),h=xe(512,512),d=xe(512,512),c=h.getContext("2d"),f=d.getContext("2d");c.fillStyle="#363f47",c.fillRect(0,0,512,512),f.fillStyle="#404040",f.fillRect(0,0,512,512);const g=20,x=14,m=512/g,p=512/x;for(let k=0;k<x;k++)for(let B=0;B<g;B++){const N=B*m,z=k*p,Z=.88+i()*.24,X=Math.round(62*Z),H=Math.round(72*Z),Y=Math.round(80*Z),ft=c.createLinearGradient(N,z,N+m,z);ft.addColorStop(0,`rgb(${X-14},${H-15},${Y-16})`),ft.addColorStop(.5,`rgb(${X+12},${H+14},${Y+16})`),ft.addColorStop(1,`rgb(${X-16},${H-17},${Y-18})`),c.fillStyle=ft,c.fillRect(N,z,m,p-1.5),c.fillStyle="rgba(12,16,20,0.48)",c.fillRect(N,z+p-3,m,3);const V=f.createLinearGradient(N,z,N+m,z);V.addColorStop(0,"#363636"),V.addColorStop(.5,"#e8e8e8"),V.addColorStop(1,"#363636"),f.fillStyle=V,f.fillRect(N,z,m,p-2)}const y=Ne(new me(h),!0),M=Ne(new me(d),!1),_=xe(256,256),T=xe(256,256),w=_.getContext("2d"),b=T.getContext("2d");w.fillStyle="#703d24",w.fillRect(0,0,256,256),b.fillStyle="#404040",b.fillRect(0,0,256,256);const R=28,S=256/R;for(let k=0;k<R;k++){const B=k*S,N=.9+i()*.2;w.fillStyle=`rgb(${Math.round(145*N)},${Math.round(82*N)},${Math.round(52*N)})`,w.fillRect(0,B+1,256,S-2.2),w.fillStyle="rgba(32,14,8,0.55)",w.fillRect(0,B+S-1.8,256,1.8),b.fillStyle="#d4d4d4",b.fillRect(0,B+1,256,S-2.2)}const v=new me(_);v.colorSpace=Oe;const E=new me(T),L=xe(256,128),F=L.getContext("2d");F.fillStyle="#788e71",F.fillRect(0,0,256,128);for(let k=0;k<20;k++){const B=k*6.4,N=.92+i()*.16;F.fillStyle=`rgb(${Math.round(142*N)},${Math.round(166*N)},${Math.round(134*N)})`,F.fillRect(0,B+.8,256,4.4),F.fillStyle="rgba(42,56,38,0.45)",F.fillRect(0,B+5.2,256,1.2)}F.fillStyle="#5c6b56",F.fillRect(52,0,5,128),F.fillRect(199,0,5,128);const O=new me(L);return O.colorSpace=Oe,{c14Stone:{map:l,bumpMap:u},c14DarkRoof:{map:y,bumpMap:M},c14CutStone:new Rt({color:11249046,roughness:.87,metalness:.02}),c14WarmSlats:new Rt({map:v,bumpMap:E,bumpScale:.05,roughness:.78,metalness:.02}),c14SageBlind:new Rt({map:O,roughness:.84,metalness:0}),c14SteelFlue:new Rt({color:14476266,metalness:.85,roughness:.22})}}function qm(){const i=ai(1101894),t=512,e=xe(t,t),n=xe(t,t),s=e.getContext("2d"),o=n.getContext("2d");s.fillStyle="#dec18d",s.fillRect(0,0,t,t),o.fillStyle="#808080",o.fillRect(0,0,t,t);for(let B=0;B<60;B++){const N=i()*t,z=i()*t,Z=42+i()*78,X=s.createRadialGradient(N,z,4,N,z,Z),H=i()>.45;X.addColorStop(0,H?"rgba(232, 208, 162, 0.14)":"rgba(196, 162, 110, 0.14)"),X.addColorStop(1,"rgba(222, 193, 141, 0)"),s.fillStyle=X,s.fillRect(N-Z,z-Z,Z*2,Z*2)}for(let B=0;B<6e3;B++){const N=i()*t,z=i()*t,Z=1+i()*1.8,X=.04+i()*.07;s.fillStyle=i()>.5?`rgba(244, 228, 192, ${X})`:`rgba(176, 144, 96, ${X})`,s.fillRect(N,z,Z,Z);const H=i()>.5?138+Math.floor(i()*24):108+Math.floor(i()*20);o.fillStyle=`rgb(${H},${H},${H})`,o.fillRect(N,z,Z,Z)}const r=Ne(new me(e),!0),a=Ne(new me(n),!1),l=512,u=xe(l,l),h=xe(l,l),d=u.getContext("2d"),c=h.getContext("2d");d.fillStyle="#9f8f74",d.fillRect(0,0,l,l),c.fillStyle="#3c3c3c",c.fillRect(0,0,l,l);const f=[[176,151,112],[194,168,125],[160,138,104],[184,158,116],[145,126,97],[202,179,138]];let g=0;for(;g<l;){const B=17+Math.floor(i()*19),N=2.4+i()*1.4;let z=-i()*44;for(;z<l+44;){const Z=20+i()*52,X=(i()-.5)*4.2,H=(i()-.5)*2.4,Y=f[Math.floor(i()*f.length)],ft=.88+i()*.22,V=Math.min(255,Math.max(0,Math.round(Y[0]*ft))),ot=Math.min(255,Math.max(0,Math.round(Y[1]*ft))),Q=Math.min(255,Math.max(0,Math.round(Y[2]*ft))),rt=Math.round(145+i()*95),vt=Et=>{const wt=z+Et+N*.5,Ft=g+H+N*.5,ct=Math.max(10,Z-N),J=Math.max(10,B-N+X),C=2.2+i()*3.2;d.beginPath(),d.roundRect(wt,Ft,ct,J,C),d.fillStyle=`rgb(${V},${ot},${Q})`,d.fill();const ut=d.createLinearGradient(wt,Ft,wt,Ft+J);ut.addColorStop(0,"rgba(255,248,228,0.16)"),ut.addColorStop(.68,"rgba(0,0,0,0)"),ut.addColorStop(1,"rgba(38,28,16,0.24)"),d.fillStyle=ut,d.fill(),c.beginPath(),c.roundRect(wt,Ft,ct,J,C),c.fillStyle=`rgb(${rt},${rt},${rt})`,c.fill()};vt(0),z<0&&vt(l),z+Z>l&&vt(-l),z+=Z}g+=B}for(let B=0;B<4200;B++){const N=i()*l,z=i()*l,Z=.04+i()*.07;d.fillStyle=i()>.5?`rgba(255,248,228,${Z})`:`rgba(42,32,18,${Z})`,d.fillRect(N,z,1.6,1.6)}const x=Ne(new me(u),!0),m=Ne(new me(h),!1),p=xe(512,64),y=p.getContext("2d");y.fillStyle="#f1eee6",y.fillRect(0,0,512,64),y.fillStyle="#cbc5b8",y.fillRect(0,0,512,5),y.fillRect(0,59,512,5);for(let B=0;B<512;B+=32)y.fillStyle="#d5cfc2",y.beginPath(),y.moveTo(B+16,14),y.lineTo(B+28,32),y.lineTo(B+16,50),y.lineTo(B+4,32),y.closePath(),y.fill(),y.fillStyle="#f1eee6",y.beginPath(),y.arc(B+16,32,5,0,Math.PI*2),y.fill();const M=Ne(new me(p),!0);M.repeat.set(10,1);const _=xe(256,64),T=_.getContext("2d");T.clearRect(0,0,256,64),T.fillStyle="#f1eee6",T.fillRect(0,0,256,30),T.fillStyle="#cbc5b8",T.fillRect(0,26,256,4);for(let B=0;B<256;B+=14)T.fillStyle="#f1eee6",T.fillRect(B+2,30,8,24),T.fillStyle="#b9b2a4",T.fillRect(B+2,52,8,4);const w=Ne(new me(_),!0);w.repeat.set(20,1);const b=xe(512,384),R=b.getContext("2d"),S=R.createLinearGradient(0,0,0,384);S.addColorStop(0,"#475662"),S.addColorStop(.28,"#627380"),S.addColorStop(.65,"#8495a1"),S.addColorStop(1,"#7a8b96"),R.fillStyle=S,R.fillRect(0,0,512,384);const v=R.createLinearGradient(0,0,88,0);v.addColorStop(0,"#8c9da9"),v.addColorStop(1,"rgba(71, 86, 98, 0)"),R.fillStyle=v,R.fillRect(0,0,88,384);const E=R.createLinearGradient(512,0,424,0);E.addColorStop(0,"#8c9da9"),E.addColorStop(1,"rgba(71, 86, 98, 0)"),R.fillStyle=E,R.fillRect(424,0,88,384),R.fillStyle="rgba(22, 30, 36, 0.35)",R.fillRect(72,118,368,266);for(const B of[104,294]){R.fillStyle="#2a1d15",R.fillRect(B,128,114,256),R.fillStyle="#172028",R.fillRect(B+12,146,41,148),R.fillRect(B+61,146,41,148);const N=R.createLinearGradient(B+12,146,B+53,294);N.addColorStop(0,"rgba(160,185,205,0.16)"),N.addColorStop(.5,"rgba(255,255,255,0.03)"),N.addColorStop(1,"rgba(10,16,22,0)"),R.fillStyle=N,R.fillRect(B+12,146,41,148),R.fillRect(B+61,146,41,148),R.fillStyle="#2a1d15",R.fillRect(B+12,222,90,6),R.fillStyle="#221710",R.fillRect(B+14,308,86,62)}R.fillStyle="#53626d",R.fillRect(218,118,76,266);const L=new me(b);L.colorSpace=Oe,L.anisotropy=8;const F=xe(128,64),O=F.getContext("2d");O.fillStyle="#e2d7c2",O.fillRect(0,0,128,64),O.strokeStyle="#9c9282",O.lineWidth=4,O.strokeRect(3,3,122,58),O.fillStyle="#2c241d",O.font="bold 38px Georgia, serif",O.textAlign="center",O.textBaseline="middle",O.fillText("11A",64,34);const k=new me(F);return k.colorSpace=Oe,{c12OchrePlaster:{map:r,bumpMap:a},c12WarmStone:{map:x,bumpMap:m},c12WhiteTrim:new Rt({color:15855334,roughness:.84,metalness:.01}),c12QuoinRed:new Rt({color:11025192,roughness:.86,metalness:.01}),c12RevealBlueGrey:new Rt({color:9281194,roughness:.88,metalness:.01}),c12ImpostaMat:new Rt({map:M,roughness:.84,metalness:.01}),c12DentilMat:new Rt({map:w,transparent:!0,alphaTest:.25,roughness:.84,metalness:0}),c12LoggiaVaultMat:new Rt({map:L,roughness:.78,metalness:.04}),c12Plaque11A:new Rt({map:k,roughness:.65,metalness:.02}),c12GutterMetal:new Rt({color:11975614,roughness:.42,metalness:.55}),c12DarkTimber:new Rt({color:4927519,roughness:.82,metalness:.03}),c12DoorStone:new Rt({color:11314326,roughness:.88,metalness:.02})}}function $m(){const i=ai(401894),t=512,e=xe(t,t),n=xe(t,t),s=e.getContext("2d"),o=n.getContext("2d");s.fillStyle="#f1ede1",s.fillRect(0,0,t,t),o.fillStyle="#808080",o.fillRect(0,0,t,t);for(let O=0;O<55;O++){const k=i()*t,B=i()*t,N=44+i()*82,z=s.createRadialGradient(k,B,4,k,B,N),Z=i()>.45;z.addColorStop(0,Z?"rgba(255, 252, 244, 0.16)":"rgba(220, 213, 198, 0.16)"),z.addColorStop(1,"rgba(241, 237, 225, 0)"),s.fillStyle=z,s.fillRect(k-N,B-N,N*2,N*2)}for(let O=0;O<4500;O++){const k=i()*t,B=i()*t,N=1+i()*1.6,z=.03+i()*.05;s.fillStyle=i()>.5?`rgba(255,253,248,${z})`:`rgba(196,188,172,${z})`,s.fillRect(k,B,N,N);const Z=i()>.5?136+Math.floor(i()*18):112+Math.floor(i()*16);o.fillStyle=`rgb(${Z},${Z},${Z})`,o.fillRect(k,B,N,N)}const r=Ne(new me(e),!0),a=Ne(new me(n),!1),l=xe(t,t),u=xe(t,t),h=l.getContext("2d"),d=u.getContext("2d");h.fillStyle="#b77c69",h.fillRect(0,0,t,t),d.fillStyle="#808080",d.fillRect(0,0,t,t);for(let O=0;O<70;O++){const k=i()*t,B=i()*t,N=32+i()*64,z=h.createRadialGradient(k,B,4,k,B,N),Z=i()>.45;z.addColorStop(0,Z?"rgba(202, 146, 126, 0.2)":"rgba(150, 96, 80, 0.2)"),z.addColorStop(1,"rgba(183, 124, 105, 0)"),h.fillStyle=z,h.fillRect(k-N,B-N,N*2,N*2)}for(let O=0;O<14e3;O++){const k=i()*t,B=i()*t,N=1.2+i()*2.8,z=i();z>.62?(h.fillStyle=`rgba(216, 166, 146, ${.18+i()*.22})`,d.fillStyle=`rgb(${195+Math.floor(i()*50)},${195+Math.floor(i()*50)},${195+Math.floor(i()*50)})`):z<.35?(h.fillStyle=`rgba(128, 78, 66, ${.2+i()*.22})`,d.fillStyle=`rgb(${48+Math.floor(i()*48)},${48+Math.floor(i()*48)},${48+Math.floor(i()*48)})`):(h.fillStyle=`rgba(176, 118, 100, ${.16+i()*.16})`,d.fillStyle=`rgb(${120+Math.floor(i()*35)},${120+Math.floor(i()*35)},${120+Math.floor(i()*35)})`),h.fillRect(k,B,N,N),d.fillRect(k,B,N,N)}const c=Ne(new me(l),!0),f=Ne(new me(u),!1),g=xe(256,256),x=g.getContext("2d");x.fillStyle="#8b684d",x.fillRect(0,0,256,256);const m=26,p=256/m;for(let O=0;O<m;O++){const k=O*p,B=.92+i()*.16;x.fillStyle=`rgb(${Math.round(150*B)},${Math.round(115*B)},${Math.round(88*B)})`,x.fillRect(0,k+1,256,p-2.2),x.fillStyle="rgba(42, 26, 16, 0.45)",x.fillRect(0,k+p-1.6,256,1.6)}const y=new me(g);y.colorSpace=Oe;const M=xe(256,384),_=M.getContext("2d");_.fillStyle="#cfc8bc",_.fillRect(0,0,256,384);const T=8,w=256/T;for(let O=0;O<T;O++){const k=.95+i()*.1;_.fillStyle=`rgb(${Math.round(207*k)},${Math.round(200*k)},${Math.round(188*k)})`,_.fillRect(O*w+1,0,w-2,384),_.fillStyle="rgba(85, 78, 68, 0.35)",_.fillRect(O*w+w-2,0,2,384)}_.fillStyle="rgba(55, 48, 40, 0.55)",_.fillRect(126,0,4,384),_.fillStyle="#33302d",_.fillRect(108,188,10,32),_.fillRect(138,188,10,32);const b=new me(M);b.colorSpace=Oe;const R=xe(256,128),S=R.getContext("2d");S.fillStyle="#efe6d4",S.fillRect(0,0,256,128),S.strokeStyle="#8a5f42",S.lineWidth=10,S.strokeRect(5,5,246,118),S.strokeStyle="#b98f6d",S.lineWidth=3,S.strokeRect(14,14,228,100),S.fillStyle="#5b3a24",S.font="italic bold 36px Georgia, serif",S.textAlign="center",S.textBaseline="middle",S.fillText("Casa",128,46),S.font="italic bold 42px Georgia, serif",S.fillText("Tomás",128,86);const v=new me(R);v.colorSpace=Oe;const E=xe(96,64),L=E.getContext("2d");L.fillStyle="#2d2a26",L.fillRect(0,0,96,64),L.strokeStyle="#dfd8ca",L.lineWidth=4,L.strokeRect(4,4,88,56),L.fillStyle="#f5f0e6",L.font="bold 40px Georgia, serif",L.textAlign="center",L.textBaseline="middle",L.fillText("4",48,34);const F=new me(E);return F.colorSpace=Oe,{c15IvoryStucco:{map:r,bumpMap:a},c15SalmonPlinth:{map:c,bumpMap:f},c15EaveSoffit:new Rt({color:11893592,roughness:.86,metalness:.01}),c15CorbelWood:new Rt({color:6964784,roughness:.84,metalness:.02}),c15ColumnWhite:new Rt({color:16052712,roughness:.68,metalness:.02}),c15PorchConcrete:new Rt({color:11512220,roughness:.92,metalness:.02}),c15LightWood:new Rt({color:10187855,roughness:.78,metalness:.02}),c15RolledBlind:new Rt({map:y,roughness:.82,metalness:.02}),c15PaleDoor:new Rt({map:b,roughness:.76,metalness:.02}),c15NamePlaque:new Rt({map:v,roughness:.52,metalness:.04}),c15NumberPlaque:new Rt({map:F,roughness:.6,metalness:.08}),c15Foliage:new Rt({color:4548918,roughness:.88,metalness:0}),c15PotClay:new Rt({color:11556924,roughness:.85,metalness:.01})}}function Zm(){const i=ai(701894),t=512,e=xe(t,t),n=xe(t,t),s=e.getContext("2d"),o=n.getContext("2d");s.fillStyle="#8f887b",s.fillRect(0,0,t,t),o.fillStyle="#3c3c3c",o.fillRect(0,0,t,t);const r=[[148,144,132],[162,155,138],[134,132,124],[170,158,136],[122,120,114],[156,152,140]];let a=0;for(;a<t;){const C=18+Math.floor(i()*18),ut=2.5+i()*1.4;let nt=-i()*42;for(;nt<t+42;){const ht=22+i()*50,gt=(i()-.5)*4,Ot=(i()-.5)*2.2,Tt=r[Math.floor(i()*r.length)],D=.88+i()*.22,A=Math.min(255,Math.max(0,Math.round(Tt[0]*D))),j=Math.min(255,Math.max(0,Math.round(Tt[1]*D))),pt=Math.min(255,Math.max(0,Math.round(Tt[2]*D))),Mt=Math.round(145+i()*92),mt=Ht=>{const Pt=nt+Ht+ut*.5,Nt=a+Ot+ut*.5,Kt=Math.max(10,ht-ut),yt=Math.max(10,C-ut+gt),zt=2.5+i()*3.2;s.beginPath(),s.roundRect(Pt,Nt,Kt,yt,zt),s.fillStyle=`rgb(${A},${j},${pt})`,s.fill();const Zt=s.createLinearGradient(Pt,Nt,Pt,Nt+yt);Zt.addColorStop(0,"rgba(255,252,240,0.14)"),Zt.addColorStop(.68,"rgba(0,0,0,0)"),Zt.addColorStop(1,"rgba(22,22,18,0.24)"),s.fillStyle=Zt,s.fill(),o.beginPath(),o.roundRect(Pt,Nt,Kt,yt,zt),o.fillStyle=`rgb(${Mt},${Mt},${Mt})`,o.fill()};mt(0),nt<0&&mt(t),nt+ht>t&&mt(-t),nt+=ht}a+=C}for(let C=0;C<4e3;C++){const ut=i()*t,nt=i()*t,ht=.04+i()*.07;s.fillStyle=i()>.5?`rgba(255,250,238,${ht})`:`rgba(26,24,20,${ht})`,s.fillRect(ut,nt,1.6,1.6)}const l=Ne(new me(e),!0),u=Ne(new me(n),!1),h=xe(512,512),d=xe(512,512),c=h.getContext("2d"),f=d.getContext("2d");c.fillStyle="#5e6a73",c.fillRect(0,0,512,512),f.fillStyle="#808080",f.fillRect(0,0,512,512);for(let C=0;C<60;C++){const ut=i()*512,nt=i()*512,ht=36+i()*72,gt=c.createRadialGradient(ut,nt,4,ut,nt,ht);gt.addColorStop(0,i()>.5?"rgba(116, 130, 140, 0.16)":"rgba(66, 76, 84, 0.18)"),gt.addColorStop(1,"rgba(94, 106, 115, 0)"),c.fillStyle=gt,c.fillRect(ut-ht,nt-ht,ht*2,ht*2)}for(let C=0;C<8e3;C++){const ut=i()*512,nt=i()*512,ht=1+i()*2.2;c.fillStyle=i()>.5?"rgba(155,168,176,0.06)":"rgba(42,48,54,0.08)",c.fillRect(ut,nt,ht,ht);const gt=i()>.5?145:108;f.fillStyle=`rgb(${gt},${gt},${gt})`,f.fillRect(ut,nt,ht,ht)}const g=Ne(new me(h),!0),x=Ne(new me(d),!1),m=xe(512,512),p=xe(512,512),y=m.getContext("2d"),M=p.getContext("2d");y.fillStyle="#d79944",y.fillRect(0,0,512,512),M.fillStyle="#808080",M.fillRect(0,0,512,512);for(let C=0;C<65;C++){const ut=i()*512,nt=i()*512,ht=40+i()*80,gt=y.createRadialGradient(ut,nt,4,ut,nt,ht);gt.addColorStop(0,i()>.45?"rgba(232, 174, 88, 0.18)":"rgba(182, 122, 46, 0.18)"),gt.addColorStop(1,"rgba(215, 153, 68, 0)"),y.fillStyle=gt,y.fillRect(ut-ht,nt-ht,ht*2,ht*2)}for(let C=0;C<6e3;C++){const ut=i()*512,nt=i()*512;y.fillStyle=i()>.5?"rgba(248, 214, 150, 0.06)":"rgba(148, 96, 30, 0.07)",y.fillRect(ut,nt,1.6,1.6);const ht=i()>.5?140:112;M.fillStyle=`rgb(${ht},${ht},${ht})`,M.fillRect(ut,nt,1.6,1.6)}const _=Ne(new me(m),!0),T=Ne(new me(p),!1),w=xe(512,512),b=xe(512,512),R=w.getContext("2d"),S=b.getContext("2d");R.fillStyle="#9e8874",R.fillRect(0,0,512,512),S.fillStyle="#404040",S.fillRect(0,0,512,512);const v=22,E=12,L=512/v,F=512/E;for(let C=0;C<E;C++)for(let ut=0;ut<v;ut++){const nt=ut*L,ht=C*F,gt=.88+i()*.24,Ot=Math.min(255,Math.round(158*gt)),Tt=Math.min(255,Math.round(136*gt)),D=Math.min(255,Math.round(116*gt)),A=R.createLinearGradient(nt,ht,nt+L,ht);A.addColorStop(0,`rgb(${Ot-28},${Tt-24},${D-22})`),A.addColorStop(.5,`rgb(${Math.min(255,Ot+18)},${Math.min(255,Tt+16)},${Math.min(255,D+14)})`),A.addColorStop(1,`rgb(${Ot-32},${Tt-28},${D-25})`),R.fillStyle=A,R.fillRect(nt,ht,L,F-1.8),R.fillStyle="rgba(42,32,22,0.52)",R.fillRect(nt,ht+F-3.2,L,3.2);const j=S.createLinearGradient(nt,ht,nt+L,ht);j.addColorStop(0,"#2e2e2e"),j.addColorStop(.5,"#f0f0f0"),j.addColorStop(1,"#2e2e2e"),S.fillStyle=j,S.fillRect(nt,ht,L,F-2.2)}const O=Ne(new me(w),!0),k=Ne(new me(b),!1),B=xe(256,64),N=B.getContext("2d");N.fillStyle="#33261e",N.fillRect(0,0,256,64),N.fillStyle="#8d4124",N.fillRect(8,8,240,48),N.strokeStyle="#c97848",N.lineWidth=3,N.strokeRect(14,14,228,36);const z=new me(B);z.colorSpace=Oe;const Z=xe(256,256),X=Z.getContext("2d");X.fillStyle="#8b7b69",X.fillRect(0,0,256,256);const H=12,Y=256/H;for(let C=0;C<H;C++){const ut=.85+i()*.28;X.fillStyle=`rgb(${Math.round(138*ut)},${Math.round(122*ut)},${Math.round(104*ut)})`,X.fillRect(C*Y+1,0,Y-2.2,256),X.fillStyle="rgba(38,30,22,0.58)",X.fillRect(C*Y+Y-2.2,0,2.2,256)}X.fillStyle="rgba(26,20,16,0.72)",X.fillRect(126,0,4,256),X.fillStyle="#6f6152",X.fillRect(0,48,256,16),X.fillRect(0,196,256,16);const ft=new me(Z);ft.colorSpace=Oe;const V=xe(512,512),ot=xe(512,512),Q=V.getContext("2d"),rt=ot.getContext("2d");Q.clearRect(0,0,512,512),rt.fillStyle="#404040",rt.fillRect(0,0,512,512);const vt=["#1f3d16","#2d5420","#3f7029","#568c32","#6fa33d"];for(let C=0;C<2400;C++){const ut=i(),nt=i(),ht=(ut-.52)/(.48-(1-nt)*.14+Math.sin(nt*9)*.05),gt=nt<.08+Math.sin(ut*14)*.04;if(Math.abs(ht)>1&&i()>.15||gt&&i()>.25||ut<.24&&nt<.35&&i()>.35)continue;const Ot=ut*512,Tt=nt*512,D=7+i()*14,A=vt[Math.floor(i()*vt.length)];Q.save(),Q.translate(Ot,Tt),Q.rotate(i()*Math.PI*2),Q.fillStyle=A,Q.beginPath(),Q.moveTo(0,-D),Q.bezierCurveTo(D*.9,-D*.4,D*.85,D*.7,0,D*.9),Q.bezierCurveTo(-D*.85,D*.7,-D*.9,-D*.4,0,-D),Q.fill(),Q.restore();const j=135+Math.floor(i()*110);rt.fillStyle=`rgb(${j},${j},${j})`,rt.beginPath(),rt.arc(Ot,Tt,D*.7,0,Math.PI*2),rt.fill()}const Et=new me(V);Et.colorSpace=Oe,Et.anisotropy=8;const wt=new me(ot),Ft=xe(256,144),ct=Ft.getContext("2d");ct.fillStyle="#8b5d3b",ct.fillRect(0,0,256,144),ct.strokeStyle="#52341e",ct.lineWidth=10,ct.strokeRect(5,5,246,134),ct.strokeStyle="#c89e72",ct.lineWidth=3,ct.strokeRect(16,16,224,112),ct.fillStyle="#efe4ce",ct.font="italic bold 30px Georgia, serif",ct.textAlign="center",ct.textBaseline="middle",ct.fillText("Casa Rural",128,54),ct.font="bold 26px Georgia, serif",ct.fillText("C/ Única, 7",128,96);const J=new me(Ft);return J.colorSpace=Oe,{c02Stone:{map:l,bumpMap:u},c02SlatePlaster:{map:g,bumpMap:x},c02EastOchre:{map:_,bumpMap:T},c02TileRoof:{map:O,bumpMap:k},c02GalleryCream:new Rt({color:15591386,roughness:.88,metalness:.01}),c02SpandrelPlaque:new Rt({map:z,roughness:.72,metalness:.04}),c02BarnDoor:new Rt({map:ft,roughness:.9,metalness:.01}),c02IvyMat:new Rt({map:Et,bumpMap:wt,bumpScale:.08,alphaTest:.25,transparent:!1,side:Ye,roughness:.86,metalness:0}),c02IvyClusterMat:new Rt({color:3894055,roughness:.88,metalness:0}),c02IvyBrightMat:new Rt({color:5474353,roughness:.86,metalness:0}),c02TrumpetRedMat:new Rt({color:13912100,roughness:.78,metalness:0}),c02GeraniumRedMat:new Rt({color:13118251,roughness:.8,metalness:0}),c02VineWoodMat:new Rt({color:5259314,roughness:.92,metalness:0}),c02WelcomeSign:new Rt({map:J,roughness:.76,metalness:.02}),c02DarkWood:new Rt({color:4139292,roughness:.78,metalness:.04})}}function Jm(i,t,e){const s=Math.max(256,Math.min(1024,Math.round(e/Math.max(t,1)*1024))),o=xe(1024,s),r=o.getContext("2d");r.fillStyle="#5c554c",r.fillRect(0,0,1024,s);const a=i.naturalWidth/Math.max(i.naturalHeight,1),l=1024/s;let u=0,h=0,d=i.naturalWidth,c=i.naturalHeight;a>l?(d=i.naturalHeight*l,u=(i.naturalWidth-d)*.5):(c=i.naturalWidth/l,h=(i.naturalHeight-c)*.5),r.drawImage(i,u,h,d,c,0,0,1024,s);const f=r.createLinearGradient(0,s*.82,0,s);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(1,"rgba(0,0,0,0.22)"),r.fillStyle=f,r.fillRect(0,s*.82,1024,s*.18);const g=new me(o);return g.colorSpace=Oe,g.anisotropy=8,g.needsUpdate=!0,new Rt({map:g,roughness:.88,metalness:.02})}function Yn(i,t,e){const n=i.map.clone(),s=i.bumpMap.clone();return n.repeat.set(t,e),s.repeat.set(t,e),n.needsUpdate=!0,s.needsUpdate=!0,new Rt({map:n,bumpMap:s,bumpScale:.09,roughness:.86,metalness:.04})}function Km(i){const t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return new Uint16Array(e.buffer)}function Hc(i){const t=Km(i.data),e=new Float32Array(t.length),{minY:n,scale:s,cols:o,rows:r,originY:a}=i;for(let c=0;c<t.length;c++)e[c]=n+t[c]*s-a;const{minX:l,maxX:u,minZ:h,maxZ:d}=i.bboxLocal;return{cols:o,rows:r,minX:l,maxX:u,minZ:h,maxZ:d,width:u-l,depth:d-h,minY:i.minY,maxY:i.maxY,originY:a,heights:e,sample(c,f){const g=(c-l)/(u-l)*(o-1),x=(f-h)/(d-h)*(r-1),m=Math.max(0,Math.min(o-1.0001,g)),p=Math.max(0,Math.min(r-1.0001,x)),y=Math.floor(m),M=Math.floor(p),_=Math.min(o-1,y+1),T=Math.min(r-1,M+1),w=m-y,b=p-M,R=e[M*o+y],S=e[M*o+_],v=e[T*o+y],E=e[T*o+_],L=R+(S-R)*w,F=v+(E-v)*w;return L+(F-L)*b}}}function kc(i,t){return new Promise((e,n)=>{i.load(t,s=>{s.colorSpace=Oe,s.anisotropy=8,e(s)},void 0,n)})}function Vc(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}async function jm(i,t){const[e,n]=await Promise.all([fetch("./data/elev_inner.json").then(w=>w.json()),fetch("./data/elev_outer.json").then(w=>w.json())]),s=Hc(e),o=Hc(n),r=new Kh,[a,l]=await Promise.all([kc(r,"./data/ortho_inner.jpg"),kc(r,"./data/ortho_outer.jpg")]),u=s.width*.5,h=s.depth*.5,d=Math.min(u,h)-35,c=Math.min(u,h);function f(w,b){const R=Math.max(Math.abs(w),Math.abs(b));if(R<=d)return s.sample(w,b);if(R>=c)return o.sample(w,b);const S=Vc(d,c,R),v=s.sample(w,b),E=o.sample(w,b);return v+(E-v)*S}const g=new hn(s.width,s.depth,s.cols-1,s.rows-1);g.rotateX(-Math.PI/2);const x=g.attributes.position;for(let w=0;w<x.count;w++){const b=x.getX(w),R=x.getZ(w);x.setY(w,f(b,R))}g.computeVertexNormals();const m=new Rt({map:a,bumpMap:t.groundDetailBump,bumpScale:.08,roughness:.96,metalness:0}),p=new W(g,m);p.receiveShadow=!0,p.name="terrain_inner",i.add(p);const y=new hn(o.width,o.depth,o.cols-1,o.rows-1);y.rotateX(-Math.PI/2);const M=y.attributes.position;for(let w=0;w<M.count;w++){const b=M.getX(w),R=M.getZ(w);let S=o.sample(b,R);const v=Math.max(Math.abs(b),Math.abs(R));if(v<c+20){const E=(1-Vc(d-20,c+20,v))*4;S-=E}M.setY(w,S)}y.computeVertexNormals();const _=new Rt({map:l,roughness:.98,metalness:0}),T=new W(y,_);return T.receiveShadow=!1,T.name="terrain_outer",i.add(T),{originY:e.originY,innerBounds:e.bboxLocal,outerBounds:n.bboxLocal,getElevation:f,innerMesh:p,outerMesh:T}}function I(i,t,e,n,s,o,r,a,l=!1,u=!0){const h=new W(new ce(t,e,n),s);return h.position.set(o,r,a),h.castShadow=l,h.receiveShadow=u,i.add(h),h}function Ke(i,t,e,n,s=3.5,o=!1){const[r,a]=i,[l,u]=t,h=Math.hypot(l-r,u-a),d=n-e,c=new ze,f=new Float32Array([r,e,a,r,n,a,l,n,u,r,e,a,l,n,u,l,e,u]),g=o?1:h/s,x=o?1:d/s,m=o?new Float32Array([1,0,1,1,0,1,1,0,0,1,0,0]):new Float32Array([0,0,0,x,g,x,0,0,g,x,g,0]);return c.setAttribute("position",new De(f,3)),c.setAttribute("uv",new De(m,2)),c.computeVertexNormals(),c}function Hn(i,t,e){let n="Norte";return Math.abs(i)>Math.abs(t)?n=i>0?"Este":"Oeste":n=t<0?"Norte":"Sur",`Cara ${n} · ${e.toFixed(1).replace(".",",")} m`}function kn(i,t,e){const n=e.exterior;i.push({buildingId:t,exterior:n,holes:e.holes||[],minX:Math.min(...n.map(s=>s[0])),maxX:Math.max(...n.map(s=>s[0])),minZ:Math.min(...n.map(s=>s[1])),maxZ:Math.max(...n.map(s=>s[1]))})}function gn(i,t,e,n,s){const o=Math.hypot(t[0]-i[0],t[1]-i[1]),r=Math.atan2(e,n);return{fYaw:r,flen:o,placeOnFacade:(u,h,d=0)=>{const c=t[0]+(i[0]-t[0])*u+e*d,f=t[1]+(i[1]-t[1])*u+n*d,g=new ue;return g.position.set(c,h,f),g.rotation.y=r,g},groundAtS:u=>{const h=t[0]+(i[0]-t[0])*u,d=t[1]+(i[1]-t[1])*u;return s(h,d)}}}function ns(i,t,e,n,s,o,r,a,l=!1){const h=t.lenU*.5+.48,d=t.lenV*.5+.48,c=Math.min(3.5,Math.max(1.5,t.lenV*.5*n)),f=(rt,vt,Et)=>[t.cx+rt*t.ux+vt*t.vx,Et,t.cz+rt*t.uz+vt*t.vz],g=f(-h,0,e+c),x=f(+h,0,e+c),m=f(-h,-d,e-.14),p=f(+h,-d,e-.14),y=f(-h,+d,e-.14),M=f(+h,+d,e-.14),_=Math.hypot(d,c+.14),T=h*2/3.2,w=_/2.5,b=new ze,R=new Float32Array([...m,...p,...x,...m,...x,...g,...M,...y,...g,...M,...g,...x]),S=new Float32Array([0,0,T,0,T,w,0,0,T,w,0,w,0,0,T,0,T,w,0,0,T,w,0,w]);b.setAttribute("position",new De(R,3)),b.setAttribute("uv",new De(S,2)),b.computeVertexNormals();const v=s.clone();v.side=Ye;const E=new W(b,v);E.castShadow=!0,E.receiveShadow=!0,i.add(E);const L=new oe(.12,.12,h*2+.1,6);L.rotateZ(Math.PI/2);const F=new W(L,r.darkTimber);F.position.set(t.cx,e+c+.05,t.cz),F.rotation.y=Math.atan2(-t.uz,t.ux),i.add(F);const O=t.lenU*.5-.03,k=t.lenV*.5,B=f(-O,-k,e),N=f(-O,+k,e),z=f(-O,0,e+c),Z=f(+O,+k,e),X=f(+O,-k,e),H=f(+O,0,e+c),Y=new ze,ft=new Float32Array([...N,...B,...z,...X,...Z,...H]),V=new Float32Array([0,0,k*2/3.5,0,k/3.5,c/3.5,0,0,k*2/3.5,0,k/3.5,c/3.5]);Y.setAttribute("position",new De(ft,3)),Y.setAttribute("uv",new De(V,2)),Y.computeVertexNormals();const ot=o.clone();ot.side=Ye;const Q=new W(Y,ot);if(Q.castShadow=!0,Q.receiveShadow=!0,i.add(Q),l){const rt=f(0,a*(d-.02),e-.16),vt=new W(new oe(.06,.06,h*2,8),r.iron);vt.rotation.z=Math.PI/2,vt.position.set(rt[0],rt[1],rt[2]),vt.rotation.y=Math.atan2(-t.uz,t.ux),i.add(vt);const Et=f(t.lenU*.34,a*.85,e+c*.72),wt=new ue;wt.position.set(Et[0],Et[1],Et[2]);const Ft=new W(new oe(.38,.44,2,10),r.c01CreamPlaster);Ft.position.y=.85,Ft.castShadow=!0,wt.add(Ft);const ct=new W(new tn(.56,.65,10),v);ct.position.y=2.05,ct.castShadow=!0,wt.add(ct);const J=new W(new Je(.09,7,7),r.lintelStone);J.position.y=2.4,wt.add(J),i.add(wt)}}function Rs(i,t,e,n,s=3.2){const o=new Xe;t.forEach(([h,d],c)=>{c===0?o.moveTo(h,-d):o.lineTo(h,-d)}),o.closePath();const r=new fn(o,{depth:.32,bevelEnabled:!0,bevelThickness:.12,bevelSize:.24,bevelSegments:2});r.rotateX(-Math.PI/2);const a=r.attributes.position,l=r.attributes.uv;for(let h=0;h<a.count;h++)l.setXY(h,a.getX(h)/s,a.getZ(h)/s);l.needsUpdate=!0;const u=new W(r,n);u.position.y=e-.04,u.castShadow=!0,u.receiveShadow=!0,i.add(u)}function Qm(i,t){I(i,1.24,.16,.1,t.c01CreamPlaster,0,1.76*.5-.16*.5,.05,!0),I(i,1.24,.16,.12,t.c01CreamPlaster,0,-1.76*.5+.16*.5,.06,!0),I(i,.16,1.76-.16*2,.1,t.c01CreamPlaster,-1.24*.5+.16*.5,0,.05,!0),I(i,.16,1.76-.16*2,.1,t.c01CreamPlaster,1.24*.5-.16*.5,0,.05,!0),I(i,.2,.18,.13,t.c01CreamPlaster,0,1.76*.5-.04,.065);const o=1.24-.16*2,r=1.76-.16*2;I(i,o,r,.04,t.c01WarmWood,0,0,.025);const a=(o-.14)*.5,l=r-.24;I(i,a,l,.03,t.darkGlass,-a*.5-.025,-.02,.042),I(i,a,l,.03,t.darkGlass,a*.5+.025,-.02,.042),I(i,o-.04,.06,.05,t.c01WarmWood,0,.26,.05),I(i,.055,r-.06,.05,t.c01WarmWood,0,0,.05),I(i,o,.14,.06,t.c01WarmWood,0,r*.5-.07,.045);const u=-r*.5+.44;I(i,o+.08,.04,.04,t.iron,0,u,.11),I(i,o+.08,.03,.03,t.iron,0,-r*.5+.04,.11);for(let h=-2;h<=2;h++)I(i,.024,.42,.024,t.iron,h*.18,-r*.5+.24,.11)}function tg(i,t){I(i,1.24,.16,.1,t.c01CreamPlaster,0,1.88*.5-.16*.5,.05,!0),I(i,1.24,.16,.12,t.c01CreamPlaster,0,-1.88*.5+.16*.5,.06,!0),I(i,.16,1.88-.16*2,.1,t.c01CreamPlaster,-1.24*.5+.16*.5,0,.05,!0),I(i,.16,1.88-.16*2,.1,t.c01CreamPlaster,1.24*.5-.16*.5,0,.05,!0),I(i,.2,.18,.13,t.c01CreamPlaster,0,1.88*.5-.04,.065);const o=1.24-.16*2,r=1.88-.16*2;I(i,o,r*.52,.035,t.c01CreamPlaster,0,-r*.24,.025);const a=r*.44,l=r*.28;I(i,o,a,.045,t.c01WarmWood,0,l,.03),I(i,o-.16,a-.18,.035,t.darkGlass,0,l,.046),I(i,o+.04,.08,.09,t.c01WarmWood,0,l-a*.5,.055)}function eg(i,t){I(i,1.98,.18,.1,t.c01CreamPlaster,0,2.18*.5-.18*.5,.05,!0),I(i,.18,2.18-.18,.1,t.c01CreamPlaster,-1.98*.5+.18*.5,-.18*.5,.05,!0),I(i,.18,2.18-.18,.1,t.c01CreamPlaster,1.98*.5-.18*.5,-.18*.5,.05,!0);const r=1.98-.18*2,a=2.18-.18,l=.08;I(i,r,a,.04,t.c01CreamPlaster,0,-.18*.5,.02),I(i,l,a,.42,t.c01CreamPlaster,-r*.5+l*.5,-.18*.5,.42*.5,!0),I(i,l,a,.42,t.c01CreamPlaster,r*.5-l*.5,-.18*.5,.42*.5,!0),I(i,r,l,.42,t.c01CreamPlaster,0,2.18*.5-.18-l*.5,.42*.5,!0);const u=1.12,h=a-.12;I(i,u,h,.05,t.c01WarmWood,0,-.18*.5-.04,.05);const d=(u-.16)*.5,c=h*.56;I(i,d,c,.04,t.darkGlass,-d*.5-.025,.16,.068),I(i,d,c,.04,t.darkGlass,d*.5+.025,.16,.068),I(i,u-.04,.06,.06,t.c01WarmWood,0,.16,.072),I(i,.055,h,.06,t.c01WarmWood,0,-.18*.5-.04,.072);const f=1.98+.16,g=.68;I(i,f,.14,g,t.lintelStone,0,-2.18*.5-.05,g*.5,!0);const x=.94,m=-2.18*.5+.02,p=g-.07;I(i,f-.06,.045,.045,t.iron,0,m+x,p),I(i,f-.06,.04,.04,t.iron,0,m+.12,p),I(i,f-.06,.04,.04,t.iron,0,m+x-.14,p);const y=11;for(let M=0;M<y;M++){const _=M/(y-1),T=(_-.5)*(f-.16),w=Math.sin(_*Math.PI)*.06,b=new W(new ce(.026,x,.026),t.iron);b.position.set(T,m+x*.5,p+w),i.add(b)}for(const M of[-1.03,f*.5-.04])I(i,.04,.045,g-.06,t.iron,M,m+x,g*.5),I(i,.035,.035,g-.06,t.iron,M,m+.12,g*.5),I(i,.026,x,.026,t.iron,M,m+x*.5,g*.5)}function ng(i,t,e,n,s,o,r){const[a,l]=t,[u,h]=e,d=u-a,c=h-l,f=Math.hypot(d,c);if(f<3.6||o<1)return;const g=c/f,x=-d/f,m=Math.atan2(g,x),p=Math.max(1,Math.min(3,Math.floor((f-1.6)/3.8)));for(let y=1;y<Math.min(o,3);y++){const M=n+y*2.95+.7;if(!(M+1>s))for(let _=0;_<p;_++){const T=(_+1)/(p+1),w=new ue;w.position.set(a+d*T+g*.03,M,l+c*T+x*.03),w.rotation.y=m,I(w,1.05,1.38,.08,r.c01CreamPlaster,0,0,.03),I(w,.78,1.08,.05,r.c01WarmWood,0,0,.06),I(w,.62,.9,.04,r.darkGlass,0,0,.075),i.add(w)}}}function ig(i,t,e,n,s,o){const r=new Map;let a=null,l=null,u=-1/0;const h=t.parts.find(lt=>lt.id.endsWith("_part2"))||t.parts[0],d=t.parts.find(lt=>lt.id.endsWith("_part4"));let c=-1,f=-1;for(let lt=0;lt<h.exterior.length;lt++){const xt=h.exterior[lt],St=h.exterior[(lt+1)%h.exterior.length],qt=St[0]-xt[0],Yt=St[1]-xt[1],Gt=Math.hypot(qt,Yt);-qt/(Gt||1)<-.7&&Gt>f&&(f=Gt,c=lt)}const g=h.exterior[c],x=h.exterior[(c+1)%h.exterior.length],m=x[0]-g[0],p=x[1]-g[1],y=Math.hypot(m,p),M=p/y,_=-m/y,T=e(x[0],x[1]),w=e(g[0],g[1]),b=Math.max(T,w)+9.45,R=new Rt({map:n.c01Stucco.map,bumpMap:n.c01Stucco.bumpMap,bumpScale:.14,roughness:.94,metalness:.01}),S=Yn(n.roofs[1],1,1);for(const lt of t.parts){const xt=lt.exterior;if(!xt||xt.length<3)continue;const St=xt.map(([ge,ne])=>e(ge,ne)),qt=Math.min(...St),Yt=Math.max(...St),Gt=qt-3.6;let ie;lt===h||lt===d?ie=b:lt.floors<=2?ie=Math.min(b-.6,Yt+.35+lt.floors*2.8):ie=Math.min(b-.15,Yt+.35+lt.floors*2.85),ie>u&&(u=ie),kn(o,t.id,lt);for(let ge=0;ge<xt.length;ge++){const ne=xt[ge],re=xt[(ge+1)%xt.length],Jt=Math.hypot(re[0]-ne[0],re[1]-ne[1]);if(Jt<.05)continue;const se=lt===h&&ge===c,pe=`${lt.id}_e${ge}`,Se=(re[1]-ne[1])/Jt,Ee=-(re[0]-ne[0])/Jt,Re=(ne[0]+re[0])*.5,kt=(ne[1]+re[1])*.5,de=e(Re,kt),_e=Ke(ne,re,Gt,ie,3.2,!1),Ct=new W(_e,R);Ct.castShadow=!0,Ct.receiveShadow=!0,Ct.userData={buildingId:t.id,wallKey:pe,isMainFacade:se},i.add(Ct),s.push(Ct);const jt=Ke(ne,re,de-.15,ie,3.2,!0),Qt=new W(jt,new Rt({visible:!1}));Qt.position.set(Se*.04,0,Ee*.04),Qt.visible=!1,Qt.userData={buildingId:t.id,wallKey:pe,isPhotoOverlay:!0},i.add(Qt);const he=new ue;if(he.userData={buildingId:t.id,wallKey:pe,isFacadeDetail:!0,isMainDetail:se},!se&&Jt>=3.6&&!(lt===h&&ge===1||lt===d&&ge===2)){const P=(e(ne[0],ne[1])+e(re[0],re[1]))*.5;ng(he,ne,re,P,ie,Math.min(lt.floors,3),n)}i.add(he);const Me={wallKey:pe,label:se?`Fachada principal (Norte) · ${Jt.toFixed(1).replace(".",",")} m`:Hn(Se,Ee,Jt),mesh:Ct,overlayMesh:Qt,decGroup:he,width:Jt,height:ie-(de-.15),midX:Re,midZ:kt,midGroundY:de,nx:Se,nz:Ee,hasPhoto:!1,photoDataUrl:null};r.set(pe,Me),se&&(a=Me)}}const v=a.decGroup,{placeOnFacade:E,groundAtS:L}=gn(g,x,M,_,e),F=(b+Math.min(T,w)-1.2)*.5,O=b-(Math.min(T,w)-1.2),k=E(.013,F,.04);I(k,.44,O,.1,n.c01CreamPlaster,0,0,0,!0),v.add(k);const B=E(.987,F,.04);I(B,.44,O,.1,n.c01CreamPlaster,0,0,0,!0),v.add(B);const N=E(.026,F,.11),z=new W(new oe(.042,.042,O,8),n.lintelStone);N.add(z),v.add(N);const Z=E(.5,b-.24,.05);I(Z,y+.06,.48,.12,n.c01CreamPlaster,0,0,0),v.add(Z);const X=E(.5,b-.56,.055),H=new W(new hn(y-.1,.26),n.c01DentilMat);X.add(H),v.add(X);const Y=E(.5,b-3.3,.055);I(Y,y-.2,.22,.06,n.c01FriezeMat,0,0,0),v.add(Y);const ft=L(.11),V=E(.11,ft+.72,.045),ot=new W(new hn(2.35,1.45),n.c01WeatheredPatchMat);V.add(ot),v.add(V);const Q=b-4.72,rt=b-1.92,vt=[{s:.095,kind:"std"},{s:.245,kind:"balcony"},{s:.42,kind:"std"},{s:.525,kind:"half"},{s:.7,kind:"std"},{s:.855,kind:"balcony"}];for(const lt of vt)for(const xt of[Q,rt]){const St=E(lt.s,xt,.02);lt.kind==="std"?Qm(St,n):lt.kind==="half"?tg(St,n):eg(St,n),v.add(St)}const Et=E(.34,b-4.45,.04);I(Et,.05,.28,.05,n.iron,0,-.05,.04),I(Et,.045,.045,.42,n.iron,0,.04,.23);const wt=new W(new tn(.16,.14,4),n.iron);wt.rotation.y=Math.PI/4,wt.position.set(0,-.02,.42),Et.add(wt);const Ft=new Rt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),ct=new W(new ce(.16,.22,.16),Ft);ct.position.set(0,-.18,.42),Et.add(ct);const J=new Ei(16758880,0,18,1.7);J.position.set(0,-.22,.55),Et.add(J),v.add(Et),l={glassMat:Ft,light:J};const C=L(.23),ut=E(.23,C+1.48,.03);I(ut,.36,.44,.06,n.belfryDark,0,0,.01),v.add(ut);const nt=L(.32),ht=E(.32,nt+1.24,.06);I(ht,.24,.34,.14,n.iron,0,0,.06,!0),v.add(ht);const gt=L(.425),Ot=1.38,Tt=2.22,D=E(.425,gt,.03);I(D,Ot+.46,Tt+.14,.2,n.lintelStone,0,(Tt+.14)*.5-.14,.04,!0);const A=(Ot+.46)*.5,j=new Xe;j.moveTo(-A,0),j.quadraticCurveTo(0,.42,A,0),j.closePath();const pt=new W(new fn(j,{depth:.2,bevelEnabled:!1}),n.lintelStone);pt.position.set(0,Tt-.02,-.06),pt.castShadow=!0,D.add(pt),I(D,.18,.24,.23,n.lintelStone,0,Tt+.14,.045),I(D,Ot+.08,Tt-.04,.08,n.c01BlueTrim,0,(Tt-.04)*.5-.1,.13),I(D,Ot-.12,Tt-.12,.08,n.oakDoor,0,(Tt-.12)*.5-.1,.16),I(D,Ot+.55,.22,.48,n.lintelStone,0,.04,.22,!0),v.add(D);const Mt=L(.505),mt=E(.505,Mt+2.28,.05);I(mt,.44,.3,.04,n.c01PlaqueMat,0,0,.01),v.add(mt);const Ht=L(.555),Pt=E(.555,Ht,.26);I(Pt,2.05,.54,.42,n.lintelStone,0,.2,0,!0),I(Pt,2.18,.11,.52,n.c01CreamPlaster,0,.5,.04,!0),v.add(Pt);const Nt=L(.725),Kt=3.25,yt=2.38,zt=E(.725,Nt,.04);I(zt,Kt+.18,yt+.12,.14,n.lintelStone,0,yt*.5-.12,.01),I(zt,Kt,yt,.08,n.c01GarageGateMat,0,yt*.5-.14,.06,!0),v.add(zt);const Zt=(g[0]-x[0])/y,ee=(g[1]-x[1])/y,Ut=-M,it=-_,bt=[...h.exterior,...d?d.exterior:[]];let _t=1/0,U=-1/0,st=1/0,$=-1/0;for(const[lt,xt]of bt){const St=lt*Zt+xt*ee,qt=lt*Ut+xt*it;St<_t&&(_t=St),St>U&&(U=St),qt<st&&(st=qt),qt>$&&($=qt)}const et={cx:(_t+U)*.5*Zt+(st+$)*.5*Ut,cz:(_t+U)*.5*ee+(st+$)*.5*it,ux:Zt,uz:ee,vx:Ut,vz:it,lenU:U-_t,lenV:$-st};ns(i,et,b,.42,S,R,n,-1,!0);for(const lt of t.parts){if(lt===h||lt===d)continue;const xt=lt.exterior.map(([Yt,Gt])=>e(Yt,Gt)),St=Math.max(...xt),qt=lt.floors<=2?Math.min(b-.6,St+.35+lt.floors*2.8):Math.min(b-.15,St+.35+lt.floors*2.85);Rs(i,lt.exterior,qt,S,3.2)}return{walls:r,mainFacade:a,buildingMaxY:u,lanternRef:l,customStyleLabel:"Arquitectura real modelada en 3D (revoco teja y balcones)"}}function cr(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function sg(i,t,e,n,s,o,r){const[a,l]=t,[u,h]=e,d=u-a,c=h-l,f=Math.hypot(d,c);if(f<4.5)return;const g=c/f,x=-d/f,m=Math.atan2(g,x),p=f>12?4:Math.max(1,Math.floor((f-1.5)/4.2));for(let y=1;y<Math.min(o,2);y++){const M=n+y*3.05+.55;if(!(M+.9>s))for(let _=0;_<p;_++){const T=(_+1)/(p+1),w=new ue;w.position.set(a+d*T+g*.03,M,l+c*T+x*.03),w.rotation.y=m,I(w,1,1.38,.08,r.lintelStone,0,0,.03),I(w,.76,1.12,.05,r.c02DarkWood,0,0,.055),I(w,.6,.94,.04,r.darkGlass,0,0,.072),i.add(w)}}}function Wc(i,t,e,n,s,o,r,a,l){const u=t*.5,h=new Xe;h.moveTo(-u,0),h.quadraticCurveTo(0,e*2,u,0),h.lineTo(u,n),h.lineTo(-u,n),h.closePath();const d=new fn(h,{depth:s,bevelEnabled:!1,curveSegments:16}),c=new W(d,o);return c.position.set(r,a,l-s*.5),c.castShadow=!0,c.receiveShadow=!0,i.add(c),c}function og(i,t,e,n,s,o,r,a,l){const u=-t.lenV*.5+1.05,h=-.5,d=h-u,c=(u+h)*.5,f=1.48,g=n+.05,x=n+1.72,m=n+Math.min(s-.52,2.48),p=x-g,y=new ue;y.position.set(t.cx+e*t.ux+c*t.vx,0,t.cz+e*t.uz+c*t.vz),y.rotation.y=l;const M=d*.5;I(y,f,p,d,r,0,g+p*.5,0,!0,!0);const _=.96,T=.92,w=n+1.12;I(y,_+.14,T+.14,.08,a.c02DarkWood,0,w,M+.03),I(y,_,T,.06,a.darkGlass,0,w,M+.06),I(y,_,.18,.07,a.c02DarkWood,0,w+T*.5-.09,M+.072);const b=new Xe;b.moveTo(-f*.5-.02,x-.03),b.lineTo(f*.5+.02,x-.03),b.lineTo(0,m),b.closePath();const R=r.clone();R.side=Ye;const S=new W(new Cn(b),R);S.position.z=M+.04,S.castShadow=!0,y.add(S);const v=f*.5+.28,E=M+.34,L=-d*.5-.12,F=x-.08,O=new ze,k=new Float32Array([-v,F,L,-v,F,E,0,m+.06,E,-v,F,L,0,m+.06,E,0,m+.06,L,v,F,E,v,F,L,0,m+.06,L,v,F,E,0,m+.06,L,0,m+.06,E]),B=new Float32Array([0,0,1,0,1,.55,0,0,1,.55,0,.55,0,0,1,0,1,.55,0,0,1,.55,0,.55]);O.setAttribute("position",new De(k,3)),O.setAttribute("uv",new De(B,2)),O.computeVertexNormals();const N=o.clone();N.side=Ye;const z=new W(O,N);z.castShadow=!0,z.receiveShadow=!0,y.add(z);const Z=new W(new oe(.06,.06,E-L+.08,6),a.iron);Z.rotation.x=Math.PI/2,Z.position.set(0,m+.09,(E+L)*.5),y.add(Z),i.add(y)}function rg(i,t,e,n,s,o,r,a){const u=t.lenU*.5+.55,h=t.lenV*.5+.55,d=(Y,ft,V)=>[t.cx+Y*t.ux+ft*t.vx,V,t.cz+Y*t.uz+ft*t.vz],c=d(-u,0,e+n),f=d(+u,0,e+n),g=d(-u,-h,e-.14),x=d(+u,-h,e-.14),m=d(-u,+h,e-.14),p=d(+u,+h,e-.14),y=Math.hypot(h,n+.14),M=u*2/3,_=y/2.4,T=new ze,w=new Float32Array([...g,...x,...f,...g,...f,...c,...p,...m,...c,...p,...c,...f]),b=new Float32Array([0,0,M,0,M,_,0,0,M,_,0,_,0,0,M,0,M,_,0,0,M,_,0,_]);T.setAttribute("position",new De(w,3)),T.setAttribute("uv",new De(b,2)),T.computeVertexNormals();const R=s.clone();R.side=Ye;const S=new W(T,R);S.castShadow=!0,S.receiveShadow=!0,i.add(S);const v=new oe(.11,.11,u*2+.12,6);v.rotateZ(Math.PI/2);const E=new W(v,a.c02DarkWood);E.position.set(t.cx,e+n+.05,t.cz),E.rotation.y=Math.atan2(-t.uz,t.ux),i.add(E);const L=t.lenU*.5-.02,F=t.lenV*.5,O=new ze;O.setAttribute("position",new De(new Float32Array([...d(-L,+F,e),...d(-L,-F,e),...d(-L,0,e+n)]),3)),O.setAttribute("uv",new De(new Float32Array([0,0,F*2/3.5,0,F/3.5,n/3.5]),2)),O.computeVertexNormals();const k=r.clone();k.side=Ye;const B=new W(O,k);B.castShadow=!0,B.receiveShadow=!0,i.add(B);const N=new ze;N.setAttribute("position",new De(new Float32Array([...d(+L,-F,e),...d(+L,+F,e),...d(+L,0,e+n)]),3)),N.setAttribute("uv",new De(new Float32Array([0,0,F*2/3.5,0,F/3.5,n/3.5]),2)),N.computeVertexNormals();const z=o.clone();z.side=Ye;const Z=new W(N,z);Z.castShadow=!0,Z.receiveShadow=!0,i.add(Z);const X=d(0,-(h-.04),e-.16),H=new W(new oe(.055,.055,u*2,8),a.iron);H.rotation.z=Math.PI/2,H.rotation.y=Math.atan2(-t.uz,t.ux),H.position.set(...X),i.add(H)}function ag(i,t,e){const n=new ue;I(n,.05,.28,.05,e.iron,0,-.04,.03),I(n,.04,.04,t,e.iron,0,.06,t*.5);const s=new W(new ce(.03,.24,.03),e.iron);s.position.set(0,-.03,t*.36),s.rotation.x=.72,n.add(s);const o=t-.04,r=new W(new tn(.18,.15,4),e.iron);r.rotation.y=Math.PI/4,r.position.set(0,0,o),n.add(r);const a=new Rt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),l=new W(new ce(.17,.23,.17),a);l.position.set(0,-.16,o),n.add(l);const u=new Ei(16758880,0,18,1.7);return u.position.set(0,-.2,o+.16),n.add(u),i.add(n),{glassMat:a,light:u}}function cg(i,t,e,n,s){const o=new ue;o.position.set(t,e,n);const r=new W(new oe(.14,.2,.65,8),s.iron);r.position.y=.32,r.castShadow=!0,o.add(r);const a=new W(new oe(.06,.08,3.05,8),s.iron);a.position.y=2.15,a.castShadow=!0,o.add(a);const l=new Rt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),u=new W(new oe(.2,.14,.34,4),l);u.rotation.y=Math.PI/4,u.position.y=3.82,o.add(u);const h=new W(new tn(.26,.18,4),s.iron);h.rotation.y=Math.PI/4,h.position.y=4.08,o.add(h);const d=new Ei(16758880,0,20,1.7);return d.position.set(0,3.72,0),o.add(d),i.add(o),{glassMat:l,light:d}}function Xc(i,t,e,n,s,o){const r=new ue;r.position.set(t,e,n),r.rotation.y=s,I(r,.42,.035,.4,o,0,.44,0),I(r,.42,.38,.035,o,0,.65,-.18);for(const a of[-.18,.18])for(const l of[-.17,.17])I(r,.03,.44,.03,o,a,.22,l);i.add(r)}function lg(i,t,e,n,s,o){const r=new Map;let a=null;const l=[];let u=-1/0;const h=t.parts.find(it=>it.id.endsWith("_part1")),d=t.parts.find(it=>it.id.endsWith("_part2")),c=t.parts.find(it=>it.id.endsWith("_part3")),f=t.parts.find(it=>it.id.endsWith("_part4")),g=t.parts.find(it=>it.id.endsWith("_part5")),x=t.parts.find(it=>it.id.endsWith("_part6"))||t.parts[0],m=t.parts.find(it=>it.id.endsWith("_part7")),p=new Rt({map:n.c02Stone.map,bumpMap:n.c02Stone.bumpMap,bumpScale:.12,roughness:.92,metalness:.02}),y=new Rt({map:n.c02SlatePlaster.map,bumpMap:n.c02SlatePlaster.bumpMap,bumpScale:.06,roughness:.88,metalness:.02}),M=new Rt({map:n.c02EastOchre.map,bumpMap:n.c02EastOchre.bumpMap,bumpScale:.05,roughness:.88,metalness:.01}),_=Yn(n.c02TileRoof,1,1),T=Yn(n.roofs[0],1,1);let w=-1,b=-1;for(let it=0;it<x.exterior.length;it++){const bt=x.exterior[it],_t=x.exterior[(it+1)%x.exterior.length],U=_t[0]-bt[0],st=_t[1]-bt[1],$=Math.hypot(U,st);-U/($||1)>.7&&$>b&&(b=$,w=it)}const R=x.exterior[w],S=x.exterior[(w+1)%x.exterior.length],v=(S[1]-R[1])/b,E=-(S[0]-R[0])/b,L=10.58,F=13.78,O=17.28,B=Math.min(...[g,x].filter(Boolean).flatMap(it=>it.exterior.map(([bt,_t])=>e(bt,_t))))-3.6;u=Math.max(u,O);for(const it of[g,x,m].filter(Boolean))kn(o,t.id,it);for(const it of[x,g].filter(Boolean)){const bt=it.exterior;for(let _t=0;_t<bt.length;_t++){const U=bt[_t],st=bt[(_t+1)%bt.length],$=Math.hypot(st[0]-U[0],st[1]-U[1]);if($<.05)continue;const et=it===x&&_t===w,lt=it===x&&(_t===3||_t===4)||it===g&&_t===3,xt=it===x&&_t===2||it===g&&_t===0,St=`${it.id}_e${_t}`,qt=(st[1]-U[1])/$,Yt=-(st[0]-U[0])/$,Gt=(U[0]+st[0])*.5,ie=(U[1]+st[1])*.5,ge=e(Gt,ie);let ne;if(et){const Se=Ke(U,st,B,F,3.4,!1);ne=new W(Se,p),ne.castShadow=!0,ne.receiveShadow=!0,ne.userData={buildingId:t.id,wallKey:St,isMainFacade:!0},i.add(ne),s.push(ne);const Ee=Ke(U,st,F,O,3.4,!1),Re=new W(Ee,n.c02GalleryCream);Re.castShadow=!0,Re.receiveShadow=!0,Re.userData={buildingId:t.id,wallKey:St,isMainFacade:!0},i.add(Re),s.push(Re)}else{const Se=lt?M:p,Ee=Ke(U,st,B,O,3.5,!1);ne=new W(Ee,Se),ne.castShadow=!0,ne.receiveShadow=!0,ne.userData={buildingId:t.id,wallKey:St,isMainFacade:!1},i.add(ne),s.push(ne)}const re=Ke(U,st,ge-.15,O,3.5,!0),Jt=new W(re,new Rt({visible:!1}));Jt.position.set(qt*.04,0,Yt*.04),Jt.visible=!1,Jt.userData={buildingId:t.id,wallKey:St,isPhotoOverlay:!0},i.add(Jt);const se=new ue;if(se.userData={buildingId:t.id,wallKey:St,isFacadeDetail:!0,isMainDetail:et},!et&&!lt&&!xt&&$>=4.5){const Se=(e(U[0],U[1])+e(st[0],st[1]))*.5;sg(se,U,st,Se,O,2,n)}i.add(se);const pe={wallKey:St,label:et?`Fachada principal (Sur) · ${$.toFixed(1).replace(".",",")} m`:Hn(qt,Yt,$),mesh:ne,overlayMesh:Jt,decGroup:se,width:$,height:O-(ge-.15),midX:Gt,midZ:ie,midGroundY:ge,nx:qt,nz:Yt,hasPhoto:!1,photoDataUrl:null};r.set(St,pe),et&&(a=pe)}}const N=a.decGroup,{fYaw:z,placeOnFacade:Z}=gn(R,S,v,E,e),X=[.205,.4,.6,.795],H=[.115,.302,.5,.698,.885],Y=1.18,ft=Z(.5,L-.75,.68);I(ft,b+.12,1.5,1.48,n.lintelStone,0,0,0,!1,!0),N.add(ft);const V=Z(.5,F,.68);I(V,b+.16,.24,1.48,p,0,0,0,!0,!0),N.add(V);const ot=Z(.5,O-.12,.68);I(ot,b+.16,.14,1.46,n.c02GalleryCream,0,0,0),N.add(ot);const Q=Z(.025,(L+F)*.5,Y*.5+.08);I(Q,.92,F-L+.1,Y+.18,p,0,0,0,!0,!0),N.add(Q);const rt=Z(.025,(F+O)*.5,Y*.5+.08);I(rt,.88,O-F,.42,y,0,0,Y*.5-.08,!0,!0),N.add(rt);const vt=Z(.972,(L+O-1.35)*.5,Y*.5+.1);I(vt,1.08,O-1.35-L,Y+.2,p,0,0,0,!0,!0),I(vt,1.08,1.35,.34,y,0,(O-L-1.35)*.5,Y*.5-.04,!0);const Et=new W(new oe(.045,.045,O-L,8),n.iron);Et.position.set(.42,.68,Y*.5+.14),vt.add(Et),N.add(vt);for(let it=0;it<X.length;it++){const bt=X[it],_t=Z(bt,L,Y);I(_t,.52,.18,.52,n.lintelStone,0,.09,0,!0);const U=new W(new oe(.2,.22,2.02,12),p);U.position.y=1.19,U.castShadow=!0,U.receiveShadow=!0,_t.add(U),I(_t,.5,.16,.5,n.lintelStone,0,2.28,0,!0),(it===1||it===2)&&I(_t,.26,.28,.06,n.c02GalleryCream,0,2.95,.19),N.add(_t);const st=Z(bt,F+.12,Y),$=new W(new oe(.085,.095,1.98,10),n.c02DarkWood);$.position.y=.99,$.castShadow=!0,st.add($),I(st,.34,.14,.22,n.c02DarkWood,0,1.98,0,!0),N.add(st)}const wt=[.045,...X,.955];for(let it=0;it<5;it++){const bt=wt[it],_t=wt[it+1],U=(bt+_t)*.5,st=(_t-bt)*b+.08,$=Z(U,L+2.34,Y);Wc($,st,.22,.86,.34,p,0,0,0),N.add($);const et=Z(U,F+2.02,Y);Wc(et,st+.02,.28,1.48,.28,y,0,0,0),I(et,1.12,.24,.05,n.c02SpandrelPlaque,0,1.06,.155),N.add(et);const lt=Z(U,F+.12,Y+.02),xt=st-.16,St=.96;I(lt,xt,.038,.038,n.iron,0,St,0),I(lt,xt,.03,.03,n.iron,0,.1,0);const qt=Math.max(9,Math.round(xt*4.5));for(let Yt=0;Yt<qt;Yt++){const Gt=(Yt/(qt-1)-.5)*(xt-.08);if(I(lt,.02,St,.02,n.iron,Gt,St*.5,0),Yt%2===1&&Yt<qt-1){const ie=new W(new es(.065,.011,6,10),n.iron);ie.position.set(Gt,.24,0),lt.add(ie)}}if(it<4)for(const Yt of[-xt*.24,xt*.24]){I(lt,.58,.16,.18,n.c15PotClay,Yt,St-.06,.08);for(let Gt=-2;Gt<=2;Gt++){const ie=new W(new ii(.085,0),n.c02IvyClusterMat);if(ie.position.set(Yt+Gt*.1,St+.06,.09),lt.add(ie),Math.abs(Gt)<=1){const ge=new W(new ii(.048,0),n.c02GeraniumRedMat);ge.position.set(Yt+Gt*.13,St+.12,.12),lt.add(ge)}}}it>=3&&Xc(lt,.25,0,-.45,-.35,n.c02GalleryCream),N.add(lt)}for(let it=0;it<H.length;it++){const bt=H[it],_t=Z(bt,F+1.28,.02);I(_t,1.38,2.28,.06,n.c02DarkWood,0,0,.03),I(_t,.56,1.68,.04,n.darkGlass,-.32,.14,.055),I(_t,.56,1.68,.04,n.darkGlass,.32,.14,.055),I(_t,1.32,.04,.05,n.c02DarkWood,0,.2,.072),I(_t,.05,2.2,.055,n.c02DarkWood,0,0,.072),N.add(_t);const U=Z(bt,L,.02);if(it===2){const st=new Xe;st.moveTo(-.68,0),st.lineTo(-.68,1.65),st.absarc(0,1.65,.68,Math.PI,0,!0),st.lineTo(.68,0),st.closePath();const $=new W(new fn(st,{depth:.08,bevelEnabled:!1,curveSegments:14}),n.c02DarkWood);$.position.z=.01,U.add($),I(U,1,.45,.03,n.c02GalleryCream,0,1.85,.095)}else if(it===0)I(U,1.08,1.98,.06,n.belfryDark,0,1.02,.03);else{I(U,1.02,1.56,.08,n.c02DarkWood,0,1.48,.035),I(U,.84,1.38,.04,n.darkGlass,0,1.48,.065);for(let st=-2;st<=2;st++)I(U,.02,1.42,.02,n.iron,st*.17,1.48,.1);Xc(U,.72,0,.46,.25,n.iron)}N.add(U)}const Ft=Z(.96,L,Y+.26),ct=new W(new oe(.62,.65,.36,12,1,!1,-Math.PI*.5,Math.PI),p);ct.position.y=.16,ct.castShadow=!0,Ft.add(ct);const J=cr(20207),C=(it,bt,_t,U,st,$,et=0)=>{const lt=new W(new hn(st,st*.92),$);lt.position.set(bt,_t,U),lt.rotation.set((J()-.5)*.35,(J()-.5)*.55,et),lt.castShadow=!0,it.add(lt);const xt=new W(new hn(st*.85,st*.85),$);xt.position.set(bt,_t,U+.05),xt.rotation.set(.32+(J()-.5)*.35,.72+(J()-.5)*.5,et+.6),it.add(xt)},ut=new W(new oe(.055,.09,3.35,7),n.c02VineWoodMat);ut.position.set(.12,1.78,.04),ut.rotation.z=.12,Ft.add(ut);const nt=new W(new oe(.038,.055,4.8,6),n.c02VineWoodMat);nt.position.set(-2.05,3.62,.06),nt.rotation.z=Math.PI*.5-.06,Ft.add(nt);for(let it=0;it<28;it++){const bt=-.55-it*.21+(J()-.5)*.28,_t=3.55+Math.sin(it*.7)*.36+(it<5?-it*.18:0),U=.08+(J()-.5)*.14;C(Ft,bt,_t,U,.78+J()*.42,n.c02IvyMat,J()*Math.PI)}for(let it=0;it<18;it++){const bt=.55+it*.2,_t=.2+(J()-.5)*.4;C(Ft,_t,bt,.1+(J()-.5)*.1,.65+J()*.38,n.c02IvyMat,J()*Math.PI)}const ht=Z(.98,L+3.52,Y+.32);l.push(ag(ht,.62,n)),N.add(ht),N.add(Ft);const gt=(R[0]-S[0])/b,Ot=(R[1]-S[1])/b,Tt=-v,D=-E,A=[g,x,m].filter(Boolean).flatMap(it=>it.exterior);let j=1/0,pt=-1/0,Mt=1/0,mt=-1/0;for(const[it,bt]of A){const _t=it*gt+bt*Ot,U=it*Tt+bt*D;_t<j&&(j=_t),_t>pt&&(pt=_t),U<Mt&&(Mt=U),U>mt&&(mt=U)}const Ht={cx:(j+pt)*.5*gt+(Mt+mt)*.5*Tt,cz:(j+pt)*.5*Ot+(Mt+mt)*.5*D,ux:gt,uz:Ot,vx:Tt,vz:D,lenU:pt-j,lenV:mt-Mt},Pt=3.45;rg(i,Ht,O,Pt,_,M,p,n);for(const it of H)og(i,Ht,(it-.5)*b,O,Pt,_,y,n,z);const Kt=(r.get(`${x.id}_e4`)||a).decGroup,yt=[13.53,-24.11],zt=[10.98,-13.51],Zt=Math.hypot(zt[0]-yt[0],zt[1]-yt[1]),ee=gn(yt,zt,(zt[1]-yt[1])/Zt,-(zt[0]-yt[0])/Zt,e);for(let it=0;it<14;it++){const bt=ee.placeOnFacade(.025,L+.3+it*.48,.04);I(bt,it%2===0?.5:.32,.42,.08,p,0,0,0,!0),Kt.add(bt)}for(const[it,bt]of[[.28,!1],[.56,!0]]){const _t=ee.placeOnFacade(it,L+1.55,.03);I(_t,1.06,1.62,.09,p,0,0,.03),I(_t,.82,1.38,.05,n.darkGlass,0,0,.06);for(let $=-2;$<=2;$++)I(_t,.02,1.38,.02,n.iron,$*.16,0,.095);Kt.add(_t);const U=ee.placeOnFacade(it,F+1.48,.03);I(U,1.08,1.88,.09,p,0,0,.03),I(U,.84,1.64,.05,n.darkGlass,0,0,.06),I(U,1.06,.04,.04,n.iron,0,-.35,.1);for(let $=-2;$<=2;$++)I(U,.02,.5,.02,n.iron,$*.18,-.6,.1);Kt.add(U);const st=ee.placeOnFacade(bt?.52:.34,O+1.35,.03);if(!bt)I(st,.72,1.02,.08,p,0,0,.03),I(st,.52,.84,.05,n.darkGlass,0,0,.055);else{I(st,1.08,1.72,.08,p,0,0,.03),I(st,.86,1.5,.05,n.c02DarkWood,0,0,.055),I(st,1.24,.12,.44,n.lintelStone,0,-.88,.2,!0),I(st,1.2,.035,.035,n.iron,0,-.02,.38);for(let $=-4;$<=4;$++)I(st,.02,.88,.02,n.iron,$*.13,-.45,.38)}Kt.add(st)}for(let it=0;it<18;it++){const bt=.02+it%6*.055,_t=L+3.1+Math.floor(it/6)*.52+(J()-.5)*.26,U=ee.placeOnFacade(bt,_t,.12);C(U,0,0,0,.72+J()*.36,n.c02IvyMat,J()*Math.PI),Kt.add(U)}const Ut=ee.placeOnFacade(-.14,L+.65,1.55);Ut.rotation.y+=Math.PI*.5,I(Ut,3,.04,.04,n.iron,0,.5,0),I(Ut,3,.035,.035,n.iron,0,-.45,0);for(let it=0;it<15;it++)I(Ut,.022,1,.022,n.iron,(it/14-.5)*2.85,.02,0);for(let it=0;it<14;it++)C(Ut,(it/13-.5)*2.75,.16+(J()-.5)*.28,(J()-.5)*.12,.72+J()*.3,n.c02IvyMat,J()*Math.PI);if(Kt.add(Ut),c){const it=c.exterior,bt=Math.min(...it.map(([ne,re])=>e(ne,re))),_t=12.6;kn(o,t.id,c);for(let ne=0;ne<it.length;ne++){const re=it[ne],Jt=it[(ne+1)%it.length],se=Math.hypot(Jt[0]-re[0],Jt[1]-re[1]);if(se<.05)continue;const pe=`${c.id}_e${ne}`,Se=Ke(re,Jt,bt-2.6,_t,3,!1),Ee=new W(Se,p);Ee.castShadow=!0,Ee.receiveShadow=!0,Ee.userData={buildingId:t.id,wallKey:pe,isMainFacade:!1},i.add(Ee),s.push(Ee);const Re=Ke(re,Jt,bt,_t,3,!0),kt=new W(Re,new Rt({visible:!1}));kt.visible=!1,kt.userData={buildingId:t.id,wallKey:pe,isPhotoOverlay:!0},i.add(kt);const de=(Jt[1]-re[1])/se,_e=-(Jt[0]-re[0])/se;r.set(pe,{wallKey:pe,label:Hn(de,_e,se),mesh:Ee,overlayMesh:kt,decGroup:new ue,width:se,height:_t-bt,midX:(re[0]+Jt[0])*.5,midZ:(re[1]+Jt[1])*.5,midGroundY:e((re[0]+Jt[0])*.5,(re[1]+Jt[1])*.5),nx:de,nz:_e,hasPhoto:!1,photoDataUrl:null})}const U=new Xe;it.forEach(([ne,re],Jt)=>{Jt===0?U.moveTo(ne,-re):U.lineTo(ne,-re)}),U.closePath();const st=new W(new Cn(U),n.c02IvyClusterMat);st.rotation.x=-Math.PI/2,st.position.y=_t+.04,st.receiveShadow=!0,i.add(st);const $=cr(33007);for(let ne=0;ne<54;ne++){const re=ne<34?3:0,Jt=it[re],se=it[(re+1)%it.length],pe=$(),Se=Jt[0]+(se[0]-Jt[0])*pe+($()-.5)*.28,Ee=Jt[1]+(se[1]-Jt[1])*pe+($()-.5)*.28,Re=_t-.06+$()*.42;C(i,Se,Re,Ee,.68+$()*.46,n.c02IvyMat,$()*Math.PI)}for(let ne=0;ne<16;ne++){const re=1.65+($()-.5)*1.3,Jt=-7.8+($()-.5)*1.7,se=_t+.35+$()*1.05;C(i,re,se,Jt,.66+$()*.34,n.c02IvyMat,$()*Math.PI);const pe=new W(new Sa(.08+$()*.04,1),n.c02TrumpetRedMat);pe.position.set(re+.14,se+.08,Jt+.12),i.add(pe)}const et=new ue;et.position.set(2.35,_t-.1,-6.2),et.rotation.y=.36,I(et,.08,1.85,.08,n.c02DarkWood,-.52,.5,0,!0),I(et,.08,1.85,.08,n.c02DarkWood,.52,.5,0,!0),I(et,1.32,.74,.06,n.c02WelcomeSign,0,1.25,.04,!0),i.add(et);const lt=e(2.8,-3.5);l.push(cg(i,2.8,lt-.15,-3.5,n));const xt=[-3.62,-2.53],St=[-10,-3.6],qt=Math.hypot(St[0]-xt[0],St[1]-xt[1]),Yt=new ue,Gt=(xt[0]+St[0])*.5,ie=(xt[1]+St[1])*.5,ge=e(Gt,ie);Yt.position.set(Gt,ge+.55,ie),Yt.rotation.y=Math.atan2(1.0700000000000003,St[0]-xt[0]),I(Yt,qt,.04,.04,n.iron,0,.45,0),I(Yt,qt,.035,.035,n.iron,0,-.35,0);for(let ne=0;ne<24;ne++)I(Yt,.022,.96,.022,n.iron,(ne/23-.5)*qt,.02,0);for(const ne of[-qt*.5,0,qt*.5])I(Yt,.09,1.25,.09,n.c02DarkWood,ne,-.05,0,!0);i.add(Yt)}if(f){const it=f.exterior,bt=Math.min(...it.map(([Jt,se])=>e(Jt,se))),U=Math.max(...it.map(([Jt,se])=>e(Jt,se)))+4.25;u=Math.max(u,U),kn(o,t.id,f);for(let Jt=0;Jt<it.length;Jt++){const se=it[Jt],pe=it[(Jt+1)%it.length],Se=Math.hypot(pe[0]-se[0],pe[1]-se[1]);if(Se<.05)continue;const Ee=`${f.id}_e${Jt}`,Re=Ke(se,pe,bt-3.6,U,3.3,!1),kt=new W(Re,p);kt.castShadow=!0,kt.receiveShadow=!0,kt.userData={buildingId:t.id,wallKey:Ee,isMainFacade:!1},i.add(kt),s.push(kt);const de=Ke(se,pe,bt,U,3.3,!0),_e=new W(de,new Rt({visible:!1}));_e.visible=!1,_e.userData={buildingId:t.id,wallKey:Ee,isPhotoOverlay:!0},i.add(_e);const Ct=new ue;Ct.userData={buildingId:t.id,wallKey:Ee,isFacadeDetail:!0,isMainDetail:!1},i.add(Ct);const jt=(pe[1]-se[1])/Se,Qt=-(pe[0]-se[0])/Se;r.set(Ee,{wallKey:Ee,label:Hn(jt,Qt,Se),mesh:kt,overlayMesh:_e,decGroup:Ct,width:Se,height:U-bt,midX:(se[0]+pe[0])*.5,midZ:(se[1]+pe[1])*.5,midGroundY:e((se[0]+pe[0])*.5,(se[1]+pe[1])*.5),nx:jt,nz:Qt,hasPhoto:!1,photoDataUrl:null})}const st=it[5],$=it[0],et=Math.hypot($[0]-st[0],$[1]-st[1]),lt=($[0]-st[0])/et,xt=($[1]-st[1])/et,St=-xt,qt=lt;let Yt=1/0,Gt=-1/0,ie=1/0,ge=-1/0;for(const[Jt,se]of it){const pe=Jt*lt+se*xt,Se=Jt*St+se*qt;pe<Yt&&(Yt=pe),pe>Gt&&(Gt=pe),Se<ie&&(ie=Se),Se>ge&&(ge=Se)}const ne={cx:(Yt+Gt)*.5*lt+(ie+ge)*.5*St,cz:(Yt+Gt)*.5*xt+(ie+ge)*.5*qt,ux:lt,uz:xt,vx:St,vz:qt,lenU:Gt-Yt,lenV:ge-ie};ns(i,ne,U,.56,T,p,n,-1,!1);const re=r.get(`${f.id}_e5`);if(re){const Jt=re.decGroup,se=gn(st,$,($[1]-st[1])/et,-($[0]-st[0])/et,e),pe=se.groundAtS(.14),Se=se.placeOnFacade(.14,pe,.03);I(Se,2.32,.24,.14,n.c02DarkWood,0,2.52,.04,!0),I(Se,2.05,2.48,.07,n.c02BarnDoor,0,1.22,.03,!0),Jt.add(Se);const Ee=se.groundAtS(.4),Re=U-(Ee-.15),kt=et*.5,de=se.placeOnFacade(.4,Ee-.1+Re*.5,.065),_e=new W(new hn(kt,Re+.15),n.c02IvyMat);_e.receiveShadow=!0,de.add(_e),Jt.add(de);const Ct=cr(44007);for(let Qt=0;Qt<28;Qt++){const he=.18+Ct()*.44,Me=se.groundAtS(he),ye=.1+Ct()*.85;if(he<.27&&ye<.52&&Ct()>.35)continue;const P=Me+ye*(U-Me),K=se.placeOnFacade(he,P,.09+Ct()*.11),tt=new W(new hn(.95+Ct()*.45,.9+Ct()*.45),n.c02IvyMat);tt.rotation.set((Ct()-.5)*.24,(Ct()-.5)*.38,Ct()*Math.PI),tt.castShadow=!0,tt.receiveShadow=!0,K.add(tt),Jt.add(K)}const jt=se.placeOnFacade(.84,U-1.15,.03);I(jt,.78,.14,.12,n.lintelStone,0,.38,.04),I(jt,.6,.66,.07,n.belfryDark,0,0,.03),Jt.add(jt)}}for(const it of[h,d].filter(Boolean)){const bt=it.exterior,_t=bt.map(([et,lt])=>e(et,lt)),U=Math.min(..._t),$=Math.max(..._t)+2.85;kn(o,t.id,it);for(let et=0;et<bt.length;et++){const lt=bt[et],xt=bt[(et+1)%bt.length],St=Math.hypot(xt[0]-lt[0],xt[1]-lt[1]);if(St<.05)continue;const qt=`${it.id}_e${et}`,Yt=Ke(lt,xt,U-3,$,3.4,!1),Gt=new W(Yt,p);Gt.castShadow=!0,Gt.receiveShadow=!0,Gt.userData={buildingId:t.id,wallKey:qt,isMainFacade:!1},i.add(Gt),s.push(Gt);const ie=Ke(lt,xt,U,$,3.4,!0),ge=new W(ie,new Rt({visible:!1}));ge.visible=!1,ge.userData={buildingId:t.id,wallKey:qt,isPhotoOverlay:!0},i.add(ge);const ne=(xt[1]-lt[1])/St,re=-(xt[0]-lt[0])/St;r.set(qt,{wallKey:qt,label:Hn(ne,re,St),mesh:Gt,overlayMesh:ge,decGroup:new ue,width:St,height:$-U,midX:(lt[0]+xt[0])*.5,midZ:(lt[1]+xt[1])*.5,midGroundY:e((lt[0]+xt[0])*.5,(lt[1]+xt[1])*.5),nx:ne,nz:re,hasPhoto:!1,photoDataUrl:null})}Rs(i,bt,$,T,3.2)}return{walls:r,mainFacade:a,buildingMaxY:Math.max(u,O+3.6),lanternRefs:l,customFocus:{x:8.5,z:1.5,lookX:-2.5,lookZ:-14,pitch:.13},customStyleLabel:"Arquitectura real modelada en 3D (galería de 5 arcos, 5 buhardillas, fachada Este ocre y borda con hiedra)"}}function ug(i,t,e,n,s,o,r){const[a,l]=t,[u,h]=e,d=u-a,c=h-l,f=Math.hypot(d,c);if(f<3.6||o<1)return;const g=c/f,x=-d/f,m=Math.atan2(g,x),p=Math.max(1,Math.min(3,Math.floor((f-1.6)/4.2)));for(let y=1;y<Math.min(o,3);y++){const M=n+y*2.95+.6;if(!(M+.95>s))for(let _=0;_<p;_++){const T=(_+1)/(p+1),w=new ue;w.position.set(a+d*T+g*.03,M,l+c*T+x*.03),w.rotation.y=m,I(w,1,1.38,.08,r.c12DoorStone,0,0,.03),I(w,.74,1.12,.05,r.c12DarkTimber,0,0,.06),I(w,.58,.92,.04,r.darkGlass,0,0,.078),i.add(w)}}}function lr(i,t,e,n,s){const a=t*.5,l=e*.5,u=t-.14*2,h=e-.14*2;I(i,.14,e-.14,.09,s.c12WhiteTrim,-a+.14*.5,-.14*.5,.055,!0),I(i,.14,e-.14,.09,s.c12WhiteTrim,a-.14*.5,-.14*.5,.055,!0),I(i,t+.04,.14,.11,s.c12WhiteTrim,0,-l+.14*.5,.065,!0);const d=new Xe;d.moveTo(-a,0),d.quadraticCurveTo(0,.11,a,0),d.lineTo(a,.14+.02),d.quadraticCurveTo(0,.11+.14+.02,-a,.14+.02),d.closePath();const c=new W(new fn(d,{depth:.09,bevelEnabled:!1,curveSegments:14}),s.c12WhiteTrim);c.position.set(0,l-.14,.01),c.castShadow=!0,i.add(c);const f=new Xe;f.moveTo(-u*.5,-h*.5),f.lineTo(u*.5,-h*.5),f.lineTo(u*.5,h*.5),f.quadraticCurveTo(0,h*.5+.11,-u*.5,h*.5),f.closePath();const g=new W(new Cn(f,12),s.c12RevealBlueGrey);g.position.set(0,0,.032),i.add(g),I(i,.11,h,.065,s.c12RevealBlueGrey,-u*.5+.055,0,.058),I(i,.11,h,.065,s.c12RevealBlueGrey,u*.5-.055,0,.058),I(i,u,.09,.065,s.c12RevealBlueGrey,0,-h*.5+.045,.058);const x=u-.18,m=h-.14;I(i,x,m,.035,s.c12DarkTimber,0,-.02,.048);const p=(x-.11)*.5,y=m-.14;if(I(i,p,y,.028,s.darkGlass,-p*.5-.018,-.02,.06),I(i,p,y,.028,s.darkGlass,p*.5+.018,-.02,.06),I(i,.04,m-.04,.042,s.c12DarkTimber,0,-.02,.068),I(i,x-.04,.04,.04,s.c12DarkTimber,0,m*.22,.068),n){const M=Math.min(.56,m*.34),_=-h*.5+.04,T=.115;I(i,u-.02,.032,.032,s.iron,0,_+M,T),I(i,u-.02,.026,.026,s.iron,0,_+.04,T);const w=Math.max(5,Math.round(u*6.5));for(let b=0;b<w;b++){const S=(b/(w-1)-.5)*(u-.14);I(i,.02,M,.02,s.iron,S,_+M*.5,T)}}}function hg(i,t,e,n){const r=t*.5,a=e*.5,l=t-.14*2,u=e-.14;I(i,.14,e-.14,.095,n.c12WhiteTrim,-r+.14*.5,-.14*.5,.055,!0),I(i,.14,e-.14,.095,n.c12WhiteTrim,r-.14*.5,-.14*.5,.055,!0);const h=new Xe;h.moveTo(-r,0),h.quadraticCurveTo(0,.14,r,0),h.lineTo(r,.14+.03),h.quadraticCurveTo(0,.14+.14+.03,-r,.14+.03),h.closePath();const d=new W(new fn(h,{depth:.095,bevelEnabled:!1,curveSegments:16}),n.c12WhiteTrim);d.position.set(0,a-.14,.01),d.castShadow=!0,i.add(d);const c=new Xe;c.moveTo(-l*.5,-a),c.lineTo(l*.5,-a),c.lineTo(l*.5,a-.14),c.quadraticCurveTo(0,a-.14+.14,-l*.5,a-.14),c.closePath();const f=new W(new Cn(c,14),n.c12RevealBlueGrey);f.position.set(0,0,.032),i.add(f),I(i,.14,u,.075,n.c12RevealBlueGrey,-l*.5+.07,-.14*.5,.06),I(i,.14,u,.075,n.c12RevealBlueGrey,l*.5-.07,-.14*.5,.06);const g=l-.24,x=u-.12;I(i,g,x,.04,n.c12DarkTimber,0,-.14*.5-.04,.048);const m=(g-.12)*.5;I(i,m,x*.62,.03,n.darkGlass,-m*.5-.018,.14,.062),I(i,m,x*.62,.03,n.darkGlass,m*.5+.018,.14,.062),I(i,.04,x,.045,n.c12DarkTimber,0,-.14*.5-.04,.07);const p=t+.14,y=.36;I(i,p,.11,y,n.c12DoorStone,0,-a-.04,y*.5+.02,!0);const M=1,_=-a+.02,T=y-.03;I(i,p-.04,.038,.038,n.iron,0,_+M,T),I(i,p-.04,.03,.03,n.iron,0,_+.09,T);const w=11;for(let b=0;b<w;b++){const R=(b/(w-1)-.5)*(p-.14);I(i,.022,M,.022,n.iron,R,_+M*.5,T)}for(const b of[-.77,p*.5-.03])I(i,.032,.038,y-.05,n.iron,b,_+M,y*.5+.01),I(i,.028,.028,y-.05,n.iron,b,_+.09,y*.5+.01)}function dg(i,t){const u=.41999999999999993,h=1.14-.16,d=new Xe;d.moveTo(-1.52,-1.14),d.lineTo(-1.52,u+.04),d.bezierCurveTo(-1.52,1.14+.06,-1.52*.45,1.14+.14,0,1.14+.14),d.bezierCurveTo(1.52*.45,1.14+.14,1.52,1.14+.06,1.52,u+.04),d.lineTo(1.52,-1.14),d.lineTo(1.36,-1.14),d.lineTo(1.36,u),d.bezierCurveTo(1.36,h-.02,1.36*.44,h+.12,0,h+.12),d.bezierCurveTo(-1.36*.44,h+.12,-1.36,h-.02,-1.36,u),d.lineTo(-1.36,-1.14),d.closePath();const c=new W(new fn(d,{depth:.1,bevelEnabled:!1,curveSegments:22}),t.c12WhiteTrim);c.position.set(0,0,.02),c.castShadow=!0,c.receiveShadow=!0,i.add(c);const f=new Xe;f.moveTo(-1.36,-1.14),f.lineTo(1.36,-1.14),f.lineTo(1.36,u),f.bezierCurveTo(1.36,h-.02,1.36*.44,h+.12,0,h+.12),f.bezierCurveTo(-1.36*.44,h+.12,-1.36,h-.02,-1.36,u),f.closePath();const g=new Cn(f,22),x=g.attributes.position,m=g.attributes.uv,p=h+.12- -1.14;for(let E=0;E<x.count;E++){const L=(x.getX(E)+1.36)/2.72,F=(x.getY(E)+1.14)/p;m.setXY(E,L,F)}m.needsUpdate=!0;const y=new W(g,t.c12LoggiaVaultMat);y.position.set(0,0,.036),i.add(y),I(i,.09,u+1.14,.12,t.c12RevealBlueGrey,-1.36+.045,(-1.14+u)*.5,.068),I(i,.09,u+1.14,.12,t.c12RevealBlueGrey,1.36-.045,(-1.14+u)*.5,.068);const M=3.14,_=.62;I(i,M,.14,_,t.c12DoorStone,0,-1.14-.05,_*.5+.02,!0),I(i,M+.06,.06,_+.04,t.c12DoorStone,0,-1.14-.02,_*.5+.02,!0);const T=7;for(let E=0;E<T;E++){const F=-1.36+E/(T-1)*2.72;I(i,.16,.16,.46,t.c12DoorStone,F,-1.14-.18,.25,!0),I(i,.14,.16,.28,t.c12DoorStone,F,-1.14-.3,.16,!0)}const w=.96,b=-1.14+.02,R=_-.05;I(i,M-.06,.042,.042,t.iron,0,b+w,R),I(i,M-.06,.032,.032,t.iron,0,b+w-.15,R),I(i,M-.06,.032,.032,t.iron,0,b+.12,R);const S=17;for(let E=0;E<S;E++){const L=E/(S-1),F=(L-.5)*(M-.16),O=Math.sin(L*Math.PI)*.065;if(I(i,.024,w,.024,t.iron,F,b+w*.5,R+O),E%2===1&&E<S-1){const k=new W(new es(.068,.012,6,12),t.iron);k.position.set(F,b+w-.075,R+O),i.add(k)}}const v=new W(new es(.22,.016,6,16),t.iron);v.position.set(0,b+w*.52,R+.075),i.add(v);for(const E of[-1.53,M*.5-.04])I(i,.038,.042,_-.06,t.iron,E,b+w,_*.5+.01),I(i,.032,.032,_-.06,t.iron,E,b+.12,_*.5+.01),I(i,.024,w,.024,t.iron,E,b+w*.5,_*.5+.01)}function Yc(i,t,e,n,s,o,r,a,l){const u=-t.lenV*.5+.92,h=-.35,d=h-u,c=(u+h)*.5,f=1.56,g=n+.05,x=n+1.88,m=n+Math.min(s-.55,2.78),p=x-g,y=new ue;y.position.set(t.cx+e*t.ux+c*t.vx,0,t.cz+e*t.uz+c*t.vz),y.rotation.y=l;const M=d*.5;I(y,f,p,d,o,0,g+p*.5,0,!0,!0);const _=1.24,T=1.06,w=n+1.28;I(y,_+.16,T+.16,.1,a.c12DarkTimber,0,w,M+.04,!0),I(y,_,T,.06,a.darkGlass,0,w,M+.08),I(y,.05,T,.075,a.c12DarkTimber,0,w,M+.095),I(y,_+.22,.1,.14,a.c12DarkTimber,0,w-T*.5-.05,M+.08);const b=f*.5+.04,R=new Cn((()=>{const Q=new Xe;return Q.moveTo(-b,x-.04),Q.lineTo(b,x-.04),Q.lineTo(0,m),Q.closePath(),Q})()),S=a.c12DarkTimber.clone();S.side=Ye;const v=new W(R,S);v.position.z=M+.05,v.castShadow=!0,y.add(v);const E=v.clone();E.position.z=-d*.5,y.add(E);const L=.62,F=1.18,O=x-.12,k=M+L,B=-d*.5-.18,N=new ze,z=new Float32Array([-F,O,B,-F,O,k,0,m+.08,k,-F,O,B,0,m+.08,k,0,m+.08,B,F,O,k,F,O,B,0,m+.08,B,F,O,k,0,m+.08,B,0,m+.08,k]),Z=new Float32Array([0,0,1.2,0,1.2,.7,0,0,1.2,.7,0,.7,0,0,1.2,0,1.2,.7,0,0,1.2,.7,0,.7]);N.setAttribute("position",new De(z,3)),N.setAttribute("uv",new De(Z,2)),N.computeVertexNormals();const X=r.clone();X.side=Ye;const H=new W(N,X);H.castShadow=!0,H.receiveShadow=!0,y.add(H);const Y=k-B,ft=new W(new oe(.075,.075,Y+.14,6),a.c12DarkTimber);ft.rotation.x=Math.PI/2,ft.position.set(0,m+.12,(k+B)*.5),y.add(ft);const V=Math.hypot(F,m+.08-O),ot=Math.atan2(m+.08-O,F);for(const Q of[-1,1]){const rt=new W(new ce(V+.08,.14,.08),a.c12DarkTimber);rt.position.set(Q*F*.5,(O+m+.08)*.5-.04,k+.01),rt.rotation.z=-Q*ot,rt.castShadow=!0,y.add(rt);const vt=new W(new ce(.14,.16,.58),a.c12DarkTimber);vt.position.set(Q*(f*.5+.12),x-.18,M+.28),vt.castShadow=!0,y.add(vt);const Et=new W(new ce(.11,.42,.11),a.c12DarkTimber);Et.position.set(Q*(f*.5+.08),x-.42,M+.18),Et.rotation.x=-.58,y.add(Et)}i.add(y)}function qc(i,t,e,n,s,o,r){const a=new ue;a.position.set(t,s,o),I(a,.05,.26,.05,r.iron,0,-.04,.03),I(a,.04,.04,n,r.iron,e*.06,.06,n*.5);const l=new W(new ce(.03,.24,.03),r.iron);l.position.set(e*.04,-.03,n*.36),l.rotation.x=.72,a.add(l);const u=e*.06,h=n-.04,d=new W(new tn(.17,.14,4),r.iron);d.rotation.y=Math.PI/4,d.position.set(u,0,h),a.add(d);const c=new Rt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),f=new W(new ce(.16,.21,.16),c);f.position.set(u,-.15,h),a.add(f);const g=new Ei(16758880,0,18,1.7);return g.position.set(u,-.19,h+.14),a.add(g),i.add(a),{glassMat:c,light:g}}function fg(i,t,e,n,s,o){const r=new Map;let a=null;const l=[];let u=-1/0;const h=t.parts.find(G=>G.id.endsWith("_part1")),d=t.parts.find(G=>G.id.endsWith("_part2")),c=t.parts.find(G=>G.id.endsWith("_part3")),f=t.parts.find(G=>G.id.endsWith("_part4"))||t.parts[0],g=t.parts.find(G=>G.id.endsWith("_part5")),x=t.parts.find(G=>G.id.endsWith("_part6")),m=new Set([f,g,x].filter(Boolean));let p=-1,y=-1;for(let G=0;G<f.exterior.length;G++){const dt=f.exterior[G],At=f.exterior[(G+1)%f.exterior.length],Dt=At[0]-dt[0],It=At[1]-dt[1],Wt=Math.hypot(Dt,It);-Dt/(Wt||1)>.7&&Wt>y&&(y=Wt,p=G)}const M=f.exterior[p],_=f.exterior[(p+1)%f.exterior.length],T=_[0]-M[0],w=_[1]-M[1],b=Math.hypot(T,w),R=w/b,S=-T/b,v=e(_[0],_[1]),E=e(M[0],M[1]),L=Math.max(v,E)+9.55,O=Math.min(...[...m].flatMap(G=>G.exterior.map(([dt,At])=>e(dt,At))))-3.6,B=(d?Math.max(...d.exterior.map(([G,dt])=>e(G,dt))):8.73)+5.75,z=(c?Math.max(...c.exterior.map(([G,dt])=>e(G,dt))):8.89)+1.55,X=(h?Math.max(...h.exterior.map(([G,dt])=>e(G,dt))):7.99)+4.9,H=new Rt({map:n.c12OchrePlaster.map,bumpMap:n.c12OchrePlaster.bumpMap,bumpScale:.055,roughness:.9,metalness:.01}),Y=new Rt({map:n.c12WarmStone.map,bumpMap:n.c12WarmStone.bumpMap,bumpScale:.14,roughness:.92,metalness:.02}),ft=Yn(n.roofs[1],1,1);for(const G of t.parts){const dt=G.exterior;if(!dt||dt.length<3)continue;const At=dt.map(([Lt,Xt])=>e(Lt,Xt)),Dt=Math.min(...At),It=m.has(G),Wt=It?O:Dt-3.6;let Bt;It?Bt=L:G===d?Bt=B:G===c?Bt=z:G===h?Bt=X:Bt=Dt+4.5,Bt>u&&(u=Bt),kn(o,t.id,G);for(let Lt=0;Lt<dt.length;Lt++){const Xt=dt[Lt],ae=dt[(Lt+1)%dt.length],fe=Math.hypot(ae[0]-Xt[0],ae[1]-Xt[1]);if(fe<.05)continue;const ve=G===f&&Lt===p,le=`${G.id}_e${Lt}`,te=(ae[1]-Xt[1])/fe,Ie=-(ae[0]-Xt[0])/fe,we=(Xt[0]+ae[0])*.5,ke=(Xt[1]+ae[1])*.5,xn=e(we,ke),qe=ve?3.2:3.6,ln=ve?H:Y,Fe=Ke(Xt,ae,Wt,Bt,qe,!1),Ve=new W(Fe,ln);Ve.castShadow=!0,Ve.receiveShadow=!0,Ve.userData={buildingId:t.id,wallKey:le,isMainFacade:ve},i.add(Ve),s.push(Ve);const on=Ke(Xt,ae,xn-.15,Bt,qe,!0),$e=new W(on,new Rt({visible:!1}));$e.position.set(te*.04,0,Ie*.04),$e.visible=!1,$e.userData={buildingId:t.id,wallKey:le,isPhotoOverlay:!0},i.add($e);const Qe=new ue;if(Qe.userData={buildingId:t.id,wallKey:le,isFacadeDetail:!0,isMainDetail:ve},!ve&&!(G===f&&Lt===3||G===g&&(Lt===0||Lt===2)||G===x&&Lt===0||G===c&&(Lt===1||Lt===2||Lt===3)||G===d&&(Lt===4||Lt===5)||G===h&&(Lt===1||Lt===2||Lt===3))&&!(G===f&&Lt===0||G===g&&Lt===3||G===x&&Lt===3)&&!(G===d&&Lt===1)&&!(G===c&&Lt===0)&&!(G===f&&Lt===2)&&fe>=3.8&&G!==c){const Wl=(e(Xt[0],Xt[1])+e(ae[0],ae[1]))*.5;ug(Qe,Xt,ae,Wl,Bt,Math.min(G.floors,3),n)}i.add(Qe);const Ta={wallKey:le,label:ve?`Fachada principal (Sur) · ${fe.toFixed(1).replace(".",",")} m`:Hn(te,Ie,fe),mesh:Ve,overlayMesh:$e,decGroup:Qe,width:fe,height:Bt-(xn-.15),midX:we,midZ:ke,midGroundY:xn,nx:te,nz:Ie,hasPhoto:!1,photoDataUrl:null};r.set(le,Ta),ve&&(a=Ta)}}const V=a.decGroup,{fYaw:ot,placeOnFacade:Q,groundAtS:rt}=gn(M,_,R,S,e),vt=Math.min(v,E)-.55,Et=L-.36,wt=24,Ft=(Et-vt)/wt;for(let G=0;G<wt;G++){const dt=G%2===0?n.c12QuoinRed:n.c12WhiteTrim,At=vt+(G+.5)*Ft,Dt=Ft*.99,It=Q(0,At,0);I(It,.62,Dt,.09,dt,.31,0,.04,!0),I(It,.09,Dt,.3,dt,-.02,0,-.1,!0),V.add(It);const Wt=Q(1,At,0);I(Wt,.62,Dt,.09,dt,-.31,0,.04,!0),I(Wt,.09,Dt,.3,dt,.02,0,-.1,!0),V.add(Wt)}const ct=L-6.32,J=L-3.22,C=Q(.5,ct,.035);I(C,b-1.2,.22,.06,n.c12ImpostaMat,0,0,0),V.add(C);const ut=Q(.5,J,.035);I(ut,b-1.2,.22,.06,n.c12ImpostaMat,0,0,0),V.add(ut);const nt=Q(.5,L-.14,.24);I(nt,b+.88,.16,.56,n.c12WhiteTrim,0,0,0),V.add(nt);const ht=Q(.5,L-.42,.06),gt=new W(new hn(b-.1,.3),n.c12DentilMat);ht.add(gt),V.add(ht);const Ot=Q(.5,L-.18,.48),Tt=new W(new oe(.055,.055,b+.96,8),n.c12GutterMetal);Tt.rotation.z=Math.PI/2,Ot.add(Tt),V.add(Ot);const D=rt(.946),A=L-.36,j=A-(D-.1),pt=Q(.946,(A+D-.1)*.5,.11);pt.add(new W(new oe(.045,.045,j,8),n.c12GutterMetal)),V.add(pt);const Mt=Q(.946,L-.27,.29),mt=new W(new oe(.042,.042,.42,8),n.c12GutterMetal);mt.rotation.x=1.12,Mt.add(mt),V.add(Mt);const Ht=rt(.015),Pt=A-(Ht-.1),Nt=Q(.015,(A+Ht-.1)*.5,.1);Nt.add(new W(new oe(.036,.036,Pt,8),n.c12GutterMetal)),V.add(Nt);const Kt=L-4.76,yt=L-1.78,zt=[{s:.13,gw:1.04,gh:1.46,uw:1.04,uh:1.96},{s:.265,gw:1.04,gh:1.46,uw:1.04,uh:1.96},{s:.685,gw:1.12,gh:1.48,uw:1.12,uh:1.96},{s:.84,gw:1.44,gh:1.52,uw:1.46,uh:2.02}];for(const G of zt){const dt=Q(G.s,rt(G.s)+1.48,.02);lr(dt,G.gw,G.gh,!1,n),V.add(dt);const At=Q(G.s,Kt,.02);lr(At,G.uw,G.uh,!0,n),V.add(At);const Dt=Q(G.s,yt,.02);lr(Dt,G.uw,G.uh,!0,n),V.add(Dt)}const Zt=.475,ee=rt(Zt),Ut=Q(Zt,ee,.02),it=1.22,bt=2.34;I(Ut,.2,bt+.14,.14,n.c12DoorStone,-it*.5-.1,(bt+.14)*.5-.12,.06,!0),I(Ut,.2,bt+.14,.14,n.c12DoorStone,it*.5+.1,(bt+.14)*.5-.12,.06,!0),I(Ut,it+.4,.22,.15,n.c12DoorStone,0,bt+.02,.065,!0),I(Ut,it,bt,.05,n.belfryDark,0,bt*.5-.1,.032),I(Ut,it-.1,bt-.08,.05,n.c12DarkTimber,0,bt*.5-.1,.045),I(Ut,it*.5-.12,bt*.42,.03,n.belfryDark,-it*.24,bt*.65,.062),I(Ut,it*.5-.12,bt*.42,.03,n.belfryDark,it*.24,bt*.65,.062),I(Ut,it+.46,.18,.34,n.c12DoorStone,0,.02,.14,!0),I(Ut,.36,.18,.04,n.c12Plaque11A,0,bt+.28,.055),V.add(Ut);const _t=Q(Zt,ct+1.38,.02);hg(_t,1.46,2.46,n),V.add(_t);const U=Q(Zt,J+1.32,.02);dg(U,n),V.add(U);const st=(M[0]-_[0])/b,$=(M[1]-_[1])/b,et=-R,lt=-S,xt=[...m].flatMap(G=>G.exterior);let St=1/0,qt=-1/0,Yt=1/0,Gt=-1/0;for(const[G,dt]of xt){const At=G*st+dt*$,Dt=G*et+dt*lt;At<St&&(St=At),At>qt&&(qt=At),Dt<Yt&&(Yt=Dt),Dt>Gt&&(Gt=Dt)}const ie={cx:(St+qt)*.5*st+(Yt+Gt)*.5*et,cz:(St+qt)*.5*$+(Yt+Gt)*.5*lt,ux:st,uz:$,vx:et,vz:lt,lenU:qt-St,lenV:Gt-Yt},ge=Math.min(3.5,Math.max(1.5,ie.lenV*.5*.64));ns(i,ie,L,.64,ft,Y,n,-1,!1),Yc(i,ie,(.24-.5)*ie.lenU,L,ge,Y,ft,n,ot),Yc(i,ie,(.77-.5)*ie.lenU,L,ge,Y,ft,n,ot);const re=(g&&r.get(`${g.id}_e3`)||a).decGroup,Jt=[33.54,-37.32],se=[31.21,-27.17],pe=Math.hypot(se[0]-Jt[0],se[1]-Jt[1]),Se=(se[1]-Jt[1])/pe,Ee=-(se[0]-Jt[0])/pe,Re=gn(Jt,se,Se,Ee,e),kt=Re.groundAtS(.42),de=L+2.45,_e=Re.placeOnFacade(.42,(de+kt-.1)*.5,.1);_e.add(new W(new oe(.045,.045,de-(kt-.1),8),n.c12GutterMetal)),re.add(_e);const Ct=.62,jt=Re.groundAtS(Ct),Qt=Re.placeOnFacade(Ct,jt,.03);I(Qt,1.32,.2,.16,n.c12DoorStone,0,2.18,.05,!0),I(Qt,1.04,2.12,.08,n.belfryDark,0,1.02,.03),I(Qt,.96,2.04,.05,n.c12DarkTimber,0,1,.045),re.add(Qt);const he=Re.groundAtS(.77),Me=Re.placeOnFacade(.77,he+1.35,.03);I(Me,.4,.9,.08,n.c12DoorStone,0,0,.02),I(Me,.26,.78,.08,n.belfryDark,0,0,.035),re.add(Me);const ye=Re.placeOnFacade(Ct,Kt,.03);I(ye,1.12,.16,.14,n.c12DoorStone,0,.9,.05,!0),I(ye,1.12,.14,.18,n.c12DoorStone,0,-.88,.06,!0),I(ye,.88,1.66,.07,n.belfryDark,0,0,.025),I(ye,.78,1.56,.04,n.darkGlass,0,0,.04),I(ye,.92,.03,.03,n.iron,0,-.45,.1),re.add(ye);const P=Re.placeOnFacade(Ct,yt-.1,.03);I(P,1.32,.18,.15,n.c12DoorStone,0,1.08,.05,!0),I(P,1.1,2.04,.07,n.belfryDark,0,0,.025),I(P,1,1.94,.04,n.c12DarkTimber,0,0,.042),I(P,1.32,.11,.4,n.c12DoorStone,0,-1.04,.2,!0),I(P,1.26,.036,.036,n.iron,0,-.06,.36),I(P,1.26,.03,.03,n.iron,0,-.92,.36);for(let G=0;G<9;G++){const dt=(G/8-.5)*1.18;I(P,.022,.94,.022,n.iron,dt,-.52,.36)}for(const G of[-.61,.61])I(P,.03,.036,.36,n.iron,G,-.06,.18);re.add(P);const K=Re.placeOnFacade(.56,L+1.25,.03);I(K,.78,.14,.12,n.c12DoorStone,0,.55,.04),I(K,.6,.98,.07,n.belfryDark,0,0,.03),re.add(K);const tt=Re.placeOnFacade(.96,Re.groundAtS(.96)+3.45,.04);l.push(qc(tt,0,1,.58,0,0,n)),re.add(tt);const at=r.get(`${f.id}_e2`);if(at){const G=f.exterior[2],dt=f.exterior[3],At=Math.hypot(dt[0]-G[0],dt[1]-G[1]),Dt=gn(G,dt,(dt[1]-G[1])/At,-(dt[0]-G[0])/At,e),It=Dt.placeOnFacade(.75,Dt.groundAtS(.75)+3.85,.04);l.push(qc(It,0,-1,.56,0,0,n)),at.decGroup.add(It)}if(d){const G=d.exterior[5],dt=d.exterior[0],At=Math.hypot(dt[0]-G[0],dt[1]-G[1]),Dt=(dt[0]-G[0])/At,It=(dt[1]-G[1])/At,Wt=-It,Bt=Dt;let Lt=1/0,Xt=-1/0,ae=1/0,fe=-1/0;for(const[te,Ie]of d.exterior){const we=te*Dt+Ie*It,ke=te*Wt+Ie*Bt;we<Lt&&(Lt=we),we>Xt&&(Xt=we),ke<ae&&(ae=ke),ke>fe&&(fe=ke)}const ve={cx:(Lt+Xt)*.5*Dt+(ae+fe)*.5*Wt,cz:(Lt+Xt)*.5*It+(ae+fe)*.5*Bt,ux:Dt,uz:It,vx:Wt,vz:Bt,lenU:Xt-Lt,lenV:fe-ae};ns(i,ve,B,.62,ft,Y,n,-1,!1);const le=r.get(`${d.id}_e1`);if(le){const te=d.exterior[1],Ie=d.exterior[2],we=Math.hypot(Ie[0]-te[0],Ie[1]-te[1]),ke=gn(te,Ie,(Ie[1]-te[1])/we,-(Ie[0]-te[0])/we,e);for(const ln of[.28,.72]){const Fe=ke.groundAtS(ln),Ve=ke.placeOnFacade(ln,Fe+3.05,.03);I(Ve,1.06,.16,.12,n.c12DoorStone,0,1,.04),I(Ve,.94,1.85,.07,n.belfryDark,0,0,.03),I(Ve,.88,1.78,.05,n.c12DarkTimber,0,0,.045),le.decGroup.add(Ve);const on=ke.placeOnFacade(ln,Fe+.9,.03);I(on,.94,1.45,.07,n.belfryDark,0,0,.03),le.decGroup.add(on)}const xn=ke.placeOnFacade(.5,B+.85,.03);I(xn,.28,.72,.07,n.belfryDark,0,0,.03),le.decGroup.add(xn);const qe=ke.placeOnFacade(.5,ke.groundAtS(.5)+.65,.35);I(qe,we*.82,.04,.04,n.iron,0,.5,0),I(qe,we*.82,.035,.035,n.iron,0,-.35,0);for(let ln=0;ln<19;ln++){const Fe=(ln/18-.5)*(we*.8);I(qe,.022,.88,.022,n.iron,Fe,.08,0)}le.decGroup.add(qe)}}if(c){const G=new Xe;c.exterior.forEach(([It,Wt],Bt)=>{Bt===0?G.moveTo(It,-Wt):G.lineTo(It,-Wt)}),G.closePath();const dt=new Cn(G);dt.rotateX(-Math.PI/2);const At=new W(dt,n.c12DoorStone);At.position.y=z+.02,At.receiveShadow=!0,i.add(At);const Dt=r.get(`${c.id}_e0`);if(Dt){const It=c.exterior[0],Wt=c.exterior[1],Bt=Math.hypot(Wt[0]-It[0],Wt[1]-It[1]),Xt=gn(It,Wt,(Wt[1]-It[1])/Bt,-(Wt[0]-It[0])/Bt,e).placeOnFacade(.5,z+.56,.08);I(Xt,Bt-.14,.04,.04,n.iron,0,.52,0),I(Xt,Bt-.14,.035,.035,n.iron,0,-.46,0);const ae=15;for(let fe=0;fe<ae;fe++){const ve=(fe/(ae-1)-.5)*(Bt-.24);I(Xt,.024,1.06,.024,n.iron,ve,.02,0)}Dt.decGroup.add(Xt)}}return h&&Rs(i,h.exterior,X,ft,3.2),{walls:r,mainFacade:a,buildingMaxY:Math.max(u,L+3.4),lanternRefs:l,customFocus:{x:30.8,z:-18.5,lookX:24,lookZ:-30.5,pitch:.26},customStyleLabel:"Arquitectura real modelada en 3D (fachada ocre, esquinales rojo/blanco, galería y buhardillas)"}}function pg(i,t,e,n,s,o,r){const[a,l]=t,[u,h]=e,d=u-a,c=h-l,f=Math.hypot(d,c);if(f<3.6||o<1)return;const g=c/f,x=-d/f,m=Math.atan2(g,x),p=Math.max(1,Math.min(3,Math.floor((f-1.6)/3.8)));for(let y=1;y<Math.min(o,3);y++){const M=n+y*2.95+.65;if(!(M+.95>s))for(let _=0;_<p;_++){const T=(_+1)/(p+1),w=new ue;w.position.set(a+d*T+g*.03,M,l+c*T+x*.03),w.rotation.y=m,I(w,1.02,1.32,.08,r.c14CutStone,0,0,.03),I(w,.78,1.06,.06,r.c14WarmSlats,0,0,.06),i.add(w)}}}function mg(i,t,e,n,s,o){const r=new ue;r.position.set(t,e,n);const a=new W(new oe(.48,.72,3.2,14),s);a.position.y=1.1,a.castShadow=!0,a.receiveShadow=!0,r.add(a);const l=new W(new oe(.42,.44,.44,12),o);l.position.y=2.86,r.add(l);const u=new W(new oe(.56,.5,.14,14),s);u.position.y=2.64,r.add(u);for(let m=0;m<6;m++){const p=m/6*Math.PI*2,y=Math.cos(p)*.47,M=Math.sin(p)*.47;for(const _ of[-.42,.42]){const T=new W(new ce(.08,.48,.08),s);T.position.set(y,2.86,M),T.rotation.y=-p,T.rotation.x=_,r.add(T)}}const h=new W(new oe(.78,.84,.18,14),s);h.position.y=3.16,h.castShadow=!0,r.add(h);const d=new W(new oe(.42,.78,.22,14),s);d.position.y=3.34,d.castShadow=!0,r.add(d);const c=new W(new oe(.14,.18,.24,10),s);c.position.y=3.55,r.add(c);const f=new W(new oe(.075,.12,.26,10),s);f.position.y=3.78,r.add(f);const g=new W(new tn(.13,.36,10),s);g.position.y=4.06,r.add(g);const x=new W(new Je(.08,8,8),s);x.position.y=4.24,r.add(x),i.add(r)}function gg(i,t,e,n,s,o){const r=new Map;let a=null,l=null,u=-1/0;const h=t.parts.find(kt=>kt.id.endsWith("_part1"))||t.parts[0],d=t.parts.find(kt=>kt.id.endsWith("_part2")),c=t.parts.find(kt=>kt.id.endsWith("_part3")),f=new Set([h,d,c].filter(Boolean));let g=-1,x=-1;for(let kt=0;kt<h.exterior.length;kt++){const de=h.exterior[kt],_e=h.exterior[(kt+1)%h.exterior.length],Ct=_e[0]-de[0],jt=_e[1]-de[1],Qt=Math.hypot(Ct,jt);jt/(Qt||1)<-.7&&Qt>x&&(x=Qt,g=kt)}const m=h.exterior[g],p=h.exterior[(g+1)%h.exterior.length],y=p[0]-m[0],M=p[1]-m[1],_=Math.hypot(y,M),T=M/_,w=-y/_,b=e(p[0],p[1]),R=e(m[0],m[1]),S=Math.max(b,R)+9.15,v=new Rt({map:n.c14Stone.map,bumpMap:n.c14Stone.bumpMap,bumpScale:.14,roughness:.92,metalness:.02}),E=Yn(n.c14DarkRoof,1,1);for(const kt of t.parts){const de=kt.exterior;if(!de||de.length<3)continue;const _e=de.map(([Me,ye])=>e(Me,ye)),Ct=Math.min(..._e),jt=Math.max(..._e),Qt=Ct-3.6;let he;f.has(kt)?he=S:he=Math.min(S-.55,jt+.35+Math.max(1,kt.floors)*2.65),he>u&&(u=he),kn(o,t.id,kt);for(let Me=0;Me<de.length;Me++){const ye=de[Me],P=de[(Me+1)%de.length],K=Math.hypot(P[0]-ye[0],P[1]-ye[1]);if(K<.05)continue;const tt=kt===h&&Me===g,at=`${kt.id}_e${Me}`,G=(P[1]-ye[1])/K,dt=-(P[0]-ye[0])/K,At=(ye[0]+P[0])*.5,Dt=(ye[1]+P[1])*.5,It=e(At,Dt),Wt=Ke(ye,P,Qt,he,3.6,!1),Bt=new W(Wt,v);Bt.castShadow=!0,Bt.receiveShadow=!0,Bt.userData={buildingId:t.id,wallKey:at,isMainFacade:tt},i.add(Bt),s.push(Bt);const Lt=Ke(ye,P,It-.15,he,3.6,!0),Xt=new W(Lt,new Rt({visible:!1}));Xt.position.set(G*.04,0,dt*.04),Xt.visible=!1,Xt.userData={buildingId:t.id,wallKey:at,isPhotoOverlay:!0},i.add(Xt);const ae=new ue;if(ae.userData={buildingId:t.id,wallKey:at,isFacadeDetail:!0,isMainDetail:tt},!tt&&K>=3.6&&!(kt===h&&Me===4||kt===d&&(Me===1||Me===3)||kt===c&&Me===2)){const le=(e(ye[0],ye[1])+e(P[0],P[1]))*.5;pg(ae,ye,P,le,he,Math.min(kt.floors,3),n)}i.add(ae);const fe={wallKey:at,label:tt?`Fachada principal (Oeste) · ${K.toFixed(1).replace(".",",")} m`:Hn(G,dt,K),mesh:Bt,overlayMesh:Xt,decGroup:ae,width:K,height:he-(It-.15),midX:At,midZ:Dt,midGroundY:It,nx:G,nz:dt,hasPhoto:!1,photoDataUrl:null};r.set(at,fe),tt&&(a=fe)}}const L=a.decGroup,{placeOnFacade:F,groundAtS:O}=gn(m,p,T,w,e),k=b-.3,B=S-.35,N=13,z=(B-k)/N;for(let kt=0;kt<N;kt++){const de=kt%2===0?.44:.28,_e=k+(kt+.5)*z,Ct=F(.018,_e,.035);I(Ct,de,z*.86,.08,n.c14CutStone,0,0,0,!0),L.add(Ct)}const Z=B-k,X=F(.015,(k+B)*.5,.12),H=new W(new oe(.044,.044,Z,8),n.iron);X.add(H),L.add(X);const Y=F(.03,S-3.55,.05);I(Y,.05,.24,.05,n.iron,0,-.04,.04),I(Y,.04,.04,.56,n.iron,-.08,.06,.28);const ft=new W(new tn(.18,.14,4),n.iron);ft.rotation.y=Math.PI/4,ft.position.set(-.08,0,.52),Y.add(ft);const V=new Rt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),ot=new W(new ce(.16,.2,.16),V);ot.position.set(-.08,-.14,.52),Y.add(ot);const Q=new Ei(16758880,0,18,1.7);Q.position.set(-.08,-.18,.65),Y.add(Q),L.add(Y),l={glassMat:V,light:Q};for(let kt=0;kt<18;kt++){const de=.04+kt/17*.92,_e=F(de,S-.28,.18);I(_e,.17,.18,.44,n.c14CutStone,0,.06,.02,!0),I(_e,.16,.14,.28,n.c14CutStone,0,-.08,-.05,!0),L.add(_e)}const rt=S-4.7,vt=S-1.85,Et=O(.19),wt=F(.19,Et+1.15,.03);I(wt,.22,.62,.08,n.c14CutStone,0,0,.01),I(wt,.12,.5,.09,n.belfryDark,0,0,.02),L.add(wt);const Ft=F(.14,rt,.02);I(Ft,1.06,.22,.16,n.c14CutStone,0,.88,.05,!0),I(Ft,1.04,.12,.2,n.c14CutStone,0,-.84,.07,!0),I(Ft,.88,1.58,.06,n.c14WarmSlats,0,0,.03),L.add(Ft);const ct=O(.4),J=F(.4,ct,.03);I(J,1.52,2.24,.08,n.belfryDark,0,1.02,.02),I(J,.32,1.52,.26,n.c14CutStone,-.9,.72,.08,!0),I(J,.32,1.52,.26,n.c14CutStone,.9,.72,.08,!0),I(J,.42,.15,.32,n.c14CutStone,-.9,1.5,.09,!0),I(J,.42,.15,.32,n.c14CutStone,.9,1.5,.09,!0);const C=new Xe;C.absarc(0,0,1.06,0,Math.PI,!1),C.lineTo(-.74,0),C.absarc(0,0,.74,Math.PI,0,!0),C.closePath();const ut=new fn(C,{depth:.26,bevelEnabled:!1,curveSegments:20}),nt=new W(ut,n.c14CutStone);nt.position.set(0,1.52,-.05),nt.castShadow=!0,nt.receiveShadow=!0,J.add(nt),I(J,2.26,.18,.3,n.c14CutStone,0,2.66,.1,!0);for(const kt of[-.9,.9]){I(J,.32,.16,.28,n.c14CutStone,kt,2.82,.09,!0);const de=new W(new tn(.18,.62,4),n.c14CutStone);de.rotation.y=Math.PI/4,de.position.set(kt,3.2,.09),de.castShadow=!0,J.add(de);const _e=new W(new Je(.055,7,7),n.c14CutStone);_e.position.set(kt,3.53,.09),J.add(_e)}I(J,.34,.34,.14,n.c14CutStone,0,2.98,.08,!0),L.add(J);const ht=F(.4,rt,.02);I(ht,1.4,.22,.16,n.c14CutStone,0,.92,.05,!0),I(ht,1.4,.14,.22,n.c14CutStone,0,-.88,.07,!0),I(ht,1.22,1.66,.05,n.c01WarmWood,0,0,.025),I(ht,.48,.96,.04,n.darkGlass,-.28,-.26,.042),I(ht,.48,.96,.04,n.darkGlass,.28,-.26,.042),I(ht,.06,1.04,.06,n.c01WarmWood,0,-.26,.05),I(ht,1.2,.56,.065,n.c14SageBlind,0,.5,.06),I(ht,1.22,.032,.032,n.iron,0,-.58,.11),L.add(ht);const gt=F(.4,vt,.02),Ot=1.26,Tt=1.2,D=.24;I(gt,Ot,D,.14,n.c14CutStone,0,Tt*.5-D*.5,.05,!0),I(gt,Ot,D,.16,n.c14CutStone,0,-Tt*.5+D*.5,.06,!0),I(gt,D,Tt-D*2,.14,n.c14CutStone,-Ot*.5+D*.5,0,.05,!0),I(gt,D,Tt-D*2,.14,n.c14CutStone,Ot*.5-D*.5,0,.05,!0),I(gt,.78,.72,.04,n.darkGlass,0,0,.03),I(gt,.05,.72,.055,n.c01WarmWood,0,0,.048),I(gt,.78,.05,.055,n.c01WarmWood,0,0,.048),I(gt,.58,.16,.09,n.c14CutStone,0,-.92,.04),L.add(gt);const A=4,j=.5,pt=.98,Mt=(pt-j)/A*_;for(let kt=0;kt<A;kt++){const de=j+(kt+.5)/A*(pt-j),_e=O(de),Ct=F(de,_e,.25);I(Ct,Mt+.06,.62,.46,v,0,.16,0,!0),I(Ct,Mt+.08,.1,.52,n.c14CutStone,0,.5,.02,!0),L.add(Ct)}const mt=F(.77,rt,.02);I(mt,1.14,.22,.16,n.c14CutStone,0,.88,.05,!0),I(mt,1.12,.12,.2,n.c14CutStone,0,-.84,.07,!0),I(mt,.96,1.58,.06,n.c14WarmSlats,0,0,.03),I(mt,.98,.032,.032,n.iron,0,-.58,.11),L.add(mt);const Ht=F(.77,vt-.05,.02),Pt=1.52,Nt=2.18;I(Ht,.16,Nt-.25,.14,n.c14CutStone,-Pt*.5-.04,-.1,.05,!0),I(Ht,.16,Nt-.25,.14,n.c14CutStone,Pt*.5+.04,-.1,.05,!0);const Kt=new Xe;Kt.moveTo(-.88,0),Kt.quadraticCurveTo(0,.34,Pt*.5+.12,0),Kt.lineTo(Pt*.5+.12,.22),Kt.quadraticCurveTo(0,.56,-.88,.22),Kt.closePath();const yt=new W(new fn(Kt,{depth:.16,bevelEnabled:!1}),n.c14CutStone);yt.position.set(0,Nt*.5-.24,-.02),yt.castShadow=!0,Ht.add(yt),I(Ht,Pt-.08,Nt-.12,.06,n.c14WarmSlats,0,-.06,.03),I(Ht,Pt+.24,.12,.24,n.c14CutStone,0,-Nt*.5,.09,!0);const zt=1.02,Zt=-Nt*.5+.06;I(Ht,Pt+.04,.04,.04,n.iron,0,Zt+zt,.12),I(Ht,Pt+.04,.035,.035,n.iron,0,Zt+.08,.12);for(let kt=0;kt<11;kt++){const de=(kt/10-.5)*(Pt-.08);I(Ht,.024,zt,.024,n.iron,de,Zt+zt*.5,.12)}L.add(Ht);const ee=(m[0]-p[0])/_,Ut=(m[1]-p[1])/_,it=-T,bt=-w,_t=[...f].flatMap(kt=>kt.exterior);let U=1/0,st=-1/0,$=1/0,et=-1/0;for(const[kt,de]of _t){const _e=kt*ee+de*Ut,Ct=kt*it+de*bt;_e<U&&(U=_e),_e>st&&(st=_e),Ct<$&&($=Ct),Ct>et&&(et=Ct)}const lt={cx:(U+st)*.5*ee+($+et)*.5*it,cz:(U+st)*.5*Ut+($+et)*.5*bt,ux:ee,uz:Ut,vx:it,vz:bt,lenU:st-U,lenV:et-$};ns(i,lt,S,.44,E,v,n,-1,!1);const xt=lt.lenV*.5+.48,St=lt.lenU*.5+.48,qt=Math.min(3.5,Math.max(1.5,lt.lenV*.5*.44)),Yt=(kt,de,_e)=>[lt.cx+kt*ee+de*it,_e,lt.cz+kt*Ut+de*bt],Gt=Yt(0,-xt+.02,S-.14),ie=new W(new oe(.06,.06,St*2,8),n.iron);ie.rotation.z=Math.PI/2,ie.rotation.y=Math.atan2(-Ut,ee),ie.position.set(Gt[0],Gt[1],Gt[2]),i.add(ie);const ge=-lt.lenU*.29,ne=-lt.lenV*.24,re=Yt(ge,ne,S+qt*.46);mg(i,re[0],re[1],re[2],n.c14CutStone,n.belfryDark);const Jt=lt.lenU*.17,se=-lt.lenV*.22,pe=Yt(Jt,se,S+qt*.5),Se=new ue;Se.position.set(pe[0],pe[1],pe[2]);const Ee=new W(new oe(.1,.1,2.85,10),n.c14SteelFlue);Ee.position.y=1.1,Ee.castShadow=!0,Se.add(Ee);const Re=new W(new tn(.22,.16,10),n.c14SteelFlue);Re.position.y=2.66,Se.add(Re),i.add(Se);for(const kt of t.parts){if(f.has(kt))continue;const de=kt.exterior.map(([jt,Qt])=>e(jt,Qt)),_e=Math.max(...de),Ct=Math.min(S-.55,_e+.35+Math.max(1,kt.floors)*2.65);Rs(i,kt.exterior,Ct,E,3.4)}return{walls:r,mainFacade:a,buildingMaxY:u,lanternRef:l,customStyleLabel:"Arquitectura real modelada en 3D (portada de piedra y espantabrujas)"}}function xg(i,t,e,n,s,o,r){const[a,l]=t,[u,h]=e,d=u-a,c=h-l,f=Math.hypot(d,c);if(f<3.6||o<1)return;const g=c/f,x=-d/f,m=Math.atan2(g,x),p=Math.max(1,Math.min(3,Math.floor((f-1.6)/4.2)));for(let y=1;y<Math.min(o,2);y++){const M=n+y*2.85+.55;if(!(M+.9>s))for(let _=0;_<p;_++){const T=(_+1)/(p+1),w=new ue;w.position.set(a+d*T+g*.03,M,l+c*T+x*.03),w.rotation.y=m,I(w,1,1.32,.08,r.lintelStone,0,0,.03),I(w,.76,1.06,.05,r.darkTimber,0,0,.055),I(w,.6,.88,.04,r.darkGlass,0,0,.072),i.add(w)}}}function _g(i,t,e,n,s,o){const[r,a]=t,[l,u]=e,h=l-r,d=u-a,c=Math.hypot(h,d);if(c<4.5)return;const f=d/c,g=-h/c,x=Math.atan2(f,g),m=c>11?3:2;for(const p of[n+2.1,n+4.85])if(!(p+1.1>s))for(let y=0;y<m;y++){const M=(y+1)/(m+1),_=new ue;_.position.set(r+h*M+f*.03,p,a+d*M+g*.03),_.rotation.y=x,I(_,.94,1.5,.06,o.c15LightWood,0,0,.03),I(_,.76,1.32,.05,o.darkGlass,0,0,.048),I(_,.04,1.32,.06,o.c15LightWood,0,0,.06),I(_,1.08,.12,.22,o.c15SalmonPlinthMat,0,-.8,.08,!0),i.add(_)}}function co(i,t,e,n,s,o){const r=new ue;r.position.set(t,e,n);const a=new W(new oe(.19*s,.13*s,.28*s,8),o.c15PotClay);a.position.y=.14*s,a.castShadow=!0,r.add(a);const l=[[0,.42,0,.26],[-.14,.36,.1,.19],[.15,.38,-.06,.2],[.02,.54,.06,.17]];for(const[u,h,d,c]of l){const f=new W(new ii(c*s,0),o.c15Foliage);f.position.set(u*s,h*s,d*s),f.castShadow=!0,r.add(f)}i.add(r)}function $c(i,t,e,n){const s=new ue;I(s,.05,.28,.05,n.iron,0,-.04,.03),I(s,.04,.04,e,n.iron,t*.08,.06,e*.5);const o=new W(new ce(.03,.26,.03),n.iron);o.position.set(t*.05,-.03,e*.38),o.rotation.x=.72,s.add(o);const r=t*.08,a=e-.04,l=new W(new tn(.18,.15,4),n.iron);l.rotation.y=Math.PI/4,l.position.set(r,0,a),s.add(l);const u=new Rt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),h=new W(new ce(.17,.23,.17),u);h.position.set(r,-.16,a),s.add(h);const d=new Ei(16758880,0,18,1.7);return d.position.set(r,-.2,a+.16),s.add(d),i.add(s),{glassMat:u,light:d}}function vg(i,t,e,n,s,o){const a=t.lenU*.5+.68,l=t.lenV*.5+.68,u=Math.max(.8,a-l),h=(k,B,N)=>[t.cx+k*t.ux+B*t.vx,N,t.cz+k*t.uz+B*t.vz],d=h(-u,0,e+n),c=h(+u,0,e+n),f=h(-a,-l,e-.16),g=h(+a,-l,e-.16),x=h(-a,+l,e-.16),m=h(+a,+l,e-.16),p=Math.hypot(l,n+.16),y=a*2/3.2,M=u*2/3.2,_=l*2/3.2,T=p/2.6,w=(y-M)*.5,b=new ze,R=new Float32Array([...f,...g,...c,...f,...c,...d,...m,...x,...d,...m,...d,...c,...x,...f,...d,...g,...m,...c]),S=new Float32Array([0,0,y,0,w+M,T,0,0,w+M,T,w,T,0,0,y,0,w+M,T,0,0,w+M,T,w,T,0,0,_,0,_*.5,T,0,0,_,0,_*.5,T]);b.setAttribute("position",new De(R,3)),b.setAttribute("uv",new De(S,2)),b.computeVertexNormals();const v=s.clone();v.side=Ye;const E=new W(b,v);E.castShadow=!0,E.receiveShadow=!0,i.add(E);const L=(k,B,N)=>{const z=new q(...k),Z=new q(...B),X=new q().subVectors(Z,z),H=X.length(),Y=new W(new oe(N,N,H+.08,6),o.iron);Y.position.copy(z).add(Z).multiplyScalar(.5),Y.quaternion.setFromUnitVectors(new q(0,1,0),X.normalize()),i.add(Y)};L(d,c,.11),L(d,f,.075),L(d,x,.075),L(c,g,.075),L(c,m,.075),L(f,g,.065),L(x,m,.065),L(f,x,.065),L(g,m,.065);const F=new ue;F.position.set(t.cx,0,t.cz),F.rotation.y=Math.atan2(-t.uz,t.ux),I(F,t.lenU+1.24,.14,t.lenV+1.24,o.c15EaveSoffit,0,e-.1,0,!1,!0);const O=(k,B,N,z)=>{for(let Z=0;Z<k;Z++){const H=((Z+.5)/k-.5)*(B-.5),Y=new ue;N==="u"?(Y.position.set(H,e-.24,z*(t.lenV*.5+.26)),I(Y,.13,.15,.62,o.c15CorbelWood,0,.04,z*.04,!0),I(Y,.12,.14,.38,o.c15CorbelWood,0,-.09,-z*.08,!0)):(Y.position.set(z*(t.lenU*.5+.26),e-.24,H),I(Y,.62,.15,.13,o.c15CorbelWood,z*.04,.04,0,!0),I(Y,.38,.14,.12,o.c15CorbelWood,-z*.08,-.09,0,!0)),F.add(Y)}};O(15,t.lenU,"u",-1),O(15,t.lenU,"u",1),O(10,t.lenV,"v",-1),O(10,t.lenV,"v",1);for(const k of[-u+.25,u-.25]){const B=new ue;B.position.set(k,e+n-.25,0),I(B,.72,1.75,.62,o.darkTimber,0,.65,0,!0),I(B,.78,.28,.68,o.belfryDark,0,1.38,0);const N=new W(new tn(.62,.36,4),o.iron);N.rotation.y=Math.PI/4,N.scale.set(1.15,1,.95),N.position.y=1.66,N.castShadow=!0,B.add(N),F.add(B)}i.add(F)}function Hi(i,t,e,n,s,o=!0){I(i,t,e,.04,s.c15LightWood,0,0,.025);const r=t-.14,a=e-.14;if(I(i,r,a,.032,s.darkGlass,0,0,.042),I(i,.04,a,.04,s.c15LightWood,0,0,.056),I(i,r,.035,.04,s.c15LightWood,0,-.05,.056),n>0){const l=a*n;I(i,r+.02,l,.045,s.c15RolledBlind,0,a*.5-l*.5,.062)}o&&I(i,t+.12,.1,.16,s.c15SalmonPlinthMat,0,-e*.5-.04,.06,!0)}function Mg(i,t,e,n,s,o){const r=new Map;let a=null;const l=[];let u=-1/0;const h=t.parts.find(Ct=>Ct.id.endsWith("_part1"))||t.parts[0];t.parts.find(Ct=>Ct.id.endsWith("_part2"));const d=t.parts.find(Ct=>Ct.id.endsWith("_part3")),c=t.parts.find(Ct=>Ct.id.endsWith("_part4")),f=t.parts.find(Ct=>Ct.id.endsWith("_part5")),g=t.parts.find(Ct=>Ct.id.endsWith("_part6")),x=new Rt({map:n.c15SalmonPlinth.map,bumpMap:n.c15SalmonPlinth.bumpMap,bumpScale:.1,roughness:.9,metalness:.01}),m={...n,c15SalmonPlinthMat:x},p=new Rt({map:n.c15IvoryStucco.map,bumpMap:n.c15IvoryStucco.bumpMap,bumpScale:.04,roughness:.88,metalness:.01}),y=Yn(n.c14DarkRoof,1,1),M=n.stones[1],_=new Rt({map:M.map,bumpMap:M.bumpMap,bumpScale:.09,roughness:.92,metalness:.02}),T=Yn(n.roofs[0],1,1);let w=-1,b=-1,R=-1,S=-1;for(let Ct=0;Ct<h.exterior.length;Ct++){const jt=h.exterior[Ct],Qt=h.exterior[(Ct+1)%h.exterior.length],he=Qt[0]-jt[0],Me=Qt[1]-jt[1],ye=Math.hypot(he,Me),P=Me/(ye||1),K=-he/(ye||1);P>.7&&ye>b&&(b=ye,w=Ct),K<-.7&&ye>S&&(S=ye,R=Ct)}const v=h.exterior[w],E=h.exterior[(w+1)%h.exterior.length],L=(E[1]-v[1])/b,F=-(E[0]-v[0])/b,O=h.exterior[R],k=h.exterior[(R+1)%h.exterior.length],B=(k[1]-O[1])/S,N=-(k[0]-O[0])/S,z=e(E[0],E[1]),Z=e(v[0],v[1]),X=Math.max(z,Z)+.36,H=X+6.35,Y=X+3.16,V=Math.min(...h.exterior.map(([Ct,jt])=>e(Ct,jt)))-3.6;{const Ct=h.exterior;u=Math.max(u,H),kn(o,t.id,{exterior:Ct,holes:[]});for(let jt=0;jt<Ct.length;jt++){const Qt=Ct[jt],he=Ct[(jt+1)%Ct.length],Me=Math.hypot(he[0]-Qt[0],he[1]-Qt[1]);if(Me<.05)continue;const ye=jt===w,P=jt===R,K=`${h.id}_e${jt}`,tt=(he[1]-Qt[1])/Me,at=-(he[0]-Qt[0])/Me,G=(Qt[0]+he[0])*.5,dt=(Qt[1]+he[1])*.5,At=e(G,dt),Dt=Ke(Qt,he,V,H,3.6,!1),It=new W(Dt,p);It.castShadow=!0,It.receiveShadow=!0,It.userData={buildingId:t.id,wallKey:K,isMainFacade:ye},i.add(It),s.push(It);const Wt=Ke(Qt,he,At-.15,H,3.6,!0),Bt=new W(Wt,new Rt({visible:!1}));Bt.position.set(tt*.04,0,at*.04),Bt.visible=!1,Bt.userData={buildingId:t.id,wallKey:K,isPhotoOverlay:!0},i.add(Bt);const Lt=new ue;if(Lt.userData={buildingId:t.id,wallKey:K,isFacadeDetail:!0,isMainDetail:ye},!ye&&!P&&Me>=4.5){const ae=gn(Qt,he,tt,at,e),fe=15.22,ve=Math.min(e(Qt[0],Qt[1]),e(he[0],he[1]))-.5,le=ae.placeOnFacade(.5,(fe+ve)*.5,.055);I(le,Me+.08,fe-ve,.09,x,0,0,0),Lt.add(le);const te=(e(Qt[0],Qt[1])+e(he[0],he[1]))*.5;_g(Lt,Qt,he,te,H,m)}i.add(Lt);const Xt={wallKey:K,label:ye?`Fachada principal (Este) · ${Me.toFixed(1).replace(".",",")} m`:P?`Cara Norte · ${Me.toFixed(1).replace(".",",")} m`:Hn(tt,at,Me),mesh:It,overlayMesh:Bt,decGroup:Lt,width:Me,height:H-(At-.15),midX:G,midZ:dt,midGroundY:At,nx:tt,nz:at,hasPhoto:!1,photoDataUrl:null};r.set(K,Xt),ye&&(a=Xt)}}const ot=(k[0]-O[0])/S,Q=(k[1]-O[1])/S,rt=-B,vt=-N;let Et=1/0,wt=-1/0,Ft=1/0,ct=-1/0;for(const[Ct,jt]of h.exterior){const Qt=Ct*ot+jt*Q,he=Ct*rt+jt*vt;Qt<Et&&(Et=Qt),Qt>wt&&(wt=Qt),he<Ft&&(Ft=he),he>ct&&(ct=he)}const J={cx:(Et+wt)*.5*ot+(Ft+ct)*.5*rt,cz:(Et+wt)*.5*Q+(Ft+ct)*.5*vt,ux:ot,uz:Q,vx:rt,vz:vt,lenU:wt-Et,lenV:ct-Ft};vg(i,J,H,3.25,y,m);const C=a.decGroup,ut=gn(v,E,L,F,e),nt=b*.96,ht=1.9,gt=2.4,Ot=ut.placeOnFacade(.48,X-gt*.5,ht*.5);I(Ot,nt,gt,ht,n.c15PorchConcrete,0,0,0,!0,!0),I(Ot,nt+.08,.1,ht+.08,n.lintelStone,0,gt*.5-.04,0,!0,!0),C.add(Ot);const Tt=ut.placeOnFacade(.23,X,ht);for(let Ct=0;Ct<3;Ct++){const jt=-(Ct+1)*.17+.08,Qt=.22+Ct*.32;I(Tt,2.05,.24,.36,n.c15PorchConcrete,0,jt,Qt,!0,!0)}C.add(Tt);const D=ut.placeOnFacade(.925,X-.25,ht*.65);I(D,.98,.72,.98,_,0,0,0,!0,!0),co(D,0,.3,0,1.35,m),C.add(D);for(const[Ct,jt,Qt]of[[.13,ht-.25,1],[.33,ht-.25,1.08],[.83,ht-.3,1.15]]){const he=ut.placeOnFacade(Ct,X,jt);co(he,0,0,0,Qt,m),C.add(he)}const A=ut.placeOnFacade(.59,X,.42);I(A,1.32,.06,.42,n.c15LightWood,0,.46,0,!0),I(A,1.32,.42,.05,n.c15LightWood,0,.74,-.18,!0);for(const Ct of[-.56,.56])I(A,.06,.48,.4,n.iron,Ct,.24,0,!0),I(A,.05,.38,.05,n.iron,Ct,.62,-.17);C.add(A);const j=Y-.22-X,pt=.94,Mt=j-pt-.22;for(const Ct of[.06,.4]){const jt=ut.placeOnFacade(Ct,X,1.56);I(jt,.44,pt,.44,x,0,pt*.5,0,!0,!0),I(jt,.5,.08,.5,x,0,pt-.04,0,!0),I(jt,.38,.08,.38,n.c15ColumnWhite,0,pt+.04,0,!0);const Qt=new W(new oe(.145,.165,Mt,16),n.c15ColumnWhite);Qt.position.y=pt+.08+Mt*.5,Qt.castShadow=!0,Qt.receiveShadow=!0,jt.add(Qt),I(jt,.36,.08,.36,n.c15ColumnWhite,0,pt+.08+Mt+.04,0,!0),I(jt,.42,.09,.42,n.c15ColumnWhite,0,pt+.08+Mt+.11,0,!0),C.add(jt)}const mt=b*.94,Ht=1.72,Pt=ut.placeOnFacade(.48,Y-.12,Ht*.5);I(Pt,mt,.24,Ht,x,0,0,0,!0,!0),I(Pt,mt-.08,.05,Ht-.08,n.c15ColumnWhite,0,-.13,0);const Nt=.98,Kt=.12+Nt,yt=.2,zt=Ht*.5-.06;I(Pt,mt-.04,.042,.042,n.iron,0,Kt,zt),I(Pt,mt-.04,.032,.032,n.iron,0,yt,zt),I(Pt,mt-.04,.025,.025,n.iron,0,Kt-.14,zt);const Zt=42;for(let Ct=0;Ct<Zt;Ct++){const jt=(Ct/(Zt-1)-.5)*(mt-.12);I(Pt,.022,Nt,.022,n.iron,jt,.12+Nt*.5,zt)}for(const Ct of[-(mt*.5-.04),mt*.5-.04]){I(Pt,.04,.042,Ht-.08,n.iron,Ct,Kt,0),I(Pt,.032,.032,Ht-.08,n.iron,Ct,yt,0);for(let jt=0;jt<7;jt++){const Qt=(jt/6-.5)*(Ht-.14);I(Pt,.022,Nt,.022,n.iron,Ct,.12+Nt*.5,Qt)}}C.add(Pt);const ee=ut.placeOnFacade(.18,X+1.58,.02);Hi(ee,.94,1.66,0,m,!0),co(ee,-.22,-.82,.16,.52,m),C.add(ee);const Ut=1.22,it=1.82,bt=ut.placeOnFacade(.46,X,.02),_t=new Xe;_t.moveTo(-Ut*.5,0),_t.lineTo(-Ut*.5,it),_t.absarc(0,it,Ut*.5,Math.PI,0,!0),_t.lineTo(Ut*.5,0),_t.closePath();const U=new W(new fn(_t,{depth:.06,bevelEnabled:!1,curveSegments:16}),n.c15PaleDoor);U.position.z=.01,bt.add(U);const st=new Xe;st.moveTo(-Ut*.44,it+.04),st.absarc(0,it+.04,Ut*.44,Math.PI,0,!0),st.closePath();const $=new W(new Cn(st,14),n.darkGlass);$.position.z=.075,bt.add($),I(bt,Ut+.3,.09,.24,n.lintelStone,0,.04,.1,!0),C.add(bt);const et=ut.placeOnFacade(.56,X+1.48,.04);I(et,.24,.32,.12,n.iron,0,0,.05,!0),I(et,.28,.18,.03,n.c15NumberPlaque,0,.42,.01),C.add(et);const lt=ut.placeOnFacade(.72,X+1.58,.02);Hi(lt,1.04,1.72,0,m,!0),co(lt,.2,-.84,.16,.54,m),C.add(lt);const xt=ut.placeOnFacade(.91,X+2.22,.04);I(xt,.68,.34,.04,n.c15NamePlaque,0,0,.015),C.add(xt);const St=[{s:.19,w:1.06,h:2.16,blind:.58},{s:.45,w:1.1,h:2.16,blind:.45},{s:.75,w:1.28,h:2.22,blind:.72}];for(const Ct of St){const jt=ut.placeOnFacade(Ct.s,Y+Ct.h*.5,.02);Hi(jt,Ct.w,Ct.h,Ct.blind,m,!1),C.add(jt)}const Yt=r.get(`${h.id}_e4`).decGroup,Gt=gn(O,k,B,N,e),ie=14.08,ge=15.22,ne=Math.min(e(O[0],O[1]),e(k[0],k[1]))-.6,re=Gt.placeOnFacade(.5,(ie+ne)*.5,.065);I(re,S+.12,ie-ne,.13,_,0,0,0,!1,!0),Yt.add(re);const Jt=Gt.placeOnFacade(.5,(ge+ie)*.5,.035);I(Jt,S+.08,ge-ie,.07,x,0,0,0,!1,!0),I(Jt,S+.1,.06,.095,x,0,(ge-ie)*.5+.02,.01),Yt.add(Jt);for(const Ct of[.25,.75]){const jt=Gt.placeOnFacade(Ct,16.35,.02);Hi(jt,.84,1.66,0,m,!1),Yt.add(jt);const Qt=Gt.placeOnFacade(Ct,18.72,.02);Hi(Qt,1.04,2.02,.35,m,!1),I(Qt,1.26,.15,.36,x,0,-1.06,.18,!0);const he=.96,Me=-.98,ye=.32;I(Qt,1.2,.038,.038,n.iron,0,Me+he,ye),I(Qt,1.2,.03,.03,n.iron,0,Me+.08,ye);for(let P=0;P<9;P++){const K=(P/8-.5)*1.1;if(I(Qt,.022,he,.022,n.iron,K,Me+he*.5,ye),P%2===1&&P<8){const tt=new W(new es(.065,.011,6,10),n.iron);tt.position.set(K,Me+he*.5,ye),Qt.add(tt)}}for(const P of[-.58,.58])I(Qt,.03,.036,.32,n.iron,P,Me+he,.16),I(Qt,.028,.028,.32,n.iron,P,Me+.08,.16);Yt.add(Qt)}const se=Gt.placeOnFacade(.5,17.55,.02),pe=.66,Se=.88,Ee=new Xe;Ee.moveTo(-pe*.5,-Se*.5),Ee.lineTo(-pe*.5,Se*.5),Ee.absarc(0,Se*.5,pe*.5,Math.PI,0,!0),Ee.lineTo(pe*.5,-Se*.5),Ee.closePath();const Re=new W(new fn(Ee,{depth:.06,bevelEnabled:!1,curveSegments:14}),n.darkGlass);Re.position.z=.02,se.add(Re),I(se,.86,.24,.3,x,0,-Se*.5-.14,.14,!0),I(se,.92,.06,.34,x,0,-Se*.5-.04,.15,!0),Yt.add(se);const kt=Gt.placeOnFacade(.5,19.65,.02);Hi(kt,.66,.86,.25,m,!1),I(kt,.84,.22,.28,x,0,-.54,.13,!0),I(kt,.9,.06,.32,x,0,-.44,.14,!0),Yt.add(kt);const de=Gt.placeOnFacade(.025,H-2.3,.04);l.push($c(de,-1,.62,m)),Yt.add(de);const _e=Gt.placeOnFacade(.97,H-2.5,.04);l.push($c(_e,1,.58,m)),Yt.add(_e);for(const Ct of[d,c,f,g].filter(Boolean)){const jt=Ct.exterior;if(!jt||jt.length<3)continue;const Qt=jt.map(([K,tt])=>e(K,tt)),he=Math.min(...Qt),Me=Math.max(...Qt),ye=he-3.6,P=Me+.4+Math.max(1,Ct.floors)*2.8;P>u&&(u=P),kn(o,t.id,Ct);for(let K=0;K<jt.length;K++){const tt=jt[K],at=jt[(K+1)%jt.length],G=Math.hypot(at[0]-tt[0],at[1]-tt[1]);if(G<.05)continue;const dt=`${Ct.id}_e${K}`,At=(at[1]-tt[1])/G,Dt=-(at[0]-tt[0])/G,It=(tt[0]+at[0])*.5,Wt=(tt[1]+at[1])*.5,Bt=e(It,Wt),Lt=Ke(tt,at,ye,P,3.5,!1),Xt=new W(Lt,_);Xt.castShadow=!0,Xt.receiveShadow=!0,Xt.userData={buildingId:t.id,wallKey:dt,isMainFacade:!1},i.add(Xt),s.push(Xt);const ae=Ke(tt,at,Bt-.15,P,3.5,!0),fe=new W(ae,new Rt({visible:!1}));fe.position.set(At*.035,0,Dt*.035),fe.visible=!1,fe.userData={buildingId:t.id,wallKey:dt,isPhotoOverlay:!0},i.add(fe);const ve=new ue;if(ve.userData={buildingId:t.id,wallKey:dt,isFacadeDetail:!0,isMainDetail:!1},Ct===c&&G>=3.8){const le=(e(tt[0],tt[1])+e(at[0],at[1]))*.5;xg(ve,tt,at,le,P,Ct.floors,m)}if(Ct===g&&K===2){const le=gn(tt,at,At,Dt,e),te=le.groundAtS(.5),Ie=le.placeOnFacade(.5,te,.03);I(Ie,2.55,.24,.16,n.darkTimber,0,2.85,.05,!0),I(Ie,2.25,2.85,.09,n.belfryDark,0,1.35,.03),ve.add(Ie)}i.add(ve),r.set(dt,{wallKey:dt,label:Hn(At,Dt,G),mesh:Xt,overlayMesh:fe,decGroup:ve,width:G,height:P-(Bt-.15),midX:It,midZ:Wt,midGroundY:Bt,nx:At,nz:Dt,hasPhoto:!1,photoDataUrl:null})}if(Ct===c||Ct===g){const K=Ct===c?[jt[3],jt[4]]:[jt[1],jt[2]],tt=K[1][0]-K[0][0],at=K[1][1]-K[0][1],G=Math.hypot(tt,at)||1,dt=tt/G,At=at/G,Dt=-At,It=dt;let Wt=1/0,Bt=-1/0,Lt=1/0,Xt=-1/0;for(const[fe,ve]of jt){const le=fe*dt+ve*At,te=fe*Dt+ve*It;le<Wt&&(Wt=le),le>Bt&&(Bt=le),te<Lt&&(Lt=te),te>Xt&&(Xt=te)}const ae={cx:(Wt+Bt)*.5*dt+(Lt+Xt)*.5*Dt,cz:(Wt+Bt)*.5*At+(Lt+Xt)*.5*It,ux:dt,uz:At,vx:Dt,vz:It,lenU:Bt-Wt,lenV:Xt-Lt};ns(i,ae,P,.44,T,_,n,-1,!1)}else Rs(i,jt,P,T,3.2)}return{walls:r,mainFacade:a,buildingMaxY:Math.max(u,H+3.4),lanternRefs:l,customFocus:{x:-36.5,z:11.5,lookX:-50.5,lookZ:22,pitch:.14},customStyleLabel:"Arquitectura real modelada en 3D (Casa Tomás: porche con columnas, balcón corrido y cubierta a 4 aguas)"}}const Vl={"C-01":ig,"C-02":lg,"C-12":fg,"C-14":gg,"C-15":Mg};function yg(i){return!!(i&&Vl[i.id])}function Sg(i,t,e,n,s,o){return Vl[t.id](i,t,e,n,s,o)}function wg(i){let t=0;for(let e=0;e<i.length;e++){const[n,s]=i[e],[o,r]=i[(e+1)%i.length];t+=n*r-o*s}return Math.abs(t)*.5}function Zc(i,t,e){let n=!1;for(let s=0,o=e.length-1;s<e.length;o=s++){const[r,a]=e[s],[l,u]=e[o];a>t!=u>t&&i<(l-r)*(t-a)/(u-a||1e-12)+r&&(n=!n)}return n}function Jc(i,t,e,n,s,o){const r=s-e,a=o-n,l=r*r+a*a;if(l<1e-9)return Math.hypot(i-e,t-n);const u=Math.max(0,Math.min(1,((i-e)*r+(t-n)*a)/l));return Math.hypot(i-(e+u*r),t-(n+u*a))}function bg(i){let t=-1,e=1,n=0;for(let g=0;g<i.length;g++){const[x,m]=i[g],[p,y]=i[(g+1)%i.length],M=p-x,_=y-m,T=Math.hypot(M,_);T>t&&(t=T,e=M/T,n=_/T)}const s=-n,o=e;let r=1/0,a=-1/0,l=1/0,u=-1/0;for(const[g,x]of i){const m=g*e+x*n,p=g*s+x*o;m<r&&(r=m),m>a&&(a=m),p<l&&(l=p),p>u&&(u=p)}const h=a-r,d=u-l,c=(r+a)*.5*e+(l+u)*.5*s,f=(r+a)*.5*n+(l+u)*.5*o;return d>h?{cx:c,cz:f,ux:s,uz:o,vx:-e,vz:-n,lenU:d,lenV:h,area:h*d}:{cx:c,cz:f,ux:e,uz:n,vx:s,vz:o,lenU:h,lenV:d,area:h*d}}function ur(i,t,e,n,s=3.5,o=!1){const[r,a]=i,[l,u]=t,h=Math.hypot(l-r,u-a),d=n-e,c=new ze,f=new Float32Array([r,e,a,r,n,a,l,n,u,r,e,a,l,n,u,l,e,u]),g=o?1:h/s,x=o?1:d/s,m=o?new Float32Array([1,0,1,1,0,1,1,0,0,1,0,0]):new Float32Array([0,0,0,x,g,x,0,0,g,x,g,0]);return c.setAttribute("position",new De(f,3)),c.setAttribute("uv",new De(m,2)),c.computeVertexNormals(),c}function Kc(i,t,e){let n="Norte";return Math.abs(i)>Math.abs(t)?n=i>0?"Este":"Oeste":n=t<0?"Norte":"Sur",`Cara ${n} · ${e.toFixed(1).replace(".",",")} m`}function Eg(i,t,e,n,s,o,r,a){const u=t.lenU*.5+.42,h=t.lenV*.5+.42,d=Math.min(3.4,Math.max(1.25,t.lenV*.5*n)),c=(ot,Q,rt)=>[t.cx+ot*t.ux+Q*t.vx,rt,t.cz+ot*t.uz+Q*t.vz],f=c(-u,0,e+d),g=c(+u,0,e+d),x=c(-u,-h,e-.16),m=c(+u,-h,e-.16),p=c(-u,+h,e-.16),y=c(+u,+h,e-.16),M=Math.hypot(h,d+.16),_=u*2/3.2,T=M/2.6,w=new ze,b=new Float32Array([...x,...m,...g,...x,...g,...f,...y,...p,...f,...y,...f,...g]),R=new Float32Array([0,0,_,0,_,T,0,0,_,T,0,T,0,0,_,0,_,T,0,0,_,T,0,T]);w.setAttribute("position",new De(b,3)),w.setAttribute("uv",new De(R,2)),w.computeVertexNormals();const S=new W(w,s);S.material.side=Ye,S.castShadow=!0,S.receiveShadow=!0,i.add(S);const v=new oe(.11,.11,u*2+.12,6);v.rotateZ(Math.PI/2);const E=new W(v,r.darkTimber);E.position.set(t.cx,e+d+.04,t.cz),E.rotation.y=Math.atan2(-t.uz,t.ux),i.add(E);const L=t.lenU*.5-.02,F=t.lenV*.5,O=c(-L,-F,e),k=c(-L,+F,e),B=c(-L,0,e+d),N=c(+L,+F,e),z=c(+L,-F,e),Z=c(+L,0,e+d),X=new ze,H=new Float32Array([...k,...O,...B,...z,...N,...Z]),Y=new Float32Array([0,0,F*2/3.5,0,F/3.5,d/3.5,0,0,F*2/3.5,0,F/3.5,d/3.5]);X.setAttribute("position",new De(H,3)),X.setAttribute("uv",new De(Y,2)),X.computeVertexNormals();const ft=o.clone();ft.side=Ye;const V=new W(X,ft);if(V.castShadow=!0,V.receiveShadow=!0,i.add(V),a){const ot=c(t.lenU*.22,t.lenV*.16,e+d*.65),Q=new ue;Q.position.set(ot[0],ot[1],ot[2]);const rt=new W(new oe(.42,.48,2.25,10),r.lintelStone);rt.position.y=.9,rt.castShadow=!0,Q.add(rt);const vt=new W(new tn(.62,.72,10),s);vt.position.y=2.3,vt.castShadow=!0,Q.add(vt);const Et=new W(new Je(.11,7,7),r.lintelStone);Et.position.y=2.7,Q.add(Et),i.add(Q)}}function Tg(i,t,e,n,s,o){const r=new Xe;t.forEach(([f,g],x)=>{x===0?r.moveTo(f,-g):r.lineTo(f,-g)}),r.closePath();for(const f of e){const g=new yo;f.forEach(([x,m],p)=>{p===0?g.moveTo(x,-m):g.lineTo(x,-m)}),g.closePath(),r.holes.push(g)}const a=new fn(r,{depth:.36,bevelEnabled:!0,bevelThickness:.14,bevelSize:.28,bevelSegments:2});a.rotateX(-Math.PI/2);const l=a.attributes.position,u=a.attributes.uv;for(let f=0;f<l.count;f++)u.setXY(f,l.getX(f)/3.4,l.getZ(f)/3.4);u.needsUpdate=!0;const h=new W(a,s);h.position.y=n-.04,h.castShadow=!0,h.receiveShadow=!0,i.add(h);const d=new fn(r,{depth:.16,bevelEnabled:!0,bevelThickness:.02,bevelSize:.18,bevelSegments:1});d.rotateX(-Math.PI/2);const c=new W(d,o.darkTimber);c.position.y=n-.14,i.add(c)}function Ag(i,t,e,n,s,o,r,a,l,u){const[h,d]=t,[c,f]=e,g=c-h,x=f-d,m=Math.hypot(g,x);if(m<3.4)return;const p=x/m,y=-g/m,M=Math.atan2(p,y),_=(b,R,S=.05)=>{const v=h+g*b+p*S,E=d+x*b+y*S,L=new ue;return L.position.set(v,R,E),L.rotation.y=M,L};if(r){const b=_(.5,n,.04),R=u?1.85:1.15,S=u?2.75:2.15,v=R+.44,E=new W(new ce(v,S+.18,.24),a.lintelStone);E.position.set(0,(S+.18)*.5-.15,.04),b.add(E);const L=new W(new oe(v*.5,v*.5,.24,14,1,!1,0,Math.PI),a.lintelStone);L.rotation.z=Math.PI/2,L.rotation.x=Math.PI/2,L.position.set(0,S-.02,.04),b.add(L);const F=new W(new ce(R,S-.05,.08),a.oakDoor);F.position.set(0,(S-.05)*.5-.15,.15),b.add(F);const O=new W(new oe(R*.5,R*.5,.08,12,1,!1,0,Math.PI),a.oakDoor);O.rotation.z=Math.PI/2,O.rotation.x=Math.PI/2,O.position.set(0,S-.16,.15),b.add(O),i.add(b)}if(u||o<1)return;const T=Math.max(1,Math.min(4,Math.floor((m-1.4)/3.4))),w=Math.min(o,4);for(let b=1;b<w;b++){const R=n+b*2.85+.55;if(!(R+.85>s))for(let S=0;S<T;S++){const v=(S+1)/(T+1),E=_(v,R,.04),L=.82,F=1.18,O=new W(new ce(L+.24,.12,.24),a.lintelStone);O.position.set(0,-F*.5-.04,.08),E.add(O);const k=new W(new ce(L+.28,.16,.2),a.lintelStone);k.position.set(0,F*.5+.06,.05),E.add(k);const B=new W(new ce(L,F,.06),a.darkGlass);B.position.set(0,0,.03),E.add(B);const N=new W(new ce(.05,F,.09),a.darkTimber);N.position.set(0,0,.05),E.add(N);const z=new W(new ce(L,.05,.09),a.darkTimber);z.position.set(0,.12,.05),E.add(z);const Z=.32,X=new W(new ce(Z,F-.04,.05),l);X.position.set(-L*.5-Z*.5-.02,0,.07),E.add(X);const H=new W(new ce(Z,F-.04,.05),l);if(H.position.set(L*.5+Z*.5+.02,0,.07),E.add(H),r&&b===1&&S===Math.floor(T/2)){const Y=new W(new ce(1.7,.1,.65),a.lintelStone);Y.position.set(0,-F*.5-.08,.32),E.add(Y);const ft=new W(new ce(1.7,.05,.05),a.iron);ft.position.set(0,-F*.5+.78,.6),E.add(ft);for(let Q=-3;Q<=3;Q++){const rt=new W(new ce(.035,.86,.035),a.iron);rt.position.set(Q*.25,-F*.5+.35,.6),E.add(rt)}const V=new W(new ce(.04,.05,.6),a.iron);V.position.set(-.83,-F*.5+.78,.32),E.add(V);const ot=V.clone();ot.position.x=.83,E.add(ot)}i.add(E)}}}function Cg(i,t,e,n){const r=t.cx-t.ux*(t.lenU*.42),a=t.cz-t.uz*(t.lenU*.42),l=new ue;l.position.set(r,e-2,a),l.rotation.y=Math.atan2(-t.uz,t.ux);const u=n.churchStone.map.clone(),h=n.churchStone.bumpMap.clone();u.repeat.set(1.3,4),h.repeat.set(1.3,4),u.needsUpdate=!0,h.needsUpdate=!0;const d=new Rt({map:u,bumpMap:h,bumpScale:.09,roughness:.9}),c=new W(new ce(4.3,13.8+2,4.3),d);c.position.y=(13.8+2)*.5,c.castShadow=!0,c.receiveShadow=!0,l.add(c);const f=new W(new ce(4.3+.32,.28,4.3+.32),n.lintelStone);f.position.y=13.8-1.15,l.add(f);const g=13.8+.25;for(let M=0;M<4;M++){const _=new ue;_.rotation.y=M*Math.PI/2;for(const T of[-.82,.82]){const w=new W(new ce(.92,1.55,.14),n.belfryDark);w.position.set(T,g,4.3*.5+.02),_.add(w);const b=new W(new oe(.46,.46,.14,10,1,!1,0,Math.PI),n.belfryDark);b.rotation.z=Math.PI/2,b.rotation.x=Math.PI/2,b.position.set(T,g+.77,4.3*.5+.02),_.add(b)}l.add(_)}const x=Yn(n.roofs[0],2,2),m=new W(new tn(4.3*.79,4.4,4),x);m.rotation.y=Math.PI/4,m.position.y=13.8+2+2.2-.12,m.castShadow=!0,l.add(m);const p=new W(new ce(.11,1.65,.11),n.iron);p.position.y=13.8+2+4.4+.45,l.add(p);const y=new W(new ce(.95,.11,.11),n.iron);y.position.y=13.8+2+4.4+.8,l.add(y),i.add(l)}function Rg(i,t,e,n){const s=new ue;s.name="village_buildings",i.add(s);const o=new Map,r=[],a=[],l=[];for(const u of t.buildings){const h=new ue;h.name=`building_${u.id}`,h.userData={buildingId:u.id};let d=null,c=new Map,f=-1/0,g=null,x=null;if(yg(u)){const T=Sg(h,u,e,n,r,a);c=T.walls,d=T.mainFacade,f=T.buildingMaxY,g=T.customStyleLabel,x=T.customFocus||null,T.lanternRef&&l.push(T.lanternRef),T.lanternRefs&&l.push(...T.lanternRefs)}else{const T=u.isChurch?n.churchStone:n.stones[u.stoneVariant%n.stones.length],w=n.roofs[u.roofVariant%n.roofs.length],b=n.shutterColors[u.stoneVariant%n.shutterColors.length],R=[...u.parts].sort((S,v)=>{if(u.isChurch)return v.area-S.area;const E=S.floors*100+S.area;return v.floors*100+v.area-E})[0];for(const S of u.parts){const v=S.exterior;if(!v||v.length<3)continue;const E=v.map(([X,H])=>e(X,H)),L=Math.min(...E),F=Math.max(...E),O=E.reduce((X,H)=>X+H,0)/E.length,k=L-3.6;let B,N=!0;if(u.isChurch)B=O+6.8;else if(S.floors===0)B=F+1.35,N=!1;else if(u.condition==="declined")B=O+Math.max(2.1,S.floors*2.05),N=!1;else{const X=u.use==="2_agriculture"||u.use==="3_industrial"?2.65:2.95;B=F+.4+S.floors*X}B>f&&(f=B),a.push({buildingId:u.id,exterior:v,holes:S.holes||[],minX:Math.min(...v.map(X=>X[0])),maxX:Math.max(...v.map(X=>X[0])),minZ:Math.min(...v.map(X=>X[1])),maxZ:Math.max(...v.map(X=>X[1]))});let z=-1;if(S===R&&S.floors>=1&&u.condition!=="declined"){if(u.entrance){let X=1/0;for(let H=0;H<v.length;H++){const Y=v[H],ft=v[(H+1)%v.length];if(Math.hypot(ft[0]-Y[0],ft[1]-Y[1])<2.2)continue;const ot=Jc(u.entrance[0],u.entrance[1],Y[0],Y[1],ft[0],ft[1]);ot<X&&(X=ot,z=H)}}if(z===-1){let X=-1;for(let H=0;H<v.length;H++){const Y=v[H],ft=v[(H+1)%v.length],V=Math.hypot(ft[0]-Y[0],ft[1]-Y[1]);V>X&&(X=V,z=H)}}}const Z=new Rt({map:T.map,bumpMap:T.bumpMap,bumpScale:.08,roughness:.92,metalness:.02});for(let X=0;X<v.length;X++){const H=v[X],Y=v[(X+1)%v.length],ft=Math.hypot(Y[0]-H[0],Y[1]-H[1]);if(ft<.05)continue;const V=X===z,ot=`${S.id}_e${X}`,Q=(Y[1]-H[1])/ft,rt=-(Y[0]-H[0])/ft,vt=(H[0]+Y[0])*.5,Et=(H[1]+Y[1])*.5,wt=e(vt,Et),Ft=ur(H,Y,k,B,3.5,!1),ct=new W(Ft,Z);ct.castShadow=!0,ct.receiveShadow=!0,ct.userData={buildingId:u.id,wallKey:ot,isMainFacade:V},h.add(ct),r.push(ct);const J=ur(H,Y,wt-.15,B,3.5,!0),C=new W(J,new Rt({visible:!1}));C.position.set(Q*.035,0,rt*.035),C.visible=!1,C.userData={buildingId:u.id,wallKey:ot,isPhotoOverlay:!0},h.add(C);const ut=new ue;if(ut.userData={buildingId:u.id,wallKey:ot,isFacadeDetail:!0,isMainDetail:V},S.floors>=1&&u.condition!=="declined"&&ft>=3.4){const ht=(e(H[0],H[1])+e(Y[0],Y[1]))*.5;Ag(ut,H,Y,ht,B,S.floors,V,n,b,u.isChurch)}h.add(ut);const nt={wallKey:ot,label:V?`Fachada principal · ${Kc(Q,rt,ft)}`:Kc(Q,rt,ft),mesh:ct,overlayMesh:C,decGroup:ut,width:ft,height:B-(wt-.15),midX:vt,midZ:Et,midGroundY:wt,nx:Q,nz:rt,hasPhoto:!1,photoDataUrl:null};c.set(ot,nt),V&&(d=nt)}for(const X of S.holes||[])for(let H=0;H<X.length;H++){const Y=X[H],ft=X[(H+1)%X.length];if(Math.hypot(ft[0]-Y[0],ft[1]-Y[1])<.05)continue;const V=ur(Y,ft,k,B,3.5,!1),ot=new W(V,Z);ot.castShadow=!0,ot.receiveShadow=!0,ot.userData={buildingId:u.id},h.add(ot),r.push(ot)}if(N){const X=bg(v),H=wg(v),Y=X.area>0?H/X.area:0,ft=Yn(w,1,1);if((!S.holes||S.holes.length===0)&&Y>.72){const V=u.isChurch?.62:.44,ot=!u.isChurch&&S===R&&u.use==="1_residential";Eg(h,X,B,V,ft,Z,n,ot)}else Tg(h,v,S.holes||[],B,ft,n);u.isChurch&&S===R&&Cg(h,X,O,n)}else{const X=new Xe;v.forEach(([ft,V],ot)=>{ot===0?X.moveTo(ft,-V):X.lineTo(ft,-V)}),X.closePath();const H=new Cn(X);H.rotateX(-Math.PI/2);const Y=new W(H,n.lintelStone);Y.position.y=B+.02,Y.receiveShadow=!0,h.add(Y)}}}const m=new ri().setFromObject(h),p=new q,y=new q;m.getSize(p),m.getCenter(y);const M=new Eh(new ce(p.x+.65,p.y+.65,p.z+.65)),_=new hh(M,n.highlightLineMat);_.position.copy(y),_.visible=!1,i.add(_),s.add(h),o.set(u.id,{data:u,group:h,highlightMesh:_,walls:c,mainFacade:d,customStyleLabel:g,customFocus:x,centerX:y.x,centerZ:y.z,topY:f})}return{buildingsGroup:s,buildingsMap:o,clickableMeshes:r,collisionPolys:a,setLanternGlow(u){for(const h of l)h.glassMat.emissiveIntensity=.18+u*2.4,h.light.intensity=u*12},isBlocked(u,h,d=.65){for(const c of a)if(!(u<c.minX-d||u>c.maxX+d||h<c.minZ-d||h>c.maxZ+d)){if(Zc(u,h,c.exterior)){let f=!1;for(const g of c.holes)if(Zc(u,h,g)){f=!0;break}if(!f)return!0}for(let f=0;f<c.exterior.length;f++){const g=c.exterior[f],x=c.exterior[(f+1)%c.exterior.length];if(Jc(u,h,g[0],g[1],x[0],x[1])<d)return!0}}return!1}}}function jc(i){let t=0;for(const r of i){const a=r.index?r.toNonIndexed():r;t+=a.attributes.position.count}const e=new Float32Array(t*3),n=new Float32Array(t*3);let s=0;for(const r of i){const a=r.index?r.toNonIndexed():r;a.attributes.normal||a.computeVertexNormals();const l=a.attributes.position.array,u=a.attributes.normal.array;e.set(l,s),n.set(u,s),s+=l.length}const o=new ze;return o.setAttribute("position",new De(e,3)),o.setAttribute("normal",new De(n,3)),o}function Pg(i,t,e,n){const s=new ue;s.name="vegetation_and_props",i.add(s);const o=t.trees||[],r=o.filter(m=>m.t===0),a=o.filter(m=>m.t!==0);if(r.length>0){const m=new oe(.16,.34,4.2,6);m.translate(0,2.1,0);const p=new Rt({color:6045228,roughness:.95}),y=new tn(2.3,3.6,7);y.translate(0,4.2,0);const M=new tn(1.85,3.3,7);M.translate(0,6.2,0);const _=new tn(1.25,2.8,7);_.translate(0,8,0);const T=jc([y,M,_]),w=new Rt({color:3099442,roughness:.9,flatShading:!0}),b=new Zs(m,p,r.length),R=new Zs(T,w,r.length);b.castShadow=!1,R.castShadow=!0,R.receiveShadow=!0;const S=new je,v=new Ce;r.forEach((E,L)=>{const F=e(E.x,E.z)-.35;S.position.set(E.x,F,E.z),S.rotation.set(0,E.r||0,0),S.scale.set(E.s*.95,E.s*1.12,E.s*.95),S.updateMatrix(),b.setMatrixAt(L,S.matrix),R.setMatrixAt(L,S.matrix);const O=.85+L*37%100/300;v.setRGB(.18*O,.3*O,.19*O),R.setColorAt(L,v)}),b.instanceMatrix.needsUpdate=!0,R.instanceMatrix.needsUpdate=!0,R.instanceColor&&(R.instanceColor.needsUpdate=!0),s.add(b),s.add(R)}if(a.length>0){const m=new oe(.18,.32,3,6);m.translate(0,1.5,0);const p=new Rt({color:5193262,roughness:.96}),y=new ii(2.2,0);y.translate(0,4.2,0);const M=new ii(1.55,0);M.translate(1.1,3.8,.4);const _=new ii(1.45,0);_.translate(-1,3.7,-.5);const T=jc([y,M,_]),w=new Rt({color:16777215,roughness:.92,flatShading:!0}),b=new Zs(m,p,a.length),R=new Zs(T,w,a.length);R.castShadow=!0,R.receiveShadow=!0;const S=new je,v=new Ce;a.forEach((E,L)=>{const F=e(E.x,E.z)-.35;S.position.set(E.x,F,E.z),S.rotation.set(0,E.r||0,0),S.scale.set(E.s*.92,E.s*.88,E.s*.92),S.updateMatrix(),b.setMatrixAt(L,S.matrix),R.setMatrixAt(L,S.matrix);const O=L*53%100/100;v.setRGB(.27+O*.14,.38+O*.1,.18+O*.04),R.setColorAt(L,v)}),b.instanceMatrix.needsUpdate=!0,R.instanceMatrix.needsUpdate=!0,R.instanceColor&&(R.instanceColor.needsUpdate=!0),s.add(b),s.add(R)}const l=new Rt({color:2369064,roughness:.55,metalness:.7}),u=new Rt({color:16770224,emissive:16757575,emissiveIntensity:.15,roughness:.3}),h=[],d=[[-25,22],[-12,12],[2,2],[12,-14],[20,-34],[18,-56],[8,-76],[-16,40]],c=[];for(const[m,p]of d){let y=m,M=p;if(n(y,M,1.3)){let v=!1;for(let E=2;E<=12&&!v;E+=2)for(let L=0;L<8;L++){const F=L/8*Math.PI*2,O=m+Math.cos(F)*E,k=p+Math.sin(F)*E;if(!n(O,k,1.3)){y=O,M=k,v=!0;break}}if(!v)continue}const _=e(y,M),T=new ue;T.position.set(y,_,M);const w=new W(new oe(.055,.085,3.6,8),l);w.position.y=1.8,w.castShadow=!0,T.add(w);const b=new W(new ce(.55,.06,.06),l);b.position.set(.25,3.55,0),T.add(b);const R=new W(new tn(.24,.18,4),l);R.rotation.y=Math.PI/4,R.position.set(.48,3.5,0),T.add(R);const S=new W(new ce(.22,.28,.22),u);if(S.position.set(.48,3.28,0),T.add(S),c.length<4){const v=new Ei(16758880,0,22,1.6);v.position.set(.48,3.25,0),T.add(v),h.push(v)}s.add(T),c.push([y,M])}const f=t.spawn,g=[[3,-4.5],[-3.2,-4],[3.8,3],[-3.8,3]];let x=null;for(const[m,p]of g){const y=f.x+m,M=f.z+p;if(!n(y,M,1.2)){x=[y,M];break}}if(x){const[m,p]=x,y=e(m,p),M=new ue;M.position.set(m,y,p),M.rotation.y=f.yaw+Math.PI*.12;const _=new Rt({color:4928804,roughness:.9}),T=new W(new oe(.06,.075,2,8),_);T.position.y=1,T.castShadow=!0,M.add(T);const w=document.createElement("canvas");w.width=512,w.height=192;const b=w.getContext("2d");b.fillStyle="#3d2c1e",b.fillRect(0,0,w.width,w.height),b.strokeStyle="#c8a97a",b.lineWidth=8,b.strokeRect(12,12,w.width-24,w.height-24),b.fillStyle="#f5ebd6",b.font="bold 46px Georgia, serif",b.textAlign="center",b.fillText("LIGÜERRE DE ARA",256,88),b.fillStyle="#d9b578",b.font="600 26px system-ui, sans-serif",b.fillText("FISCAL · SOBRARBE · 723 m",256,138);const R=new me(w);R.colorSpace=Oe;const S=new Rt({map:R,roughness:.78}),v=new W(new ce(1.55,.58,.08),_);v.position.y=1.75,v.castShadow=!0,M.add(v);const E=new W(new hn(1.5,.54),S);E.position.set(0,1.75,.045),M.add(E);const L=new W(new hn(1.5,.54),S);L.position.set(0,1.75,-.045),L.rotation.y=Math.PI,M.add(L),s.add(M)}return{setLanternGlow(m){u.emissiveIntensity=.15+m*2.2;for(const p of h)p.intensity=m*14}}}const ki=1.68,hr=1.5,dr=4.4,Qc=2.2,Dg=9.5,fr=-.2,tl=.42,el=18,nl=.65,Ig=.85;function Lg(i,t,e,n,s,o,r={}){const a=r.character||null,l=r.onModeChange||null,u=s.x,h=s.z,d=e(u,h),c={mode:"third",lastWalkMode:"third",pos:new q(u,d+ki,h),groundPos:{x:u,z:h},yaw:s.yaw||0,charYaw:s.yaw||0,pitch:fr,cameraDist:dr,currentCamDist:dr,camPos:new q,bobPhase:0,pointerLocked:!1,dragging:!1,dragMoved:0,lastX:0,lastY:0,keys:new Set,transition:null};i.rotation.order="YXZ";const f=new q(0,1,0),g={pos:new q,safeDist:dr};function x(H,Y=c.mode){return Y==="third"?Math.max(-1.15,Math.min(.55,H)):Math.max(-1.42,Math.min(1.42,H))}function m(H){return H==="walk"?c.lastWalkMode||"third":H==="third"||H==="first"||H==="drone"?H:c.lastWalkMode||"third"}function p(H,Y){let ft=(Y-H+Math.PI)%(Math.PI*2)-Math.PI;return ft<-Math.PI&&(ft+=Math.PI*2),ft}function y(H,Y,ft){const ot=e(H-.35,Y),Q=e(H+.35,Y),rt=e(H,Y-.35),vt=e(H,Y+.35);return ft.set(ot-Q,2*.35,rt-vt).normalize()}function M(H,Y){const ft=Math.cos(Y);return{x:-Math.sin(H)*ft,y:Math.sin(Y),z:-Math.cos(H)*ft}}function _(H,Y,ft,V,ot,Q){const rt=M(V,ot);let vt=0;for(let Et=1;Et<=el;Et++){const wt=.08+.92*Et/el,Ft=Q*wt,ct=H-rt.x*Ft,J=Y-rt.y*Ft,C=ft-rt.z*Ft;if(n(ct,C,tl)||J<e(ct,C)+tl)return Math.max(nl,vt||nl);vt=Ft}return Q}function T(H,Y,ft,V,ot,Q){const vt=e(H,Y)+hr,Et=_(H,vt,Y,ft,V,ot),wt=M(ft,V),Ft=H-wt.x*Et,ct=Y-wt.z*Et,J=Math.max(vt-wt.y*Et,e(Ft,ct)+.35);return Q.pos.set(Ft,J,ct),Q.safeDist=Et,Q}function w(H,Y,ft=.85){let V=Math.max(-460,Math.min(460,H)),ot=Math.max(-460,Math.min(460,Y));if(!n(V,ot,ft))return{x:V,z:ot};for(let Q=2;Q<=24;Q+=2)for(let rt=0;rt<12;rt++){const vt=rt/12*Math.PI*2,Et=Math.max(-460,Math.min(460,V+Math.cos(vt)*Q)),wt=Math.max(-460,Math.min(460,ot+Math.sin(vt)*Q));if(!n(Et,wt,ft))return{x:Et,z:wt}}return{x:s.x,z:s.z}}function b(){const H=document.getElementById("crosshair");H&&H.classList.toggle("hidden",!(c.pointerLocked&&c.mode==="first"))}function R(H,Y,ft){if(!a)return;const V=c.mode==="drone"?c.groundPos.x:c.pos.x,ot=c.mode==="drone"?c.groundPos.z:c.pos.z,Q=e(V,ot);y(V,ot,f),a.setPose(V,Q,ot,c.charYaw,f),a.update(H,{speed:Y,maxWalkSpeed:5.6,isSprinting:ft});const rt=c.mode==="first"||c.mode==="third"&&c.currentCamDist<Ig;a.setVisible(!rt)}function S(H){const Y=m(H);if(c.mode===Y)return;const ft=c.mode;if(c.mode=Y,(Y==="third"||Y==="first")&&(c.lastWalkMode=Y),c.transition=null,b(),Y==="drone"){const V=ft==="drone"?c.groundPos.x:c.pos.x,ot=ft==="drone"?c.groundPos.z:c.pos.z;c.groundPos.x=V,c.groundPos.z=ot;const Q=new q(V-45,Math.max(e(V,ot)+58,75),ot+65),rt=0,vt=-10,Et=rt-Q.x,wt=vt-Q.z,Ft=Math.atan2(-Et,-wt),ct=Math.hypot(Et,wt),J=e(rt,vt)-Q.y,C=x(Math.atan2(J,ct),"drone");c.transition={kind:"drone",fromPos:i.position.clone(),toPos:Q,fromYaw:c.yaw,toYaw:Ft,fromPitch:c.pitch,toPitch:C,t:0,dur:.9};return}if(ft==="drone"){const V=Math.max(-440,Math.min(440,c.pos.x)),ot=Math.max(-440,Math.min(440,c.pos.z)),Q=w(V,ot,.9),rt=e(Q.x,Q.z),vt=Y==="third"?fr:-.02;c.groundPos.x=Q.x,c.groundPos.z=Q.z,c.charYaw=c.yaw;const Et=new q(Q.x,rt+ki,Q.z),wt=Y==="third"?T(Q.x,Q.z,c.yaw,vt,c.cameraDist,g).pos.clone():Et.clone();c.pos.copy(Et),c.currentCamDist=Y==="third"?g.safeDist:0,c.transition={kind:"cam-to-ground",fromPos:i.position.clone(),toPos:wt,fromYaw:c.yaw,toYaw:c.yaw,fromPitch:c.pitch,toPitch:vt,t:0,dur:.75};return}if(Y==="third"){c.charYaw=c.yaw;const V=c.pitch>-.08&&c.pitch<.14?fr:x(c.pitch,"third");Math.abs(V-c.pitch)>.01&&(c.transition={kind:"pitch",fromPitch:c.pitch,toPitch:V,t:0,dur:.3})}else{const V=Math.max(-.5,x(c.pitch,"first"));Math.abs(V-c.pitch)>.01&&(c.transition={kind:"pitch",fromPitch:c.pitch,toPitch:V,t:0,dur:.25})}}function v(H,Y,ft=null,V=null,ot=!1){const Q=c.mode;ot&&c.mode==="drone"&&(c.mode=c.lastWalkMode||"third",b(),l&&l(c.mode,!1));const rt=Math.max(-460,Math.min(460,H)),vt=Math.max(-460,Math.min(460,Y)),Et=c.mode==="drone"?{x:rt,z:vt}:w(rt,vt,.85),wt=e(Et.x,Et.z),Ft=ft!==null?ft:c.yaw;let ct=c.pitch;if(V!==null&&(ct=c.mode==="third"?Math.max(-.65,Math.min(.25,V-.14)):V),ct=x(ct,c.mode),c.mode==="drone"){const ut=Math.max(wt+28,c.pos.y);c.transition={kind:"drone",fromPos:i.position.clone(),toPos:new q(Et.x,ut,Et.z),fromYaw:c.yaw,toYaw:Ft,fromPitch:c.pitch,toPitch:ct,t:0,dur:.6};return}c.groundPos.x=Et.x,c.groundPos.z=Et.z;const J=c.charYaw;ft!==null&&Q==="drone"&&(c.charYaw=Ft);const C=new q(Et.x,wt+ki,Et.z);if(Q==="drone"){const ut=c.mode==="third"?T(Et.x,Et.z,Ft,ct,c.cameraDist,g).pos.clone():C.clone();c.pos.copy(C),c.currentCamDist=c.mode==="third"?g.safeDist:0,c.transition={kind:"cam-to-ground",fromPos:i.position.clone(),toPos:ut,fromYaw:c.yaw,toYaw:Ft,fromPitch:c.pitch,toPitch:ct,t:0,dur:.65};return}c.transition={kind:"player",fromPos:c.pos.clone(),toPos:C,fromYaw:c.yaw,toYaw:Ft,fromCharYaw:J,toCharYaw:Ft,fromPitch:c.pitch,toPitch:ct,t:0,dur:.6}}function E(){if(t.requestPointerLock)try{t.requestPointerLock()}catch{}}const L=H=>{if(H.target&&(H.target.tagName==="INPUT"||H.target.tagName==="TEXTAREA"))return;if((H.code==="KeyV"||!H.ctrlKey&&!H.metaKey&&!H.altKey&&H.key&&H.key.toLowerCase()==="v")&&!H.repeat){c.mode==="drone"?S("third"):S(c.mode==="third"?"first":"third"),l&&l(c.mode,!0);return}["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(H.code)&&H.preventDefault(),c.keys.add(H.code)},F=H=>c.keys.delete(H.code);window.addEventListener("keydown",L),window.addEventListener("keyup",F),window.addEventListener("blur",()=>c.keys.clear());const O=()=>{c.pointerLocked=document.pointerLockElement===t,document.body.classList.toggle("pointer-locked",c.pointerLocked),b()};document.addEventListener("pointerlockchange",O);const k=H=>{H.button!==0&&H.pointerType==="mouse"||(c.dragging=!0,c.dragMoved=0,c.lastX=H.clientX,c.lastY=H.clientY)},B=H=>{if(c.pointerLocked){c.yaw-=H.movementX*.0024,c.pitch=x(c.pitch-H.movementY*.0024),c.transition=null;return}if(!c.dragging)return;const Y=H.clientX-c.lastX,ft=H.clientY-c.lastY;c.lastX=H.clientX,c.lastY=H.clientY,c.dragMoved+=Math.hypot(Y,ft),c.dragMoved>3&&(c.yaw-=Y*.0042,c.pitch=x(c.pitch-ft*.0042),c.transition=null)},N=H=>{const Y=c.dragging&&c.dragMoved<6;c.dragging=!1,Y&&o&&o(H.clientX,H.clientY)};t.addEventListener("pointerdown",k),window.addEventListener("pointermove",B),window.addEventListener("pointerup",N),t.addEventListener("dblclick",()=>E());const z=H=>{if(c.mode==="third"){H.preventDefault(),c.cameraDist=Math.max(Qc,Math.min(Dg,c.cameraDist+Math.sign(H.deltaY)*.55));return}if(c.mode!=="drone")return;H.preventDefault();const Y=new q(-Math.sin(c.yaw),0,-Math.cos(c.yaw)),ft=-Math.sign(H.deltaY)*10;c.pos.addScaledVector(Y,ft*.6),c.pos.y=Math.max(e(c.pos.x,c.pos.z)+4,Math.min(900,c.pos.y+Math.sign(H.deltaY)*4))};t.addEventListener("wheel",z,{passive:!1});function Z(H){const Y=Math.max(0,Math.min(.05,H)),ft=c.pos.x,V=c.pos.z;let ot=null;if(c.transition){c.transition.t+=Y;const nt=Math.min(1,c.transition.t/c.transition.dur),ht=1-Math.pow(1-nt,3);c.transition.kind==="pitch"?c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*ht:c.transition.kind==="cam-to-ground"?(ot=c.camPos.lerpVectors(c.transition.fromPos,c.transition.toPos,ht),c.yaw=c.transition.fromYaw+p(c.transition.fromYaw,c.transition.toYaw)*ht,c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*ht):(c.pos.lerpVectors(c.transition.fromPos,c.transition.toPos,ht),c.yaw=c.transition.fromYaw+p(c.transition.fromYaw,c.transition.toYaw)*ht,c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*ht,c.transition.kind==="player"&&c.transition.fromCharYaw!==void 0&&(c.charYaw=c.transition.fromCharYaw+p(c.transition.fromCharYaw,c.transition.toCharYaw)*ht)),nt>=1&&(c.transition=null)}const Q=(c.keys.has("KeyW")||c.keys.has("ArrowUp")?1:0)-(c.keys.has("KeyS")||c.keys.has("ArrowDown")?1:0),rt=(c.keys.has("KeyD")||c.keys.has("ArrowRight")?1:0)-(c.keys.has("KeyA")||c.keys.has("ArrowLeft")?1:0),vt=c.keys.has("ShiftLeft")||c.keys.has("ShiftRight"),Et=-Math.sin(c.yaw),wt=-Math.cos(c.yaw),Ft=Math.cos(c.yaw),ct=-Math.sin(c.yaw),J=c.mode==="third"||c.mode==="first",C=Q!==0||rt!==0;if(C){c.transition=null,ot=null;const nt=Math.hypot(Q,rt)||1,ht=(Et*Q+Ft*rt)/nt,gt=(wt*Q+ct*rt)/nt,Ot=J?vt?12.5:5.6:vt?95:38,Tt=ht*Ot*Y,D=gt*Ot*Y;if(J){const A=Math.max(-465,Math.min(465,c.pos.x+Tt)),j=Math.max(-465,Math.min(465,c.pos.z+D));if(n(A,j,.7)?n(A,c.pos.z,.7)?n(c.pos.x,j,.7)||(c.pos.z=j):c.pos.x=A:(c.pos.x=A,c.pos.z=j),c.groundPos.x=c.pos.x,c.groundPos.z=c.pos.z,c.bobPhase+=Y*(vt?12:7.5),c.mode==="third"){const pt=Math.atan2(-ht,-gt),Mt=1-Math.exp(-12*Y);c.charYaw+=p(c.charYaw,pt)*Mt}else c.charYaw=c.yaw}else c.pos.x=Math.max(-3200,Math.min(3200,c.pos.x+Tt)),c.pos.z=Math.max(-3200,Math.min(3200,c.pos.z+D))}let ut=0;if(J){const nt=e(c.pos.x,c.pos.z),ht=c.mode==="first"&&C?Math.sin(c.bobPhase)*.045:0;if(c.pos.y=nt+ki+ht,(!c.transition||c.transition.kind==="pitch")&&(ut=Math.hypot(c.pos.x-ft,c.pos.z-V)/Math.max(Y,1e-4)),ot)i.position.copy(ot);else if(c.mode==="third"){const gt=nt+hr,Ot=_(c.pos.x,gt,c.pos.z,c.yaw,c.pitch,c.cameraDist),Tt=Ot<c.currentCamDist?22:7;c.currentCamDist+=(Ot-c.currentCamDist)*(1-Math.exp(-Tt*Y)),Math.abs(Ot-c.currentCamDist)<.005&&(c.currentCamDist=Ot);const D=M(c.yaw,c.pitch),A=c.pos.x-D.x*c.currentCamDist,j=c.pos.z-D.z*c.currentCamDist,pt=Math.max(gt-D.y*c.currentCamDist,e(A,j)+.35);i.position.set(A,pt,j)}else if(c.currentCamDist>.02){c.currentCamDist+=(0-c.currentCamDist)*(1-Math.exp(-16*Y)),c.currentCamDist<.02&&(c.currentCamDist=0);const gt=Math.min(1,c.currentCamDist/Math.max(Qc,.1)),Ot=nt+ki+(hr-ki)*gt,Tt=M(c.yaw,c.pitch),D=c.pos.x-Tt.x*c.currentCamDist,A=c.pos.z-Tt.z*c.currentCamDist,j=Math.max(Ot-Tt.y*c.currentCamDist,e(D,A)+.35);i.position.set(D,j,A)}else c.currentCamDist=0,i.position.copy(c.pos)}else{const nt=(c.keys.has("Space")||c.keys.has("KeyE")?1:0)-(c.keys.has("KeyQ")||c.keys.has("KeyC")?1:0);nt!==0&&(c.transition=null,c.pos.y+=nt*(vt?75:32)*Y);const ht=e(c.pos.x,c.pos.z)+4;c.pos.y<ht&&(c.pos.y=ht),c.pos.y>1200&&(c.pos.y=1200),i.position.copy(c.pos)}i.rotation.y=c.yaw,i.rotation.x=c.pitch,R(Y,ut,vt&&ut>7)}const X=T(c.pos.x,c.pos.z,c.yaw,c.pitch,c.cameraDist,g);return c.currentCamDist=X.safeDist,i.position.copy(X.pos),i.rotation.y=c.yaw,i.rotation.x=c.pitch,R(0,0,!1),{state:c,update:Z,setMode:S,teleport:v,requestPointerLock:E,setVirtualKey(H,Y){Y?c.keys.add(H):c.keys.delete(H)},getHeadingDegrees(){let H=-c.yaw*180/Math.PI;return H=(H%360+360)%360,Math.round(H)}}}const Ug=new q(0,1,0);function _s(i,t,e){return i+(t-i)*e}function Fg(i,t,e){return Math.max(t,Math.min(e,i))}function Ng(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,128*.08,128/2,128/2,128*.5);n.addColorStop(0,"rgba(18, 20, 22, 0.48)"),n.addColorStop(.55,"rgba(18, 20, 22, 0.22)"),n.addColorStop(1,"rgba(18, 20, 22, 0.0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const s=new me(t);return s.needsUpdate=!0,s}function be(i){return i.castShadow=!0,i.receiveShadow=!0,i}function Og(){const i=new ue;i.name="pyrenean_hiker";const t=new ue;t.position.set(0,.04,0);const e=new ma({map:Ng(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),n=new W(new ya(.46,20),e);n.rotation.x=-Math.PI/2,t.add(n),i.add(t);const s=new ue;s.name="hiker_body",i.add(s);const o=new Rt({color:12868150,roughness:.82,metalness:.02}),r=new Rt({color:2896952,roughness:.86,metalness:.04}),a=new Rt({color:15261387,roughness:.9}),l=new Rt({color:6055512,roughness:.88,metalness:.02}),u=new Rt({color:4739396,roughness:.92}),h=new Rt({color:3877406,roughness:.84}),d=new Rt({color:13146962,roughness:.38,metalness:.65}),c=new Rt({color:14659725,roughness:.72}),f=new Rt({color:4665635,roughness:.9}),g=new Rt({color:1972760,roughness:.35}),x=new Rt({color:5135431,roughness:.86}),m=new Rt({color:12748102,roughness:.8}),p=new Rt({color:4613707,roughness:.86}),y=new Rt({color:3691068,roughness:.88}),M=new Rt({color:13736018,roughness:.78}),_=new Rt({color:8886679,roughness:.9}),T=new Rt({color:5145512,roughness:.35,metalness:.45}),w=new Rt({color:6505003,roughness:.82}),b=new Rt({color:10054983,roughness:.84}),R=new Rt({color:2039067,roughness:.96}),S=.89,v=new ue;v.position.set(0,S,0),s.add(v);const E=be(new W(new oe(.155,.165,.15,14),l));E.scale.set(1.16,1,.78),E.position.set(0,-.02,0),v.add(E);const L=be(new W(new oe(.162,.162,.042,16),h));L.scale.set(1.18,1,.8),L.position.set(0,.035,0),v.add(L);const F=be(new W(new ce(.056,.048,.022),d));F.position.set(0,.035,-.132),v.add(F);const O=new ue;O.position.set(0,.04,0),v.add(O);const k=be(new W(new oe(.185,.155,.44,14),o));k.scale.set(1.18,1,.72),k.position.set(0,.22,0),O.add(k);const B=be(new W(new oe(.162,.164,.055,14),o));B.scale.set(1.18,1,.74),B.position.set(0,.015,0),O.add(B);const N=be(new W(new oe(.182,.19,.135,14),r));N.scale.set(1.19,1,.74),N.position.set(0,.375,0),O.add(N);const z=be(new W(new _i(.088,.3,6,12),r));z.rotation.z=Math.PI/2,z.scale.set(1,1,.92),z.position.set(0,.4,.004),O.add(z);const Z=be(new W(new oe(.098,.118,.08,14),r));Z.position.set(0,.465,.005),O.add(Z);const X=be(new W(new oe(.082,.092,.045,14),a));X.position.set(0,.495,.002),O.add(X);const H=new W(new ce(.016,.42,.014),r);H.position.set(0,.22,-.125),H.rotation.x=.048,O.add(H);const Y=new W(new ce(.075,.014,.012),h);Y.position.set(.095,.295,-.13),O.add(Y);for(const _t of[-1,1]){const U=be(new W(new ce(.044,.36,.022),M));U.position.set(_t*.112,.255,-.133),U.rotation.x=.045,O.add(U);const st=be(new W(new ce(.046,.026,.22),M));st.position.set(_t*.112,.456,.01),st.rotation.x=-.12,O.add(st);const $=new W(new ce(.048,.024,.028),h);$.position.set(_t*.112,.155,-.131),O.add($)}const ft=new W(new ce(.22,.02,.018),h);ft.position.set(0,.31,-.143),O.add(ft);const V=new ue;V.name="backpack",V.position.set(0,.255,.205),O.add(V);const ot=be(new W(new ce(.3,.38,.175),p));V.add(ot);for(const _t of[-1,1]){const U=be(new W(new oe(.084,.084,.36,10),p));U.scale.set(.42,1,1),U.position.set(_t*.138,0,0),V.add(U)}const Q=be(new W(new oe(.095,.095,.32,12),y));Q.rotation.z=Math.PI/2,Q.scale.set(.85,1,1.05),Q.position.set(0,.185,.006),V.add(Q);const rt=be(new W(new ce(.22,.19,.055),y));rt.position.set(0,-.04,.102),V.add(rt);for(const _t of[-1,1]){const U=be(new W(new ce(.028,.29,.016),M));U.position.set(_t*.082,.06,.13),V.add(U);const st=new W(new ce(.036,.028,.022),d);st.position.set(_t*.082,-.02,.134),V.add(st);const $=be(new W(new ce(.028,.018,.13),M));$.position.set(_t*.082,.242,.045),$.rotation.x=.22,V.add($)}const vt=be(new W(new oe(.056,.056,.34,12),_));vt.rotation.z=Math.PI/2,vt.position.set(0,-.225,.032),V.add(vt);for(const _t of[-1,1]){const U=be(new W(new oe(.061,.061,.022,12),M));U.rotation.z=Math.PI/2,U.position.set(_t*.085,-.225,.032),V.add(U)}const Et=be(new W(new ce(.045,.13,.115),r));Et.position.set(.17,-.09,.005),V.add(Et);const wt=be(new W(new oe(.036,.036,.135,12),T));wt.position.set(.174,-.015,.005),V.add(wt);const Ft=new W(new oe(.021,.024,.028,10),h);Ft.position.set(.174,.064,.005),V.add(Ft);const ct=new W(new ce(.085,.018,.018),h);ct.position.set(0,.258,-.03),V.add(ct);const J=new ue;J.position.set(0,.5,0),O.add(J);const C=be(new W(new oe(.056,.064,.11,12),c));C.position.set(0,.04,0),J.add(C);const ut=be(new W(new Je(.125,16,14),c));ut.scale.set(.94,1.06,.98),ut.position.set(0,.16,-.005),J.add(ut);for(const _t of[-1,1]){const U=be(new W(new Je(.026,8,8),c));U.scale.set(.6,1.1,.85),U.position.set(_t*.114,.155,.005),J.add(U)}const nt=be(new W(new Je(.022,8,8),c));nt.scale.set(.85,1.05,1.2),nt.position.set(0,.152,-.122),J.add(nt);for(const _t of[-1,1]){const U=new W(new Je(.013,8,8),g);U.position.set(_t*.042,.175,-.112),J.add(U);const st=new W(new ce(.032,.01,.012),f);st.position.set(_t*.042,.201,-.112),st.rotation.z=_t*-.08,J.add(st)}const ht=new W(new ce(.038,.009,.01),new Rt({color:10775638,roughness:.78}));ht.position.set(0,.116,-.114),J.add(ht);const gt=be(new W(new Je(.125,14,12,0,Math.PI*2,0,Math.PI*.62),f));gt.scale.set(.96,.96,.96),gt.rotation.x=1.06,gt.position.set(0,.154,.008),J.add(gt);const Ot=be(new W(new Je(.138,16,12,0,Math.PI*2,0,Math.PI*.54),x));Ot.scale.set(.99,.92,1.06),Ot.position.set(0,.207,.004),Ot.rotation.x=.02,J.add(Ot);const Tt=be(new W(new oe(.138,.139,.028,16),m));Tt.scale.set(.99,1,1.06),Tt.position.set(0,.209,.004),Tt.rotation.x=.02,J.add(Tt);const D=be(new W(new oe(.122,.129,.016,14,1,!1,Math.PI*.58,Math.PI*.84),x));D.scale.set(1.02,1,1.48),D.position.set(0,.199,-.02),D.rotation.x=.08,J.add(D);const A=new W(new Je(.016,8,6),m);A.position.set(0,.333,.006),J.add(A);function j(_t){const U=new ue;U.position.set(_t*.235,.4,0),O.add(U);const st=be(new W(new Je(.058,12,10),r));U.add(st);const $=be(new W(new _i(.056,.21,6,10),o));$.position.set(0,-.14,0),U.add($);const et=new ue;et.position.set(0,-.26,0),U.add(et);const lt=be(new W(new Je(.054,12,10),o));et.add(lt);const xt=be(new W(new _i(.05,.18,6,10),o));xt.position.set(0,-.095,0),et.add(xt);const St=be(new W(new oe(.05,.045,.036,10),r));St.position.set(0,-.192,0),et.add(St);const qt=be(new W(new Je(.045,10,8),c));return qt.scale.set(.84,1.12,.94),qt.position.set(0,-.24,-.004),et.add(qt),{shoulder:U,elbow:et}}const pt=j(-1),Mt=j(1);function mt(_t){const U=new ue;U.position.set(_t*.105,-.02,0),v.add(U);const st=be(new W(new Je(.074,12,10),l));U.add(st);const $=be(new W(new _i(.074,.3,6,10),l));$.position.set(0,-.21,0),U.add($);const et=new ue;et.position.set(0,-.41,0),U.add(et);const lt=be(new W(new Je(.068,12,10),l));et.add(lt);const xt=be(new W(new ce(.092,.08,.036),u));xt.position.set(0,.012,-.056),et.add(xt);const St=be(new W(new _i(.062,.28,6,10),l));St.position.set(0,-.16,0),et.add(St);const qt=be(new W(new oe(.066,.068,.048,12),b));qt.position.set(0,-.322,.002),et.add(qt);const Yt=be(new W(new ce(.116,.1,.145),w));Yt.position.set(0,-.378,-.008),et.add(Yt);const Gt=be(new W(new Je(.064,10,8),w));Gt.scale.set(.92,.72,1.38),Gt.position.set(0,-.398,-.092),et.add(Gt);const ie=be(new W(new ce(.126,.04,.248),R));return ie.position.set(0,-.44,-.05),et.add(ie),{hip:U,knee:et}}const Ht=mt(-1),Pt=mt(1);let Nt=0,Kt=0,yt=0,zt=0;const Zt=new os,ee=new q(0,1,0);function Ut(_t,U,st,$,et){i.position.set(_t,U,st),s.rotation.y=$,et?(ee.copy(et).normalize(),Zt.setFromUnitVectors(Ug,ee),t.quaternion.copy(Zt)):t.quaternion.identity()}function it(_t,{speed:U=0,maxWalkSpeed:st=5.6,isSprinting:$=!1}={}){const et=Math.max(0,Math.min(.1,_t)),lt=1-Math.exp(-10*et);Nt+=(U-Nt)*lt;const xt=$||Nt>st*1.15?1:0;Kt+=(xt-Kt)*(1-Math.exp(-8*et));const St=Fg(Nt/1.2,0,1);yt+=Nt*et*1.48,zt+=et;const qt=_s(.56,.92,Kt)*St,Yt=_s(.58,1.05,Kt)*St;Ht.hip.rotation.x=Math.sin(yt)*qt,Pt.hip.rotation.x=Math.sin(yt+Math.PI)*qt,Ht.knee.rotation.x=-(Math.max(0,Math.cos(yt))*Yt+.06*St),Pt.knee.rotation.x=-(Math.max(0,Math.cos(yt+Math.PI))*Yt+.06*St);const Gt=_s(.44,.8,Kt)*St;pt.shoulder.rotation.x=Math.sin(yt+Math.PI)*Gt,Mt.shoulder.rotation.x=Math.sin(yt)*Gt,pt.shoulder.rotation.z=-.075-.03*Kt*St,Mt.shoulder.rotation.z=.075+.03*Kt*St;const ie=_s(.32,.68,Kt);pt.elbow.rotation.x=.14+(.14+Math.max(0,Math.sin(yt+Math.PI))*ie)*St,Mt.elbow.rotation.x=.14+(.14+Math.max(0,Math.sin(yt))*ie)*St;const ge=(Math.abs(Math.cos(yt))*.032-.018)*St,ne=Math.sin(zt*2.1)*.008*(1-St);v.position.y=S+ge,v.rotation.z=Math.cos(yt)*.032*St;const re=-_s(.06,.16,Kt)*St;O.position.y=.04+ne,O.rotation.x=re,O.rotation.y=Math.sin(yt)*.09*St;const Jt=Math.sin(zt*.65)*.06*(1-St);J.rotation.x=-re*.72+Math.sin(zt*1.1)*.015*(1-St),J.rotation.y=-O.rotation.y*.65+Jt}function bt(_t){i.visible=_t}return{group:i,setPose:Ut,update:it,setVisible:bt}}function zg(i,t,e){const n=i.getContext("2d"),s=t.minimapBbox,o=new Image;let r=!1;o.onload=()=>{r=!0},o.src="./data/ortho_minimap.jpg";function a(h,d){const c=(h-s.minX)/(s.maxX-s.minX),f=(d-s.minZ)/(s.maxZ-s.minZ);return[c*i.width,f*i.height]}function l(h,d){const c=i.getBoundingClientRect(),f=h/c.width,g=d/c.height;return[s.minX+f*(s.maxX-s.minX),s.minZ+g*(s.maxZ-s.minZ)]}i.addEventListener("click",h=>{const d=i.getBoundingClientRect(),[c,f]=l(h.clientX-d.left,h.clientY-d.top);e(c,f)});function u(h,d,c,f){const g=i.width,x=i.height;n.clearRect(0,0,g,x),r?(n.drawImage(o,0,0,g,x),n.fillStyle="rgba(12, 16, 18, 0.22)",n.fillRect(0,0,g,x)):(n.fillStyle="#252c28",n.fillRect(0,0,g,x));for(const b of t.buildings){const R=b.id===f;for(const S of b.parts)!S.exterior||S.exterior.length<3||(n.beginPath(),S.exterior.forEach(([v,E],L)=>{const[F,O]=a(v,E);L===0?n.moveTo(F,O):n.lineTo(F,O)}),n.closePath(),R?(n.fillStyle="rgba(217, 155, 82, 0.78)",n.strokeStyle="#ffffff",n.lineWidth=1.5):b.isChurch?(n.fillStyle="rgba(229, 173, 106, 0.65)",n.strokeStyle="rgba(255, 245, 224, 0.9)",n.lineWidth=1):(n.fillStyle="rgba(235, 226, 210, 0.42)",n.strokeStyle="rgba(20, 22, 24, 0.6)",n.lineWidth=.7),n.fill(),n.stroke())}const[m,p]=a(h,d),y=Math.max(8,Math.min(g-8,m)),M=Math.max(8,Math.min(x-8,p)),_=-Math.sin(c),T=-Math.cos(c),w=Math.atan2(T,_);n.save(),n.translate(y,M),n.rotate(w),n.beginPath(),n.moveTo(0,0),n.arc(0,0,22,-.45,.45),n.closePath(),n.fillStyle="rgba(217, 155, 82, 0.38)",n.fill(),n.restore(),n.beginPath(),n.arc(y,M,4.6,0,Math.PI*2),n.fillStyle="#d99b52",n.fill(),n.lineWidth=1.8,n.strokeStyle="#ffffff",n.stroke()}return{render:u}}const Bg=["N","NE","E","SE","S","SO","O","NO"];function Gg(i){const t=document.getElementById("loading-overlay"),e=document.getElementById("loading-status"),n=document.getElementById("loading-bar-fill"),s=document.getElementById("hud-header"),o=document.getElementById("hud-minimap-wrap"),r=document.getElementById("hud-toolbar"),a=document.getElementById("controls-hint"),l=document.getElementById("touch-controls"),u=document.getElementById("hud-alt"),h=document.getElementById("hud-compass"),d=document.getElementById("hud-deg"),c=document.getElementById("hud-zone"),f=document.getElementById("minimap-toggle-btn"),g=document.getElementById("poi-list"),x=document.getElementById("mode-third-btn"),m=document.getElementById("mode-first-btn"),p=document.getElementById("mode-drone-btn"),y=[...document.querySelectorAll(".time-btn")],M=document.getElementById("inspect-toggle-btn"),_=document.getElementById("immersive-btn"),T=document.getElementById("house-inspector"),w=document.getElementById("insp-close-btn"),b=document.getElementById("insp-id"),R=document.getElementById("insp-id-inline"),S=document.getElementById("insp-label"),v=document.getElementById("insp-ref"),E=document.getElementById("insp-use"),L=document.getElementById("insp-floors"),F=document.getElementById("insp-year"),O=document.getElementById("insp-wall"),k=document.getElementById("insp-style"),B=document.getElementById("insp-photo-input"),N=document.getElementById("insp-reset-photo-btn"),z=document.getElementById("insp-focus-btn"),Z=document.getElementById("insp-photo-preview-wrap"),X=document.getElementById("insp-photo-preview"),H=document.getElementById("toast");let Y=null,ft=null,V=null;function ot(J,C=2800){H.textContent=J,H.classList.remove("hidden"),clearTimeout(Y),Y=setTimeout(()=>H.classList.add("hidden"),C)}function Q(J,C){n.style.width=`${J}%`,C&&(e.textContent=C)}function rt(J){g.innerHTML="";for(const C of J){const ut=document.createElement("button");ut.type="button",ut.className="poi-btn",ut.textContent=C.name,ut.addEventListener("click",()=>i.onTeleportPoi(C)),g.appendChild(ut)}s.classList.remove("hidden"),o.classList.remove("hidden"),r.classList.remove("hidden"),a.classList.remove("hidden"),("ontouchstart"in window||window.innerWidth<=720)&&l.classList.remove("hidden"),t.classList.add("fade-out"),setTimeout(()=>t.classList.add("hidden"),500)}function vt(J,C,ut,nt){u.textContent=`${Math.round(J)} m`;const ht=Math.round(C/45)%8;h.textContent=Bg[ht],d.textContent=`${C}°`,c.textContent=ut==="drone"?"Vista aérea":nt}function Et(J){x.classList.toggle("active",J==="third"),m.classList.toggle("active",J==="first"),p.classList.toggle("active",J==="drone")}function wt(J){M.setAttribute("aria-pressed",J?"true":"false")}function Ft(J,C=null){const ut=C||J.mainFacade;ft=J.data.id,V=ut?ut.wallKey:null;const nt=J.data;b.textContent=nt.id,R.textContent=nt.id,S.textContent=nt.label,v.textContent=nt.ref,E.textContent=nt.useLabel,L.textContent=nt.maxFloors===0?"Patio / muro":`${nt.maxFloors} ${nt.maxFloors===1?"planta":"plantas"}`,F.textContent=nt.year?`${nt.year}`:"—",O.textContent=ut?ut.label:"Sin pared editable";const ht=!!(ut&&ut.hasPhoto);k.textContent=ht?"Foto de prueba aplicada en esta pared":J.customStyleLabel?J.customStyleLabel:nt.condition==="declined"?"Ruina de piedra tradicional":"Piedra tradicional pirenaica",N.disabled=!ht,ut&&ut.photoDataUrl?(X.src=ut.photoDataUrl,Z.classList.remove("hidden")):Z.classList.add("hidden"),T.classList.remove("hidden"),window.innerWidth<=900&&(o.classList.add("collapsed"),f.textContent="+")}function ct(){ft=null,V=null,T.classList.add("hidden")}f.addEventListener("click",()=>{const J=o.classList.toggle("collapsed");f.textContent=J?"+":"−"}),x.addEventListener("click",()=>{Et("third"),i.onModeChange("third")}),m.addEventListener("click",()=>{Et("first"),i.onModeChange("first")}),p.addEventListener("click",()=>{Et("drone"),i.onModeChange("drone")});for(const J of y)J.addEventListener("click",()=>{y.forEach(C=>C.classList.remove("active")),J.classList.add("active"),i.onTimeChange(J.dataset.time)});M.addEventListener("click",()=>{i.onToggleInspect()}),_.addEventListener("click",()=>{i.onRequestImmersive(),ot("Modo inmersivo: mueve el ratón libremente (ESC para salir)")}),w.addEventListener("click",()=>{ct(),i.onCloseInspector()}),B.addEventListener("change",J=>{const C=J.target.files&&J.target.files[0];!C||!ft||(i.onApplyPhoto(ft,V,C),B.value="")}),N.addEventListener("click",()=>{ft&&i.onResetPhoto(ft,V)}),z.addEventListener("click",()=>{ft&&i.onFocusBuilding(ft)});for(const J of l.querySelectorAll(".touch-btn")){const C=J.dataset.key;J.addEventListener("pointerdown",nt=>{nt.preventDefault(),i.onVirtualKey(C,!0)});const ut=()=>i.onVirtualKey(C,!1);J.addEventListener("pointerup",ut),J.addEventListener("pointercancel",ut),J.addEventListener("pointerleave",ut)}return{setProgress:Q,finishLoading:rt,updateTelemetry:vt,setModeActive:Et,setInspectMode:wt,openInspector:Ft,closeInspector:ct,showToast:ot}}const mn={dawn:{zenith:3886456,horizon:15247484,fog:14461321,fogDensity:18e-5,sunColor:16757629,sunIntensity:1.55,sunPos:[2200,480,-1400],hemiSky:14264470,hemiGround:4932152,hemiIntensity:.68,exposure:1,lantern:.8},morning:{zenith:3962547,horizon:14149618,fog:13360616,fogDensity:13e-5,sunColor:16774108,sunIntensity:2.35,sunPos:[1800,1450,950],hemiSky:13361909,hemiGround:6052680,hemiIntensity:.85,exposure:1.05,lantern:0},noon:{zenith:3108016,horizon:13492720,fog:13229032,fogDensity:11e-5,sunColor:16777215,sunIntensity:2.6,sunPos:[350,2600,900],hemiSky:14479615,hemiGround:6447698,hemiIntensity:.92,exposure:1,lantern:0},dusk:{zenith:2503772,horizon:14649439,fog:10909803,fogDensity:17e-5,sunColor:16751196,sunIntensity:1.9,sunPos:[-2100,480,650],hemiSky:11963792,hemiGround:4537139,hemiIntensity:.82,exposure:1.12,lantern:1}};function Hg(){const i=new Xn({side:dn,depthWrite:!1,uniforms:{topColor:{value:new Ce(mn.morning.zenith)},bottomColor:{value:new Ce(mn.morning.horizon)},sunDir:{value:new q(.6,.5,.3).normalize()},sunColor:{value:new Ce(16773590)}},vertexShader:`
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
    `}),t=new W(new Je(9500,32,18),i);return t.name="sky_dome",{mesh:t,mat:i}}async function kg(){const i=document.getElementById("scene-canvas");let t=null,e=null,n=null,s=null,o=!1;const r=Gg({onModeChange:N=>{t&&t.setMode(N)},onTimeChange:N=>m(N),onTeleportPoi:N=>{t&&(t.teleport(N.x,N.z,N.yaw,N.pitch,!0),r.setModeActive(t.state.mode),r.showToast(`Ubicación: ${N.name}`))},onToggleInspect:()=>{if(o=!o,r.setInspectMode(o),e)for(const[N,z]of e.buildingsMap.entries())z.highlightMesh.visible=o||N===s;r.showToast(o?"Modo casas activo: haz clic en cualquier edificio para ver su código o probar una foto":"Resaltado de casas desactivado")},onRequestImmersive:()=>{t&&t.requestPointerLock()},onCloseInspector:()=>{if(s=null,e)for(const N of e.buildingsMap.values())N.highlightMesh.visible=o},onApplyPhoto:(N,z,Z)=>R(N,z,Z),onResetPhoto:(N,z)=>S(N,z),onFocusBuilding:N=>v(N),onVirtualKey:(N,z)=>{t&&t.setVirtualKey(N,z)}}),a=new Hm({canvas:i,antialias:!0,powerPreference:"high-performance"});a.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),a.setSize(window.innerWidth,window.innerHeight),a.shadowMap.enabled=!0,a.shadowMap.type=sl,a.toneMapping=rl,a.toneMappingExposure=mn.morning.exposure;const l=new oh;l.background=new Ce(mn.morning.horizon);const u=new ga(mn.morning.fog,mn.morning.fogDensity);l.fog=u;const h=new Mn(62,window.innerWidth/window.innerHeight,.3,16e3),d=Hg();l.add(d.mesh);const c=new jh(mn.morning.hemiSky,mn.morning.hemiGround,mn.morning.hemiIntensity);l.add(c);const f=new ed(mn.morning.sunColor,mn.morning.sunIntensity);f.position.set(...mn.morning.sunPos),f.castShadow=!0,f.shadow.mapSize.width=2048,f.shadow.mapSize.height=2048,f.shadow.camera.near=200,f.shadow.camera.far=6e3;const g=240;f.shadow.camera.left=-g,f.shadow.camera.right=g,f.shadow.camera.top=g,f.shadow.camera.bottom=-g,f.shadow.bias=-45e-5,l.add(f);let x=null;function m(N){const z=mn[N]||mn.morning;d.mat.uniforms.topColor.value.setHex(z.zenith),d.mat.uniforms.bottomColor.value.setHex(z.horizon),d.mat.uniforms.sunDir.value.set(...z.sunPos).normalize(),d.mat.uniforms.sunColor.value.setHex(z.sunColor),l.background.setHex(z.horizon),u.color.setHex(z.fog),u.density=z.fogDensity,f.color.setHex(z.sunColor),f.intensity=z.sunIntensity,f.position.set(...z.sunPos),c.color.setHex(z.hemiSky),c.groundColor.setHex(z.hemiGround),c.intensity=z.hemiIntensity,a.toneMappingExposure=z.exposure,x&&x.setLanternGlow(z.lantern),e&&e.setLanternGlow&&e.setLanternGlow(z.lantern)}r.setProgress(18,"Generando texturas de piedra y losa pirenaica…");const p=Vm();r.setProgress(38,"Descargando relieve IGN (Peña Canciás y Valle del Ara)…");const y=await jm(l,p);r.setProgress(68,"Cargando huellas reales del Catastro…");const M=await fetch("./data/village.json").then(N=>N.json());r.setProgress(82,"Levantando casas tradicionales e Iglesia de la Asunción…"),e=Rg(l,M,y.getElevation,p),r.setProgress(92,"Plantando pinares y quejigales reales…"),x=Pg(l,M,y.getElevation,e.isBlocked),m("morning");const _=new id,T=new Vt;function w(N,z=null){const Z=e.buildingsMap.get(N);if(!Z)return;s=N;for(const[H,Y]of e.buildingsMap.entries())Y.highlightMesh.visible=o||H===N;const X=z&&Z.walls&&Z.walls.get(z)||Z.mainFacade;r.openInspector(Z,X)}function b(N,z){const Z=i.getBoundingClientRect();T.x=(N-Z.left)/Z.width*2-1,T.y=-((z-Z.top)/Z.height)*2+1,_.setFromCamera(T,h);const X=_.intersectObjects(e.clickableMeshes,!1);if(X.length>0){const H=X[0];if(H.distance<280){const Y=H.object.userData&&H.object.userData.buildingId,ft=H.object.userData&&H.object.userData.wallKey;Y&&w(Y,ft||null)}}}function R(N,z,Z){const X=e.buildingsMap.get(N),H=X&&z&&X.walls&&X.walls.get(z)||X&&X.mainFacade;if(!X||!H){r.showToast("Esta pared no admite foto de vista previa");return}const Y=new FileReader;Y.onload=()=>{const ft=Y.result,V=new Image;V.onload=()=>{const ot=Jm(V,H.width,H.height);H.overlayMesh.material=ot,H.overlayMesh.visible=!0,H.decGroup&&(H.decGroup.visible=!1),H.hasPhoto=!0,H.photoDataUrl=ft,r.openInspector(X,H),r.showToast(`Foto aplicada en ${X.data.id} (${H.label})`)},V.src=ft},Y.readAsDataURL(Z)}function S(N,z){const Z=e.buildingsMap.get(N),X=Z&&z&&Z.walls&&Z.walls.get(z)||Z&&Z.mainFacade;!Z||!X||(X.overlayMesh.visible=!1,X.decGroup&&(X.decGroup.visible=!0),X.hasPhoto=!1,X.photoDataUrl=null,r.openInspector(Z,X),r.showToast(`Restaurado acabado original en ${Z.data.id}`))}function v(N){const z=e.buildingsMap.get(N);if(!(!z||!t)){if(z.customFocus){const Z=z.customFocus,X=Math.atan2(-(Z.lookX-Z.x),-(Z.lookZ-Z.z));t.teleport(Z.x,Z.z,X,Z.pitch??.16,!0)}else if(z.mainFacade){const Z=z.mainFacade,X=Math.max(10,Math.min(20,Z.width*1.12)),H=Z.midX+Z.nx*X,Y=Z.midZ+Z.nz*X,ft=Math.atan2(-(Z.midX-H),-(Z.midZ-Y));t.teleport(H,Y,ft,.08,!0)}else t.teleport(z.centerX+12,z.centerZ+12,null,.04,!0);r.setModeActive(t.state.mode)}}const E=Og();l.add(E.group),t=Lg(h,i,y.getElevation,e.isBlocked,M.spawn,b,{character:E,onModeChange:(N,z)=>{r.setModeActive(N),z&&r.showToast(N==="third"?"Vista: 3ª persona (tecla V)":"Vista: 1ª persona (tecla V)")}});const L=document.getElementById("minimap-canvas");n=zg(L,M,(N,z)=>{t.teleport(N,z,null,null,!1),r.showToast("Desplazado al punto seleccionado en el mapa")}),window.addEventListener("resize",()=>{h.aspect=window.innerWidth/window.innerHeight,h.updateProjectionMatrix(),a.setSize(window.innerWidth,window.innerHeight)}),r.setProgress(100,"¡Listo para pasear!"),r.finishLoading(M.pois);function F(N,z){let Z="Ligüerre de Ara",X=1/0;for(const H of M.pois){const Y=Math.hypot(N-H.x,z-H.z);Y<X&&(X=Y,Z=H.name)}return X>180?"Entorno del valle":Z}window.__LIGUERRE__={villageMeta:M.meta,buildingsCount:M.buildings.length,treesCount:M.trees.length,selectBuilding(N,z=null){w(N,z)},focusBuilding(N){w(N,null),v(N)},selectFirstResidential(){const N=M.buildings.find(z=>z.use==="1_residential")||M.buildings[0];return N&&w(N.id),N?N.id:null},setMode(N){t.setMode(N),r.setModeActive(t.state.mode)},getState(){return{mode:t.state.mode,x:Math.round(t.state.pos.x*10)/10,y:Math.round((t.state.pos.y+y.originY)*10)/10,z:Math.round(t.state.pos.z*10)/10,charYaw:Math.round(t.state.charYaw*1e3)/1e3,cameraDist:Math.round(t.state.currentCamDist*100)/100,characterVisible:E.group.visible,selectedBuildingId:s}}};let O=performance.now(),k=0;function B(N){requestAnimationFrame(B);const z=Math.min(.05,(N-O)*.001);if(O=N,t.update(z),d.mesh.position.copy(h.position),k+=z,k>.08){k=0;const Z=t.state.pos.x,X=t.state.pos.z,H=t.state.pos.y+y.originY;r.updateTelemetry(H,t.getHeadingDegrees(),t.state.mode,F(Z,X)),n.render(Z,X,t.state.yaw,s)}a.render(l,h)}requestAnimationFrame(B)}kg().catch(i=>{console.error("Error inicializando Ligüerre de Ara 3D:",i);const t=document.getElementById("loading-status");t&&(t.textContent=`Error al cargar la escena: ${i.message}`)});
