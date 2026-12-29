(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Da="174",b0=0,ic=1,T0=2,Ll=1,Ul=2,ti=3,_i=0,wn=1,Ye=2,pi=0,co=1,oc=2,sc=3,rc=4,E0=5,Li=100,A0=101,C0=102,R0=103,P0=104,D0=200,I0=201,L0=202,U0=203,Hr=204,kr=205,F0=206,N0=207,O0=208,z0=209,B0=210,G0=211,H0=212,k0=213,V0=214,Vr=0,Wr=1,Xr=2,ho=3,Yr=4,$r=5,qr=6,Zr=7,Fl=0,W0=1,X0=2,mi=0,Y0=1,$0=2,q0=3,Nl=4,Z0=5,J0=6,K0=7,Ol=300,fo=301,po=302,Jr=303,Kr=304,ks=306,Go=1e3,Ni=1001,jr=1002,Dn=1003,j0=1004,Ko=1005,kn=1006,js=1007,Oi=1008,ii=1009,zl=1010,Bl=1011,Ho=1012,Ia=1013,zi=1014,Vn=1015,Yo=1016,La=1017,Ua=1018,mo=1020,Gl=35902,Hl=1021,kl=1022,Gn=1023,Vl=1024,Wl=1025,lo=1026,go=1027,Fa=1028,Na=1029,Xl=1030,Oa=1031,za=1033,Rs=33776,Ps=33777,Ds=33778,Is=33779,Qr=35840,ta=35841,ea=35842,na=35843,ia=36196,oa=37492,sa=37496,ra=37808,aa=37809,ca=37810,la=37811,ua=37812,da=37813,ha=37814,fa=37815,pa=37816,ma=37817,ga=37818,xa=37819,_a=37820,va=37821,Ls=36492,Ma=36494,Sa=36495,Yl=36283,ya=36284,wa=36285,ba=36286,Q0=3200,tu=3201,$l=0,eu=1,fi="",Ge="srgb",xo="srgb-linear",Ns="linear",We="srgb",Vi=7680,ac=519,nu=512,iu=513,ou=514,ql=515,su=516,ru=517,au=518,cu=519,cc=35044,lc="300 es",ei=2e3,Os=2001;class Mo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const o=n[t];if(o!==void 0){const s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const o=n.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,t);t.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Us=Math.PI/180,Ta=180/Math.PI;function So(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function Ie(i,t,e){return Math.max(t,Math.min(e,i))}function lu(i,t){return(i%t+t)%t}function Qs(i,t,e){return(1-e)*i+e*t}function Ao(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function En(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Zt{constructor(t=0,e=0){Zt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6],this.y=o[1]*e+o[4]*n+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),o=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*o+t.x,this.y=s*o+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Re{constructor(t,e,n,o,s,r,a,l,u){Re.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,l,u)}set(t,e,n,o,s,r,a,l,u){const d=this.elements;return d[0]=t,d[1]=o,d[2]=a,d[3]=e,d[4]=s,d[5]=l,d[6]=n,d[7]=r,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[3],l=n[6],u=n[1],d=n[4],h=n[7],c=n[2],f=n[5],g=n[8],x=o[0],m=o[3],p=o[6],S=o[1],M=o[4],v=o[7],A=o[2],w=o[5],E=o[8];return s[0]=r*x+a*S+l*A,s[3]=r*m+a*M+l*w,s[6]=r*p+a*v+l*E,s[1]=u*x+d*S+h*A,s[4]=u*m+d*M+h*w,s[7]=u*p+d*v+h*E,s[2]=c*x+f*S+g*A,s[5]=c*m+f*M+g*w,s[8]=c*p+f*v+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],u=t[7],d=t[8];return e*r*d-e*a*u-n*s*d+n*a*l+o*s*u-o*r*l}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],u=t[7],d=t[8],h=d*r-a*u,c=a*l-d*s,f=u*s-r*l,g=e*h+n*c+o*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=h*x,t[1]=(o*u-d*n)*x,t[2]=(a*n-o*r)*x,t[3]=c*x,t[4]=(d*e-o*l)*x,t[5]=(o*s-a*e)*x,t[6]=f*x,t[7]=(n*l-u*e)*x,t[8]=(r*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,o,s,r,a){const l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*r+u*a)+r+t,-o*u,o*l,-o*(-u*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(tr.makeScale(t,e)),this}rotate(t){return this.premultiply(tr.makeRotation(-t)),this}translate(t,e){return this.premultiply(tr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<9;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const tr=new Re;function Zl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uu(){const i=ko("canvas");return i.style.display="block",i}const uc={};function Pi(i){i in uc||(uc[i]=!0,console.warn(i))}function du(i,t,e){return new Promise(function(n,o){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function hu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function fu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const dc=new Re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hc=new Re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pu(){const i={enabled:!0,workingColorSpace:xo,spaces:{},convert:function(o,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===We&&(o.r=ni(o.r),o.g=ni(o.g),o.b=ni(o.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===We&&(o.r=uo(o.r),o.g=uo(o.g),o.b=uo(o.b))),o},fromWorkingColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},toWorkingColorSpace:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===fi?Ns:this.spaces[o].transfer},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,r){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xo]:{primaries:t,whitePoint:n,transfer:Ns,toXYZ:dc,fromXYZ:hc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:We,toXYZ:dc,fromXYZ:hc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),i}const Be=pu();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function uo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Wi;class mu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Wi===void 0&&(Wi=ko("canvas")),Wi.width=t.width,Wi.height=t.height;const n=Wi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Wi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ko("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const o=n.getImageData(0,0,t.width,t.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=ni(s[r]/255)*255;return n.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gu=0;class Ba{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=So(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(er(o[r].image)):s.push(er(o[r]))}else s=er(o);n.url=s}return e||(t.images[this.uuid]=n),n}}function er(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xu=0;class fn extends Mo{constructor(t=fn.DEFAULT_IMAGE,e=fn.DEFAULT_MAPPING,n=Ni,o=Ni,s=kn,r=Oi,a=Gn,l=ii,u=fn.DEFAULT_ANISOTROPY,d=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=So(),this.name="",this.source=new Ba(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ol)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Go:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case jr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Go:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case jr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Ol;fn.DEFAULT_ANISOTROPY=1;class Xe{constructor(t=0,e=0,n=0,o=1){Xe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,o){return this.x=t,this.y=e,this.z=n,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*o+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*o+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*o+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*o+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,o,s;const l=t.elements,u=l[0],d=l[4],h=l[8],c=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(d-c)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+c)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(u+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(u+1)/2,v=(f+1)/2,A=(p+1)/2,w=(d+c)/4,E=(h+x)/4,P=(g+m)/4;return M>v&&M>A?M<.01?(n=0,o=.707106781,s=.707106781):(n=Math.sqrt(M),o=w/n,s=E/n):v>A?v<.01?(n=.707106781,o=0,s=.707106781):(o=Math.sqrt(v),n=w/o,s=P/o):A<.01?(n=.707106781,o=.707106781,s=0):(s=Math.sqrt(A),n=E/s,o=P/s),this.set(n,o,s,e),this}let S=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(c-d)*(c-d));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(h-x)/S,this.z=(c-d)/S,this.w=Math.acos((u+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this.w=Ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this.w=Ie(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _u extends Mo{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e);const o={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new fn(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const o=Object.assign({},t.textures[e].image);this.textures[e].source=new Ba(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bi extends _u{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Jl extends fn{constructor(t=null,e=1,n=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class vu extends fn{constructor(t=null,e=1,n=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yo{constructor(t=0,e=0,n=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=o}static slerpFlat(t,e,n,o,s,r,a){let l=n[o+0],u=n[o+1],d=n[o+2],h=n[o+3];const c=s[r+0],f=s[r+1],g=s[r+2],x=s[r+3];if(a===0){t[e+0]=l,t[e+1]=u,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=c,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==c||u!==f||d!==g){let m=1-a;const p=l*c+u*f+d*g+h*x,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const A=Math.sqrt(M),w=Math.atan2(A,p*S);m=Math.sin(m*w)/A,a=Math.sin(a*w)/A}const v=a*S;if(l=l*m+c*v,u=u*m+f*v,d=d*m+g*v,h=h*m+x*v,m===1-a){const A=1/Math.sqrt(l*l+u*u+d*d+h*h);l*=A,u*=A,d*=A,h*=A}}t[e]=l,t[e+1]=u,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,o,s,r){const a=n[o],l=n[o+1],u=n[o+2],d=n[o+3],h=s[r],c=s[r+1],f=s[r+2],g=s[r+3];return t[e]=a*g+d*h+l*f-u*c,t[e+1]=l*g+d*c+u*h-a*f,t[e+2]=u*g+d*f+a*c-l*h,t[e+3]=d*g-a*h-l*c-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,o){return this._x=t,this._y=e,this._z=n,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,o=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,u=a(n/2),d=a(o/2),h=a(s/2),c=l(n/2),f=l(o/2),g=l(s/2);switch(r){case"XYZ":this._x=c*d*h+u*f*g,this._y=u*f*h-c*d*g,this._z=u*d*g+c*f*h,this._w=u*d*h-c*f*g;break;case"YXZ":this._x=c*d*h+u*f*g,this._y=u*f*h-c*d*g,this._z=u*d*g-c*f*h,this._w=u*d*h+c*f*g;break;case"ZXY":this._x=c*d*h-u*f*g,this._y=u*f*h+c*d*g,this._z=u*d*g+c*f*h,this._w=u*d*h-c*f*g;break;case"ZYX":this._x=c*d*h-u*f*g,this._y=u*f*h+c*d*g,this._z=u*d*g-c*f*h,this._w=u*d*h+c*f*g;break;case"YZX":this._x=c*d*h+u*f*g,this._y=u*f*h+c*d*g,this._z=u*d*g-c*f*h,this._w=u*d*h-c*f*g;break;case"XZY":this._x=c*d*h-u*f*g,this._y=u*f*h-c*d*g,this._z=u*d*g+c*f*h,this._w=u*d*h+c*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,o=Math.sin(n);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],o=e[4],s=e[8],r=e[1],a=e[5],l=e[9],u=e[2],d=e[6],h=e[10],c=n+a+h;if(c>0){const f=.5/Math.sqrt(c+1);this._w=.25/f,this._x=(d-l)*f,this._y=(s-u)*f,this._z=(r-o)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(d-l)/f,this._x=.25*f,this._y=(o+r)/f,this._z=(s+u)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(s-u)/f,this._x=(o+r)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(r-o)/f,this._x=(s+u)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const o=Math.min(1,e/n);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,o=t._y,s=t._z,r=t._w,a=e._x,l=e._y,u=e._z,d=e._w;return this._x=n*d+r*a+o*u-s*l,this._y=o*d+r*l+s*a-n*u,this._z=s*d+r*u+n*l-o*a,this._w=r*d-n*a-o*l-s*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,o=this._y,s=this._z,r=this._w;let a=r*t._w+n*t._x+o*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=o,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*o+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const u=Math.sqrt(l),d=Math.atan2(u,a),h=Math.sin((1-e)*d)/u,c=Math.sin(e*d)/u;return this._w=r*h+this._w*c,this._x=n*h+this._x*c,this._y=o*h+this._y*c,this._z=s*h+this._z*c,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),o=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(t=0,e=0,n=0){Z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*o,this.y=s[1]*e+s[4]*n+s[7]*o,this.z=s[2]*e+s[5]*n+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*o+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*o+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*o+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,o=this.z,s=t.x,r=t.y,a=t.z,l=t.w,u=2*(r*o-a*n),d=2*(a*e-s*o),h=2*(s*n-r*e);return this.x=e+l*u+r*h-a*d,this.y=n+l*d+a*u-s*h,this.z=o+l*h+s*d-r*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*o,this.y=s[1]*e+s[5]*n+s[9]*o,this.z=s[2]*e+s[6]*n+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,o=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=o*l-s*a,this.y=s*r-n*l,this.z=n*a-o*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nr.copy(this).projectOnVector(t),this.sub(nr)}reflect(t){return this.sub(nr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,o=this.z-t.z;return e*e+n*n+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const o=Math.sin(e)*t;return this.x=o*Math.sin(n),this.y=Math.cos(e)*t,this.z=o*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const nr=new Z,fc=new yo;class Mi{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,On):On.fromBufferAttribute(s,r),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jo.copy(n.boundingBox)),jo.applyMatrix4(t.matrixWorld),this.union(jo)}const o=t.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Co),Qo.subVectors(this.max,Co),Xi.subVectors(t.a,Co),Yi.subVectors(t.b,Co),$i.subVectors(t.c,Co),ai.subVectors(Yi,Xi),ci.subVectors($i,Yi),bi.subVectors(Xi,$i);let e=[0,-ai.z,ai.y,0,-ci.z,ci.y,0,-bi.z,bi.y,ai.z,0,-ai.x,ci.z,0,-ci.x,bi.z,0,-bi.x,-ai.y,ai.x,0,-ci.y,ci.x,0,-bi.y,bi.x,0];return!ir(e,Xi,Yi,$i,Qo)||(e=[1,0,0,0,1,0,0,0,1],!ir(e,Xi,Yi,$i,Qo))?!1:(ts.crossVectors(ai,ci),e=[ts.x,ts.y,ts.z],ir(e,Xi,Yi,$i,Qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Zn=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],On=new Z,jo=new Mi,Xi=new Z,Yi=new Z,$i=new Z,ai=new Z,ci=new Z,bi=new Z,Co=new Z,Qo=new Z,ts=new Z,Ti=new Z;function ir(i,t,e,n,o){for(let s=0,r=i.length-3;s<=r;s+=3){Ti.fromArray(i,s);const a=o.x*Math.abs(Ti.x)+o.y*Math.abs(Ti.y)+o.z*Math.abs(Ti.z),l=t.dot(Ti),u=e.dot(Ti),d=n.dot(Ti);if(Math.max(-Math.max(l,u,d),Math.min(l,u,d))>a)return!1}return!0}const Mu=new Mi,Ro=new Z,or=new Z;class wo{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Mu.setFromPoints(t).getCenter(n);let o=0;for(let s=0,r=t.length;s<r;s++)o=Math.max(o,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ro.subVectors(t,this.center);const e=Ro.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),o=(n-this.radius)*.5;this.center.addScaledVector(Ro,o/n),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(or.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ro.copy(t.center).add(or)),this.expandByPoint(Ro.copy(t.center).sub(or))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Jn=new Z,sr=new Z,es=new Z,li=new Z,rr=new Z,ns=new Z,ar=new Z;class Ga{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,o){sr.copy(t).add(e).multiplyScalar(.5),es.copy(e).sub(t).normalize(),li.copy(this.origin).sub(sr);const s=t.distanceTo(e)*.5,r=-this.direction.dot(es),a=li.dot(this.direction),l=-li.dot(es),u=li.lengthSq(),d=Math.abs(1-r*r);let h,c,f,g;if(d>0)if(h=r*l-a,c=r*a-l,g=s*d,h>=0)if(c>=-g)if(c<=g){const x=1/d;h*=x,c*=x,f=h*(h+r*c+2*a)+c*(r*h+c+2*l)+u}else c=s,h=Math.max(0,-(r*c+a)),f=-h*h+c*(c+2*l)+u;else c=-s,h=Math.max(0,-(r*c+a)),f=-h*h+c*(c+2*l)+u;else c<=-g?(h=Math.max(0,-(-r*s+a)),c=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+c*(c+2*l)+u):c<=g?(h=0,c=Math.min(Math.max(-s,-l),s),f=c*(c+2*l)+u):(h=Math.max(0,-(r*s+a)),c=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+c*(c+2*l)+u);else c=r>0?-s:s,h=Math.max(0,-(r*c+a)),f=-h*h+c*(c+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),o&&o.copy(sr).addScaledVector(es,c),f}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);const n=Jn.dot(this.direction),o=Jn.dot(Jn)-n*n,s=t.radius*t.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,o,s,r,a,l;const u=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,c=this.origin;return u>=0?(n=(t.min.x-c.x)*u,o=(t.max.x-c.x)*u):(n=(t.max.x-c.x)*u,o=(t.min.x-c.x)*u),d>=0?(s=(t.min.y-c.y)*d,r=(t.max.y-c.y)*d):(s=(t.max.y-c.y)*d,r=(t.min.y-c.y)*d),n>r||s>o||((s>n||isNaN(n))&&(n=s),(r<o||isNaN(o))&&(o=r),h>=0?(a=(t.min.z-c.z)*h,l=(t.max.z-c.z)*h):(a=(t.max.z-c.z)*h,l=(t.min.z-c.z)*h),n>l||a>o)||((a>n||n!==n)&&(n=a),(l<o||o!==o)&&(o=l),o<0)?null:this.at(n>=0?n:o,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,o,s){rr.subVectors(e,t),ns.subVectors(n,t),ar.crossVectors(rr,ns);let r=this.direction.dot(ar),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;li.subVectors(this.origin,t);const l=a*this.direction.dot(ns.crossVectors(li,ns));if(l<0)return null;const u=a*this.direction.dot(rr.cross(li));if(u<0||l+u>r)return null;const d=-a*li.dot(ar);return d<0?null:this.at(d/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ve{constructor(t,e,n,o,s,r,a,l,u,d,h,c,f,g,x,m){Ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,l,u,d,h,c,f,g,x,m)}set(t,e,n,o,s,r,a,l,u,d,h,c,f,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=o,p[1]=s,p[5]=r,p[9]=a,p[13]=l,p[2]=u,p[6]=d,p[10]=h,p[14]=c,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ve().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,o=1/qi.setFromMatrixColumn(t,0).length(),s=1/qi.setFromMatrixColumn(t,1).length(),r=1/qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*o,e[1]=n[1]*o,e[2]=n[2]*o,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,o=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(o),u=Math.sin(o),d=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const c=r*d,f=r*h,g=a*d,x=a*h;e[0]=l*d,e[4]=-l*h,e[8]=u,e[1]=f+g*u,e[5]=c-x*u,e[9]=-a*l,e[2]=x-c*u,e[6]=g+f*u,e[10]=r*l}else if(t.order==="YXZ"){const c=l*d,f=l*h,g=u*d,x=u*h;e[0]=c+x*a,e[4]=g*a-f,e[8]=r*u,e[1]=r*h,e[5]=r*d,e[9]=-a,e[2]=f*a-g,e[6]=x+c*a,e[10]=r*l}else if(t.order==="ZXY"){const c=l*d,f=l*h,g=u*d,x=u*h;e[0]=c-x*a,e[4]=-r*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*d,e[9]=x-c*a,e[2]=-r*u,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const c=r*d,f=r*h,g=a*d,x=a*h;e[0]=l*d,e[4]=g*u-f,e[8]=c*u+x,e[1]=l*h,e[5]=x*u+c,e[9]=f*u-g,e[2]=-u,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const c=r*l,f=r*u,g=a*l,x=a*u;e[0]=l*d,e[4]=x-c*h,e[8]=g*h+f,e[1]=h,e[5]=r*d,e[9]=-a*d,e[2]=-u*d,e[6]=f*h+g,e[10]=c-x*h}else if(t.order==="XZY"){const c=r*l,f=r*u,g=a*l,x=a*u;e[0]=l*d,e[4]=-h,e[8]=u*d,e[1]=c*h+x,e[5]=r*d,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*d,e[10]=x*h+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Su,t,yu)}lookAt(t,e,n){const o=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),ui.crossVectors(n,Cn),ui.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),ui.crossVectors(n,Cn)),ui.normalize(),is.crossVectors(Cn,ui),o[0]=ui.x,o[4]=is.x,o[8]=Cn.x,o[1]=ui.y,o[5]=is.y,o[9]=Cn.y,o[2]=ui.z,o[6]=is.z,o[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[4],l=n[8],u=n[12],d=n[1],h=n[5],c=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],S=n[3],M=n[7],v=n[11],A=n[15],w=o[0],E=o[4],P=o[8],y=o[12],_=o[1],b=o[5],I=o[9],U=o[13],F=o[2],V=o[6],B=o[10],N=o[14],z=o[3],X=o[7],$=o[11],H=o[15];return s[0]=r*w+a*_+l*F+u*z,s[4]=r*E+a*b+l*V+u*X,s[8]=r*P+a*I+l*B+u*$,s[12]=r*y+a*U+l*N+u*H,s[1]=d*w+h*_+c*F+f*z,s[5]=d*E+h*b+c*V+f*X,s[9]=d*P+h*I+c*B+f*$,s[13]=d*y+h*U+c*N+f*H,s[2]=g*w+x*_+m*F+p*z,s[6]=g*E+x*b+m*V+p*X,s[10]=g*P+x*I+m*B+p*$,s[14]=g*y+x*U+m*N+p*H,s[3]=S*w+M*_+v*F+A*z,s[7]=S*E+M*b+v*V+A*X,s[11]=S*P+M*I+v*B+A*$,s[15]=S*y+M*U+v*N+A*H,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],o=t[8],s=t[12],r=t[1],a=t[5],l=t[9],u=t[13],d=t[2],h=t[6],c=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*l*h-o*u*h-s*a*c+n*u*c+o*a*f-n*l*f)+x*(+e*l*f-e*u*c+s*r*c-o*r*f+o*u*d-s*l*d)+m*(+e*u*h-e*a*f-s*r*h+n*r*f+s*a*d-n*u*d)+p*(-o*a*d-e*l*h+e*a*c+o*r*h-n*r*c+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],u=t[7],d=t[8],h=t[9],c=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],S=h*m*u-x*c*u+x*l*f-a*m*f-h*l*p+a*c*p,M=g*c*u-d*m*u-g*l*f+r*m*f+d*l*p-r*c*p,v=d*x*u-g*h*u+g*a*f-r*x*f-d*a*p+r*h*p,A=g*h*l-d*x*l-g*a*c+r*x*c+d*a*m-r*h*m,w=e*S+n*M+o*v+s*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return t[0]=S*E,t[1]=(x*c*s-h*m*s-x*o*f+n*m*f+h*o*p-n*c*p)*E,t[2]=(a*m*s-x*l*s+x*o*u-n*m*u-a*o*p+n*l*p)*E,t[3]=(h*l*s-a*c*s-h*o*u+n*c*u+a*o*f-n*l*f)*E,t[4]=M*E,t[5]=(d*m*s-g*c*s+g*o*f-e*m*f-d*o*p+e*c*p)*E,t[6]=(g*l*s-r*m*s-g*o*u+e*m*u+r*o*p-e*l*p)*E,t[7]=(r*c*s-d*l*s+d*o*u-e*c*u-r*o*f+e*l*f)*E,t[8]=v*E,t[9]=(g*h*s-d*x*s-g*n*f+e*x*f+d*n*p-e*h*p)*E,t[10]=(r*x*s-g*a*s+g*n*u-e*x*u-r*n*p+e*a*p)*E,t[11]=(d*a*s-r*h*s-d*n*u+e*h*u+r*n*f-e*a*f)*E,t[12]=A*E,t[13]=(d*x*o-g*h*o+g*n*c-e*x*c-d*n*m+e*h*m)*E,t[14]=(g*a*o-r*x*o-g*n*l+e*x*l+r*n*m-e*a*m)*E,t[15]=(r*h*o-d*a*o+d*n*l-e*h*l-r*n*c+e*a*c)*E,this}scale(t){const e=this.elements,n=t.x,o=t.y,s=t.z;return e[0]*=n,e[4]*=o,e[8]*=s,e[1]*=n,e[5]*=o,e[9]*=s,e[2]*=n,e[6]*=o,e[10]*=s,e[3]*=n,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,o))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),o=Math.sin(e),s=1-n,r=t.x,a=t.y,l=t.z,u=s*r,d=s*a;return this.set(u*r+n,u*a-o*l,u*l+o*a,0,u*a+o*l,d*a+n,d*l-o*r,0,u*l-o*a,d*l+o*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,o,s,r){return this.set(1,n,s,0,t,1,r,0,e,o,1,0,0,0,0,1),this}compose(t,e,n){const o=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,u=s+s,d=r+r,h=a+a,c=s*u,f=s*d,g=s*h,x=r*d,m=r*h,p=a*h,S=l*u,M=l*d,v=l*h,A=n.x,w=n.y,E=n.z;return o[0]=(1-(x+p))*A,o[1]=(f+v)*A,o[2]=(g-M)*A,o[3]=0,o[4]=(f-v)*w,o[5]=(1-(c+p))*w,o[6]=(m+S)*w,o[7]=0,o[8]=(g+M)*E,o[9]=(m-S)*E,o[10]=(1-(c+x))*E,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,n){const o=this.elements;let s=qi.set(o[0],o[1],o[2]).length();const r=qi.set(o[4],o[5],o[6]).length(),a=qi.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],zn.copy(this);const u=1/s,d=1/r,h=1/a;return zn.elements[0]*=u,zn.elements[1]*=u,zn.elements[2]*=u,zn.elements[4]*=d,zn.elements[5]*=d,zn.elements[6]*=d,zn.elements[8]*=h,zn.elements[9]*=h,zn.elements[10]*=h,e.setFromRotationMatrix(zn),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,o,s,r,a=ei){const l=this.elements,u=2*s/(e-t),d=2*s/(n-o),h=(e+t)/(e-t),c=(n+o)/(n-o);let f,g;if(a===ei)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===Os)f=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,o,s,r,a=ei){const l=this.elements,u=1/(e-t),d=1/(n-o),h=1/(r-s),c=(e+t)*u,f=(n+o)*d;let g,x;if(a===ei)g=(r+s)*h,x=-2*h;else if(a===Os)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-c,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<16;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const qi=new Z,zn=new Ve,Su=new Z(0,0,0),yu=new Z(1,1,1),ui=new Z,is=new Z,Cn=new Z,pc=new Ve,mc=new yo;class Xn{constructor(t=0,e=0,n=0,o=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,o=this._order){return this._x=t,this._y=e,this._z=n,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const o=t.elements,s=o[0],r=o[4],a=o[8],l=o[1],u=o[5],d=o[9],h=o[2],c=o[6],f=o[10];switch(e){case"XYZ":this._y=Math.asin(Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(c,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ie(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mc.setFromEuler(this),this.setFromQuaternion(mc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class Ha{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wu=0;const gc=new Z,Zi=new yo,Kn=new Ve,os=new Z,Po=new Z,bu=new Z,Tu=new yo,xc=new Z(1,0,0),_c=new Z(0,1,0),vc=new Z(0,0,1),Mc={type:"added"},Eu={type:"removed"},Ji={type:"childadded",child:null},cr={type:"childremoved",child:null};class rn extends Mo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();const t=new Z,e=new Xn,n=new yo,o=new Z(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Re}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(xc,t)}rotateY(t){return this.rotateOnAxis(_c,t)}rotateZ(t){return this.rotateOnAxis(vc,t)}translateOnAxis(t,e){return gc.copy(t).applyQuaternion(this.quaternion),this.position.add(gc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xc,t)}translateY(t){return this.translateOnAxis(_c,t)}translateZ(t){return this.translateOnAxis(vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?os.copy(t):os.set(t,e,n);const o=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Po,os,this.up):Kn.lookAt(os,Po,this.up),this.quaternion.setFromRotationMatrix(Kn),o&&(Kn.extractRotation(o.matrixWorld),Zi.setFromRotationMatrix(Kn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mc),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Eu),cr.child=t,this.dispatchEvent(cr),cr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mc),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,o=this.children.length;n<o;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,t,bu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,Tu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,d=l.length;u<d;u++){const h=l[u];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(t.materials,this.material[l]));o.material=a}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];o.animations.push(s(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),u=r(t.textures),d=r(t.images),h=r(t.shapes),c=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),c.length>0&&(n.skeletons=c),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=o,n;function r(a){const l=[];for(const u in a){const d=a[u];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const o=t.children[n];this.add(o.clone())}return this}}rn.DEFAULT_UP=new Z(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bn=new Z,jn=new Z,lr=new Z,Qn=new Z,Ki=new Z,ji=new Z,Sc=new Z,ur=new Z,dr=new Z,hr=new Z,fr=new Xe,pr=new Xe,mr=new Xe;class Un{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,o){o.subVectors(n,e),Bn.subVectors(t,e),o.cross(Bn);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,e,n,o,s){Bn.subVectors(o,e),jn.subVectors(n,e),lr.subVectors(t,e);const r=Bn.dot(Bn),a=Bn.dot(jn),l=Bn.dot(lr),u=jn.dot(jn),d=jn.dot(lr),h=r*u-a*a;if(h===0)return s.set(0,0,0),null;const c=1/h,f=(u*l-a*d)*c,g=(r*d-a*l)*c;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,o){return this.getBarycoord(t,e,n,o,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,o,s,r,a,l){return this.getBarycoord(t,e,n,o,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qn.x),l.addScaledVector(r,Qn.y),l.addScaledVector(a,Qn.z),l)}static getInterpolatedAttribute(t,e,n,o,s,r){return fr.setScalar(0),pr.setScalar(0),mr.setScalar(0),fr.fromBufferAttribute(t,e),pr.fromBufferAttribute(t,n),mr.fromBufferAttribute(t,o),r.setScalar(0),r.addScaledVector(fr,s.x),r.addScaledVector(pr,s.y),r.addScaledVector(mr,s.z),r}static isFrontFacing(t,e,n,o){return Bn.subVectors(n,e),jn.subVectors(t,e),Bn.cross(jn).dot(o)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,o){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,n,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Bn.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,o,s){return Un.getInterpolation(t,this.a,this.b,this.c,e,n,o,s)}containsPoint(t){return Un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,o=this.b,s=this.c;let r,a;Ki.subVectors(o,n),ji.subVectors(s,n),ur.subVectors(t,n);const l=Ki.dot(ur),u=ji.dot(ur);if(l<=0&&u<=0)return e.copy(n);dr.subVectors(t,o);const d=Ki.dot(dr),h=ji.dot(dr);if(d>=0&&h<=d)return e.copy(o);const c=l*h-d*u;if(c<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(n).addScaledVector(Ki,r);hr.subVectors(t,s);const f=Ki.dot(hr),g=ji.dot(hr);if(g>=0&&f<=g)return e.copy(s);const x=f*u-l*g;if(x<=0&&u>=0&&g<=0)return a=u/(u-g),e.copy(n).addScaledVector(ji,a);const m=d*g-f*h;if(m<=0&&h-d>=0&&f-g>=0)return Sc.subVectors(s,o),a=(h-d)/(h-d+(f-g)),e.copy(o).addScaledVector(Sc,a);const p=1/(m+x+c);return r=x*p,a=c*p,e.copy(n).addScaledVector(Ki,r).addScaledVector(ji,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Kl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},ss={h:0,s:0,l:0};function gr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class De{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.toWorkingColorSpace(this,e),this}setRGB(t,e,n,o=Be.workingColorSpace){return this.r=t,this.g=e,this.b=n,Be.toWorkingColorSpace(this,o),this}setHSL(t,e,n,o=Be.workingColorSpace){if(t=lu(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=gr(r,s,t+1/3),this.g=gr(r,s,t),this.b=gr(r,s,t-1/3)}return Be.toWorkingColorSpace(this,o),this}setStyle(t,e=Ge){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){const n=Kl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=uo(t.r),this.g=uo(t.g),this.b=uo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return Be.fromWorkingColorSpace(vn.copy(this),t),Math.round(Ie(vn.r*255,0,255))*65536+Math.round(Ie(vn.g*255,0,255))*256+Math.round(Ie(vn.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.fromWorkingColorSpace(vn.copy(this),e);const n=vn.r,o=vn.g,s=vn.b,r=Math.max(n,o,s),a=Math.min(n,o,s);let l,u;const d=(a+r)/2;if(a===r)l=0,u=0;else{const h=r-a;switch(u=d<=.5?h/(r+a):h/(2-r-a),r){case n:l=(o-s)/h+(o<s?6:0);break;case o:l=(s-n)/h+2;break;case s:l=(n-o)/h+4;break}l/=6}return t.h=l,t.s=u,t.l=d,t}getRGB(t,e=Be.workingColorSpace){return Be.fromWorkingColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=Ge){Be.fromWorkingColorSpace(vn.copy(this),t);const e=vn.r,n=vn.g,o=vn.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(o*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(ss);const n=Qs(di.h,ss.h,e),o=Qs(di.s,ss.s,e),s=Qs(di.l,ss.l,e);return this.setHSL(n,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*o,this.g=s[1]*e+s[4]*n+s[7]*o,this.b=s[2]*e+s[5]*n+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new De;De.NAMES=Kl;let Au=0;class bo extends Mo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=So(),this.name="",this.type="Material",this.blending=co,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hr,this.blendDst=kr,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(n):o&&o.isVector3&&n&&n.isVector3?o.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==co&&(n.blending=this.blending),this.side!==_i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Hr&&(n.blendSrc=this.blendSrc),this.blendDst!==kr&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ho&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ac&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function o(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(e){const s=o(t.textures),r=o(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const o=e.length;n=new Array(o);for(let s=0;s!==o;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ka extends bo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const nn=new Z,rs=new Zt;let Cu=0;class Ae{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cc,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=e.array[n+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)rs.fromBufferAttribute(this,e),rs.applyMatrix3(t),this.setXY(e,rs.x,rs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ao(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=En(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ao(e,this.array)),e}setX(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ao(e,this.array)),e}setY(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ao(e,this.array)),e}setZ(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ao(e,this.array)),e}setW(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),n=En(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,o){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),n=En(n,this.array),o=En(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this}setXYZW(t,e,n,o,s){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),n=En(n,this.array),o=En(o,this.array),s=En(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==cc&&(t.usage=this.usage),t}}class jl extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ql extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ze extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ru=0;const Ln=new Ve,xr=new rn,Qi=new Z,Rn=new Mi,Do=new Mi,ln=new Z;class Ne extends Mo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zl(t)?Ql:jl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Re().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return xr.lookAt(t),xr.updateMatrix(),this.applyMatrix4(xr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let o=0,s=t.length;o<s;o++){const r=t[o];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ze(n,3))}else{const n=Math.min(t.length,e.count);for(let o=0;o<n;o++){const s=t[o];e.setXYZ(o,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,o=e.length;n<o;n++){const s=e[n];Rn.setFromBufferAttribute(s),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){const n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];Do.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Rn.min,Do.min),Rn.expandByPoint(ln),ln.addVectors(Rn.max,Do.max),Rn.expandByPoint(ln)):(Rn.expandByPoint(Do.min),Rn.expandByPoint(Do.max))}Rn.getCenter(n);let o=0;for(let s=0,r=t.count;s<r;s++)ln.fromBufferAttribute(t,s),o=Math.max(o,n.distanceToSquared(ln));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],l=this.morphTargetsRelative;for(let u=0,d=a.count;u<d;u++)ln.fromBufferAttribute(a,u),l&&(Qi.fromBufferAttribute(t,u),ln.add(Qi)),o=Math.max(o,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,o=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new Z,l[P]=new Z;const u=new Z,d=new Z,h=new Z,c=new Zt,f=new Zt,g=new Zt,x=new Z,m=new Z;function p(P,y,_){u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,y),h.fromBufferAttribute(n,_),c.fromBufferAttribute(s,P),f.fromBufferAttribute(s,y),g.fromBufferAttribute(s,_),d.sub(u),h.sub(u),f.sub(c),g.sub(c);const b=1/(f.x*g.y-g.x*f.y);isFinite(b)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(b),m.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(b),a[P].add(x),a[y].add(x),a[_].add(x),l[P].add(m),l[y].add(m),l[_].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,y=S.length;P<y;++P){const _=S[P],b=_.start,I=_.count;for(let U=b,F=b+I;U<F;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const M=new Z,v=new Z,A=new Z,w=new Z;function E(P){A.fromBufferAttribute(o,P),w.copy(A);const y=a[P];M.copy(y),M.sub(A.multiplyScalar(A.dot(y))).normalize(),v.crossVectors(w,y);const b=v.dot(l[P])<0?-1:1;r.setXYZW(P,M.x,M.y,M.z,b)}for(let P=0,y=S.length;P<y;++P){const _=S[P],b=_.start,I=_.count;for(let U=b,F=b+I;U<F;U+=3)E(t.getX(U+0)),E(t.getX(U+1)),E(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let c=0,f=n.count;c<f;c++)n.setXYZ(c,0,0,0);const o=new Z,s=new Z,r=new Z,a=new Z,l=new Z,u=new Z,d=new Z,h=new Z;if(t)for(let c=0,f=t.count;c<f;c+=3){const g=t.getX(c+0),x=t.getX(c+1),m=t.getX(c+2);o.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),d.subVectors(r,s),h.subVectors(o,s),d.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),u.fromBufferAttribute(n,m),a.add(d),l.add(d),u.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let c=0,f=e.count;c<f;c+=3)o.fromBufferAttribute(e,c+0),s.fromBufferAttribute(e,c+1),r.fromBufferAttribute(e,c+2),d.subVectors(r,s),h.subVectors(o,s),d.cross(h),n.setXYZ(c+0,d.x,d.y,d.z),n.setXYZ(c+1,d.x,d.y,d.z),n.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(a,l){const u=a.array,d=a.itemSize,h=a.normalized,c=new u.constructor(l.length*d);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*d;for(let p=0;p<d;p++)c[g++]=u[f++]}return new Ae(c,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ne,n=this.index.array,o=this.attributes;for(const a in o){const l=o[a],u=t(l,n);e.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let d=0,h=u.length;d<h;d++){const c=u[d],f=t(c,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const u=r[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const u=n[l];t.data.attributes[l]=u.toJSON(t.data)}const o={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],d=[];for(let h=0,c=u.length;h<c;h++){const f=u[h];d.push(f.toJSON(t.data))}d.length>0&&(o[l]=d,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const o=t.attributes;for(const u in o){const d=o[u];this.setAttribute(u,d.clone(e))}const s=t.morphAttributes;for(const u in s){const d=[],h=s[u];for(let c=0,f=h.length;c<f;c++)d.push(h[c].clone(e));this.morphAttributes[u]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let u=0,d=r.length;u<d;u++){const h=r[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yc=new Ve,Ei=new Ga,as=new wo,wc=new Z,cs=new Z,ls=new Z,us=new Z,_r=new Z,ds=new Z,bc=new Z,hs=new Z;class k extends rn{constructor(t=new Ne,e=new ka){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,o=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(o,t);const a=this.morphTargetInfluences;if(s&&a){ds.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const d=a[l],h=s[l];d!==0&&(_r.fromBufferAttribute(h,t),r?ds.addScaledVector(_r,d):ds.addScaledVector(_r.sub(e),d))}e.add(ds)}return e}raycast(t,e){const n=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),as.copy(n.boundingSphere),as.applyMatrix4(s),Ei.copy(t.ray).recast(t.near),!(as.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(as,wc)===null||Ei.origin.distanceToSquared(wc)>(t.far-t.near)**2))&&(yc.copy(s).invert(),Ei.copy(t.ray).applyMatrix4(yc),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,n){let o;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,c=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=c.length;g<x;g++){const m=c[g],p=r[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,A=M;v<A;v+=3){const w=a.getX(v),E=a.getX(v+1),P=a.getX(v+2);o=fs(this,p,t,n,u,d,h,w,E,P),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=m.materialIndex,e.push(o))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const S=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);o=fs(this,r,t,n,u,d,h,S,M,v),o&&(o.faceIndex=Math.floor(m/3),e.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=c.length;g<x;g++){const m=c[g],p=r[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,A=M;v<A;v+=3){const w=v,E=v+1,P=v+2;o=fs(this,p,t,n,u,d,h,w,E,P),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=m.materialIndex,e.push(o))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const S=m,M=m+1,v=m+2;o=fs(this,r,t,n,u,d,h,S,M,v),o&&(o.faceIndex=Math.floor(m/3),e.push(o))}}}}function Pu(i,t,e,n,o,s,r,a){let l;if(t.side===wn?l=n.intersectTriangle(r,s,o,!0,a):l=n.intersectTriangle(o,s,r,t.side===_i,a),l===null)return null;hs.copy(a),hs.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(hs);return u<e.near||u>e.far?null:{distance:u,point:hs.clone(),object:i}}function fs(i,t,e,n,o,s,r,a,l,u){i.getVertexPosition(a,cs),i.getVertexPosition(l,ls),i.getVertexPosition(u,us);const d=Pu(i,t,e,n,cs,ls,us,bc);if(d){const h=new Z;Un.getBarycoord(bc,cs,ls,us,h),o&&(d.uv=Un.getInterpolatedAttribute(o,a,l,u,h,new Zt)),s&&(d.uv1=Un.getInterpolatedAttribute(s,a,l,u,h,new Zt)),r&&(d.normal=Un.getInterpolatedAttribute(r,a,l,u,h,new Z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const c={a,b:l,c:u,normal:new Z,materialIndex:0};Un.getNormal(cs,ls,us,c.normal),d.face=c,d.barycoord=h}return d}class he extends Ne{constructor(t=1,e=1,n=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const l=[],u=[],d=[],h=[];let c=0,f=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,o,r,2),g("x","z","y",1,-1,t,n,-e,o,r,3),g("x","y","z",1,-1,t,e,n,o,s,4),g("x","y","z",-1,-1,t,e,-n,o,s,5),this.setIndex(l),this.setAttribute("position",new ze(u,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(h,2));function g(x,m,p,S,M,v,A,w,E,P,y){const _=v/E,b=A/P,I=v/2,U=A/2,F=w/2,V=E+1,B=P+1;let N=0,z=0;const X=new Z;for(let $=0;$<B;$++){const H=$*b-U;for(let Y=0;Y<V;Y++){const dt=Y*_-I;X[x]=dt*S,X[m]=H*M,X[p]=F,u.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[p]=w>0?1:-1,d.push(X.x,X.y,X.z),h.push(Y/E),h.push(1-$/P),N+=1}}for(let $=0;$<P;$++)for(let H=0;H<E;H++){const Y=c+H+V*$,dt=c+H+V*($+1),W=c+(H+1)+V*($+1),rt=c+(H+1)+V*$;l.push(Y,dt,rt),l.push(dt,W,rt),z+=6}a.addGroup(f,z,y),f+=z,c+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new he(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function _o(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const o=i[e][n];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=o.clone():Array.isArray(o)?t[e][n]=o.slice():t[e][n]=o}}return t}function Sn(i){const t={};for(let e=0;e<i.length;e++){const n=_o(i[e]);for(const o in n)t[o]=n[o]}return t}function Du(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function t0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}const Iu={clone:_o,merge:Sn};var Lu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class oi extends bo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lu,this.fragmentShader=Uu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_o(t.uniforms),this.uniformsGroups=Du(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?e.uniforms[o]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[o]={type:"m4",value:r.toArray()}:e.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const o in this.extensions)this.extensions[o]===!0&&(n[o]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class e0 extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hi=new Z,Tc=new Zt,Ec=new Zt;class Pn extends e0{constructor(t=50,e=1,n=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hi.x,hi.y).multiplyScalar(-t/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-t/hi.z)}getViewSize(t,e){return this.getViewBounds(t,Tc,Ec),e.subVectors(Ec,Tc)}setViewOffset(t,e,n,o,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Us*.5*this.fov)/this.zoom,n=2*e,o=this.aspect*n,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,u=r.fullHeight;s+=r.offsetX*o/l,e-=r.offsetY*n/u,o*=r.width/l,n*=r.height/u}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const to=-90,eo=1;class Fu extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Pn(to,eo,t,e);o.layers=this.layers,this.add(o);const s=new Pn(to,eo,t,e);s.layers=this.layers,this.add(s);const r=new Pn(to,eo,t,e);r.layers=this.layers,this.add(r);const a=new Pn(to,eo,t,e);a.layers=this.layers,this.add(a);const l=new Pn(to,eo,t,e);l.layers=this.layers,this.add(l);const u=new Pn(to,eo,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,o,s,r,a,l]=e;for(const u of e)this.remove(u);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,u,d]=this.children,h=t.getRenderTarget(),c=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,o),t.render(e,s),t.setRenderTarget(n,1,o),t.render(e,r),t.setRenderTarget(n,2,o),t.render(e,a),t.setRenderTarget(n,3,o),t.render(e,l),t.setRenderTarget(n,4,o),t.render(e,u),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,o),t.render(e,d),t.setRenderTarget(h,c,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class n0 extends fn{constructor(t,e,n,o,s,r,a,l,u,d){t=t!==void 0?t:[],e=e!==void 0?e:fo,super(t,e,n,o,s,r,a,l,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Nu extends Bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},o=[n,n,n,n,n,n];this.texture=new n0(o,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:kn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new he(5,5,5),s=new oi({name:"CubemapFromEquirect",uniforms:_o(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:pi});s.uniforms.tEquirect.value=e;const r=new k(o,s),a=e.minFilter;return e.minFilter===Oi&&(e.minFilter=kn),new Fu(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,o){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,o);t.setRenderTarget(s)}}class fe extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ou={type:"move"};class vr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let o=null,s=null,r=null;const a=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(u,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],c=d.position.distanceTo(h.position),f=.02,g=.005;u.inputState.pinching&&c>f+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&c<=f-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(o=e.getPose(t.targetRaySpace,n),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ou)))}return a!==null&&(a.visible=o!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Va{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(t),this.density=e}clone(){return new Va(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class zu extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Bu extends fn{constructor(t=null,e=1,n=1,o,s,r,a,l,u=Dn,d=Dn,h,c){super(null,r,a,l,u,d,o,s,h,c),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ac extends Ae{constructor(t,e,n,o=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const no=new Ve,Cc=new Ve,ps=[],Rc=new Mi,Gu=new Ve,Io=new k,Lo=new wo;class ms extends k{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ac(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<n;o++)this.setMatrixAt(o,Gu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,no),Rc.copy(t.boundingBox).applyMatrix4(no),this.boundingBox.union(Rc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,no),Lo.copy(t.boundingSphere).applyMatrix4(no),this.boundingSphere.union(Lo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,o=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=o[r+a]}raycast(t,e){const n=this.matrixWorld,o=this.count;if(Io.geometry=this.geometry,Io.material=this.material,Io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lo.copy(this.boundingSphere),Lo.applyMatrix4(n),t.ray.intersectsSphere(Lo)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,no),Cc.multiplyMatrices(n,no),Io.matrixWorld=Cc,Io.raycast(t,ps);for(let r=0,a=ps.length;r<a;r++){const l=ps[r];l.instanceId=s,l.object=this,e.push(l)}ps.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ac(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,o=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bu(new Float32Array(o*this.count),o,this.count,Fa,Vn));const s=this.morphTexture.source.data.data;let r=0;for(let u=0;u<n.length;u++)r+=n[u];const a=this.geometry.morphTargetsRelative?1:1-r,l=o*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Mr=new Z,Hu=new Z,ku=new Re;class Di{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,o){return this.normal.set(t,e,n),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const o=Mr.subVectors(n,e).cross(Hu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Mr),o=this.normal.dot(n);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ku.getNormalMatrix(t),o=this.coplanarPoint(Mr).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ai=new wo,gs=new Z;class Wa{constructor(t=new Di,e=new Di,n=new Di,o=new Di,s=new Di,r=new Di){this.planes=[t,e,n,o,s,r]}set(t,e,n,o,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei){const n=this.planes,o=t.elements,s=o[0],r=o[1],a=o[2],l=o[3],u=o[4],d=o[5],h=o[6],c=o[7],f=o[8],g=o[9],x=o[10],m=o[11],p=o[12],S=o[13],M=o[14],v=o[15];if(n[0].setComponents(l-s,c-u,m-f,v-p).normalize(),n[1].setComponents(l+s,c+u,m+f,v+p).normalize(),n[2].setComponents(l+r,c+d,m+g,v+S).normalize(),n[3].setComponents(l-r,c-d,m-g,v-S).normalize(),n[4].setComponents(l-a,c-h,m-x,v-M).normalize(),e===ei)n[5].setComponents(l+a,c+h,m+x,v+M).normalize();else if(e===Os)n[5].setComponents(a,h,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){const e=this.planes,n=t.center,o=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const o=e[n];if(gs.x=o.normal.x>0?t.max.x:t.min.x,gs.y=o.normal.y>0?t.max.y:t.min.y,gs.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(gs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class i0 extends bo{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const zs=new Z,Bs=new Z,Pc=new Ve,Uo=new Ga,xs=new wo,Sr=new Z,Dc=new Z;class Vu extends rn{constructor(t=new Ne,e=new i0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let o=1,s=e.count;o<s;o++)zs.fromBufferAttribute(e,o-1),Bs.fromBufferAttribute(e,o),n[o]=n[o-1],n[o]+=zs.distanceTo(Bs);t.setAttribute("lineDistance",new ze(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,o=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xs.copy(n.boundingSphere),xs.applyMatrix4(o),xs.radius+=s,t.ray.intersectsSphere(xs)===!1)return;Pc.copy(o).invert(),Uo.copy(t.ray).applyMatrix4(Pc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,d=n.index,c=n.attributes.position;if(d!==null){const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let x=f,m=g-1;x<m;x+=u){const p=d.getX(x),S=d.getX(x+1),M=_s(this,t,Uo,l,p,S,x);M&&e.push(M)}if(this.isLineLoop){const x=d.getX(g-1),m=d.getX(f),p=_s(this,t,Uo,l,x,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(c.count,r.start+r.count);for(let x=f,m=g-1;x<m;x+=u){const p=_s(this,t,Uo,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=_s(this,t,Uo,l,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function _s(i,t,e,n,o,s,r){const a=i.geometry.attributes.position;if(zs.fromBufferAttribute(a,o),Bs.fromBufferAttribute(a,s),e.distanceSqToSegment(zs,Bs,Sr,Dc)>n)return;Sr.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(Sr);if(!(u<t.near||u>t.far))return{distance:u,point:Dc.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const Ic=new Z,Lc=new Z;class Wu extends Vu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let o=0,s=e.count;o<s;o+=2)Ic.fromBufferAttribute(e,o),Lc.fromBufferAttribute(e,o+1),n[o]=o===0?0:n[o-1],n[o+1]=n[o]+Ic.distanceTo(Lc);t.setAttribute("lineDistance",new ze(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _e extends fn{constructor(t,e,n,o,s,r,a,l,u){super(t,e,n,o,s,r,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class o0 extends fn{constructor(t,e,n,o,s,r,a,l,u,d=lo){if(d!==lo&&d!==go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===lo&&(n=zi),n===void 0&&d===go&&(n=mo),super(null,o,s,r,a,l,d,n,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Dn,this.minFilter=l!==void 0?l:Dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ba(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class $n{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,o=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(o),e.push(s),o=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let o=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let a=0,l=s-1,u;for(;a<=l;)if(o=Math.floor(a+(l-a)/2),u=n[o]-r,u<0)a=o+1;else if(u>0)l=o-1;else{l=o;break}if(o=l,n[o]===r)return o/(s-1);const d=n[o],c=n[o+1]-d,f=(r-d)/c;return(o+f)/(s-1)}getTangent(t,e){let o=t-1e-4,s=t+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),a=this.getPoint(s),l=e||(r.isVector2?new Zt:new Z);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new Z,o=[],s=[],r=[],a=new Z,l=new Ve;for(let f=0;f<=t;f++){const g=f/t;o[f]=this.getTangentAt(g,new Z)}s[0]=new Z,r[0]=new Z;let u=Number.MAX_VALUE;const d=Math.abs(o[0].x),h=Math.abs(o[0].y),c=Math.abs(o[0].z);d<=u&&(u=d,n.set(1,0,0)),h<=u&&(u=h,n.set(0,1,0)),c<=u&&n.set(0,0,1),a.crossVectors(o[0],n).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(o[f-1],o[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ie(o[f-1].dot(o[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(o[f],s[f])}if(e===!0){let f=Math.acos(Ie(s[0].dot(s[t]),-1,1));f/=t,o[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(o[g],f*g)),r[g].crossVectors(o[g],s[g])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Xa extends $n{constructor(t=0,e=0,n=1,o=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Zt){const n=e,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),c=l-this.aX,f=u-this.aY;l=c*d-f*h+this.aX,u=c*h+f*d+this.aY}return n.set(l,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Xu extends Xa{constructor(t,e,n,o,s,r){super(t,e,n,n,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Ya(){let i=0,t=0,e=0,n=0;function o(s,r,a,l){i=s,t=a,e=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,u){o(r,a,u*(a-s),u*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,u,d,h){let c=(r-s)/u-(a-s)/(u+d)+(a-r)/d,f=(a-r)/d-(l-r)/(d+h)+(l-a)/h;c*=d,f*=d,o(r,a,c,f)},calc:function(s){const r=s*s,a=r*s;return i+t*s+e*r+n*a}}}const vs=new Z,yr=new Ya,wr=new Ya,br=new Ya;class Yu extends $n{constructor(t=[],e=!1,n="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=o}getPoint(t,e=new Z){const n=e,o=this.points,s=o.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,d;this.closed||a>0?u=o[(a-1)%s]:(vs.subVectors(o[0],o[1]).add(o[0]),u=vs);const h=o[a%s],c=o[(a+1)%s];if(this.closed||a+2<s?d=o[(a+2)%s]:(vs.subVectors(o[s-1],o[s-2]).add(o[s-1]),d=vs),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(c),f),m=Math.pow(c.distanceToSquared(d),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),yr.initNonuniformCatmullRom(u.x,h.x,c.x,d.x,g,x,m),wr.initNonuniformCatmullRom(u.y,h.y,c.y,d.y,g,x,m),br.initNonuniformCatmullRom(u.z,h.z,c.z,d.z,g,x,m)}else this.curveType==="catmullrom"&&(yr.initCatmullRom(u.x,h.x,c.x,d.x,this.tension),wr.initCatmullRom(u.y,h.y,c.y,d.y,this.tension),br.initCatmullRom(u.z,h.z,c.z,d.z,this.tension));return n.set(yr.calc(l),wr.calc(l),br.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new Z().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Uc(i,t,e,n,o){const s=(n-t)*.5,r=(o-e)*.5,a=i*i,l=i*a;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*a+s*i+e}function $u(i,t){const e=1-i;return e*e*t}function qu(i,t){return 2*(1-i)*i*t}function Zu(i,t){return i*i*t}function zo(i,t,e,n){return $u(i,t)+qu(i,e)+Zu(i,n)}function Ju(i,t){const e=1-i;return e*e*e*t}function Ku(i,t){const e=1-i;return 3*e*e*i*t}function ju(i,t){return 3*(1-i)*i*i*t}function Qu(i,t){return i*i*i*t}function Bo(i,t,e,n,o){return Ju(i,t)+Ku(i,e)+ju(i,n)+Qu(i,o)}class s0 extends $n{constructor(t=new Zt,e=new Zt,n=new Zt,o=new Zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new Zt){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Bo(t,o.x,s.x,r.x,a.x),Bo(t,o.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class td extends $n{constructor(t=new Z,e=new Z,n=new Z,o=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new Z){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Bo(t,o.x,s.x,r.x,a.x),Bo(t,o.y,s.y,r.y,a.y),Bo(t,o.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class r0 extends $n{constructor(t=new Zt,e=new Zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Zt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ed extends $n{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class a0 extends $n{constructor(t=new Zt,e=new Zt,n=new Zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Zt){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(zo(t,o.x,s.x,r.x),zo(t,o.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nd extends $n{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(zo(t,o.x,s.x,r.x),zo(t,o.y,s.y,r.y),zo(t,o.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class c0 extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Zt){const n=e,o=this.points,s=(o.length-1)*t,r=Math.floor(s),a=s-r,l=o[r===0?r:r-1],u=o[r],d=o[r>o.length-2?o.length-1:r+1],h=o[r>o.length-3?o.length-1:r+2];return n.set(Uc(a,l.x,u.x,d.x,h.x),Uc(a,l.y,u.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new Zt().fromArray(o))}return this}}var Ea=Object.freeze({__proto__:null,ArcCurve:Xu,CatmullRomCurve3:Yu,CubicBezierCurve:s0,CubicBezierCurve3:td,EllipseCurve:Xa,LineCurve:r0,LineCurve3:ed,QuadraticBezierCurve:a0,QuadraticBezierCurve3:nd,SplineCurve:c0});class id extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ea[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=n){const r=o[s]-n,a=this.curves[s],l=a.getLength(),u=l===0?0:1-r/l;return a.getPointAt(u,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,o=this.curves.length;n<o;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let o=0,s=this.curves;o<s.length;o++){const r=s[o],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let u=0;u<l.length;u++){const d=l[u];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const o=this.curves[e];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(new Ea[o.type]().fromJSON(o))}return this}}class Gs extends id{constructor(t){super(),this.type="Path",this.currentPoint=new Zt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new r0(this.currentPoint.clone(),new Zt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,o){const s=new a0(this.currentPoint.clone(),new Zt(t,e),new Zt(n,o));return this.curves.push(s),this.currentPoint.set(n,o),this}bezierCurveTo(t,e,n,o,s,r){const a=new s0(this.currentPoint.clone(),new Zt(t,e),new Zt(n,o),new Zt(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new c0(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,o,s,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,o,s,r),this}absarc(t,e,n,o,s,r){return this.absellipse(t,e,n,n,o,s,r),this}ellipse(t,e,n,o,s,r,a,l){const u=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+u,e+d,n,o,s,r,a,l),this}absellipse(t,e,n,o,s,r,a,l){const u=new Xa(t,e,n,o,s,r,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const d=u.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class $a extends Ne{constructor(t=[new Zt(0,-.5),new Zt(.5,0),new Zt(0,.5)],e=12,n=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:o},e=Math.floor(e),o=Ie(o,0,Math.PI*2);const s=[],r=[],a=[],l=[],u=[],d=1/e,h=new Z,c=new Zt,f=new Z,g=new Z,x=new Z;let m=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let S=0;S<=e;S++){const M=n+S*d*o,v=Math.sin(M),A=Math.cos(M);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*v,h.y=t[w].y,h.z=t[w].x*A,r.push(h.x,h.y,h.z),c.x=S/e,c.y=w/(t.length-1),a.push(c.x,c.y);const E=l[3*w+0]*v,P=l[3*w+1],y=l[3*w+0]*A;u.push(E,P,y)}}for(let S=0;S<e;S++)for(let M=0;M<t.length-1;M++){const v=M+S*t.length,A=v,w=v+t.length,E=v+t.length+1,P=v+1;s.push(A,w,P),s.push(E,P,w)}this.setIndex(s),this.setAttribute("position",new ze(r,3)),this.setAttribute("uv",new ze(a,2)),this.setAttribute("normal",new ze(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $a(t.points,t.segments,t.phiStart,t.phiLength)}}class Ui extends $a{constructor(t=1,e=1,n=4,o=8){const s=new Gs;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),o),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:o}}static fromJSON(t){return new Ui(t.radius,t.length,t.capSegments,t.radialSegments)}}class qa extends Ne{constructor(t=1,e=32,n=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:o},e=Math.max(3,e);const s=[],r=[],a=[],l=[],u=new Z,d=new Zt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,c=3;h<=e;h++,c+=3){const f=n+h/e*o;u.x=t*Math.cos(f),u.y=t*Math.sin(f),r.push(u.x,u.y,u.z),a.push(0,0,1),d.x=(r[c]/t+1)/2,d.y=(r[c+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(a,3)),this.setAttribute("uv",new ze(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qa(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class oe extends Ne{constructor(t=1,e=1,n=1,o=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const u=this;o=Math.floor(o),s=Math.floor(s);const d=[],h=[],c=[],f=[];let g=0;const x=[],m=n/2;let p=0;S(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new ze(h,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(f,2));function S(){const v=new Z,A=new Z;let w=0;const E=(e-t)/n;for(let P=0;P<=s;P++){const y=[],_=P/s,b=_*(e-t)+t;for(let I=0;I<=o;I++){const U=I/o,F=U*l+a,V=Math.sin(F),B=Math.cos(F);A.x=b*V,A.y=-_*n+m,A.z=b*B,h.push(A.x,A.y,A.z),v.set(V,E,B).normalize(),c.push(v.x,v.y,v.z),f.push(U,1-_),y.push(g++)}x.push(y)}for(let P=0;P<o;P++)for(let y=0;y<s;y++){const _=x[y][P],b=x[y+1][P],I=x[y+1][P+1],U=x[y][P+1];(t>0||y!==0)&&(d.push(_,b,U),w+=3),(e>0||y!==s-1)&&(d.push(b,I,U),w+=3)}u.addGroup(p,w,0),p+=w}function M(v){const A=g,w=new Zt,E=new Z;let P=0;const y=v===!0?t:e,_=v===!0?1:-1;for(let I=1;I<=o;I++)h.push(0,m*_,0),c.push(0,_,0),f.push(.5,.5),g++;const b=g;for(let I=0;I<=o;I++){const F=I/o*l+a,V=Math.cos(F),B=Math.sin(F);E.x=y*B,E.y=m*_,E.z=y*V,h.push(E.x,E.y,E.z),c.push(0,_,0),w.x=V*.5+.5,w.y=B*.5*_+.5,f.push(w.x,w.y),g++}for(let I=0;I<o;I++){const U=A+I,F=b+I;v===!0?d.push(F,F+1,U):d.push(F+1,F,U),P+=3}u.addGroup(p,P,v===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sn extends oe{constructor(t=1,e=1,n=32,o=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,o,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:o,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new sn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vs extends Ne{constructor(t=[],e=[],n=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:o};const s=[],r=[];a(o),u(n),d(),this.setAttribute("position",new ze(s,3)),this.setAttribute("normal",new ze(s.slice(),3)),this.setAttribute("uv",new ze(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const M=new Z,v=new Z,A=new Z;for(let w=0;w<e.length;w+=3)f(e[w+0],M),f(e[w+1],v),f(e[w+2],A),l(M,v,A,S)}function l(S,M,v,A){const w=A+1,E=[];for(let P=0;P<=w;P++){E[P]=[];const y=S.clone().lerp(v,P/w),_=M.clone().lerp(v,P/w),b=w-P;for(let I=0;I<=b;I++)I===0&&P===w?E[P][I]=y:E[P][I]=y.clone().lerp(_,I/b)}for(let P=0;P<w;P++)for(let y=0;y<2*(w-P)-1;y++){const _=Math.floor(y/2);y%2===0?(c(E[P][_+1]),c(E[P+1][_]),c(E[P][_])):(c(E[P][_+1]),c(E[P+1][_+1]),c(E[P+1][_]))}}function u(S){const M=new Z;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(S),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function d(){const S=new Z;for(let M=0;M<s.length;M+=3){S.x=s[M+0],S.y=s[M+1],S.z=s[M+2];const v=m(S)/2/Math.PI+.5,A=p(S)/Math.PI+.5;r.push(v,1-A)}g(),h()}function h(){for(let S=0;S<r.length;S+=6){const M=r[S+0],v=r[S+2],A=r[S+4],w=Math.max(M,v,A),E=Math.min(M,v,A);w>.9&&E<.1&&(M<.2&&(r[S+0]+=1),v<.2&&(r[S+2]+=1),A<.2&&(r[S+4]+=1))}}function c(S){s.push(S.x,S.y,S.z)}function f(S,M){const v=S*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const S=new Z,M=new Z,v=new Z,A=new Z,w=new Zt,E=new Zt,P=new Zt;for(let y=0,_=0;y<s.length;y+=9,_+=6){S.set(s[y+0],s[y+1],s[y+2]),M.set(s[y+3],s[y+4],s[y+5]),v.set(s[y+6],s[y+7],s[y+8]),w.set(r[_+0],r[_+1]),E.set(r[_+2],r[_+3]),P.set(r[_+4],r[_+5]),A.copy(S).add(M).add(v).divideScalar(3);const b=m(A);x(w,_+0,S,b),x(E,_+2,M,b),x(P,_+4,v,b)}}function x(S,M,v,A){A<0&&S.x===1&&(r[M]=S.x-1),v.x===0&&v.z===0&&(r[M]=A/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.vertices,t.indices,t.radius,t.details)}}class gi extends Vs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,o=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-o,-n,0,-o,n,0,o,-n,0,o,n,-o,-n,0,-o,n,0,o,-n,0,o,n,0,-n,0,-o,n,0,-o,-n,0,o,n,0,o],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new gi(t.radius,t.detail)}}const Ms=new Z,Ss=new Z,Tr=new Z,ys=new Un;class od extends Ne{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const o=Math.pow(10,4),s=Math.cos(Us*e),r=t.getIndex(),a=t.getAttribute("position"),l=r?r.count:a.count,u=[0,0,0],d=["a","b","c"],h=new Array(3),c={},f=[];for(let g=0;g<l;g+=3){r?(u[0]=r.getX(g),u[1]=r.getX(g+1),u[2]=r.getX(g+2)):(u[0]=g,u[1]=g+1,u[2]=g+2);const{a:x,b:m,c:p}=ys;if(x.fromBufferAttribute(a,u[0]),m.fromBufferAttribute(a,u[1]),p.fromBufferAttribute(a,u[2]),ys.getNormal(Tr),h[0]=`${Math.round(x.x*o)},${Math.round(x.y*o)},${Math.round(x.z*o)}`,h[1]=`${Math.round(m.x*o)},${Math.round(m.y*o)},${Math.round(m.z*o)}`,h[2]=`${Math.round(p.x*o)},${Math.round(p.y*o)},${Math.round(p.z*o)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let S=0;S<3;S++){const M=(S+1)%3,v=h[S],A=h[M],w=ys[d[S]],E=ys[d[M]],P=`${v}_${A}`,y=`${A}_${v}`;y in c&&c[y]?(Tr.dot(c[y].normal)<=s&&(f.push(w.x,w.y,w.z),f.push(E.x,E.y,E.z)),c[y]=null):P in c||(c[P]={index0:u[S],index1:u[M],normal:Tr.clone()})}}for(const g in c)if(c[g]){const{index0:x,index1:m}=c[g];Ms.fromBufferAttribute(a,x),Ss.fromBufferAttribute(a,m),f.push(Ms.x,Ms.y,Ms.z),f.push(Ss.x,Ss.y,Ss.z)}this.setAttribute("position",new ze(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class $e extends Gs{constructor(t){super(t),this.uuid=So(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,o=this.holes.length;n<o;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const o=this.holes[e];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(new Gs().fromJSON(o))}return this}}class sd{static triangulate(t,e,n=2){const o=e&&e.length,s=o?e[0]*n:t.length;let r=l0(t,0,s,n,!0);const a=[];if(!r||r.next===r.prev)return a;let l,u,d,h,c,f,g;if(o&&(r=ud(t,e,r,n)),t.length>80*n){l=d=t[0],u=h=t[1];for(let x=n;x<s;x+=n)c=t[x],f=t[x+1],c<l&&(l=c),f<u&&(u=f),c>d&&(d=c),f>h&&(h=f);g=Math.max(d-l,h-u),g=g!==0?32767/g:0}return Vo(r,a,n,l,u,g,0),a}}function l0(i,t,e,n,o){let s,r;if(o===Sd(i,t,e,n)>0)for(s=t;s<e;s+=n)r=Fc(s,i[s],i[s+1],r);else for(s=e-n;s>=t;s-=n)r=Fc(s,i[s],i[s+1],r);return r&&Ws(r,r.next)&&(Xo(r),r=r.next),r}function Gi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ws(e,e.next)||je(e.prev,e,e.next)===0)){if(Xo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vo(i,t,e,n,o,s,r){if(!i)return;!r&&s&&md(i,n,o,s);let a=i,l,u;for(;i.prev!==i.next;){if(l=i.prev,u=i.next,s?ad(i,n,o,s):rd(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(u.i/e|0),Xo(i),i=u.next,a=u.next;continue}if(i=u,i===a){r?r===1?(i=cd(Gi(i),t,e),Vo(i,t,e,n,o,s,2)):r===2&&ld(i,t,e,n,o,s):Vo(Gi(i),t,e,n,o,s,1);break}}}function rd(i){const t=i.prev,e=i,n=i.next;if(je(t,e,n)>=0)return!1;const o=t.x,s=e.x,r=n.x,a=t.y,l=e.y,u=n.y,d=o<s?o<r?o:r:s<r?s:r,h=a<l?a<u?a:u:l<u?l:u,c=o>s?o>r?o:r:s>r?s:r,f=a>l?a>u?a:u:l>u?l:u;let g=n.next;for(;g!==t;){if(g.x>=d&&g.x<=c&&g.y>=h&&g.y<=f&&ro(o,a,s,l,r,u,g.x,g.y)&&je(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ad(i,t,e,n){const o=i.prev,s=i,r=i.next;if(je(o,s,r)>=0)return!1;const a=o.x,l=s.x,u=r.x,d=o.y,h=s.y,c=r.y,f=a<l?a<u?a:u:l<u?l:u,g=d<h?d<c?d:c:h<c?h:c,x=a>l?a>u?a:u:l>u?l:u,m=d>h?d>c?d:c:h>c?h:c,p=Aa(f,g,t,e,n),S=Aa(x,m,t,e,n);let M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=S;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==o&&M!==r&&ro(a,d,l,h,u,c,M.x,M.y)&&je(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==o&&v!==r&&ro(a,d,l,h,u,c,v.x,v.y)&&je(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==o&&M!==r&&ro(a,d,l,h,u,c,M.x,M.y)&&je(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=S;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==o&&v!==r&&ro(a,d,l,h,u,c,v.x,v.y)&&je(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function cd(i,t,e){let n=i;do{const o=n.prev,s=n.next.next;!Ws(o,s)&&u0(o,n,n.next,s)&&Wo(o,s)&&Wo(s,o)&&(t.push(o.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Xo(n),Xo(n.next),n=i=s),n=n.next}while(n!==i);return Gi(n)}function ld(i,t,e,n,o,s){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&_d(r,a)){let l=d0(r,a);r=Gi(r,r.next),l=Gi(l,l.next),Vo(r,t,e,n,o,s,0),Vo(l,t,e,n,o,s,0);return}a=a.next}r=r.next}while(r!==i)}function ud(i,t,e,n){const o=[];let s,r,a,l,u;for(s=0,r=t.length;s<r;s++)a=t[s]*n,l=s<r-1?t[s+1]*n:i.length,u=l0(i,a,l,n,!1),u===u.next&&(u.steiner=!0),o.push(xd(u));for(o.sort(dd),s=0;s<o.length;s++)e=hd(o[s],e);return e}function dd(i,t){return i.x-t.x}function hd(i,t){const e=fd(i,t);if(!e)return t;const n=d0(e,i);return Gi(n,n.next),Gi(e,e.next)}function fd(i,t){let e=t,n=-1/0,o;const s=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const c=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(c<=s&&c>n&&(n=c,o=e.x<e.next.x?e:e.next,c===s))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,u=o.y;let d=1/0,h;e=o;do s>=e.x&&e.x>=l&&s!==e.x&&ro(r<u?s:n,r,l,u,r<u?n:s,r,e.x,e.y)&&(h=Math.abs(r-e.y)/(s-e.x),Wo(e,i)&&(h<d||h===d&&(e.x>o.x||e.x===o.x&&pd(o,e)))&&(o=e,d=h)),e=e.next;while(e!==a);return o}function pd(i,t){return je(i.prev,i,t.prev)<0&&je(t.next,i,i.next)<0}function md(i,t,e,n){let o=i;do o.z===0&&(o.z=Aa(o.x,o.y,t,e,n)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==i);o.prevZ.nextZ=null,o.prevZ=null,gd(o)}function gd(i){let t,e,n,o,s,r,a,l,u=1;do{for(e=i,i=null,s=null,r=0;e;){for(r++,n=e,a=0,t=0;t<u&&(a++,n=n.nextZ,!!n);t++);for(l=u;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(o=e,e=e.nextZ,a--):(o=n,n=n.nextZ,l--),s?s.nextZ=o:i=o,o.prevZ=s,s=o;e=n}s.nextZ=null,u*=2}while(r>1);return i}function Aa(i,t,e,n,o){return i=(i-e)*o|0,t=(t-n)*o|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function xd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ro(i,t,e,n,o,s,r,a){return(o-r)*(t-a)>=(i-r)*(s-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(o-r)*(n-a)}function _d(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!vd(i,t)&&(Wo(i,t)&&Wo(t,i)&&Md(i,t)&&(je(i.prev,i,t.prev)||je(i,t.prev,t))||Ws(i,t)&&je(i.prev,i,i.next)>0&&je(t.prev,t,t.next)>0)}function je(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ws(i,t){return i.x===t.x&&i.y===t.y}function u0(i,t,e,n){const o=bs(je(i,t,e)),s=bs(je(i,t,n)),r=bs(je(e,n,i)),a=bs(je(e,n,t));return!!(o!==s&&r!==a||o===0&&ws(i,e,t)||s===0&&ws(i,n,t)||r===0&&ws(e,i,n)||a===0&&ws(e,t,n))}function ws(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function bs(i){return i>0?1:i<0?-1:0}function vd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&u0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Wo(i,t){return je(i.prev,i,i.next)<0?je(i,t,i.next)>=0&&je(i,i.prev,t)>=0:je(i,t,i.prev)<0||je(i,i.next,t)<0}function Md(i,t){let e=i,n=!1;const o=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&o<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function d0(i,t){const e=new Ca(i.i,i.x,i.y),n=new Ca(t.i,t.x,t.y),o=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=o,o.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Fc(i,t,e,n){const o=new Ca(i,t,e);return n?(o.next=n.next,o.prev=n,n.next.prev=o,n.next=o):(o.prev=o,o.next=o),o}function Xo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ca(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Sd(i,t,e,n){let o=0;for(let s=t,r=e-n;s<e;s+=n)o+=(i[r]-i[s])*(i[s+1]+i[r+1]),r=s;return o}class xi{static area(t){const e=t.length;let n=0;for(let o=e-1,s=0;s<e;o=s++)n+=t[o].x*t[s].y-t[s].x*t[o].y;return n*.5}static isClockWise(t){return xi.area(t)<0}static triangulateShape(t,e){const n=[],o=[],s=[];Nc(t),Oc(n,t);let r=t.length;e.forEach(Nc);for(let l=0;l<e.length;l++)o.push(r),r+=e[l].length,Oc(n,e[l]);const a=sd.triangulate(n,o);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Nc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Oc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class pn extends Ne{constructor(t=new $e([new Zt(.5,.5),new Zt(-.5,.5),new Zt(-.5,-.5),new Zt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,o=[],s=[];for(let a=0,l=t.length;a<l;a++){const u=t[a];r(u)}this.setAttribute("position",new ze(o,3)),this.setAttribute("uv",new ze(s,2)),this.computeVertexNormals();function r(a){const l=[],u=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let c=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:yd;let M,v=!1,A,w,E,P;p&&(M=p.getSpacedPoints(d),v=!0,c=!1,A=p.computeFrenetFrames(d,!1),w=new Z,E=new Z,P=new Z),c||(m=0,f=0,g=0,x=0);const y=a.extractPoints(u);let _=y.shape;const b=y.holes;if(!xi.isClockWise(_)){_=_.reverse();for(let ct=0,q=b.length;ct<q;ct++){const D=b[ct];xi.isClockWise(D)&&(b[ct]=D.reverse())}}const U=xi.triangulateShape(_,b),F=_;for(let ct=0,q=b.length;ct<q;ct++){const D=b[ct];_=_.concat(D)}function V(ct,q,D){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(q,D)}const B=_.length,N=U.length;function z(ct,q,D){let ht,et,ft;const _t=ct.x-q.x,Ht=ct.y-q.y,Dt=D.x-ct.x,L=D.y-ct.y,C=_t*_t+Ht*Ht,j=_t*L-Ht*Dt;if(Math.abs(j)>Number.EPSILON){const pt=Math.sqrt(C),gt=Math.sqrt(Dt*Dt+L*L),mt=q.x-Ht/pt,kt=q.y+_t/pt,Ut=D.x-L/gt,Ot=D.y+Dt/gt,jt=((Ut-mt)*L-(Ot-kt)*Dt)/(_t*L-Ht*Dt);ht=mt+_t*jt-ct.x,et=kt+Ht*jt-ct.y;const wt=ht*ht+et*et;if(wt<=2)return new Zt(ht,et);ft=Math.sqrt(wt/2)}else{let pt=!1;_t>Number.EPSILON?Dt>Number.EPSILON&&(pt=!0):_t<-Number.EPSILON?Dt<-Number.EPSILON&&(pt=!0):Math.sign(Ht)===Math.sign(L)&&(pt=!0),pt?(ht=-Ht,et=_t,ft=Math.sqrt(C)):(ht=_t,et=Ht,ft=Math.sqrt(C/2))}return new Zt(ht/ft,et/ft)}const X=[];for(let ct=0,q=F.length,D=q-1,ht=ct+1;ct<q;ct++,D++,ht++)D===q&&(D=0),ht===q&&(ht=0),X[ct]=z(F[ct],F[D],F[ht]);const $=[];let H,Y=X.concat();for(let ct=0,q=b.length;ct<q;ct++){const D=b[ct];H=[];for(let ht=0,et=D.length,ft=et-1,_t=ht+1;ht<et;ht++,ft++,_t++)ft===et&&(ft=0),_t===et&&(_t=0),H[ht]=z(D[ht],D[ft],D[_t]);$.push(H),Y=Y.concat(H)}for(let ct=0;ct<m;ct++){const q=ct/m,D=f*Math.cos(q*Math.PI/2),ht=g*Math.sin(q*Math.PI/2)+x;for(let et=0,ft=F.length;et<ft;et++){const _t=V(F[et],X[et],ht);it(_t.x,_t.y,-D)}for(let et=0,ft=b.length;et<ft;et++){const _t=b[et];H=$[et];for(let Ht=0,Dt=_t.length;Ht<Dt;Ht++){const L=V(_t[Ht],H[Ht],ht);it(L.x,L.y,-D)}}}const dt=g+x;for(let ct=0;ct<B;ct++){const q=c?V(_[ct],Y[ct],dt):_[ct];v?(E.copy(A.normals[0]).multiplyScalar(q.x),w.copy(A.binormals[0]).multiplyScalar(q.y),P.copy(M[0]).add(E).add(w),it(P.x,P.y,P.z)):it(q.x,q.y,0)}for(let ct=1;ct<=d;ct++)for(let q=0;q<B;q++){const D=c?V(_[q],Y[q],dt):_[q];v?(E.copy(A.normals[ct]).multiplyScalar(D.x),w.copy(A.binormals[ct]).multiplyScalar(D.y),P.copy(M[ct]).add(E).add(w),it(P.x,P.y,P.z)):it(D.x,D.y,h/d*ct)}for(let ct=m-1;ct>=0;ct--){const q=ct/m,D=f*Math.cos(q*Math.PI/2),ht=g*Math.sin(q*Math.PI/2)+x;for(let et=0,ft=F.length;et<ft;et++){const _t=V(F[et],X[et],ht);it(_t.x,_t.y,h+D)}for(let et=0,ft=b.length;et<ft;et++){const _t=b[et];H=$[et];for(let Ht=0,Dt=_t.length;Ht<Dt;Ht++){const L=V(_t[Ht],H[Ht],ht);v?it(L.x,L.y+M[d-1].y,M[d-1].x+D):it(L.x,L.y,h+D)}}}W(),rt();function W(){const ct=o.length/3;if(c){let q=0,D=B*q;for(let ht=0;ht<N;ht++){const et=U[ht];St(et[2]+D,et[1]+D,et[0]+D)}q=d+m*2,D=B*q;for(let ht=0;ht<N;ht++){const et=U[ht];St(et[0]+D,et[1]+D,et[2]+D)}}else{for(let q=0;q<N;q++){const D=U[q];St(D[2],D[1],D[0])}for(let q=0;q<N;q++){const D=U[q];St(D[0]+B*d,D[1]+B*d,D[2]+B*d)}}n.addGroup(ct,o.length/3-ct,0)}function rt(){const ct=o.length/3;let q=0;tt(F,q),q+=F.length;for(let D=0,ht=b.length;D<ht;D++){const et=b[D];tt(et,q),q+=et.length}n.addGroup(ct,o.length/3-ct,1)}function tt(ct,q){let D=ct.length;for(;--D>=0;){const ht=D;let et=D-1;et<0&&(et=ct.length-1);for(let ft=0,_t=d+m*2;ft<_t;ft++){const Ht=B*ft,Dt=B*(ft+1),L=q+ht+Ht,C=q+et+Ht,j=q+et+Dt,pt=q+ht+Dt;bt(L,C,j,pt)}}}function it(ct,q,D){l.push(ct),l.push(q),l.push(D)}function St(ct,q,D){xt(ct),xt(q),xt(D);const ht=o.length/3,et=S.generateTopUV(n,o,ht-3,ht-2,ht-1);Lt(et[0]),Lt(et[1]),Lt(et[2])}function bt(ct,q,D,ht){xt(ct),xt(q),xt(ht),xt(q),xt(D),xt(ht);const et=o.length/3,ft=S.generateSideWallUV(n,o,et-6,et-3,et-2,et-1);Lt(ft[0]),Lt(ft[1]),Lt(ft[3]),Lt(ft[1]),Lt(ft[2]),Lt(ft[3])}function xt(ct){o.push(l[ct*3+0]),o.push(l[ct*3+1]),o.push(l[ct*3+2])}function Lt(ct){s.push(ct.x),s.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return wd(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new Ea[o.type]().fromJSON(o)),new pn(n,t.options)}}const yd={generateTopUV:function(i,t,e,n,o){const s=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],u=t[o*3],d=t[o*3+1];return[new Zt(s,r),new Zt(a,l),new Zt(u,d)]},generateSideWallUV:function(i,t,e,n,o,s){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],u=t[n*3],d=t[n*3+1],h=t[n*3+2],c=t[o*3],f=t[o*3+1],g=t[o*3+2],x=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-d)<Math.abs(r-u)?[new Zt(r,1-l),new Zt(u,1-h),new Zt(c,1-g),new Zt(x,1-p)]:[new Zt(a,1-l),new Zt(d,1-h),new Zt(f,1-g),new Zt(m,1-p)]}};function wd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,o=i.length;n<o;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Za extends Vs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,o=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Za(t.radius,t.detail)}}class yn extends Ne{constructor(t=1,e=1,n=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:o};const s=t/2,r=e/2,a=Math.floor(n),l=Math.floor(o),u=a+1,d=l+1,h=t/a,c=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<d;p++){const S=p*c-r;for(let M=0;M<u;M++){const v=M*h-s;g.push(v,-S,0),x.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){const M=S+u*p,v=S+u*(p+1),A=S+1+u*(p+1),w=S+1+u*p;f.push(M,v,w),f.push(v,A,w)}this.setIndex(f),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(x,3)),this.setAttribute("uv",new ze(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Nn extends Ne{constructor(t=new $e([new Zt(0,.5),new Zt(-.5,-.5),new Zt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],o=[],s=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)u(t);else for(let d=0;d<t.length;d++)u(t[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ze(o,3)),this.setAttribute("normal",new ze(s,3)),this.setAttribute("uv",new ze(r,2));function u(d){const h=o.length/3,c=d.extractPoints(e);let f=c.shape;const g=c.holes;xi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const S=g[m];xi.isClockWise(S)===!0&&(g[m]=S.reverse())}const x=xi.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const S=g[m];f=f.concat(S)}for(let m=0,p=f.length;m<p;m++){const S=f[m];o.push(S.x,S.y,0),s.push(0,0,1),r.push(S.x,S.y)}for(let m=0,p=x.length;m<p;m++){const S=x[m],M=S[0]+h,v=S[1]+h,A=S[2]+h;n.push(M,v,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return bd(e,t)}static fromJSON(t,e){const n=[];for(let o=0,s=t.shapes.length;o<s;o++){const r=e[t.shapes[o]];n.push(r)}return new Nn(n,t.curveSegments)}}function bd(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const o=i[e];t.shapes.push(o.uuid)}else t.shapes.push(i.uuid);return t}class on extends Ne{constructor(t=1,e=32,n=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let u=0;const d=[],h=new Z,c=new Z,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const S=[],M=p/n;let v=0;p===0&&r===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){const w=A/e;h.x=-t*Math.cos(o+w*s)*Math.sin(r+M*a),h.y=t*Math.cos(r+M*a),h.z=t*Math.sin(o+w*s)*Math.sin(r+M*a),g.push(h.x,h.y,h.z),c.copy(h).normalize(),x.push(c.x,c.y,c.z),m.push(w+v,1-M),S.push(u++)}d.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const M=d[p][S+1],v=d[p][S],A=d[p+1][S],w=d[p+1][S+1];(p!==0||r>0)&&f.push(M,v,w),(p!==n-1||l<Math.PI)&&f.push(v,A,w)}this.setIndex(f),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(x,3)),this.setAttribute("uv",new ze(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class vi extends Ne{constructor(t=1,e=.4,n=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:o,arc:s},n=Math.floor(n),o=Math.floor(o);const r=[],a=[],l=[],u=[],d=new Z,h=new Z,c=new Z;for(let f=0;f<=n;f++)for(let g=0;g<=o;g++){const x=g/o*s,m=f/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(x),h.y=(t+e*Math.cos(m))*Math.sin(x),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),c.subVectors(h,d).normalize(),l.push(c.x,c.y,c.z),u.push(g/o),u.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=o;g++){const x=(o+1)*f+g-1,m=(o+1)*(f-1)+g-1,p=(o+1)*(f-1)+g,S=(o+1)*f+g;r.push(x,m,S),r.push(m,p,S)}this.setIndex(r),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class At extends bo{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Td extends bo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Q0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ed extends bo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const zc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Ad{constructor(t,e,n){const o=this;let s=!1,r=0,a=0,l;const u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,s===!1&&o.onStart!==void 0&&o.onStart(d,r,a),s=!0},this.itemEnd=function(d){r++,o.onProgress!==void 0&&o.onProgress(d,r,a),r===a&&(s=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(d){o.onError!==void 0&&o.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return u.push(d,h),this},this.removeHandler=function(d){const h=u.indexOf(d);return h!==-1&&u.splice(h,2),this},this.getHandler=function(d){for(let h=0,c=u.length;h<c;h+=2){const f=u[h],g=u[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}}const Cd=new Ad;class Ja{constructor(t){this.manager=t!==void 0?t:Cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(o,s){n.load(t,o,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ja.DEFAULT_MATERIAL_NAME="__DEFAULT";class Rd extends Ja{constructor(t){super(t)}load(t,e,n,o){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=zc.get(t);if(r!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0),r;const a=ko("img");function l(){d(),zc.add(t,this),e&&e(this),s.manager.itemEnd(t)}function u(h){d(),o&&o(h),s.manager.itemError(t),s.manager.itemEnd(t)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class Pd extends Ja{constructor(t){super(t)}load(t,e,n,o){const s=new fn,r=new Rd(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,o),s}}class Ka extends rn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new De(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Dd extends Ka{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Er=new Ve,Bc=new Z,Gc=new Z;class h0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wa,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Bc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bc),Gc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gc),e.updateMatrixWorld(),Er.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Er),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Er)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Hc=new Ve,Fo=new Z,Ar=new Z;class Id extends h0{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Zt(4,2),this._viewportCount=6,this._viewports=[new Xe(2,1,1,1),new Xe(0,1,1,1),new Xe(3,1,1,1),new Xe(1,1,1,1),new Xe(3,0,1,1),new Xe(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,o=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Fo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Fo),Ar.copy(n.position),Ar.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ar),n.updateMatrixWorld(),o.makeTranslation(-Fo.x,-Fo.y,-Fo.z),Hc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hc)}}class Si extends Ka{constructor(t,e,n=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=o,this.shadow=new Id}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class f0 extends e0{constructor(t=-1,e=1,n=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=o+e,l=o-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ld extends h0{constructor(){super(new f0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ud extends Ka{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Ld}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Fd extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const kc=new Ve;class Nd{constructor(t,e,n=0,o=1/0){this.ray=new Ga(t,e),this.near=n,this.far=o,this.camera=null,this.layers=new Ha,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return kc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kc),this}intersectObject(t,e=!0,n=[]){return Ra(t,this,n,e),n.sort(Vc),n}intersectObjects(t,e=!0,n=[]){for(let o=0,s=t.length;o<s;o++)Ra(t[o],this,n,e);return n.sort(Vc),n}}function Vc(i,t){return i.distance-t.distance}function Ra(i,t,e,n){let o=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(o=!1),o===!0&&n===!0){const s=i.children;for(let r=0,a=s.length;r<a;r++)Ra(s[r],t,e,!0)}}function Wc(i,t,e,n){const o=Od(n);switch(e){case Hl:return i*t;case Vl:return i*t;case Wl:return i*t*2;case Fa:return i*t/o.components*o.byteLength;case Na:return i*t/o.components*o.byteLength;case Xl:return i*t*2/o.components*o.byteLength;case Oa:return i*t*2/o.components*o.byteLength;case kl:return i*t*3/o.components*o.byteLength;case Gn:return i*t*4/o.components*o.byteLength;case za:return i*t*4/o.components*o.byteLength;case Rs:case Ps:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ds:case Is:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ta:case na:return Math.max(i,16)*Math.max(t,8)/4;case Qr:case ea:return Math.max(i,8)*Math.max(t,8)/2;case ia:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case aa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ca:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case la:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ua:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case da:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ha:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ma:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ga:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _a:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case va:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ls:case Ma:case Sa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yl:case ya:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wa:case ba:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Od(i){switch(i){case ii:case zl:return{byteLength:1,components:1};case Ho:case Bl:case Yo:return{byteLength:2,components:1};case La:case Ua:return{byteLength:2,components:4};case zi:case Ia:case Vn:return{byteLength:4,components:1};case Gl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Da}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Da);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function p0(){let i=null,t=!1,e=null,n=null;function o(s,r){e(s,r),n=i.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(o),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function zd(i){const t=new WeakMap;function e(a,l){const u=a.array,d=a.usage,h=u.byteLength,c=i.createBuffer();i.bindBuffer(l,c),i.bufferData(l,u,d),a.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,u){const d=l.array,h=l.updateRanges;if(i.bindBuffer(u,a),h.length===0)i.bufferSubData(u,0,d);else{h.sort((f,g)=>f.start-g.start);let c=0;for(let f=1;f<h.length;f++){const g=h[c],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++c,h[c]=x)}h.length=c+1;for(let f=0,g=h.length;f<g;f++){const x=h[f];i.bufferSubData(u,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=t.get(a);if(u===void 0)t.set(a,e(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,l),u.version=a.version}}return{get:o,remove:s,update:r}}var Bd=`#ifdef USE_ALPHAHASH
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
#endif`,Sh=`#ifdef USE_ENVMAP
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
#endif`,yh=`#ifdef USE_FOG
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
#endif`,Sf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
}`,Pe={alphahash_fragment:Bd,alphahash_pars_fragment:Gd,alphamap_fragment:Hd,alphamap_pars_fragment:kd,alphatest_fragment:Vd,alphatest_pars_fragment:Wd,aomap_fragment:Xd,aomap_pars_fragment:Yd,batching_pars_vertex:$d,batching_vertex:qd,begin_vertex:Zd,beginnormal_vertex:Jd,bsdfs:Kd,iridescence_fragment:jd,bumpmap_pars_fragment:Qd,clipping_planes_fragment:th,clipping_planes_pars_fragment:eh,clipping_planes_pars_vertex:nh,clipping_planes_vertex:ih,color_fragment:oh,color_pars_fragment:sh,color_pars_vertex:rh,color_vertex:ah,common:ch,cube_uv_reflection_fragment:lh,defaultnormal_vertex:uh,displacementmap_pars_vertex:dh,displacementmap_vertex:hh,emissivemap_fragment:fh,emissivemap_pars_fragment:ph,colorspace_fragment:mh,colorspace_pars_fragment:gh,envmap_fragment:xh,envmap_common_pars_fragment:_h,envmap_pars_fragment:vh,envmap_pars_vertex:Mh,envmap_physical_pars_fragment:Dh,envmap_vertex:Sh,fog_vertex:yh,fog_pars_vertex:wh,fog_fragment:bh,fog_pars_fragment:Th,gradientmap_pars_fragment:Eh,lightmap_pars_fragment:Ah,lights_lambert_fragment:Ch,lights_lambert_pars_fragment:Rh,lights_pars_begin:Ph,lights_toon_fragment:Ih,lights_toon_pars_fragment:Lh,lights_phong_fragment:Uh,lights_phong_pars_fragment:Fh,lights_physical_fragment:Nh,lights_physical_pars_fragment:Oh,lights_fragment_begin:zh,lights_fragment_maps:Bh,lights_fragment_end:Gh,logdepthbuf_fragment:Hh,logdepthbuf_pars_fragment:kh,logdepthbuf_pars_vertex:Vh,logdepthbuf_vertex:Wh,map_fragment:Xh,map_pars_fragment:Yh,map_particle_fragment:$h,map_particle_pars_fragment:qh,metalnessmap_fragment:Zh,metalnessmap_pars_fragment:Jh,morphinstance_vertex:Kh,morphcolor_vertex:jh,morphnormal_vertex:Qh,morphtarget_pars_vertex:tf,morphtarget_vertex:ef,normal_fragment_begin:nf,normal_fragment_maps:of,normal_pars_fragment:sf,normal_pars_vertex:rf,normal_vertex:af,normalmap_pars_fragment:cf,clearcoat_normal_fragment_begin:lf,clearcoat_normal_fragment_maps:uf,clearcoat_pars_fragment:df,iridescence_pars_fragment:hf,opaque_fragment:ff,packing:pf,premultiplied_alpha_fragment:mf,project_vertex:gf,dithering_fragment:xf,dithering_pars_fragment:_f,roughnessmap_fragment:vf,roughnessmap_pars_fragment:Mf,shadowmap_pars_fragment:Sf,shadowmap_pars_vertex:yf,shadowmap_vertex:wf,shadowmask_pars_fragment:bf,skinbase_vertex:Tf,skinning_pars_vertex:Ef,skinning_vertex:Af,skinnormal_vertex:Cf,specularmap_fragment:Rf,specularmap_pars_fragment:Pf,tonemapping_fragment:Df,tonemapping_pars_fragment:If,transmission_fragment:Lf,transmission_pars_fragment:Uf,uv_pars_fragment:Ff,uv_pars_vertex:Nf,uv_vertex:Of,worldpos_vertex:zf,background_vert:Bf,background_frag:Gf,backgroundCube_vert:Hf,backgroundCube_frag:kf,cube_vert:Vf,cube_frag:Wf,depth_vert:Xf,depth_frag:Yf,distanceRGBA_vert:$f,distanceRGBA_frag:qf,equirect_vert:Zf,equirect_frag:Jf,linedashed_vert:Kf,linedashed_frag:jf,meshbasic_vert:Qf,meshbasic_frag:tp,meshlambert_vert:ep,meshlambert_frag:np,meshmatcap_vert:ip,meshmatcap_frag:op,meshnormal_vert:sp,meshnormal_frag:rp,meshphong_vert:ap,meshphong_frag:cp,meshphysical_vert:lp,meshphysical_frag:up,meshtoon_vert:dp,meshtoon_frag:hp,points_vert:fp,points_frag:pp,shadow_vert:mp,shadow_frag:gp,sprite_vert:xp,sprite_frag:_p},ie={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Re}},envmap:{envMap:{value:null},envMapRotation:{value:new Re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Re},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0},uvTransform:{value:new Re}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}}},Hn={basic:{uniforms:Sn([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:Sn([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new De(0)}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:Sn([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:Sn([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:Sn([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new De(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:Sn([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:Sn([ie.points,ie.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:Sn([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:Sn([ie.common,ie.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:Sn([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:Sn([ie.sprite,ie.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new Re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Re}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distanceRGBA:{uniforms:Sn([ie.common,ie.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distanceRGBA_vert,fragmentShader:Pe.distanceRGBA_frag},shadow:{uniforms:Sn([ie.lights,ie.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};Hn.physical={uniforms:Sn([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Re},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Re},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Re},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Re},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Re},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Re}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};const Ts={r:0,b:0,g:0},Ci=new Xn,vp=new Ve;function Mp(i,t,e,n,o,s,r){const a=new De(0);let l=s===!0?0:1,u,d,h=null,c=0,f=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1;const A=g(M);A===null?p(a,l):A&&A.isColor&&(p(A,1),v=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){const A=g(v);A&&(A.isCubeTexture||A.mapping===ks)?(d===void 0&&(d=new k(new he(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:_o(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(d)),Ci.copy(v.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(vp.makeRotationFromEuler(Ci)),d.material.toneMapped=Be.getTransfer(A.colorSpace)!==We,(h!==A||c!==A.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=A,c=A.version,f=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(u===void 0&&(u=new k(new yn(2,2),new oi({name:"BackgroundMaterial",uniforms:_o(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(u)),u.material.uniforms.t2D.value=A,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.toneMapped=Be.getTransfer(A.colorSpace)!==We,A.matrixAutoUpdate===!0&&A.updateMatrix(),u.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||c!==A.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=A,c=A.version,f=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null))}function p(M,v){M.getRGB(Ts,t0(i)),n.buffers.color.setClear(Ts.r,Ts.g,Ts.b,v,r)}function S(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:x,addToRenderList:m,dispose:S}}function Sp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},o=c(null);let s=o,r=!1;function a(_,b,I,U,F){let V=!1;const B=h(U,I,b);s!==B&&(s=B,u(s.object)),V=f(_,U,I,F),V&&g(_,U,I,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,v(_,b,I,U),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function u(_){return i.bindVertexArray(_)}function d(_){return i.deleteVertexArray(_)}function h(_,b,I){const U=I.wireframe===!0;let F=n[_.id];F===void 0&&(F={},n[_.id]=F);let V=F[b.id];V===void 0&&(V={},F[b.id]=V);let B=V[U];return B===void 0&&(B=c(l()),V[U]=B),B}function c(_){const b=[],I=[],U=[];for(let F=0;F<e;F++)b[F]=0,I[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:I,attributeDivisors:U,object:_,attributes:{},index:null}}function f(_,b,I,U){const F=s.attributes,V=b.attributes;let B=0;const N=I.getAttributes();for(const z in N)if(N[z].location>=0){const $=F[z];let H=V[z];if(H===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(H=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(H=_.instanceColor)),$===void 0||$.attribute!==H||H&&$.data!==H.data)return!0;B++}return s.attributesNum!==B||s.index!==U}function g(_,b,I,U){const F={},V=b.attributes;let B=0;const N=I.getAttributes();for(const z in N)if(N[z].location>=0){let $=V[z];$===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&($=_.instanceColor));const H={};H.attribute=$,$&&$.data&&(H.data=$.data),F[z]=H,B++}s.attributes=F,s.attributesNum=B,s.index=U}function x(){const _=s.newAttributes;for(let b=0,I=_.length;b<I;b++)_[b]=0}function m(_){p(_,0)}function p(_,b){const I=s.newAttributes,U=s.enabledAttributes,F=s.attributeDivisors;I[_]=1,U[_]===0&&(i.enableVertexAttribArray(_),U[_]=1),F[_]!==b&&(i.vertexAttribDivisor(_,b),F[_]=b)}function S(){const _=s.newAttributes,b=s.enabledAttributes;for(let I=0,U=b.length;I<U;I++)b[I]!==_[I]&&(i.disableVertexAttribArray(I),b[I]=0)}function M(_,b,I,U,F,V,B){B===!0?i.vertexAttribIPointer(_,b,I,F,V):i.vertexAttribPointer(_,b,I,U,F,V)}function v(_,b,I,U){x();const F=U.attributes,V=I.getAttributes(),B=b.defaultAttributeValues;for(const N in V){const z=V[N];if(z.location>=0){let X=F[N];if(X===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(X=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(X=_.instanceColor)),X!==void 0){const $=X.normalized,H=X.itemSize,Y=t.get(X);if(Y===void 0)continue;const dt=Y.buffer,W=Y.type,rt=Y.bytesPerElement,tt=W===i.INT||W===i.UNSIGNED_INT||X.gpuType===Ia;if(X.isInterleavedBufferAttribute){const it=X.data,St=it.stride,bt=X.offset;if(it.isInstancedInterleavedBuffer){for(let xt=0;xt<z.locationSize;xt++)p(z.location+xt,it.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let xt=0;xt<z.locationSize;xt++)m(z.location+xt);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let xt=0;xt<z.locationSize;xt++)M(z.location+xt,H/z.locationSize,W,$,St*rt,(bt+H/z.locationSize*xt)*rt,tt)}else{if(X.isInstancedBufferAttribute){for(let it=0;it<z.locationSize;it++)p(z.location+it,X.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let it=0;it<z.locationSize;it++)m(z.location+it);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let it=0;it<z.locationSize;it++)M(z.location+it,H/z.locationSize,W,$,H*rt,H/z.locationSize*it*rt,tt)}}else if(B!==void 0){const $=B[N];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(z.location,$);break;case 3:i.vertexAttrib3fv(z.location,$);break;case 4:i.vertexAttrib4fv(z.location,$);break;default:i.vertexAttrib1fv(z.location,$)}}}}S()}function A(){P();for(const _ in n){const b=n[_];for(const I in b){const U=b[I];for(const F in U)d(U[F].object),delete U[F];delete b[I]}delete n[_]}}function w(_){if(n[_.id]===void 0)return;const b=n[_.id];for(const I in b){const U=b[I];for(const F in U)d(U[F].object),delete U[F];delete b[I]}delete n[_.id]}function E(_){for(const b in n){const I=n[b];if(I[_.id]===void 0)continue;const U=I[_.id];for(const F in U)d(U[F].object),delete U[F];delete I[_.id]}}function P(){y(),r=!0,s!==o&&(s=o,u(s.object))}function y(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:P,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function yp(i,t,e){let n;function o(u){n=u}function s(u,d){i.drawArrays(n,u,d),e.update(d,n,1)}function r(u,d,h){h!==0&&(i.drawArraysInstanced(n,u,d,h),e.update(d,n,h))}function a(u,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,d,0,h);let f=0;for(let g=0;g<h;g++)f+=d[g];e.update(f,n,1)}function l(u,d,h,c){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u.length;g++)r(u[g],d[g],c[g]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,d,0,c,0,h);let g=0;for(let x=0;x<h;x++)g+=d[x]*c[x];e.update(g,n,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function wp(i,t,e,n){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");o=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(E){return!(E!==Gn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const P=E===Yo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ii&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Vn&&!P)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const d=l(u);d!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);const h=e.logarithmicDepthBuffer===!0,c=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reverseDepthBuffer:c,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:A,maxSamples:w}}function bp(i){const t=this;let e=null,n=0,o=!1,s=!1;const r=new Di,a=new Re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,c){const f=h.length!==0||c||n!==0||o;return o=c,n=h.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,c){e=d(h,c,0)},this.setState=function(h,c,f){const g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!o||g===null||g.length===0||s&&!m)s?d(null):u();else{const S=s?0:n,M=S*4;let v=p.clippingState||null;l.value=v,v=d(g,c,M,f);for(let A=0;A!==M;++A)v[A]=e[A];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,c,f,g){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=f+x*4,S=c.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=f;M!==x;++M,v+=4)r.copy(h[M]).applyMatrix4(S,a),r.normal.toArray(m,v),m[v+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Tp(i){let t=new WeakMap;function e(r,a){return a===Jr?r.mapping=fo:a===Kr&&(r.mapping=po),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Jr||a===Kr)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const u=new Nu(l.height);return u.fromEquirectangularTexture(i,r),t.set(r,u),r.addEventListener("dispose",o),e(u.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const ao=4,Xc=[.125,.215,.35,.446,.526,.582],Fi=20,Cr=new f0,Yc=new De;let Rr=null,Pr=0,Dr=0,Ir=!1;const Ii=(1+Math.sqrt(5))/2,io=1/Ii,$c=[new Z(-Ii,io,0),new Z(Ii,io,0),new Z(-io,0,Ii),new Z(io,0,Ii),new Z(0,Ii,-io),new Z(0,Ii,io),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],Ep=new Z;class qc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,o=100,s={}){const{size:r=256,position:a=Ep}=s;Rr=this._renderer.getRenderTarget(),Pr=this._renderer.getActiveCubeFace(),Dr=this._renderer.getActiveMipmapLevel(),Ir=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,o,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Rr,Pr,Dr),this._renderer.xr.enabled=Ir,t.scissorTest=!1,Es(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fo||t.mapping===po?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Rr=this._renderer.getRenderTarget(),Pr=this._renderer.getActiveCubeFace(),Dr=this._renderer.getActiveMipmapLevel(),Ir=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:Yo,format:Gn,colorSpace:xo,depthBuffer:!1},o=Zc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ap(s)),this._blurMaterial=Cp(s,t,e)}return o}_compileMaterial(t){const e=new k(this._lodPlanes[0],t);this._renderer.compile(e,Cr)}_sceneToCubeUV(t,e,n,o,s){const l=new Pn(90,1,e,n),u=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,c=h.autoClear,f=h.toneMapping;h.getClearColor(Yc),h.toneMapping=mi,h.autoClear=!1;const g=new ka({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),x=new k(new he,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(Yc),m=!0);for(let S=0;S<6;S++){const M=S%3;M===0?(l.up.set(0,u[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[S],s.y,s.z)):M===1?(l.up.set(0,0,u[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[S],s.z)):(l.up.set(0,u[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[S]));const v=this._cubeSize;Es(o,M*v,S>2?v:0,v,v),h.setRenderTarget(o),m&&h.render(x,l),h.render(t,l)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=c,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,o=t.mapping===fo||t.mapping===po;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jc());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new k(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Es(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Cr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=$c[(o-s-1)%$c.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,o,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,o,"latitudinal",s),this._halfBlur(r,t,n,n,o,"longitudinal",s)}_halfBlur(t,e,n,o,s,r,a){const l=this._renderer,u=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new k(this._lodPlanes[o],u),c=u.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Fi-1),x=s/g,m=isFinite(s)?1+Math.floor(d*x):Fi;m>Fi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fi}`);const p=[];let S=0;for(let E=0;E<Fi;++E){const P=E/x,y=Math.exp(-P*P/2);p.push(y),E===0?S+=y:E<m&&(S+=2*y)}for(let E=0;E<p.length;E++)p[E]=p[E]/S;c.envMap.value=t.texture,c.samples.value=m,c.weights.value=p,c.latitudinal.value=r==="latitudinal",a&&(c.poleAxis.value=a);const{_lodMax:M}=this;c.dTheta.value=g,c.mipInt.value=M-n;const v=this._sizeLods[o],A=3*v*(o>M-ao?o-M+ao:0),w=4*(this._cubeSize-v);Es(e,A,w,3*v,2*v),l.setRenderTarget(e),l.render(h,Cr)}}function Ap(i){const t=[],e=[],n=[];let o=i;const s=i-ao+1+Xc.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);e.push(a);let l=1/a;r>i-ao?l=Xc[r-i+ao-1]:r===0&&(l=0),n.push(l);const u=1/(a-2),d=-u,h=1+u,c=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*f),M=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let w=0;w<f;w++){const E=w%3*2/3-1,P=w>2?0:-1,y=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];S.set(y,x*g*w),M.set(c,m*g*w);const _=[w,w,w,w,w,w];v.set(_,p*g*w)}const A=new Ne;A.setAttribute("position",new Ae(S,x)),A.setAttribute("uv",new Ae(M,m)),A.setAttribute("faceIndex",new Ae(v,p)),t.push(A),o>ao&&o--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zc(i,t,e){const n=new Bi(i,t,e);return n.texture.mapping=ks,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Es(i,t,e,n,o){i.viewport.set(t,e,n,o),i.scissor.set(t,e,n,o)}function Cp(i,t,e){const n=new Float32Array(Fi),o=new Z(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:ja(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Jc(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ja(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Kc(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function ja(){return`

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
	`}function Rp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,u=l===Jr||l===Kr,d=l===fo||l===po;if(u||d){let h=t.get(a);const c=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==c)return e===null&&(e=new qc(i)),h=u?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return u&&f&&f.height>0||d&&f&&o(f)?(e===null&&(e=new qc(i)),h=u?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function o(a){let l=0;const u=6;for(let d=0;d<u;d++)a[d]!==void 0&&l++;return l===u}function s(a){const l=a.target;l.removeEventListener("dispose",s);const u=t.get(l);u!==void 0&&(t.delete(l),u.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Pp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let o;switch(n){case"WEBGL_depth_texture":o=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=i.getExtension(n)}return t[n]=o,o}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const o=e(n);return o===null&&Pi("THREE.WebGLRenderer: "+n+" extension not supported."),o}}}function Dp(i,t,e,n){const o={},s=new WeakMap;function r(h){const c=h.target;c.index!==null&&t.remove(c.index);for(const g in c.attributes)t.remove(c.attributes[g]);c.removeEventListener("dispose",r),delete o[c.id];const f=s.get(c);f&&(t.remove(f),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function a(h,c){return o[c.id]===!0||(c.addEventListener("dispose",r),o[c.id]=!0,e.memory.geometries++),c}function l(h){const c=h.attributes;for(const f in c)t.update(c[f],i.ARRAY_BUFFER)}function u(h){const c=[],f=h.index,g=h.attributes.position;let x=0;if(f!==null){const S=f.array;x=f.version;for(let M=0,v=S.length;M<v;M+=3){const A=S[M+0],w=S[M+1],E=S[M+2];c.push(A,w,w,E,E,A)}}else if(g!==void 0){const S=g.array;x=g.version;for(let M=0,v=S.length/3-1;M<v;M+=3){const A=M+0,w=M+1,E=M+2;c.push(A,w,w,E,E,A)}}else return;const m=new(Zl(c)?Ql:jl)(c,1);m.version=x;const p=s.get(h);p&&t.remove(p),s.set(h,m)}function d(h){const c=s.get(h);if(c){const f=h.index;f!==null&&c.version<f.version&&u(h)}else u(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function Ip(i,t,e){let n;function o(c){n=c}let s,r;function a(c){s=c.type,r=c.bytesPerElement}function l(c,f){i.drawElements(n,f,s,c*r),e.update(f,n,1)}function u(c,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,c*r,g),e.update(f,n,g))}function d(c,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,c,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(c,f,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<c.length;p++)u(c[p]/r,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,c,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*x[S];e.update(p,n,1)}}this.setMode=o,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Lp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:n}}function Up(i,t,e){const n=new WeakMap,o=new Xe;function s(r,a,l){const u=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let c=n.get(a);if(c===void 0||c.count!==h){let _=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",_)};var f=_;c!==void 0&&c.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),x===!0&&(v=2),m===!0&&(v=3);let A=a.attributes.position.count*v,w=1;A>t.maxTextureSize&&(w=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const E=new Float32Array(A*w*4*h),P=new Jl(E,A,w,h);P.type=Vn,P.needsUpdate=!0;const y=v*4;for(let b=0;b<h;b++){const I=p[b],U=S[b],F=M[b],V=A*w*4*b;for(let B=0;B<I.count;B++){const N=B*y;g===!0&&(o.fromBufferAttribute(I,B),E[V+N+0]=o.x,E[V+N+1]=o.y,E[V+N+2]=o.z,E[V+N+3]=0),x===!0&&(o.fromBufferAttribute(U,B),E[V+N+4]=o.x,E[V+N+5]=o.y,E[V+N+6]=o.z,E[V+N+7]=0),m===!0&&(o.fromBufferAttribute(F,B),E[V+N+8]=o.x,E[V+N+9]=o.y,E[V+N+10]=o.z,E[V+N+11]=F.itemSize===4?o.w:1)}}c={count:h,texture:P,size:new Zt(A,w)},n.set(a,c),a.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<u.length;m++)g+=u[m];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:s}}function Fp(i,t,e,n){let o=new WeakMap;function s(l){const u=n.render.frame,d=l.geometry,h=t.get(l,d);if(o.get(h)!==u&&(t.update(h),o.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),o.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),o.set(l,u))),l.isSkinnedMesh){const c=l.skeleton;o.get(c)!==u&&(c.update(),o.set(c,u))}return h}function r(){o=new WeakMap}function a(l){const u=l.target;u.removeEventListener("dispose",a),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:s,dispose:r}}const m0=new fn,jc=new o0(1,1),g0=new Jl,x0=new vu,_0=new n0,Qc=[],tl=[],el=new Float32Array(16),nl=new Float32Array(9),il=new Float32Array(4);function To(i,t,e){const n=i[0];if(n<=0||n>0)return i;const o=t*e;let s=Qc[o];if(s===void 0&&(s=new Float32Array(o),Qc[o]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(s,a)}return s}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xs(i,t){let e=tl[t];e===void 0&&(e=new Int32Array(t),tl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Np(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Op(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function Bp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function Gp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(an(e,n))return;il.set(n),i.uniformMatrix2fv(this.addr,!1,il),cn(e,n)}}function Hp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(an(e,n))return;nl.set(n),i.uniformMatrix3fv(this.addr,!1,nl),cn(e,n)}}function kp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(an(e,n))return;el.set(n),i.uniformMatrix4fv(this.addr,!1,el),cn(e,n)}}function Vp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Wp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function Xp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function Yp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function $p(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function qp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function Zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function Jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function Kp(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o);let s;this.type===i.SAMPLER_2D_SHADOW?(jc.compareFunction=ql,s=jc):s=m0,e.setTexture2D(t||s,o)}function jp(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture3D(t||x0,o)}function Qp(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTextureCube(t||_0,o)}function tm(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture2DArray(t||g0,o)}function em(i){switch(i){case 5126:return Np;case 35664:return Op;case 35665:return zp;case 35666:return Bp;case 35674:return Gp;case 35675:return Hp;case 35676:return kp;case 5124:case 35670:return Vp;case 35667:case 35671:return Wp;case 35668:case 35672:return Xp;case 35669:case 35673:return Yp;case 5125:return $p;case 36294:return qp;case 36295:return Zp;case 36296:return Jp;case 35678:case 36198:case 36298:case 36306:case 35682:return Kp;case 35679:case 36299:case 36307:return jp;case 35680:case 36300:case 36308:case 36293:return Qp;case 36289:case 36303:case 36311:case 36292:return tm}}function nm(i,t){i.uniform1fv(this.addr,t)}function im(i,t){const e=To(t,this.size,2);i.uniform2fv(this.addr,e)}function om(i,t){const e=To(t,this.size,3);i.uniform3fv(this.addr,e)}function sm(i,t){const e=To(t,this.size,4);i.uniform4fv(this.addr,e)}function rm(i,t){const e=To(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function am(i,t){const e=To(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cm(i,t){const e=To(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function lm(i,t){i.uniform1iv(this.addr,t)}function um(i,t){i.uniform2iv(this.addr,t)}function dm(i,t){i.uniform3iv(this.addr,t)}function hm(i,t){i.uniform4iv(this.addr,t)}function fm(i,t){i.uniform1uiv(this.addr,t)}function pm(i,t){i.uniform2uiv(this.addr,t)}function mm(i,t){i.uniform3uiv(this.addr,t)}function gm(i,t){i.uniform4uiv(this.addr,t)}function xm(i,t,e){const n=this.cache,o=t.length,s=Xs(e,o);an(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let r=0;r!==o;++r)e.setTexture2D(t[r]||m0,s[r])}function _m(i,t,e){const n=this.cache,o=t.length,s=Xs(e,o);an(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let r=0;r!==o;++r)e.setTexture3D(t[r]||x0,s[r])}function vm(i,t,e){const n=this.cache,o=t.length,s=Xs(e,o);an(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let r=0;r!==o;++r)e.setTextureCube(t[r]||_0,s[r])}function Mm(i,t,e){const n=this.cache,o=t.length,s=Xs(e,o);an(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let r=0;r!==o;++r)e.setTexture2DArray(t[r]||g0,s[r])}function Sm(i){switch(i){case 5126:return nm;case 35664:return im;case 35665:return om;case 35666:return sm;case 35674:return rm;case 35675:return am;case 35676:return cm;case 5124:case 35670:return lm;case 35667:case 35671:return um;case 35668:case 35672:return dm;case 35669:case 35673:return hm;case 5125:return fm;case 36294:return pm;case 36295:return mm;case 36296:return gm;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return _m;case 35680:case 36300:case 36308:case 36293:return vm;case 36289:case 36303:case 36311:case 36292:return Mm}}class ym{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=em(e.type)}}class wm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sm(e.type)}}class bm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(t,e[a.id],n)}}}const Lr=/(\w+)(\])?(\[|\.)?/g;function ol(i,t){i.seq.push(t),i.map[t.id]=t}function Tm(i,t,e){const n=i.name,o=n.length;for(Lr.lastIndex=0;;){const s=Lr.exec(n),r=Lr.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&r+2===o){ol(e,u===void 0?new ym(a,i,t):new wm(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new bm(a),ol(e,h)),e=h}}}class Fs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const s=t.getActiveUniform(e,o),r=t.getUniformLocation(e,s.name);Tm(s,r,this)}}setValue(t,e,n,o){const s=this.map[e];s!==void 0&&s.setValue(t,n,o)}setOptional(t,e,n){const o=e[n];o!==void 0&&this.setValue(t,n,o)}static upload(t,e,n,o){for(let s=0,r=e.length;s!==r;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,o)}}static seqWithValue(t,e){const n=[];for(let o=0,s=t.length;o!==s;++o){const r=t[o];r.id in e&&n.push(r)}return n}}function sl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Em=37297;let Am=0;function Cm(i,t){const e=i.split(`
`),n=[],o=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=o;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const rl=new Re;function Rm(i){Be._getMatrix(rl,Be.workingColorSpace,i);const t=`mat3( ${rl.elements.map(e=>e.toFixed(4))} )`;switch(Be.getTransfer(i)){case Ns:return[t,"LinearTransferOETF"];case We:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function al(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=i.getShaderInfoLog(t).trim();if(n&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+o+`

`+Cm(i.getShaderSource(t),r)}else return o}function Pm(i,t){const e=Rm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Dm(i,t){let e;switch(t){case Y0:e="Linear";break;case $0:e="Reinhard";break;case q0:e="Cineon";break;case Nl:e="ACESFilmic";break;case J0:e="AgX";break;case K0:e="Neutral";break;case Z0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const As=new Z;function Im(){Be.getLuminanceCoefficients(As);const i=As.x.toFixed(4),t=As.y.toFixed(4),e=As.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function Um(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let o=0;o<n;o++){const s=i.getActiveAttrib(t,o),r=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Oo(i){return i!==""}function cl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ll(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Nm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pa(i){return i.replace(Nm,zm)}const Om=new Map;function zm(i,t){let e=Pe[t];if(e===void 0){const n=Om.get(t);if(n!==void 0)e=Pe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Pa(e)}const Bm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ul(i){return i.replace(Bm,Gm)}function Gm(i,t,e,n){let o="";for(let s=parseInt(t);s<parseInt(e);s++)o+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function dl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Hm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ll?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ul?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function km(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case fo:case po:t="ENVMAP_TYPE_CUBE";break;case ks:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case po:t="ENVMAP_MODE_REFRACTION";break}return t}function Wm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fl:t="ENVMAP_BLENDING_MULTIPLY";break;case W0:t="ENVMAP_BLENDING_MIX";break;case X0:t="ENVMAP_BLENDING_ADD";break}return t}function Xm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ym(i,t,e,n){const o=i.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=Hm(e),u=km(e),d=Vm(e),h=Wm(e),c=Xm(e),f=Lm(e),g=Um(s),x=o.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Oo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Oo).join(`
`),p.length>0&&(p+=`
`)):(m=[dl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),p=[dl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?Pe.tonemapping_pars_fragment:"",e.toneMapping!==mi?Dm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Pe.colorspace_pars_fragment,Pm("linearToOutputTexel",e.outputColorSpace),Im(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oo).join(`
`)),r=Pa(r),r=cl(r,e),r=ll(r,e),a=Pa(a),a=cl(a,e),a=ll(a,e),r=ul(r),a=ul(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=S+m+r,v=S+p+a,A=sl(o,o.VERTEX_SHADER,M),w=sl(o,o.FRAGMENT_SHADER,v);o.attachShader(x,A),o.attachShader(x,w),e.index0AttributeName!==void 0?o.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(x,0,"position"),o.linkProgram(x);function E(b){if(i.debug.checkShaderErrors){const I=o.getProgramInfoLog(x).trim(),U=o.getShaderInfoLog(A).trim(),F=o.getShaderInfoLog(w).trim();let V=!0,B=!0;if(o.getProgramParameter(x,o.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,x,A,w);else{const N=al(o,A,"vertex"),z=al(o,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(x,o.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+I+`
`+N+`
`+z)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||F==="")&&(B=!1);B&&(b.diagnostics={runnable:V,programLog:I,vertexShader:{log:U,prefix:m},fragmentShader:{log:F,prefix:p}})}o.deleteShader(A),o.deleteShader(w),P=new Fs(o,x),y=Fm(o,x)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=o.getProgramParameter(x,Em)),_},this.destroy=function(){n.releaseStatesOfProgram(this),o.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Am++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=w,this}let $m=0;class qm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,o=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Zm(t),e.set(t,n)),n}}class Zm{constructor(t){this.id=$m++,this.code=t,this.usedTimes=0}}function Jm(i,t,e,n,o,s,r){const a=new Ha,l=new qm,u=new Set,d=[],h=o.logarithmicDepthBuffer,c=o.vertexTextures;let f=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return u.add(y),y===0?"uv":`uv${y}`}function m(y,_,b,I,U){const F=I.fog,V=U.geometry,B=y.isMeshStandardMaterial?I.environment:null,N=(y.isMeshStandardMaterial?e:t).get(y.envMap||B),z=N&&N.mapping===ks?N.image.height:null,X=g[y.type];y.precision!==null&&(f=o.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const $=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,H=$!==void 0?$.length:0;let Y=0;V.morphAttributes.position!==void 0&&(Y=1),V.morphAttributes.normal!==void 0&&(Y=2),V.morphAttributes.color!==void 0&&(Y=3);let dt,W,rt,tt;if(X){const Vt=Hn[X];dt=Vt.vertexShader,W=Vt.fragmentShader}else dt=y.vertexShader,W=y.fragmentShader,l.update(y),rt=l.getVertexShaderID(y),tt=l.getFragmentShaderID(y);const it=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),bt=U.isInstancedMesh===!0,xt=U.isBatchedMesh===!0,Lt=!!y.map,ct=!!y.matcap,q=!!N,D=!!y.aoMap,ht=!!y.lightMap,et=!!y.bumpMap,ft=!!y.normalMap,_t=!!y.displacementMap,Ht=!!y.emissiveMap,Dt=!!y.metalnessMap,L=!!y.roughnessMap,C=y.anisotropy>0,j=y.clearcoat>0,pt=y.dispersion>0,gt=y.iridescence>0,mt=y.sheen>0,kt=y.transmission>0,Ut=C&&!!y.anisotropyMap,Ot=j&&!!y.clearcoatMap,jt=j&&!!y.clearcoatNormalMap,wt=j&&!!y.clearcoatRoughnessMap,Gt=gt&&!!y.iridescenceMap,Jt=gt&&!!y.iridescenceThicknessMap,ne=mt&&!!y.sheenColorMap,zt=mt&&!!y.sheenRoughnessMap,st=!!y.specularMap,Rt=!!y.specularColorMap,Mt=!!y.specularIntensityMap,O=kt&&!!y.transmissionMap,at=kt&&!!y.thicknessMap,J=!!y.gradientMap,nt=!!y.alphaMap,lt=y.alphaTest>0,vt=!!y.alphaHash,Pt=!!y.extensions;let Qt=mi;y.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Qt=i.toneMapping);const Kt={shaderID:X,shaderType:y.type,shaderName:y.name,vertexShader:dt,fragmentShader:W,defines:y.defines,customVertexShaderID:rt,customFragmentShaderID:tt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:xt,batchingColor:xt&&U._colorsTexture!==null,instancing:bt,instancingColor:bt&&U.instanceColor!==null,instancingMorph:bt&&U.morphTexture!==null,supportsVertexTextures:c,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:xo,alphaToCoverage:!!y.alphaToCoverage,map:Lt,matcap:ct,envMap:q,envMapMode:q&&N.mapping,envMapCubeUVHeight:z,aoMap:D,lightMap:ht,bumpMap:et,normalMap:ft,displacementMap:c&&_t,emissiveMap:Ht,normalMapObjectSpace:ft&&y.normalMapType===eu,normalMapTangentSpace:ft&&y.normalMapType===$l,metalnessMap:Dt,roughnessMap:L,anisotropy:C,anisotropyMap:Ut,clearcoat:j,clearcoatMap:Ot,clearcoatNormalMap:jt,clearcoatRoughnessMap:wt,dispersion:pt,iridescence:gt,iridescenceMap:Gt,iridescenceThicknessMap:Jt,sheen:mt,sheenColorMap:ne,sheenRoughnessMap:zt,specularMap:st,specularColorMap:Rt,specularIntensityMap:Mt,transmission:kt,transmissionMap:O,thicknessMap:at,gradientMap:J,opaque:y.transparent===!1&&y.blending===co&&y.alphaToCoverage===!1,alphaMap:nt,alphaTest:lt,alphaHash:vt,combine:y.combine,mapUv:Lt&&x(y.map.channel),aoMapUv:D&&x(y.aoMap.channel),lightMapUv:ht&&x(y.lightMap.channel),bumpMapUv:et&&x(y.bumpMap.channel),normalMapUv:ft&&x(y.normalMap.channel),displacementMapUv:_t&&x(y.displacementMap.channel),emissiveMapUv:Ht&&x(y.emissiveMap.channel),metalnessMapUv:Dt&&x(y.metalnessMap.channel),roughnessMapUv:L&&x(y.roughnessMap.channel),anisotropyMapUv:Ut&&x(y.anisotropyMap.channel),clearcoatMapUv:Ot&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:jt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:zt&&x(y.sheenRoughnessMap.channel),specularMapUv:st&&x(y.specularMap.channel),specularColorMapUv:Rt&&x(y.specularColorMap.channel),specularIntensityMapUv:Mt&&x(y.specularIntensityMap.channel),transmissionMapUv:O&&x(y.transmissionMap.channel),thicknessMapUv:at&&x(y.thicknessMap.channel),alphaMapUv:nt&&x(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ft||C),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(Lt||nt),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:St,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:Y,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qt,decodeVideoTexture:Lt&&y.map.isVideoTexture===!0&&Be.getTransfer(y.map.colorSpace)===We,decodeVideoTextureEmissive:Ht&&y.emissiveMap.isVideoTexture===!0&&Be.getTransfer(y.emissiveMap.colorSpace)===We,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ye,flipSided:y.side===wn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Pt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&y.extensions.multiDraw===!0||xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Kt.vertexUv1s=u.has(1),Kt.vertexUv2s=u.has(2),Kt.vertexUv3s=u.has(3),u.clear(),Kt}function p(y){const _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(const b in y.defines)_.push(b),_.push(y.defines[b]);return y.isRawShaderMaterial===!1&&(S(_,y),M(_,y),_.push(i.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function S(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function M(y,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const _=g[y.type];let b;if(_){const I=Hn[_];b=Iu.clone(I.uniforms)}else b=y.uniforms;return b}function A(y,_){let b;for(let I=0,U=d.length;I<U;I++){const F=d[I];if(F.cacheKey===_){b=F,++b.usedTimes;break}}return b===void 0&&(b=new Ym(i,_,y,s),d.push(b)),b}function w(y){if(--y.usedTimes===0){const _=d.indexOf(y);d[_]=d[d.length-1],d.pop(),y.destroy()}}function E(y){l.remove(y)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:w,releaseShaderCache:E,programs:d,dispose:P}}function Km(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function o(r,a,l){i.get(r)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:o,dispose:s}}function jm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function hl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function fl(){const i=[];let t=0;const e=[],n=[],o=[];function s(){t=0,e.length=0,n.length=0,o.length=0}function r(h,c,f,g,x,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:c,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=c,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),t++,p}function a(h,c,f,g,x,m){const p=r(h,c,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?o.push(p):e.push(p)}function l(h,c,f,g,x,m){const p=r(h,c,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?o.unshift(p):e.unshift(p)}function u(h,c){e.length>1&&e.sort(h||jm),n.length>1&&n.sort(c||hl),o.length>1&&o.sort(c||hl)}function d(){for(let h=t,c=i.length;h<c;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:o,init:s,push:a,unshift:l,finish:d,sort:u}}function Qm(){let i=new WeakMap;function t(n,o){const s=i.get(n);let r;return s===void 0?(r=new fl,i.set(n,[r])):o>=s.length?(r=new fl,s.push(r)):r=s[o],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function tg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Z,color:new De};break;case"SpotLight":e={position:new Z,direction:new Z,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new De,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new De,groundColor:new De};break;case"RectAreaLight":e={color:new De,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function eg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let ng=0;function ig(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function og(i){const t=new tg,e=eg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new Z);const o=new Z,s=new Ve,r=new Ve;function a(u){let d=0,h=0,c=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,S=0,M=0,v=0,A=0,w=0,E=0;u.sort(ig);for(let y=0,_=u.length;y<_;y++){const b=u[y],I=b.color,U=b.intensity,F=b.distance,V=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)d+=I.r*U,h+=I.g*U,c+=I.b*U;else if(b.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(b.sh.coefficients[B],U);E++}else if(b.isDirectionalLight){const B=t.get(b);if(B.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const N=b.shadow,z=e.get(b);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=b.shadow.matrix,S++}n.directional[f]=B,f++}else if(b.isSpotLight){const B=t.get(b);B.position.setFromMatrixPosition(b.matrixWorld),B.color.copy(I).multiplyScalar(U),B.distance=F,B.coneCos=Math.cos(b.angle),B.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),B.decay=b.decay,n.spot[x]=B;const N=b.shadow;if(b.map&&(n.spotLightMap[A]=b.map,A++,N.updateMatrices(b),b.castShadow&&w++),n.spotLightMatrix[x]=N.matrix,b.castShadow){const z=e.get(b);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=V,v++}x++}else if(b.isRectAreaLight){const B=t.get(b);B.color.copy(I).multiplyScalar(U),B.halfWidth.set(b.width*.5,0,0),B.halfHeight.set(0,b.height*.5,0),n.rectArea[m]=B,m++}else if(b.isPointLight){const B=t.get(b);if(B.color.copy(b.color).multiplyScalar(b.intensity),B.distance=b.distance,B.decay=b.decay,b.castShadow){const N=b.shadow,z=e.get(b);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,z.shadowCameraNear=N.camera.near,z.shadowCameraFar=N.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=b.shadow.matrix,M++}n.point[g]=B,g++}else if(b.isHemisphereLight){const B=t.get(b);B.skyColor.copy(b.color).multiplyScalar(U),B.groundColor.copy(b.groundColor).multiplyScalar(U),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ie.LTC_FLOAT_1,n.rectAreaLTC2=ie.LTC_FLOAT_2):(n.rectAreaLTC1=ie.LTC_HALF_1,n.rectAreaLTC2=ie.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=c;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==S||P.numPointShadows!==M||P.numSpotShadows!==v||P.numSpotMaps!==A||P.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,P.directionalLength=f,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=S,P.numPointShadows=M,P.numSpotShadows=v,P.numSpotMaps=A,P.numLightProbes=E,n.version=ng++)}function l(u,d){let h=0,c=0,f=0,g=0,x=0;const m=d.matrixWorldInverse;for(let p=0,S=u.length;p<S;p++){const M=u[p];if(M.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),o.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(m),h++}else if(M.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),o.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),r.identity(),s.copy(M.matrixWorld),s.premultiply(m),r.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const v=n.point[c];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),c++}else if(M.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function pl(i){const t=new og(i),e=[],n=[];function o(d){u.camera=d,e.length=0,n.length=0}function s(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const u={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:u,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function sg(i){let t=new WeakMap;function e(o,s=0){const r=t.get(o);let a;return r===void 0?(a=new pl(i),t.set(o,[a])):s>=r.length?(a=new pl(i),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const rg=`void main() {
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
}`;function cg(i,t,e){let n=new Wa;const o=new Zt,s=new Zt,r=new Xe,a=new Td({depthPacking:tu}),l=new Ed,u={},d=e.maxTextureSize,h={[_i]:wn,[wn]:_i,[Ye]:Ye},c=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:rg,fragmentShader:ag}),f=c.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ne;g.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new k(g,c),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ll;let p=this.type;this.render=function(w,E,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const y=i.getRenderTarget(),_=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),I=i.state;I.setBlending(pi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=p!==ti&&this.type===ti,F=p===ti&&this.type!==ti;for(let V=0,B=w.length;V<B;V++){const N=w[V],z=N.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;o.copy(z.mapSize);const X=z.getFrameExtents();if(o.multiply(X),s.copy(z.mapSize),(o.x>d||o.y>d)&&(o.x>d&&(s.x=Math.floor(d/X.x),o.x=s.x*X.x,z.mapSize.x=s.x),o.y>d&&(s.y=Math.floor(d/X.y),o.y=s.y*X.y,z.mapSize.y=s.y)),z.map===null||U===!0||F===!0){const H=this.type!==ti?{minFilter:Dn,magFilter:Dn}:{};z.map!==null&&z.map.dispose(),z.map=new Bi(o.x,o.y,H),z.map.texture.name=N.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const $=z.getViewportCount();for(let H=0;H<$;H++){const Y=z.getViewport(H);r.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),I.viewport(r),z.updateMatrices(N,H),n=z.getFrustum(),v(E,P,z.camera,N,this.type)}z.isPointLightShadow!==!0&&this.type===ti&&S(z,P),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,_,b)};function S(w,E){const P=t.update(x);c.defines.VSM_SAMPLES!==w.blurSamples&&(c.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,c.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Bi(o.x,o.y)),c.uniforms.shadow_pass.value=w.map.texture,c.uniforms.resolution.value=w.mapSize,c.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,P,c,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,P,f,x,null)}function M(w,E,P,y){let _=null;const b=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(b!==void 0)_=b;else if(_=P.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const I=_.uuid,U=E.uuid;let F=u[I];F===void 0&&(F={},u[I]=F);let V=F[U];V===void 0&&(V=_.clone(),F[U]=V,E.addEventListener("dispose",A)),_=V}if(_.visible=E.visible,_.wireframe=E.wireframe,y===ti?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:h[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const I=i.properties.get(_);I.light=P}return _}function v(w,E,P,y,_){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===ti)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const U=t.update(w),F=w.material;if(Array.isArray(F)){const V=U.groups;for(let B=0,N=V.length;B<N;B++){const z=V[B],X=F[z.materialIndex];if(X&&X.visible){const $=M(w,X,y,_);w.onBeforeShadow(i,w,E,P,U,$,z),i.renderBufferDirect(P,null,U,$,w,z),w.onAfterShadow(i,w,E,P,U,$,z)}}}else if(F.visible){const V=M(w,F,y,_);w.onBeforeShadow(i,w,E,P,U,V,null),i.renderBufferDirect(P,null,U,V,w,null),w.onAfterShadow(i,w,E,P,U,V,null)}}const I=w.children;for(let U=0,F=I.length;U<F;U++)v(I[U],E,P,y,_)}function A(w){w.target.removeEventListener("dispose",A);for(const P in u){const y=u[P],_=w.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}const lg={[Vr]:Wr,[Xr]:qr,[Yr]:Zr,[ho]:$r,[Wr]:Vr,[qr]:Xr,[Zr]:Yr,[$r]:ho};function ug(i,t){function e(){let O=!1;const at=new Xe;let J=null;const nt=new Xe(0,0,0,0);return{setMask:function(lt){J!==lt&&!O&&(i.colorMask(lt,lt,lt,lt),J=lt)},setLocked:function(lt){O=lt},setClear:function(lt,vt,Pt,Qt,Kt){Kt===!0&&(lt*=Qt,vt*=Qt,Pt*=Qt),at.set(lt,vt,Pt,Qt),nt.equals(at)===!1&&(i.clearColor(lt,vt,Pt,Qt),nt.copy(at))},reset:function(){O=!1,J=null,nt.set(-1,0,0,0)}}}function n(){let O=!1,at=!1,J=null,nt=null,lt=null;return{setReversed:function(vt){if(at!==vt){const Pt=t.get("EXT_clip_control");at?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT);const Qt=lt;lt=null,this.setClear(Qt)}at=vt},getReversed:function(){return at},setTest:function(vt){vt?it(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(vt){J!==vt&&!O&&(i.depthMask(vt),J=vt)},setFunc:function(vt){if(at&&(vt=lg[vt]),nt!==vt){switch(vt){case Vr:i.depthFunc(i.NEVER);break;case Wr:i.depthFunc(i.ALWAYS);break;case Xr:i.depthFunc(i.LESS);break;case ho:i.depthFunc(i.LEQUAL);break;case Yr:i.depthFunc(i.EQUAL);break;case $r:i.depthFunc(i.GEQUAL);break;case qr:i.depthFunc(i.GREATER);break;case Zr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=vt}},setLocked:function(vt){O=vt},setClear:function(vt){lt!==vt&&(at&&(vt=1-vt),i.clearDepth(vt),lt=vt)},reset:function(){O=!1,J=null,nt=null,lt=null,at=!1}}}function o(){let O=!1,at=null,J=null,nt=null,lt=null,vt=null,Pt=null,Qt=null,Kt=null;return{setTest:function(Vt){O||(Vt?it(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(Vt){at!==Vt&&!O&&(i.stencilMask(Vt),at=Vt)},setFunc:function(Vt,re,ye){(J!==Vt||nt!==re||lt!==ye)&&(i.stencilFunc(Vt,re,ye),J=Vt,nt=re,lt=ye)},setOp:function(Vt,re,ye){(vt!==Vt||Pt!==re||Qt!==ye)&&(i.stencilOp(Vt,re,ye),vt=Vt,Pt=re,Qt=ye)},setLocked:function(Vt){O=Vt},setClear:function(Vt){Kt!==Vt&&(i.clearStencil(Vt),Kt=Vt)},reset:function(){O=!1,at=null,J=null,nt=null,lt=null,vt=null,Pt=null,Qt=null,Kt=null}}}const s=new e,r=new n,a=new o,l=new WeakMap,u=new WeakMap;let d={},h={},c=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,M=null,v=null,A=null,w=null,E=new De(0,0,0),P=0,y=!1,_=null,b=null,I=null,U=null,F=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,N=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=N>=1):z.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=N>=2);let X=null,$={};const H=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),dt=new Xe().fromArray(H),W=new Xe().fromArray(Y);function rt(O,at,J,nt){const lt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(O,vt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<J;Pt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(at+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return vt}const tt={};tt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),it(i.DEPTH_TEST),r.setFunc(ho),et(!1),ft(ic),it(i.CULL_FACE),D(pi);function it(O){d[O]!==!0&&(i.enable(O),d[O]=!0)}function St(O){d[O]!==!1&&(i.disable(O),d[O]=!1)}function bt(O,at){return h[O]!==at?(i.bindFramebuffer(O,at),h[O]=at,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=at),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=at),!0):!1}function xt(O,at){let J=f,nt=!1;if(O){J=c.get(at),J===void 0&&(J=[],c.set(at,J));const lt=O.textures;if(J.length!==lt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Pt=lt.length;vt<Pt;vt++)J[vt]=i.COLOR_ATTACHMENT0+vt;J.length=lt.length,nt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,nt=!0);nt&&i.drawBuffers(J)}function Lt(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const ct={[Li]:i.FUNC_ADD,[A0]:i.FUNC_SUBTRACT,[C0]:i.FUNC_REVERSE_SUBTRACT};ct[R0]=i.MIN,ct[P0]=i.MAX;const q={[D0]:i.ZERO,[I0]:i.ONE,[L0]:i.SRC_COLOR,[Hr]:i.SRC_ALPHA,[B0]:i.SRC_ALPHA_SATURATE,[O0]:i.DST_COLOR,[F0]:i.DST_ALPHA,[U0]:i.ONE_MINUS_SRC_COLOR,[kr]:i.ONE_MINUS_SRC_ALPHA,[z0]:i.ONE_MINUS_DST_COLOR,[N0]:i.ONE_MINUS_DST_ALPHA,[G0]:i.CONSTANT_COLOR,[H0]:i.ONE_MINUS_CONSTANT_COLOR,[k0]:i.CONSTANT_ALPHA,[V0]:i.ONE_MINUS_CONSTANT_ALPHA};function D(O,at,J,nt,lt,vt,Pt,Qt,Kt,Vt){if(O===pi){x===!0&&(St(i.BLEND),x=!1);return}if(x===!1&&(it(i.BLEND),x=!0),O!==E0){if(O!==m||Vt!==y){if((p!==Li||v!==Li)&&(i.blendEquation(i.FUNC_ADD),p=Li,v=Li),Vt)switch(O){case co:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oc:i.blendFunc(i.ONE,i.ONE);break;case sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case co:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}S=null,M=null,A=null,w=null,E.set(0,0,0),P=0,m=O,y=Vt}return}lt=lt||at,vt=vt||J,Pt=Pt||nt,(at!==p||lt!==v)&&(i.blendEquationSeparate(ct[at],ct[lt]),p=at,v=lt),(J!==S||nt!==M||vt!==A||Pt!==w)&&(i.blendFuncSeparate(q[J],q[nt],q[vt],q[Pt]),S=J,M=nt,A=vt,w=Pt),(Qt.equals(E)===!1||Kt!==P)&&(i.blendColor(Qt.r,Qt.g,Qt.b,Kt),E.copy(Qt),P=Kt),m=O,y=!1}function ht(O,at){O.side===Ye?St(i.CULL_FACE):it(i.CULL_FACE);let J=O.side===wn;at&&(J=!J),et(J),O.blending===co&&O.transparent===!1?D(pi):D(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),s.setMask(O.colorWrite);const nt=O.stencilWrite;a.setTest(nt),nt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ht(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(O){_!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),_=O)}function ft(O){O!==b0?(it(i.CULL_FACE),O!==b&&(O===ic?i.cullFace(i.BACK):O===T0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),b=O}function _t(O){O!==I&&(B&&i.lineWidth(O),I=O)}function Ht(O,at,J){O?(it(i.POLYGON_OFFSET_FILL),(U!==at||F!==J)&&(i.polygonOffset(at,J),U=at,F=J)):St(i.POLYGON_OFFSET_FILL)}function Dt(O){O?it(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function L(O){O===void 0&&(O=i.TEXTURE0+V-1),X!==O&&(i.activeTexture(O),X=O)}function C(O,at,J){J===void 0&&(X===null?J=i.TEXTURE0+V-1:J=X);let nt=$[J];nt===void 0&&(nt={type:void 0,texture:void 0},$[J]=nt),(nt.type!==O||nt.texture!==at)&&(X!==J&&(i.activeTexture(J),X=J),i.bindTexture(O,at||tt[O]),nt.type=O,nt.texture=at)}function j(){const O=$[X];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function mt(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function kt(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function jt(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Gt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Jt(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ne(O){dt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),dt.copy(O))}function zt(O){W.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),W.copy(O))}function st(O,at){let J=u.get(at);J===void 0&&(J=new WeakMap,u.set(at,J));let nt=J.get(O);nt===void 0&&(nt=i.getUniformBlockIndex(at,O.name),J.set(O,nt))}function Rt(O,at){const nt=u.get(at).get(O);l.get(at)!==nt&&(i.uniformBlockBinding(at,nt,O.__bindingPointIndex),l.set(at,nt))}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},X=null,$={},h={},c=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,M=null,v=null,A=null,w=null,E=new De(0,0,0),P=0,y=!1,_=null,b=null,I=null,U=null,F=null,dt.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:it,disable:St,bindFramebuffer:bt,drawBuffers:xt,useProgram:Lt,setBlending:D,setMaterial:ht,setFlipSided:et,setCullFace:ft,setLineWidth:_t,setPolygonOffset:Ht,setScissorTest:Dt,activeTexture:L,bindTexture:C,unbindTexture:j,compressedTexImage2D:pt,compressedTexImage3D:gt,texImage2D:Gt,texImage3D:Jt,updateUBOMapping:st,uniformBlockBinding:Rt,texStorage2D:jt,texStorage3D:wt,texSubImage2D:mt,texSubImage3D:kt,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Ot,scissor:ne,viewport:zt,reset:Mt}}function dg(i,t,e,n,o,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Zt,d=new WeakMap;let h;const c=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,C){return f?new OffscreenCanvas(L,C):ko("canvas")}function x(L,C,j){let pt=1;const gt=Dt(L);if((gt.width>j||gt.height>j)&&(pt=j/Math.max(gt.width,gt.height)),pt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const mt=Math.floor(pt*gt.width),kt=Math.floor(pt*gt.height);h===void 0&&(h=g(mt,kt));const Ut=C?g(mt,kt):h;return Ut.width=mt,Ut.height=kt,Ut.getContext("2d").drawImage(L,0,0,mt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+mt+"x"+kt+")."),Ut}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(L,C,j,pt,gt=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let mt=C;if(C===i.RED&&(j===i.FLOAT&&(mt=i.R32F),j===i.HALF_FLOAT&&(mt=i.R16F),j===i.UNSIGNED_BYTE&&(mt=i.R8)),C===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(mt=i.R8UI),j===i.UNSIGNED_SHORT&&(mt=i.R16UI),j===i.UNSIGNED_INT&&(mt=i.R32UI),j===i.BYTE&&(mt=i.R8I),j===i.SHORT&&(mt=i.R16I),j===i.INT&&(mt=i.R32I)),C===i.RG&&(j===i.FLOAT&&(mt=i.RG32F),j===i.HALF_FLOAT&&(mt=i.RG16F),j===i.UNSIGNED_BYTE&&(mt=i.RG8)),C===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(mt=i.RG8UI),j===i.UNSIGNED_SHORT&&(mt=i.RG16UI),j===i.UNSIGNED_INT&&(mt=i.RG32UI),j===i.BYTE&&(mt=i.RG8I),j===i.SHORT&&(mt=i.RG16I),j===i.INT&&(mt=i.RG32I)),C===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(mt=i.RGB8UI),j===i.UNSIGNED_SHORT&&(mt=i.RGB16UI),j===i.UNSIGNED_INT&&(mt=i.RGB32UI),j===i.BYTE&&(mt=i.RGB8I),j===i.SHORT&&(mt=i.RGB16I),j===i.INT&&(mt=i.RGB32I)),C===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(mt=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(mt=i.RGBA16UI),j===i.UNSIGNED_INT&&(mt=i.RGBA32UI),j===i.BYTE&&(mt=i.RGBA8I),j===i.SHORT&&(mt=i.RGBA16I),j===i.INT&&(mt=i.RGBA32I)),C===i.RGB&&j===i.UNSIGNED_INT_5_9_9_9_REV&&(mt=i.RGB9_E5),C===i.RGBA){const kt=gt?Ns:Be.getTransfer(pt);j===i.FLOAT&&(mt=i.RGBA32F),j===i.HALF_FLOAT&&(mt=i.RGBA16F),j===i.UNSIGNED_BYTE&&(mt=kt===We?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(mt=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(mt=i.RGB5_A1)}return(mt===i.R16F||mt===i.R32F||mt===i.RG16F||mt===i.RG32F||mt===i.RGBA16F||mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function v(L,C){let j;return L?C===null||C===zi||C===mo?j=i.DEPTH24_STENCIL8:C===Vn?j=i.DEPTH32F_STENCIL8:C===Ho&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===zi||C===mo?j=i.DEPTH_COMPONENT24:C===Vn?j=i.DEPTH_COMPONENT32F:C===Ho&&(j=i.DEPTH_COMPONENT16),j}function A(L,C){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Dn&&L.minFilter!==kn?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function w(L){const C=L.target;C.removeEventListener("dispose",w),P(C),C.isVideoTexture&&d.delete(C)}function E(L){const C=L.target;C.removeEventListener("dispose",E),_(C)}function P(L){const C=n.get(L);if(C.__webglInit===void 0)return;const j=L.source,pt=c.get(j);if(pt){const gt=pt[C.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&y(L),Object.keys(pt).length===0&&c.delete(j)}n.remove(L)}function y(L){const C=n.get(L);i.deleteTexture(C.__webglTexture);const j=L.source,pt=c.get(j);delete pt[C.__cacheKey],r.memory.textures--}function _(L){const C=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(C.__webglFramebuffer[pt]))for(let gt=0;gt<C.__webglFramebuffer[pt].length;gt++)i.deleteFramebuffer(C.__webglFramebuffer[pt][gt]);else i.deleteFramebuffer(C.__webglFramebuffer[pt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[pt])}else{if(Array.isArray(C.__webglFramebuffer))for(let pt=0;pt<C.__webglFramebuffer.length;pt++)i.deleteFramebuffer(C.__webglFramebuffer[pt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let pt=0;pt<C.__webglColorRenderbuffer.length;pt++)C.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[pt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const j=L.textures;for(let pt=0,gt=j.length;pt<gt;pt++){const mt=n.get(j[pt]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),r.memory.textures--),n.remove(j[pt])}n.remove(L)}let b=0;function I(){b=0}function U(){const L=b;return L>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+o.maxTextures),b+=1,L}function F(L){const C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function V(L,C){const j=n.get(L);if(L.isVideoTexture&&_t(L),L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){const pt=L.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(j,L,C);return}}e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+C)}function B(L,C){const j=n.get(L);if(L.version>0&&j.__version!==L.version){W(j,L,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+C)}function N(L,C){const j=n.get(L);if(L.version>0&&j.__version!==L.version){W(j,L,C);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+C)}function z(L,C){const j=n.get(L);if(L.version>0&&j.__version!==L.version){rt(j,L,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+C)}const X={[Go]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[jr]:i.MIRRORED_REPEAT},$={[Dn]:i.NEAREST,[j0]:i.NEAREST_MIPMAP_NEAREST,[Ko]:i.NEAREST_MIPMAP_LINEAR,[kn]:i.LINEAR,[js]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},H={[nu]:i.NEVER,[cu]:i.ALWAYS,[iu]:i.LESS,[ql]:i.LEQUAL,[ou]:i.EQUAL,[au]:i.GEQUAL,[su]:i.GREATER,[ru]:i.NOTEQUAL};function Y(L,C){if(C.type===Vn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===kn||C.magFilter===js||C.magFilter===Ko||C.magFilter===Oi||C.minFilter===kn||C.minFilter===js||C.minFilter===Ko||C.minFilter===Oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,X[C.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,X[C.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,X[C.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,$[C.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,$[C.minFilter]),C.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,H[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Dn||C.minFilter!==Ko&&C.minFilter!==Oi||C.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,o.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function dt(L,C){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",w));const pt=C.source;let gt=c.get(pt);gt===void 0&&(gt={},c.set(pt,gt));const mt=F(C);if(mt!==L.__cacheKey){gt[mt]===void 0&&(gt[mt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,j=!0),gt[mt].usedTimes++;const kt=gt[L.__cacheKey];kt!==void 0&&(gt[L.__cacheKey].usedTimes--,kt.usedTimes===0&&y(C)),L.__cacheKey=mt,L.__webglTexture=gt[mt].texture}return j}function W(L,C,j){let pt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(pt=i.TEXTURE_3D);const gt=dt(L,C),mt=C.source;e.bindTexture(pt,L.__webglTexture,i.TEXTURE0+j);const kt=n.get(mt);if(mt.version!==kt.__version||gt===!0){e.activeTexture(i.TEXTURE0+j);const Ut=Be.getPrimaries(Be.workingColorSpace),Ot=C.colorSpace===fi?null:Be.getPrimaries(C.colorSpace),jt=C.colorSpace===fi||Ut===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let wt=x(C.image,!1,o.maxTextureSize);wt=Ht(C,wt);const Gt=s.convert(C.format,C.colorSpace),Jt=s.convert(C.type);let ne=M(C.internalFormat,Gt,Jt,C.colorSpace,C.isVideoTexture);Y(pt,C);let zt;const st=C.mipmaps,Rt=C.isVideoTexture!==!0,Mt=kt.__version===void 0||gt===!0,O=mt.dataReady,at=A(C,wt);if(C.isDepthTexture)ne=v(C.format===go,C.type),Mt&&(Rt?e.texStorage2D(i.TEXTURE_2D,1,ne,wt.width,wt.height):e.texImage2D(i.TEXTURE_2D,0,ne,wt.width,wt.height,0,Gt,Jt,null));else if(C.isDataTexture)if(st.length>0){Rt&&Mt&&e.texStorage2D(i.TEXTURE_2D,at,ne,st[0].width,st[0].height);for(let J=0,nt=st.length;J<nt;J++)zt=st[J],Rt?O&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,zt.width,zt.height,Gt,Jt,zt.data):e.texImage2D(i.TEXTURE_2D,J,ne,zt.width,zt.height,0,Gt,Jt,zt.data);C.generateMipmaps=!1}else Rt?(Mt&&e.texStorage2D(i.TEXTURE_2D,at,ne,wt.width,wt.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt.width,wt.height,Gt,Jt,wt.data)):e.texImage2D(i.TEXTURE_2D,0,ne,wt.width,wt.height,0,Gt,Jt,wt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Rt&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,at,ne,st[0].width,st[0].height,wt.depth);for(let J=0,nt=st.length;J<nt;J++)if(zt=st[J],C.format!==Gn)if(Gt!==null)if(Rt){if(O)if(C.layerUpdates.size>0){const lt=Wc(zt.width,zt.height,C.format,C.type);for(const vt of C.layerUpdates){const Pt=zt.data.subarray(vt*lt/zt.data.BYTES_PER_ELEMENT,(vt+1)*lt/zt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,vt,zt.width,zt.height,1,Gt,Pt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,zt.width,zt.height,wt.depth,Gt,zt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,ne,zt.width,zt.height,wt.depth,0,zt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,zt.width,zt.height,wt.depth,Gt,Jt,zt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,ne,zt.width,zt.height,wt.depth,0,Gt,Jt,zt.data)}else{Rt&&Mt&&e.texStorage2D(i.TEXTURE_2D,at,ne,st[0].width,st[0].height);for(let J=0,nt=st.length;J<nt;J++)zt=st[J],C.format!==Gn?Gt!==null?Rt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,zt.width,zt.height,Gt,zt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,ne,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?O&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,zt.width,zt.height,Gt,Jt,zt.data):e.texImage2D(i.TEXTURE_2D,J,ne,zt.width,zt.height,0,Gt,Jt,zt.data)}else if(C.isDataArrayTexture)if(Rt){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,at,ne,wt.width,wt.height,wt.depth),O)if(C.layerUpdates.size>0){const J=Wc(wt.width,wt.height,C.format,C.type);for(const nt of C.layerUpdates){const lt=wt.data.subarray(nt*J/wt.data.BYTES_PER_ELEMENT,(nt+1)*J/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,wt.width,wt.height,1,Gt,Jt,lt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,Gt,Jt,wt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,wt.width,wt.height,wt.depth,0,Gt,Jt,wt.data);else if(C.isData3DTexture)Rt?(Mt&&e.texStorage3D(i.TEXTURE_3D,at,ne,wt.width,wt.height,wt.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,Gt,Jt,wt.data)):e.texImage3D(i.TEXTURE_3D,0,ne,wt.width,wt.height,wt.depth,0,Gt,Jt,wt.data);else if(C.isFramebufferTexture){if(Mt)if(Rt)e.texStorage2D(i.TEXTURE_2D,at,ne,wt.width,wt.height);else{let J=wt.width,nt=wt.height;for(let lt=0;lt<at;lt++)e.texImage2D(i.TEXTURE_2D,lt,ne,J,nt,0,Gt,Jt,null),J>>=1,nt>>=1}}else if(st.length>0){if(Rt&&Mt){const J=Dt(st[0]);e.texStorage2D(i.TEXTURE_2D,at,ne,J.width,J.height)}for(let J=0,nt=st.length;J<nt;J++)zt=st[J],Rt?O&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Gt,Jt,zt):e.texImage2D(i.TEXTURE_2D,J,ne,Gt,Jt,zt);C.generateMipmaps=!1}else if(Rt){if(Mt){const J=Dt(wt);e.texStorage2D(i.TEXTURE_2D,at,ne,J.width,J.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Gt,Jt,wt)}else e.texImage2D(i.TEXTURE_2D,0,ne,Gt,Jt,wt);m(C)&&p(pt),kt.__version=mt.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function rt(L,C,j){if(C.image.length!==6)return;const pt=dt(L,C),gt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+j);const mt=n.get(gt);if(gt.version!==mt.__version||pt===!0){e.activeTexture(i.TEXTURE0+j);const kt=Be.getPrimaries(Be.workingColorSpace),Ut=C.colorSpace===fi?null:Be.getPrimaries(C.colorSpace),Ot=C.colorSpace===fi||kt===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);const jt=C.isCompressedTexture||C.image[0].isCompressedTexture,wt=C.image[0]&&C.image[0].isDataTexture,Gt=[];for(let nt=0;nt<6;nt++)!jt&&!wt?Gt[nt]=x(C.image[nt],!0,o.maxCubemapSize):Gt[nt]=wt?C.image[nt].image:C.image[nt],Gt[nt]=Ht(C,Gt[nt]);const Jt=Gt[0],ne=s.convert(C.format,C.colorSpace),zt=s.convert(C.type),st=M(C.internalFormat,ne,zt,C.colorSpace),Rt=C.isVideoTexture!==!0,Mt=mt.__version===void 0||pt===!0,O=gt.dataReady;let at=A(C,Jt);Y(i.TEXTURE_CUBE_MAP,C);let J;if(jt){Rt&&Mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,at,st,Jt.width,Jt.height);for(let nt=0;nt<6;nt++){J=Gt[nt].mipmaps;for(let lt=0;lt<J.length;lt++){const vt=J[lt];C.format!==Gn?ne!==null?Rt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,lt,0,0,vt.width,vt.height,ne,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,lt,st,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,lt,0,0,vt.width,vt.height,ne,zt,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,lt,st,vt.width,vt.height,0,ne,zt,vt.data)}}}else{if(J=C.mipmaps,Rt&&Mt){J.length>0&&at++;const nt=Dt(Gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,at,st,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(wt){Rt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Gt[nt].width,Gt[nt].height,ne,zt,Gt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,st,Gt[nt].width,Gt[nt].height,0,ne,zt,Gt[nt].data);for(let lt=0;lt<J.length;lt++){const Pt=J[lt].image[nt].image;Rt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,lt+1,0,0,Pt.width,Pt.height,ne,zt,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,lt+1,st,Pt.width,Pt.height,0,ne,zt,Pt.data)}}else{Rt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,ne,zt,Gt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,st,ne,zt,Gt[nt]);for(let lt=0;lt<J.length;lt++){const vt=J[lt];Rt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,lt+1,0,0,ne,zt,vt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,lt+1,st,ne,zt,vt.image[nt])}}}m(C)&&p(i.TEXTURE_CUBE_MAP),mt.__version=gt.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function tt(L,C,j,pt,gt,mt){const kt=s.convert(j.format,j.colorSpace),Ut=s.convert(j.type),Ot=M(j.internalFormat,kt,Ut,j.colorSpace),jt=n.get(C),wt=n.get(j);if(wt.__renderTarget=C,!jt.__hasExternalTextures){const Gt=Math.max(1,C.width>>mt),Jt=Math.max(1,C.height>>mt);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,mt,Ot,Gt,Jt,C.depth,0,kt,Ut,null):e.texImage2D(gt,mt,Ot,Gt,Jt,0,kt,Ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),ft(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,gt,wt.__webglTexture,0,et(C)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,gt,wt.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(L,C,j){if(i.bindRenderbuffer(i.RENDERBUFFER,L),C.depthBuffer){const pt=C.depthTexture,gt=pt&&pt.isDepthTexture?pt.type:null,mt=v(C.stencilBuffer,gt),kt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=et(C);ft(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,mt,C.width,C.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,mt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,mt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,L)}else{const pt=C.textures;for(let gt=0;gt<pt.length;gt++){const mt=pt[gt],kt=s.convert(mt.format,mt.colorSpace),Ut=s.convert(mt.type),Ot=M(mt.internalFormat,kt,Ut,mt.colorSpace),jt=et(C);j&&ft(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,Ot,C.width,C.height):ft(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,Ot,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(L,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pt=n.get(C.depthTexture);pt.__renderTarget=C,(!pt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),V(C.depthTexture,0);const gt=pt.__webglTexture,mt=et(C);if(C.depthTexture.format===lo)ft(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0);else if(C.depthTexture.format===go)ft(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function bt(L){const C=n.get(L),j=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){const pt=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),pt){const gt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,pt.removeEventListener("dispose",gt)};pt.addEventListener("dispose",gt),C.__depthDisposeCallback=gt}C.__boundDepthTexture=pt}if(L.depthTexture&&!C.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");St(C.__webglFramebuffer,L)}else if(j){C.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[pt]),C.__webglDepthbuffer[pt]===void 0)C.__webglDepthbuffer[pt]=i.createRenderbuffer(),it(C.__webglDepthbuffer[pt],L,!1);else{const gt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=C.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,mt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),it(C.__webglDepthbuffer,L,!1);else{const pt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(L,C,j){const pt=n.get(L);C!==void 0&&tt(pt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&bt(L)}function Lt(L){const C=L.texture,j=n.get(L),pt=n.get(C);L.addEventListener("dispose",E);const gt=L.textures,mt=L.isWebGLCubeRenderTarget===!0,kt=gt.length>1;if(kt||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=C.version,r.memory.textures++),mt){j.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer[Ut]=[];for(let Ot=0;Ot<C.mipmaps.length;Ot++)j.__webglFramebuffer[Ut][Ot]=i.createFramebuffer()}else j.__webglFramebuffer[Ut]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer=[];for(let Ut=0;Ut<C.mipmaps.length;Ut++)j.__webglFramebuffer[Ut]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(kt)for(let Ut=0,Ot=gt.length;Ut<Ot;Ut++){const jt=n.get(gt[Ut]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),r.memory.textures++)}if(L.samples>0&&ft(L)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Ut=0;Ut<gt.length;Ut++){const Ot=gt[Ut];j.__webglColorRenderbuffer[Ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[Ut]);const jt=s.convert(Ot.format,Ot.colorSpace),wt=s.convert(Ot.type),Gt=M(Ot.internalFormat,jt,wt,Ot.colorSpace,L.isXRRenderTarget===!0),Jt=et(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Gt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,j.__webglColorRenderbuffer[Ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),it(j.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),Y(i.TEXTURE_CUBE_MAP,C);for(let Ut=0;Ut<6;Ut++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ot=0;Ot<C.mipmaps.length;Ot++)tt(j.__webglFramebuffer[Ut][Ot],L,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ot);else tt(j.__webglFramebuffer[Ut],L,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);m(C)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let Ut=0,Ot=gt.length;Ut<Ot;Ut++){const jt=gt[Ut],wt=n.get(jt);e.bindTexture(i.TEXTURE_2D,wt.__webglTexture),Y(i.TEXTURE_2D,jt),tt(j.__webglFramebuffer,L,jt,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,0),m(jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Ut=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ut=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ut,pt.__webglTexture),Y(Ut,C),C.mipmaps&&C.mipmaps.length>0)for(let Ot=0;Ot<C.mipmaps.length;Ot++)tt(j.__webglFramebuffer[Ot],L,C,i.COLOR_ATTACHMENT0,Ut,Ot);else tt(j.__webglFramebuffer,L,C,i.COLOR_ATTACHMENT0,Ut,0);m(C)&&p(Ut),e.unbindTexture()}L.depthBuffer&&bt(L)}function ct(L){const C=L.textures;for(let j=0,pt=C.length;j<pt;j++){const gt=C[j];if(m(gt)){const mt=S(L),kt=n.get(gt).__webglTexture;e.bindTexture(mt,kt),p(mt),e.unbindTexture()}}}const q=[],D=[];function ht(L){if(L.samples>0){if(ft(L)===!1){const C=L.textures,j=L.width,pt=L.height;let gt=i.COLOR_BUFFER_BIT;const mt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(L),Ut=C.length>1;if(Ut)for(let Ot=0;Ot<C.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Ot=0;Ot<C.length;Ot++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),Ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Ot]);const jt=n.get(C[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,j,pt,0,0,j,pt,gt,i.NEAREST),l===!0&&(q.length=0,D.length=0,q.push(i.COLOR_ATTACHMENT0+Ot),L.depthBuffer&&L.resolveDepthBuffer===!1&&(q.push(mt),D.push(mt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ut)for(let Ot=0;Ot<C.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Ot]);const jt=n.get(C[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const C=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function et(L){return Math.min(o.maxSamples,L.samples)}function ft(L){const C=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function _t(L){const C=r.render.frame;d.get(L)!==C&&(d.set(L,C),L.update())}function Ht(L,C){const j=L.colorSpace,pt=L.format,gt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==xo&&j!==fi&&(Be.getTransfer(j)===We?(pt!==Gn||gt!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),C}function Dt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=V,this.setTexture2DArray=B,this.setTexture3D=N,this.setTextureCube=z,this.rebindTextures=xt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=ft}function hg(i,t){function e(n,o=fi){let s;const r=Be.getTransfer(o);if(n===ii)return i.UNSIGNED_BYTE;if(n===La)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ua)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zl)return i.BYTE;if(n===Bl)return i.SHORT;if(n===Ho)return i.UNSIGNED_SHORT;if(n===Ia)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===Yo)return i.HALF_FLOAT;if(n===Hl)return i.ALPHA;if(n===kl)return i.RGB;if(n===Gn)return i.RGBA;if(n===Vl)return i.LUMINANCE;if(n===Wl)return i.LUMINANCE_ALPHA;if(n===lo)return i.DEPTH_COMPONENT;if(n===go)return i.DEPTH_STENCIL;if(n===Fa)return i.RED;if(n===Na)return i.RED_INTEGER;if(n===Xl)return i.RG;if(n===Oa)return i.RG_INTEGER;if(n===za)return i.RGBA_INTEGER;if(n===Rs||n===Ps||n===Ds||n===Is)if(r===We)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Rs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ps)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ds)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Is)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Rs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ps)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ds)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Is)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qr||n===ta||n===ea||n===na)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Qr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ta)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ea)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===na)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ia||n===oa||n===sa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ia||n===oa)return r===We?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===sa)return r===We?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ra||n===aa||n===ca||n===la||n===ua||n===da||n===ha||n===fa||n===pa||n===ma||n===ga||n===xa||n===_a||n===va)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ra)return r===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===aa)return r===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ca)return r===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===la)return r===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ua)return r===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===da)return r===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ha)return r===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fa)return r===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pa)return r===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ma)return r===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ga)return r===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xa)return r===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_a)return r===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===va)return r===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ls||n===Ma||n===Sa)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ls)return r===We?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ma)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===ya||n===wa||n===ba)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ls)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ya)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ba)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const fg=`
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

}`;class mg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const o=new fn,s=t.properties.get(o);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new oi({vertexShader:fg,fragmentShader:pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new k(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gg extends Mo{constructor(t,e){super();const n=this;let o=null,s=1,r=null,a="local-floor",l=1,u=null,d=null,h=null,c=null,f=null,g=null;const x=new mg,m=e.getContextAttributes();let p=null,S=null;const M=[],v=[],A=new Zt;let w=null;const E=new Pn;E.viewport=new Xe;const P=new Pn;P.viewport=new Xe;const y=[E,P],_=new Fd;let b=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let rt=M[W];return rt===void 0&&(rt=new vr,M[W]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(W){let rt=M[W];return rt===void 0&&(rt=new vr,M[W]=rt),rt.getGripSpace()},this.getHand=function(W){let rt=M[W];return rt===void 0&&(rt=new vr,M[W]=rt),rt.getHandSpace()};function U(W){const rt=v.indexOf(W.inputSource);if(rt===-1)return;const tt=M[rt];tt!==void 0&&(tt.update(W.inputSource,W.frame,u||r),tt.dispatchEvent({type:W.type,data:W.inputSource}))}function F(){o.removeEventListener("select",U),o.removeEventListener("selectstart",U),o.removeEventListener("selectend",U),o.removeEventListener("squeeze",U),o.removeEventListener("squeezestart",U),o.removeEventListener("squeezeend",U),o.removeEventListener("end",F),o.removeEventListener("inputsourceschange",V);for(let W=0;W<M.length;W++){const rt=v[W];rt!==null&&(v[W]=null,M[W].disconnect(rt))}b=null,I=null,x.reset(),t.setRenderTarget(p),f=null,c=null,h=null,o=null,S=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(W){u=W},this.getBaseLayer=function(){return c!==null?c:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(W){if(o=W,o!==null){if(p=t.getRenderTarget(),o.addEventListener("select",U),o.addEventListener("selectstart",U),o.addEventListener("selectend",U),o.addEventListener("squeeze",U),o.addEventListener("squeezestart",U),o.addEventListener("squeezeend",U),o.addEventListener("end",F),o.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,it=null,St=null;m.depth&&(St=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?go:lo,it=m.stencil?mo:zi);const bt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:s};h=new XRWebGLBinding(o,e),c=h.createProjectionLayer(bt),o.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),S=new Bi(c.textureWidth,c.textureHeight,{format:Gn,type:ii,depthTexture:new o0(c.textureWidth,c.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{const tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(o,e,tt),o.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Bi(f.framebufferWidth,f.framebufferHeight,{format:Gn,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await o.requestReferenceSpace(a),dt.setContext(o),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(W){for(let rt=0;rt<W.removed.length;rt++){const tt=W.removed[rt],it=v.indexOf(tt);it>=0&&(v[it]=null,M[it].disconnect(tt))}for(let rt=0;rt<W.added.length;rt++){const tt=W.added[rt];let it=v.indexOf(tt);if(it===-1){for(let bt=0;bt<M.length;bt++)if(bt>=v.length){v.push(tt),it=bt;break}else if(v[bt]===null){v[bt]=tt,it=bt;break}if(it===-1)break}const St=M[it];St&&St.connect(tt)}}const B=new Z,N=new Z;function z(W,rt,tt){B.setFromMatrixPosition(rt.matrixWorld),N.setFromMatrixPosition(tt.matrixWorld);const it=B.distanceTo(N),St=rt.projectionMatrix.elements,bt=tt.projectionMatrix.elements,xt=St[14]/(St[10]-1),Lt=St[14]/(St[10]+1),ct=(St[9]+1)/St[5],q=(St[9]-1)/St[5],D=(St[8]-1)/St[0],ht=(bt[8]+1)/bt[0],et=xt*D,ft=xt*ht,_t=it/(-D+ht),Ht=_t*-D;if(rt.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Ht),W.translateZ(_t),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),St[10]===-1)W.projectionMatrix.copy(rt.projectionMatrix),W.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const Dt=xt+_t,L=Lt+_t,C=et-Ht,j=ft+(it-Ht),pt=ct*Lt/L*Dt,gt=q*Lt/L*Dt;W.projectionMatrix.makePerspective(C,j,pt,gt,Dt,L),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function X(W,rt){rt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(rt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(o===null)return;let rt=W.near,tt=W.far;x.texture!==null&&(x.depthNear>0&&(rt=x.depthNear),x.depthFar>0&&(tt=x.depthFar)),_.near=P.near=E.near=rt,_.far=P.far=E.far=tt,(b!==_.near||I!==_.far)&&(o.updateRenderState({depthNear:_.near,depthFar:_.far}),b=_.near,I=_.far),E.layers.mask=W.layers.mask|2,P.layers.mask=W.layers.mask|4,_.layers.mask=E.layers.mask|P.layers.mask;const it=W.parent,St=_.cameras;X(_,it);for(let bt=0;bt<St.length;bt++)X(St[bt],it);St.length===2?z(_,E,P):_.projectionMatrix.copy(E.projectionMatrix),$(W,_,it)};function $(W,rt,tt){tt===null?W.matrix.copy(rt.matrixWorld):(W.matrix.copy(tt.matrixWorld),W.matrix.invert(),W.matrix.multiply(rt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(rt.projectionMatrix),W.projectionMatrixInverse.copy(rt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ta*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(c===null&&f===null))return l},this.setFoveation=function(W){l=W,c!==null&&(c.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let H=null;function Y(W,rt){if(d=rt.getViewerPose(u||r),g=rt,d!==null){const tt=d.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let it=!1;tt.length!==_.cameras.length&&(_.cameras.length=0,it=!0);for(let xt=0;xt<tt.length;xt++){const Lt=tt[xt];let ct=null;if(f!==null)ct=f.getViewport(Lt);else{const D=h.getViewSubImage(c,Lt);ct=D.viewport,xt===0&&(t.setRenderTargetTextures(S,D.colorTexture,c.ignoreDepthValues?void 0:D.depthStencilTexture),t.setRenderTarget(S))}let q=y[xt];q===void 0&&(q=new Pn,q.layers.enable(xt),q.viewport=new Xe,y[xt]=q),q.matrix.fromArray(Lt.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(Lt.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(ct.x,ct.y,ct.width,ct.height),xt===0&&(_.matrix.copy(q.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),it===!0&&_.cameras.push(q)}const St=o.enabledFeatures;if(St&&St.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&h){const xt=h.getDepthInformation(tt[0]);xt&&xt.isValid&&xt.texture&&x.init(t,xt,o.renderState)}}for(let tt=0;tt<M.length;tt++){const it=v[tt],St=M[tt];it!==null&&St!==void 0&&St.update(it,rt,u||r)}H&&H(W,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}const dt=new p0;dt.setAnimationLoop(Y),this.setAnimationLoop=function(W){H=W},this.dispose=function(){}}}const Ri=new Xn,xg=new Ve;function _g(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,t0(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function o(m,p,S,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),d(m,p)):p.isMeshStandardMaterial?(s(m,p),c(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,M):p.isSpriteMaterial?u(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===wn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===wn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),M=S.envMap,v=S.envMapRotation;M&&(m.envMap.value=M,Ri.copy(v),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),m.envMapRotation.value.setFromMatrix4(xg.makeRotationFromEuler(Ri)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function c(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:o}}function vg(i,t,e,n){let o={},s={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){const v=M.program;n.uniformBlockBinding(S,v)}function u(S,M){let v=o[S.id];v===void 0&&(g(S),v=d(S),o[S.id]=v,S.addEventListener("dispose",m));const A=M.program;n.updateUBOMapping(S,A);const w=t.render.frame;s[S.id]!==w&&(c(S),s[S.id]=w)}function d(S){const M=h();S.__bindingPointIndex=M;const v=i.createBuffer(),A=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function h(){for(let S=0;S<a;S++)if(r.indexOf(S)===-1)return r.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(S){const M=o[S.id],v=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,E=v.length;w<E;w++){const P=Array.isArray(v[w])?v[w]:[v[w]];for(let y=0,_=P.length;y<_;y++){const b=P[y];if(f(b,w,y,A)===!0){const I=b.__offset,U=Array.isArray(b.value)?b.value:[b.value];let F=0;for(let V=0;V<U.length;V++){const B=U[V],N=x(B);typeof B=="number"||typeof B=="boolean"?(b.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,I+F,b.__data)):B.isMatrix3?(b.__data[0]=B.elements[0],b.__data[1]=B.elements[1],b.__data[2]=B.elements[2],b.__data[3]=0,b.__data[4]=B.elements[3],b.__data[5]=B.elements[4],b.__data[6]=B.elements[5],b.__data[7]=0,b.__data[8]=B.elements[6],b.__data[9]=B.elements[7],b.__data[10]=B.elements[8],b.__data[11]=0):(B.toArray(b.__data,F),F+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,M,v,A){const w=S.value,E=M+"_"+v;if(A[E]===void 0)return typeof w=="number"||typeof w=="boolean"?A[E]=w:A[E]=w.clone(),!0;{const P=A[E];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return A[E]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(S){const M=S.uniforms;let v=0;const A=16;for(let E=0,P=M.length;E<P;E++){const y=Array.isArray(M[E])?M[E]:[M[E]];for(let _=0,b=y.length;_<b;_++){const I=y[_],U=Array.isArray(I.value)?I.value:[I.value];for(let F=0,V=U.length;F<V;F++){const B=U[F],N=x(B),z=v%A,X=z%N.boundary,$=z+X;v+=X,$!==0&&A-$<N.storage&&(v+=A-$),I.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=N.storage}}}const w=v%A;return w>0&&(v+=A-w),S.__size=v,S.__cache={},this}function x(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){const M=S.target;M.removeEventListener("dispose",m);const v=r.indexOf(M.__bindingPointIndex);r.splice(v,1),i.deleteBuffer(o[M.id]),delete o[M.id],delete s[M.id]}function p(){for(const S in o)i.deleteBuffer(o[S]);r=[],o={},s={}}return{bind:l,update:u,dispose:p}}class Mg{constructor(t={}){const{canvas:e=uu(),context:n=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:c=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this.toneMapping=mi,this.toneMappingExposure=1;const v=this;let A=!1,w=0,E=0,P=null,y=-1,_=null;const b=new Xe,I=new Xe;let U=null;const F=new De(0);let V=0,B=e.width,N=e.height,z=1,X=null,$=null;const H=new Xe(0,0,B,N),Y=new Xe(0,0,B,N);let dt=!1;const W=new Wa;let rt=!1,tt=!1;this.transmissionResolutionScale=1;const it=new Ve,St=new Ve,bt=new Z,xt=new Xe,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function q(){return P===null?z:1}let D=n;function ht(R,K){return e.getContext(R,K)}try{const R={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Da}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),D===null){const K="webgl2";if(D=ht(K,R),D===null)throw ht(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let et,ft,_t,Ht,Dt,L,C,j,pt,gt,mt,kt,Ut,Ot,jt,wt,Gt,Jt,ne,zt,st,Rt,Mt,O;function at(){et=new Pp(D),et.init(),Rt=new hg(D,et),ft=new wp(D,et,t,Rt),_t=new ug(D,et),ft.reverseDepthBuffer&&c&&_t.buffers.depth.setReversed(!0),Ht=new Lp(D),Dt=new Km,L=new dg(D,et,_t,Dt,ft,Rt,Ht),C=new Tp(v),j=new Rp(v),pt=new zd(D),Mt=new Sp(D,pt),gt=new Dp(D,pt,Ht,Mt),mt=new Fp(D,gt,pt,Ht),ne=new Up(D,ft,L),wt=new bp(Dt),kt=new Jm(v,C,j,et,ft,Mt,wt),Ut=new _g(v,Dt),Ot=new Qm,jt=new sg(et),Jt=new Mp(v,C,j,_t,mt,f,l),Gt=new cg(v,mt,ft),O=new vg(D,Ht,ft,_t),zt=new yp(D,et,Ht),st=new Ip(D,et,Ht),Ht.programs=kt.programs,v.capabilities=ft,v.extensions=et,v.properties=Dt,v.renderLists=Ot,v.shadowMap=Gt,v.state=_t,v.info=Ht}at();const J=new gg(v,D);this.xr=J,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const R=et.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=et.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R!==void 0&&(z=R,this.setSize(B,N,!1))},this.getSize=function(R){return R.set(B,N)},this.setSize=function(R,K,Q=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,N=K,e.width=Math.floor(R*z),e.height=Math.floor(K*z),Q===!0&&(e.style.width=R+"px",e.style.height=K+"px"),this.setViewport(0,0,R,K)},this.getDrawingBufferSize=function(R){return R.set(B*z,N*z).floor()},this.setDrawingBufferSize=function(R,K,Q){B=R,N=K,z=Q,e.width=Math.floor(R*Q),e.height=Math.floor(K*Q),this.setViewport(0,0,R,K)},this.getCurrentViewport=function(R){return R.copy(b)},this.getViewport=function(R){return R.copy(H)},this.setViewport=function(R,K,Q,ot){R.isVector4?H.set(R.x,R.y,R.z,R.w):H.set(R,K,Q,ot),_t.viewport(b.copy(H).multiplyScalar(z).round())},this.getScissor=function(R){return R.copy(Y)},this.setScissor=function(R,K,Q,ot){R.isVector4?Y.set(R.x,R.y,R.z,R.w):Y.set(R,K,Q,ot),_t.scissor(I.copy(Y).multiplyScalar(z).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(R){_t.setScissorTest(dt=R)},this.setOpaqueSort=function(R){X=R},this.setTransparentSort=function(R){$=R},this.getClearColor=function(R){return R.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(R=!0,K=!0,Q=!0){let ot=0;if(R){let G=!1;if(P!==null){const ut=P.texture.format;G=ut===za||ut===Oa||ut===Na}if(G){const ut=P.texture.type,Tt=ut===ii||ut===zi||ut===Ho||ut===mo||ut===La||ut===Ua,Et=Jt.getClearColor(),Ct=Jt.getClearAlpha(),Xt=Et.r,Nt=Et.g,Ft=Et.b;Tt?(g[0]=Xt,g[1]=Nt,g[2]=Ft,g[3]=Ct,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Xt,x[1]=Nt,x[2]=Ft,x[3]=Ct,D.clearBufferiv(D.COLOR,0,x))}else ot|=D.COLOR_BUFFER_BIT}K&&(ot|=D.DEPTH_BUFFER_BIT),Q&&(ot|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Jt.dispose(),Ot.dispose(),jt.dispose(),Dt.dispose(),C.dispose(),j.dispose(),mt.dispose(),Mt.dispose(),O.dispose(),kt.dispose(),J.dispose(),J.removeEventListener("sessionstart",ae),J.removeEventListener("sessionend",ce),te.stop()};function nt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const R=Ht.autoReset,K=Gt.enabled,Q=Gt.autoUpdate,ot=Gt.needsUpdate,G=Gt.type;at(),Ht.autoReset=R,Gt.enabled=K,Gt.autoUpdate=Q,Gt.needsUpdate=ot,Gt.type=G}function vt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Pt(R){const K=R.target;K.removeEventListener("dispose",Pt),Qt(K)}function Qt(R){Kt(R),Dt.remove(R)}function Kt(R){const K=Dt.get(R).programs;K!==void 0&&(K.forEach(function(Q){kt.releaseProgram(Q)}),R.isShaderMaterial&&kt.releaseShaderCache(R))}this.renderBufferDirect=function(R,K,Q,ot,G,ut){K===null&&(K=Lt);const Tt=G.isMesh&&G.matrixWorld.determinant()<0,Et=yt(R,K,Q,ot,G);_t.setMaterial(ot,Tt);let Ct=Q.index,Xt=1;if(ot.wireframe===!0){if(Ct=gt.getWireframeAttribute(Q),Ct===void 0)return;Xt=2}const Nt=Q.drawRange,Ft=Q.attributes.position;let $t=Nt.start*Xt,de=(Nt.start+Nt.count)*Xt;ut!==null&&($t=Math.max($t,ut.start*Xt),de=Math.min(de,(ut.start+ut.count)*Xt)),Ct!==null?($t=Math.max($t,0),de=Math.min(de,Ct.count)):Ft!=null&&($t=Math.max($t,0),de=Math.min(de,Ft.count));const pe=de-$t;if(pe<0||pe===1/0)return;Mt.setup(G,ot,Et,Q,Ct);let we,me=zt;if(Ct!==null&&(we=pt.get(Ct),me=st,me.setIndex(we)),G.isMesh)ot.wireframe===!0?(_t.setLineWidth(ot.wireframeLinewidth*q()),me.setMode(D.LINES)):me.setMode(D.TRIANGLES);else if(G.isLine){let ee=ot.linewidth;ee===void 0&&(ee=1),_t.setLineWidth(ee*q()),G.isLineSegments?me.setMode(D.LINES):G.isLineLoop?me.setMode(D.LINE_LOOP):me.setMode(D.LINE_STRIP)}else G.isPoints?me.setMode(D.POINTS):G.isSprite&&me.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Pi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))me.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const ee=G._multiDrawStarts,Ue=G._multiDrawCounts,be=G._multiDrawCount,He=Ct?pt.get(Ct).bytesPerElement:1,mn=Dt.get(ot).currentProgram.getUniforms();for(let Ke=0;Ke<be;Ke++)mn.setValue(D,"_gl_DrawID",Ke),me.render(ee[Ke]/He,Ue[Ke])}else if(G.isInstancedMesh)me.renderInstances($t,pe,G.count);else if(Q.isInstancedBufferGeometry){const ee=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ue=Math.min(Q.instanceCount,ee);me.renderInstances($t,pe,Ue)}else me.render($t,pe)};function Vt(R,K,Q){R.transparent===!0&&R.side===Ye&&R.forceSinglePass===!1?(R.side=wn,R.needsUpdate=!0,It(R,K,Q),R.side=_i,R.needsUpdate=!0,It(R,K,Q),R.side=Ye):It(R,K,Q)}this.compile=function(R,K,Q=null){Q===null&&(Q=R),p=jt.get(Q),p.init(K),M.push(p),Q.traverseVisible(function(G){G.isLight&&G.layers.test(K.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),R!==Q&&R.traverseVisible(function(G){G.isLight&&G.layers.test(K.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const ot=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ut=G.material;if(ut)if(Array.isArray(ut))for(let Tt=0;Tt<ut.length;Tt++){const Et=ut[Tt];Vt(Et,Q,G),ot.add(Et)}else Vt(ut,Q,G),ot.add(ut)}),p=M.pop(),ot},this.compileAsync=function(R,K,Q=null){const ot=this.compile(R,K,Q);return new Promise(G=>{function ut(){if(ot.forEach(function(Tt){Dt.get(Tt).currentProgram.isReady()&&ot.delete(Tt)}),ot.size===0){G(R);return}setTimeout(ut,10)}et.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let re=null;function ye(R){re&&re(R)}function ae(){te.stop()}function ce(){te.start()}const te=new p0;te.setAnimationLoop(ye),typeof self<"u"&&te.setContext(self),this.setAnimationLoop=function(R){re=R,J.setAnimationLoop(R),R===null?te.stop():te.start()},J.addEventListener("sessionstart",ae),J.addEventListener("sessionend",ce),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(K),K=J.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,K,P),p=jt.get(R,M.length),p.init(K),M.push(p),St.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),W.setFromProjectionMatrix(St),tt=this.localClippingEnabled,rt=wt.init(this.clippingPlanes,tt),m=Ot.get(R,S.length),m.init(),S.push(m),J.enabled===!0&&J.isPresenting===!0){const ut=v.xr.getDepthSensingMesh();ut!==null&&se(ut,K,-1/0,v.sortObjects)}se(R,K,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(X,$),ct=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,ct&&Jt.addToRenderList(m,R),this.info.render.frame++,rt===!0&&wt.beginShadows();const Q=p.state.shadowsArray;Gt.render(Q,R,K),rt===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=m.opaque,G=m.transmissive;if(p.setupLights(),K.isArrayCamera){const ut=K.cameras;if(G.length>0)for(let Tt=0,Et=ut.length;Tt<Et;Tt++){const Ct=ut[Tt];Ee(ot,G,R,Ct)}ct&&Jt.render(R);for(let Tt=0,Et=ut.length;Tt<Et;Tt++){const Ct=ut[Tt];ve(m,R,Ct,Ct.viewport)}}else G.length>0&&Ee(ot,G,R,K),ct&&Jt.render(R),ve(m,R,K);P!==null&&E===0&&(L.updateMultisampleRenderTarget(P),L.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(v,R,K),Mt.resetDefaultState(),y=-1,_=null,M.pop(),M.length>0?(p=M[M.length-1],rt===!0&&wt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function se(R,K,Q,ot){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)Q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||W.intersectsSprite(R)){ot&&xt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(St);const Tt=mt.update(R),Et=R.material;Et.visible&&m.push(R,Tt,Et,Q,xt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||W.intersectsObject(R))){const Tt=mt.update(R),Et=R.material;if(ot&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),xt.copy(R.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),xt.copy(Tt.boundingSphere.center)),xt.applyMatrix4(R.matrixWorld).applyMatrix4(St)),Array.isArray(Et)){const Ct=Tt.groups;for(let Xt=0,Nt=Ct.length;Xt<Nt;Xt++){const Ft=Ct[Xt],$t=Et[Ft.materialIndex];$t&&$t.visible&&m.push(R,Tt,$t,Q,xt.z,Ft)}}else Et.visible&&m.push(R,Tt,Et,Q,xt.z,null)}}const ut=R.children;for(let Tt=0,Et=ut.length;Tt<Et;Tt++)se(ut[Tt],K,Q,ot)}function ve(R,K,Q,ot){const G=R.opaque,ut=R.transmissive,Tt=R.transparent;p.setupLightsView(Q),rt===!0&&wt.setGlobalState(v.clippingPlanes,Q),ot&&_t.viewport(b.copy(ot)),G.length>0&&Bt(G,K,Q),ut.length>0&&Bt(ut,K,Q),Tt.length>0&&Bt(Tt,K,Q),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Ee(R,K,Q,ot){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ot.id]===void 0&&(p.state.transmissionRenderTarget[ot.id]=new Bi(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Yo:ii,minFilter:Oi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Be.workingColorSpace}));const ut=p.state.transmissionRenderTarget[ot.id],Tt=ot.viewport||b;ut.setSize(Tt.z*v.transmissionResolutionScale,Tt.w*v.transmissionResolutionScale);const Et=v.getRenderTarget();v.setRenderTarget(ut),v.getClearColor(F),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),ct&&Jt.render(Q);const Ct=v.toneMapping;v.toneMapping=mi;const Xt=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),p.setupLightsView(ot),rt===!0&&wt.setGlobalState(v.clippingPlanes,ot),Bt(R,Q,ot),L.updateMultisampleRenderTarget(ut),L.updateRenderTargetMipmap(ut),et.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let Ft=0,$t=K.length;Ft<$t;Ft++){const de=K[Ft],pe=de.object,we=de.geometry,me=de.material,ee=de.group;if(me.side===Ye&&pe.layers.test(ot.layers)){const Ue=me.side;me.side=wn,me.needsUpdate=!0,ge(pe,Q,ot,we,me,ee),me.side=Ue,me.needsUpdate=!0,Nt=!0}}Nt===!0&&(L.updateMultisampleRenderTarget(ut),L.updateRenderTargetMipmap(ut))}v.setRenderTarget(Et),v.setClearColor(F,V),Xt!==void 0&&(ot.viewport=Xt),v.toneMapping=Ct}function Bt(R,K,Q){const ot=K.isScene===!0?K.overrideMaterial:null;for(let G=0,ut=R.length;G<ut;G++){const Tt=R[G],Et=Tt.object,Ct=Tt.geometry,Xt=ot===null?Tt.material:ot,Nt=Tt.group;Et.layers.test(Q.layers)&&ge(Et,K,Q,Ct,Xt,Nt)}}function ge(R,K,Q,ot,G,ut){R.onBeforeRender(v,K,Q,ot,G,ut),R.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(v,K,Q,ot,R,ut),G.transparent===!0&&G.side===Ye&&G.forceSinglePass===!1?(G.side=wn,G.needsUpdate=!0,v.renderBufferDirect(Q,K,ot,G,R,ut),G.side=_i,G.needsUpdate=!0,v.renderBufferDirect(Q,K,ot,G,R,ut),G.side=Ye):v.renderBufferDirect(Q,K,ot,G,R,ut),R.onAfterRender(v,K,Q,ot,G,ut)}function It(R,K,Q){K.isScene!==!0&&(K=Lt);const ot=Dt.get(R),G=p.state.lights,ut=p.state.shadowsArray,Tt=G.state.version,Et=kt.getParameters(R,G.state,ut,K,Q),Ct=kt.getProgramCacheKey(Et);let Xt=ot.programs;ot.environment=R.isMeshStandardMaterial?K.environment:null,ot.fog=K.fog,ot.envMap=(R.isMeshStandardMaterial?j:C).get(R.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&R.envMap===null?K.environmentRotation:R.envMapRotation,Xt===void 0&&(R.addEventListener("dispose",Pt),Xt=new Map,ot.programs=Xt);let Nt=Xt.get(Ct);if(Nt!==void 0){if(ot.currentProgram===Nt&&ot.lightsStateVersion===Tt)return ue(R,Et),Nt}else Et.uniforms=kt.getUniforms(R),R.onBeforeCompile(Et,v),Nt=kt.acquireProgram(Et,Ct),Xt.set(Ct,Nt),ot.uniforms=Et.uniforms;const Ft=ot.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ft.clippingPlanes=wt.uniform),ue(R,Et),ot.needsLights=Yt(R),ot.lightsStateVersion=Tt,ot.needsLights&&(Ft.ambientLightColor.value=G.state.ambient,Ft.lightProbe.value=G.state.probe,Ft.directionalLights.value=G.state.directional,Ft.directionalLightShadows.value=G.state.directionalShadow,Ft.spotLights.value=G.state.spot,Ft.spotLightShadows.value=G.state.spotShadow,Ft.rectAreaLights.value=G.state.rectArea,Ft.ltc_1.value=G.state.rectAreaLTC1,Ft.ltc_2.value=G.state.rectAreaLTC2,Ft.pointLights.value=G.state.point,Ft.pointLightShadows.value=G.state.pointShadow,Ft.hemisphereLights.value=G.state.hemi,Ft.directionalShadowMap.value=G.state.directionalShadowMap,Ft.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ft.spotShadowMap.value=G.state.spotShadowMap,Ft.spotLightMatrix.value=G.state.spotLightMatrix,Ft.spotLightMap.value=G.state.spotLightMap,Ft.pointShadowMap.value=G.state.pointShadowMap,Ft.pointShadowMatrix.value=G.state.pointShadowMatrix),ot.currentProgram=Nt,ot.uniformsList=null,Nt}function qt(R){if(R.uniformsList===null){const K=R.currentProgram.getUniforms();R.uniformsList=Fs.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function ue(R,K){const Q=Dt.get(R);Q.outputColorSpace=K.outputColorSpace,Q.batching=K.batching,Q.batchingColor=K.batchingColor,Q.instancing=K.instancing,Q.instancingColor=K.instancingColor,Q.instancingMorph=K.instancingMorph,Q.skinning=K.skinning,Q.morphTargets=K.morphTargets,Q.morphNormals=K.morphNormals,Q.morphColors=K.morphColors,Q.morphTargetsCount=K.morphTargetsCount,Q.numClippingPlanes=K.numClippingPlanes,Q.numIntersection=K.numClipIntersection,Q.vertexAlphas=K.vertexAlphas,Q.vertexTangents=K.vertexTangents,Q.toneMapping=K.toneMapping}function yt(R,K,Q,ot,G){K.isScene!==!0&&(K=Lt),L.resetTextureUnits();const ut=K.fog,Tt=ot.isMeshStandardMaterial?K.environment:null,Et=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:xo,Ct=(ot.isMeshStandardMaterial?j:C).get(ot.envMap||Tt),Xt=ot.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Nt=!!Q.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Ft=!!Q.morphAttributes.position,$t=!!Q.morphAttributes.normal,de=!!Q.morphAttributes.color;let pe=mi;ot.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(pe=v.toneMapping);const we=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,me=we!==void 0?we.length:0,ee=Dt.get(ot),Ue=p.state.lights;if(rt===!0&&(tt===!0||R!==_)){const qe=R===_&&ot.id===y;wt.setState(ot,R,qe)}let be=!1;ot.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Ue.state.version||ee.outputColorSpace!==Et||G.isBatchedMesh&&ee.batching===!1||!G.isBatchedMesh&&ee.batching===!0||G.isBatchedMesh&&ee.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&ee.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&ee.instancing===!1||!G.isInstancedMesh&&ee.instancing===!0||G.isSkinnedMesh&&ee.skinning===!1||!G.isSkinnedMesh&&ee.skinning===!0||G.isInstancedMesh&&ee.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ee.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ee.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ee.instancingMorph===!1&&G.morphTexture!==null||ee.envMap!==Ct||ot.fog===!0&&ee.fog!==ut||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==wt.numPlanes||ee.numIntersection!==wt.numIntersection)||ee.vertexAlphas!==Xt||ee.vertexTangents!==Nt||ee.morphTargets!==Ft||ee.morphNormals!==$t||ee.morphColors!==de||ee.toneMapping!==pe||ee.morphTargetsCount!==me)&&(be=!0):(be=!0,ee.__version=ot.version);let He=ee.currentProgram;be===!0&&(He=It(ot,K,G));let mn=!1,Ke=!1,Qe=!1;const Fe=He.getUniforms(),ke=ee.uniforms;if(_t.useProgram(He.program)&&(mn=!0,Ke=!0,Qe=!0),ot.id!==y&&(y=ot.id,Ke=!0),mn||_!==R){_t.buffers.depth.getReversed()?(it.copy(R.projectionMatrix),hu(it),fu(it),Fe.setValue(D,"projectionMatrix",it)):Fe.setValue(D,"projectionMatrix",R.projectionMatrix),Fe.setValue(D,"viewMatrix",R.matrixWorldInverse);const Ze=Fe.map.cameraPosition;Ze!==void 0&&Ze.setValue(D,bt.setFromMatrixPosition(R.matrixWorld)),ft.logarithmicDepthBuffer&&Fe.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Fe.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),_!==R&&(_=R,Ke=!0,Qe=!0)}if(G.isSkinnedMesh){Fe.setOptional(D,G,"bindMatrix"),Fe.setOptional(D,G,"bindMatrixInverse");const qe=G.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Fe.setValue(D,"boneTexture",qe.boneTexture,L))}G.isBatchedMesh&&(Fe.setOptional(D,G,"batchingTexture"),Fe.setValue(D,"batchingTexture",G._matricesTexture,L),Fe.setOptional(D,G,"batchingIdTexture"),Fe.setValue(D,"batchingIdTexture",G._indirectTexture,L),Fe.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&Fe.setValue(D,"batchingColorTexture",G._colorsTexture,L));const en=Q.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&ne.update(G,Q,He),(Ke||ee.receiveShadow!==G.receiveShadow)&&(ee.receiveShadow=G.receiveShadow,Fe.setValue(D,"receiveShadow",G.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(ke.envMap.value=Ct,ke.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&K.environment!==null&&(ke.envMapIntensity.value=K.environmentIntensity),Ke&&(Fe.setValue(D,"toneMappingExposure",v.toneMappingExposure),ee.needsLights&&Wt(ke,Qe),ut&&ot.fog===!0&&Ut.refreshFogUniforms(ke,ut),Ut.refreshMaterialUniforms(ke,ot,z,N,p.state.transmissionRenderTarget[R.id]),Fs.upload(D,qt(ee),ke,L)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Fs.upload(D,qt(ee),ke,L),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Fe.setValue(D,"center",G.center),Fe.setValue(D,"modelViewMatrix",G.modelViewMatrix),Fe.setValue(D,"normalMatrix",G.normalMatrix),Fe.setValue(D,"modelMatrix",G.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const qe=ot.uniformsGroups;for(let Ze=0,yi=qe.length;Ze<yi;Ze++){const Te=qe[Ze];O.update(Te,He),O.bind(Te,He)}}return He}function Wt(R,K){R.ambientLightColor.needsUpdate=K,R.lightProbe.needsUpdate=K,R.directionalLights.needsUpdate=K,R.directionalLightShadows.needsUpdate=K,R.pointLights.needsUpdate=K,R.pointLightShadows.needsUpdate=K,R.spotLights.needsUpdate=K,R.spotLightShadows.needsUpdate=K,R.rectAreaLights.needsUpdate=K,R.hemisphereLights.needsUpdate=K}function Yt(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,K,Q){Dt.get(R.texture).__webglTexture=K,Dt.get(R.depthTexture).__webglTexture=Q;const ot=Dt.get(R);ot.__hasExternalTextures=!0,ot.__autoAllocateDepthBuffer=Q===void 0,ot.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,K){const Q=Dt.get(R);Q.__webglFramebuffer=K,Q.__useDefaultFramebuffer=K===void 0};const le=D.createFramebuffer();this.setRenderTarget=function(R,K=0,Q=0){P=R,w=K,E=Q;let ot=!0,G=null,ut=!1,Tt=!1;if(R){const Ct=Dt.get(R);if(Ct.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(D.FRAMEBUFFER,null),ot=!1;else if(Ct.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(Ct.__hasExternalTextures)L.rebindTextures(R,Dt.get(R.texture).__webglTexture,Dt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ft=R.depthTexture;if(Ct.__boundDepthTexture!==Ft){if(Ft!==null&&Dt.has(Ft)&&(R.width!==Ft.image.width||R.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}const Xt=R.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Tt=!0);const Nt=Dt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Nt[K])?G=Nt[K][Q]:G=Nt[K],ut=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?G=Dt.get(R).__webglMultisampledFramebuffer:Array.isArray(Nt)?G=Nt[Q]:G=Nt,b.copy(R.viewport),I.copy(R.scissor),U=R.scissorTest}else b.copy(H).multiplyScalar(z).floor(),I.copy(Y).multiplyScalar(z).floor(),U=dt;if(Q!==0&&(G=le),_t.bindFramebuffer(D.FRAMEBUFFER,G)&&ot&&_t.drawBuffers(R,G),_t.viewport(b),_t.scissor(I),_t.setScissorTest(U),ut){const Ct=Dt.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct.__webglTexture,Q)}else if(Tt){const Ct=Dt.get(R.texture),Xt=K;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ct.__webglTexture,Q,Xt)}else if(R!==null&&Q!==0){const Ct=Dt.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ct.__webglTexture,Q)}y=-1},this.readRenderTargetPixels=function(R,K,Q,ot,G,ut,Tt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Dt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Tt!==void 0&&(Et=Et[Tt]),Et){_t.bindFramebuffer(D.FRAMEBUFFER,Et);try{const Ct=R.texture,Xt=Ct.format,Nt=Ct.type;if(!ft.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=R.width-ot&&Q>=0&&Q<=R.height-G&&D.readPixels(K,Q,ot,G,Rt.convert(Xt),Rt.convert(Nt),ut)}finally{const Ct=P!==null?Dt.get(P).__webglFramebuffer:null;_t.bindFramebuffer(D.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(R,K,Q,ot,G,ut,Tt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Dt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Tt!==void 0&&(Et=Et[Tt]),Et){const Ct=R.texture,Xt=Ct.format,Nt=Ct.type;if(!ft.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=R.width-ot&&Q>=0&&Q<=R.height-G){_t.bindFramebuffer(D.FRAMEBUFFER,Et);const Ft=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ft),D.bufferData(D.PIXEL_PACK_BUFFER,ut.byteLength,D.STREAM_READ),D.readPixels(K,Q,ot,G,Rt.convert(Xt),Rt.convert(Nt),0);const $t=P!==null?Dt.get(P).__webglFramebuffer:null;_t.bindFramebuffer(D.FRAMEBUFFER,$t);const de=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await du(D,de,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ft),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ut),D.deleteBuffer(Ft),D.deleteSync(de),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,K=null,Q=0){R.isTexture!==!0&&(Pi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,R=arguments[1]);const ot=Math.pow(2,-Q),G=Math.floor(R.image.width*ot),ut=Math.floor(R.image.height*ot),Tt=K!==null?K.x:0,Et=K!==null?K.y:0;L.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,Q,0,0,Tt,Et,G,ut),_t.unbindTexture()};const Me=D.createFramebuffer(),xe=D.createFramebuffer();this.copyTextureToTexture=function(R,K,Q=null,ot=null,G=0,ut=null){R.isTexture!==!0&&(Pi("WebGLRenderer: copyTextureToTexture function signature has changed."),ot=arguments[0]||null,R=arguments[1],K=arguments[2],ut=arguments[3]||0,Q=null),ut===null&&(G!==0?(Pi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=G,G=0):ut=0);let Tt,Et,Ct,Xt,Nt,Ft,$t,de,pe;const we=R.isCompressedTexture?R.mipmaps[ut]:R.image;if(Q!==null)Tt=Q.max.x-Q.min.x,Et=Q.max.y-Q.min.y,Ct=Q.isBox3?Q.max.z-Q.min.z:1,Xt=Q.min.x,Nt=Q.min.y,Ft=Q.isBox3?Q.min.z:0;else{const en=Math.pow(2,-G);Tt=Math.floor(we.width*en),Et=Math.floor(we.height*en),R.isDataArrayTexture?Ct=we.depth:R.isData3DTexture?Ct=Math.floor(we.depth*en):Ct=1,Xt=0,Nt=0,Ft=0}ot!==null?($t=ot.x,de=ot.y,pe=ot.z):($t=0,de=0,pe=0);const me=Rt.convert(K.format),ee=Rt.convert(K.type);let Ue;K.isData3DTexture?(L.setTexture3D(K,0),Ue=D.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(L.setTexture2DArray(K,0),Ue=D.TEXTURE_2D_ARRAY):(L.setTexture2D(K,0),Ue=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,K.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,K.unpackAlignment);const be=D.getParameter(D.UNPACK_ROW_LENGTH),He=D.getParameter(D.UNPACK_IMAGE_HEIGHT),mn=D.getParameter(D.UNPACK_SKIP_PIXELS),Ke=D.getParameter(D.UNPACK_SKIP_ROWS),Qe=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,we.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,we.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Xt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Nt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ft);const Fe=R.isDataArrayTexture||R.isData3DTexture,ke=K.isDataArrayTexture||K.isData3DTexture;if(R.isDepthTexture){const en=Dt.get(R),qe=Dt.get(K),Ze=Dt.get(en.__renderTarget),yi=Dt.get(qe.__renderTarget);_t.bindFramebuffer(D.READ_FRAMEBUFFER,Ze.__webglFramebuffer),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,yi.__webglFramebuffer);for(let Te=0;Te<Ct;Te++)Fe&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Dt.get(R).__webglTexture,G,Ft+Te),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Dt.get(K).__webglTexture,ut,pe+Te)),D.blitFramebuffer(Xt,Nt,Tt,Et,$t,de,Tt,Et,D.DEPTH_BUFFER_BIT,D.NEAREST);_t.bindFramebuffer(D.READ_FRAMEBUFFER,null),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||R.isRenderTargetTexture||Dt.has(R)){const en=Dt.get(R),qe=Dt.get(K);_t.bindFramebuffer(D.READ_FRAMEBUFFER,Me),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,xe);for(let Ze=0;Ze<Ct;Ze++)Fe?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,en.__webglTexture,G,Ft+Ze):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,en.__webglTexture,G),ke?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qe.__webglTexture,ut,pe+Ze):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,qe.__webglTexture,ut),G!==0?D.blitFramebuffer(Xt,Nt,Tt,Et,$t,de,Tt,Et,D.COLOR_BUFFER_BIT,D.NEAREST):ke?D.copyTexSubImage3D(Ue,ut,$t,de,pe+Ze,Xt,Nt,Tt,Et):D.copyTexSubImage2D(Ue,ut,$t,de,Xt,Nt,Tt,Et);_t.bindFramebuffer(D.READ_FRAMEBUFFER,null),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ke?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(Ue,ut,$t,de,pe,Tt,Et,Ct,me,ee,we.data):K.isCompressedArrayTexture?D.compressedTexSubImage3D(Ue,ut,$t,de,pe,Tt,Et,Ct,me,we.data):D.texSubImage3D(Ue,ut,$t,de,pe,Tt,Et,Ct,me,ee,we):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ut,$t,de,Tt,Et,me,ee,we.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ut,$t,de,we.width,we.height,me,we.data):D.texSubImage2D(D.TEXTURE_2D,ut,$t,de,Tt,Et,me,ee,we);D.pixelStorei(D.UNPACK_ROW_LENGTH,be),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,He),D.pixelStorei(D.UNPACK_SKIP_PIXELS,mn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ke),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Qe),ut===0&&K.generateMipmaps&&D.generateMipmap(Ue),_t.unbindTexture()},this.copyTextureToTexture3D=function(R,K,Q=null,ot=null,G=0){return R.isTexture!==!0&&(Pi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,ot=arguments[1]||null,R=arguments[2],K=arguments[3],G=arguments[4]||0),Pi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,K,Q,ot,G)},this.initRenderTarget=function(R){Dt.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),_t.unbindTexture()},this.resetState=function(){w=0,E=0,P=null,_t.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Be._getDrawingBufferColorSpace(t),e.unpackColorSpace=Be._getUnpackColorSpace()}}function si(i){let t=i>>>0;return function(){t+=1831565813;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}function Se(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function Le(i,t=!0){return i.wrapS=Go,i.wrapT=Go,i.anisotropy=8,t&&(i.colorSpace=Ge),i.needsUpdate=!0,i}function Hs(i,t,e={}){const o=si(i),s=Se(512,512),r=Se(512,512),a=s.getContext("2d"),l=r.getContext("2d");a.fillStyle=t.mortar,a.fillRect(0,0,512,512),l.fillStyle="#383838",l.fillRect(0,0,512,512);const u=e.rows||14,d=512/u,h=e.gap||3.5;for(let c=0;c<u;c++){const f=c*d,g=d-h;let x=-o()*48;for(;x<560;){const m=e.ashlar?58+o()*54:38+o()*64,p=m-h,S=e.ashlar?(o()-.5)*1.6:(o()-.5)*4.5,M=e.ashlar?(o()-.5)*1.5:(o()-.5)*5,v=t.stones[Math.floor(o()*t.stones.length)],A=.86+o()*.28,w=Math.min(255,Math.max(0,Math.round(v[0]*A))),E=Math.min(255,Math.max(0,Math.round(v[1]*A))),P=Math.min(255,Math.max(0,Math.round(v[2]*A))),y=_=>{const b=x+_,I=f+S+h*.5,U=Math.max(8,g+M),F=e.ashlar?2.5:5.5;a.beginPath(),a.roundRect(b,I,p,U,F),a.fillStyle=`rgb(${w},${E},${P})`,a.fill();const V=a.createLinearGradient(b,I,b,I+U);V.addColorStop(0,"rgba(255,248,236,0.12)"),V.addColorStop(.75,"rgba(0,0,0,0)"),V.addColorStop(1,"rgba(0,0,0,0.22)"),a.fillStyle=V,a.fill();for(let N=0;N<5;N++){const z=b+o()*p,X=I+o()*U,$=1+o()*3;a.fillStyle=o()>.5?"rgba(255,250,240,0.06)":"rgba(30,28,22,0.09)",a.fillRect(z,X,$,$)}const B=Math.round(145+o()*90);l.beginPath(),l.roundRect(b,I,p,U,F),l.fillStyle=`rgb(${B},${B},${B})`,l.fill()};y(0),x<0&&y(512),x+p>512&&y(-512),x+=m}}for(let c=0;c<3600;c++){const f=o()*512,g=o()*512,x=.04+o()*.07;a.fillStyle=o()>.5?`rgba(255,248,230,${x})`:`rgba(25,22,18,${x})`,a.fillRect(f,g,1.5,1.5)}return{map:Le(new _e(s),!0),bumpMap:Le(new _e(r),!1)}}function ml(i,t="slate"){const n=si(i),o=Se(512,512),s=Se(512,512),r=o.getContext("2d"),a=s.getContext("2d");if(t==="slate"){r.fillStyle="#2d3135",r.fillRect(0,0,512,512),a.fillStyle="#303030",a.fillRect(0,0,512,512);const l=18,u=512/l;for(let d=0;d<l;d++){const h=d*u;let c=-30+d%2*18;for(;c<542;){const f=34+n()*26,g=u-2,x=66+Math.floor(n()*34),m=Math.floor(n()*10),p=Math.floor(n()*12),S=x+m,M=x+3+Math.floor(m*.5),v=x+p;r.fillStyle=`rgb(${S},${M},${v})`,r.fillRect(c,h,f-2,g),n()>.86&&(r.fillStyle=`rgba(116, 128, 72, ${.18+n()*.22})`,r.fillRect(c+n()*6,h+n()*6,f*.45,g*.45)),r.fillStyle="rgba(10, 12, 14, 0.45)",r.fillRect(c,h+g-3,f-2,3);const A=Math.round(130+n()*90);a.fillStyle=`rgb(${A},${A},${A})`,a.fillRect(c,h,f-2,g-2),c+=f}}}else{r.fillStyle="#5a3a29",r.fillRect(0,0,512,512),a.fillStyle="#404040",a.fillRect(0,0,512,512);const l=16,u=10,d=512/l,h=512/u;for(let c=0;c<u;c++)for(let f=0;f<l;f++){const g=f*d,x=c*h,m=n(),p=Math.round(145+m*38),S=Math.round(86+m*26),M=Math.round(56+m*18),v=r.createLinearGradient(g,x,g+d,x);v.addColorStop(0,`rgb(${p-32},${S-20},${M-14})`),v.addColorStop(.45,`rgb(${p+12},${S+8},${M+5})`),v.addColorStop(1,`rgb(${p-40},${S-26},${M-18})`),r.fillStyle=v,r.fillRect(g,x,d,h-2),r.fillStyle="rgba(20,10,5,0.4)",r.fillRect(g,x+h-4,d,4);const A=a.createLinearGradient(g,x,g+d,x);A.addColorStop(0,"#3a3a3a"),A.addColorStop(.5,"#eaeaea"),A.addColorStop(1,"#3a3a3a"),a.fillStyle=A,a.fillRect(g,x,d,h-2)}}return{map:Le(new _e(o),!0),bumpMap:Le(new _e(s),!1)}}function Sg(){const t=si(99123),e=Se(256,256),n=e.getContext("2d");n.fillStyle="#808080",n.fillRect(0,0,256,256);for(let s=0;s<6e3;s++){const r=Math.round(90+t()*80);n.fillStyle=`rgb(${r},${r},${r})`;const a=1+t()*3;n.fillRect(t()*256,t()*256,a,a)}const o=Le(new _e(e),!1);return o.repeat.set(90,90),o}function yg(){const t=[{mortar:"#8f8574",stones:[[176,162,141],[163,148,127],[184,173,152],[149,136,118]],opts:{rows:14,ashlar:!0,gap:3}},{mortar:"#77746d",stones:[[145,142,134],[130,127,120],[158,154,145],[120,118,112]],opts:{rows:15,ashlar:!1,gap:3.5}},{mortar:"#b2a896",stones:[[192,181,163],[176,165,148],[162,153,138],[200,190,174]],opts:{rows:13,ashlar:!1,gap:4.5}},{mortar:"#696054",stones:[[126,114,99],[112,102,89],[140,126,109],[104,94,82]],opts:{rows:16,ashlar:!1,gap:3.5}}].map((r,a)=>{const{map:l,bumpMap:u}=Hs(1e3+a*137,r,r.opts);return{map:l,bumpMap:u,createMaterial(d=1,h=1){const c=l.clone(),f=u.clone();return c.repeat.set(d,h),f.repeat.set(d,h),c.needsUpdate=!0,f.needsUpdate=!0,new At({map:c,bumpMap:f,bumpScale:.08,roughness:.92,metalness:.02})}}}),e=ml(3001,"slate"),n=ml(3009,"tile"),o=[e,n],s=Hs(777,{mortar:"#887f70",stones:[[168,157,139],[154,144,127],[179,169,151],[146,137,121]]},{rows:18,ashlar:!0,gap:2.5});return{stones:t,roofs:o,churchStone:s,groundDetailBump:Sg(),darkTimber:new At({color:4928805,roughness:.88,metalness:.02}),oakDoor:new At({color:3876376,roughness:.85,metalness:.05}),lintelStone:new At({color:10787465,roughness:.9,metalness:.02}),darkGlass:new At({color:1778730,roughness:.25,metalness:.35}),iron:new At({color:2500650,roughness:.55,metalness:.72}),shutterColors:[new At({color:3492666,roughness:.82}),new At({color:6044712,roughness:.82}),new At({color:3819862,roughness:.82})],belfryDark:new At({color:1381394,roughness:.95}),highlightLineMat:new i0({color:15052138,transparent:!0,opacity:.9}),...wg(),...Tg(),...Eg(),...Ag(),...Cg(),...Rg()}}function wg(){const i=si(220194),t=512,e=Se(t,t),n=Se(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#904847",o.fillRect(0,0,t,t),s.fillStyle="#808080",s.fillRect(0,0,t,t);for(let _=0;_<65;_++){const b=i()*t,I=i()*t,U=36+i()*68,F=o.createRadialGradient(b,I,4,b,I,U),V=i()>.45;F.addColorStop(0,V?"rgba(164, 86, 80, 0.16)":"rgba(104, 48, 48, 0.18)"),F.addColorStop(1,"rgba(144, 72, 71, 0)"),o.fillStyle=F,o.fillRect(b-U,I-U,U*2,U*2)}for(let _=0;_<18e3;_++){const b=i()*t,I=i()*t,U=1.2+i()*3.1,F=i();F>.62?(o.fillStyle=`rgba(176, 98, 92, ${.22+i()*.25})`,s.fillStyle=`rgb(${200+Math.floor(i()*55)},${200+Math.floor(i()*55)},${200+Math.floor(i()*55)})`):F<.34?(o.fillStyle=`rgba(92, 42, 42, ${.25+i()*.28})`,s.fillStyle=`rgb(${40+Math.floor(i()*55)},${40+Math.floor(i()*55)},${40+Math.floor(i()*55)})`):(o.fillStyle=`rgba(146, 74, 72, ${.18+i()*.2})`,s.fillStyle=`rgb(${120+Math.floor(i()*45)},${120+Math.floor(i()*45)},${120+Math.floor(i()*45)})`),o.fillRect(b,I,U,U),s.fillRect(b,I,U,U)}const r=Le(new _e(e),!0),a=Le(new _e(n),!1),l=Se(512,64),u=l.getContext("2d");u.fillStyle="#eee9dd",u.fillRect(0,0,512,64),u.fillStyle="#b9b09e",u.fillRect(0,0,512,5),u.fillRect(0,59,512,5);for(let _=16;_<512;_+=32)u.fillStyle="#6f645d",u.beginPath(),u.arc(_,32,6.5,0,Math.PI*2),u.fill(),u.fillStyle="#dfd8ca",u.beginPath(),u.arc(_,32,2.8,0,Math.PI*2),u.fill(),u.fillStyle="#7e736b",u.beginPath(),u.moveTo(_+16,22),u.lineTo(_+21,32),u.lineTo(_+16,42),u.lineTo(_+11,32),u.closePath(),u.fill();const d=Le(new _e(l),!0);d.repeat.set(9,1);const h=Se(256,64),c=h.getContext("2d");c.clearRect(0,0,256,64),c.fillStyle="#efeae0",c.fillRect(0,0,256,36),c.fillStyle="#cfc7b7",c.fillRect(0,32,256,5),c.fillStyle="#efeae0";for(let _=0;_<256;_+=16)c.fillRect(_+2,36,9,19);const f=Le(new _e(h),!0);f.repeat.set(16,1);const g=Se(512,384),x=Se(512,384),m=g.getContext("2d"),p=x.getContext("2d");m.fillStyle="#6f472c",m.fillRect(0,0,512,384),p.fillStyle="#707070",p.fillRect(0,0,512,384);const S=32,M=512/S;for(let _=0;_<S;_++){const b=_*M,I=.88+i()*.24,U=Math.min(255,Math.round(126*I)),F=Math.min(255,Math.round(82*I)),V=Math.min(255,Math.round(52*I));m.fillStyle=`rgb(${U},${F},${V})`,m.fillRect(b+1,0,M-2.5,384),m.fillStyle="rgba(28, 16, 8, 0.55)",m.fillRect(b+M-2,0,2,384),p.fillStyle="#c8c8c8",p.fillRect(b+1,0,M-2.5,384),p.fillStyle="#242424",p.fillRect(b+M-2,0,2,384)}m.fillStyle="#26170d",m.fillRect(253,0,6,384);const v=m.createLinearGradient(0,310,0,384);v.addColorStop(0,"rgba(0,0,0,0)"),v.addColorStop(1,"rgba(20,14,10,0.38)"),m.fillStyle=v,m.fillRect(0,310,512,74),m.fillStyle="#737679";for(const _ of[76,300])m.fillRect(0,_,130,12),m.fillRect(382,_,130,12),m.fillStyle="#404244",m.fillRect(0,_+10,130,3),m.fillRect(382,_+10,130,3),m.fillStyle="#737679";const A=new _e(g);A.colorSpace=Ge,A.anisotropy=8;const w=new _e(x),E=Se(256,160),P=E.getContext("2d");P.clearRect(0,0,256,160),P.fillStyle="#9b9a94",P.beginPath(),P.moveTo(18,160),P.lineTo(14,108),P.quadraticCurveTo(40,74,82,82),P.quadraticCurveTo(118,52,162,66),P.quadraticCurveTo(212,58,224,106),P.quadraticCurveTo(240,132,236,160),P.closePath(),P.fill();for(let _=0;_<900;_++){const b=20+i()*210,I=65+i()*94;P.fillStyle=i()>.5?"rgba(215,212,202,0.12)":"rgba(65,64,60,0.16)",P.fillRect(b,I,2.5,2.5)}const y=new _e(E);return y.colorSpace=Ge,{c01Stucco:{map:r,bumpMap:a},c01FriezeMat:new At({map:d,roughness:.88,metalness:0}),c01DentilMat:new At({map:f,transparent:!0,alphaTest:.25,roughness:.85,metalness:0}),c01CreamPlaster:new At({color:15525852,roughness:.85,metalness:.01}),c01WarmWood:new At({color:8080170,roughness:.72,metalness:.04}),c01BlueTrim:new At({color:2506598,roughness:.8,metalness:.05}),c01GarageGateMat:new At({map:A,bumpMap:w,bumpScale:.06,roughness:.78,metalness:.06}),c01WeatheredPatchMat:new At({map:y,transparent:!0,depthWrite:!1,roughness:.96,metalness:0}),c01PlaqueMat:bg()}}function bg(){const i=Se(128,84),t=i.getContext("2d");t.fillStyle="#f2ead8",t.fillRect(0,0,128,84),t.strokeStyle="#3d5875",t.lineWidth=6,t.strokeRect(5,5,118,74),t.fillStyle="#2d455e",t.font="bold 28px Georgia, serif",t.textAlign="center",t.fillText("Nº 22",64,52);const e=new _e(i);return e.colorSpace=Ge,new At({map:e,roughness:.55,metalness:.05})}function Tg(){const i=si(2101894),t=512,e=Se(t,t),n=Se(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#aba69a",o.fillRect(0,0,t,t),s.fillStyle="#3c3c3c",s.fillRect(0,0,t,t);const r=[[140,144,148],[154,152,144],[168,159,142],[176,158,128],[130,134,138],[162,160,152]];let a=0;for(;a<t;){const V=18+Math.floor(i()*19),B=2.6+i()*1.4;let N=-i()*44;for(;N<t+44;){const z=22+i()*54,X=(i()-.5)*4.5,$=(i()-.5)*2.5,H=r[Math.floor(i()*r.length)],Y=.88+i()*.22,dt=Math.min(255,Math.max(0,Math.round(H[0]*Y))),W=Math.min(255,Math.max(0,Math.round(H[1]*Y))),rt=Math.min(255,Math.max(0,Math.round(H[2]*Y))),tt=Math.round(148+i()*92),it=St=>{const bt=N+St+B*.5,xt=a+$+B*.5,Lt=Math.max(10,z-B),ct=Math.max(10,V-B+X),q=2.5+i()*3.5;o.beginPath(),o.roundRect(bt,xt,Lt,ct,q),o.fillStyle=`rgb(${dt},${W},${rt})`,o.fill();const D=o.createLinearGradient(bt,xt,bt,xt+ct);D.addColorStop(0,"rgba(255,252,242,0.14)"),D.addColorStop(.68,"rgba(0,0,0,0)"),D.addColorStop(1,"rgba(22,22,20,0.24)"),o.fillStyle=D,o.fill(),s.beginPath(),s.roundRect(bt,xt,Lt,ct,q),s.fillStyle=`rgb(${tt},${tt},${tt})`,s.fill()};it(0),N<0&&it(t),N+z>t&&it(-t),N+=z}a+=V}for(let V=0;V<4200;V++){const B=i()*t,N=i()*t,z=.04+i()*.07;o.fillStyle=i()>.5?`rgba(255,250,238,${z})`:`rgba(26,26,24,${z})`,o.fillRect(B,N,1.6,1.6)}const l=Le(new _e(e),!0),u=Le(new _e(n),!1),d=Se(512,512),h=Se(512,512),c=d.getContext("2d"),f=h.getContext("2d");c.fillStyle="#363f47",c.fillRect(0,0,512,512),f.fillStyle="#404040",f.fillRect(0,0,512,512);const g=20,x=14,m=512/g,p=512/x;for(let V=0;V<x;V++)for(let B=0;B<g;B++){const N=B*m,z=V*p,X=.88+i()*.24,$=Math.round(62*X),H=Math.round(72*X),Y=Math.round(80*X),dt=c.createLinearGradient(N,z,N+m,z);dt.addColorStop(0,`rgb(${$-14},${H-15},${Y-16})`),dt.addColorStop(.5,`rgb(${$+12},${H+14},${Y+16})`),dt.addColorStop(1,`rgb(${$-16},${H-17},${Y-18})`),c.fillStyle=dt,c.fillRect(N,z,m,p-1.5),c.fillStyle="rgba(12,16,20,0.48)",c.fillRect(N,z+p-3,m,3);const W=f.createLinearGradient(N,z,N+m,z);W.addColorStop(0,"#363636"),W.addColorStop(.5,"#e8e8e8"),W.addColorStop(1,"#363636"),f.fillStyle=W,f.fillRect(N,z,m,p-2)}const S=Le(new _e(d),!0),M=Le(new _e(h),!1),v=Se(256,256),A=Se(256,256),w=v.getContext("2d"),E=A.getContext("2d");w.fillStyle="#703d24",w.fillRect(0,0,256,256),E.fillStyle="#404040",E.fillRect(0,0,256,256);const P=28,y=256/P;for(let V=0;V<P;V++){const B=V*y,N=.9+i()*.2;w.fillStyle=`rgb(${Math.round(145*N)},${Math.round(82*N)},${Math.round(52*N)})`,w.fillRect(0,B+1,256,y-2.2),w.fillStyle="rgba(32,14,8,0.55)",w.fillRect(0,B+y-1.8,256,1.8),E.fillStyle="#d4d4d4",E.fillRect(0,B+1,256,y-2.2)}const _=new _e(v);_.colorSpace=Ge;const b=new _e(A),I=Se(256,128),U=I.getContext("2d");U.fillStyle="#788e71",U.fillRect(0,0,256,128);for(let V=0;V<20;V++){const B=V*6.4,N=.92+i()*.16;U.fillStyle=`rgb(${Math.round(142*N)},${Math.round(166*N)},${Math.round(134*N)})`,U.fillRect(0,B+.8,256,4.4),U.fillStyle="rgba(42,56,38,0.45)",U.fillRect(0,B+5.2,256,1.2)}U.fillStyle="#5c6b56",U.fillRect(52,0,5,128),U.fillRect(199,0,5,128);const F=new _e(I);return F.colorSpace=Ge,{c14Stone:{map:l,bumpMap:u},c14DarkRoof:{map:S,bumpMap:M},c14CutStone:new At({color:11249046,roughness:.87,metalness:.02}),c14WarmSlats:new At({map:_,bumpMap:b,bumpScale:.05,roughness:.78,metalness:.02}),c14SageBlind:new At({map:F,roughness:.84,metalness:0}),c14SteelFlue:new At({color:14476266,metalness:.85,roughness:.22})}}function Eg(){const i=si(1101894),t=512,e=Se(t,t),n=Se(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#dec18d",o.fillRect(0,0,t,t),s.fillStyle="#808080",s.fillRect(0,0,t,t);for(let B=0;B<60;B++){const N=i()*t,z=i()*t,X=42+i()*78,$=o.createRadialGradient(N,z,4,N,z,X),H=i()>.45;$.addColorStop(0,H?"rgba(232, 208, 162, 0.14)":"rgba(196, 162, 110, 0.14)"),$.addColorStop(1,"rgba(222, 193, 141, 0)"),o.fillStyle=$,o.fillRect(N-X,z-X,X*2,X*2)}for(let B=0;B<6e3;B++){const N=i()*t,z=i()*t,X=1+i()*1.8,$=.04+i()*.07;o.fillStyle=i()>.5?`rgba(244, 228, 192, ${$})`:`rgba(176, 144, 96, ${$})`,o.fillRect(N,z,X,X);const H=i()>.5?138+Math.floor(i()*24):108+Math.floor(i()*20);s.fillStyle=`rgb(${H},${H},${H})`,s.fillRect(N,z,X,X)}const r=Le(new _e(e),!0),a=Le(new _e(n),!1),l=512,u=Se(l,l),d=Se(l,l),h=u.getContext("2d"),c=d.getContext("2d");h.fillStyle="#9f8f74",h.fillRect(0,0,l,l),c.fillStyle="#3c3c3c",c.fillRect(0,0,l,l);const f=[[176,151,112],[194,168,125],[160,138,104],[184,158,116],[145,126,97],[202,179,138]];let g=0;for(;g<l;){const B=17+Math.floor(i()*19),N=2.4+i()*1.4;let z=-i()*44;for(;z<l+44;){const X=20+i()*52,$=(i()-.5)*4.2,H=(i()-.5)*2.4,Y=f[Math.floor(i()*f.length)],dt=.88+i()*.22,W=Math.min(255,Math.max(0,Math.round(Y[0]*dt))),rt=Math.min(255,Math.max(0,Math.round(Y[1]*dt))),tt=Math.min(255,Math.max(0,Math.round(Y[2]*dt))),it=Math.round(145+i()*95),St=bt=>{const xt=z+bt+N*.5,Lt=g+H+N*.5,ct=Math.max(10,X-N),q=Math.max(10,B-N+$),D=2.2+i()*3.2;h.beginPath(),h.roundRect(xt,Lt,ct,q,D),h.fillStyle=`rgb(${W},${rt},${tt})`,h.fill();const ht=h.createLinearGradient(xt,Lt,xt,Lt+q);ht.addColorStop(0,"rgba(255,248,228,0.16)"),ht.addColorStop(.68,"rgba(0,0,0,0)"),ht.addColorStop(1,"rgba(38,28,16,0.24)"),h.fillStyle=ht,h.fill(),c.beginPath(),c.roundRect(xt,Lt,ct,q,D),c.fillStyle=`rgb(${it},${it},${it})`,c.fill()};St(0),z<0&&St(l),z+X>l&&St(-l),z+=X}g+=B}for(let B=0;B<4200;B++){const N=i()*l,z=i()*l,X=.04+i()*.07;h.fillStyle=i()>.5?`rgba(255,248,228,${X})`:`rgba(42,32,18,${X})`,h.fillRect(N,z,1.6,1.6)}const x=Le(new _e(u),!0),m=Le(new _e(d),!1),p=Se(512,64),S=p.getContext("2d");S.fillStyle="#f1eee6",S.fillRect(0,0,512,64),S.fillStyle="#cbc5b8",S.fillRect(0,0,512,5),S.fillRect(0,59,512,5);for(let B=0;B<512;B+=32)S.fillStyle="#d5cfc2",S.beginPath(),S.moveTo(B+16,14),S.lineTo(B+28,32),S.lineTo(B+16,50),S.lineTo(B+4,32),S.closePath(),S.fill(),S.fillStyle="#f1eee6",S.beginPath(),S.arc(B+16,32,5,0,Math.PI*2),S.fill();const M=Le(new _e(p),!0);M.repeat.set(10,1);const v=Se(256,64),A=v.getContext("2d");A.clearRect(0,0,256,64),A.fillStyle="#f1eee6",A.fillRect(0,0,256,30),A.fillStyle="#cbc5b8",A.fillRect(0,26,256,4);for(let B=0;B<256;B+=14)A.fillStyle="#f1eee6",A.fillRect(B+2,30,8,24),A.fillStyle="#b9b2a4",A.fillRect(B+2,52,8,4);const w=Le(new _e(v),!0);w.repeat.set(20,1);const E=Se(512,384),P=E.getContext("2d"),y=P.createLinearGradient(0,0,0,384);y.addColorStop(0,"#475662"),y.addColorStop(.28,"#627380"),y.addColorStop(.65,"#8495a1"),y.addColorStop(1,"#7a8b96"),P.fillStyle=y,P.fillRect(0,0,512,384);const _=P.createLinearGradient(0,0,88,0);_.addColorStop(0,"#8c9da9"),_.addColorStop(1,"rgba(71, 86, 98, 0)"),P.fillStyle=_,P.fillRect(0,0,88,384);const b=P.createLinearGradient(512,0,424,0);b.addColorStop(0,"#8c9da9"),b.addColorStop(1,"rgba(71, 86, 98, 0)"),P.fillStyle=b,P.fillRect(424,0,88,384),P.fillStyle="rgba(22, 30, 36, 0.35)",P.fillRect(72,118,368,266);for(const B of[104,294]){P.fillStyle="#2a1d15",P.fillRect(B,128,114,256),P.fillStyle="#172028",P.fillRect(B+12,146,41,148),P.fillRect(B+61,146,41,148);const N=P.createLinearGradient(B+12,146,B+53,294);N.addColorStop(0,"rgba(160,185,205,0.16)"),N.addColorStop(.5,"rgba(255,255,255,0.03)"),N.addColorStop(1,"rgba(10,16,22,0)"),P.fillStyle=N,P.fillRect(B+12,146,41,148),P.fillRect(B+61,146,41,148),P.fillStyle="#2a1d15",P.fillRect(B+12,222,90,6),P.fillStyle="#221710",P.fillRect(B+14,308,86,62)}P.fillStyle="#53626d",P.fillRect(218,118,76,266);const I=new _e(E);I.colorSpace=Ge,I.anisotropy=8;const U=Se(128,64),F=U.getContext("2d");F.fillStyle="#e2d7c2",F.fillRect(0,0,128,64),F.strokeStyle="#9c9282",F.lineWidth=4,F.strokeRect(3,3,122,58),F.fillStyle="#2c241d",F.font="bold 38px Georgia, serif",F.textAlign="center",F.textBaseline="middle",F.fillText("11A",64,34);const V=new _e(U);return V.colorSpace=Ge,{c12OchrePlaster:{map:r,bumpMap:a},c12WarmStone:{map:x,bumpMap:m},c12WhiteTrim:new At({color:15855334,roughness:.84,metalness:.01}),c12QuoinRed:new At({color:11025192,roughness:.86,metalness:.01}),c12RevealBlueGrey:new At({color:9281194,roughness:.88,metalness:.01}),c12ImpostaMat:new At({map:M,roughness:.84,metalness:.01}),c12DentilMat:new At({map:w,transparent:!0,alphaTest:.25,roughness:.84,metalness:0}),c12LoggiaVaultMat:new At({map:I,roughness:.78,metalness:.04}),c12Plaque11A:new At({map:V,roughness:.65,metalness:.02}),c12GutterMetal:new At({color:11975614,roughness:.42,metalness:.55}),c12DarkTimber:new At({color:4927519,roughness:.82,metalness:.03}),c12DoorStone:new At({color:11314326,roughness:.88,metalness:.02})}}function Ag(){const i=si(401894),t=512,e=Se(t,t),n=Se(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#f1ede1",o.fillRect(0,0,t,t),s.fillStyle="#808080",s.fillRect(0,0,t,t);for(let F=0;F<55;F++){const V=i()*t,B=i()*t,N=44+i()*82,z=o.createRadialGradient(V,B,4,V,B,N),X=i()>.45;z.addColorStop(0,X?"rgba(255, 252, 244, 0.16)":"rgba(220, 213, 198, 0.16)"),z.addColorStop(1,"rgba(241, 237, 225, 0)"),o.fillStyle=z,o.fillRect(V-N,B-N,N*2,N*2)}for(let F=0;F<4500;F++){const V=i()*t,B=i()*t,N=1+i()*1.6,z=.03+i()*.05;o.fillStyle=i()>.5?`rgba(255,253,248,${z})`:`rgba(196,188,172,${z})`,o.fillRect(V,B,N,N);const X=i()>.5?136+Math.floor(i()*18):112+Math.floor(i()*16);s.fillStyle=`rgb(${X},${X},${X})`,s.fillRect(V,B,N,N)}const r=Le(new _e(e),!0),a=Le(new _e(n),!1),l=Se(t,t),u=Se(t,t),d=l.getContext("2d"),h=u.getContext("2d");d.fillStyle="#b77c69",d.fillRect(0,0,t,t),h.fillStyle="#808080",h.fillRect(0,0,t,t);for(let F=0;F<70;F++){const V=i()*t,B=i()*t,N=32+i()*64,z=d.createRadialGradient(V,B,4,V,B,N),X=i()>.45;z.addColorStop(0,X?"rgba(202, 146, 126, 0.2)":"rgba(150, 96, 80, 0.2)"),z.addColorStop(1,"rgba(183, 124, 105, 0)"),d.fillStyle=z,d.fillRect(V-N,B-N,N*2,N*2)}for(let F=0;F<14e3;F++){const V=i()*t,B=i()*t,N=1.2+i()*2.8,z=i();z>.62?(d.fillStyle=`rgba(216, 166, 146, ${.18+i()*.22})`,h.fillStyle=`rgb(${195+Math.floor(i()*50)},${195+Math.floor(i()*50)},${195+Math.floor(i()*50)})`):z<.35?(d.fillStyle=`rgba(128, 78, 66, ${.2+i()*.22})`,h.fillStyle=`rgb(${48+Math.floor(i()*48)},${48+Math.floor(i()*48)},${48+Math.floor(i()*48)})`):(d.fillStyle=`rgba(176, 118, 100, ${.16+i()*.16})`,h.fillStyle=`rgb(${120+Math.floor(i()*35)},${120+Math.floor(i()*35)},${120+Math.floor(i()*35)})`),d.fillRect(V,B,N,N),h.fillRect(V,B,N,N)}const c=Le(new _e(l),!0),f=Le(new _e(u),!1),g=Se(256,256),x=g.getContext("2d");x.fillStyle="#8b684d",x.fillRect(0,0,256,256);const m=26,p=256/m;for(let F=0;F<m;F++){const V=F*p,B=.92+i()*.16;x.fillStyle=`rgb(${Math.round(150*B)},${Math.round(115*B)},${Math.round(88*B)})`,x.fillRect(0,V+1,256,p-2.2),x.fillStyle="rgba(42, 26, 16, 0.45)",x.fillRect(0,V+p-1.6,256,1.6)}const S=new _e(g);S.colorSpace=Ge;const M=Se(256,384),v=M.getContext("2d");v.fillStyle="#cfc8bc",v.fillRect(0,0,256,384);const A=8,w=256/A;for(let F=0;F<A;F++){const V=.95+i()*.1;v.fillStyle=`rgb(${Math.round(207*V)},${Math.round(200*V)},${Math.round(188*V)})`,v.fillRect(F*w+1,0,w-2,384),v.fillStyle="rgba(85, 78, 68, 0.35)",v.fillRect(F*w+w-2,0,2,384)}v.fillStyle="rgba(55, 48, 40, 0.55)",v.fillRect(126,0,4,384),v.fillStyle="#33302d",v.fillRect(108,188,10,32),v.fillRect(138,188,10,32);const E=new _e(M);E.colorSpace=Ge;const P=Se(256,128),y=P.getContext("2d");y.fillStyle="#efe6d4",y.fillRect(0,0,256,128),y.strokeStyle="#8a5f42",y.lineWidth=10,y.strokeRect(5,5,246,118),y.strokeStyle="#b98f6d",y.lineWidth=3,y.strokeRect(14,14,228,100),y.fillStyle="#5b3a24",y.font="italic bold 36px Georgia, serif",y.textAlign="center",y.textBaseline="middle",y.fillText("Casa",128,46),y.font="italic bold 42px Georgia, serif",y.fillText("Tomás",128,86);const _=new _e(P);_.colorSpace=Ge;const b=Se(96,64),I=b.getContext("2d");I.fillStyle="#2d2a26",I.fillRect(0,0,96,64),I.strokeStyle="#dfd8ca",I.lineWidth=4,I.strokeRect(4,4,88,56),I.fillStyle="#f5f0e6",I.font="bold 40px Georgia, serif",I.textAlign="center",I.textBaseline="middle",I.fillText("4",48,34);const U=new _e(b);return U.colorSpace=Ge,{c15IvoryStucco:{map:r,bumpMap:a},c15SalmonPlinth:{map:c,bumpMap:f},c15EaveSoffit:new At({color:11893592,roughness:.86,metalness:.01}),c15CorbelWood:new At({color:6964784,roughness:.84,metalness:.02}),c15ColumnWhite:new At({color:16052712,roughness:.68,metalness:.02}),c15PorchConcrete:new At({color:11512220,roughness:.92,metalness:.02}),c15LightWood:new At({color:10187855,roughness:.78,metalness:.02}),c15RolledBlind:new At({map:S,roughness:.82,metalness:.02}),c15PaleDoor:new At({map:E,roughness:.76,metalness:.02}),c15NamePlaque:new At({map:_,roughness:.52,metalness:.04}),c15NumberPlaque:new At({map:U,roughness:.6,metalness:.08}),c15Foliage:new At({color:4548918,roughness:.88,metalness:0}),c15PotClay:new At({color:11556924,roughness:.85,metalness:.01})}}function Cg(){const i=si(701894),t=512,e=Se(t,t),n=Se(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#8f887b",o.fillRect(0,0,t,t),s.fillStyle="#3c3c3c",s.fillRect(0,0,t,t);const r=[[148,144,132],[162,155,138],[134,132,124],[170,158,136],[122,120,114],[156,152,140]];let a=0;for(;a<t;){const D=18+Math.floor(i()*18),ht=2.5+i()*1.4;let et=-i()*42;for(;et<t+42;){const ft=22+i()*50,_t=(i()-.5)*4,Ht=(i()-.5)*2.2,Dt=r[Math.floor(i()*r.length)],L=.88+i()*.22,C=Math.min(255,Math.max(0,Math.round(Dt[0]*L))),j=Math.min(255,Math.max(0,Math.round(Dt[1]*L))),pt=Math.min(255,Math.max(0,Math.round(Dt[2]*L))),gt=Math.round(145+i()*92),mt=kt=>{const Ut=et+kt+ht*.5,Ot=a+Ht+ht*.5,jt=Math.max(10,ft-ht),wt=Math.max(10,D-ht+_t),Gt=2.5+i()*3.2;o.beginPath(),o.roundRect(Ut,Ot,jt,wt,Gt),o.fillStyle=`rgb(${C},${j},${pt})`,o.fill();const Jt=o.createLinearGradient(Ut,Ot,Ut,Ot+wt);Jt.addColorStop(0,"rgba(255,252,240,0.14)"),Jt.addColorStop(.68,"rgba(0,0,0,0)"),Jt.addColorStop(1,"rgba(22,22,18,0.24)"),o.fillStyle=Jt,o.fill(),s.beginPath(),s.roundRect(Ut,Ot,jt,wt,Gt),s.fillStyle=`rgb(${gt},${gt},${gt})`,s.fill()};mt(0),et<0&&mt(t),et+ft>t&&mt(-t),et+=ft}a+=D}for(let D=0;D<4e3;D++){const ht=i()*t,et=i()*t,ft=.04+i()*.07;o.fillStyle=i()>.5?`rgba(255,250,238,${ft})`:`rgba(26,24,20,${ft})`,o.fillRect(ht,et,1.6,1.6)}const l=Le(new _e(e),!0),u=Le(new _e(n),!1),d=Se(512,512),h=Se(512,512),c=d.getContext("2d"),f=h.getContext("2d");c.fillStyle="#5e6a73",c.fillRect(0,0,512,512),f.fillStyle="#808080",f.fillRect(0,0,512,512);for(let D=0;D<60;D++){const ht=i()*512,et=i()*512,ft=36+i()*72,_t=c.createRadialGradient(ht,et,4,ht,et,ft);_t.addColorStop(0,i()>.5?"rgba(116, 130, 140, 0.16)":"rgba(66, 76, 84, 0.18)"),_t.addColorStop(1,"rgba(94, 106, 115, 0)"),c.fillStyle=_t,c.fillRect(ht-ft,et-ft,ft*2,ft*2)}for(let D=0;D<8e3;D++){const ht=i()*512,et=i()*512,ft=1+i()*2.2;c.fillStyle=i()>.5?"rgba(155,168,176,0.06)":"rgba(42,48,54,0.08)",c.fillRect(ht,et,ft,ft);const _t=i()>.5?145:108;f.fillStyle=`rgb(${_t},${_t},${_t})`,f.fillRect(ht,et,ft,ft)}const g=Le(new _e(d),!0),x=Le(new _e(h),!1),m=Se(512,512),p=Se(512,512),S=m.getContext("2d"),M=p.getContext("2d");S.fillStyle="#d79944",S.fillRect(0,0,512,512),M.fillStyle="#808080",M.fillRect(0,0,512,512);for(let D=0;D<65;D++){const ht=i()*512,et=i()*512,ft=40+i()*80,_t=S.createRadialGradient(ht,et,4,ht,et,ft);_t.addColorStop(0,i()>.45?"rgba(232, 174, 88, 0.18)":"rgba(182, 122, 46, 0.18)"),_t.addColorStop(1,"rgba(215, 153, 68, 0)"),S.fillStyle=_t,S.fillRect(ht-ft,et-ft,ft*2,ft*2)}for(let D=0;D<6e3;D++){const ht=i()*512,et=i()*512;S.fillStyle=i()>.5?"rgba(248, 214, 150, 0.06)":"rgba(148, 96, 30, 0.07)",S.fillRect(ht,et,1.6,1.6);const ft=i()>.5?140:112;M.fillStyle=`rgb(${ft},${ft},${ft})`,M.fillRect(ht,et,1.6,1.6)}const v=Le(new _e(m),!0),A=Le(new _e(p),!1),w=Se(512,512),E=Se(512,512),P=w.getContext("2d"),y=E.getContext("2d");P.fillStyle="#9e8874",P.fillRect(0,0,512,512),y.fillStyle="#404040",y.fillRect(0,0,512,512);const _=22,b=12,I=512/_,U=512/b;for(let D=0;D<b;D++)for(let ht=0;ht<_;ht++){const et=ht*I,ft=D*U,_t=.88+i()*.24,Ht=Math.min(255,Math.round(158*_t)),Dt=Math.min(255,Math.round(136*_t)),L=Math.min(255,Math.round(116*_t)),C=P.createLinearGradient(et,ft,et+I,ft);C.addColorStop(0,`rgb(${Ht-28},${Dt-24},${L-22})`),C.addColorStop(.5,`rgb(${Math.min(255,Ht+18)},${Math.min(255,Dt+16)},${Math.min(255,L+14)})`),C.addColorStop(1,`rgb(${Ht-32},${Dt-28},${L-25})`),P.fillStyle=C,P.fillRect(et,ft,I,U-1.8),P.fillStyle="rgba(42,32,22,0.52)",P.fillRect(et,ft+U-3.2,I,3.2);const j=y.createLinearGradient(et,ft,et+I,ft);j.addColorStop(0,"#2e2e2e"),j.addColorStop(.5,"#f0f0f0"),j.addColorStop(1,"#2e2e2e"),y.fillStyle=j,y.fillRect(et,ft,I,U-2.2)}const F=Le(new _e(w),!0),V=Le(new _e(E),!1),B=Se(256,64),N=B.getContext("2d");N.fillStyle="#33261e",N.fillRect(0,0,256,64),N.fillStyle="#8d4124",N.fillRect(8,8,240,48),N.strokeStyle="#c97848",N.lineWidth=3,N.strokeRect(14,14,228,36);const z=new _e(B);z.colorSpace=Ge;const X=Se(256,256),$=X.getContext("2d");$.fillStyle="#8b7b69",$.fillRect(0,0,256,256);const H=12,Y=256/H;for(let D=0;D<H;D++){const ht=.85+i()*.28;$.fillStyle=`rgb(${Math.round(138*ht)},${Math.round(122*ht)},${Math.round(104*ht)})`,$.fillRect(D*Y+1,0,Y-2.2,256),$.fillStyle="rgba(38,30,22,0.58)",$.fillRect(D*Y+Y-2.2,0,2.2,256)}$.fillStyle="rgba(26,20,16,0.72)",$.fillRect(126,0,4,256),$.fillStyle="#6f6152",$.fillRect(0,48,256,16),$.fillRect(0,196,256,16);const dt=new _e(X);dt.colorSpace=Ge;const W=Se(512,512),rt=Se(512,512),tt=W.getContext("2d"),it=rt.getContext("2d");tt.clearRect(0,0,512,512),it.fillStyle="#404040",it.fillRect(0,0,512,512);const St=["#1f3d16","#2d5420","#3f7029","#568c32","#6fa33d"];for(let D=0;D<2400;D++){const ht=i(),et=i(),ft=(ht-.52)/(.48-(1-et)*.14+Math.sin(et*9)*.05),_t=et<.08+Math.sin(ht*14)*.04;if(Math.abs(ft)>1&&i()>.15||_t&&i()>.25||ht<.24&&et<.35&&i()>.35)continue;const Ht=ht*512,Dt=et*512,L=7+i()*14,C=St[Math.floor(i()*St.length)];tt.save(),tt.translate(Ht,Dt),tt.rotate(i()*Math.PI*2),tt.fillStyle=C,tt.beginPath(),tt.moveTo(0,-L),tt.bezierCurveTo(L*.9,-L*.4,L*.85,L*.7,0,L*.9),tt.bezierCurveTo(-L*.85,L*.7,-L*.9,-L*.4,0,-L),tt.fill(),tt.restore();const j=135+Math.floor(i()*110);it.fillStyle=`rgb(${j},${j},${j})`,it.beginPath(),it.arc(Ht,Dt,L*.7,0,Math.PI*2),it.fill()}const bt=new _e(W);bt.colorSpace=Ge,bt.anisotropy=8;const xt=new _e(rt),Lt=Se(256,144),ct=Lt.getContext("2d");ct.fillStyle="#8b5d3b",ct.fillRect(0,0,256,144),ct.strokeStyle="#52341e",ct.lineWidth=10,ct.strokeRect(5,5,246,134),ct.strokeStyle="#c89e72",ct.lineWidth=3,ct.strokeRect(16,16,224,112),ct.fillStyle="#efe4ce",ct.font="italic bold 30px Georgia, serif",ct.textAlign="center",ct.textBaseline="middle",ct.fillText("Casa Rural",128,54),ct.font="bold 26px Georgia, serif",ct.fillText("C/ Única, 7",128,96);const q=new _e(Lt);return q.colorSpace=Ge,{c02Stone:{map:l,bumpMap:u},c02SlatePlaster:{map:g,bumpMap:x},c02EastOchre:{map:v,bumpMap:A},c02TileRoof:{map:F,bumpMap:V},c02GalleryCream:new At({color:15591386,roughness:.88,metalness:.01}),c02SpandrelPlaque:new At({map:z,roughness:.72,metalness:.04}),c02BarnDoor:new At({map:dt,roughness:.9,metalness:.01}),c02IvyMat:new At({map:bt,bumpMap:xt,bumpScale:.08,alphaTest:.25,transparent:!1,side:Ye,roughness:.86,metalness:0}),c02IvyClusterMat:new At({color:3894055,roughness:.88,metalness:0}),c02IvyBrightMat:new At({color:5474353,roughness:.86,metalness:0}),c02TrumpetRedMat:new At({color:13912100,roughness:.78,metalness:0}),c02GeraniumRedMat:new At({color:13118251,roughness:.8,metalness:0}),c02VineWoodMat:new At({color:5259314,roughness:.92,metalness:0}),c02WelcomeSign:new At({map:q,roughness:.76,metalness:.02}),c02DarkWood:new At({color:4139292,roughness:.78,metalness:.04})}}function Rg(){const i=si(130016),t=Hs(1301,{mortar:"#c8c1b4",stones:[[224,216,202],[214,204,186],[202,193,176],[232,226,212],[184,176,162]]},{rows:20,gap:2.8,ashlar:!1}),e=512,n=Se(e,e),o=Se(e,e),s=n.getContext("2d"),r=o.getContext("2d");s.fillStyle="#ded7c8",s.fillRect(0,0,e,e),r.fillStyle="#808080",r.fillRect(0,0,e,e);for(let _=0;_<65;_++){const b=i()*e,I=i()*e,U=40+i()*95,F=i()>.45,V=s.createRadialGradient(b,I,4,b,I,U);V.addColorStop(0,F?"rgba(244,238,226,0.11)":"rgba(150,140,122,0.10)"),V.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=V,s.fillRect(b-U,I-U,U*2,U*2)}for(let _=0;_<2400;_++){const b=i()*e,I=i()*e,U=.03+i()*.05;s.fillStyle=i()>.5?`rgba(255,250,240,${U})`:`rgba(110,102,88,${U})`,s.fillRect(b,I,2,2);const F=Math.round(118+i()*20);r.fillStyle=`rgb(${F},${F},${F})`,r.fillRect(b,I,2,2)}const a={map:Le(new _e(n),!0),bumpMap:Le(new _e(o),!1)},l=Hs(1304,{mortar:"#6b665d",stones:[[166,160,149],[152,146,135],[180,173,161],[138,132,122]]},{rows:10,gap:3,ashlar:!0}),u=Se(e,e),d=Se(e,e),h=u.getContext("2d"),c=d.getContext("2d");h.fillStyle="#9c9890",h.fillRect(0,0,e,e),c.fillStyle="#808080",c.fillRect(0,0,e,e);for(let _=0;_<80;_++){const b=i()*e,I=i()*e,U=35+i()*90,F=h.createRadialGradient(b,I,4,b,I,U),V=i()>.5?"rgba(122,118,108,0.16)":i()>.4?"rgba(182,178,168,0.13)":"rgba(104,108,82,0.11)";F.addColorStop(0,V),F.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=F,h.fillRect(b-U,I-U,U*2,U*2)}for(let _=0;_<48;_++){const b=i()*e,I=2+i()*8,U=120+i()*340,F=i()*(e-U*.4),V=h.createLinearGradient(b,F,b,F+U);V.addColorStop(0,"rgba(72,68,62,0.14)"),V.addColorStop(.65,"rgba(72,68,62,0.06)"),V.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=V,h.fillRect(b,F,I,U)}for(let _=0;_<2800;_++){const b=i()*e,I=i()*e,U=.04+i()*.06;h.fillStyle=i()>.5?`rgba(220,216,206,${U})`:`rgba(60,58,52,${U})`,h.fillRect(b,I,2,2);const F=Math.round(110+i()*40);c.fillStyle=`rgb(${F},${F},${F})`,c.fillRect(b,I,2,2)}const f={map:Le(new _e(u),!0),bumpMap:Le(new _e(d),!1)},g=Se(e,e),x=Se(e,e),m=g.getContext("2d"),p=x.getContext("2d");m.fillStyle="#4f463d",m.fillRect(0,0,e,e),p.fillStyle="#3c3c3c",p.fillRect(0,0,e,e);const S=16,M=12,v=e/S,A=e/M;for(let _=0;_<M;_++)for(let b=0;b<S;b++){const I=b*v,U=_*A,F=i(),V=Math.round(114+F*34),B=Math.round(92+F*26),N=Math.round(78+F*22),z=m.createLinearGradient(I,U,I+v,U);z.addColorStop(0,`rgb(${V-24},${B-20},${N-16})`),z.addColorStop(.45,`rgb(${V+10},${B+8},${N+6})`),z.addColorStop(1,`rgb(${V-26},${B-22},${N-18})`),m.fillStyle=z,m.fillRect(I,U,v-1,A-2),i()>.82&&(m.fillStyle=`rgba(116, 118, 76, ${.14+i()*.16})`,m.fillRect(I+2,U+2,v*.55,A*.55)),m.fillStyle="rgba(20,16,14,0.42)",m.fillRect(I,U+A-3,v,3);const X=p.createLinearGradient(I,U,I+v,U);X.addColorStop(0,"#505050"),X.addColorStop(.5,"#d8d8d8"),X.addColorStop(1,"#484848"),p.fillStyle=X,p.fillRect(I,U,v,A-2)}const w={map:Le(new _e(g),!0),bumpMap:Le(new _e(x),!1)},E=Se(256,256),P=E.getContext("2d");P.fillStyle="#9a6f50",P.fillRect(0,0,256,256);for(let _=0;_<256;_+=8){const b=.92+i()*.14;P.fillStyle=`rgb(${Math.round(154*b)},${Math.round(111*b)},${Math.round(80*b)})`,P.fillRect(0,_,256,6),P.fillStyle="rgba(42, 26, 18, 0.52)",P.fillRect(0,_+6,256,2)}const y=Le(new _e(E),!0);return{c13Limestone:t,c13SidePlaster:a,c13AshlarStair:l,c13BarnPlaster:f,c13WarmRoof:w,c13RolledShutter:new At({map:y,roughness:.84,metalness:.02}),c13CutStone:new At({color:14341318,roughness:.86,metalness:.02}),c13DormerPlaster:new At({color:12745314,roughness:.88,metalness:.01}),c13WoodFrame:new At({color:10250306,roughness:.78,metalness:.02}),c13EntranceDoor:new At({color:9866880,roughness:.84,metalness:.03}),c13GreenShutter:new At({color:8823662,roughness:.84,metalness:.02}),c13BarnWood:new At({color:8217936,roughness:.9,metalness:.02}),c13PlinthGrey:new At({color:10920344,roughness:.9,metalness:.02}),c13MeterBox:new At({color:14210510,roughness:.75,metalness:.08})}}function Pg(i,t,e){const o=Math.max(256,Math.min(1024,Math.round(e/Math.max(t,1)*1024))),s=Se(1024,o),r=s.getContext("2d");r.fillStyle="#5c554c",r.fillRect(0,0,1024,o);const a=i.naturalWidth/Math.max(i.naturalHeight,1),l=1024/o;let u=0,d=0,h=i.naturalWidth,c=i.naturalHeight;a>l?(h=i.naturalHeight*l,u=(i.naturalWidth-h)*.5):(c=i.naturalWidth/l,d=(i.naturalHeight-c)*.5),r.drawImage(i,u,d,h,c,0,0,1024,o);const f=r.createLinearGradient(0,o*.82,0,o);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(1,"rgba(0,0,0,0.22)"),r.fillStyle=f,r.fillRect(0,o*.82,1024,o*.18);const g=new _e(s);return g.colorSpace=Ge,g.anisotropy=8,g.needsUpdate=!0,new At({map:g,roughness:.88,metalness:.02})}function Yn(i,t,e){const n=i.map.clone(),o=i.bumpMap.clone();return n.repeat.set(t,e),o.repeat.set(t,e),n.needsUpdate=!0,o.needsUpdate=!0,new At({map:n,bumpMap:o,bumpScale:.09,roughness:.86,metalness:.04})}function Dg(i){const t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return new Uint16Array(e.buffer)}function gl(i){const t=Dg(i.data),e=new Float32Array(t.length),{minY:n,scale:o,cols:s,rows:r,originY:a}=i;for(let c=0;c<t.length;c++)e[c]=n+t[c]*o-a;const{minX:l,maxX:u,minZ:d,maxZ:h}=i.bboxLocal;return{cols:s,rows:r,minX:l,maxX:u,minZ:d,maxZ:h,width:u-l,depth:h-d,minY:i.minY,maxY:i.maxY,originY:a,heights:e,sample(c,f){const g=(c-l)/(u-l)*(s-1),x=(f-d)/(h-d)*(r-1),m=Math.max(0,Math.min(s-1.0001,g)),p=Math.max(0,Math.min(r-1.0001,x)),S=Math.floor(m),M=Math.floor(p),v=Math.min(s-1,S+1),A=Math.min(r-1,M+1),w=m-S,E=p-M,P=e[M*s+S],y=e[M*s+v],_=e[A*s+S],b=e[A*s+v],I=P+(y-P)*w,U=_+(b-_)*w;return I+(U-I)*E}}}function xl(i,t){return new Promise((e,n)=>{i.load(t,o=>{o.colorSpace=Ge,o.anisotropy=8,e(o)},void 0,n)})}function _l(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}async function Ig(i,t){const[e,n]=await Promise.all([fetch("./data/elev_inner.json").then(w=>w.json()),fetch("./data/elev_outer.json").then(w=>w.json())]),o=gl(e),s=gl(n),r=new Pd,[a,l]=await Promise.all([xl(r,"./data/ortho_inner.jpg"),xl(r,"./data/ortho_outer.jpg")]),u=o.width*.5,d=o.depth*.5,h=Math.min(u,d)-35,c=Math.min(u,d);function f(w,E){const P=Math.max(Math.abs(w),Math.abs(E));if(P<=h)return o.sample(w,E);if(P>=c)return s.sample(w,E);const y=_l(h,c,P),_=o.sample(w,E),b=s.sample(w,E);return _+(b-_)*y}const g=new yn(o.width,o.depth,o.cols-1,o.rows-1);g.rotateX(-Math.PI/2);const x=g.attributes.position;for(let w=0;w<x.count;w++){const E=x.getX(w),P=x.getZ(w);x.setY(w,f(E,P))}g.computeVertexNormals();const m=new At({map:a,bumpMap:t.groundDetailBump,bumpScale:.08,roughness:.96,metalness:0}),p=new k(g,m);p.receiveShadow=!0,p.name="terrain_inner",i.add(p);const S=new yn(s.width,s.depth,s.cols-1,s.rows-1);S.rotateX(-Math.PI/2);const M=S.attributes.position;for(let w=0;w<M.count;w++){const E=M.getX(w),P=M.getZ(w);let y=s.sample(E,P);const _=Math.max(Math.abs(E),Math.abs(P));if(_<c+20){const b=(1-_l(h-20,c+20,_))*4;y-=b}M.setY(w,y)}S.computeVertexNormals();const v=new At({map:l,roughness:.98,metalness:0}),A=new k(S,v);return A.receiveShadow=!1,A.name="terrain_outer",i.add(A),{originY:e.originY,innerBounds:e.bboxLocal,outerBounds:n.bboxLocal,getElevation:f,innerMesh:p,outerMesh:A}}function T(i,t,e,n,o,s,r,a,l=!1,u=!0){const d=new k(new he(t,e,n),o);return d.position.set(s,r,a),d.castShadow=l,d.receiveShadow=u,i.add(d),d}function Je(i,t,e,n,o=3.5,s=!1){const[r,a]=i,[l,u]=t,d=Math.hypot(l-r,u-a),h=n-e,c=new Ne,f=new Float32Array([r,e,a,r,n,a,l,n,u,r,e,a,l,n,u,l,e,u]),g=s?1:d/o,x=s?1:h/o,m=s?new Float32Array([1,0,1,1,0,1,1,0,0,1,0,0]):new Float32Array([0,0,0,x,g,x,0,0,g,x,g,0]);return c.setAttribute("position",new Ae(f,3)),c.setAttribute("uv",new Ae(m,2)),c.computeVertexNormals(),c}function Fn(i,t,e){let n="Norte";return Math.abs(i)>Math.abs(t)?n=i>0?"Este":"Oeste":n=t<0?"Norte":"Sur",`Cara ${n} · ${e.toFixed(1).replace(".",",")} m`}function Wn(i,t,e){const n=e.exterior;i.push({buildingId:t,exterior:n,holes:e.holes||[],minX:Math.min(...n.map(o=>o[0])),maxX:Math.max(...n.map(o=>o[0])),minZ:Math.min(...n.map(o=>o[1])),maxZ:Math.max(...n.map(o=>o[1]))})}function un(i,t,e,n,o){const s=Math.hypot(t[0]-i[0],t[1]-i[1]),r=Math.atan2(e,n);return{fYaw:r,flen:s,placeOnFacade:(u,d,h=0)=>{const c=t[0]+(i[0]-t[0])*u+e*h,f=t[1]+(i[1]-t[1])*u+n*h,g=new fe;return g.position.set(c,d,f),g.rotation.y=r,g},groundAtS:u=>{const d=t[0]+(i[0]-t[0])*u,h=t[1]+(i[1]-t[1])*u;return o(d,h)}}}function vo(i,t,e,n,o,s,r,a,l=!1){const d=t.lenU*.5+.48,h=t.lenV*.5+.48,c=Math.min(3.5,Math.max(1.5,t.lenV*.5*n)),f=(it,St,bt)=>[t.cx+it*t.ux+St*t.vx,bt,t.cz+it*t.uz+St*t.vz],g=f(-d,0,e+c),x=f(+d,0,e+c),m=f(-d,-h,e-.14),p=f(+d,-h,e-.14),S=f(-d,+h,e-.14),M=f(+d,+h,e-.14),v=Math.hypot(h,c+.14),A=d*2/3.2,w=v/2.5,E=new Ne,P=new Float32Array([...m,...p,...x,...m,...x,...g,...M,...S,...g,...M,...g,...x]),y=new Float32Array([0,0,A,0,A,w,0,0,A,w,0,w,0,0,A,0,A,w,0,0,A,w,0,w]);E.setAttribute("position",new Ae(P,3)),E.setAttribute("uv",new Ae(y,2)),E.computeVertexNormals();const _=o.clone();_.side=Ye;const b=new k(E,_);b.castShadow=!0,b.receiveShadow=!0,i.add(b);const I=new oe(.12,.12,d*2+.1,6);I.rotateZ(Math.PI/2);const U=new k(I,r.darkTimber);U.position.set(t.cx,e+c+.05,t.cz),U.rotation.y=Math.atan2(-t.uz,t.ux),i.add(U);const F=t.lenU*.5-.03,V=t.lenV*.5,B=f(-F,-V,e),N=f(-F,+V,e),z=f(-F,0,e+c),X=f(+F,+V,e),$=f(+F,-V,e),H=f(+F,0,e+c),Y=new Ne,dt=new Float32Array([...N,...B,...z,...$,...X,...H]),W=new Float32Array([0,0,V*2/3.5,0,V/3.5,c/3.5,0,0,V*2/3.5,0,V/3.5,c/3.5]);Y.setAttribute("position",new Ae(dt,3)),Y.setAttribute("uv",new Ae(W,2)),Y.computeVertexNormals();const rt=s.clone();rt.side=Ye;const tt=new k(Y,rt);if(tt.castShadow=!0,tt.receiveShadow=!0,i.add(tt),l){const it=f(0,a*(h-.02),e-.16),St=new k(new oe(.06,.06,d*2,8),r.iron);St.rotation.z=Math.PI/2,St.position.set(it[0],it[1],it[2]),St.rotation.y=Math.atan2(-t.uz,t.ux),i.add(St);const bt=f(t.lenU*.34,a*.85,e+c*.72),xt=new fe;xt.position.set(bt[0],bt[1],bt[2]);const Lt=new k(new oe(.38,.44,2,10),r.c01CreamPlaster);Lt.position.y=.85,Lt.castShadow=!0,xt.add(Lt);const ct=new k(new sn(.56,.65,10),_);ct.position.y=2.05,ct.castShadow=!0,xt.add(ct);const q=new k(new on(.09,7,7),r.lintelStone);q.position.y=2.4,xt.add(q),i.add(xt)}}function $o(i,t,e,n,o=3.2){const s=new $e;t.forEach(([d,h],c)=>{c===0?s.moveTo(d,-h):s.lineTo(d,-h)}),s.closePath();const r=new pn(s,{depth:.32,bevelEnabled:!0,bevelThickness:.12,bevelSize:.24,bevelSegments:2});r.rotateX(-Math.PI/2);const a=r.attributes.position,l=r.attributes.uv;for(let d=0;d<a.count;d++)l.setXY(d,a.getX(d)/o,a.getZ(d)/o);l.needsUpdate=!0;const u=new k(r,n);u.position.y=e-.04,u.castShadow=!0,u.receiveShadow=!0,i.add(u)}function Lg(i,t){T(i,1.24,.16,.1,t.c01CreamPlaster,0,1.76*.5-.16*.5,.05,!0),T(i,1.24,.16,.12,t.c01CreamPlaster,0,-1.76*.5+.16*.5,.06,!0),T(i,.16,1.76-.16*2,.1,t.c01CreamPlaster,-1.24*.5+.16*.5,0,.05,!0),T(i,.16,1.76-.16*2,.1,t.c01CreamPlaster,1.24*.5-.16*.5,0,.05,!0),T(i,.2,.18,.13,t.c01CreamPlaster,0,1.76*.5-.04,.065);const s=1.24-.16*2,r=1.76-.16*2;T(i,s,r,.04,t.c01WarmWood,0,0,.025);const a=(s-.14)*.5,l=r-.24;T(i,a,l,.03,t.darkGlass,-a*.5-.025,-.02,.042),T(i,a,l,.03,t.darkGlass,a*.5+.025,-.02,.042),T(i,s-.04,.06,.05,t.c01WarmWood,0,.26,.05),T(i,.055,r-.06,.05,t.c01WarmWood,0,0,.05),T(i,s,.14,.06,t.c01WarmWood,0,r*.5-.07,.045);const u=-r*.5+.44;T(i,s+.08,.04,.04,t.iron,0,u,.11),T(i,s+.08,.03,.03,t.iron,0,-r*.5+.04,.11);for(let d=-2;d<=2;d++)T(i,.024,.42,.024,t.iron,d*.18,-r*.5+.24,.11)}function Ug(i,t){T(i,1.24,.16,.1,t.c01CreamPlaster,0,1.88*.5-.16*.5,.05,!0),T(i,1.24,.16,.12,t.c01CreamPlaster,0,-1.88*.5+.16*.5,.06,!0),T(i,.16,1.88-.16*2,.1,t.c01CreamPlaster,-1.24*.5+.16*.5,0,.05,!0),T(i,.16,1.88-.16*2,.1,t.c01CreamPlaster,1.24*.5-.16*.5,0,.05,!0),T(i,.2,.18,.13,t.c01CreamPlaster,0,1.88*.5-.04,.065);const s=1.24-.16*2,r=1.88-.16*2;T(i,s,r*.52,.035,t.c01CreamPlaster,0,-r*.24,.025);const a=r*.44,l=r*.28;T(i,s,a,.045,t.c01WarmWood,0,l,.03),T(i,s-.16,a-.18,.035,t.darkGlass,0,l,.046),T(i,s+.04,.08,.09,t.c01WarmWood,0,l-a*.5,.055)}function Fg(i,t){T(i,1.98,.18,.1,t.c01CreamPlaster,0,2.18*.5-.18*.5,.05,!0),T(i,.18,2.18-.18,.1,t.c01CreamPlaster,-1.98*.5+.18*.5,-.18*.5,.05,!0),T(i,.18,2.18-.18,.1,t.c01CreamPlaster,1.98*.5-.18*.5,-.18*.5,.05,!0);const r=1.98-.18*2,a=2.18-.18,l=.08;T(i,r,a,.04,t.c01CreamPlaster,0,-.18*.5,.02),T(i,l,a,.42,t.c01CreamPlaster,-r*.5+l*.5,-.18*.5,.42*.5,!0),T(i,l,a,.42,t.c01CreamPlaster,r*.5-l*.5,-.18*.5,.42*.5,!0),T(i,r,l,.42,t.c01CreamPlaster,0,2.18*.5-.18-l*.5,.42*.5,!0);const u=1.12,d=a-.12;T(i,u,d,.05,t.c01WarmWood,0,-.18*.5-.04,.05);const h=(u-.16)*.5,c=d*.56;T(i,h,c,.04,t.darkGlass,-h*.5-.025,.16,.068),T(i,h,c,.04,t.darkGlass,h*.5+.025,.16,.068),T(i,u-.04,.06,.06,t.c01WarmWood,0,.16,.072),T(i,.055,d,.06,t.c01WarmWood,0,-.18*.5-.04,.072);const f=1.98+.16,g=.68;T(i,f,.14,g,t.lintelStone,0,-2.18*.5-.05,g*.5,!0);const x=.94,m=-2.18*.5+.02,p=g-.07;T(i,f-.06,.045,.045,t.iron,0,m+x,p),T(i,f-.06,.04,.04,t.iron,0,m+.12,p),T(i,f-.06,.04,.04,t.iron,0,m+x-.14,p);const S=11;for(let M=0;M<S;M++){const v=M/(S-1),A=(v-.5)*(f-.16),w=Math.sin(v*Math.PI)*.06,E=new k(new he(.026,x,.026),t.iron);E.position.set(A,m+x*.5,p+w),i.add(E)}for(const M of[-1.03,f*.5-.04])T(i,.04,.045,g-.06,t.iron,M,m+x,g*.5),T(i,.035,.035,g-.06,t.iron,M,m+.12,g*.5),T(i,.026,x,.026,t.iron,M,m+x*.5,g*.5)}function Ng(i,t,e,n,o,s,r){const[a,l]=t,[u,d]=e,h=u-a,c=d-l,f=Math.hypot(h,c);if(f<3.6||s<1)return;const g=c/f,x=-h/f,m=Math.atan2(g,x),p=Math.max(1,Math.min(3,Math.floor((f-1.6)/3.8)));for(let S=1;S<Math.min(s,3);S++){const M=n+S*2.95+.7;if(!(M+1>o))for(let v=0;v<p;v++){const A=(v+1)/(p+1),w=new fe;w.position.set(a+h*A+g*.03,M,l+c*A+x*.03),w.rotation.y=m,T(w,1.05,1.38,.08,r.c01CreamPlaster,0,0,.03),T(w,.78,1.08,.05,r.c01WarmWood,0,0,.06),T(w,.62,.9,.04,r.darkGlass,0,0,.075),i.add(w)}}}function Og(i,t,e,n,o,s){const r=new Map;let a=null,l=null,u=-1/0;const d=t.parts.find(lt=>lt.id.endsWith("_part2"))||t.parts[0],h=t.parts.find(lt=>lt.id.endsWith("_part4"));let c=-1,f=-1;for(let lt=0;lt<d.exterior.length;lt++){const vt=d.exterior[lt],Pt=d.exterior[(lt+1)%d.exterior.length],Qt=Pt[0]-vt[0],Kt=Pt[1]-vt[1],Vt=Math.hypot(Qt,Kt);-Qt/(Vt||1)<-.7&&Vt>f&&(f=Vt,c=lt)}const g=d.exterior[c],x=d.exterior[(c+1)%d.exterior.length],m=x[0]-g[0],p=x[1]-g[1],S=Math.hypot(m,p),M=p/S,v=-m/S,A=e(x[0],x[1]),w=e(g[0],g[1]),E=Math.max(A,w)+9.45,P=new At({map:n.c01Stucco.map,bumpMap:n.c01Stucco.bumpMap,bumpScale:.14,roughness:.94,metalness:.01}),y=Yn(n.roofs[1],1,1);for(const lt of t.parts){const vt=lt.exterior;if(!vt||vt.length<3)continue;const Pt=vt.map(([ye,ae])=>e(ye,ae)),Qt=Math.min(...Pt),Kt=Math.max(...Pt),Vt=Qt-3.6;let re;lt===d||lt===h?re=E:lt.floors<=2?re=Math.min(E-.6,Kt+.35+lt.floors*2.8):re=Math.min(E-.15,Kt+.35+lt.floors*2.85),re>u&&(u=re),Wn(s,t.id,lt);for(let ye=0;ye<vt.length;ye++){const ae=vt[ye],ce=vt[(ye+1)%vt.length],te=Math.hypot(ce[0]-ae[0],ce[1]-ae[1]);if(te<.05)continue;const se=lt===d&&ye===c,ve=`${lt.id}_e${ye}`,Ee=(ce[1]-ae[1])/te,Bt=-(ce[0]-ae[0])/te,ge=(ae[0]+ce[0])*.5,It=(ae[1]+ce[1])*.5,qt=e(ge,It),ue=Je(ae,ce,Vt,re,3.2,!1),yt=new k(ue,P);yt.castShadow=!0,yt.receiveShadow=!0,yt.userData={buildingId:t.id,wallKey:ve,isMainFacade:se},i.add(yt),o.push(yt);const Wt=Je(ae,ce,qt-.15,re,3.2,!0),Yt=new k(Wt,new At({visible:!1}));Yt.position.set(Ee*.04,0,Bt*.04),Yt.visible=!1,Yt.userData={buildingId:t.id,wallKey:ve,isPhotoOverlay:!0},i.add(Yt);const le=new fe;if(le.userData={buildingId:t.id,wallKey:ve,isFacadeDetail:!0,isMainDetail:se},!se&&te>=3.6&&!(lt===d&&ye===1||lt===h&&ye===2)){const R=(e(ae[0],ae[1])+e(ce[0],ce[1]))*.5;Ng(le,ae,ce,R,re,Math.min(lt.floors,3),n)}i.add(le);const Me={wallKey:ve,label:se?`Fachada principal (Norte) · ${te.toFixed(1).replace(".",",")} m`:Fn(Ee,Bt,te),mesh:yt,overlayMesh:Yt,decGroup:le,width:te,height:re-(qt-.15),midX:ge,midZ:It,midGroundY:qt,nx:Ee,nz:Bt,hasPhoto:!1,photoDataUrl:null};r.set(ve,Me),se&&(a=Me)}}const _=a.decGroup,{placeOnFacade:b,groundAtS:I}=un(g,x,M,v,e),U=(E+Math.min(A,w)-1.2)*.5,F=E-(Math.min(A,w)-1.2),V=b(.013,U,.04);T(V,.44,F,.1,n.c01CreamPlaster,0,0,0,!0),_.add(V);const B=b(.987,U,.04);T(B,.44,F,.1,n.c01CreamPlaster,0,0,0,!0),_.add(B);const N=b(.026,U,.11),z=new k(new oe(.042,.042,F,8),n.lintelStone);N.add(z),_.add(N);const X=b(.5,E-.24,.05);T(X,S+.06,.48,.12,n.c01CreamPlaster,0,0,0),_.add(X);const $=b(.5,E-.56,.055),H=new k(new yn(S-.1,.26),n.c01DentilMat);$.add(H),_.add($);const Y=b(.5,E-3.3,.055);T(Y,S-.2,.22,.06,n.c01FriezeMat,0,0,0),_.add(Y);const dt=I(.11),W=b(.11,dt+.72,.045),rt=new k(new yn(2.35,1.45),n.c01WeatheredPatchMat);W.add(rt),_.add(W);const tt=E-4.72,it=E-1.92,St=[{s:.095,kind:"std"},{s:.245,kind:"balcony"},{s:.42,kind:"std"},{s:.525,kind:"half"},{s:.7,kind:"std"},{s:.855,kind:"balcony"}];for(const lt of St)for(const vt of[tt,it]){const Pt=b(lt.s,vt,.02);lt.kind==="std"?Lg(Pt,n):lt.kind==="half"?Ug(Pt,n):Fg(Pt,n),_.add(Pt)}const bt=b(.34,E-4.45,.04);T(bt,.05,.28,.05,n.iron,0,-.05,.04),T(bt,.045,.045,.42,n.iron,0,.04,.23);const xt=new k(new sn(.16,.14,4),n.iron);xt.rotation.y=Math.PI/4,xt.position.set(0,-.02,.42),bt.add(xt);const Lt=new At({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),ct=new k(new he(.16,.22,.16),Lt);ct.position.set(0,-.18,.42),bt.add(ct);const q=new Si(16758880,0,18,1.7);q.position.set(0,-.22,.55),bt.add(q),_.add(bt),l={glassMat:Lt,light:q};const D=I(.23),ht=b(.23,D+1.48,.03);T(ht,.36,.44,.06,n.belfryDark,0,0,.01),_.add(ht);const et=I(.32),ft=b(.32,et+1.24,.06);T(ft,.24,.34,.14,n.iron,0,0,.06,!0),_.add(ft);const _t=I(.425),Ht=1.38,Dt=2.22,L=b(.425,_t,.03);T(L,Ht+.46,Dt+.14,.2,n.lintelStone,0,(Dt+.14)*.5-.14,.04,!0);const C=(Ht+.46)*.5,j=new $e;j.moveTo(-C,0),j.quadraticCurveTo(0,.42,C,0),j.closePath();const pt=new k(new pn(j,{depth:.2,bevelEnabled:!1}),n.lintelStone);pt.position.set(0,Dt-.02,-.06),pt.castShadow=!0,L.add(pt),T(L,.18,.24,.23,n.lintelStone,0,Dt+.14,.045),T(L,Ht+.08,Dt-.04,.08,n.c01BlueTrim,0,(Dt-.04)*.5-.1,.13),T(L,Ht-.12,Dt-.12,.08,n.oakDoor,0,(Dt-.12)*.5-.1,.16),T(L,Ht+.55,.22,.48,n.lintelStone,0,.04,.22,!0),_.add(L);const gt=I(.505),mt=b(.505,gt+2.28,.05);T(mt,.44,.3,.04,n.c01PlaqueMat,0,0,.01),_.add(mt);const kt=I(.555),Ut=b(.555,kt,.26);T(Ut,2.05,.54,.42,n.lintelStone,0,.2,0,!0),T(Ut,2.18,.11,.52,n.c01CreamPlaster,0,.5,.04,!0),_.add(Ut);const Ot=I(.725),jt=3.25,wt=2.38,Gt=b(.725,Ot,.04);T(Gt,jt+.18,wt+.12,.14,n.lintelStone,0,wt*.5-.12,.01),T(Gt,jt,wt,.08,n.c01GarageGateMat,0,wt*.5-.14,.06,!0),_.add(Gt);const Jt=(g[0]-x[0])/S,ne=(g[1]-x[1])/S,zt=-M,st=-v,Rt=[...d.exterior,...h?h.exterior:[]];let Mt=1/0,O=-1/0,at=1/0,J=-1/0;for(const[lt,vt]of Rt){const Pt=lt*Jt+vt*ne,Qt=lt*zt+vt*st;Pt<Mt&&(Mt=Pt),Pt>O&&(O=Pt),Qt<at&&(at=Qt),Qt>J&&(J=Qt)}const nt={cx:(Mt+O)*.5*Jt+(at+J)*.5*zt,cz:(Mt+O)*.5*ne+(at+J)*.5*st,ux:Jt,uz:ne,vx:zt,vz:st,lenU:O-Mt,lenV:J-at};vo(i,nt,E,.42,y,P,n,-1,!0);for(const lt of t.parts){if(lt===d||lt===h)continue;const vt=lt.exterior.map(([Kt,Vt])=>e(Kt,Vt)),Pt=Math.max(...vt),Qt=lt.floors<=2?Math.min(E-.6,Pt+.35+lt.floors*2.8):Math.min(E-.15,Pt+.35+lt.floors*2.85);$o(i,lt.exterior,Qt,y,3.2)}return{walls:r,mainFacade:a,buildingMaxY:u,lanternRef:l,customStyleLabel:"Arquitectura real modelada en 3D (revoco teja y balcones)"}}function Ur(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function zg(i,t,e,n,o,s,r){const[a,l]=t,[u,d]=e,h=u-a,c=d-l,f=Math.hypot(h,c);if(f<4.5)return;const g=c/f,x=-h/f,m=Math.atan2(g,x),p=f>12?4:Math.max(1,Math.floor((f-1.5)/4.2));for(let S=1;S<Math.min(s,2);S++){const M=n+S*3.05+.55;if(!(M+.9>o))for(let v=0;v<p;v++){const A=(v+1)/(p+1),w=new fe;w.position.set(a+h*A+g*.03,M,l+c*A+x*.03),w.rotation.y=m,T(w,1,1.38,.08,r.lintelStone,0,0,.03),T(w,.76,1.12,.05,r.c02DarkWood,0,0,.055),T(w,.6,.94,.04,r.darkGlass,0,0,.072),i.add(w)}}}function vl(i,t,e,n,o,s,r,a,l){const u=t*.5,d=new $e;d.moveTo(-u,0),d.quadraticCurveTo(0,e*2,u,0),d.lineTo(u,n),d.lineTo(-u,n),d.closePath();const h=new pn(d,{depth:o,bevelEnabled:!1,curveSegments:16}),c=new k(h,s);return c.position.set(r,a,l-o*.5),c.castShadow=!0,c.receiveShadow=!0,i.add(c),c}function Bg(i,t,e,n,o,s,r,a,l){const u=-t.lenV*.5+1.05,d=-.5,h=d-u,c=(u+d)*.5,f=1.48,g=n+.05,x=n+1.72,m=n+Math.min(o-.52,2.48),p=x-g,S=new fe;S.position.set(t.cx+e*t.ux+c*t.vx,0,t.cz+e*t.uz+c*t.vz),S.rotation.y=l;const M=h*.5;T(S,f,p,h,r,0,g+p*.5,0,!0,!0);const v=.96,A=.92,w=n+1.12;T(S,v+.14,A+.14,.08,a.c02DarkWood,0,w,M+.03),T(S,v,A,.06,a.darkGlass,0,w,M+.06),T(S,v,.18,.07,a.c02DarkWood,0,w+A*.5-.09,M+.072);const E=new $e;E.moveTo(-f*.5-.02,x-.03),E.lineTo(f*.5+.02,x-.03),E.lineTo(0,m),E.closePath();const P=r.clone();P.side=Ye;const y=new k(new Nn(E),P);y.position.z=M+.04,y.castShadow=!0,S.add(y);const _=f*.5+.28,b=M+.34,I=-h*.5-.12,U=x-.08,F=new Ne,V=new Float32Array([-_,U,I,-_,U,b,0,m+.06,b,-_,U,I,0,m+.06,b,0,m+.06,I,_,U,b,_,U,I,0,m+.06,I,_,U,b,0,m+.06,I,0,m+.06,b]),B=new Float32Array([0,0,1,0,1,.55,0,0,1,.55,0,.55,0,0,1,0,1,.55,0,0,1,.55,0,.55]);F.setAttribute("position",new Ae(V,3)),F.setAttribute("uv",new Ae(B,2)),F.computeVertexNormals();const N=s.clone();N.side=Ye;const z=new k(F,N);z.castShadow=!0,z.receiveShadow=!0,S.add(z);const X=new k(new oe(.06,.06,b-I+.08,6),a.iron);X.rotation.x=Math.PI/2,X.position.set(0,m+.09,(b+I)*.5),S.add(X),i.add(S)}function Gg(i,t,e,n,o,s,r,a){const u=t.lenU*.5+.55,d=t.lenV*.5+.55,h=(Y,dt,W)=>[t.cx+Y*t.ux+dt*t.vx,W,t.cz+Y*t.uz+dt*t.vz],c=h(-u,0,e+n),f=h(+u,0,e+n),g=h(-u,-d,e-.14),x=h(+u,-d,e-.14),m=h(-u,+d,e-.14),p=h(+u,+d,e-.14),S=Math.hypot(d,n+.14),M=u*2/3,v=S/2.4,A=new Ne,w=new Float32Array([...g,...x,...f,...g,...f,...c,...p,...m,...c,...p,...c,...f]),E=new Float32Array([0,0,M,0,M,v,0,0,M,v,0,v,0,0,M,0,M,v,0,0,M,v,0,v]);A.setAttribute("position",new Ae(w,3)),A.setAttribute("uv",new Ae(E,2)),A.computeVertexNormals();const P=o.clone();P.side=Ye;const y=new k(A,P);y.castShadow=!0,y.receiveShadow=!0,i.add(y);const _=new oe(.11,.11,u*2+.12,6);_.rotateZ(Math.PI/2);const b=new k(_,a.c02DarkWood);b.position.set(t.cx,e+n+.05,t.cz),b.rotation.y=Math.atan2(-t.uz,t.ux),i.add(b);const I=t.lenU*.5-.02,U=t.lenV*.5,F=new Ne;F.setAttribute("position",new Ae(new Float32Array([...h(-I,+U,e),...h(-I,-U,e),...h(-I,0,e+n)]),3)),F.setAttribute("uv",new Ae(new Float32Array([0,0,U*2/3.5,0,U/3.5,n/3.5]),2)),F.computeVertexNormals();const V=r.clone();V.side=Ye;const B=new k(F,V);B.castShadow=!0,B.receiveShadow=!0,i.add(B);const N=new Ne;N.setAttribute("position",new Ae(new Float32Array([...h(+I,-U,e),...h(+I,+U,e),...h(+I,0,e+n)]),3)),N.setAttribute("uv",new Ae(new Float32Array([0,0,U*2/3.5,0,U/3.5,n/3.5]),2)),N.computeVertexNormals();const z=s.clone();z.side=Ye;const X=new k(N,z);X.castShadow=!0,X.receiveShadow=!0,i.add(X);const $=h(0,-(d-.04),e-.16),H=new k(new oe(.055,.055,u*2,8),a.iron);H.rotation.z=Math.PI/2,H.rotation.y=Math.atan2(-t.uz,t.ux),H.position.set(...$),i.add(H)}function Hg(i,t,e){const n=new fe;T(n,.05,.28,.05,e.iron,0,-.04,.03),T(n,.04,.04,t,e.iron,0,.06,t*.5);const o=new k(new he(.03,.24,.03),e.iron);o.position.set(0,-.03,t*.36),o.rotation.x=.72,n.add(o);const s=t-.04,r=new k(new sn(.18,.15,4),e.iron);r.rotation.y=Math.PI/4,r.position.set(0,0,s),n.add(r);const a=new At({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),l=new k(new he(.17,.23,.17),a);l.position.set(0,-.16,s),n.add(l);const u=new Si(16758880,0,18,1.7);return u.position.set(0,-.2,s+.16),n.add(u),i.add(n),{glassMat:a,light:u}}function kg(i,t,e,n,o){const s=new fe;s.position.set(t,e,n);const r=new k(new oe(.14,.2,.65,8),o.iron);r.position.y=.32,r.castShadow=!0,s.add(r);const a=new k(new oe(.06,.08,3.05,8),o.iron);a.position.y=2.15,a.castShadow=!0,s.add(a);const l=new At({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),u=new k(new oe(.2,.14,.34,4),l);u.rotation.y=Math.PI/4,u.position.y=3.82,s.add(u);const d=new k(new sn(.26,.18,4),o.iron);d.rotation.y=Math.PI/4,d.position.y=4.08,s.add(d);const h=new Si(16758880,0,20,1.7);return h.position.set(0,3.72,0),s.add(h),i.add(s),{glassMat:l,light:h}}function Ml(i,t,e,n,o,s){const r=new fe;r.position.set(t,e,n),r.rotation.y=o,T(r,.42,.035,.4,s,0,.44,0),T(r,.42,.38,.035,s,0,.65,-.18);for(const a of[-.18,.18])for(const l of[-.17,.17])T(r,.03,.44,.03,s,a,.22,l);i.add(r)}function Vg(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let u=-1/0;const d=t.parts.find(st=>st.id.endsWith("_part1")),h=t.parts.find(st=>st.id.endsWith("_part2")),c=t.parts.find(st=>st.id.endsWith("_part3")),f=t.parts.find(st=>st.id.endsWith("_part4")),g=t.parts.find(st=>st.id.endsWith("_part5")),x=t.parts.find(st=>st.id.endsWith("_part6"))||t.parts[0],m=t.parts.find(st=>st.id.endsWith("_part7")),p=new At({map:n.c02Stone.map,bumpMap:n.c02Stone.bumpMap,bumpScale:.12,roughness:.92,metalness:.02}),S=new At({map:n.c02SlatePlaster.map,bumpMap:n.c02SlatePlaster.bumpMap,bumpScale:.06,roughness:.88,metalness:.02}),M=new At({map:n.c02EastOchre.map,bumpMap:n.c02EastOchre.bumpMap,bumpScale:.05,roughness:.88,metalness:.01}),v=Yn(n.c02TileRoof,1,1),A=Yn(n.roofs[0],1,1);let w=-1,E=-1;for(let st=0;st<x.exterior.length;st++){const Rt=x.exterior[st],Mt=x.exterior[(st+1)%x.exterior.length],O=Mt[0]-Rt[0],at=Mt[1]-Rt[1],J=Math.hypot(O,at);-O/(J||1)>.7&&J>E&&(E=J,w=st)}const P=x.exterior[w],y=x.exterior[(w+1)%x.exterior.length],_=(y[1]-P[1])/E,b=-(y[0]-P[0])/E,I=10.58,U=13.78,F=17.28,B=Math.min(...[g,x].filter(Boolean).flatMap(st=>st.exterior.map(([Rt,Mt])=>e(Rt,Mt))))-3.6;u=Math.max(u,F);for(const st of[g,x,m].filter(Boolean))Wn(s,t.id,st);for(const st of[x,g].filter(Boolean)){const Rt=st.exterior;for(let Mt=0;Mt<Rt.length;Mt++){const O=Rt[Mt],at=Rt[(Mt+1)%Rt.length],J=Math.hypot(at[0]-O[0],at[1]-O[1]);if(J<.05)continue;const nt=st===x&&Mt===w,lt=st===x&&(Mt===3||Mt===4)||st===g&&Mt===3,vt=st===x&&Mt===2||st===g&&Mt===0,Pt=`${st.id}_e${Mt}`,Qt=(at[1]-O[1])/J,Kt=-(at[0]-O[0])/J,Vt=(O[0]+at[0])*.5,re=(O[1]+at[1])*.5,ye=e(Vt,re);let ae;if(nt){const Ee=Je(O,at,B,U,3.4,!1);ae=new k(Ee,p),ae.castShadow=!0,ae.receiveShadow=!0,ae.userData={buildingId:t.id,wallKey:Pt,isMainFacade:!0},i.add(ae),o.push(ae);const Bt=Je(O,at,U,F,3.4,!1),ge=new k(Bt,n.c02GalleryCream);ge.castShadow=!0,ge.receiveShadow=!0,ge.userData={buildingId:t.id,wallKey:Pt,isMainFacade:!0},i.add(ge),o.push(ge)}else{const Ee=lt?M:p,Bt=Je(O,at,B,F,3.5,!1);ae=new k(Bt,Ee),ae.castShadow=!0,ae.receiveShadow=!0,ae.userData={buildingId:t.id,wallKey:Pt,isMainFacade:!1},i.add(ae),o.push(ae)}const ce=Je(O,at,ye-.15,F,3.5,!0),te=new k(ce,new At({visible:!1}));te.position.set(Qt*.04,0,Kt*.04),te.visible=!1,te.userData={buildingId:t.id,wallKey:Pt,isPhotoOverlay:!0},i.add(te);const se=new fe;if(se.userData={buildingId:t.id,wallKey:Pt,isFacadeDetail:!0,isMainDetail:nt},!nt&&!lt&&!vt&&J>=4.5){const Ee=(e(O[0],O[1])+e(at[0],at[1]))*.5;zg(se,O,at,Ee,F,2,n)}i.add(se);const ve={wallKey:Pt,label:nt?`Fachada principal (Sur) · ${J.toFixed(1).replace(".",",")} m`:Fn(Qt,Kt,J),mesh:ae,overlayMesh:te,decGroup:se,width:J,height:F-(ye-.15),midX:Vt,midZ:re,midGroundY:ye,nx:Qt,nz:Kt,hasPhoto:!1,photoDataUrl:null};r.set(Pt,ve),nt&&(a=ve)}}const N=a.decGroup,{fYaw:z,placeOnFacade:X}=un(P,y,_,b,e),$=[.205,.4,.6,.795],H=[.115,.302,.5,.698,.885],Y=1.18,dt=X(.5,I-.75,.68);T(dt,E+.12,1.5,1.48,n.lintelStone,0,0,0,!1,!0),N.add(dt);const W=X(.5,U,.68);T(W,E+.16,.24,1.48,p,0,0,0,!0,!0),N.add(W);const rt=X(.5,F-.12,.68);T(rt,E+.16,.14,1.46,n.c02GalleryCream,0,0,0),N.add(rt);const tt=X(.025,(I+U)*.5,Y*.5+.08);T(tt,.92,U-I+.1,Y+.18,p,0,0,0,!0,!0),N.add(tt);const it=X(.025,(U+F)*.5,Y*.5+.08);T(it,.88,F-U,.42,S,0,0,Y*.5-.08,!0,!0),N.add(it);const St=X(.972,(I+F-1.35)*.5,Y*.5+.1);T(St,1.08,F-1.35-I,Y+.2,p,0,0,0,!0,!0),T(St,1.08,1.35,.34,S,0,(F-I-1.35)*.5,Y*.5-.04,!0);const bt=new k(new oe(.045,.045,F-I,8),n.iron);bt.position.set(.42,.68,Y*.5+.14),St.add(bt),N.add(St);for(let st=0;st<$.length;st++){const Rt=$[st],Mt=X(Rt,I,Y);T(Mt,.52,.18,.52,n.lintelStone,0,.09,0,!0);const O=new k(new oe(.2,.22,2.02,12),p);O.position.y=1.19,O.castShadow=!0,O.receiveShadow=!0,Mt.add(O),T(Mt,.5,.16,.5,n.lintelStone,0,2.28,0,!0),(st===1||st===2)&&T(Mt,.26,.28,.06,n.c02GalleryCream,0,2.95,.19),N.add(Mt);const at=X(Rt,U+.12,Y),J=new k(new oe(.085,.095,1.98,10),n.c02DarkWood);J.position.y=.99,J.castShadow=!0,at.add(J),T(at,.34,.14,.22,n.c02DarkWood,0,1.98,0,!0),N.add(at)}const xt=[.045,...$,.955];for(let st=0;st<5;st++){const Rt=xt[st],Mt=xt[st+1],O=(Rt+Mt)*.5,at=(Mt-Rt)*E+.08,J=X(O,I+2.34,Y);vl(J,at,.22,.86,.34,p,0,0,0),N.add(J);const nt=X(O,U+2.02,Y);vl(nt,at+.02,.28,1.48,.28,S,0,0,0),T(nt,1.12,.24,.05,n.c02SpandrelPlaque,0,1.06,.155),N.add(nt);const lt=X(O,U+.12,Y+.02),vt=at-.16,Pt=.96;T(lt,vt,.038,.038,n.iron,0,Pt,0),T(lt,vt,.03,.03,n.iron,0,.1,0);const Qt=Math.max(9,Math.round(vt*4.5));for(let Kt=0;Kt<Qt;Kt++){const Vt=(Kt/(Qt-1)-.5)*(vt-.08);if(T(lt,.02,Pt,.02,n.iron,Vt,Pt*.5,0),Kt%2===1&&Kt<Qt-1){const re=new k(new vi(.065,.011,6,10),n.iron);re.position.set(Vt,.24,0),lt.add(re)}}if(st<4)for(const Kt of[-vt*.24,vt*.24]){T(lt,.58,.16,.18,n.c15PotClay,Kt,Pt-.06,.08);for(let Vt=-2;Vt<=2;Vt++){const re=new k(new gi(.085,0),n.c02IvyClusterMat);if(re.position.set(Kt+Vt*.1,Pt+.06,.09),lt.add(re),Math.abs(Vt)<=1){const ye=new k(new gi(.048,0),n.c02GeraniumRedMat);ye.position.set(Kt+Vt*.13,Pt+.12,.12),lt.add(ye)}}}st>=3&&Ml(lt,.25,0,-.45,-.35,n.c02GalleryCream),N.add(lt)}for(let st=0;st<H.length;st++){const Rt=H[st],Mt=X(Rt,U+1.28,.02);T(Mt,1.38,2.28,.06,n.c02DarkWood,0,0,.03),T(Mt,.56,1.68,.04,n.darkGlass,-.32,.14,.055),T(Mt,.56,1.68,.04,n.darkGlass,.32,.14,.055),T(Mt,1.32,.04,.05,n.c02DarkWood,0,.2,.072),T(Mt,.05,2.2,.055,n.c02DarkWood,0,0,.072),N.add(Mt);const O=X(Rt,I,.02);if(st===2){const at=new $e;at.moveTo(-.68,0),at.lineTo(-.68,1.65),at.absarc(0,1.65,.68,Math.PI,0,!0),at.lineTo(.68,0),at.closePath();const J=new k(new pn(at,{depth:.08,bevelEnabled:!1,curveSegments:14}),n.c02DarkWood);J.position.z=.01,O.add(J),T(O,1,.45,.03,n.c02GalleryCream,0,1.85,.095)}else if(st===0)T(O,1.08,1.98,.06,n.belfryDark,0,1.02,.03);else{T(O,1.02,1.56,.08,n.c02DarkWood,0,1.48,.035),T(O,.84,1.38,.04,n.darkGlass,0,1.48,.065);for(let at=-2;at<=2;at++)T(O,.02,1.42,.02,n.iron,at*.17,1.48,.1);Ml(O,.72,0,.46,.25,n.iron)}N.add(O)}const Lt=X(.96,I,Y+.26),ct=new k(new oe(.62,.65,.36,12,1,!1,-Math.PI*.5,Math.PI),p);ct.position.y=.16,ct.castShadow=!0,Lt.add(ct);const q=Ur(20207),D=(st,Rt,Mt,O,at,J,nt=0)=>{const lt=new k(new yn(at,at*.92),J);lt.position.set(Rt,Mt,O),lt.rotation.set((q()-.5)*.35,(q()-.5)*.55,nt),lt.castShadow=!0,st.add(lt);const vt=new k(new yn(at*.85,at*.85),J);vt.position.set(Rt,Mt,O+.05),vt.rotation.set(.32+(q()-.5)*.35,.72+(q()-.5)*.5,nt+.6),st.add(vt)},ht=new k(new oe(.055,.09,3.35,7),n.c02VineWoodMat);ht.position.set(.12,1.78,.04),ht.rotation.z=.12,Lt.add(ht);const et=new k(new oe(.038,.055,4.8,6),n.c02VineWoodMat);et.position.set(-2.05,3.62,.06),et.rotation.z=Math.PI*.5-.06,Lt.add(et);for(let st=0;st<28;st++){const Rt=-.55-st*.21+(q()-.5)*.28,Mt=3.55+Math.sin(st*.7)*.36+(st<5?-st*.18:0),O=.08+(q()-.5)*.14;D(Lt,Rt,Mt,O,.78+q()*.42,n.c02IvyMat,q()*Math.PI)}for(let st=0;st<18;st++){const Rt=.55+st*.2,Mt=.2+(q()-.5)*.4;D(Lt,Mt,Rt,.1+(q()-.5)*.1,.65+q()*.38,n.c02IvyMat,q()*Math.PI)}const ft=X(.98,I+3.52,Y+.32);l.push(Hg(ft,.62,n)),N.add(ft),N.add(Lt);const _t=(P[0]-y[0])/E,Ht=(P[1]-y[1])/E,Dt=-_,L=-b,C=[g,x,m].filter(Boolean).flatMap(st=>st.exterior);let j=1/0,pt=-1/0,gt=1/0,mt=-1/0;for(const[st,Rt]of C){const Mt=st*_t+Rt*Ht,O=st*Dt+Rt*L;Mt<j&&(j=Mt),Mt>pt&&(pt=Mt),O<gt&&(gt=O),O>mt&&(mt=O)}const kt={cx:(j+pt)*.5*_t+(gt+mt)*.5*Dt,cz:(j+pt)*.5*Ht+(gt+mt)*.5*L,ux:_t,uz:Ht,vx:Dt,vz:L,lenU:pt-j,lenV:mt-gt},Ut=3.45;Gg(i,kt,F,Ut,v,M,p,n);for(const st of H)Bg(i,kt,(st-.5)*E,F,Ut,v,S,n,z);const jt=(r.get(`${x.id}_e4`)||a).decGroup,wt=[13.53,-24.11],Gt=[10.98,-13.51],Jt=Math.hypot(Gt[0]-wt[0],Gt[1]-wt[1]),ne=un(wt,Gt,(Gt[1]-wt[1])/Jt,-(Gt[0]-wt[0])/Jt,e);for(let st=0;st<14;st++){const Rt=ne.placeOnFacade(.025,I+.3+st*.48,.04);T(Rt,st%2===0?.5:.32,.42,.08,p,0,0,0,!0),jt.add(Rt)}for(const[st,Rt]of[[.28,!1],[.56,!0]]){const Mt=ne.placeOnFacade(st,I+1.55,.03);T(Mt,1.06,1.62,.09,p,0,0,.03),T(Mt,.82,1.38,.05,n.darkGlass,0,0,.06);for(let J=-2;J<=2;J++)T(Mt,.02,1.38,.02,n.iron,J*.16,0,.095);jt.add(Mt);const O=ne.placeOnFacade(st,U+1.48,.03);T(O,1.08,1.88,.09,p,0,0,.03),T(O,.84,1.64,.05,n.darkGlass,0,0,.06),T(O,1.06,.04,.04,n.iron,0,-.35,.1);for(let J=-2;J<=2;J++)T(O,.02,.5,.02,n.iron,J*.18,-.6,.1);jt.add(O);const at=ne.placeOnFacade(Rt?.52:.34,F+1.35,.03);if(!Rt)T(at,.72,1.02,.08,p,0,0,.03),T(at,.52,.84,.05,n.darkGlass,0,0,.055);else{T(at,1.08,1.72,.08,p,0,0,.03),T(at,.86,1.5,.05,n.c02DarkWood,0,0,.055),T(at,1.24,.12,.44,n.lintelStone,0,-.88,.2,!0),T(at,1.2,.035,.035,n.iron,0,-.02,.38);for(let J=-4;J<=4;J++)T(at,.02,.88,.02,n.iron,J*.13,-.45,.38)}jt.add(at)}for(let st=0;st<18;st++){const Rt=.02+st%6*.055,Mt=I+3.1+Math.floor(st/6)*.52+(q()-.5)*.26,O=ne.placeOnFacade(Rt,Mt,.12);D(O,0,0,0,.72+q()*.36,n.c02IvyMat,q()*Math.PI),jt.add(O)}const zt=ne.placeOnFacade(-.14,I+.65,1.55);zt.rotation.y+=Math.PI*.5,T(zt,3,.04,.04,n.iron,0,.5,0),T(zt,3,.035,.035,n.iron,0,-.45,0);for(let st=0;st<15;st++)T(zt,.022,1,.022,n.iron,(st/14-.5)*2.85,.02,0);for(let st=0;st<14;st++)D(zt,(st/13-.5)*2.75,.16+(q()-.5)*.28,(q()-.5)*.12,.72+q()*.3,n.c02IvyMat,q()*Math.PI);if(jt.add(zt),c){const st=c.exterior,Rt=Math.min(...st.map(([ae,ce])=>e(ae,ce))),Mt=12.6;Wn(s,t.id,c);for(let ae=0;ae<st.length;ae++){const ce=st[ae],te=st[(ae+1)%st.length],se=Math.hypot(te[0]-ce[0],te[1]-ce[1]);if(se<.05)continue;const ve=`${c.id}_e${ae}`,Ee=Je(ce,te,Rt-2.6,Mt,3,!1),Bt=new k(Ee,p);Bt.castShadow=!0,Bt.receiveShadow=!0,Bt.userData={buildingId:t.id,wallKey:ve,isMainFacade:!1},i.add(Bt),o.push(Bt);const ge=Je(ce,te,Rt,Mt,3,!0),It=new k(ge,new At({visible:!1}));It.visible=!1,It.userData={buildingId:t.id,wallKey:ve,isPhotoOverlay:!0},i.add(It);const qt=(te[1]-ce[1])/se,ue=-(te[0]-ce[0])/se;r.set(ve,{wallKey:ve,label:Fn(qt,ue,se),mesh:Bt,overlayMesh:It,decGroup:new fe,width:se,height:Mt-Rt,midX:(ce[0]+te[0])*.5,midZ:(ce[1]+te[1])*.5,midGroundY:e((ce[0]+te[0])*.5,(ce[1]+te[1])*.5),nx:qt,nz:ue,hasPhoto:!1,photoDataUrl:null})}const O=new $e;st.forEach(([ae,ce],te)=>{te===0?O.moveTo(ae,-ce):O.lineTo(ae,-ce)}),O.closePath();const at=new k(new Nn(O),n.c02IvyClusterMat);at.rotation.x=-Math.PI/2,at.position.y=Mt+.04,at.receiveShadow=!0,i.add(at);const J=Ur(33007);for(let ae=0;ae<54;ae++){const ce=ae<34?3:0,te=st[ce],se=st[(ce+1)%st.length],ve=J(),Ee=te[0]+(se[0]-te[0])*ve+(J()-.5)*.28,Bt=te[1]+(se[1]-te[1])*ve+(J()-.5)*.28,ge=Mt-.06+J()*.42;D(i,Ee,ge,Bt,.68+J()*.46,n.c02IvyMat,J()*Math.PI)}for(let ae=0;ae<16;ae++){const ce=1.65+(J()-.5)*1.3,te=-7.8+(J()-.5)*1.7,se=Mt+.35+J()*1.05;D(i,ce,se,te,.66+J()*.34,n.c02IvyMat,J()*Math.PI);const ve=new k(new Za(.08+J()*.04,1),n.c02TrumpetRedMat);ve.position.set(ce+.14,se+.08,te+.12),i.add(ve)}const nt=new fe;nt.position.set(2.35,Mt-.1,-6.2),nt.rotation.y=.36,T(nt,.08,1.85,.08,n.c02DarkWood,-.52,.5,0,!0),T(nt,.08,1.85,.08,n.c02DarkWood,.52,.5,0,!0),T(nt,1.32,.74,.06,n.c02WelcomeSign,0,1.25,.04,!0),i.add(nt);const lt=e(2.8,-3.5);l.push(kg(i,2.8,lt-.15,-3.5,n));const vt=[-3.62,-2.53],Pt=[-10,-3.6],Qt=Math.hypot(Pt[0]-vt[0],Pt[1]-vt[1]),Kt=new fe,Vt=(vt[0]+Pt[0])*.5,re=(vt[1]+Pt[1])*.5,ye=e(Vt,re);Kt.position.set(Vt,ye+.55,re),Kt.rotation.y=Math.atan2(1.0700000000000003,Pt[0]-vt[0]),T(Kt,Qt,.04,.04,n.iron,0,.45,0),T(Kt,Qt,.035,.035,n.iron,0,-.35,0);for(let ae=0;ae<24;ae++)T(Kt,.022,.96,.022,n.iron,(ae/23-.5)*Qt,.02,0);for(const ae of[-Qt*.5,0,Qt*.5])T(Kt,.09,1.25,.09,n.c02DarkWood,ae,-.05,0,!0);i.add(Kt)}if(f){const st=f.exterior,Rt=Math.min(...st.map(([te,se])=>e(te,se))),O=Math.max(...st.map(([te,se])=>e(te,se)))+4.25;u=Math.max(u,O),Wn(s,t.id,f);for(let te=0;te<st.length;te++){const se=st[te],ve=st[(te+1)%st.length],Ee=Math.hypot(ve[0]-se[0],ve[1]-se[1]);if(Ee<.05)continue;const Bt=`${f.id}_e${te}`,ge=Je(se,ve,Rt-3.6,O,3.3,!1),It=new k(ge,p);It.castShadow=!0,It.receiveShadow=!0,It.userData={buildingId:t.id,wallKey:Bt,isMainFacade:!1},i.add(It),o.push(It);const qt=Je(se,ve,Rt,O,3.3,!0),ue=new k(qt,new At({visible:!1}));ue.visible=!1,ue.userData={buildingId:t.id,wallKey:Bt,isPhotoOverlay:!0},i.add(ue);const yt=new fe;yt.userData={buildingId:t.id,wallKey:Bt,isFacadeDetail:!0,isMainDetail:!1},i.add(yt);const Wt=(ve[1]-se[1])/Ee,Yt=-(ve[0]-se[0])/Ee;r.set(Bt,{wallKey:Bt,label:Fn(Wt,Yt,Ee),mesh:It,overlayMesh:ue,decGroup:yt,width:Ee,height:O-Rt,midX:(se[0]+ve[0])*.5,midZ:(se[1]+ve[1])*.5,midGroundY:e((se[0]+ve[0])*.5,(se[1]+ve[1])*.5),nx:Wt,nz:Yt,hasPhoto:!1,photoDataUrl:null})}const at=st[5],J=st[0],nt=Math.hypot(J[0]-at[0],J[1]-at[1]),lt=(J[0]-at[0])/nt,vt=(J[1]-at[1])/nt,Pt=-vt,Qt=lt;let Kt=1/0,Vt=-1/0,re=1/0,ye=-1/0;for(const[te,se]of st){const ve=te*lt+se*vt,Ee=te*Pt+se*Qt;ve<Kt&&(Kt=ve),ve>Vt&&(Vt=ve),Ee<re&&(re=Ee),Ee>ye&&(ye=Ee)}const ae={cx:(Kt+Vt)*.5*lt+(re+ye)*.5*Pt,cz:(Kt+Vt)*.5*vt+(re+ye)*.5*Qt,ux:lt,uz:vt,vx:Pt,vz:Qt,lenU:Vt-Kt,lenV:ye-re};vo(i,ae,O,.56,A,p,n,-1,!1);const ce=r.get(`${f.id}_e5`);if(ce){const te=ce.decGroup,se=un(at,J,(J[1]-at[1])/nt,-(J[0]-at[0])/nt,e),ve=se.groundAtS(.14),Ee=se.placeOnFacade(.14,ve,.03);T(Ee,2.32,.24,.14,n.c02DarkWood,0,2.52,.04,!0),T(Ee,2.05,2.48,.07,n.c02BarnDoor,0,1.22,.03,!0),te.add(Ee);const Bt=se.groundAtS(.4),ge=O-(Bt-.15),It=nt*.5,qt=se.placeOnFacade(.4,Bt-.1+ge*.5,.065),ue=new k(new yn(It,ge+.15),n.c02IvyMat);ue.receiveShadow=!0,qt.add(ue),te.add(qt);const yt=Ur(44007);for(let Yt=0;Yt<28;Yt++){const le=.18+yt()*.44,Me=se.groundAtS(le),xe=.1+yt()*.85;if(le<.27&&xe<.52&&yt()>.35)continue;const R=Me+xe*(O-Me),K=se.placeOnFacade(le,R,.09+yt()*.11),Q=new k(new yn(.95+yt()*.45,.9+yt()*.45),n.c02IvyMat);Q.rotation.set((yt()-.5)*.24,(yt()-.5)*.38,yt()*Math.PI),Q.castShadow=!0,Q.receiveShadow=!0,K.add(Q),te.add(K)}const Wt=se.placeOnFacade(.84,O-1.15,.03);T(Wt,.78,.14,.12,n.lintelStone,0,.38,.04),T(Wt,.6,.66,.07,n.belfryDark,0,0,.03),te.add(Wt)}}for(const st of[d,h].filter(Boolean)){const Rt=st.exterior,Mt=Rt.map(([nt,lt])=>e(nt,lt)),O=Math.min(...Mt),J=Math.max(...Mt)+2.85;Wn(s,t.id,st);for(let nt=0;nt<Rt.length;nt++){const lt=Rt[nt],vt=Rt[(nt+1)%Rt.length],Pt=Math.hypot(vt[0]-lt[0],vt[1]-lt[1]);if(Pt<.05)continue;const Qt=`${st.id}_e${nt}`,Kt=Je(lt,vt,O-3,J,3.4,!1),Vt=new k(Kt,p);Vt.castShadow=!0,Vt.receiveShadow=!0,Vt.userData={buildingId:t.id,wallKey:Qt,isMainFacade:!1},i.add(Vt),o.push(Vt);const re=Je(lt,vt,O,J,3.4,!0),ye=new k(re,new At({visible:!1}));ye.visible=!1,ye.userData={buildingId:t.id,wallKey:Qt,isPhotoOverlay:!0},i.add(ye);const ae=(vt[1]-lt[1])/Pt,ce=-(vt[0]-lt[0])/Pt;r.set(Qt,{wallKey:Qt,label:Fn(ae,ce,Pt),mesh:Vt,overlayMesh:ye,decGroup:new fe,width:Pt,height:J-O,midX:(lt[0]+vt[0])*.5,midZ:(lt[1]+vt[1])*.5,midGroundY:e((lt[0]+vt[0])*.5,(lt[1]+vt[1])*.5),nx:ae,nz:ce,hasPhoto:!1,photoDataUrl:null})}$o(i,Rt,J,A,3.2)}return{walls:r,mainFacade:a,buildingMaxY:Math.max(u,F+3.6),lanternRefs:l,customFocus:{x:8.5,z:1.5,lookX:-2.5,lookZ:-14,pitch:.13},customStyleLabel:"Arquitectura real modelada en 3D (galería de 5 arcos, 5 buhardillas, fachada Este ocre y borda con hiedra)"}}function Wg(i,t,e,n,o,s,r){const[a,l]=t,[u,d]=e,h=u-a,c=d-l,f=Math.hypot(h,c);if(f<3.6||s<1)return;const g=c/f,x=-h/f,m=Math.atan2(g,x),p=Math.max(1,Math.min(3,Math.floor((f-1.6)/4.2)));for(let S=1;S<Math.min(s,3);S++){const M=n+S*2.95+.6;if(!(M+.95>o))for(let v=0;v<p;v++){const A=(v+1)/(p+1),w=new fe;w.position.set(a+h*A+g*.03,M,l+c*A+x*.03),w.rotation.y=m,T(w,1,1.38,.08,r.c12DoorStone,0,0,.03),T(w,.74,1.12,.05,r.c12DarkTimber,0,0,.06),T(w,.58,.92,.04,r.darkGlass,0,0,.078),i.add(w)}}}function Fr(i,t,e,n,o){const a=t*.5,l=e*.5,u=t-.14*2,d=e-.14*2;T(i,.14,e-.14,.09,o.c12WhiteTrim,-a+.14*.5,-.14*.5,.055,!0),T(i,.14,e-.14,.09,o.c12WhiteTrim,a-.14*.5,-.14*.5,.055,!0),T(i,t+.04,.14,.11,o.c12WhiteTrim,0,-l+.14*.5,.065,!0);const h=new $e;h.moveTo(-a,0),h.quadraticCurveTo(0,.11,a,0),h.lineTo(a,.14+.02),h.quadraticCurveTo(0,.11+.14+.02,-a,.14+.02),h.closePath();const c=new k(new pn(h,{depth:.09,bevelEnabled:!1,curveSegments:14}),o.c12WhiteTrim);c.position.set(0,l-.14,.01),c.castShadow=!0,i.add(c);const f=new $e;f.moveTo(-u*.5,-d*.5),f.lineTo(u*.5,-d*.5),f.lineTo(u*.5,d*.5),f.quadraticCurveTo(0,d*.5+.11,-u*.5,d*.5),f.closePath();const g=new k(new Nn(f,12),o.c12RevealBlueGrey);g.position.set(0,0,.032),i.add(g),T(i,.11,d,.065,o.c12RevealBlueGrey,-u*.5+.055,0,.058),T(i,.11,d,.065,o.c12RevealBlueGrey,u*.5-.055,0,.058),T(i,u,.09,.065,o.c12RevealBlueGrey,0,-d*.5+.045,.058);const x=u-.18,m=d-.14;T(i,x,m,.035,o.c12DarkTimber,0,-.02,.048);const p=(x-.11)*.5,S=m-.14;if(T(i,p,S,.028,o.darkGlass,-p*.5-.018,-.02,.06),T(i,p,S,.028,o.darkGlass,p*.5+.018,-.02,.06),T(i,.04,m-.04,.042,o.c12DarkTimber,0,-.02,.068),T(i,x-.04,.04,.04,o.c12DarkTimber,0,m*.22,.068),n){const M=Math.min(.56,m*.34),v=-d*.5+.04,A=.115;T(i,u-.02,.032,.032,o.iron,0,v+M,A),T(i,u-.02,.026,.026,o.iron,0,v+.04,A);const w=Math.max(5,Math.round(u*6.5));for(let E=0;E<w;E++){const y=(E/(w-1)-.5)*(u-.14);T(i,.02,M,.02,o.iron,y,v+M*.5,A)}}}function Xg(i,t,e,n){const r=t*.5,a=e*.5,l=t-.14*2,u=e-.14;T(i,.14,e-.14,.095,n.c12WhiteTrim,-r+.14*.5,-.14*.5,.055,!0),T(i,.14,e-.14,.095,n.c12WhiteTrim,r-.14*.5,-.14*.5,.055,!0);const d=new $e;d.moveTo(-r,0),d.quadraticCurveTo(0,.14,r,0),d.lineTo(r,.14+.03),d.quadraticCurveTo(0,.14+.14+.03,-r,.14+.03),d.closePath();const h=new k(new pn(d,{depth:.095,bevelEnabled:!1,curveSegments:16}),n.c12WhiteTrim);h.position.set(0,a-.14,.01),h.castShadow=!0,i.add(h);const c=new $e;c.moveTo(-l*.5,-a),c.lineTo(l*.5,-a),c.lineTo(l*.5,a-.14),c.quadraticCurveTo(0,a-.14+.14,-l*.5,a-.14),c.closePath();const f=new k(new Nn(c,14),n.c12RevealBlueGrey);f.position.set(0,0,.032),i.add(f),T(i,.14,u,.075,n.c12RevealBlueGrey,-l*.5+.07,-.14*.5,.06),T(i,.14,u,.075,n.c12RevealBlueGrey,l*.5-.07,-.14*.5,.06);const g=l-.24,x=u-.12;T(i,g,x,.04,n.c12DarkTimber,0,-.14*.5-.04,.048);const m=(g-.12)*.5;T(i,m,x*.62,.03,n.darkGlass,-m*.5-.018,.14,.062),T(i,m,x*.62,.03,n.darkGlass,m*.5+.018,.14,.062),T(i,.04,x,.045,n.c12DarkTimber,0,-.14*.5-.04,.07);const p=t+.14,S=.36;T(i,p,.11,S,n.c12DoorStone,0,-a-.04,S*.5+.02,!0);const M=1,v=-a+.02,A=S-.03;T(i,p-.04,.038,.038,n.iron,0,v+M,A),T(i,p-.04,.03,.03,n.iron,0,v+.09,A);const w=11;for(let E=0;E<w;E++){const P=(E/(w-1)-.5)*(p-.14);T(i,.022,M,.022,n.iron,P,v+M*.5,A)}for(const E of[-.77,p*.5-.03])T(i,.032,.038,S-.05,n.iron,E,v+M,S*.5+.01),T(i,.028,.028,S-.05,n.iron,E,v+.09,S*.5+.01)}function Yg(i,t){const u=.41999999999999993,d=1.14-.16,h=new $e;h.moveTo(-1.52,-1.14),h.lineTo(-1.52,u+.04),h.bezierCurveTo(-1.52,1.14+.06,-1.52*.45,1.14+.14,0,1.14+.14),h.bezierCurveTo(1.52*.45,1.14+.14,1.52,1.14+.06,1.52,u+.04),h.lineTo(1.52,-1.14),h.lineTo(1.36,-1.14),h.lineTo(1.36,u),h.bezierCurveTo(1.36,d-.02,1.36*.44,d+.12,0,d+.12),h.bezierCurveTo(-1.36*.44,d+.12,-1.36,d-.02,-1.36,u),h.lineTo(-1.36,-1.14),h.closePath();const c=new k(new pn(h,{depth:.1,bevelEnabled:!1,curveSegments:22}),t.c12WhiteTrim);c.position.set(0,0,.02),c.castShadow=!0,c.receiveShadow=!0,i.add(c);const f=new $e;f.moveTo(-1.36,-1.14),f.lineTo(1.36,-1.14),f.lineTo(1.36,u),f.bezierCurveTo(1.36,d-.02,1.36*.44,d+.12,0,d+.12),f.bezierCurveTo(-1.36*.44,d+.12,-1.36,d-.02,-1.36,u),f.closePath();const g=new Nn(f,22),x=g.attributes.position,m=g.attributes.uv,p=d+.12- -1.14;for(let b=0;b<x.count;b++){const I=(x.getX(b)+1.36)/2.72,U=(x.getY(b)+1.14)/p;m.setXY(b,I,U)}m.needsUpdate=!0;const S=new k(g,t.c12LoggiaVaultMat);S.position.set(0,0,.036),i.add(S),T(i,.09,u+1.14,.12,t.c12RevealBlueGrey,-1.36+.045,(-1.14+u)*.5,.068),T(i,.09,u+1.14,.12,t.c12RevealBlueGrey,1.36-.045,(-1.14+u)*.5,.068);const M=3.14,v=.62;T(i,M,.14,v,t.c12DoorStone,0,-1.14-.05,v*.5+.02,!0),T(i,M+.06,.06,v+.04,t.c12DoorStone,0,-1.14-.02,v*.5+.02,!0);const A=7;for(let b=0;b<A;b++){const U=-1.36+b/(A-1)*2.72;T(i,.16,.16,.46,t.c12DoorStone,U,-1.14-.18,.25,!0),T(i,.14,.16,.28,t.c12DoorStone,U,-1.14-.3,.16,!0)}const w=.96,E=-1.14+.02,P=v-.05;T(i,M-.06,.042,.042,t.iron,0,E+w,P),T(i,M-.06,.032,.032,t.iron,0,E+w-.15,P),T(i,M-.06,.032,.032,t.iron,0,E+.12,P);const y=17;for(let b=0;b<y;b++){const I=b/(y-1),U=(I-.5)*(M-.16),F=Math.sin(I*Math.PI)*.065;if(T(i,.024,w,.024,t.iron,U,E+w*.5,P+F),b%2===1&&b<y-1){const V=new k(new vi(.068,.012,6,12),t.iron);V.position.set(U,E+w-.075,P+F),i.add(V)}}const _=new k(new vi(.22,.016,6,16),t.iron);_.position.set(0,E+w*.52,P+.075),i.add(_);for(const b of[-1.53,M*.5-.04])T(i,.038,.042,v-.06,t.iron,b,E+w,v*.5+.01),T(i,.032,.032,v-.06,t.iron,b,E+.12,v*.5+.01),T(i,.024,w,.024,t.iron,b,E+w*.5,v*.5+.01)}function Sl(i,t,e,n,o,s,r,a,l){const u=-t.lenV*.5+.92,d=-.35,h=d-u,c=(u+d)*.5,f=1.56,g=n+.05,x=n+1.88,m=n+Math.min(o-.55,2.78),p=x-g,S=new fe;S.position.set(t.cx+e*t.ux+c*t.vx,0,t.cz+e*t.uz+c*t.vz),S.rotation.y=l;const M=h*.5;T(S,f,p,h,s,0,g+p*.5,0,!0,!0);const v=1.24,A=1.06,w=n+1.28;T(S,v+.16,A+.16,.1,a.c12DarkTimber,0,w,M+.04,!0),T(S,v,A,.06,a.darkGlass,0,w,M+.08),T(S,.05,A,.075,a.c12DarkTimber,0,w,M+.095),T(S,v+.22,.1,.14,a.c12DarkTimber,0,w-A*.5-.05,M+.08);const E=f*.5+.04,P=new Nn((()=>{const tt=new $e;return tt.moveTo(-E,x-.04),tt.lineTo(E,x-.04),tt.lineTo(0,m),tt.closePath(),tt})()),y=a.c12DarkTimber.clone();y.side=Ye;const _=new k(P,y);_.position.z=M+.05,_.castShadow=!0,S.add(_);const b=_.clone();b.position.z=-h*.5,S.add(b);const I=.62,U=1.18,F=x-.12,V=M+I,B=-h*.5-.18,N=new Ne,z=new Float32Array([-U,F,B,-U,F,V,0,m+.08,V,-U,F,B,0,m+.08,V,0,m+.08,B,U,F,V,U,F,B,0,m+.08,B,U,F,V,0,m+.08,B,0,m+.08,V]),X=new Float32Array([0,0,1.2,0,1.2,.7,0,0,1.2,.7,0,.7,0,0,1.2,0,1.2,.7,0,0,1.2,.7,0,.7]);N.setAttribute("position",new Ae(z,3)),N.setAttribute("uv",new Ae(X,2)),N.computeVertexNormals();const $=r.clone();$.side=Ye;const H=new k(N,$);H.castShadow=!0,H.receiveShadow=!0,S.add(H);const Y=V-B,dt=new k(new oe(.075,.075,Y+.14,6),a.c12DarkTimber);dt.rotation.x=Math.PI/2,dt.position.set(0,m+.12,(V+B)*.5),S.add(dt);const W=Math.hypot(U,m+.08-F),rt=Math.atan2(m+.08-F,U);for(const tt of[-1,1]){const it=new k(new he(W+.08,.14,.08),a.c12DarkTimber);it.position.set(tt*U*.5,(F+m+.08)*.5-.04,V+.01),it.rotation.z=-tt*rt,it.castShadow=!0,S.add(it);const St=new k(new he(.14,.16,.58),a.c12DarkTimber);St.position.set(tt*(f*.5+.12),x-.18,M+.28),St.castShadow=!0,S.add(St);const bt=new k(new he(.11,.42,.11),a.c12DarkTimber);bt.position.set(tt*(f*.5+.08),x-.42,M+.18),bt.rotation.x=-.58,S.add(bt)}i.add(S)}function yl(i,t,e,n,o,s,r){const a=new fe;a.position.set(t,o,s),T(a,.05,.26,.05,r.iron,0,-.04,.03),T(a,.04,.04,n,r.iron,e*.06,.06,n*.5);const l=new k(new he(.03,.24,.03),r.iron);l.position.set(e*.04,-.03,n*.36),l.rotation.x=.72,a.add(l);const u=e*.06,d=n-.04,h=new k(new sn(.17,.14,4),r.iron);h.rotation.y=Math.PI/4,h.position.set(u,0,d),a.add(h);const c=new At({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),f=new k(new he(.16,.21,.16),c);f.position.set(u,-.15,d),a.add(f);const g=new Si(16758880,0,18,1.7);return g.position.set(u,-.19,d+.14),a.add(g),i.add(a),{glassMat:c,light:g}}function $g(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let u=-1/0;const d=t.parts.find(G=>G.id.endsWith("_part1")),h=t.parts.find(G=>G.id.endsWith("_part2")),c=t.parts.find(G=>G.id.endsWith("_part3")),f=t.parts.find(G=>G.id.endsWith("_part4"))||t.parts[0],g=t.parts.find(G=>G.id.endsWith("_part5")),x=t.parts.find(G=>G.id.endsWith("_part6")),m=new Set([f,g,x].filter(Boolean));let p=-1,S=-1;for(let G=0;G<f.exterior.length;G++){const ut=f.exterior[G],Tt=f.exterior[(G+1)%f.exterior.length],Et=Tt[0]-ut[0],Ct=Tt[1]-ut[1],Xt=Math.hypot(Et,Ct);-Et/(Xt||1)>.7&&Xt>S&&(S=Xt,p=G)}const M=f.exterior[p],v=f.exterior[(p+1)%f.exterior.length],A=v[0]-M[0],w=v[1]-M[1],E=Math.hypot(A,w),P=w/E,y=-A/E,_=e(v[0],v[1]),b=e(M[0],M[1]),I=Math.max(_,b)+9.55,F=Math.min(...[...m].flatMap(G=>G.exterior.map(([ut,Tt])=>e(ut,Tt))))-3.6,B=(h?Math.max(...h.exterior.map(([G,ut])=>e(G,ut))):8.73)+5.75,z=(c?Math.max(...c.exterior.map(([G,ut])=>e(G,ut))):8.89)+1.55,$=(d?Math.max(...d.exterior.map(([G,ut])=>e(G,ut))):7.99)+4.9,H=new At({map:n.c12OchrePlaster.map,bumpMap:n.c12OchrePlaster.bumpMap,bumpScale:.055,roughness:.9,metalness:.01}),Y=new At({map:n.c12WarmStone.map,bumpMap:n.c12WarmStone.bumpMap,bumpScale:.14,roughness:.92,metalness:.02}),dt=Yn(n.roofs[1],1,1);for(const G of t.parts){const ut=G.exterior;if(!ut||ut.length<3)continue;const Tt=ut.map(([Ft,$t])=>e(Ft,$t)),Et=Math.min(...Tt),Ct=m.has(G),Xt=Ct?F:Et-3.6;let Nt;Ct?Nt=I:G===h?Nt=B:G===c?Nt=z:G===d?Nt=$:Nt=Et+4.5,Nt>u&&(u=Nt),Wn(s,t.id,G);for(let Ft=0;Ft<ut.length;Ft++){const $t=ut[Ft],de=ut[(Ft+1)%ut.length],pe=Math.hypot(de[0]-$t[0],de[1]-$t[1]);if(pe<.05)continue;const we=G===f&&Ft===p,me=`${G.id}_e${Ft}`,ee=(de[1]-$t[1])/pe,Ue=-(de[0]-$t[0])/pe,be=($t[0]+de[0])*.5,He=($t[1]+de[1])*.5,mn=e(be,He),Ke=we?3.2:3.6,Qe=we?H:Y,Fe=Je($t,de,Xt,Nt,Ke,!1),ke=new k(Fe,Qe);ke.castShadow=!0,ke.receiveShadow=!0,ke.userData={buildingId:t.id,wallKey:me,isMainFacade:we},i.add(ke),o.push(ke);const en=Je($t,de,mn-.15,Nt,Ke,!0),qe=new k(en,new At({visible:!1}));qe.position.set(ee*.04,0,Ue*.04),qe.visible=!1,qe.userData={buildingId:t.id,wallKey:me,isPhotoOverlay:!0},i.add(qe);const Ze=new fe;if(Ze.userData={buildingId:t.id,wallKey:me,isFacadeDetail:!0,isMainDetail:we},!we&&!(G===f&&Ft===3||G===g&&(Ft===0||Ft===2)||G===x&&Ft===0||G===c&&(Ft===1||Ft===2||Ft===3)||G===h&&(Ft===4||Ft===5)||G===d&&(Ft===1||Ft===2||Ft===3))&&!(G===f&&Ft===0||G===g&&Ft===3||G===x&&Ft===3)&&!(G===h&&Ft===1)&&!(G===c&&Ft===0)&&!(G===f&&Ft===2)&&pe>=3.8&&G!==c){const Mn=(e($t[0],$t[1])+e(de[0],de[1]))*.5;Wg(Ze,$t,de,Mn,Nt,Math.min(G.floors,3),n)}i.add(Ze);const gn={wallKey:me,label:we?`Fachada principal (Sur) · ${pe.toFixed(1).replace(".",",")} m`:Fn(ee,Ue,pe),mesh:ke,overlayMesh:qe,decGroup:Ze,width:pe,height:Nt-(mn-.15),midX:be,midZ:He,midGroundY:mn,nx:ee,nz:Ue,hasPhoto:!1,photoDataUrl:null};r.set(me,gn),we&&(a=gn)}}const W=a.decGroup,{fYaw:rt,placeOnFacade:tt,groundAtS:it}=un(M,v,P,y,e),St=Math.min(_,b)-.55,bt=I-.36,xt=24,Lt=(bt-St)/xt;for(let G=0;G<xt;G++){const ut=G%2===0?n.c12QuoinRed:n.c12WhiteTrim,Tt=St+(G+.5)*Lt,Et=Lt*.99,Ct=tt(0,Tt,0);T(Ct,.62,Et,.09,ut,.31,0,.04,!0),T(Ct,.09,Et,.3,ut,-.02,0,-.1,!0),W.add(Ct);const Xt=tt(1,Tt,0);T(Xt,.62,Et,.09,ut,-.31,0,.04,!0),T(Xt,.09,Et,.3,ut,.02,0,-.1,!0),W.add(Xt)}const ct=I-6.32,q=I-3.22,D=tt(.5,ct,.035);T(D,E-1.2,.22,.06,n.c12ImpostaMat,0,0,0),W.add(D);const ht=tt(.5,q,.035);T(ht,E-1.2,.22,.06,n.c12ImpostaMat,0,0,0),W.add(ht);const et=tt(.5,I-.14,.24);T(et,E+.88,.16,.56,n.c12WhiteTrim,0,0,0),W.add(et);const ft=tt(.5,I-.42,.06),_t=new k(new yn(E-.1,.3),n.c12DentilMat);ft.add(_t),W.add(ft);const Ht=tt(.5,I-.18,.48),Dt=new k(new oe(.055,.055,E+.96,8),n.c12GutterMetal);Dt.rotation.z=Math.PI/2,Ht.add(Dt),W.add(Ht);const L=it(.946),C=I-.36,j=C-(L-.1),pt=tt(.946,(C+L-.1)*.5,.11);pt.add(new k(new oe(.045,.045,j,8),n.c12GutterMetal)),W.add(pt);const gt=tt(.946,I-.27,.29),mt=new k(new oe(.042,.042,.42,8),n.c12GutterMetal);mt.rotation.x=1.12,gt.add(mt),W.add(gt);const kt=it(.015),Ut=C-(kt-.1),Ot=tt(.015,(C+kt-.1)*.5,.1);Ot.add(new k(new oe(.036,.036,Ut,8),n.c12GutterMetal)),W.add(Ot);const jt=I-4.76,wt=I-1.78,Gt=[{s:.13,gw:1.04,gh:1.46,uw:1.04,uh:1.96},{s:.265,gw:1.04,gh:1.46,uw:1.04,uh:1.96},{s:.685,gw:1.12,gh:1.48,uw:1.12,uh:1.96},{s:.84,gw:1.44,gh:1.52,uw:1.46,uh:2.02}];for(const G of Gt){const ut=tt(G.s,it(G.s)+1.48,.02);Fr(ut,G.gw,G.gh,!1,n),W.add(ut);const Tt=tt(G.s,jt,.02);Fr(Tt,G.uw,G.uh,!0,n),W.add(Tt);const Et=tt(G.s,wt,.02);Fr(Et,G.uw,G.uh,!0,n),W.add(Et)}const Jt=.475,ne=it(Jt),zt=tt(Jt,ne,.02),st=1.22,Rt=2.34;T(zt,.2,Rt+.14,.14,n.c12DoorStone,-st*.5-.1,(Rt+.14)*.5-.12,.06,!0),T(zt,.2,Rt+.14,.14,n.c12DoorStone,st*.5+.1,(Rt+.14)*.5-.12,.06,!0),T(zt,st+.4,.22,.15,n.c12DoorStone,0,Rt+.02,.065,!0),T(zt,st,Rt,.05,n.belfryDark,0,Rt*.5-.1,.032),T(zt,st-.1,Rt-.08,.05,n.c12DarkTimber,0,Rt*.5-.1,.045),T(zt,st*.5-.12,Rt*.42,.03,n.belfryDark,-st*.24,Rt*.65,.062),T(zt,st*.5-.12,Rt*.42,.03,n.belfryDark,st*.24,Rt*.65,.062),T(zt,st+.46,.18,.34,n.c12DoorStone,0,.02,.14,!0),T(zt,.36,.18,.04,n.c12Plaque11A,0,Rt+.28,.055),W.add(zt);const Mt=tt(Jt,ct+1.38,.02);Xg(Mt,1.46,2.46,n),W.add(Mt);const O=tt(Jt,q+1.32,.02);Yg(O,n),W.add(O);const at=(M[0]-v[0])/E,J=(M[1]-v[1])/E,nt=-P,lt=-y,vt=[...m].flatMap(G=>G.exterior);let Pt=1/0,Qt=-1/0,Kt=1/0,Vt=-1/0;for(const[G,ut]of vt){const Tt=G*at+ut*J,Et=G*nt+ut*lt;Tt<Pt&&(Pt=Tt),Tt>Qt&&(Qt=Tt),Et<Kt&&(Kt=Et),Et>Vt&&(Vt=Et)}const re={cx:(Pt+Qt)*.5*at+(Kt+Vt)*.5*nt,cz:(Pt+Qt)*.5*J+(Kt+Vt)*.5*lt,ux:at,uz:J,vx:nt,vz:lt,lenU:Qt-Pt,lenV:Vt-Kt},ye=Math.min(3.5,Math.max(1.5,re.lenV*.5*.64));vo(i,re,I,.64,dt,Y,n,-1,!1),Sl(i,re,(.24-.5)*re.lenU,I,ye,Y,dt,n,rt),Sl(i,re,(.77-.5)*re.lenU,I,ye,Y,dt,n,rt);const ce=(g&&r.get(`${g.id}_e3`)||a).decGroup,te=[33.54,-37.32],se=[31.21,-27.17],ve=Math.hypot(se[0]-te[0],se[1]-te[1]),Ee=(se[1]-te[1])/ve,Bt=-(se[0]-te[0])/ve,ge=un(te,se,Ee,Bt,e),It=ge.groundAtS(.42),qt=I+2.45,ue=ge.placeOnFacade(.42,(qt+It-.1)*.5,.1);ue.add(new k(new oe(.045,.045,qt-(It-.1),8),n.c12GutterMetal)),ce.add(ue);const yt=.62,Wt=ge.groundAtS(yt),Yt=ge.placeOnFacade(yt,Wt,.03);T(Yt,1.32,.2,.16,n.c12DoorStone,0,2.18,.05,!0),T(Yt,1.04,2.12,.08,n.belfryDark,0,1.02,.03),T(Yt,.96,2.04,.05,n.c12DarkTimber,0,1,.045),ce.add(Yt);const le=ge.groundAtS(.77),Me=ge.placeOnFacade(.77,le+1.35,.03);T(Me,.4,.9,.08,n.c12DoorStone,0,0,.02),T(Me,.26,.78,.08,n.belfryDark,0,0,.035),ce.add(Me);const xe=ge.placeOnFacade(yt,jt,.03);T(xe,1.12,.16,.14,n.c12DoorStone,0,.9,.05,!0),T(xe,1.12,.14,.18,n.c12DoorStone,0,-.88,.06,!0),T(xe,.88,1.66,.07,n.belfryDark,0,0,.025),T(xe,.78,1.56,.04,n.darkGlass,0,0,.04),T(xe,.92,.03,.03,n.iron,0,-.45,.1),ce.add(xe);const R=ge.placeOnFacade(yt,wt-.1,.03);T(R,1.32,.18,.15,n.c12DoorStone,0,1.08,.05,!0),T(R,1.1,2.04,.07,n.belfryDark,0,0,.025),T(R,1,1.94,.04,n.c12DarkTimber,0,0,.042),T(R,1.32,.11,.4,n.c12DoorStone,0,-1.04,.2,!0),T(R,1.26,.036,.036,n.iron,0,-.06,.36),T(R,1.26,.03,.03,n.iron,0,-.92,.36);for(let G=0;G<9;G++){const ut=(G/8-.5)*1.18;T(R,.022,.94,.022,n.iron,ut,-.52,.36)}for(const G of[-.61,.61])T(R,.03,.036,.36,n.iron,G,-.06,.18);ce.add(R);const K=ge.placeOnFacade(.56,I+1.25,.03);T(K,.78,.14,.12,n.c12DoorStone,0,.55,.04),T(K,.6,.98,.07,n.belfryDark,0,0,.03),ce.add(K);const Q=ge.placeOnFacade(.96,ge.groundAtS(.96)+3.45,.04);l.push(yl(Q,0,1,.58,0,0,n)),ce.add(Q);const ot=r.get(`${f.id}_e2`);if(ot){const G=f.exterior[2],ut=f.exterior[3],Tt=Math.hypot(ut[0]-G[0],ut[1]-G[1]),Et=un(G,ut,(ut[1]-G[1])/Tt,-(ut[0]-G[0])/Tt,e),Ct=Et.placeOnFacade(.75,Et.groundAtS(.75)+3.85,.04);l.push(yl(Ct,0,-1,.56,0,0,n)),ot.decGroup.add(Ct)}if(h){const G=h.exterior[5],ut=h.exterior[0],Tt=Math.hypot(ut[0]-G[0],ut[1]-G[1]),Et=(ut[0]-G[0])/Tt,Ct=(ut[1]-G[1])/Tt,Xt=-Ct,Nt=Et;let Ft=1/0,$t=-1/0,de=1/0,pe=-1/0;for(const[ee,Ue]of h.exterior){const be=ee*Et+Ue*Ct,He=ee*Xt+Ue*Nt;be<Ft&&(Ft=be),be>$t&&($t=be),He<de&&(de=He),He>pe&&(pe=He)}const we={cx:(Ft+$t)*.5*Et+(de+pe)*.5*Xt,cz:(Ft+$t)*.5*Ct+(de+pe)*.5*Nt,ux:Et,uz:Ct,vx:Xt,vz:Nt,lenU:$t-Ft,lenV:pe-de};vo(i,we,B,.62,dt,Y,n,-1,!1);const me=r.get(`${h.id}_e1`);if(me){const ee=h.exterior[1],Ue=h.exterior[2],be=Math.hypot(Ue[0]-ee[0],Ue[1]-ee[1]),He=un(ee,Ue,(Ue[1]-ee[1])/be,-(Ue[0]-ee[0])/be,e);for(const Qe of[.28,.72]){const Fe=He.groundAtS(Qe),ke=He.placeOnFacade(Qe,Fe+3.05,.03);T(ke,1.06,.16,.12,n.c12DoorStone,0,1,.04),T(ke,.94,1.85,.07,n.belfryDark,0,0,.03),T(ke,.88,1.78,.05,n.c12DarkTimber,0,0,.045),me.decGroup.add(ke);const en=He.placeOnFacade(Qe,Fe+.9,.03);T(en,.94,1.45,.07,n.belfryDark,0,0,.03),me.decGroup.add(en)}const mn=He.placeOnFacade(.5,B+.85,.03);T(mn,.28,.72,.07,n.belfryDark,0,0,.03),me.decGroup.add(mn);const Ke=He.placeOnFacade(.5,He.groundAtS(.5)+.65,.35);T(Ke,be*.82,.04,.04,n.iron,0,.5,0),T(Ke,be*.82,.035,.035,n.iron,0,-.35,0);for(let Qe=0;Qe<19;Qe++){const Fe=(Qe/18-.5)*(be*.8);T(Ke,.022,.88,.022,n.iron,Fe,.08,0)}me.decGroup.add(Ke)}}if(c){const G=new $e;c.exterior.forEach(([Ct,Xt],Nt)=>{Nt===0?G.moveTo(Ct,-Xt):G.lineTo(Ct,-Xt)}),G.closePath();const ut=new Nn(G);ut.rotateX(-Math.PI/2);const Tt=new k(ut,n.c12DoorStone);Tt.position.y=z+.02,Tt.receiveShadow=!0,i.add(Tt);const Et=r.get(`${c.id}_e0`);if(Et){const Ct=c.exterior[0],Xt=c.exterior[1],Nt=Math.hypot(Xt[0]-Ct[0],Xt[1]-Ct[1]),$t=un(Ct,Xt,(Xt[1]-Ct[1])/Nt,-(Xt[0]-Ct[0])/Nt,e).placeOnFacade(.5,z+.56,.08);T($t,Nt-.14,.04,.04,n.iron,0,.52,0),T($t,Nt-.14,.035,.035,n.iron,0,-.46,0);const de=15;for(let pe=0;pe<de;pe++){const we=(pe/(de-1)-.5)*(Nt-.24);T($t,.024,1.06,.024,n.iron,we,.02,0)}Et.decGroup.add($t)}}return d&&$o(i,d.exterior,$,dt,3.2),{walls:r,mainFacade:a,buildingMaxY:Math.max(u,I+3.4),lanternRefs:l,customFocus:{x:30.8,z:-18.5,lookX:24,lookZ:-30.5,pitch:.26},customStyleLabel:"Arquitectura real modelada en 3D (fachada ocre, esquinales rojo/blanco, galería y buhardillas)"}}function qg(i,t,e,n,o,s,r){const[a,l]=t,[u,d]=e,h=u-a,c=d-l,f=Math.hypot(h,c);if(f<3.8||s<1)return;const g=c/f,x=-h/f,m=Math.atan2(g,x),p=Math.max(1,Math.min(3,Math.floor((f-1.8)/4.2)));for(let S=1;S<Math.min(s,3);S++){const M=n+S*2.95+.5;if(!(M+.95>o))for(let v=0;v<p;v++){const A=(v+1)/(p+1),w=new fe;w.position.set(a+h*A+g*.03,M,l+c*A+x*.03),w.rotation.y=m,T(w,1,1.32,.08,r.c13CutStone,0,0,.02),T(w,.74,1.08,.05,r.c13WoodFrame,0,0,.055),T(w,.58,.92,.04,r.darkGlass,0,0,.072),i.add(w)}}}function Zg(i,t,e,n){const o=new fe;T(o,.06,.34,.05,n.iron,0,-.05,.03),T(o,.04,.04,e,n.iron,t*.04,.08,e*.5);const s=new k(new he(.028,.32,.028),n.iron);s.position.set(t*.03,-.05,e*.36),s.rotation.x=.76,o.add(s);const r=t*.04,a=e-.04,l=new k(new vi(.07,.012,6,12),n.iron);l.rotation.y=Math.PI/2,l.position.set(r,-.01,e*.24),o.add(l);const u=new k(new sn(.19,.16,4),n.iron);u.rotation.y=Math.PI/4,u.position.set(r,.02,a),o.add(u);const d=new At({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),h=new k(new oe(.11,.08,.26,4),d);h.rotation.y=Math.PI/4,h.position.set(r,-.15,a),o.add(h);const c=new k(new oe(.085,.04,.06,4),n.iron);c.rotation.y=Math.PI/4,c.position.set(r,-.3,a),o.add(c);const f=new Si(16758880,0,20,1.65);return f.position.set(r,-.22,a+.2),o.add(f),i.add(o),{glassMat:d,light:f}}function Jg(i,t,e,n,o){T(i,.16,.1,.56,o,t,e+.1,n,!0),T(i,.15,.1,.4,o,t,e,n-.08,!0),T(i,.14,.09,.24,o,t,e-.09,n-.16,!0)}function wl(i,t,e,n,o,s,r){T(i,t,.12,e,r.c13CutStone,0,-.06,e*.5+.02,!0,!0);for(let g=0;g<s;g++){const x=s===2?g===0?-t*.31:t*.31:(g-1)*(t*.33);Jg(i,x,-.26,e*.48,r.c13CutStone)}const a=o*.5;T(i,n+.22,.14,.12,r.c13CutStone,0,o+.06,.04,!0),T(i,n+.08,o+.04,.06,r.belfryDark,0,a,.025),T(i,.06,o,.07,r.c13WoodFrame,-n*.5+.03,a,.04),T(i,.06,o,.07,r.c13WoodFrame,n*.5-.03,a,.04);const l=o*.88,u=r.c13RolledShutter.clone();u.map=r.c13RolledShutter.map.clone(),u.map.repeat.set(1,1.8),u.map.needsUpdate=!0,T(i,n-.1,l,.05,u,0,o-l*.5,.045),T(i,n-.1,o-l+.04,.04,r.darkGlass,0,(o-l)*.5,.042);const d=.96,h=e-.02,c=t-.06;T(i,c,.034,.034,r.iron,0,d,h),T(i,c,.024,.024,r.iron,0,d-.16,h),T(i,c,.026,.026,r.iron,0,.19,h),T(i,c,.028,.028,r.iron,0,.04,h);const f=Math.max(9,Math.round(c*6.5));for(let g=0;g<f;g++){const x=(g/(f-1)-.5)*(c-.06);if(T(i,.018,d-.04,.018,r.iron,x,d*.5,h),g<f-1&&g%2===0){const m=x+(c-.06)/((f-1)*2),p=new k(new vi(.052,.008,5,10),r.iron);p.position.set(m,.115,h),i.add(p)}}for(const g of[-c*.5+.01,c*.5-.01]){T(i,.026,.032,e-.04,r.iron,g,d,e*.5+.01),T(i,.022,.024,e-.04,r.iron,g,.19,e*.5+.01);for(let x=0;x<4;x++){const m=.14+x/3*(e-.2);T(i,.018,d-.04,.018,r.iron,g,d*.5,m)}}}function Nr(i,t,e,n,o){if(T(i,t+.18,.12,.16,o.c13CutStone,0,-e*.5-.05,.06,!0),T(i,t+.18,.13,.11,o.c13CutStone,0,e*.5+.06,.035,!0),T(i,t,e,.06,o.belfryDark,0,0,.022),T(i,t-.04,.06,.06,o.c13WoodFrame,0,e*.5-.03,.045),T(i,t-.04,.06,.06,o.c13WoodFrame,0,-e*.5+.03,.045),T(i,.06,e-.06,.06,o.c13WoodFrame,-t*.5+.03,0,.045),T(i,.06,e-.06,.06,o.c13WoodFrame,t*.5-.03,0,.045),T(i,t-.14,e-.12,.03,o.darkGlass,0,0,.04),T(i,.04,e-.12,.045,o.c13WoodFrame,0,0,.056),T(i,t-.14,.036,.045,o.c13WoodFrame,0,-e*.08,.056),n>0){const s=e*n,r=o.c13RolledShutter.clone();r.map=o.c13RolledShutter.map.clone(),r.map.repeat.set(1,Math.max(.6,n*1.6)),r.map.needsUpdate=!0,T(i,t-.08,s,.045,r,0,e*.5-s*.5,.064)}}function Kg(i,t,e,n,o,s){const a=t.lenU*.5+.58,l=t.lenV*.5+.58,u=Math.max(1.2,a-l),d=(bt,xt,Lt)=>[t.cx+bt*t.ux+xt*t.vx,Lt,t.cz+bt*t.uz+xt*t.vz],h=d(-u,0,e+n),c=d(+u,0,e+n),f=d(-a,+l,e-.14),g=d(-a,-l,e-.14),x=d(+a,+l,e-.14),m=d(+a,-l,e-.14),p=Math.hypot(l,n+.14),S=a*2/3,M=u*2/3,v=l*2/3,A=p/2.4,w=(S-M)*.5,E=new Ne,P=new Float32Array([...g,...f,...h,...x,...m,...c,...f,...x,...c,...f,...c,...h,...m,...g,...h,...m,...h,...c]),y=new Float32Array([0,0,v,0,v*.5,A,0,0,v,0,v*.5,A,0,0,S,0,w+M,A,0,0,w+M,A,w,A,0,0,S,0,w+M,A,0,0,w+M,A,w,A]);E.setAttribute("position",new Ae(P,3)),E.setAttribute("uv",new Ae(y,2)),E.computeVertexNormals();const _=o.clone();_.side=Ye;const b=new k(E,_);b.castShadow=!0,b.receiveShadow=!0,i.add(b);const I=(bt,xt,Lt,ct=s.iron)=>{const q=new Z(...bt),D=new Z(...xt),ht=new Z().subVectors(D,q),et=new k(new oe(Lt,Lt,ht.length()+.08,6),ct);et.position.copy(q).add(D).multiplyScalar(.5),et.quaternion.setFromUnitVectors(new Z(0,1,0),ht.normalize()),i.add(et)};I(h,c,.11,s.darkTimber),I(h,g,.075,s.darkTimber),I(h,f,.075,s.darkTimber),I(c,m,.075,s.darkTimber),I(c,x,.075,s.darkTimber),I(g,f,.06,s.iron),I(f,x,.055,s.iron);const U=new fe;U.position.set(t.cx,e-.11,t.cz),U.rotation.y=Math.atan2(-t.uz,t.ux),T(U,t.lenU+.58*1.9,.12,t.lenV+.58*1.9,s.darkTimber,0,0,0,!1,!0),i.add(U);const F=-a+1.45,V=d(F,.05,e+.56),B=new fe;B.position.set(V[0],V[1],V[2]),B.rotation.y=Math.atan2(-t.ux,-t.uz);const N=1.72,z=1.24,X=1.9;T(B,N,z,X,s.c13DormerPlaster,0,z*.5,-X*.35,!0,!0);const $=X*.15;T(B,1.02,.86,.06,s.c13WoodFrame,0,z*.52,$+.01),T(B,.82,.68,.04,s.darkGlass,0,z*.52,$+.032),T(B,.035,.68,.05,s.c13WoodFrame,0,z*.52,$+.048),T(B,1.12,.09,.12,s.c13CutStone,0,z*.52-.45,$+.04);const H=N*.5+.24,Y=.52;for(const bt of[-1,1]){const xt=Math.hypot(H,Y),Lt=new k(new he(xt,.09,X+.42),_);Lt.position.set(bt*H*.5,z+Y*.5,-X*.32),Lt.rotation.z=-bt*Math.atan2(Y,H),Lt.castShadow=!0,B.add(Lt)}const dt=new $e;dt.moveTo(-N*.5,0),dt.lineTo(N*.5,0),dt.lineTo(0,Y-.04),dt.closePath();const W=new k(new Nn(dt),s.c13DormerPlaster);W.position.set(0,z,$+.01),B.add(W),i.add(B);const rt=d(-u+.6,-2.55,e+1.35),tt=new k(new oe(.11,.13,.9,8),s.iron);tt.position.set(rt[0],rt[1],rt[2]),tt.castShadow=!0,i.add(tt);const it=d(.6,-l+1.2,e+2.65),St=new k(new oe(.02,.025,2.2,6),s.iron);St.position.set(it[0],it[1],it[2]),i.add(St);for(const[bt,xt]of[[.75,.9],[.45,.6]]){const Lt=new k(new he(xt,.022,.022),s.iron);Lt.position.set(it[0],it[1]+bt,it[2]),i.add(Lt)}}function jg(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let u=-1/0;const d=t.parts.find(Bt=>Bt.id.endsWith("_part1")),h=t.parts.find(Bt=>Bt.id.endsWith("_part2")),c=t.parts.find(Bt=>Bt.id.endsWith("_part3")),f=t.parts.find(Bt=>Bt.id.endsWith("_part4")),g=new Set([d,h,f].filter(Boolean));for(const Bt of t.parts)Bt.exterior&&Bt.exterior.length>=3&&Wn(s,t.id,Bt);const x=d.exterior[3],m=h.exterior[4],p=m[0]-x[0],S=m[1]-x[1],M=Math.hypot(p,S),v=S/M,A=-p/M,w=x[0],E=x[1],P=p/M,y=S/M,_=(Bt,ge,It)=>[w+Bt*P+ge*v,It,E+Bt*y+ge*A],b=e(x[0],x[1]),I=e(m[0],m[1]),U=(b+I)*.5,F=Math.max(I,b)+7.6;u=F+3.2;const B=Math.min(...[...g].flatMap(Bt=>Bt.exterior.map(([ge,It])=>e(ge,It))))-3.6,N=19.45,z=22.35,X=-1.6,$=5.95,H=-9.6,Y=Bt=>Bt>=X?z-(Bt-X)/($-X)*(z-N):z-(X-Bt)/(X-H)*(z-N),dt=new At({map:n.c13Limestone.map,bumpMap:n.c13Limestone.bumpMap,bumpScale:.12,roughness:.9,metalness:.02}),W=new At({map:n.c13SidePlaster.map,bumpMap:n.c13SidePlaster.bumpMap,bumpScale:.04,roughness:.92,metalness:.01}),rt=new At({map:n.c13AshlarStair.map,bumpMap:n.c13AshlarStair.bumpMap,bumpScale:.11,roughness:.88,metalness:.02}),tt=new At({map:n.c13BarnPlaster.map,bumpMap:n.c13BarnPlaster.bumpMap,bumpScale:.07,roughness:.93,metalness:.01}),it=Yn(n.c13WarmRoof,1,1),St=(Bt,ge,It,qt,ue,yt,Wt,Yt,le=!1)=>{const Me=Math.hypot(qt[0]-It[0],qt[1]-It[1]),xe=(qt[1]-It[1])/Me,R=-(qt[0]-It[0])/Me,K=(It[0]+qt[0])*.5,Q=(It[1]+qt[1])*.5,ot=e(K,Q),G=Je(It,qt,ue,yt,Yt,!1),ut=new k(G,Wt);ut.castShadow=!0,ut.receiveShadow=!0,ut.userData={buildingId:t.id,wallKey:Bt,isMainFacade:le},i.add(ut),o.push(ut);const Tt=Je(It,qt,ot-.15,yt,Yt,!0),Et=new k(Tt,new At({visible:!1}));Et.position.set(xe*.04,0,R*.04),Et.visible=!1,Et.userData={buildingId:t.id,wallKey:Bt,isPhotoOverlay:!0},i.add(Et);const Ct=new fe;Ct.userData={buildingId:t.id,wallKey:Bt,isFacadeDetail:!0,isMainDetail:le},i.add(Ct);const Xt={wallKey:Bt,label:ge,mesh:ut,overlayMesh:Et,decGroup:Ct,width:Me,height:yt-(ot-.15),midX:K,midZ:Q,midGroundY:ot,nx:xe,nz:R,hasPhoto:!1,photoDataUrl:null};return r.set(Bt,Xt),Xt};a=St("main_front_nne",`Fachada principal (Norte) · ${M.toFixed(1).replace(".",",")} m`,x,m,B,F,dt,3.6,!0);const bt=new Map([[d,new Set([3,4,5])],[f,new Set([1,2,3,4])],[h,new Set([2,3,4])]]);for(const Bt of[d,f,h]){const ge=Bt.exterior,It=bt.get(Bt);for(let qt=0;qt<ge.length;qt++){if(It.has(qt))continue;const ue=ge[qt],yt=ge[(qt+1)%ge.length],Wt=Math.hypot(yt[0]-ue[0],yt[1]-ue[1]);if(Wt<.05)continue;const Yt=(yt[1]-ue[1])/Wt,le=-(yt[0]-ue[0])/Wt,Me=Bt===d&&(qt===1||qt===2),xe=St(`${Bt.id}_e${qt}`,Me?`Fachada lateral Oeste · ${Wt.toFixed(1).replace(".",",")} m`:Fn(Yt,le,Wt),ue,yt,B,F,Me?W:dt,Me?4.4:3.6,!1);if(Me){const R=un(ue,yt,Yt,le,e),K=(e(ue[0],ue[1])+e(yt[0],yt[1]))*.5,Q=R.placeOnFacade(.5,K+.15,.025);T(Q,Wt+.04,1.3,.04,n.c13PlinthGrey,0,0,0),xe.decGroup.add(Q);const ot=Math.max(4,Math.round(Wt/.85));for(let G=0;G<ot;G++){const ut=(G+.5)/ot,Tt=R.placeOnFacade(ut,F-.34,.18);T(Tt,.16,.22,.38,n.c13CutStone,0,.06,0,!0),T(Tt,.14,.16,.22,n.c13CutStone,0,-.09,-.08,!0),xe.decGroup.add(Tt)}if(qt===2){const ut=R.groundAtS(.42);for(const Nt of[ut+2.05,ut+5.15]){const Ft=R.placeOnFacade(.42,Nt,.02);T(Ft,.92,1.38,.08,n.c13CutStone,0,0,.02),T(Ft,.72,1.18,.06,n.belfryDark,0,0,.04),T(Ft,.62,1.06,.04,n.darkGlass,0,0,.056),xe.decGroup.add(Ft)}const Tt=R.groundAtS(.06),Et=R.placeOnFacade(.06,Tt+3.95,.04);l.push(Zg(Et,0,.62,n)),xe.decGroup.add(Et);const Ct=R.placeOnFacade(.09,Tt+2.05,.03);T(Ct,.34,.44,.14,n.c13MeterBox,0,0,.06,!0),xe.decGroup.add(Ct);const Xt=R.placeOnFacade(.06,Tt+3.6,.04);Xt.add(new k(new oe(.025,.025,7.6,6),n.iron)),xe.decGroup.add(Xt)}}else if(Wt>=4){const R=(e(ue[0],ue[1])+e(yt[0],yt[1]))*.5;qg(xe.decGroup,ue,yt,R,F,3,n)}}}const xt=a.decGroup,Lt=un(x,m,v,A,e),ct=U+3.68,q=U+1.3,D=Lt.placeOnFacade(.5,ct,.04);T(D,M+.12,.24,.09,n.c13CutStone,0,0,0,!0),xt.add(D);const ht=Lt.placeOnFacade(.5,F-.16,.06);T(ht,M+.18,.22,.13,n.c13CutStone,0,0,0,!0),xt.add(ht);const et=ct+.28,ft=Lt.placeOnFacade(.19,et,.01);wl(ft,1.48,.58,1.02,2.24,2,n),xt.add(ft);const _t=Lt.placeOnFacade(.49,et+1.47,.01);Nr(_t,1.04,1.54,.18,n),xt.add(_t);const Ht=Lt.placeOnFacade(.78,et,.01);wl(Ht,2.08,.64,1.3,2.26,3,n),xt.add(Ht);const Dt=Lt.placeOnFacade(.19,q+1.05,.01);Nr(Dt,.84,2.1,0,n),xt.add(Dt);const L=Lt.placeOnFacade(.49,q,.01);T(L,1.24,.16,.12,n.c13CutStone,0,2.22,.04,!0),T(L,1.08,2.18,.06,n.belfryDark,0,1.09,.025),T(L,.98,1.98,.045,n.c13EntranceDoor,0,.99,.045),T(L,.025,1.94,.02,n.belfryDark,0,.99,.068),T(L,.04,.14,.04,n.iron,-.34,.98,.082),T(L,.98,.22,.035,n.darkGlass,0,2.02,.045),T(L,1.18,.1,.24,n.c13CutStone,0,.02,.1,!0),xt.add(L);const C=Lt.placeOnFacade(.78,q+.84,.01);Nr(C,1.12,1.58,.4,n),xt.add(C);const j=Lt.placeOnFacade(.91,b+1.05,.02);T(j,.42,.42,.06,n.c13CutStone,0,0,.01),T(j,.34,.34,.04,n.c13MeterBox,0,0,.035),xt.add(j);const pt=new fe,gt=1.38,mt=Math.min(b,I)-.55,kt=(.08-.5)*M,Ut=(.34-.5)*M,Ot=(.56-.5)*M,jt=(.76-.5)*M,wt=q+.56,Gt=q-.88,Jt=new $e;Jt.moveTo(kt,mt),Jt.lineTo(jt,mt),Jt.lineTo(jt,Gt),Jt.lineTo(Ot,wt),Jt.lineTo(Ut,wt),Jt.lineTo(kt,Gt+.14),Jt.closePath();const ne=new pn(Jt,{depth:.28,bevelEnabled:!1}),zt=ne.attributes.position,st=ne.attributes.uv;for(let Bt=0;Bt<zt.count;Bt++)st.setXY(Bt,zt.getX(Bt)/3,zt.getY(Bt)/2.2);st.needsUpdate=!0;const Rt=new k(ne,rt);Rt.position.z=gt-.28,Rt.castShadow=!0,Rt.receiveShadow=!0,pt.add(Rt);const Mt=(Bt,ge,It,qt)=>{const ue=It-Bt,yt=qt-ge,Wt=Math.hypot(ue,yt),Yt=new k(new he(Wt+.08,.11,.34),n.c13CutStone);Yt.position.set((Bt+It)*.5,(ge+qt)*.5+.04,gt-.14),Yt.rotation.z=Math.atan2(yt,ue),Yt.castShadow=!0,Yt.receiveShadow=!0,pt.add(Yt)};Mt(kt,Gt+.14,Ut,wt),Mt(Ut,wt,Ot,wt),Mt(Ot,wt,jt,Gt);const O=Ot-Ut;T(pt,O+.04,q-mt,gt-.26,rt,(Ut+Ot)*.5,(q+mt)*.5,(gt-.26)*.5,!0,!0),T(pt,O+.06,.09,gt-.24,n.c13CutStone,(Ut+Ot)*.5,q-.02,(gt-.24)*.5,!1,!0);const at=7,J=(jt-Ot)/at,nt=(q-b)/at;for(let Bt=0;Bt<at;Bt++){const ge=Ot+(Bt+.5)*J,It=q-(Bt+1)*nt;T(pt,J+.04,It-mt,gt-.26,n.c13CutStone,ge,(It+mt)*.5,(gt-.26)*.5,!0,!0)}const lt=6,vt=(Ut-kt)/lt,Pt=(q-I)/lt;for(let Bt=0;Bt<lt;Bt++){const ge=Ut-(Bt+.5)*vt,It=q-(Bt+1)*Pt;T(pt,vt+.04,It-mt,gt-.26,n.c13CutStone,ge,(It+mt)*.5,(gt-.26)*.5,!0,!0)}T(pt,.38,Gt+.16-mt,.38,n.c13CutStone,jt+.04,(Gt+.16+mt)*.5,gt-.16,!0,!0),T(pt,.44,.09,.44,n.c13CutStone,jt+.04,Gt+.2,gt-.16,!0);const Qt=Lt.placeOnFacade(.5,0,0);Qt.add(pt),xt.add(Qt);const Kt=-v,Vt=-A,re=-P,ye=-y,ae=[...g].flatMap(Bt=>Bt.exterior);let ce=1/0,te=-1/0,se=1/0,ve=-1/0;for(const[Bt,ge]of ae){const It=Bt*Kt+ge*Vt,qt=Bt*re+ge*ye;It<ce&&(ce=It),It>te&&(te=It),qt<se&&(se=qt),qt>ve&&(ve=qt)}const Ee={cx:(ce+te)*.5*Kt+(se+ve)*.5*re,cz:(ce+te)*.5*Vt+(se+ve)*.5*ye,ux:Kt,uz:Vt,vx:re,vz:ye,lenU:te-ce,lenV:ve-se};if(Kg(i,Ee,F,2.55,it,n),c){const Bt=c.exterior,It=Math.min(...Bt.map(([Te,Oe])=>e(Te,Oe)))-3.6;for(let Te=0;Te<Bt.length;Te++){if(Te===1)continue;const Oe=Bt[Te],tn=Bt[(Te+1)%Bt.length],dn=Math.hypot(tn[0]-Oe[0],tn[1]-Oe[1]);if(dn<.05)continue;const gn=(tn[1]-Oe[1])/dn,Mn=-(tn[0]-Oe[0])/dn;if(Te===2){const xn=Y(0);St(`${c.id}_e2`,Fn(gn,Mn,dn),Oe,tn,It,xn,dt,3.6);continue}if(Te===3){const xn=Y(5.32),bn=un(Oe,tn,gn,Mn,e),wi=bn.groundAtS(.5),hn=18.02,Tn=St(`${c.id}_e3`,`Pajar / cobertizo (Oeste) · ${dn.toFixed(1).replace(".",",")} m`,Oe,tn,hn,xn,tt,4),In=1.35,qn=[Oe[0]-gn*In,Oe[1]-Mn*In],Hi=[tn[0]-gn*In,tn[1]-Mn*In],M0=Je(qn,Hi,It,hn+.05,3.5,!1),Ys=new k(M0,dt);Ys.receiveShadow=!0,Ys.castShadow=!0,i.add(Ys);for(const[S0,y0]of[[Oe,qn],[Hi,tn]]){const w0=Je(S0,y0,It,hn+.05,3.5,!1),Ks=new k(w0,rt);Ks.material=rt.clone(),Ks.material.side=Ye,i.add(Ks)}const $s=bn.placeOnFacade(.5,hn,-.45);T($s,dn+.14,.24,1.55,n.darkTimber,0,-.1,0,!0,!0),T($s,dn+.18,.09,.36,it,0,.05,.62,!0),Tn.decGroup.add($s);const Qa=bn.placeOnFacade(.76,hn+1.5,.02);T(Qa,2.55,3.1,.06,dt,0,0,0),Tn.decGroup.add(Qa);const qo=bn.placeOnFacade(.31,hn+.88,.03);T(qo,.88,1.76,.08,n.belfryDark,0,0,.01),T(qo,.78,1.66,.05,n.c13BarnWood,0,0,.045,!0),T(qo,.96,.14,.12,n.darkTimber,0,.92,.04),Tn.decGroup.add(qo);const Eo=bn.placeOnFacade(.72,hn+1.08,.05);T(Eo,1.88,2.18,.09,n.belfryDark,0,0,.01),T(Eo,.9,2.08,.05,n.c13BarnWood,-.45,0,.045);const ki=new fe;ki.position.set(.92,0,.08),ki.rotation.y=-.28,T(ki,.84,2.06,.055,n.c13GreenShutter,.42,0,0,!0),T(ki,.84,.08,.07,n.c13WoodFrame,.42,.72,.01),T(ki,.84,.08,.07,n.c13WoodFrame,.42,-.72,.01),Eo.add(ki),T(Eo,2.04,.16,.14,n.darkTimber,0,1.15,.04),Tn.decGroup.add(Eo);const tc=new At({color:13617332,roughness:.72}),qs=bn.placeOnFacade(.22,wi+1.55,-In+.04);T(qs,.76,.84,.06,n.c13CutStone,0,0,.01),T(qs,.56,.64,.04,tc,0,0,.04),Tn.decGroup.add(qs);const Zo=bn.placeOnFacade(.68,wi+1.05,-In+.04);T(Zo,1.12,2.08,.07,n.c13BarnWood,0,0,.03),T(Zo,.58,.68,.06,n.c13CutStone,-.98,.42,.02),T(Zo,.42,.52,.05,tc,-.98,.42,.045),Tn.decGroup.add(Zo);const ec=bn.placeOnFacade(.06,(hn+It)*.5,-.25);T(ec,.62,hn-It,.72,dt,0,0,0,!0,!0),Tn.decGroup.add(ec);const Zs=[_(10.66,5.32,xn-.05),_(10.93,0,xn-.05),_(10.93,0,Y(0)+.04)],Jo=new Ne;Jo.setAttribute("position",new Ae(new Float32Array([...Zs[0],...Zs[1],...Zs[2]]),3)),Jo.setAttribute("uv",new Ae(new Float32Array([0,0,1.8,0,1.8,.9]),2)),Jo.computeVertexNormals();const nc=dt.clone();nc.side=Ye;const Js=new k(Jo,nc);Js.castShadow=!0,Js.receiveShadow=!0,i.add(Js);continue}const ri=St(`${c.id}_e${Te}`,Fn(gn,Mn,dn),Oe,tn,It,N,dt,3.6);if(Te===4){const xn=un(Oe,tn,gn,Mn,e),bn=N,wi=N-1.25,hn=xn.placeOnFacade(.5,(bn+wi)*.5,.025);T(hn,dn+.04,bn-wi,.04,tt,0,0,0),ri.decGroup.add(hn);for(const Tn of[.34,.68]){const In=xn.groundAtS(Tn),qn=xn.placeOnFacade(Tn,In+1.55,.03);T(qn,.96,.96,.08,n.c13CutStone,0,0,.01),T(qn,.72,.72,.06,n.belfryDark,0,0,.04),ri.decGroup.add(qn)}}}const qt=new Ne,ue=new Float32Array([..._(22.92,5.84,N),..._(23.07,-9.28,N),..._(23,X,z)]);qt.setAttribute("position",new Ae(ue,3)),qt.setAttribute("uv",new Ae(new Float32Array([0,0,4.2,0,2.1,1]),2)),qt.computeVertexNormals();const yt=dt.clone();yt.side=Ye,i.add(new k(qt,yt));const Wt=new Ne,Yt=new Float32Array([..._(9.43,0,N),..._(9.71,-9.41,N),..._(9.6,X,z)]);Wt.setAttribute("position",new Ae(Yt,3)),Wt.setAttribute("uv",new Ae(new Float32Array([0,0,2.6,0,1.3,1]),2)),Wt.computeVertexNormals(),i.add(new k(Wt,yt));const le=(Te,Oe,tn,dn,gn,Mn)=>{const ri=_(Te,tn,gn),xn=_(Oe,tn,gn),bn=_(Oe,dn,Mn),wi=_(Te,dn,Mn),hn=new Ne;hn.setAttribute("position",new Ae(new Float32Array([...ri,...xn,...bn,...ri,...bn,...wi]),3));const Tn=Math.abs(Oe-Te)/3,In=Math.hypot(dn-tn,Mn-gn)/2.4;hn.setAttribute("uv",new Ae(new Float32Array([0,0,Tn,0,Tn,In,0,0,Tn,In,0,In]),2)),hn.computeVertexNormals();const qn=it.clone();qn.side=Ye;const Hi=new k(hn,qn);Hi.castShadow=!0,Hi.receiveShadow=!0,i.add(Hi)};le(10.45,23.45,$+.25,X,N-.14,z),le(10.45,23.45,X,H-.2,z,N-.14),le(9.35,10.65,.25,X,Y(.25),z),le(9.35,10.65,X,H-.2,z,N-.14);const Me=new Z(..._(9.35,X,z+.05)),xe=new Z(..._(23.45,X,z+.05)),R=new Z().subVectors(xe,Me),K=new k(new oe(.11,.11,R.length(),6),n.darkTimber);K.position.copy(Me).add(xe).multiplyScalar(.5),K.quaternion.setFromUnitVectors(new Z(0,1,0),R.normalize()),i.add(K);const Q=1.25,ot=10.66,G=9.46,ut=5.26,Tt=5.32,Et=18,Ct=e(..._(ut,Tt,0).filter((Te,Oe)=>Oe!==1)),Xt=Math.min(Ct,e(..._(ot,Tt,0).filter((Te,Oe)=>Oe!==1)))-.6,Nt=new fe,Ft=_(ut,Tt,0);Nt.position.set(Ft[0],0,Ft[2]),Nt.rotation.y=Math.atan2(-y,P);const $t=ot-ut,de=ot-G,pe=G-ut,we=new $e;we.moveTo(0,Xt),we.lineTo($t,Xt),we.lineTo($t,Et),we.lineTo(pe,Et),we.lineTo(0,Ct+.14),we.closePath();const me=new pn(we,{depth:Q,bevelEnabled:!1}),ee=me.attributes.position,Ue=me.attributes.uv;for(let Te=0;Te<ee.count;Te++)Ue.setXY(Te,ee.getX(Te)/3.8,ee.getY(Te)/3.4);Ue.needsUpdate=!0;const be=new k(me,tt);be.castShadow=!0,be.receiveShadow=!0,Nt.add(be);const He=14,mn=pe/He,Ke=(Et-Ct)/He;for(let Te=0;Te<He;Te++){const Oe=Ct+(Te+1)*Ke;T(Nt,mn+.04,.11,Q-.04,n.c13CutStone,(Te+.5)*mn,Oe-.02,Q*.5,!1,!0)}T(Nt,de+.04,.11,Q+.02,n.c13CutStone,pe+de*.5,Et-.02,Q*.5,!0,!0);const Qe=.96,Fe=.04,ke=(Te,Oe,tn,dn,gn=.032)=>{const Mn=tn-Te,ri=dn-Oe,xn=new k(new he(Math.hypot(Mn,ri)+.04,gn,gn),n.iron);xn.position.set((Te+tn)*.5,(Oe+dn)*.5,Fe),xn.rotation.z=Math.atan2(ri,Mn),xn.castShadow=!0,Nt.add(xn)};ke(0,Ct+.14+Qe,pe,Et+Qe,.038),ke(0,Ct+.28,pe,Et+.14,.026),ke(pe,Et+Qe,$t,Et+Qe,.038),ke(pe,Et+.14,$t,Et+.14,.026);const en=24;for(let Te=0;Te<en;Te++){const Oe=Te/(en-1)*$t,tn=Oe<=pe?Ct+.14+Oe/pe*(Et-Ct):Et;T(Nt,.022,Qe,.022,n.iron,Oe,tn+Qe*.5,Fe)}T(Nt,.28,1.48,.28,n.c13CutStone,-.14,Ct+.38,Fe+.12,!0);const qe=Q+.04,Ze=1.12,yi=qe+Ze*.5;T(Nt,.032,.036,Ze,n.iron,-.14,Ct+.98,yi),T(Nt,.032,.032,Ze,n.iron,-.14,Ct+.12,yi);for(let Te=0;Te<8;Te++){const Oe=qe+.06+Te/7*(Ze-.12);T(Nt,.02,1.16,.02,n.iron,-.14,Ct+.42,Oe)}i.add(Nt)}return{walls:r,mainFacade:a,buildingMaxY:u,lanternRefs:l,customFocus:{x:-11.4,z:28.6,lookX:-5,lookZ:42,pitch:.24},customStyleLabel:"Arquitectura real modelada en 3D (piedra caliza, doble escalinata, balcones, buhardilla y pajar con escalera exterior)"}}function Qg(i,t,e,n,o,s,r){const[a,l]=t,[u,d]=e,h=u-a,c=d-l,f=Math.hypot(h,c);if(f<3.6||s<1)return;const g=c/f,x=-h/f,m=Math.atan2(g,x),p=Math.max(1,Math.min(3,Math.floor((f-1.6)/3.8)));for(let S=1;S<Math.min(s,3);S++){const M=n+S*2.95+.65;if(!(M+.95>o))for(let v=0;v<p;v++){const A=(v+1)/(p+1),w=new fe;w.position.set(a+h*A+g*.03,M,l+c*A+x*.03),w.rotation.y=m,T(w,1.02,1.32,.08,r.c14CutStone,0,0,.03),T(w,.78,1.06,.06,r.c14WarmSlats,0,0,.06),i.add(w)}}}function t1(i,t,e,n,o,s){const r=new fe;r.position.set(t,e,n);const a=new k(new oe(.48,.72,3.2,14),o);a.position.y=1.1,a.castShadow=!0,a.receiveShadow=!0,r.add(a);const l=new k(new oe(.42,.44,.44,12),s);l.position.y=2.86,r.add(l);const u=new k(new oe(.56,.5,.14,14),o);u.position.y=2.64,r.add(u);for(let m=0;m<6;m++){const p=m/6*Math.PI*2,S=Math.cos(p)*.47,M=Math.sin(p)*.47;for(const v of[-.42,.42]){const A=new k(new he(.08,.48,.08),o);A.position.set(S,2.86,M),A.rotation.y=-p,A.rotation.x=v,r.add(A)}}const d=new k(new oe(.78,.84,.18,14),o);d.position.y=3.16,d.castShadow=!0,r.add(d);const h=new k(new oe(.42,.78,.22,14),o);h.position.y=3.34,h.castShadow=!0,r.add(h);const c=new k(new oe(.14,.18,.24,10),o);c.position.y=3.55,r.add(c);const f=new k(new oe(.075,.12,.26,10),o);f.position.y=3.78,r.add(f);const g=new k(new sn(.13,.36,10),o);g.position.y=4.06,r.add(g);const x=new k(new on(.08,8,8),o);x.position.y=4.24,r.add(x),i.add(r)}function e1(i,t,e,n,o,s){const r=new Map;let a=null,l=null,u=-1/0;const d=t.parts.find(It=>It.id.endsWith("_part1"))||t.parts[0],h=t.parts.find(It=>It.id.endsWith("_part2")),c=t.parts.find(It=>It.id.endsWith("_part3")),f=new Set([d,h,c].filter(Boolean));let g=-1,x=-1;for(let It=0;It<d.exterior.length;It++){const qt=d.exterior[It],ue=d.exterior[(It+1)%d.exterior.length],yt=ue[0]-qt[0],Wt=ue[1]-qt[1],Yt=Math.hypot(yt,Wt);Wt/(Yt||1)<-.7&&Yt>x&&(x=Yt,g=It)}const m=d.exterior[g],p=d.exterior[(g+1)%d.exterior.length],S=p[0]-m[0],M=p[1]-m[1],v=Math.hypot(S,M),A=M/v,w=-S/v,E=e(p[0],p[1]),P=e(m[0],m[1]),y=Math.max(E,P)+9.15,_=new At({map:n.c14Stone.map,bumpMap:n.c14Stone.bumpMap,bumpScale:.14,roughness:.92,metalness:.02}),b=Yn(n.c14DarkRoof,1,1);for(const It of t.parts){const qt=It.exterior;if(!qt||qt.length<3)continue;const ue=qt.map(([Me,xe])=>e(Me,xe)),yt=Math.min(...ue),Wt=Math.max(...ue),Yt=yt-3.6;let le;f.has(It)?le=y:le=Math.min(y-.55,Wt+.35+Math.max(1,It.floors)*2.65),le>u&&(u=le),Wn(s,t.id,It);for(let Me=0;Me<qt.length;Me++){const xe=qt[Me],R=qt[(Me+1)%qt.length],K=Math.hypot(R[0]-xe[0],R[1]-xe[1]);if(K<.05)continue;const Q=It===d&&Me===g,ot=`${It.id}_e${Me}`,G=(R[1]-xe[1])/K,ut=-(R[0]-xe[0])/K,Tt=(xe[0]+R[0])*.5,Et=(xe[1]+R[1])*.5,Ct=e(Tt,Et),Xt=Je(xe,R,Yt,le,3.6,!1),Nt=new k(Xt,_);Nt.castShadow=!0,Nt.receiveShadow=!0,Nt.userData={buildingId:t.id,wallKey:ot,isMainFacade:Q},i.add(Nt),o.push(Nt);const Ft=Je(xe,R,Ct-.15,le,3.6,!0),$t=new k(Ft,new At({visible:!1}));$t.position.set(G*.04,0,ut*.04),$t.visible=!1,$t.userData={buildingId:t.id,wallKey:ot,isPhotoOverlay:!0},i.add($t);const de=new fe;if(de.userData={buildingId:t.id,wallKey:ot,isFacadeDetail:!0,isMainDetail:Q},!Q&&K>=3.6&&!(It===d&&Me===4||It===h&&(Me===1||Me===3)||It===c&&Me===2)){const me=(e(xe[0],xe[1])+e(R[0],R[1]))*.5;Qg(de,xe,R,me,le,Math.min(It.floors,3),n)}i.add(de);const pe={wallKey:ot,label:Q?`Fachada principal (Oeste) · ${K.toFixed(1).replace(".",",")} m`:Fn(G,ut,K),mesh:Nt,overlayMesh:$t,decGroup:de,width:K,height:le-(Ct-.15),midX:Tt,midZ:Et,midGroundY:Ct,nx:G,nz:ut,hasPhoto:!1,photoDataUrl:null};r.set(ot,pe),Q&&(a=pe)}}const I=a.decGroup,{placeOnFacade:U,groundAtS:F}=un(m,p,A,w,e),V=E-.3,B=y-.35,N=13,z=(B-V)/N;for(let It=0;It<N;It++){const qt=It%2===0?.44:.28,ue=V+(It+.5)*z,yt=U(.018,ue,.035);T(yt,qt,z*.86,.08,n.c14CutStone,0,0,0,!0),I.add(yt)}const X=B-V,$=U(.015,(V+B)*.5,.12),H=new k(new oe(.044,.044,X,8),n.iron);$.add(H),I.add($);const Y=U(.03,y-3.55,.05);T(Y,.05,.24,.05,n.iron,0,-.04,.04),T(Y,.04,.04,.56,n.iron,-.08,.06,.28);const dt=new k(new sn(.18,.14,4),n.iron);dt.rotation.y=Math.PI/4,dt.position.set(-.08,0,.52),Y.add(dt);const W=new At({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),rt=new k(new he(.16,.2,.16),W);rt.position.set(-.08,-.14,.52),Y.add(rt);const tt=new Si(16758880,0,18,1.7);tt.position.set(-.08,-.18,.65),Y.add(tt),I.add(Y),l={glassMat:W,light:tt};for(let It=0;It<18;It++){const qt=.04+It/17*.92,ue=U(qt,y-.28,.18);T(ue,.17,.18,.44,n.c14CutStone,0,.06,.02,!0),T(ue,.16,.14,.28,n.c14CutStone,0,-.08,-.05,!0),I.add(ue)}const it=y-4.7,St=y-1.85,bt=F(.19),xt=U(.19,bt+1.15,.03);T(xt,.22,.62,.08,n.c14CutStone,0,0,.01),T(xt,.12,.5,.09,n.belfryDark,0,0,.02),I.add(xt);const Lt=U(.14,it,.02);T(Lt,1.06,.22,.16,n.c14CutStone,0,.88,.05,!0),T(Lt,1.04,.12,.2,n.c14CutStone,0,-.84,.07,!0),T(Lt,.88,1.58,.06,n.c14WarmSlats,0,0,.03),I.add(Lt);const ct=F(.4),q=U(.4,ct,.03);T(q,1.52,2.24,.08,n.belfryDark,0,1.02,.02),T(q,.32,1.52,.26,n.c14CutStone,-.9,.72,.08,!0),T(q,.32,1.52,.26,n.c14CutStone,.9,.72,.08,!0),T(q,.42,.15,.32,n.c14CutStone,-.9,1.5,.09,!0),T(q,.42,.15,.32,n.c14CutStone,.9,1.5,.09,!0);const D=new $e;D.absarc(0,0,1.06,0,Math.PI,!1),D.lineTo(-.74,0),D.absarc(0,0,.74,Math.PI,0,!0),D.closePath();const ht=new pn(D,{depth:.26,bevelEnabled:!1,curveSegments:20}),et=new k(ht,n.c14CutStone);et.position.set(0,1.52,-.05),et.castShadow=!0,et.receiveShadow=!0,q.add(et),T(q,2.26,.18,.3,n.c14CutStone,0,2.66,.1,!0);for(const It of[-.9,.9]){T(q,.32,.16,.28,n.c14CutStone,It,2.82,.09,!0);const qt=new k(new sn(.18,.62,4),n.c14CutStone);qt.rotation.y=Math.PI/4,qt.position.set(It,3.2,.09),qt.castShadow=!0,q.add(qt);const ue=new k(new on(.055,7,7),n.c14CutStone);ue.position.set(It,3.53,.09),q.add(ue)}T(q,.34,.34,.14,n.c14CutStone,0,2.98,.08,!0),I.add(q);const ft=U(.4,it,.02);T(ft,1.4,.22,.16,n.c14CutStone,0,.92,.05,!0),T(ft,1.4,.14,.22,n.c14CutStone,0,-.88,.07,!0),T(ft,1.22,1.66,.05,n.c01WarmWood,0,0,.025),T(ft,.48,.96,.04,n.darkGlass,-.28,-.26,.042),T(ft,.48,.96,.04,n.darkGlass,.28,-.26,.042),T(ft,.06,1.04,.06,n.c01WarmWood,0,-.26,.05),T(ft,1.2,.56,.065,n.c14SageBlind,0,.5,.06),T(ft,1.22,.032,.032,n.iron,0,-.58,.11),I.add(ft);const _t=U(.4,St,.02),Ht=1.26,Dt=1.2,L=.24;T(_t,Ht,L,.14,n.c14CutStone,0,Dt*.5-L*.5,.05,!0),T(_t,Ht,L,.16,n.c14CutStone,0,-Dt*.5+L*.5,.06,!0),T(_t,L,Dt-L*2,.14,n.c14CutStone,-Ht*.5+L*.5,0,.05,!0),T(_t,L,Dt-L*2,.14,n.c14CutStone,Ht*.5-L*.5,0,.05,!0),T(_t,.78,.72,.04,n.darkGlass,0,0,.03),T(_t,.05,.72,.055,n.c01WarmWood,0,0,.048),T(_t,.78,.05,.055,n.c01WarmWood,0,0,.048),T(_t,.58,.16,.09,n.c14CutStone,0,-.92,.04),I.add(_t);const C=4,j=.5,pt=.98,gt=(pt-j)/C*v;for(let It=0;It<C;It++){const qt=j+(It+.5)/C*(pt-j),ue=F(qt),yt=U(qt,ue,.25);T(yt,gt+.06,.62,.46,_,0,.16,0,!0),T(yt,gt+.08,.1,.52,n.c14CutStone,0,.5,.02,!0),I.add(yt)}const mt=U(.77,it,.02);T(mt,1.14,.22,.16,n.c14CutStone,0,.88,.05,!0),T(mt,1.12,.12,.2,n.c14CutStone,0,-.84,.07,!0),T(mt,.96,1.58,.06,n.c14WarmSlats,0,0,.03),T(mt,.98,.032,.032,n.iron,0,-.58,.11),I.add(mt);const kt=U(.77,St-.05,.02),Ut=1.52,Ot=2.18;T(kt,.16,Ot-.25,.14,n.c14CutStone,-Ut*.5-.04,-.1,.05,!0),T(kt,.16,Ot-.25,.14,n.c14CutStone,Ut*.5+.04,-.1,.05,!0);const jt=new $e;jt.moveTo(-.88,0),jt.quadraticCurveTo(0,.34,Ut*.5+.12,0),jt.lineTo(Ut*.5+.12,.22),jt.quadraticCurveTo(0,.56,-.88,.22),jt.closePath();const wt=new k(new pn(jt,{depth:.16,bevelEnabled:!1}),n.c14CutStone);wt.position.set(0,Ot*.5-.24,-.02),wt.castShadow=!0,kt.add(wt),T(kt,Ut-.08,Ot-.12,.06,n.c14WarmSlats,0,-.06,.03),T(kt,Ut+.24,.12,.24,n.c14CutStone,0,-Ot*.5,.09,!0);const Gt=1.02,Jt=-Ot*.5+.06;T(kt,Ut+.04,.04,.04,n.iron,0,Jt+Gt,.12),T(kt,Ut+.04,.035,.035,n.iron,0,Jt+.08,.12);for(let It=0;It<11;It++){const qt=(It/10-.5)*(Ut-.08);T(kt,.024,Gt,.024,n.iron,qt,Jt+Gt*.5,.12)}I.add(kt);const ne=(m[0]-p[0])/v,zt=(m[1]-p[1])/v,st=-A,Rt=-w,Mt=[...f].flatMap(It=>It.exterior);let O=1/0,at=-1/0,J=1/0,nt=-1/0;for(const[It,qt]of Mt){const ue=It*ne+qt*zt,yt=It*st+qt*Rt;ue<O&&(O=ue),ue>at&&(at=ue),yt<J&&(J=yt),yt>nt&&(nt=yt)}const lt={cx:(O+at)*.5*ne+(J+nt)*.5*st,cz:(O+at)*.5*zt+(J+nt)*.5*Rt,ux:ne,uz:zt,vx:st,vz:Rt,lenU:at-O,lenV:nt-J};vo(i,lt,y,.44,b,_,n,-1,!1);const vt=lt.lenV*.5+.48,Pt=lt.lenU*.5+.48,Qt=Math.min(3.5,Math.max(1.5,lt.lenV*.5*.44)),Kt=(It,qt,ue)=>[lt.cx+It*ne+qt*st,ue,lt.cz+It*zt+qt*Rt],Vt=Kt(0,-vt+.02,y-.14),re=new k(new oe(.06,.06,Pt*2,8),n.iron);re.rotation.z=Math.PI/2,re.rotation.y=Math.atan2(-zt,ne),re.position.set(Vt[0],Vt[1],Vt[2]),i.add(re);const ye=-lt.lenU*.29,ae=-lt.lenV*.24,ce=Kt(ye,ae,y+Qt*.46);t1(i,ce[0],ce[1],ce[2],n.c14CutStone,n.belfryDark);const te=lt.lenU*.17,se=-lt.lenV*.22,ve=Kt(te,se,y+Qt*.5),Ee=new fe;Ee.position.set(ve[0],ve[1],ve[2]);const Bt=new k(new oe(.1,.1,2.85,10),n.c14SteelFlue);Bt.position.y=1.1,Bt.castShadow=!0,Ee.add(Bt);const ge=new k(new sn(.22,.16,10),n.c14SteelFlue);ge.position.y=2.66,Ee.add(ge),i.add(Ee);for(const It of t.parts){if(f.has(It))continue;const qt=It.exterior.map(([Wt,Yt])=>e(Wt,Yt)),ue=Math.max(...qt),yt=Math.min(y-.55,ue+.35+Math.max(1,It.floors)*2.65);$o(i,It.exterior,yt,b,3.4)}return{walls:r,mainFacade:a,buildingMaxY:u,lanternRef:l,customStyleLabel:"Arquitectura real modelada en 3D (portada de piedra y espantabrujas)"}}function n1(i,t,e,n,o,s,r){const[a,l]=t,[u,d]=e,h=u-a,c=d-l,f=Math.hypot(h,c);if(f<3.6||s<1)return;const g=c/f,x=-h/f,m=Math.atan2(g,x),p=Math.max(1,Math.min(3,Math.floor((f-1.6)/4.2)));for(let S=1;S<Math.min(s,2);S++){const M=n+S*2.85+.55;if(!(M+.9>o))for(let v=0;v<p;v++){const A=(v+1)/(p+1),w=new fe;w.position.set(a+h*A+g*.03,M,l+c*A+x*.03),w.rotation.y=m,T(w,1,1.32,.08,r.lintelStone,0,0,.03),T(w,.76,1.06,.05,r.darkTimber,0,0,.055),T(w,.6,.88,.04,r.darkGlass,0,0,.072),i.add(w)}}}function i1(i,t,e,n,o,s){const[r,a]=t,[l,u]=e,d=l-r,h=u-a,c=Math.hypot(d,h);if(c<4.5)return;const f=h/c,g=-d/c,x=Math.atan2(f,g),m=c>11?3:2;for(const p of[n+2.1,n+4.85])if(!(p+1.1>o))for(let S=0;S<m;S++){const M=(S+1)/(m+1),v=new fe;v.position.set(r+d*M+f*.03,p,a+h*M+g*.03),v.rotation.y=x,T(v,.94,1.5,.06,s.c15LightWood,0,0,.03),T(v,.76,1.32,.05,s.darkGlass,0,0,.048),T(v,.04,1.32,.06,s.c15LightWood,0,0,.06),T(v,1.08,.12,.22,s.c15SalmonPlinthMat,0,-.8,.08,!0),i.add(v)}}function Cs(i,t,e,n,o,s){const r=new fe;r.position.set(t,e,n);const a=new k(new oe(.19*o,.13*o,.28*o,8),s.c15PotClay);a.position.y=.14*o,a.castShadow=!0,r.add(a);const l=[[0,.42,0,.26],[-.14,.36,.1,.19],[.15,.38,-.06,.2],[.02,.54,.06,.17]];for(const[u,d,h,c]of l){const f=new k(new gi(c*o,0),s.c15Foliage);f.position.set(u*o,d*o,h*o),f.castShadow=!0,r.add(f)}i.add(r)}function bl(i,t,e,n){const o=new fe;T(o,.05,.28,.05,n.iron,0,-.04,.03),T(o,.04,.04,e,n.iron,t*.08,.06,e*.5);const s=new k(new he(.03,.26,.03),n.iron);s.position.set(t*.05,-.03,e*.38),s.rotation.x=.72,o.add(s);const r=t*.08,a=e-.04,l=new k(new sn(.18,.15,4),n.iron);l.rotation.y=Math.PI/4,l.position.set(r,0,a),o.add(l);const u=new At({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),d=new k(new he(.17,.23,.17),u);d.position.set(r,-.16,a),o.add(d);const h=new Si(16758880,0,18,1.7);return h.position.set(r,-.2,a+.16),o.add(h),i.add(o),{glassMat:u,light:h}}function o1(i,t,e,n,o,s){const a=t.lenU*.5+.68,l=t.lenV*.5+.68,u=Math.max(.8,a-l),d=(V,B,N)=>[t.cx+V*t.ux+B*t.vx,N,t.cz+V*t.uz+B*t.vz],h=d(-u,0,e+n),c=d(+u,0,e+n),f=d(-a,-l,e-.16),g=d(+a,-l,e-.16),x=d(-a,+l,e-.16),m=d(+a,+l,e-.16),p=Math.hypot(l,n+.16),S=a*2/3.2,M=u*2/3.2,v=l*2/3.2,A=p/2.6,w=(S-M)*.5,E=new Ne,P=new Float32Array([...f,...g,...c,...f,...c,...h,...m,...x,...h,...m,...h,...c,...x,...f,...h,...g,...m,...c]),y=new Float32Array([0,0,S,0,w+M,A,0,0,w+M,A,w,A,0,0,S,0,w+M,A,0,0,w+M,A,w,A,0,0,v,0,v*.5,A,0,0,v,0,v*.5,A]);E.setAttribute("position",new Ae(P,3)),E.setAttribute("uv",new Ae(y,2)),E.computeVertexNormals();const _=o.clone();_.side=Ye;const b=new k(E,_);b.castShadow=!0,b.receiveShadow=!0,i.add(b);const I=(V,B,N)=>{const z=new Z(...V),X=new Z(...B),$=new Z().subVectors(X,z),H=$.length(),Y=new k(new oe(N,N,H+.08,6),s.iron);Y.position.copy(z).add(X).multiplyScalar(.5),Y.quaternion.setFromUnitVectors(new Z(0,1,0),$.normalize()),i.add(Y)};I(h,c,.11),I(h,f,.075),I(h,x,.075),I(c,g,.075),I(c,m,.075),I(f,g,.065),I(x,m,.065),I(f,x,.065),I(g,m,.065);const U=new fe;U.position.set(t.cx,0,t.cz),U.rotation.y=Math.atan2(-t.uz,t.ux),T(U,t.lenU+1.24,.14,t.lenV+1.24,s.c15EaveSoffit,0,e-.1,0,!1,!0);const F=(V,B,N,z)=>{for(let X=0;X<V;X++){const H=((X+.5)/V-.5)*(B-.5),Y=new fe;N==="u"?(Y.position.set(H,e-.24,z*(t.lenV*.5+.26)),T(Y,.13,.15,.62,s.c15CorbelWood,0,.04,z*.04,!0),T(Y,.12,.14,.38,s.c15CorbelWood,0,-.09,-z*.08,!0)):(Y.position.set(z*(t.lenU*.5+.26),e-.24,H),T(Y,.62,.15,.13,s.c15CorbelWood,z*.04,.04,0,!0),T(Y,.38,.14,.12,s.c15CorbelWood,-z*.08,-.09,0,!0)),U.add(Y)}};F(15,t.lenU,"u",-1),F(15,t.lenU,"u",1),F(10,t.lenV,"v",-1),F(10,t.lenV,"v",1);for(const V of[-u+.25,u-.25]){const B=new fe;B.position.set(V,e+n-.25,0),T(B,.72,1.75,.62,s.darkTimber,0,.65,0,!0),T(B,.78,.28,.68,s.belfryDark,0,1.38,0);const N=new k(new sn(.62,.36,4),s.iron);N.rotation.y=Math.PI/4,N.scale.set(1.15,1,.95),N.position.y=1.66,N.castShadow=!0,B.add(N),U.add(B)}i.add(U)}function oo(i,t,e,n,o,s=!0){T(i,t,e,.04,o.c15LightWood,0,0,.025);const r=t-.14,a=e-.14;if(T(i,r,a,.032,o.darkGlass,0,0,.042),T(i,.04,a,.04,o.c15LightWood,0,0,.056),T(i,r,.035,.04,o.c15LightWood,0,-.05,.056),n>0){const l=a*n;T(i,r+.02,l,.045,o.c15RolledBlind,0,a*.5-l*.5,.062)}s&&T(i,t+.12,.1,.16,o.c15SalmonPlinthMat,0,-e*.5-.04,.06,!0)}function s1(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let u=-1/0;const d=t.parts.find(yt=>yt.id.endsWith("_part1"))||t.parts[0];t.parts.find(yt=>yt.id.endsWith("_part2"));const h=t.parts.find(yt=>yt.id.endsWith("_part3")),c=t.parts.find(yt=>yt.id.endsWith("_part4")),f=t.parts.find(yt=>yt.id.endsWith("_part5")),g=t.parts.find(yt=>yt.id.endsWith("_part6")),x=new At({map:n.c15SalmonPlinth.map,bumpMap:n.c15SalmonPlinth.bumpMap,bumpScale:.1,roughness:.9,metalness:.01}),m={...n,c15SalmonPlinthMat:x},p=new At({map:n.c15IvoryStucco.map,bumpMap:n.c15IvoryStucco.bumpMap,bumpScale:.04,roughness:.88,metalness:.01}),S=Yn(n.c14DarkRoof,1,1),M=n.stones[1],v=new At({map:M.map,bumpMap:M.bumpMap,bumpScale:.09,roughness:.92,metalness:.02}),A=Yn(n.roofs[0],1,1);let w=-1,E=-1,P=-1,y=-1;for(let yt=0;yt<d.exterior.length;yt++){const Wt=d.exterior[yt],Yt=d.exterior[(yt+1)%d.exterior.length],le=Yt[0]-Wt[0],Me=Yt[1]-Wt[1],xe=Math.hypot(le,Me),R=Me/(xe||1),K=-le/(xe||1);R>.7&&xe>E&&(E=xe,w=yt),K<-.7&&xe>y&&(y=xe,P=yt)}const _=d.exterior[w],b=d.exterior[(w+1)%d.exterior.length],I=(b[1]-_[1])/E,U=-(b[0]-_[0])/E,F=d.exterior[P],V=d.exterior[(P+1)%d.exterior.length],B=(V[1]-F[1])/y,N=-(V[0]-F[0])/y,z=e(b[0],b[1]),X=e(_[0],_[1]),$=Math.max(z,X)+.36,H=$+6.35,Y=$+3.16,W=Math.min(...d.exterior.map(([yt,Wt])=>e(yt,Wt)))-3.6;{const yt=d.exterior;u=Math.max(u,H),Wn(s,t.id,{exterior:yt,holes:[]});for(let Wt=0;Wt<yt.length;Wt++){const Yt=yt[Wt],le=yt[(Wt+1)%yt.length],Me=Math.hypot(le[0]-Yt[0],le[1]-Yt[1]);if(Me<.05)continue;const xe=Wt===w,R=Wt===P,K=`${d.id}_e${Wt}`,Q=(le[1]-Yt[1])/Me,ot=-(le[0]-Yt[0])/Me,G=(Yt[0]+le[0])*.5,ut=(Yt[1]+le[1])*.5,Tt=e(G,ut),Et=Je(Yt,le,W,H,3.6,!1),Ct=new k(Et,p);Ct.castShadow=!0,Ct.receiveShadow=!0,Ct.userData={buildingId:t.id,wallKey:K,isMainFacade:xe},i.add(Ct),o.push(Ct);const Xt=Je(Yt,le,Tt-.15,H,3.6,!0),Nt=new k(Xt,new At({visible:!1}));Nt.position.set(Q*.04,0,ot*.04),Nt.visible=!1,Nt.userData={buildingId:t.id,wallKey:K,isPhotoOverlay:!0},i.add(Nt);const Ft=new fe;if(Ft.userData={buildingId:t.id,wallKey:K,isFacadeDetail:!0,isMainDetail:xe},!xe&&!R&&Me>=4.5){const de=un(Yt,le,Q,ot,e),pe=15.22,we=Math.min(e(Yt[0],Yt[1]),e(le[0],le[1]))-.5,me=de.placeOnFacade(.5,(pe+we)*.5,.055);T(me,Me+.08,pe-we,.09,x,0,0,0),Ft.add(me);const ee=(e(Yt[0],Yt[1])+e(le[0],le[1]))*.5;i1(Ft,Yt,le,ee,H,m)}i.add(Ft);const $t={wallKey:K,label:xe?`Fachada principal (Este) · ${Me.toFixed(1).replace(".",",")} m`:R?`Cara Norte · ${Me.toFixed(1).replace(".",",")} m`:Fn(Q,ot,Me),mesh:Ct,overlayMesh:Nt,decGroup:Ft,width:Me,height:H-(Tt-.15),midX:G,midZ:ut,midGroundY:Tt,nx:Q,nz:ot,hasPhoto:!1,photoDataUrl:null};r.set(K,$t),xe&&(a=$t)}}const rt=(V[0]-F[0])/y,tt=(V[1]-F[1])/y,it=-B,St=-N;let bt=1/0,xt=-1/0,Lt=1/0,ct=-1/0;for(const[yt,Wt]of d.exterior){const Yt=yt*rt+Wt*tt,le=yt*it+Wt*St;Yt<bt&&(bt=Yt),Yt>xt&&(xt=Yt),le<Lt&&(Lt=le),le>ct&&(ct=le)}const q={cx:(bt+xt)*.5*rt+(Lt+ct)*.5*it,cz:(bt+xt)*.5*tt+(Lt+ct)*.5*St,ux:rt,uz:tt,vx:it,vz:St,lenU:xt-bt,lenV:ct-Lt};o1(i,q,H,3.25,S,m);const D=a.decGroup,ht=un(_,b,I,U,e),et=E*.96,ft=1.9,_t=2.4,Ht=ht.placeOnFacade(.48,$-_t*.5,ft*.5);T(Ht,et,_t,ft,n.c15PorchConcrete,0,0,0,!0,!0),T(Ht,et+.08,.1,ft+.08,n.lintelStone,0,_t*.5-.04,0,!0,!0),D.add(Ht);const Dt=ht.placeOnFacade(.23,$,ft);for(let yt=0;yt<3;yt++){const Wt=-(yt+1)*.17+.08,Yt=.22+yt*.32;T(Dt,2.05,.24,.36,n.c15PorchConcrete,0,Wt,Yt,!0,!0)}D.add(Dt);const L=ht.placeOnFacade(.925,$-.25,ft*.65);T(L,.98,.72,.98,v,0,0,0,!0,!0),Cs(L,0,.3,0,1.35,m),D.add(L);for(const[yt,Wt,Yt]of[[.13,ft-.25,1],[.33,ft-.25,1.08],[.83,ft-.3,1.15]]){const le=ht.placeOnFacade(yt,$,Wt);Cs(le,0,0,0,Yt,m),D.add(le)}const C=ht.placeOnFacade(.59,$,.42);T(C,1.32,.06,.42,n.c15LightWood,0,.46,0,!0),T(C,1.32,.42,.05,n.c15LightWood,0,.74,-.18,!0);for(const yt of[-.56,.56])T(C,.06,.48,.4,n.iron,yt,.24,0,!0),T(C,.05,.38,.05,n.iron,yt,.62,-.17);D.add(C);const j=Y-.22-$,pt=.94,gt=j-pt-.22;for(const yt of[.06,.4]){const Wt=ht.placeOnFacade(yt,$,1.56);T(Wt,.44,pt,.44,x,0,pt*.5,0,!0,!0),T(Wt,.5,.08,.5,x,0,pt-.04,0,!0),T(Wt,.38,.08,.38,n.c15ColumnWhite,0,pt+.04,0,!0);const Yt=new k(new oe(.145,.165,gt,16),n.c15ColumnWhite);Yt.position.y=pt+.08+gt*.5,Yt.castShadow=!0,Yt.receiveShadow=!0,Wt.add(Yt),T(Wt,.36,.08,.36,n.c15ColumnWhite,0,pt+.08+gt+.04,0,!0),T(Wt,.42,.09,.42,n.c15ColumnWhite,0,pt+.08+gt+.11,0,!0),D.add(Wt)}const mt=E*.94,kt=1.72,Ut=ht.placeOnFacade(.48,Y-.12,kt*.5);T(Ut,mt,.24,kt,x,0,0,0,!0,!0),T(Ut,mt-.08,.05,kt-.08,n.c15ColumnWhite,0,-.13,0);const Ot=.98,jt=.12+Ot,wt=.2,Gt=kt*.5-.06;T(Ut,mt-.04,.042,.042,n.iron,0,jt,Gt),T(Ut,mt-.04,.032,.032,n.iron,0,wt,Gt),T(Ut,mt-.04,.025,.025,n.iron,0,jt-.14,Gt);const Jt=42;for(let yt=0;yt<Jt;yt++){const Wt=(yt/(Jt-1)-.5)*(mt-.12);T(Ut,.022,Ot,.022,n.iron,Wt,.12+Ot*.5,Gt)}for(const yt of[-(mt*.5-.04),mt*.5-.04]){T(Ut,.04,.042,kt-.08,n.iron,yt,jt,0),T(Ut,.032,.032,kt-.08,n.iron,yt,wt,0);for(let Wt=0;Wt<7;Wt++){const Yt=(Wt/6-.5)*(kt-.14);T(Ut,.022,Ot,.022,n.iron,yt,.12+Ot*.5,Yt)}}D.add(Ut);const ne=ht.placeOnFacade(.18,$+1.58,.02);oo(ne,.94,1.66,0,m,!0),Cs(ne,-.22,-.82,.16,.52,m),D.add(ne);const zt=1.22,st=1.82,Rt=ht.placeOnFacade(.46,$,.02),Mt=new $e;Mt.moveTo(-zt*.5,0),Mt.lineTo(-zt*.5,st),Mt.absarc(0,st,zt*.5,Math.PI,0,!0),Mt.lineTo(zt*.5,0),Mt.closePath();const O=new k(new pn(Mt,{depth:.06,bevelEnabled:!1,curveSegments:16}),n.c15PaleDoor);O.position.z=.01,Rt.add(O);const at=new $e;at.moveTo(-zt*.44,st+.04),at.absarc(0,st+.04,zt*.44,Math.PI,0,!0),at.closePath();const J=new k(new Nn(at,14),n.darkGlass);J.position.z=.075,Rt.add(J),T(Rt,zt+.3,.09,.24,n.lintelStone,0,.04,.1,!0),D.add(Rt);const nt=ht.placeOnFacade(.56,$+1.48,.04);T(nt,.24,.32,.12,n.iron,0,0,.05,!0),T(nt,.28,.18,.03,n.c15NumberPlaque,0,.42,.01),D.add(nt);const lt=ht.placeOnFacade(.72,$+1.58,.02);oo(lt,1.04,1.72,0,m,!0),Cs(lt,.2,-.84,.16,.54,m),D.add(lt);const vt=ht.placeOnFacade(.91,$+2.22,.04);T(vt,.68,.34,.04,n.c15NamePlaque,0,0,.015),D.add(vt);const Pt=[{s:.19,w:1.06,h:2.16,blind:.58},{s:.45,w:1.1,h:2.16,blind:.45},{s:.75,w:1.28,h:2.22,blind:.72}];for(const yt of Pt){const Wt=ht.placeOnFacade(yt.s,Y+yt.h*.5,.02);oo(Wt,yt.w,yt.h,yt.blind,m,!1),D.add(Wt)}const Kt=r.get(`${d.id}_e4`).decGroup,Vt=un(F,V,B,N,e),re=14.08,ye=15.22,ae=Math.min(e(F[0],F[1]),e(V[0],V[1]))-.6,ce=Vt.placeOnFacade(.5,(re+ae)*.5,.065);T(ce,y+.12,re-ae,.13,v,0,0,0,!1,!0),Kt.add(ce);const te=Vt.placeOnFacade(.5,(ye+re)*.5,.035);T(te,y+.08,ye-re,.07,x,0,0,0,!1,!0),T(te,y+.1,.06,.095,x,0,(ye-re)*.5+.02,.01),Kt.add(te);for(const yt of[.25,.75]){const Wt=Vt.placeOnFacade(yt,16.35,.02);oo(Wt,.84,1.66,0,m,!1),Kt.add(Wt);const Yt=Vt.placeOnFacade(yt,18.72,.02);oo(Yt,1.04,2.02,.35,m,!1),T(Yt,1.26,.15,.36,x,0,-1.06,.18,!0);const le=.96,Me=-.98,xe=.32;T(Yt,1.2,.038,.038,n.iron,0,Me+le,xe),T(Yt,1.2,.03,.03,n.iron,0,Me+.08,xe);for(let R=0;R<9;R++){const K=(R/8-.5)*1.1;if(T(Yt,.022,le,.022,n.iron,K,Me+le*.5,xe),R%2===1&&R<8){const Q=new k(new vi(.065,.011,6,10),n.iron);Q.position.set(K,Me+le*.5,xe),Yt.add(Q)}}for(const R of[-.58,.58])T(Yt,.03,.036,.32,n.iron,R,Me+le,.16),T(Yt,.028,.028,.32,n.iron,R,Me+.08,.16);Kt.add(Yt)}const se=Vt.placeOnFacade(.5,17.55,.02),ve=.66,Ee=.88,Bt=new $e;Bt.moveTo(-ve*.5,-Ee*.5),Bt.lineTo(-ve*.5,Ee*.5),Bt.absarc(0,Ee*.5,ve*.5,Math.PI,0,!0),Bt.lineTo(ve*.5,-Ee*.5),Bt.closePath();const ge=new k(new pn(Bt,{depth:.06,bevelEnabled:!1,curveSegments:14}),n.darkGlass);ge.position.z=.02,se.add(ge),T(se,.86,.24,.3,x,0,-Ee*.5-.14,.14,!0),T(se,.92,.06,.34,x,0,-Ee*.5-.04,.15,!0),Kt.add(se);const It=Vt.placeOnFacade(.5,19.65,.02);oo(It,.66,.86,.25,m,!1),T(It,.84,.22,.28,x,0,-.54,.13,!0),T(It,.9,.06,.32,x,0,-.44,.14,!0),Kt.add(It);const qt=Vt.placeOnFacade(.025,H-2.3,.04);l.push(bl(qt,-1,.62,m)),Kt.add(qt);const ue=Vt.placeOnFacade(.97,H-2.5,.04);l.push(bl(ue,1,.58,m)),Kt.add(ue);for(const yt of[h,c,f,g].filter(Boolean)){const Wt=yt.exterior;if(!Wt||Wt.length<3)continue;const Yt=Wt.map(([K,Q])=>e(K,Q)),le=Math.min(...Yt),Me=Math.max(...Yt),xe=le-3.6,R=Me+.4+Math.max(1,yt.floors)*2.8;R>u&&(u=R),Wn(s,t.id,yt);for(let K=0;K<Wt.length;K++){const Q=Wt[K],ot=Wt[(K+1)%Wt.length],G=Math.hypot(ot[0]-Q[0],ot[1]-Q[1]);if(G<.05)continue;const ut=`${yt.id}_e${K}`,Tt=(ot[1]-Q[1])/G,Et=-(ot[0]-Q[0])/G,Ct=(Q[0]+ot[0])*.5,Xt=(Q[1]+ot[1])*.5,Nt=e(Ct,Xt),Ft=Je(Q,ot,xe,R,3.5,!1),$t=new k(Ft,v);$t.castShadow=!0,$t.receiveShadow=!0,$t.userData={buildingId:t.id,wallKey:ut,isMainFacade:!1},i.add($t),o.push($t);const de=Je(Q,ot,Nt-.15,R,3.5,!0),pe=new k(de,new At({visible:!1}));pe.position.set(Tt*.035,0,Et*.035),pe.visible=!1,pe.userData={buildingId:t.id,wallKey:ut,isPhotoOverlay:!0},i.add(pe);const we=new fe;if(we.userData={buildingId:t.id,wallKey:ut,isFacadeDetail:!0,isMainDetail:!1},yt===c&&G>=3.8){const me=(e(Q[0],Q[1])+e(ot[0],ot[1]))*.5;n1(we,Q,ot,me,R,yt.floors,m)}if(yt===g&&K===2){const me=un(Q,ot,Tt,Et,e),ee=me.groundAtS(.5),Ue=me.placeOnFacade(.5,ee,.03);T(Ue,2.55,.24,.16,n.darkTimber,0,2.85,.05,!0),T(Ue,2.25,2.85,.09,n.belfryDark,0,1.35,.03),we.add(Ue)}i.add(we),r.set(ut,{wallKey:ut,label:Fn(Tt,Et,G),mesh:$t,overlayMesh:pe,decGroup:we,width:G,height:R-(Nt-.15),midX:Ct,midZ:Xt,midGroundY:Nt,nx:Tt,nz:Et,hasPhoto:!1,photoDataUrl:null})}if(yt===c||yt===g){const K=yt===c?[Wt[3],Wt[4]]:[Wt[1],Wt[2]],Q=K[1][0]-K[0][0],ot=K[1][1]-K[0][1],G=Math.hypot(Q,ot)||1,ut=Q/G,Tt=ot/G,Et=-Tt,Ct=ut;let Xt=1/0,Nt=-1/0,Ft=1/0,$t=-1/0;for(const[pe,we]of Wt){const me=pe*ut+we*Tt,ee=pe*Et+we*Ct;me<Xt&&(Xt=me),me>Nt&&(Nt=me),ee<Ft&&(Ft=ee),ee>$t&&($t=ee)}const de={cx:(Xt+Nt)*.5*ut+(Ft+$t)*.5*Et,cz:(Xt+Nt)*.5*Tt+(Ft+$t)*.5*Ct,ux:ut,uz:Tt,vx:Et,vz:Ct,lenU:Nt-Xt,lenV:$t-Ft};vo(i,de,R,.44,A,v,n,-1,!1)}else $o(i,Wt,R,A,3.2)}return{walls:r,mainFacade:a,buildingMaxY:Math.max(u,H+3.4),lanternRefs:l,customFocus:{x:-36.5,z:11.5,lookX:-50.5,lookZ:22,pitch:.14},customStyleLabel:"Arquitectura real modelada en 3D (Casa Tomás: porche con columnas, balcón corrido y cubierta a 4 aguas)"}}const v0={"C-01":Og,"C-02":Vg,"C-12":$g,"C-13":jg,"C-14":e1,"C-15":s1};function r1(i){return!!(i&&v0[i.id])}function a1(i,t,e,n,o,s){return v0[t.id](i,t,e,n,o,s)}function c1(i){let t=0;for(let e=0;e<i.length;e++){const[n,o]=i[e],[s,r]=i[(e+1)%i.length];t+=n*r-s*o}return Math.abs(t)*.5}function Tl(i,t,e){let n=!1;for(let o=0,s=e.length-1;o<e.length;s=o++){const[r,a]=e[o],[l,u]=e[s];a>t!=u>t&&i<(l-r)*(t-a)/(u-a||1e-12)+r&&(n=!n)}return n}function El(i,t,e,n,o,s){const r=o-e,a=s-n,l=r*r+a*a;if(l<1e-9)return Math.hypot(i-e,t-n);const u=Math.max(0,Math.min(1,((i-e)*r+(t-n)*a)/l));return Math.hypot(i-(e+u*r),t-(n+u*a))}function l1(i){let t=-1,e=1,n=0;for(let g=0;g<i.length;g++){const[x,m]=i[g],[p,S]=i[(g+1)%i.length],M=p-x,v=S-m,A=Math.hypot(M,v);A>t&&(t=A,e=M/A,n=v/A)}const o=-n,s=e;let r=1/0,a=-1/0,l=1/0,u=-1/0;for(const[g,x]of i){const m=g*e+x*n,p=g*o+x*s;m<r&&(r=m),m>a&&(a=m),p<l&&(l=p),p>u&&(u=p)}const d=a-r,h=u-l,c=(r+a)*.5*e+(l+u)*.5*o,f=(r+a)*.5*n+(l+u)*.5*s;return h>d?{cx:c,cz:f,ux:o,uz:s,vx:-e,vz:-n,lenU:h,lenV:d,area:d*h}:{cx:c,cz:f,ux:e,uz:n,vx:o,vz:s,lenU:d,lenV:h,area:d*h}}function Or(i,t,e,n,o=3.5,s=!1){const[r,a]=i,[l,u]=t,d=Math.hypot(l-r,u-a),h=n-e,c=new Ne,f=new Float32Array([r,e,a,r,n,a,l,n,u,r,e,a,l,n,u,l,e,u]),g=s?1:d/o,x=s?1:h/o,m=s?new Float32Array([1,0,1,1,0,1,1,0,0,1,0,0]):new Float32Array([0,0,0,x,g,x,0,0,g,x,g,0]);return c.setAttribute("position",new Ae(f,3)),c.setAttribute("uv",new Ae(m,2)),c.computeVertexNormals(),c}function Al(i,t,e){let n="Norte";return Math.abs(i)>Math.abs(t)?n=i>0?"Este":"Oeste":n=t<0?"Norte":"Sur",`Cara ${n} · ${e.toFixed(1).replace(".",",")} m`}function u1(i,t,e,n,o,s,r,a){const u=t.lenU*.5+.42,d=t.lenV*.5+.42,h=Math.min(3.4,Math.max(1.25,t.lenV*.5*n)),c=(rt,tt,it)=>[t.cx+rt*t.ux+tt*t.vx,it,t.cz+rt*t.uz+tt*t.vz],f=c(-u,0,e+h),g=c(+u,0,e+h),x=c(-u,-d,e-.16),m=c(+u,-d,e-.16),p=c(-u,+d,e-.16),S=c(+u,+d,e-.16),M=Math.hypot(d,h+.16),v=u*2/3.2,A=M/2.6,w=new Ne,E=new Float32Array([...x,...m,...g,...x,...g,...f,...S,...p,...f,...S,...f,...g]),P=new Float32Array([0,0,v,0,v,A,0,0,v,A,0,A,0,0,v,0,v,A,0,0,v,A,0,A]);w.setAttribute("position",new Ae(E,3)),w.setAttribute("uv",new Ae(P,2)),w.computeVertexNormals();const y=new k(w,o);y.material.side=Ye,y.castShadow=!0,y.receiveShadow=!0,i.add(y);const _=new oe(.11,.11,u*2+.12,6);_.rotateZ(Math.PI/2);const b=new k(_,r.darkTimber);b.position.set(t.cx,e+h+.04,t.cz),b.rotation.y=Math.atan2(-t.uz,t.ux),i.add(b);const I=t.lenU*.5-.02,U=t.lenV*.5,F=c(-I,-U,e),V=c(-I,+U,e),B=c(-I,0,e+h),N=c(+I,+U,e),z=c(+I,-U,e),X=c(+I,0,e+h),$=new Ne,H=new Float32Array([...V,...F,...B,...z,...N,...X]),Y=new Float32Array([0,0,U*2/3.5,0,U/3.5,h/3.5,0,0,U*2/3.5,0,U/3.5,h/3.5]);$.setAttribute("position",new Ae(H,3)),$.setAttribute("uv",new Ae(Y,2)),$.computeVertexNormals();const dt=s.clone();dt.side=Ye;const W=new k($,dt);if(W.castShadow=!0,W.receiveShadow=!0,i.add(W),a){const rt=c(t.lenU*.22,t.lenV*.16,e+h*.65),tt=new fe;tt.position.set(rt[0],rt[1],rt[2]);const it=new k(new oe(.42,.48,2.25,10),r.lintelStone);it.position.y=.9,it.castShadow=!0,tt.add(it);const St=new k(new sn(.62,.72,10),o);St.position.y=2.3,St.castShadow=!0,tt.add(St);const bt=new k(new on(.11,7,7),r.lintelStone);bt.position.y=2.7,tt.add(bt),i.add(tt)}}function d1(i,t,e,n,o,s){const r=new $e;t.forEach(([f,g],x)=>{x===0?r.moveTo(f,-g):r.lineTo(f,-g)}),r.closePath();for(const f of e){const g=new Gs;f.forEach(([x,m],p)=>{p===0?g.moveTo(x,-m):g.lineTo(x,-m)}),g.closePath(),r.holes.push(g)}const a=new pn(r,{depth:.36,bevelEnabled:!0,bevelThickness:.14,bevelSize:.28,bevelSegments:2});a.rotateX(-Math.PI/2);const l=a.attributes.position,u=a.attributes.uv;for(let f=0;f<l.count;f++)u.setXY(f,l.getX(f)/3.4,l.getZ(f)/3.4);u.needsUpdate=!0;const d=new k(a,o);d.position.y=n-.04,d.castShadow=!0,d.receiveShadow=!0,i.add(d);const h=new pn(r,{depth:.16,bevelEnabled:!0,bevelThickness:.02,bevelSize:.18,bevelSegments:1});h.rotateX(-Math.PI/2);const c=new k(h,s.darkTimber);c.position.y=n-.14,i.add(c)}function h1(i,t,e,n,o,s,r,a,l,u){const[d,h]=t,[c,f]=e,g=c-d,x=f-h,m=Math.hypot(g,x);if(m<3.4)return;const p=x/m,S=-g/m,M=Math.atan2(p,S),v=(E,P,y=.05)=>{const _=d+g*E+p*y,b=h+x*E+S*y,I=new fe;return I.position.set(_,P,b),I.rotation.y=M,I};if(r){const E=v(.5,n,.04),P=u?1.85:1.15,y=u?2.75:2.15,_=P+.44,b=new k(new he(_,y+.18,.24),a.lintelStone);b.position.set(0,(y+.18)*.5-.15,.04),E.add(b);const I=new k(new oe(_*.5,_*.5,.24,14,1,!1,0,Math.PI),a.lintelStone);I.rotation.z=Math.PI/2,I.rotation.x=Math.PI/2,I.position.set(0,y-.02,.04),E.add(I);const U=new k(new he(P,y-.05,.08),a.oakDoor);U.position.set(0,(y-.05)*.5-.15,.15),E.add(U);const F=new k(new oe(P*.5,P*.5,.08,12,1,!1,0,Math.PI),a.oakDoor);F.rotation.z=Math.PI/2,F.rotation.x=Math.PI/2,F.position.set(0,y-.16,.15),E.add(F),i.add(E)}if(u||s<1)return;const A=Math.max(1,Math.min(4,Math.floor((m-1.4)/3.4))),w=Math.min(s,4);for(let E=1;E<w;E++){const P=n+E*2.85+.55;if(!(P+.85>o))for(let y=0;y<A;y++){const _=(y+1)/(A+1),b=v(_,P,.04),I=.82,U=1.18,F=new k(new he(I+.24,.12,.24),a.lintelStone);F.position.set(0,-U*.5-.04,.08),b.add(F);const V=new k(new he(I+.28,.16,.2),a.lintelStone);V.position.set(0,U*.5+.06,.05),b.add(V);const B=new k(new he(I,U,.06),a.darkGlass);B.position.set(0,0,.03),b.add(B);const N=new k(new he(.05,U,.09),a.darkTimber);N.position.set(0,0,.05),b.add(N);const z=new k(new he(I,.05,.09),a.darkTimber);z.position.set(0,.12,.05),b.add(z);const X=.32,$=new k(new he(X,U-.04,.05),l);$.position.set(-I*.5-X*.5-.02,0,.07),b.add($);const H=new k(new he(X,U-.04,.05),l);if(H.position.set(I*.5+X*.5+.02,0,.07),b.add(H),r&&E===1&&y===Math.floor(A/2)){const Y=new k(new he(1.7,.1,.65),a.lintelStone);Y.position.set(0,-U*.5-.08,.32),b.add(Y);const dt=new k(new he(1.7,.05,.05),a.iron);dt.position.set(0,-U*.5+.78,.6),b.add(dt);for(let tt=-3;tt<=3;tt++){const it=new k(new he(.035,.86,.035),a.iron);it.position.set(tt*.25,-U*.5+.35,.6),b.add(it)}const W=new k(new he(.04,.05,.6),a.iron);W.position.set(-.83,-U*.5+.78,.32),b.add(W);const rt=W.clone();rt.position.x=.83,b.add(rt)}i.add(b)}}}function f1(i,t,e,n){const r=t.cx-t.ux*(t.lenU*.42),a=t.cz-t.uz*(t.lenU*.42),l=new fe;l.position.set(r,e-2,a),l.rotation.y=Math.atan2(-t.uz,t.ux);const u=n.churchStone.map.clone(),d=n.churchStone.bumpMap.clone();u.repeat.set(1.3,4),d.repeat.set(1.3,4),u.needsUpdate=!0,d.needsUpdate=!0;const h=new At({map:u,bumpMap:d,bumpScale:.09,roughness:.9}),c=new k(new he(4.3,13.8+2,4.3),h);c.position.y=(13.8+2)*.5,c.castShadow=!0,c.receiveShadow=!0,l.add(c);const f=new k(new he(4.3+.32,.28,4.3+.32),n.lintelStone);f.position.y=13.8-1.15,l.add(f);const g=13.8+.25;for(let M=0;M<4;M++){const v=new fe;v.rotation.y=M*Math.PI/2;for(const A of[-.82,.82]){const w=new k(new he(.92,1.55,.14),n.belfryDark);w.position.set(A,g,4.3*.5+.02),v.add(w);const E=new k(new oe(.46,.46,.14,10,1,!1,0,Math.PI),n.belfryDark);E.rotation.z=Math.PI/2,E.rotation.x=Math.PI/2,E.position.set(A,g+.77,4.3*.5+.02),v.add(E)}l.add(v)}const x=Yn(n.roofs[0],2,2),m=new k(new sn(4.3*.79,4.4,4),x);m.rotation.y=Math.PI/4,m.position.y=13.8+2+2.2-.12,m.castShadow=!0,l.add(m);const p=new k(new he(.11,1.65,.11),n.iron);p.position.y=13.8+2+4.4+.45,l.add(p);const S=new k(new he(.95,.11,.11),n.iron);S.position.y=13.8+2+4.4+.8,l.add(S),i.add(l)}function p1(i,t,e,n){const o=new fe;o.name="village_buildings",i.add(o);const s=new Map,r=[],a=[],l=[];for(const u of t.buildings){const d=new fe;d.name=`building_${u.id}`,d.userData={buildingId:u.id};let h=null,c=new Map,f=-1/0,g=null,x=null;if(r1(u)){const A=a1(d,u,e,n,r,a);c=A.walls,h=A.mainFacade,f=A.buildingMaxY,g=A.customStyleLabel,x=A.customFocus||null,A.lanternRef&&l.push(A.lanternRef),A.lanternRefs&&l.push(...A.lanternRefs)}else{const A=u.isChurch?n.churchStone:n.stones[u.stoneVariant%n.stones.length],w=n.roofs[u.roofVariant%n.roofs.length],E=n.shutterColors[u.stoneVariant%n.shutterColors.length],P=[...u.parts].sort((y,_)=>{if(u.isChurch)return _.area-y.area;const b=y.floors*100+y.area;return _.floors*100+_.area-b})[0];for(const y of u.parts){const _=y.exterior;if(!_||_.length<3)continue;const b=_.map(([$,H])=>e($,H)),I=Math.min(...b),U=Math.max(...b),F=b.reduce(($,H)=>$+H,0)/b.length,V=I-3.6;let B,N=!0;if(u.isChurch)B=F+6.8;else if(y.floors===0)B=U+1.35,N=!1;else if(u.condition==="declined")B=F+Math.max(2.1,y.floors*2.05),N=!1;else{const $=u.use==="2_agriculture"||u.use==="3_industrial"?2.65:2.95;B=U+.4+y.floors*$}B>f&&(f=B),a.push({buildingId:u.id,exterior:_,holes:y.holes||[],minX:Math.min(..._.map($=>$[0])),maxX:Math.max(..._.map($=>$[0])),minZ:Math.min(..._.map($=>$[1])),maxZ:Math.max(..._.map($=>$[1]))});let z=-1;if(y===P&&y.floors>=1&&u.condition!=="declined"){if(u.entrance){let $=1/0;for(let H=0;H<_.length;H++){const Y=_[H],dt=_[(H+1)%_.length];if(Math.hypot(dt[0]-Y[0],dt[1]-Y[1])<2.2)continue;const rt=El(u.entrance[0],u.entrance[1],Y[0],Y[1],dt[0],dt[1]);rt<$&&($=rt,z=H)}}if(z===-1){let $=-1;for(let H=0;H<_.length;H++){const Y=_[H],dt=_[(H+1)%_.length],W=Math.hypot(dt[0]-Y[0],dt[1]-Y[1]);W>$&&($=W,z=H)}}}const X=new At({map:A.map,bumpMap:A.bumpMap,bumpScale:.08,roughness:.92,metalness:.02});for(let $=0;$<_.length;$++){const H=_[$],Y=_[($+1)%_.length],dt=Math.hypot(Y[0]-H[0],Y[1]-H[1]);if(dt<.05)continue;const W=$===z,rt=`${y.id}_e${$}`,tt=(Y[1]-H[1])/dt,it=-(Y[0]-H[0])/dt,St=(H[0]+Y[0])*.5,bt=(H[1]+Y[1])*.5,xt=e(St,bt),Lt=Or(H,Y,V,B,3.5,!1),ct=new k(Lt,X);ct.castShadow=!0,ct.receiveShadow=!0,ct.userData={buildingId:u.id,wallKey:rt,isMainFacade:W},d.add(ct),r.push(ct);const q=Or(H,Y,xt-.15,B,3.5,!0),D=new k(q,new At({visible:!1}));D.position.set(tt*.035,0,it*.035),D.visible=!1,D.userData={buildingId:u.id,wallKey:rt,isPhotoOverlay:!0},d.add(D);const ht=new fe;if(ht.userData={buildingId:u.id,wallKey:rt,isFacadeDetail:!0,isMainDetail:W},y.floors>=1&&u.condition!=="declined"&&dt>=3.4){const ft=(e(H[0],H[1])+e(Y[0],Y[1]))*.5;h1(ht,H,Y,ft,B,y.floors,W,n,E,u.isChurch)}d.add(ht);const et={wallKey:rt,label:W?`Fachada principal · ${Al(tt,it,dt)}`:Al(tt,it,dt),mesh:ct,overlayMesh:D,decGroup:ht,width:dt,height:B-(xt-.15),midX:St,midZ:bt,midGroundY:xt,nx:tt,nz:it,hasPhoto:!1,photoDataUrl:null};c.set(rt,et),W&&(h=et)}for(const $ of y.holes||[])for(let H=0;H<$.length;H++){const Y=$[H],dt=$[(H+1)%$.length];if(Math.hypot(dt[0]-Y[0],dt[1]-Y[1])<.05)continue;const W=Or(Y,dt,V,B,3.5,!1),rt=new k(W,X);rt.castShadow=!0,rt.receiveShadow=!0,rt.userData={buildingId:u.id},d.add(rt),r.push(rt)}if(N){const $=l1(_),H=c1(_),Y=$.area>0?H/$.area:0,dt=Yn(w,1,1);if((!y.holes||y.holes.length===0)&&Y>.72){const W=u.isChurch?.62:.44,rt=!u.isChurch&&y===P&&u.use==="1_residential";u1(d,$,B,W,dt,X,n,rt)}else d1(d,_,y.holes||[],B,dt,n);u.isChurch&&y===P&&f1(d,$,F,n)}else{const $=new $e;_.forEach(([dt,W],rt)=>{rt===0?$.moveTo(dt,-W):$.lineTo(dt,-W)}),$.closePath();const H=new Nn($);H.rotateX(-Math.PI/2);const Y=new k(H,n.lintelStone);Y.position.y=B+.02,Y.receiveShadow=!0,d.add(Y)}}}const m=new Mi().setFromObject(d),p=new Z,S=new Z;m.getSize(p),m.getCenter(S);const M=new od(new he(p.x+.65,p.y+.65,p.z+.65)),v=new Wu(M,n.highlightLineMat);v.position.copy(S),v.visible=!1,i.add(v),o.add(d),s.set(u.id,{data:u,group:d,highlightMesh:v,walls:c,mainFacade:h,customStyleLabel:g,customFocus:x,centerX:S.x,centerZ:S.z,topY:f})}return{buildingsGroup:o,buildingsMap:s,clickableMeshes:r,collisionPolys:a,setLanternGlow(u){for(const d of l)d.glassMat.emissiveIntensity=.18+u*2.4,d.light.intensity=u*12},isBlocked(u,d,h=.65){for(const c of a)if(!(u<c.minX-h||u>c.maxX+h||d<c.minZ-h||d>c.maxZ+h)){if(Tl(u,d,c.exterior)){let f=!1;for(const g of c.holes)if(Tl(u,d,g)){f=!0;break}if(!f)return!0}for(let f=0;f<c.exterior.length;f++){const g=c.exterior[f],x=c.exterior[(f+1)%c.exterior.length];if(El(u,d,g[0],g[1],x[0],x[1])<h)return!0}}return!1}}}function Cl(i){let t=0;for(const r of i){const a=r.index?r.toNonIndexed():r;t+=a.attributes.position.count}const e=new Float32Array(t*3),n=new Float32Array(t*3);let o=0;for(const r of i){const a=r.index?r.toNonIndexed():r;a.attributes.normal||a.computeVertexNormals();const l=a.attributes.position.array,u=a.attributes.normal.array;e.set(l,o),n.set(u,o),o+=l.length}const s=new Ne;return s.setAttribute("position",new Ae(e,3)),s.setAttribute("normal",new Ae(n,3)),s}function m1(i,t,e,n){const o=new fe;o.name="vegetation_and_props",i.add(o);const s=t.trees||[],r=s.filter(m=>m.t===0),a=s.filter(m=>m.t!==0);if(r.length>0){const m=new oe(.16,.34,4.2,6);m.translate(0,2.1,0);const p=new At({color:6045228,roughness:.95}),S=new sn(2.3,3.6,7);S.translate(0,4.2,0);const M=new sn(1.85,3.3,7);M.translate(0,6.2,0);const v=new sn(1.25,2.8,7);v.translate(0,8,0);const A=Cl([S,M,v]),w=new At({color:3099442,roughness:.9,flatShading:!0}),E=new ms(m,p,r.length),P=new ms(A,w,r.length);E.castShadow=!1,P.castShadow=!0,P.receiveShadow=!0;const y=new rn,_=new De;r.forEach((b,I)=>{const U=e(b.x,b.z)-.35;y.position.set(b.x,U,b.z),y.rotation.set(0,b.r||0,0),y.scale.set(b.s*.95,b.s*1.12,b.s*.95),y.updateMatrix(),E.setMatrixAt(I,y.matrix),P.setMatrixAt(I,y.matrix);const F=.85+I*37%100/300;_.setRGB(.18*F,.3*F,.19*F),P.setColorAt(I,_)}),E.instanceMatrix.needsUpdate=!0,P.instanceMatrix.needsUpdate=!0,P.instanceColor&&(P.instanceColor.needsUpdate=!0),o.add(E),o.add(P)}if(a.length>0){const m=new oe(.18,.32,3,6);m.translate(0,1.5,0);const p=new At({color:5193262,roughness:.96}),S=new gi(2.2,0);S.translate(0,4.2,0);const M=new gi(1.55,0);M.translate(1.1,3.8,.4);const v=new gi(1.45,0);v.translate(-1,3.7,-.5);const A=Cl([S,M,v]),w=new At({color:16777215,roughness:.92,flatShading:!0}),E=new ms(m,p,a.length),P=new ms(A,w,a.length);P.castShadow=!0,P.receiveShadow=!0;const y=new rn,_=new De;a.forEach((b,I)=>{const U=e(b.x,b.z)-.35;y.position.set(b.x,U,b.z),y.rotation.set(0,b.r||0,0),y.scale.set(b.s*.92,b.s*.88,b.s*.92),y.updateMatrix(),E.setMatrixAt(I,y.matrix),P.setMatrixAt(I,y.matrix);const F=I*53%100/100;_.setRGB(.27+F*.14,.38+F*.1,.18+F*.04),P.setColorAt(I,_)}),E.instanceMatrix.needsUpdate=!0,P.instanceMatrix.needsUpdate=!0,P.instanceColor&&(P.instanceColor.needsUpdate=!0),o.add(E),o.add(P)}const l=new At({color:2369064,roughness:.55,metalness:.7}),u=new At({color:16770224,emissive:16757575,emissiveIntensity:.15,roughness:.3}),d=[],h=[[-25,22],[-12,12],[2,2],[12,-14],[20,-34],[18,-56],[8,-76],[-16,40]],c=[];for(const[m,p]of h){let S=m,M=p;if(n(S,M,1.3)){let _=!1;for(let b=2;b<=12&&!_;b+=2)for(let I=0;I<8;I++){const U=I/8*Math.PI*2,F=m+Math.cos(U)*b,V=p+Math.sin(U)*b;if(!n(F,V,1.3)){S=F,M=V,_=!0;break}}if(!_)continue}const v=e(S,M),A=new fe;A.position.set(S,v,M);const w=new k(new oe(.055,.085,3.6,8),l);w.position.y=1.8,w.castShadow=!0,A.add(w);const E=new k(new he(.55,.06,.06),l);E.position.set(.25,3.55,0),A.add(E);const P=new k(new sn(.24,.18,4),l);P.rotation.y=Math.PI/4,P.position.set(.48,3.5,0),A.add(P);const y=new k(new he(.22,.28,.22),u);if(y.position.set(.48,3.28,0),A.add(y),c.length<4){const _=new Si(16758880,0,22,1.6);_.position.set(.48,3.25,0),A.add(_),d.push(_)}o.add(A),c.push([S,M])}const f=t.spawn,g=[[3,-4.5],[-3.2,-4],[3.8,3],[-3.8,3]];let x=null;for(const[m,p]of g){const S=f.x+m,M=f.z+p;if(!n(S,M,1.2)){x=[S,M];break}}if(x){const[m,p]=x,S=e(m,p),M=new fe;M.position.set(m,S,p),M.rotation.y=f.yaw+Math.PI*.12;const v=new At({color:4928804,roughness:.9}),A=new k(new oe(.06,.075,2,8),v);A.position.y=1,A.castShadow=!0,M.add(A);const w=document.createElement("canvas");w.width=512,w.height=192;const E=w.getContext("2d");E.fillStyle="#3d2c1e",E.fillRect(0,0,w.width,w.height),E.strokeStyle="#c8a97a",E.lineWidth=8,E.strokeRect(12,12,w.width-24,w.height-24),E.fillStyle="#f5ebd6",E.font="bold 46px Georgia, serif",E.textAlign="center",E.fillText("LIGÜERRE DE ARA",256,88),E.fillStyle="#d9b578",E.font="600 26px system-ui, sans-serif",E.fillText("FISCAL · SOBRARBE · 723 m",256,138);const P=new _e(w);P.colorSpace=Ge;const y=new At({map:P,roughness:.78}),_=new k(new he(1.55,.58,.08),v);_.position.y=1.75,_.castShadow=!0,M.add(_);const b=new k(new yn(1.5,.54),y);b.position.set(0,1.75,.045),M.add(b);const I=new k(new yn(1.5,.54),y);I.position.set(0,1.75,-.045),I.rotation.y=Math.PI,M.add(I),o.add(M)}return{setLanternGlow(m){u.emissiveIntensity=.15+m*2.2;for(const p of d)p.intensity=m*14}}}const so=1.68,zr=1.5,Br=4.4,Rl=2.2,g1=9.5,Gr=-.2,Pl=.42,Dl=18,Il=.65,x1=.85;function _1(i,t,e,n,o,s,r={}){const a=r.character||null,l=r.onModeChange||null,u=o.x,d=o.z,h=e(u,d),c={mode:"third",lastWalkMode:"third",pos:new Z(u,h+so,d),groundPos:{x:u,z:d},yaw:o.yaw||0,charYaw:o.yaw||0,pitch:Gr,cameraDist:Br,currentCamDist:Br,camPos:new Z,bobPhase:0,pointerLocked:!1,dragging:!1,dragMoved:0,lastX:0,lastY:0,keys:new Set,transition:null};i.rotation.order="YXZ";const f=new Z(0,1,0),g={pos:new Z,safeDist:Br};function x(H,Y=c.mode){return Y==="third"?Math.max(-1.15,Math.min(.55,H)):Math.max(-1.42,Math.min(1.42,H))}function m(H){return H==="walk"?c.lastWalkMode||"third":H==="third"||H==="first"||H==="drone"?H:c.lastWalkMode||"third"}function p(H,Y){let dt=(Y-H+Math.PI)%(Math.PI*2)-Math.PI;return dt<-Math.PI&&(dt+=Math.PI*2),dt}function S(H,Y,dt){const rt=e(H-.35,Y),tt=e(H+.35,Y),it=e(H,Y-.35),St=e(H,Y+.35);return dt.set(rt-tt,2*.35,it-St).normalize()}function M(H,Y){const dt=Math.cos(Y);return{x:-Math.sin(H)*dt,y:Math.sin(Y),z:-Math.cos(H)*dt}}function v(H,Y,dt,W,rt,tt){const it=M(W,rt);let St=0;for(let bt=1;bt<=Dl;bt++){const xt=.08+.92*bt/Dl,Lt=tt*xt,ct=H-it.x*Lt,q=Y-it.y*Lt,D=dt-it.z*Lt;if(n(ct,D,Pl)||q<e(ct,D)+Pl)return Math.max(Il,St||Il);St=Lt}return tt}function A(H,Y,dt,W,rt,tt){const St=e(H,Y)+zr,bt=v(H,St,Y,dt,W,rt),xt=M(dt,W),Lt=H-xt.x*bt,ct=Y-xt.z*bt,q=Math.max(St-xt.y*bt,e(Lt,ct)+.35);return tt.pos.set(Lt,q,ct),tt.safeDist=bt,tt}function w(H,Y,dt=.85){let W=Math.max(-460,Math.min(460,H)),rt=Math.max(-460,Math.min(460,Y));if(!n(W,rt,dt))return{x:W,z:rt};for(let tt=2;tt<=24;tt+=2)for(let it=0;it<12;it++){const St=it/12*Math.PI*2,bt=Math.max(-460,Math.min(460,W+Math.cos(St)*tt)),xt=Math.max(-460,Math.min(460,rt+Math.sin(St)*tt));if(!n(bt,xt,dt))return{x:bt,z:xt}}return{x:o.x,z:o.z}}function E(){const H=document.getElementById("crosshair");H&&H.classList.toggle("hidden",!(c.pointerLocked&&c.mode==="first"))}function P(H,Y,dt){if(!a)return;const W=c.mode==="drone"?c.groundPos.x:c.pos.x,rt=c.mode==="drone"?c.groundPos.z:c.pos.z,tt=e(W,rt);S(W,rt,f),a.setPose(W,tt,rt,c.charYaw,f),a.update(H,{speed:Y,maxWalkSpeed:5.6,isSprinting:dt});const it=c.mode==="first"||c.mode==="third"&&c.currentCamDist<x1;a.setVisible(!it)}function y(H){const Y=m(H);if(c.mode===Y)return;const dt=c.mode;if(c.mode=Y,(Y==="third"||Y==="first")&&(c.lastWalkMode=Y),c.transition=null,E(),Y==="drone"){const W=dt==="drone"?c.groundPos.x:c.pos.x,rt=dt==="drone"?c.groundPos.z:c.pos.z;c.groundPos.x=W,c.groundPos.z=rt;const tt=new Z(W-45,Math.max(e(W,rt)+58,75),rt+65),it=0,St=-10,bt=it-tt.x,xt=St-tt.z,Lt=Math.atan2(-bt,-xt),ct=Math.hypot(bt,xt),q=e(it,St)-tt.y,D=x(Math.atan2(q,ct),"drone");c.transition={kind:"drone",fromPos:i.position.clone(),toPos:tt,fromYaw:c.yaw,toYaw:Lt,fromPitch:c.pitch,toPitch:D,t:0,dur:.9};return}if(dt==="drone"){const W=Math.max(-440,Math.min(440,c.pos.x)),rt=Math.max(-440,Math.min(440,c.pos.z)),tt=w(W,rt,.9),it=e(tt.x,tt.z),St=Y==="third"?Gr:-.02;c.groundPos.x=tt.x,c.groundPos.z=tt.z,c.charYaw=c.yaw;const bt=new Z(tt.x,it+so,tt.z),xt=Y==="third"?A(tt.x,tt.z,c.yaw,St,c.cameraDist,g).pos.clone():bt.clone();c.pos.copy(bt),c.currentCamDist=Y==="third"?g.safeDist:0,c.transition={kind:"cam-to-ground",fromPos:i.position.clone(),toPos:xt,fromYaw:c.yaw,toYaw:c.yaw,fromPitch:c.pitch,toPitch:St,t:0,dur:.75};return}if(Y==="third"){c.charYaw=c.yaw;const W=c.pitch>-.08&&c.pitch<.14?Gr:x(c.pitch,"third");Math.abs(W-c.pitch)>.01&&(c.transition={kind:"pitch",fromPitch:c.pitch,toPitch:W,t:0,dur:.3})}else{const W=Math.max(-.5,x(c.pitch,"first"));Math.abs(W-c.pitch)>.01&&(c.transition={kind:"pitch",fromPitch:c.pitch,toPitch:W,t:0,dur:.25})}}function _(H,Y,dt=null,W=null,rt=!1){const tt=c.mode;rt&&c.mode==="drone"&&(c.mode=c.lastWalkMode||"third",E(),l&&l(c.mode,!1));const it=Math.max(-460,Math.min(460,H)),St=Math.max(-460,Math.min(460,Y)),bt=c.mode==="drone"?{x:it,z:St}:w(it,St,.85),xt=e(bt.x,bt.z),Lt=dt!==null?dt:c.yaw;let ct=c.pitch;if(W!==null&&(ct=c.mode==="third"?Math.max(-.65,Math.min(.25,W-.14)):W),ct=x(ct,c.mode),c.mode==="drone"){const ht=Math.max(xt+28,c.pos.y);c.transition={kind:"drone",fromPos:i.position.clone(),toPos:new Z(bt.x,ht,bt.z),fromYaw:c.yaw,toYaw:Lt,fromPitch:c.pitch,toPitch:ct,t:0,dur:.6};return}c.groundPos.x=bt.x,c.groundPos.z=bt.z;const q=c.charYaw;dt!==null&&tt==="drone"&&(c.charYaw=Lt);const D=new Z(bt.x,xt+so,bt.z);if(tt==="drone"){const ht=c.mode==="third"?A(bt.x,bt.z,Lt,ct,c.cameraDist,g).pos.clone():D.clone();c.pos.copy(D),c.currentCamDist=c.mode==="third"?g.safeDist:0,c.transition={kind:"cam-to-ground",fromPos:i.position.clone(),toPos:ht,fromYaw:c.yaw,toYaw:Lt,fromPitch:c.pitch,toPitch:ct,t:0,dur:.65};return}c.transition={kind:"player",fromPos:c.pos.clone(),toPos:D,fromYaw:c.yaw,toYaw:Lt,fromCharYaw:q,toCharYaw:Lt,fromPitch:c.pitch,toPitch:ct,t:0,dur:.6}}function b(){if(t.requestPointerLock)try{t.requestPointerLock()}catch{}}const I=H=>{if(H.target&&(H.target.tagName==="INPUT"||H.target.tagName==="TEXTAREA"))return;if((H.code==="KeyV"||!H.ctrlKey&&!H.metaKey&&!H.altKey&&H.key&&H.key.toLowerCase()==="v")&&!H.repeat){c.mode==="drone"?y("third"):y(c.mode==="third"?"first":"third"),l&&l(c.mode,!0);return}["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(H.code)&&H.preventDefault(),c.keys.add(H.code)},U=H=>c.keys.delete(H.code);window.addEventListener("keydown",I),window.addEventListener("keyup",U),window.addEventListener("blur",()=>c.keys.clear());const F=()=>{c.pointerLocked=document.pointerLockElement===t,document.body.classList.toggle("pointer-locked",c.pointerLocked),E()};document.addEventListener("pointerlockchange",F);const V=H=>{H.button!==0&&H.pointerType==="mouse"||(c.dragging=!0,c.dragMoved=0,c.lastX=H.clientX,c.lastY=H.clientY)},B=H=>{if(c.pointerLocked){c.yaw-=H.movementX*.0024,c.pitch=x(c.pitch-H.movementY*.0024),c.transition=null;return}if(!c.dragging)return;const Y=H.clientX-c.lastX,dt=H.clientY-c.lastY;c.lastX=H.clientX,c.lastY=H.clientY,c.dragMoved+=Math.hypot(Y,dt),c.dragMoved>3&&(c.yaw-=Y*.0042,c.pitch=x(c.pitch-dt*.0042),c.transition=null)},N=H=>{const Y=c.dragging&&c.dragMoved<6;c.dragging=!1,Y&&s&&s(H.clientX,H.clientY)};t.addEventListener("pointerdown",V),window.addEventListener("pointermove",B),window.addEventListener("pointerup",N),t.addEventListener("dblclick",()=>b());const z=H=>{if(c.mode==="third"){H.preventDefault(),c.cameraDist=Math.max(Rl,Math.min(g1,c.cameraDist+Math.sign(H.deltaY)*.55));return}if(c.mode!=="drone")return;H.preventDefault();const Y=new Z(-Math.sin(c.yaw),0,-Math.cos(c.yaw)),dt=-Math.sign(H.deltaY)*10;c.pos.addScaledVector(Y,dt*.6),c.pos.y=Math.max(e(c.pos.x,c.pos.z)+4,Math.min(900,c.pos.y+Math.sign(H.deltaY)*4))};t.addEventListener("wheel",z,{passive:!1});function X(H){const Y=Math.max(0,Math.min(.05,H)),dt=c.pos.x,W=c.pos.z;let rt=null;if(c.transition){c.transition.t+=Y;const et=Math.min(1,c.transition.t/c.transition.dur),ft=1-Math.pow(1-et,3);c.transition.kind==="pitch"?c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*ft:c.transition.kind==="cam-to-ground"?(rt=c.camPos.lerpVectors(c.transition.fromPos,c.transition.toPos,ft),c.yaw=c.transition.fromYaw+p(c.transition.fromYaw,c.transition.toYaw)*ft,c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*ft):(c.pos.lerpVectors(c.transition.fromPos,c.transition.toPos,ft),c.yaw=c.transition.fromYaw+p(c.transition.fromYaw,c.transition.toYaw)*ft,c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*ft,c.transition.kind==="player"&&c.transition.fromCharYaw!==void 0&&(c.charYaw=c.transition.fromCharYaw+p(c.transition.fromCharYaw,c.transition.toCharYaw)*ft)),et>=1&&(c.transition=null)}const tt=(c.keys.has("KeyW")||c.keys.has("ArrowUp")?1:0)-(c.keys.has("KeyS")||c.keys.has("ArrowDown")?1:0),it=(c.keys.has("KeyD")||c.keys.has("ArrowRight")?1:0)-(c.keys.has("KeyA")||c.keys.has("ArrowLeft")?1:0),St=c.keys.has("ShiftLeft")||c.keys.has("ShiftRight"),bt=-Math.sin(c.yaw),xt=-Math.cos(c.yaw),Lt=Math.cos(c.yaw),ct=-Math.sin(c.yaw),q=c.mode==="third"||c.mode==="first",D=tt!==0||it!==0;if(D){c.transition=null,rt=null;const et=Math.hypot(tt,it)||1,ft=(bt*tt+Lt*it)/et,_t=(xt*tt+ct*it)/et,Ht=q?St?12.5:5.6:St?95:38,Dt=ft*Ht*Y,L=_t*Ht*Y;if(q){const C=Math.max(-465,Math.min(465,c.pos.x+Dt)),j=Math.max(-465,Math.min(465,c.pos.z+L));if(n(C,j,.7)?n(C,c.pos.z,.7)?n(c.pos.x,j,.7)||(c.pos.z=j):c.pos.x=C:(c.pos.x=C,c.pos.z=j),c.groundPos.x=c.pos.x,c.groundPos.z=c.pos.z,c.bobPhase+=Y*(St?12:7.5),c.mode==="third"){const pt=Math.atan2(-ft,-_t),gt=1-Math.exp(-12*Y);c.charYaw+=p(c.charYaw,pt)*gt}else c.charYaw=c.yaw}else c.pos.x=Math.max(-3200,Math.min(3200,c.pos.x+Dt)),c.pos.z=Math.max(-3200,Math.min(3200,c.pos.z+L))}let ht=0;if(q){const et=e(c.pos.x,c.pos.z),ft=c.mode==="first"&&D?Math.sin(c.bobPhase)*.045:0;if(c.pos.y=et+so+ft,(!c.transition||c.transition.kind==="pitch")&&(ht=Math.hypot(c.pos.x-dt,c.pos.z-W)/Math.max(Y,1e-4)),rt)i.position.copy(rt);else if(c.mode==="third"){const _t=et+zr,Ht=v(c.pos.x,_t,c.pos.z,c.yaw,c.pitch,c.cameraDist),Dt=Ht<c.currentCamDist?22:7;c.currentCamDist+=(Ht-c.currentCamDist)*(1-Math.exp(-Dt*Y)),Math.abs(Ht-c.currentCamDist)<.005&&(c.currentCamDist=Ht);const L=M(c.yaw,c.pitch),C=c.pos.x-L.x*c.currentCamDist,j=c.pos.z-L.z*c.currentCamDist,pt=Math.max(_t-L.y*c.currentCamDist,e(C,j)+.35);i.position.set(C,pt,j)}else if(c.currentCamDist>.02){c.currentCamDist+=(0-c.currentCamDist)*(1-Math.exp(-16*Y)),c.currentCamDist<.02&&(c.currentCamDist=0);const _t=Math.min(1,c.currentCamDist/Math.max(Rl,.1)),Ht=et+so+(zr-so)*_t,Dt=M(c.yaw,c.pitch),L=c.pos.x-Dt.x*c.currentCamDist,C=c.pos.z-Dt.z*c.currentCamDist,j=Math.max(Ht-Dt.y*c.currentCamDist,e(L,C)+.35);i.position.set(L,j,C)}else c.currentCamDist=0,i.position.copy(c.pos)}else{const et=(c.keys.has("Space")||c.keys.has("KeyE")?1:0)-(c.keys.has("KeyQ")||c.keys.has("KeyC")?1:0);et!==0&&(c.transition=null,c.pos.y+=et*(St?75:32)*Y);const ft=e(c.pos.x,c.pos.z)+4;c.pos.y<ft&&(c.pos.y=ft),c.pos.y>1200&&(c.pos.y=1200),i.position.copy(c.pos)}i.rotation.y=c.yaw,i.rotation.x=c.pitch,P(Y,ht,St&&ht>7)}const $=A(c.pos.x,c.pos.z,c.yaw,c.pitch,c.cameraDist,g);return c.currentCamDist=$.safeDist,i.position.copy($.pos),i.rotation.y=c.yaw,i.rotation.x=c.pitch,P(0,0,!1),{state:c,update:X,setMode:y,teleport:_,requestPointerLock:b,setVirtualKey(H,Y){Y?c.keys.add(H):c.keys.delete(H)},getHeadingDegrees(){let H=-c.yaw*180/Math.PI;return H=(H%360+360)%360,Math.round(H)}}}const v1=new Z(0,1,0);function No(i,t,e){return i+(t-i)*e}function M1(i,t,e){return Math.max(t,Math.min(e,i))}function S1(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,128*.08,128/2,128/2,128*.5);n.addColorStop(0,"rgba(18, 20, 22, 0.48)"),n.addColorStop(.55,"rgba(18, 20, 22, 0.22)"),n.addColorStop(1,"rgba(18, 20, 22, 0.0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const o=new _e(t);return o.needsUpdate=!0,o}function Ce(i){return i.castShadow=!0,i.receiveShadow=!0,i}function y1(){const i=new fe;i.name="pyrenean_hiker";const t=new fe;t.position.set(0,.04,0);const e=new ka({map:S1(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),n=new k(new qa(.46,20),e);n.rotation.x=-Math.PI/2,t.add(n),i.add(t);const o=new fe;o.name="hiker_body",i.add(o);const s=new At({color:12868150,roughness:.82,metalness:.02}),r=new At({color:2896952,roughness:.86,metalness:.04}),a=new At({color:15261387,roughness:.9}),l=new At({color:6055512,roughness:.88,metalness:.02}),u=new At({color:4739396,roughness:.92}),d=new At({color:3877406,roughness:.84}),h=new At({color:13146962,roughness:.38,metalness:.65}),c=new At({color:14659725,roughness:.72}),f=new At({color:4665635,roughness:.9}),g=new At({color:1972760,roughness:.35}),x=new At({color:5135431,roughness:.86}),m=new At({color:12748102,roughness:.8}),p=new At({color:4613707,roughness:.86}),S=new At({color:3691068,roughness:.88}),M=new At({color:13736018,roughness:.78}),v=new At({color:8886679,roughness:.9}),A=new At({color:5145512,roughness:.35,metalness:.45}),w=new At({color:6505003,roughness:.82}),E=new At({color:10054983,roughness:.84}),P=new At({color:2039067,roughness:.96}),y=.89,_=new fe;_.position.set(0,y,0),o.add(_);const b=Ce(new k(new oe(.155,.165,.15,14),l));b.scale.set(1.16,1,.78),b.position.set(0,-.02,0),_.add(b);const I=Ce(new k(new oe(.162,.162,.042,16),d));I.scale.set(1.18,1,.8),I.position.set(0,.035,0),_.add(I);const U=Ce(new k(new he(.056,.048,.022),h));U.position.set(0,.035,-.132),_.add(U);const F=new fe;F.position.set(0,.04,0),_.add(F);const V=Ce(new k(new oe(.185,.155,.44,14),s));V.scale.set(1.18,1,.72),V.position.set(0,.22,0),F.add(V);const B=Ce(new k(new oe(.162,.164,.055,14),s));B.scale.set(1.18,1,.74),B.position.set(0,.015,0),F.add(B);const N=Ce(new k(new oe(.182,.19,.135,14),r));N.scale.set(1.19,1,.74),N.position.set(0,.375,0),F.add(N);const z=Ce(new k(new Ui(.088,.3,6,12),r));z.rotation.z=Math.PI/2,z.scale.set(1,1,.92),z.position.set(0,.4,.004),F.add(z);const X=Ce(new k(new oe(.098,.118,.08,14),r));X.position.set(0,.465,.005),F.add(X);const $=Ce(new k(new oe(.082,.092,.045,14),a));$.position.set(0,.495,.002),F.add($);const H=new k(new he(.016,.42,.014),r);H.position.set(0,.22,-.125),H.rotation.x=.048,F.add(H);const Y=new k(new he(.075,.014,.012),d);Y.position.set(.095,.295,-.13),F.add(Y);for(const Mt of[-1,1]){const O=Ce(new k(new he(.044,.36,.022),M));O.position.set(Mt*.112,.255,-.133),O.rotation.x=.045,F.add(O);const at=Ce(new k(new he(.046,.026,.22),M));at.position.set(Mt*.112,.456,.01),at.rotation.x=-.12,F.add(at);const J=new k(new he(.048,.024,.028),d);J.position.set(Mt*.112,.155,-.131),F.add(J)}const dt=new k(new he(.22,.02,.018),d);dt.position.set(0,.31,-.143),F.add(dt);const W=new fe;W.name="backpack",W.position.set(0,.255,.205),F.add(W);const rt=Ce(new k(new he(.3,.38,.175),p));W.add(rt);for(const Mt of[-1,1]){const O=Ce(new k(new oe(.084,.084,.36,10),p));O.scale.set(.42,1,1),O.position.set(Mt*.138,0,0),W.add(O)}const tt=Ce(new k(new oe(.095,.095,.32,12),S));tt.rotation.z=Math.PI/2,tt.scale.set(.85,1,1.05),tt.position.set(0,.185,.006),W.add(tt);const it=Ce(new k(new he(.22,.19,.055),S));it.position.set(0,-.04,.102),W.add(it);for(const Mt of[-1,1]){const O=Ce(new k(new he(.028,.29,.016),M));O.position.set(Mt*.082,.06,.13),W.add(O);const at=new k(new he(.036,.028,.022),h);at.position.set(Mt*.082,-.02,.134),W.add(at);const J=Ce(new k(new he(.028,.018,.13),M));J.position.set(Mt*.082,.242,.045),J.rotation.x=.22,W.add(J)}const St=Ce(new k(new oe(.056,.056,.34,12),v));St.rotation.z=Math.PI/2,St.position.set(0,-.225,.032),W.add(St);for(const Mt of[-1,1]){const O=Ce(new k(new oe(.061,.061,.022,12),M));O.rotation.z=Math.PI/2,O.position.set(Mt*.085,-.225,.032),W.add(O)}const bt=Ce(new k(new he(.045,.13,.115),r));bt.position.set(.17,-.09,.005),W.add(bt);const xt=Ce(new k(new oe(.036,.036,.135,12),A));xt.position.set(.174,-.015,.005),W.add(xt);const Lt=new k(new oe(.021,.024,.028,10),d);Lt.position.set(.174,.064,.005),W.add(Lt);const ct=new k(new he(.085,.018,.018),d);ct.position.set(0,.258,-.03),W.add(ct);const q=new fe;q.position.set(0,.5,0),F.add(q);const D=Ce(new k(new oe(.056,.064,.11,12),c));D.position.set(0,.04,0),q.add(D);const ht=Ce(new k(new on(.125,16,14),c));ht.scale.set(.94,1.06,.98),ht.position.set(0,.16,-.005),q.add(ht);for(const Mt of[-1,1]){const O=Ce(new k(new on(.026,8,8),c));O.scale.set(.6,1.1,.85),O.position.set(Mt*.114,.155,.005),q.add(O)}const et=Ce(new k(new on(.022,8,8),c));et.scale.set(.85,1.05,1.2),et.position.set(0,.152,-.122),q.add(et);for(const Mt of[-1,1]){const O=new k(new on(.013,8,8),g);O.position.set(Mt*.042,.175,-.112),q.add(O);const at=new k(new he(.032,.01,.012),f);at.position.set(Mt*.042,.201,-.112),at.rotation.z=Mt*-.08,q.add(at)}const ft=new k(new he(.038,.009,.01),new At({color:10775638,roughness:.78}));ft.position.set(0,.116,-.114),q.add(ft);const _t=Ce(new k(new on(.125,14,12,0,Math.PI*2,0,Math.PI*.62),f));_t.scale.set(.96,.96,.96),_t.rotation.x=1.06,_t.position.set(0,.154,.008),q.add(_t);const Ht=Ce(new k(new on(.138,16,12,0,Math.PI*2,0,Math.PI*.54),x));Ht.scale.set(.99,.92,1.06),Ht.position.set(0,.207,.004),Ht.rotation.x=.02,q.add(Ht);const Dt=Ce(new k(new oe(.138,.139,.028,16),m));Dt.scale.set(.99,1,1.06),Dt.position.set(0,.209,.004),Dt.rotation.x=.02,q.add(Dt);const L=Ce(new k(new oe(.122,.129,.016,14,1,!1,Math.PI*.58,Math.PI*.84),x));L.scale.set(1.02,1,1.48),L.position.set(0,.199,-.02),L.rotation.x=.08,q.add(L);const C=new k(new on(.016,8,6),m);C.position.set(0,.333,.006),q.add(C);function j(Mt){const O=new fe;O.position.set(Mt*.235,.4,0),F.add(O);const at=Ce(new k(new on(.058,12,10),r));O.add(at);const J=Ce(new k(new Ui(.056,.21,6,10),s));J.position.set(0,-.14,0),O.add(J);const nt=new fe;nt.position.set(0,-.26,0),O.add(nt);const lt=Ce(new k(new on(.054,12,10),s));nt.add(lt);const vt=Ce(new k(new Ui(.05,.18,6,10),s));vt.position.set(0,-.095,0),nt.add(vt);const Pt=Ce(new k(new oe(.05,.045,.036,10),r));Pt.position.set(0,-.192,0),nt.add(Pt);const Qt=Ce(new k(new on(.045,10,8),c));return Qt.scale.set(.84,1.12,.94),Qt.position.set(0,-.24,-.004),nt.add(Qt),{shoulder:O,elbow:nt}}const pt=j(-1),gt=j(1);function mt(Mt){const O=new fe;O.position.set(Mt*.105,-.02,0),_.add(O);const at=Ce(new k(new on(.074,12,10),l));O.add(at);const J=Ce(new k(new Ui(.074,.3,6,10),l));J.position.set(0,-.21,0),O.add(J);const nt=new fe;nt.position.set(0,-.41,0),O.add(nt);const lt=Ce(new k(new on(.068,12,10),l));nt.add(lt);const vt=Ce(new k(new he(.092,.08,.036),u));vt.position.set(0,.012,-.056),nt.add(vt);const Pt=Ce(new k(new Ui(.062,.28,6,10),l));Pt.position.set(0,-.16,0),nt.add(Pt);const Qt=Ce(new k(new oe(.066,.068,.048,12),E));Qt.position.set(0,-.322,.002),nt.add(Qt);const Kt=Ce(new k(new he(.116,.1,.145),w));Kt.position.set(0,-.378,-.008),nt.add(Kt);const Vt=Ce(new k(new on(.064,10,8),w));Vt.scale.set(.92,.72,1.38),Vt.position.set(0,-.398,-.092),nt.add(Vt);const re=Ce(new k(new he(.126,.04,.248),P));return re.position.set(0,-.44,-.05),nt.add(re),{hip:O,knee:nt}}const kt=mt(-1),Ut=mt(1);let Ot=0,jt=0,wt=0,Gt=0;const Jt=new yo,ne=new Z(0,1,0);function zt(Mt,O,at,J,nt){i.position.set(Mt,O,at),o.rotation.y=J,nt?(ne.copy(nt).normalize(),Jt.setFromUnitVectors(v1,ne),t.quaternion.copy(Jt)):t.quaternion.identity()}function st(Mt,{speed:O=0,maxWalkSpeed:at=5.6,isSprinting:J=!1}={}){const nt=Math.max(0,Math.min(.1,Mt)),lt=1-Math.exp(-10*nt);Ot+=(O-Ot)*lt;const vt=J||Ot>at*1.15?1:0;jt+=(vt-jt)*(1-Math.exp(-8*nt));const Pt=M1(Ot/1.2,0,1);wt+=Ot*nt*1.48,Gt+=nt;const Qt=No(.56,.92,jt)*Pt,Kt=No(.58,1.05,jt)*Pt;kt.hip.rotation.x=Math.sin(wt)*Qt,Ut.hip.rotation.x=Math.sin(wt+Math.PI)*Qt,kt.knee.rotation.x=-(Math.max(0,Math.cos(wt))*Kt+.06*Pt),Ut.knee.rotation.x=-(Math.max(0,Math.cos(wt+Math.PI))*Kt+.06*Pt);const Vt=No(.44,.8,jt)*Pt;pt.shoulder.rotation.x=Math.sin(wt+Math.PI)*Vt,gt.shoulder.rotation.x=Math.sin(wt)*Vt,pt.shoulder.rotation.z=-.075-.03*jt*Pt,gt.shoulder.rotation.z=.075+.03*jt*Pt;const re=No(.32,.68,jt);pt.elbow.rotation.x=.14+(.14+Math.max(0,Math.sin(wt+Math.PI))*re)*Pt,gt.elbow.rotation.x=.14+(.14+Math.max(0,Math.sin(wt))*re)*Pt;const ye=(Math.abs(Math.cos(wt))*.032-.018)*Pt,ae=Math.sin(Gt*2.1)*.008*(1-Pt);_.position.y=y+ye,_.rotation.z=Math.cos(wt)*.032*Pt;const ce=-No(.06,.16,jt)*Pt;F.position.y=.04+ae,F.rotation.x=ce,F.rotation.y=Math.sin(wt)*.09*Pt;const te=Math.sin(Gt*.65)*.06*(1-Pt);q.rotation.x=-ce*.72+Math.sin(Gt*1.1)*.015*(1-Pt),q.rotation.y=-F.rotation.y*.65+te}function Rt(Mt){i.visible=Mt}return{group:i,setPose:zt,update:st,setVisible:Rt}}function w1(i,t,e){const n=i.getContext("2d"),o=t.minimapBbox,s=new Image;let r=!1;s.onload=()=>{r=!0},s.src="./data/ortho_minimap.jpg";function a(d,h){const c=(d-o.minX)/(o.maxX-o.minX),f=(h-o.minZ)/(o.maxZ-o.minZ);return[c*i.width,f*i.height]}function l(d,h){const c=i.getBoundingClientRect(),f=d/c.width,g=h/c.height;return[o.minX+f*(o.maxX-o.minX),o.minZ+g*(o.maxZ-o.minZ)]}i.addEventListener("click",d=>{const h=i.getBoundingClientRect(),[c,f]=l(d.clientX-h.left,d.clientY-h.top);e(c,f)});function u(d,h,c,f){const g=i.width,x=i.height;n.clearRect(0,0,g,x),r?(n.drawImage(s,0,0,g,x),n.fillStyle="rgba(12, 16, 18, 0.22)",n.fillRect(0,0,g,x)):(n.fillStyle="#252c28",n.fillRect(0,0,g,x));for(const E of t.buildings){const P=E.id===f;for(const y of E.parts)!y.exterior||y.exterior.length<3||(n.beginPath(),y.exterior.forEach(([_,b],I)=>{const[U,F]=a(_,b);I===0?n.moveTo(U,F):n.lineTo(U,F)}),n.closePath(),P?(n.fillStyle="rgba(217, 155, 82, 0.78)",n.strokeStyle="#ffffff",n.lineWidth=1.5):E.isChurch?(n.fillStyle="rgba(229, 173, 106, 0.65)",n.strokeStyle="rgba(255, 245, 224, 0.9)",n.lineWidth=1):(n.fillStyle="rgba(235, 226, 210, 0.42)",n.strokeStyle="rgba(20, 22, 24, 0.6)",n.lineWidth=.7),n.fill(),n.stroke())}const[m,p]=a(d,h),S=Math.max(8,Math.min(g-8,m)),M=Math.max(8,Math.min(x-8,p)),v=-Math.sin(c),A=-Math.cos(c),w=Math.atan2(A,v);n.save(),n.translate(S,M),n.rotate(w),n.beginPath(),n.moveTo(0,0),n.arc(0,0,22,-.45,.45),n.closePath(),n.fillStyle="rgba(217, 155, 82, 0.38)",n.fill(),n.restore(),n.beginPath(),n.arc(S,M,4.6,0,Math.PI*2),n.fillStyle="#d99b52",n.fill(),n.lineWidth=1.8,n.strokeStyle="#ffffff",n.stroke()}return{render:u}}const b1=["N","NE","E","SE","S","SO","O","NO"];function T1(i){const t=document.getElementById("loading-overlay"),e=document.getElementById("loading-status"),n=document.getElementById("loading-bar-fill"),o=document.getElementById("hud-header"),s=document.getElementById("hud-minimap-wrap"),r=document.getElementById("hud-toolbar"),a=document.getElementById("controls-hint"),l=document.getElementById("touch-controls"),u=document.getElementById("hud-alt"),d=document.getElementById("hud-compass"),h=document.getElementById("hud-deg"),c=document.getElementById("hud-zone"),f=document.getElementById("minimap-toggle-btn"),g=document.getElementById("poi-list"),x=document.getElementById("mode-third-btn"),m=document.getElementById("mode-first-btn"),p=document.getElementById("mode-drone-btn"),S=[...document.querySelectorAll(".time-btn")],M=document.getElementById("inspect-toggle-btn"),v=document.getElementById("immersive-btn"),A=document.getElementById("house-inspector"),w=document.getElementById("insp-close-btn"),E=document.getElementById("insp-id"),P=document.getElementById("insp-id-inline"),y=document.getElementById("insp-label"),_=document.getElementById("insp-ref"),b=document.getElementById("insp-use"),I=document.getElementById("insp-floors"),U=document.getElementById("insp-year"),F=document.getElementById("insp-wall"),V=document.getElementById("insp-style"),B=document.getElementById("insp-photo-input"),N=document.getElementById("insp-reset-photo-btn"),z=document.getElementById("insp-focus-btn"),X=document.getElementById("insp-photo-preview-wrap"),$=document.getElementById("insp-photo-preview"),H=document.getElementById("toast");let Y=null,dt=null,W=null;function rt(q,D=2800){H.textContent=q,H.classList.remove("hidden"),clearTimeout(Y),Y=setTimeout(()=>H.classList.add("hidden"),D)}function tt(q,D){n.style.width=`${q}%`,D&&(e.textContent=D)}function it(q){g.innerHTML="";for(const D of q){const ht=document.createElement("button");ht.type="button",ht.className="poi-btn",ht.textContent=D.name,ht.addEventListener("click",()=>i.onTeleportPoi(D)),g.appendChild(ht)}o.classList.remove("hidden"),s.classList.remove("hidden"),r.classList.remove("hidden"),a.classList.remove("hidden"),("ontouchstart"in window||window.innerWidth<=720)&&l.classList.remove("hidden"),t.classList.add("fade-out"),setTimeout(()=>t.classList.add("hidden"),500)}function St(q,D,ht,et){u.textContent=`${Math.round(q)} m`;const ft=Math.round(D/45)%8;d.textContent=b1[ft],h.textContent=`${D}°`,c.textContent=ht==="drone"?"Vista aérea":et}function bt(q){x.classList.toggle("active",q==="third"),m.classList.toggle("active",q==="first"),p.classList.toggle("active",q==="drone")}function xt(q){M.setAttribute("aria-pressed",q?"true":"false")}function Lt(q,D=null){const ht=D||q.mainFacade;dt=q.data.id,W=ht?ht.wallKey:null;const et=q.data;E.textContent=et.id,P.textContent=et.id,y.textContent=et.label,_.textContent=et.ref,b.textContent=et.useLabel,I.textContent=et.maxFloors===0?"Patio / muro":`${et.maxFloors} ${et.maxFloors===1?"planta":"plantas"}`,U.textContent=et.year?`${et.year}`:"—",F.textContent=ht?ht.label:"Sin pared editable";const ft=!!(ht&&ht.hasPhoto);V.textContent=ft?"Foto de prueba aplicada en esta pared":q.customStyleLabel?q.customStyleLabel:et.condition==="declined"?"Ruina de piedra tradicional":"Piedra tradicional pirenaica",N.disabled=!ft,ht&&ht.photoDataUrl?($.src=ht.photoDataUrl,X.classList.remove("hidden")):X.classList.add("hidden"),A.classList.remove("hidden"),window.innerWidth<=900&&(s.classList.add("collapsed"),f.textContent="+")}function ct(){dt=null,W=null,A.classList.add("hidden")}f.addEventListener("click",()=>{const q=s.classList.toggle("collapsed");f.textContent=q?"+":"−"}),x.addEventListener("click",()=>{bt("third"),i.onModeChange("third")}),m.addEventListener("click",()=>{bt("first"),i.onModeChange("first")}),p.addEventListener("click",()=>{bt("drone"),i.onModeChange("drone")});for(const q of S)q.addEventListener("click",()=>{S.forEach(D=>D.classList.remove("active")),q.classList.add("active"),i.onTimeChange(q.dataset.time)});M.addEventListener("click",()=>{i.onToggleInspect()}),v.addEventListener("click",()=>{i.onRequestImmersive(),rt("Modo inmersivo: mueve el ratón libremente (ESC para salir)")}),w.addEventListener("click",()=>{ct(),i.onCloseInspector()}),B.addEventListener("change",q=>{const D=q.target.files&&q.target.files[0];!D||!dt||(i.onApplyPhoto(dt,W,D),B.value="")}),N.addEventListener("click",()=>{dt&&i.onResetPhoto(dt,W)}),z.addEventListener("click",()=>{dt&&i.onFocusBuilding(dt)});for(const q of l.querySelectorAll(".touch-btn")){const D=q.dataset.key;q.addEventListener("pointerdown",et=>{et.preventDefault(),i.onVirtualKey(D,!0)});const ht=()=>i.onVirtualKey(D,!1);q.addEventListener("pointerup",ht),q.addEventListener("pointercancel",ht),q.addEventListener("pointerleave",ht)}return{setProgress:tt,finishLoading:it,updateTelemetry:St,setModeActive:bt,setInspectMode:xt,openInspector:Lt,closeInspector:ct,showToast:rt}}const An={dawn:{zenith:3886456,horizon:15247484,fog:14461321,fogDensity:18e-5,sunColor:16757629,sunIntensity:1.55,sunPos:[2200,480,-1400],hemiSky:14264470,hemiGround:4932152,hemiIntensity:.68,exposure:1,lantern:.8},morning:{zenith:3962547,horizon:14149618,fog:13360616,fogDensity:13e-5,sunColor:16774108,sunIntensity:2.35,sunPos:[1800,1450,950],hemiSky:13361909,hemiGround:6052680,hemiIntensity:.85,exposure:1.05,lantern:0},noon:{zenith:3108016,horizon:13492720,fog:13229032,fogDensity:11e-5,sunColor:16777215,sunIntensity:2.6,sunPos:[350,2600,900],hemiSky:14479615,hemiGround:6447698,hemiIntensity:.92,exposure:1,lantern:0},dusk:{zenith:2503772,horizon:14649439,fog:10909803,fogDensity:17e-5,sunColor:16751196,sunIntensity:1.9,sunPos:[-2100,480,650],hemiSky:11963792,hemiGround:4537139,hemiIntensity:.82,exposure:1.12,lantern:1}};function E1(){const i=new oi({side:wn,depthWrite:!1,uniforms:{topColor:{value:new De(An.morning.zenith)},bottomColor:{value:new De(An.morning.horizon)},sunDir:{value:new Z(.6,.5,.3).normalize()},sunColor:{value:new De(16773590)}},vertexShader:`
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
    `}),t=new k(new on(9500,32,18),i);return t.name="sky_dome",{mesh:t,mat:i}}async function A1(){const i=document.getElementById("scene-canvas");let t=null,e=null,n=null,o=null,s=!1;const r=T1({onModeChange:N=>{t&&t.setMode(N)},onTimeChange:N=>m(N),onTeleportPoi:N=>{t&&(t.teleport(N.x,N.z,N.yaw,N.pitch,!0),r.setModeActive(t.state.mode),r.showToast(`Ubicación: ${N.name}`))},onToggleInspect:()=>{if(s=!s,r.setInspectMode(s),e)for(const[N,z]of e.buildingsMap.entries())z.highlightMesh.visible=s||N===o;r.showToast(s?"Modo casas activo: haz clic en cualquier edificio para ver su código o probar una foto":"Resaltado de casas desactivado")},onRequestImmersive:()=>{t&&t.requestPointerLock()},onCloseInspector:()=>{if(o=null,e)for(const N of e.buildingsMap.values())N.highlightMesh.visible=s},onApplyPhoto:(N,z,X)=>P(N,z,X),onResetPhoto:(N,z)=>y(N,z),onFocusBuilding:N=>_(N),onVirtualKey:(N,z)=>{t&&t.setVirtualKey(N,z)}}),a=new Mg({canvas:i,antialias:!0,powerPreference:"high-performance"});a.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),a.setSize(window.innerWidth,window.innerHeight),a.shadowMap.enabled=!0,a.shadowMap.type=Ul,a.toneMapping=Nl,a.toneMappingExposure=An.morning.exposure;const l=new zu;l.background=new De(An.morning.horizon);const u=new Va(An.morning.fog,An.morning.fogDensity);l.fog=u;const d=new Pn(62,window.innerWidth/window.innerHeight,.3,16e3),h=E1();l.add(h.mesh);const c=new Dd(An.morning.hemiSky,An.morning.hemiGround,An.morning.hemiIntensity);l.add(c);const f=new Ud(An.morning.sunColor,An.morning.sunIntensity);f.position.set(...An.morning.sunPos),f.castShadow=!0,f.shadow.mapSize.width=2048,f.shadow.mapSize.height=2048,f.shadow.camera.near=200,f.shadow.camera.far=6e3;const g=240;f.shadow.camera.left=-g,f.shadow.camera.right=g,f.shadow.camera.top=g,f.shadow.camera.bottom=-g,f.shadow.bias=-45e-5,l.add(f);let x=null;function m(N){const z=An[N]||An.morning;h.mat.uniforms.topColor.value.setHex(z.zenith),h.mat.uniforms.bottomColor.value.setHex(z.horizon),h.mat.uniforms.sunDir.value.set(...z.sunPos).normalize(),h.mat.uniforms.sunColor.value.setHex(z.sunColor),l.background.setHex(z.horizon),u.color.setHex(z.fog),u.density=z.fogDensity,f.color.setHex(z.sunColor),f.intensity=z.sunIntensity,f.position.set(...z.sunPos),c.color.setHex(z.hemiSky),c.groundColor.setHex(z.hemiGround),c.intensity=z.hemiIntensity,a.toneMappingExposure=z.exposure,x&&x.setLanternGlow(z.lantern),e&&e.setLanternGlow&&e.setLanternGlow(z.lantern)}r.setProgress(18,"Generando texturas de piedra y losa pirenaica…");const p=yg();r.setProgress(38,"Descargando relieve IGN (Peña Canciás y Valle del Ara)…");const S=await Ig(l,p);r.setProgress(68,"Cargando huellas reales del Catastro…");const M=await fetch("./data/village.json").then(N=>N.json());r.setProgress(82,"Levantando casas tradicionales e Iglesia de la Asunción…"),e=p1(l,M,S.getElevation,p),r.setProgress(92,"Plantando pinares y quejigales reales…"),x=m1(l,M,S.getElevation,e.isBlocked),m("morning");const v=new Nd,A=new Zt;function w(N,z=null){const X=e.buildingsMap.get(N);if(!X)return;o=N;for(const[H,Y]of e.buildingsMap.entries())Y.highlightMesh.visible=s||H===N;const $=z&&X.walls&&X.walls.get(z)||X.mainFacade;r.openInspector(X,$)}function E(N,z){const X=i.getBoundingClientRect();A.x=(N-X.left)/X.width*2-1,A.y=-((z-X.top)/X.height)*2+1,v.setFromCamera(A,d);const $=v.intersectObjects(e.clickableMeshes,!1);if($.length>0){const H=$[0];if(H.distance<280){const Y=H.object.userData&&H.object.userData.buildingId,dt=H.object.userData&&H.object.userData.wallKey;Y&&w(Y,dt||null)}}}function P(N,z,X){const $=e.buildingsMap.get(N),H=$&&z&&$.walls&&$.walls.get(z)||$&&$.mainFacade;if(!$||!H){r.showToast("Esta pared no admite foto de vista previa");return}const Y=new FileReader;Y.onload=()=>{const dt=Y.result,W=new Image;W.onload=()=>{const rt=Pg(W,H.width,H.height);H.overlayMesh.material=rt,H.overlayMesh.visible=!0,H.decGroup&&(H.decGroup.visible=!1),H.hasPhoto=!0,H.photoDataUrl=dt,r.openInspector($,H),r.showToast(`Foto aplicada en ${$.data.id} (${H.label})`)},W.src=dt},Y.readAsDataURL(X)}function y(N,z){const X=e.buildingsMap.get(N),$=X&&z&&X.walls&&X.walls.get(z)||X&&X.mainFacade;!X||!$||($.overlayMesh.visible=!1,$.decGroup&&($.decGroup.visible=!0),$.hasPhoto=!1,$.photoDataUrl=null,r.openInspector(X,$),r.showToast(`Restaurado acabado original en ${X.data.id}`))}function _(N){const z=e.buildingsMap.get(N);if(!(!z||!t)){if(z.customFocus){const X=z.customFocus,$=Math.atan2(-(X.lookX-X.x),-(X.lookZ-X.z));t.teleport(X.x,X.z,$,X.pitch??.16,!0)}else if(z.mainFacade){const X=z.mainFacade,$=Math.max(10,Math.min(20,X.width*1.12)),H=X.midX+X.nx*$,Y=X.midZ+X.nz*$,dt=Math.atan2(-(X.midX-H),-(X.midZ-Y));t.teleport(H,Y,dt,.08,!0)}else t.teleport(z.centerX+12,z.centerZ+12,null,.04,!0);r.setModeActive(t.state.mode)}}const b=y1();l.add(b.group),t=_1(d,i,S.getElevation,e.isBlocked,M.spawn,E,{character:b,onModeChange:(N,z)=>{r.setModeActive(N),z&&r.showToast(N==="third"?"Vista: 3ª persona (tecla V)":"Vista: 1ª persona (tecla V)")}});const I=document.getElementById("minimap-canvas");n=w1(I,M,(N,z)=>{t.teleport(N,z,null,null,!1),r.showToast("Desplazado al punto seleccionado en el mapa")}),window.addEventListener("resize",()=>{d.aspect=window.innerWidth/window.innerHeight,d.updateProjectionMatrix(),a.setSize(window.innerWidth,window.innerHeight)}),r.setProgress(100,"¡Listo para pasear!"),r.finishLoading(M.pois);function U(N,z){let X="Ligüerre de Ara",$=1/0;for(const H of M.pois){const Y=Math.hypot(N-H.x,z-H.z);Y<$&&($=Y,X=H.name)}return $>180?"Entorno del valle":X}window.__LIGUERRE__={villageMeta:M.meta,buildingsCount:M.buildings.length,treesCount:M.trees.length,selectBuilding(N,z=null){w(N,z)},focusBuilding(N){w(N,null),_(N)},selectFirstResidential(){const N=M.buildings.find(z=>z.use==="1_residential")||M.buildings[0];return N&&w(N.id),N?N.id:null},setMode(N){t.setMode(N),r.setModeActive(t.state.mode)},getState(){return{mode:t.state.mode,x:Math.round(t.state.pos.x*10)/10,y:Math.round((t.state.pos.y+S.originY)*10)/10,z:Math.round(t.state.pos.z*10)/10,charYaw:Math.round(t.state.charYaw*1e3)/1e3,cameraDist:Math.round(t.state.currentCamDist*100)/100,characterVisible:b.group.visible,selectedBuildingId:o}}};let F=performance.now(),V=0;function B(N){requestAnimationFrame(B);const z=Math.min(.05,(N-F)*.001);if(F=N,t.update(z),h.mesh.position.copy(d.position),V+=z,V>.08){V=0;const X=t.state.pos.x,$=t.state.pos.z,H=t.state.pos.y+S.originY;r.updateTelemetry(H,t.getHeadingDegrees(),t.state.mode,U(X,$)),n.render(X,$,t.state.yaw,o)}a.render(l,d)}requestAnimationFrame(B)}A1().catch(i=>{console.error("Error inicializando Ligüerre de Ara 3D:",i);const t=document.getElementById("loading-status");t&&(t.textContent=`Error al cargar la escena: ${i.message}`)});
